const { test, expect } = require("@playwright/test");

const ACTIVITY_ID = "23c96d4e-1f3f-4d2f-b1b4-82c39dc53b86";
const DISCOVERY_ORIGIN = "https://discover.vibe-quest.net";

async function renderRealListing(page) {
  // Every activity refresh returns the same fixture, including the initial
  // asynchronous backend bootstrap and later map-viewport refreshes. Mutating
  // the page's state after its first render races those refreshes.
  const activity = {
    id: ACTIVITY_ID,
    title: "A real discovery",
    description: "A public listing used to check discovery links.",
    city: "Galveston, TX",
    location_name: "Seawall",
    location_query: "Seawall, Galveston, TX",
    location_accuracy: "exact",
    location_visibility: "public",
    latitude: 29.3069,
    longitude: -94.7932,
    type: "Food & Drink",
    vibes: ["Hidden Gem"],
    listing_mode: "anytime",
    status: "published",
    last_confirmed_at: new Date().toISOString(),
    created_at: new Date().toISOString()
  };
  await page.route("**/rest/v1/activities?*", (route) => route.fulfill({
    status: 200,
    contentType: "application/json",
    body: JSON.stringify([activity])
  }));
  await page.route("**/rest/v1/activity_links?*", (route) => route.fulfill({
    status: 200,
    contentType: "application/json",
    body: "[]"
  }));
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator(`#adventureGrid .adventure-title-link[data-id="${ACTIVITY_ID}"]`)).toBeVisible();
}

test("the examples switch and dice align with When on desktop and fit on narrow phones", async ({ page }) => {
  await page.route("**/supabase-client.js**", route => route.fulfill({ body: "" }));
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const bar = page.locator(".filter-bar");
  await page.evaluate(() => document.fonts.ready);
  for (const width of [1728, 320]) {
    await page.setViewportSize({ width, height: 844 });
    await expect(bar.locator("h2")).toBeVisible();
    await expect(bar.locator("#timingFilters")).toBeVisible();
    await expect(bar.getByRole("switch", { name: "Show examples" })).toBeVisible();
    await expect(bar.getByRole("button", { name: /^roll the dice$/i })).toBeVisible();
    const [title, groups, timing, examples, dice] = await bar.evaluate(panel => {
      return ["h2", ".filter-groups", "#timingFilters", ".example-toggle", ".roll-dice-button"]
        .map(selector => panel.querySelector(selector).getBoundingClientRect().toJSON());
    });
    if (width === 1728) {
      const center = rect => rect.top + rect.height / 2;
      expect(title.right).toBeLessThanOrEqual(groups.left);
      expect(timing.right).toBeLessThanOrEqual(examples.left);
      expect(examples.right).toBeLessThanOrEqual(dice.left);
      expect(Math.abs(center(timing) - center(examples))).toBeLessThanOrEqual(2);
      expect(Math.abs(center(timing) - center(dice))).toBeLessThanOrEqual(2);
    } else {
      expect(title.bottom).toBeLessThanOrEqual(groups.top);
      const overlaps = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom;
      expect(overlaps(timing, examples) || overlaps(timing, dice) || overlaps(examples, dice)).toBe(false);
      expect(Math.min(timing.left, examples.left, dice.left)).toBeGreaterThanOrEqual(0);
      expect(Math.max(timing.right, examples.right, dice.right)).toBeLessThanOrEqual(width);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
  }
});

test("the desktop map wraps around the filters and counts both exposed sides", async ({ page }) => {
  await page.setViewportSize({ width: 1728, height: 1000 });
  await page.route("**/supabase-client.js**", route => route.fulfill({ body: "" }));
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => state.mapBrowseActive && !suppressMapViewportSync);

  const step = page.locator(".map-filter-step");
  const leftStep = page.locator(".map-filter-step-left");
  await expect(step).toBeVisible();
  await expect(leftStep).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  await step.scrollIntoViewIfNeeded();
  const layout = await page.evaluate(() => {
    const rect = selector => document.querySelector(selector).getBoundingClientRect();
    const board = rect("#realMap");
    const edge = rect(".map-filter-step");
    const left = rect(".map-filter-step-left");
    const buttons = [...document.querySelectorAll("#vibeFilters button")];
    const rows = new Set(buttons.map(button => button.offsetTop));
    const clear = box => [edge, left].every(corner =>
      box.right <= corner.left + 1 || box.left >= corner.right - 1 || box.bottom <= corner.top + 1
    );
    const inResults = (x, y) => matchesDiscoveryArea(map.containerPointToLatLng([x - board.left, y - board.top]));
    const stripX = (board.right + edge.right) / 2;
    const stripY = board.bottom - 32;
    return {
      raised: edge.top < left.top && rect("#vibeFilters").top < left.top,
      inside: buttons.every(button => {
        const box = button.getBoundingClientRect();
        return box.left > edge.left && box.right < edge.right;
      }),
      rows: rows.size,
      controlsClear: clear(rect("#realMap .leaflet-control-attribution")) && clear(rect("#realMap .leaflet-control-zoom")),
      pinsClear: mapMarkers.length > 0 && mapMarkers.every(marker => clear(marker.getElement().getBoundingClientRect())),
      interactive: Boolean(document.elementFromPoint(stripX, stripY)?.closest("#realMap")),
      rightStrip: inResults(stripX, stripY),
      leftStrip: inResults(edge.left - 40, left.top - 40),
      above: inResults(edge.right - 40, edge.top - 40),
      covered: inResults(edge.right - 40, edge.top + 40),
      belowLeft: inResults(edge.left - 40, left.top + 40)
    };
  });
  expect(layout).toEqual({
    raised: true, inside: true, rows: 2, controlsClear: true, pinsClear: true, interactive: true,
    rightStrip: true, leftStrip: true, above: true, covered: false, belowLeft: false
  });

  const pinCount = await page.locator("#realMap .vv-marker-shell").count();
  await page.locator('[data-vibe-filter="Wholesome"]').click();
  await expect(page.locator("#realMap .vv-marker-shell").first()).toBeVisible();
  expect(await page.locator("#realMap .vv-marker-shell").count()).toBeLessThan(pinCount);
  await page.setViewportSize({ width: 390, height: 844 });
  await expect(step).toBeHidden();
  await expect(leftStep).toBeHidden();
  await expect.poll(() => page.evaluate(() => state.mapBounds.step)).toBeNull();
});

