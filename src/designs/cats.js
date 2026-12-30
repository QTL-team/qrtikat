// Twenty-six cats. The joke is always in the face.
import { svg, rect, circ, ell, path, line, g, both, times, ring, flat, rays, halo, dots, stripes, f } from './kit.js';

const WHITE = '#fff8ea', NOSE = '#ee6f8e', TONGUE = '#ff6f8b';

// ---------- shapes ----------
const oval = (x, y, rx, ry) => `M${f(x - rx)} ${f(y)}A${rx} ${ry} 0 1 0 ${f(x + rx)} ${f(y)}A${rx} ${ry} 0 1 0 ${f(x - rx)} ${f(y)}Z`;
// A form in three tones: base, markings, shadow on the lower right, light on the upper left.
function form(id, d, base, { marks = '', dark = '#2a1240', o = .22, dx = -46, dy = -40, light } = {}) {
  return `<clipPath id="${id}"><path d="${d}"/></clipPath>${path(d, base)}<g clip-path="url(#${id})">${marks}`
    + `<path transform="translate(${dx} ${dy})" fill="${dark}" fill-opacity="${o}" fill-rule="evenodd" d="M-1500-1500H2600V2600H-1500Z${d}"/>`
    + (light ? `<ellipse cx="${light[0]}" cy="${light[1]}" rx="${light[2]}" ry="${light[3]}" fill="#fff" fill-opacity=".24" transform="rotate(-32 ${light[0]} ${light[1]})"/>` : '') + `</g>`;
}
// A pointed ear with an inner ear. (x1,y1) and (x2,y2) sit on the head, (tx,ty) is the tip.
function ear(x1, y1, tx, ty, x2, y2, fur, inner = NOSE) {
  const mx = (x1 + x2 + tx) / 3, my = (y1 + y2 + ty) / 3, k = (x, y) => `${f(mx + (x - mx) * .55)} ${f(my + (y - my) * .55)}`;
  return path(`M${x1} ${y1}Q${f((x1 + tx) / 2 - 8)} ${f((y1 + ty) / 2 - 20)} ${tx} ${ty}Q${f((tx + x2) / 2 + 8)} ${f((ty + y2) / 2 - 20)} ${x2} ${y2}Z`, fur)
    + path(`M${k(x1, y1)}L${k(tx, ty)}L${k(x2, y2)}Z`, inner);
}
// ---------- face parts ----------
const eye = (x, y, r, iris, px = 0, py = 0, pr = r * .46) => circ(x, y, r, WHITE) + circ(x + px, y + py, Math.min(r * .74, pr * 1.55), iris)
  + circ(x + px, y + py, pr, '#1d1030') + circ(x + px - pr * .35, y + py - pr * .4, Math.max(9, pr * .3), WHITE);
const nose = (x, y, w = 70, c = NOSE) => path(`M${x - w / 2} ${y}Q${x} ${y - w * .22} ${x + w / 2} ${y}Q${x + w * .3} ${y + w * .5} ${x} ${y + w * .6}Q${x - w * .3} ${y + w * .5} ${x - w / 2} ${y}Z`, c);
const wmouth = (x, y, w, c, sw = 16) => line(`M${x} ${y}V${y + 24}M${x - w} ${y + 24}Q${x - w * .6} ${y + 68} ${x} ${y + 24}Q${x + w * .6} ${y + 68} ${x + w} ${y + 24}`, c, sw);
const whisk = (y, c, x = 330, len = 170) => both(line(`M${x} ${y}Q${x - len / 2} ${y - 24} ${x - len} ${y - 8}M${x + 8} ${y + 48}Q${x - len / 2} ${y + 46} ${x - len + 14} ${y + 82}`, c, 14));
const shut = (x, y, w, c, up = 1, sw = 22) => line(`M${x - w} ${y}Q${x} ${y - w * .8 * up} ${x + w} ${y}`, c, sw);
const star = (x, y, r, c) => path(`M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z`, c);
const drop = (x, y, s, c, rot = 0) => `<path transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" d="M0-60C24-24 40 0 40 20A40 40 0 1 1-40 20C-40 0-24-24 0-60Z" fill="${c}"/>`;

const D = [];
const add = (slug, name, tags, ink, paper, accent, caption, price, body) =>
  D.push({ id: 'cat-' + slug, name, cat: 'cats', tags: ['cat', 'billi', ...tags], ink, paper, accent, caption, price, svg: svg(body) });

// 1. cross-eyed, staring at the butterfly on its nose
{
  const id = 'cat-crosseyed', d = 'M500 270C690 270 800 390 800 540C800 710 670 810 500 810S200 710 200 540C200 390 310 270 500 270Z';
  add('crosseyed', 'Bhenga Billu', ['crosseyed', 'butterfly', 'ginger', 'orange', 'funny', 'turquoise'], '#4a1d12', '#fff6dc', '#ffc93c', 'kahan gayi?', '₹11',
    rays('#14a9ad', '#2bbfbe')
    + ear(230, 450, 236, 150, 440, 290, '#f58a2a') + ear(560, 290, 764, 150, 770, 450, '#f58a2a')
    + form(id, d, '#f58a2a', { light: [350, 370, 130, 80], marks: path('M470 260 500 392 530 260ZM380 270 432 376 446 260ZM554 260 568 376 620 270Z', '#c4581a') + both(path('M190 510 300 538 190 560ZM192 610 290 616 200 660Z', '#c4581a')) })
    + eye(392, 500, 104, '#ffd23f', 52, 26, 40) + eye(608, 500, 104, '#ffd23f', -52, 26, 40)
    + ell(500, 696, 150, 88, '#ffe3ba') + nose(500, 624, 74) + wmouth(500, 668, 66, '#4a1d12') + whisk(656, '#fff1d8')
    + g(both(path('M500 600C470 520 400 530 412 578C420 612 470 612 500 600ZM500 604C470 600 434 634 456 660C478 682 498 640 500 604Z', '#7a35c4') + circ(448, 574, 13, '#ffc93c')) + rect(490, 570, 20, 80, '#2a1240', 10) + line('M496 574 472 536M504 574 528 536', '#2a1240', 9), 'translate(0 -8)'));
}

// 2. calico with one huge eye and one tiny eye
{
  const id = 'cat-calico', d = 'M500 280C700 280 830 400 830 560C830 720 690 800 500 800S170 720 170 560C170 400 300 280 500 280Z';
  add('calico', 'Do Size Aankh', ['calico', 'uneven', 'bigeye', 'weird', 'tricolour', 'mustard'], '#3a2030', '#fffdf6', '#f08a2c', 'ek zoom hai', '₹12',
    dots('#f7bd1f', '#ffd45c')
    + ear(210, 470, 190, 170, 420, 302, '#3d2b38') + ear(580, 302, 810, 170, 790, 470, '#f08a2c')
    + form(id, d, '#fbeedb', { dark: '#8a4a3a', light: [330, 400, 110, 70], marks: path('M150 260H480Q520 420 420 470Q330 420 300 560Q220 600 150 540Z', '#3d2b38') + path('M560 260H860V600Q760 660 700 560Q690 470 590 440Q530 360 560 260Z', '#f08a2c') + ell(300, 760, 90, 60, '#f08a2c') })
    + circ(372, 508, 142, '#3a2030') + eye(372, 508, 128, '#4cbb6c', 6, 14, 66) + circ(645, 512, 58, '#3a2030') + eye(645, 512, 46, '#4cbb6c', -6, -2, 15)
    + line('M590 420Q650 392 710 424', '#3a2030', 20)
    + nose(520, 646, 68) + line('M520 688V706Q478 744 446 716M520 706Q566 732 600 690', '#3a2030', 16) + whisk(660, '#3a2030', 320, 150));
}

