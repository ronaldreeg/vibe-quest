const { test, expect } = require("@playwright/test");

test("a shared example opens without changing a visitor’s hidden examples setting", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.route("**/supabase-client.js**", route => route.fulfill({ body: "" }));
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const toggle = page.getByRole("switch", { name: "Show examples" });
  await toggle.uncheck();
  await expect(page.locator("#adventureGrid .empty-state")).toContainText("No community listings");
  await expect(page.locator("#realMap .leaflet-marker-icon")).toHaveCount(0);

  await page.goto("/?activity=savannah-laundromat-chess", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#detailModal h2")).toHaveText("Checkmate at the Laundromat");
  await expect(page.locator("#detailModal .example-listing-note")).toContainText("Example listing");
  await expect(page.locator("#adventureGrid .example-badge")).toHaveCount(0);
  await page.getByRole("button", { name: "Show examples on map" }).click();
  await expect(toggle).toBeChecked();
  await expect(page.locator('#adventureGrid .adventure-card[data-id="savannah-laundromat-chess"] .example-badge')).toBeVisible();
});

test("rural examples stay labeled and shareable when scouting different towns", async ({ page }) => {
  await page.route("**/supabase-client.js**", route => route.fulfill({ body: "" }));
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const search = page.locator("#locationInput");
  const card = id => page.locator(`#adventureGrid .adventure-card[data-id="${id}"]`);

  for (const [city, id] of [["Medora, ND", "medora-ping-pong"], ["Forks, WA", "forks-mushroom-portraits"]]) {
    await search.fill(city);
    await search.press("Enter");
    await expect(card(id).getByText("Example", { exact: true })).toBeVisible();
    await expect.poll(() => page.evaluate(id => {
      const pin = mapMarkers.find(marker => marker.vvAdventureId === id);
      return Boolean(pin && map.hasLayer(pin) && map.getBounds().contains(pin.getLatLng()));
    }, id)).toBe(true);

    await card(id).locator(".adventure-title-link").click();
    await expect(page.locator("#detailModal").getByText("Example listing", { exact: true })).toBeVisible();
    expect(await page.evaluate(id => activityShareUrl(id), id)).toBe(`https://www.vibe-quest.net/?activity=${id}`);
    await page.locator('[data-action="close-detail"]').click();
  }
  await expect(card("medora-ping-pong")).toHaveCount(0);
});

test("city walks and weekly studio tours appear under Tours & Culture and respect Show examples", async ({ page }) => {
  await page.route("**/supabase-client.js**", route => route.fulfill({ body: "" }));
  await page.goto("/", { waitUntil: "domcontentloaded" });
  const tours = page.locator("#typeFilters").getByRole("button", { name: "Tours & Culture" });
  await tours.click();
  await expect(tours).toHaveAttribute("aria-pressed", "true");

  const studios = [
    "east-austin-poster-crawl", "santa-fe-clay-walk", "milwaukee-neighborhood-rug",
    "tacoma-doodle-to-glass", "paducah-still-wet"
  ];
  const ids = [
    "san-francisco-bay-windows", "chicago-bridge-balance", "philadelphia-ghost-signs",
    "los-angeles-foley-walk", "queens-bakery-dawn", ...studios
  ];
  const card = id => page.locator(`#adventureGrid .adventure-card[data-id="${id}"]`);
  for (const id of ids) {
    await expect(card(id).getByText("Example", { exact: true })).toBeVisible();
  }
  await page.locator('[data-vibe-filter="Creative"]').click();
  for (const id of studios) {
    await expect(card(id).getByText("Free", { exact: true })).toBeVisible();
  }
  await card(studios[0]).locator(".adventure-title-link").click();
  await expect(page.locator("#detailModal")).toContainText("Every Saturday");
  await page.locator('[data-action="close-detail"]').click();
  await page.locator('[data-vibe-filter="All"]').click();
  await page.getByRole("switch", { name: "Show examples" }).uncheck();
  for (const id of ids) await expect(card(id)).toHaveCount(0);
});

test("Wholesome includes neighborhood meetups and Free excludes shared bowling costs", async ({ page }) => {
  await page.route("**/supabase-client.js**", route => route.fulfill({ body: "" }));
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await page.locator('[data-vibe-filter="Wholesome"]').click();
  const card = id => page.locator(`#adventureGrid .adventure-card[data-id="${id}"]`);
  const free = ["boise-birding", "richmond-walk-with-gus", "des-moines-catch", "athens-library-puzzle"];
  const bowling = card("tulsa-bowling-club");
  await expect(bowling.locator(".example-badge")).toBeVisible();
  await expect(bowling).toContainText("Split the lane");
  await page.locator('[data-type-filter="Free"]').click();
  await expect(bowling).toHaveCount(0);
  for (const id of free) await expect(card(id).locator(".example-badge")).toBeVisible();
});

for (const width of [320, 375]) {
  test(`the national overview keeps example pins separate and labeled at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.route("**/supabase-client.js**", route => route.fulfill({ body: "" }));
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(page.locator('#adventureGrid [data-id="medora-ping-pong"]').first()).toBeVisible();
    await expect.poll(() => page.evaluate(() => state.mapBrowseActive)).toBe(true);

    const result = await page.evaluate(() => {
      const pins = mapMarkers.filter(marker => EXAMPLE_ADVENTURES.some(a => a.id === marker.vvAdventureId));
      const frame = map.getContainer().getBoundingClientRect();
      const boxes = pins.map(marker => marker.getElement().getBoundingClientRect());
      const overlaps = boxes.some((a, index) => boxes.slice(index + 1).some(b =>
        a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom
      ));
      return {
        overlaps,
        allPresent: pins.length === EXAMPLE_ADVENTURES.length,
        labeled: pins.every(pin => pin.getTooltip().getContent().includes("Example")),
        tappable: boxes.every(box => box.width >= 24 && box.height >= 24),
        placed: boxes.every(box => box.left >= frame.left && box.right <= frame.right &&
          box.top >= frame.top && box.bottom <= frame.bottom)
      };
    });
    expect(result).toEqual({
      overlaps: false, allPresent: true, labeled: true, tappable: true, placed: true
    });
  });
}
