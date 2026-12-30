// Twenty-two home-grown superheroes: everyday India, silly powers.
import { svg, rect, circ, ell, path, line, g, both, times, ring, clip, flat, rays, halo, dots, stripes } from './kit.js';

const NAVY = '#22265e', PLUM = '#3d1c4f', BROWN = '#4a2418';
// skin tones: [base, shade, light]
const S1 = ['#f2b98a', '#dc9468', '#ffd3ac'];
const S2 = ['#c98256', '#a8623d', '#e09d72'];
const S3 = ['#935335', '#743b25', '#b06c49'];
const S4 = ['#e3a273', '#c47f54', '#f6bd92'];

// A form in three tones: base, darker plane lower right, lighter plane upper left.
const form = (id, d, base, dark, light, [x, y, r]) => path(d, base) +
  clip(id, d, circ(x + r * .95, y + r * .75, r * 1.15, dark) + (light ? ell(x - r * .48, y - r * .55, r * .3, r * .18, light, -35) : ''));
const oval = (x, y, rx, ry) => `M${x - rx} ${y}C${x - rx} ${y - ry * 1.33} ${x + rx} ${y - ry * 1.33} ${x + rx} ${y}C${x + rx} ${y + ry * 1.33} ${x - rx} ${y + ry * 1.33} ${x - rx} ${y}Z`;
const head = (id, x, y, rx, ry, s) => form(id, oval(x, y, rx, ry), s[0], s[1], s[2], [x, y, rx]);
const eye = (x, y, r = 34, dx = 0, dy = 0, c = NAVY) => circ(x, y, r, '#fff8ee') + circ(x + dx, y + dy, r * .6, c) + circ(x + dx - r * .2, y + dy - r * .22, r * .19, '#fff8ee');
const eyes = (x, y, gap, r, dx, dy) => eye(x - gap, y, r, dx, dy) + eye(x + gap, y, r, dx, dy);
const happy = (x, y, w, c = NAVY, t = 18) => line(`M${x - w} ${y}Q${x} ${y - w * 1.1} ${x + w} ${y}`, c, t);
const smile = (x, y, w, c = BROWN, t = 18) => line(`M${x - w} ${y}Q${x} ${y + w * .8} ${x + w} ${y}`, c, t);
const grin = (x, y, w) => path(`M${x - w} ${y}H${x + w}C${x + w * .8} ${y + w * 1.15} ${x - w * .8} ${y + w * 1.15} ${x - w} ${y}Z`, '#5c1830') +
  path(`M${x - w * .86} ${y}H${x + w * .86}L${x + w * .72} ${y + w * .27}H${x - w * .72}Z`, '#fff8ee') + ell(x, y + w * .68, w * .42, w * .16, '#f0617a');
const star = (x, y, r, c, n = 8, k = .42) => path('M' + times(n * 2, i => { const a = i * Math.PI / n, q = i % 2 ? r * k : r; return `${(x + Math.sin(a) * q).toFixed(1)} ${(y - Math.cos(a) * q).toFixed(1)} `; }) + 'Z', c);
const speed = (list, c, w = 22) => list.map(([x, y, l, a = 0]) => g(line(`M0 0H${l}`, c, w), `translate(${x} ${y}) rotate(${a})`)).join('');
const puff = (x, y, s, c) => g(circ(-70, 10, 55, c) + circ(0, -20, 75, c) + circ(75, 8, 58, c) + rect(-70, 10, 145, 55, c, 27), `translate(${x} ${y}) scale(${s})`);
const drop = (x, y, s, c) => g(path('M0-60C30-20 44 4 44 24C44 80-44 80-44 24C-44 4-30-20 0-60Z', c), `translate(${x} ${y}) scale(${s})`);

// 1 Captain Chai: kettle helmet, a cape made of steam, hands on hips
function chai() {
  const steam = 'M360 660C250 640 230 560 150 560C60 560 40 450 110 410C170 380 230 430 200 470C290 480 330 420 330 330C420 420 420 560 500 570C580 560 580 420 670 330C670 420 710 480 800 470C770 430 830 380 890 410C960 450 940 560 850 560C770 560 750 640 640 660C720 780 760 900 880 920C960 930 940 1000 860 1000H140C60 1000 40 930 120 920C240 900 280 780 360 660Z';
  return svg(rays('#0f8a83', '#1ba298', 20, 500, 600)
    + form('hero-chai-st', steam, '#fff3d6', '#f2d9ae', '#fffaf0', [500, 600, 330])
    + both(line('M235 650C130 670 90 770 170 800C225 815 245 750 200 745', '#fff3d6', 38))
    + form('hero-chai-body', 'M330 1000C330 800 390 720 500 720S670 800 670 1000Z', '#c93f3a', '#9d2c35', '#e2625a', [500, 870, 170])
    + both(line('M360 800C250 840 260 920 370 935', '#c93f3a', 56) + circ(378, 935, 38, S2[0]))
    + rect(356, 930, 288, 40, '#ffc845', 18)
    + head('hero-chai-h', 500, 540, 172, 175, S2)
    + eyes(500, 525, 72, 38, 0, 4) + both(line('M385 468Q428 446 468 472', BROWN, 20))
    + path('M500 600C470 570 400 580 372 640C420 640 470 660 500 625C530 660 580 640 628 640C600 580 530 570 500 600Z', BROWN)
    + smile(500, 672, 38)
    + form('hero-chai-k', 'M318 440C310 260 390 205 500 205S690 260 682 440Q500 385 318 440Z', '#c9ced8', '#8f96ab', '#f0f2f7', [500, 320, 180])
    + path('M650 330C740 320 760 250 790 185L840 205C815 300 780 395 668 410Z', '#c9ced8') + ell(815, 193, 30, 15, '#5a2410', 20)
    + line('M335 350C225 320 235 200 350 235', '#5a2410', 40)
    + rect(424, 180, 152, 42, '#8f96ab', 20) + circ(500, 158, 34, '#5a2410')
    + line('M318 436Q500 378 682 436', '#ffc845', 26));
}

