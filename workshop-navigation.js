const workshopNavigation = (() => {
  "use strict";

  const WORKSHOP_COPY = {
    flyer: {
      title: "Make a flyer worth sharing.",
      intro: "Turn your photo and event details into a Vibe Quest flyer built for the feed, the group chat, and wherever your people are looking."
    },
    vibetinerary: {
      title: "Map a day worth taking.",
      intro: "Bundle a few good finds into one shareable route. Build a clear stop list or turn the day into a stylized, non-geographic treasure map."
    },
    icon: {
      title: "Gemcrafters.",
      intro: "Cook up a tiny treasure for your quest. Stamp shapes, play with pixels, or upload an image—then turn it into a badge or a photo."
    },
    "vibe-code": {
      title: "Turn a link into a signal.",
      intro: "Make a branded code for a quest, map, sign-up page, menu, or anywhere else worth sending people."
    }
  };

  const picker = document.getElementById("workshopTools");
  const tools = Array.from(picker.querySelectorAll("a"));
  const defaultTool = picker.querySelector('[data-workshop-mode="flyer"]');
  const pageTitle = document.title;
  const canonical = document.querySelector('link[rel="canonical"]');
  const home = canonical.href;

  // One set of real links for the header, mobile navigation and in-page picker.
  document.querySelectorAll(".topbar .workshop-links").forEach((menu) => {
    menu.append(...tools.map((link) => link.cloneNode(true)));
  });

  const links = document.querySelectorAll("[data-workshop-mode]");
  const panels = document.querySelectorAll("[data-workshop-panel]");
  const toolName = document.getElementById("workshopToolName");
  const title = document.getElementById("workshopTitle");
  const intro = document.getElementById("workshopIntro");
  let expanded = null;
  let renderedPath = "";

  function close(restoreFocus = false) {
    if (!expanded) return;
    const button = expanded;
    expanded = null;
    button.setAttribute("aria-expanded", "false");
    document.getElementById(button.getAttribute("aria-controls")).hidden = true;
    if (restoreFocus) button.focus({ preventScroll: true });
  }

  function open(button) {
    close();
    expanded = button;
    button.setAttribute("aria-expanded", "true");
    document.getElementById(button.getAttribute("aria-controls")).hidden = false;
  }

  document.querySelectorAll(".workshop-menu").forEach((menu) => {
    const button = menu.querySelector("[data-workshop-toggle]");
    const choices = Array.from(menu.querySelectorAll("a"));
    button.addEventListener("click", () => expanded === button ? close() : open(button));
    menu.addEventListener("keydown", (event) => {
      const direction = event.key === "ArrowDown" ? 1 : event.key === "ArrowUp" ? -1 : 0;
      if (!direction || event.altKey || event.ctrlKey || event.metaKey) return;
      event.preventDefault();
      if (expanded !== button) open(button);
      const current = choices.indexOf(document.activeElement);
      const index = current < 0 ? (direction > 0 ? 0 : choices.length - 1)
        : (current + direction + choices.length) % choices.length;
      choices[index].focus();
    });
  });

  function closeOutside(event) {
    if (expanded && !expanded.closest(".workshop-menu").contains(event.target)) close();
  }
  document.addEventListener("click", closeOutside);
  document.addEventListener("focusin", closeOutside);
  document.addEventListener("keydown", (event) => {
    if (expanded && event.key === "Escape") {
      event.preventDefault();
      close(true);
    }
  });

  function pathFromLocation() {
    const path = window.location.pathname.replace(/\/$/, "");
    return path === "/workshop" || tools.some(link => link.pathname === path) ? path : "";
  }

  // Pages forwards a tool slug to the root shell. Restore only known paths,
  // keeping relative images and later scripts anchored to the site root.
  if (["http:", "https:"].includes(window.location.protocol)) {
    document.querySelector("base").href = "/";
    const url = new URL(window.location.href);
    const slug = url.searchParams.get("_vv_workshop");
    if (slug) {
      const tool = tools.find(link => link.pathname === "/workshop/" + slug);
      url.pathname = tool?.pathname || "/workshop";
      url.searchParams.delete("_vv_workshop");
      url.searchParams.delete("_vv_workshop_load");
      url.searchParams.delete("activity");
      window.history.replaceState(window.history.state, "", url);
    }
  }

  function render(path) {
    if (path === renderedPath) return;
    renderedPath = path;
    const tool = path ? tools.find(link => link.pathname === path) || defaultTool : null;
    const mode = tool?.dataset.workshopMode;
    links.forEach((link) => {
      if (link.dataset.workshopMode === mode) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    if (!tool) {
      document.title = pageTitle;
      canonical.href = home;
      return;
    }
    const label = tool.querySelector("span").textContent;
    toolName.textContent = tool.dataset.shortName || label;
    toolName.parentElement.setAttribute("aria-label", "Switch Workshop tool, current tool is " + label);
    title.textContent = WORKSHOP_COPY[mode].title;
    intro.textContent = WORKSHOP_COPY[mode].intro;
    document.title = label + " | Vibe Quest Workshop";
    canonical.href = new URL(path, home).href;
    panels.forEach(panel => { panel.hidden = panel.dataset.workshopPanel !== mode; });
    const studio = {
      flyer: window.vvFlyerStudio,
      vibetinerary: window.vvVibetineraryStudio,
      icon: window.vvIconStudio,
      "vibe-code": window.vvVibeCodeStudio
    }[mode];
    studio?.render();
  }

  function shareUrl() {
    return new URL(picker.querySelector('[aria-current="page"]').pathname, home).href;
  }

  return { pathFromLocation, render, close, shareUrl };
})();
