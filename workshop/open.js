// GitHub Pages serves each shareable Workshop path as a static landing page.
const destination = new URL("/", window.location.origin);
destination.search = window.location.search;
destination.hash = window.location.hash;
destination.searchParams.set("_vv_workshop", document.currentScript.dataset.tool || "1");
// Always request a fresh app shell, even on reload.
destination.searchParams.set("_vv_workshop_load", `${Date.now()}-${Math.random().toString(36).slice(2)}`);
window.location.replace(destination.href);
