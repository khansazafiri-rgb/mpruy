# Catatan Patologi Anatomi (akses eksklusif FK Universitas Airlangga)

> Fitur ini kini mendukung tiga mata kuliah (PA, Patologi Klinik, Farmakologi); lihat `CATATAN_PK.md` dan `CATATAN_FK.md`. Alamat API/halaman PA di bawah tetap berlaku (alias).

Catatan interaktif 24 bab + latihan soal + praktikum P2–P6. **Hanya** akun yang terhubung ke record kampus resmi
"FK Universitas Airlangga" (atau admin) yang bisa membuka; ini terpisah dari soal unggahan mahasiswa lain.

## Akses (diputuskan di server)
- Setiap endpoint `/api/medcoel/catatan-pa/*` memeriksa `users.campus` pada setiap permintaan (`pb_hooks/lib/catatanPa.js`, logika murni di `catatanPaCore.js`).
- Ditolak (403): kampus lain, akun tanpa kampus, kampus "tulis sendiri" (`campusOther`), kampus yang belum diverifikasi admin, dan FIKKIA UNAIR (record berbeda).
- Daftar kampus yang berhak bisa diganti lewat env `MEDCOEL_PA_CAMPUSES` (dipisah koma; bawaan `FK Universitas Airlangga`).
- Data **tidak** ada di folder publik web. Gambar dilayani lewat `/api/medcoel/catatan-pa/aset/<path>` dengan pemeriksaan yang sama (web mengambilnya dengan header Authorization lalu memasangnya sebagai blob).

## Data
- Sumber: `apps/pocketbase/content/catatan-pa/` (paket dari branch `data-catatan-pa`, tidak diubah). Skema: `README_DATA.md` di folder itu.
- Soal tidak dimasukkan ke bank soal umum; dilayani endpoint eksklusif ini.
- Progres per akun di koleksi `catatan_pa_progress` (migrasi `1800003400`), cadangan localStorage.

## Web
- `apps/web/src/features/catatan-pa/` (dimuat lazy lewat satu rute `/catatan-pa/*`), gaya `src/styles/catatan-pa.css`.
- Pintu masuk: menu **Kampusmu** > "Akses eksklusif kampusmu" > Catatan Patologi Anatomi (hanya tampil bila server mengizinkan), terpisah dari kiriman mahasiswa lain.