// 2 Jugaad Woman: spanner hairpins, tool belt, hands on hips, one wink
function jugaad() {
  const spanner = (x, y, a) => g(rect(-22, -60, 44, 260, '#d5dbe6', 20) + path('M-30-160C-80-140-80-50-30-35H30C80-50 80-140 30-160V-100H-30Z', '#d5dbe6') + line('M0-20V60', '#8f96ab', 14), `translate(${x} ${y}) rotate(${a})`);
  return svg(halo('#ffbf2e', '#ffd15c', '#ffe08f', 440)
    + spanner(385, 250, -40) + spanner(615, 250, 40)
    + circ(500, 265, 105, PLUM) + circ(465, 235, 40, '#5d2f70')
    + form('hero-jug-b', 'M320 1000C320 790 390 700 500 700S680 790 680 1000Z', '#7a3fc0', '#5a2a99', '#9a62da', [500, 860, 180])
    + both(line('M365 790C225 815 245 920 375 920', '#7a3fc0', 60) + circ(385, 920, 40, S4[0]))
    + rect(345, 890, 310, 62, '#8a4b22', 16) + rect(468, 882, 64, 78, '#ffc62b', 12)
    + rect(415, 930, 34, 70, '#d5dbe6', 12) + rect(560, 930, 40, 70, '#e2493f', 14)
    + ell(500, 470, 210, 215, PLUM)
    + head('hero-jug-h', 500, 510, 172, 180, S4)
    + path('M325 480C310 300 420 290 500 300C640 300 700 370 678 490C620 420 570 400 540 350C500 430 410 470 325 480Z', PLUM)
    + eye(428, 510, 40, 6, 0) + happy(575, 525, 42) + both(line('M384 450Q425 430 465 448', PLUM, 18))
    + grin(505, 590, 70) + both(circ(372, 578, 30, '#e9806a'))
    + both(circ(322, 560, 30, '#e2493f')));
}

// 3 Mango Man: huge ripe mango head, leaf cape, close-up mask portrait
function mango() {
  const m = 'M500 190C700 190 815 370 800 545C785 750 640 830 485 815C300 800 195 690 200 525C205 360 330 190 500 190Z';
  return svg(stripes('#2446a8', '#2f55bd', 100, 35)
    + path('M290 620C120 640 40 820 30 1000H450Z', '#12805c') + path('M710 620C880 640 960 820 970 1000H550Z', '#0c6448')
    + form('hero-mango-m', m, '#ffb01f', '#f0801a', '#ffd766', [500, 500, 300])
    + clip('hero-mango-r', m, ell(720, 250, 190, 150, '#ef5a3a', 35))
    + line('M505 200C505 160 520 135 545 120', BROWN, 30)
    + path('M545 150C600 70 700 80 740 120C690 190 600 205 545 150Z', '#22a06b') + line('M560 146Q640 130 710 122', '#8fe0b0', 14)
    + path('M235 440C300 370 420 390 500 445C580 390 700 370 765 440C770 560 660 610 570 560C540 540 520 520 500 520S460 540 430 560C340 610 230 560 235 440Z', '#6d2a7c')
    + eyes(500, 482, 122, 50, 0, 6)
    + both(line('M300 385L440 420', BROWN, 24))
    + grin(500, 640, 105));
}

// 4 Pressure Cooker hero: cooker helmet, whistle blowing, cheeks about to burst
function cooker() {
  const jet = (x, y, a) => g(path('M0 0C-20-60-90-60-80-130C-130-160-60-250 0-210C60-250 130-160 80-130C90-60 20-60 0 0Z', '#fff6ea'), `translate(${x} ${y}) rotate(${a})`);
  return svg(dots('#e2493f', '#ee6a55', 120, 20)
    + jet(500, 175, 0)
    + form('hero-cook-b', 'M250 1000C250 800 350 740 500 740S750 800 750 1000Z', NAVY, '#161942', '#3a4190', [500, 880, 240])
    + head('hero-cook-h', 500, 570, 205, 185, S4)
    + path('M295 480C295 470 705 470 705 480V520H295Z', '#c47f54')
    + form('hero-cook-p', 'M285 500V330C285 270 380 255 500 255S715 270 715 330V500Z', '#c9ced8', '#8f96ab', '#f0f2f7', [500, 380, 210])
    + rect(262, 478, 476, 46, '#8f96ab', 22)
    + rect(640, 310, 210, 58, NAVY, 29) + rect(268, 330, 40, 70, NAVY, 18)
    + rect(470, 215, 60, 48, NAVY, 10) + rect(440, 160, 120, 66, '#ffc62b', 24)
    + both(line('M360 560L440 590L360 622', NAVY, 24))
    + both(circ(345, 662, 50, '#ef7d68') + line('M262 650L222 640M264 690L226 706', '#fff6ea', 16))
    + ell(500, 690, 40, 46, '#5c1830') + ell(500, 705, 24, 18, '#f0617a')
    + both(drop(255, 560, .65, '#8fd8f0'))
    + path('M385 800H615L660 1000H340Z', '#ffc62b') + line('M395 805L340 750M605 805L660 750', '#ffc62b', 24) + rect(440, 870, 120, 70, '#e59d13', 24));
}

// 5 Monsoon Girl: umbrella held out as a shield, raincoat, gumboots weather
function monsoon() {
  const um = 'M190 690C190 500 330 410 500 410S810 500 810 690Q758 640 705 690Q653 640 600 690Q550 640 500 690Q450 640 400 690Q347 640 295 690Q242 640 190 690Z';
  return svg(flat('#5b4a9c') + speed([[340, 60, 80, 110], [470, 110, 90, 110], [620, 50, 80, 110], [120, 380, 90, 110], [900, 380, 90, 110], [200, 520, 70, 110], [880, 560, 80, 110], [960, 700, 80, 110], [100, 620, 70, 110]], '#9b8ce0', 18)
    + form('hero-mon-hood', 'M280 450C260 230 390 140 500 140S740 230 720 450L700 600H300Z', '#ffc62b', '#e59d13', '#ffe07a', [500, 340, 220])
    + head('hero-mon-h', 500, 375, 165, 158, S3)
    + path('M340 340C360 215 500 195 570 230C640 250 665 310 662 345C590 335 540 300 515 262C480 320 410 345 340 340Z', '#1f1638')
    + eyes(500, 372, 70, 36, 0, 8) + grin(500, 440, 52)
    + g(form('hero-mon-u', um, '#17a9b8', '#0f7f95', '#5fd3da', [500, 590, 310])
    + clip('hero-mon-p', um, path('M500 410C420 480 400 580 400 700H600C600 580 580 480 500 410Z', '#e83e7b'))
    + circ(500, 408, 24, '#ffc62b'), 'translate(0 105)')
    + rect(486, 755, 28, 175, '#ffc62b', 12) + line('M500 920C500 990 410 985 415 925', '#ffc62b', 28)
    + circ(500, 860, 52, S3[0]) + line('M475 840H525M475 870H525', S3[1], 14)
    + drop(245, 710, .55, '#cdeefa') + drop(770, 700, .55, '#cdeefa') + drop(640, 870, .65, '#cdeefa'));
}

