import { f, svg, rect, circ, ell, path, line, g, both, times, ring, clip, flat, rays, halo, dots, stripes } from './kit.js';

// Everything spins round or radiates from the middle of the canvas
const at = (body, deg) => g(body, `rotate(${f(deg)} 500 500)`);
const around = (n, body, off = 0) => ring(n, t => at(body, t + off));
const polar = (r, deg) => [f(500 + r * Math.sin(deg * Math.PI / 180)), f(500 - r * Math.cos(deg * Math.PI / 180))];
const petal = (from, to, w, c) => path(`M500 ${500 - from}C${500 + w} ${500 - from - (to - from) * .3} ${500 + w * .7} ${500 - to + (to - from) * .2} 500 ${500 - to}C${500 - w * .7} ${500 - to + (to - from) * .2} ${500 - w} ${500 - from - (to - from) * .3} 500 ${500 - from}Z`, c);

// Draw a motif once, stamp it many times
const defs = list => `<defs>${list.map(([id, body]) => `<g id="${id}">${body}</g>`).join('')}</defs>`;
const use = (id, x = 0, y = 0, t = '') => `<use href="#${id}"${x || y ? ` x="${f(x)}" y="${f(y)}"` : ''}${t ? ` transform="${t}"` : ''}/>`;

function rangoli() {
  return svg(flat('#5b2a86')
    + around(16, circ(500, 40, 24, '#f7b32b'), 11.25) + around(8, petal(300, 500, 120, '#e8488a'), 22.5) + around(8, petal(250, 460, 130, '#f26b3a')) + around(8, petal(290, 410, 66, '#f7b32b'))
    + circ(500, 500, 305, '#17958c') + around(24, circ(500, 224, 20, '#ffe3a1'))
    + around(12, petal(90, 265, 96, '#e8488a')) + around(12, petal(120, 225, 50, '#ffe3a1')) + around(8, petal(30, 180, 80, '#f7b32b'), 22.5)
    + circ(500, 500, 82, '#f26b3a') + circ(500, 500, 48, '#5b2a86') + around(6, circ(500, 476, 13, '#ffe3a1')));
}

function bandhani() {
  const cols = { pink: '#f4a3b4', gold: '#ffd166', cream: '#ffe9bd', teal: '#2a9d8f' };
  const size = { pink: 22, gold: 30, cream: 30, teal: 30 };
  const knot = (x, y, k) => use('pattern-bandhani-' + k, x, y);
  const dia = (r, step, k) => times(4, side => times(step, i => { const t = i / step, P = [[500, 500 - r], [500 + r, 500], [500, 500 + r], [500 - r, 500], [500, 500 - r]]; return knot(P[side][0] + (P[side + 1][0] - P[side][0]) * t, P[side][1] + (P[side + 1][1] - P[side][1]) * t, k); }));
  return svg(defs(Object.entries(cols).map(([k, c]) => ['pattern-bandhani-' + k, circ(0, 0, size[k], c) + circ(0, 0, size[k] * .38, '#a81e4a')]))
    + flat('#c22b55')
    + times(11, y => times(11, x => (Math.abs(x - 5) + Math.abs(y - 5)) > 6 ? knot(x * 100, y * 100, 'pink') : ''))
    + path('M500 20L980 500L500 980L20 500Z', '#a81e4a')
    + dia(430, 12, 'gold') + dia(345, 9, 'cream') + dia(255, 7, 'teal')
    + path('M500 320L680 500L500 680L320 500Z', '#ef7b45') + dia(150, 4, 'cream')
    + around(8, circ(500, 434, 25, '#ffd166')) + circ(500, 500, 44, '#ffe9bd') + circ(500, 500, 17, '#a81e4a'));
}

