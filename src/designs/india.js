import { f, svg, rect, circ, ell, path, line, g, both, times, ring, clip, flat, rays, halo, dots, stripes } from './kit.js';

// Palm-leaf hand fan
function pankha() {
  const R = 330, cx = 500, cy = 510;
  const leaf = 'M500 180C700 180 850 330 840 500C830 670 670 780 540 800H460C330 780 170 670 160 500C150 330 300 180 500 180Z';
  const ribs = times(15, i => { const a = (-168 + i * 24) * Math.PI / 180; return line(`M500 760L${f(500 + Math.cos(a) * 420)} ${f(470 + Math.sin(a) * 420)}`, '#a86a1c', 14); });
  return svg(stripes('#0f8a83', '#19a198', 100, 35)
    + g(path('M466 760H534L552 1000H448Z', '#8a3f24') + path('M500 760H534L552 1000H500Z', '#6a2b1c') + [830, 890, 950].map(y => rect(450, y, 100, 24, '#ffc62b', 10)).join('')
      + path(leaf, '#f2b84b')
      + clip('india-pankha-c', leaf, path('M540 0H1000V1000H300Z', '#e09a2e') + ribs + circ(500, 500, 188, '#d63f62') + circ(500, 500, 140, '#ffe3a1') + ring(8, t => g(path('M500 372C540 420 540 460 500 500C460 460 460 420 500 372Z', '#17826a'), `rotate(${t} 500 500)`)) + circ(500, 500, 40, '#d63f62'))
      + line(leaf, '#d63f62', 34)
      + ring(20, t => circ(500 + Math.cos(t * Math.PI / 180) * 262, 500 + Math.sin(t * Math.PI / 180) * 252, 17, '#8a3f24'))
      + ell(500, 790, 74, 36, '#d63f62'), 'rotate(10 500 560)'));
}

// Back of a painted truck, with a watchful eye
function truck() {
  const eye = x => g(path('M-92 0Q0-84 92 0Q0 66-92 0Z', '#fff4dc') + circ(0, -4, 40, '#1f6fb2') + circ(0, -4, 21, '#1d1c45') + circ(-12, -18, 11, '#fff4dc') + line('M-104-10Q0-112 104-10', '#1d1c45', 22) + line('M-78-58L-96-86M0-84V-116M78-58L96-86', '#1d1c45', 16), `translate(${x} 440)`);
  const bloom = (x, y, s) => g(ring(8, t => ell(0, -38, 22, 34, '#ffc62b', 0).replace('/>', ` transform="rotate(${t})"/>`)) + circ(0, 0, 26, '#d8343f'), `translate(${x} ${y}) scale(${s})`);
  return svg(flat('#ff8a3d') + circ(500, 450, 420, '#ffa45c')
    + rect(0, 870, 1000, 130, '#4b3a63') + times(5, i => rect(40 + i * 220, 930, 120, 20, '#ffd9a0'))
    + rect(200, 800, 120, 140, '#1d1c45', 34) + rect(680, 800, 120, 140, '#1d1c45', 34)
    + path('M180 260Q500 130 820 260V330H180Z', '#d8343f') + path('M500 195Q660 195 820 260V330H500Z', '#b32638')
    + times(9, i => circ(215 + i * 71, 326, 36, i % 2 ? '#ffc62b' : '#fff4dc'))
    + rect(190, 330, 620, 500, '#0f8a6c', 20) + rect(640, 330, 170, 500, '#0b6f58')
    + rect(226, 372, 548, 200, '#ff6f91', 24) + rect(226, 372, 548, 36, '#ff93ac', 18) + eye(368) + eye(632)
    + bloom(500, 660, 1.35) + bloom(300, 650, .85) + bloom(700, 650, .85)
    + times(6, i => path(`M${235 + i * 90} 740h80l-40 60Z`, i % 2 ? '#ffc62b' : '#ff6f91'))
    + rect(160, 810, 680, 56, '#ffc62b', 16) + times(10, i => path(`M${172 + i * 68} 810h34l-30 56h-34Z`, '#1d1c45'))
    + both(rect(196, 868, 36, 76, '#d8343f', 16)));
}

