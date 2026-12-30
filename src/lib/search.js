// Search that forgives half words, missing vowels, typos and Hinglish spellings.
// Each query word gets its best score against an item's words; weak matches survive only when nothing better exists.

const WEIGHT = { name: 1, tags: 0.95, cat: 0.95, caption: 0.7 };
const KEEP = 0.78; // for each word, drop matches scoring below this share of the best one

// Every word in a group finds every other. Add a line to teach it new words.
const GROUPS = [
  'cat billi billa kitty kitten manjar', 'dog kutta doggo puppy', 'lion sher', 'tiger sher bagh', 'elephant haathi hathi', 'monkey bandar',
  'cow gaay gai', 'owl ullu', 'parrot tota', 'peacock mor', 'pigeon kabootar', 'camel oont', 'goat bakri', 'frog mendak', 'fish machli', 'bird chidiya',
  'butterfly titli', 'fox lomdi', 'crab kekda', 'squirrel gilehri', 'kite patang', 'flower phool', 'tea chai', 'mango aam', 'food khana', 'egg anda',
  'watermelon tarbooz', 'people log person face chehra', 'grandmother dadi nani granny', 'grandfather dada nana', 'hero superhero super',
  'funny weird silly mazedaar', 'india indian desi', 'pattern design print', 'animals janwar', 'glasses chashma sunglasses goggles', 'rain baarish monsoon',
  'train engine', 'sleep sleepy neend', 'red laal', 'blue neela', 'green hara', 'yellow peela', 'pink gulabi',
];

const clean = (s) => String(s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
const single = (w) => (w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w);
const TEAMS = GROUPS.map((g) => g.split(' ').map((w) => (w.length > 3 && w.endsWith('s') && !w.endsWith('ss') ? w.slice(0, -1) : w)));
const words = (s) => clean(s).split(' ').filter(Boolean).map(single);
// Sound of a word without its vowels: "superhero" and "sprhro" are both "sprhr".
const sound = (w) => w.replace(/ph/g, 'f').replace(/sh/g, 's').replace(/ch/g, 'c').replace(/[kq]/g, 'c').replace(/z/g, 's').replace(/w/g, 'v');
const bones = (w) => sound(w)
  .replace(/^[aeiouy]+/, (m) => m[0]).replace(/(?!^)[aeiouyh]/g, '').replace(/(.)\1+/g, '$1');
const BONES = (w) => { const b = bones(w); return b.length > 1 ? b : null; };

// Edit distance where swapping two neighbouring letters is a smaller slip.
function edits(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1]));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 0.6);
    }
  }
  return d[a.length][b.length];
}

const cache = new Map();
function score(q, w) {
  const key = `${q} ${w}`;
  if (!cache.has(key)) { if (cache.size > 60000) cache.clear(); cache.set(key, Math.max(rate(q, w), viaTeam(q, w))); }
  return cache.get(key);
}
// A misspelt "kity" is close to "kitty", so it should reach "cat" too.
const viaTeam = (q, w) => (q.length < 4 ? 0 : 0.95 * Math.max(0, ...TEAMS.filter((t) => t.includes(w)).flatMap((t) => t.map((x) => (x === w || x === q ? 0 : rate(q, x))))));
function rate(q, w) {
  if (q === w) return 100;
  if (q.length === 1) return w.startsWith(q) ? 80 : 0;
  if (TEAMS.some((g) => g.includes(q) && g.includes(w))) return 92;
  if (w.startsWith(q)) return q.length > 2 ? 86 : 50;
  if (q.length > 2 && w.includes(q)) return 66;
  let best = w.length > 3 && q.startsWith(w) ? 60 : 0; // "superman" still finds "super"
  const a = BONES(q);
  const b = BONES(w);
  const vowels = /[aeiou]/.test(q);
  const [qx, wx] = [sound(q), sound(w)];
  if (a && b && a === b && (!vowels || edits(qx, wx) <= Math.ceil(wx.length / 3))) best = vowels ? 60 : Math.max(50, 72 - (w.length - q.length) * 4);
  else if (a && b && !vowels && a.length > 2 && b.startsWith(a)) best = 56;
  if (best && q[0] !== w[0] && best < 80) best -= 8; // "kity" sounds like "choti" but is nearer to "kitty"
  if (w.length > 2 && (q.length > 4 || (q.length > 2 && q[0] === w[0]))) {
    const allowed = q.length < 6 ? 1 : q.length < 9 ? 2 : 3;
    const slips = Math.min(edits(qx, wx), wx.length > qx.length && qx.length > 3 ? edits(qx, wx.slice(0, qx.length)) + 0.5 : 99) + (q[0] === w[0] ? 0 : 1);
    if (slips <= allowed + 0.5) best = Math.max(best, 69 - slips * 7);
  }
  return best;
}

export function makeSearch(items) {
  const index = items.map((item) => ({
    item,
    fields: [[WEIGHT.name, words(item.name)], [WEIGHT.tags, item.tags.flatMap(words)], [WEIGHT.cat, words(item.cat)], [WEIGHT.caption, words(item.caption)]],
  }));
  const rateItem = (q, fields) => {
    let best = 0;
    for (const [weight, list] of fields) for (const w of list) best = Math.max(best, score(q, w) * weight);
    return best;
  };

  return function search(query = '', { cat } = {}) {
    const pool = cat && cat !== 'all' ? index.filter((e) => e.item.cat === cat) : index;
    const qs = words(query);
    if (!qs.length) return pool.map((e) => e.item);
    const joined = qs.length > 1 ? single(qs.join('')) : null;

    // One row of scores per query word, with that word's weak matches cleared when stronger ones exist.
    const row = (q) => { const line = pool.map((e) => rateItem(q, e.fields)); const best = Math.max(0, ...line); return line.map((n) => (n >= best * KEEP ? n : 0)); };
    const rows = qs.map(row);
    const whole = joined ? row(joined) : null; // "super hero" is also "superhero"
    const hits = pool.map(({ item }, at) => {
      const each = rows.map((line) => line[at]);
      const asOne = whole?.[at] ?? 0;
      return { item, at, matched: asOne ? qs.length : each.filter(Boolean).length, points: Math.max(asOne * 1.05, each.reduce((a, b) => a + b, 0) / qs.length) };
    });
    const most = Math.max(0, ...hits.map((h) => h.matched));
    return most ? hits.filter((h) => h.matched === most).sort((a, b) => b.points - a.points || a.at - b.at).map((h) => h.item) : [];
  };
}

// Words worth trying when a search finds nothing: the closest ones, or else the most common tags.
export function suggest(items, query) {
  const q = words(query).join('');
  const count = new Map();
  for (const item of items) for (const w of new Set(item.tags.flatMap(words))) count.set(w, (count.get(w) ?? 0) + 1);
  const all = [...count.keys()];
  const close = q ? all.map((w) => [w, edits(q, w)]).filter(([w, d]) => d <= Math.max(1, Math.min(q.length, w.length) / 2)).sort((a, b) => a[1] - b[1]).map(([w]) => w) : [];
  return (close.length ? close : all.sort((a, b) => count.get(b) - count.get(a))).slice(0, 5);
}