function mirror() {
  const r = 100;
  const one = circ(0, 0, r * 1.45, '#f2b134') + ring(12, t => g(circ(0, -r * 1.22, r * .15, '#c8385a'), `rotate(${t})`)) + circ(0, 0, r, '#8fb8d0') + path(`M${-r} 0A${r} ${r} 0 0 1 0 ${-r}L25 -97L-97 25Z`, '#d6ecf2') + path(`M${r} 0A${r} ${r} 0 0 1 0 ${r}Z`, '#5f8aa8');
  const disc = (x, y, size) => use('pattern-mirror-disc', 0, 0, `translate(${x} ${y}) scale(${size / r})`);
  return svg(defs([['pattern-mirror-disc', one]]) + flat('#1f3a7a')
    + times(9, i => line(`M${i * 125 - 500} 0l1000 1000M${i * 125} 1000l1000 -1000`, '#5f8aa8', 10))
    + around(4, disc(500, 70, 46)) + around(8, petal(250, 420, 80, '#c8385a'), 22.5) + around(8, petal(270, 370, 36, '#f2b134'), 22.5)
    + circ(500, 500, 285, '#1f8a70') + around(24, path('M500 222l26 40h-52Z', '#f2b134'))
    + around(8, disc(500, 290, 40)) + around(8, circ(500, 355, 18, '#c8385a'), 22.5)
    + disc(500, 500, 92));
}

function phulkari() {
  const cols = ['#f4a621', '#e8577e', '#f7c948', '#e8577e'], green = '#2f8f6b', cream = '#fbe3a6';
  // a diamond of four stitched silk blocks, laid across and down in turn
  const made = new Map();
  const tile = c => { const id = 'pattern-phulkari-' + c.slice(1); if (!made.has(id)) made.set(id, [[0, -44, 0], [44, 0, 1], [0, 44, 0], [-44, 0, 1]].map(([a, b, v]) => g(path('M0 -40L40 0L0 40L-40 0Z', c) + line(v ? 'M-9 -18v36M9 -18v36' : 'M-18 -9h36M-18 9h36', cream, 7), `translate(${a} ${b})`)).join('')); return id; };
  let s = '';
  for (let j = -5; j <= 5; j++) for (let i = -5; i <= 5; i++) {
    const x = 500 + (i + j) * 92, y = 500 + (j - i) * 92;
    if (x < -90 || x > 1090 || y < -90 || y > 1090) continue;
    const k = Math.max(Math.abs(i), Math.abs(j));
    s += use(tile(k === 2 ? green : k === 0 ? cream : cols[(k + 3) % 4]), x, y);
  }
  return svg(defs([...made]) + flat('#b5432f') + s + circ(500, 500, 30, '#b5432f'));
}

function warli() {
  const c = '#ffe4bd';
  // ten dancers, hand in hand, round a spiral sun
  const dancer = circ(500, 140, 34, c) + path('M452 186H548L500 260ZM500 260L552 328H448Z', c)
    + line('M462 194L424 240L398 212M538 194L576 240L602 212', c, 17) + line('M478 326L462 366L440 372M522 326L540 366L562 372', c, 17);
  const coil = () => { let d = 'M500 500'; for (let i = 1; i <= 60; i++) { const a = i * .24; d += `L${f(500 + Math.cos(a) * i * 1.05)} ${f(500 + Math.sin(a) * i * 1.05)}`; } return d; };
  return svg(defs([['pattern-warli-dancer', dancer]]) + flat('#a4492c') + circ(500, 500, 468, '#8e3b24')
    + around(40, circ(500, 58, 14, c)) + around(10, use('pattern-warli-dancer')) + around(10, circ(500, 116, 15, '#f2a93b'), 18)
    + circ(500, 500, 96, '#f2a93b') + around(12, path('M482 394L500 362L518 394Z', '#f2a93b')) + line(coil(), '#8e3b24', 18));
}

