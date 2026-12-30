import { f, svg, rect, circ, ell, path, line, g, both, times, ring, clip, flat, rays, halo, dots, stripes } from './kit.js';

// Shared face parts, so each snack still pulls its own expression
const eyeOpen = (x, y, r = 36, dx = 0, dy = 0) => circ(x, y, r, '#fff8ea') + circ(x + dx, y + dy, r * .55, '#2b1a2e') + circ(x + dx - r * .18, y + dy - r * .22, r * .18, '#fff8ea');
const shut = (x, y, c = '#2b1a2e', w = 40) => line(`M${x - w} ${y}Q${x} ${y + w * .8} ${x + w} ${y}`, c, 18);
const happy = (x, y, c = '#2b1a2e', w = 36) => line(`M${x - w} ${y}Q${x} ${y - w} ${x + w} ${y}`, c, 18);
const cheek = (x, y, c = '#ff6f7d', r = 30) => ell(x, y, r, r * .66, c);
const plate = (y, a, b, rx = 420) => ell(500, y + 22, rx, 80, b) + ell(500, y, rx, 74, a);

function samosa() {
  const d = 'M500 190C540 190 560 220 590 270L830 710C870 790 830 840 750 840H250C170 840 130 790 170 710L410 270C440 220 460 190 500 190Z';
  return svg(rays('#159a8c', '#1fac9c', 22, 500, 560) + plate(850, '#fff0d0', '#e8c48f')
    + path(d, '#f0a63c') + clip('food-samosa-c', d, path('M500 180L900 900H560Q760 700 500 180Z', '#d4822a') + ell(360, 450, 34, 150, '#ffc664', 29) + [[300, 720], [690, 740], [420, 780], [610, 330], [560, 790], [250, 800]].map(([x, y]) => circ(x, y, 17, '#c9761f')).join(''))
    + times(9, i => circ(235 + i * 66, 836, 34, '#e8952f'))
    + eyeOpen(420, 535, 52, 22, 8) + eyeOpen(580, 535, 52, 22, 8)
    + path('M366 528Q420 500 474 528V478Q420 455 366 478Z', '#f0a63c') + path('M526 528Q580 500 634 528V478Q580 455 526 478Z', '#e8962f')
    + line('M366 522Q420 506 474 522', '#5a2a12', 20) + line('M526 522Q580 506 634 522', '#5a2a12', 20)
    + line('M362 450L470 462M530 434Q590 396 642 430', '#5a2a12', 22)
    + line('M424 668Q520 710 596 636', '#5a2a12', 24) + line('M580 620L616 650', '#5a2a12', 18) + cheek(350, 630) + cheek(660, 610));
}

function jalebi() {
  // one unbroken squeeze of batter: a tight coil, then loops all the way round
  let d = 'M500 510';
  for (let i = 1; i <= 50; i++) { const a = i * .25, r = i * 2.3; d += `L${f(500 + Math.cos(a) * r)} ${f(510 + Math.sin(a) * r)}`; }
  for (let i = 0; i <= 200; i++) { const t = i / 200 * Math.PI * 2, u = t * 8 + 2.6; d += `L${f(500 + Math.cos(t) * 215 + Math.cos(u) * 80)} ${f(510 + Math.sin(t) * 215 + Math.sin(u) * 80)}`; }
  const tube = d;
  return svg(dots('#5b2a86', '#70399c', 125, 20) + circ(500, 510, 390, '#2f9e6e') + circ(500, 510, 350, '#3fb581')
    + g(line(tube, '#9c3f0c', 50), 'translate(14 20)') + line(tube, '#ff8a14', 50) + g(line(tube, '#ffc044', 15), 'translate(-7 -8)')
    + [[380, 300], [700, 430], [610, 720]].map(([x, y]) => path(`M${x} ${y - 46}Q${x + 12} ${y - 12} ${x + 46} ${y}Q${x + 12} ${y + 12} ${x} ${y + 46}Q${x - 12} ${y + 12} ${x - 46} ${y}Q${x - 12} ${y - 12} ${x} ${y - 46}Z`, '#fff6dc')).join('')
    + path('M790 700c30 44 44 66 44 88a44 44 0 0 1-88 0c0-22 14-44 44-88Z', '#ffb01f'));
}

