const { test, expect } = require('@playwright/test');
const fs = require('fs');

test('the Vibetinerary list keeps its photo, six stops, accent and chosen gem through export', async ({ page }) => {
  await page.route('**/supabase-client.js**', route => route.fulfill({ status: 200, body: '' }));
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.locator('.nav-tabs-left [data-view="share"]').click();
  await page.locator('[data-workshop-mode="vibetinerary"]').click();
  await page.locator('[data-vibetinerary-layout="list"]').click();
  await page.evaluate(async () => {
    await document.fonts.ready;
    for (const src of [
      './assets/brand/vibe-marks-sept25.svg?v=20260925-v2',
      './assets/brand/vibe-quest-wordmark-transparent.svg?v=20261208-v1'
    ]) {
      const image = new Image(); image.src = src; await image.decode();
    }
  });

  const canvas = page.locator('#vibetineraryCanvas');
  const title = page.locator('[name="vibetineraryTitle"]');
  const intro = page.locator('[name="vibetineraryIntro"]');
  await title.fill('A day of good surprises');
  await intro.fill('Meet up, wander, and see what we find.');
  const add = page.locator('[data-vibetinerary-action="add"]');
  for (let i = 0; i < 3; i++) await add.click();
  const points = page.locator('[data-vibetinerary-point]');
  await expect(points).toHaveCount(6);
  const sixthName = points.nth(5).locator('[data-point-field="name"]');
  const sixthNote = points.nth(5).locator('[data-point-field="note"]');
  await sixthName.fill('A final good find');
  await sixthNote.fill('Save a little room for one last surprise.');

  const drawn = await canvas.evaluate(el => {
    const ctx = el.getContext('2d'), original = ctx.fillText, lines = [];
    ctx.fillText = function (value, ...args) { lines.push(String(value)); return original.call(this, value, ...args); };
    try { window.vvVibetineraryStudio.render(); } finally { ctx.fillText = original; }
    return lines.join(' ');
  });
  for (const value of ['VIBETINERARY', '6 POINTS / ONE GOOD DAY', 'GET OUT THERE', 'A day of good surprises', 'A final good find', 'Save a little room for one last surprise.']) {
    expect(drawn.toLowerCase()).toContain(value.toLowerCase());
  }
  expect(drawn).not.toContain('VIBE COMBO');

  const beforePhoto = await canvas.evaluate(el => Array.from(el.getContext('2d').getImageData(500, 180, 1, 1).data));
  const photo = await page.evaluate(() => {
    const c = document.createElement('canvas'); c.width = 120; c.height = 120;
    const ctx = c.getContext('2d'); ctx.fillStyle = '#ff0044'; ctx.fillRect(0, 0, c.width, c.height);
    return c.toDataURL('image/png').split(',')[1];
  });
  await page.locator('#vibetineraryPhotoInput').setInputFiles({ name: 'photo.png', mimeType: 'image/png', buffer: Buffer.from(photo, 'base64') });
  await expect(page.locator('[data-vibetinerary-action="clear-photo"]')).toBeVisible();
  expect(await canvas.evaluate(el => Array.from(el.getContext('2d').getImageData(500, 180, 1, 1).data))).not.toEqual(beforePhoto);

  const gems = page.locator('[data-vibetinerary-gem]');
  await expect(gems).toHaveCount(7);
  const variants = new Set();
  for (let i = 0; i < 7; i++) {
    const gem = page.locator(`[data-vibetinerary-gem="${i}"]`);
    await gem.click();
    await expect(gem).toHaveAttribute('aria-pressed', 'true');
    variants.add(await canvas.evaluate(el => {
      const c = document.createElement('canvas'); c.width = 220; c.height = 220;
      c.getContext('2d').drawImage(el, 860, 1130, 220, 220, 0, 0, 220, 220);
      return c.toDataURL();
    }));
  }
  expect(variants.size).toBe(7);
  const beforeAccent = await canvas.evaluate(el => el.toDataURL());
  await page.locator('[data-vibetinerary-accent="#f45077"]').click();
  expect(await canvas.evaluate(el => el.toDataURL())).not.toBe(beforeAccent);
  const list = await canvas.evaluate(el => el.toDataURL());

  await page.locator('[data-vibetinerary-layout="map"]').click();
  await expect(page.locator('[data-vibetinerary-gem-options]')).toBeHidden();
  await expect(sixthName).toHaveValue('A final good find');
  await page.locator('[data-vibetinerary-layout="list"]').click();
  await expect(page.locator('[data-vibetinerary-gem="6"]')).toHaveAttribute('aria-pressed', 'true');
  await expect(sixthNote).toHaveValue('Save a little room for one last surprise.');
  expect(await canvas.evaluate(el => el.toDataURL())).toBe(list);

  const [download] = await Promise.all([
    page.waitForEvent('download'), page.locator('[data-vibetinerary-action="download"]').click()
  ]);
  const data = fs.readFileSync(await download.path()).toString('base64');
  const samePixels = await canvas.evaluate(async (el, base64) => {
    const image = new Image(); image.src = `data:image/png;base64,${base64}`; await image.decode();
    const c = document.createElement('canvas'); c.width = el.width; c.height = el.height;
    const output = c.getContext('2d'); output.drawImage(image, 0, 0);
    const exported = output.getImageData(0, 0, c.width, c.height).data;
    const preview = el.getContext('2d').getImageData(0, 0, c.width, c.height).data;
    return exported.every((value, i) => value === preview[i]);
  }, data);
  expect(samePixels).toBe(true);
});

test('the quest gems can be selected and reset on a mobile portrait screen', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.route('**/supabase-client.js**', route => route.fulfill({ status: 200, body: '' }));
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.locator('.mobile-nav-toggle').click();
  await page.locator('#mobileNavigation [data-view="share"]').click();
  await page.locator('[data-workshop-mode="vibetinerary"]').click();
  await page.locator('[data-vibetinerary-layout="list"]').click();
  const gems = page.locator('[data-vibetinerary-gem]');
  await expect(gems).toHaveCount(7);
  await expect(gems.nth(0)).toHaveAttribute('aria-pressed', 'true');
  for (let i = 0; i < 7; i++) {
    const gem = gems.nth(i);
    await gem.scrollIntoViewIfNeeded();
    await expect(gem).toBeVisible();
    const box = await gem.boundingBox();
    expect(box.x).toBeGreaterThanOrEqual(0);
    expect(box.x + box.width).toBeLessThanOrEqual(390);
    await gem.click();
    await expect(gem).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('[data-vibetinerary-gem][aria-pressed="true"]')).toHaveCount(1);
  }
  await page.locator('[data-vibetinerary-action="reset"]').click();
  await expect(gems.nth(0)).toHaveAttribute('aria-pressed', 'true');
  await expect(gems.nth(6)).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('[data-vibetinerary-point]')).toHaveCount(3);
});
