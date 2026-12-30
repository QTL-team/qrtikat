import { test } from 'node:test';
import assert from 'node:assert/strict';
import { makeSearch, suggest } from '../src/lib/search.js';

const FIXTURE = [
  { id: 'cat-1', name: 'Sleepy Kitten', cat: 'cats', tags: ['billi', 'sleepy'], caption: 'A sleepy kitten curled up' },
  { id: 'cat-2', name: 'Weird Cat Face', cat: 'cats', tags: ['cat', 'funny', 'face'], caption: 'Cat with a weird face' },
  { id: 'cat-3', name: 'Kitty Sunglasses', cat: 'cats', tags: ['cat', 'kitty', 'cool'], caption: 'Cool cat in shades' },
  { id: 'cat-4', name: 'Cat Ninja', cat: 'cats', tags: ['cat', 'ninja'], caption: 'Ninja cat in the night' },
  { id: 'dog-1', name: 'Happy Puppy', cat: 'animals', tags: ['dog', 'puppy', 'kutta'], caption: 'Happy dog running' },
  { id: 'ele-1', name: 'Elephant Parade', cat: 'animals', tags: ['elephant', 'haathi'], caption: 'Big elephant walking' },
  { id: 'lion-1', name: 'Lion Prince', cat: 'animals', tags: ['lion', 'sher'], caption: 'Royal lion' },
  { id: 'tiger-1', name: 'Tiger Stripes', cat: 'animals', tags: ['tiger', 'sher'], caption: 'Striped tiger' },
  { id: 'mon-1', name: 'Bandar Swing', cat: 'animals', tags: ['monkey', 'bandar'], caption: 'Monkey on a swing' },
  { id: 'owl-1', name: 'Wise Owl', cat: 'animals', tags: ['owl', 'ullu'], caption: 'Night owl' },
  { id: 'pea-1', name: 'Peacock Mor', cat: 'animals', tags: ['peacock', 'mor'], caption: 'Peacock feathers' },
  { id: 'cow-1', name: 'Gaay Cow', cat: 'animals', tags: ['cow', 'gai'], caption: 'Cow in a field' },
  { id: 'sup-1', name: 'Superhero Girl', cat: 'heroes', tags: ['superhero', 'hero'], caption: 'Girl with a cape' },
  { id: 'sup-2', name: 'Cape Hero', cat: 'heroes', tags: ['hero', 'cape'], caption: 'Hero in the wind' },
  { id: 'sup-3', name: 'Iron Suit', cat: 'heroes', tags: ['hero', 'iron'], caption: 'Armoured hero' },
  { id: 'face-1', name: 'Smiling Face', cat: 'people', tags: ['people', 'face', 'smile'], caption: 'Happy face of a person' },
  { id: 'ppl-1', name: 'Grandma Portrait', cat: 'people', tags: ['people', 'person'], caption: 'Old lady portrait' },
  { id: 'ppl-2', name: 'Dancer Silhouette', cat: 'people', tags: ['people'], caption: 'Dancer in motion' },
  { id: 'ind-1', name: 'Taj Mahal', cat: 'india', tags: ['india', 'desi', 'monument'], caption: 'Indian monument' },
  { id: 'ind-2', name: 'Rangoli Flower', cat: 'india', tags: ['india', 'phool', 'flower'], caption: 'Traditional rangoli' },
  { id: 'ind-3', name: 'Patang Kite', cat: 'india', tags: ['kite', 'patang'], caption: 'Kite flying on rooftop' },
  { id: 'food-1', name: 'Chai Cup', cat: 'food', tags: ['tea', 'chai'], caption: 'Hot masala chai' },
  { id: 'food-2', name: 'Mango Plate', cat: 'food', tags: ['mango', 'aam', 'food'], caption: 'Fresh mango' },
  { id: 'pat-1', name: 'Paisley Pattern', cat: 'patterns', tags: ['pattern', 'design'], caption: 'Repeating paisley design' },
  { id: 'pat-2', name: 'Sùn Mandala', cat: 'patterns', tags: ['pattern', 'mandala'], caption: 'Circular print' },
];

const search = makeSearch(FIXTURE);
const ids = (results) => results.map((item) => item.id);
const sortedIds = (results) => ids(results).sort();

