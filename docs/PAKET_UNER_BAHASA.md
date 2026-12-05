# Paket UNER: bahasa Indonesia / English

Pilihan bahasa **ID | EN** hanya ada di dua tempat: **Skimming (tabulasi) semua mata kuliah** (PA, PK, Farmakologi UTB/UAB) dan **seluruh Farmakologi** (beranda, bab, latihan soal, flashcard, pencarian). Bab, soal, dan flashcard Patologi Anatomi/Klinik tetap Indonesia dan tombolnya tidak tampil di sana. Pilihan tersimpan per perangkat (`localStorage` `medcoel.catatan.lang.v1`); bawaannya Indonesia. Batas halaman ada di `paLang.js` (`langAvailable`).

Cakupan terjemahan saat ini (sisanya tetap Indonesia karena gagal validasi): skimming FK UTB/UAB ±5400 string, skimming PK ±6000, skimming PA ±3300, isi bab Farmakologi ±8000.

## Cara kerja

- **Sumber tetap Indonesia.** Berkas JSON di `apps/pocketbase/content/catatan-*` tidak diubah.
- **Terjemahan = "overlay"** di samping tiap berkas: `X.json` → `X.en.json`, berisi `{"v":1,"s":{"/jalur/ke/string":"English"},"h":{"/jalur/ke/string":"sha1-8 dari sumber"}}`.
- **Server** (`pb_hooks/lib/catatanPa.js`): endpoint `/api/medcoel/catatan/{mk}/…` menerima `?lang=en`. Bila ada, tiap JSON yang dibaca ditimpa dengan overlay-nya; hanya string yang sudah ada di sumber yang diganti. String tanpa terjemahan tetap tampil Indonesia (tidak ada halaman kosong). Tanpa `?lang=en`, overlay tidak pernah dibaca. Akses tetap dijaga (FK UNAIR/admin).
- **Klien** (`features/catatan-pa/paLang.js`, `paText.js`, `LangSwitch.jsx`): `useContentLang()`, `withLang()` menambahkan `?lang=en` ke semua pemanggilan isi; teks antarmuka paket lewat `tt('Teks Indonesia')` dengan kamus di `paText.js`. Ganti bahasa membangun ulang halaman dan memuat ulang isinya.

## Membuat atau memperbarui terjemahan

Terjemahan dibuat **offline** dengan model NLLB-200 (1.3B, CTranslate2 int8) lewat `apps/pocketbase/scripts/translate-en/`:

```sh
python3 -m venv venv && venv/bin/pip install ctranslate2 sentencepiece transformers torch huggingface_hub
# unduh facebook/nllb-200-distilled-1.3B lalu konversi:
venv/bin/ct2-transformers-converter --model <snapshot> --output_dir nllb13-int8 --quantization int8
MODEL=nllb13-int8 TOK=<snapshot> PY=venv/bin/python bash apps/pocketbase/scripts/translate-en/run.sh
```

`translate.py` memecah teks per kalimat, melindungi token (`{{img:…}}`, `{{tabel:…}}`, daftar, spasi), mengganti istilah yang sering salah (mis. "hati" → liver) sebelum diterjemahkan, lalu **memvalidasi**: kalimat hilang/bertambah (rasio panjang), angka berubah, sisa kata Indonesia, karakter tak dikenal. Kalimat yang gagal tetap Indonesia. Hasil kalimat disimpan di cache (`--cache`) sehingga proses bisa dilanjutkan; `--retry-failed` mencoba lagi yang gagal.

Bila sumber Indonesia berubah, jalankan ulang skrip: `npm test --prefix apps/pocketbase` (`test/catatan-en.test.mjs`) akan gagal selama ada overlay yang sumbernya sudah berubah (hash `h` tidak cocok).

## Batasan yang perlu diketahui

- Terjemahan **otomatis (mesin)**, tidak ditinjau dokter. Ada pita peringatan di mode English: istilah penting, dosis, dan angka tetap harus dicek ke versi Indonesia. Angka divalidasi otomatis, tetapi istilah klinis bisa keliru (mis. nama pasien, singkatan lokal).
- Cetak tebal/miring kadang hilang pada kalimat yang gagal dipertahankan penandanya (isi tetap benar).
- Teks di dalam gambar/SVG, nama berkas sumber, dan keterangan asal kunci ("Asal soal dan kunci") tidak diterjemahkan.
- Satu mode bahasa per perangkat; progres belajar (jawaban, paham, kartu) dipakai bersama oleh kedua bahasa.
