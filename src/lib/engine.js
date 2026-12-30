import qrcode from 'qrcode-generator';
import jsQRModule from 'jsqr';

const jsQR = jsQRModule.default ?? jsQRModule;

/* ---------- matrix ---------- */

// Alignment pattern centre coordinates, indexed by version - 1.
const ALIGN = [
  [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50],
  [6, 30, 54], [6, 32, 58], [6, 34, 62], [6, 26, 46, 66], [6, 26, 48, 70], [6, 26, 50, 74],
  [6, 30, 54, 78], [6, 30, 56, 82], [6, 30, 58, 86], [6, 34, 62, 90],
];

const alignCentres = (version) => {
  const p = ALIGN[version - 1];
  const last = p[p.length - 1];
  return p.flatMap((r) => p.map((c) => [r, c]))
    .filter(([r, c]) => !((r === 6 && (c === 6 || c === last)) || (r === last && c === 6)));
};

function encode(bytes, level, maxVersion) {
  for (let v = 3; v <= maxVersion; v++) // version 3 and up: finer dots, and a full quiet zone in our margins
    {
    const qr = qrcode(v, level);
    qr.addData(bytes, 'Byte');
    try {
      qr.make();
      return { qr, version: v };
    } catch {
      // does not fit this version
    }
  }
  return null;
}

export function makeMatrix(text) {
  // The library keeps the low byte of each char, so hand it UTF-8 as a byte string.
  const bytes = Array.from(new TextEncoder().encode(text), (b) => String.fromCharCode(b)).join('');
  const found = encode(bytes, 'H', 10) ?? encode(bytes, 'Q', 10) ?? encode(bytes, 'M', 20);
  if (!found) throw new Error('TOO_LONG');

  const { qr, version } = found;
  const n = qr.getModuleCount();
  const centres = alignCentres(version);
  const inside = (r, c) => r >= 0 && c >= 0 && r < n && c < n;

  return {
    n,
    dark: (r, c) => inside(r, c) && qr.isDark(r, c),
    kind(r, c) {
      if ((r < 8 && (c < 8 || c >= n - 8)) || (r >= n - 8 && c < 8)) return 'finder';
      if (centres.some(([y, x]) => Math.abs(r - y) <= 2 && Math.abs(c - x) <= 2)) return 'align';
      if (r === 6 || c === 6) return 'timing';
      return 'data';
    },
  };
}

/* ---------- colour ---------- */

const clamp = (x, lo, hi) => Math.min(hi, Math.max(lo, x));
const lerp = (a, b, t) => a + (b - a) * t;
const parseHex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const toHex = (rgb) => '#' + rgb.map((v) => clamp(v, 0, 255).toString(16).padStart(2, '0')).join('');
const mix = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));

const linear = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const weigh = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const luma = (rgb) => weigh(rgb) / 255; // what scanners see
const relLum = (rgb) => weigh(rgb.map((v) => linear(v / 255)));

// Both measures must pass: relLum is the stricter one for darks, luma for lights.
const darkEnough = (rgb, max) => luma(rgb) <= max && relLum(rgb) <= linear(max);
const lightEnough = (rgb, min) => luma(rgb) >= min && relLum(rgb) >= linear(min);

// Least mix of `from` toward `to` that satisfies `ok`.
function mixUntil(from, to, ok) {
  if (ok(from)) return from;
  let lo = 0;
  let hi = 1;
  for (let i = 0; i < 12; i++) {
    const mid = (lo + hi) / 2;
    if (ok(mix(from, to, mid))) hi = mid;
    else lo = mid;
  }
  return mix(from, to, hi);
}

// Coarse steps let neighbouring dots share a fill; rounding direction keeps the threshold.
const STEP = 8;
const snapDown = (rgb) => rgb.map((v) => Math.floor(v / STEP) * STEP);
const snapUp = (rgb) => rgb.map((v) => Math.min(255, Math.ceil(v / STEP) * STEP));

/* ---------- paths ---------- */

const num = (x) => Math.round(x * 100) / 100;

