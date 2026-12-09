(() => {
  "use strict";
  const panel = document.querySelector('[data-workshop-panel="icon"]');
  const canvas = document.querySelector('#iconCanvas');
  const preview = document.querySelector('#iconSmallPreview');
  if (!panel || !canvas || !preview) return;
  const ctx = canvas.getContext('2d');
  const previewCtx = preview.getContext('2d');
  // Keep the placement guide separate from the art, badge preview and PNG export.
  const guide = document.createElement('canvas');
  guide.width = guide.height = 512; guide.setAttribute('aria-hidden', 'true');
  Object.assign(guide.style, { position: 'absolute', inset: '0', width: '100%', height: '100%', pointerEvents: 'none' });
  canvas.parentElement.style.position = 'relative';
  canvas.parentElement.appendChild(guide);
  const guideCtx = guide.getContext('2d');
  const guideMask = document.createElement('canvas'); guideMask.width = guideMask.height = 512;
  const guideWhite = document.createElement('canvas'); guideWhite.width = guideWhite.height = 512;
  const status = document.querySelector('#iconStatus');
  const upload = document.querySelector('#iconUpload');
  const uploadControls = document.querySelector('#iconUploadControls');
  const cropX = document.querySelector('#iconCropX');
  const cropY = document.querySelector('#iconCropY');
  const cropZoom = document.querySelector('#iconCropZoom');
  const pixelate = document.querySelector('#iconPixelate');
  const pixelSize = document.querySelector('#iconPixelSize');
  const pixelSizeControl = document.querySelector('#iconPixelSizeControl');
  const pixelSizeValue = document.querySelector('#iconPixelSizeValue');
  const custom = document.querySelector('#iconCustomColor');
  const brushSize = document.querySelector('#iconBrushSize');
  const brushSizeValue = document.querySelector('#iconBrushSizeValue');
  const brushStretch = document.querySelector('#iconBrushStretch');
  const outputHint = document.querySelector('#iconOutputHint');
  const backgroundOptions = document.querySelector('#iconPhotoBackground');
  const previewLabel = document.querySelector('#iconPreviewLabel');
  const C = { o: '#fa622e', a: '#f6a938', y: '#f8d23d', c: '#f3e9c4', t: '#0f8fb1', d: '#2f3035', p: '#f45077', v: '#9da962' };
  const patterns = {
    spark: ['................','................','.......yy.......','.......yy.......','......yyyy......','......yyyy......','.....yyyyyy.....','..yyyyyyyyyyyy..','..yyyyyyyyyyyy..','.....yyyyyy.....','......yyyy......','......yyyy......','.......yy.......','.......yy.......','................','................'],
    mushroom: ['................','.....oooooo.....','...oooooooooo...','..oooccoooccoo..','.ooooccoooccooo.','.oooooooooooooo.','.oooccooooocooo.','.oooccooooocooo.','..oooooooooooo..','....cccccccc....','.....cccccc.....','.....cc..cc.....','.....cccccc.....','....cccccccc....','................','................'],
    blank: Array(16).fill('................')
  };
  const state = { destination: 'badge', photoBackground: '#2f3035', size: 16, pixels: [], color: C.o, shape: 'square', rotation: 0, stampSize: '1x1', tool: 'pencil', history: [], image: null, pointer: false, lastPoint: null, cursorX: 7, cursorY: 7, keyboard: false, hover: null, uploadRequest: 0 };
  const shapes = ['square', 'triangle', 'circle', 'semicircle', 'quarter', 'curved'];
  function say(text) { status.textContent = text; }
  function piece(color, shape = 'square', rotation = 0, x = 0, y = 0, cols = 1, rows = 1) { return { color, shape, rotation, x, y, cols, rows }; }
  // These starters use the same editable pieces as the shape brush. The eight-cell
  // design grid scales evenly to each supported canvas size.
  const shapeStarters = {
    sunrise: [
      ['y', 'circle', 0, 2, 1, 4, 4],
      ['o', 'triangle', 270, 1, 4, 2, 2],
      ['o', 'triangle', 0, 3, 4, 2, 2],
      ['p', 'triangle', 270, 3, 4, 2, 2],
      ['p', 'triangle', 0, 5, 4, 2, 2],
      ['t', 'square', 0, 1, 6, 6, 1]
    ],
    flower: [
      ['t', 'square', 0, 3, 4, 2, 3],
      ['t', 'triangle', 270, 2, 5, 1, 1],
      ['t', 'triangle', 0, 5, 5, 1, 1],
      ['p', 'circle', 0, 3, 1, 2, 2],
      ['p', 'circle', 0, 2, 2, 2, 2],
      ['p', 'circle', 0, 4, 2, 2, 2],
      ['p', 'circle', 0, 3, 3, 2, 2],
      ['y', 'circle', 0, 3, 2, 2, 2]
    ],
    'gem-pattern': (() => {
      // Eight-cell reference: two quarter-circle fields flank a diagonal
      // procession of gems, each built from the selectable Curve brush.
      const pieces = [];
      for (let y = 0; y < 8; y++) {
        for (let x = 0; x < 8; x++) {
          if (x + y < 6) pieces.push([(x + y) % 2 ? 'o' : 'y', 'quarter', 270, x, y, 1, 1]);
          if (x + y > 8) pieces.push([(x + y) % 2 ? 'y' : 'o', 'quarter', 90, x, y, 1, 1]);
        }
      }
      // Four small corner accents complete the reference without a background.
      pieces.push(['o', 'curved', 270, 0, 0, 1, 1]);
      pieces.push(['o', 'curved', 0, 7, 0, 1, 1]);
      pieces.push(['o', 'curved', 180, 0, 7, 1, 1]);
      pieces.push(['y', 'curved', 90, 7, 7, 1, 1]);
      for (let row = 0; row < 7; row++) {
        const x = 6 - row, y = row;
        pieces.push(['y', 'curved', 90, x, y, 1, 1]);
        pieces.push(['y', 'curved', 180, x + 1, y, 1, 1]);
        pieces.push(['o', 'curved', 0, x, y + 1, 1, 1]);
        pieces.push(['o', 'curved', 270, x + 1, y + 1, 1, 1]);
      }
      return pieces;
    })(),
    vibe: [
      // A single scalable word, split into editable cells by the normal stamp
      // renderer. Its fine letterforms survive even the eight-cell grid.
      ['o', 'vibe-word', 0, 0, 0, 8, 8]
    ],
    q: [
      // Sixteen-cell reference: a yellow field and one clipped, editable Q.
      ['y', 'square', 0, 0, 0, 8, 8],
      ['o', 'q-reference', 0, 0, 0, 8, 8]
    ],

  };
  // Each reference tile is a square, optionally overlaid with a triangle.
  // Lowercase token: background color, triangle color, clockwise rotation.
  const skullReference = [
    'o yd90 o yd90 o yd90 o yd90 o yd90 o yd90 o yd90 o yd90',
    'yd90 o yd90 o yd90 o yd90 o yd90 o yd90 o yd90 o yd90 o',
    'o yd90 o yd90 o o o o o o o yd90 o yd90 o yd90',
    'yd90 o yd90 o c c c c c c c o yd90 o yd90 o',
    'o yd90 o c c c c c c c c c o yd90 o y',
    'y o o c c c c c c c c c o o yd180 o',
    'o yd0 o c d d c c c d d c o yd270 o y',
    'y o o c c c c c c c c c o o yd180 o',
    'o yd0 o c c c c d c c c c o yd270 o y',
    'y o o c c c c d c c c c o o yd180 o',
    'o yd0 y o d c c c c c c d y yd270 o y',
    'y o d o c d c c c c d c o o yd180 o',
    'o d o o c d d d d d d c o d o y',
    'y o oy270 y o c c c c c c o y oy0 d o',
    'o d o oy90 d o c c c c o d oy180 d o y',
    'y o yd180 o yd180 o yd180 o yd180 o yd180 o yd180 o yd180 o'
  ].map(row => row.split(' '));
  function pixelsFromTemplate(name, size) {
    if (name === 'mushroom') {
      // Each reference tile uses the studio's quarter-circle brush over a
      // contrasting square; the open door and outer space stay transparent.
      const span = size / 16;
      return Array.from({ length: size * size }, (_, i) => {
        const col = i % size, row = Math.floor(i / size);
        const x = Math.floor(col / span), y = Math.floor(row / span);
        const tile = patterns.mushroom[y][x];
        if (tile === '.') return null;
        const dx = col % span, dy = row % span;
        if (y <= 8 && tile === 'c') return piece(C.c, 'square', 0, dx, dy, span, span);
        const base = piece(y <= 8 ? C.c : C.o, 'square', 0, dx, dy, span, span);
        return { ...piece(y <= 8 ? C.o : C.c, 'quarter', y <= 8 ? 270 : 0, dx, dy, span, span), under: base };
      });
    }
    if (name === 'spark') {
      // The orange half uses the same editable triangle brush as the studio.
      // At 32×32, each reference tile spans two cells and keeps its diagonal.
      const chunky = ['........', '...yy...', '..yyyy..', '.yyyyyy.', '.yyyyyy.', '..yyyy..', '...yy...', '........'];
      const span = Math.max(1, size / 16);
      return Array.from({ length: size * size }, (_, i) => {
        const col = i % size, row = Math.floor(i / size);
        const x = Math.floor(col * 16 / size), y = Math.floor(row * 16 / size);
        if ((size === 8 ? chunky[row][col] : patterns.spark[y][x]) !== 'y') return null;
        const dx = col % span, dy = row % span;
        const base = piece(C.y, 'square', 0, dx, dy, span, span);
        return col < size / 2 ? { ...piece(C.o, 'triangle', 0, dx, dy, span, span), under: base } : base;
      });
    }
    if (name === 'skull') {
      const pixels = Array(size * size).fill(null), scale = size / 16;
      skullReference.forEach((row, y) => row.forEach((tile, x) => {
        const left = x * scale, top = y * scale;
        for (let dy = 0; dy < scale; dy++) for (let dx = 0; dx < scale; dx++) {
          const index = (top + dy) * size + left + dx;
          const base = piece(C[tile[0]], 'square', 0, dx, dy, scale, scale);
          pixels[index] = tile.length === 1 ? base : {
            ...piece(C[tile[1]], 'triangle', Number(tile.slice(2)), dx, dy, scale, scale), under: base
          };
        }
      }));
      return pixels;
    }
    if (shapeStarters[name]) {
      const pixels = Array(size * size).fill(null), scale = size / 8;
      shapeStarters[name].forEach(([color, shape, rotation, left, top, width, height]) => {
        const x = left * scale, y = top * scale, cols = width * scale, rows = height * scale;
        for (let dy = 0; dy < rows; dy++) for (let dx = 0; dx < cols; dx++) {
          const index = (y + dy) * size + x + dx;
          pixels[index] = { ...piece(C[color], shape, rotation, dx, dy, cols, rows), under: pixels[index] };
        }
      });
      if (name === 'q') {
        // A shared background mask lets Fill recolor the visible yellow field,
        // including transparent corners inside the orange stamp's bounding box.
        const mask = document.createElement('canvas'); mask.width = mask.height = 512;
        const context = mask.getContext('2d'); context.fillRect(0, 0, 512, 512);
        pixels.forEach(p => { p.under = { ...p.under, shape: 'fill-mask', mask }; });
      }
      return pixels;
    }
    const rows = patterns[name] || patterns.blank;
    return Array.from({ length: size * size }, (_, i) => {
      const x = Math.floor((i % size) * 16 / size), y = Math.floor(Math.floor(i / size) * 16 / size);
      const color = C[rows[y][x]];
      return color ? piece(color) : null;
    });
  }
  function snapshot() {
    state.history.push({ size: state.size, pixels: state.pixels.map(p => p && { ...p }), image: state.image,
      cropX: cropX.value, cropY: cropY.value, cropZoom: cropZoom.value, pixelate: pixelate.checked, pixelSize: pixelSize.value });
    if (state.history.length > 50) state.history.shift();
  }
  function updateControls() {
    panel.querySelectorAll('[data-icon-destination]').forEach(b => { const active = b.dataset.iconDestination === state.destination; b.classList.toggle('is-active', active); b.setAttribute('aria-pressed', String(active)); });
    panel.querySelectorAll('[data-icon-background]').forEach(b => { const active = b.dataset.iconBackground === state.photoBackground; b.classList.toggle('is-active', active); b.setAttribute('aria-pressed', String(active)); });
    const isPhoto = state.destination === 'photo';
    pixelSizeControl.hidden = !pixelate.checked;
    const pixelDescription = Number(pixelSize.value) <= 16 ? 'Fine' : Number(pixelSize.value) >= 48 ? 'Chunky' : 'Medium';
    pixelSizeValue.textContent = pixelDescription;
    pixelSize.setAttribute('aria-valuetext', `${pixelDescription} pixels, ${Math.round(512 / Number(pixelSize.value))} blocks across`);
    backgroundOptions.hidden = !isPhoto;
    outputHint.textContent = isPhoto ? 'Your square drawing sits centered on a wide photo. Uploaded images use a wide crop.' : 'Your badge stays separate from your quest photo.';
    previewLabel.textContent = isPhoto ? 'Quest photo preview' : 'Quest badge preview';
    preview.setAttribute('aria-label', isPhoto ? 'Wide quest photo preview' : 'Badge at listing size');
    preview.classList.toggle('is-photo', isPhoto);
    panel.querySelector('[data-icon-action="use"]').textContent = isPhoto ? 'Use as quest photo' : 'Use as quest badge';
    panel.querySelectorAll('[data-icon-color]').forEach(b => { const active = b.dataset.iconColor === state.color; b.classList.toggle('is-active', active); b.setAttribute('aria-pressed', String(active)); });
    panel.querySelectorAll('[data-icon-tool]').forEach(b => { const active = b.dataset.iconTool === state.tool; b.classList.toggle('is-active', active); b.setAttribute('aria-pressed', String(active)); });
    panel.querySelectorAll('[data-icon-shape]').forEach(b => { const active = b.dataset.iconShape === state.shape; b.classList.toggle('is-active', active); b.setAttribute('aria-pressed', String(active)); const svg = b.querySelector('svg'); if (svg) svg.style.transform = `rotate(${state.rotation}deg)`; });
    panel.querySelectorAll('[data-icon-size]').forEach(b => { const active = Number(b.dataset.iconSize) === state.size; b.classList.toggle('is-active', active); b.setAttribute('aria-pressed', String(active)); });
    const maxBrushSize = Math.min(8, Math.floor(state.size / (brushStretch.checked ? 2 : 1)));
    brushSize.max = String(maxBrushSize);
    const brushCells = Math.min(Number(brushSize.value), maxBrushSize);
    brushSize.value = String(brushCells);
    const brushRows = brushCells * (brushStretch.checked ? 2 : 1);
    state.stampSize = `${brushCells}x${brushRows}`;
    brushSizeValue.textContent = `${brushCells} × ${brushRows} ${brushRows === 1 ? 'cell' : 'cells'}`;
    brushSize.setAttribute('aria-valuetext', `${brushCells} by ${brushRows} ${brushRows === 1 ? 'cell' : 'cells'}`);
    const label = document.querySelector('#iconGridSizeLabel'); if (label) label.textContent = `${state.size} × ${state.size} grid`;
    const rotation = panel.querySelector('[data-icon-action="rotate"]'); if (rotation) rotation.setAttribute('aria-label', `Rotate shape clockwise. Current rotation ${state.rotation} degrees.`);
    drawGuide();
  }
  function template(name) {
    snapshot(); state.uploadRequest++;
    state.image = null; upload.value = ''; uploadControls.hidden = true;
    // The reference uses a 16×16 layout; show it at full detail when selected.
    const expandedStarter = (name === 'skull' || name === 'mushroom') && state.size === 8;
    if (expandedStarter) {
      state.size = 16; state.cursorX *= 2; state.cursorY *= 2; updateControls();
    }
    state.pixels = pixelsFromTemplate(name, state.size);
    say(expandedStarter ? `${name === 'skull' ? 'Skull' : 'Mushroom'} design ready on the 16 × 16 grid to keep its detail.` : name === 'blank' ? 'Blank canvas ready.' : `${name === 'gem-pattern' ? 'Gem pattern' : name[0].toUpperCase() + name.slice(1)} design ready to customize.`);
    render();
  }
  function resize(size) {
    if (![8,16,32].includes(size) || size === state.size) return;
    snapshot();
    const old = state.size, source = state.pixels;
    state.pixels = Array.from({ length: size * size }, (_, i) => {
      const newX = i % size, newY = Math.floor(i / size), scale = old / size;
      const x = Math.floor(newX * scale), y = Math.floor(newY * scale);
      const layers = [];
      for (let p = source[y * old + x]; p; p = p.under) layers.push(p);
      let result = null;
      for (let j = layers.length - 1; j >= 0; j--) {
        const p = layers[j];
        result = { ...p, under: result, x: newX - (x - p.x) / scale, y: newY - (y - p.y) / scale, cols: p.cols / scale, rows: p.rows / scale };
      }
      return result;
    });
    state.size = size; state.cursorX = Math.min(size - 1, Math.floor(state.cursorX * size / old)); state.cursorY = Math.min(size - 1, Math.floor(state.cursorY * size / old));
    updateControls(); render();
    say(size < old && !state.image ? `Grid changed to ${size} × ${size}. Small details may simplify; Undo restores the previous grid.` : `Grid changed to ${size} × ${size}. Undo restores the previous grid.`);
  }
  // Draw one shape in normalized coordinates. Clipping below turns a multi-cell stamp
  // into independent grid cells so a later stamp or eraser can edit any part.
  function shapePath(o, shape) {
    if (shape === 'vibe-word') { drawVibeWord(o); return; }
    if (shape === 'q-reference') { drawReferenceQ(o); return; }
    o.beginPath();
    if (shape === 'circle') o.arc(.5, .5, .5, 0, Math.PI * 2);
    else if (shape === 'triangle') { o.moveTo(0, 0); o.lineTo(1, 1); o.lineTo(0, 1); o.closePath(); }
    else if (shape === 'semicircle') { o.moveTo(0, 1); o.arc(.5, 1, .5, Math.PI, 0); o.closePath(); }
    else if (shape === 'quarter') { o.moveTo(0, 1); o.arc(0, 1, 1, -Math.PI / 2, 0); o.closePath(); }
    else if (shape === 'curved') { o.moveTo(0, 0); o.lineTo(1, 0); o.lineTo(1, 1); o.arc(0, 1, 1, 0, -Math.PI / 2, true); o.closePath(); }
    else o.rect(0, 0, 1, 1);
    o.fill();
  }
  // The Q reproduces the reference on a 16-cell grid. Its curved four-point
  // flourishes and squared strokes stay editable through the normal cell clips.
  function drawReferenceQ(o) {
    o.save(); o.scale(1 / 16, 1 / 16); o.beginPath();
    const bar = (x, y, w, h) => o.rect(x, y, w, h);
    const flare = (x, y, r) => {
      o.moveTo(x, y - r);
      o.bezierCurveTo(x, y - r * .45, x + r * .45, y, x + r, y);
      o.bezierCurveTo(x + r * .45, y, x, y + r * .45, x, y + r);
      o.bezierCurveTo(x, y + r * .45, x - r * .45, y, x - r, y);
      o.bezierCurveTo(x - r * .45, y, x, y - r * .45, x, y - r);
      o.closePath();
    };
    bar(1, 3, 14, 1); bar(1, 4, 5, 1);
    bar(1, 5, 3, 8); bar(12, 4, 3, 8);
    bar(1, 12, 12, 1); bar(9, 10, 4, 3);
    flare(9, 10, 2); flare(13, 13, 2);
    o.fill(); o.restore();
  }
  // The VIBE design follows the supplied 32-cell artwork. The path stays a
  // normal, cell-clipped shape so it remains editable at every grid size.
  const vibeWordPath = new Path2D("M11.876,2.077L12.204,2.951L12.714,3.388L12.75,3.534L12.969,3.57L13.188,3.789L13.77,3.825L13.406,3.898L13.406,4.007L13.188,4.007L12.969,4.226L12.75,4.262L12.714,4.408L12.313,4.699L12.313,4.845L12.058,5.137L12.058,5.392L11.949,5.392L11.949,12.678L12.459,12.969L12.495,13.115L13.88,13.807L14.572,13.843L14.572,13.989L16.976,13.989L16.976,15.92L15.956,15.92L15.956,20.947L15.847,20.947L15.774,21.129L15.519,21.166L15.337,21.384L14.681,21.603L14.026,21.821L14.062,13.916L11.002,13.916L11.002,10.528L10.893,10.455L10.893,10.783L10.565,11.73L10.018,12.459L10.018,3.971L10.2,3.971L10.2,3.825L10.71,3.789L10.82,3.643L11.002,3.643L11.439,3.133L11.585,3.097L11.621,2.842L11.84,2.659ZM19.891,2.077L20.219,2.951L20.729,3.388L20.765,3.534L20.984,3.57L21.202,3.789L21.785,3.825L21.421,3.898L21.421,4.007L21.202,4.007L20.984,4.226L20.765,4.262L20.729,4.408L20.328,4.699L20.328,4.845L20.073,5.137L20.073,5.392L19.964,5.392L19.964,13.552L20.401,13.588L20.765,13.807L21.53,13.843L21.53,13.989L25.974,13.989L25.974,17.996L26.084,17.996L26.084,17.668L26.23,17.559L26.339,18.069L26.776,19.053L26.995,19.235L26.995,19.417L27.177,19.49L27.213,19.672L27.432,19.818L27.432,20.0L27.614,20.036L27.978,20.546L28.16,20.546L28.488,20.801L28.525,20.984L28.78,20.984L28.852,21.129L29.107,21.166L29.8,21.566L31.548,21.931L26.047,21.931L26.047,18.434L25.902,18.434L25.865,17.851L25.719,17.851L25.537,18.689L25.209,19.162L25.173,19.417L24.991,19.49L24.918,19.818L24.663,19.927L24.59,20.182L23.862,20.801L22.295,21.494L22.04,21.494L22.04,20.874L22.04,14.353L21.166,14.098L21.02,13.916L17.013,13.916L17.013,9.836L17.523,11.293L17.851,11.658L17.851,11.803L18.033,11.84L18.033,5.902L16.138,5.902L15.956,5.902L15.956,11.913L15.774,12.24L15.082,12.86L14.827,12.896L14.754,13.115L14.499,13.151L14.463,13.297L14.026,13.479L14.026,3.971L18.215,3.971L18.215,3.825L18.725,3.789L18.834,3.643L19.016,3.643L19.454,3.133L19.599,3.097L19.636,2.842L19.854,2.659ZM29.909,2.077L30.237,2.951L30.747,3.388L30.783,3.534L31.002,3.57L31.22,3.789L31.803,3.898L31.22,4.007L30.346,4.699L30.346,4.845L30.091,5.137L30.091,5.392L29.982,5.392L29.982,6.339L29.8,6.849L29.654,6.922L29.435,7.359L28.78,7.723L28.342,7.905L25.974,7.905L25.865,9.581L25.428,10.929L25.209,11.148L25.173,11.403L24.991,11.475L24.918,11.803L24.663,11.913L24.59,12.168L23.862,12.787L23.424,12.969L22.659,13.37L22.04,13.479L22.04,5.282L22.222,4.954L22.514,4.444L23.024,4.226L23.206,4.007L28.233,3.971L28.233,3.825L28.743,3.789L29.617,3.097L29.654,2.842L29.872,2.659ZM2.004,2.441L2.186,2.951L2.696,3.388L2.732,3.534L2.951,3.57L3.169,3.789L3.752,3.825L3.752,3.971L3.934,3.971L3.934,9.982L3.934,17.923L3.752,18.251L3.169,18.725L2.951,18.944L2.805,18.944L2.732,19.126L2.477,19.162L2.441,19.308L2.004,19.49L2.004,11.913ZM6.011,3.971L7.942,3.971L7.942,13.807L7.432,13.843L7.432,13.989L10.965,13.989L10.965,17.049L11.075,17.049L11.184,16.43L11.621,15.701L11.949,15.301L11.949,25.938L11.403,25.938L11.403,26.047L11.184,26.047L10.747,26.302L10.71,26.448L10.31,26.74L10.018,27.432L10.018,21.202L10.018,15.228L9.872,15.228L9.69,14.936L9.508,14.936L9.399,14.718L9.18,14.681L9.144,14.536L8.197,14.098L7.942,14.098L7.942,19.563L9.508,19.927L5.064,19.927L4.991,15.847L5.501,17.304L5.829,17.668L5.829,17.814L6.011,17.851ZM26.047,8.962L26.23,9.8L26.594,10.71L26.995,11.22L26.995,11.403L27.104,11.403L27.213,11.658L27.432,11.803L27.432,11.985L27.614,12.022L27.905,12.35L27.978,12.532L28.415,12.714L28.525,12.969L28.78,12.969L28.852,13.115L29.107,13.151L29.362,13.37L30.674,13.807L31.548,13.916L26.339,13.916L26.047,13.916ZM19.854,14.353L19.964,14.353L19.964,21.239L19.964,21.566L21.53,21.931L17.013,21.931L17.013,21.749L17.013,17.996L17.158,18.106L17.195,18.543L17.632,19.49L17.851,19.672L17.887,19.854L18.033,19.854L18.033,19.526L18.033,15.811L18.579,15.155L19.016,14.973L19.162,14.718L19.417,14.681L19.454,14.536ZM0.801,20.0L4.954,20.0L4.954,24.007L5.064,24.007L5.173,23.279L5.392,22.987L5.61,22.295L5.756,22.259L5.865,22.004L6.011,22.004L6.12,21.603L6.812,20.984L6.995,20.984L7.14,20.729L7.942,20.364L7.942,23.789L7.942,24.372L7.76,24.882L7.614,24.954L7.395,25.392L6.703,25.829L6.302,25.938L3.388,25.938L3.388,26.047L3.169,26.047L2.951,26.266L2.732,26.302L2.113,27.067L2.004,27.432L2.004,20.364ZM12.823,22.004L16.976,22.004L16.976,22.878L16.976,26.448L16.903,25.938L15.993,25.938L15.41,25.938L15.41,26.047L15.191,26.047L14.754,26.302L14.718,26.448L14.317,26.74L14.026,27.432L14.026,25.829L14.026,22.368ZM21.858,22.004L25.974,22.004L25.974,22.769L25.974,27.432L25.902,27.322L25.865,26.74L25.647,26.302L25.61,25.938L22.441,25.938L22.04,25.938L22.04,23.06L21.858,23.06L22.04,22.987L22.04,22.04ZM19.854,22.368L19.964,22.368L19.964,25.464L19.964,25.938L17.195,25.938L17.086,25.938L17.086,25.683L17.268,25.064L17.413,24.991L17.632,24.299L17.778,24.262L17.887,24.007L18.033,24.007L18.069,23.789L18.579,23.169L19.016,22.987L19.162,22.732L19.417,22.696L19.454,22.55ZM27.869,24.007L29.982,24.007L29.982,24.481L30.091,24.481L30.237,24.991L30.82,25.574L31.22,25.829L31.803,25.938L31.439,25.938L31.439,26.047L31.22,26.047L31.002,26.266L30.783,26.302L30.747,26.448L30.346,26.74L30.346,26.885L30.091,27.177L30.091,27.432L29.982,27.432L29.909,27.687L29.872,27.177L29.18,26.302L28.925,26.266L28.743,26.047L28.488,26.047L28.488,25.938L27.541,25.938L26.412,25.938L26.412,25.829L26.776,25.137L27.031,24.991L27.213,24.554Z");
  function drawVibeWord(o) {
    o.save(); o.scale(1 / 32, 1 / 32); o.fill(vibeWordPath); o.restore();
  }
  const maskTints = new WeakMap();
  function drawPiece(o, p, x, y, cell) {
    o.save(); o.beginPath(); o.rect(x * cell, y * cell, cell, cell); o.clip();
    if (p.shape === 'fill-mask') {
      let tints = maskTints.get(p.mask);
      if (!tints) { tints = new Map(); maskTints.set(p.mask, tints); }
      if (!tints.has(p.color)) {
        const tint = document.createElement('canvas'); tint.width = tint.height = 512;
        const tc = tint.getContext('2d'); tc.drawImage(p.mask, 0, 0);
        tc.globalCompositeOperation = 'source-in'; tc.fillStyle = p.color; tc.fillRect(0, 0, 512, 512);
        tints.set(p.color, tint);
      }
      o.drawImage(tints.get(p.color), 0, 0); o.restore(); return;
    }
    o.translate((x - p.x) * cell, (y - p.y) * cell); o.scale(p.cols * cell, p.rows * cell);
    o.translate(.5, .5); o.rotate(p.rotation * Math.PI / 180); o.translate(-.5, -.5);
    o.fillStyle = p.color; shapePath(o, p.shape); o.restore();
  }
  // Calculate the same crop for the editor, preview, and exported PNG. Zooming
  // shrinks the source rectangle so even a matching-aspect image can be framed.
  function imageCrop(ratio) {
    const image = state.image;
    const zoom = Number(cropZoom.value) / 100;
    const width = Math.min(image.naturalWidth, image.naturalHeight * ratio) / zoom;
    const height = width / ratio;
    return {
      x: (image.naturalWidth - width) * Number(cropX.value) / 100,
      y: (image.naturalHeight - height) * Number(cropY.value) / 100,
      width, height
    };
  }
  // Pixelation is independent of the drawing grid and shared by both output formats.
  function pixelColumns() { return Math.max(1, Math.round(512 / Number(pixelSize.value))); }
  function compose(withSeams = true) {
    const out = document.createElement('canvas'); out.width = 512; out.height = 512;
    const o = out.getContext('2d');
    if (state.image) {
      const image = state.image, { x, y, width, height } = imageCrop(1);
      if (pixelate.checked) {
        const small = document.createElement('canvas'); small.width = small.height = pixelColumns();
        small.getContext('2d').drawImage(image, x, y, width, height, 0, 0, small.width, small.height);
        o.imageSmoothingEnabled = false; o.drawImage(small, 0, 0, 512, 512);
      } else o.drawImage(image, x, y, width, height, 0, 0, 512, 512);
    } else {
      const cell = 512 / state.size;
      state.pixels.forEach((p, i) => {
        const layers = [];
        for (; p; p = p.under) layers.push(p);
        for (let j = layers.length - 1; j >= 0; j--) drawPiece(o, layers[j], i % state.size, Math.floor(i / state.size), cell);
      });
      // A subtle transparent seam gives each grid piece the look of a separate
      // stamp. Clear after composing layers so nothing underneath fills the gap.
      // Uploaded photographs take the other branch and are never altered.
      const gap = Math.max(1, Math.round(cell * .025));
      for (let i = 1; withSeams && i < state.size; i++) {
        const edge = Math.round(i * cell - gap / 2);
        o.clearRect(edge, 0, gap, 512);
        o.clearRect(0, edge, 512, gap);
      }
    }
    return out;
  }
  // The editable drawing remains square. Photo output places it on a wide,
  // opaque background without stretching; an uploaded image is cropped to the
  // destination aspect ratio directly from the original image.
  function composeOutput(destination = state.destination, squareArt = null) {
    if (destination === 'badge') return compose();
    const out = document.createElement('canvas'); out.width = 1200; out.height = 675;
    const o = out.getContext('2d'); o.fillStyle = state.photoBackground; o.fillRect(0, 0, 1200, 675);
    if (state.image) {
      const image = state.image, { x, y, width, height } = imageCrop(16 / 9);
      if (pixelate.checked) {
        const small = document.createElement('canvas'); small.width = pixelColumns();
        const visibleRows = small.width * 9 / 16, wholeRows = Math.floor(visibleRows);
        small.height = Math.ceil(visibleRows);
        const sample = small.getContext('2d');
        // A 16:9 canvas can end partway through a square block. Sample its
        // final partial row separately, then clip that row at the canvas edge.
        if (wholeRows) sample.drawImage(image, x, y, width, height * wholeRows / visibleRows, 0, 0, small.width, wholeRows);
        if (visibleRows > wholeRows) sample.drawImage(image, x, y + height * wholeRows / visibleRows, width, height * (visibleRows - wholeRows) / visibleRows, 0, wholeRows, small.width, 1);
        o.imageSmoothingEnabled = false; o.drawImage(small, 0, 0, 1200, small.height * 1200 / small.width);
      } else o.drawImage(image, x, y, width, height, 0, 0, 1200, 675);
    } else {
      o.imageSmoothingEnabled = false;
      o.drawImage(squareArt || compose(), 262, 0, 675, 675);
    }
    return out;
  }
  // The eraser clears every cell in the footprint, irrespective of the chosen
  // shape. Fill is region-based, so a stamp outline would be misleading there.
  function drawGuide() {
    guideCtx.clearRect(0, 0, 512, 512);
    if (!state.hover || state.image || state.pointer || state.tool === 'fill') return;
    const [x, y] = state.hover, cell = 512 / state.size;
    let [cols, rows] = state.stampSize.split('x').map(Number);
    if (state.rotation % 180) [cols, rows] = [rows, cols];
    const mask = guideMask.getContext('2d');
    mask.clearRect(0, 0, 512, 512); mask.fillStyle = '#22242a';
    mask.save();
    mask.translate(x * cell, y * cell); mask.scale(cols * cell, rows * cell);
    if (state.tool !== 'eraser') {
      mask.translate(.5, .5); mask.rotate(state.rotation * Math.PI / 180); mask.translate(-.5, -.5);
    }
    shapePath(mask, state.tool === 'eraser' ? 'square' : state.shape);
    mask.restore();
    const white = guideWhite.getContext('2d');
    white.clearRect(0, 0, 512, 512); white.drawImage(guideMask, 0, 0);
    white.globalCompositeOperation = 'source-in'; white.fillStyle = '#fff'; white.fillRect(0, 0, 512, 512);
    white.globalCompositeOperation = 'source-over';
    // Two contrasting outlines stay visible on light and dark colors alike.
    for (const [dx, dy] of [[-3,0],[3,0],[0,-3],[0,3],[-2,-2],[-2,2],[2,-2],[2,2]]) guideCtx.drawImage(guideMask, dx, dy);
    for (const [dx, dy] of [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[-1,1],[1,-1],[1,1]]) guideCtx.drawImage(guideWhite, dx, dy);
    guideCtx.globalCompositeOperation = 'destination-out'; guideCtx.drawImage(guideMask, 0, 0);
    guideCtx.globalCompositeOperation = 'source-over';
  }
  function render() {
    const art = compose(); const output = state.destination === 'photo' ? composeOutput('photo', art) : art;
    ctx.clearRect(0, 0, 512, 512); ctx.imageSmoothingEnabled = !(state.image && pixelate.checked);
    if (state.image && state.destination === 'photo') ctx.drawImage(output, 0, 112, 512, 288);
    else ctx.drawImage(art, 0, 0);
    if (!state.image) {
      const cell = 512 / state.size;
      if (state.keyboard) { ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.strokeRect(state.cursorX * cell + 2, state.cursorY * cell + 2, cell - 4, cell - 4); ctx.strokeStyle = '#22242a'; ctx.lineWidth = 1; ctx.strokeRect(state.cursorX * cell + 3, state.cursorY * cell + 3, cell - 6, cell - 6); }
    }
    const isPhoto = state.destination === 'photo';
    const width = isPhoto ? 160 : 64, height = isPhoto ? 90 : 64;
    if (preview.width !== width || preview.height !== height) { preview.width = width; preview.height = height; }
    previewCtx.clearRect(0, 0, width, height); previewCtx.imageSmoothingEnabled = !pixelate.checked && !!state.image;
    previewCtx.drawImage(output, 0, 0, width, height);
    drawGuide();
  }
  function same(a, b) { return (a?.color || null) === (b?.color || null); }
  // Bucket fill follows the actual transparent pixels, not the bounding boxes of
  // curved pieces. Keep a mask underneath existing layers so corners can fill
  // without painting over the shapes (or unrelated enclosed empty areas).
  function fillTransparent(px, py, artwork) {
    const side = 512, data = artwork.getContext('2d').getImageData(0, 0, side, side).data;
    const start = py * side + px;
    if (data[start * 4 + 3] === 255) return false;
    const visited = new Uint8Array(side * side), queue = new Int32Array(side * side);
    let head = 0, tail = 0;
    const add = n => { if (!visited[n] && data[n * 4 + 3] < 255) { visited[n] = 1; queue[tail++] = n; } };
    add(start);
    while (head < tail) {
      const n = queue[head++], x = n % side, y = Math.floor(n / side);
      if (x) add(n - 1); if (x < side - 1) add(n + 1);
      if (y) add(n - side); if (y < side - 1) add(n + side);
    }
    const mask = document.createElement('canvas'); mask.width = mask.height = side;
    const maskCtx = mask.getContext('2d'), image = maskCtx.createImageData(side, side);
    const rgb = [1, 3, 5].map(i => parseInt(state.color.slice(i, i + 2), 16));
    const touched = new Set(), cell = side / state.size;
    for (let i = 0; i < tail; i++) {
      const n = queue[i], at = n * 4;
      image.data[at] = rgb[0]; image.data[at + 1] = rgb[1]; image.data[at + 2] = rgb[2]; image.data[at + 3] = 255;
      touched.add(Math.floor(n / side / cell) * state.size + Math.floor((n % side) / cell));
    }
    maskCtx.putImageData(image, 0, 0);
    const beneath = (p, bottom) => p ? { ...p, under: beneath(p.under, bottom) } : bottom;
    touched.forEach(i => { state.pixels[i] = beneath(state.pixels[i], { ...piece(state.color, 'fill-mask'), mask }); });
    return true;
  }
  function visibleLayerAt(p, x, y, px, py) {
    const sample = document.createElement('canvas'); sample.width = sample.height = 512;
    const context = sample.getContext('2d'), cell = 512 / state.size;
    for (; p; p = p.under) {
      context.clearRect(0, 0, 512, 512); drawPiece(context, p, x, y, cell);
      if (context.getImageData(px, py, 1, 1).data[3]) return p;
    }
    return null;
  }
  function edit(x, y, px = Math.floor((x + .5) * 512 / state.size), py = Math.floor((y + .5) * 512 / state.size)) {
    if (state.image) { say('Choose a design or Blank to draw. Your uploaded image will be replaced.'); return; }
    const size = state.size, i = y * size + x;
    if (state.tool === 'fill') {
      const artwork = compose(false);
      if (fillTransparent(px, py, artwork)) { render(); return; }
      const old = visibleLayerAt(state.pixels[i], x, y, px, py), next = piece(state.color);
      if (same(old, next)) return;
      if (old?.shape === 'fill-mask') {
        const recolor = p => !p ? p : { ...p, color: p.mask === old.mask && p.color === old.color ? state.color : p.color, under: recolor(p.under) };
        state.pixels = state.pixels.map(recolor); render(); return;
      }
      const todo = [i], seen = new Set();
      while (todo.length) { const n = todo.pop(); if (seen.has(n) || !same(state.pixels[n], old)) continue; seen.add(n); state.pixels[n] = state.pixels[n] ? { ...state.pixels[n], color: state.color } : { ...next }; const xx = n % size, yy = Math.floor(n / size); if (xx) todo.push(n - 1); if (xx < size - 1) todo.push(n + 1); if (yy) todo.push(n - size); if (yy < size - 1) todo.push(n + size); }
    } else {
      let [cols, rows] = state.stampSize.split('x').map(Number);
      if (state.rotation % 180) [cols, rows] = [rows, cols];
      for (let dy = 0; dy < rows && y + dy < size; dy++) for (let dx = 0; dx < cols && x + dx < size; dx++) {
        const index = (y + dy) * size + x + dx;
        const previous = state.pixels[index];
        if (state.tool === 'eraser') { state.pixels[index] = null; continue; }
        const sameShape = previous && previous.shape === state.shape && previous.rotation === state.rotation &&
          previous.x === dx && previous.y === dy && previous.cols === cols && previous.rows === rows;
        if (sameShape && previous.color === state.color) continue;
        // A square covers the whole cell, and an identical shape replaces its earlier
        // layer. Avoid retaining hidden layers during long brush strokes.
        const under = state.shape === 'square' ? null : (sameShape ? previous.under : previous);
        state.pixels[index] = { ...piece(state.color, state.shape, state.rotation, dx, dy, cols, rows), under };
      }
    }
    render();
  }
  function coords(e) { const r = canvas.getBoundingClientRect(), size = state.size; const px = Math.max(0, Math.min(511, Math.floor((e.clientX-r.left)/r.width*512))), py = Math.max(0, Math.min(511, Math.floor((e.clientY-r.top)/r.height*512))); return [Math.floor(px * size / 512), Math.floor(py * size / 512), px, py]; }
  function hasArt() { return !!state.image || state.pixels.some(Boolean); }
  function outputBlob(destination) { return new Promise((resolve, reject) => { if (!hasArt()) { reject(new Error('Add a little artwork first.')); return; } composeOutput(destination).toBlob(blob => blob ? resolve(blob) : reject(new Error('Could not make your image. Please try again.')), 'image/png'); }); }
  function getBadgeBlob() { return outputBlob('badge'); }
  function getOutputBlob() { return outputBlob(state.destination); }
  function hoverAt(e) {
    if (e.pointerType === 'touch') return;
    const r = canvas.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX >= r.right || e.clientY < r.top || e.clientY >= r.bottom) {
      state.hover = null; drawGuide(); return;
    }
    const [x, y] = coords(e);
    if (state.hover?.[0] === x && state.hover?.[1] === y) return;
    state.hover = [x, y]; drawGuide();
  }
  canvas.addEventListener('pointerenter', hoverAt);
  canvas.addEventListener('pointerleave', () => { state.hover = null; drawGuide(); });
  canvas.addEventListener('pointerdown', e => { e.preventDefault(); state.keyboard = false; state.pointer = true; state.hover = null; drawGuide(); canvas.setPointerCapture(e.pointerId); if (!state.image) snapshot(); const [x,y,px,py] = coords(e); state.lastPoint = [x,y]; edit(x,y,px,py); });
  canvas.addEventListener('pointermove', e => {
    if (!state.pointer) { hoverAt(e); return; }
    if (state.tool === 'fill') return;
    const [x,y] = coords(e), [fromX,fromY] = state.lastPoint || [x,y];
    const steps = Math.max(Math.abs(x-fromX), Math.abs(y-fromY));
    for (let i = 1; i <= steps; i++) edit(Math.round(fromX+(x-fromX)*i/steps), Math.round(fromY+(y-fromY)*i/steps));
    state.lastPoint = [x,y];
  });
  canvas.addEventListener('pointerup', e => { state.pointer = false; hoverAt(e); });
  canvas.addEventListener('pointercancel', () => { state.pointer = false; state.hover = null; drawGuide(); });
  canvas.addEventListener('focus', () => { state.keyboard = true; render(); });
  canvas.addEventListener('blur', () => { state.keyboard = false; render(); });
  canvas.addEventListener('keydown', e => {
    const moves = { ArrowLeft: [-1,0], ArrowRight: [1,0], ArrowUp: [0,-1], ArrowDown: [0,1] };
    if (moves[e.key]) { e.preventDefault(); state.keyboard = true; state.cursorX = Math.max(0, Math.min(state.size - 1, state.cursorX + moves[e.key][0])); state.cursorY = Math.max(0, Math.min(state.size - 1, state.cursorY + moves[e.key][1])); canvas.setAttribute('aria-label', `Pixel editor, column ${state.cursorX+1}, row ${state.cursorY+1}. Press space to apply ${state.tool}.`); render(); }
    else if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!state.image) snapshot(); edit(state.cursorX, state.cursorY); }
  });
  function undo() {
    const previous = state.history.pop();
    if (previous) { state.uploadRequest++; state.size = previous.size; state.pixels = previous.pixels; state.image = previous.image; cropX.value = previous.cropX; cropY.value = previous.cropY; cropZoom.value = previous.cropZoom; pixelate.checked = previous.pixelate; pixelSize.value = previous.pixelSize; uploadControls.hidden = !state.image; if (!state.image) upload.value = ''; state.cursorX = Math.min(state.cursorX, state.size - 1); state.cursorY = Math.min(state.cursorY, state.size - 1); render(); say('Last change undone.'); }
    else say('Nothing to undo yet.');
    updateControls();
  }
  document.addEventListener('keydown', e => {
    // Leave typing undo and shortcuts outside the visible studio to the browser.
    const target = e.target;
    const textInput = target instanceof HTMLInputElement &&
      !['range', 'checkbox', 'radio', 'color', 'button', 'submit', 'reset', 'file', 'image'].includes(target.type);
    if (e.defaultPrevented || e.isComposing || e.repeat || e.altKey || e.shiftKey ||
        !(e.metaKey || e.ctrlKey) || e.key.toLowerCase() !== 'z' || !panel.getClientRects().length ||
        textInput || (target instanceof Element && (target.closest('textarea, select') || target.isContentEditable))) return;
    e.preventDefault();
    undo();
  });
  panel.addEventListener('click', async e => {
    const target = e.target.closest('[data-icon-template], [data-icon-color], [data-icon-tool], [data-icon-shape], [data-icon-size], [data-icon-action], [data-icon-destination], [data-icon-background]'); if (!target) return;
    if (target.dataset.iconTemplate) { template(target.dataset.iconTemplate); return; }
    if (target.dataset.iconDestination) { state.destination = target.dataset.iconDestination === 'photo' ? 'photo' : 'badge'; updateControls(); render(); return; }
    if (target.dataset.iconBackground) { state.photoBackground = target.dataset.iconBackground; updateControls(); render(); return; }
    if (target.dataset.iconColor) { state.color = target.dataset.iconColor; custom.value = state.color; }
    if (target.dataset.iconTool) state.tool = target.dataset.iconTool;
    if (target.dataset.iconShape && shapes.includes(target.dataset.iconShape)) { state.shape = target.dataset.iconShape; state.tool = 'pencil'; }
    if (target.dataset.iconSize) { resize(Number(target.dataset.iconSize)); return; }
    if (target.dataset.iconAction === 'rotate') { state.rotation = (state.rotation + 90) % 360; say(`Shape rotated to ${state.rotation} degrees.`); }
    if (target.dataset.iconAction === 'undo') { undo(); return; }
    if (target.dataset.iconAction === 'download' || target.dataset.iconAction === 'use') {
      try { const destination = state.destination; const blob = await outputBlob(destination); if (target.dataset.iconAction === 'use') { window.dispatchEvent(new CustomEvent('vibe-icon-selected', {detail: {blob, destination}})); say(`Opening the quest form with your ${destination === 'photo' ? 'photo' : 'badge'}.`); } else { const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = `vibe-quest-${destination}.png`; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000); say(`Your ${destination === 'photo' ? 'photo' : 'badge'} is ready to download.`); } } catch (err) { say(err.message); }
    }
    updateControls();
  });
  custom.addEventListener('input', () => { state.color = custom.value; updateControls(); });
  [brushSize, brushStretch].forEach(el => el.addEventListener('input', updateControls));
  upload.addEventListener('change', () => {
    const file = upload.files?.[0]; if (!file) return;
    if (!['image/png','image/jpeg','image/webp'].includes(file.type) || file.size > 5 * 1024 * 1024) { say('Choose a PNG, JPG, or WebP image under 5 MB.'); upload.value = ''; return; }
    const request = ++state.uploadRequest, url = URL.createObjectURL(file), image = new Image();
    image.onload = () => { URL.revokeObjectURL(url); if (request !== state.uploadRequest) return; snapshot(); state.image = image; uploadControls.hidden = false; cropX.value = cropY.value = 50; cropZoom.value = 100; pixelate.checked = false; pixelSize.value = 32; updateControls(); say('Image loaded. Zoom and move the crop, or add a pixel effect.'); render(); };
    image.onerror = () => { URL.revokeObjectURL(url); if (request !== state.uploadRequest) return; upload.value = ''; say('Could not open that image. Please try another.'); };
    image.src = url;
  });
  [cropX, cropY, cropZoom, pixelate].forEach(el => {
    const update = () => { if (el === pixelate) updateControls(); render(); };
    el.addEventListener('input', update);
    el.addEventListener('change', update);
  });
  pixelSize.addEventListener('input', () => { updateControls(); render(); });
  pixelSize.addEventListener('change', () => { updateControls(); render(); });
  state.pixels = pixelsFromTemplate('spark', state.size);
  window.vvIconStudio = { render, getBadgeBlob, getOutputBlob, open(destination) {
    if (destination === 'photo' || destination === 'badge') state.destination = destination;
    updateControls(); render(); window.vvVibetineraryStudio?.setWorkshopMode('icon');
  } };
  updateControls(); render();
})();
