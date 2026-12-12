import assert from 'node:assert/strict';
import { test } from 'node:test';
import { contentsAfter, inkOn, judge, pending, shuffled } from './praktikumRacik.js';

// golongan darah forward: 3 antiserum (bebas urutan) baru 3 tetes darah (bebas urutan)
const spec = {
  wadah: [{ id: 'a', label: 'A' }, { id: 'b', label: 'B' }],
  bahan: [{ id: 'anti-a', label: 'Anti-A', warna: '#4a78c9' }, { id: 'anti-b', label: 'Anti-B', warna: '#e7c53a' }, { id: 'darah', label: 'Darah', warna: '#b3202a' }, { id: 'nacl', label: 'NaCl', warna: '#ddd' }],
  langkah: [
    { wadah: 'a', bahan: 'anti-a', grup: 1 }, { wadah: 'b', bahan: 'anti-b', grup: 1 },
    { wadah: 'a', bahan: 'darah', grup: 2 }, { wadah: 'b', bahan: 'darah', grup: 2 },
  ],
};
test('pending: kelompok terdepan saja', () => {
  assert.deepEqual(pending(spec, []), [0, 1]);
  assert.deepEqual(pending(spec, [1]), [0]);
  assert.deepEqual(pending(spec, [1, 0]), [2, 3]);
  assert.deepEqual(pending(spec, [1, 0, 2, 3]), []);
});
test('judge: benar dalam urutan bebas di dalam kelompok', () => {
  assert.deepEqual(judge(spec, [], 'b', 'anti-b'), { ok: true, idx: 1 });
  assert.deepEqual(judge(spec, [1], 'a', 'anti-a'), { ok: true, idx: 0 });
});
test('judge: diagnosis kesalahan', () => {
  assert.equal(judge(spec, [], 'b', 'anti-a').kind, 'wadah');   // anti-A benar sekarang, tapi wadahnya A
  assert.equal(judge(spec, [], 'a', 'darah').kind, 'nanti');    // darah belum gilirannya
  assert.equal(judge(spec, [], 'a', 'nacl').kind, 'bahan');     // bukan bahan di protokol
  assert.equal(judge(spec, [0], 'a', 'anti-a').kind, 'sudah');  // sudah dimasukkan dan tidak dipakai lagi
  assert.equal(judge(spec, [0, 1, 2, 3], 'a', 'darah').kind, 'selesai');
});
test('judge: langkah tunggal berurutan ketat', () => {
  const s = { wadah: [{ id: 't' }], bahan: [], langkah: [{ wadah: 't', bahan: 'hcl' }, { wadah: 't', bahan: 'darah' }, { wadah: 't', bahan: 'aq' }] };
  assert.equal(judge(s, [], 't', 'darah').kind, 'nanti');
  assert.equal(judge(s, [], 't', 'hcl').ok, true);
  assert.equal(judge(s, [0], 't', 'aq').kind, 'nanti');
  assert.equal(judge(s, [0, 1], 't', 'aq').ok, true);
});
test('contentsAfter mengikuti urutan pengerjaan', () => {
  const c = contentsAfter(spec, [1, 0, 3]);
  assert.deepEqual(c.a, [{ idx: 0, bahan: 'anti-a' }]);
  assert.deepEqual(c.b, [{ idx: 1, bahan: 'anti-b' }, { idx: 3, bahan: 'darah' }]);
});
test('shuffled: permutasi dan tidak pernah identitas', () => {
  for (let n = 2; n <= 9; n++) for (let seed = 1; seed <= 6; seed++) {
    const a = shuffled(n, seed);
    assert.deepEqual([...a].sort((x, y) => x - y), Array.from({ length: n }, (_, i) => i));
    assert.ok(!a.every((v, i) => v === i), `n=${n} seed=${seed}`);
  }
});
test('inkOn', () => {
  assert.equal(inkOn('#b3202a'), '#ffffff');
  assert.equal(inkOn('#bfe3f2'), '#1a1a1a');
  assert.equal(inkOn('merah'), '#1a1a1a');
});