// 3. siamese side-eye
{
  const id = 'cat-sideeye', d = 'M180 330Q500 250 820 330Q780 640 610 770Q500 850 390 770Q220 640 180 330Z';
  add('sideeye', 'Side Eye Rani', ['sideeye', 'siamese', 'judging', 'attitude', 'sassy', 'pink'], '#3a1c22', '#fde9ef', '#40c4e8', 'acha? sach mein', '₹21',
    halo('#e8337f', '#f4579a', '#ff7db2', 430)
    + ear(184, 390, 196, 110, 420, 300, '#5a3430', '#b96a74') + ear(580, 300, 804, 110, 816, 390, '#5a3430', '#b96a74')
    + form(id, d, '#f3ddbd', { dark: '#7a4430', light: [320, 370, 110, 55], marks: path('M500 372C580 420 700 470 682 590C668 660 600 700 590 760L500 850L410 760C400 700 332 660 318 590C300 470 420 420 500 372Z', '#5a3430') })
    + both(path('M286 478H482Q476 572 384 576Q294 570 286 478Z', WHITE))
    + [432, 668].map(x => ell(x, 522, 46, 48, '#1fa6d6') + ell(x + 8, 522, 26, 38, '#1d1030') + circ(x - 4, 508, 11, WHITE)).join('')
    + both(path('M278 500Q282 462 330 462H450Q484 466 488 500Z', '#c99a86') + line('M282 500H486', '#2a1418', 22))
    + line('M306 410Q390 400 468 420', '#f3ddbd', 26) + line('M536 386Q610 318 698 368', '#f3ddbd', 26)
    + nose(500, 628, 66, '#c9667a') + line('M500 668V690M442 716Q500 690 500 690Q540 700 572 678', '#e9b9a8', 16) + whisk(650, '#3a1c22', 300, 140));
}

// 4. tuxedo with the tongue out sideways, winking
{
  const id = 'cat-tongue', d = 'M500 268C660 268 770 350 776 480C850 560 840 620 790 650C760 750 640 800 500 800S240 750 210 650C160 620 150 560 224 480C230 350 340 268 500 268Z';
  add('tongue', 'Jeebh Bahar', ['tongue', 'tuxedo', 'wink', 'silly', 'crazy', 'green'], '#1f2147', '#e4f3e1', '#ff6f8b', 'bleeeh', '₹9',
    stripes('#2f9e54', '#43b566')
    + ear(226, 440, 262, 140, 440, 280, '#2d2f5e') + ear(560, 280, 738, 140, 774, 440, '#2d2f5e')
    + form(id, d, '#2d2f5e', { dark: '#0d0c28', o: .35, light: [340, 360, 120, 70], marks: path('M500 330C524 440 540 520 640 570C740 620 700 760 640 830H360C300 760 260 620 360 570C460 520 476 440 500 330Z', '#fbf3e4') })
    + eye(380, 486, 92, '#d8e83a', -6, 4, 44) + shut(624, 500, 72, '#fbf3e4', 1, 30) + line('M552 396 690 368', '#8a8ed0', 22)
    + path('M400 664Q500 700 610 650Q600 726 500 728Q420 724 400 664Z', '#7a1f48')
    + g(path('M-52 0Q-62 130 -4 164Q70 190 76 90L56 0Z', TONGUE) + path('M76 90Q70 190 -4 164Q48 150 54 0Z', '#e04a72') + line('M4 24 12 112', '#c83a62', 14), 'translate(580 668) rotate(-52)')
    + nose(500, 606, 78) + line('M500 646V672M388 658Q450 700 500 672Q560 696 622 644', '#1f2147', 18) + whisk(622, '#fbf3e4', 290, 150));
}

// 5. melted and sleepy
{
  const id = 'cat-melt', d = 'M500 300C650 300 720 400 730 500C740 610 790 630 810 690C850 700 950 720 940 790C930 850 850 820 820 850C800 900 850 930 790 950C730 965 740 880 690 870C620 860 640 960 560 960C500 960 520 880 450 868C380 858 380 920 310 910C250 900 280 840 210 836C120 830 50 830 70 770C90 710 170 720 200 690C230 640 260 610 270 500C280 390 350 300 500 300Z';
  add('melted', 'Pighli Billi', ['melted', 'sleepy', 'lazy', 'summer', 'garmi', 'coral'], '#4a2350', '#fff6dc', '#ffd23f', 'bahut garmi hai', '₹15',
    flat('#ff7a66') + circ(500, 330, 340, '#ff9a72') + circ(500, 330, 250, '#ffbc76')
    + g(ear(300, 450, 190, 290, 420, 330, '#b9a4d8'), 'rotate(-10 340 420)') + g(ear(580, 330, 830, 330, 710, 470, '#b9a4d8'), 'rotate(8 660 420)')
    + form(id, d, '#b9a4d8', { dy: -30, light: [380, 390, 100, 60], marks: path('M478 290 500 398 522 290ZM420 300 446 386 462 292ZM538 292 554 386 580 300Z', '#8d74b6') + ell(500, 690, 150, 76, '#e6d9f5') })
    + line('M330 506Q396 540 462 514M540 530Q606 562 672 528', '#4a2350', 24) + line('M326 470Q396 488 466 476M536 488Q606 510 676 494', '#8d74b6', 22)
    + nose(504, 610, 66) + line('M504 650Q470 704 424 690M504 650Q540 712 600 706', '#4a2350', 16)
    + drop(586, 758, .85, '#8fdcf2') + line('M596 704 590 726', '#8fdcf2', 14)
    + drop(742, 420, .8, '#8fdcf2', 14) + whisk(640, '#fff8ea', 322, 150));
}

// 6. screaming head, tiny body
{
  const id = 'cat-scream', d = 'M500 230C690 230 810 340 810 500C810 690 660 800 500 800S190 690 190 500C190 340 310 230 500 230Z';
  add('scream', 'Chikh Machao', ['scream', 'shocked', 'yelling', 'tiny', 'panic', 'violet'], '#2c1a55', '#fffdf6', '#ffe04a', 'MUMMYYY', '₹18',
    rays('#6c36c9', '#8a52e0', 28)
    + ell(500, 858, 66, 82, '#ffd866') + ell(526, 870, 38, 60, '#eab23c') + both(line('M448 830Q390 800 372 746', '#ffd866', 30) + circ(372, 744, 26, '#fff0c0') + ell(466, 934, 34, 22, '#fff0c0'))
    + line('M560 900Q660 930 650 830', '#ffd866', 30)
    + ear(212, 410, 170, 100, 420, 252, '#ffd866') + ear(580, 252, 830, 100, 788, 410, '#ffd866')
    + form(id, d, '#ffd866', { dark: '#a8501c', light: [340, 330, 130, 75], marks: path('M476 220 500 300 524 220ZM420 228 444 292 462 222ZM538 222 556 292 580 228Z', '#e6a12c') })
    + eye(370, 420, 84, '#7ec8ff', 0, 0, 17) + eye(630, 420, 84, '#7ec8ff', 0, 0, 17)
    + line('M290 330Q360 300 430 356M710 330Q640 300 570 356', '#2c1a55', 22)
    + path('M500 540C600 540 650 620 644 690C636 770 570 800 500 800S364 770 356 690C350 620 400 540 500 540Z', '#4a0f3c')
    + path('M394 588 424 660 454 566ZM546 566 576 660 606 588Z', WHITE) + ell(500, 750, 90, 46, TONGUE) + line('M500 720V776', '#d8446c', 14) + circ(500, 590, 20, '#ff9ab0') + line('M500 560V590', '#ff9ab0', 16)
    + nose(500, 506, 62) + whisk(540, '#fff8ea', 320, 190));
}