// Stepwell seen from above: zigzag flights of steps going down to the water
function baoli() {
  let s = flat('#d9713f');
  const tiers = [[60, '#f2b869', '#a4472d'], [170, '#e59a50', '#8c3628'], [280, '#d27d40', '#6e2822']];
  tiers.forEach(([a, floor, shade]) => {
    const w = 1000 - a * 2;
    s += rect(a, a, w, w, shade) + rect(a + 22, a + 22, w - 22, w - 22, floor);
    const side = flight => ring(4, t => g(flight, `rotate(${t} 500 500)`));
    const tooth = x => path(`M${x - 78} ${a}L${x} ${a + 92}L${x + 78} ${a}Z`, shade) + path(`M${x - 50} ${a}L${x} ${a + 60}L${x + 50} ${a}Z`, '#ffe0a8') + path(`M${x - 22} ${a}L${x} ${a + 28}L${x + 22} ${a}Z`, shade);
    const n = a === 60 ? 4 : a === 170 ? 3 : 2;
    s += side(times(n, k => tooth(f(a + (k + .5) * w / n))));
  });
  return svg(s + rect(372, 372, 256, 256, '#14707c') + rect(396, 396, 232, 232, '#22a9ac')
    + line('M420 440q30-22 60 0t60 0', '#a5ece0', 16) + line('M470 590q30-22 60 0t60 0', '#a5ece0', 16)
    + g(path('M0 0L58-22A62 62 0 1 1 30-52Z', '#4caf50') + ring(6, t => g(ell(0, -20, 13, 25, '#ff6f9f'), `rotate(${t})`)) + circ(0, 0, 12, '#ffd23f'), 'translate(500 515) scale(1.25)'));
}

// Old scooter, side view
function scooter() {
  const wheel = x => circ(x, 760, 108, '#2a2352') + circ(x, 760, 64, '#e9e1cf') + circ(x + 10, 770, 44, '#c9bfa8') + circ(x, 760, 22, '#2a2352');
  const body = 'M520 600C520 470 620 450 720 460C850 470 892 590 880 700C872 752 830 760 800 740C780 660 700 640 640 690C610 720 600 760 560 760H430L420 700H520Z';
  return svg(halo('#ffc62b', '#ffd45e', '#ffe08a', 440) + rect(0, 866, 1000, 134, '#c96a3a') + rect(0, 866, 1000, 22, '#e08a52')
    + wheel(245) + wheel(750)
    + path(body, '#19a7a0') + clip('india-scooter-c', body, path('M640 640Q780 560 1000 640V900H560Z', '#0f7f86') + ell(650, 510, 90, 30, '#6fd6c9', -8))
    + line('M650 610H800M660 650H770', '#fff4dc', 16)
    + path('M250 700L320 700L440 760H600V800H400Z', '#0f7f86')
    + path('M260 300C340 300 380 340 380 420L440 720L390 780L330 720C330 640 300 600 250 610C210 560 215 380 260 300Z', '#19a7a0')
    + path('M260 330C300 340 320 380 322 430L340 600C310 590 280 596 250 610C225 540 228 400 260 330Z', '#6fd6c9')
    + path('M130 690C140 590 320 590 370 690C330 660 200 650 130 690Z', '#0f7f86')
    + line('M300 320L330 210', '#2a2352', 30) + line('M300 214H400', '#2a2352', 30) + rect(380, 190, 70, 48, '#d8343f', 20)
    + circ(268, 320, 66, '#19a7a0') + circ(232, 322, 40, '#fff4dc') + circ(222, 312, 14, '#ffd23f')
    + path('M490 460C520 410 640 430 690 440C760 420 840 430 830 480C780 500 560 505 490 490Z', '#8a3f24') + line('M520 450Q640 462 800 450', '#b8633a', 16)
    + path('M600 370Q760 300 900 350L870 390L930 420Q780 410 620 440Z', '#e83e7b')
    + path('M520 460C500 360 530 320 600 320S720 370 710 460Z', '#e8a35c') + path('M620 322C690 340 720 390 710 460H640Z', '#cf8440')
    + line('M540 390Q480 390 420 330', '#e8a35c', 42)
    + circ(560, 270, 92, '#e8a35c') + ell(500, 305, 66, 46, '#fff0d0') + ell(446, 290, 24, 19, '#2a2352') + path('M488 334q24 44 50 4Z', '#e8677a')
    + ell(640, 270, 34, 78, '#8a4a28', -30) + line('M482 240L648 224', '#2a2352', 24) + circ(532, 236, 36, '#2a2352') + circ(532, 236, 22, '#8fe0f0') + circ(525, 229, 8, '#fff4dc')
    + ell(580, 370, 92, 30, '#e83e7b', 8)
    + line('M60 560H150M40 640H130M80 720H120', '#e8890c', 20));
}