// 6 Meter Toofan: an auto driver in goggles, leaning into the wind
function meter() {
  return svg(flat('#22a06b') + speed([[40, 420, 200], [0, 500, 260], [60, 580, 170], [320, 130, 160], [340, 210, 100], [720, 900, 250], [420, 940, 180]], '#7fd1a2', 26)
    + path('M400 760C250 700 130 760 20 690C80 780 40 840 0 860C140 900 290 870 420 880Z', '#ffc62b') + path('M400 820C290 810 180 850 0 860C140 900 290 870 420 880Z', '#e59d13')
    + g(form('hero-met-b', 'M290 1000C300 800 390 730 520 730S730 800 750 1000Z', '#3b3f8f', NAVY, '#5a60bd', [520, 870, 220])
      + path('M520 740L440 1000H600Z', '#ffc62b')
      + path('M360 750Q510 800 660 740L630 810Q510 850 390 815Z', '#e2493f')
      + head('hero-met-h', 530, 520, 180, 190, S2)
      + path('M345 500C300 300 440 250 560 265C700 265 760 330 720 500C690 400 620 375 540 385C460 395 380 420 345 500Z', '#1f1638')
      + path('M520 270C560 180 690 170 760 215C690 230 660 260 650 300Z', '#1f1638')
      + rect(340, 468, 385, 36, BROWN, 14)
      + [460, 615].map(x => circ(x, 490, 74, '#ffc62b') + circ(x, 490, 53, '#8fd8f0') + line(`M${x - 28} 478Q${x - 16} 456 ${x + 8} 452`, '#fff8ee', 16) + circ(x + 8, 500, 20, NAVY)).join('')
      + ell(548, 570, 34, 26, S2[1])
      + path('M545 600C500 585 440 600 420 640C480 660 520 650 548 630C576 650 620 660 680 635C660 595 590 585 545 600Z', '#1f1638')
      + grin(550, 650, 58), 'rotate(8 500 700)'));
}

// 7 Kite Rider: flying diagonally, standing on a giant patang
function kite() {
  return svg(flat('#4fb4d8') + puff(440, 130, .8, '#b9e6f3') + puff(890, 500, .9, '#b9e6f3') + puff(150, 560, .7, '#b9e6f3')
    + line('M540 790C600 880 520 930 570 1000', '#fff8ee', 10)
    + g(path('M0-310 285 0 0 190-285 0Z', '#e2493f') + path('M0-310V190L-285 0Z', '#ffc62b') + line('M-285 0Q0-150 285 0', NAVY, 16) + path('M0 180 80 290H-80Z', '#7a3fc0'), 'translate(555 690) rotate(62) scale(1 1.18)')
    + g(path('M-60-60C-230-120-270 40-420 20C-340 90-380 150-440 190C-290 210-190 120-40 80Z', '#7a3fc0') + path('M-40 20C-200 40-260 140-440 190C-290 210-190 120-40 80Z', '#5a2a99')
      + line('M-20 150L-110 280M70 150L120 280', NAVY, 62) + line('M-118 285L-70 300M118 285L170 285', '#ffc62b', 40)
      + line('M-90 40L-230-30', '#ff7bac', 56) + line('M90 30L220-120', '#ff7bac', 56) + circ(-245, -38, 36, S1[0]) + circ(232, -135, 40, S1[0])
      + form('hero-kite-b', 'M-105 10C-105-50 105-50 105 10L90 180H-90Z', '#ff7bac', '#e0528a', '#ffa8c8', [0, 60, 110])
      + head('hero-kite-h', 0, -175, 158, 148, S1)
      + path('M-155-185C-190-330-40-370 50-330C150-330 190-250 155-160C120-250 40-260-10-245C-60-220-110-200-155-185Z', BROWN)
      + rect(-158, -215, 316, 82, '#7a3fc0', 40) + eyes(0, -174, 62, 32, 8, -4) + grin(10, -110, 50), 'translate(490 610) rotate(14) scale(1.13)'));
}

// 8 Lassi Lad: a tall glass helmet, a huge foam moustache, one thumb up
function lassi() {
  return svg(rays('#ff7bac', '#ff94bd', 24, 500, 500)
    + form('hero-las-b', 'M270 1000C280 810 370 740 500 740S720 810 730 1000Z', '#2446a8', NAVY, '#4d7be0', [500, 880, 220])
    + path('M360 760L500 880L640 760L600 745Q500 790 400 745Z', '#fff4dc')
    + line('M580 290L690 120H790', '#17a9b8', 44)
    + head('hero-las-h', 500, 550, 185, 190, S1)
    + form('hero-las-g', 'M305 410L345 210H655L695 410Q500 370 305 410Z', '#fff4dc', '#ecd3a6', '#fffdf6', [500, 300, 180])
    + [[345, 215, 55], [420, 190, 70], [515, 180, 80], [605, 195, 66], [660, 220, 45]].map(([x, y, r]) => circ(x, y, r, '#fffaf0')).join('')
    + circ(470, 165, 16, '#e59d13') + circ(540, 205, 16, '#22a06b') + circ(400, 215, 14, '#e2493f')
    + line('M308 408Q500 368 692 408', '#ffc62b', 30)
    + happy(428, 520, 40) + happy(572, 520, 40) + both(circ(368, 575, 34, '#ef8f7c'))
    + smile(500, 668, 50)
    + path('M500 590C440 550 360 570 320 655C360 640 370 660 385 670C400 630 430 650 450 660C465 630 490 635 500 645C510 635 535 630 550 660C570 650 600 630 615 670C630 660 640 640 680 655C640 570 560 550 500 590Z', '#fffaf0')
    + g(circ(0, 0, 66, S1[0]) + rect(-28, -135, 56, 120, S1[0], 28) + line('M-20 0H50M-20 32H40', S1[1], 14), 'translate(770 640) rotate(8)')
    + line('M690 820L765 690', '#2446a8', 76));
}

