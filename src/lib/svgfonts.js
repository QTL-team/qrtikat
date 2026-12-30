// Loaded only when someone saves an SVG: the fonts travel inside the file so it looks right everywhere.
import latin from '@fontsource-variable/anek-latin/files/anek-latin-latin-wght-normal.woff2?inline';
import deva from '@fontsource-variable/anek-devanagari/files/anek-devanagari-devanagari-wght-normal.woff2?inline';
import gujr from '@fontsource-variable/anek-gujarati/files/anek-gujarati-gujarati-wght-normal.woff2?inline';
import rozha from '@fontsource/rozha-one/files/rozha-one-latin-400-normal.woff2?inline';
import rozhaExt from '@fontsource/rozha-one/files/rozha-one-latin-ext-400-normal.woff2?inline';
const face = (family, src, weight, range) => `@font-face{font-family:"${family}";src:url(${src}) format("woff2");font-weight:${weight};unicode-range:${range}}`;
export function fontCss(text) {
  const out = [face('Anek Latin Variable', latin, '100 800', 'U+0-2FF'), face('Rozha One', rozha, 400, 'U+0-FF'), face('Rozha One', rozhaExt, 400, 'U+20A0-20CF')];
  if (/[\u0900-\u097F]/.test(text)) out.push(face('Anek Devanagari Variable', deva, '100 800', 'U+900-97F,U+200C-200D'));
  if (/[\u0A80-\u0AFF]/.test(text)) out.push(face('Anek Gujarati Variable', gujr, '100 800', 'U+A80-AFF,U+200C-200D'));
  return out.join('');
}