function panipuri() {
  const drop = (a, r, s) => g(path('M0-52C20-18 38 4 38 24A38 38 0 0 1-38 24C-38 4-20-18 0-52Z', '#8ee8c0') + circ(-12, 14, 9, '#eafff5'), `translate(500 560) rotate(${a}) translate(0 ${-r}) scale(${s})`);
  const puri = 'M210 560C210 390 340 320 390 345L430 300L470 370L520 290L560 365L610 315L630 355C720 350 790 440 790 560C790 720 660 820 500 820S210 720 210 560Z';
  return svg(rays('#e8488a', '#f0609b', 24, 500, 560)
    + drop(-62, 390, 1) + drop(-30, 410, 1.3) + drop(2, 400, 1.55) + drop(34, 415, 1.15) + drop(64, 385, 1.3) + drop(100, 380, .9) + drop(-100, 375, .9)
    + path('M380 350C330 250 440 230 450 300C450 180 570 180 555 290C590 220 670 260 620 360Z', '#35c48a')
    + path(puri, '#eeb04a') + clip('food-panipuri-c', puri, path('M600 280H900V900H300Q760 760 600 280Z', '#d58d2c') + ell(310, 480, 40, 90, '#ffd075', 34) + [[300, 690], [700, 670], [560, 780], [420, 760], [720, 520]].map(([x, y]) => circ(x, y, 18, '#c97f22')).join(''))
    + ell(500, 366, 130, 36, '#8a4a18') + ell(500, 376, 100, 22, '#35c48a') + circ(450, 368, 22, '#f2d27a') + circ(540, 374, 18, '#d8433b')
    + eyeOpen(400, 540, 60, 0, 6) + eyeOpen(600, 540, 60, 0, 6) + line('M350 452Q390 426 440 448M560 448Q610 426 650 452', '#5a2a12', 20)
    + ell(500, 690, 60, 74, '#5a2a12') + ell(500, 722, 36, 30, '#ff6f7d') + cheek(315, 630) + cheek(685, 630));
}

function ladoo() {
  const ball = (x, y, r, id) => circ(x, y, r, '#f79a1e') + clip(id, `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0Z`, circ(x + r * .42, y + r * .46, r * 1.04, '#f79a1e') + path(`M${x + r} ${y - r}V${y + r}H${x - r}Q${x + r * .8} ${y + r * .7} ${x + r} ${y - r}Z`, '#dd7a0c') + ell(x - r * .42, y - r * .42, r * .3, r * .2, '#ffc04d', -40) + times(8, i => circ(f(x + Math.cos(i * 2.4) * r * (.2 + .08 * i)), f(y + Math.sin(i * 2.4) * r * (.2 + .08 * i)), 17, i % 3 ? '#ffb53a' : '#c96a08')) + rect(x - 8, y - r * .5, 26, 15, '#4f9a4a', 7));
  return svg(halo('#3b3a98', '#4c4bb0', '#5d5cc4', 450)
    + plate(820, '#d9e0f0', '#9aa6c8', 440)
    + ball(290, 730, 108, 'food-ladoo-a') + ball(710, 730, 108, 'food-ladoo-b') + ball(500, 740, 112, 'food-ladoo-c')
    + ball(395, 565, 108, 'food-ladoo-d') + ball(605, 565, 108, 'food-ladoo-e') + ball(500, 395, 112, 'food-ladoo-f')
    + path('M500 224C540 252 560 282 556 292Q500 306 444 292C440 282 460 252 500 224Z', '#e6edf7') + path('M500 224C540 252 560 282 556 292Q530 300 510 300Q530 270 500 224Z', '#b9c4da')
    + both(path('M150 340Q166 380 206 396Q166 412 150 452Q134 412 94 396Q134 380 150 340Z', '#ffd23f')));
}