// 9 Traffic Tai: one enormous stop-hand glove, whistle, no nonsense
function traffic() {
  const glove = rect(-118, -40, 236, 210, '#fff8ee', 70) + [[-118, -170, 56], [-56, -215, 56], [6, -225, 56], [68, -185, 50]].map(([x, y, w]) => rect(x, y, w, 250, '#fff8ee', w / 2)).join('') + g(rect(-34, -90, 68, 180, '#fff8ee', 34), 'translate(-120 40) rotate(-42)') + circ(0, 45, 72, '#e2493f') + rect(-45, 30, 90, 30, '#fff8ee', 10) + rect(-105, 158, 210, 60, '#ffc62b', 16);
  return svg(stripes('#ffc62b', '#ffd45c', 80, -45)
    + form('hero-tai-b', 'M220 1000C220 790 300 700 420 700S620 790 620 1000Z', '#3b3f8f', NAVY, '#5a60bd', [420, 860, 210])
    + rect(330, 800, 180, 36, '#ffc62b', 12)
    + ell(540, 520, 75, 85, '#1f1638')
    + head('hero-tai-h', 395, 520, 158, 170, S3)
    + path('M235 490C245 370 320 350 400 355C500 350 560 400 556 490C500 440 450 430 405 405C370 450 300 480 235 490Z', '#1f1638')
    + path('M232 420C235 260 320 235 400 235S560 260 562 420Z', '#fff8ee') + rect(216, 398, 362, 48, NAVY, 22) + circ(398, 320, 34, '#e2493f')
    + eyes(398, 525, 68, 34, 10, 0) + line('M292 464L360 484M504 464L436 484', '#1f1638', 20)
    + rect(372, 610, 130, 56, '#ffc62b', 26) + circ(380, 638, 40, '#ffc62b') + circ(380, 638, 15, BROWN)
    + speed([[520, 600, 55, -30], [535, 650, 60, 0]], '#e2493f', 18)
    + line('M520 850Q640 860 680 760', '#3b3f8f', 90)
    + g(glove, 'translate(720 530) rotate(8) scale(1.05)'));
}

// 10 Nap Hero: seen from behind, starry cape, pillow ready, fast asleep
function nap() {
  const cape = 'M370 560C260 660 180 830 140 1000H860C820 830 740 660 630 560Z';
  return svg(flat('#2f1b66') + circ(500, 450, 330, '#43297f') + star(150, 420, 34, '#ffe07a', 4) + star(860, 540, 40, '#ffe07a', 4) + star(330, 150, 24, '#ffe07a', 4) + star(120, 590, 22, '#ffe07a', 4)
    + g(rect(-135, -95, 270, 190, '#fff4dc', 70), 'translate(650 420) rotate(24)')
    + head('hero-nap-h', 470, 420, 168, 170, S4)
    + path('M305 420C270 230 420 215 520 235C650 260 670 370 635 470C600 570 540 588 470 588S325 540 305 420Z', BROWN)
    + ell(302, 455, 32, 44, S4[0]) + ell(640, 455, 32, 44, S4[1])
    + path('M330 300C360 170 520 130 620 190C700 230 760 250 790 360C700 300 680 320 640 330Z', '#17a9b8') + line('M322 315Q480 250 645 335', '#fff4dc', 44) + circ(792, 375, 46, '#fff4dc')
    + form('hero-nap-c', cape, '#e83e7b', '#b92b66', '#f66a9d', [500, 780, 300])
    + clip('hero-nap-s', cape, star(500, 760, 70, '#ffe07a', 5) + star(350, 880, 40, '#ffe07a', 5) + star(645, 900, 46, '#ffe07a', 5) + star(385, 680, 30, '#ffe07a', 5) + star(615, 670, 34, '#ffe07a', 5))
    + line('M372 565Q500 610 628 565', '#ffc62b', 34)
    + [[700, 260, 44], [780, 170, 60], [870, 85, 40]].map(([x, y, s]) => line(`M${x - s / 2} ${y - s / 2}H${x + s / 2}L${x - s / 2} ${y + s / 2}H${x + s / 2}`, '#8fd8f0', s * .34)).join(''));
}

// 11 Full Bars Bhai: an older gent with a router on his head, five bars of pure power
function signal() {
  const arc = r => line(`M${500 - r} ${215 - r * .1}Q500 ${215 - r * 1.1} ${500 + r} ${215 - r * .1}`, '#fff8ee', 24);
  return svg(halo('#e8590c', '#f57a22', '#ff9b3d', 450)
    + arc(75) + arc(140)
    + form('hero-wifi-b', 'M230 1000C240 790 340 720 500 720S760 790 770 1000Z', '#0f8a83', '#0b6765', '#27ada3', [500, 880, 240])
    + line('M500 760V1000', '#fff4dc', 20) + [0, 1, 2, 3].map(i => rect(565 + i * 34, 900 - i * 30, 24, 40 + i * 30, '#ffc62b', 8)).join('')
    + both(ell(318, 545, 38, 52, S2[0]))
    + head('hero-wifi-h', 500, 530, 178, 200, S2)
    + both(path('M318 520C280 430 320 370 380 360C350 420 355 470 318 520Z', '#f2efe9'))
    + rect(345, 280, 310, 90, NAVY, 30) + [400, 460, 520].map(x => circ(x, 325, 16, '#7fd1a2')).join('') + circ(590, 325, 16, '#ffc62b')
    + both(g(rect(-17, -150, 34, 160, NAVY, 17), 'translate(380 300) rotate(-24)'))
    + both(circ(425, 505, 74, NAVY) + circ(425, 505, 54, '#d9f4f7')) + rect(480, 492, 40, 22, NAVY)
    + both(circ(432, 512, 24, NAVY) + circ(424, 503, 8, '#fff8ee')) + both(line('M370 415Q415 390 465 412', '#f2efe9', 26))
    + ell(500, 588, 34, 40, S2[1])
    + path('M500 615C450 600 390 620 370 668C430 680 470 672 500 652C530 672 570 680 630 668C610 620 550 600 500 615Z', '#f2efe9')
    + smile(500, 685, 40));
}

// 12 Pigeon Lady: a flock does her bidding, one sits on her head
function pigeon() {
  const bird = (x, y, s, flip = 1) => g(ell(0, 20, 80, 62, '#aab4d4') + path('M40 30L135 70L60 80Z', '#6c769f') + ell(16, 30, 52, 34, '#6c769f', 18) + circ(-50, -40, 46, '#aab4d4') + path('M-90-46L-132-28L-86-20Z', '#ffc62b') + circ(-62, -48, 17, '#fff8ee') + circ(-65, -48, 9, NAVY) + ell(-34, -2, 34, 20, '#5fbf9a', 25) + line('M-20 78V106M22 78V106', '#e8590c', 16), `translate(${x} ${y}) scale(${s * flip} ${s})`);
  return svg(flat('#7fd1a2') + circ(500, 540, 390, '#a4e2bc')
    + form('hero-pig-b', 'M240 1000C250 800 350 730 500 730S750 800 760 1000Z', '#b83a68', '#8c2350', '#d65c88', [500, 880, 230])
    + path('M330 790C200 800 120 900 100 1000H330Z', '#6c769f') + path('M670 790C800 800 880 900 900 1000H670Z', '#57608a')
    + circ(665, 410, 80, '#e9e4ee')
    + head('hero-pig-h', 500, 540, 172, 180, S1)
    + path('M322 540C290 350 420 340 500 345C640 340 710 420 680 545C650 440 590 420 520 410C450 450 380 450 322 540Z', '#e9e4ee')
    + path('M345 500C420 462 470 480 500 505C530 480 580 462 655 500C660 600 570 600 500 560C430 600 340 600 345 500Z', '#7a3fc0')
    + eyes(500, 532, 72, 36, 8, 0) + smile(500, 638, 55) + both(circ(382, 620, 28, '#ef8f7c'))
    + both(circ(325, 610, 22, '#ffc62b'))
    + bird(515, 255, 1.12) + bird(190, 600, .85, -1) + bird(815, 560, .85) + line('M330 760Q500 815 670 760', '#ffc62b', 24));
}

