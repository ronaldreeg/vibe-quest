const { test, expect } = require('@playwright/test');
const { chooseWorkshopTool } = require('./workshop-menu');

async function pixel(page, x, y) {
  return page.evaluate(async ({ x, y }) => {
    const bitmap = await createImageBitmap(await window.vvIconStudio.getBadgeBlob());
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 512;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(bitmap, 0, 0);
    bitmap.close();
    return Array.from(ctx.getImageData(x, y, 1, 1).data);
  }, { x, y });
}

test('shape starters are transparent, editable and undoable at every canvas size', async ({ page }) => {
  await page.route('**/supabase-client.js**', route => route.fulfill({ status: 200, body: '' }));
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.locator('.site-footer [data-view="share"]').click();
  await chooseWorkshopTool(page, 'icon');
  for (const size of [8, 16, 32]) {
    await page.locator(`[data-icon-size="${size}"]`).click();
    await page.locator('[data-icon-template="sunrise"]').click();
    expect(await pixel(page, 16, 16)).toEqual([0, 0, 0, 0]);
    expect(await pixel(page, 259, 131)).toEqual([248, 210, 61, 255]);
    expect(await pixel(page, 163, 340)).toEqual([250, 98, 46, 255]);
    expect(await pixel(page, 350, 340)).toEqual([244, 80, 119, 255]);
    await page.locator('[data-icon-template="flower"]').click();
    expect(await pixel(page, 16, 16)).toEqual([0, 0, 0, 0]);
    expect(await pixel(page, 259, 227)).toEqual([248, 210, 61, 255]);
    expect(await pixel(page, 232, 104)).toEqual([244, 80, 119, 255]);
    expect(await pixel(page, 227, 403)).toEqual([15, 143, 177, 255]);
    await page.locator('[data-icon-action="undo"]').click();
    expect(await pixel(page, 163, 340)).toEqual([250, 98, 46, 255]);
  }
  await page.locator('[data-icon-template="flower"]').click();
  await page.locator('[data-icon-tool="eraser"]').click();
  const canvas = page.locator('#iconCanvas');
  const box = await canvas.boundingBox();
  await canvas.click({ position: { x: box.width * 232 / 512, y: box.height * 104 / 512 } });
  expect(await pixel(page, 232, 104)).toEqual([0, 0, 0, 0]);
  await page.locator('[data-icon-action="undo"]').click();
  expect(await pixel(page, 232, 104)).toEqual([244, 80, 119, 255]);
});
