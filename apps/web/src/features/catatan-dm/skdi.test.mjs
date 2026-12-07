import assert from 'node:assert/strict';
import test from 'node:test';
import { artOf, bagianUntuk, butirSkdi, statusKompetensi, targetKompetensi, tingkatBaku } from './skdi.js';

test('tingkat baku: penyakit dari tingkat atau kategori, keterampilan = angka Miller', () => {
  assert.equal(tingkatBaku({ tingkat: '4A' }, 'penyakit'), '4A');
  assert.equal(tingkatBaku({ tingkat: '3B' }, 'penyakit'), '3B');
  assert.equal(tingkatBaku({ tingkat: '', kategori: 'Tuntas' }, 'penyakit'), '4A');
  assert.equal(tingkatBaku({ tingkat: '', kategori: 'Tatalaksana awal dan rujuk', gawat: true }, 'penyakit'), '3B');
  assert.equal(tingkatBaku({ tingkat: '', kategori: 'Tatalaksana awal dan rujuk' }, 'penyakit'), '3A');
  assert.equal(tingkatBaku({ tingkat: '-' }, 'penyakit'), '');
  assert.equal(tingkatBaku({ tingkat: '4A' }, 'keterampilan'), '4');
  assert.equal(tingkatBaku({ tingkat: '3 (Miller kosong; dipakai 3)' }, 'keterampilan'), '3');
});

test('target kompetensi bertambah sesuai tingkat', () => {
  assert.equal(targetKompetensi('1', 'penyakit').length, 2);
  assert.ok(targetKompetensi('3B', 'penyakit').some((x) => /gawat darurat/.test(x.t)));
  assert.ok(targetKompetensi('4A', 'penyakit').some((x) => x.id === 'tuntas'));
  assert.deepEqual(targetKompetensi('2', 'keterampilan').map((x) => x.id), ['tahu', 'lihat']);
  assert.equal(targetKompetensi('', 'keterampilan').length, 4);
});

test('bagian yang mengajarkan target ditemukan dari judul atau kunci', () => {
  const bag = [{ key: 'klinis', judul: 'Manifestasi klinis' }, { key: 'banding', judul: 'Diagnosis banding' }, { key: 'umum', judul: 'Diagnosis' }, { key: 'umum', judul: 'Kriteria dan cara merujuk' }];
  assert.equal(bagianUntuk(bag, 'klinis'), 0);
  assert.equal(bagianUntuk(bag, 'diagnosis'), 2);
  assert.equal(bagianUntuk(bag, 'banding'), 1);
  assert.equal(bagianUntuk(bag, 'rujuk'), 3);
  assert.equal(bagianUntuk(bag, 'tatalaksana'), -1);
});

test('status kompetensi dan butir SKDI unik lintas stase', () => {
  assert.equal(statusKompetensi([], 4), 'belum');
  assert.equal(statusKompetensi([0, 1], 4), 'sebagian');
  assert.equal(statusKompetensi([0, 1, 2, 3], 4), 'tercapai');
  const idx = { stase: [
    { kode: 'IPD', bab: [{ id: 'ipd-01', jenis: 'penyakit', butir: [{ id: 'a', judul: 'Hipertensi', skdi: 'X1', tingkat: '4A' }] }] },
    { kode: 'IGD', bab: [{ id: 'igd-01', jenis: 'penyakit', butir: [{ id: 'b', judul: 'Hipertensi (butir ganda)', skdi: 'X1', tingkat: '4A' }] }] },
  ] };
  const all = butirSkdi(idx);
  assert.equal(all.length, 1);
  assert.equal(all[0].lokasi.length, 2);
  assert.equal(artOf('IPD'), 'ilmu-penyakit-dalam');
  assert.equal(artOf('ZZZ'), 'umum');
});
