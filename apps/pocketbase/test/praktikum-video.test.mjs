// Praktikum PK berbasis video: validator format modul, jalur media/gambar, dan keutuhan semua modul di content/catatan-pk-praktikum/modul.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { test } from 'node:test';

const require = createRequire(import.meta.url);
const pv = require('../pb_hooks/lib/praktikumVideoCore.js');
const core = require('../pb_hooks/lib/catatanPaCore.js');
const PACK = new URL('../content/catatan-pk-praktikum/', import.meta.url).pathname;
const PK = new URL('../content/catatan-pk/', import.meta.url).pathname;
const tpl = () => JSON.parse(readFileSync(PACK + '_template/modul.json', 'utf8'));
const FULL = { files: new Set(['video.mp4', 'poster.webp', 'subtitle.vtt']), images: new Set(['contoh.webp']), babIds: new Set(['urinalisis']) };
const clone = (o) => JSON.parse(JSON.stringify(o));

const pkBab = readdirSync(PK + 'content').filter((d) => /^bab-\d\d-/.test(d)).map((d) => JSON.parse(readFileSync(`${PK}content/${d}/bab.json`, 'utf8')).id);
const pkSoalIds = new Set(readdirSync(PK + 'content/soal').filter((n) => /\.json$/.test(n) && !/\.en\.json$/.test(n)).flatMap((n) => JSON.parse(readFileSync(`${PK}content/soal/${n}`, 'utf8')).soal.map((q) => q.id)));

test('template modul lolos validator (kontrak format tetap sehat)', () => {
  assert.deepEqual(pv.validateModul(tpl(), 'contoh-modul', FULL), []);
});

test('validator menolak: id/folder, video, materi, post-test, flashcard yang salah', () => {
  const t = tpl();
  const err = (mut, ctx = FULL, folder = 'contoh-modul') => { const m = clone(t); mut(m); return pv.validateModul(m, folder, ctx).join(' | '); };
  assert.match(err(() => {}, FULL, 'lain'), /sama dengan nama folder/);
  assert.match(err((m) => { m.id = 'Contoh Modul'; }), /kebab-case/);
  assert.match(err((m) => { m.no = 0; }), /no harus/);
  assert.match(err((m) => { delete m.ringkas; }), /ringkas wajib/);
  assert.match(err(() => {}, { ...FULL, files: new Set() }), /video\.mp4 tidak ada/);
  assert.match(err((m) => { m.video.file = 'x.mp4'; }), /video\.file harus/);
  assert.match(err((m) => { m.video.durasiDetik = 0; }), /durasiDetik/);
  assert.match(err((m) => { m.video.poster = 'p.png'; }), /poster/);
  assert.match(err(() => {}, { ...FULL, files: new Set(['video.mp4']) }), /poster\.webp tidak ada/);
  assert.match(err((m) => { m.bab = ['tidak-ada']; }), /tidak ada di Catatan PK/);
  assert.match(err((m) => { m.materi = []; }), /materi wajib/);
  assert.match(err((m) => { m.materi[0].detik = 99999; }), /detik/);
  assert.match(err((m) => { m.materi[1].id = m.materi[0].id; }), /dobel/);
  assert.match(err((m) => { m.materi[0].blok[0].tipe = 'video'; }), /tipe harus/);
  assert.match(err((m) => { m.materi[1].blok[1].file = '../x.webp'; }), /nama berkas \.webp/);
  assert.match(err((m) => { m.materi[1].blok[1].file = 'lain.webp'; }), /tidak ada di gambar/);
  assert.match(err((m) => { m.materi[1].blok[2].baris[0] = ['a']; }), /jumlah sel/);
  assert.match(err((m) => { m.materi[0].blok[1].jenis = 'cek'; }), /jenis harus/);
  assert.match(err((m) => { m.posttest.soal = []; }), /posttest\.soal wajib/);
  assert.match(err((m) => { m.posttest.soal[0].id = 'soal-1'; }), /diawali "contoh-modul-"/);
  assert.match(err((m) => { m.posttest.soal.push(clone(m.posttest.soal[0])); }), /dobel/);
  assert.match(err((m) => { m.posttest.soal[0].kunci = 'Z'; }), /kunci harus/);
  assert.match(err((m) => { m.posttest.soal[0].opsi = { A: 'a', C: 'c', D: 'd', E: 'e' }; }), /A-D atau A-E berurutan/);
  assert.match(err((m) => { m.posttest.soal[0].pembahasan = { benar: '' }; }), /pembahasan\.benar/);
  assert.match(err((m) => { m.posttest.soal[0].pembahasan.opsi = { Q: 'x' }; }), /pembahasan\.opsi/);
  assert.match(err((m) => { m.flashcard = []; }), /flashcard wajib/);
  assert.match(err((m) => { m.flashcard[0].belakang = ''; }), /depan dan belakang/);
  assert.match(err((m) => { m.judul = 'TODO: judul praktikum'; }), /penanda "TODO"/);
  assert.match(err(() => {}, { ...FULL, otherSoalIds: new Set(['contoh-modul-q1']) }), /sudah dipakai soal lain/);
});