test("desktop zoom keeps the visible map centered on a city searched mid-zoom", async ({ page }) => {
  await page.route("**/supabase-client.js**", route => route.fulfill({ body: "" }));
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => state.mapBrowseActive && !suppressMapViewportSync);
  await page.locator("#locationInput").fill("Austin, TX");
  await page.evaluate(() => {
    map.once("zoomstart", () => {
      document.querySelector("#locationInput").dispatchEvent(new KeyboardEvent("keydown", { key: "Enter" }));
    });
    map.zoomIn();
  });
  await expect.poll(() => page.evaluate(() =>
    state.mapBrowseActive && map.getZoom() === DISCOVERY_AREA_ZOOM && map.getBounds().contains(CITY_CENTERS.austin)
  )).toBe(true);
  await expect(page.locator('#adventureGrid .adventure-card[data-id="east-austin-poster-crawl"]')).toBeVisible();
  const anchor = await page.evaluate(() => {
    const point = [map.getSize().x / 2, els.mapFilterStep.offsetTop / 2];
    return { point, city: map.containerPointToLatLng(point) };
  });
  await page.locator("#realMap .leaflet-control-zoom-in").click();
  await page.waitForFunction(() => !mapZoomInProgress && map.getZoom() > DISCOVERY_AREA_ZOOM);
  const drift = await page.evaluate(({ point, city }) => map.latLngToContainerPoint(city).distanceTo(point), anchor);
  expect(drift).toBeLessThan(2);
});

test("Vibe and Type start collapsed on phones and keep selections when folded", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.route("**/supabase-client.js**", route => route.fulfill({ body: "" }));
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const bar = page.locator(".filter-bar");
  const vibe = bar.locator('button[aria-controls="vibeFilters"]');
  const type = bar.locator('button[aria-controls="typeFilters"]');
  const vibes = bar.locator("#vibeFilters");
  const types = bar.locator("#typeFilters");
  const gem = vibes.getByRole("button", { name: "Hidden Gem" });
  const spooky = vibes.getByRole("button", { name: "Spooky" });
  const food = types.getByRole("button", { name: "Food & Drink" });

  for (const [toggle, options] of [[vibe, vibes], [type, types]]) {
    await expect(toggle).toBeVisible();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
    await expect(toggle).toContainText(/all/i);
    await expect(options).toBeHidden();
  }
  await vibe.click();
  await expect(vibe).toHaveAttribute("aria-expanded", "true");
  await expect(types).toBeHidden();
  await gem.click();
  await spooky.click();
  await vibe.click();
  await expect(vibes).toBeHidden();
  await expect(vibe).toContainText(/Hidden Gem\s*\+1/);

  await type.press("Enter");
  await expect(type).toHaveAttribute("aria-expanded", "true");
  await food.click();
  await type.click();
  await expect(types).toBeHidden();
  await expect(type).toContainText("Food & Drink");
  await vibe.click();
  await expect(gem).toHaveAttribute("aria-pressed", "true");
  await expect(spooky).toHaveAttribute("aria-pressed", "true");
  await vibes.getByRole("button", { name: "All", exact: true }).click();
  await vibe.click();
  await expect(vibe).toContainText(/all/i);

  await page.setViewportSize({ width: 1280, height: 844 });
  await expect(vibe).toBeHidden();
  await expect(type).toBeHidden();
  await expect(gem).toBeVisible();
  await expect(food).toBeVisible();
  await expect(food).toHaveAttribute("aria-pressed", "true");
});