function idli() {
  const one = (x, y, s, face) => g(path('M-170 40C-170-140 170-140 170 40C170 100-170 100-170 40Z', '#fdf3dc') + path('M40-100C150-70 170-10 170 40C170 80 60 90-60 86C90 60 130-20 40-100Z', '#e6d3ac') + ell(-80, -52, 40, 20, '#fffbef', -30) + face, `translate(${x} ${y}) scale(${s})`);
  const eyes = (r = 20) => circ(-54, -10, r, '#2b1a2e') + circ(54, -10, r, '#2b1a2e') + circ(-60, -17, r * .35, '#fff8ea') + circ(48, -17, r * .35, '#fff8ea');
  const smile = line('M-28 30Q0 58 28 30', '#2b1a2e', 15), rosy = cheek(-100, 24, '#ff9a8a') + cheek(100, 24, '#ff9a8a');
  const leaf = 'M40 660C200 500 800 500 960 660C900 900 100 900 40 660Z';
  return svg(stripes('#e4572e', '#ec6a3c', 110, 90)
    + path(leaf, '#17805a') + clip('food-idli-c', leaf, path('M0 720H1000V1000H0Z', '#126b4b') + line('M20 690Q500 740 980 660', '#5cc08e', 16) + [180, 340, 500, 660, 820].map(x => line(`M${x} 715l60-110M${x} 725l70 110`, '#2e9a70', 14)).join(''))
    + one(350, 480, 1.3, line('M-86-44L-28-36M28-36L86-44', '#6b5a48', 14) + eyes(19) + path('M-62 24Q-30 6 0 24Q30 6 62 24Q30 56 0 38Q-30 56-62 24Z', '#5a3a2a') + circ(-54, -10, 40, 'none').replace('fill="none"', 'fill="none" stroke="#2f5fc4" stroke-width="14"') + circ(54, -10, 40, 'none').replace('fill="none"', 'fill="none" stroke="#2f5fc4" stroke-width="14"') + line('M-14-10H14', '#2f5fc4', 14))
    + one(670, 500, 1.2, happy(-52, -6, '#2b1a2e', 26) + happy(52, -6, '#2b1a2e', 26) + path('M-34 24Q0 70 34 24Z', '#a82045') + rosy + circ(0, -62, 15, '#d8343f') + g(ring(5, t => g(ell(0, -22, 14, 22, '#ff5f9e'), `rotate(${t})`)) + circ(0, 0, 12, '#ffd23f'), 'translate(112 -78)'))
    + one(505, 680, .8, eyes(26) + ell(0, 42, 20, 24, '#a82045') + rosy + line('M-4-96Q-30-150 20-156', '#5a3a2a', 17))
    + g(ell(0, 0, 130, 46, '#c9ced9') + ell(0, -10, 108, 30, '#f6f1dc') + circ(-30, -12, 11, '#2e9a70') + circ(36, -4, 11, '#d8433b'), 'translate(720 850)'));
}

function dosa() {
  const roll = 'M170 620C170 500 260 450 330 450H800C880 450 920 540 920 620S880 790 800 790H330C260 790 170 740 170 620Z';
  return svg(flat('#2c2a72') + [[420, 130], [590, 200], [350, 300], [880, 390], [120, 470], [650, 90], [820, 930], [500, 920]].map(([x, y], i) => circ(x, y, i % 2 ? 11 : 17, '#ffe9a0')).join('')
    + path('M640 130A120 120 0 1 0 700 350A100 100 0 0 1 640 130Z', '#ffd23f')
    + ell(380, 560, 230, 170, '#f4f0ff') + ell(410, 590, 200, 140, '#d8d0f4')
    + path(roll, '#e39a34') + clip('food-dosa-c', roll, path('M150 690H950V850H150Z', '#bd7620') + path('M150 450H950V510H150Z', '#f6bb58') + [520, 640, 760].map(x => line(`M${x} 440Q${x + 90} 620 ${x} 800`, '#c4801f', 24)).join('') + [[570, 560], [700, 700], [830, 590], [590, 730], [720, 510]].map(([x, y]) => ell(x, y, 26, 17, '#a9611a', 30)).join(''))
    + ell(330, 620, 156, 170, '#ffd27a') + line('M330 620c30 0 36 50-6 54c-60 4-74-80-10-106c80-30 140 70 70 130c-90 76-200-10-170-106', '#bd7620', 20)
    + shut(270, 588, '#4a2210', 30) + shut(396, 588, '#4a2210', 30) + ell(334, 690, 22, 28, '#4a2210') + cheek(236, 650) + cheek(434, 650)
    + path('M200 500C230 370 380 330 450 440C480 390 560 410 566 450L570 480Q390 440 200 500Z', '#e8488a') + path('M200 500Q390 440 570 480L570 450Q390 410 206 470Z', '#fff1f5') + circ(580, 462, 40, '#fff1f5')
    + line('M500 330h60l-60 66h60', '#a9b8ff', 20) + line('M610 260h44l-44 48h44', '#a9b8ff', 16)
    + plate(830, '#8fd3e8', '#4a9ab8', 400));
}

