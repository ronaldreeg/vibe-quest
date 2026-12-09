(() => {
  "use strict";

  const WIDTH = 1080;
  const HEIGHT = 1350;
  const MAX_POINTS = 6;
  const TREASURE_MAP_LEFT = 28;
  const TREASURE_MAP_TOP = 344;
  const TREASURE_MAP_RIGHT = 1052;
  const TREASURE_MAP_BOTTOM = 1038;
  const TREASURE_LEGEND_TOP = 1052;
  const FONT_READING = '"Faculty Glyphic", Georgia, serif';
  const FONT_INTERFACE = '"VT323", monospace';
  const BRAND_MARK_URL = "./assets/brand/VQ-logo-flyer.svg?v=20260925-v1";
  const WORDMARK_URL = "./assets/brand/vibe-quest-wordmark-transparent.svg?v=20261208-v1";
  const QUEST_MARK_URL = "./assets/brand/vibe-marks-sept25.svg?v=20260925-v2";
  const QUEST_MARKS = [
    { x: 20.08, width: 245.06 },
    { x: 298.47, width: 245.06 },
    { x: 572.72, width: 245.06 },
    { x: 849.29, width: 245.06 },
    { x: 1107.9, width: 245.06 },
    { x: 1368.82, width: 245.06 },
    { x: 1630.88, width: 245.06 }
  ];
  const MAP_POINT_COLORS = ["#fa622e", "#f8d23d", "#0f8fb1", "#f45077", "#f3e9c4", "#9da962"];
  const COLORS = {
    charcoal: "#2f3035",
    charcoalDeep: "#22242a",
    cream: "#f3e9c4",
    orange: "#fa622e",
    yellow: "#f8d23d",
    pink: "#f45077",
    teal: "#0f8fb1",
    tealDeep: "#174f63"
  };
  const DEFAULT_POINTS = [
    { name: "First light coffee", note: "Start slow with something local and strong." },
    { name: "Market treasure hunt", note: "Find one thing you did not know you needed." },
    { name: "Sunset by the water", note: "Finish where the sky does most of the talking." }
  ];
  const WORKSHOP_COPY = {
    flyer: {
      eyebrow: "Quest Flyer Studio",
      title: "Make a flyer worth sharing.",
      intro: "Turn your photo and event details into a Vibe Quest flyer built for the feed, the group chat, and wherever your people are looking."
    },
    vibetinerary: {
      eyebrow: "Vibetinerary Studio",
      title: "Map a day worth taking.",
      intro: "Bundle a few good finds into one shareable route. Build a clear stop list or turn the day into a stylized, non-geographic treasure map."
    },
    icon: {
      eyebrow: "A little pixel mischief",
      title: "Gemcrafters.",
      intro: "Cook up a tiny treasure for your quest. Stamp shapes, play with pixels, or upload an image—then turn it into a badge or a photo."
    },
    "vibe-code": {
      eyebrow: "Vibe Code Generator",
      title: "Turn a link into a signal.",
      intro: "Make a branded code for a quest, map, sign-up page, menu, or anywhere else worth sending people."
    }
  };

  const view = document.querySelector("#shareView");
  const form = document.querySelector("#vibetineraryForm");
  const canvas = document.querySelector("#vibetineraryCanvas");
  const pointsContainer = document.querySelector("#vibetineraryPoints");
  const pointCount = document.querySelector("#vibetineraryPointCount");
  const photoInput = document.querySelector("#vibetineraryPhotoInput");
  const backgroundLabel = document.querySelector("[data-vibetinerary-background-label]");
  const backgroundHint = document.querySelector("[data-vibetinerary-background-hint]");
  const status = document.querySelector("#vibetineraryStatus");
  if (!view || !form || !pointsContainer || !(canvas instanceof HTMLCanvasElement)) return;

  const context = canvas.getContext("2d", { alpha: false });
  if (!context) return;

  const brandMark = new Image();
  brandMark.decoding = "async";
  const wordmark = new Image();
  wordmark.decoding = "async";
  const questMarks = new Image();
  questMarks.decoding = "async";
  const studio = {
    workshopMode: "flyer",
    layout: "list",
    accent: COLORS.yellow,
    gem: 0,
    points: DEFAULT_POINTS.map((point) => ({ ...point })),
    photo: null,
    photoUrl: "",
    photoRequest: 0
  };

  function rgba(hex, alpha) {
    const normalized = String(hex).replace("#", "").padEnd(6, "0").slice(0, 6);
    const value = Number.parseInt(normalized, 16);
    return `rgba(${(value >> 16) & 255}, ${(value >> 8) & 255}, ${value & 255}, ${alpha})`;
  }

  function blendColors(foreground, background, amount) {
    const front = Number.parseInt(foreground.slice(1), 16);
    const back = Number.parseInt(background.slice(1), 16);
    const channel = (shift) => Math.round(((front >> shift) & 255) * amount + ((back >> shift) & 255) * (1 - amount));
    return `#${[16, 8, 0].map((shift) => channel(shift).toString(16).padStart(2, "0")).join("")}`;
  }

  function contrastColor(hex) {
    function luminance(color) {
      const value = Number.parseInt(String(color).replace("#", "").padEnd(6, "0").slice(0, 6), 16);
      const linear = (channel) => {
        const normalized = channel / 255;
        return normalized <= 0.04045 ? normalized / 12.92 : ((normalized + 0.055) / 1.055) ** 2.4;
      };
      return 0.2126 * linear((value >> 16) & 255)
        + 0.7152 * linear((value >> 8) & 255)
        + 0.0722 * linear(value & 255);
    }
    const background = luminance(hex);
    const contrast = (foreground) => {
      const value = luminance(foreground);
      return (Math.max(background, value) + 0.05) / (Math.min(background, value) + 0.05);
    };
    const brandColor = contrast(COLORS.charcoalDeep) >= contrast(COLORS.cream) ? COLORS.charcoalDeep : COLORS.cream;
    if (contrast(brandColor) >= 4.5) return brandColor;
    const darker = "#17191c";
    const lighter = "#ffffff";
    return contrast(darker) >= contrast(lighter) ? darker : lighter;
  }

  function setFont(size, weight = 700, family = FONT_READING) {
    context.font = `${weight} ${size}px ${family}`;
  }

  function splitLongWord(word, maxWidth) {
    const chunks = [];
    let chunk = "";
    [...word].forEach((character) => {
      const next = chunk + character;
      if (chunk && context.measureText(next).width > maxWidth) {
        chunks.push(chunk);
        chunk = character;
      } else {
        chunk = next;
      }
    });
    if (chunk) chunks.push(chunk);
    return chunks;
  }

  function wrapLines(text, maxWidth) {
    const source = String(text || "").replace(/\s+/g, " ").trim();
    if (!source) return [""];
    const words = source.split(" ").flatMap((word) => context.measureText(word).width > maxWidth
      ? splitLongWord(word, maxWidth)
      : [word]);
    const lines = [];
    let line = "";
    words.forEach((word) => {
      const next = line ? `${line} ${word}` : word;
      if (line && context.measureText(next).width > maxWidth) {
        lines.push(line);
        line = word;
      } else {
        line = next;
      }
    });
    if (line) lines.push(line);
    return lines;
  }

  function fittedLines(text, maxWidth, maxLines, startSize, minSize, weight = 700, family = FONT_READING) {
    let size = startSize;
    let lines = [];
    while (size >= minSize) {
      setFont(size, weight, family);
      lines = wrapLines(text, maxWidth);
      if (lines.length <= maxLines) return { lines, size };
      size -= 2;
    }
    setFont(minSize, weight, family);
    const wrapped = wrapLines(text, maxWidth);
    lines = wrapped.slice(0, maxLines);
    if (wrapped.length > maxLines) {
      let last = lines[maxLines - 1];
      while (last && context.measureText(`${last}...`).width > maxWidth) last = last.slice(0, -1).trim();
      lines[maxLines - 1] = `${last}...`;
    }
    return { lines, size: minSize };
  }

  function drawText(text, options) {
    const result = fittedLines(
      text,
      options.maxWidth,
      options.maxLines,
      options.startSize,
      options.minSize,
      options.weight,
      options.family
    );
    const lineHeight = result.size * (options.lineHeight || 1.08);
    setFont(result.size, options.weight, options.family);
    context.fillStyle = options.color;
    context.textAlign = options.align || "left";
    context.textBaseline = "top";
    result.lines.forEach((line, index) => context.fillText(line, options.x, options.y + index * lineHeight));
    return options.y + result.lines.length * lineHeight;
  }

  function drawSingleLine(text, x, y, maxWidth, size, minSize, color, align = "left") {
    let fittedSize = size;
    while (fittedSize > minSize) {
      setFont(fittedSize, 700, FONT_INTERFACE);
      if (context.measureText(text).width <= maxWidth) break;
      fittedSize -= 1;
    }
    setFont(fittedSize, 700, FONT_INTERFACE);
    context.fillStyle = color;
    context.textAlign = align;
    context.textBaseline = "top";
    context.fillText(text, x, y, maxWidth);
  }

  function drawBrand(x, y, size) {
    if (brandMark.complete && brandMark.naturalWidth > 0) {
      context.drawImage(brandMark, x, y, size, size);
      return;
    }
    drawSingleLine("VIBE QUEST", x, y + 8, size * 1.6, 34, 24, COLORS.cream);
  }

  function drawPhotoCover(image, x, y, width, height) {
    const sourceWidth = image.naturalWidth || image.width;
    const sourceHeight = image.naturalHeight || image.height;
    const scale = Math.max(width / sourceWidth, height / sourceHeight);
    const drawWidth = sourceWidth * scale;
    const drawHeight = sourceHeight * scale;
    context.drawImage(
      image,
      x + (width - drawWidth) / 2,
      y + (height - drawHeight) / 2,
      drawWidth,
      drawHeight
    );
  }

  function drawBackground(overlayOpacity) {
    context.fillStyle = COLORS.charcoal;
    context.fillRect(0, 0, WIDTH, HEIGHT);
    if (!studio.photo) return;

    drawPhotoCover(studio.photo, 0, 0, WIDTH, HEIGHT);
    context.fillStyle = rgba(COLORS.charcoal, overlayOpacity);
    context.fillRect(0, 0, WIDTH, HEIGHT);
  }

  function fieldValue(name, fallback) {
    const field = form.elements.namedItem(name);
    return String(field?.value || fallback).trim();
  }

  function itineraryCopy() {
    return {
      title: fieldValue("vibetineraryTitle", "A day worth wandering"),
      intro: fieldValue("vibetineraryIntro", "Follow the good signs."),
      points: studio.points.map((point, index) => ({
        name: String(point.name || `Point ${index + 1}`).trim(),
        note: String(point.note || "A good place to wander.").trim()
      }))
    };
  }

  function drawListLayout(copy) {
    const accent = studio.accent;
    drawBackground(0.72);
    context.fillStyle = accent;
    context.fillRect(0, 0, 22, HEIGHT);
    drawSingleLine("VIBETINERARY", 66, 60, 620, 28, 19, accent);
    drawSingleLine(`${copy.points.length} POINT${copy.points.length === 1 ? "" : "S"} / ONE GOOD DAY`, 66, 97, 620, 22, 16, COLORS.cream);
    if (wordmark.complete && wordmark.naturalWidth > 0) {
      context.drawImage(wordmark, 818, 35, 200, 85);
    } else {
      drawBrand(826, 48, 52);
    }

    const titleEnd = drawText(copy.title, {
      x: 64,
      y: 186,
      maxWidth: 930,
      maxLines: 2,
      startSize: 92,
      minSize: 20,
      lineHeight: 0.98,
      weight: 700,
      family: FONT_READING,
      color: COLORS.cream
    });
    const introEnd = drawText(copy.intro, {
      x: 68,
      y: titleEnd + 24,
      maxWidth: 870,
      maxLines: 3,
      startSize: 28,
      minSize: 14,
      lineHeight: 1.2,
      weight: 600,
      family: FONT_READING,
      color: rgba(COLORS.cream, 0.82)
    });

    const startY = Math.max(469, introEnd + 44);
    const endY = 1158;
    const rowHeight = Math.min(142, (endY - startY) / copy.points.length);
    context.strokeStyle = rgba(COLORS.cream, 0.22);
    context.lineWidth = 2;

    copy.points.forEach((point, index) => {
      const rowY = startY + rowHeight * index;
      const numberSize = Math.min(78, rowHeight - 24);
      context.beginPath();
      context.moveTo(64, rowY);
      context.lineTo(1016, rowY);
      context.stroke();

      const numberColor = index % 2 === 0 ? accent : blendColors(accent, COLORS.charcoal, 0.72);
      context.fillStyle = numberColor;
      context.fillRect(64, rowY + 12, numberSize, numberSize);
      drawSingleLine(String(index + 1).padStart(2, "0"), 64 + numberSize / 2, rowY + 25, numberSize, 30, 22, contrastColor(numberColor), "center");

      const textX = 64 + numberSize + 28;
      const noteOffset = Math.min(59, Math.max(43, rowHeight - 54));
      drawText(point.name, {
        x: textX,
        y: rowY + 13,
        maxWidth: 1016 - textX,
        maxLines: 1,
        startSize: Math.min(38, noteOffset - 17),
        minSize: 12,
        lineHeight: 1,
        weight: 700,
        family: FONT_READING,
        color: COLORS.cream
      });
      drawText(point.note, {
        x: textX,
        y: rowY + noteOffset,
        maxWidth: 1016 - textX,
        maxLines: 2,
        startSize: Math.min(23, (rowHeight - noteOffset - 4) / 2 / 1.16),
        minSize: 14,
        lineHeight: 1.16,
        weight: 500,
        family: FONT_READING,
        color: rgba(COLORS.cream, 0.76)
      });
    });

    context.beginPath();
    context.moveTo(64, startY + rowHeight * copy.points.length);
    context.lineTo(1016, startY + rowHeight * copy.points.length);
    context.stroke();
    const footerY = HEIGHT - 112;
    const gemX = 1000;
    context.fillStyle = accent;
    // Cut the gem's lower diamond into the bar, revealing the real background.
    context.beginPath();
    context.moveTo(0, footerY);
    context.lineTo(gemX - 76, footerY);
    context.lineTo(gemX, footerY + 82);
    context.lineTo(gemX + 76, footerY);
    context.lineTo(WIDTH, footerY);
    context.lineTo(WIDTH, HEIGHT);
    context.lineTo(0, HEIGHT);
    context.closePath();
    context.fill();
    context.fillStyle = accent.toLowerCase() === COLORS.yellow ? COLORS.orange : contrastColor(accent);
    setFont(36, 700, FONT_INTERFACE);
    context.textAlign = "left";
    context.textBaseline = "middle";
    context.fillText("GET OUT THERE", 58, HEIGHT - 55);
    drawQuestGem(studio.gem, gemX, footerY, 112);
  }

  function regularPolygonPoints(count, centerX = 540, centerY = 690, radius = 232) {
    return Array.from({ length: count }, (_, index) => {
      const angle = -Math.PI / 2 + index * (Math.PI * 2 / count);
      return [
        centerX + Math.cos(angle) * radius,
        centerY + Math.sin(angle) * radius
      ];
    });
  }

  function mapPlacements(count) {
    if (count === 1) return [{ point: [540, 690] }];
    if (count === 2) {
      return [
        { point: [324, 558] },
        { point: [756, 822] }
      ];
    }
    const safeCount = Math.max(3, Math.min(MAX_POINTS, count));
    // The six-stop route sits slightly closer to the center so every marker
    // stays inside the island, including the top and bottom marker tiles.
    return regularPolygonPoints(safeCount, 540, 690, safeCount === 6 ? 195 : 232).map((point) => ({ point }));
  }

  function drawPixelSpark(x, y, size, color, target = context) {
    const unit = Math.max(3, Math.round(size / 5));
    target.fillStyle = color;
    target.fillRect(x - unit / 2, y - size / 2, unit, size);
    target.fillRect(x - size / 2, y - unit / 2, size, unit);
    target.fillRect(x - unit * 1.5, y - unit * 1.5, unit, unit);
    target.fillRect(x + unit * 0.5, y + unit * 0.5, unit, unit);
  }

  function drawQuestGem(index, centerX, centerY, size, target = context) {
    const mark = QUEST_MARKS[index % QUEST_MARKS.length];
    if (!questMarks.complete || questMarks.naturalWidth <= 0 || questMarks.naturalHeight <= 0) {
      drawPixelSpark(centerX, centerY, size * 0.7, MAP_POINT_COLORS[index % MAP_POINT_COLORS.length], target);
      return;
    }

    const sourceScale = questMarks.naturalWidth / 1920;
    target.save();
    target.imageSmoothingEnabled = false;
    target.drawImage(
      questMarks,
      mark.x * sourceScale,
      0,
      mark.width * sourceScale,
      questMarks.naturalHeight,
      centerX - size / 2,
      centerY - size / 2,
      size,
      size
    );
    target.restore();
  }

  function drawPixelTree(x, y, size, color, variant = 0) {
    const unit = Math.max(2, Math.round(size / 7));
    context.fillStyle = color;
    if (variant % 2 === 0) {
      context.fillRect(x + unit * 2, y, unit * 3, unit);
      context.fillRect(x + unit, y + unit, unit * 5, unit * 2);
      context.fillRect(x, y + unit * 3, unit * 7, unit * 2);
      context.fillRect(x + unit * 3, y + unit * 5, unit, unit * 2);
      return;
    }
    context.fillRect(x + unit * 3, y, unit, unit);
    context.fillRect(x + unit * 2, y + unit, unit * 3, unit * 2);
    context.fillRect(x + unit, y + unit * 3, unit * 5, unit * 2);
    context.fillRect(x + unit * 3, y + unit * 5, unit, unit * 2);
  }

  function drawPixelMountain(x, y, size, color, capColor) {
    const unit = Math.max(3, Math.round(size / 9));
    context.fillStyle = color;
    for (let row = 0; row < 5; row += 1) {
      context.fillRect(x - row * unit, y + row * unit, unit * (row * 2 + 1), unit);
    }
    context.fillStyle = capColor;
    context.fillRect(x, y, unit, unit);
    context.fillRect(x - unit, y + unit, unit * 2, unit);
  }

  function drawWaterMark(x, y, width, color) {
    context.fillStyle = color;
    context.fillRect(x, y, width, 4);
    context.fillRect(x + 10, y + 10, Math.max(12, width - 20), 4);
  }

  function drawPixelCloud(x, y, size, color) {
    const unit = Math.max(3, Math.round(size / 9));
    context.fillStyle = color;
    context.fillRect(x + unit * 2, y, unit * 3, unit);
    context.fillRect(x + unit, y + unit, unit * 6, unit * 2);
    context.fillRect(x, y + unit * 3, unit * 9, unit * 2);
    context.fillRect(x + unit, y + unit * 5, unit * 7, unit);
  }

  function drawPixelBolt(x, y, size, color) {
    const unit = Math.max(3, Math.round(size / 7));
    context.fillStyle = color;
    context.fillRect(x + unit * 2, y, unit * 3, unit * 2);
    context.fillRect(x + unit, y + unit * 2, unit * 3, unit * 2);
    context.fillRect(x, y + unit * 4, unit * 3, unit);
    context.fillRect(x + unit, y + unit * 5, unit, unit * 2);
  }

  function drawPixelUfo(x, y, size, color, lightColor) {
    const unit = Math.max(3, Math.round(size / 10));
    context.fillStyle = lightColor;
    context.fillRect(x + unit * 4, y, unit * 2, unit);
    context.fillRect(x + unit * 3, y + unit, unit * 4, unit * 2);
    context.fillStyle = color;
    context.fillRect(x + unit * 2, y + unit * 3, unit * 6, unit);
    context.fillRect(x, y + unit * 4, unit * 10, unit * 2);
    context.fillRect(x + unit * 2, y + unit * 6, unit * 6, unit);
    context.fillStyle = lightColor;
    context.fillRect(x + unit * 2, y + unit * 8, unit, unit * 2);
    context.fillRect(x + unit * 5, y + unit * 8, unit, unit * 2);
    context.fillRect(x + unit * 8, y + unit * 8, unit, unit * 2);
  }

  function traceTreasureIsland() {
    context.moveTo(108, 510);
    context.lineTo(108, 456);
    context.lineTo(188, 456);
    context.lineTo(188, 410);
    context.lineTo(330, 410);
    context.lineTo(330, 370);
    context.lineTo(460, 370);
    context.lineTo(460, 398);
    context.lineTo(596, 398);
    context.lineTo(596, 362);
    context.lineTo(750, 362);
    context.lineTo(750, 408);
    context.lineTo(870, 408);
    context.lineTo(870, 454);
    context.lineTo(964, 454);
    context.lineTo(964, 536);
    context.lineTo(1024, 536);
    context.lineTo(1024, 724);
    context.lineTo(980, 724);
    context.lineTo(980, 860);
    context.lineTo(886, 860);
    context.lineTo(886, 930);
    context.lineTo(760, 930);
    context.lineTo(760, 1008);
    context.lineTo(600, 1008);
    context.lineTo(600, 980);
    context.lineTo(428, 980);
    context.lineTo(428, 1018);
    context.lineTo(274, 1018);
    context.lineTo(274, 972);
    context.lineTo(168, 972);
    context.lineTo(168, 906);
    context.lineTo(82, 906);
    context.lineTo(82, 770);
    context.lineTo(44, 770);
    context.lineTo(44, 612);
    context.lineTo(108, 612);
    context.closePath();
  }

  function drawQuestGemHalo() {
    // The same spark is scattered around the shore at varying sizes.
    const sparks = [
      [138, 442, 30], [199, 441, 56], [275, 405, 40],
      [110, 494, 55], [77, 607, 55],
      [772, 405, 40], [817, 400, 32], [997, 531, 55], [1012, 589, 30],
      [106, 930, 30], [171, 932, 55], [491, 998, 30],
      [853, 968, 42], [922, 959, 55], [950, 905, 40]
    ];
    // The island is translucent, so keep sparks outside its outline.
    context.save();
    context.beginPath();
    context.rect(TREASURE_MAP_LEFT, TREASURE_MAP_TOP,
      TREASURE_MAP_RIGHT - TREASURE_MAP_LEFT, TREASURE_MAP_BOTTOM - TREASURE_MAP_TOP);
    context.save();
    context.translate(540, 690);
    context.scale(0.88, 0.88);
    context.translate(-540, -690);
    traceTreasureIsland();
    context.restore();
    context.clip('evenodd');

    sparks.forEach(([x, y, size]) => drawQuestGem(4, x, y, size));
    context.restore();
  }

  function drawIslandDepth() {
    // The island is translucent: keep the offset shadow and its stepped
    // highlights outside the original silhouette so they never show through.
    context.save();
    context.beginPath();
    context.rect(TREASURE_MAP_LEFT, TREASURE_MAP_TOP,
      TREASURE_MAP_RIGHT - TREASURE_MAP_LEFT, TREASURE_MAP_BOTTOM - TREASURE_MAP_TOP);
    context.save();
    context.translate(540, 690);
    context.scale(0.88, 0.88);
    context.translate(-540, -690);
    traceTreasureIsland();
    context.restore();
    context.clip('evenodd');

    context.translate(540, 690);
    context.scale(0.88, 0.88);
    context.translate(-540, -690);
    context.lineJoin = 'miter';
    context.save();
    context.translate(0, 28);
    context.beginPath();
    traceTreasureIsland();
    context.fillStyle = COLORS.charcoalDeep;
    context.fill();
    context.strokeStyle = rgba(COLORS.cream, 0.83);
    context.lineWidth = 3;
    context.setLineDash([30, 9, 6, 9]);
    context.stroke();
    context.restore();

    context.save();
    context.translate(0, 14);
    context.beginPath();
    traceTreasureIsland();
    context.fillStyle = COLORS.tealDeep;
    context.fill();
    context.strokeStyle = rgba(COLORS.teal, 0.8);
    context.lineWidth = 4;
    context.stroke();
    context.restore();
    context.restore();
  }

  function drawTerrainMap(accent) {
    context.save();
    context.beginPath();
    context.rect(
      TREASURE_MAP_LEFT,
      TREASURE_MAP_TOP - 52,
      TREASURE_MAP_RIGHT - TREASURE_MAP_LEFT,
      TREASURE_MAP_BOTTOM - TREASURE_MAP_TOP + 52
    );
    context.clip();

    drawQuestGemHalo();
    drawIslandDepth();

    context.save();
    context.translate(540, 690);
    context.scale(0.88, 0.88);
    context.translate(-540, -690);

    context.fillStyle = rgba(COLORS.tealDeep, 0.78);
    context.beginPath();
    traceTreasureIsland();
    context.fill();

    context.save();
    context.clip();
    context.fillStyle = rgba(COLORS.charcoalDeep, 0.72);
    const gridSize = 52;
    for (let x = 44; x <= 1024; x += gridSize) {
      context.fillRect(x - 2, 350, 4, 680);
    }
    for (let y = 362; y <= 1018; y += gridSize) {
      context.fillRect(40, y - 2, 1000, 4);
    }
    context.restore();

    context.strokeStyle = rgba(COLORS.teal, 0.82);
    context.lineWidth = 5;
    context.stroke();
    context.restore();
    context.restore();
  }

  function drawDestination(_point, placement, index) {
    const [pointX, pointY] = placement.point;
    const color = MAP_POINT_COLORS[index % MAP_POINT_COLORS.length];
    const tileSize = 74;
    context.fillStyle = rgba(COLORS.charcoalDeep, 0.94);
    context.fillRect(pointX - tileSize / 2 + 5, pointY - tileSize / 2 + 5, tileSize, tileSize);
    context.fillStyle = COLORS.charcoal;
    context.fillRect(pointX - tileSize / 2, pointY - tileSize / 2, tileSize, tileSize);
    context.strokeStyle = rgba(color, 0.78);
    context.lineWidth = 3;
    context.strokeRect(pointX - tileSize / 2 + 1.5, pointY - tileSize / 2 + 1.5, tileSize - 3, tileSize - 3);
    drawQuestGem(index, pointX, pointY, 48);

    const badgeSize = 24;
    context.fillStyle = color;
    context.fillRect(pointX + 25, pointY - 43, badgeSize, badgeSize);
    drawSingleLine(String(index + 1), pointX + 37, pointY - 40, 22, 18, 15, contrastColor(color), "center");
  }

  function drawTreasureLegend(copy, accent) {
    context.fillStyle = COLORS.charcoal;
    context.fillRect(0, TREASURE_LEGEND_TOP, WIDTH, HEIGHT - TREASURE_LEGEND_TOP);
    context.fillStyle = accent;
    context.fillRect(28, TREASURE_LEGEND_TOP, 1024, 5);

    const leftCount = Math.ceil(copy.points.length / 2);
    const columnGap = 42;
    const columnWidth = (1024 - columnGap) / 2;
    const rowHeight = 80;
    const startY = TREASURE_LEGEND_TOP + 22;

    copy.points.forEach((point, index) => {
      const isRight = index >= leftCount;
      const rowIndex = isRight ? index - leftCount : index;
      const x = 28 + (isRight ? columnWidth + columnGap : 0);
      const y = startY + rowIndex * rowHeight;
      const color = MAP_POINT_COLORS[index % MAP_POINT_COLORS.length];

      context.fillStyle = color;
      context.fillRect(x, y + 2, 34, 34);
      drawSingleLine(String(index + 1), x + 17, y + 7, 30, 22, 17, contrastColor(color), "center");
      drawText(point.name, {
        x: x + 48,
        y,
        maxWidth: columnWidth - 48,
        maxLines: 1,
        startSize: 24,
        minSize: 18,
        lineHeight: 1,
        weight: 700,
        family: FONT_READING,
        color: COLORS.cream
      });
      drawText(point.note, {
        x: x + 48,
        y: y + 31,
        maxWidth: columnWidth - 48,
        maxLines: 2,
        startSize: 16,
        minSize: 13,
        lineHeight: 1.08,
        weight: 500,
        family: FONT_READING,
        color: rgba(COLORS.cream, 0.7)
      });
    });
  }

  function drawMapLayout(copy) {
    const accent = studio.accent;
    context.fillStyle = COLORS.charcoal;
    context.fillRect(0, 0, WIDTH, HEIGHT);
    drawBrand(54, 30, 72);
    drawSingleLine("VIBETINERARY / TREASURE MAP", 142, 50, 868, 28, 19, accent);

    // Keep a two-line title and opening note above the outer gem halo.
    const hasTwoLineTitle = fittedLines(copy.title, 960, 2, 70, 48, 700, FONT_READING).lines.length > 1;
    const titleEnd = drawText(copy.title, {
      x: 58,
      y: 154,
      maxWidth: 960,
      maxLines: 2,
      startSize: hasTwoLineTitle ? 60 : 70,
      minSize: 48,
      lineHeight: 1.02,
      weight: 700,
      family: FONT_READING,
      color: COLORS.cream
    });
    drawText(copy.intro, {
      x: 62,
      y: titleEnd + 14,
      maxWidth: 910,
      maxLines: 2,
      startSize: hasTwoLineTitle ? 18 : 22,
      minSize: 18,
      lineHeight: 1.18,
      weight: 500,
      family: FONT_READING,
      color: rgba(COLORS.cream, 0.78)
    });

    context.fillStyle = COLORS.charcoal;
    context.fillRect(
      TREASURE_MAP_LEFT,
      TREASURE_MAP_TOP,
      TREASURE_MAP_RIGHT - TREASURE_MAP_LEFT,
      TREASURE_MAP_BOTTOM - TREASURE_MAP_TOP
    );
    if (studio.photo) {
      context.save();
      context.beginPath();
      context.rect(
        TREASURE_MAP_LEFT,
        TREASURE_MAP_TOP,
        TREASURE_MAP_RIGHT - TREASURE_MAP_LEFT,
        TREASURE_MAP_BOTTOM - TREASURE_MAP_TOP
      );
      context.clip();
      drawPhotoCover(
        studio.photo,
        TREASURE_MAP_LEFT,
        TREASURE_MAP_TOP,
        TREASURE_MAP_RIGHT - TREASURE_MAP_LEFT,
        TREASURE_MAP_BOTTOM - TREASURE_MAP_TOP
      );
      context.fillStyle = rgba(COLORS.charcoal, 0.8);
      context.fillRect(
        TREASURE_MAP_LEFT,
        TREASURE_MAP_TOP,
        TREASURE_MAP_RIGHT - TREASURE_MAP_LEFT,
        TREASURE_MAP_BOTTOM - TREASURE_MAP_TOP
      );
      context.restore();
    }
    drawTerrainMap(accent);

    const placements = mapPlacements(copy.points.length);
    copy.points.forEach((point, index) => drawDestination(point, placements[index], index));
    drawTreasureLegend(copy, accent);
  }

  function render() {
    const copy = itineraryCopy();
    context.save();
    context.setTransform(1, 0, 0, 1, 0, 0);
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";
    context.clearRect(0, 0, WIDTH, HEIGHT);
    if (studio.layout === "map") drawMapLayout(copy);
    else drawListLayout(copy);
    context.restore();
  }

  function createPointEditor(point, index) {
    const row = document.createElement("div");
    row.className = "vibetinerary-point";
    row.dataset.vibetineraryPoint = String(index);

    const number = document.createElement("span");
    number.className = "vibetinerary-point-number";
    number.textContent = String(index + 1).padStart(2, "0");
    row.appendChild(number);

    const fields = document.createElement("div");
    fields.className = "vibetinerary-point-fields";
    const nameLabel = document.createElement("label");
    nameLabel.textContent = "Point name";
    const nameInput = document.createElement("input");
    nameInput.type = "text";
    nameInput.maxLength = 42;
    nameInput.value = point.name;
    nameInput.placeholder = "Coffee, market, trail...";
    nameInput.dataset.pointField = "name";
    nameLabel.appendChild(nameInput);
    const noteLabel = document.createElement("label");
    noteLabel.textContent = "Little blurb";
    const noteInput = document.createElement("textarea");
    noteInput.maxLength = 90;
    noteInput.rows = 2;
    noteInput.value = point.note;
    noteInput.placeholder = "What makes this stop worth it?";
    noteInput.dataset.pointField = "note";
    noteLabel.appendChild(noteInput);
    fields.append(nameLabel, noteLabel);
    row.appendChild(fields);

    const remove = document.createElement("button");
    remove.className = "vibetinerary-remove-point";
    remove.type = "button";
    remove.dataset.vibetineraryRemove = String(index);
    remove.setAttribute("aria-label", `Remove point ${index + 1}`);
    remove.title = `Remove point ${index + 1}`;
    remove.textContent = "x";
    remove.disabled = studio.points.length === 1;
    row.appendChild(remove);
    return row;
  }

  function renderPointEditors() {
    pointsContainer.replaceChildren(...studio.points.map(createPointEditor));
    if (pointCount) pointCount.value = `${studio.points.length} / ${MAX_POINTS}`;
    const addButton = view.querySelector('[data-vibetinerary-action="add"]');
    if (addButton) addButton.disabled = studio.points.length >= MAX_POINTS;
  }

  function updateControlState() {
    const isTreasureMap = studio.layout === "map";
    view.querySelectorAll("[data-workshop-mode]").forEach((button) => {
      const active = button.dataset.workshopMode === studio.workshopMode;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    view.querySelectorAll("[data-vibetinerary-layout]").forEach((button) => {
      const active = button.dataset.vibetineraryLayout === studio.layout;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    view.querySelectorAll("[data-vibetinerary-accent]").forEach((button) => {
      const active = button.dataset.vibetineraryAccent === studio.accent;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    view.querySelectorAll("[data-vibetinerary-gem]").forEach((button) => {
      const active = Number(button.dataset.vibetineraryGem) === studio.gem;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    const gemOptions = view.querySelector("[data-vibetinerary-gem-options]");
    if (gemOptions) gemOptions.hidden = isTreasureMap;
    if (backgroundLabel) {
      backgroundLabel.textContent = isTreasureMap
        ? "Treasure map background (optional)"
        : "Background image (optional)";
    }
    if (backgroundHint) {
      backgroundHint.textContent = isTreasureMap
        ? "Adds a subtle photo beneath the illustrated route. This is a playful layout, not a geographic map."
        : "Adds a soft full-frame image behind the stop list.";
    }
  }

  function setWorkshopMode(mode) {
    studio.workshopMode = ["flyer", "vibetinerary", "vibe-code", "icon"].includes(mode) ? mode : "flyer";
    view.querySelectorAll("[data-workshop-panel]").forEach((panel) => {
      panel.hidden = panel.dataset.workshopPanel !== studio.workshopMode;
    });
    const copy = WORKSHOP_COPY[studio.workshopMode];
    const eyebrow = document.querySelector("#workshopEyebrow");
    const title = document.querySelector("#workshopTitle");
    const intro = document.querySelector("#workshopIntro");
    if (eyebrow) eyebrow.textContent = copy.eyebrow;
    if (title) title.textContent = copy.title;
    if (intro) intro.textContent = copy.intro;
    updateControlState();
    if (studio.workshopMode === "vibetinerary") render();
    else if (studio.workshopMode === "vibe-code") window.vvVibeCodeStudio?.render();
    else if (studio.workshopMode === "icon") window.vvIconStudio?.render();
    else window.vvFlyerStudio?.render();
  }

  function setStatus(message, isError = false) {
    if (!status) return;
    status.textContent = message;
    status.classList.toggle("is-error", isError);
  }

  function clearPhoto() {
    studio.photoRequest += 1;
    studio.photo = null;
    if (studio.photoUrl) URL.revokeObjectURL(studio.photoUrl);
    studio.photoUrl = "";
    if (photoInput) photoInput.value = "";
    const removeButton = view.querySelector('[data-vibetinerary-action="clear-photo"]');
    if (removeButton) removeButton.hidden = true;
  }

  function loadPhoto(file) {
    const isImage = file instanceof File && (
      String(file.type || "").startsWith("image/")
      || /\.(avif|gif|heic|heif|jpe?g|png|webp)$/i.test(String(file.name || ""))
    );
    if (!isImage) {
      setStatus("Choose a JPG, HEIC, PNG, or WebP background image.", true);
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
      const removeButton = view.querySelector('[data-vibetinerary-action="clear-photo"]');
      if (removeButton) removeButton.hidden = false;
      setStatus(studio.layout === "map"
        ? "Subtle treasure-map background added. It stays on this device."
        : "Background added. It stays on this device.");
      render();
    });
    image.addEventListener("error", () => {
      URL.revokeObjectURL(objectUrl);
      if (request === studio.photoRequest) {
        setStatus("That image could not be opened. Try a standard JPG, PNG, or WebP file.", true);
      }
    });
    image.src = objectUrl;
  }

  function reset() {
    form.reset();
    clearPhoto();
    studio.layout = "list";
    studio.accent = COLORS.yellow;
    studio.gem = 0;
    studio.points = DEFAULT_POINTS.map((point) => ({ ...point }));
    renderPointEditors();
    updateControlState();
    setStatus("Build a route with up to six points.");
    render();
  }

  function download() {
    render();
    if (status) status.textContent = "Preparing your 1080 x 1350 Vibetinerary...";
    canvas.toBlob((blob) => {
      if (!blob) {
        if (status) status.textContent = "This browser could not download the Vibetinerary.";
        return;
      }
      const slug = itineraryCopy().title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "")
        .slice(0, 50) || "vibetinerary";
      const objectUrl = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = objectUrl;
      link.download = `${slug}-vibetinerary.png`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
      if (status) status.textContent = "Vibetinerary downloaded. Send out the route.";
    }, "image/png");
  }

  form.addEventListener("submit", (event) => event.preventDefault());
  form.addEventListener("input", (event) => {
    if (event.target === photoInput) return;
    const row = event.target.closest("[data-vibetinerary-point]");
    const field = event.target.dataset.pointField;
    if (row && field) {
      const index = Number(row.dataset.vibetineraryPoint);
      if (studio.points[index]) studio.points[index][field] = event.target.value;
    }
    render();
  });
  photoInput?.addEventListener("change", (event) => {
    const file = event.target.files?.[0];
    if (file) loadPhoto(file);
  });

  view.addEventListener("click", (event) => {
    const target = event.target.closest("[data-workshop-mode], [data-vibetinerary-layout], [data-vibetinerary-accent], [data-vibetinerary-gem], [data-vibetinerary-action], [data-vibetinerary-remove]");
    if (!target) return;
    if (target.dataset.workshopMode) {
      setWorkshopMode(target.dataset.workshopMode);
      return;
    }
    if (target.dataset.vibetineraryLayout) studio.layout = target.dataset.vibetineraryLayout;
    if (target.dataset.vibetineraryAccent) studio.accent = target.dataset.vibetineraryAccent;
    if (target.dataset.vibetineraryGem !== undefined) studio.gem = Number(target.dataset.vibetineraryGem);
    if (target.dataset.vibetineraryAction === "add" && studio.points.length < MAX_POINTS) {
      studio.points.push({ name: `New point ${studio.points.length + 1}`, note: "Add a small reason to stop here." });
      renderPointEditors();
    }
    if (target.dataset.vibetineraryAction === "clear-photo") {
      clearPhoto();
      setStatus("Background removed. Your itinerary is unchanged.");
      render();
      return;
    }
    if (target.dataset.vibetineraryRemove !== undefined && studio.points.length > 1) {
      studio.points.splice(Number(target.dataset.vibetineraryRemove), 1);
      renderPointEditors();
    }
    if (target.dataset.vibetineraryAction === "reset") {
      reset();
      return;
    }
    if (target.dataset.vibetineraryAction === "download") {
      download();
      return;
    }
    updateControlState();
    render();
  });

  window.vvVibetineraryStudio = {
    render,
    setWorkshopMode,
    getTreasureMapPoints(count) {
      return mapPlacements(count).map(({ point }) => [...point]);
    }
  };
  window.addEventListener("beforeunload", () => {
    if (studio.photoUrl) URL.revokeObjectURL(studio.photoUrl);
  });
  brandMark.addEventListener("load", render);
  brandMark.src = BRAND_MARK_URL;
  wordmark.addEventListener("load", render);
  wordmark.src = WORDMARK_URL;
  questMarks.addEventListener("load", render);
  questMarks.src = QUEST_MARK_URL;
  renderPointEditors();
  updateControlState();
  render();
  document.fonts?.ready.then(render).catch(() => {});
})();
