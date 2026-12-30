import '@fontsource-variable/anek-latin/standard.css';
import '@fontsource-variable/anek-devanagari/wght.css';
import '@fontsource-variable/anek-gujarati/wght.css';
import '@fontsource/rozha-one/latin-400.css';
import '@fontsource/rozha-one/latin-ext-400.css';
import './style.css';
import { ARTS, toDataUri } from './art.js';
import { TYPES, buildPayload } from './lib/payload.js';
import { makeMatrix, buildModel, paint, toSVG, scanChecks, autoFix } from './lib/engine.js';
import { sheetLayout, makeSheet } from './lib/sheet.js';
import { makeSearch, suggest } from './lib/search.js';
import { save, load, clear, makeHistory, downloadBlob, shareFile } from './lib/store.js';

// Inside a claude.ai preview the host saves files; on a normal site the browser does.
async function give(blob, name) { const d = await window.claude?.use?.('downloads'); if (d) await d.save({ filename: name, data: blob }); else downloadBlob(blob, name); }

const $ = id => document.getElementById(id);
const FONTS = { caption: '"Anek Latin Variable","Anek Devanagari Variable","Anek Gujarati Variable",sans-serif', price: '"Rozha One","Anek Latin Variable",serif' };
const INKS = ['#22265e', '#5a2410', '#6d1238', '#0b5145', '#35175f', '#1a1a1a'];
const PAPERS = ['#fffdf6', '#fff6dc', '#fde9ef', '#e6f0fa', '#e4f3e1'];
const FORMATS = [['stamp', 'Stamp'], ['card', 'Card'], ['code', 'Only the code']];
const SHAPES = [['dot', 'Dots'], ['square', 'Squares'], ['diamond', 'Diamonds'], ['petal', 'Petals']];
const LOOK = { dotShape: 'dot', dotSize: .52, strength: .5 };
const fresh = () => { const a = ARTS[0]; return { type: 'link', values: { link: { url: 'quantatechlabs.com' }, upi: {}, whatsapp: {}, wifi: { security: 'WPA' } }, art: a.id, format: 'stamp', ...LOOK, ink: a.ink, paper: a.paper, caption: a.caption, price: a.price, zoom: 1, px: 0, py: 0, bright: 1 }; };

// The first seven pictures ship with the page. The big library loads right after the first stamp is on screen.
let all = ARTS;
const find = id => all.find(a => a.id === id);
const library = () => (library.p ??= import('./designs/index.js').then(m => { all = m.DESIGNS; return m; }));

let S = { ...fresh(), ...load('design', {}) };
const hist = makeHistory(S);
let good = null, matrix = null, touched = new Set(), photo = null, scanT, saveT;

/* ---------- picture ---------- */
const artCv = Object.assign(document.createElement('canvas'), { width: 1000, height: 1000 });
const tinyCv = document.createElement('canvas');
const pics = {}; // decoded artwork, by design id
const loadImg = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });

function drawArt() {
  const g = artCv.getContext('2d'); g.filter = 'none'; g.clearRect(0, 0, 1000, 1000);
  if (S.art !== 'photo' || !photo) { const p = pics[S.art]; if (p) g.drawImage(p, 0, 0, 1000, 1000); return; }
  const k = 1000 / Math.min(photo.width, photo.height) * S.zoom, w = photo.width * k, h = photo.height * k;
  g.drawImage(photo, (1000 - w) * (.5 + S.px / 2), (1000 - h) * (.5 + S.py / 2), w, h);
  if (S.bright !== 1) { g.globalCompositeOperation = S.bright > 1 ? 'screen' : 'multiply'; const v = Math.round(S.bright > 1 ? (S.bright - 1) * 255 : S.bright * 255); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(0, 0, 1000, 1000); g.globalCompositeOperation = 'source-over'; }
}
function sampler(n) {
  // Average colour under each module, by shrinking the picture to one pixel per module.
  let src = artCv, size = 1000;
  while (size / 2 > n) { size = Math.round(size / 2); const c = Object.assign(document.createElement('canvas'), { width: size, height: size }); c.getContext('2d').drawImage(src, 0, 0, size, size); src = c; }
  tinyCv.width = tinyCv.height = n; const g = tinyCv.getContext('2d', { willReadFrequently: true }); g.drawImage(src, 0, 0, n, n);
  const d = g.getImageData(0, 0, n, n).data;
  return (u, v) => { const i = (Math.min(n - 1, v * n | 0) * n + Math.min(n - 1, u * n | 0)) * 4; return [d[i], d[i + 1], d[i + 2]]; };
}

