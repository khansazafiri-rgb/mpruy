# Catatan Patologi Klinik (mata kuliah kedua di akses eksklusif FK Universitas Airlangga)

Patologi Klinik memakai **fitur yang sama** dengan Catatan Patologi Anatomi (lihat `CATATAN_PA.md`): daftar bab, halaman bab
dengan tiga kedalaman baca, mesin visual, latihan soal, flashcard, glosarium, dan pencarian. PK hanya menambah **data dan konfigurasi**.
Hak akses sama: hanya akun FK Universitas Airlangga resmi (atau admin).

## Isi
34 bab, 427 soal, 66 visual interaktif, 195 gambar (±18 MB WebP). Tanpa praktikum dan tanpa Farmakologi.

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
- Tidak ada menu/rute Praktikum untuk PK; jalur gambar PK tidak boleh sub-folder.
- Soal: `tipe` `1234` dan `sebab_akibat` memakai pilihan A–E biasa; soal tanpa opsi (`enzim-hati-jantung-pankreas-220`) memakai tombol
  "Tampilkan jawaban" (tidak dicatat benar/salah). Lencana kunci hanya untuk `meragukan` ("Kunci diragukan, cek dosen") dan `disimpulkan`;
  `terverifikasi-sumber` dan `dari-pengguna` tanpa lencana. `qcKunci.catatan/usulan` tampil sebagai "Catatan QC" kecil.
- Visual berstatus `perlu-dicek` bertanda ⚠️; `luarBab` tampil sebagai "Catatan sumber"; kurva `kualitatif` diberi keterangan "skema, bukan data ukur".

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
