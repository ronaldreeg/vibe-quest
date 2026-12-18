const { test, expect } = require("@playwright/test");

test("sparkle switches to pixels for dense links and returns for short links", async ({ page }) => {
  await page.goto("/");
  await page.locator('.nav-tabs-left [data-view="share"]').click();
  await page.locator('[data-workshop-mode="vibe-code"]').click();
  const sparkle = page.locator('[data-vibe-code-style="sparkle"]');
  const pixel = page.locator('[data-vibe-code-style="pixel"]');
  const notice = page.locator("#vibeCodeStyleNotice");
  const destination = page.locator("#vibeCodeDestination");

  await expect(sparkle).toHaveAttribute("aria-pressed", "true");
  await expect(sparkle).toContainText("Hidden gems");
  await expect(pixel).toHaveAttribute("aria-pressed", "false");
  await expect(notice).toBeHidden();

  // Destinations requiring QR versions above the tested sparkle limit use pixels.
  for (const length of [40, 60, 200]) {
    await destination.fill(`https://example.com/${"a".repeat(length)}`);
    await page.evaluate(() => window.vvVibeCodeStudio.render());
    await expect(notice).toBeVisible();
  }

  await expect(notice).toContainText("shorter link");
  await expect(sparkle).toHaveAttribute("aria-pressed", "true");
  const fallback = await page.locator("#vibeCodeCanvas").evaluate((canvas) => canvas.toDataURL());
  await pixel.click();
  await expect(notice).toBeHidden();
  await page.evaluate(() => window.vvVibeCodeStudio.render());
  expect(await page.locator("#vibeCodeCanvas").evaluate((canvas) => canvas.toDataURL())).toBe(fallback);

  await sparkle.click();
  await expect(notice).toBeVisible();
  await destination.fill("https://www.vibe-quest.net/");
  await expect(notice).toBeHidden();
  await expect(sparkle).toHaveAttribute("aria-pressed", "true");
  await pixel.click();
  await page.locator('[data-vibe-code-action="reset"]').click();
  await expect(sparkle).toHaveAttribute("aria-pressed", "true");
  await expect(pixel).toHaveAttribute("aria-pressed", "false");
});
