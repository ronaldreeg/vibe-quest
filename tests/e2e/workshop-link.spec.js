const { test, expect } = require('@playwright/test');
const { chooseWorkshopTool } = require('./workshop-menu');

async function expectWorkshopTabs(page, expectedRows) {
  await expect(page.locator('#shareView [data-workshop-toggle]')).toHaveCount(0);
  const tabs = page.locator('#workshopTools a[data-workshop-mode]:visible');
  await expect(tabs).toHaveCount(4);
  const rows = await tabs.evaluateAll(links => {
    const tops = links.map(link => link.getBoundingClientRect().top);
    return [...new Set(tops)].map(top => tops.filter(y => y === top).length);
  });
  expect(rows).toEqual(expectedRows);
}

test('a shared Workshop link opens directly and works with reload and browser navigation', async ({ page }) => {
  const appLoads = [];
  page.on('request', request => {
    if (!request.isNavigationRequest() || request.frame() !== page.mainFrame()) return;
    const url = new URL(request.url());
    if (url.pathname === '/' && url.searchParams.get('_vv_workshop') === '1') {
      appLoads.push(url.searchParams.get('_vv_workshop_load'));
    }
  });
  const response = await page.goto('/workshop?source=friend#hello', { waitUntil: 'domcontentloaded' });
  expect(response.ok()).toBeTruthy();
  await expect(page).toHaveURL(/\/workshop\/?\?source=friend#hello$/);
  await expect(page.locator('#shareView')).toBeVisible();
  await expect(page.locator('.nav-tabs-left [data-view="share"]')).toHaveClass(/is-active/);
  await expect(page.locator('#flyerCanvas')).toBeVisible();
  await expect.poll(() => page.locator('.brand-logo').evaluate(image => image.complete && image.naturalWidth > 0)).toBe(true);
  await expect.poll(() => page.evaluate(() => Boolean(window.vvVibetineraryStudio && window.vvIconStudio))).toBe(true);
  expect(await page.evaluate(() => accountRedirectUrl())).toBe(new URL('/', page.url()).href);
  expect(await page.evaluate(() => publicEditorialPhoto('site:assets/out-there/example.jpg')))
    .toBe(new URL('/assets/out-there/example.jpg', page.url()).href);

  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(page).toHaveURL(/\/workshop\/?\?source=friend#hello$/);
  await expect(page.locator('#shareView')).toBeVisible();
  // Reloading the Workshop must fetch a fresh app shell, while keeping its
  // cache-busting parameter out of the shareable URL.
  expect(appLoads).toHaveLength(2);
  expect(appLoads[0]).toBeTruthy();
  expect(appLoads[1]).toBeTruthy();
  expect(appLoads[1]).not.toBe(appLoads[0]);
  await expectWorkshopTabs(page, [4]);
  await chooseWorkshopTool(page, 'icon');
  await expect(page.locator('[data-workshop-panel="icon"]')).toBeVisible();

  await page.locator('.nav-tabs-left [data-view="discover"]').click();
  await expect(page.locator('.workspace')).toBeVisible();
  await expect(page).toHaveURL(/\/(?:\?[^#]*)?(?:#.*)?$/);
  await page.goBack();
  await expect(page.locator('[data-workshop-panel="icon"]')).toBeVisible();
  await expect(page).toHaveURL(/\/workshop\/gemcrafters\/?\?source=friend#hello$/);
  await page.goBack();
  await expect(page).toHaveURL(/\/workshop\/?\?source=friend#hello$/);
  await expect(page.locator('#flyerCanvas')).toBeVisible();
  await page.goForward();
  await expect(page.locator('[data-workshop-panel="icon"]')).toBeVisible();
  await page.goForward();
  await expect(page.locator('.workspace')).toBeVisible();
});

test('Workshop tabs and the header dropdown both switch tools on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/workshop', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('#shareView')).toBeVisible();
  await expect(page.locator('#flyerCanvas')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);

  await expectWorkshopTabs(page, [2, 2]);
  await chooseWorkshopTool(page, 'vibetinerary');
  await expect(page.locator('#vibetineraryCanvas')).toBeVisible();
  await expect(page.locator('#workshopTools [aria-current="page"]')).toHaveAttribute('data-workshop-mode', 'vibetinerary');
  await page.locator('.mobile-nav-toggle').click();
  await chooseWorkshopTool(page, 'vibe-code', '#mobileNavigation');
  await expect(page.locator('#mobileNavigation')).toBeHidden();
  await expect(page.locator('#workshopTools [aria-current="page"]')).toHaveAttribute('data-workshop-mode', 'vibe-code');
  await expect(page.locator('#vibeCodeCanvas')).toBeVisible();
  await expect(page).toHaveURL(/\/workshop\/vibe-code\/?$/);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(page.locator('#vibeCodeCanvas')).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(1);
});

test('Workshop links do not inherit a shared activity', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('#adventureGrid .adventure-card').first()).toBeVisible();
  const exampleId = await page.evaluate(() => getAdventures().find(item => item.isExample)?.id);
  expect(exampleId).toBeTruthy();
  await page.goto(`/?activity=${encodeURIComponent(exampleId)}&source=friend`, { waitUntil: 'domcontentloaded' });
  await expect(page.locator('#detailModal')).toHaveAttribute('open', '');
  await page.locator('[data-action="close-detail"]').click();
  await chooseWorkshopTool(page, 'flyer', '.nav-tabs-left');
  await expect(page.locator('#shareView')).toBeVisible();
  await expect(page).toHaveURL(/\/workshop\/flyer\/?\?source=friend$/);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(page.locator('#shareView')).toBeVisible();
  await expect(page.locator('#detailModal')).not.toHaveAttribute('open', '');
  await page.goBack();
  await expect.poll(() => new URL(page.url()).searchParams.get('activity')).toBe(exampleId);
  await expect.poll(() => new URL(page.url()).searchParams.get('source')).toBe('friend');
});

const tools = [
  ['flyer', 'flyer', '#flyerCanvas'],
  ['vibetinerary', 'vibetinerary', '#vibetineraryCanvas'],
  ['vibe-code', 'vibe-code', '#vibeCodeCanvas'],
  ['gemcrafters', 'icon', '#iconCanvas']
];

for (const [slug, mode, canvas] of tools) {
  test(`shared /workshop/${slug} link opens the selected tool after reload`, async ({ page }) => {
    const path = `/workshop/${slug}`;
    const panel = page.locator(`[data-workshop-panel="${mode}"]`);
    const link = page.locator(`#shareView a[data-workshop-mode="${mode}"]`);
    await page.goto(path, { waitUntil: 'domcontentloaded' });
    await expect(panel).toBeVisible();
    await expect(page).toHaveURL(new RegExp(`${path}/?$`));
    await page.reload({ waitUntil: 'domcontentloaded' });
    await expect(panel.locator(canvas)).toBeVisible();
    await expect(page.locator('[data-workshop-panel]:visible')).toHaveCount(1);
    await expect(page).toHaveURL(new RegExp(`${path}/?$`));
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('aria-current', 'page');
    expect(await link.evaluate(a => a.href)).toMatch(new RegExp(`${path}/?$`));
  });
}

test('switching Workshop tools preserves drafts and creates a history entry for each tool', async ({ page }) => {
  await page.goto('/workshop/flyer', { waitUntil: 'domcontentloaded' });
  const title = page.locator('[name="flyerTitle"]');
  const destination = page.locator('#vibeCodeDestination');
  await title.fill('An unfinished flyer');
  await chooseWorkshopTool(page, 'vibe-code');
  await expect(page).toHaveURL(/\/workshop\/vibe-code\/?$/);
  await destination.fill('https://example.org/my-event');
  const currentTab = page.locator('#workshopTools [aria-current="page"]');
  await expect(currentTab).toHaveAttribute('data-workshop-mode', 'vibe-code');

  await page.goBack();
  await expect(page).toHaveURL(/\/workshop\/flyer\/?$/);
  await expect(currentTab).toHaveAttribute('data-workshop-mode', 'flyer');
  await expect(title).toBeVisible();
  await expect(title).toHaveValue('An unfinished flyer');
  await page.goForward();
  await expect(page).toHaveURL(/\/workshop\/vibe-code\/?$/);
  await expect(currentTab).toHaveAttribute('data-workshop-mode', 'vibe-code');
  await expect(destination).toBeVisible();
  await expect(destination).toHaveValue('https://example.org/my-event');
});