/* ---------- render ---------- */
const cv = $('stamp');
// Every stamp is test-read quietly. If it would not scan, slightly stronger dots are used and remembered here.
const boosts = new Map();
const lookKey = s => JSON.stringify([good?.text, s.art, s.format, s.dotShape, s.dotSize, s.strength, s.ink, s.paper, s.art === 'photo' && [photo?.stamp, s.zoom, s.px, s.py, s.bright]]);
let sample = null;
const modelFor = (style, extra = boosts.get(lookKey(style))) => buildModel(matrix, sample, { ...style, ...extra, accent: find(style.art)?.accent });
function paintTo(c, model, scale = 1) { c.width = model.w * scale; c.height = model.h * scale; paint(c.getContext('2d'), model, artCv, FONTS, scale); return c; }

function render() {
  const p = buildPayload(S.type, S.values[S.type] || {});
  showErrors(p.ok ? {} : p.errors);
  if (p.ok && p.text !== good?.text) { try { matrix = makeMatrix(p.text); good = p; } catch { $('opens').textContent = 'That is too much text for one QR code. Make it shorter.'; return; } }
  $('opens').textContent = p.ok ? p.opens : 'Fill in the details to address this stamp.';
  if (S.art !== 'photo' && !pics[S.art]) { ready(S.art).then(queue); return; }
  drawArt(); sample = sampler(matrix.n); paintTo(cv, modelFor(S));
  cv.setAttribute('aria-label', `QR stamp. ${good.opens}`);
  document.body.classList.toggle('photo', S.art === 'photo');
  clearTimeout(scanT); scanT = setTimeout(check, 200);
  clearTimeout(saveT); saveT = setTimeout(persist, 400);
}
function persist() { const v = structuredClone(S); if (v.values.wifi) delete v.values.wifi.password; if (v.art === 'photo') v.art = ARTS[0].id; save('design', v); }

async function check() {
  const key = lookKey(S), style = S; let ok = boosts.has(key) ? boosts.get(key + '!') !== false : scanChecks(cv, good.text).score === 3;
  if (!ok && !boosts.has(key)) {
    const c = document.createElement('canvas');
    const r = await autoFix(style, async st => { await new Promise(t => setTimeout(t)); return key === lookKey(S) ? scanChecks(paintTo(c, modelFor(st, {})), good.text).score : 3; });
    if (key !== lookKey(S)) return;
    boosts.set(key, { dotSize: r.style.dotSize, strength: r.style.strength }); boosts.set(key + '!', r.score >= 2); ok = r.score >= 2; queue();
  }
  $('scan').hidden = ok; $('scan').textContent = ok ? '' : 'Phones will struggle to scan this one. Try a calmer photo or a shorter link.';
}

let raf = 0; const queue = () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; render(); }); };
let pushT; function set(patch, { sync = false } = {}) { S = { ...S, ...patch }; clearTimeout(pushT); pushT = setTimeout(commit, 350); if (sync) syncForm(); queue(); }
function commit() { clearTimeout(pushT); hist.push(S); tools(); }
const tools = () => { $('undo').disabled = !hist.canUndo(); $('redo').disabled = !hist.canRedo(); };
function land() { const s = $('seat'); s.classList.remove('land'); void s.offsetWidth; s.classList.add('land'); }

