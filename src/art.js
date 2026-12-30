// Six original pictures as SVG, drawn on a 1000 x 1000 square.
// The QR corners cover the top-left, top-right and bottom-left, so each subject sits centre and lower right.
const TAU = Math.PI * 2;
const f = n => +n.toFixed(1);
const ring = (n, fn) => Array.from({ length: n }, (_, i) => fn(i * 360 / n, i)).join('');
const svg = body => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="1000" height="1000">${body}</svg>`;
const rect = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
const circ = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;

function patang() {
  const kite = (x, y, s, r, a, b, c) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0-250 220 0 0 250-220 0Z" fill="${a}"/><path d="M0-250 220 0H0ZM0 250-220 0H0Z" fill="${b}"/><circle r="66" fill="${c}"/><path d="M0 232 70 330H-70Z" fill="${b}"/><path d="M-220 0Q0-190 220 0" fill="none" stroke="${c}" stroke-width="10"/></g>`;
  const roofs = [[0, 850, 190], [190, 800, 130], [320, 880, 170], [490, 830, 150], [640, 870, 130], [770, 790, 230]];
  return svg(rect(0, 0, 1000, 1000, '#4fb4d8') + `<path d="M0 420Q250 340 500 420T1000 400V1000H0Z" fill="#8fd0e0"/><path d="M0 640Q250 560 500 640T1000 610V1000H0Z" fill="#ffd9a0"/>`
    + circ(770, 660, 104, '#ff8f4a')
    + `<path d="M470 700Q520 860 380 1000M842 470Q900 700 850 800" fill="none" stroke="#fff" stroke-width="6"/>`
    + kite(490, 430, 1.02, 14, '#e2293f', '#ffc52e', '#fff') + kite(845, 400, .42, -18, '#7a3fc0', '#ff7bac', '#fff') + kite(205, 580, .4, -10, '#0f9d7a', '#fff1a8', '#e2293f')
    + roofs.map(([x, y, w], i) => rect(x, y, w + 1, 210, ['#b5446e', '#8f3a78', '#c65a5a'][i % 3]) + rect(x + w * .35, y + 40, 30, 46, '#ffd97a')).join(''));
}

function genda() {
  const layer = (n, r, w, c, off = 0) => ring(n, a => `<path transform="rotate(${f(a + off)})" d="M0 0C${-w} ${-r * .45} ${-w} ${-r * .92} ${-w * .35} ${-r * .96}Q0 ${-r * .86} ${w * .35} ${-r * .96}C${w} ${-r * .92} ${w} ${-r * .45} 0 0Z" fill="${c}"/>`);
  const bloom = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})">${layer(16, 400, 92, '#e8590c')}${layer(16, 350, 82, '#ff8a14', 11)}${layer(14, 280, 72, '#ffab1f', 4)}${layer(12, 205, 58, '#ffc83d', 12)}${layer(9, 125, 46, '#ff9a1a')}${circ(0, 0, 34, '#d94f0a')}</g>`;
  const leaf = (x, y, r, s) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0C110-110 120-280 0-400C-120-280-110-110 0 0Z" fill="#12805c"/><path d="M0-20V-350M0-120 52-180M0-120-52-180M0-210 46-266M0-210-46-266" stroke="#7fd1a2" stroke-width="11" fill="none"/></g>`;
  return svg(rect(0, 0, 1000, 1000, '#e83e7b') + ring(18, (a, i) => i % 2 ? '' : `<path transform="translate(500 520) rotate(${f(a)})" d="M0 0-124-1000H124Z" fill="#f4649a"/>`)
    + leaf(560, 560, 118, 1.25) + leaf(520, 560, 158, 1.2) + leaf(480, 470, -98, 1.2) + leaf(530, 470, 48, 1.15) + leaf(480, 540, -140, 1.05) + bloom(500, 510, .96) + bloom(872, 872, .34));
}

