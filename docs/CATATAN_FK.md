# Catatan Farmakologi (mata kuliah ketiga di akses eksklusif FK Universitas Airlangga)

Memakai fitur yang sama dengan PA dan PK (lihat `CATATAN_PA.md`, `CATATAN_PK.md`): daftar bab, halaman bab (tiga kedalaman baca), visual, latihan soal,
flashcard, glosarium, dan pencarian. Hak akses sama (FK UNAIR resmi atau admin). Data + konfigurasi, ditambah empat jenis visual baru.

## Isi
23 bab (UTB 12 bab No 1–12 = ujian yang sudah dilaksanakan; UAB 11 bab No 13–23 = ujian berikutnya; bab 23 NSAID & Gout berdiri sendiri), 853 soal (684 `mcq`, 159 `1234`, 10 `short` tanpa opsi; 31 soal bab 23 berkunci `disimpulkan`),
140 visual (7 jenis lama + `pasangan` 21, `skema` 15, `kalkulator` 12, `simulasi` 8), 62 gambar slide (WebP) + 3 gambar soal (PNG).

## Alamat
`/catatan-pa/farmakologi/...` (`bab/:id`, `soal`, `flashcard`, `cari`); API `/api/medcoel/catatan/fk/...`. Daftar bab dikelompokkan UAB dulu lalu UTB.

## Data
- Sumber (proyek penulis): `Farmakologi/catatan-interaktif/` hasil `build.py`. Yang dipakai aplikasi hanya `content/` dan `assets/`.
- Disalin ke `apps/pocketbase/content/catatan-fk/` dengan `node scripts/sync-catatan-fk.mjs` (`--check` memastikan salinan identik dengan sumber).
  Berkas sumber dosen (PDF/PPT), potongan buku, `build/`, `index.html`, `publish/`, dan `bab.md` **tidak** ikut dan tidak dilayani.
- Data tidak diubah. Folder data di luar folder publik; gambar dilayani lewat endpoint yang memeriksa kampus.

## Perbedaan dari PA/PK (konfigurasi di `SUBJECTS`, `catatanPaCore.js` dan `paBase.js`)
- **Penekanan 🔴🟡🟢 relatif** terhadap rata-rata bab: frekuensi bagian = jumlah kemunculan soal (`freq`); 🔴 bila ≥3 dan ≥1,5× rata-rata, 🟡 bila ≥2 dan ≥0,75×. Dihitung server (`index.bagian[].penekanan`), sama dengan `build.py` paket.
- **Ujian**: tiap bab dan soal punya `ujian` (UTB/UAB); layar awal Latihan soal punya kartu "Soal UAB" dan "Soal UTB"; kartu soal memberi chip ujian dan "Muncul N×".
- Tanpa Praktikum dan tanpa soal Farmakologi PA (24 soal Farmakologi di dalam paket PA tetap di PA).
- Gambar soal PNG (`assets/soal/*.png`): hanya jalur `soal/<berkas>.png` dan hanya untuk FK yang lolos penjaga path.
- Soal tanpa opsi (`short`, 21) memakai "Tampilkan jawaban"; lencana kunci hanya `meragukan` dan `disimpulkan` (seperti PK).

## Visual baru (`VisualsFk.jsx`, `paSim.js`) dan keamanannya
- **simulasi**: 7 model PK/PD (infus, peluruhan, multidosis, ionisasi, orde nol/satu, dosis-respons, indeks terapi) disalin dari mesin referensi paket; grafik SVG sendiri dengan token MEDCOEL.
- **kalkulator**: ekspresi di JSON dihitung **parser aman** (tanpa `eval`/`Function`; hanya angka, variabel, `+ - * /`, perbandingan, `?:`, `Math.ceil/floor/round/pow/...`).
- **skema**: SVG dari paket disanitasi di klien (hanya elemen/atribut gambar; tanpa script, `on*`, tautan, `<style>`, `<image>`); warna `var(--green)` dst. dipetakan ke token MEDCOEL. Tiap bagian bergaris ber-`data-tip` juga tersedia sebagai tombol (garis tipis sulit diketuk di HP).
- **pasangan**: cocokkan kiri-kanan, benar terkunci hijau, ada hitungan benar/salah dan Ulangi.

## Progres
Tetap satu baris per akun di `catatan_pa_progress`: PA datar, `pk` dan `fk` di kunci sendiri; menyimpan satu mata kuliah tidak menimpa yang lain.
**Migrasi baru `1800003500`** menaikkan batas kolom JSON 150 KB → 500 KB (tiga mata kuliah, 1.737 soal): hanya mengubah batas, tanpa memindah data; `REQUIRED_MIGRATION` ikut naik.

## Tes
```bash
npm test                                                     # termasuk keutuhan paket FK, penjaga path, penekanan relatif, evaluator, model simulasi
PB_URL=http://127.0.0.1:8093 node apps/pocketbase/test/catatan-fk-api.test.mjs   # + catatan-pa/pk-api (tidak boleh berubah)
node scripts/sync-catatan-fk.mjs --check
```
`deploy/update-medcoel.sh verify` ikut memeriksa Catatan FK.