test('empty query returns every item in original order', () => {
  assert.deepEqual(ids(search('')), FIXTURE.map((item) => item.id));
  assert.deepEqual(ids(search('   ')), FIXTURE.map((item) => item.id));
});

test('cat option: all or missing means everything, a name limits the results', () => {
  assert.equal(search('', { cat: 'all' }).length, FIXTURE.length);
  assert.deepEqual(ids(search('', { cat: 'animals' })), [
    'dog-1', 'ele-1', 'lion-1', 'tiger-1', 'mon-1', 'owl-1', 'pea-1', 'cow-1',
  ]);
  assert.ok(search('cat', { cat: 'animals' }).every((item) => item.cat === 'animals'));
});

test('normalises case, accents, punctuation and hyphens', () => {
  assert.deepEqual(ids(search('sun mandala')), ['pat-2']);
  assert.deepEqual(ids(search('sún mandala')), ['pat-2']);
  assert.deepEqual(ids(search('taj-mahal')), ['ind-1']);
  assert.deepEqual(ids(search('TAJ!!')), ['ind-1']);
  assert.deepEqual(ids(search('cat!!!')), ids(search('cat')));
});

test('plural s is ignored on both sides', () => {
  assert.deepEqual(ids(search('cats')), ids(search('cat')));
  assert.equal(ids(search('kittens'))[0], 'cat-1');
  assert.ok(ids(search('faces')).includes('face-1'));
});

test('prefix and contains matches find half words', () => {
  assert.deepEqual(ids(search('sleep')), ['cat-1']);
  assert.ok(ids(search('phant')).includes('ele-1'));
});

test('exact word in the name ranks above a tag match', () => {
  const results = ids(search('hero'));
  assert.ok(results.indexOf('sup-2') < results.indexOf('sup-1'));
});

test('ties keep the original order', () => {
  const results = ids(search('face'));
  assert.ok(results.indexOf('cat-2') < results.indexOf('face-1'));
});

test('joined words match with or without a space', () => {
  assert.equal(ids(search('super hero'))[0], 'sup-1');
  assert.equal(ids(search('Super Hero'))[0], 'sup-1');
  assert.equal(ids(search('superhero'))[0], 'sup-1');
  assert.equal(ids(search('sup erhero'))[0], 'sup-1');
});

test('typo budgets: 1 edit for 3-5 letters, 2 for 6-8', () => {
  assert.ok(ids(search('elefn')).includes('ele-1'));
  assert.ok(ids(search('lino')).includes('lion-1'));
  assert.ok(ids(search('silhoett')).includes('ppl-2'));
  assert.deepEqual(search('lxxn'), []);
});

test('typo also checks a prefix of the same length', () => {
  assert.deepEqual(ids(search('elefn')), ['ele-1']);
});

test('consonant skeleton finds words by their consonants', () => {
  assert.deepEqual(ids(search('elfnt')), ['ele-1']);
  const cats = ids(search('ct'));
  assert.ok(cats.includes('cat-2') && cats.includes('cat-4'));
  assert.equal(ids(search('spr hro'))[0], 'sup-1');
});

test('flood guard: typo and skeleton matches drop when a strong match exists', () => {
  assert.deepEqual(sortedIds(search('cat')), ['cat-1', 'cat-2', 'cat-3', 'cat-4']);
  assert.deepEqual(sortedIds(search('mon')), ['ind-1', 'mon-1']);
  assert.ok(!ids(search('mon')).includes('sup-3'));
});

test('a typo is kept when nothing matches the word strongly', () => {
  assert.ok(ids(search('kiity')).includes('cat-3'));
});

test('one-letter query matches only word starts', () => {
  const words = (item) => [item.name, ...item.tags, item.caption].join(' ').toLowerCase().split(/[\s-]+/);
  const starts = search('l');
  assert.ok(starts.includes(FIXTURE[6]));
  assert.ok(starts.every((item) => words(item).some((word) => word.startsWith('l'))));
  assert.deepEqual(search('x'), []);
});

test('every query word must match, otherwise the best partial matches win', () => {
  assert.deepEqual(ids(search('cat sleepy')), ['cat-1']);
  const partial = ids(search('cat elephant'));
  assert.ok(partial.includes('ele-1') && partial.includes('cat-2'));
});