/* ---------- form ---------- */
function el(tag, props = {}, ...kids) { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; }
function segment(box, name, items, onPick) { box.replaceChildren(...items.map(([v, t]) => el('label', {}, el('input', { type: 'radio', name, value: v, onchange: () => onPick(v) }), el('span', { textContent: t })))); }
const pick = (name, v) => document.querySelectorAll(`input[name="${name}"]`).forEach(i => { i.checked = i.value === String(v); });

function buildFields() {
  const vals = S.values[S.type] ||= {};
  $('fields').replaceChildren(...TYPES[S.type].fields.map(d => {
    const id = 'f-' + d.id, tag = d.type === 'select' || d.type === 'textarea' ? d.type : 'input';
    const i = el(tag, { id, name: d.id }); if (tag === 'input') i.type = 'text'; if (d.options) i.append(...d.options.map(([v, t]) => new Option(t, v)));
    if (d.placeholder && tag !== 'select') i.placeholder = d.placeholder; if (d.inputmode) i.inputMode = d.inputmode; if (tag === 'textarea') i.rows = 2;
    i.autocapitalize = 'off'; i.spellcheck = false; i.value = vals[d.id] ?? d.options?.[0][0] ?? '';
    i.setAttribute('aria-describedby', id + '-h');
    i.oninput = () => { set({ values: { ...S.values, [S.type]: { ...S.values[S.type], [d.id]: i.value } } }); if (d.id === 'security') toggleWifi(); };
    i.onblur = () => { if (i.value) { touched.add(S.type + d.id); queue(); } };
    const box = el('label', { className: 'f', htmlFor: id }, d.label + (d.required || d.type === 'select' ? '' : ' (optional)'), i, el('small', { id: id + '-h', textContent: d.hint || '' })); box.dataset.f = d.id; box.dataset.hint = d.hint || ''; return box;
  }));
  toggleWifi();
}
function toggleWifi() { const b = document.querySelector('[data-f="password"]'); if (b) b.hidden = S.values.wifi?.security === 'nopass'; }
function showErrors(errors) {
  document.querySelectorAll('.f[data-f]').forEach(b => { const m = touched.has(S.type + b.dataset.f) && errors[b.dataset.f]; b.toggleAttribute('data-bad', !!m); const s = b.querySelector('small'), t = m || b.dataset.hint; if (s.textContent !== t) s.textContent = t; s.classList.toggle('err', !!m); b.querySelector('input,textarea,select').setAttribute('aria-invalid', !!m); });
}
function syncForm() {
  pick('type', S.type); pick('art', S.art); pick('format', S.format); pick('shape', S.dotShape); pick('ink', S.ink); pick('paper', S.paper);
  for (const k of ['caption', 'price', 'zoom', 'bright', 'dotSize', 'strength']) $(k).value = S[k];
  $('photo').hidden = S.art !== 'photo'; document.querySelector('.words').hidden = S.format === 'code'; buildFields();
}
const pickArt = a => { const from = find(S.art), own = !from || S.caption !== from.caption, ownP = !from || S.price !== from.price; set({ art: a.id, ink: a.ink, paper: a.paper, caption: own ? S.caption : a.caption, price: ownP ? S.price : a.price }, { sync: true }); land(); };

segment($('types'), 'type', Object.entries(TYPES).map(([k, t]) => [k, t.label]), v => set({ type: v }, { sync: true }));
segment($('formats'), 'format', FORMATS, v => { set({ format: v }, { sync: true }); land(); });
segment($('shapes'), 'shape', SHAPES, v => set({ dotShape: v }));
const uris = new Map(); const uri = a => { if (!uris.has(a.id)) uris.set(a.id, toDataUri(a.svg)); return uris.get(a.id); };
function tray(list) { // seven pictures, then the photo slot
  $('arts').querySelectorAll('label:not(.up)').forEach(n => n.remove());
  $('arts').prepend(...list.slice(0, 7).map(a => el('label', {}, el('input', { type: 'radio', name: 'art', value: a.id, onchange: () => pickArt(a) }), el('i', {}, el('img', { src: uri(a), alt: '' })), el('b', { textContent: a.name })))); pick('art', S.art);
}
const up = el('label', { className: 'up' }, el('input', { type: 'radio', name: 'art', value: 'photo' }), el('i', {}, el('em', { textContent: '+' })), el('b', { textContent: 'Your photo' })); $('arts').append(up); tray(ARTS);
up.querySelector('input').onclick = () => { if (!photo) pick('art', S.art); $('file').click(); };
for (const [box, name, list, words] of [[$('inks'), 'ink', INKS, ['Indigo', 'Brown', 'Maroon', 'Bottle green', 'Purple', 'Black']], [$('papers'), 'paper', PAPERS, ['White', 'Cream', 'Pink', 'Blue', 'Green']]])
  box.append(...list.map((c, i) => { const l = el('label', { title: words[i] }, el('input', { type: 'radio', name, value: c, ariaLabel: words[i], onchange: () => set({ [name]: c }) })); l.style.setProperty('--c', c); return l; }));