// 13 Gulal Guy: landing punch in a burst of coloured powder
function gulal() {
  const cloud = (x, y, s, c) => g([[0, 0, 100], [-90, 30, 66], [85, 36, 72], [-45, -70, 62], [55, -68, 70], [10, 75, 70]].map(([a, b, r]) => circ(a, b, r, c)).join(''), `translate(${x} ${y}) scale(${s})`);
  return svg(flat('#fff0c9') + rays('#ffe3a0', '#fff0c9', 18, 500, 800)
    + cloud(240, 560, 1.35, '#e83e7b') + cloud(780, 500, 1.3, '#17a9b8') + cloud(560, 230, 1.15, '#7a3fc0') + cloud(830, 890, 1.1, '#22a06b') + cloud(200, 900, 1.2, '#ffab1f')
    + '<g transform="translate(500 640) scale(1.1) translate(-500 -640)">' + line('M420 760L280 840L300 960M560 760L720 800L790 930', NAVY, 92)
    + form('hero-gul-b', 'M370 600C400 540 600 540 630 600L590 800H410Z', '#fff8ee', '#e0d6e6', '', [500, 690, 150])
    + clip('hero-gul-sp', 'M370 600C400 540 600 540 630 600L590 800H410Z', circ(430, 640, 46, '#e83e7b') + circ(560, 730, 56, '#17a9b8') + circ(580, 600, 30, '#ffab1f'))
    + line('M610 620L740 560L720 440', S3[0], 62) + circ(718, 420, 46, S3[0])
    + head('hero-gul-h', 500, 420, 165, 158, S3)
    + path('M335 400C290 270 380 230 420 260C430 180 540 185 560 240C620 200 710 280 665 400C620 330 560 320 500 325C430 325 370 350 335 400Z', '#1f1638')
    + rect(336, 372, 328, 76, '#ffab1f', 36) + eyes(500, 410, 65, 30, 0, 8) + path('M655 390L760 340L730 430Z', '#ffab1f')
    + grin(500, 478, 66)
    + line('M390 620L300 720L450 850', S3[0], 74) + circ(478, 870, 90, S3[0]) + line('M440 850H510M440 885H505', S3[1], 18)
    + '</g>' + star(500, 960, 120, '#e83e7b', 9, .45));
}

// 14 Ladoo Launcher: tosses sweets at sadness, tongue out, aiming
function ladoo() {
  const l = (x, y, r, i) => form('hero-lad-' + i, oval(x, y, r, r), '#ffab1f', '#e8750c', '#ffd766', [x, y, r]) + [[-.3, .2], [.25, -.3], [.4, .25], [-.05, .5], [.05, -.02]].map(([a, b]) => circ(x + a * r, y + b * r, r * .09, '#ffd766')).join('');
  return svg(flat('#24407f') + star(515, 560, 520, '#2f50a0', 12, .5)
    + speed([[640, 230, 110, -35], [690, 280, 130, -25], [230, 395, 90, 200]], '#fff4dc', 18)
    + form('hero-lad-b', 'M250 1000C260 790 350 720 500 720S740 790 750 1000Z', '#22a06b', '#157a50', '#4cc48c', [500, 880, 230])
    + path('M300 800L640 1000H520L270 860Z', '#ffc62b')
    + head('hero-lad-h', 480, 540, 180, 178, S2)
    + form('hero-lad-cap', 'M295 480C290 320 390 290 480 290S670 320 665 480Q480 430 295 480Z', '#7a3fc0', '#5a2a99', '#9a62da', [480, 390, 170])
    + path('M600 450C700 430 780 460 790 500C710 500 650 495 600 488Z', '#5a2a99') + circ(480, 292, 30, '#ffc62b')
    + eye(415, 540, 42, 10, -8) + happy(555, 552, 40) + line('M365 488L455 478M515 490Q560 462 605 490', BROWN, 20)
    + smile(478, 628, 62) + ell(522, 668, 30, 36, '#f0617a', -20)
    + l(790, 150, 66, 1) + l(170, 440, 58, 2)
    + line('M650 800Q780 760 770 620', '#22a06b', 80) + circ(772, 590, 48, S2[0]) + l(795, 480, 98, 3));
}

// 15 Gully Goalkeeper: full mid-leap save with giant gloves
function keeper() {
  const glove = (x, y, a) => g(rect(-70, -40, 140, 140, '#fff8ee', 45) + [-72, -24, 24].map(p => rect(p, -110, 44, 120, '#fff8ee', 22)).join('') + rect(40, -20, 55, 90, '#fff8ee', 27) + circ(0, 40, 40, '#e83e7b') + rect(-62, 85, 124, 45, NAVY, 14), `translate(${x} ${y}) rotate(${a})`);
  return svg(flat('#4cc4e8') + path('M0 790Q500 700 1000 790V1000H0Z', '#1f9d6b') + path('M0 880Q500 800 1000 880V1000H0Z', '#12805c')
    + puff(470, 110, .7, '#c3ecf8') + speed([[120, 800, 150, -38], [220, 850, 120, -38], [320, 870, 90, -38]], '#fff8ee', 20)
    + g(line('M-60 160L-150 300L-270 330M70 160L90 300L10 400', S4[0], 68) + line('M-270 330L-310 320M10 400L-30 420', NAVY, 82)
      + path('M-115 110H115L135 250L20 255L0 190L-60 260L-150 210Z', NAVY)
      + line('M-90-10L-190-170', '#e8590c', 74) + line('M90-10L210-150', '#e8590c', 74)
      + form('hero-kee-b', 'M-130-30C-100-70 100-70 130-30L112 150H-112Z', '#e8590c', '#c3420a', '#ff8a3d', [0, 40, 130])
      + rect(-112, 30, 224, 36, '#fff4dc')
      + head('hero-kee-h', 0, -175, 150, 145, S4)
      + path('M-150-190C-170-330-30-350 20-320C90-360 180-280 148-180C110-250 20-260-40-240C-80-220-110-200-150-190Z', BROWN)
      + line('M-146-220Q0-275 146-220', '#e83e7b', 36)
      + eyes(0, -178, 58, 40, 14, -10) + ell(14, -92, 40, 46, '#5c1830') + ell(14, -74, 24, 20, '#f0617a'), 'translate(480 600) rotate(16)')
    + glove(275, 385, -42) + glove(740, 455, 40)
    + circ(880, 330, 76, '#fff8ee') + star(880, 330, 34, NAVY, 5, .8) + ring(5, a => g(circ(0, -68, 18, NAVY), `translate(880 330) rotate(${a})`)));
}

