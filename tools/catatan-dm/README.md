# Catatan Dokter Muda (DM)

Sumber: 38 berkas docx per stase/bab (folder Drive "catatan DM") + katalog SKDI (`skdi_penyakit.csv`,
`skdi_keterampilan_prosedur.csv`, `stase_catalog.json`).

Bangun ulang konten (hasil masuk ke `apps/pocketbase/content/catatan-dm`):

```bash
python3 -I tools/catatan-dm/build_dm.py --docx FOLDER_DOCX \
  --csv-penyakit skdi_penyakit.csv --csv-prosedur skdi_keterampilan_prosedur.csv --katalog stase_catalog.json
```

Perlu `python-docx` dan `Pillow`. Gambar dikonversi ke webp (maks 1600 px).

Menambah stase baru (mis. Psikiatri, THT, Mata): taruh docx-nya di folder yang sama dengan pola nama
`KODE-N_judul.docx` lalu jalankan ulang perintah di atas. Peta SKDI (`/catatan-dm/cakupan`) otomatis menghitung ulang.

Glosarium (istilah yang bisa diketuk di teks): `glosarium.json`, dibangun otomatis di akhir build oleh
`glosarium.py` dari judul catatan dan singkatan "Kepanjangan (SINGKATAN)". Istilah terlalu umum masuk daftar `UMUM`.

Latihan singkat, pasangkan, urutkan, dan flashcard per bagian dibuat otomatis di web dari isi catatan
(`apps/web/src/features/catatan-dm/latihan.js`), tanpa soal tambahan. Ini soal ringan, bukan simulasi ujian.

Server: `pb_hooks/catatan-dm.pb.js` + `lib/catatanDm.js` (wajib login; data tidak di folder publik).
Web: `apps/web/src/features/catatan-dm`. Progres belajar disimpan di perangkat (localStorage `medcoel.dm.progres`).
Tes: `cd apps/pocketbase && node --test test/catatan-dm.test.mjs`.
