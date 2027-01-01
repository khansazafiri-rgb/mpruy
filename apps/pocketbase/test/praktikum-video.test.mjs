// Praktikum PK berbasis video: validator format modul, jalur media/gambar, dan keutuhan semua modul di content/catatan-pk-praktikum/modul.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import { THUMB, thumbPlan, thumbVtt, vttTime } from '../scripts/praktikum-thumbs.mjs';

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

// ---- blok "visual" interaktif (racik tabung bertahap, urutkan, pasangan, pohon, banding, alur, kalkulator, spot) ----
const racik = () => ({
  jenis: 'racik', judul: 'Isi tabung Sahli',
  wadah: [{ id: 'tabung', label: 'Tabung Sahli' }],
  bahan: [{ id: 'hcl', label: 'HCl 0,1 N', warna: '#f2d57a' }, { id: 'darah', label: 'Darah 20 µL', warna: '#b3202a' }],
  langkah: [{ wadah: 'tabung', bahan: 'hcl', t: 'Isi HCl.', kenapa: 'Melisiskan eritrosit.' }, { wadah: 'tabung', bahan: 'darah', t: 'Tambah darah.', kenapa: 'Sampel.', jeda: 'Bilas pipet.' }],
});
const withVisual = (spec) => { const m = clone(tpl()); m.materi[0].blok.push({ tipe: 'visual', spec }); return pv.validateModul(m, 'contoh-modul', FULL).join(' | '); };

test('visual racik: spesifikasi sah lolos; rujukan, warna, kelompok, dan duplikat ditolak', () => {
  assert.equal(withVisual(racik()), '');
  const bad = (mut) => { const s = racik(); mut(s); return withVisual(s); };
  assert.match(bad((s) => { s.langkah[0].wadah = 'tidak-ada'; }), /tidak ada di daftar wadah/);
  assert.match(bad((s) => { s.langkah[1].bahan = 'x'; }), /tidak ada di daftar bahan/);
  assert.match(bad((s) => { s.bahan[0].warna = 'kuning'; }), /warna harus hex/);
  assert.match(bad((s) => { s.wadah[0].bentuk = 'kotak'; }), /bentuk harus/);
  assert.match(bad((s) => { s.langkah[1].kenapa = ''; }), /kenapa wajib/);
  assert.match(bad((s) => { s.langkah = [s.langkah[0]]; }), /2-24 langkah/);
  assert.match(bad((s) => { s.langkah[1] = { ...s.langkah[0] }; }), /dua kali/);
  assert.match(bad((s) => { s.bahan.push({ id: 'hcl', label: 'x', warna: '#ffffff' }); }), /unik/);
  // grup yang terpotong kelompok lain
  assert.match(bad((s) => { s.wadah.push({ id: 'b', label: 'B' }); s.langkah = [{ wadah: 'tabung', bahan: 'hcl', grup: 1, t: 'a', kenapa: 'k' }, { wadah: 'tabung', bahan: 'darah', grup: 2, t: 'b', kenapa: 'k' }, { wadah: 'b', bahan: 'hcl', grup: 1, t: 'c', kenapa: 'k' }]; }), /terpotong/);
  assert.equal(bad((s) => { s.wadah.push({ id: 'b', label: 'B', bentuk: 'slide' }); s.langkah = [{ wadah: 'tabung', bahan: 'hcl', grup: 1, t: 'a', kenapa: 'k' }, { wadah: 'b', bahan: 'hcl', grup: 1, t: 'b', kenapa: 'k' }, { wadah: 'tabung', bahan: 'darah', grup: 2, t: 'c', kenapa: 'k' }]; }), '');
});