// Rounded rect, radii = [tl, tr, br, bl]. `hole` winds it backwards to cut out under nonzero fill.
function rect(x, y, w, h, radii = 0, hole = false) {
  const [tl, tr, br, bl] = Array.isArray(radii) ? radii : [radii, radii, radii, radii];
  const L = (px, py) => `L${num(px)} ${num(py)}`;
  const A = (r, px, py) => (r ? `A${num(r)} ${num(r)} 0 0 ${hole ? 0 : 1} ${num(px)} ${num(py)}` : '');
  const r = x + w;
  const b = y + h;
  if (hole) {
    return `M${num(x)} ${num(y + tl)}${L(x, b - bl)}${A(bl, x + bl, b)}${L(r - br, b)}${A(br, r, b - br)}` +
      `${L(r, y + tr)}${A(tr, r - tr, y)}${L(x + tl, y)}${A(tl, x, y + tl)}Z`;
  }
  return `M${num(x + tl)} ${num(y)}${L(r - tr, y)}${A(tr, r, y + tr)}${L(r, b - br)}${A(br, r - br, b)}` +
    `${L(x + bl, b)}${A(bl, x, b - bl)}${L(x, y + tl)}${A(tl, x + tl, y)}Z`;
}

function dotPath(shape, cx, cy, m, size) {
  const d = size * m;
  const h = d / 2;
  if (shape === 'square') return rect(cx - h, cy - h, d, d);
  if (shape === 'petal') return rect(cx - h, cy - h, d, d, [0, h, 0, h]);
  if (shape === 'diamond') {
    const k = Math.min(0.5, size * 0.65) * m; // a diamond needs a longer diagonal to read as dark
    return `M${num(cx)} ${num(cy - k)}L${num(cx + k)} ${num(cy)}L${num(cx)} ${num(cy + k)}L${num(cx - k)} ${num(cy)}Z`;
  }
  const a = `A${num(h)} ${num(h)} 0 1 1`;
  return `M${num(cx - h)} ${num(cy)}${a} ${num(cx + h)} ${num(cy)}${a} ${num(cx - h)} ${num(cy)}Z`;
}

const BITE = 13;
const PITCH = 40;

function stampOutline(w, h) {
  const centres = (len) => {
    const count = Math.round(len / PITCH);
    return Array.from({ length: count }, (_, i) => ((i + 0.5) * len) / count);
  };
  // Walk clockwise; sweep 0 makes every bite curve into the paper.
  const side = (len, point) => centres(len).map((c) => {
    const [ax, ay] = point(c - BITE);
    const [bx, by] = point(c + BITE);
    return `L${num(ax)} ${num(ay)}A${BITE} ${BITE} 0 0 0 ${num(bx)} ${num(by)}`;
  }).join('');
  return 'M0 0' +
    side(w, (t) => [t, 0]) + `L${w} 0` +
    side(h, (t) => [w, t]) + `L${w} ${h}` +
    side(w, (t) => [w - t, h]) + `L0 ${h}` +
    side(h, (t) => [0, h - t]) + 'Z';
}

/* ---------- model ---------- */

// A flower-edged circle made of n round petals.
function scallop(x, y, r, n) {
  const inner = r * 0.93;
  const point = (i) => [x + Math.cos((i / n) * 2 * Math.PI) * inner, y + Math.sin((i / n) * 2 * Math.PI) * inner].map((v) => v.toFixed(2)).join(' ');
  const bump = (inner * Math.sin(Math.PI / n) * 1.12).toFixed(2);
  let d = `M${point(0)}`;
  for (let i = 1; i <= n; i++) d += `A${bump} ${bump} 0 0 1 ${point(i % n)}`;
  return `${d}Z`;
}

// A flat panel whose top edge is a row of shop-awning scallops.
function awning(x, y, w, h) {
  const n = 13;
  const step = w / n;
  let d = `M${x} ${y + h}L${x} ${(y + step / 2).toFixed(2)}`;
  for (let i = 1; i <= n; i++) d += `A${(step / 2).toFixed(2)} ${(step / 2).toFixed(2)} 0 0 1 ${(x + i * step).toFixed(2)} ${(y + step / 2).toFixed(2)}`;
  return `${d}L${x + w} ${y + h}Z`;
}