// 7. square head, two enormous buck teeth
{
  const id = 'cat-bucktooth', d = 'M300 280H700Q800 280 800 380V690Q800 800 690 800H310Q200 800 200 690V380Q200 280 300 280Z';
  add('bucktooth', 'Chuha Daant', ['buck', 'teeth', 'goofy', 'smile', 'dant', 'sky'], '#3b2a1e', '#e6f0fa', '#ffb12b', 'cheese bolo', '₹10',
    dots('#4aa8ee', '#7cc2f5', 110, 20)
    + ear(212, 370, 222, 140, 420, 290, '#b07a50') + ear(580, 290, 778, 140, 788, 370, '#b07a50')
    + form(id, d, '#b07a50', { light: [320, 350, 100, 55], marks: rect(462, 270, 24, 100, '#85573a', 12) + rect(514, 270, 24, 130, '#85573a', 12) + rect(410, 270, 24, 70, '#85573a', 12) + rect(566, 270, 24, 70, '#85573a', 12) })
    + eye(372, 446, 82, '#8bc34a', 4, 10, 48) + eye(628, 446, 82, '#8bc34a', -4, 10, 48)
    + line('M300 338Q370 306 430 350M700 338Q630 306 570 350', '#3b2a1e', 20)
    + path('M322 624Q500 660 678 624Q660 726 500 730Q340 726 322 624Z', '#5a1f2e')
    + rect(430, 636, 66, 142, WHITE, 18) + rect(504, 636, 66, 142, WHITE, 18) + rect(545, 650, 14, 110, '#dccfb8', 7)
    + both(ell(420, 620, 92, 70, '#f6dcb4')) + nose(500, 558, 90) + [[388, 612], [424, 642], [388, 650], [612, 612], [576, 642], [612, 650]].map(([x, y]) => circ(x, y, 10, '#85573a')).join('')
    + whisk(600, '#3b2a1e', 320, 150));
}

// 8. suspicious squint from behind a detective magnifier
{
  const id = 'cat-suspicious', d = 'M210 520C200 350 330 260 470 300C520 315 560 290 650 290C790 300 850 450 820 590C790 750 660 810 510 800C340 800 220 700 210 520Z';
  add('suspicious', 'Shak Hai', ['suspicious', 'squint', 'detective', 'sus', 'jasoos', 'indigo'], '#171c4a', '#fffdf6', '#ffd23f', 'kuch toh gadbad', '₹13',
    flat('#27307a') + path('M500 -100 -40 1000H1040Z', '#3a469c') + ell(500, 900, 480, 130, '#4c5ab4')
    + ear(230, 430, 250, 150, 440, 300, '#8f9bb0') + ear(590, 295, 800, 170, 800, 460, '#8f9bb0')
    + form(id, d, '#8f9bb0', { light: [330, 380, 110, 65], marks: both(path('M200 500 312 540 200 562ZM210 610 300 620 230 668Z', '#626d88')) + path('M440 280 470 392 500 292 534 392 566 280Z', '#626d88') })
    + path('M298 494H464Q450 544 382 546Q316 544 298 494Z', '#ffe36b') + ell(428, 514, 18, 26, '#171c4a')
    + rect(286, 462, 196, 40, '#626d88', 12) + line('M296 502H466', '#171c4a', 20)
    + line('M286 416 474 468', '#171c4a', 30) + line('M540 390Q640 330 740 374', '#171c4a', 30)
    + circ(640, 500, 124, '#c8e8f4') + eye(640, 506, 82, '#ffc21a', -28, 0, 34) + path('M556 486Q640 440 724 486Q716 414 640 408Q564 414 556 486Z', '#626d88') + line('M556 486Q640 450 724 486', '#171c4a', 20)
    + circ(640, 500, 132, 'none').replace('fill="none"', 'fill="none" stroke="#ffd23f" stroke-width="30"') + line('M580 440Q604 416 636 410', WHITE, 18)
    + line('M730 596 850 730', '#a8501c', 50)
    + nose(452, 630, 66) + line('M452 670V696M400 726Q452 690 520 712', '#171c4a', 18) + whisk(650, '#e8ecf6', 320, 150));
}

// 9. a very wide loaf, blep
{
  const id = 'cat-loaf', d = 'M500 330C780 330 990 470 990 680C990 800 900 850 760 850H240C100 850 10 800 10 680C10 470 220 330 500 330Z';
  add('loaf', 'Lamba Loaf', ['loaf', 'blep', 'wide', 'chonky', 'bread', 'mint'], '#4a2a1a', '#e4f3e1', '#ff9f43', 'full gol matol', '₹16',
    flat('#8fe0c0') + rect(0, 790, 1000, 210, '#d9774a') + rect(0, 790, 1000, 30, '#f09560')
    + ell(500, 852, 470, 34, '#a8522e')
    + ear(300, 390, 302, 200, 440, 332, '#e9a45c') + ear(560, 332, 698, 200, 700, 390, '#e9a45c')
    + form(id, d, '#f6dcae', { dark: '#8a4320', light: [210, 470, 120, 60], marks: path('M0 620C100 450 260 330 500 320S900 450 1000 620C900 520 800 540 760 470C700 540 620 520 500 480C380 520 300 540 240 470C200 540 100 520 0 620Z', '#e9a45c') + path('M120 420 180 540 210 390ZM790 390 820 540 880 420Z', '#c9782e') + path('M470 320 500 430 530 320Z', '#c9782e') })
    + circ(392, 540, 50, '#4a2a1a') + circ(608, 540, 50, '#4a2a1a') + circ(376, 522, 17, WHITE) + circ(592, 522, 17, WHITE)
    + both(ell(330, 624, 50, 28, '#f79a8a'))
    + path('M468 660Q466 736 500 738Q534 736 532 660Z', TONGUE) + line('M500 672V714', '#d8446c', 14) + nose(500, 588, 62) + wmouth(500, 620, 66, '#4a2a1a', 18)
    + whisk(600, '#4a2a1a', 250, 130) + both(ell(370, 838, 76, 44, '#fff3dc') + line('M344 846V872M390 846V872', '#c9a06a', 14)));
}