for (const k of ['caption', 'price']) $(k).oninput = e => set({ [k]: e.target.value });
for (const k of ['zoom', 'bright', 'dotSize', 'strength']) $(k).oninput = e => set({ [k]: +e.target.value });
$('form').onsubmit = e => e.preventDefault();

/* ---------- photo: pick, drop, paste, drag ---------- */
async function usePhoto(file) {
  if (!file?.type.startsWith('image/')) return say('That file is not a picture. Try a JPG or PNG.');
  try {
    const b = await createImageBitmap(file, { imageOrientation: 'from-image' }), k = Math.min(1, 1800 / Math.min(b.width, b.height));
    photo = Object.assign(document.createElement('canvas'), { width: Math.round(b.width * k), height: Math.round(b.height * k) });
    photo.getContext('2d').drawImage(b, 0, 0, photo.width, photo.height); b.close(); photo.stamp = Date.now();
  } catch { return say('This browser cannot open that picture. Save it as a JPG and try again.'); }
  up.querySelector('i').replaceChildren(el('img', { src: photo.toDataURL('image/jpeg', .7), alt: '' }));
  set({ art: 'photo', zoom: 1, px: 0, py: 0, bright: 1 }, { sync: true }); land();
}
$('file').onchange = e => { usePhoto(e.target.files[0]); e.target.value = ''; };
addEventListener('unhandledrejection', e => { if (e.reason?.name !== 'AbortError') say('That file was not saved. Try again.'); });
addEventListener('paste', e => { const f = [...(e.clipboardData?.files || [])][0]; if (f) usePhoto(f); });
let depth = 0; const drag = on => $('seat').classList.toggle('dragging', on);
addEventListener('dragenter', e => { if (e.dataTransfer?.types.includes('Files')) { depth++; drag(true); } });
addEventListener('dragleave', () => { depth = Math.max(0, depth - 1); if (!depth) drag(false); });
addEventListener('dragover', e => e.preventDefault());
addEventListener('drop', e => { e.preventDefault(); depth = 0; drag(false); if (e.dataTransfer.files[0]) usePhoto(e.dataTransfer.files[0]); });
let grab = null;
cv.onpointerdown = e => { if (S.art !== 'photo') return; grab = { x: e.clientX, y: e.clientY, px: S.px, py: S.py }; cv.setPointerCapture(e.pointerId); };
cv.onpointermove = e => { if (!grab || !photo) return; const side = cv.clientWidth * .8, m = Math.min(photo.width, photo.height), over = d => side * (d / m * S.zoom - 1) / 2, lim = v => Math.max(-1, Math.min(1, v)); const ox = over(photo.width), oy = over(photo.height); set({ px: ox > 1 ? lim(grab.px - (e.clientX - grab.x) / ox) : 0, py: oy > 1 ? lim(grab.py - (e.clientY - grab.y) / oy) : 0 }); };
cv.onpointerup = cv.onpointercancel = () => { grab = null; };