export function buildModel(matrix, sample, style) {
  const { format, dotShape } = style;
  const code = format === 'code';
  const w = code ? 920 : 900;
  const h = code ? 920 : 1120;
  const art = { x: code ? 100 : 90, y: code ? 100 : 90, size: 720 };
  const outline = format === 'stamp' ? stampOutline(w, h) : rect(0, 0, w, h, code ? 0 : 28);

  const { n } = matrix;
  const m = art.size / n;
  const X = (c) => art.x + c * m;
  const Y = (r) => art.y + r * m;

  const strength = clamp(style.strength, 0, 1);
  const darkMax = lerp(0.36, 0.14, strength);
  const lightMin = lerp(0.7, 0.92, strength);
  const size = clamp(style.dotSize, 0.3, 1);

  const BLACK = [0, 0, 0];
  const WHITE = [255, 255, 255];
  const ink = parseHex(style.ink);
  const solidInk = toHex(snapDown(mixUntil(ink, BLACK, (c) => darkEnough(c, 0.3))));
  const dotInk = mixUntil(ink, BLACK, (c) => darkEnough(c, darkMax));
  const pad = toHex(snapUp(mixUntil(parseHex(style.paper), WHITE, (c) => lightEnough(c, 0.85))));

  const pads = [];
  const solids = [];
  const dots = new Map();

  // Finders: paper pad (half a module past the outer edges), ring, centre.
  for (const [r, c] of [[0, 0], [0, n - 7], [n - 7, 0]]) {
    const top = r === 0;
    const left = c === 0;
    pads.push(rect(X(left ? -0.5 : n - 8), Y(top ? -0.5 : n - 8), 8.5 * m, 8.5 * m, 1.6 * m));
    solids.push(
      rect(X(c), Y(r), 7 * m, 7 * m, 1.4 * m),
      rect(X(c + 1), Y(r + 1), 5 * m, 5 * m, 0.9 * m, true),
      scallop(X(c + 3.5), Y(r + 3.5), 1.72 * m, 12), // a small flower in each corner eye
    );
  }

  const offsets = [[0, 0], [-0.25, -0.25], [0.25, -0.25], [-0.25, 0.25], [0.25, 0.25]];
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const kind = matrix.kind(r, c);
      if (kind === 'finder') continue;
      if (kind === 'align') {
        // The centre module is the only dark one with a light neighbour on every side.
        const centre = [[0, 1], [0, -1], [1, 0], [-1, 0]].every(([dr, dc]) =>
          matrix.kind(r + dr, c + dc) === 'align' && !matrix.dark(r + dr, c + dc));
        if (matrix.dark(r, c) && centre) {
          pads.push(rect(X(c - 2), Y(r - 2), 5 * m, 5 * m, 0.9 * m));
          solids.push(
            rect(X(c - 2), Y(r - 2), 5 * m, 5 * m, 0.9 * m),
            rect(X(c - 1), Y(r - 1), 3 * m, 3 * m, 0.5 * m, true),
            rect(X(c), Y(r), m, m, 0.3 * m),
          );
        }
        continue;
      }

      const dark = matrix.dark(r, c);
      const under = offsets.map(([dx, dy]) => sample((c + 0.5 + dx) / n, (r + 0.5 + dy) / n));
      const passes = (rgb) => (dark ? darkEnough(rgb, darkMax) : lightEnough(rgb, lightMin));
      const timing = kind === 'timing';
      if (!timing && under.every(passes)) continue; // the art already says it

      const base = [0, 1, 2].map((i) => Math.round(under.reduce((sum, p) => sum + p[i], 0) / under.length));
      const fill = toHex(dark
        ? snapDown(mixUntil(base, dotInk, (p) => darkEnough(p, darkMax)))
        : snapUp(mixUntil(base, WHITE, (p) => lightEnough(p, lightMin))));
      const d = dotPath(dotShape, X(c + 0.5), Y(r + 0.5), m, timing ? Math.max(size, 0.7) : size);
      dots.set(fill, (dots.get(fill) ?? '') + d);
    }
  }

  const shapes = [
    { d: pads.join(''), fill: pad },
    ...Array.from(dots, ([fill, d]) => ({ d, fill })),
    { d: solids.join(''), fill: solidInk },
  ];

  // Below the code: an awning in the ink colour, and the price in a marigold seal.
  const texts = [];
  const hasPrice = !code && String(style.price ?? '').trim();
  if (!code) {
    shapes.push({ d: awning(34, 916, w - 68, h - 34 - 916), fill: solidInk });
    if (hasPrice) shapes.push({ d: scallop(166, 1004, 92, 14), fill: style.accent ?? '#ffc62b' }, { d: scallop(166, 1004, 74, 14), fill: style.paper });

    const add = (role, text, x, maxWidth, fontSize, align, fill) => {
      if (text && String(text).trim()) {
        texts.push({ text: String(text), x, y: role === 'price' ? 1006 : 1010, maxWidth, size: fontSize, align, role, fill });
      }
    };
    if (hasPrice) add('caption', style.caption, 286, 556, 92, 'left', style.paper);
    else add('caption', style.caption, w / 2, 740, 92, 'center', style.paper);
    add('price', style.price, 166, 124, 70, 'center', solidInk);
  }

  return { w, h, outline, paper: style.paper, art, frame: null, shapes, texts };
}

