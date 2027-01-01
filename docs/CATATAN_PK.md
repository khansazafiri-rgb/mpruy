# Catatan Patologi Klinik (mata kuliah kedua di akses eksklusif FK Universitas Airlangga)

Patologi Klinik memakai **fitur yang sama** dengan Catatan Patologi Anatomi (lihat `CATATAN_PA.md`): daftar bab, halaman bab
dengan tiga kedalaman baca, mesin visual, latihan soal, flashcard, glosarium, dan pencarian. PK hanya menambah **data dan konfigurasi**.
Hak akses sama: hanya akun FK Universitas Airlangga resmi (atau admin).

## Isi
34 bab, 427 soal, 66 visual interaktif, 195 gambar (±18 MB WebP), dan **Praktikum video** (modul ditambah terpisah, lihat bagian di bawah). Tanpa Farmakologi.

## Alamat
| Apa | Alamat |
|---|---|
| Pilih mata kuliah | `/catatan-pa` |
| Patologi Anatomi | `/catatan-pa/patologi-anatomi/...` (alamat lama `/catatan-pa/bab/...` dst. dialihkan ke sini) |
| Patologi Klinik | `/catatan-pa/patologi-klinik/...` (`bab/:id`, `soal`, `flashcard`, `cari`) |
| API | `/api/medcoel/catatan/{mk}/...`, `mk` = `pa` atau `pk`; `/api/medcoel/catatan-pa/...` tetap hidup sebagai alias PA |

## Data (`apps/pocketbase/content/catatan-pk/`)
Isi paket dipindah apa adanya dari `MEDCOEL_PAKET_PK/` (JSON tidak diubah). Satu tambahan yang dibuat mesin: `assets/<bab>/_meta.json`
(lebar/tinggi gambar, dibaca dari berkas WebP) supaya tata letak tidak melompat. Skema lengkap: `README_DATA.md` di folder itu.
Data PA tidak disentuh.

## Perbedaan PK dari PA (semuanya di konfigurasi, bukan fitur terpisah)
- Penekanan 🔴/🟡/🟢 dari jumlah soal per bagian: PK ≥3 / 2 / ≤1; PA ≥4 / 2–3 / 0–1 (`SUBJECTS` di `catatanPaCore.js` dan `paBase.js`).
- Tidak ada Praktikum foto/Spot Test seperti PA (`praktikum/pN` = 404); PK punya **Praktikum video** (bagian di bawah). Jalur gambar PK bab tidak boleh sub-folder.
- Soal: `tipe` `1234` dan `sebab_akibat` memakai pilihan A–E biasa; soal tanpa opsi (`enzim-hati-jantung-pankreas-220`) memakai tombol
  "Tampilkan jawaban" (tidak dicatat benar/salah). Lencana kunci hanya untuk `meragukan` ("Kunci diragukan, cek dosen") dan `disimpulkan`;
  `terverifikasi-sumber` dan `dari-pengguna` tanpa lencana. `qcKunci.catatan/usulan` tampil sebagai "Catatan QC" kecil.
- Visual berstatus `perlu-dicek` bertanda ⚠️; `luarBab` tampil sebagai "Catatan sumber"; kurva `kualitatif` diberi keterangan "skema, bukan data ukur".

## Praktikum video (`/catatan-pa/patologi-klinik/praktikum`)
Beda dengan Praktikum PA yang berupa foto lesi: satu **modul** PK = halaman berisi **Video → Materi pembahasan → Post-test → Flashcard**.
- **Menambah modul tanpa mengubah kode:** taruh satu folder di `apps/pocketbase/content/catatan-pk-praktikum/modul/<id>/` (`modul.json` + `video.mp4` + opsional `poster.webp`, `subtitle.vtt`, `thumbs.jpg` + `thumbs.vtt`, `gambar/*.webp`).
  Format lengkap + contoh: `content/catatan-pk-praktikum/README_FORMAT.md` dan `_template/modul.json`; prompt siap tempel untuk Claude penulis: `PROMPT_UNTUK_CLAUDE.md`.
  Alat bantu: `node apps/pocketbase/scripts/praktikum-video.mjs init <id> <video.mp4>` (kerangka + durasi + poster + pratinjau garis waktu), `... thumbs [id] [--force]` (buat/ulang pratinjau garis waktu) dan `... validate [id]`.
- Ubin **Praktikum** di beranda PK menampilkan "Segera" selama belum ada modul, lalu otomatis aktif ("N modul").
- **API:** `GET /api/medcoel/catatan/pk/praktikum-video` (daftar), `.../praktikum-video/{id}` (modul utuh + alamat media bertoken), `.../media/{id}/{video.mp4|poster.webp|subtitle.vtt|thumbs.jpg|thumbs.vtt}?t=<token>`,
  gambar materi lewat `.../aset/praktikum-video/{id}/{berkas}.webp` (header Authorization seperti gambar bab). Hanya PK (mata kuliah lain 404).
