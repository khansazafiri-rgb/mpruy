import assert from 'node:assert/strict';
import test from 'node:test';
import { acak, buatLatihan, kartuBagian, langkahUrut, soalBanding, soalLabel } from './latihan.js';

const banding = { key: 'banding', judul: 'Diagnosis banding', blok: [{ t: 'table', head: ['Kemungkinan', 'Yang mendukung', 'Pembeda'], rows: [
  ['Anafilaksis', 'urtikaria, hipotensi [1]', 'respons epinefrin'], ['Vasovagal', 'nadi lambat', 'tekanan darah'], ['Hipoglikemia', 'berkeringat', 'gula darah'],
] }] };
const klinis = { key: 'klinis', judul: 'Manifestasi klinis', blok: [{ t: 'p', x: 'Gejala cepat. **Kulit:** gatal, urtika. **Napas:** stridor, mengi. **Sirkulasi:** hipotensi.' }] };
const alur = { key: 'alur', judul: 'Alur', blok: [{ t: 'p', x: '**Temuan:** a. **Langkah 1:** satu. **Langkah 2:** dua. **Langkah 3:** tiga. **Langkah 4:** empat.' }] };

test('acak deterministik dan tidak kehilangan unsur', () => {
  assert.deepEqual(acak([1, 2, 3, 4, 5], 'x'), acak([1, 2, 3, 4, 5], 'x'));
  assert.deepEqual(acak([1, 2, 3, 4, 5], 'y').sort(), [1, 2, 3, 4, 5]);
});

test('soal banding: jawaban benar selalu ada di pilihan, tanpa penanda rujukan', () => {
  const s = soalBanding(banding, 's');
  assert.equal(s.length, 3);
  for (const q of s) { assert.ok(q.opsi.includes(q.benar)); assert.ok(!/\[1\]/.test(q.tanya)); assert.equal(new Set(q.opsi).size, q.opsi.length); }
  assert.match(s[0].bahas, /Pembeda/);
});

test('soal label dan latihan per butir', () => {
  const s = soalLabel(klinis, 's');
  assert.deepEqual(s.map((q) => q.benar), ['Kulit', 'Napas', 'Sirkulasi']);
  const e = { id: 'x', judul: 'Reaksi anafilaktik', jenis: 'penyakit', bagian: [banding, klinis, alur] };
  const l = buatLatihan(e, '4A');
  assert.equal(l[0].id, 'tingkat');
  assert.ok(l.length >= 5 && l.length <= 8);
  assert.ok(l.every((q) => q.opsi.includes(q.benar)));
});

test('urutkan langkah dan flashcard bagian', () => {
  assert.deepEqual(langkahUrut(alur), ['satu.', 'dua.', 'tiga.', 'empat.']);
  assert.equal(langkahUrut(klinis), null);
  const k = kartuBagian(banding, 'X');
  assert.equal(k.length, 6);
  assert.equal(kartuBagian(klinis, 'X').length, 3);
  assert.equal(kartuBagian({ key: 'faq', judul: 'Tanya', items: [{ q: 'A?', a: 'B [2]' }] }, 'X')[0].back, 'B');
});
