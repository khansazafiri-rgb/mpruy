# Soal UKMPPD di Catatan Dokter Muda

## Untuk pengguna

- Halaman **butir** Catatan DM punya bagian **Soal UKMPPD** (ada juga di daftar isi).
- Halaman **bab** punya latihan campuran satu bab, jumlah soal per butir, dan tautan **Simulasi satu stase**.
- Soalnya dikerjakan di halaman latihan biasa: kunci muncul setelah dijawab, masuk Riwayat, dan bisa dilaporkan.

## Cara kerja

- Satu mata kuliah per stase (`dm-ipd`, `dm-bed`, ...), `faculty = "dokter-muda"` sehingga tidak muncul di katalog
  preklinik. Satu BAB per bab catatan.
- Butir SKDI tiap soal disimpan di `questions.setTitle`.
- Endpoint: `GET /api/medcoel/catatan-dm/soal/{bab}` dan `POST /api/medcoel/catatan-dm/soal/{bab}/mulai`.
- Isi ada di `apps/pocketbase/content/soal-dm` (memuat kunci jawaban). Sekitar satu menit setelah PocketBase
  dijalankan, `pb_hooks/soal-dm-muat.pb.js` memasukkannya ke database; kode soal yang sudah ada dilewati. Log:
  `[soal-dm] 9636 soal masuk, 0 bab gagal.`
- `MEDCOEL_SOAL_DM=0` mematikan pemuatan (dipakai tes API di CI).
- Sengaja bukan migrasi: skrip update menolak migrasi yang mengubah jumlah baris `questions`.

## Menambah atau mengganti soal

1. `node tools/soal-dm/bangun.mjs "<folder Medcoel Soal DM UKMPPD>"`
2. Commit, push, lalu update server seperti biasa.

Soal yang sudah masuk tidak ditimpa. Ubah soal lama lewat Dashboard > Edit Soal.
