# Video pembelajaran

Satu video utama per BAB preklinik dan per butir Catatan DM, diputar di atas catatannya pada halaman yang sama. Video lain di tempat yang sama menjadi video tambahan. Tanpa video, halaman catatan tampil seperti biasa.

## Data

| Koleksi | Isi | Akses langsung |
| --- | --- | --- |
| `subject_videos` | video BAB (`subject`, `chapter`); `chapter` kosong = untuk seluruh mata kuliah | admin |
| `dm_videos` | video butir (`butir` = id butir, mis. `p26-kvs-t02`) | admin |
| `video_mappings` | video tanpa kode, menunggu dicocokkan admin | admin |
| `video_progress` | posisi, detik ditonton, dan status selesai per akun | tertutup, hanya lewat API |

- Video utama = baris tampil dengan `order` terkecil.
- `media` dihitung server dari URL. Satu URL di beberapa butir berarti satu video dengan progres yang sama, berkasnya tidak digandakan.
- Migrasi `1800003800_video_pembelajaran.js` hanya menambah kolom dan koleksi. Baris `subject_videos` lama tetap apa adanya.

## API (`/api/medcoel/`, wajib masuk)

- `GET chapters/{id}/notes` menyertakan `videos`; `GET subjects/{slug}` menyertakan `hasVideo` per BAB.
- `GET catatan-dm/video`: id butir yang punya video dan yang sudah ditonton. `GET catatan-dm/video/{butir}`: video satu butir.
- `PUT video/progress`: menyimpan posisi. Selesai dihitung dari detik yang benar-benar diputar, bukan dari menggeser garis waktu.
- `POST admin/video/import` dan `POST admin/video/mappings`: khusus admin, maksimal 500 baris sekali kirim, aman diulang.

## Impor massal

Admin > Video pembelajaran > Impor massal. Unduh templat, isi kolom `url`, lalu unggah atau tempel kembali. Pemisah koma, titik koma, dan tab sama-sama dibaca.

| Kolom | Keterangan |
| --- | --- |
| `url` | wajib; https berakhiran `.mp4`, `.webm`, atau `.m3u8` |
| `kode` | id butir, kode SKDI (`P26.KVS.T02`), atau id BAB. Hanya kode yang persis cocok yang langsung dipasang |
| `judul`, `durasi`, `poster` | opsional; durasi `8:24` |
| `peran` | `tambahan` untuk video tambahan, selain itu video utama |

Baris tanpa kode yang cocok masuk **Perlu dicocokkan** bersama tebakan dari judul atau nama berkas. Tebakan tidak pernah dipasang tanpa dicentang admin.

## Syarat hosting

- Hosting apa pun boleh, asalkan https, mendukung HTTP Range, dan tipe MIME-nya benar. MP4 sebaiknya H.264 + AAC dengan `faststart`.
- HLS di Chrome/Android butuh CORS untuk `.m3u8` dan segmennya (asal web dan asal aplikasi HP).
- **MedCoel hanya menyerahkan tautan kepada pengguna yang masuk. MedCoel tidak bisa mencegah tautan langsung disebarkan.** Untuk perlindungan penuh, hosting perlu URL bertanda tangan atau token; itu belum dibuat karena hosting belum dipilih.
- YouTube tetap bisa dipakai untuk data lama, tetapi kontrolnya milik YouTube dan progresnya tidak tercatat.

## Perilaku pemutar

- Tidak ada permintaan video sebelum tombol putar ditekan. `hls.js` diunduh hanya saat video HLS diputar di peramban tanpa HLS bawaan.
- Di aplikasi HP, layar penuh memakai lapisan sendiri yang diputar mendatar, karena WebView Capacitor membatalkan Fullscreen API.
- Di iPhone dan iPad volume diatur dengan tombol perangkat (aturan iOS); pemutar hanya menyediakan tombol bisu.

## Setelah isi Catatan DM dibangun ulang

Bila id butir berubah, videonya tidak hilang: admin menampilkan peringatan berisi daftar video yang butirnya sudah tidak ada.

## Tes

`npm test`, lalu `npm run test:video --prefix apps/pocketbase` (menyalakan PocketBase sementara sendiri).
