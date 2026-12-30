// Small drawing helpers shared by every design file. All drawings are SVG on a 1000 x 1000 square.
export const f = n => +(+n).toFixed(1);
export const svg = body => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 1000" width="1000" height="1000">${body}</svg>`;
export const rect = (x, y, w, h, c, r = 0) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}"${r ? ` rx="${r}"` : ''} fill="${c}"/>`;
export const circ = (x, y, r, c) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${c}"/>`;
export const ell = (x, y, rx, ry, c, rot = 0) => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${c}"${rot ? ` transform="rotate(${rot} ${f(x)} ${f(y)})"` : ''}/>`;
export const path = (d, c) => `<path d="${d}" fill="${c}"/>`;
export const line = (d, c, w = 14) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
export const g = (body, t) => `<g transform="${t}">${body}</g>`;
// The body, plus its mirror image across the centre line x = 500. Draw one ear or eye, get two.
export const both = body => body + `<g transform="matrix(-1 0 0 1 1000 0)">${body}</g>`;
export const times = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
export const ring = (n, fn) => times(n, i => fn(i * 360 / n, i));
// Clip a body to a shape, for shading planes that must stay inside a form. Give every clip its own id.
export const clip = (id, d, body) => `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${body}</g>`;
// Backgrounds
export const flat = c => rect(0, 0, 1000, 1000, c);
export const rays = (a, b, n = 20, x = 500, y = 520) => flat(a) + ring(n, (t, i) => i % 2 ? '' : `<path transform="translate(${x} ${y}) rotate(${f(t)})" d="M0 0L${f(-1100 * Math.tan(Math.PI / n))} -1100H${f(1100 * Math.tan(Math.PI / n))}Z" fill="${b}"/>`);
export const halo = (a, b, c, r = 400) => flat(a) + circ(500, 520, r, b) + (c ? circ(500, 520, r * .78, c) : '');
export const dots = (a, b, step = 125, r = 16) => flat(a) + times(9, y => times(9, x => circ(x * step + (y % 2) * step / 2, y * step, r, b)));
export const stripes = (a, b, w = 90, rot = 45) => flat(a) + `<g transform="rotate(${rot} 500 500)">${times(18, i => i % 2 ? '' : rect(-300 + i * w, -300, w, 1600, b))}</g>`;