test('visual lain: jenis tak dikenal, urutkan, pasangan, pohon, banding, alur, kalkulator, spot', () => {
  assert.match(withVisual({ jenis: 'game', judul: 'x' }), /spec\.jenis harus/);
  assert.match(withVisual('teks'), /spec harus objek/);
  assert.equal(withVisual({ jenis: 'urutkan', judul: 'U', langkah: [{ t: 'a' }, { t: 'b' }, { t: 'c', kenapa: 'k' }] }), '');
  assert.match(withVisual({ jenis: 'urutkan', judul: 'U', langkah: [{ t: 'a' }, { t: 'b' }] }), /3-14 langkah/);
  assert.equal(withVisual({ jenis: 'pasangan', judul: 'P', pasangan: [{ a: 'x', b: 'y' }, { a: 'z', b: 'w' }] }), '');
  assert.match(withVisual({ jenis: 'pasangan', judul: 'P', pasangan: [{ a: 'x' }, { a: 'z', b: 'w' }] }), /butuh a dan b/);
  const pohon = { jenis: 'pohon', judul: 'T', mulai: 'q', simpul: { q: { tanya: 'Jernih?', opsi: [{ t: 'Ya', ke: 'neg' }, { t: 'Tidak', ke: 'pos' }] }, neg: { hasil: 'Negatif' }, pos: { hasil: 'Positif' } } };
  assert.equal(withVisual(pohon), '');
  pohon.simpul.q.opsi[1].ke = 'hilang';
  assert.match(withVisual(pohon), /simpul yang ada/);
  assert.equal(withVisual({ jenis: 'banding', judul: 'B', baris: ['a'], panel: [{ judul: 'P1', nilai: ['x'] }, { judul: 'P2', nilai: ['y'] }] }), '');
  assert.match(withVisual({ jenis: 'banding', judul: 'B', panel: [{ judul: 'P1', nilai: ['x'] }] }), /2-4 panel/);
  assert.equal(withVisual({ jenis: 'alur', judul: 'A', langkah: [{ t: 'a' }, { t: 'b', d: 'detail' }] }), '');
  assert.equal(withVisual({ jenis: 'kalkulator', judul: 'K', input: [{ k: 'n', l: 'Jumlah', v: 40 }], langkah: [{ l: 'Per mm³', f: 'n/0.4' }], hasil: { l: 'Hasil', f: 'n*50' } }), '');
  assert.match(withVisual({ jenis: 'kalkulator', judul: 'K', input: [{ k: 'N!', l: 'Jumlah', v: 40 }], hasil: { l: 'Hasil', f: 'n' } }), /isian/);
  const spot = { jenis: 'spot', judul: 'S', pilihan: [{ id: 'a', nama: 'A' }, { id: 'b', nama: 'B' }], kasus: [{ file: 'contoh.webp', jawab: 'a', petunjuk: ['h1'], penjelasan: 'p' }] };
  assert.equal(withVisual(spot), '');
  spot.kasus[0].file = 'tidak-ada.webp';
  assert.match(withVisual(spot), /tidak ada di gambar/);
});

// ---- pratinjau garis waktu (sprite + WebVTT) ----

test('thumbPlan: satu bingkai tiap 5 detik, kolom × baris, video sangat pendek/panjang', () => {
  assert.deepEqual(thumbPlan(123.29), { interval: 5, n: 25, cols: 10, rows: 3, w: THUMB.w, h: THUMB.h, durasi: 123.29 });
  assert.equal(thumbPlan(3).n, 1);
  assert.equal(thumbPlan(3).cols, 1);
  assert.equal(thumbPlan(0).n, 1); // durasi tidak terbaca: tetap satu bingkai, tidak meledak
  assert.equal(thumbPlan(600).n, 120);
  const long = thumbPlan(7200); // 2 jam: selang dilebarkan supaya sprite tidak lebih dari 120 bingkai
  assert.ok(long.n <= 120 && long.interval === 60, JSON.stringify(long));
});
test('vttTime dan thumbVtt: cue berurutan, #xywh sesuai kolom, cue terakhir berakhir di durasi', () => {
  assert.deepEqual([0, 5, 65.5, 3723.4].map(vttTime), ['00:00:00.000', '00:00:05.000', '00:01:05.500', '01:02:03.400']);
  const vtt = thumbVtt(thumbPlan(123.29));
  assert.match(vtt, /^WEBVTT\n\n00:00:00\.000 --> 00:00:05\.000\nthumbs\.jpg#xywh=0,0,256,144\n/);
  assert.match(vtt, /00:00:50\.000 --> 00:00:55\.000\nthumbs\.jpg#xywh=0,144,256,144\n/); // bingkai ke-11 = baris kedua
  assert.match(vtt, /00:02:00\.000 --> 00:02:03\.290\nthumbs\.jpg#xywh=1024,288,256,144\n$/);
  assert.equal(vtt.split('-->').length - 1, 25);
});
test('media yang boleh dilayani: thumbs.jpg/thumbs.vtt masuk daftar putih, nama lain tetap ditolak', () => {
  assert.equal(pv.mediaType('thumbs.jpg'), 'image/jpeg');
  assert.match(pv.mediaType('thumbs.vtt'), /^text\/vtt/);
  for (const bad of ['thumbs.png', '../thumbs.jpg', 'thumbs.jpg/', 'modul.json', 'constructor', '__proto__']) assert.equal(pv.isMediaFile(bad), false, bad);
});