function mango() {
  const d = 'M560 250C740 240 870 400 840 590C810 800 620 900 440 860C250 820 150 690 200 550C240 440 350 440 400 360C440 290 480 254 560 250Z';
  const lens = x => path(`M${x - 112} 468H${x + 112}Q${x + 112} 600 ${x + 20} 600Q${x - 112} 600 ${x - 112} 468Z`, '#24184a') + line(`M${x - 66} 498l44 0M${x - 70} 530l20 0`, '#8fe6e0', 16);
  return svg(rays('#38b6e0', '#52c4e8', 18, 800, 200)
    + path('M0 870Q250 830 500 870T1000 860V1000H0Z', '#ffd9a0')
    + line('M556 260Q548 180 590 150', '#6b3a1c', 30) + path('M590 190C640 90 760 100 800 150C740 220 650 240 590 190Z', '#1f9d5b') + path('M590 190Q700 190 800 150C740 220 650 240 590 190Z', '#15804a')
    + path(d, '#ffc21e') + clip('food-mango-c', d, path('M700 200C900 500 800 900 300 900H1000V200Z', '#ff9a14') + ell(330, 680, 190, 130, '#ffae1c') + ell(520, 320, 70, 34, '#ffe06a', -28))
    + lens(378) + lens(632) + line('M266 470H744', '#24184a', 30) + line('M490 490Q505 470 520 490', '#24184a', 20)
    + path('M400 670Q510 780 640 650Q520 700 400 670Z', '#7a1f30') + path('M430 680Q510 710 600 672L590 690Q510 724 444 694Z', '#fff8ea') + line('M640 650l24-14', '#7a1f30', 16)
    + cheek(320, 650, '#ff6a3d', 42) + cheek(720, 630, '#ff6a3d', 42));
}

function gola() {
  const ice = 'M250 520C220 420 290 360 350 370C340 250 450 190 530 230C620 190 720 270 690 370C770 380 790 470 750 530C640 600 370 600 250 520Z';
  return svg(flat('#ffc62b') + ring(12, t => g(circ(500, 70, 40, '#ffd45e'), `rotate(${t} 500 500)`)) + circ(500, 470, 350, '#ffd45e')
    + rect(462, 700, 76, 300, '#e0b070', 30) + rect(504, 700, 34, 300, '#c08a4a', 14)
    + path(ice, '#e9f6ff') + clip('food-gola-c', ice, path('M180 150H450C420 300 520 380 440 620H180Z', '#ff3f7f') + path('M450 150H600C640 320 520 440 620 620H440C520 380 420 300 450 150Z', '#8a3fd0') + path('M600 150H820V620H620C520 440 640 320 600 150Z', '#12b4a0') + path('M740 300Q720 540 500 570Q660 600 800 560Z', '#2a7ea8') + ell(350, 390, 28, 58, '#ffa8c4', 40) + [[300, 500], [520, 300], [680, 440], [450, 470], [580, 520]].map(([x, y]) => circ(x, y, 15, '#ffffff')).join(''))
    + path('M330 560Q340 640 372 640T400 570ZM600 570Q604 700 636 700T668 556Z', '#ff3f7f')
    + path('M300 540H700L640 760H360Z', '#2f5fc4') + path('M520 540H700L640 760H540Z', '#24489c') + rect(286, 530, 428, 52, '#fff6dc', 22) + [380, 460, 540, 620].map(x => line(`M${x} 610L${f(500 + (x - 500) * .82)} 730`, '#8fb3f0', 18)).join(''));
}