function chaap() {
  const buti = (x, y, flip, a, b) => `<g transform="translate(${x} ${y}) scale(${flip ? -1 : 1} 1)"><path d="M-6 96C-92 74-96-18-34-70C-6-94 34-90 44-58C52-32 24-18 12-34C40 22 62 84-6 96Z" fill="${a}"/><path d="M-10 66C-54 48-54-6-22-36C-14 6 22 44-10 66Z" fill="${b}"/>${[[-78, 60], [-94, 14], [-84, -34], [-52, -78], [-4, -112]].map(([p, q]) => circ(p, q, 8, a)).join('')}<path d="M-6 96Q0 122 26 130" stroke="${a}" stroke-width="8" fill="none"/></g>`;
  const dot4 = (x, y, c) => [[0, -17], [17, 0], [0, 17], [-17, 0]].map(([a, b]) => circ(x + a, y + b, 9, c)).join('');
  let s = rect(0, 0, 1000, 1000, '#24407f');
  for (let r = 0; r < 5; r++) for (let c = -1; c < 5; c++) {
    const x = 125 + c * 250 + (r % 2) * 125, y = 90 + r * 205;
    s += buti(x, y, r % 2, (r + c) % 2 ? '#f6d9a5' : '#f07f5a', (r + c) % 2 ? '#d8433b' : '#ffe9c2') + dot4(x + 125, y, '#8fb3e6');
  }
  return svg(s);
}

function chai() {
  const flute = [0, 1, 2, 3, 4].map(i => `<path d="M${382 + i * 54} 560 ${396 + i * 47} 810" stroke="#fff" stroke-opacity=".5" stroke-width="13"/>`).join('');
  const steam = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 0C-70-60 60-110 0-180C-50-240 40-280 10-340" fill="none" stroke="#fff3d6" stroke-width="30" stroke-linecap="round"/>`;
  return svg(rect(0, 0, 1000, 1000, '#0f8a83') + ring(20, (a, i) => i % 2 ? '' : `<path transform="translate(500 600) rotate(${f(a)})" d="M0 0-150-1100H150Z" fill="#1ba298"/>`)
    + circ(500, 560, 372, '#ffc845') + circ(500, 560, 330, '#ffd873') + steam(430, 400, .82) + steam(510, 380, 1) + steam(590, 400, .82)
    + `<ellipse cx="500" cy="858" rx="318" ry="62" fill="#c93f3a"/><ellipse cx="500" cy="844" rx="262" ry="42" fill="#f07a5c"/>`
    + `<path d="M338 420H662L618 850H382Z" fill="#fff4dc"/><path d="M351 500H649L612 836H388Z" fill="#c26a2c"/><path d="M351 500H649L645 540H355Z" fill="#e9a55c"/>${flute}<path d="M338 420H662L659 448H341Z" fill="#fff"/>`
    + `<g transform="rotate(-16 800 800)"><rect x="700" y="742" width="210" height="112" rx="18" fill="#e2a04a"/><rect x="718" y="760" width="174" height="76" rx="10" fill="none" stroke="#a9621f" stroke-width="8"/>${[745, 785, 825, 865].map(x => circ(x, 798, 9, '#a9621f')).join('')}</g>`);
}