// 10. smug king
{
  const id = 'cat-smug', d = 'M500 300C650 300 760 390 780 510C870 610 860 700 740 720C700 790 610 820 500 820S300 790 260 720C140 700 130 610 220 510C240 390 350 300 500 300Z';
  add('smug', 'Raja Babu', ['smug', 'king', 'crown', 'raja', 'attitude', 'purple'], '#45154f', '#fff6dc', '#ffc62b', 'main hi boss', '₹51',
    stripes('#7d2b8e', '#93399f', 100, 90)
    + ear(232, 470, 210, 230, 390, 340, '#f4f0ea') + ear(610, 340, 790, 230, 768, 470, '#f4f0ea')
    + form(id, d, '#f4f0ea', { dark: '#6a4a78', light: [340, 400, 100, 55], marks: ell(720, 390, 110, 90, '#f0a23c') })
    + g(path('M-150 40-166-130-78-52 0-160 78-52 166-130 150 40Z', '#ffc62b') + path('M40-100 78-52 166-130 150 40H40Z', '#e29a12') + rect(-152, 14, 304, 46, '#e29a12', 12) + circ(0, 36, 19, '#e8336b') + circ(-90, 36, 16, '#2bbfbe') + circ(90, 36, 16, '#2bbfbe') + circ(-166, -136, 20, '#ffe27a') + circ(0, -164, 20, '#ffe27a') + circ(166, -136, 20, '#ffe27a'), 'translate(520 290) rotate(9)')
    + shut(385, 520, 76, '#45154f', 1, 28) + shut(615, 520, 76, '#45154f', 1, 28)
    + line('M310 450Q386 420 460 452M540 432Q614 380 692 414', '#45154f', 20)
    + both(ell(336, 604, 50, 30, '#f7a8b4'))
    + nose(500, 600, 64) + line('M500 640V664M410 660Q450 706 500 664Q600 706 650 616', '#45154f', 20) + path('M566 682 590 724 608 670Z', WHITE) + whisk(636, '#45154f', 290, 140));
}

// 11. crying a river
{
  const id = 'cat-drama', d = 'M500 270C700 270 800 410 800 560C800 720 680 810 500 810S200 720 200 560C200 410 300 270 500 270Z';
  const teary = x => circ(x, 500, 108, '#2a2050') + circ(x, 500, 92, '#3f3380') + circ(x, 526, 64, '#1d1030') + circ(x - 32, 466, 34, WHITE) + circ(x + 38, 486, 17, WHITE) + path(`M${x - 92} 514Q${x - 46} 480 ${x} 520T${x + 92} 514A92 92 0 0 1 ${x - 92} 514Z`, '#8fdcf2');
  add('drama', 'Rona Dhona', ['crying', 'drama', 'sad', 'tears', 'emotional', 'peach'], '#2a2050', '#e6f0fa', '#4bc4ee', 'treat nahi di', '₹14',
    halo('#ffb894', '#ffc9a8', '#ffdcc4', 470)
    + g(ear(230, 450, 170, 280, 430, 290, '#e8e2f4'), 'rotate(-8 300 380)') + g(ear(570, 290, 830, 280, 770, 450, '#e8e2f4'), 'rotate(8 700 380)')
    + form(id, d, '#e8e2f4', { dark: '#5a4a90', light: [330, 370, 110, 65], marks: path('M430 260Q500 420 570 260Z', '#a99bd0') })
    + teary(372) + teary(628)
    + line('M264 392Q340 388 420 334M736 392Q660 388 580 334', '#2a2050', 24)
    + both(path('M320 588Q300 700 252 780Q212 850 236 1000H356Q340 860 372 770Q412 690 424 594Z', '#4bc4ee') + path('M340 620Q330 700 292 780Q262 850 280 1000H312Q296 850 332 770Q364 700 372 620Z', '#a8ecfa'))
    + nose(500, 604, 56) + path('M416 752Q426 664 500 668Q574 664 584 752Q540 716 500 744Q460 716 416 752Z', '#5a1f4a') + line('M416 754Q460 710 500 744Q540 710 584 754', '#2a2050', 18)
    + drop(180, 560, .9, '#4bc4ee', -50) + drop(822, 560, .9, '#4bc4ee', 50));
}

// 12. mid sneeze
{
  const id = 'cat-sneeze', d = 'M500 290C690 290 790 400 770 520C850 590 810 660 760 670C740 770 620 800 500 800S260 770 240 670C190 660 150 590 230 520C210 400 310 290 500 290Z';
  add('sneeze', 'Aachoo!', ['sneeze', 'cold', 'allergy', 'chheenk', 'messy', 'blue'], '#22305e', '#fffdf6', '#ffe04a', 'bless me yaar', '₹10',
    rays('#2f7fe0', '#4b95ee', 18, 500, 640)
    + g(ear(238, 440, 130, 230, 420, 300, '#f2a65a'), 'rotate(-6 300 400)') + g(ear(580, 300, 870, 230, 762, 440, '#f2a65a'), 'rotate(6 700 400)')
    + form(id, d, '#f2a65a', { light: [350, 380, 100, 60], marks: path('M462 280 500 400 538 280Z', '#c9722e') + ell(500, 660, 170, 120, '#fde7c8') })
    + line('M314 432 448 490 322 530M686 432 552 490 678 530', '#22305e', 30)
    + line('M320 380 450 420M680 380 550 420', '#c9722e', 24)
    + path('M416 672Q500 640 584 672Q590 782 500 786Q410 782 416 672Z', '#6a1a40') + ell(500, 752, 52, 28, TONGUE) + path('M438 668 456 712 476 662ZM524 662 544 712 562 668Z', WHITE)
    + nose(500, 578, 100, '#e84a6a') + line('M352 588 410 604M346 636 408 630M648 588 590 604M654 636 592 630', '#22305e', 14)
    + [[310, 770, 1, 50], [236, 866, 1.25, 40], [400, 866, .8, 16], [520, 920, 1.3, 0], [640, 860, .9, -30], [704, 768, .75, -55], [862, 920, 1, -45], [132, 760, .7, 62]].map(([x, y, s, r]) => drop(x, y, s, '#a8ecfa', r)).join('')
    + whisk(610, '#fff1d8', 290, 170));
}

// 13. dizzy spiral eyes
{
  const id = 'cat-dizzy', d = 'M500 300C660 280 800 390 800 550C810 700 680 810 510 800C340 820 200 720 200 560C190 400 340 320 500 300Z';
  const spiral = (x, y, dir) => circ(x, y, 100, WHITE) + `<path transform="translate(${x} ${y}) scale(${dir} 1)" d="M0 0A14 14 0 0 1 28 0A28 28 0 0 1-28 0A42 42 0 0 1 56 0A56 56 0 0 1-56 0A70 70 0 0 1 84 0" fill="none" stroke="#3a1458" stroke-width="17" stroke-linecap="round"/>`;
  add('dizzy', 'Chakkar Aaya', ['dizzy', 'spiral', 'confused', 'chakkar', 'stars', 'tomato'], '#3a1458', '#fff6dc', '#ffe04a', 'sab ghoom gaya', '₹17',
    halo('#e8452f', '#f26544', '#fb8a58', 450)
    + g(ear(240, 440, 220, 190, 430, 320, '#8ed0c4') + ear(580, 310, 790, 200, 770, 450, '#8ed0c4')
      + form(id, d, '#8ed0c4', { dark: '#1d5a70', light: [340, 390, 110, 60], marks: path('M466 290 500 380 534 290Z', '#5aa8a4') + ell(500, 690, 140, 86, '#d8f2ea') })
      + spiral(380, 510, 1) + spiral(620, 500, -1)
      + nose(500, 626, 64) + line('M386 716Q416 680 448 714T508 712T570 712T628 694', '#3a1458', 18) + path('M560 712Q566 780 602 768Q628 752 610 702Z', TONGUE), 'rotate(-7 500 550)')
    + line('M270 292C340 140 660 140 730 292', '#ffd9a0', 14)
    + star(310, 226, 52, '#ffe04a') + star(440, 162, 72, '#ffe04a') + star(590, 190, 46, '#fff8ea') + star(702, 250, 58, '#ffe04a') + whisk(640, '#3a1458', 310, 150));
}