function terrazzo() {
  const cols = ['#e2604a', '#f0b13c', '#2e8b7a', '#44559e', '#c96f9c'];
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  let s = flat('#f1cdb4');
  for (let y = 0; y < 9; y++) for (let x = 0; x < 9; x++) {
    const cx = x * 118 + 20 + rnd() * 44, cy = y * 118 + 20 + rnd() * 44, r = 26 + rnd() * 34, col = cols[(x * 2 + y * 3 + (rnd() > .6 ? 1 : 0)) % 5], a = rnd() * 6, n = 3 + Math.floor(rnd() * 3);
    if (Math.hypot(cx - 500, cy - 500) < 265) continue;
    s += path('M' + times(n, i => `${f(cx + Math.cos(a + i * 6.283 / n) * r * (i % 2 ? .7 : 1.15))} ${f(cy + Math.sin(a + i * 6.283 / n) * r)} `) + 'Z', col);
  }
  // one big composed piece in the middle: a sunburst of chips
  return svg(s + circ(500, 500, 235, '#44559e') + around(10, path('M500 290L548 388L462 398Z', '#f1cdb4')) + around(10, circ(500, 320, 24, '#f0b13c'), 18)
    + circ(500, 500, 110, '#e2604a') + path('M500 390A110 110 0 0 1 610 500L500 500Z', '#f0b13c') + path('M500 610A110 110 0 0 1 390 500L500 500Z', '#2e8b7a') + circ(500, 500, 42, '#f1cdb4'));
}

function waves() {
  const cols = ['#2b3f8f', '#f28b50', '#1f9e9a', '#f6c453'];
  // bands that pinch and swell round a lens in the middle
  const edge = i => { let d = ''; for (let x = -40; x <= 1040; x += 27) { const y = i * 80 - 140 + Math.sin(x / 95) * 46 + (i * 80 - 140 - 500 < 0 ? -1 : 1) * 110 * Math.exp(-(((x - 500) / 210) ** 2)) * Math.exp(-(((i * 80 - 640) / 330) ** 2)); d += `${x} ${f(y)} `; } return d; };
  return svg(flat(cols[0]) + times(16, i => path(`M${edge(i)}L1040 1200L-40 1200Z`, cols[i % 4]))
    + circ(500, 500, 150, '#d8437a') + circ(500, 500, 112, '#f6c453') + circ(500, 500, 76, '#2b3f8f') + circ(500, 500, 40, '#f28b50'));
}

function sunrise() {
  const cols = ['#d8456b', '#ef6a4c', '#f79a3e', '#fbc04a'];
  return svg(flat('#5a3a8e') + around(24, path('M500 500L470 -220H530Z', '#72499f'))
    + cols.map((c, i) => path(`M${40 + i * 84} 640A${460 - i * 84} ${460 - i * 84} 0 0 1 ${960 - i * 84} 640Z`, c)).join('')
    + rect(0, 640, 1000, 360, '#2f7f8f')
    + times(5, i => { const w = 780 - i * 150; return rect(500 - w / 2, 668 + i * 66, w, 30, cols[Math.max(0, 3 - i)], 15); })
    + [[120, 700], [880, 760], [190, 870], [800, 900]].map(([x, y]) => rect(x - 55, y, 110, 18, '#72499f', 9)).join(''));
}

