const { test, expect } = require('@playwright/test');
const { chooseWorkshopTool } = require('./workshop-menu');
const fs = require('fs');

test('Signal Block preserves its photo, details and gem through download', async ({ page }) => {
  await page.route('**/supabase-client.js**', route => route.fulfill({ status: 200, body: '' }));
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await chooseWorkshopTool(page, 'flyer', '.nav-tabs-left');
  await page.locator('[data-flyer-layout="signal"]').click();
  await page.evaluate(async () => {
    await document.fonts.ready;
    const gem = new Image(); gem.src = './assets/brand/vibe-marks-sept25.svg?v=20260925-v2'; await gem.decode();
    const logo = new Image(); logo.src = './assets/brand/vibe-quest-wordmark-transparent.svg?v=20261208-v1'; await logo.decode();
  });

  const image = await page.evaluate(() => {
    const c = document.createElement('canvas'); c.width = 1800; c.height = 450;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#ff0000'; ctx.fillRect(0, 0, 900, 450);
    ctx.fillStyle = '#0000ff'; ctx.fillRect(900, 0, 900, 450);
    return c.toDataURL('image/png').split(',')[1];
  });
  await page.locator('#flyerPhotoInput').setInputFiles({
    name: 'wide.png', mimeType: 'image/png', buffer: Buffer.from(image, 'base64')
  });
  await expect(page.locator('#flyerStatus')).toContainText('Photo added');
  const canvas = page.locator('#flyerCanvas');
  const background = () => canvas.evaluate(el => Array.from(el.getContext('2d').getImageData(400, 180, 1, 1).data));
  await page.locator('#flyerPhotoX').fill('0');
  const left = await background();
  await page.locator('#flyerPhotoX').fill('100');
  const right = await background();
  expect(left[0]).toBeGreaterThan(left[2]);
  expect(right[2]).toBeGreaterThan(right[0]);

  // A visible orange-and-cream brand lockup appears in the top-left area.
  const logoPixels = await canvas.evaluate(el => {
    const pixels = el.getContext('2d').getImageData(40, 0, 260, 108).data;
    let orange = 0, cream = 0;
    for (let i = 0; i < pixels.length; i += 4) {
      const [r, g, b] = [pixels[i], pixels[i + 1], pixels[i + 2]];
      if (r > 180 && g > 40 && g < 170 && b < 100) orange++;
      if (r > 180 && g > 160 && b > 130) cream++;
    }
    return { orange, cream };
  });
  expect(logoPixels.orange).toBeGreaterThan(20);
  expect(logoPixels.cream).toBeGreaterThan(20);

  const fields = {
    flyerTitle: 'Sunset Market', flyerKicker: 'Local discovery',
    flyerDetails: 'Friday / 7 PM / Austin', flyerNote: 'A small, friendly evening market.'
  };
  for (const [name, value] of Object.entries(fields)) {
    await page.locator(`#flyerForm [name="${name}"]`).fill(value);
  }
  const text = await canvas.evaluate(el => {
    const ctx = el.getContext('2d'), original = ctx.fillText, lines = [];
    ctx.fillText = function (value, ...args) { lines.push(String(value)); return original.call(this, value, ...args); };
    try { window.vvFlyerStudio.render(); } finally { ctx.fillText = original; }
    return lines.join(' ');
  });
  expect(text).toContain('GET OUT THERE');
  for (const value of Object.values(fields)) expect(text.toLowerCase()).toContain(value.toLowerCase());

  const variants = new Set();
  for (let i = 1; i <= 7; i++) {
    await page.locator(`[data-flyer-symbol="mark-${i}"]`).click();
    variants.add(await canvas.evaluate(el => el.toDataURL()));
  }
  expect(variants.size).toBe(7);
  const beforeColor = await canvas.evaluate(el => el.toDataURL());
  await page.locator('[data-flyer-accent="#f45077"]').click();
  const signal = await canvas.evaluate(el => el.toDataURL());
  expect(signal).not.toBe(beforeColor);
  for (const layout of ['full', 'split']) {
    await page.locator(`[data-flyer-layout="${layout}"]`).click();
    expect(await canvas.evaluate(el => el.toDataURL())).not.toBe(signal);
  }
  await page.locator('[data-flyer-layout="signal"]').click();
  expect(await canvas.evaluate(el => el.toDataURL())).toBe(signal);
  await expect(page.locator('#flyerPhotoX')).toHaveValue('100');
  for (const [name, value] of Object.entries(fields)) {
    await expect(page.locator(`#flyerForm [name="${name}"]`)).toHaveValue(value);
  }

  const [download] = await Promise.all([
    page.waitForEvent('download'), page.locator('[data-flyer-action="download"]').click()
  ]);
  const base64 = fs.readFileSync(await download.path()).toString('base64');
  const samePixels = await canvas.evaluate(async (el, data) => {
    const photo = new Image(); photo.src = `data:image/png;base64,${data}`; await photo.decode();
    const out = document.createElement('canvas'); out.width = el.width; out.height = el.height;
    const ctx = out.getContext('2d'); ctx.drawImage(photo, 0, 0);
    const exported = ctx.getImageData(0, 0, out.width, out.height).data;
    const preview = el.getContext('2d').getImageData(0, 0, out.width, out.height).data;
    return exported.every((value, i) => value === preview[i]);
  }, base64);
  expect(samePixels).toBe(true);
});

test('Signal Block keeps long titles and notes above the footer', async ({ page }) => {
  await page.route('**/supabase-client.js**', route => route.fulfill({ status: 200, body: '' }));
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await chooseWorkshopTool(page, 'flyer', '.nav-tabs-left');
  await page.locator('[data-flyer-layout="signal"]').click();
  await page.evaluate(() => document.fonts.ready);
  await page.locator('#flyerSubheaderSize').fill('180');
  const note = 'W'.repeat(150);
  await page.locator('#flyerNote').fill(note);
  for (const title of ['W'.repeat(72), 'WONDERFUL WONDERFUL WONDERFUL WONDERFUL']) {
    await page.locator('#flyerForm [name="flyerTitle"]').fill(title);
    const lines = await page.locator('#flyerCanvas').evaluate(el => {
      const ctx = el.getContext('2d'), original = ctx.fillText, result = [];
      ctx.fillText = function (value, x, y, ...args) {
        if (/^[WONDERFUL ]+$/.test(String(value))) result.push({ value: String(value), y });
        return original.call(this, value, x, y, ...args);
      };
      try { window.vvFlyerStudio.render(); } finally { ctx.fillText = original; }
      return result;
    });
    expect(lines.map(line => line.value).join('').replace(/\s/g, '')).toBe((title + note).replace(/\s/g, ''));
    expect(Math.max(...lines.map(line => line.y))).toBeLessThan(922);
  }
});
