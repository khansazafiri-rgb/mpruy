import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fold, score, search, tokensOf } from './paSearch.js';

const INDEX = {
  bab: [{ id: 'inflammation', no: 3, judul: 'Inflammation', judulId: 'Radang akut dan kronik', bagian: [{ id: 'granuloma', judul: 'Radang granulomatosa' }, { id: 'kronik', judul: 'Radang kronik: makrofag' }] },
    { id: 'cell-injury', no: 2, judul: 'Cell Injury', judulId: 'Jejas sel', bagian: [{ id: 'nekrosis', judul: 'Nekrosis' }] }],
  glosarium: [{ b: 'cell-injury', k: 'nekrosis', t: 'Nekrosis', a: 'Kematian sel akibat jejas ireversibel.' }, { b: 'inflammation', k: 'pus', t: 'Pus', a: 'Eksudat purulen dari neutrofil dan debris nekrosis.' }],
  lesi: [{ p: 'p2', id: 'fatty-change', nama: 'Fatty Change (Degenerasi Lemak)', organ: 'Hepar (hati)', kelompok: 'Degenerasi', ciri: 'Vakuola bulat jernih' }],
};

test('fold dan token', () => {
  assert.equal(fold('Nekrósis'), 'nekrosis');
  assert.deepEqual(tokensOf('  Radang-akut, KRONIK '), ['radang', 'akut', 'kronik']);
});

test('score: semua kata harus ada; awal kata dan judul penuh lebih tinggi', () => {
  assert.equal(score([{ text: 'Radang akut', w: 3 }], ['radang', 'kronik']), 0);
  const whole = score([{ text: 'Pus', w: 3 }], ['pus']);
  const inDef = score([{ text: 'Eksudat', w: 3 }, { text: 'berisi pus', w: 1 }], ['pus']);
  assert.ok(whole > inDef);
  assert.ok(score([{ text: 'granulomatosa', w: 3 }], ['granulo']) > score([{ text: 'xgranulomatosa', w: 3 }], ['granulo']));
});

test('search: lintas bab, bagian, glosarium, lesi dengan tautan benar', () => {
  const r = search(INDEX, 'nekrosis');
  assert.equal(r.bagian[0].to, '/catatan-pa/patologi-anatomi/bab/cell-injury#nekrosis');
  assert.equal(r.glosarium[0].to, '/catatan-pa/patologi-anatomi/bab/cell-injury');
  assert.ok(r.glosarium.some((g) => g.title === 'Pus'), 'definisi yang memuat kata juga muncul, di peringkat bawah');
  assert.equal(r.glosarium[0].title, 'Nekrosis');
  const l = search(INDEX, 'hati lemak');
  assert.equal(l.lesi[0].to, '/catatan-pa/patologi-anatomi/praktikum/p2#lesi-fatty-change');
  assert.equal(search(INDEX, 'radang').bab[0].to, '/catatan-pa/patologi-anatomi/bab/inflammation');
});

test('search: kueri pendek atau tanpa hasil', () => {
  assert.equal(search(INDEX, 'a').total, 0);
  assert.equal(search(INDEX, '').total, 0);
  assert.equal(search(INDEX, 'zzzzqq').total, 0);
  assert.equal(search(null, 'radang').total, 0);
});