function mor() {
  const plume = (a, r, s) => `<g transform="translate(500 800) rotate(${f(a)})"><path d="M0-90V${-r}" stroke="#1c8a62" stroke-width="12"/><g transform="translate(0 ${-r}) scale(${s})"><path d="M0 110C-84 60-80-60 0-112C80-60 84 60 0 110Z" fill="#1f9d6b"/><path d="M0 74C-56 40-54-42 0-76C54-42 56 40 0 74Z" fill="#ffc22e"/><path d="M0 52C-38 26-38-28 0-50C38-28 38 26 0 52Z" fill="#17a9b8"/><circle cy="4" r="20" fill="#273a9b"/></g></g>`;
  const fan = (n, spread, r, s) => Array.from({ length: n }, (_, i) => plume(-spread + 2 * spread * i / (n - 1), r, s)).join('');
  return svg(rect(0, 0, 1000, 1000, '#ff9f68') + circ(500, 800, 760, '#ffb886') + fan(13, 92, 640, .98) + fan(11, 84, 465, .84) + fan(9, 76, 310, .68)
    + `<path d="M0 930Q500 850 1000 930V1000H0Z" fill="#b83a68"/><path d="M470 960C360 930 350 760 440 690C490 650 470 590 462 540C454 480 500 440 548 456C590 470 596 520 566 552C552 640 640 700 622 820C612 910 560 960 470 960Z" fill="#2446a8"/><path d="M470 900C420 850 430 770 486 730C540 780 550 860 510 920Z" fill="#4d7be0"/><path d="M584 498 654 520 580 532Z" fill="#ffc22e"/>${circ(534, 500, 21, '#fff')}${circ(538, 501, 10, '#1b2350')}<path d="M510 456 486 372M524 452 520 360M540 454 556 372" stroke="#2446a8" stroke-width="9"/>${circ(484, 366, 15, '#ffc22e')}${circ(520, 352, 15, '#ffc22e')}${circ(558, 366, 15, '#ffc22e')}`);
}

function diya() {
  const lamp = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0-330C120-190 104-60 0-30C-104-60-120-190 0-330Z" fill="#ff8c1a"/><path d="M0-250C78-160 66-70 0-46C-66-70-78-160 0-250Z" fill="#ffd23f"/><path d="M0-160C36-112 32-72 0-58C-32-72-36-112 0-160Z" fill="#fff6d0"/><path d="M-290-40Q0 40 290-40C262 130 130 180 0 180S-262 130-290-40Z" fill="#e4572e"/><path d="M-290-40Q0 40 290-40Q200 12 0 14T-290-40Z" fill="#8c2340"/>${[-180, -90, 0, 90, 180].map(p => circ(p, 78 - Math.abs(p) * .16, 20, '#ffd23f')).join('')}<path d="M-110 176H110L84 214H-84Z" fill="#c23a2a"/></g>`;
  const rays = ring(24, a => `<path transform="translate(500 470) rotate(${f(a)})" d="M0-352-16-430 0-474 16-430Z" fill="#ff7bac"/>`);
  const stars = Array.from({ length: 26 }, (_, i) => { const a = i * 2.4, r = 500 + (i * 37) % 170; return circ(f(500 + Math.cos(a % TAU) * r), f(470 + Math.sin(a % TAU) * r), 9, '#ffd23f'); }).join('');
  return svg(rect(0, 0, 1000, 1000, '#4a2a8c') + stars + circ(500, 470, 330, '#6a3db3') + circ(500, 470, 250, '#9a4bc0') + circ(500, 470, 165, '#e07aa8') + rays
    + `<path d="M0 850Q500 780 1000 850V1000H0Z" fill="#2f1b66"/>` + lamp(500, 640, 1.02) + lamp(858, 868, .36) + lamp(300, 902, .26));
}