/* ---------- drawing ---------- */

const ART_RADIUS = 6;
const FRAME_WIDTH = 2;
const WEIGHT = { caption: 700, price: 400 };

const fontOf = (t, size, fonts) => `${WEIGHT[t.role]} ${size}px ${fonts[t.role]}`;

function fitSize(ctx, t, fonts) {
  ctx.font = fontOf(t, t.size, fonts);
  const width = ctx.measureText(t.text).width;
  return width > t.maxWidth ? (t.size * t.maxWidth) / width : t.size;
}

export function paint(ctx, model, artImage, fonts, scale = 1) {
  const { art, frame } = model;
  ctx.save();
  ctx.scale(scale, scale);
  ctx.clearRect(0, 0, model.w, model.h);

  ctx.fillStyle = model.paper;
  ctx.fill(new Path2D(model.outline));

  if (artImage) {
    const iw = artImage.naturalWidth || artImage.videoWidth || artImage.width;
    const ih = artImage.naturalHeight || artImage.videoHeight || artImage.height;
    const side = Math.min(iw, ih);
    ctx.save();
    ctx.clip(new Path2D(rect(art.x, art.y, art.size, art.size, ART_RADIUS)));
    ctx.drawImage(artImage, (iw - side) / 2, (ih - side) / 2, side, side, art.x, art.y, art.size, art.size);
    ctx.restore();
  }

  for (const shape of model.shapes) {
    ctx.fillStyle = shape.fill;
    ctx.fill(new Path2D(shape.d));
  }

  if (frame) {
    ctx.strokeStyle = frame.color;
    ctx.lineWidth = FRAME_WIDTH;
    ctx.strokeRect(frame.x, frame.y, frame.w, frame.h);
  }

  ctx.textBaseline = 'middle';
  for (const t of model.texts) {
    ctx.font = fontOf(t, fitSize(ctx, t, fonts), fonts);
    ctx.textAlign = t.align;
    ctx.fillStyle = t.fill;
    ctx.fillText(t.text, t.x, t.y);
  }
  ctx.restore();
}

const newCanvas = (w, h) => {
  if (typeof document === 'undefined') return new OffscreenCanvas(w, h);
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  return canvas;
};

// Without a canvas (tests, server) fall back to a rough width estimate.
function measurer() {
  if (typeof document !== 'undefined' || typeof OffscreenCanvas !== 'undefined') {
    return newCanvas(1, 1).getContext('2d');
  }
  return {
    font: '',
    measureText(text) {
      return { width: [...text].length * parseFloat(this.font.split(' ')[1]) * 0.6 };
    },
  };
}