## Fitur
- **Bab**: 24 bab, tiga kedalaman baca, chip 🔴🟡🟢, "sudah paham", gambar + zoom, tabel, kotak, rantai, cek diri, 7 jenis visual interaktif, tooltip glosarium.
- **Latihan soal** (`/catatan-pa/soal`): 460 soal (436 bab + 24 Farmakologi), filter bab dan bagian, kunci + pembahasan (termasuk penjelasan per opsi), penanda soal salah, mode "Salah" (review) lintas bab, lencana kunci (#118 dan #308 diberi peringatan), tautan "Lihat bagian terkait". Soal tidak masuk bank soal umum.
- **Flashcard** (`/catatan-pa/flashcard`): per bab dan per bagian (`FlashcardDeck` MEDCOEL).
- **Praktikum** P2–P6 (`/catatan-pa/praktikum`): kartu lesi dengan 5 tab, foto + zoom, slider normal vs patologis, dan Spot Test (foto tanpa nama + 3 petunjuk bertahap).
- **Pencarian** (`/catatan-pa/cari`): bab, bagian, glosarium, dan lesi; indeks ringkas dari server (`cari-indeks`).
- Maskot MEDCOEL (Kori, Kila, Nilo) memakai `MascotTip` sehingga ikut pengaturan admin "tampilkan maskot".

## Menjalankan
```bash
cd apps/pocketbase && bash scripts/download-pocketbase.sh
./pocketbase migrate up --dir=./pb_data --migrationsDir=./pb_migrations --hooksDir=./pb_hooks
MEDCOEL_DEV_MODE=1 ./pocketbase serve --http=127.0.0.1:8090 --dir=./pb_data --migrationsDir=./pb_migrations --hooksDir=./pb_hooks --hooksWatch=false
npm run dev --prefix apps/web   # http://127.0.0.1:3000, lalu masuk dengan akun FK Universitas Airlangga
```

## Tes
- `npm test --prefix apps/pocketbase`: logika akses/path/progres + keutuhan paket data (gambar, token, visual, soal, praktikum).
- `npm run test:catatan-pa --prefix apps/pocketbase`: HTTP ke PocketBase lokal (akses 401/403/200 di semua endpoint, path gambar, progres).
- `npm test --prefix apps/web`: pengurai markdown/token/glosarium (`paMarkup.test.mjs`), logika Latihan soal (`paSoal.test.mjs`), dan pencarian (`paSearch.test.mjs`).

## Latihan soal: ulangi dan kembali (berlaku untuk PA dan PK)
- Layar awal hanya pilihan pendek: Semua soal, Lanjutkan, Yang salah, Ulangi dari awal, atau pilih bab.
- **Ulangi dari awal** (dengan konfirmasi) menghapus jawaban dan penanda salah satu cakupan: semua bab dari layar awal, atau bab/bagian yang sedang dikerjakan. Per soal ada **Kerjakan ulang**.
- **Lihat bagian terkait** membuka bab dengan tombol **Kembali ke soal N** (mengambang di atas halaman bab); soal yang sama dibuka lagi lewat `?soal=<id>`, walau filter Belum/Salah aktif.
- Progres: salinan lokal hanya dipakai bila ada perubahan yang belum terkirim (penanda `.dirty`); selain itu server yang benar. Dengan begitu hasil reset tidak hidup lagi dari salinan lama, dan perubahan tidak hilang bila halaman ditutup sebelum 0,9 dtk.
- Screenshot: `docs/catatan-latsol/`.

## Laporan praktikum di Praktikum P2–P6
- Sumber: laporan praktikum Blok Patologi Anatomi mahasiswa FK UNAIR (kelompok A1–5, 2025). Isi dan foto **ditambahkan** ke tiap lesi (32 lesi), tidak menggantikan materi paket.
- Data: `apps/pocketbase/content/catatan-pa-laporan/` (`laporan.json` + `assets/*.webp` 96 foto, ±7 MB; `_meta.json` ukuran). Paket PA asli **tidak diubah**.
- Penyusunan: teks laporan disusun ulang menjadi poin singkat (Klinis, Makroskopis, Mikroskopis) dengan istilah kunci ditebalkan dan **kata kunci** per lesi; makna tidak diubah. Keterangan foto dan "Yang perlu kamu lihat" mengikuti tulisan tangan pada foto. Hal yang tampak janggal diberi kotak **Perlu dicek** (mis. nama spesies amuba, ukuran papiloma, istilah sel datia Langhans).
- Tampilan: di tab Klinis, Makroskopis, dan Mikroskopis tiap lesi ada blok **"Dari laporan praktikum"** (di bawah materi paket) berisi poin dan foto yang bisa diperbesar; jumlah foto pada tab ikut bertambah.
- Server: endpoint `praktikum/{n}` menggabungkan `laporan` ke tiap lesi; foto dilayani lewat `aset/laporan-praktikum/<berkas>.webp` (hanya PA; pemeriksaan akses sama).
- Privasi: nama dan NIM anggota kelompok **tidak** dimuat; foto yang memperlihatkan orang (wajah, tubuh, tangan tanpa sarung tangan) dibuang; foto diekspor ulang ke WebP tanpa EXIF/GPS (dites).
- Tidak dimuat: bab "Kunjungan Rumah Sakit" (permintaan pemilik) dan foto ruang rumah sakit. Sebagian lesi (15) tidak punya foto makroskopis di laporan.
- Screenshot: `docs/praktikum-laporan/`.

## Mode baca "Ringkas" (berlaku untuk PA, PK, dan Farmakologi)
Ringkas tidak lagi hanya butir ringkas. Tiap bagian menampilkan: **butir ringkas**, **Penjelasan singkat** (paragraf pembuka atau tiga butir pertama isi Standar; fungsi `ringkasIntro` di `paMarkup.js`, isi tidak diubah), **tabel analisis** (dilipat dengan judul dan jumlah baris; terbuka bila ≤5 baris), kotak **Poin ujian / Klinis / Perlu dicek**, dan **Istilah kunci** (glosarium bagian itu). Gambar, visual interaktif, dan rantai tetap hanya di Standar dan Dari nol.
