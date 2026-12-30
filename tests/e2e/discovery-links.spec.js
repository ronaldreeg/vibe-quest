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

test("discovery controls stay aligned beside the filters and stack on narrow phones", async ({ page }) => {
  await page.route("**/supabase-client.js**", route => route.fulfill({ body: "" }));
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const heading = page.locator(".filter-bar .panel-heading");
  for (const width of [1440, 320]) {
    await page.setViewportSize({ width, height: 844 });
    await expect(heading.locator("h2")).toBeVisible();
    await expect(heading.locator(".roll-dice-button")).toHaveAccessibleName(/^roll the dice$/i);
    const layout = await heading.evaluate(panel => {
      const rect = selector => panel.querySelector(selector).getBoundingClientRect();
      const title = rect("h2");
      const dice = rect(".roll-dice-button");
      const row = rect(".example-toggle");
      const toggle = rect(".example-toggle #showExamples");
      const groups = panel.closest(".filter-bar").querySelector(".filter-groups").getBoundingClientRect();
      return {
        stacked: title.bottom <= dice.top && dice.bottom <= row.top,
        toggleOnRight: toggle.left > row.left + row.width / 2 && toggle.right <= row.right + 1,
        besideFilters: Math.max(title.right, row.right, dice.right) <= groups.left,
        aboveFilters: row.bottom <= groups.top,
        overflow: document.documentElement.scrollWidth - innerWidth
      };
    });
    expect(layout).toMatchObject({ stacked: true, toggleOnRight: true });
    expect(width === 320 ? layout.aboveFilters : layout.besideFilters).toBe(true);
    expect(layout.overflow).toBeLessThanOrEqual(1);
  }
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