const XML = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' };
const esc = (s) => String(s)
  .replace(/[^\t\n\r\u0020-\uD7FF\uE000-\uFFFD\u{10000}-\u{10FFFF}]/gu, '') // illegal in XML
  .replace(/[&<>"']/g, (ch) => XML[ch]);

export function toSVG(model, artHref, fonts, fontCss = '') {
  const { w, h, art, frame } = model;
  const measure = measurer();
  const out = [
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">`,
    fontCss ? `<style><![CDATA[${fontCss.replaceAll(']]>', ']]]]><![CDATA[>')}]]></style>` : '',
    `<clipPath id="art-clip-${art.x}"><path d="${rect(art.x, art.y, art.size, art.size, ART_RADIUS)}"/></clipPath>`,
    `<path d="${model.outline}" fill="${esc(model.paper)}"/>`,
    artHref ? `<image href="${esc(artHref)}" x="${art.x}" y="${art.y}" width="${art.size}" height="${art.size}" preserveAspectRatio="xMidYMid slice" clip-path="url(#art-clip-${art.x})"/>` : '',
    ...model.shapes.map((s) => `<path d="${s.d}" fill="${esc(s.fill)}"/>`),
    frame ? `<rect x="${frame.x}" y="${frame.y}" width="${frame.w}" height="${frame.h}" fill="none" stroke="${esc(frame.color)}" stroke-width="${FRAME_WIDTH}"/>` : '',
    ...model.texts.map((t) =>
      `<text x="${t.x}" y="${t.y}" font-family="${esc(fonts[t.role])}" font-weight="${WEIGHT[t.role]}" font-size="${num(fitSize(measure, t, fonts))}" ` +
      `text-anchor="${{ left: 'start', center: 'middle', right: 'end' }[t.align]}" dominant-baseline="central" fill="${esc(t.fill)}" xml:space="preserve">${esc(t.text)}</text>`),
    '</svg>',
  ];
  return out.join('');
}

/* ---------- scanning ---------- */

// For browsers without ctx.filter (Safari).
function blurPixels({ data, width, height }, sigma) {
  const reach = Math.ceil(sigma * 3);
  const kernel = Array.from({ length: reach * 2 + 1 }, (_, i) => Math.exp(-((i - reach) ** 2) / (2 * sigma * sigma)));
  const total = kernel.reduce((a, b) => a + b);
  for (const [dx, dy] of [[1, 0], [0, 1]]) {
    const src = data.slice();
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        for (let ch = 0; ch < 3; ch++) {
          let sum = 0;
          for (let k = -reach; k <= reach; k++) {
            const px = clamp(x + k * dx, 0, width - 1);
            const py = clamp(y + k * dy, 0, height - 1);
            sum += src[(py * width + px) * 4 + ch] * kernel[k + reach];
          }
          data[(y * width + x) * 4 + ch] = sum / total;
        }
      }
    }
  }
}

export function scanChecks(canvas, expected) {
  const read = (width, blur = 0) => {
    const height = Math.round((canvas.height * width) / canvas.width);
    const ctx = newCanvas(width, height).getContext('2d', { willReadFrequently: true });
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    const native = 'filter' in ctx;
    if (blur && native) ctx.filter = `blur(${blur}px)`;
    ctx.drawImage(canvas, 0, 0, width, height);
    const image = ctx.getImageData(0, 0, width, height);
    if (blur && !native) blurPixels(image, blur);
    const found = jsQR(image.data, width, height, { inversionAttempts: 'dontInvert' });
    return !!found && new TextDecoder().decode(new Uint8Array(found.binaryData)) === expected;
  };
  // A phone tries many frames at slightly different distances, so each test gets a few nearby sizes.
  const any = (widths, blurBy) => widths.some((w) => read(w, blurBy ? blurBy * w : 0));
  const big = any([900, 820, 740]);
  const small = any([300, 320, 280]);
  const blur = any([520, 480, 560], 1.6 / 520);
  return { big, small, blur, score: big + small + blur };
}

/* ---------- auto fix ---------- */

const MAX_FIX_DOT = 0.85; // any bigger and the picture disappears
export async function autoFix(style, evaluate, onStep) {
  let current = { ...style };
  let best = null;
  let turn = 0;
  for (;;) {
    const score = await evaluate({ ...current });
    onStep?.({ ...current }, score);
    if (!best || score > best.score) best = { style: { ...current }, score };
    const canStrength = current.strength < 1;
    const canDot = current.dotSize < MAX_FIX_DOT;
    if (score >= 3 || (!canStrength && !canDot)) break;
    const useStrength = canStrength && (turn++ % 2 === 0 || !canDot);
    const key = useStrength ? 'strength' : 'dotSize';
    const next = Math.min(useStrength ? 1 : MAX_FIX_DOT, num(current[key] + (useStrength ? 0.1 : 0.05)));
    current = { ...current, [key]: next };
  }
  const changed = best.style.strength !== style.strength || best.style.dotSize !== style.dotSize;
  return { ...best, changed };
}