/* ---------- actions ---------- */
let noteT; function say(t) { $('note').textContent = t; clearTimeout(noteT); noteT = setTimeout(() => { $('note').textContent = ''; }, 5000); }
const outCanvas = k => paintTo(document.createElement('canvas'), modelFor(S), k);
const pngBlob = () => new Promise(r => outCanvas(2).toBlob(r, 'image/png'));
const warn = () => $('scan').hidden ? '' : ' Test it on a phone before you share it.';
const step = s => { S = s; if (!find(S.art) && !(S.art === 'photo' && photo)) S = { ...S, art: ARTS[0].id }; syncForm(); queue(); tools(); };
$('undo').onclick = () => { commit(); step(hist.undo()); }; $('redo').onclick = () => step(hist.redo());
addEventListener('keydown', e => { if (!(e.ctrlKey || e.metaKey) || e.key.toLowerCase() !== 'z' || /INPUT|TEXTAREA/.test(e.target.tagName) && e.target.type !== 'range' && e.target.type !== 'radio') return; e.preventDefault(); $(e.shiftKey ? 'redo' : 'undo').click(); });
$('shuffle').onclick = () => { const a = all.filter(x => x.id !== S.art)[Math.random() * (all.length - 1) | 0]; tray([a, ...like(a)]); pickArt(a); set({ dotShape: SHAPES[Math.random() * SHAPES.length | 0][0], paper: Math.random() < .5 ? a.paper : PAPERS[Math.random() * PAPERS.length | 0] }, { sync: true }); };
$('png').onclick = async () => { await give(await pngBlob(), 'qrtikat-stamp.png'); say('Saved.' + warn()); };
$('svg').onclick = async () => { const { fontCss } = await import('./lib/svgfonts.js'); const href = S.art === 'photo' ? artCv.toDataURL('image/jpeg', .9) : uri(find(S.art)); await give(new Blob([toSVG(modelFor(S), href, FONTS, fontCss(S.caption + S.price))], { type: 'image/svg+xml' }), 'qrtikat-stamp.svg'); say('Saved.' + warn()); };
$('share').onclick = async () => { const b = await pngBlob(), r = await shareFile(b, 'qrtikat-stamp.png', S.caption); if (r === 'unsupported') { await give(b, 'qrtikat-stamp.png'); say('This browser cannot share pictures, so it was saved instead.'); } };
$('reset').onclick = () => { commit(); clear('design'); touched.clear(); S = fresh(); syncForm(); land(); queue(); commit(); say('Started again. Undo brings the last one back.'); };

/* ---------- print sheet ---------- */
const P = { w: 35, paper: 'a4' };
const size = () => { const m = modelFor(S); return { stampW: P.w, stampH: P.w * m.h / m.w }; };
function preview() {
  const l = sheetLayout({ paper: P.paper, ...size() }), z = size(), src = cv.toDataURL('image/png');
  $('mini').innerHTML = `<svg viewBox="0 0 ${l.pageW} ${l.pageH}" role="img" aria-label="Sheet preview"><defs><image id="one" href="${src}" width="${z.stampW}" height="${z.stampH}"/></defs>${l.items.map(i => `<use href="#one" x="${i.x}" y="${i.y}"/>`).join('')}</svg>`;
  const mm = P.w * (S.format === 'code' ? 720 / 920 : .8) / matrix.n;
  $('count').textContent = `${l.count} ${l.count === 1 ? 'stamp' : 'stamps'} on one page. ` + (mm < .5 ? 'The dots will be tiny at this size. Go bigger, or test one first.' : 'Print at 100% size, and test one before you stick them.');
}
segment($('widths'), 'width', [[25, '2.5 cm'], [35, '3.5 cm'], [50, '5 cm'], [70, '7 cm']], v => { P.w = +v; preview(); });
segment($('sheets'), 'sheet', [['a4', 'A4'], ['letter', 'US Letter']], v => { P.paper = v; preview(); });
$('sheet').onclick = () => { pick('width', P.w); pick('sheet', P.paper); preview(); $('dlg').showModal(); };
$('pdf').onclick = async () => { const b = $('pdf'); b.disabled = true; try { await give(await makeSheet({ png: outCanvas(1.2).toDataURL('image/png'), ...size(), paper: P.paper, cutMarks: $('marks').checked }), 'qrtikat-sheet.pdf'); $('dlg').close(); say('Sheet saved.' + warn()); } catch { $('count').textContent = 'The PDF could not be made. Close this and try again.'; } b.disabled = false; };