// 16 Bookworm: peeks over an open book, giant round specs
function bookworm() {
  return svg(dots('#a8305c', '#bd456f', 110, 15)
    + circ(500, 250, 70, BROWN) + line('M430 190L590 300', '#ffc62b', 22) + circ(600, 308, 16, '#f07f5a')
    + ell(500, 470, 245, 230, BROWN)
    + both(path('M300 420C210 520 230 640 300 700L370 560Z', BROWN))
    + head('hero-book-h', 500, 520, 190, 200, S2)
    + path('M306 480C300 300 420 280 500 285C640 280 710 370 694 485C630 420 560 410 510 360C460 430 390 440 306 480Z', BROWN)
    + both(circ(412, 510, 98, '#17a9b8') + circ(412, 510, 76, '#e6fbfd'))
    + rect(480, 495, 40, 24, '#17a9b8') + eyes(500, 516, 88, 46, 0, 18)
    + both(line('M350 385Q400 360 455 380', BROWN, 20))
    + form('hero-book-k', 'M110 640Q310 590 500 665Q690 590 890 640L860 1000H140Z', '#2446a8', NAVY, '#4d7be0', [500, 800, 340])
    + path('M145 625Q320 580 500 655V900Q320 830 170 880Z', '#fff4dc') + path('M855 625Q680 580 500 655V900Q680 830 830 880Z', '#ecd9b0')
    + [710, 755, 800].map((y, i) => line(`M230 ${y - 15}Q340 ${y - 35} 450 ${y + 5}`, '#c9a878', 14) + line(`M550 ${y + 5}Q660 ${y - 35} 770 ${y - 15}`, '#c9a878', 14)).join('')
    + both(ell(160, 735, 48, 62, S2[0]) + line('M140 715H185M140 750H185', S2[1], 14))
    + star(150, 400, 56, '#ffe07a', 4, .3) + star(860, 430, 70, '#ffe07a', 4, .3));
}

// 17 Cactus Kid: hood with spines, hugs not advised
function cactus() {
  const spike = (x, y, a) => g(path('M-18 0L0-52L18 0Z', '#fff4dc'), `translate(${x} ${y}) rotate(${a})`);
  return svg(flat('#ffab7a') + circ(760, 330, 210, '#ffc08f') + path('M0 850Q250 780 520 850T1000 820V1000H0Z', '#d9693f')
    + [[300, 390, -65], [345, 280, -35], [430, 215, -12], [540, 210, 8], [640, 265, 34], [697, 375, 64], [715, 500, 90], [285, 510, -90]].map(a => spike(...a)).join('')
    + both(rect(160, 560, 90, 230, '#22a06b', 45) + rect(160, 710, 190, 90, '#22a06b', 45) + spike(165, 620, -90) + spike(205, 565, 0))
    + form('hero-cac-c', 'M285 1000V480C285 290 380 215 500 215S715 290 715 480V1000Z', '#22a06b', '#157a50', '#55c58f', [500, 560, 270])
    + line('M350 790V1000M500 810V1000M650 790V1000', '#157a50', 20)
    + head('hero-cac-h', 500, 530, 160, 170, S3)
    + path('M342 500C350 390 430 360 500 362C600 360 655 420 658 500C600 450 540 455 500 410C460 460 400 470 342 500Z', '#1f1638')
    + eyes(500, 535, 66, 40, 0, -2) + line('M392 470L458 492M608 470L542 492', '#1f1638', 20)
    + smile(500, 635, 46, '#3a1a10') + rect(522, 646, 30, 26, '#fff8ee', 6)
    + g(rect(-52, -18, 104, 36, '#fff4dc', 16) + circ(0, 0, 9, '#d9693f'), 'translate(390 610) rotate(-25)')
    + g(ring(6, a => ell(0, -40, 26, 40, '#e83e7b', 0).replace('<ellipse', `<ellipse transform="rotate(${a})"`)) + circ(0, 0, 28, '#ffc62b'), 'translate(610 232)'));
}

// 18 Disco Dadi: star shades, silver bun, one finger to the sky
function disco() {
  return svg(rays('#4a2a8c', '#6a3db3', 16, 500, 520)
    + star(330, 150, 36, '#8fd8f0', 4, .3) + star(130, 480, 48, '#ffc62b', 4, .3) + star(880, 620, 40, '#ff7bac', 4, .3)
    + circ(500, 265, 112, '#dcd8ea') + circ(465, 232, 46, '#f6f4fb') + line('M420 300Q500 345 580 300', '#ff7bac', 30)
    + form('hero-dis-b', 'M230 1000C240 800 340 720 470 720S700 800 710 1000Z', '#e83e7b', '#b92b66', '#f66a9d', [470, 880, 230])
    + path('M360 735L470 900L580 735L540 722Q470 770 400 722Z', '#ffc62b')
    + head('hero-dis-h', 475, 535, 180, 182, S4)
    + path('M298 530C270 340 390 330 480 340C600 335 680 400 655 535C625 440 550 430 478 390C420 445 350 455 298 530Z', '#dcd8ea')
    + star(398, 530, 108, '#ffc62b', 5, .55) + star(562, 530, 108, '#ffc62b', 5, .55) + line('M440 515Q480 495 520 515', '#ffc62b', 18)
    + circ(398, 535, 46, PLUM) + circ(562, 535, 46, PLUM) + line('M372 525L392 505M536 525L556 505', '#fff8ee', 14)
    + grin(480, 630, 66) + circ(305, 620, 28, '#8fd8f0') + circ(648, 620, 28, '#8fd8f0')
    + line('M640 840Q790 800 795 560', '#e83e7b', 84) + circ(797, 520, 58, S4[0]) + rect(775, 360, 46, 160, S4[0], 23) + line('M770 540H825', S4[1], 14) + rect(752, 565, 90, 30, '#8fd8f0', 12));
}