// Stacked matka pots, the top one is pleased
function matka() {
  const pot = (id, x, y, s, a, b, c) => {
    const d = 'M-70-150H70L60-112C160-90 210-20 200 50C185 140 90 170 0 170S-185 140-200 50C-210-20-160-90-60-112Z';
    return g(path(d, a) + clip(id, d, path('M60-200H260V220H-200Q120 160 60-200Z', b) + ell(-118, -30, 30, 66, c, 35)) + rect(-92, -178, 184, 44, b, 20) + ell(0, -170, 80, 14, '#5a2410') + line('M-186-6Q0 40 186-6', '#fff0c8', 18) + times(7, i => circ(-150 + i * 50, 44 + 16 - Math.abs(i - 3) * 6, 14, '#fff0c8')), `translate(${x} ${y}) scale(${s})`);
  };
  return svg(rays('#2f5fc4', '#3b70d6', 24, 500, 500)
    + rect(0, 900, 1000, 100, '#24408a')
    + pot('india-matka-a', 500, 815, 1.18, '#c7552f', '#9c3b26', '#e27b4f')
    + pot('india-matka-b', 500, 530, .98, '#e06a35', '#b84a28', '#f39260')
    + g(pot('india-matka-c', 0, 0, .86, '#f08a3c', '#c7602b', '#ffb06a') , 'translate(515 290) rotate(9)')
    + g(line('M-70-40q28-30 56 0M30-40q28-30 56 0', '#3a170c', 17) + path('M-30 62Q8 112 50 62Z', '#3a170c'), 'translate(508 285) rotate(9)')
    + circ(420, 312, 22, '#ff5f7e') + circ(612, 342, 22, '#ff5f7e')
    + path('M690 190c30 44 44 66 44 88a44 44 0 0 1-88 0c0-22 14-44 44-88Z', '#8fe0f0'));
}

// Tabla pair
function tabla() {
  const head = (x, y, rx) => ell(x, y, rx, rx * .42, '#7a3b20') + ell(x, y - 8, rx - 16, rx * .42 - 12, '#f6dfae') + ell(x - 8, y - 14, rx * .68, rx * .27, '#fff0cc') + ell(x + 6, y - 6, rx * .34, rx * .15, '#3a2540') + ell(x - 8, y - 12, rx * .12, rx * .04, '#8a7391');
  const straps = (x, top, bot, w, c) => times(6, i => line(`M${f(x - w + i * w * 2 / 5)} ${top}L${f(x - w * .8 + i * w * 1.6 / 5 + (i % 2 ? 30 : -30))} ${bot}`, c, 14));
  const daya = 'M230 440Q190 640 250 780Q330 840 440 780Q500 640 460 440Z';
  const baya = 'M520 520C440 620 460 780 560 840Q650 880 750 840C860 780 880 620 790 520Z';
  return svg(halo('#7a3fb0', '#8f52c4', '#a368d4', 450)
    + ell(345, 815, 160, 46, '#d8343f') + ell(655, 862, 190, 52, '#d8343f')
    + path(daya, '#b8642c') + clip('india-tabla-a', daya, rect(380, 380, 200, 500, '#8f461f') + rect(245, 400, 34, 460, '#d98a46') + straps(345, 450, 760, 112, '#ffe0a0') + [0, 1, 2].map(i => rect(230 + i * 90, 640, 56, 56, '#ffc62b', 24)).join(''))
    + path(baya, '#d9e0ee') + clip('india-tabla-b', baya, rect(720, 400, 200, 500, '#a9b3cc') + ell(540, 680, 26, 100, '#fff', 8) + straps(655, 530, 800, 140, '#e2577a'))
    + head(345, 438, 128) + head(655, 520, 150)
    + g(ell(0, 0, 26, 20, '#ffd23f') + line('M20 0V-80Q50-70 56-40', '#ffd23f', 16), 'translate(470 270)') + g(ell(0, 0, 22, 17, '#8ff0d0') + line('M17 0V-70Q44-62 50-34', '#8ff0d0', 14), 'translate(590 320) rotate(14)')
    + line('M250 330L214 292M330 315V264M410 330L446 292', '#ffd23f', 18));
}

