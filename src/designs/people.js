// 24 invented people, drawn as geometric poster portraits.
import { svg, rect, circ, ell, path, line, g, both, times, ring, clip, flat, rays, halo, dots, stripes } from './kit.js';

/* ---------- features ---------- */
// An open eye: cream almond, round iris, heavy upper lid. look shifts the iris.
const eye = (x, y, w, lid, look = 0, iris = '#2c1a33') => {
  const h = w * .36;
  return path(`M${x - w} ${y}Q${x} ${y - h * 1.9} ${x + w} ${y}Q${x} ${y + h * 1.5} ${x - w} ${y}Z`, '#fff6e6')
    + circ(x + look, y - 2, h * .84, iris) + circ(x + look - h * .28, y - h * .36, h * .24, '#fff6e6')
    + line(`M${x - w - 4} ${y}Q${x} ${y - h * 2} ${x + w + 4} ${y}`, lid, 15);
};
// A shut eye. up=true gives the happy arch.
const shut = (x, y, w, c, up, k = 17) => line(`M${x - w} ${y}Q${x} ${y + (up ? -w * .9 : w * .9)} ${x + w} ${y}`, c, k);
// Front-facing lips centred on x,y.
const lips = (x, y, w, c, d) => path(`M${x - w} ${y}Q${x - w * .45} ${y - w * .48} ${x} ${y - w * .22}Q${x + w * .45} ${y - w * .48} ${x + w} ${y}Q${x} ${y + w * .14} ${x - w} ${y}Z`, d)
  + path(`M${x - w} ${y}Q${x} ${y + w * .14} ${x + w} ${y}Q${x} ${y + w * .86} ${x - w} ${y}Z`, c);
// A big open smile with a row of teeth.
const grin = (id, x, y, w, c, tongue = '#e8687a') => {
  const d = `M${x - w} ${y}Q${x} ${y + w * .2} ${x + w} ${y}Q${x + w * .7} ${y + w * 1.05} ${x} ${y + w * 1.05}Q${x - w * .7} ${y + w * 1.05} ${x - w} ${y}Z`;
  return path(d, c) + clip(id, d, rect(x - w, y - 10, w * 2, w * .42, '#fff3dc') + ell(x, y + w * 1.05, w * .55, w * .36, tongue));
};
// A soft front nose: just the shadow side and the base.
const nose = (x, y, h, c) => path(`M${x + 6} ${y - h}Q${x + 14} ${y - h * .45} ${x + 36} ${y - 10}Q${x + 34} ${y + 16} ${x} ${y + 14}Q${x - 18} ${y + 14} ${x - 30} ${y + 4}Q${x} ${y - 2} ${x + 8} ${y - 8}Z`, c);
const blush = (x, y, c, rx = 34) => ell(x, y, rx, rx * .56, c);

/* ---------- bodies and heads ---------- */
const neck = (skin, shade, x = 500, w = 72, top = 620, bot = 850) => path(`M${x - w} ${top}H${x + w}V${bot - 40}Q${x} ${bot + 20} ${x - w} ${bot - 40}Z`, skin) + path(`M${x - w} ${top}H${x + w}V${top + 110}Q${x} ${top + 150} ${x - w} ${top + 70}Z`, shade);
// Shoulders that run off the bottom edge, with a darker right side and a lit left shoulder.
const torso = (id, c, dark, light, extra = '', y = 790) => {
  const d = `M130 1100L140 1000Q150 ${y + 40} 390 ${y}Q500 ${y + 45} 610 ${y}Q850 ${y + 40} 870 1000L880 1100Z`;
  return path(d, c) + clip(id, d, path(`M640 ${y - 20}Q730 ${y + 110} 690 1100H900V${y - 20}Z`, dark) + path(`M130 1100L140 1000Q160 ${y + 60} 360 ${y + 14}Q250 ${y + 90} 220 1100Z`, light) + extra);
};
// A head with a lower-right shadow plane and upper-left light.
const head = (id, d, skin, shade, light, side, extra = '') => path(d, skin)
  + clip(id, d, path(side, shade) + (light ? ell(400, 350, 80, 56, light, -30) : '') + extra);

// Front face: oval with a soft chin.
const FRONT = 'M335 440C335 320 405 265 500 265S665 320 665 440C665 590 590 720 500 720S335 590 335 440Z';
const FSIDE = 'M625 250C640 420 660 610 500 725L700 760V250Z';
const ears = (skin, shade, x = 332, y = 480) => both(ell(x, y, 38, 52, skin) + ell(x + 2, y + 4, 17, 28, shade));
// Three-quarter face turned to the viewer's right.
const TQ = 'M322 440C322 320 405 258 505 260C610 262 672 330 668 425C667 465 690 492 683 525C672 560 668 610 640 655C610 705 570 728 525 722C460 712 385 665 350 585C330 540 322 495 322 440Z';
const TQSIDE = 'M662 250C630 340 668 420 640 520C625 620 600 690 500 735L720 750V250Z';
const tqNose = c => path('M556 432Q574 500 622 545Q628 570 592 572Q566 582 548 562Q582 560 592 546Q564 505 556 432Z', c);
// Profile facing right: forehead, nose, lips, chin, neck in one line.
const PRO = 'M470 258C580 255 648 325 652 410Q654 432 648 448L722 540Q734 562 706 568L668 572Q668 588 682 600Q686 610 664 618Q680 632 672 646Q664 656 652 660Q668 708 620 722Q575 730 528 712L522 760Q522 830 550 880H340Q380 780 372 668C310 620 292 530 296 450C302 335 370 262 470 258Z';
const PSIDE = 'M290 600Q430 660 540 690Q600 705 670 690L660 740L560 735L570 890H330Z';
const proLips = c => path('M668 572Q668 588 682 600Q686 610 664 618Q645 612 630 614Q650 600 668 572Z', c) + path('M630 614Q648 616 664 618Q680 632 672 646Q662 656 648 650Q632 636 630 614Z', c);
const proEar = (skin, shade, x = 440, y = 500) => ell(x, y, 40, 56, shade, -8) + ell(x + 4, y + 2, 25, 40, skin, -8) + ell(x + 8, y + 10, 12, 22, shade, -8);