// 14. one brain cell
{
  const id = 'cat-braincell', d = 'M500 370C720 370 850 470 850 610C850 750 700 830 500 830S150 750 150 610C150 470 280 370 500 370Z';
  add('braincell', 'Ek Hi Cell', ['braincell', 'stare', 'empty', 'dumb', 'thinking', 'lime'], '#27304a', '#fffdf6', '#ff5fa2', 'loading...', '₹9',
    flat('#b8d930') + times(5, i => circ(500, 210, 500 - i * 100, i % 2 ? '#c6e448' : '#b8d930'))
    + ell(500, 215, 170, 122, WHITE) + circ(568, 350, 26, WHITE)
    + circ(505, 215, 46, '#ff5fa2') + circ(492, 204, 16, '#ffc2da') + line('M466 178 430 150M548 190 590 172M540 250 570 282M462 244 424 266', '#ff5fa2', 16)
    + ear(170, 540, 130, 300, 370, 392, '#7d86a8') + ear(630, 392, 870, 300, 830, 540, '#7d86a8')
    + form(id, d, '#7d86a8', { light: [280, 470, 110, 60], marks: ell(500, 740, 180, 110, '#eef0f8') })
    + eye(312, 570, 92, '#ffd23f', -18, -14, 15) + eye(688, 570, 92, '#ffd23f', 18, 22, 15)
    + nose(500, 646, 60) + line('M500 686V700', '#27304a', 16) + ell(500, 742, 34, 40, '#4a1a3a') + whisk(690, '#27304a', 290, 140));
}

// 15. grumpy sphynx with an underbite
{
  const id = 'cat-grumpy', d = 'M300 330Q500 250 700 330Q760 420 740 520Q840 640 790 740Q720 820 500 820T210 740Q160 640 260 520Q240 420 300 330Z';
  add('grumpy', 'Khadoos Uncle', ['grumpy', 'sphynx', 'wrinkles', 'underbite', 'angry', 'khadoos', 'teal'], '#3d1f3a', '#fde9ef', '#f0a0a0', 'shor mat karo', '₹22',
    stripes('#146c74', '#1c808a', 80, -45)
    + ear(312, 420, 190, 160, 450, 300, '#e8a596', '#c4707c') + ear(550, 300, 810, 160, 688, 420, '#e8a596', '#c4707c')
    + form(id, d, '#efb4a0', { dark: '#8a3450', o: .24, light: [360, 390, 80, 50] })
    + line('M404 344Q500 318 596 344M388 394Q500 364 612 394M462 434 484 470M538 434 516 470', '#c4746e', 16)
    + both(path('M306 478 462 524Q450 576 390 574Q322 570 306 478Z', '#d8ea6a') + ell(404, 538, 16, 30, '#3d1f3a') + line('M290 462 472 524', '#3d1f3a', 34) + line('M326 600Q386 626 446 602', '#c4746e', 14))
    + nose(500, 596, 70, '#c4606e') + line('M452 622Q430 640 428 668M548 622Q570 640 572 668', '#c4746e', 14)
    + path('M330 712Q500 628 670 712Q680 800 500 806Q320 800 330 712Z', '#f6c6b4') + line('M352 718Q500 650 648 718', '#3d1f3a', 26)
    + path('M392 706 412 650 440 694ZM560 694 588 650 608 706Z', WHITE) + line('M440 770Q500 786 560 770', '#c4746e', 14)
    + line('M232 690Q280 716 290 756M768 690Q720 716 710 756', '#c4746e', 16));
}

// 16. grand moustache and monocle
{
  const id = 'cat-moustache', d = 'M500 268C640 268 730 370 740 480C760 560 800 620 790 690C780 780 650 820 500 820S220 780 210 690C200 620 240 560 260 480C270 370 360 268 500 268Z';
  add('moustache', 'Mooch Wale', ['moustache', 'mooch', 'gentleman', 'uncle', 'monocle', 'leaf'], '#26314f', '#fff6dc', '#ffc62b', 'mooch nahi toh?', '₹31',
    flat('#3f8f45') + ring(16, t => `<ellipse cx="500" cy="100" rx="52" ry="130" fill="#51a455" transform="rotate(${t} 500 520)"/>`) + circ(500, 520, 330, '#66b660')
    + ear(268, 440, 256, 160, 450, 288, '#eadfce') + ear(550, 288, 744, 160, 732, 440, '#eadfce')
    + form(id, d, '#eadfce', { dark: '#7a5a50', light: [370, 360, 90, 55], marks: path('M270 250H730V430Q620 470 556 410Q530 380 500 330Q470 380 444 410Q380 470 270 430Z', '#8a5a44') })
    + eye(392, 482, 66, '#3fa7c4', 6, 6, 30) + eye(612, 482, 66, '#3fa7c4', -6, 6, 30)
    + circ(612, 482, 88, 'none').replace('fill="none"', 'fill="none" stroke="#ffc62b" stroke-width="24"') + line('M690 522Q750 620 716 760', '#ffc62b', 14)
    + line('M322 404Q390 366 462 408', '#26314f', 30) + line('M552 372Q620 340 700 372', '#26314f', 30)
    + nose(500, 560, 80)
    + both(path('M500 618C440 590 370 606 332 660C290 716 216 710 196 648C190 620 214 600 236 612C222 640 246 664 272 650C310 626 330 570 420 566C460 566 490 582 500 598Z', '#26314f') + path('M500 618C440 590 370 606 332 660C380 650 440 668 500 640Z', '#3d4a70'))
    + line('M468 702Q500 724 540 700', '#26314f', 18) + path('M430 830 500 862 570 830 564 912 500 878 436 912Z', '#e8452f') + circ(500, 870, 22, '#b82a20'));
}

// 17. face squashed against the window glass
{
  const id = 'cat-glass', d = 'M250 300C350 260 650 260 750 300C880 370 920 620 840 740C780 820 640 800 500 800S220 820 160 740C80 620 120 370 250 300Z';
  const pad = (x, y) => ell(x, y, 92, 80, '#fff1e4') + ell(x, y + 18, 40, 30, '#f58aa0') + [[-52, -20], [-20, -44], [20, -44], [52, -20]].map(([a, b]) => ell(x + a, y + b, 17, 22, '#f58aa0')).join('');
  add('glass', 'Kaanch Kiss', ['glass', 'squashed', 'window', 'smushed', 'nosy', 'sky'], '#35205c', '#e6f0fa', '#f58aa0', 'andar aane do', '₹19',
    flat('#c94f9a') + rect(60, 60, 880, 880, '#9bd8ee', 40)
    + ear(190, 400, 170, 160, 400, 290, '#a46cc8') + ear(600, 290, 830, 160, 810, 400, '#a46cc8')
    + form(id, d, '#a46cc8', { light: [270, 390, 100, 60], marks: path('M460 270 500 370 540 270Z', '#7c48a4') })
    + eye(318, 440, 84, '#ffd23f', 20, 8, 46) + eye(690, 420, 62, '#ffd23f', -12, 14, 34)
    + line('M270 330 390 352M646 340 736 320', '#35205c', 20)
    + ell(510, 600, 232, 150, '#f2e2fa')
    + ell(516, 552, 96, 62, '#f58aa0') + ell(478, 556, 17, 24, '#35205c') + ell(554, 556, 17, 24, '#35205c')
    + path('M356 652Q500 606 664 646Q640 720 512 718Q390 718 356 652Z', '#5a1f4a') + path('M392 644 412 688 440 632ZM582 630 608 686 630 642Z', WHITE) + ell(520, 700, 80, 28, TONGUE)
    + pad(222, 760) + pad(728, 610)
    + ell(510, 790, 110, 40, '#e8f8ff').replace('fill=', 'fill-opacity=".8" fill=')
    + line('M110 250 250 110M112 340 190 262M790 910 900 800', '#ffffff', 22) + rect(46, 46, 908, 908, 'none', 46).replace('fill="none"', 'fill="none" stroke="#fff1e4" stroke-width="34"'));
}

