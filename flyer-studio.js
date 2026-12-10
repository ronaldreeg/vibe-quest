(() => {
  "use strict";

  const WIDTH = 1080;
  const HEIGHT = 1350;
  const FONT_READING = '"Faculty Glyphic", Georgia, serif';
  const FONT_INTERFACE = '"VT323", monospace';
  const BRAND_MARK_URL = "./assets/brand/VQ-logo-flyer.svg?v=20260925-v1";
  const BRAND_WORDMARK_URL = "./assets/brand/vibe-quest-sept23.svg?v=20260925-v3";
  const TRANSPARENT_WORDMARK_URL = "./assets/brand/vibe-quest-wordmark-transparent.svg?v=20261208-v1";
  const QUEST_MARK_URL = "./assets/brand/vibe-marks-sept25.svg?v=20260925-v2";
  const QUEST_MARKS = {
    "mark-1": { x: 20.08, width: 245.06 },
    "mark-2": { x: 298.47, width: 245.06 },
    "mark-3": { x: 572.72, width: 245.06 },
    "mark-4": { x: 849.29, width: 245.06 },
    "mark-5": { x: 1107.9, width: 245.06 },
    "mark-6": { x: 1368.82, width: 245.06 },
    "mark-7": { x: 1630.88, width: 245.06 }
  };
  const DEFAULTS = {
    layout: "full",
    accent: "#f8d23d",
    symbol: "mark-1"
  };

  const view = document.querySelector("#shareView");
  const form = document.querySelector("#flyerForm");
  const canvas = document.querySelector("#flyerCanvas");
  const photoInput = document.querySelector("#flyerPhotoInput");
  const noteInput = document.querySelector("#flyerNote");
  const noteCountOutput = document.querySelector("#flyerNoteCount");
  const subheaderSizeInput = document.querySelector("#flyerSubheaderSize");
  const subheaderSizeOutput = document.querySelector("#flyerSubheaderSizeValue");
  const photoPositionControls = document.querySelector("#flyerPhotoPosition");
  const photoXInput = document.querySelector("#flyerPhotoX");
  const photoYInput = document.querySelector("#flyerPhotoY");
  const photoXOutput = document.querySelector("#flyerPhotoXValue");
  const photoYOutput = document.querySelector("#flyerPhotoYValue");
  const status = document.querySelector("#flyerStatus");
  const dropZone = document.querySelector(".flyer-canvas-shell");
  if (!view || !form || !(canvas instanceof HTMLCanvasElement)) return;

  const context = canvas.getContext("2d", { alpha: false });
  if (!context) {
    if (status) {
      status.textContent = "This browser could not open the flyer canvas.";
      status.classList.add("is-error");
    }
    return;
  }

  const brandMark = new Image();
  brandMark.decoding = "async";
  const brandWordmark = new Image();
  brandWordmark.decoding = "async";
  const transparentWordmark = new Image();
  transparentWordmark.decoding = "async";
  const questMarks = new Image();
  questMarks.decoding = "async";

  const studio = {
    layout: DEFAULTS.layout,
    accent: DEFAULTS.accent,
    symbol: DEFAULTS.symbol,
    photo: null,
    photoUrl: "",
    photoRequest: 0,
    photoX: 50,
    photoY: 50
  };

  function fieldValue(name, fallback = "") {
    const field = form.elements.namedItem(name);
    return String(field?.value || fallback).trim();
  }

  function flyerCopy() {
    const requestedScale = Number(subheaderSizeInput?.value || 100) / 100;
    return {
      title: fieldValue("flyerTitle", "Untitled Quest"),
      kicker: fieldValue("flyerKicker", "A Vibe Quest"),
      details: fieldValue("flyerDetails", "Somewhere worth going"),
      note: fieldValue("flyerNote", "Show up curious."),
      subheaderScale: Number.isFinite(requestedScale)
        ? Math.min(1.8, Math.max(0.8, requestedScale))
        : 1
    };
  }

  function scaledSubheaderSize(size, copy) {
    return Math.round(size * copy.subheaderScale);
  }

  function updateSubheaderSizeOutput() {
    if (!subheaderSizeOutput) return;
    subheaderSizeOutput.value = `${Math.round(Number(subheaderSizeInput?.value || 100))}%`;
  }

  function positionLabel(value, start, end) {
    const position = Number(value);
    if (position <= 35) return start;
    if (position >= 65) return end;
    return "Center";
  }

  function updatePhotoPositionControls() {
    if (photoPositionControls) photoPositionControls.disabled = !studio.photo;
    if (photoXInput) photoXInput.value = String(studio.photoX);
    if (photoYInput) photoYInput.value = String(studio.photoY);
    if (photoXOutput) photoXOutput.value = positionLabel(studio.photoX, "Left", "Right");
    if (photoYOutput) photoYOutput.value = positionLabel(studio.photoY, "Up", "Down");
  }

  function updateNoteCount() {
    if (!noteCountOutput) return;
    const max = Number(noteInput?.maxLength) > 0 ? Number(noteInput.maxLength) : 150;
    const used = String(noteInput?.value || "").length;
    noteCountOutput.value = `${used} / ${max}`;
  }

  function setStatus(message, isError = false) {
    if (!status) return;
    status.textContent = message;
    status.classList.toggle("is-error", isError);
  }

  function rgba(hex, alpha) {
    const value = String(hex).replace("#", "");
    const normalized = value.length === 3
      ? value.split("").map((part) => part + part).join("")
      : value.padEnd(6, "0").slice(0, 6);
    const number = Number.parseInt(normalized, 16);
    return `rgba(${(number >> 16) & 255}, ${(number >> 8) & 255}, ${number & 255}, ${alpha})`;
  }

  function contrastColor(hex) {
    const luminance = (color) => {
      const value = Number.parseInt(String(color).replace("#", ""), 16);
      return [(value >> 16) & 255, (value >> 8) & 255, value & 255].reduce((sum, channel, index) => {
        const srgb = channel / 255;
        const linear = srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4;
        return sum + linear * [0.2126, 0.7152, 0.0722][index];
      }, 0);
    };
    const background = luminance(hex);
    const contrast = (color) => {
      const foreground = luminance(color);
      return (Math.max(background, foreground) + 0.05) / (Math.min(background, foreground) + 0.05);
    };
    const preferred = contrast("#252629") >= contrast("#f3e9c4") ? "#252629" : "#f3e9c4";
    if (contrast(preferred) >= 4.5) return preferred;
    return contrast("#17191c") >= contrast("#ffffff") ? "#17191c" : "#ffffff";
  }

  // Dark accent swatches need a lighter tint to stay legible on charcoal.
  function readableAccent(hex) {
    const number = Number.parseInt(String(hex).replace("#", ""), 16);
    const base = [(number >> 16) & 255, (number >> 8) & 255, number & 255];
    const luminance = (rgb) => rgb.reduce((sum, channel, i) => {
      const value = channel / 255;
      const linear = value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
      return sum + linear * [0.2126, 0.7152, 0.0722][i];
    }, 0);
    const background = luminance([47, 48, 53]);
    let color = base;
    for (let step = 0; step <= 10; step += 1) {
      const amount = step / 10;
      color = base.map((channel, i) => Math.round(channel * (1 - amount) + [243, 233, 196][i] * amount));
      if ((luminance(color) + 0.05) / (background + 0.05) >= 4.5) break;
    }
    return `rgb(${color.join(", ")})`;
  }

  function setFont(size, weight = 800, family = FONT_READING) {
    context.font = `${weight} ${size}px ${family}`;
  }

  function splitLongWord(word, maxWidth) {
    const chunks = [];
    let chunk = "";
    [...word].forEach((character) => {
      const candidate = chunk + character;
      if (chunk && context.measureText(candidate).width > maxWidth) {
        chunks.push(chunk);
        chunk = character;
      } else {
        chunk = candidate;
      }
    });
    if (chunk) chunks.push(chunk);
    return chunks;
  }

  function wrapLines(text, maxWidth) {
    const sourceWords = String(text || "").replace(/\s+/g, " ").trim().split(" ").filter(Boolean);
    const words = sourceWords.flatMap((word) => context.measureText(word).width > maxWidth
      ? splitLongWord(word, maxWidth)
      : [word]);
    const lines = [];
    let line = "";
    words.forEach((word) => {
      const candidate = line ? `${line} ${word}` : word;
      if (line && context.measureText(candidate).width > maxWidth) {
        lines.push(line);
        line = word;
      } else {
        line = candidate;
      }
    });
    if (line) lines.push(line);
    return lines.length ? lines : [""];
  }

  function fittedLines(text, maxWidth, maxLines, startSize, minSize, weight = 800, family = FONT_READING, maxHeight = Infinity, lineHeight = 1) {
    let size = startSize;
    let lines = [];
    while (size >= minSize) {
      setFont(size, weight, family);
      lines = wrapLines(text, maxWidth);
      if (lines.length <= maxLines && lines.length * size * lineHeight <= maxHeight) return { lines, size };
      size -= 2;
    }
    setFont(minSize, weight, family);
    const availableLines = Math.max(1, Math.min(maxLines, Math.floor(maxHeight / (minSize * lineHeight))));
    const wrappedLines = wrapLines(text, maxWidth);
    lines = wrappedLines.slice(0, availableLines);
    if (wrappedLines.length > availableLines) {
      let finalLine = lines[availableLines - 1];
      while (finalLine && context.measureText(`${finalLine}...`).width > maxWidth) {
        finalLine = finalLine.slice(0, -1).trim();
      }
      lines[availableLines - 1] = `${finalLine}...`;
    }
    return { lines, size: minSize };
  }

  function drawLines(lines, x, y, lineHeight, color, align = "left") {
    context.fillStyle = color;
    context.textAlign = align;
    context.textBaseline = "top";
    lines.forEach((line, index) => context.fillText(line, x, y + index * lineHeight));
    return y + lines.length * lineHeight;
  }

  function drawFittedText(text, options) {
    const result = fittedLines(
      text,
      options.maxWidth,
      options.maxLines,
      options.startSize,
      options.minSize,
      options.weight || 800,
      options.family || FONT_READING,
      options.maxHeight ?? Infinity,
      options.lineHeight || 1
    );
    setFont(result.size, options.weight || 800, options.family || FONT_READING);
    const lineHeight = result.size * (options.lineHeight || 1);
    return drawLines(result.lines, options.x, options.y, lineHeight, options.color, options.align);
  }

  function drawSingleLine(text, options) {
    let size = options.startSize;
    const value = String(text || "");
    while (size > options.minSize) {
      setFont(size, options.weight || 800, options.family || FONT_INTERFACE);
      if (context.measureText(value).width <= options.maxWidth) break;
      size -= 1;
    }
    setFont(size, options.weight || 800, options.family || FONT_INTERFACE);
    context.fillStyle = options.color;
    context.textAlign = options.align || "left";
    context.textBaseline = options.baseline || "middle";
    context.fillText(value, options.x, options.y, options.maxWidth);
  }

  function drawMedia(x, y, width, height, accent) {
    context.save();
    context.beginPath();
    context.rect(x, y, width, height);
    context.clip();

    if (studio.photo) {
      const sourceWidth = studio.photo.naturalWidth || studio.photo.width;
      const sourceHeight = studio.photo.naturalHeight || studio.photo.height;
      const scale = Math.max(width / sourceWidth, height / sourceHeight);
      const drawWidth = sourceWidth * scale;
      const drawHeight = sourceHeight * scale;
      const horizontalCrop = Math.max(0, drawWidth - width);
      const verticalCrop = Math.max(0, drawHeight - height);
      context.drawImage(
        studio.photo,
        x - horizontalCrop * (studio.photoX / 100),
        y - verticalCrop * (studio.photoY / 100),
        drawWidth,
        drawHeight
      );
    } else {
      context.fillStyle = "#2f3035";
      context.fillRect(x, y, width, height);
      context.strokeStyle = rgba(accent, 0.28);
      context.lineWidth = 2;
      const spacing = Math.max(54, Math.round(Math.min(width, height) / 10));
      for (let gridX = x - height; gridX < x + width + height; gridX += spacing) {
        context.beginPath();
        context.moveTo(gridX, y);
        context.lineTo(gridX + height, y + height);
        context.stroke();
      }
    }
    context.restore();
  }

  function drawSymbol(type, centerX, centerY, size, color) {
    const mark = QUEST_MARKS[type] || QUEST_MARKS[DEFAULTS.symbol];
    if (questMarks.complete && questMarks.naturalWidth > 0 && questMarks.naturalHeight > 0) {
      const sourceScale = questMarks.naturalWidth / 1920;
      const sourceX = mark.x * sourceScale;
      const sourceWidth = mark.width * sourceScale;
      const sourceHeight = questMarks.naturalHeight;
      const drawWidth = size * (mark.width / 245.06);
      context.drawImage(
        questMarks,
        sourceX,
        0,
        sourceWidth,
        sourceHeight,
        centerX - drawWidth / 2,
        centerY - size / 2,
        drawWidth,
        size
      );
      return;
    }

    context.save();
    context.translate(centerX, centerY);
    context.fillStyle = color;
    context.strokeStyle = color;
    context.lineWidth = Math.max(8, size * 0.1);

    if (type === "diamond") {
      context.rotate(Math.PI / 4);
      context.fillRect(-size * 0.34, -size * 0.34, size * 0.68, size * 0.68);
    } else if (type === "cross") {
      context.fillRect(-size * 0.12, -size * 0.46, size * 0.24, size * 0.92);
      context.fillRect(-size * 0.46, -size * 0.12, size * 0.92, size * 0.24);
    } else if (type === "orbit") {
      context.beginPath();
      context.arc(0, 0, size * 0.38, 0, Math.PI * 2);
      context.stroke();
      context.beginPath();
      context.arc(size * 0.38, -size * 0.18, size * 0.12, 0, Math.PI * 2);
      context.fill();
    } else {
      context.beginPath();
      context.moveTo(0, -size * 0.5);
      context.lineTo(size * 0.13, -size * 0.13);
      context.lineTo(size * 0.5, 0);
      context.lineTo(size * 0.13, size * 0.13);
      context.lineTo(0, size * 0.5);
      context.lineTo(-size * 0.13, size * 0.13);
      context.lineTo(-size * 0.5, 0);
      context.lineTo(-size * 0.13, -size * 0.13);
      context.closePath();
      context.fill();
    }
    context.restore();
  }

  function drawCutoutBand(x, y, width, height, color, gemX, gemY) {
    // Leave the underlying artwork visible within the gem's diamond.
    const radius = 72;
    context.save();
    context.beginPath();
    context.rect(x, y, width, height);
    context.moveTo(gemX, gemY - radius);
    context.lineTo(gemX + radius, gemY);
    context.lineTo(gemX, gemY + radius);
    context.lineTo(gemX - radius, gemY);
    context.closePath();
    context.clip("evenodd");
    context.fillStyle = color;
    context.fillRect(x, y, width, height);
    context.restore();
  }

  function drawBrand(x, y, color, markSize) {
    context.textBaseline = "top";
    context.textAlign = "left";

    if (brandMark.complete && brandMark.naturalWidth > 0) {
      context.drawImage(brandMark, x, y, markSize, markSize);
    } else {
      context.fillStyle = color;
      setFont(34, 800, FONT_INTERFACE);
      context.fillText("VIBE QUEST", x, y);
    }
  }

  function drawFullFrame(copy, accent) {
    drawMedia(0, 0, WIDTH, HEIGHT, accent);
    context.fillStyle = "rgba(8, 10, 14, 0.58)";
    context.fillRect(0, 0, WIDTH, HEIGHT);
    context.fillStyle = accent;
    context.fillRect(0, 0, 16, HEIGHT);
    if (transparentWordmark.complete && transparentWordmark.naturalWidth > 0) {
      context.drawImage(transparentWordmark, 46, 12, 230, 98);
    } else {
      drawBrand(55, 25, "#f3e9c4", 62);
    }
    drawSingleLine("GET OUT THERE", {
      x: 980, y: 63, maxWidth: 250, startSize: 28, minSize: 18,
      family: FONT_INTERFACE, color: "#fa622e", align: "right"
    });
    drawSingleLine(copy.kicker.toUpperCase(), {
      x: 72, y: 650, maxWidth: 900, startSize: 28, minSize: 18,
      color: readableAccent(accent), baseline: "top"
    });

    let nextY = drawFittedText(copy.title, {
      x: 72,
      y: 700,
      maxWidth: 900,
      maxLines: 3,
      startSize: 112,
      minSize: 24,
      lineHeight: 0.98,
      color: "#f3e9c4"
    });
    nextY += 28;
    drawFittedText(copy.note, {
      x: 76,
      y: nextY,
      maxWidth: 900,
      maxLines: 5,
      maxHeight: Math.max(0, 1130 - nextY),
      startSize: scaledSubheaderSize(34, copy),
      minSize: 22,
      lineHeight: 1.2,
      weight: 600,
      color: "#f3e9c4"
    });

    drawCutoutBand(0, 1234, WIDTH, HEIGHT - 1234, accent, 970, 1263);
    drawSingleLine(copy.details.toUpperCase(), {
      x: 72, y: 1295, maxWidth: 795, startSize: 28, minSize: 18,
      color: contrastColor(accent)
    });
    drawSymbol(studio.symbol, 970, 1263, 120, contrastColor(accent));
  }

  function drawSplitFrame(copy, accent) {
    context.fillStyle = "#2f3035";
    context.fillRect(0, 0, WIDTH, HEIGHT);
    drawMedia(0, 118, WIDTH, 590, accent);
    context.fillStyle = accent;
    context.fillRect(0, 708, WIDTH, 12);

    // The horizontal logo includes padding and a matching charcoal background.
    if (brandWordmark.complete && brandWordmark.naturalWidth > 0 && brandWordmark.naturalHeight > 0) {
      context.save();
      context.beginPath();
      context.rect(0, 0, WIDTH, 108);
      context.clip();
      context.drawImage(brandWordmark, 46, 12, 230, 98);
      context.restore();
    } else {
      drawBrand(55, 25, "#f3e9c4", 62);
    }
    drawSingleLine("GET OUT THERE", {
      x: 980, y: 63, maxWidth: 250, startSize: 28, minSize: 18,
      family: FONT_INTERFACE, color: "#fa622e", align: "right"
    });

    if (["#252629", "#17191c"].includes(contrastColor(accent))) {
      // A single stroke gives the bright inset an even border all the way around.
      // The two arms use the same 45-degree slope and meet below the gem center.
      context.beginPath();
      context.moveTo(453, 113);
      context.lineTo(540, 200);
      context.lineTo(627, 113);
      context.closePath();
      context.fillStyle = "#2f3035";
      context.fill();
      context.beginPath();
      context.moveTo(0, 113);
      context.lineTo(453, 113);
      context.lineTo(540, 200);
      context.lineTo(627, 113);
      context.lineTo(WIDTH, 113);
      context.lineWidth = 10;
      context.lineJoin = "miter";
      context.strokeStyle = accent;
      context.stroke();
    } else {
      // Keep the original filled pennant for the darker accent colors.
      context.fillStyle = accent;
      context.fillRect(0, 108, WIDTH, 10);
      context.beginPath();
      context.moveTo(426, 108);
      context.lineTo(654, 108);
      context.lineTo(540, 205);
      context.closePath();
      context.fill();
    }
    drawSymbol(studio.symbol, 540, 107, 156, "#f8d23d");

    drawSingleLine(copy.kicker.toUpperCase(), {
      x: 64, y: 780, maxWidth: 930, startSize: 26, minSize: 18,
      color: readableAccent(accent), baseline: "top"
    });

    // Prefer a single line for short titles, shrinking only as needed; longer
    // ones can still use two bounded lines without covering the description.
    setFont(72, 800, FONT_READING);
    const fitsOneLine = wrapLines(copy.title, 952).length === 1;
    let nextY = drawFittedText(copy.title, {
      x: 64,
      y: 810,
      maxWidth: 952,
      maxLines: fitsOneLine ? 1 : 2,
      maxHeight: 214,
      startSize: 100,
      minSize: 48,
      lineHeight: 1.04,
      color: "#f3e9c4"
    });
    nextY += 18;
    drawFittedText(copy.note, {
      x: 68,
      y: nextY,
      maxWidth: 948,
      maxLines: 5,
      maxHeight: Math.max(0, 1230 - nextY),
      startSize: scaledSubheaderSize(34, copy),
      minSize: 20,
      lineHeight: 1.12,
      weight: 600,
      color: "#f3e9c4"
    });

    context.fillStyle = accent;
    context.fillRect(0, 1245, WIDTH, HEIGHT - 1245);
    drawSingleLine(copy.details.toUpperCase(), {
      x: 64, y: 1298, maxWidth: 952, startSize: 28, minSize: 18,
      color: contrastColor(accent)
    });
  }

  function drawSignalBlock(copy, accent) {
    drawMedia(0, 0, WIDTH, HEIGHT, accent);
    context.fillStyle = "rgba(10, 12, 16, 0.68)";
    context.fillRect(0, 0, WIDTH, HEIGHT);
    if (transparentWordmark.complete && transparentWordmark.naturalWidth > 0) {
      context.drawImage(transparentWordmark, 46, 12, 230, 98);
    } else {
      drawBrand(55, 25, "#f3e9c4", 62);
    }
    drawSingleLine("GET OUT THERE", {
      x: 980, y: 63, maxWidth: 250, startSize: 28, minSize: 18,
      family: FONT_INTERFACE, color: "#fa622e", align: "right"
    });

    const panelX = 76;
    const panelY = 250;
    const panelWidth = 928;
    const panelHeight = 850;
    context.fillStyle = "#f3e9c4";
    context.fillRect(panelX, panelY, panelWidth, panelHeight);
    context.fillStyle = accent;
    context.fillRect(panelX, panelY, panelWidth, 24);

    drawSingleLine(copy.kicker.toUpperCase(), {
      x: panelX + 54, y: panelY + 76, maxWidth: panelWidth - 108,
      startSize: 27, minSize: 18, color: "#2f3035", baseline: "top"
    });

    // Reserve enough room for the whole note before sizing the headline.
    const noteBottom = panelY + panelHeight - 178;
    const minNote = fittedLines(copy.note, panelWidth - 116, 5, 22, 22, 600, FONT_READING, Infinity, 1.25);
    const noteMinHeight = minNote.lines.length * minNote.size * 1.25;
    let nextY = drawFittedText(copy.title, {
      x: panelX + 54,
      y: panelY + 166,
      maxWidth: panelWidth - 108,
      maxLines: 4,
      maxHeight: Math.max(24, noteBottom - (panelY + 166) - 34 - noteMinHeight),
      startSize: 104,
      minSize: 24,
      lineHeight: 0.96,
      color: "#2f3035"
    });
    nextY += 34;
    drawFittedText(copy.note, {
      x: panelX + 58,
      y: nextY,
      maxWidth: panelWidth - 116,
      maxLines: 5,
      maxHeight: Math.max(0, noteBottom - nextY),
      startSize: scaledSubheaderSize(31, copy),
      minSize: 22,
      lineHeight: 1.25,
      weight: 600,
      color: "#2f3035"
    });

    const footerY = panelY + panelHeight - 112;
    const gemX = panelX + panelWidth - 110;
    drawCutoutBand(panelX, footerY, panelWidth, 112, accent, gemX, footerY + 29);
    drawSingleLine(copy.details.toUpperCase(), {
      x: panelX + 62, y: footerY + 56, maxWidth: gemX - 90 - (panelX + 62),
      startSize: 28, minSize: 18, color: contrastColor(accent)
    });
    drawSymbol(studio.symbol, gemX, footerY + 29, 120, contrastColor(accent));

  }

  function render() {
    const copy = flyerCopy();
    context.save();
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";
    context.clearRect(0, 0, WIDTH, HEIGHT);

    if (studio.layout === "split") {
      drawSplitFrame(copy, studio.accent);
    } else if (studio.layout === "signal") {
      drawSignalBlock(copy, studio.accent);
    } else {
      drawFullFrame(copy, studio.accent);
    }
    context.restore();
  }

  function updateControlState() {
    view.querySelectorAll("[data-flyer-layout]").forEach((button) => {
      const active = button.dataset.flyerLayout === studio.layout;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    view.querySelectorAll("[data-flyer-accent]").forEach((button) => {
      const active = button.dataset.flyerAccent === studio.accent;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    view.querySelectorAll("[data-flyer-symbol]").forEach((button) => {
      const active = button.dataset.flyerSymbol === studio.symbol;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function clearPhoto() {
    studio.photoRequest += 1;
    studio.photo = null;
    if (studio.photoUrl) URL.revokeObjectURL(studio.photoUrl);
    studio.photoUrl = "";
    studio.photoX = 50;
    studio.photoY = 50;
    if (photoInput) photoInput.value = "";
    updatePhotoPositionControls();
  }

  function loadPhoto(file) {
    const isImage = file instanceof File && (
      String(file.type || "").startsWith("image/")
      || /\.(avif|gif|heic|heif|jpe?g|png|webp)$/i.test(String(file.name || ""))
    );
    if (!isImage) {
      setStatus("Choose a JPG, HEIC, PNG, or WebP photo.", true);
      return;
    }

    const request = ++studio.photoRequest;
    const objectUrl = URL.createObjectURL(file);
    const image = new Image();
    image.addEventListener("load", () => {
      if (request !== studio.photoRequest) {
        URL.revokeObjectURL(objectUrl);
        return;
      }
      if (studio.photoUrl) URL.revokeObjectURL(studio.photoUrl);
      studio.photo = image;
      studio.photoUrl = objectUrl;
      studio.photoX = 50;
      studio.photoY = 50;
      updatePhotoPositionControls();
      setStatus("Photo added. It stays on this device.");
      render();
    });
    image.addEventListener("error", () => {
      URL.revokeObjectURL(objectUrl);
      if (request === studio.photoRequest) {
        setStatus("That photo could not be opened. Try a standard JPG, HEIC, PNG, or WebP file.", true);
      }
    });
    image.src = objectUrl;
  }

  function resetStudio() {
    form.reset();
    clearPhoto();
    studio.layout = DEFAULTS.layout;
    studio.accent = DEFAULTS.accent;
    studio.symbol = DEFAULTS.symbol;
    updateNoteCount();
    updateSubheaderSizeOutput();
    updateControlState();
    setStatus("Your photo stays on this device.");
    render();
  }

  function downloadFlyer() {
    render();
    setStatus("Preparing your 1080 × 1350 flyer...");
    canvas.toBlob((blob) => {
      if (!blob) {
        setStatus("The flyer could not be downloaded in this browser.", true);
        return;
      }
      const title = flyerCopy().title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
        .slice(0, 50) || "vibe-quest-flyer";
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = `${title}-vibe-quest.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
      setStatus("Flyer downloaded. Get it out there.");
    }, "image/png");
  }

  form.addEventListener("submit", (event) => event.preventDefault());
  form.addEventListener("input", (event) => {
    if (event.target === photoInput) return;
    if (event.target === noteInput) updateNoteCount();
    if (event.target === subheaderSizeInput) updateSubheaderSizeOutput();
    if (event.target === photoXInput) {
      studio.photoX = Number(photoXInput.value);
      updatePhotoPositionControls();
    }
    if (event.target === photoYInput) {
      studio.photoY = Number(photoYInput.value);
      updatePhotoPositionControls();
    }
    render();
  });
  photoInput?.addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    if (file) loadPhoto(file);
  });

  dropZone?.addEventListener("dragover", (event) => {
    event.preventDefault();
    dropZone.classList.add("is-dragover");
  });
  dropZone?.addEventListener("dragleave", () => dropZone.classList.remove("is-dragover"));
  dropZone?.addEventListener("drop", (event) => {
    event.preventDefault();
    dropZone.classList.remove("is-dragover");
    const file = event.dataTransfer?.files?.[0];
    if (file) loadPhoto(file);
  });

  view.addEventListener("click", (event) => {
    const target = event.target.closest("[data-flyer-layout], [data-flyer-accent], [data-flyer-symbol], [data-flyer-action]");
    if (!target) return;
    if (target.dataset.flyerLayout) studio.layout = target.dataset.flyerLayout;
    if (target.dataset.flyerAccent) studio.accent = target.dataset.flyerAccent;
    if (target.dataset.flyerSymbol) studio.symbol = target.dataset.flyerSymbol;
    if (target.dataset.flyerAction === "reset") {
      resetStudio();
      return;
    }
    if (target.dataset.flyerAction === "download") {
      downloadFlyer();
      return;
    }
    updateControlState();
    render();
  });

  window.addEventListener("beforeunload", () => {
    if (studio.photoUrl) URL.revokeObjectURL(studio.photoUrl);
  });

  window.vvFlyerStudio = { render };
  brandMark.addEventListener("load", render);
  brandWordmark.addEventListener("load", render);
  transparentWordmark.addEventListener("load", render);
  questMarks.addEventListener("load", render);
  brandMark.src = BRAND_MARK_URL;
  brandWordmark.src = BRAND_WORDMARK_URL;
  transparentWordmark.src = TRANSPARENT_WORDMARK_URL;
  questMarks.src = QUEST_MARK_URL;
  updateNoteCount();
  updateSubheaderSizeOutput();
  updatePhotoPositionControls();
  updateControlState();
  render();
  document.fonts?.ready.then(render).catch(() => {});
})();