test('jalur media dan gambar modul dibatasi', () => {
  assert.equal(pv.mediaType('video.mp4'), 'video/mp4');
  for (const bad of ['', 'modul.json', '../video.mp4', 'video.mp4/', 'x.mp4', 'constructor', '__proto__', 'toString']) assert.equal(pv.isMediaFile(bad), false, bad);
  assert.deepEqual(pv.safeModulImage('praktikum-video/hitung-leukosit/a-1.webp'), { modul: 'hitung-leukosit', file: 'a-1.webp' });
  for (const bad of ['praktikum-video/x/../y.webp', 'praktikum-video/X/a.webp', 'praktikum-video/x/a.png', 'praktikum-video/x/y/a.webp', 'praktikum-video//a.webp', 'praktikum-video/x/.webp', 'praktikum-video/x/modul.json'])
    assert.equal(pv.safeModulImage(bad), null, bad);
  // safeAsset: hanya mata kuliah yang punya praktikum video (PK) yang boleh
  assert.equal(core.safeAsset('praktikum-video/hitung-leukosit/a-1.webp', 'pk'), 'praktikum-video/hitung-leukosit/a-1.webp');
  for (const mk of ['pa', 'fk']) assert.equal(core.safeAsset('praktikum-video/hitung-leukosit/a-1.webp', mk), null, mk);
  assert.equal(core.safeAsset('praktikum-video/x/../../etc.webp', 'pk'), null);
  assert.equal(core.safeAsset('anemia/s106c.webp', 'pk'), 'anemia/s106c.webp'); // aset PK lama tetap
});

test('ringkasan modul untuk daftar', () => {
  const s = pv.summarize(tpl(), true);
  assert.deepEqual(s, { id: 'contoh-modul', no: 1, judul: tpl().judul, ringkas: tpl().ringkas, durasiDetik: 300, bagian: 2, jumlahSoal: 1, jumlahKartu: 1, poster: true });
});

// ---- setiap modul sungguhan di folder modul/ (kosong = lolos) ----
const dirs = existsSync(PACK + 'modul') ? readdirSync(PACK + 'modul', { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith('_')).map((d) => d.name).sort() : [];
const nos = [];
for (const d of dirs) {
  test(`modul "${d}" utuh (berkas, struktur, id, ukuran video)`, () => {
    const base = `${PACK}modul/${d}/`;
    const mod = JSON.parse(readFileSync(base + 'modul.json', 'utf8'));
    const files = new Set(readdirSync(base));
    const images = new Set(existsSync(base + 'gambar') ? readdirSync(base + 'gambar') : []);
    assert.deepEqual(pv.validateModul(mod, d, { files, images, babIds: new Set(pkBab), otherSoalIds: pkSoalIds }), []);
    assert.ok(statSync(base + 'video.mp4').size <= pv.MAX_VIDEO_BYTES, 'video terlalu besar (maks 120 MB; anjuran ≤ 30 MB), kompres dengan ffmpeg');
    assert.ok(statSync(base + 'video.mp4').size > 1000, 'video.mp4 kosong atau rusak');
    nos.push(mod.no);
  });
}
test('nomor urut modul unik', () => { assert.equal(new Set(nos).size, nos.length, `no dobel: ${nos}`); });
