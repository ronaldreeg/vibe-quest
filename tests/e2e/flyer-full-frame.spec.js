const { test, expect } = require('@playwright/test');
const { chooseWorkshopTool } = require('./workshop-menu');
const fs = require('fs');

test('full frame keeps the selected photo, copy, colors and gem through download', async ({ page }) => {
  await page.route('**/supabase-client.js**', route => route.fulfill({ status: 200, body: '' }));
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await chooseWorkshopTool(page, 'flyer', '.nav-tabs-left');
  await page.locator('[data-flyer-layout="full"]').click();
  await page.evaluate(async () => {
    await document.fonts.ready;
    const image = new Image();
    image.src = './assets/brand/vibe-marks-sept25.svg?v=20260925-v2';
    await image.decode();
  });

  // The contrasting sides of this image make the crop-position control observable.
  const image = await page.evaluate(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1800;
    canvas.height = 450;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#ff0000'; ctx.fillRect(0, 0, 900, 450);
    ctx.fillStyle = '#0000ff'; ctx.fillRect(900, 0, 900, 450);
    return canvas.toDataURL('image/png').split(',')[1];
  });
  await page.locator('#flyerPhotoInput').setInputFiles({
    name: 'wide.png', mimeType: 'image/png', buffer: Buffer.from(image, 'base64')
  });
  await expect(page.locator('#flyerStatus')).toContainText('Photo added');
  const canvas = page.locator('#flyerCanvas');
  const backgroundPixel = () => canvas.evaluate(el => Array.from(el.getContext('2d').getImageData(150, 400, 1, 1).data));
  await page.locator('#flyerPhotoX').fill('0');
  const left = await backgroundPixel();
  await page.locator('#flyerPhotoX').fill('100');
  const right = await backgroundPixel();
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
  expect(drawn).toContain('GET OUT THERE');
  for (const value of Object.values(fields)) expect(drawn.toLowerCase()).toContain(value.toLowerCase());

  // Each existing gem choice should change the artwork in the lower-right corner.
  const gemImages = new Set();
  for (let i = 1; i <= 7; i++) {
    await page.locator(`[data-flyer-symbol="mark-${i}"]`).click();
    const pixels = await canvas.evaluate(el => {
      const region = document.createElement('canvas');
      region.width = 260; region.height = 250;
      region.getContext('2d').drawImage(el, 820, 1100, 260, 250, 0, 0, 260, 250);
      return region.toDataURL();
    });
    gemImages.add(pixels);
  }
  expect(gemImages.size).toBe(7);

  const full = await canvas.evaluate(el => el.toDataURL());
  await page.locator('[data-flyer-accent="#f45077"]').click();
  expect(await canvas.evaluate(el => el.toDataURL())).not.toBe(full);
  const colored = await canvas.evaluate(el => el.toDataURL());
  await page.locator('[data-flyer-layout="split"]').click();
  expect(await canvas.evaluate(el => el.toDataURL())).not.toBe(colored);
  await page.locator('[data-flyer-layout="full"]').click();
  expect(await canvas.evaluate(el => el.toDataURL())).toBe(colored);
  await expect(page.locator('#flyerPhotoX')).toHaveValue('100');
  for (const [name, value] of Object.entries(fields)) {
    await expect(page.locator(`#flyerForm [name="${name}"]`)).toHaveValue(value);
  }

  const [download] = await Promise.all([
    page.waitForEvent('download'), page.locator('[data-flyer-action="download"]').click()
  ]);
  const data = fs.readFileSync(await download.path()).toString('base64');
  const samePixels = await canvas.evaluate(async (el, base64) => {
    const image = new Image();
    image.src = `data:image/png;base64,${base64}`;
    await image.decode();
    const out = document.createElement('canvas'); out.width = el.width; out.height = el.height;
    const output = out.getContext('2d'); output.drawImage(image, 0, 0);
    const exported = output.getImageData(0, 0, out.width, out.height).data;
    const preview = el.getContext('2d').getImageData(0, 0, out.width, out.height).data;
    return exported.every((value, index) => value === preview[index]);
  }, data);
  expect(samePixels).toBe(true);
});

test('full frame fits maximum-length wide text without hiding any of it', async ({ page }) => {
  await page.route('**/supabase-client.js**', route => route.fulfill({ status: 200, body: '' }));
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await chooseWorkshopTool(page, 'flyer', '.nav-tabs-left');
  await page.locator('[data-flyer-layout="full"]').click();
  await page.evaluate(() => document.fonts.ready);
  await page.locator('#flyerForm [name="flyerTitle"]').fill('W'.repeat(72));
  await page.locator('#flyerForm [name="flyerNote"]').fill('W'.repeat(150));
  await page.locator('#flyerSubheaderSize').fill('180');

  const text = await page.locator('#flyerCanvas').evaluate(el => {
    const context = el.getContext('2d');
    const original = context.fillText;
    const lines = [];
    context.fillText = function (value, ...args) {
      if (/^[W. ]+$/.test(String(value))) lines.push(String(value));
      return original.call(this, value, ...args);
    };
    try { window.vvFlyerStudio.render(); } finally { context.fillText = original; }
    return lines.join('').replace(/\s/g, '');
  });
  expect(text).toBe('W'.repeat(72 + 150));
});