- **Keamanan video:** `<video>` tidak bisa mengirim header Authorization, jadi detail modul memberi token JWT 6 jam (ditandatangani `tokenKey` akun, hanya untuk satu modul). Setiap permintaan media memeriksa ulang akun
  (aktif) dan kampus FK UNAIR; ganti kata sandi atau pindah kampus langsung mematikan akses. Streaming memakai `FileFS` (Range/seek, tidak dimuat utuh ke memori). Video tidak ada di folder publik web.
- **Pemutar & pratinjau garis waktu:** pemutar buatan sendiri (`apps/web/src/features/catatan-pa/VideoPlayer.jsx`, kontrol minimal: putar/jeda, waktu, garis waktu, volume, kecepatan, teks, layar penuh) berupa kapsul mengambang **di bawah gambar**, supaya teks yang menyatu dengan video tidak tertutup.
  Karena video sudah berteks, `subtitle.vtt` **mati sejak awal** (tombol Teks menyalakannya). Di iPhone layar penuh memakai pemutar bawaan iOS (tanpa thumbnail).
  Uji terbatas satu modul di Mac/iPhone tanpa menyalakan `SHOW_PRAKTIKUM`: `npm run uji:praktikum` (lihat `docs/UJI_PEMUTAR_PRAKTIKUM.md`). Mouse melintas di garis waktu = thumbnail + cap waktu di atas kursor
  (video tidak bergeser); klik atau geser-lalu-lepas = pindah posisi. Sentuh-geser: pratinjau tampil selama jari di layar, video pindah saat jari diangkat. Keyboard di garis waktu: ←/→ 5 dtk, PageUp/PageDown 10 dtk, Home/End.
  Pratinjau memakai **satu sprite JPEG + WebVTT** (`thumbs.jpg#xywh=`) yang diunduh sekali lewat token media yang sama (tanpa seek/unduh segmen video). Bila `thumbs.*` tidak ada atau gagal dimuat, hanya cap waktu yang tampil. Fungsi murni: `seekPreview.js` (+ tes).
  Video dan thumbnail dilayani dari disk server lewat PocketBase; repo ini tidak memakai bucket S3/Biznet, jadi tidak ada kredensial S3 di sisi klien maupun di repo.
- **Progres:** jawaban post-test disimpan di `jawab` PK (id soal berawalan `<id-modul>-`), penanda selesai di `paham["praktikum#<id>"]`; **tanpa migrasi**. Hasil "Latihan soal" PK tidak berubah (modul tidak ikut bank soal bab).
  Kemajuan "Bab" di kartu mata kuliah hanya menghitung soal bab.
- **Ukuran:** anjuran ≤ 30 MB per video (batas tes 120 MB); video ikut repo/deploy seperti gambar bab.
- **Tes:** `npm test --prefix apps/pocketbase` (format modul, jalur media, tiap modul di folder) dan `PB_URL=http://127.0.0.1:8093 node apps/pocketbase/test/praktikum-video-api.test.mjs` (HTTP: akses, token, Range, gambar, progres; butuh ffmpeg, membuat modul sementara `uji-otomatis`).
  `deploy/update-medcoel.sh verify` ikut memeriksa daftar/video bila ada modul.

## Progres
Tetap satu baris per akun di `catatan_pa_progress` (**tanpa migrasi baru**). Progres PA tetap datar seperti sebelumnya; progres PK di
kunci `pk` pada JSON yang sama. Menyimpan satu mata kuliah tidak menimpa yang lain (`mergeProgress` di `catatanPaCore.js`). Cadangan
localStorage: `medcoel.pa.progres` dan `medcoel.pk.progres`.

## Tes
```bash
npm test --prefix apps/pocketbase                 # termasuk keutuhan paket PK, penjaga path, penekanan, progres terpisah
npm test --prefix apps/web                        # konversi soal PK, lencana, soal tanpa opsi, penekanan
# API (PocketBase lokal, lihat kepala berkas):
PB_URL=http://127.0.0.1:8093 node apps/pocketbase/test/catatan-pk-api.test.mjs
PB_URL=http://127.0.0.1:8093 node apps/pocketbase/test/catatan-pa-api.test.mjs   # PA tidak boleh berubah
```
`deploy/update-medcoel.sh verify` ikut memeriksa Catatan PK (akses FK UNAIR, 34 bab, gambar, soal, progres; 403 untuk non-FK UNAIR).

## Screenshot
`docs/catatan-pk/` (HP 390 px dan desktop, mode terang; mode gelap sudah dihapus dari fitur ini).
