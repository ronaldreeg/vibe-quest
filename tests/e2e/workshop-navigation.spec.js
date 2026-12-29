const { test, expect } = require('@playwright/test');
const { chooseWorkshopTool } = require('./workshop-menu');

test('Copy tool link shares only the public tool address', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText: async url => { window.copiedTool = url; } }
    });
  });
  await page.goto('/workshop/vibe-code?source=friend#hello');
  await page.locator('#vibeCodeDestination').fill('https://example.org/private-draft');
  const copy = page.getByRole('button', { name: 'Copy tool link' });
  await copy.click();
  await expect.poll(() => page.evaluate(() => window.copiedTool)).toBe('https://www.vibe-quest.net/workshop/vibe-code');
  await chooseWorkshopTool(page, 'icon');
  await copy.click();
  await expect.poll(() => page.evaluate(() => window.copiedTool)).toBe('https://www.vibe-quest.net/workshop/gemcrafters');
});

test('Workshop links support keyboard navigation, dismissal and opening a new tab', async ({ page }) => {
  await page.goto('/');
  const button = page.locator('.nav-tabs-left [data-workshop-toggle]');
  const list = page.locator('#navWorkshopTools');
  await button.press('ArrowDown');
  await expect(list.locator('a').first()).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(list.locator('a').last()).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(list).toBeHidden();
  await expect(button).toBeFocused();
  await button.click();
  await page.locator('.hero-subtitle').click();
  await expect(list).toBeHidden();
  await button.click();
  const tabPromise = page.context().waitForEvent('page');
  await list.locator('[data-workshop-mode="vibe-code"]').click({ modifiers: ['ControlOrMeta'] });
  const tab = await tabPromise;
  await expect(tab.locator('#vibeCodeCanvas')).toBeVisible();
  await expect(page.locator('.workspace')).toBeVisible();
  await tab.close();
});

test('Escape closes only the innermost menu on mobile', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('/');
  const nav = page.locator('.mobile-nav-toggle');
  const button = page.locator('#mobileNavigation [data-workshop-toggle]');
  await nav.click();
  await button.click();
  await expect(page.locator('#mobileWorkshopTools')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(button).toBeFocused();
  await expect(button).toHaveAttribute('aria-expanded', 'false');
  await page.keyboard.press('Escape');
  await expect(nav).toBeFocused();
  await expect(page.locator('#mobileNavigation')).toBeHidden();
});

test('a visitor who opens a Workshop link needs no location until visiting Discover', async ({ page }) => {
  await page.route('**/supabase-client.js**', route => route.fulfill({ body: '' }));
  await page.addInitScript(() => {
    window.locationRequests = 0;
    navigator.geolocation.getCurrentPosition = () => { window.locationRequests++; };
  });
  await page.goto('/workshop/gemcrafters');
  await expect(page.locator('#iconCanvas')).toBeVisible();
  await chooseWorkshopTool(page, 'flyer');
  expect(await page.evaluate(() => window.locationRequests)).toBe(0);
  await page.locator('.nav-tabs-left [data-view="discover"]').click();
  await expect.poll(() => page.evaluate(() => window.locationRequests)).toBe(1);
});
