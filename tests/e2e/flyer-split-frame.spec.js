const { test, expect } = require('@playwright/test');
const { chooseWorkshopTool } = require('./workshop-menu');
const fs = require('fs');

test('split frame preserves photo positioning and flyer details through export', async ({ page }) => {
  await page.route('**/supabase-client.js**', route => route.fulfill({ status: 200, body: '' }));
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await chooseWorkshopTool(page, 'flyer', '.nav-tabs-left');
  await page.locator('[data-flyer-layout="split"]').click();
  await page.evaluate(() => document.fonts.ready);

  // A wide two-color image makes the crop-position controls observable.
  const image = await page.evaluate(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1800;
    canvas.height = 450;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ff0000';
    ctx.fillRect(0, 0, 900, 450);
    ctx.fillStyle = '#0000ff';
    ctx.fillRect(900, 0, 900, 450);
    return canvas.toDataURL('image/png').split(',')[1];
  });
  await page.locator('#flyerPhotoInput').setInputFiles({
    name: 'wide.png', mimeType: 'image/png', buffer: Buffer.from(image, 'base64')
  });
  await expect(page.locator('#flyerPhotoX')).toBeEnabled();
  await expect(page.locator('#flyerStatus')).toContainText('Photo added');
  const canvas = page.locator('#flyerCanvas');
  const photoPixel = () => canvas.evaluate(el => Array.from(el.getContext('2d').getImageData(150, 400, 1, 1).data));
  await page.locator('#flyerPhotoX').fill('0');
  const left = await photoPixel();
  await page.locator('#flyerPhotoX').fill('100');
  const right = await photoPixel();
  expect(left[0]).toBeGreaterThan(left[2]);
  expect(right[2]).toBeGreaterThan(right[0]);

  const fields = {
    flyerTitle: 'Sunset Market',
    flyerKicker: 'Local discovery',
    flyerDetails: 'Friday / 7 PM / Austin',
    flyerNote: 'A small, friendly evening market.'
  };
  for (const [name, value] of Object.entries(fields)) {
    await page.locator(`#flyerForm [name="${name}"]`).fill(value);
  }
  await page.locator('#flyerSubheaderSize').fill('130');
  await expect(page.locator('#flyerSubheaderSizeValue')).toHaveText('130%');

  // Observe text sent to the actual canvas without depending on its coordinates.
  const drawn = await canvas.evaluate(el => {
    const ctx = el.getContext('2d');
    const original = ctx.fillText;
    const text = [];
    ctx.fillText = function (value, ...args) {
      text.push(String(value));
      return original.call(this, value, ...args);
    };
    try { window.vvFlyerStudio.render(); } finally { ctx.fillText = original; }
    return text.join(' ');
  });
  for (const value of Object.values(fields)) expect(drawn.toLowerCase()).toContain(value.toLowerCase());

  const defaultStyle = await canvas.evaluate(el => el.toDataURL());
  await page.locator('[data-flyer-symbol="mark-3"]').click();
  expect(await canvas.evaluate(el => el.toDataURL())).not.toBe(defaultStyle);
  const alternateGem = await canvas.evaluate(el => el.toDataURL());
  await page.locator('[data-flyer-accent="#f45077"]').click();
  expect(await canvas.evaluate(el => el.toDataURL())).not.toBe(alternateGem);

  const split = await canvas.evaluate(el => el.toDataURL());
  for (const layout of ['full', 'signal']) {
    await page.locator(`[data-flyer-layout="${layout}"]`).click();
    await expect(page.locator(`[data-flyer-layout="${layout}"]`)).toHaveAttribute('aria-pressed', 'true');
    expect(await canvas.evaluate(el => el.toDataURL())).not.toBe(split);
  }
  await page.locator('[data-flyer-layout="split"]').click();
  expect(await canvas.evaluate(el => el.toDataURL())).toBe(split);
  await expect(page.locator('#flyerPhotoX')).toHaveValue('100');
  for (const [name, value] of Object.entries(fields)) {
    await expect(page.locator(`#flyerForm [name="${name}"]`)).toHaveValue(value);
  }

  const [download] = await Promise.all([
    page.waitForEvent('download'), page.locator('[data-flyer-action="download"]').click()
  ]);
  expect(download.suggestedFilename()).toMatch(/sunset-market-vibe-quest\.png$/);
  const data = fs.readFileSync(await download.path()).toString('base64');
  const samePixels = await canvas.evaluate(async (el, base64) => {
    const photo = new Image();
    photo.src = `data:image/png;base64,${base64}`;
    await photo.decode();
    const out = document.createElement('canvas');
    out.width = el.width;
    out.height = el.height;
    const output = out.getContext('2d');
    output.drawImage(photo, 0, 0);
    const exported = output.getImageData(0, 0, out.width, out.height).data;
    const preview = el.getContext('2d').getImageData(0, 0, out.width, out.height).data;
    return exported.every((value, i) => value === preview[i]);
  }, data);
  expect(samePixels).toBe(true);
});
