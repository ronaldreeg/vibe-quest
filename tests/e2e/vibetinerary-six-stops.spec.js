const { test, expect } = require('@playwright/test');
const fs = require('fs');

test('a six-stop treasure map can be edited, switched and downloaded', async ({ page }) => {
  await page.route('**/supabase-client.js**', route => route.fulfill({ status: 200, body: '' }));
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.locator('.nav-tabs-left [data-view="share"]').click();
  await page.locator('[data-workshop-mode="vibetinerary"]').click();
  await page.locator('[data-vibetinerary-layout="map"]').click();
  const add = page.locator('[data-vibetinerary-action="add"]');
  for (let i = 0; i < 3; i++) await add.click();
  await expect(page.locator('[data-vibetinerary-point]')).toHaveCount(6);
  await expect(page.locator('#vibetineraryPointCount')).toHaveText('6 / 6');
  await expect(add).toBeDisabled();

  const sixth = page.locator('[data-vibetinerary-point]').nth(5);
  const name = sixth.locator('[data-point-field="name"]');
  const note = sixth.locator('[data-point-field="note"]');
  const before = await page.locator('#vibetineraryCanvas').evaluate(canvas => canvas.toDataURL());
  await name.fill('A sixth adventure');
  await note.fill('One more good place to explore.');
  const after = await page.locator('#vibetineraryCanvas').evaluate(canvas => canvas.toDataURL());
  expect(after).not.toBe(before);

  await page.locator('[data-vibetinerary-layout="list"]').click();
  await expect(name).toHaveValue('A sixth adventure');
  await expect(note).toHaveValue('One more good place to explore.');
  await page.locator('[data-vibetinerary-layout="map"]').click();
  await expect(name).toHaveValue('A sixth adventure');

  const [download] = await Promise.all([
    page.waitForEvent('download'),
    page.locator('[data-vibetinerary-action="download"]').click()
  ]);
  expect(download.suggestedFilename()).toMatch(/-vibetinerary\.png$/);
  const file = await download.path();
  expect(fs.readFileSync(file).subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))).toBe(true);

  await sixth.locator('[data-vibetinerary-remove]').click();
  await expect(page.locator('#vibetineraryPointCount')).toHaveText('5 / 6');
  await expect(add).toBeEnabled();
});