test('junk query returns nothing', () => {
  assert.deepEqual(search('xyzqq'), []);
});

test('Hinglish synonyms from the table', () => {
  assert.ok(ids(search('chai')).includes('food-1'));
  assert.ok(ids(search('tea')).includes('food-1'));
  assert.ok(ids(search('hathi')).includes('ele-1'));
  assert.deepEqual(sortedIds(search('sher')), ['lion-1', 'tiger-1']);
  assert.ok(ids(search('janwar')).includes('lion-1'));
  assert.ok(ids(search('desi')).includes('ind-1'));
  assert.ok(ids(search('khana')).includes('food-2'));
});

test('synonyms work in both directions', () => {
  const small = makeSearch([
    { id: 'a', name: 'Sleepy Kitten', cat: 'misc', tags: ['billi'], caption: '' },
    { id: 'b', name: 'Night Owl', cat: 'misc', tags: ['cat'], caption: '' },
  ]);
  assert.ok(ids(small('cat')).includes('a'));
  assert.ok(ids(small('billi')).includes('b'));
});

test('suggest: close words come first, nothing close gives the most common tags', () => {
  const close = suggest(FIXTURE, 'elefnt');
  assert.equal(close[0], 'elephant');
  assert.ok(close.length <= 5);

  const common = suggest(FIXTURE, 'xyzqq');
  assert.equal(common.length, 5);
  assert.ok(common.includes('cat') && common.includes('people'));
  assert.deepEqual(suggest(FIXTURE, ''), common);
});

test('140 items search in under 5 ms on average', () => {
  const library = Array.from({ length: 140 }, (_, i) => {
    const base = FIXTURE[i % FIXTURE.length];
    return { ...base, id: `${base.id}-${i}`, name: `${base.name} ${i}` };
  });
  const bigSearch = makeSearch(library);
  const queries = [
    'cat', 'elefn', 'super hero', 'spr hro', 'ct', 'janwar', 'kiity', 'xyzqq',
    'sun mandala', 'l', 'mon', 'elephant haathi', 'silhoett', 'chai',
  ];
  for (const query of queries) bigSearch(query);

  const runs = 20;
  const start = performance.now();
  for (let run = 0; run < runs; run += 1) {
    for (const query of queries) bigSearch(query);
  }
  const average = (performance.now() - start) / (runs * queries.length);
  assert.ok(average < 5, `average ${average.toFixed(3)} ms`);
});

test('the real library answers the way people type', async () => {
  const { DESIGNS, CATS } = await import('../src/designs/index.js');
  const find = makeSearch(DESIGNS);
  const all = (q, ok) => { const r = find(q); assert.ok(r.length, `${q} finds nothing`); r.slice(0, 5).forEach((d) => assert.ok(ok(d), `${q} gave ${d.id}`)); };
  for (const q of ['cat', 'ct', 'cta', 'billi', 'bili', 'kitty', 'kittn']) all(q, (d) => d.cat === 'cats' || d.tags.includes('cat'));
  for (const q of ['superhero', 'super hero', 'spr hro', 'suprhero', 'sup erhero', 'supehero']) all(q, (d) => d.cat === 'heroes' || /hero/i.test(d.name));
  assert.equal(find('elefnt')[0].id, 'animal-elephant');
  assert.equal(find('hathi')[0].id, 'animal-elephant');
  assert.equal(find('samsa')[0].id, 'food-samosa');
  all('dgo', (d) => d.tags.some((t) => /dog|kutta|puppy/.test(t)));
  all('chsma', (d) => d.tags.some((t) => /glass|chashma|goggles/.test(t)));
  assert.ok(find('sher').some((d) => d.id === 'animal-tiger') && find('sher').some((d) => d.id === 'animal-lion'));
  assert.deepEqual(find('qqqxz'), []);
  assert.ok(DESIGNS.length > 100);
  assert.equal(new Set(DESIGNS.map((d) => d.id)).size, DESIGNS.length);
  for (const d of DESIGNS) assert.ok(CATS.some(([k]) => k === d.cat), d.id);
});
