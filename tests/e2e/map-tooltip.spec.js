const { test, expect } = require("@playwright/test");

test("map marker descriptions have room and stay inside the map at its edges", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.locator("#adventureGrid .adventure-card").first()).toBeVisible();
  await page.locator("#realMap").scrollIntoViewIfNeeded();

  async function placeMarker(position) {
    const boxes = await page.evaluate((where) => {
      const source = getAdventures().find((item) => Number.isFinite(item.lat) && Number.isFinite(item.lng));
      if (!source || !map) return false;
      const size = map.getSize();
      const panel = els.mapFilterStep;
      const point = {
        center: [size.x / 2, size.y / 2],
        left: [30, size.y / 2],
        right: [size.x - 30, size.y / 2],
        step: [panel.offsetLeft - 50, panel.offsetTop + 70],
        strip: [size.x - 18, size.y - 36],
        top: [size.x / 2, 30]
      }[where];
      const coordinates = map.containerPointToLatLng(point);
      const listing = { ...source, id: `tooltip-${where}`, title: "The Holiday Market at Zach Bazaar", lat: coordinates.lat, lng: coordinates.lng };
      window.clearTimeout(mapViewportRenderTimer);
      suppressMapViewportSync = true;
      state.mapNeedsFit = false;
      renderMap([listing], [listing]);
      const marker = mapMarkers.find((item) => item.vvAdventureId === listing.id);
      marker.openTooltip();
      const element = marker.getTooltip().getElement();
      const mapBox = map.getContainer().getBoundingClientRect();
      const tooltipBox = element.getBoundingClientRect();
      return {
        text: element.textContent,
        stepLeft: panel.getBoundingClientRect().left,
        zoomTop: document.querySelector("#realMap .leaflet-control-zoom").getBoundingClientRect().top,
        map: { left: mapBox.left, right: mapBox.right, top: mapBox.top, bottom: mapBox.bottom },
        tooltip: { left: tooltipBox.left, right: tooltipBox.right, top: tooltipBox.top, bottom: tooltipBox.bottom, width: tooltipBox.width }
      };
    }, position);
    expect(boxes.text).toContain("The Holiday Market at Zach Bazaar");
    expect(boxes.tooltip.width).toBeGreaterThanOrEqual(180);
    expect(boxes.tooltip.left).toBeGreaterThanOrEqual(boxes.map.left - 1);
    expect(boxes.tooltip.right).toBeLessThanOrEqual(boxes.map.right + 1);
    if (position === "step") expect(boxes.tooltip.right).toBeLessThanOrEqual(boxes.stepLeft);
    if (position === "strip") expect(boxes.tooltip.bottom).toBeLessThanOrEqual(boxes.zoomTop);
    expect(boxes.tooltip.top).toBeGreaterThanOrEqual(boxes.map.top - 1);
    expect(boxes.tooltip.bottom).toBeLessThanOrEqual(boxes.map.bottom + 1);
  }

  for (const position of ["center", "left", "right", "step", "strip", "top"]) await placeMarker(position);
});
