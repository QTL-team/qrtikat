import test from 'node:test';
import assert from 'node:assert/strict';
import jsQRModule from 'jsqr';
import { makeMatrix, buildModel, toSVG, autoFix } from '../src/lib/engine.js';

const jsQR = jsQRModule.default ?? jsQRModule;
const STYLE = {
  format: 'stamp', dotShape: 'dot', dotSize: 0.55, strength: 0.5,
  ink: '#1b1b4b', paper: '#fbf5e6', caption: 'Chai', price: '₹20',
};
const URL_TEXT = 'https://example.com/menu';

const ARTS = {
  grey: () => [128, 128, 128],
  yellow: () => [255, 235, 40],
  navy: () => [12, 20, 70],
  stripes: (u) => (Math.floor(u * 12) % 2 ? [200, 30, 40] : [30, 150, 60]),
  white: () => [255, 255, 255],
  gradient: (u, v) => [255 * u, 255 * v, 255 * (1 - u)],
};

/* ---- tiny rasteriser for the M/L/A/Z paths the engine emits ---- */

function arcPoints([x1, y1], r, large, sweep, [x2, y2]) {
  const dx = (x2 - x1) / 2;
  const dy = (y2 - y1) / 2;
  const d = Math.hypot(dx, dy);
  const off = Math.sqrt(Math.max(0, r * r - d * d)) * (large === sweep ? -1 : 1);
  const cx = x1 + dx - (off * dy) / d;
  const cy = y1 + dy + (off * dx) / d;
  const from = Math.atan2(y1 - cy, x1 - cx);
  let turn = Math.atan2(y2 - cy, x2 - cx) - from;
  if (sweep && turn < 0) turn += 2 * Math.PI;
  if (!sweep && turn > 0) turn -= 2 * Math.PI;
  return Array.from({ length: 8 }, (_, i) => {
    const a = from + (turn * (i + 1)) / 8;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
}

function polygons(d) {
  const out = [];
  for (const [, cmd, rest] of d.matchAll(/([MLAZ])([^MLAZ]*)/g)) {
    const v = rest.trim().split(/\s+/).map(Number);
    if (cmd === 'M') out.push([v]);
    else if (cmd === 'L') out.at(-1).push(v);
    else if (cmd === 'A') out.at(-1).push(...arcPoints(out.at(-1).at(-1), v[0], v[3], v[4], [v[5], v[6]]));
  }
  return out;
}

// Nonzero-winding scanline fill, one sample per pixel centre.
function fill(d, w, h, put) {
  const rows = Array.from({ length: h }, () => []);
  for (const poly of polygons(d)) {
    poly.forEach(([ax, ay], i) => {
      const [bx, by] = poly[(i + 1) % poly.length];
      if (ay === by) return;
      const top = Math.max(0, Math.ceil(Math.min(ay, by) - 0.5));
      const end = Math.min(h, Math.ceil(Math.max(ay, by) - 0.5));
      for (let y = top; y < end; y++) {
        rows[y].push([ax + ((y + 0.5 - ay) / (by - ay)) * (bx - ax), by > ay ? 1 : -1]);
      }
    });
  }
  rows.forEach((xs, y) => {
    xs.sort((a, b) => a[0] - b[0]);
    let wind = 0;
    for (let i = 0; i < xs.length - 1; i++) {
      wind += xs[i][1];
      if (!wind) continue;
      const end = Math.min(w, Math.ceil(xs[i + 1][0] - 0.5));
      for (let x = Math.max(0, Math.ceil(xs[i][0] - 0.5)); x < end; x++) put(x, y);
    }
  });
}

const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

function raster(model, sample) {
  const { w, h, art } = model;
  const data = new Uint8ClampedArray(w * h * 4).fill(255);
  const set = (x, y, c) => data.set(c, (y * w + x) * 4);
  fill(model.outline, w, h, (x, y) => set(x, y, rgb(model.paper)));
  for (let y = art.y; y < art.y + art.size; y++) {
    for (let x = art.x; x < art.x + art.size; x++) {
      set(x, y, sample((x + 0.5 - art.x) / art.size, (y + 0.5 - art.y) / art.size));
    }
  }
  for (const s of model.shapes) {
    const colour = rgb(s.fill);
    fill(s.d, w, h, (x, y) => set(x, y, colour));
  }
  return data;
}

function decode(model, sample) {
  const found = jsQR(raster(model, sample), model.w, model.h, { inversionAttempts: 'dontInvert' });
  return found && new TextDecoder().decode(new Uint8Array(found.binaryData));
}

/* ---- matrix ---- */

const CENTRES = {
  3: [6, 22], 6: [6, 34], 7: [6, 22, 38], 10: [6, 28, 50], 14: [6, 26, 46, 66], 20: [6, 34, 62, 90],
};

function textOfVersion(version) {
  for (let len = 1; ; len += 3) {
    const matrix = makeMatrix('a'.repeat(len));
    const v = (matrix.n - 17) / 4;
    if (v === version) return matrix;
    // level fallback makes some versions unreachable by length alone
    if (len > 700) return null;
  }
}

test('function patterns match known positions', () => {
  let checked = 0;
  for (const [version, positions] of Object.entries(CENTRES)) {
    const matrix = textOfVersion(Number(version));
    if (!matrix) continue;
    checked++;
    const { n } = matrix;
    const last = positions.at(-1);
    const expected = new Set();
    for (const r of positions) {
      for (const c of positions) {
        if ((r === 6 && (c === 6 || c === last)) || (r === last && c === 6)) continue;
        for (let dr = -2; dr <= 2; dr++) {
          for (let dc = -2; dc <= 2; dc++) {
            expected.add(`${r + dr},${c + dc}`);
            const ring = Math.max(Math.abs(dr), Math.abs(dc));
            assert.equal(matrix.dark(r + dr, c + dc), ring !== 1, `v${version} pattern at ${r},${c}`);
          }
        }
      }
    }
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        assert.equal(matrix.kind(r, c) === 'align', expected.has(`${r},${c}`), `v${version} ${r},${c}`);
      }
    }
    assert.equal(matrix.kind(7, 7), 'finder');
    assert.equal(matrix.kind(7, n - 8), 'finder');
    assert.equal(matrix.kind(n - 8, 7), 'finder');
    assert.equal(matrix.kind(6, 8), 'timing');
    assert.equal(matrix.kind(8, 8), 'data');
  }
  assert.ok(checked >= 4, `only ${checked} versions reached`);
});

