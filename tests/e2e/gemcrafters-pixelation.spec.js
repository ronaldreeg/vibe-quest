const { test, expect } = require('@playwright/test');
const { chooseWorkshopTool } = require('./workshop-menu');

async function gradientFile(page, name = 'gradient.png') {
  const base64 = await page.evaluate(() => {
    const canvas = document.createElement('canvas'); canvas.width = 256; canvas.height = 144;
    const ctx = canvas.getContext('2d'); const image = ctx.createImageData(canvas.width, canvas.height);
    for (let y = 0; y < canvas.height; y++) for (let x = 0; x < canvas.width; x++) {
      const i = (y * canvas.width + x) * 4;
      image.data[i] = x; image.data[i + 1] = Math.round(y * 255 / (canvas.height - 1)); image.data[i + 3] = 255;
    }
    ctx.putImageData(image, 0, 0);
    return canvas.toDataURL('image/png').split(',')[1];
  });
  return { name, mimeType: 'image/png', buffer: Buffer.from(base64, 'base64') };
}

async function measureOutput(page, photo) {
  return page.evaluate(async photo => {
    const blob = await window.vvIconStudio.getOutputBlob();
    const image = await createImageBitmap(blob);
    const canvas = document.createElement('canvas'); canvas.width = image.width; canvas.height = image.height;
    const ctx = canvas.getContext('2d'); ctx.drawImage(image, 0, 0); image.close();
    const get = (c, x, y) => [...c.getContext('2d').getImageData(Math.floor(x), Math.floor(y), 1, 1).data];
    const editor = document.querySelector('#iconCanvas'), preview = document.querySelector('#iconSmallPreview');
    const x = 0.27, y = 0.27;
    const row = ctx.getImageData(0, Math.floor(canvas.height / 2), canvas.width, 1).data;
    const unique = new Set(); for (let i = 0; i < row.length; i += 4) unique.add(row[i]);
    const column = ctx.getImageData(Math.floor(canvas.width / 2), 0, 1, canvas.height).data;
    const transitions = (pixels, channel) => {
      const changes = []; for (let i = 4; i < pixels.length; i += 4) if (pixels[i + channel] !== pixels[i - 4 + channel]) changes.push(i / 4);
      return changes;
    };
    return { width: canvas.width, height: canvas.height, colors: unique.size,
      horizontalEdges: transitions(row, 0), verticalEdges: transitions(column, 1),
      editor: get(editor, x * 512, photo ? 112 + y * 288 : y * 512),
      preview: get(preview, x * preview.width, y * preview.height),
      output: get(canvas, x * canvas.width, y * canvas.height) };
  }, photo);
}

test.beforeEach(async ({ page }) => {
  await page.route('**/supabase-client.js**', route => route.fulfill({ status: 200, body: '' }));
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.locator('.site-footer [data-view="share"]').click();
  await chooseWorkshopTool(page, 'icon');
  await page.locator('#iconUpload').setInputFiles(await gradientFile(page));
  await expect(page.locator('#iconUploadControls')).toBeVisible();
});

test('controls fine-to-chunky pixelation independently from the drawing grid', async ({ page }) => {
  const slider = page.getByLabel('Pixel size');
  await expect(slider).toBeHidden();
  await page.locator('#iconPixelate').check();
  await expect(slider).toBeVisible();
  await expect(slider).toHaveValue('32');
  await slider.fill('4');
  const fine = await measureOutput(page, false);
  await slider.fill('64');
  const chunky = await measureOutput(page, false);
  expect(fine.colors).toBeGreaterThan(chunky.colors * 5);
  expect(chunky.colors).toBe(8);
  expect(chunky.editor).toEqual(chunky.output);
  expect(chunky.preview).toEqual(chunky.output);
  await page.locator('[data-icon-size="8"]').click();
  const withSmallGrid = await measureOutput(page, false);
  await page.locator('[data-icon-size="32"]').click();
  const withLargeGrid = await measureOutput(page, false);
  expect(withSmallGrid).toEqual(withLargeGrid);
  await page.locator('#iconPixelate').uncheck();
  await expect(slider).toBeHidden();
  expect((await measureOutput(page, false)).colors).toBeGreaterThan(chunky.colors * 5);
});

test('keeps the chosen pixel size for wide photos and restores it with undo', async ({ page }) => {
  const slider = page.getByLabel('Pixel size');
  await page.locator('#iconPixelate').check(); await slider.fill('64');
  await page.locator('[data-icon-destination="photo"]').click();
  const photo = await measureOutput(page, true);
  expect([photo.width, photo.height, photo.colors]).toEqual([1200, 675, 8]);
  expect(photo.horizontalEdges).toEqual([150, 300, 450, 600, 750, 900, 1050]);
  expect(photo.verticalEdges).toEqual([150, 300, 450, 600]);
  expect(photo.editor).toEqual(photo.output);
  expect(photo.preview).toEqual(photo.output);
  await page.locator('[data-icon-template="blank"]').click();
  await page.locator('[data-icon-action="undo"]').click();
  await expect(page.locator('#iconPixelate')).toBeChecked();
  await expect(slider).toHaveValue('64');
  expect(await measureOutput(page, true)).toEqual(photo);
  await page.locator('#iconUpload').setInputFiles(await gradientFile(page, 'second.png'));
  await expect(page.locator('#iconPixelate')).not.toBeChecked();
  await expect(slider).toBeHidden();
  await expect(slider).toHaveValue('32');
  await page.locator('[data-icon-action="undo"]').click();
  await expect(page.locator('#iconPixelate')).toBeChecked();
  await expect(slider).toHaveValue('64');
});
