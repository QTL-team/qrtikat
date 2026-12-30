import { test } from 'node:test';
import assert from 'node:assert/strict';
import { sheetLayout, makeSheet } from '../src/lib/sheet.js';
import { save, load, clear, makeHistory } from '../src/lib/store.js';

const EPS = 1e-9;
const MARGIN = 10;
const GAP = 4;
const TINY_PNG =
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';

for (const paper of ['a4', 'letter']) {
  for (const w of [25, 35, 50, 70]) {
    test(`layout ${w} mm on ${paper} stays in margins and never overlaps`, () => {
      const h = (w * 1120) / 900;
      const L = sheetLayout({ paper, stampW: w, stampH: h });
      assert.ok(L.count > 0);
      assert.equal(L.items.length, L.count);
      assert.equal(L.count, L.cols * L.rows);

      for (const { x, y } of L.items) {
        assert.ok(x >= MARGIN - EPS && y >= MARGIN - EPS);
        assert.ok(x + w <= L.pageW - MARGIN + EPS && y + h <= L.pageH - MARGIN + EPS);
      }
      // Block is centred: equal left and right space, equal top and bottom space.
      const xs = L.items.map((p) => p.x);
      const ys = L.items.map((p) => p.y);
      assert.ok(Math.abs(Math.min(...xs) - (L.pageW - Math.max(...xs) - w)) < EPS);
      assert.ok(Math.abs(Math.min(...ys) - (L.pageH - Math.max(...ys) - h)) < EPS);

      for (let i = 0; i < L.items.length; i++)
        for (let j = i + 1; j < L.items.length; j++) {
          const a = L.items[i];
          const b = L.items[j];
          const apart = Math.abs(a.x - b.x) >= w + GAP - EPS || Math.abs(a.y - b.y) >= h + GAP - EPS;
          assert.ok(apart, `stamps ${i} and ${j} overlap`);
        }
    });
  }
}

test('oversize stamp gives count 0', () => {
  const L = sheetLayout({ paper: 'a4', stampW: 200, stampH: 100 });
  assert.equal(L.count, 0);
  assert.deepEqual(L.items, []);
  assert.equal(sheetLayout({ paper: 'letter', stampW: 50, stampH: 290 }).count, 0);
});

test('makeSheet returns a non-empty PDF blob', async () => {
  const blob = await makeSheet({ png: TINY_PNG, stampW: 25, stampH: (25 * 1120) / 900, paper: 'a4', cutMarks: true });
  assert.ok(blob instanceof Blob);
  assert.ok(blob.size > 0);
  const head = new TextDecoder().decode(new Uint8Array(await blob.arrayBuffer()).slice(0, 4));
  assert.equal(head, '%PDF');
});

test('makeSheet rejects a stamp that does not fit', async () => {
  await assert.rejects(makeSheet({ png: TINY_PNG, stampW: 300, stampH: 300 }), RangeError);
});

test('history: push, undo, redo, copies', () => {
  const h = makeHistory({ n: 0 });
  assert.equal(h.canUndo(), false);
  assert.equal(h.canRedo(), false);

  const got = h.get();
  got.n = 99;
  assert.equal(h.get().n, 0, 'get returns a copy');

  const input = { n: 1 };
  h.push(input);
  input.n = 50;
  assert.equal(h.get().n, 1, 'push stores a copy');

  h.push({ n: 1 });
  assert.equal(h.canUndo(), true);
  assert.equal(h.undo().n, 0);
  assert.equal(h.canRedo(), true);
  assert.equal(h.redo().n, 1);
  assert.equal(h.canRedo(), false);
});

test('history: equal push is ignored', () => {
  const h = makeHistory({ a: 1, b: [2] });
  h.push({ a: 1, b: [2] });
  assert.equal(h.canUndo(), false);
});

test('history: push after undo drops redo branch', () => {
  const h = makeHistory({ v: 0 });
  h.push({ v: 1 });
  h.push({ v: 2 });
  h.undo();
  h.push({ v: 3 });
  assert.equal(h.canRedo(), false);
  assert.equal(h.get().v, 3);
  assert.equal(h.undo().v, 1);
});

test('history: limit caps stored snapshots', () => {
  const h = makeHistory({ v: 0 }, 3);
  for (let v = 1; v <= 4; v++) h.push({ v });
  assert.equal(h.undo().v, 3);
  assert.equal(h.undo().v, 2);
  assert.equal(h.canUndo(), false);
});

test('storage without localStorage never throws', () => {
  const saved = globalThis.localStorage;
  delete globalThis.localStorage;
  try {
    assert.doesNotThrow(() => save('k', { a: 1 }));
    assert.equal(load('k', 'fallback'), 'fallback');
    assert.doesNotThrow(() => clear('k'));
  } finally {
    if (saved !== undefined) globalThis.localStorage = saved;
  }
});

test('storage uses tikat: prefix and survives a throwing store', () => {
  const saved = globalThis.localStorage;
  const data = new Map();
  globalThis.localStorage = {
    getItem: (k) => (data.has(k) ? data.get(k) : null),
    setItem: (k, v) => data.set(k, String(v)),
    removeItem: (k) => data.delete(k),
  };
  try {
    save('theme', { dark: true });
    assert.equal(data.get('tikat:theme'), '{"dark":true}');
    assert.deepEqual(load('theme', null), { dark: true });
    clear('theme');
    assert.equal(load('theme', 'gone'), 'gone');

    globalThis.localStorage.setItem = () => {
      throw new Error('QuotaExceededError');
    };
    assert.doesNotThrow(() => save('big', 'x'));
    assert.equal(save('big', 'x'), false);
  } finally {
    if (saved === undefined) delete globalThis.localStorage;
    else globalThis.localStorage = saved;
  }
});