function monstera() {
  const holes = c => [[1, 120, 30], [1, 200, 34], [1, 280, 26], [-1, 150, 32], [-1, 232, 34], [-1, 308, 22]].map(([s, y, r]) => ell(s * 40, -y, r, r * .46, c, s * -38)).join('')
    + [[1, 90], [1, 190], [1, 290], [-1, 110], [-1, 215], [-1, 315]].map(([s, y]) => path(`M${s * 210} ${-y - 120}L${s * 78} ${-y - 14}Q${s * 66} ${-y} ${s * 90} ${-y - 2}L${s * 230} ${-y - 56}Z`, c)).join('');
  const shape = 'M0 0C-70 40-200-20-200-160C-200-290-90-390 0-430C90-390 200-290 200-160C200-20 70 40 0 0Z';
  const leaf = (x, y, rot, s, a, b, bg) => g(path(shape, a) + path('M0 0C70 40 200-20 200-160C200-290 90-390 0-430Z', b) + holes(bg) + line('M0 60V-360', '#a8d672', 14) + line('M0-90L90-170M0-90L-90-170M0-180L80-260M0-180L-80-260', '#a8d672', 9), `translate(${x} ${y}) rotate(${rot}) scale(${s})`);
  const bg = '#f0907a';
  return svg(flat(bg) + leaf(120, 130, 135, .9, '#2f8f6b', '#267a5c', bg) + leaf(880, 130, -135, .9, '#2f8f6b', '#267a5c', bg) + leaf(120, 880, 45, .9, '#2f8f6b', '#267a5c', bg) + leaf(890, 890, -45, .9, '#2f8f6b', '#267a5c', bg)
    + circ(500, 500, 290, '#f6b84a') + leaf(500, 678, 0, .86, '#1f6e55', '#17594a', '#f6b84a'));
}

function scales() {
  const cols = ['#1d8a99', '#2aa6a1', '#3d6fb6', '#5a4f9e', '#1d8a99', '#3d6fb6'];
  const made = new Map();
  const scale = (main, mid) => { const id = `pattern-scales-${main.slice(1)}-${mid.slice(1)}`; if (!made.has(id)) made.set(id, circ(0, 0, 92, '#f4d58d') + circ(0, 0, 80, main) + circ(0, 0, 50, mid) + circ(0, 0, 34, main)); return id; };
  let s = '';
  for (let r = -1; r < 14; r++) for (let c = -1; c < 8; c++) {
    const x = c * 160 + (r % 2 ? 80 : 0) + 20, y = r * 80 + 20;
    const step = Math.round(Math.hypot(x - 500, y + 40 - 500) / 150);
    const main = step === 0 ? '#f6a04d' : step === 1 ? '#e8687a' : cols[(Math.abs(r * 3 + c * 5)) % 6];
    s += use(scale(main, step < 2 ? '#f4d58d' : '#2aa6a1'), x, y);
  }
  return svg(defs([...made]) + flat('#3d6fb6') + s);
}

function flowerpower() {
  const bloom = (x, y, r, petalC, mid, off = 0) => ring(6, t => g(circ(x, y - r * .62, r * .46, petalC), `rotate(${t + off} ${x} ${y})`)) + circ(x, y, r * .46, mid);
  return svg(flat('#e9762b') + around(16, path('M500 500L390 -300H610Z', '#f08f35'), 0)
    + [[180, 170], [820, 170], [180, 830], [820, 830]].map(([x, y], i) => bloom(x, y, 150, '#c8385a', '#f7c247', i * 17)).join('')
    + [[500, 80], [920, 500], [500, 920], [80, 500]].map(([x, y]) => bloom(x, y, 90, '#7a3b78', '#f7c247', 30)).join('')
    + bloom(500, 500, 390, '#7a3b78', '#7a3b78') + bloom(500, 500, 320, '#e8577e', '#e8577e', 30) + bloom(500, 500, 250, '#f7c247', '#f7c247') + bloom(500, 500, 180, '#ffe0a3', '#ffe0a3', 30) + bloom(500, 500, 110, '#e9762b', '#c8385a'));
}

function smiley() {
  let s = flat('#7b68c4');
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) if ((x + y) % 2) s += rect(x * 125, y * 125, 125, 125, '#63c2a2');
  const petals = c => ring(10, t => g(ell(500, 262, 82, 140, c), `rotate(${t} 500 500)`));
  return svg(s + g(petals('#4b2a5e'), 'translate(20 28)') + petals('#f783ac') + ring(10, t => g(ell(500, 270, 34, 92, '#fbadc8'), `rotate(${t} 500 500)`))
    + circ(500, 500, 222, '#ffc93c') + clip('pattern-smiley-c', 'M278 500a222 222 0 1 0 444 0a222 222 0 1 0-444 0Z', path('M600 270C760 430 700 700 420 740H740V270Z', '#f5ab2e'))
    + both(ell(426, 446, 30, 48, '#4b2a5e') + circ(416, 428, 11, '#fbadc8') + ell(360, 540, 36, 24, '#f783ac'))
    + line('M394 550Q500 680 606 550', '#4b2a5e', 28) + line('M376 560l34-22M624 560l-34-22', '#4b2a5e', 16));
}