test('too long input throws TOO_LONG', () => {
  assert.throws(() => makeMatrix('x'.repeat(2000)), { message: 'TOO_LONG' });
});

test('Hindi and Gujarati round-trip through a scan', () => {
  const text = 'नमस्ते दुनिया — કેમ છો ₹50';
  const model = buildModel(makeMatrix(text), ARTS.gradient, STYLE);
  assert.equal(decode(model, ARTS.gradient), text);
});

/* ---- model ---- */

test('every module centre has clear contrast on synthetic arts, and scans', () => {
  const matrix = makeMatrix(URL_TEXT);
  for (const [name, sample] of Object.entries(ARTS)) {
    const model = buildModel(matrix, sample, STYLE);
    const data = raster(model, sample);
    const m = model.art.size / matrix.n;
    for (let r = 0; r < matrix.n; r++) {
      for (let c = 0; c < matrix.n; c++) {
        const x = Math.floor(model.art.x + (c + 0.5) * m);
        const y = Math.floor(model.art.y + (r + 0.5) * m);
        const i = (y * model.w + x) * 4;
        const l = (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
        assert.ok(matrix.dark(r, c) ? l <= 0.4 : l >= 0.65, `${name} ${r},${c} luma ${l.toFixed(2)}`);
      }
    }
    assert.equal(decode(model, sample), URL_TEXT, `${name} did not scan`);
  }
});

test('all dot shapes, formats and larger versions scan', () => {
  const matrix = makeMatrix(URL_TEXT);
  for (const dotShape of ['dot', 'square', 'diamond', 'petal']) {
    for (const format of ['stamp', 'card', 'code']) {
      const model = buildModel(matrix, ARTS.stripes, { ...STYLE, dotShape, format });
      assert.equal(decode(model, ARTS.stripes), URL_TEXT, `${dotShape} ${format}`);
    }
  }
  const long = URL_TEXT + '?q=' + 'abcdefgh'.repeat(20);
  assert.equal(decode(buildModel(makeMatrix(long), ARTS.gradient, STYLE), ARTS.gradient), long);
});

test('a light ink is darkened for the finders', () => {
  const model = buildModel(makeMatrix(URL_TEXT), ARTS.white, { ...STYLE, format: 'code', ink: '#ffee88' });
  const [r, g, b] = rgb(model.shapes.at(-1).fill);
  assert.ok((0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 <= 0.3);
  assert.equal(decode(model, ARTS.white), URL_TEXT);
});

test('dots are omitted where the art already matches', () => {
  const matrix = makeMatrix(URL_TEXT);
  const count = (sample) => buildModel(matrix, sample, { ...STYLE, format: 'code' }).shapes
    .slice(1, -1).reduce((sum, s) => sum + s.d.split('Z').length - 1, 0);
  let data = 0;
  let darkData = 0;
  let timing = 0;
  for (let r = 0; r < matrix.n; r++) {
    for (let c = 0; c < matrix.n; c++) {
      const kind = matrix.kind(r, c);
      if (kind === 'timing') timing++;
      if (kind !== 'data') continue;
      data++;
      if (matrix.dark(r, c)) darkData++;
    }
  }
  assert.equal(count(ARTS.white), darkData + timing);
  assert.equal(count(() => [0, 0, 0]), data - darkData + timing);
  assert.equal(count(ARTS.grey), data + timing);
});

test('text placement and omission', () => {
  const matrix = makeMatrix(URL_TEXT);
  const build = (extra) => buildModel(matrix, ARTS.grey, { ...STYLE, ...extra });
  assert.deepEqual(build({}).texts.map((t) => t.role), ['caption', 'price']);
  assert.deepEqual(build({ caption: '', price: ' ' }).texts, []);
  assert.deepEqual(build({ format: 'code' }).texts, []);
  assert.equal(build({ format: 'card' }).frame, null);
});

test('toSVG escapes text and attributes', () => {
  const nasty = '<b>&"\'</b>\u0001';
  const model = buildModel(makeMatrix(URL_TEXT), ARTS.grey, { ...STYLE, caption: nasty });
  const svg = toSVG(model, 'data:image/png;base64,AA==', { caption: '"A B", serif', price: 'serif' }, 'a{}]]><x/>');
  assert.ok(svg.includes('&lt;b&gt;&amp;&quot;&apos;&lt;/b&gt;'));
  assert.ok(!svg.includes('<b>') && !svg.includes('\u0001'));
  assert.ok(svg.includes('font-family="&quot;A B&quot;, serif"'));
  assert.ok(svg.includes('a{}]]]]><![CDATA[><x/>'));
});

test('stamp outline is closed and mirror symmetric', () => {
  const { outline, w, h } = buildModel(makeMatrix(URL_TEXT), ARTS.grey, STYLE);
  assert.match(outline, /^M0 0.*Z$/);
  assert.equal(outline.match(/M/g).length, 1);
  const points = [...outline.matchAll(/A13 13 0 0 0 ([\d.]+) ([\d.]+)|L([\d.]+) ([\d.]+)/g)]
    .map((p) => [Number(p[1] ?? p[3]), Number(p[2] ?? p[4])]);
  assert.equal(points.at(-1)[0], 0); // ends on the left edge, Z closes back to the origin
  const has = (x, y) => points.some(([px, py]) => Math.abs(px - x) < 0.02 && Math.abs(py - y) < 0.02);
  for (const [x, y] of points) {
    if ((x === 0 || x === w) && (y === 0 || y === h)) continue;
    assert.ok(has(w - x, y), `no horizontal mirror for ${x},${y}`);
    assert.ok(has(x, h - y), `no vertical mirror for ${x},${y}`);
  }
});

/* ---- autoFix ---- */

test('autoFix stops at the first passing style without mutating input', async () => {
  const input = Object.freeze({ ...STYLE });
  const seen = [];
  const result = await autoFix(input, async (s) => (s.strength >= 0.7 && s.dotSize >= 0.6 ? 3 : 1), (s) => seen.push(s));
  assert.equal(result.score, 3);
  assert.equal(result.changed, true);
  assert.deepEqual([result.style.strength, result.style.dotSize], [0.7, 0.6]);
  assert.deepEqual(input, STYLE);
  assert.equal(seen.length, 4);
});

test('autoFix returns the best seen and leaves a passing style alone', async () => {
  const best = await autoFix(STYLE, (s) => (s.strength === 0.6 ? 2 : 0));
  assert.deepEqual([best.score, best.style.strength], [2, 0.6]);
  const fine = await autoFix(STYLE, () => 3);
  assert.equal(fine.changed, false);
  assert.deepEqual(fine.style, STYLE);
});