// 19 Cloud Captain: aviator goggles, riding a grumpy little cloud
function cloudcap() {
  return svg(flat('#2b7fd4') + circ(500, 450, 360, '#4598e3')
    + path('M360 540C230 520 160 420 60 450C120 520 90 610 40 660C190 690 290 640 390 660Z', '#ffab1f') + path('M380 600C260 610 180 660 40 660C190 690 290 640 390 660Z', '#e8750c')
    + form('hero-clo-b', 'M330 800C330 640 410 590 500 590S670 640 670 800Z', '#8a4b22', '#693515', '#ad6a37', [500, 700, 170])
    + path('M385 610Q500 690 615 610L590 590Q500 640 410 590Z', '#fff4dc')
    + head('hero-clo-h', 500, 435, 170, 172, S1)
    + form('hero-clo-cap', 'M318 470C290 240 410 215 500 215S710 240 682 470L640 450C650 360 590 340 500 340S350 360 360 450Z', '#8a4b22', '#693515', '#ad6a37', [500, 310, 190])
    + both(rect(312, 430, 62, 120, '#693515', 30))
    + both(circ(432, 305, 62, '#ffc62b') + circ(432, 305, 43, '#bfeaf7')) + rect(475, 292, 50, 24, '#ffc62b')
    + eyes(500, 440, 68, 36, 0, 0) + grin(500, 518, 62)
    + both(line('M385 690L300 690', '#8a4b22', 60) + circ(285, 690, 36, S1[0]))
    + g(circ(-230, 30, 110, '#fff8ee') + circ(-90, -15, 140, '#fff8ee') + circ(90, -5, 150, '#fff8ee') + circ(235, 35, 105, '#fff8ee') + rect(-240, 30, 480, 120, '#fff8ee', 60) + rect(-240, 105, 480, 45, '#cfe0f4', 22)
      + happy(-75, 62, 30) + happy(75, 62, 30) + line('M-30 108Q0 88 30 108', NAVY, 16), 'translate(500 785)')
    + line('M340 960L320 1000M520 955L500 1000M690 950L670 1000', '#bfeaf7', 22));
}

// 20 Mirchi Master: chilli helmet, eyes watering, breathing fire
function mirchi() {
  const helm = 'M255 520C240 300 370 215 500 215C640 215 700 260 760 210C820 160 880 150 915 165C890 260 800 300 745 345C750 400 752 450 745 520L680 520C680 420 610 380 500 380S320 420 320 520Z';
  return svg(flat('#1aa39a') + star(500, 540, 560, '#23b5a9', 14, .55)
    + form('hero-mir-b', 'M240 1000C250 820 340 760 500 760S750 820 760 1000Z', '#22a06b', '#157a50', '#4cc48c', [500, 900, 230])
    + head('hero-mir-h', 500, 550, 190, 200, S2)
    + form('hero-mir-m', helm, '#e2293f', '#ad1c36', '#ff6a5e', [520, 320, 250])
    + path('M420 225C430 160 470 130 505 135C500 100 515 75 545 60L580 80C560 100 555 120 558 140C595 145 615 185 612 225C550 200 480 200 420 225Z', '#22a06b')
    + path('M322 500C380 440 460 465 500 500C540 465 620 440 678 500C680 590 590 610 500 555C410 610 320 590 322 500Z', '#157a50')
    + eyes(500, 525, 82, 40, 0, 0) + both(line('M360 440L455 478', BROWN, 24))
    + both(drop(378, 612, .62, '#9fe3f5'))
    + ell(500, 682, 78, 62, '#5c1830')
    + path('M462 700C420 760 440 820 400 870C460 860 465 830 480 815C485 880 520 900 505 960C580 915 570 850 585 830C600 850 605 860 635 860C590 790 600 740 540 700Z', '#ff8c1a')
    + path('M478 705C455 760 500 790 505 860C550 820 525 780 555 770C560 750 540 715 522 705Z', '#ffd23f')
    + speed([[195, 640, 70, 180], [875, 640, 70, 0]], '#fff4dc', 20));
}

// 21 Super Billi: ginger cat in flying goggles, cape snapping, looking very unimpressed
function billi() {
  return svg(flat('#ff8fa8') + star(500, 500, 600, '#ffa6ba', 16, .55)
    + path('M420 690C250 560 170 700 20 560C40 760 90 930 260 960C330 970 420 920 470 860Z', '#17a9b8') + path('M430 780C280 820 130 760 55 690C80 830 150 940 260 960C330 970 420 920 470 860Z', '#0f7f95')
    + form('hero-bil-b', 'M330 1000C320 760 400 690 500 690S680 760 670 1000Z', '#f2912e', '#d26c17', '#ffb45c', [500, 860, 180])
    + ell(500, 900, 90, 120, '#fff0d8')
    + both(path('M285 420L300 175L450 300Z', '#f2912e') + path('M320 370L325 232L410 305Z', '#ff8fa8'))
    + form('hero-bil-h', 'M500 260C680 260 780 370 780 510C780 660 660 740 500 740S220 660 220 510C220 370 320 260 500 260Z', '#f2912e', '#d26c17', '#ffb45c', [500, 500, 280])
    + path('M470 265L500 350L530 265Z', '#b85410') + both(path('M225 480L320 505L228 535ZM240 570L325 575L262 625Z', '#b85410'))
    + ell(500, 635, 135, 92, '#fff0d8')
    + rect(235, 420, 530, 42, NAVY, 18)
    + both(circ(400, 450, 98, '#2446a8') + circ(400, 450, 74, '#ffe07a') + ell(400, 462, 20, 50, NAVY) + path('M326 450C330 350 470 350 474 450L474 430C440 440 360 440 326 430Z', '#d26c17') + circ(378, 462, 13, '#fff8ee'))
    + path('M466 590H534L500 628Z', '#e8517a') + line('M500 625V655M455 678Q478 660 500 655Q522 660 545 678', BROWN, 16)
    + both(line('M360 640L215 620M362 672L225 695', '#fff8ee', 14))
    + line('M378 738Q500 790 622 738', '#17a9b8', 40) + circ(500, 785, 38, '#ffc62b'));
}