function vadapav() {
  const top = 'M180 470C190 280 330 220 500 220S810 280 820 470Q820 500 780 500H220Q180 500 180 470Z';
  const bot = 'M190 680H810V730C810 810 740 830 660 830H340C260 830 190 810 190 730Z';
  return svg(dots('#7cc44a', '#8fd45c', 110, 24) + plate(850, '#fff6dc', '#d9c49a')
    + path(bot, '#eaa245') + clip('food-vadapav-a', bot, rect(150, 680, 700, 46, '#ffe3a8') + path('M560 726H850V850H480Z', '#cf822c'))
    + path('M190 650Q240 620 300 660T420 660T540 660T660 660T810 645V690H190Z', '#3f9b4f')
    + path('M240 610C230 500 330 480 500 480S770 500 760 610C760 690 660 700 500 700S250 690 240 610Z', '#d9821e') + [[280, 560], [360, 650], [650, 650], [720, 560], [500, 665], [300, 630]].map(([x, y]) => circ(x, y, 24, '#f0a63c')).join('')
    + eyeOpen(420, 570, 36, 0, -6) + eyeOpen(580, 570, 36, 0, -6) + line('M444 632Q500 672 556 632', '#4a1d0c', 20) + cheek(342, 618) + cheek(658, 618)
    + path('M196 494H806L780 540Q750 500 720 530T660 520H340Q300 500 280 540T226 520Z', '#c8323a')
    + path(top, '#f2ac4c') + clip('food-vadapav-b', top, path('M620 200C800 320 760 440 500 500H900V200Z', '#d8892e') + ell(330, 330, 90, 44, '#ffcb7a', -30) + rect(150, 478, 700, 40, '#ffe3a8'))
    + g(path('M-20 0C40-30 160-26 220 0C160 40 30 40-20 0Z', '#2f9e4f') + line('M0 4Q100-10 200 0', '#8ed07a', 14) + line('M-20 0l-44-10', '#1f7a3a', 18), 'translate(420 252) rotate(-22)'));
}

function tarbooz() {
  const slice = 'M140 420H860C850 640 700 800 500 800S150 640 140 420Z';
  return svg(flat('#2f7fd0') + ring(16, (t, i) => i % 2 ? '' : g(line('M500 40V130', '#5aa2e8', 30), `rotate(${t} 500 500)`))
    + g(path(slice, '#17805a') + path('M172 420H828C818 610 686 756 500 756S182 610 172 420Z', '#d9f2b0') + path('M208 420H792C780 586 664 712 500 712S220 586 208 420Z', '#ff4f6d') + path('M640 420H792C780 586 664 712 500 712Q660 600 640 420Z', '#e0355a') + ell(290, 460, 50, 20, '#ff8a9c')
      + [[300, 530], [700, 530], [390, 640], [610, 640], [500, 670]].map(([x, y]) => path(`M${x} ${y - 30}Q${x + 26} ${y + 14} ${x} ${y + 22}Q${x - 26} ${y + 14} ${x} ${y - 30}Z`, '#3a1430')).join('')
      + happy(400, 516, '#3a1430', 34) + happy(600, 516, '#3a1430', 34) + path('M430 556Q500 650 570 556Z', '#3a1430') + path('M466 600Q500 576 534 600Q500 630 466 600Z', '#ff8a9c')
      + circ(262, 408, 46, '#2f7fd0') + circ(322, 396, 50, '#2f7fd0') + circ(382, 388, 40, '#2f7fd0'), 'rotate(-9 500 560)')
    + [[240, 330, 1], [310, 252, .7], [760, 840, 1]].map(([x, y, s]) => g(path('M0-40C18-12 30 4 30 18A30 30 0 0 1-30 18C-30 4-18-12 0-40Z', '#ff6f87'), `translate(${x + 60} ${y}) scale(${s})`)).join(''));
}

