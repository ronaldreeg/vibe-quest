const { test, expect } = require('@playwright/test');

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
  await page.locator('[data-workshop-mode="icon"]').click();
  await expect(page.locator('[data-workshop-panel="icon"]')).toBeVisible();

  await page.locator('.nav-tabs-left [data-view="discover"]').click();
  await expect(page.locator('.workspace')).toBeVisible();
  await expect(page).toHaveURL(/\/(?:\?[^#]*)?(?:#.*)?$/);
  await page.goBack();
  await expect(page.locator('#shareView')).toBeVisible();
  await expect(page).toHaveURL(/\/workshop\/?\?source=friend#hello$/);
  await page.goForward();
  await expect(page.locator('.workspace')).toBeVisible();
});

test('a shared Workshop link opens on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/workshop', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('#shareView')).toBeVisible();
  await expect(page.locator('#flyerCanvas')).toBeVisible();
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
  await page.locator('.nav-tabs-left [data-view="share"]').click();
  await expect(page.locator('#shareView')).toBeVisible();
  await expect(page).toHaveURL(/\/workshop\/?\?source=friend$/);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(page.locator('#shareView')).toBeVisible();
  await expect(page.locator('#detailModal')).not.toHaveAttribute('open', '');
  await page.goBack();
  await expect.poll(() => new URL(page.url()).searchParams.get('activity')).toBe(exampleId);
  await expect.poll(() => new URL(page.url()).searchParams.get('source')).toBe('friend');
});