// String puppet, mid dance
function kathputli() {
  const skirt = 'M420 620H580L780 900Q500 990 220 900Z';
  return svg(rays('#e83e7b', '#f0578f', 22, 500, 560)
    + line('M350 0L292 462M650 0L716 330M500 0V190', '#fff0c8', 8)
    + path(skirt, '#3b2a8c') + clip('india-kathputli-c', skirt, path('M560 600H900V1000H620Z', '#2a1d6b') + times(9, i => path(`M500 600L${150 + i * 90} 1000H${196 + i * 90}Z`, i % 2 ? '#ffc62b' : '#19a7a0')) + rect(0, 870, 1000, 30, '#fff0c8'))
    + line('M420 540Q330 570 292 466', '#e2553a', 52) + line('M580 540Q700 500 716 340', '#e2553a', 52) + circ(292, 458, 32, '#c98455') + circ(716, 332, 32, '#c98455')
    + path('M408 500H592L580 632H420Z', '#e2553a') + path('M520 500H592L580 632H520Z', '#b93d2c') + rect(414, 610, 172, 34, '#ffc62b', 12)
    + circ(500, 394, 130, '#d9965f') + path('M500 264A130 130 0 0 1 500 524Q610 470 600 330Z', '#c4804c')
    + path('M366 380C362 200 638 200 634 380C590 300 410 300 366 380Z', '#2a1d3f')
    + both(circ(362, 440, 26, '#ffc62b') + ell(448, 396, 36, 27, '#fff6e6') + circ(454, 398, 18, '#2a1d3f') + line('M404 388Q444 350 490 378', '#2a1d3f', 15) + circ(420, 448, 20, '#e8677a'))
    + path('M450 466Q500 520 550 466Q500 482 450 466Z', '#a82045')
    + path('M372 292Q500 130 628 292Q500 250 372 292Z', '#ffc62b') + circ(500, 208, 36, '#19a7a0') + circ(500, 346, 16, '#d8343f')
    + line('M438 640L420 700M562 640L580 700', '#ffc62b', 16));
}

// Monsoon street from above
function monsoon() {
  const umb = (x, y, r, a, b, rot) => g(ell(22, 30, r, r, '#263c63') + ring(8, (t, i) => path(`M0 0L${f(-r * .383)} ${f(-r * .924)}Q0 ${f(-r * 1.08)} ${f(r * .383)} ${f(-r * .924)}Z`, i % 2 ? b : a).replace('<path', `<path transform="rotate(${t})"`)) + circ(0, 0, r * .12, '#fff1c9'), `translate(${x} ${y}) rotate(${rot})`);
  const ripple = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#9fc4e8" stroke-width="12"/>`;
  return svg(flat('#40608f') + rect(0, 0, 130, 1000, '#56749f') + rect(870, 0, 130, 1000, '#56749f') + times(6, i => rect(478, 20 + i * 180, 44, 100, '#8ba6c9', 12))
    + ripple(230, 500, 44) + ripple(780, 320, 34) + ripple(520, 900, 52) + ripple(850, 600, 30)
    + umb(470, 450, 215, '#ffc62b', '#ffb000', 12) + umb(700, 640, 140, '#e2405f', '#c52d4e', 30) + umb(330, 690, 122, '#19b39b', '#128f80', 0) + umb(600, 222, 105, '#ff7bac', '#e85f95', 20)
    + g(path('M-62 0L62 0 36 40H-36Z', '#fff1c9') + path('M-30 0L0-52 30 0Z', '#ff8a3d'), 'translate(765 440) rotate(-20)')
    + times(30, i => { const x = (i * 137) % 990, y = (i * 263) % 980; return line(`M${x} ${y}l-14 40`, '#cfe4fa', 9); }));
}

