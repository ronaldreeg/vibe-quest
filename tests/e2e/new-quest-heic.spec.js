const { test, expect } = require('@playwright/test');
const fs = require('fs');
const path = require('path');

const heicFixture = fs.readFileSync(path.join(__dirname, '../fixtures/quest-photo.heic'));

async function jpegFile(page, width = 48, height = 32) {
  const bytes = await page.evaluate(({ width, height }) => {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d');
    context.fillStyle = '#129c3d';
    context.fillRect(0, 0, width, height);
    return canvas.toDataURL('image/jpeg', 0.9).split(',')[1];
  }, { width, height });
  return { name: 'quest.jpg', mimeType: 'image/jpeg', buffer: Buffer.from(bytes, 'base64') };
}

async function setupQuest(page) {
  await page.route('**/supabase-client.js**', route => route.fulfill({ status: 200, body: '' }));
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('#adventureGrid .adventure-card').first()).toBeVisible();
  await page.evaluate(() => {
    const user = { id: 'heic-photo-owner', name: 'Test Owner', email: 'test@example.invalid', city: 'Austin, TX' };
    store.set('vv_users', [user]);
    state.session = { userId: user.id };
    geocodeListingLocation = async () => ({ ok: true, lat: 30.267, lng: -97.743, accuracy: 'exact', message: 'Matched' });
  });
  await page.locator('.nav-tabs-left [data-view="host"]').click();
  await page.locator('#hostForm input[name="title"]').fill('HEIC photo test');
  await page.locator('#hostForm input[name="location"]').fill('Test public venue');
  await page.locator('#hostForm input[name="city"]').fill('Austin, TX');
  await page.locator('#hostForm textarea[name="description"]').fill('A test activity for a converted phone photo.');
  await page.locator('#hostForm input[name="price"]').fill('Free');
  await page.locator('#hostForm input[name="listingMode"][value="anytime"]').locator('..').click();
}

async function forceHeicDecoder(page) {
  await page.evaluate(() => {
    const heicUrls = new Set();
    const originalCreate = URL.createObjectURL.bind(URL);
    URL.createObjectURL = (blob) => {
      const result = originalCreate(blob);
      if (/heic|heif/i.test(blob.type || blob.name || '')) heicUrls.add(result);
      return result;
    };
    const originalLoad = loadImage;
    loadImage = src => heicUrls.has(src) ? Promise.reject(new Error('image-load-failed')) : originalLoad(src);
  });
}

async function previewDimensions(page) {
  return page.locator('#questPhotoSelectionImage').evaluate(img => [img.naturalWidth, img.naturalHeight]);
}

async function submitAndGetPhoto(page) {
  await page.locator('#hostForm button[type="submit"]').click();
  await expect.poll(() => page.evaluate(() => store.get('vv_adventures', []).length), { timeout: 15000 }).toBe(1);
  return page.evaluate(() => store.get('vv_adventures', [])[0].photo);
}

test('HEIC is converted for preview and posting when native decoding is unavailable', async ({ page }) => {
  await setupQuest(page);
  await forceHeicDecoder(page);
  const decoderRequests = [];
  page.on('request', request => { if (/heic-to/i.test(request.url())) decoderRequests.push(request.url()); });
  await page.locator('#hostForm input[name="photoFile"]').setInputFiles({ name: 'phone.heic', mimeType: 'image/heic', buffer: heicFixture });
  await expect(page.locator('#questPhotoSelection')).toBeVisible();
  await expect.poll(() => previewDimensions(page), { timeout: 15000 }).toEqual([64, 40]);
  expect(decoderRequests.length).toBeGreaterThan(0);
  const photo = await submitAndGetPhoto(page);
  expect(photo).toMatch(/^data:image\/(webp|jpeg);base64,/);
  const pixels = await page.evaluate(async src => {
    const img = new Image(); img.src = src; await img.decode();
    const canvas = document.createElement('canvas'); canvas.width = img.width; canvas.height = img.height;
    const ctx = canvas.getContext('2d'); ctx.drawImage(img, 0, 0);
    return { dimensions: [img.width, img.height], sample: [...ctx.getImageData(32, 20, 1, 1).data] };
  }, photo);
  expect(pixels.dimensions).toEqual([64, 40]);
  expect(pixels.sample.slice(0, 3).every(channel => channel > 40 && channel < 200)).toBe(true);
});

test('a JPEG still previews and posts without downloading the HEIC decoder', async ({ page }) => {
  await setupQuest(page);
  const decoderRequests = [];
  page.on('request', request => { if (/heic-to/i.test(request.url())) decoderRequests.push(request.url()); });
  await page.locator('#hostForm input[name="photoFile"]').setInputFiles(await jpegFile(page));
  await expect.poll(() => previewDimensions(page)).toEqual([48, 32]);
  expect(await submitAndGetPhoto(page)).toMatch(/^data:image\/(webp|jpeg);base64,/);
  expect(decoderRequests).toEqual([]);
});

test('a broken HEIC gives a useful error and another photo can be posted', async ({ page }) => {
  await setupQuest(page);
  await forceHeicDecoder(page);
  await page.locator('#hostForm input[name="photoFile"]').setInputFiles({ name: 'broken.heic', mimeType: 'image/heic', buffer: Buffer.from('not a valid photo') });
  await expect(page.locator('#questPhotoStatus')).toContainText('could not read that HEIC photo', { timeout: 15000 });
  await expect(page.locator('#questPhotoSelection')).toBeHidden();
  await page.locator('#hostForm input[name="photoFile"]').setInputFiles(await jpegFile(page));
  await expect.poll(() => previewDimensions(page)).toEqual([48, 32]);
  expect(await submitAndGetPhoto(page)).toMatch(/^data:image\/(webp|jpeg);base64,/);
});

test('replacing a HEIC while conversion is finishing keeps the new photo', async ({ page }) => {
  await setupQuest(page);
  await forceHeicDecoder(page);
  await page.evaluate(() => {
    let release;
    const gate = new Promise(resolve => { release = resolve; });
    window.releaseHeicTest = release;
    const original = optimizeImageFile;
    optimizeImageFile = async file => {
      const result = await original(file);
      if (isHeicFile(file)) {
        window.heicTestReady = true;
        await gate;
        window.heicTestFinished = true;
      }
      return result;
    };
  });
  await page.locator('#hostForm input[name="photoFile"]').setInputFiles({ name: 'phone.heic', mimeType: 'image/heic', buffer: heicFixture });
  await expect.poll(() => page.evaluate(() => window.heicTestReady), { timeout: 15000 }).toBe(true);
  await page.locator('#hostForm input[name="photoFile"]').setInputFiles(await jpegFile(page));
  await expect.poll(() => previewDimensions(page)).toEqual([48, 32]);
  await page.evaluate(() => window.releaseHeicTest());
  await expect.poll(() => page.evaluate(() => window.heicTestFinished)).toBe(true);
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  expect(await previewDimensions(page)).toEqual([48, 32]);
  const photo = await submitAndGetPhoto(page);
  const dimensions = await page.evaluate(async src => {
    const img = new Image(); img.src = src; await img.decode(); return [img.width, img.height];
  }, photo);
  expect(dimensions).toEqual([48, 32]);
});