// 18. upside down, hanging from the top
{
  const id = 'cat-upsidedown', d = 'M500 280C690 280 790 400 790 540C790 700 660 790 500 790S210 700 210 540C210 400 310 280 500 280Z';
  add('upsidedown', 'Ulta Pulta', ['upside', 'down', 'hanging', 'ulta', 'playful', 'hotpink'], '#3c1140', '#fde9ef', '#ffd23f', 'ulta seedha', '₹16',
    dots('#f0418c', '#ff70aa', 120, 24)
    + rect(380, -20, 240, 340, '#f7a53a') + rect(560, -20, 60, 340, '#d9801f') + [40, 130, 220].map(y => rect(380, y, 240, 44, '#c96a18')).join('')
    + g(ear(224, 450, 230, 170, 430, 292, '#f7a53a') + ear(570, 292, 770, 170, 776, 450, '#f7a53a')
      + form(id, d, '#f7a53a', { dx: 46, dy: 40, light: [650, 700, 90, 55], marks: path('M462 270 500 390 538 270ZM396 280 440 370 450 270ZM550 270 560 370 604 280Z', '#c96a18') + ell(500, 670, 160, 100, '#ffe8c4') })
      + eye(385, 490, 92, '#57b86a', 0, -18, 52) + eye(615, 490, 92, '#57b86a', 0, -18, 52)
      + nose(500, 604, 70) + path('M440 668Q500 750 560 668Q500 690 440 668Z', '#6a1a40') + wmouth(500, 644, 66, '#3c1140')
      + whisk(636, '#3c1140', 300, 150), 'rotate(180 500 535)')
    + drop(596, 862, .7, '#8fdcf2') + both(line('M306 120V200M262 150 290 215', '#fff8ea', 18)));
}

// 19. extremely long neck
{
  const id = 'cat-longneck', d = 'M500 250C610 250 680 320 680 410C680 500 600 540 500 540S320 500 320 410C320 320 390 250 500 250Z';
  add('longneck', 'Giraffe Billi', ['long', 'neck', 'giraffe', 'stretch', 'weird', 'periwinkle'], '#2b2350', '#fffdf6', '#ffb13d', 'kya chal raha?', '₹20',
    flat('#8f9cf0') + [[130, 540, 1], [850, 420, .8], [800, 610, .5]].map(([x, y, s]) => g(circ(0, 0, 60, WHITE) + circ(68, 10, 48, WHITE) + circ(-64, 16, 42, WHITE) + rect(-104, 14, 218, 44, WHITE, 22), `translate(${x} ${y}) scale(${s})`)).join('')
    + ell(500, 990, 340, 170, '#3f3468') + ell(470, 960, 250, 110, '#4e4282')
    + form(id + '-n', 'M430 480Q448 640 420 760Q390 880 350 940H650Q610 880 580 760Q552 640 570 480Z', '#4e4282', { dark: '#140c30', o: .35, dx: -40, dy: 0, marks: path('M468 500Q486 700 440 940H560Q514 700 532 500Z', '#fbf1de') + [600, 700, 800].map(y => both(path(`M340 ${y}Q420 ${y - 6} 452 ${y + 30}Q420 ${y + 40} 340 ${y + 44}Z`, '#2b2350'))).join('') })
    + ear(326, 370, 316, 140, 450, 262, '#4e4282') + ear(550, 262, 684, 140, 674, 370, '#4e4282')
    + form(id, d, '#4e4282', { dark: '#140c30', o: .3, dx: -30, dy: -24, light: [400, 310, 66, 40], marks: ell(500, 480, 110, 76, '#fbf1de') })
    + eye(424, 382, 62, '#ffb13d', 0, 0, 24) + eye(576, 382, 62, '#ffb13d', 0, 0, 24)
    + line('M372 310Q420 286 464 308M536 308Q580 286 628 310', '#fbf1de', 16)
    + nose(500, 456, 52) + wmouth(500, 484, 40, '#2b2350', 14) + whisk(462, '#fbf1de', 330, 130)
    + both(ell(400, 940, 56, 40, '#fbf1de')));
}

// 20. seen from below, standing on a glass table
{
  const id = 'cat-below', d = 'M500 230C690 230 800 330 800 460C800 590 690 650 500 650S200 590 200 460C200 330 310 230 500 230Z';
  const paw = (x, y, s) => g(ell(0, 0, 108, 100, '#fff3e0') + path('M-50 30Q-48 -16 0 -12Q48 -16 50 30Q44 66 0 52Q-44 66 -50 30Z', '#f27b9b') + [[-68, -28], [-27, -62], [27, -62], [68, -28]].map(([a, b]) => ell(a, b, 21, 27, '#f27b9b')).join(''), `translate(${x} ${y}) scale(${s})`);
  add('below', 'Neeche Se', ['below', 'paws', 'toebeans', 'glasstable', 'chin', 'aqua'], '#4a2a20', '#e6f0fa', '#f27b9b', 'toe beans dekho', '₹24',
    flat('#35c3d6') + path('M0 0H300L0 300ZM1000 520V760L760 1000H520Z', '#62d6e2')
    + ell(500, 700, 300, 280, '#c98d5c') + ell(500, 700, 190, 220, '#f8e2c4')
    + ear(230, 380, 190, 170, 380, 260, '#c98d5c') + ear(620, 260, 810, 170, 770, 380, '#c98d5c')
    + form(id, d, '#c98d5c', { dy: 0, dx: -34, light: [330, 320, 100, 50], marks: ell(500, 600, 270, 160, '#f8e2c4') })
    + eye(352, 350, 62, '#9ccc3c', 14, 24, 30) + eye(648, 350, 62, '#9ccc3c', -14, 24, 30)
    + line('M290 300Q352 262 416 300M584 300Q648 262 710 300', '#4a2a20', 34)
    + path('M416 444Q500 414 584 444Q560 524 500 530Q440 524 416 444Z', '#f27b9b') + ell(464, 464, 17, 24, '#4a2a20') + ell(536, 464, 17, 24, '#4a2a20')
    + line('M500 528V556M420 586Q452 540 500 556Q548 540 580 586', '#4a2a20', 20) + whisk(500, '#4a2a20', 340, 180)
    + paw(330, 750, 1.05) + paw(636, 786, 1.05));
}