function avocado() {
  const d = 'M500 210C610 210 640 320 660 400C690 500 780 560 780 680C780 820 660 900 500 900S220 820 220 680C220 560 310 500 340 400C360 320 390 210 500 210Z';
  const heart = (x, y, s, c) => g(path('M0 34C-60-8-52-50-24-50C-10-50 0-36 0-28C0-36 10-50 24-50C52-50 60-8 0 34Z', c), `translate(${x} ${y}) scale(${s})`);
  return svg(flat('#ffb3c7') + ring(18, (t, i) => i % 2 ? '' : `<path transform="translate(500 560) rotate(${t})" d="M0 0L-160-1100H160Z" fill="#ffc4d4"/>`)
    + path(d, '#2f6b35') + g(path(d, '#d8ec8a'), 'translate(500 580) scale(.9) translate(-500 -580)') + clip('food-avocado-c', d, path('M580 260C640 500 820 700 600 900H900V250Z', '#245a2c').replace('/>', ' fill-opacity=".35"/>'))
    + circ(500, 706, 128, '#9a5326') + circ(522, 728, 100, '#83431c') + ell(458, 660, 34, 24, '#c4783c', -35)
    + heart(418, 436, 1.45, '#e8305a') + heart(582, 436, 1.45, '#e8305a') + circ(396, 414, 11, '#fff1f5') + circ(560, 414, 11, '#fff1f5')
    + path('M448 500Q500 580 552 500Z', '#5a1f30') + cheek(350, 512) + cheek(650, 512)
    + heart(230, 370, 1.3, '#e8305a') + heart(790, 420, 1.8, '#ff5f86') + heart(700, 240, 1.1, '#e8305a') + heart(830, 570, .8, '#e8305a'));
}

function egg() {
  const white = 'M180 500C160 340 330 250 460 290C560 190 790 270 790 420C900 500 890 700 750 740C700 880 480 880 400 790C250 830 120 680 180 500Z';
  return svg(flat('#6a4bc0') + times(8, i => rect(i * 140 - 30, 0, 56, 1000, '#7758cc'))
    + circ(500, 560, 440, '#38304f') + circ(500, 560, 404, '#4d446b') + g(rect(-44, -200, 88, 250, '#38304f', 40), 'translate(830 250) rotate(45)')
    + path(white, '#fff6e2') + clip('food-egg-c', white, path('M700 250C860 500 700 850 250 790V1000H1000V250Z', '#ecdcbc'))
    + circ(490, 520, 186, '#ffb81e') + clip('food-egg-y', 'M304 520a186 186 0 1 0 372 0a186 186 0 1 0-372 0Z', path('M600 340C700 520 600 700 340 700H720V340Z', '#f29412') + ell(410, 420, 52, 30, '#ffe27a', -38))
    + shut(426, 512, '#5a2a12', 36) + shut(560, 512, '#5a2a12', 36) + line('M392 522l-20 16M594 522l20 16', '#5a2a12', 13) + ell(494, 600, 22, 26, '#a8461c') + cheek(372, 576, '#ff7a3c') + cheek(616, 576, '#ff7a3c')
    + circ(544, 626, 36, '#a9e4f4') + circ(532, 614, 10, '#ffffff')
    + line('M640 360h66l-66 74h66', '#fff6e2', 24) + line('M724 260h48l-48 54h48', '#fff6e2', 18));
}

