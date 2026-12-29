async function chooseWorkshopTool(page, mode, scope = '#workshopTools') {
  const menu = page.locator(scope);
  if (scope !== '#workshopTools') await menu.locator('[data-workshop-toggle]').click();
  await menu.locator(`a[data-workshop-mode="${mode}"]`).click();
}

module.exports = { chooseWorkshopTool };