const hoop = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="18"/>`;
const bloom = (x, y, r, c, m) => ring(6, a => `<circle cx="${x}" cy="${y - r * .62}" r="${r * .48}" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`) + circ(x, y, r * .42, m);
const leaf = (x, y, s, rot, c) => g(path('M0 0Q30-48 96 0Q30 48 0 0Z', c), `translate(${x} ${y}) rotate(${rot}) scale(${s})`);
const star = (x, y, r, c) => path(`M${x} ${y - r}Q${x + r * .2} ${y - r * .2} ${x + r} ${y}Q${x + r * .2} ${y + r * .2} ${x} ${y + r}Q${x - r * .2} ${y + r * .2} ${x - r} ${y}Q${x - r * .2} ${y - r * .2} ${x} ${y - r}Z`, c);

/* ---------- the 24 ---------- */
function shadesAunty() {
  const id = 'people-shades-aunty', K = '#3a1838', skin = '#c9825a', sh = '#a86343', lt = '#dc9b72';
  const lens = 'M496 440Q560 400 700 372Q722 430 690 500Q650 552 576 540Q506 525 496 440Z';
  return svg(rays('#17a6a0', '#2bbab0')
    + circ(470, 222, 112, K) + ell(432, 190, 52, 30, '#6b3562', -30) + hoop(470, 312, 62, '#ffc62b')
    + torso(id + 't', '#ff5d8f', '#d93a70', '#ff8fb1', times(14, i => circ(150 + (i % 7) * 115 + (i > 6 ? 55 : 0), i > 6 ? 950 : 870, 22, '#ffc62b')))
    + g(neck(skin, sh) + path('M305 520C270 330 370 250 500 250S735 330 695 520L660 610H340Z', K)
      + ears(skin, sh, 338, 500) + head(id + 'h', FRONT, skin, sh, lt, FSIDE)
      + path('M325 440C320 300 410 258 510 262C610 266 678 330 674 440C640 380 600 345 555 335C500 400 420 420 325 440Z', K)
      + line('M360 370Q420 300 520 292', '#6b3562', 20)
      + nose(500, 572, 74, sh) + lips(500, 636, 68, '#e2293f', '#a81c35') + circ(590, 600, 10, K)
      + both(path(lens, '#ffc62b') + g(path(lens, '#2b2459'), 'translate(600 462) scale(.8) translate(-600 -462)') + line('M540 462L588 424', '#8c7fe0', 18))
      + both(line('M340 500V540', '#ffc62b', 14) + circ(340, 572, 32, '#ffc62b') + circ(332, 562, 10, '#fff1a8'))
      + line('M488 444Q500 428 512 444', '#ffc62b', 16), 'rotate(-7 500 560)'));
}

function mooch() {
  const id = 'people-mooch', K = '#2e1c2b', skin = '#b06a45', sh = '#8f4f33', lt = '#c4815a';
  const stache = 'M500 590C460 560 400 565 370 610C340 650 290 650 270 610C255 580 270 540 305 540C285 560 290 598 318 598C345 598 345 540 405 522C450 510 485 525 500 545Z';
  return svg(halo('#f2b01e', '#ffc93c', '#ffd85e', 430)
    + torso(id + 't', '#1f6f8b', '#155266', '#2f8aa8', line('M500 830V1000', '#155266', 16) + circ(530, 900, 16, '#ffd85e') + circ(530, 965, 16, '#ffd85e'))
    + path('M390 800L500 862L610 800L585 772L500 815L415 772Z', '#fff1d6') + neck(skin, sh, 500, 82, 620, 815)
    + both(circ(340, 420, 52, K) + circ(330, 470, 40, K) + circ(362, 378, 36, K)) + ears(skin, sh, 334, 490) + head(id + 'h', FRONT, skin, sh, lt, FSIDE)
    + both(path('M336 450C325 390 345 350 385 325Q372 375 392 395Q360 410 362 470Z', K) + line('M350 395Q355 370 370 352', '#8a7d8c', 14))
    + line('M430 292Q500 275 570 292', lt, 20)
    + both(path('M372 402Q420 355 475 390Q478 408 465 412Q420 392 378 418Q366 415 372 402Z', K))
    + shut(422, 452, 36, K, true) + shut(578, 452, 36, K, true)
    + nose(500, 545, 100, sh) + ell(500, 672, 44, 20, '#8c3440')
    + both(path(stache, K)) + both(line('M478 548Q430 535 390 560', '#6a4a62', 14))
    + both(blush(385, 510, '#c9654f')));
}

function curls() {
  const id = 'people-curls', K = '#3b1d4a', skin = '#8a4a32', sh = '#6c3524', lt = '#a15e42';
  const puffs = [[350, 320, 100], [450, 235, 110], [575, 240, 105], [670, 330, 100], [705, 450, 88], [300, 440, 98], [285, 565, 88], [330, 660, 74], [690, 560, 70], [500, 330, 130]];
  return svg(dots('#ee4d8b', '#f56ea2', 125, 20)
    + puffs.map(([x, y, r]) => circ(x, y, r, K)).join('')
    + torso(id + 't', '#ffc62b', '#e59a12', '#ffdb6b')
    + neck(skin, sh, 490, 66)
    + head(id + 'h', TQ, skin, sh, lt, TQSIDE)
    + [[370, 312, 66], [452, 280, 70], [540, 274, 64], [622, 305, 58], [334, 390, 52], [668, 370, 42]].map(([x, y, r]) => circ(x, y, r, K)).join('')
    + [[380, 260], [470, 215], [590, 225], [300, 410], [290, 540], [670, 310]].map(([x, y]) => line(`M${x - 28} ${y + 12}Q${x} ${y - 30} ${x + 30} ${y}`, '#7a478f', 18)).join('')
    + line('M402 418Q450 390 505 414M578 412Q615 392 655 412', K, 18)
    + eye(452, 466, 44, K, 10) + eye(618, 462, 33, K, 8)
    + tqNose(sh) + lips(550, 632, 60, '#d6336c', '#97214d') + blush(420, 560, '#b4533f') + blush(648, 548, '#b4533f', 22)
    + ell(345, 500, 30, 46, skin) + hoop(345, 600, 62, '#ffc62b') + line('M300 575Q305 555 322 545', '#fff1a8', 14));
}

function mohawk() {
  const id = 'people-mohawk', K = '#241a45', skin = '#e9a877', sh = '#cc8456', lt = '#f6c093';
  const spikes = [[330, 420, -78, 150], [350, 340, -52, 195], [405, 285, -28, 230], [475, 260, -5, 240], [550, 265, 18, 215], [610, 305, 40, 165]];
  return svg(stripes('#e8503a', '#ef6a4c', 100, -35)
    + g(spikes.map(([x, y, a, h]) => g(path(`M-55 30Q-30 ${-h * .6} 10 ${-h}Q40 ${-h * .5} 55 30Z`, '#19c3b2') + path(`M10 ${-h}Q40 ${-h * .5} 55 30L8 30Z`, '#0f8f8c'), `translate(${x} ${y}) rotate(${a})`)).join('')
      + head(id + 'h', PRO, skin, sh, lt, PSIDE, path('M290 560C290 380 360 270 500 262Q440 320 420 420Q390 450 392 540Q380 610 372 668Z', '#c98a6c'))
      + path('M330 400C345 300 420 250 500 256C580 262 620 295 632 330Q540 300 470 320Q390 345 330 400Z', '#0f8f8c')
      + torso(id + 't', '#2f2a6b', '#201c4d', '#463f94', line('M470 850L455 975M545 850L556 960', '#19c3b2', 16), 820)
      + proEar(skin, sh, 438, 505)
      + line('M560 416Q610 396 652 420', K, 20) + eye(598, 462, 34, K, 12)
      + proLips('#b5524a') + blush(585, 560, '#dd8566', 30)
      + circ(446, 556, 17, '#ffd23f') + hoop(440, 590, 24, '#ffd23f') + circ(690, 556, 10, '#ffd23f'), 'translate(-4 14)'));
}

function nani() {
  const id = 'people-nani', K = '#43244f', skin = '#d99a6c', sh = '#b87a50', lt = '#eab184', silver = '#d9d6e8', sd = '#aaa5c8';
  const glass = (x, y, r) => circ(x, y, r, '#f7e9d8') + `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="#e2293f" stroke-width="20"/>`;
  return svg(halo('#6a3db3', '#7d4cc4', '#9260d2', 440)
    + circ(345, 268, 105, silver) + line('M285 270Q300 200 375 205Q420 235 390 285Q350 315 325 270Q340 240 370 258', sd, 18)
    + line('M250 215L440 330', '#ffc62b', 20) + circ(250, 215, 24, '#19c3b2')
    + torso(id + 't', '#0f8a83', '#096760', '#20a89c')
    + neck(skin, sh, 490, 66)
    + path('M290 470C270 290 400 232 505 236C630 240 705 330 690 450L650 380L360 400L345 590Z', silver)
    + head(id + 'h', TQ, skin, sh, lt, TQSIDE)
    + path('M312 500C295 320 400 250 505 252C615 254 682 320 678 420C640 355 590 325 540 312C500 370 420 385 372 420Q345 455 345 540Z', silver)
    + line('M540 270Q480 340 370 378M560 290Q620 320 650 360', sd, 14)
    + glass(452, 472, 70) + glass(618, 466, 54) + line('M522 462Q544 444 564 460M382 468L342 480', '#e2293f', 16)
    + shut(452, 478, 32, K, true) + shut(618, 472, 24, K, true)
    + tqNose(sh) + grin(id + 'g', 540, 610, 56, '#8e2c45')
    + blush(405, 578, '#e2806a') + blush(650, 560, '#e2806a', 22) + line('M655 612Q668 625 665 642', sh, 14)
    + ell(345, 525, 28, 42, skin) + circ(345, 578, 22, '#ffc62b')
    // saree edge over one shoulder
    + path('M180 1000Q250 830 405 790L470 815Q340 880 330 1000Z', '#ffc62b') + line('M215 1000Q275 860 420 800', '#e2293f', 18));
}

function nana() {
  const id = 'people-nana', K = '#3b2416', skin = '#c4855c', sh = '#a3663f', lt = '#d89c72', white = '#f4efe4', wd = '#cfc6b8';
  const brow = 'M492 372C455 290 380 290 330 322C290 345 250 340 222 318C228 380 262 408 300 400C300 425 330 440 350 420C385 440 420 418 430 405C460 415 492 400 492 372Z';
  const face = 'M190 390C200 150 340 90 500 90S800 150 810 390V640C810 850 660 940 500 940S190 850 190 640Z';
  return svg(flat('#2f9e5b')
    + both(ell(188, 530, 66, 104, skin) + ell(194, 535, 30, 58, sh))
    + head(id + 'h', face, skin, sh, '', 'M720 80C760 400 800 800 480 950L900 960V80Z', ell(380, 190, 120, 60, lt, -18))
    + both(path('M192 470C130 420 130 330 190 300C180 340 200 350 220 340C205 390 215 450 232 500Z', white))
    + line('M390 235Q500 210 610 235', sh, 16)
    + eye(372, 472, 62, K, 14) + eye(628, 472, 62, K, 14)
    + both(path(brow, white) + line('M300 360Q380 330 460 372', wd, 16))
    + nose(500, 640, 175, sh)
    + both(path('M500 660C440 650 370 690 330 750C380 745 390 760 440 735C460 750 495 730 500 712Z', white) + line('M490 688Q440 690 395 728', wd, 14))
    + line('M440 790Q500 825 570 780', '#8e3a34', 22) + both(blush(290, 620, '#c96a52', 52)));
}

function dj() {
  const id = 'people-dj', K = '#1d1f4e', skin = '#22b8ad', sh = '#14908f', lt = '#55d4c4';
  return svg(flat('#ff6f5e') + times(4, i => hoop(500, 500, 330 + i * 80, '#ff8a70'))
    + g(torso(id + 't', '#2b2f7a', '#1d1f55', '#454aa6', path('M360 790Q500 900 640 790L600 770Q500 840 400 770Z', '#ffd23f'))
      + neck(skin, sh, 490, 70)
      + head(id + 'h', TQ, skin, sh, lt, TQSIDE)
      + path('M325 470C290 290 410 225 530 235C640 245 700 320 675 400Q600 350 500 345Q420 355 390 420L355 520Z', K)
      + path('M420 260Q520 150 680 235Q620 235 600 260Q690 260 700 320Q600 275 500 290Z', K)
      + line('M405 418Q455 395 505 418M578 414Q615 398 652 416', K, 18)
      + shut(455, 468, 42, K, false) + shut(618, 462, 30, K, false)
      + tqNose(sh) + ell(548, 640, 32, 40, K) + ell(548, 654, 20, 18, '#ff6f9c')
      + blush(425, 560, '#1fa0a4') + line('M370 450C330 200 610 150 672 300', '#ffd23f', 46)
      + ell(372, 515, 74, 100, '#ffd23f', -8) + ell(380, 515, 44, 68, '#e8502f', -8) + ell(366, 500, 16, 28, '#ff8a70', -8)
      + ell(682, 460, 26, 62, '#ffd23f', -8), 'rotate(9 500 620)')
    + [[760, 420], [210, 380]].map(([x, y]) => line(`M${x} ${y + 100}V${y}L${x + 70} ${y - 18}V${y + 80}`, '#fff1d6', 18) + ell(x - 20, y + 104, 30, 23, '#fff1d6', -20) + ell(x + 50, y + 84, 30, 23, '#fff1d6', -20)).join(''));
}

function beanie() {
  const id = 'people-beanie', K = '#2b2150', skin = '#f0b48a', sh = '#d48f66', lt = '#fac9a2';
  const cap = 'M305 420C280 230 390 150 520 160C650 170 720 270 700 420Z';
  return svg(flat('#6ec6f0') + path('M0 760L1000 620V1000H0Z', '#4aaede') + path('M0 880L1000 760V1000H0Z', '#3a93c8')
    + g(torso(id + 't', '#ff7a2f', '#de5a16', '#ff9c58', line('M440 830L425 960M560 830L575 960', '#fff1d6', 18))
      + path('M330 780Q500 900 670 780Q660 730 500 740Q340 730 330 780Z', '#de5a16')
      + neck(skin, sh, 500, 62, 620, 805)
      + path('M320 420Q290 560 330 640L380 520ZM680 420Q712 540 672 620L630 500Z', '#8c3b2a')
      + ears(skin, sh, 334, 500) + head(id + 'h', FRONT, skin, sh, lt, FSIDE)
      + path('M325 405H675L660 450Q600 440 570 390Q500 480 340 470Z', '#8c3b2a')
      + eye(575, 492, 40, K, -8) + shut(420, 494, 40, K, true)
      + line('M540 440Q580 418 620 440', K, 18)
      + nose(500, 572, 66, sh)
      + path('M430 630Q520 660 580 615Q575 685 510 690Q450 685 430 630Z', '#8e2c45') + ell(548, 685, 40, 44, '#ff6f8c', -20) + line('M545 668L556 705', '#d94a6c', 14)
      + times(3, i => circ(390 + i * 25, 565 + (i % 2) * 22, 9, '#c0704a')) + times(3, i => circ(560 + i * 25, 565 + (i % 2) * 22, 9, '#c0704a'))
      + g(rect(458, 522, 96, 34, '#ff8fb1', 16) + rect(492, 522, 28, 34, '#ffc2da'), 'rotate(-8 506 539)')
      + path(cap, '#8448c9') + clip(id + 'c', cap, ell(690, 300, 110, 240, '#6630a8') + times(7, i => line(`M${330 + i * 58} 150Q${345 + i * 60} 300 ${320 + i * 62} 440`, '#9b63dc', 16)))
      + rect(296, 362, 412, 84, '#ffd23f', 36) + times(9, i => line(`M${332 + i * 42} 378V430`, '#e5ab1c', 14))
      + circ(545, 160, 62, '#ffd23f') + circ(528, 142, 22, '#ffe78a'), 'rotate(-10 500 600)'));
}

function flowerCrown() {
  const id = 'people-flower-crown', K = '#4a1f3d', skin = '#b9714c', sh = '#985535', lt = '#cd8a62';
  return svg(halo('#ffb08a', '#ffc2a0', '#ffd3b4', 450)
    + path('M470 240C280 240 220 420 260 580C290 700 200 780 180 900C300 960 420 900 450 780C480 640 520 520 620 420C660 310 580 240 470 240Z', K)
    + line('M300 420Q260 600 320 690Q330 780 250 860', '#74385f', 22)
    + head(id + 'h', PRO, skin, sh, lt, PSIDE)
    + path('M298 500C285 330 370 250 480 254C575 258 635 300 648 370Q560 345 500 390Q450 430 430 530Q390 600 340 620Z', K)
    + line('M330 460Q350 340 470 290', '#74385f', 20)
      + torso(id + 't', '#1f8f7a', '#136b5b', '#2bab92', '', 835)
    + proEar(skin, sh, 452, 525)
    + line('M568 420Q612 408 650 424', K, 16) + shut(605, 468, 36, K, false) + line('M628 486L646 506M604 492L610 516', K, 14)
    + proLips('#d93a5c') + blush(575, 555, '#d4735c')
    + circ(452, 590, 22, '#ffd23f') + line('M452 610V660', '#ffd23f', 14) + circ(452, 678, 24, '#ffd23f')
    + [[300, 420, -200], [350, 315, -150], [470, 250, -110], [590, 265, -20], [640, 330, 40]].map(([x, y, r]) => leaf(x, y, 1.1, r, '#2f8f55')).join('')
    + bloom(325, 385, 70, '#fff1d6', '#ffb01f') + bloom(395, 285, 82, '#e83e7b', '#ffd23f') + bloom(508, 248, 90, '#ff7a2f', '#fff1a8') + bloom(618, 300, 68, '#8a54d1', '#ffd23f')
    );
}

function bucketHat() {
  const id = 'people-bucket-hat', K = '#1f2650', skin = '#e3a070', sh = '#c27e50', lt = '#f1b88c';
  const hat = 'M355 215Q500 170 645 215L690 370Q800 440 838 520Q500 450 162 520Q200 440 310 370Z';
  return svg(stripes('#8a54d1', '#9a66de', 80, 90)
    + torso(id + 't', '#19b58f', '#0f8f70', '#3ccfa8', rect(0, 900, 1000, 40, '#fff1d6') + rect(0, 965, 1000, 40, '#ffd23f'))
    + neck(skin, sh, 500, 70)
    + ears(skin, sh, 338, 530) + head(id + 'h', FRONT, skin, sh, lt, FSIDE, path('M300 350H700V500Q500 440 300 500Z', sh))
    + nose(500, 570, 62, sh) + grin(id + 'g', 500, 614, 92, '#7c2440') + both(blush(385, 590, '#e67a62', 38))
    + path(hat, '#ffc62b') + clip(id + 'c', hat, path('M590 170Q700 330 850 560L900 150Z', '#e59a12') + path('M370 230Q340 330 270 420L330 390Q380 310 400 225Z', '#ffdb6b') + line('M310 370Q500 320 690 370', '#e59a12', 22))
    + line('M178 515Q500 452 822 515', '#1f2650', 18)
    + bloom(410, 300, 45, '#e83e7b', '#fff1a8')
    + both(line('M352 500Q345 700 500 750', '#fff1d6', 14)) + circ(500, 752, 24, '#e83e7b') + line('M490 772L478 812M510 772L522 812', '#fff1d6', 14));
}

function braid() {
  const id = 'people-braid', K = '#1c1440', skin = '#d18a5e', sh = '#ad6a43', lt = '#e2a176';
  const links = [[330, 470], [298, 545], [285, 625], [295, 705], [325, 778], [372, 840], [432, 885], [500, 915]];
  return svg(flat('#2f3f9e') + circ(690, 560, 300, '#3d51b8') + times(8, i => star([140, 800, 880, 860, 130, 770, 210, 900][i], [420, 330, 480, 620, 560, 220, 330, 380][i], 22 + i % 3 * 8, '#ffd23f'))
    + g(head(id + 'h', PRO, skin, sh, lt, PSIDE)
      + path('M300 520C270 340 360 242 480 244C585 246 650 310 650 385Q540 330 480 390Q460 480 400 520Q380 600 330 610Z', K)
      + line('M625 340Q500 280 390 370M560 290Q430 260 345 420', '#4b3a82', 16)
      + links.map(([x, y], i) => ell(x - 22, y, 56 - i * 3, 40 - i * 2, K, 40 - i * 9) + ell(x + 24, y + 30, 52 - i * 3, 36 - i * 2, '#2e2260', -45 - i * 9)).join('')
      + rect(505, 892, 40, 60, '#ffd23f', 14) + path('M545 900L625 880L600 930L630 970L545 945Z', K)
      + torso(id + 't', '#e2317a', '#b51d5e', '#f65c9a', '', 835)
      + proEar(skin, sh, 450, 505) + circ(455, 565, 20, '#ffd23f') + path('M425 620Q455 560 485 620Q455 645 425 620Z', '#ffd23f')
      + line('M558 424Q608 390 660 418', K, 17) + eye(598, 462, 36, K, 12) + line('M566 458Q545 452 535 436', K, 15)
      + proLips('#c22a50') + circ(636, 396, 13, '#e2293f')
      + bloom(350, 385, 48, '#fff1d6', '#ffb01f') + bloom(318, 462, 38, '#fff1d6', '#ffb01f'), 'rotate(-6 500 700)'));
}

function flowerBeard() {
  const id = 'people-flower-beard', K = '#2d1a2e', skin = '#f2b98f', sh = '#d6946a', lt = '#fbcda8', b = '#7a3b2a', bl = '#9c5236';
  const beard = 'M335 470C300 560 250 620 290 700C270 780 350 820 380 830C390 900 470 935 500 935C530 935 610 900 620 830C650 820 730 780 710 700C750 620 700 560 665 470Q640 570 590 575Q540 545 500 570Q460 545 410 575Q360 570 335 470Z';
  return svg(flat('#a8e6c8') + ring(16, (a, i) => i % 2 ? '' : g(ell(500, 80, 52, 120, '#bff0d8'), `rotate(${a} 500 520)`))
    + torso(id + 't', '#3b4d9c', '#2a3873', '#5266bd', '', 830)
    + ears(skin, sh, 334, 455) + head(id + 'h', FRONT, skin, sh, lt, FSIDE)
    + path('M335 440C300 280 390 215 500 225C640 215 700 300 668 440Q650 330 590 320Q480 380 400 330Q345 350 335 440Z', b)
    + line('M390 290Q460 240 560 265', bl, 22)
    + line('M385 400Q425 372 470 396M530 396Q575 372 615 400', b, 24) + eye(428, 452, 38, K) + eye(572, 452, 38, K)
    + path(beard, b) + clip(id + 'b', beard, path('M600 500Q700 750 480 960L800 960V500Z', '#5e2b20') + line('M370 620Q330 700 400 760M420 800Q450 870 500 880', bl, 20))
    + nose(500, 535, 90, sh) + path('M500 570C470 550 400 565 370 625Q430 610 500 615Q570 610 630 625C600 565 530 550 500 570Z', bl)
    + ell(500, 645, 52, 24, '#d9596a')
    + leaf(330, 690, 1, 200, '#2f9e5b') + leaf(640, 640, 1, -40, '#2f9e5b') + leaf(470, 850, 1, 160, '#2f9e5b') + leaf(590, 810, .9, 20, '#2f9e5b')
    + bloom(365, 690, 66, '#ff5d8f', '#ffd23f') + bloom(605, 670, 58, '#ffd23f', '#e8590c') + bloom(505, 775, 74, '#fff1d6', '#ffb01f') + bloom(410, 830, 42, '#8a54d1', '#ffd23f') + bloom(620, 780, 44, '#ff7a2f', '#fff1a8') + bloom(670, 570, 32, '#59a8ff', '#fff1a8'));
}

function bubblegum() {
  const id = 'people-bubblegum', K = '#3a1a52', skin = '#c57a52', sh = '#a45d39', lt = '#d9926a', hair = '#5b2a86';
  return svg(flat('#f7bd1f') + rays('#f7bd1f', '#ffcf45', 24, 690, 600)
    + circ(225, 560, 120, hair) + circ(235, 530, 60, '#7a44a8') + circ(395, 225, 100, hair)
    + torso(id + 't', '#1fa9c9', '#127f9a', '#46c4de', times(6, i => rect(0, 820 + i * 55, 1000, 22, '#fff1d6')))
    + neck(skin, sh, 470, 66)
    + head(id + 'h', TQ, skin, sh, lt, TQSIDE)
    + path('M315 540C270 330 390 236 520 244C630 250 690 320 675 410Q600 390 560 320Q500 400 370 420Q360 500 315 540Z', hair)
    + line('M370 350Q430 275 540 282', '#7a44a8', 22)
    + ell(345, 355, 34, 56, '#19c3b2', 40) + ell(330, 505, 28, 42, skin) + circ(330, 558, 26, '#19c3b2')
    + line('M405 415Q450 385 505 405M578 405Q615 385 655 408', K, 18)
    + eye(452, 465, 42, K, 17) + eye(618, 462, 32, K, 13)
    + tqNose(sh) + blush(420, 565, '#e26a5c', 40)
    + circ(668, 660, 122, '#ff6fa8') + path('M730 560Q805 640 760 730Q700 800 610 750Q720 760 745 680Q760 620 730 560Z', '#e84a8c') + ell(625, 608, 36, 24, '#ffc2da', -40) + circ(668, 578, 10, '#ffc2da')
    + path('M528 628Q556 600 582 636Q570 678 536 668Q512 650 528 628Z', '#8e2c45'));
}

function paintArtist() {
  const id = 'people-paint-artist', K = '#2a1c3f', skin = '#eeb08a', sh = '#d08c66', lt = '#f8c7a6';
  const face = 'M250 470C250 270 370 170 520 170S780 280 775 470C775 690 650 860 515 865S250 690 250 470Z';
  const streak = 'M190 640Q300 560 420 540Q520 530 600 470Q690 420 800 400L810 470Q720 480 660 530Q560 610 450 610Q330 620 230 710Z';
  return svg(flat('#1fb6c1') + circ(850, 500, 150, '#43cbd2') + circ(120, 500, 110, '#43cbd2')
    + g(neck(skin, sh, 515, 110, 760, 1000) + ell(252, 530, 44, 68, skin) + ell(256, 534, 20, 38, sh) + circ(250, 615, 26, '#ffd23f')
      + head(id + 'h', face, skin, sh, lt, 'M720 170C740 500 720 760 500 870L850 900V170Z')
      + path('M245 520C190 270 340 110 530 120C700 125 815 260 782 480Q730 330 620 300Q560 390 370 400Q300 430 245 520Z', K)
      + line('M330 250Q430 165 570 180', '#4d3870', 26)
      + clip(id + 'f', face, path(streak, '#e83e7b') + line('M230 690Q340 580 470 590', '#ffd23f', 24))
      + line('M350 424Q405 398 462 420M575 418Q630 396 682 424', K, 22)
      + eye(408, 488, 56, K, -10) + eye(628, 488, 56, K, -10)
      + nose(520, 640, 120, sh) + lips(515, 732, 66, '#c2416b', '#8e2c50')
      + circ(682, 330, 34, '#ffd23f') + circ(712, 300, 14, '#ffd23f') + circ(330, 690, 18, '#59a8ff') + circ(365, 730, 12, '#59a8ff')
      // paint brush tucked behind the ear
      + g(rect(-12, -170, 24, 250, '#ff7a2f', 10) + rect(-18, 70, 36, 50, '#c9d3e8') + path('M-18 118Q-30 175 6 205Q30 165 18 118Z', '#59a8ff'), 'translate(268 420) rotate(34)'), 'rotate(8 500 520)'));
}

function headscarf() {
  const id = 'people-headscarf', K = '#4a1830', skin = '#9c5a3c', sh = '#7c4029', lt = '#b26f4d';
  const wrap = 'M300 455C250 270 350 190 455 215C450 110 620 90 640 190C720 170 760 270 690 330C720 380 710 440 678 470Q640 340 500 330Q370 330 330 470Z';
  const pat = c => times(7, i => times(6, j => path(`M${240 + i * 80 + j % 2 * 40} ${105 + j * 70}l36 40-36 40-36-40Z`, c)));
  return svg(flat('#e8503a') + circ(500, 470, 380, '#f2694b') + circ(500, 470, 300, '#ff8660')
    + torso(id + 't', '#ffc62b', '#e59a12', '#ffdb6b', times(6, i => line(`M${200 + i * 120} 1000L${250 + i * 120} 810`, '#0f8a83', 22)))
    + neck(skin, sh, 500, 66)
    + both(hoop(332, 590, 40, '#ffd23f'))
    + ears(skin, sh, 336, 505) + head(id + 'h', FRONT, skin, sh, lt, FSIDE)
    + path(wrap, '#0f8a83') + clip(id + 'w', wrap, pat('#ffc62b') + `<g opacity=".25">${path('M600 90Q760 250 660 500L800 500V90Z', K)}</g>`)
    + path('M318 440Q340 315 500 305Q660 315 682 440Q620 360 500 356Q380 360 318 440Z', '#e83e7b')
    + ell(540, 215, 62, 36, '#e83e7b', -30) + line('M470 250Q540 180 620 170', '#fff1d6', 16)
    + line('M385 428Q425 400 470 422M530 422Q575 400 615 428', K, 18)
    + eye(425, 472, 40, K) + eye(575, 472, 40, K) + line('M386 472L366 458M614 472L634 458', K, 14)
    + nose(500, 572, 80, sh) + circ(536, 572, 11, '#ffd23f') + lips(500, 640, 64, '#c92f5c', '#8a1c42') + both(blush(392, 560, '#b85440')));
}

function turban() {
  const id = 'people-turban', K = '#231a3d', skin = '#c68358', sh = '#a5653f', lt = '#da9b70';
  const top = 'M312 428C285 300 340 170 500 150C650 135 725 270 690 420Q600 330 540 325Q440 340 312 428Z';
  const beard = 'M352 530Q380 610 450 605Q530 575 600 590Q660 590 668 540C690 650 640 790 540 815C440 800 370 680 352 530Z';
  return svg(flat('#59b7ee') + path('M0 720Q250 620 500 720T1000 690V1000H0Z', '#3c9fd9')
    + torso(id + 't', '#2b2f6e', '#1d204e', '#41479b', path('M420 780L520 960L600 780L560 775L515 870L462 780Z', '#fff1d6'))
    + neck(skin, sh, 490, 76)
    + head(id + 'h', TQ, skin, sh, lt, TQSIDE)
    + path(beard, K) + line('M420 660Q450 730 520 770M600 640Q600 700 570 735', '#48396b', 16)
    + path(top, '#ff7a1f') + clip(id + 'c', top, path('M590 140Q710 250 660 440H760V140Z', '#de5a0c') + line('M300 400Q420 250 640 190', '#ffa04a', 34) + line('M330 440Q480 280 690 260', '#de5a0c', 24) + line('M300 330Q380 200 520 160', '#de5a0c', 22) + line('M520 330Q600 300 700 350', '#ffa04a', 30))
    + path('M470 325Q545 255 630 345Q540 318 470 325Z', '#e2293f')
    + line('M405 420Q452 396 505 416M578 414Q615 398 655 418', K, 20)
    + eye(452, 464, 40, K, 8) + eye(616, 460, 30, K, 6)
    + tqNose(sh)
    + path('M562 588C530 560 470 575 440 620Q420 645 395 625Q420 690 480 650Q530 630 562 618Q600 640 635 655Q675 670 682 625Q660 642 645 622C625 575 590 565 562 588Z', K)
    + line('M525 645Q560 662 600 648', '#b5524a', 18)
    + ell(345, 500, 30, 46, skin) + circ(345, 538, 13, '#ffd23f'));
}

function heartGlasses() {
  const id = 'people-heart-glasses', K = '#14405a', skin = '#f4bd9a', sh = '#d89572', lt = '#ffd2b4', hair = '#ff6fa8', hd = '#e04a8a';
  const heart = 'M418 560C330 505 300 450 312 420C325 375 390 370 418 418C446 370 511 375 524 420C536 450 506 505 418 560Z';
  const mini = (x, y, k, r) => g(path(heart, '#e2293f'), `translate(${x} ${y}) rotate(${r}) scale(${k}) translate(-418 -468)`);
  return svg(dots('#3fa34d', '#55b862', 110, 18)
    + torso(id + 't', '#fff1d6', '#e6cfa6', '#fffaf0', times(5, i => bloom(270 + i * 130, 920 + i % 2 * 30, 34, '#e2293f', '#ffd23f')))
    + g(path('M300 640Q220 650 170 590Q230 600 255 550C270 350 320 215 505 215C690 215 750 370 745 540Q750 640 840 660Q760 740 660 690L620 600H380Z', hair)
      + neck(skin, sh, 500, 62, 620, 815)
      + head(id + 'h', FRONT, skin, sh, lt, FSIDE)
      + path('M318 500C290 320 380 232 505 232S710 320 682 500Q660 400 610 340Q500 430 326 425Z', hair)
      + line('M360 340Q430 265 540 262M400 385Q500 360 570 295', hd, 18)
      + both(path(heart, '#e2293f') + g(path(heart, '#4a1c56'), 'translate(418 450) scale(.72) translate(-418 -450)') + line('M370 455L405 420', '#ff8fb1', 18))
      + line('M505 432Q500 420 495 432', '#e2293f', 18)
      + nose(500, 590, 50, sh)
      + path('M478 632Q505 612 522 634Q506 646 522 658Q505 684 478 664Q492 648 478 632Z', '#c92244')
      + both(blush(370, 600, '#f58f85', 36))
      + hoop(336, 590, 30, '#ffd23f'), 'rotate(-10 500 640)')
    + mini(610, 660, .2, 12) + mini(690, 630, .28, -10) + mini(770, 570, .38, 16)
    + star(730, 340, 40, '#ffd23f') + star(270, 350, 28, '#ffd23f'));
}

function vitiligo() {
  const id = 'people-vitiligo', K = '#2a1530', skin = '#7d452f', sh = '#633222', lt = '#935740', pale = '#f0c3a0';
  return svg(flat('#ffd23f') + path('M0 0H1000L0 1000Z', '#ffdf6e')
    + torso(id + 't', '#3a3fc4', '#282c92', '#5a60e0', path('M330 795L470 1000H530L670 795L620 780L500 960L380 780Z', '#e83e7b'))
    + path('M350 790L455 860L400 750ZM650 790L545 860L600 750Z', '#e83e7b')
    + neck(skin, sh, 500, 66, 620, 830) + path('M434 700Q490 735 470 800L434 790Z', pale)
    + ears(skin, sh, 336, 485) + head(id + 'h', FRONT, skin, sh, lt, FSIDE,
      path('M300 420Q380 390 440 420Q490 450 465 500Q445 540 395 520Q330 540 300 500Z', pale) + path('M470 640Q500 590 555 615Q600 600 610 650Q600 700 530 730L470 725Q440 690 470 640Z', pale) + path('M510 265Q540 320 500 360Q480 340 455 345Q430 300 450 260Z', pale))
    + path('M335 430C320 290 405 235 500 238C595 235 680 290 665 430Q645 330 560 320Q450 335 370 325Q345 360 335 430Z', K)
    + times(5, i => circ(362 + i * 68, 268 - [0, 28, 40, 28, 0][i], 52, K))
    + line('M430 228Q470 195 520 205', '#5a3566', 18)
    + line('M385 420Q425 398 470 418M530 418Q575 398 615 420', K, 18)
    + eye(424, 466, 42, K) + eye(576, 466, 42, K)
    + nose(500, 568, 78, sh) + lips(500, 634, 70, '#b9445c', '#832840')
    + both(circ(335, 548, 20, '#19c3b2') + path('M335 560L360 618H310Z', '#19c3b2')));
}

function astronaut() {
  const id = 'people-astronaut', K = '#241a4a', skin = '#a9653f', sh = '#8a4d2d', lt = '#bd7b52';
  const face = 'M375 460C375 370 430 335 500 335S625 370 625 460C625 560 570 650 500 650S375 560 375 460Z';
  return svg(flat('#2a1f5e') + times(16, i => star([360, 640, 120, 880, 90, 930, 150, 850, 480, 210, 790, 60, 560, 940, 420, 660][i], [110, 90, 400, 420, 620, 560, 500, 260, 60, 230, 160, 330, 140, 330, 180, 190][i], 14 + i % 3 * 9, i % 2 ? '#ffd23f' : '#ff8fb1'))
    + circ(860, 880, 120, '#ff7a3c') + ell(860, 880, 190, 40, '#ffb01f', -20)
    + torso(id + 't', '#e8e4f4', '#bcb4da', '#fbf9ff', rect(430, 860, 140, 100, '#3b4d9c', 18) + circ(465, 900, 18, '#e2293f') + circ(525, 900, 18, '#ffd23f') + rect(455, 930, 90, 16, '#19c3b2'), 770)
    + g(line('M690 250L745 165', '#bcb4da', 20) + circ(750, 155, 30, '#e2293f')
      + circ(500, 490, 285, '#e8e4f4') + path('M700 290A285 285 0 0 1 420 763Q760 700 700 290Z', '#bcb4da')
      + circ(500, 495, 218, '#1fa9c9') + circ(500, 495, 196, '#7fdbe8')
      + path('M340 610Q500 560 660 610Q600 695 500 693Q400 695 340 610Z', '#ff7a2f')
      + head(id + 'h', face, skin, sh, lt, 'M590 330Q620 500 500 655L680 660V330Z')
      + path('M373 470C360 360 430 320 500 322S645 365 628 470Q610 390 540 380Q480 430 373 470Z', K)
      + eye(443, 478, 34, K, 9, '#241a4a') + eye(557, 478, 34, K, 9, '#241a4a')
      + nose(500, 550, 52, sh) + grin(id + 'g', 500, 580, 50, '#7c2440') + both(blush(412, 548, '#cd6c52', 24))
      + line('M340 420Q370 330 450 300', '#e4fbff', 26) + circ(332, 462, 13, '#e4fbff')
      + both(rect(196, 445, 50, 100, '#e2293f', 24)), 'rotate(-6 500 500)'));
}

function chef() {
  const id = 'people-chef', K = '#3d1f1a', skin = '#dfa074', sh = '#be7e52', lt = '#eeb78c', w = '#fff6e6', wd = '#e5d3b8';
  const puff = 'M370 340C250 350 225 200 330 175C335 70 480 55 525 110C600 40 735 100 700 200C790 240 740 370 630 340Z';
  return svg(flat('#ff7f6e') + times(6, i => rect(i * 190, 0, 95, 1000, '#ff9180'))
    + g(path(puff, w) + clip(id + 'p', puff, ell(720, 290, 130, 150, wd) + line('M400 300Q390 220 420 190M590 300Q610 220 580 170', wd, 20))
      + rect(350, 318, 300, 80, w, 14) + rect(350, 368, 300, 30, wd)
      + torso(id + 't', w, wd, '#fffdf6', line('M500 830L440 1000', wd, 16) + times(3, i => circ(530, 865 + i * 55, 17, '#3d1f1a') + circ(615, 865 + i * 55, 17, '#3d1f1a')))
      + path('M395 780Q500 850 605 780L560 870L500 850L440 870Z', '#e2293f')
      + neck(skin, sh, 500, 76, 640, 815)
      + ears(skin, sh, 320, 525) + head(id + 'h', 'M325 395H675V530C675 650 590 730 500 730S325 650 325 530Z', skin, sh, '', FSIDE, ell(400, 440, 55, 30, lt, -20))
      + both(path('M325 395H365Q355 440 360 500L325 520Z', K))
      + line('M382 455Q425 425 470 450', K, 20) + line('M535 432Q575 400 620 430', K, 20)
      + shut(425, 500, 34, K, true) + eye(577, 490, 38, K, -6)
      + nose(500, 590, 74, sh) + grin(id + 'g', 505, 648, 66, '#8e2c45') + path('M500 612C470 595 420 610 395 645Q445 660 500 632Q555 660 605 645C580 610 530 595 500 612Z', K)
      + both(blush(380, 580, '#e4775f', 36)), 'rotate(6 500 600)')
    // wooden spoon
    + path('M690 830Q760 850 775 655L872 672Q890 930 760 960Q690 960 660 900Z', w) + path('M845 668L872 672Q890 930 760 960Q700 962 680 935Q830 920 845 668Z', wd) + line('M776 678L868 694', '#e2293f', 28)
    + g(rect(-18, -40, 36, 300, '#c8813f', 18) + ell(0, -90, 58, 82, '#c8813f') + ell(6, -86, 34, 54, '#a9621f') + ell(0, 120, 56, 44, skin), 'translate(808 560) rotate(18)'));
}

function turtleneck() {
  const id = 'people-turtleneck', K = '#2a1a4f', skin = '#f1b893', sh = '#d69370', lt = '#fccdaa';
  const neckline = 'M215 600Q500 520 785 600L760 840Q930 880 960 1000H40Q70 880 240 840Z';
  return svg(flat('#e86aa6') + circ(500, 420, 370, '#f083b8')
    + head(id + 'h', 'M270 420C270 240 370 150 500 150S730 240 730 420V700H270Z', skin, sh, lt, 'M660 140V700H780V140Z')
    + path('M262 470C200 180 390 80 540 95C720 100 820 260 740 480Q720 300 630 260Q520 400 262 470Z', '#e8702a')
    + line('M330 270Q430 150 600 160', '#f8933f', 30) + line('M300 380Q450 340 580 240', '#c4561a', 20)
    + line('M355 385Q405 355 465 378M535 370Q600 340 650 378', K, 22)
    + eye(405, 450, 56, K, 18) + eye(595, 450, 56, K, 18)
    + path(neckline, '#2f9e8f') + clip(id + 'n', neckline, path('M660 540Q720 750 650 1000H1000V540Z', '#1f7a70') + times(16, i => line(`M${60 + i * 62} 520V1000`, '#48b8a6', 16)))
    + path('M213 590Q500 515 787 590L780 665Q500 595 220 665Z', '#3fb3a2') + times(11, i => line(`M${252 + i * 50} ${[622, 602, 588, 578, 572, 569, 572, 578, 588, 602, 622][i]}v36`, '#1f7a70', 15))
    // two mitts holding the collar
    + both(ell(285, 660, 70, 58, skin, 20) + line('M258 638Q300 625 335 648M255 668Q295 660 332 682', sh, 14) + path('M205 690L320 725L250 860L140 800Z', '#2f9e8f') + line('M210 695L318 728', '#48b8a6', 30)));
}

function splitFace() {
  const id = 'people-split', K = '#2b1650', pink = '#ff5d93', orange = '#ff9d2e';
  const face = 'M250 430C250 250 360 150 500 150S750 250 750 430C750 670 630 850 500 850S250 670 250 430Z';
  return svg(rect(0, 0, 500, 1000, '#2b3aa8') + rect(500, 0, 500, 1000, '#15a5a0')
    + neck(pink, '#d93a70', 500, 105, 740, 1000) + rect(500, 850, 105, 150, orange)
    + both(ell(252, 500, 44, 72, pink)) + rect(690, 400, 110, 200, 'none') + ell(748, 500, 44, 72, orange) + both(circ(250, 590, 24, '#ffd23f'))
    + head(id + 'h', face, pink, '#e8447c', '', 'M290 640Q380 790 500 850L250 900V640Z', path('M500 100H800V900H500Z', orange) + path('M690 200C740 500 690 750 500 855L800 900V200Z', '#ee7d14') + ell(370, 260, 70, 44, '#ff85ae', -30))
    + path('M245 470C210 230 350 105 505 110C670 100 790 240 755 470Q720 300 620 270Q500 310 380 260Q280 320 245 470Z', K)
    + line('M320 250Q380 170 480 160', '#56399a', 26)
    + line('M335 385Q390 350 455 378', K, 24) + line('M545 378Q610 350 665 385', K, 24)
    + eye(395, 455, 58, K, 0) + shut(605, 455, 52, K, false, 20) + line('M570 485L556 510M605 495V522M640 485L654 510', K, 14)
    + path('M500 440Q515 560 562 600Q560 632 500 628Q450 632 440 605Q475 600 500 590Z', '#c22f68')
    + path('M405 710Q455 660 500 685V722Q450 722 405 710Z', '#7a1f5c') + path('M500 685Q545 660 595 710Q550 722 500 722Z', '#b5300f') + path('M405 710Q450 722 500 722V778Q440 775 405 710Z', '#a02878') + path('M500 722Q550 722 595 710Q560 775 500 778Z', '#e2451c')
    + circ(330, 580, 16, '#ffd23f') + circ(360, 620, 11, '#ffd23f') + circ(668, 570, 40, '#ffd23f'));
}

function laughing() {
  const id = 'people-laughing', K = '#35162e', skin = '#a2603e', sh = '#834727', lt = '#b87650';
  return svg(halo('#ffdcc0', '#ffb38a', '#ff9566', 460)
    + g(times(9, i => { const a = Math.PI * (1.02 + i * .12); return line(`M${500 + Math.cos(a) * 180} ${440 + Math.sin(a) * 180}Q${500 + Math.cos(a) * 290} ${440 + Math.sin(a) * 250} ${500 + Math.cos(a) * 250 - 40} ${600 + i % 2 * 60}`, K, 66); })
      + circ(500, 380, 190, K)
      + neck(skin, sh, 500, 70, 640, 850)
      + ears(skin, sh, 334, 490) + head(id + 'h', 'M335 440C335 320 405 265 500 265S665 320 665 440C665 620 600 760 500 760S335 620 335 440Z', skin, sh, lt, FSIDE)
      + path('M332 450C315 290 410 245 500 248S690 295 668 450Q640 350 560 325Q500 360 430 340Q360 360 332 450Z', K)
      + line('M385 320Q450 270 540 285', '#6a3560', 20)
      + line('M382 408Q425 375 470 400M530 400Q575 375 618 408', K, 18)
      + shut(425, 462, 44, K, true, 20) + shut(575, 462, 44, K, true, 20)
      + nose(500, 558, 70, sh) + grin(id + 'g', 500, 598, 108, '#6e1c38') + both(blush(378, 560, '#cf5f4c', 40))
      + both(circ(334, 556, 30, '#19c3b2') + circ(334, 610, 20, '#ffd23f')), 'rotate(-12 500 560)')
    + torso(id + 't', '#6a3db3', '#4e2a8c', '#8458cc', times(10, i => star(220 + i * 65, 880 + i % 2 * 60, 26, '#ffd23f')), 845)
    + line('M760 330L805 290M785 400L845 388M240 650L180 672', '#e2317a', 24));
}

function sleepy() {
  const id = 'people-sleepy', K = '#2b2140', skin = '#e6a87e', sh = '#c6855c', lt = '#f4bf98';
  const hair = 'M300 470C240 420 260 350 300 340C250 280 330 230 390 260C370 170 470 160 500 225C540 140 660 170 630 250C700 210 760 290 690 340C750 370 740 450 680 470Q660 360 560 350Q520 400 480 345Q440 420 420 350Q340 370 300 470Z';
  return svg(flat('#4b4fb0') + path('M790 190A110 110 0 1 0 900 350A90 90 0 1 1 790 190Z', '#ffd23f') + star(180, 420, 34, '#ffd23f') + star(870, 560, 24, '#ffd23f')
    + g(torso(id + 't', '#9bd6c4', '#70b7a4', '#bfeadc', times(8, i => circ(220 + i * 80, 900 + i % 2 * 50, 20, '#fff1d6')), 780)
      + neck(skin, sh, 500, 68)
      + ears(skin, sh, 334, 490) + head(id + 'h', FRONT, skin, sh, lt, FSIDE)
      + path(hair, K) + line('M350 320Q390 270 450 290M520 260Q580 215 620 240', '#554273', 20) + line('M500 200Q490 130 545 125', K, 20)
      + line('M380 425Q425 415 470 432M530 432Q575 415 620 425', K, 17)
      + both(ell(425, 482, 48, 34, sh)) + both(path('M380 472Q425 455 470 472Q455 505 425 505Q395 505 380 472Z', skin)) + shut(425, 476, 45, K, false) + shut(575, 476, 45, K, false)
      + nose(500, 572, 68, sh) + ell(505, 650, 34, 46, '#8e2c45') + ell(505, 672, 20, 18, '#e8687a') + both(blush(390, 572, '#e2826a'))
      // sleep bubble
      + circ(552, 588, 16, '#dff4ff') + circ(596, 600, 42, '#bfe8ff') + circ(582, 586, 12, '#fff6e6'), 'rotate(14 500 700)')
    // fist propping the cheek
    + path('M90 1100L285 700L420 750L300 1100Z', '#70b7a4') + line('M285 712L412 758', '#bfeadc', 34)
    + g(rect(-80, -82, 160, 160, skin, 70) + line('M-30-70Q-10-40-28-10M18-76Q40-46 22-14', sh, 14) + ell(52, 20, 30, 48, sh, 30), 'translate(372 686) rotate(22)')
    + line('M720 470h60l-60 60h60M800 380h44l-44 44h44', '#fff1d6', 16));
}

const P = (slug, name, tags, ink, paper, accent, caption, price, draw) =>
  ({ id: 'people-' + slug, name, cat: 'people', tags, ink, paper, accent, caption, price, svg: draw() });

export default [
  P('shades-aunty', 'Shades Aunty', ['aunty', 'sunglasses', 'bun', 'woman', 'stylish', 'swag', 'people', 'turquoise'], '#3a1838', '#e4f3e1', '#ffc62b', 'aunty knows', '₹21', shadesAunty),
  P('mooch', 'Mooch Uncle', ['uncle', 'moustache', 'mooch', 'man', 'smile', 'funny', 'people', 'yellow'], '#2e1c2b', '#fff6dc', '#ffc93c', 'mooch pe taav', '₹11', mooch),
  P('nana', 'Nana ji', ['grandfather', 'nana', 'dada', 'eyebrows', 'old', 'man', 'people', 'green'], '#3b2416', '#e4f3e1', '#2f9e5b', 'beta, idhar aao', '₹11', nana),
  P('curls', 'Curly Queen', ['girl', 'curly', 'hair', 'hoops', 'earrings', 'woman', 'people', 'pink'], '#3b1d4a', '#fde9ef', '#ffc62b', 'big hair day', '₹15', curls),
  P('mohawk', 'Mohawk Munda', ['boy', 'mohawk', 'punk', 'profile', 'hair', 'cool', 'people', 'red'], '#241a45', '#fffdf6', '#19c3b2', 'full attitude', '₹14', mohawk),
  P('nani', 'Nani ji', ['grandmother', 'nani', 'dadi', 'glasses', 'silver', 'bun', 'people', 'purple'], '#43244f', '#fff6dc', '#ffc62b', 'kuch khaya?', '₹11', nani),
  P('dj', 'DJ Neel', ['dj', 'headphones', 'music', 'party', 'teal', 'gaana', 'people', 'coral'], '#1d1f4e', '#e6f0fa', '#ffd23f', 'volume badhao', '₹25', dj),
  P('beanie', 'Skater Beanie', ['skater', 'beanie', 'wink', 'tongue', 'youth', 'cool', 'people', 'blue'], '#2b2150', '#e6f0fa', '#ffd23f', 'chill maar', '₹12', beanie),
  P('flower-crown', 'Phool Rani', ['flower', 'crown', 'woman', 'profile', 'phool', 'calm', 'people', 'peach'], '#4a1f3d', '#fde9ef', '#e83e7b', 'in full bloom', '₹21', flowerCrown),
  P('bucket-hat', 'Topi Star', ['bucket', 'hat', 'topi', 'grin', 'happy', 'summer', 'people', 'yellow'], '#1f2650', '#fff6dc', '#ffc62b', 'dhoop? what?', '₹12', bucketHat),
  P('braid', 'Lambi Choti', ['dancer', 'braid', 'choti', 'woman', 'profile', 'night', 'people', 'blue'], '#1c1440', '#e6f0fa', '#ffd23f', 'thumka loading', '₹18', braid),
  P('flower-beard', 'Garden Daadhi', ['beard', 'daadhi', 'flowers', 'man', 'garden', 'spring', 'people', 'mint'], '#2d1a2e', '#e4f3e1', '#ff5d8f', 'daadhi garden', '₹15', flowerBeard),
  P('bubblegum', 'Bubblegum', ['bubblegum', 'bubble', 'girl', 'gum', 'buns', 'funny', 'people', 'yellow'], '#3a1a52', '#fff6dc', '#ff6fa8', 'phatne wala hai', '₹9', bubblegum),
  P('paint-artist', 'Rang Master', ['artist', 'paint', 'painter', 'colour', 'brush', 'holi', 'people', 'turquoise'], '#2a1c3f', '#fffdf6', '#e83e7b', 'rang de mujhe', '₹19', paintArtist),
  P('headscarf', 'Scarf Diva', ['headscarf', 'scarf', 'woman', 'pattern', 'fashion', 'diva', 'people', 'red'], '#4a1830', '#fffdf6', '#ffc62b', 'serving looks', '₹21', headscarf),
  P('turban', 'Pagdi Paaji', ['turban', 'pagdi', 'paaji', 'man', 'beard', 'orange', 'people', 'blue'], '#231a3d', '#e6f0fa', '#ff7a1f', 'chardi kala', '₹21', turban),
  P('heart-glasses', 'Dil Chashma', ['heart', 'glasses', 'chashma', 'pink', 'hair', 'love', 'people', 'green'], '#14405a', '#fde9ef', '#ff6fa8', 'dil se dekho', '₹14', heartGlasses),
  P('vitiligo', 'Bright Jacket', ['vitiligo', 'jacket', 'fashion', 'confident', 'portrait', 'style', 'people', 'yellow'], '#2a1530', '#fff6dc', '#e83e7b', 'own your glow', '₹16', vitiligo),
  P('astronaut', 'Space Didi', ['astronaut', 'space', 'antariksh', 'helmet', 'stars', 'rocket', 'people', 'purple'], '#241a4a', '#e6f0fa', '#ff7a3c', 'chand pe chalo', '₹30', astronaut),
  P('chef', 'Masala Chef', ['chef', 'cook', 'khana', 'food', 'moustache', 'kitchen', 'people', 'coral'], '#3d1f1a', '#fff6dc', '#e2293f', 'swaad ka boss', '₹18', chef),
  P('turtleneck', 'Shy Turtle', ['shy', 'turtleneck', 'sweater', 'hiding', 'winter', 'eyes', 'people', 'pink'], '#2a1a4f', '#fde9ef', '#2f9e8f', 'thand lag rahi', '₹10', turtleneck),
  P('split', 'Do Rang', ['split', 'two tone', 'abstract', 'wink', 'art', 'pop', 'people', 'pink', 'orange'], '#2b1650', '#fffdf6', '#ffd23f', 'dono mood', '₹25', splitFace),
  P('laughing', 'Khilkhilahat', ['laughing', 'laugh', 'hasi', 'happy', 'braids', 'joy', 'people', 'peach'], '#35162e', '#fff6dc', '#19c3b2', 'hasi ruk gayi?', '₹11', laughing),
  P('sleepy', 'Neend Mode', ['sleepy', 'student', 'neend', 'messy', 'hair', 'yawn', 'exam', 'people', 'blue'], '#2b2140', '#e6f0fa', '#ffd23f', '5 min aur', '₹9', sleepy)
];
