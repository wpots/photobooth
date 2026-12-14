'use strict';

const createTextEditor = ({ stage, width, height, safeArea, onChange, onWarning, onMode }) => {
  const fonts = {
    marquee: { name: 'Bungee Shade', weight: 400, fallback: 'sans-serif' },
    retro: { name: 'Shrikhand', weight: 400, fallback: 'serif' },
    deco: { name: 'Limelight', weight: 400, fallback: 'sans-serif' },
    signature: { name: 'Playball', weight: 400, fallback: 'cursive' },
    serif: { name: 'Source Serif 4', weight: 400, fallback: 'serif' },
    sans: { name: 'Inter', weight: 400, fallback: 'sans-serif' },
    circus: { name: 'Ultra', weight: 400, fallback: 'serif' },
    'chris-script': { name: 'Kaushan Script', weight: 400, fallback: 'cursive' },
    disco: { name: 'Monoton', weight: 400, fallback: 'sans-serif' },
    bodoni: { name: 'Bodoni Moda', weight: 600, fallback: 'serif' },
    cormorant: { name: 'Cormorant Garamond', weight: 600, style: 'italic', fallback: 'serif' },
    satisfy: { name: 'Satisfy', weight: 400, fallback: 'cursive' },
    calligraphy: { name: 'Lavishly Yours', weight: 400, fallback: 'cursive' },
  };
  const presets = ['legacy', 'blank', 'custom'];
  const doodleSections = [
    { label: "Lief & feest", entries: { "bolletjesijs": "Bolletjesijs", "waterijsje": "Waterijsje", "strikje": "Strikje", "kadootje": "Kadootje", "lieve-brief": "Lieve brief" } },
    { label: "Hartjes & pijlen", entries: { "dubbelhart": "Dubbel hart", "lief-hart": "Lief hart", "gestikt-hart": "Gestikt hart", "hartpijl": "Hartpijl", "speelse-pijl": "Speelse pijl" } },
    { label: "Op pad", entries: { "palmboompje": "Palmboompje", "ruimte-raketje": "Ruimteraketje", "zeilbootje": "Zeilbootje", "papieren-vliegtuig": "Papieren vliegtuig" } },
    { label: "Dieren", entries: { "vogeltje": "Vogeltje", "konijntje": "Konijntje", "poesje": "Poesje", "hondje": "Hondje" } },
    { label: "Bloemen", entries: { "margrietje": "Margrietje", "tulpje": "Tulpje", "wilde-bloemetjes": "Wilde bloemetjes" } },
    { label: "Krabbels", entries: { "krabbelhart": "Krabbelhart", "kronkelpijl": "Kronkelpijl", "sterkrabbel": "Sterkrabbel", "streepjes": "Streepjes", "lusje": "Lusje" } },
  ];
  const previousGold = { "gouden-confettirand": "Gouden confettirand", "gouden-confettihoek": "Gouden confettihoek", "champagne-confettistipjes": "Champagne confettistipjes", "gouden-krullint": "Gouden krullint", "gouden-discoglinsters": "Gouden discoglinsters", "zwartgouden-lint": "Zwartgouden lint", "feestje-banner": "Feestje-banner", "gouden-discobal": "Gouden discobal", "zwartgouden-ballonnen": "Zwartgouden ballonnen" };
  const stickerSets = {
    chris: { prefix: 'chris50/stickers/', entries: {
      vlaggetjes: 'Vlaggetjes', sterretjes: 'Gouden sterretjes', bierpul: 'Bierpul', discobal: 'Discobal',
      'chris50-feestbord': 'Chris 50-feestbord', 'feest-tekstballon': 'Feest-tekstballon',
    } },
    greenberry: { prefix: 'greenberry/stickers/', entries: {
      'greenberry-beeldmerk': 'Greenberry-logo', koraalster: 'Koraalster', olijftak: 'Olijftak', eucalyptus: 'Eucalyptus', rozemarijn: 'Rozemarijn',
      parelmoerhart: 'Parelmoerhart', spiegelbes: 'Spiegelbes', zilverlint: 'Zilverlint', zilverster: 'Zilverster',
      'disco-glinsters': 'Disco-glinsters',
    } },
    goedgebekt: { prefix: 'goedgebekt/stickers/', ext: 'svg', entries: {"gg-bollengordijn":"Bollengordijn breed","gg-gordijn-links":"Bollengordijn links","gg-gordijn-rechts":"Bollengordijn rechts","gg-confetti-regen":"Confettiregen","gg-confetti-explosie":"Confetti-explosie","gg-confetti-links":"Confetti linkerhoek","gg-confetti-rechts":"Confetti rechterhoek","gg-confetti-rand":"Confettirand","gg-boeket-kleur":"Bollenboeket full colour","gg-boeket-roze":"Bollenboeket roze","gg-boeket-groen":"Bollenboeket groen","gg-equalizer-kleur":"Equalizer full colour","gg-equalizer-fuchsia":"Equalizer fuchsia","gg-equalizer-mint":"Equalizer mint & limoen","gg-spreekballon-fuchsia":"Spreekballon fuchsia","gg-spreekballon-paars":"Spreekballon donkerpaars","gg-spreekballon-goud":"Spreekballon champagnegoud","gg-spreekballon-parel":"Spreekballon parelmoer","gg-gouden-plaat":"Gouden vinylplaat","gg-gordijn-schets":"Bollengordijn (originele schets)","gg-bollenslinger-schets":"Bollenslinger","gg-bollenparty-slinger":"Bollenparty dubbele slinger","gg-noot-roze":"Muzieknoot doodle roze","gg-noot-paars":"Muzieknoot doodle paars","gg-noot-wit":"Muzieknoot doodle wit","gg-noten-duo":"Twee muzieknootjes doodle"} },
    doodles: { prefix: 'doodles/', entries: Object.assign({}, ...doodleSections.map(section => section.entries)) },
    silver: { prefix: 'zilver/', entries: {
      sterrenregen: 'Sterrenregen', lichtgordijn: 'Lichtgordijn', vonkenster: 'Vonkenster', parelslinger: 'Parelslinger',
    } },
    gold: { prefix: 'champagne-goud/', entries: { "champagnestrik": "Champagnestrik", "discohart": "Discohart", "gouden-lichtflitsen": "Gouden lichtflitsen", "foliesnippers": "Foliesnippers", ...previousGold } },
  };
  const stickerCatalog = Object.fromEntries(Object.values(stickerSets).flatMap(({ prefix, entries, ext = 'png' }) =>
    Object.entries(entries).map(([id, label]) => {
      const dir = prefix === 'champagne-goud/' && Object.hasOwn(previousGold, id) ? 'goud/' : prefix;
      return [id, { label, src: `assets/${dir}${id}.${ext}` }];
    })));
  const images = new Map(), pending = new Set();
  const storageKey = 'photobooth-design-52x72';
  const limit = 32;
  const minSize = 12, maxSize = 360, maxSticker = 878;
  const maxText = 240, maxLines = 8, supportedProject = ['blank'];
  const normalizeText = value => value.replace(/\r\n?/g, '\n').slice(0, maxText).split('\n').slice(0, maxLines).join('\n');
  const boundedNumber = (value, low, high) => Number.isFinite(value) && value >= low && value <= high;
  const get = id => document.getElementById(id);
  const textInput = get('design-text'), fontInput = get('design-font');
  const sizeInput = get('design-size'), colorInput = get('design-color');
  const sheet = get('design-sheet'), toolbar = get('design-toolbar');
  const sheetButtons = toolbar.querySelectorAll('button[data-sheet]'), undoButton = get('design-undo');
  const list = get('design-layers'), outline = get('design-selection');
  const constrained = (value, min, max) => Math.min(max, Math.max(min, value));
  const round = value => Math.round(value * 10) / 10;
  const angleDegrees = value => ((value + 180) % 360 + 360) % 360 - 180;
  const finite = (value, fallback, min, max) => Number.isFinite(value) ? constrained(value, min, max) : fallback;
  const isColor = value => typeof value === 'string' && /^#[\da-f]{6}$/i.test(value);
  const builtInV1 = {
    'chris-title': { text: 'Chris 50', font: 'circus', size: 50, color: '#362b1e', x: 55, y: 170, angle: 0 },
    'chris-note': { text: 'Dat was me toch een feestje!', font: 'chris-script', size: 36, color: '#362b1e', x: 55, y: 838, angle: 0 },
    'gb-studio': { text: 'Berries grow together.', font: 'deco', size: 23, color: '#50366f', x: 54, y: 753, angle: 0 },
    'gb-note': { text: 'You brighten my workday.', font: 'signature', size: 48, color: '#302832', x: 54, y: 813, angle: -2.4 },
  };
  const untouchedV1 = row => Object.hasOwn(builtInV1, row.id) && row.type !== 'sticker' &&
    Object.entries(builtInV1[row.id]).every(([key, value]) => typeof value === 'number'
      ? Number.isFinite(row[key]) && Math.abs(row[key] - value) < 1e-8 : row[key] === value);
  let layers = { legacy: [], blank: [], chris: [], greenberry: [], goedgebekt: [], custom: [] };
  let blankHistory = [];
  const undoDepth = 30;
  let undoSteps = [], undoGroup = null, undoPreset = null;
  let preset = 'legacy', selected = null, editing = false, changeQueued = false, saveTimer = 0;
  let activeSheet = null, activeCategory = 'chris', focusReturn = null, needsMigration = false;
  let metrics = new Map(), customAvailable = false;
  const loadedFonts = new Set();

  function readStoredLayers(rows, migrate = false) {
    if (!Array.isArray(rows)) return [];
    const used = new Set();
    return rows.slice(0, limit).flatMap(row => {
      if (!row || typeof row.id !== 'string' || used.has(row.id) || (migrate && untouchedV1(row))) return [];
      const sticker = row.type === 'sticker' && Object.hasOwn(stickerCatalog, row.sticker);
      if (!sticker && typeof row.text !== 'string') return [];
      used.add(row.id);
      const placement = { id: row.id, x: finite(row.x, 70, 0, width - 1), y: finite(row.y, 774, 0, height - 1),
        angle: angleDegrees(finite(row.angle, 0, -180, 180)) };
      return sticker
        ? [{ ...placement, type: 'sticker', sticker: row.sticker, size: finite(row.size, 100, minSize, maxSticker) }]
        : [{ ...placement, text: normalizeText(row.text),
             font: Object.hasOwn(fonts, row.font) ? row.font : 'sans',
             size: finite(row.size, 40, minSize, maxSize), color: isColor(row.color) ? row.color : '#352444' }];
    });
  }
  function restore() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey) || 'null');
      if (!saved || ![1, 2].includes(saved.version)) return;
      needsMigration = saved.version === 1;
      if (presets.includes(saved.preset) && saved.preset !== 'custom') preset = saved.preset;
      // Preserve old theme layers in storage, even though themes are no longer selectable.
      for (const key of ['blank', 'chris', 'greenberry', 'goedgebekt']) layers[key] = readStoredLayers(saved.layers?.[key], needsMigration);
      if (Array.isArray(saved.blankHistory)) {
        const ids = new Set();
        blankHistory = saved.blankHistory.flatMap(item => {
          if (!item || typeof item.id !== 'string' || ids.has(item.id) ||
              !Number.isFinite(item.at) || Math.abs(item.at) > 8640000000000000) return [];
          const items = readStoredLayers(item.layers);
          if (!items.length) return [];
          ids.add(item.id);
          return [{ id: item.id, at: item.at, layers: items }];
        });
      }
    } catch { /* Local storage can be disabled. Editing still works for this page. */ }
  }
  function persist(active, blank, history) {
    clearTimeout(saveTimer);
    try {
      const activePreset = active === 'custom' ? 'legacy' : active;
      const { chris, greenberry, goedgebekt } = layers;
      localStorage.setItem(storageKey, JSON.stringify({
        version: 2, preset: activePreset, layers: { chris, greenberry, goedgebekt, blank }, blankHistory: history,
      }));
      return true;
    } catch { return false; }
  }
  function save() { return persist(preset, layers.blank, blankHistory); }
  function change({ store = true } = {}) {
    if (store && preset !== 'custom') {
      clearTimeout(saveTimer);
      saveTimer = setTimeout(save, 140);
    }
    if (changeQueued) return;
    changeQueued = true;
    requestAnimationFrame(() => { changeQueued = false; onChange(); });
  }
  const layer = () => layers[preset].find(row => row.id === selected);
  const cssFont = row => {
    const f = fonts[row.font];
    return `${f.style || 'normal'} ${f.weight} ${row.size}px "${f.name}", ${f.fallback}`;
  };
  function getSticker(row) {
    const path = stickerCatalog[row.sticker].src;
    if (!images.has(path)) {
      const image = new Image();
      images.set(path, image);
      pending.add(path);
      const ready = () => { pending.delete(path); change({ store: false }); };
      image.addEventListener('load', ready, { once: true });
      image.addEventListener('error', ready, { once: true });
      image.src = path;
    }
    return images.get(path);
  }
  function stickerBounds(row, image) {
    const scale = row.size / Math.max(image.naturalWidth || 1, image.naturalHeight || 1);
    const w = (image.naturalWidth || 1) * scale, h = (image.naturalHeight || 1) * scale;
    return { left: -w / 2, right: w / 2, top: -h / 2, bottom: h / 2 };
  }
  function measure(ctx, row) {
    ctx.font = cssFont(row);
    const lines = row.text.split('\n'), lineStep = row.size * 1.17;
    const fallback = ctx.measureText('Aa');
    let left = 0, right = 8, top = -(fallback.actualBoundingBoxAscent || row.size * .72), bottom = 0;
    for (const [index, line] of lines.entries()) {
      if (!line) { bottom = Math.max(bottom, index * lineStep); continue; }
      const m = ctx.measureText(line);
      left = Math.min(left, -m.actualBoundingBoxLeft || 0);
      right = Math.max(right, m.actualBoundingBoxRight || m.width);
      top = Math.min(top, index * lineStep - (m.actualBoundingBoxAscent || row.size * .72));
      bottom = Math.max(bottom, index * lineStep + (m.actualBoundingBoxDescent || 0));
    }
    return { left, right, top, bottom, lines, lineStep };
  }
  function paint(ctx) {
    metrics = new Map();
    ctx.save();
    if (preset === 'blank') {
      ctx.beginPath();
      ctx.rect(safeArea.x, safeArea.y, safeArea.width, safeArea.height);
      ctx.clip();
    }
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    for (const row of layers[preset]) {
      const image = row.type === 'sticker' ? getSticker(row) : null;
      const bounds = image ? stickerBounds(row, image) : measure(ctx, row);
      metrics.set(row.id, bounds);
      if (image ? !image.naturalWidth : !row.text.trim()) continue;
      ctx.save();
      ctx.translate(row.x, row.y);
      ctx.rotate(row.angle * Math.PI / 180);
      if (image) ctx.drawImage(image, bounds.left, bounds.top, bounds.right - bounds.left, bounds.bottom - bounds.top);
      else {
        ctx.fillStyle = row.color;
        bounds.lines.forEach((line, index) => ctx.fillText(line, 0, index * bounds.lineStep));
      }
      ctx.restore();
    }
    ctx.restore();
    drawOutline();
  }
  function drawOutline() {
    const row = layer(), b = row && metrics.get(row.id);
    outline.hidden = !editing || !b;
    if (outline.hidden) return;
    const padding = 6;
    Object.assign(outline.style, {
      left: `${row.x / width * 100}%`, top: `${row.y / height * 100}%`,
      width: `${(b.right - b.left + padding * 2) / width * 100}%`,
      height: `${(b.bottom - b.top + padding * 2) / height * 100}%`,
      transform: `rotate(${row.angle}deg) translate(${(b.left - padding) / (b.right - b.left + padding * 2) * 100}%, ${(b.top - padding) / (b.bottom - b.top + padding * 2) * 100}%)`,
    });
  }
  function rowLabel(row) {
    return row.type === 'sticker' ? stickerCatalog[row.sticker].label : row.text.trim().split('\n')[0] || 'Lege tekst';
  }
  const stickerScroll = get('design-sticker-scroll');
  const stickerMore = get('design-sticker-more');
  function updateStickerScroll() {
    const more = stickerScroll.scrollTop + stickerScroll.clientHeight + 2 < stickerScroll.scrollHeight;
    const capped = layers[preset].length >= limit;
    stickerMore.textContent = capped ? '32 lagen bereikt; verwijder er één.' : 'Meer stickers ↓';
    stickerMore.classList.toggle('has-more', capped || (stickerScroll.clientHeight > 0 && more));
  }
  stickerScroll.addEventListener('scroll', updateStickerScroll, { passive: true });
  window.addEventListener('resize', updateStickerScroll);
  function drawStickers() {
    const choices = get('design-sticker-options'), set = stickerSets[activeCategory];
    for (const button of get('design-categories').children)
      button.setAttribute('aria-pressed', String(button.dataset.category === activeCategory));
    const option = ([id, label]) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'sticker-option';
      button.dataset.sticker = id;
      button.disabled = layers[preset].length >= limit;
      button.setAttribute('aria-label', `Voeg ${label} toe`);
      const image = new Image(), name = document.createElement('span');
      image.src = stickerCatalog[id].src;
      image.alt = '';
      name.textContent = label;
      button.append(image, name);
      return button;
    };
    if (activeCategory === 'doodles') {
      choices.replaceChildren(...doodleSections.flatMap(({ label, entries }) => {
        const heading = document.createElement('h3');
        heading.className = 'sticker-heading';
        heading.textContent = label;
        return [heading, ...Object.entries(entries).map(option)];
      }));
    } else choices.replaceChildren(...Object.entries(set.entries).filter(([id]) => !["gg-bollengordijn","gg-gordijn-links","gg-gordijn-rechts","gg-confetti-regen","gg-confetti-explosie","gg-confetti-links","gg-confetti-rechts","gg-confetti-rand"].includes(id)).map(option));
    stickerScroll.scrollTop = 0;
    requestAnimationFrame(updateStickerScroll);
  }
  function drawList() {
    list.replaceChildren(...layers[preset].map(row => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'layer';
      button.dataset.id = row.id;
      button.setAttribute('aria-pressed', String(row.id === selected));
      button.textContent = rowLabel(row);
      return button;
    }));
    get('design-add').disabled = layers[preset].length >= limit;
    get('design-limit').hidden = layers[preset].length < limit;
    updateStickerScroll();
    get('design-empty').hidden = Boolean(layers[preset].length);
    for (const option of get('design-sticker-options').querySelectorAll('button[data-sticker]')) option.disabled = layers[preset].length >= limit;
  }
  function updateListLabel(row) {
    const button = [...list.children].find(node => node.dataset.id === row.id);
    if (button) button.textContent = rowLabel(row);
  }
  function updateFont() {
    const row = layer();
    if (!row || row.type === 'sticker') return;
    fontInput.style.fontFamily = cssFont(row).split('px ')[1];
    fontInput.style.fontWeight = fonts[row.font].weight;
    fontInput.style.fontStyle = fonts[row.font].style || 'normal';
  }
  function syncValues() {
    const row = layer();
    if (row && document.activeElement !== sizeInput) sizeInput.value = round(row.size);
  }
  function syncPlaceText() {
    const row = layer(), button = get('design-place-text');
    button.hidden = !['text', 'layers'].includes(activeSheet) || !row || row.type === 'sticker';
    button.disabled = button.hidden || !row.text.trim();
  }

  function showFields() {
    const row = layer();
    get('design-fields').hidden = !row;
    syncPlaceText();
    const sticker = row?.type === 'sticker';
    get('design-type-fields').hidden = !row || sticker;
    get('design-colors').hidden = !row || sticker;
    get('design-remove').setAttribute('aria-label', sticker ? 'Verwijder sticker' : 'Verwijder tekst');
    if (row) {
      sizeInput.max = sticker ? maxSticker : maxSize;
      sizeInput.value = round(row.size);
      if (!sticker) {
        textInput.value = row.text;
        fontInput.value = row.font;
        colorInput.value = row.color;
        updateFont();
      }
    }
    drawOutline();
  }
  function select(id) {
    if (selected === id) return;
    selected = id;
    for (const button of list.children) button.setAttribute('aria-pressed', String(button.dataset.id === id));
    showFields();
  }
  function exportProject() {
    return supportedProject.includes(preset)
      ? { format: 'photobooth-design', version: 1, preset, layers: layers[preset].map(row => ({ ...row })) } : null;
  }

  function validateProject(source) {
    if (!source || typeof source !== 'object' || Array.isArray(source)) throw Error('Ongeldig ontwerp');
    let theme = source.preset, rows;
    if (source.format === 'photobooth-design' && source.version === 1) rows = source.layers;
    else if (source.format === undefined && [1, 2].includes(source.version) && source.layers && !Array.isArray(source.layers)) {
      // The old preview saved this shape in localStorage. Restore only its selected built-in theme.
      if (!['blank', 'chris', 'greenberry', 'goedgebekt'].includes(theme)) {
        const available = ['blank', 'chris', 'greenberry', 'goedgebekt'].filter(key => Array.isArray(source.layers[key]) && source.layers[key].length);
        if (available.length !== 1) throw Error('Kies een opgeslagen thema');
        [theme] = available;
      }
      rows = source.layers[theme];
      if (source.version === 1 && Array.isArray(rows))
        rows = rows.filter(row => !row || !untouchedV1(row));
    }
    if (!['blank', 'chris', 'greenberry', 'goedgebekt'].includes(theme) || !Array.isArray(rows) || rows.length > limit) throw Error('Ongeldig ontwerp');
    const seen = new Set();
    const clean = rows.map(row => {
      if (!row || typeof row !== 'object' || Array.isArray(row) || typeof row.id !== 'string' ||
          !/^[a-z0-9_-]{1,100}$/i.test(row.id) || seen.has(row.id) || !boundedNumber(row.x, 0, width - 1) ||
          !boundedNumber(row.y, 0, height - 1) || !boundedNumber(row.angle, -180, 180)) throw Error('Ongeldige laag');
      seen.add(row.id);
      const base = { id: row.id, x: row.x, y: row.y, angle: angleDegrees(row.angle), size: row.size };
      if (row.type === 'sticker' && Object.hasOwn(stickerCatalog, row.sticker) && boundedNumber(row.size, minSize, maxSticker))
        return { ...base, type: 'sticker', sticker: row.sticker };
      if ((row.type === undefined || row.type === 'text') && typeof row.text === 'string' &&
          row.text === normalizeText(row.text) && Object.hasOwn(fonts, row.font) &&
          isColor(row.color) && boundedNumber(row.size, minSize, maxSize))
        return { ...base, text: row.text, font: row.font, color: row.color };
      throw Error('Ongeldige laag');
    });
    return { preset: 'blank', layers: clean };
  }

  function applyProject(project) {
    layers[project.preset] = project.layers;
    if (preset !== project.preset) setPreset(project.preset);
    resetUndo();
    selected = null;
    clearGesture();
    drawList();
    showFields();
    save();
    change({ store: false });
  }

  function refreshUndo() {
    undoButton.disabled = !editing || undoPreset !== preset || !undoSteps.length;
  }
  function resetUndo() {
    undoSteps = [];
    undoGroup = null;
    undoPreset = editing ? preset : null;
    refreshUndo();
  }
  function rememberChange(group = null) {
    if (!editing || undoPreset !== preset || (group && group === undoGroup)) return;
    undoGroup = group;
    undoSteps.push({ rows: layers[preset].map(row => ({ ...row })), selected });
    if (undoSteps.length > undoDepth) undoSteps.shift();
    refreshUndo();
  }
  function endUndoGroup() { undoGroup = null; }
  function undoChange() {
    if (undoButton.disabled) return false;
    const previous = undoSteps.pop();
    endUndoGroup();
    clearGesture();
    layers[preset] = previous.rows;
    selected = previous.rows.some(row => row.id === previous.selected) ? previous.selected : null;
    drawList();
    showFields();
    refreshUndo();
    change();
    stage.focus({ preventScroll: true });
    return true;
  }
  undoButton.onclick = undoChange;
  document.addEventListener('keydown', event => {
    if (!editing || !(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey ||
        event.key.toLowerCase() !== 'z' || event.target.closest?.('input,textarea,select,[contenteditable=true]')) return;
    if (undoChange()) event.preventDefault();
  });

  function syncPresetUi() {
    for (const button of get('design-presets').children)
      button.setAttribute('aria-pressed', String(button.dataset.preset === preset));
    for (const button of sheetButtons) button.disabled = preset === 'legacy' && button.dataset.sheet !== 'frame';
    get('design-save-project').disabled = !supportedProject.includes(preset);
    get('design-save-help').textContent = preset === 'custom'
      ? 'Van je eigen PNG kun je weer een PNG bewaren. Maak een blanco ontwerp voor een bewerkbaar bestand.'
      : 'Geen foto nodig. Een bewerkbaar ontwerpbestand kun je later weer openen.';
    get('design-help').textContent = preset === 'legacy' ? 'Kies een kader om te beginnen.'
      : 'Houd tekst en stickers binnen de stippellijn. Sleep, draai en zoom met twee vingers.';
  }
  function drawBlankHistory() {
    const list = get('design-drafts');
    get('design-blank-history').hidden = !blankHistory.length;
    const timeLabel = new Intl.DateTimeFormat('nl-NL', { dateStyle: 'short', timeStyle: 'short' });
    list.replaceChildren(...blankHistory.map((draft, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.draft = draft.id;
      const text = draft.layers.find(row => row.text?.trim())?.text.trim().split('\n')[0].slice(0, 40);
      const name = text || (index === 0 ? 'Vorig blanco ontwerp' : 'Blanco ontwerp');
      const detail = `${timeLabel.format(draft.at)} · ${draft.layers.length} ${draft.layers.length === 1 ? 'laag' : 'lagen'}`;
      button.textContent = `${name} · ${detail}`;
      return button;
    }));
  }
  function openSheet(kind, focus = true) {
    if (!editing || (preset === 'legacy' && !['frame', 'save'].includes(kind))) return;
    activeSheet = kind;
    sheet.hidden = false;
    syncPlaceText();
    sheet.classList.toggle('sticker-shelf', kind === 'stickers');
    get('design-title').textContent = { frame: 'Frame', stickers: 'Stickers', text: 'Tekst', layers: 'Lagen', save: 'Bewaar of open ontwerp' }[kind];
    get('sheet-frame').hidden = kind !== 'frame';
    if (kind === 'frame') {
      get('design-history-status').textContent = '';
      drawBlankHistory();
    }
    get('sheet-stickers').hidden = kind !== 'stickers';
    get('sheet-save').hidden = kind !== 'save';
    get('design-save').setAttribute('aria-expanded', String(kind === 'save'));
    get('sheet-layers').hidden = !['text', 'layers'].includes(kind);
    for (const button of sheetButtons) button.setAttribute('aria-expanded', String(button.dataset.sheet === kind));
    if (kind === 'stickers') drawStickers();
    if (kind === 'text' && layer()?.type === 'sticker') select(layers[preset].find(row => row.type !== 'sticker')?.id ?? null);
    if (focus) sheet.focus({ preventScroll: true });
  }
  function closeSheet(restoreFocus = false) {
    activeSheet = null;
    sheet.hidden = true;
    syncPlaceText();
    get('design-save').setAttribute('aria-expanded', 'false');
    for (const button of sheetButtons) button.setAttribute('aria-expanded', 'false');
    if (restoreFocus && focusReturn && !focusReturn.disabled) focusReturn.focus({ preventScroll: true });
    else if (editing && restoreFocus) stage.focus({ preventScroll: true });
  }
  function setPreset(next) {
    if (!presets.includes(next) || (next === 'custom' && !customAvailable)) return;
    const changed = preset !== next;
    preset = next;
    syncPresetUi();
    if (!changed) return;
    resetUndo();
    if (Object.hasOwn(stickerSets, next)) activeCategory = next;
    selected = null;
    clearGesture();
    drawList();
    showFields();
    change();
  }
  function setCustom() {
    customAvailable = true;
    const button = get('design-presets').querySelector('[data-preset=custom]');
    button.hidden = false;
    button.disabled = false;
    setPreset('custom');
    change({ store: false });
  }
  function update(values, { track = true, group = null } = {}) {
    const row = layer();
    if (!row || Object.entries(values).every(([key, value]) => row[key] === value)) return false;
    if (track) rememberChange(group);
    if (preset === 'blank') {
      if (Number.isFinite(values.x)) values.x = constrained(values.x, safeArea.x, safeArea.x + safeArea.width);
      if (Number.isFinite(values.y)) values.y = constrained(values.y, safeArea.y, safeArea.y + safeArea.height);
    }
    Object.assign(row, values);
    syncValues();
    change();
    return true;
  }
  function setMode(active) {
    if (editing === active) return;
    editing = active;
    get('design-panel').hidden = !active;
    stage.classList.toggle('editing', active);
    if (active) {
      if (preset === 'legacy') setPreset('blank');
      resetUndo();
      selected = null;
      drawList();
      showFields();
      stage.setAttribute('aria-describedby', 'design-help design-keys');
    } else {
      closeSheet();
      clearGesture();
      outline.hidden = true;
      resetUndo();
      save();
    }
    onMode(active);
    updateDesignViewport();
  }
  function normalizeSize(value, row = layer()) { return constrained(value, minSize, row?.type === 'sticker' ? maxSticker : maxSize); }
  function nudgeSize(delta) {
    const row = layer();
    if (row) update({ size: normalizeSize(row.size + delta) });
  }
  function nudgeAngle(delta) {
    const row = layer();
    if (row) update({ angle: angleDegrees(row.angle + delta) });
  }
  function updateDesignViewport() {
    const viewport = window.visualViewport;
    const compact = editing && viewport && Math.abs(viewport.scale - 1) < .02 && innerHeight - viewport.height > 60;
    if (compact) document.body.style.setProperty('--design-viewport', `${Math.round(viewport.height)}px`);
    else document.body.style.removeProperty('--design-viewport');
  }
  window.visualViewport?.addEventListener('resize', updateDesignViewport);
  function archiveBlank(history) {
    if (!layers.blank.length) return history;
    const snapshot = { id: 'blank-' + freshId(), at: Date.now(), layers: layers.blank.map(row => ({ ...row })) };
    return [snapshot, ...history];
  }
  function switchBlank(next, history, requireStorage) {
    // Write first: a storage error must not clear current work or remove a recoverable draft.
    if (requireStorage && !persist('blank', next, history)) return false;
    layers.blank = next;
    blankHistory = history;
    setPreset('blank');
    resetUndo();
    selected = null;
    clearGesture();
    drawList();
    showFields();
    change({ store: !requireStorage });
    return true;
  }
  const historyWarning = 'Je vorige ontwerp kon niet worden bewaard. Er is niets gewijzigd.';
  function makeNewFrame() {
    if (!switchBlank([], archiveBlank(blankHistory), layers.blank.length > 0)) {
      onWarning(historyWarning);
      return;
    }
    setMode(true);
  }
  get('design-open').onclick = () => { if (preset === 'legacy') makeNewFrame(); else setMode(true); };
  get('design-new').onclick = makeNewFrame;
  get('design-drafts').onclick = event => {
    const button = event.target.closest('button[data-draft]');
    const draft = blankHistory.find(item => item.id === button?.dataset.draft);
    if (!draft) return;
    const remaining = blankHistory.filter(item => item !== draft);
    if (!switchBlank(draft.layers, archiveBlank(remaining), true)) {
      get('design-history-status').textContent = historyWarning;
      return;
    }
    closeSheet();
    stage.focus({ preventScroll: true });
  };
  get('design-done').onclick = () => setMode(false);
  get('design-save').onclick = () => {
    focusReturn = get('design-save');
    if (activeSheet === 'save') closeSheet(true);
    else {
      get('design-file-status').textContent = '';
      openSheet('save');
    }
  };
  get('design-close').onclick = () => closeSheet(true);
  get('design-place-text').onclick = () => {
    const row = layer();
    if (!row || row.type === 'sticker' || !row.text.trim()) return;
    textInput.blur();
    closeSheet();
    stage.focus({ preventScroll: true });
    save();
  };
  toolbar.onclick = event => {
    const button = event.target.closest('button[data-sheet]');
    if (!button) return;
    focusReturn = button;
    if (activeSheet === button.dataset.sheet) closeSheet(true);
    else openSheet(button.dataset.sheet);
  };
  get('design-presets').onclick = event => {
    const button = event.target.closest('button[data-preset]');
    if (!button) return;
    setPreset(button.dataset.preset);
    closeSheet();
    stage.focus({ preventScroll: true });
  };
  get('design-categories').onclick = event => {
    const category = event.target.closest('button[data-category]')?.dataset.category;
    if (!Object.hasOwn(stickerSets, category)) return;
    activeCategory = category;
    drawStickers();
  };
  get('design-panel').addEventListener('keydown', event => {
    if (event.key === 'Escape' && activeSheet) { event.preventDefault(); closeSheet(true); }
  });
  list.onclick = event => {
    const button = event.target.closest('button[data-id]');
    if (button) select(button.dataset.id);
  };
  const freshId = () => globalThis.crypto?.randomUUID?.() || Math.random().toString(36).slice(2);
  get('design-sticker-options').onclick = event => {
    const sticker = event.target.closest('button[data-sticker]')?.dataset.sticker;
    if (!Object.hasOwn(stickerCatalog, sticker) || layers[preset].length >= limit) return;
    const row = { id: 'sticker-' + freshId(), type: 'sticker', sticker, size: 126, x: 400,
      y: preset === 'chris' ? 127 : 100, angle: 0 };
    rememberChange();
    layers[preset].push(row);
    selected = row.id;
    drawList();
    showFields();
    closeSheet();
    stage.focus({ preventScroll: true });
    change();
  };
  get('design-add').onclick = () => {
    if (preset === 'legacy' || layers[preset].length >= limit) return;
    const count = layers[preset].filter(item => item.type !== 'sticker').length;
    const anchors = [[100, 1190], [115, 1260], [100, 145], [130, 205], [100, 1310], [150, 1180]];
    const [x, y] = anchors[count % anchors.length];
    const row = { id: 'text-' + freshId(),
      text: 'Jouw tekst', font: 'sans', size: 40, color: preset === 'greenberry' ? '#50366f' : '#2b2140',
      x: x + Math.floor(count / anchors.length) * 13, y, angle: 0 };
    rememberChange();
    layers[preset].push(row);
    selected = row.id;
    drawList();
    showFields();
    change();
    textInput.focus({ preventScroll: true });
    textInput.select();
  };
  get('design-remove').onclick = () => {
    const index = layers[preset].findIndex(row => row.id === selected);
    if (index < 0) return;
    rememberChange();
    layers[preset].splice(index, 1);
    selected = layers[preset][Math.min(index, layers[preset].length - 1)]?.id ?? null;
    drawList();
    showFields();
    change();
    const item = [...list.children].find(child => child.dataset.id === selected);
    (item ?? get('design-add')).focus({ preventScroll: true });
  };
  textInput.onblur = endUndoGroup;
  textInput.oninput = () => {
    const row = layer();
    if (!row) return;
    const text = normalizeText(textInput.value);
    if (textInput.value !== text) textInput.value = text;
    const previousLineCount = row.text.split('\n').length, lineCount = text.split('\n').length;
    const heightBelowAnchor = ((lineCount - 1) * 1.17 + .28) * row.size;
    const maxY = Math.max(12, height - 19 - heightBelowAnchor);
    if (lineCount > previousLineCount && row.y > maxY && Math.abs(row.angle) < 1)
      update({ text, y: maxY }, { group: 'text:' + row.id });
    else update({ text }, { group: 'text:' + row.id });
    updateListLabel(row);
    syncPlaceText();
  };
  fontInput.onchange = () => {
    if (!Object.hasOwn(fonts, fontInput.value)) return;
    update({ font: fontInput.value });
    updateFont();
  };
  colorInput.oninput = () => {
    if (isColor(colorInput.value)) update({ color: colorInput.value }, { group: 'color:' + selected });
  };
  colorInput.onchange = colorInput.onblur = endUndoGroup;
  sizeInput.onchange = () => {
    const value = Number(sizeInput.value);
    if (sizeInput.value !== '' && Number.isFinite(value)) update({ size: normalizeSize(value) });
    if (layer()) sizeInput.value = round(layer().size);
  };
  get('design-smaller').onclick = () => nudgeSize(-5);
  get('design-larger').onclick = () => nudgeSize(5);

  const pointers = new Map();
  let gesture = null, gestureMoved = false, canDrag = false, gestureRecorded = false;
  // Safari also generates non-standard gesture events; restrict the fallback to the canvas.
  for (const name of ['gesturestart', 'gesturechange']) stage.addEventListener(name, event => {
    if (editing && event.cancelable) event.preventDefault();
  }, { passive: false });
  for (const name of ['touchstart', 'touchmove']) stage.addEventListener(name, event => {
    if (editing && event.cancelable && event.touches.length > 1 &&
        Array.from(event.touches).every(touch => stage.contains(touch.target))) event.preventDefault();
  }, { passive: false });
  function clearGesture() {
    const previous = [...pointers.keys()];
    pointers.clear();
    gesture = null;
    for (const id of previous) if (stage.hasPointerCapture(id)) stage.releasePointerCapture(id);
  }
  const point = event => {
    const r = stage.getBoundingClientRect();
    return { x: (event.clientX - r.left) * width / r.width, y: (event.clientY - r.top) * height / r.height };
  };
  const rotate = (x, y, angle) => ({ x: x * Math.cos(angle) - y * Math.sin(angle), y: x * Math.sin(angle) + y * Math.cos(angle) });
  function contains(row, point) {
    const b = metrics.get(row.id);
    if (!b) return false;
    const p = rotate(point.x - row.x, point.y - row.y, -row.angle * Math.PI / 180);
    const pad = 15;
    return p.x >= b.left - pad && p.x <= b.right + pad && p.y >= b.top - pad && p.y <= b.bottom + pad;
  }
  function shape() {
    const [a, b] = pointers.values();
    if (!a) return null;
    if (!b) return { x: a.x, y: a.y, distance: 0, angle: 0 };
    return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2,
      distance: Math.max(1, Math.hypot(b.x - a.x, b.y - a.y)), angle: Math.atan2(b.y - a.y, b.x - a.x) };
  }
  function rebaseGesture() {
    const row = layer(), current = shape();
    gesture = row && current ? { start: current, row: { ...row } } : null;
  }
  stage.addEventListener('pointerdown', event => {
    if (!editing || event.button !== 0 || pointers.size >= 2) return;
    const p = point(event);
    if (!pointers.size) {
      gestureMoved = false;
      gestureRecorded = false;
      // Prefer the selected text when boxes overlap; otherwise use the visually top layer.
      const current = layer();
      const hit = current && contains(current, p) ? current : [...layers[preset]].reverse().find(row => contains(row, p));
      if (!hit && !current) return;
      canDrag = Boolean(hit);
      if (hit) select(hit.id);
      stage.focus({ preventScroll: true });
    } else {
      canDrag = true;
      gestureMoved = true;
    }
    stage.setPointerCapture(event.pointerId);
    pointers.set(event.pointerId, p);
    rebaseGesture();
  });
  stage.addEventListener('pointermove', event => {
    if (!gesture || !canDrag || !pointers.has(event.pointerId)) return;
    pointers.set(event.pointerId, point(event));
    const { start, row } = gesture, now = shape();
    if (Math.hypot(now.x - start.x, now.y - start.y) >= 5) gestureMoved = true;
    if (!gestureMoved) return;
    const size = start.distance ? normalizeSize(row.size * now.distance / start.distance, row) : row.size;
    const ratio = size / row.size;
    const radians = start.distance ? now.angle - start.angle : 0;
    const offset = rotate((row.x - start.x) * ratio, (row.y - start.y) * ratio, radians);
    if (update({ x: constrained(now.x + offset.x, 0, width - 1), y: constrained(now.y + offset.y, 0, height - 1),
      size, angle: angleDegrees(row.angle + radians * 180 / Math.PI) }, { track: !gestureRecorded })) gestureRecorded = true;
  });
  for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) stage.addEventListener(event, e => {
    if (pointers.delete(e.pointerId)) rebaseGesture();
  });
  stage.addEventListener('keydown', event => {
    const row = layer();
    if (!editing || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'Escape' && activeSheet) { event.preventDefault(); closeSheet(); return; }
    if (!row) return;
    const step = event.shiftKey ? 20 : 5;
    const moves = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] };
    if (Object.hasOwn(moves, event.key)) {
      const [x, y] = moves[event.key];
      update({ x: constrained(row.x + x, 0, width - 1), y: constrained(row.y + y, 0, height - 1) });
    } else if (['+', '='].includes(event.key)) nudgeSize(step);
    else if (['-', '−'].includes(event.key)) nudgeSize(-step);
    else if (event.key.toLowerCase() === 'q') nudgeAngle(-step);
    else if (event.key.toLowerCase() === 'e') nudgeAngle(step);
    else return;
    event.preventDefault();
  });
  addEventListener('pagehide', save);
  restore();
  syncPresetUi();
  if (Object.hasOwn(stickerSets, preset)) activeCategory = preset;
  if (needsMigration) save();
  drawList();
  showFields();
  for (const [key, f] of Object.entries(fonts)) {
    const loading = document.fonts?.load(`${f.style || 'normal'} ${f.weight} 40px "${f.name}"`, 'Aa Photobooth');
    if (loading) void loading.catch(() => {}).then(() => {
      loadedFonts.add(key);
      change({ store: false });
    });
    else loadedFonts.add(key);
  }

  return { paint, setPreset, setCustom, exportProject, validateProject, applyProject,
    hasDesign: theme => Boolean(layers[theme]?.length), get preset() { return preset; }, get editing() { return editing; },
    get ready() {
      return layers[preset].every(row => row.type === 'sticker'
        ? images.has(stickerCatalog[row.sticker].src) && !pending.has(stickerCatalog[row.sticker].src)
        : !row.text.trim() || loadedFonts.has(row.font));
    } };
};