function auto() {
  const cloud = (x, y, s) => `<path transform="translate(${x} ${y}) scale(${s})" d="M-110 40C-160 40-160-20-108-24C-100-80-20-84-4-40C30-70 90-50 84-6C130-2 126 40 90 40Z" fill="#fff" fill-opacity=".75"/>`;
  return svg(rect(0, 0, 1000, 1000, '#ff8fa8') + circ(500, 470, 390, '#ffb3a0') + circ(500, 470, 290, '#ffd0a4') + cloud(330, 260, .7) + cloud(880, 420, .7)
    + rect(0, 780, 1000, 220, '#5b4a9c') + [60, 320, 580, 840].map(x => rect(x, 900, 130, 20, '#ffd23f')).join('')
    + `<ellipse cx="500" cy="862" rx="330" ry="34" fill="#43367d"/><rect x="232" y="730" width="72" height="130" rx="26" fill="#2b2459"/><rect x="696" y="730" width="72" height="130" rx="26" fill="#2b2459"/><rect x="462" y="740" width="76" height="140" rx="30" fill="#2b2459"/>`
    + `<path d="M262 330Q270 210 400 200H600Q730 210 738 330L752 400H248Z" fill="#ffc62b"/><path d="M262 330Q270 210 400 200H460Q330 226 320 400H248Z" fill="#ffdb6b"/>`
    + `<path d="M262 400H738L752 580H248Z" fill="#7fd3e6"/><path d="M340 400H470L400 580H270Z" fill="#b6e9f2"/><path d="M262 400H738V424H262Z" fill="#17705a"/><path d="M490 400H510V580H490Z" fill="#17705a"/>`
    + `<path d="M226 570H774Q800 700 730 800H270Q200 700 226 570Z" fill="#1f9d74"/><path d="M226 570H774L778 606H222Z" fill="#ffc62b"/><path d="M430 606H570L548 800H452Z" fill="#27b487"/>`
    + circ(500, 690, 58, '#fff3c9') + circ(500, 690, 40, '#ffd23f') + circ(300, 690, 30, '#ff7a3c') + circ(700, 690, 30, '#ff7a3c')
    + `<path d="M222 470H168M778 470H832" stroke="#17705a" stroke-width="14"/><rect x="124" y="430" width="52" height="84" rx="16" fill="#17705a"/><rect x="824" y="430" width="52" height="84" rx="16" fill="#17705a"/>`
    + `<path d="M330 236Q500 300 670 236" fill="none" stroke="#e83e7b" stroke-width="10"/>${[350, 410, 470, 530, 590, 650].map((x, i) => circ(x, [246, 262, 270, 270, 262, 246][i], 17, i % 2 ? '#ff7a3c' : '#e83e7b')).join('')}`);
}

export const ARTS = [
  { id: 'patang', cat: 'india', tags: ['kite','patang','uttarayan','makar sankranti','sky','festival','blue'], accent: '#ffc52e', name: 'Patang', svg: patang(), ink: '#22265e', paper: '#fffdf6', caption: 'kaipo che!', price: '₹14' },
  { id: 'genda', cat: 'india', tags: ['flower','phool','genda','marigold','orange','pink','festival'], accent: '#ffb01f', name: 'Genda', svg: genda(), ink: '#6d1238', paper: '#fff6dc', caption: 'phool bhejo', price: '₹11' },
  { id: 'chai', cat: 'india', tags: ['chai','tea','cutting','glass','drink','biscuit','teal'], accent: '#ffc845', name: 'Chai', svg: chai(), ink: '#5a2410', paper: '#fffdf6', caption: 'ek cutting?', price: '₹10' },
  { id: 'mor', cat: 'india', tags: ['peacock','mor','bird','feather','animal','orange','blue'], accent: '#ffc22e', name: 'Mor', svg: mor(), ink: '#1f2d7a', paper: '#fde9ef', caption: 'nacho zara', price: '₹21' },
  { id: 'auto', cat: 'india', tags: ['auto','rickshaw','tuktuk','traffic','ride','green','yellow'], accent: '#ffc62b', name: 'Auto', svg: auto(), ink: '#35175f', paper: '#fffdf6', caption: 'meter se chalo', price: '₹30' },
  { id: 'chaap', cat: 'india', tags: ['paisley','block print','pattern','ambi','cloth','indigo','blue'], accent: '#f07f5a', name: 'Chaap', svg: chaap(), ink: '#1b2f66', paper: '#e6f0fa', caption: 'haath ka kaam', price: '₹25' },
  { id: 'diya', cat: 'india', tags: ['diya','diwali','lamp','light','festival','purple'], accent: '#ff8c1a', name: 'Diya', svg: diya(), ink: '#35175f', paper: '#fff6dc', caption: 'roshni lelo', price: '₹51' }
];
export const toDataUri = s => 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