const d = (id, name, tags, ink, paper, accent, caption, price, art) => ({ id: 'pattern-' + id, name, cat: 'patterns', tags, ink, paper, accent, caption, price, svg: art() });

export default [
  d('rangoli', 'Rangoli', ['pattern', 'rangoli', 'diwali', 'mandala', 'festival', 'flower', 'colourful', 'purple'], '#3d1a5e', '#fff6dc', '#f7b32b', 'rang barse', '₹21', rangoli),
  d('bandhani', 'Bandhani', ['pattern', 'bandhani', 'bandhej', 'tie dye', 'dots', 'gujarat', 'dupatta', 'red'], '#6e1232', '#fde9ef', '#ffd166', 'knot bad', '₹25', bandhani),
  d('mirror', 'Sheesha Work', ['pattern', 'mirror work', 'sheesha', 'kutch', 'embroidery', 'navratri', 'garba', 'blue'], '#1f3a7a', '#e6f0fa', '#f2b134', 'looking good', '₹35', mirror),
  d('phulkari', 'Phulkari', ['pattern', 'phulkari', 'punjab', 'embroidery', 'diamond', 'stitch', 'dupatta', 'red'], '#5e1c14', '#fff6dc', '#f4a621', 'sohni lagdi', '₹31', phulkari),
  d('warli', 'Warli Ghera', ['pattern', 'warli', 'folk', 'dance', 'circle', 'tribal art', 'brown'], '#5a2012', '#fff6dc', '#f2a93b', 'all together now', '₹27', warli),
  d('terrazzo', 'Terrazzo', ['pattern', 'terrazzo', 'mosaic', 'chips', 'floor', 'modern', 'minimal', 'peach'], '#2c3a74', '#fffdf6', '#e2604a', 'nani ka floor', '₹19', terrazzo),
  d('waves', 'Lehar', ['pattern', 'waves', 'lehar', 'op art', 'illusion', 'trippy', 'stripes', 'blue'], '#2b3f8f', '#e6f0fa', '#f6c453', 'go with flow', '₹23', waves),
  d('sunrise', 'Suprabhat', ['pattern', 'sunrise', 'sunset', 'bands', 'retro', 'morning', 'sun', 'purple'], '#4a2a7a', '#fff6dc', '#fbc04a', 'good morning ji', '₹11', sunrise),
  d('monstera', 'Patta Party', ['pattern', 'monstera', 'leaves', 'plant', 'tropical', 'patta', 'green', 'coral'], '#17594a', '#e4f3e1', '#f6b84a', 'plant parent', '₹29', monstera),
  d('scales', 'Machli Scales', ['pattern', 'fish scales', 'mosaic', 'machli', 'mermaid', 'ocean', 'sea', 'teal'], '#2f3f80', '#e6f0fa', '#f6a04d', 'something fishy', '₹33', scales),
  d('flowerpower', 'Phool Power', ['pattern', 'flower', 'phool', 'retro', 'groovy', 'seventies', 'floral', 'orange'], '#5a245c', '#fde9ef', '#f7c247', 'full bloom', '₹24', flowerpower),
  d('smiley', 'Khush Phool', ['pattern', 'checkerboard', 'smiley', 'flower', 'happy', 'khush', 'cute', 'violet'], '#4b2a5e', '#fde9ef', '#ffc93c', 'smile please', '₹15', smiley)
];