/* ---------- explore: a wall of designs ---------- */
const ready = id => (pics['p:' + id] ??= loadImg(uri(find(id))).then(i => { pics[id] = i; }));
const like = a => all.filter(x => x.cat === a.cat && x.id !== a.id).sort((x, y) => rank(a, y) - rank(a, x));
const rank = (a, b) => b.tags.filter(t => a.tags.includes(t)).length;
const HEART = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.500C5 15.500 3 12 3 8.700 3 6 5 4 7.500 4 9.500 4 11.200 5.200 12 7c.8-1.800 2.500-3 4.500-3C19 4 21 6 21 8.700c0 3.300-2 6.800-9 11.800z"/></svg>';
const hearts = new Set(load('hearts', []));
let search, cats = [], view = { q: '', cat: 'all' }, columns = 0;
// Perforated paper edge, shared by every tile.
$('explore').style.setProperty('--perf', `url("${toDataUri('<svg xmlns="http://www.w3.org/2000/svg" width="60" height="60"><path fill="#fffdf6" fill-rule="evenodd" d="M0 0H60V60H0Z' + [15, 30, 45].map(p => `M${p - 4} 0a4 4 0 0 0 8 0ZM${p - 4} 60a4 4 0 0 1 8 0ZM0 ${p - 4}a4 4 0 0 1 0 8ZM60 ${p - 4}a4 4 0 0 0 0 8Z`).join('') + '"/></svg>')}")`);

