import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { filterSoal, hasOptions, idToGroup, keyBadge, parseLink, qcNote, statsOf, statusOf, toQuestion } from './paSoal.js';

const SOAL = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../../pocketbase/content/catatan-pa/content/soal');
const load = (f) => JSON.parse(fs.readFileSync(path.join(SOAL, f), 'utf8'));

test('toQuestion: format MEDCOEL, kunci dan penjelasan per opsi dipertahankan', () => {
  const raw = load('03-inflammation.json').soal[3];
  const q = toQuestion(raw);
  assert.equal(q.qtype, 'A');
  assert.deepEqual(q.options.map((o) => o.label), ['A', 'B', 'C', 'D', 'E']);
  assert.equal(q.options[1].text, raw.opsi.B);
  assert.equal(q.answer, raw.kunci);
  assert.equal(q.explanation, raw.pembahasan.benar);
  const withExp = load('02-cell-injury.json').soal.find((x) => x.pembahasan.opsi && Object.keys(x.pembahasan.opsi).length);
  const c = toQuestion(withExp);
  assert.ok(c.options.some((o) => o.explanation), 'penjelasan per opsi ikut terbawa');
});

test('toQuestion: tidak mengubah teks soal pada seluruh 460 soal', () => {
  let n = 0;
  for (const f of fs.readdirSync(SOAL).filter((x) => /^\d\d-.*(?<!\.en)\.json$/.test(x))) {
    for (const raw of load(f).soal) {
      const q = toQuestion(raw); n += 1;
      assert.equal(q.stem, raw.stem);
      assert.equal(q.options.length, 5);
      assert.ok(q.options.every((o) => o.text === raw.opsi[o.label]));
      assert.ok(raw.opsi[q.answer], `kunci ${raw.id}`);
    }
  }
  assert.equal(n, 460);
});

test('lencana kunci: #118 dan #308 tampil peringatan', () => {
  const warn = [];
  for (const f of fs.readdirSync(SOAL).filter((x) => /^\d\d-.*(?<!\.en)\.json$/.test(x))) {
    for (const q of load(f).soal) if (keyBadge(q)?.chip === 'chip-warn') warn.push(q.id);
  }
  assert.deepEqual(warn.sort(), ['genetic-pediatric-118', 'liver-308']);
  assert.equal(keyBadge({ status_kunci: 'dari-pengguna' }), null);
});

test('parseLink', () => {
  assert.deepEqual(parseLink('inflammation#tanda-kardinal'), { bab: 'inflammation', bagian: 'tanda-kardinal' });
  assert.deepEqual(parseLink('farmakologi'), { bab: 'farmakologi', bagian: '' });
  assert.equal(parseLink('../x'), null);
});

test('idToGroup memetakan id ke bab (id tidak seragam, mis. ci-15) dan farmakologi', () => {
  const m = idToGroup({ bab: [{ id: 'cell-injury', soalIds: ['ci-15'] }, { id: 'inflammation', soalIds: ['inflammation-040'] }], farmakologi: { soalIds: ['farmakologi-437'] } });
  assert.deepEqual(m, { 'ci-15': 'cell-injury', 'inflammation-040': 'inflammation', 'farmakologi-437': 'farmakologi' });
});

test('filter, statistik, status', () => {
  const list = [{ id: 'a', subtopik: 'x' }, { id: 'b', subtopik: 'x' }, { id: 'c', subtopik: 'y' }, { id: 'd', subtopik: null }];
  const prog = { jawab: { a: 'A', b: 'C', c: 'B' }, salah: { b: 1 } };
  assert.deepEqual(filterSoal(list, { bagian: 'x' }, prog).map((q) => q.id), ['a', 'b']);
  assert.deepEqual(filterSoal(list, { mode: 'belum' }, prog).map((q) => q.id), ['d']);
  assert.deepEqual(filterSoal(list, { mode: 'salah' }, prog).map((q) => q.id), ['b']);
  assert.deepEqual(statsOf(list, prog), { total: 4, done: 3, wrong: 1, right: 2 });
  assert.deepEqual(list.map((q) => statusOf(q, prog)), ['benar', 'salah', 'benar', 'kosong']);
  assert.deepEqual(statsOf(list, {}), { total: 4, done: 0, wrong: 0, right: 0 });
});