// Hill railway steam engine
function engine() {
  const wheel = (x, r) => circ(x, 812, r, '#d8343f') + circ(x, 812, r * .62, '#2a2352') + ring(6, t => g(rect(x - 7, 812 - r * .6, 14, r * .6, '#ffc62b'), `rotate(${t} ${x} 812)`)) + circ(x, 812, 18, '#ffc62b');
  const puff = (x, y, r) => circ(x, y, r, '#fff4e4') + circ(x + r * .2, y + r * .25, r * .7, '#f3ddd0');
  return svg(flat('#7fd0c0') + path('M0 560L230 330L420 520L640 280L1000 610V1000H0Z', '#45a878') + path('M640 280L1000 610V760L520 420Z', '#35905f') + path('M0 720Q300 580 620 700T1000 690V1000H0Z', '#2d7a50')
    + rect(0, 885, 1000, 115, '#8a5a44') + rect(0, 878, 1000, 18, '#3a2a40') + times(10, i => rect(20 + i * 105, 896, 44, 60, '#5e3a30'))
    + puff(430, 310, 62) + puff(520, 225, 82) + puff(655, 175, 66)
    + rect(560, 420, 260, 340, '#2f55b0', 20) + rect(730, 420, 90, 340, '#24428c') + rect(535, 390, 310, 56, '#d8343f', 24) + rect(610, 480, 160, 130, '#ffe29a', 26)
    + circ(638, 552, 22, '#8a4a28') + circ(742, 552, 22, '#8a4a28') + circ(690, 560, 52, '#8a4a28') + ell(690, 574, 38, 32, '#f0c090') + circ(674, 552, 11, '#2a2352') + circ(706, 552, 11, '#2a2352') + line('M674 584q16 14 32 0', '#2a2352', 9) + line('M750 610Q850 640 830 560', '#8a4a28', 20)
    + rect(250, 540, 340, 220, '#1f8f86', 40) + rect(250, 560, 340, 46, '#4cc0ae') + rect(250, 700, 340, 60, '#156e70') + rect(360, 540, 28, 220, '#ffc62b') + rect(490, 540, 28, 220, '#ffc62b')
    + path('M285 410H375L360 545H300Z', '#2a2352') + rect(265, 380, 130, 46, '#ffc62b', 16) + path('M430 545Q430 475 485 475T540 545Z', '#ffc62b')
    + circ(250, 650, 116, '#2a2352') + circ(250, 650, 88, '#3f3a70')
    + circ(250, 650, 50, '#ffc62b') + circ(250, 650, 34, '#fff4e4') + circ(238, 638, 12, '#ffffff') + times(8, i => circ(f(250 + Math.cos(i * .785) * 68), f(650 + Math.sin(i * .785) * 68), 8, '#ffc62b'))
    + rect(150, 748, 700, 34, '#d8343f', 12) + path('M150 782L250 782 130 872H90Z', '#ffc62b')
    + wheel(290, 62) + wheel(470, 62) + wheel(690, 86) + line('M290 812H690', '#e9e1cf', 18));
}

