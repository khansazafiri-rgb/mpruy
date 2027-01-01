# Praktikum Patologi Klinik berbasis video: cara menambah modul

Bagian **Praktikum** di Catatan Patologi Klinik (FK Universitas Airlangga, `/catatan-pa/patologi-klinik/praktikum`) berbeda dari Praktikum Patologi Anatomi
yang berisi foto. Tiap **modul** PK berisi, berurutan di satu halaman:

1. **Video** praktikum (diputar langsung di halaman; ada tombol lompat ke menit tertentu dari materi),
2. **Materi pembahasan** di bawah video (teks, gambar, tabel, kotak, visual interaktif),
3. **Post-test** (soal pilihan ganda dengan kunci + pembahasan, skor tersimpan di akun),
4. **Flashcard** (kartu balik, tandai hafal).

Menambah modul = menaruh **satu folder** di `modul/` berisi `modul.json` + berkas video. **Tidak perlu mengubah kode web/server.**
Halaman, daftar, dan tombol di beranda PK muncul otomatis begitu ada minimal satu modul yang lolos validasi.

## Cara cepat (alat bantu)

```bash
cd apps/pocketbase
node scripts/praktikum-video.mjs init <id-modul> <path/video.mp4>   # folder modul + video + poster + pratinjau garis waktu + durasi + modul.json kerangka (penanda TODO)
node scripts/praktikum-video.mjs validate [id-modul]                 # periksa; pesan galat menyebut kolom yang salah (juga: npm run praktikum:validate)
```
Prompt siap tempel untuk Claude penulis modul: `PROMPT_UNTUK_CLAUDE.md` di folder ini.

## Struktur folder

```
apps/pocketbase/content/catatan-pk-praktikum/
  README_FORMAT.md            (berkas ini)
  _template/modul.json        contoh isi lengkap (folder berawalan "_" tidak pernah dilayani)
  modul/
    <id-modul>/               id = kebab-case huruf kecil, mis. hitung-jenis-leukosit
      modul.json              WAJIB: seluruh isi modul (skema di bawah)
      video.mp4               WAJIB: videonya (nama harus persis video.mp4)
      poster.webp             opsional: gambar sampul sebelum video diputar
      subtitle.vtt            opsional: teks (WebVTT, bahasa Indonesia)
      thumbs.jpg + thumbs.vtt opsional, SEPASANG: pratinjau saat kursor/jari melintas di garis waktu (sprite + WebVTT, 1 bingkai / 5 detik).
                              Dibuat otomatis oleh `init`; untuk video yang sudah ada: `node scripts/praktikum-video.mjs thumbs <id-modul>`.
                              Tidak perlu ditulis di modul.json. Tanpa berkas ini pemutar hanya menampilkan cap waktu (seek tetap jalan).
      gambar/                 opsional: gambar untuk materi, semuanya .webp
        <nama>.webp
```

## Video

- Format **MP4, H.264 + AAC**, `faststart` (supaya bisa diputar/geser sebelum selesai diunduh), 720p, bitrate ±1,5 Mbps.
- **Anjuran ukuran ≤ 30 MB per video** (batas keras tes: 120 MB). Repo ini sudah besar; video yang lebih berat sebaiknya dikompres:
  ```bash
  ffmpeg -i asli.mp4 -vf "scale=-2:720" -c:v libx264 -crf 28 -preset slow -c:a aac -b:a 96k -movflags +faststart modul/<id>/video.mp4
  ```
- Poster dari detik tertentu (WebP, lebar 1280):
  ```bash
  ffmpeg -ss 3 -i modul/<id>/video.mp4 -frames:v 1 -vf "scale=1280:-2" -c:v libwebp -quality 80 modul/<id>/poster.webp
  ```
- Hanya akun FK Universitas Airlangga (atau admin) yang bisa memutar; video **tidak ada di folder publik web**, dilayani endpoint bertoken
  yang memeriksa kampus akun (geser/seek didukung).
- Durasi: isi `video.durasiDetik` dengan detik yang benar (`ffprobe -v error -show_entries format=duration -of csv=p=0 video.mp4`, bulatkan).

## `modul.json`

Lihat `_template/modul.json` untuk contoh utuh. Ringkasnya:

| Kolom | Wajib | Isi |
|---|---|---|
| `id` | ya | sama dengan nama folder; kebab-case |
| `no` | ya | urutan tampil (1, 2, 3 …), bilangan bulat |
| `judul` | ya | judul modul (maks 140 karakter) |
| `ringkas` | ya | 1-2 kalimat untuk kartu daftar (maks 500) |
| `video` | ya | `{ "file": "video.mp4", "durasiDetik": 300, "poster": "poster.webp"?, "subtitle": "subtitle.vtt"? }` |
| `bab` | tidak | id bab PK yang terkait, mis. `["urinalisis"]` (tampil sebagai tombol "Baca bab terkait"); id harus ada di Catatan PK |
| `materi` | ya | daftar bagian (≥ 1), lihat di bawah |
| `posttest.soal` | ya | daftar soal pilihan ganda (≥ 1, maks 40) |
| `flashcard` | ya | daftar `{ "depan": "...", "belakang": "..." }` (≥ 1, maks 80) |