function tiffin() {
  // three steel boxes, the lid popped open on a heap of rice and curry
  const tier = (y, id) => {
    const body = `M262 ${y}H738V${y + 104}Q738 ${y + 148} 694 ${y + 148}H306Q262 ${y + 148} 262 ${y + 104}Z`;
    return path(body, '#cdd9ea') + clip(id, body, rect(610, y, 140, 160, '#96a7c6') + rect(300, y, 46, 160, '#f2f7ff')) + rect(244, y - 14, 512, 34, '#5f739c', 17);
  };
  return svg(stripes('#d8343f', '#e24b52', 80, 45) + circ(500, 540, 390, '#ffd9a0') + ell(500, 900, 300, 44, '#e0ac70')
    + g(path('M-240 0C-230-92-110-124 0-124S230-92 240 0Z', '#cdd9ea') + path('M60-118C170-104 232-62 240 0H130Z', '#96a7c6') + rect(-258, -12, 516, 34, '#5f739c', 17) + circ(0, -136, 32, '#3f4c70'), 'translate(540 250) rotate(14)')
    + path('M286 440C300 340 400 320 450 356C500 300 610 320 630 370C690 360 720 400 718 440Z', '#fff8e6') + path('M560 440C570 370 650 340 718 440Z', '#f2a02c') + [[360, 390], [480, 372], [640, 402]].map(([x, y]) => circ(x, y, 20, '#2f9e4f')).join('')
    + tier(748, 'food-tiffin-a') + tier(596, 'food-tiffin-b') + tier(444, 'food-tiffin-c')
    + both(rect(214, 420, 46, 440, '#3f4c70', 20) + circ(237, 434, 36, '#5f739c'))
    + happy(408, 670, '#2b1a2e', 40) + eyeOpen(590, 660, 46) + line('M440 700Q500 790 560 700Z', '#2b1a2e', 20) + path('M440 704Q500 788 560 704Z', '#2b1a2e') + ell(500, 732, 30, 18, '#ff6f7d') + cheek(350, 708, '#ff6f7d', 36) + cheek(650, 712, '#ff6f7d', 36));
}