// 21. two eyes peeking over the table edge
{
  const id = 'cat-peek', d = 'M180 1000V560C180 400 320 320 500 320S820 400 820 560V1000Z';
  add('peek', 'Chupke Chupke', ['peek', 'hiding', 'spy', 'eyes', 'table', 'mustard', 'yellow'], '#1f1a44', '#fff6dc', '#ffcf2e', 'dekh raha hoon', '₹12',
    flat('#ffc928') + times(6, i => rect(40 + i * 180, 0, 70, 700, '#ffd756'))
    + ear(204, 500, 200, 190, 420, 340, '#2f2a62') + ear(580, 340, 800, 190, 796, 500, '#2f2a62')
    + form(id, d, '#2f2a62', { dark: '#0c0a28', o: .35, dy: 0, light: [330, 430, 110, 60] })
    + eye(370, 530, 118, '#8ee04a', 30, -4, 70) + eye(630, 530, 118, '#8ee04a', 30, -4, 70)
    + rect(0, 660, 1000, 340, '#c2513a') + rect(0, 660, 1000, 56, '#f08a5c') + rect(0, 716, 1000, 24, '#8f3428') + line('M80 830H420M540 912H940', '#a84030', 18)
    + both(ell(284, 672, 82, 58, '#4a4490') + line('M258 690V722M308 690V722', '#1f1a44', 14))
    + path('M790 668Q900 664 918 700Q930 740 920 790Q904 812 892 786Q894 720 850 708Q790 700 790 668Z', '#c26a2c') + drop(906, 850, .7, '#c26a2c')
    + g(path('M-66-130H66L52 0H-52Z', '#1d9e96') + path('M20-130H66L52 0H14Z', '#14807a') + rect(-76, -148, 152, 32, '#5ad0c4', 16) + line('M-62-104Q-120-100-104-60Q-92-32-56-40', '#1d9e96', 24), 'translate(822 668) rotate(24)')
    + ell(690, 640, 66, 46, '#4a4490', -18) + line('M716 612L738 634M728 646L740 660', '#1f1a44', 12)
    + line('M868 460Q900 480 910 512M832 424Q856 432 872 448', '#8f3428', 16));
}

// 22. astronaut
{
  const id = 'cat-astronaut', d = 'M500 330C630 330 710 420 710 520C710 640 620 720 500 720S290 640 290 520C290 420 370 330 500 330Z';
  add('astronaut', 'Space Billi', ['space', 'astronaut', 'helmet', 'galaxy', 'fish', 'navy'], '#1b1d4e', '#e6f0fa', '#ff8a3c', 'houston, meow', '₹29',
    flat('#1b1d4e') + times(34, i => circ((i * 277) % 1000, (i * 431) % 1000, 9 + (i % 3) * 3, i % 4 ? '#fff1b0' : '#8fdcf2'))
    + circ(150, 500, 70, '#e8557a') + ell(150, 500, 118, 24, '#ffb13d', -20)
    + path('M180 1000Q200 760 500 750Q800 760 820 1000Z', '#e8ecf6') + path('M560 752Q800 780 820 1000H640Q660 840 560 752Z', '#b4bcd8')
    + rect(430, 850, 140, 110, '#8f9ac0', 22) + circ(468, 892, 22, '#ff5a5f') + circ(532, 892, 22, '#47c97a') + rect(452, 928, 96, 16, '#1b1d4e', 8)
    + circ(500, 500, 300, '#8fb4ee') + circ(500, 500, 270, '#4a5ab8')
    + ear(306, 450, 318, 270, 440, 344, '#f3a14c') + ear(560, 344, 682, 270, 694, 450, '#f3a14c')
    + form(id, d, '#f3a14c', { dx: -34, dy: -30, light: [390, 400, 70, 45], marks: path('M470 320 500 400 530 320Z', '#c8701e') + ell(500, 640, 110, 70, '#ffe9c8') })
    + eye(420, 490, 72, '#ffd23f', 0, -16, 46) + eye(580, 490, 72, '#ffd23f', 0, -16, 46) + star(452, 448, 26, WHITE) + star(612, 448, 26, WHITE)
    + nose(500, 588, 52) + ell(500, 658, 34, 32, '#6a1a40') + whisk(600, '#fff1d8', 370, 90)
    + line('M266 440Q300 300 430 244', '#ffffff', 30) + line('M720 640Q700 690 660 720', '#ffffff', 22)
    + ell(500, 766, 230, 44, '#ff8a3c') + ell(500, 752, 200, 24, '#ffb066')
    + g(ell(0, 0, 62, 36, '#8fdcf2') + path('M50 0 104-38V38Z', '#8fdcf2') + circ(-28, -8, 11, '#1b1d4e'), 'translate(840 370) rotate(-25)'));
}

// 23. biscuit broke in the chai
{
  const id = 'cat-chai', d = 'M500 240C660 240 760 330 760 440C760 570 650 640 500 640S240 570 240 440C240 330 340 240 500 240Z';
  const bis = 'M-60-40Q-60-56-44-56H44Q60-56 60-40', dot = (x, y) => circ(x, y, 11, '#a9621f');
  add('chai', 'Biscuit Gaya', ['chai', 'biscuit', 'dip', 'tea', 'tragedy', 'cutting', 'peacock'], '#4a200f', '#fff6dc', '#ffc845', 'nooo mera parle', '₹15',
    rays('#0f8a83', '#1ba298', 20, 500, 700)
    + path('M250 1000Q250 620 500 600Q750 620 750 1000Z', '#c97b4a')
    + ear(252, 370, 250, 120, 440, 252, '#d98c52') + ear(560, 252, 750, 120, 748, 370, '#d98c52')
    + form(id, d, '#d98c52', { light: [360, 310, 100, 55], marks: path('M470 230 500 320 530 230Z', '#a85a2a') + ell(500, 550, 140, 90, '#ffe6c6') })
    + eye(390, 410, 94, '#ffc845', 14, 46, 24) + eye(610, 410, 94, '#ffc845', -14, 46, 24)
    + line('M284 340Q352 320 416 268M716 340Q648 320 584 268', '#4a200f', 24)
    + drop(296, 524, .9, '#8fdcf2', 14) + drop(712, 520, .7, '#8fdcf2', -14)
    + nose(500, 506, 60) + path('M430 612Q436 558 500 560Q564 558 570 612Q535 592 500 610Q465 592 430 612Z', '#5a1430') + whisk(530, '#fff1d8', 320, 160)
    + path('M324 720H704L662 960H366Z', '#fff4dc') + path('M340 752H688L655 942H373Z', '#c26a2c') + ell(514, 752, 174, 36, '#e9a55c')
    + g(rect(-52, -66, 104, 96, '#f0b45c', 14) + dot(-22, -34) + dot(22, -4), 'translate(590 728) rotate(28)')
    + path('M470 758Q530 720 590 756T700 750H684Q600 800 470 758Z', '#e9a55c') + line('M440 748Q470 720 500 738M660 716Q690 704 700 724', '#e9a55c', 15)
    + line('M420 830 434 920M514 830V920M608 830 594 920', '#fff4dc', 14)
    + drop(462, 682, .55, '#e9a55c', -34) + drop(690, 672, .65, '#e9a55c', 36)
    + g(path('M-52 40V-90Q-52-106-36-106H36Q52-106 52-90V40L26 18 4 52-20 22Z', '#f0b45c') + dot(-16, -70) + dot(18, -30), 'translate(330 690) rotate(34)')
    + ell(300, 736, 64, 52, '#ffe6c6', -20) + line('M266 748 276 774M296 758 300 786', '#c97b4a', 12) + ell(514, 966, 240, 34, '#e8452f'));
}

