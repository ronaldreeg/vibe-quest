async function chooseWorkshopTool(page, mode, scope = '#shareView') {
  const menu = page.locator(scope);
  await menu.locator(scope === '#shareView' ? '[data-workshop-toggle]' : '[data-view="share"]').click();
  await menu.locator(`a[data-workshop-mode="${mode}"]`).click();
}

module.exports = { chooseWorkshopTool };