function biscuit() {
  const b = 'M350 180H610Q660 180 660 230V520Q660 570 610 570H350Q300 570 300 520V230Q300 180 350 180Z';
  const splash = (x, y, r, s) => g(path('M0-56C22-20 34 0 34 20A34 34 0 0 1-34 20C-34 0-22-20 0-56Z', '#b9713a'), `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const cup = 'M210 640H790L720 930Q500 970 280 930Z';
  return svg(halo('#17a2a8', '#2ab4b8', '#48c4c4', 450)
    + line('M770 700C930 690 930 880 740 870', '#fff1d8', 56)
    + ell(500, 640, 292, 66, '#fff1d8') + ell(500, 648, 256, 46, '#b9713a')
    + g(path(b, '#f0b45a') + clip('food-biscuit-c', b, path('M580 150H700V600H300V520Q560 520 580 150Z', '#d8923a') + rect(300, 180, 60, 400, '#f9cc80')) + [[345, 225], [480, 215], [615, 225], [345, 520], [480, 530], [615, 520], [340, 375], [620, 375]].map(([x, y]) => circ(x, y, 15, '#a8641c')).join('')
      + eyeOpen(418, 330, 56, 0, 12) + eyeOpen(542, 330, 56, 0, 12) + line('M372 272L446 246M514 246L588 272', '#5a2a12', 20)
      + path('M412 472Q420 398 480 400T548 472Q514 452 480 466T412 472Z', '#5a2a12') + path('M640 300c24 34 34 52 34 68a34 34 0 0 1-68 0c0-16 10-34 34-68Z', '#a9e4f4'), 'rotate(13 480 420)')
    + path('M208 640C250 668 330 690 420 682Q480 656 560 684C680 686 768 668 792 640L720 930Q500 970 280 930Z', '#fff1d8')
    + clip('food-biscuit-d', cup, path('M620 690H820V970H520Q660 850 620 690Z', '#e6cda4') + rect(150, 760, 700, 54, '#e8488a') + rect(150, 834, 700, 22, '#e8488a'))
    + line('M236 650Q330 690 420 680M580 682Q690 682 764 650', '#b9713a', 16)
    + splash(240, 530, -40, 1.2) + splash(190, 420, -55, .7) + splash(770, 540, 40, 1.4) + splash(800, 410, 30, .75) + splash(700, 450, 20, .6));
}

const d = (id, name, tags, ink, paper, accent, caption, price, art) => ({ id: 'food-' + id, name, cat: 'food', tags, ink, paper, accent, caption, price, svg: art() });

export default [
  d('samosa', 'Smug Samosa', ['food', 'samosa', 'snack', 'nashta', 'smug', 'funny', 'teal', 'orange'], '#5a2a12', '#fff6dc', '#f0a63c', 'you want me', '₹15', samosa),
  d('jalebi', 'Jalebi', ['food', 'jalebi', 'mithai', 'sweet', 'syrup', 'meetha', 'orange', 'purple'], '#3d1a5e', '#fff6dc', '#ff8a14', 'so not straight', '₹20', jalebi),
  d('panipuri', 'Puri Blast', ['food', 'pani puri', 'golgappa', 'puchka', 'chaat', 'splash', 'funny', 'pink'], '#5a2a12', '#fde9ef', '#8ee8c0', 'ek aur bhaiya', '₹18', panipuri),
  d('ladoo', 'Ladoo Tower', ['food', 'ladoo', 'laddu', 'mithai', 'sweet', 'diwali', 'orange', 'indigo'], '#232260', '#e6f0fa', '#f79a1e', 'muh meetha karo', '₹51', ladoo),
  d('idli', 'Idli Parivar', ['food', 'idli', 'family', 'parivar', 'south indian', 'breakfast', 'funny', 'cute'], '#2b1a2e', '#e4f3e1', '#ffd23f', 'soft family', '₹30', idli),
  d('dosa', 'Sleepy Dosa', ['food', 'dosa', 'sleep', 'night', 'south indian', 'nap', 'funny', 'blue'], '#232260', '#e6f0fa', '#e39a34', '5 more minutes', '₹40', dosa),
  d('mango', 'Aam Dude', ['food', 'mango', 'aam', 'sunglasses', 'summer', 'cool', 'funny', 'yellow'], '#24184a', '#fff6dc', '#ffc21e', 'aam, not aam', '₹25', mango),
  d('gola', 'Barf Gola', ['food', 'gola', 'ice gola', 'chuski', 'summer', 'ice', 'colourful', 'yellow'], '#3a1f6e', '#fff6dc', '#ff3f7f', 'brain freeze', '₹12', gola),
  d('vadapav', 'Vada Pav', ['food', 'vada pav', 'mumbai', 'snack', 'burger', 'cute', 'funny', 'green'], '#4a1d0c', '#e4f3e1', '#f2ac4c', 'jhakaas', '₹17', vadapav),
  d('tarbooz', 'Tarbooz', ['food', 'watermelon', 'tarbooz', 'fruit', 'summer', 'happy', 'red', 'blue'], '#3a1430', '#e6f0fa', '#ff4f6d', 'juicy gossip', '₹16', tarbooz),
  d('avocado', 'Avo Pyaar', ['food', 'avocado', 'love', 'pyaar', 'heart', 'valentine', 'cute', 'pink'], '#5a1f30', '#fde9ef', '#d8ec8a', 'avo-cuddle?', '₹99', avocado),
  d('egg', 'Sunny Nap', ['food', 'egg', 'anda', 'omelette', 'sleep', 'breakfast', 'funny', 'purple'], '#38304f', '#fffdf6', '#ffb81e', 'do not flip', '₹11', egg),
  d('tiffin', 'Dabba', ['food', 'tiffin', 'dabba', 'lunch box', 'office', 'school', 'cute', 'red'], '#3f4c70', '#fff6dc', '#ffd9a0', 'ghar ka khana', '₹60', tiffin),
  d('biscuit', 'Gaya Biscuit', ['food', 'biscuit', 'chai', 'tea', 'dunk', 'splash', 'funny', 'teal'], '#5a2a12', '#fff6dc', '#f0b45a', 'nahiiiii', '₹5', biscuit)
];