// Jharokha window with a curious pigeon
function jharokha() {
  const arch = 'M300 790V440C300 400 330 390 340 370C330 320 380 300 410 300C420 250 470 250 500 210C530 250 580 250 590 300C620 300 670 320 660 370C670 390 700 400 700 440V790Z';
  const shutter = path('M168 420L292 440V770L168 800Z', '#17826a') + path('M188 460L272 472V590L188 592Z', '#0f6655') + path('M188 620L272 616V736L188 756Z', '#0f6655') + circ(268, 604, 16, '#ffc62b');
  return svg(flat('#ff9db0') + times(6, r => times(6, c => circ(c * 200 + (r % 2) * 100, r * 190 + 60, 14, '#ffc0cb')))
    + path('M230 300Q500-20 770 300Z', '#d9594c') + path('M500 140Q660 150 770 300H500Z', '#b8423f') + circ(500, 120, 34, '#ffc62b') + rect(190, 286, 620, 48, '#fff0d6', 14)
    + rect(240, 334, 520, 470, '#e86f51') + rect(690, 334, 70, 470, '#c9543f')
    + path(arch, '#fff0d6') + g(path(arch, '#3a2358'), 'translate(500 520) scale(.89) translate(-500 -520)')
    + shutter + g(shutter, 'matrix(-1 0 0 1 1000 0)')
    + g(path('M110 30C190 40 220 100 190 150L250 190 130 190C40 200-60 160-70 90C-75 40-40 30-40-10C-60-130 100-150 110-40Z', '#8fa3c8') + path('M-40 20Q20 70 110 30Q100 100 30 110Q-60 90-40 20Z', '#2f9c8a') + path('M10 110Q80 60 190 150Q100 190 10 110Z', '#6c7ea8') + line('M70 130L150 165', '#3a2358', 14)
      + circ(-10, -48, 36, '#fff4e4') + circ(58, -52, 30, '#fff4e4') + circ(-6, -46, 19, '#1d1c45') + circ(56, -50, 16, '#1d1c45') + circ(-13, -55, 7, '#fff') + path('M6-16L52-18 26 22Z', '#ffb02e'), 'translate(478 640) scale(1.15)')
    + rect(220, 784, 560, 56, '#fff0d6', 16) + path('M260 840H740L690 900H310Z', '#d9594c') + times(7, i => path(`M${262 + i * 70} 840q28 60 56 0Z`, '#ffc62b'))
    + line('M430 784v-20M470 784v-20', '#e8890c', 14));
}

const d = (id, name, tags, ink, paper, accent, caption, price, art) => ({ id: 'india-' + id, name, cat: 'india', tags, ink, paper, accent, caption, price, svg: art() });

export default [
  d('pankha', 'Thandi Hawa', ['india', 'pankha', 'hand fan', 'palm leaf', 'summer', 'garmi', 'teal', 'yellow'], '#6a2b1c', '#fff6dc', '#ffc62b', 'light gayi?', '₹12', pankha),
  d('truck', 'Horn Please', ['india', 'truck', 'lorry', 'highway', 'eye', 'nazar', 'truck art', 'orange'], '#1d1c45', '#fff6dc', '#ffc62b', 'ok tata, bye', '₹25', truck),
  d('baoli', 'Baoli', ['india', 'baoli', 'stepwell', 'water', 'steps', 'architecture', 'lotus', 'terracotta'], '#5e2418', '#fff6dc', '#ffd9a0', 'go deeper', '₹31', baoli),
  d('scooter', 'Chalti Scooty', ['india', 'scooter', 'vintage', 'retro', 'gaadi', 'ride', 'teal', 'mustard'], '#2a2352', '#fff6dc', '#ffc62b', 'kick maaro', '₹29', scooter),
  d('matka', 'Matka Tower', ['india', 'matka', 'pot', 'clay', 'water', 'funny', 'cute', 'blue'], '#3a170c', '#e6f0fa', '#f08a3c', 'thanda paani', '₹15', matka),
  d('tabla', 'Tabla Jodi', ['india', 'tabla', 'music', 'drum', 'taal', 'sangeet', 'violet'], '#3a2540', '#fffdf6', '#ffd23f', 'dha dhin na', '₹21', tabla),
  d('kathputli', 'Kathputli', ['india', 'kathputli', 'puppet', 'dance', 'folk', 'rajasthan', 'pink'], '#2a1d3f', '#fde9ef', '#ffc62b', 'strings attached', '₹35', kathputli),
  d('monsoon', 'Baarish', ['india', 'baarish', 'monsoon', 'rain', 'umbrella', 'chhatri', 'street', 'blue'], '#263c63', '#e6f0fa', '#ffc62b', 'bheeg gaye', '₹18', monsoon),
  d('engine', 'Chhuk Chhuk', ['india', 'train', 'toy train', 'steam engine', 'hills', 'railway', 'mountain', 'green'], '#2a2352', '#e4f3e1', '#ffc62b', 'next stop: ooty', '₹41', engine),
  d('jharokha', 'Jharokha', ['india', 'jharokha', 'window', 'pigeon', 'kabootar', 'palace', 'funny', 'pink'], '#3a2358', '#fde9ef', '#ffc62b', 'gutar goo', '₹22', jharokha)
];