import { boardPages, boardPageOf, groupStats } from './paSoal.js';
test('papan nomor: ≤100 satu halaman, >100 per 50', () => {
  assert.deepEqual(boardPages(24), { size: 24, pages: 1 });
  assert.deepEqual(boardPages(100), { size: 100, pages: 1 });
  assert.deepEqual(boardPages(101), { size: 50, pages: 3 });
  assert.deepEqual(boardPages(460), { size: 50, pages: 10 });
  assert.deepEqual(boardPages(0), { size: 1, pages: 1 });
  assert.equal(boardPageOf(0, 460), 0); assert.equal(boardPageOf(49, 460), 0); assert.equal(boardPageOf(50, 460), 1); assert.equal(boardPageOf(459, 460), 9);
  assert.equal(boardPageOf(30, 90), 0);
});
test('groupStats menghitung dikerjakan dan salah', () => {
  assert.deepEqual(groupStats(['a', 'b', 'c'], { jawab: { a: 'A', b: 'B' }, salah: { b: 1 } }), { total: 3, done: 2, wrong: 1 });
  assert.deepEqual(groupStats(undefined, undefined), { total: 0, done: 0, wrong: 0 });
});

test('PK: lencana hanya meragukan/disimpulkan, soal tanpa opsi, catatan QC', () => {
  assert.equal(keyBadge({ status_kunci: 'terverifikasi-sumber' }, 'pk'), null);
  assert.equal(keyBadge({ status_kunci: 'terverifikasi-sumber' }, 'pa').label, 'Kunci cocok dengan sumber');
  assert.equal(keyBadge({ status_kunci: 'dari-pengguna' }, 'pk'), null);
  assert.equal(keyBadge({ status_kunci: 'terverifikasi-sumber' }, 'fk'), null); // Farmakologi mengikuti aturan PK
  assert.equal(keyBadge({ status_kunci: 'meragukan' }, 'fk').label, 'Kunci diragukan, cek dosen');
  assert.equal(keyBadge({ status_kunci: 'meragukan' }, 'pk').label, 'Kunci diragukan, cek dosen');
  assert.equal(keyBadge({ status_kunci: 'disimpulkan' }, 'pk').label, 'Kunci disimpulkan');
  assert.equal(hasOptions({ opsi: { A: 'x' } }), true); assert.equal(hasOptions({ opsi: {} }), false); assert.equal(hasOptions({}), false);
  assert.deepEqual(toQuestion({ id: 's', stem: 'x', kunci: '', pembahasan: { benar: 'jawab' } }).options, []);
  assert.equal(qcNote({}), null); assert.equal(qcNote({ qcKunci: { hasil: 'setuju', catatan: '', usulan: '' } }), null);
  assert.deepEqual(qcNote({ qcKunci: { catatan: ' cek slide ', usulan: '' } }), { catatan: 'cek slide', usulan: '' });
});
test('paket PK: semua soal dapat dikonversi dan tipe 1234 / sebab_akibat tetap pilihan A-E', () => {
  const PK = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../../pocketbase/content/catatan-pk/content/soal');
  let n = 0; let tanpa = 0;
  for (const f of fs.readdirSync(PK).filter((x) => x.endsWith('.json') && !x.endsWith('.en.json'))) for (const q of JSON.parse(fs.readFileSync(path.join(PK, f), 'utf8')).soal) {
    const c = toQuestion(q); n += 1;
    if (!hasOptions(q)) { tanpa += 1; assert.equal(c.options.length, 0); continue; }
    assert.ok(c.options.length >= 2 && c.options.every((o) => /^[A-E]$/.test(o.label)), q.id);
    assert.ok(c.options.some((o) => o.label === q.kunci), q.id);
  }
  assert.equal(n, 427); assert.equal(tanpa, 1);
});