function chips(box, on) {
  const list = [['all', 'Everything'], ...cats, ...(box.id === 'chips' ? [['saved', 'Saved']] : [])];
  box.replaceChildren(...list.map(([k, t]) => { const face = all.find(a => a.cat === k), b = el('button', { type: 'button', onclick: () => on(k), className: face ? '' : 'bare' }); if (face) b.append(el('img', { src: uri(face), alt: '' })); b.append(t); if (box.id === 'chips') b.setAttribute('aria-pressed', view.cat === k); return b; }));
}
function tile(a, i) {
  const kind = [...a.id].reduce((n, c) => n + c.charCodeAt(0), i % 3) % 5, b = el('button', { type: 'button', className: a.id === S.art ? 'on' : '', onclick: () => choose(a, b) }); b.setAttribute('aria-label', `Use ${a.name}`);
  b.append(el('img', { src: uri(a), alt: '', loading: 'lazy', decoding: 'async' })); if (kind > 1) b.append(el('b', { textContent: a.caption }));
  const h = el('button', { type: 'button', className: 'heart', innerHTML: HEART }); const mark = () => { h.setAttribute('aria-pressed', hearts.has(a.id)); h.setAttribute('aria-label', (hearts.has(a.id) ? 'Remove from saved: ' : 'Save: ') + a.name); }; mark();
  h.onclick = () => { hearts.has(a.id) ? hearts.delete(a.id) : hearts.add(a.id); save('hearts', [...hearts]); mark(); };
  const t = el('div', { className: 'tile' + (kind === 4 ? ' big' : '') }, b, h); t.style.setProperty('--i', a.ink); t.style.setProperty('--p', a.paper); return [t, 1.05 + (kind > 1 ? .3 : 0) + (kind === 4 ? .2 : 0)];
}
function wall() {
  const pool = view.cat === 'saved' ? all.filter(a => hearts.has(a.id)) : null;
  let list = pool ? (view.q ? search(view.q).filter(a => hearts.has(a.id)) : pool) : search(view.q, { cat: view.cat });
  if (!view.q && view.cat === 'all') list = mixed();
  columns = Math.max(2, Math.min(6, Math.round($('explore').clientWidth / 270)));
  const cols = Array.from({ length: columns }, () => ({ h: 0, box: el('div') }));
  list.forEach((a, i) => { const c = cols.reduce((x, y) => y.h < x.h - .01 ? y : x), [t, h] = tile(a, i); c.box.append(t); c.h += h; });
  $('wall').replaceChildren(...cols.map(c => c.box));
  const f = $('found'); f.replaceChildren();
  if (list.length) f.textContent = `${list.length} ${list.length === 1 ? 'design' : 'designs'}${view.q ? ` for “${view.q}”` : ''}`;
  else if (view.cat === 'saved' && !view.q) f.textContent = 'Nothing saved yet. Tap the heart on any design to keep it here.';
  else { f.textContent = `Nothing matches “${view.q}”. Try:`; suggest(all, view.q).forEach(w => f.append(el('button', { type: 'button', textContent: w, onclick: () => { $('q').value = view.q = w; view.cat = 'all'; refresh(); } }))); }
}
// "Everything" deals the categories out in turn, so the first screen shows the whole range.
let order, opening = []; function mixed() { if (order) return order; const by = cats.map(([k]) => all.filter(a => a.cat === k)), n = Math.max(...by.map(b => b.length)), out = []; for (let i = 0; i < n; i++) for (const b of by) { const at = i / n * b.length; if (Math.floor(at) < b.length && (i === 0 || Math.floor(at) !== Math.floor((i - 1) / n * b.length))) out.push(b[Math.floor(at)]); } const lead = opening.map(find); return order = [...lead, ...out.filter(a => !lead.includes(a))]; }
const refresh = () => { chips($('chips'), k => { view.cat = k; refresh(); }); wall(); $('explore').scrollTop = 0; };
async function explore(cat = 'all') { await boot; view = { q: '', cat }; $('q').value = ''; $('explore').showModal(); refresh(); if (matchMedia('(hover:hover)').matches) $('q').focus(); }
async function choose(a, from) {
  await ready(a.id); const img = from.querySelector('img');
  const swap = () => { img.style.viewTransitionName = ''; $('explore').close(); tray([a, ...like(a)]); pickArt(a); render(); cv.style.viewTransitionName = 'pick'; };
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion:reduce)').matches) { swap(); cv.style.viewTransitionName = ''; } else { img.style.viewTransitionName = 'pick'; await document.startViewTransition(swap).finished.catch(() => {}); cv.style.viewTransitionName = ''; }
}
let qT; $('q').oninput = () => { clearTimeout(qT); qT = setTimeout(() => { view.q = $('q').value.trim(); wall(); $('explore').scrollTop = 0; }, 90); };
$('q').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); $('wall').querySelector('button')?.focus(); } };
$('shut').onclick = () => $('explore').close(); $('find').onclick = () => explore();
new ResizeObserver(() => { if ($('explore').open && columns !== Math.max(2, Math.min(6, Math.round($('explore').clientWidth / 270)))) wall(); }).observe($('explore'));

/* ---------- start ---------- */
if (!navigator.canShare) $('share').hidden = true;
const boot = (async () => {
  matrix = makeMatrix('https://quantatechlabs.com'); good = { text: 'https://quantatechlabs.com', opens: 'Opens quantatechlabs.com' };
  if (!find(S.art)) { await library().catch(() => {}); if (!find(S.art)) S = { ...S, art: ARTS[0].id }; } // a design from the library, or a photo that is gone
  syncForm(); tools(); await ready(S.art); render(); land();
  Promise.all([document.fonts.load('700 46px "Anek Latin Variable"'), document.fonts.load('104px "Rozha One"', '₹5')]).then(queue);
  document.fonts.addEventListener?.('loadingdone', queue);
  const m = await library(); cats = m.CATS; opening = m.OPENING; search = makeSearch(all);
  $('findT').textContent = `Search ${all.length} designs`; chips($('cats'), explore);
  const now = find(S.art); tray(now && !ARTS.includes(now) ? [now, ...like(now)] : m.START.map(find));
})();