### `materi[]` (pembahasan di bawah video)

Setiap bagian: `{ "id": "kebab-case unik", "judul": "...", "detik": 95?, "blok": [ ... ] }`.
`detik` (opsional) = menit video yang dibahas bagian itu; muncul tombol "Putar dari 01:35" yang melompatkan video.

`blok[]` berurutan, tiap blok punya `tipe`:

- `{ "tipe": "teks", "isi": "markdown ringan" }`: **tebal**, *miring*, daftar `- `, daftar bernomor `1. `, sub-judul `### `. Maks 6000 karakter per blok.
- `{ "tipe": "gambar", "file": "nama.webp", "alt": "...", "caption": "...", "lihat": "Yang perlu kamu lihat (opsional)" }`: berkas ada di `gambar/`, WebP
  (`ffmpeg -i foto.png -c:v libwebp -quality 82 gambar/nama.webp`). Boleh tambah `"w"` dan `"h"` (piksel) agar tata letak tidak melompat. Bisa diperbesar.
- `{ "tipe": "tabel", "judul": "...", "kolom": ["A", "B"], "baris": [["...", "..."]] }`: jumlah sel tiap baris = jumlah kolom; sel boleh pakai **tebal**/*miring*.
- `{ "tipe": "kotak", "jenis": "intuisi|mikroskop|klinis|ujian", "isi": "..." }`: kotak berwarna (💡 Intuisi, 🔬 Yang tampak di mikroskop, 🩺 Klinis, ⭐ Poin ujian).
- `{ "tipe": "visual", "spec": { "jenis": "...", "judul": "...", ... } }`: latihan interaktif. `jenis`:
  - `racik`: tabung/pipet/gelas/slide bertahap. `wadah` (1–6, `bentuk` tabung|pipet|gelas|slide), `bahan` (`warna` hex `#rrggbb`), `langkah` (2–24, urut: `{wadah, bahan, t, kenapa, jumlah?, jeda?, grup?}`). Langkah ber-`grup` sama boleh dikerjakan dalam urutan bebas; antar grup tetap berurutan. Mahasiswa bisa *Lihat urutannya* atau *Coba sendiri* (apa yang dituang dulu, kedua, ketiga).
  - `urutkan`: `langkah` 3–14 `{t, kenapa?}`; mahasiswa mengetuk dalam urutan benar.
  - `pasangan` (`pasangan:[{a,b}]`), `pohon` (`mulai`, `simpul`), `banding` (`panel`, `baris`), `alur`, `kalkulator` (`input`, `langkah?`, `hasil`), `spot` (foto di `gambar/` + `pilihan` + `kasus`).
  Spesifikasi diperiksa `validateVisual` di `praktikumVideoCore.js`; modul yang gagal tidak ditampilkan.

### `posttest.soal[]`

Sama dengan format soal PK (`content/catatan-pk/README_DATA.md`), disederhanakan:

```json
{ "id": "<id-modul>-q1", "tipe": "mcq", "stem": "…", "opsi": { "A": "…", "B": "…", "C": "…", "D": "…", "E": "…" },
  "kunci": "C", "pembahasan": { "benar": "mengapa C benar", "opsi": { "A": "mengapa A salah (opsional)" } } }
```

- `id` **harus diawali `<id-modul>-`** dan unik (dipakai untuk menyimpan jawaban di akun; tidak boleh sama dengan soal bab PK).
- `opsi`: A-D atau A-E, berurutan. `kunci` salah satu huruf opsi. `pembahasan.benar` wajib; `pembahasan.opsi` opsional.
- Soal bergaya vignette klinis boleh; tulis ringkas, satu jawaban benar.

## Validasi (wajib hijau sebelum commit)

```bash
npm test --prefix apps/pocketbase      # termasuk tes "Praktikum PK video": struktur, berkas ada, id unik, ukuran video
```

Tes memeriksa setiap folder di `modul/`: `id` = nama folder, berkas yang dirujuk ada, id soal unik, blok valid, bab terkait ada, video ≤ 120 MB.
Pesan galat menyebut persis kolom yang salah.

## Aturan isi

- Isi medis adalah tanggung jawab penulis modul: cek ke slide/sumber dosen. Jangan menaruh data pasien nyata atau foto yang memperlihatkan wajah/identitas.
- Bahasa antarmuka dan isi: Indonesia. Terjemahan Inggris (opsional) bisa ditaruh di `modul.en.json` di samping `modul.json`
  (`{"v":1,"s":{"/judul":"English title", "/materi/0/blok/0/isi":"..."}}`; jalur JSON-pointer ke string yang ingin ditimpa).
- Jangan commit video berhak cipta pihak lain atau musik berlisensi.