// 24. rolled up like a roti roll
{
  const id = 'cat-roti', d = 'M500 250C650 250 740 340 740 450C740 580 640 640 500 640S260 580 260 450C260 340 350 250 500 250Z';
  const wrap = 'M300 560Q500 660 700 560Q790 720 740 900Q640 990 500 990T260 900Q210 720 300 560Z';
  add('roti', 'Kathi Roll', ['roti', 'blanket', 'burrito', 'cozy', 'winter', 'roll', 'red'], '#5a1c22', '#fff6dc', '#f2cd86', 'mat kholo mujhe', '₹25',
    flat('#d9363e') + times(5, i => rect(i * 220 + 20, 0, 80, 1000, '#e65a5a')) + times(5, i => `<rect x="0" y="${i * 220 + 40}" width="1000" height="80" fill="#a8242e" fill-opacity=".45"/>`)
    + ear(274, 390, 272, 140, 440, 266, '#f4efe6') + ear(560, 266, 728, 140, 726, 390, '#5a4a52')
    + form(id, d, '#f4efe6', { dark: '#6a4a68', light: [370, 320, 90, 50], marks: path('M560 240H760V500Q640 470 620 380Q560 350 560 240Z', '#5a4a52') })
    + both(ell(290, 530, 70, 58, '#f4efe6'))
    + both(circ(398, 436, 66, WHITE) + circ(398, 452, 24, '#1d1030') + path('M322 436A76 76 0 0 1 474 436Z', '#cfc0b4') + line('M326 436H470', '#5a1c22', 22))
    + nose(500, 500, 58) + whisk(512, '#5a1c22', 320, 130)
    + form(id + '-w', wrap, '#f2cd86', { dark: '#96531c', light: [350, 680, 80, 50], marks: [[370, 700, 38], [610, 680, 28], [680, 800, 42], [420, 860, 30], [560, 920, 34], [320, 840, 22], [540, 760, 18]].map(([x, y, r]) => ell(x, y, r, r * .72, '#c88438', -20)).join('') })
    + line('M300 566Q500 700 690 850', '#c88438', 26) + line('M300 560Q500 660 700 560', '#fbe2ac', 34)
    + [[330, 586], [396, 616], [604, 618], [668, 590]].map(([x, y], i) => circ(x, y, 46, i % 2 ? '#7ab648' : '#94cc55')).join('')
    + [[362, 612], [640, 614]].map(([x, y]) => ell(x, y, 46, 28, '#c2467e', -8) + ell(x, y, 24, 12, '#f4d6e6', -8)).join('')
    + path('M550 612Q580 668 612 624Z', '#e8452f')
    + path('M476 560Q466 660 502 664Q538 660 528 560Z', TONGUE) + line('M502 584V634', '#d8446c', 12) + line('M426 548Q464 580 500 548Q536 580 574 548', '#5a1c22', 18)
    + path('M286 800Q500 870 722 790L728 880Q500 960 272 888Z', '#7fd3c6') + line('M290 848Q500 914 718 838', '#2a9d8f', 18));
}

// 25. disco glasses
{
  const id = 'cat-disco', d = 'M500 280C640 280 720 350 750 440L850 500 790 530 870 610 790 620 830 700 720 700C690 780 600 810 500 810S310 780 280 700L170 700 210 620 130 610 210 530 150 500 250 440C280 350 360 280 500 280Z';
  add('disco', 'Disco Billa', ['disco', 'glasses', 'party', 'dance', 'cool', 'star', 'purple'], '#2a0f52', '#fde9ef', '#ffd23f', 'i am a dancer', '₹35',
    flat('#2a0f52') + ring(18, (t, i) => `<path transform="translate(500 520) rotate(${t})" d="M0 0-100-900H100Z" fill="${['#ff3f8e', '#2a0f52', '#22c3c9', '#2a0f52', '#ffb52b', '#2a0f52'][i % 6]}"/>`) + circ(500, 540, 380, '#4a1f82')
    + ear(250, 450, 250, 150, 440, 290, '#f6c945') + ear(560, 290, 750, 150, 750, 450, '#f6c945')
    + form(id, d, '#f6c945', { dark: '#a8481c', light: [360, 370, 100, 55], marks: [[450, 340, 22], [500, 372, 26], [556, 338, 20], [280, 640, 18], [720, 650, 18]].map(([x, y, r]) => circ(x, y, r, '#b86a20')).join('') + ell(500, 690, 150, 95, '#fff0c8') })
    + both(path(star5(378, 500, 152), '#ff3f8e') + circ(378, 505, 72, '#22123c') + line('M338 478 372 452', '#22c3c9', 22) + line('M344 514 416 462', '#8ff0ee', 14))
    + line('M446 484Q500 450 554 484', '#ff3f8e', 26)
    + nose(500, 628, 66) + path('M398 684Q500 712 602 684Q580 776 500 778Q420 776 398 684Z', '#5a1440') + path('M420 690Q500 710 580 690L574 714Q500 732 426 714Z', WHITE) + ell(500, 758, 46, 18, TONGUE)
    + star(180, 520, 44, WHITE) + star(830, 400, 56, WHITE) + star(500, 190, 50, WHITE) + star(880, 580, 30, '#ffd23f'));
}
function star5(x, y, r) { return 'M' + times(10, i => { const a = i * Math.PI / 5 - Math.PI / 2, q = i % 2 ? r * .66 : r; return `${f(x + Math.cos(a) * q)} ${f(y + Math.sin(a) * q)}${i < 9 ? ' ' : ''}`; }) + 'Z'; }

// 26. regrets the fish
{
  const id = 'cat-fish', d = 'M500 270C690 270 790 390 790 520C820 680 690 790 500 790S180 680 210 520C210 390 310 270 500 270Z';
  add('fishregret', 'Galti Ho Gayi', ['fish', 'machli', 'regret', 'slap', 'disgust', 'seagreen', 'blue'], '#1d2350', '#e4f3e1', '#ff8a3c', 'yeh kya kha liya', '₹27',
    flat('#1f5fa8') + times(5, i => line(`M-40 ${110 + i * 210}q75 -55 150 0t150 0t150 0t150 0t150 0t150 0t150 0t150 0`, '#3478c4', 30))
    + ear(236, 440, 200, 180, 420, 290, '#b7bfd0') + ear(580, 290, 800, 180, 764, 440, '#b7bfd0')
    + form(id, d, '#b7bfd0', { dark: '#3a3a78', light: [340, 370, 110, 60], marks: path('M420 260 444 370 468 260ZM478 260 500 400 522 260ZM532 260 556 370 580 260Z', '#7f89a8') + ell(500, 670, 170, 110, '#eef1f8') })
    + path('M250 400Q500 250 750 400Q640 350 500 352Q360 350 250 400Z', '#8fb86a')
    + eye(382, 460, 98, '#8bc34a', 10, 36, 16) + eye(618, 460, 98, '#8bc34a', -10, 36, 16)
    + line('M272 372Q360 362 436 310M728 372Q640 362 564 310', '#1d2350', 24)
    + nose(500, 572, 60) + path('M352 668Q500 590 648 668Q640 780 500 782Q360 780 352 668Z', '#4a1a3a')
    + g(path('M-200 0C-150-90 120-110 230 0C120 110-150 90-200 0Z', '#ff8a3c') + path('M-200 0C-150 90 120 110 230 0C100 40-80 40-200 0Z', '#d9601c')
      + path('M-190 0-310-92Q-272 0-310 92Z', '#ff8a3c') + path('M-40-72Q20-140 70-72Z', '#d9601c')
      + circ(140, -20, 40, WHITE) + circ(150, -16, 18, '#1d2350') + line('M104-62 178-48', '#1d2350', 14) + line('M128 36Q166 54 196 24', '#1d2350', 14) + line('M70-60Q40 0 70 60', '#ffc27a', 18), 'translate(496 692) rotate(-6)')
    + path('M398 650 420 712 448 644ZM552 638 578 700 602 640Z', WHITE)
    + drop(778, 350, 1, '#8fdcf2', 24) + drop(214, 372, .7, '#8fdcf2', -30) + whisk(586, '#1d2350', 300, 150));
}

export default D;