// 22 Gully Sheru: the street's own hero dog, bandana mask, peeking over the wall
function sheru() {
  return svg(flat('#ffc62b') + rays('#ffc62b', '#ffd65e', 18, 500, 560)
    + path('M650 560C800 500 860 590 970 540C930 640 960 700 990 760C860 740 760 780 650 700Z', '#e83e7b')
    + form('hero-she-el', 'M360 350C300 180 190 160 190 200C150 330 210 450 290 500Z', '#b96d35', '#8f4c22', '', [280, 330, 120])
    + path('M640 350C700 190 760 130 790 170C850 270 790 450 710 500Z', '#8f4c22') + path('M680 340C710 250 750 200 765 215C795 290 765 380 720 430Z', '#e89a86')
    + form('hero-she-h', 'M500 260C640 260 730 360 725 500C725 560 690 640 660 690C630 780 560 800 500 800S370 780 340 690C310 640 275 560 275 500C270 360 360 260 500 260Z', '#d99150', '#b96d35', '#f0b477', [500, 500, 250])
    + path('M500 270C470 380 460 480 370 640C350 750 430 805 500 805S650 750 630 640C540 480 530 380 500 270Z', '#fff0d8')
    + path('M268 430C340 385 440 395 500 450C560 395 660 385 732 430C740 560 620 590 545 525C520 505 480 505 455 525C380 590 260 560 268 430Z', '#0f8a83') + path('M725 440L830 400L800 500Z', '#0f8a83')
    + eyes(500, 476, 110, 42, -8, 2)
    + ell(500, 610, 68, 48, BROWN) + ell(478, 592, 22, 11, '#8a5a48', -20)
    + line('M500 655V690M425 690Q460 725 500 690Q540 725 575 690', BROWN, 18)
    + path('M510 712H570C575 790 510 800 510 712Z', '#f0617a')
    + rect(0, 800, 1000, 200, '#c65a5a') + rect(0, 800, 1000, 34, '#e07a70')
    + [[0, 880], [230, 880], [460, 880], [690, 880], [920, 880], [115, 955], [345, 955], [575, 955], [805, 955]].map(([x, y]) => rect(x, y - 30, 190, 48, '#b0444c', 8)).join('')
    + both(rect(285, 755, 130, 105, '#fff0d8', 52) + line('M328 825V850M372 825V850', '#b96d35', 14)));
}

const hero = (id, name, tags, ink, paper, accent, caption, price, art) => ({
  id: 'hero-' + id, name, cat: 'heroes', tags: ['superhero', 'hero', 'super', ...tags.split(' ')], ink, paper, accent, caption, price, svg: art
});

export default [
  hero('chai', 'Captain Chai', 'chai tea kettle cape teal', '#0c3f4a', '#fff6dc', '#ffc845', 'brew justice', '₹10', chai()),
  hero('jugaad', 'Jugaad Didi', 'jugaad woman tools spanner fixer yellow', PLUM, '#fffdf6', '#ffbf2e', 'sab fix hoga', '₹25', jugaad()),
  hero('mango', 'Mango Man', 'mango aam fruit summer mask yellow', NAVY, '#fff6dc', '#ffb01f', 'full aam power', '₹15', mango()),
  hero('cooker', 'Seeti Singh', 'pressure cooker seeti whistle kitchen angry red', NAVY, '#fde9ef', '#ffc62b', 'teen seeti!', '₹12', cooker()),
  hero('monsoon', 'Monsoon Girl', 'monsoon barish rain umbrella chhatri girl purple', '#2b1d5e', '#e6f0fa', '#ffc62b', 'rain? bring it', '₹20', monsoon()),
  hero('meter', 'Meter Toofan', 'auto driver rickshaw speed goggles fast green', NAVY, '#e4f3e1', '#ffc62b', 'no extra charge', '₹30', meter()),
  hero('kite', 'Patang Pilot', 'kite patang rider flying uttarayan sky blue', NAVY, '#e6f0fa', '#ffc62b', 'lapet!', '₹14', kite()),
  hero('lassi', 'Lassi Lad', 'lassi drink punjabi moustache foam pink', NAVY, '#fde9ef', '#ff7bac', 'malai power', '₹35', lassi()),
  hero('traffic', 'Traffic Tai', 'traffic police tai stop whistle glove yellow', NAVY, '#fff6dc', '#ffc62b', 'ruko zara', '₹50', traffic()),
  hero('nap', 'Nap Nawab', 'nap sleep neend pyjama pillow lazy pink', '#2f1b66', '#fde9ef', '#e83e7b', '5 minute more', '₹5', nap()),
  hero('signal', 'Full Bars Bhai', 'wifi signal router network uncle tech orange', NAVY, '#fff6dc', '#ffc62b', 'password? nahi', '₹99', signal()),
  hero('pigeon', 'Kabootar Kaki', 'pigeon kabootar bird aunty lady mint', '#4a1838', '#e4f3e1', '#ffc62b', 'gutar goo squad', '₹11', pigeon()),
  hero('gulal', 'Gulal Guy', 'spice holi colour powder masala punch rang', NAVY, '#fff6dc', '#e83e7b', 'bura na mano', '₹21', gulal()),
  hero('ladoo', 'Ladoo Launcher', 'ladoo sweet mithai throw festival blue', NAVY, '#fff6dc', '#ffab1f', 'muh meetha karo', '₹16', ladoo()),
  hero('keeper', 'Gully Keeper', 'goalkeeper football gully cricket sports catch sky', NAVY, '#e6f0fa', '#e8590c', 'ball nahi jaegi', '₹18', keeper()),
  hero('bookworm', 'Kitaab Keeda', 'bookworm books kitaab study glasses reader maroon', '#5a1434', '#fde9ef', '#ffc62b', 'one more page', '₹45', bookworm()),
  hero('cactus', 'Cactus Kid', 'cactus kid desert plant kaanta spiky peach green', '#0e4a32', '#e4f3e1', '#ffc62b', 'no hugs pls', '₹9', cactus()),
  hero('disco', 'Disco Dadi', 'disco dadi grandma dance naani shades purple', PLUM, '#fde9ef', '#ffc62b', 'dadi is on', '₹70', disco()),
  hero('cloud', 'Cloud Captain', 'cloud badal pilot aviator flying sky blue', NAVY, '#e6f0fa', '#ffc62b', 'head in clouds', '₹22', cloudcap()),
  hero('mirchi', 'Mirchi Master', 'mirchi chilli spicy teekha fire red teal', '#5c1020', '#fff6dc', '#ff8c1a', 'extra teekha', '₹8', mirchi()),
  hero('billi', 'Super Billi', 'cat billi kitty goggles cape pink orange', NAVY, '#fde9ef', '#ffc62b', 'saved. maybe.', '₹40', billi()),
  hero('sheru', 'Gully Sheru', 'dog kutta indie street sheru bandana yellow', BROWN, '#fff6dc', '#ffc62b', 'good boy duty', '₹51', sheru())
];
