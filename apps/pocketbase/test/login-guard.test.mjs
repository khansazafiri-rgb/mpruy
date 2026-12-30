import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

const g = createRequire(import.meta.url)('../pb_hooks/lib/loginGuard.js');
const toko = () => { const m = new Map(); return { m, setFunc: (k, f) => m.set(k, f(m.get(k))), remove: (k) => m.delete(k), getAll: () => Object.fromEntries(m) }; };

test('10 percobaan boleh, ke-11 ditolak, terbuka lagi setelah 15 menit', () => {
  const s = toko(), k = g.keyOf('Budi ', '1.1.1.1');
  for (let i = 0; i < g.MAX; i++) assert.equal(g.attempt(s, k, 1000), true);
  assert.equal(g.attempt(s, k, 1000), false);
  assert.equal(g.attempt(s, k, 1000 + g.WINDOW_MS + 1), true);
});

test('IP lain dan akun lain punya hitungan sendiri; login berhasil menghapus hitungan', () => {
  assert.notEqual(g.keyOf('budi', '1.1.1.1'), g.keyOf('budi', '2.2.2.2'));
  assert.equal(g.keyOf('BUDI', '1.1.1.1'), g.keyOf('budi', '1.1.1.1'));
  const s = toko(), k = g.keyOf('budi', '1.1.1.1');
  for (let i = 0; i < 9; i++) g.attempt(s, k, 1000);
  g.reset(s, k);
  for (let i = 0; i < g.MAX; i++) assert.equal(g.attempt(s, k, 1000), true);
});

test('pembersihan hanya menghapus hitungan login yang kedaluwarsa', () => {
  const s = toko(); s.m.set('lain', 'x');
  g.attempt(s, g.keyOf('lama', 'a'), 0); g.attempt(s, g.keyOf('baru', 'a'), g.WINDOW_MS);
  g.sweep(s, g.WINDOW_MS + 1);
  assert.deepEqual([...s.m.keys()], ['lain', g.keyOf('baru', 'a')]);
});