test("Show examples defaults on and remembers a real-only map, list and dice roll", async ({ page }) => {
  await renderRealListing(page);
  const toggle = page.getByRole("switch", { name: "Show examples" });
  const examples = page.locator("#adventureGrid .example-badge");
  const cards = page.locator("#adventureGrid .adventure-card");
  const pins = () => page.evaluate(() => mapMarkers.map(marker => marker.vvAdventureId));
  const expectRealOnly = async () => {
    await expect(toggle).not.toBeChecked();
    await expect(cards).toHaveCount(1);
    await expect(cards).toHaveAttribute("data-id", ACTIVITY_ID);
    await expect.poll(pins).toEqual([ACTIVITY_ID]);
  };

  await expect(toggle).toBeChecked();
  await expect(examples.first()).toBeVisible();
  await toggle.uncheck();
  await expectRealOnly();

  // Rolling twice rules out a lucky first draw since the dice avoid repeats.
  for (let roll = 0; roll < 2; roll++) {
    await page.locator('[data-action="roll-the-dice"]').click();
    await expect(page.locator("#detailModal h2")).toHaveText("A real discovery");
    await page.locator('[data-action="close-detail"]').click();
  }

  await page.reload({ waitUntil: "domcontentloaded" });
  await expectRealOnly();
  await toggle.check();
  await expect(examples.first()).toBeVisible();
  await expect.poll(async () => (await pins()).length).toBeGreaterThan(1);
});

test("the directory is linked from the static homepage", async ({ page, request }) => {
  const response = await request.get("/");
  expect(await response.text()).toContain(`<a href="${DISCOVERY_ORIGIN}/">Browse all quests</a>`);
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Browse all quests" })).toHaveAttribute("href", `${DISCOVERY_ORIGIN}/`);
});

test("enabled listing links open the modal normally and allow modified navigation", async ({ page }) => {
  await renderRealListing(page);
  const card = page.locator("#adventureGrid .adventure-card").filter({
    has: page.locator(`.adventure-title-link[data-id="${ACTIVITY_ID}"]`)
  });
  const title = card.locator(".adventure-title-link");
  const expectedUrl = `${DISCOVERY_ORIGIN}/activities/${ACTIVITY_ID}`;
  await expect(title).toHaveAttribute("href", expectedUrl);
  await expect(card.locator(".adventure-detail-link")).toHaveAttribute("href", expectedUrl);
  expect(await page.evaluate((id) => activityShareUrl(id), ACTIVITY_ID)).toBe(expectedUrl);

  const wasAlreadyPrevented = await title.evaluate((element) => {
    let prevented = null;
    window.addEventListener("click", (event) => {
      prevented = event.defaultPrevented;
      event.preventDefault();
    }, { once: true });
    element.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true, ctrlKey: true }));
    return prevented;
  });
  expect(wasAlreadyPrevented).toBe(false);
  await expect(page.locator("#detailModal")).not.toHaveAttribute("open", "");

  const originalUrl = page.url();
  await title.click();
  await expect(page.locator("#detailModal")).toHaveAttribute("open", "");
  expect(page.url()).toBe(originalUrl);

  const sampleUsesLegacyLink = await page.evaluate(() => {
    const sample = getAdventures().find((item) => item.isExample);
    return discoveryActivityUrl(sample) === "" && new URL(activityShareUrl(sample.id)).searchParams.get("activity") === sample.id;
  });
  expect(sampleUsesLegacyLink).toBe(true);
});
