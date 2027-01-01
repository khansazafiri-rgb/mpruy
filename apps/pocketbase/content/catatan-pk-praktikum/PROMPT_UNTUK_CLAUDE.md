# Prompt untuk Claude penulis modul (salin seluruh isi di bawah garis, tempel ke Claude yang membuat video)

Ganti bagian `<...>` sebelum dikirim.

---

Tolong buatkan **satu modul Praktikum Patologi Klinik** untuk web MEDCOEL (akses eksklusif FK Universitas Airlangga).

**Topik praktikum:** `<mis. Hitung jenis leukosit>`
**Sumber materi:** `<slide/ppt/modul dosen, atau tulis "dari video yang sudah saya buat">`
**Video:** `<file mp4 yang sudah dibuat / minta dibuat>`

Satu modul = satu folder berisi `video.mp4`, `modul.json`, (opsional) `poster.webp`, `subtitle.vtt`, `gambar/*.webp`, dan pasangan `thumbs.jpg` + `thumbs.vtt` (pratinjau garis waktu; dibuat otomatis oleh `init`, jangan diedit tangan).
Halaman web akan menampilkan berurutan: **Video → Materi pembahasan di bawah video → Post-test → Flashcard**. Praktikum Patologi Klinik ini
berbeda dari Patologi Anatomi (yang berisi foto lesi): di sini kontennya video + pembahasan.

## Yang harus kamu hasilkan

1. `video.mp4`: MP4 H.264+AAC, 720p, `-movflags +faststart`, **≤ 30 MB**.
   `ffmpeg -i asli.mp4 -vf "scale=-2:720" -c:v libx264 -crf 28 -preset slow -c:a aac -b:a 96k -movflags +faststart video.mp4`
2. `modul.json` dengan struktur persis seperti ini (semua kolom bahasa Indonesia):

```json
{
  "id": "hitung-jenis-leukosit",
  "no": 1,
  "judul": "Judul praktikum",
  "ringkas": "1-2 kalimat untuk kartu daftar.",
  "video": { "file": "video.mp4", "durasiDetik": 312, "poster": "poster.webp" },
  "bab": ["anemia"],
  "materi": [
    { "id": "tujuan", "judul": "Tujuan dan alat", "detik": 0, "blok": [
      { "tipe": "teks", "isi": "Paragraf. **tebal**, *miring*.\n\n- butir\n\n1. langkah" },
      { "tipe": "kotak", "jenis": "klinis", "isi": "intuisi | mikroskop | klinis | ujian" } ] },
    { "id": "langkah", "judul": "Langkah kerja", "detik": 95, "blok": [
      { "tipe": "gambar", "file": "alat.webp", "alt": "deskripsi", "caption": "keterangan", "lihat": "opsional" },
      { "tipe": "tabel", "judul": "opsional", "kolom": ["A", "B"], "baris": [["1", "2"]] } ] }
  ],
  "posttest": { "soal": [
    { "id": "hitung-jenis-leukosit-q1", "tipe": "mcq", "stem": "…?",
      "opsi": { "A": "…", "B": "…", "C": "…", "D": "…", "E": "…" }, "kunci": "C",
      "pembahasan": { "benar": "mengapa C benar", "opsi": { "A": "mengapa A salah (opsional)" } } } ] },
  "flashcard": [ { "depan": "pertanyaan/istilah", "belakang": "jawaban/penjelasan" } ]
}
```

Aturan yang dicek validator (semuanya wajib):
- `id` = nama folder, kebab-case. `no` = urutan modul (angka, unik).
- `video.durasiDetik` = durasi sebenarnya dalam detik (bilangan bulat).
- `materi[].detik` (opsional) = detik di video yang dibahas bagian itu → muncul tombol "Putar dari mm:ss". Harus ≤ durasi video.
- Urutan materi mengikuti urutan video. Teks pembahasan harus menjelaskan **apa yang terjadi di video dan mengapa** (prinsip, nilai normal, interpretasi, jebakan), bukan sekadar mengulang narasi.
- **Post-test:** 5-10 soal pilihan ganda gaya ujian FK (vignette klinis bila cocok), 1 jawaban benar, `id` soal **harus diawali `<id-modul>-`**, opsi A-D atau A-E, `pembahasan.benar` wajib.
- **Flashcard:** 8-20 kartu, ringkas (depan = pertanyaan/istilah, belakang = jawaban).
- Gambar materi: WebP di `gambar/` (`ffmpeg -i foto.png -c:v libwebp -quality 82 gambar/nama.webp`), tiap gambar ada `alt` dan `caption`.
- Tidak boleh ada tulisan `TODO` yang tertinggal. Tidak ada foto yang memperlihatkan wajah/identitas pasien.
- Isi medis harus akurat; kalau ragu pada angka/nilai rujukan, tulis sumbernya di `kotak` jenis `ujian` atau tanyakan ke saya, jangan mengarang.

## Cara menaruh ke repo (kalau kamu punya akses repo `mpruy`)

```bash
cd apps/pocketbase
node scripts/praktikum-video.mjs init <id-modul> <path/video.mp4>   # membuat folder + modul.json kerangka + poster + pratinjau garis waktu (thumbs) + durasi
# isi apps/pocketbase/content/catatan-pk-praktikum/modul/<id-modul>/modul.json, taruh gambar di gambar/
node scripts/praktikum-video.mjs validate <id-modul>                 # harus hijau, pesan galat menyebut kolom yang salah
npm test                                                             # harus hijau
```

Commit hanya folder `apps/pocketbase/content/catatan-pk-praktikum/modul/<id-modul>/`. Jangan mengubah kode web/server dan jangan push ke
`main` atau branch integrasi tanpa persetujuan saya. Detail lengkap: `apps/pocketbase/content/catatan-pk-praktikum/README_FORMAT.md`.

**Kalau kamu TIDAK punya akses repo:** keluarkan hasilnya sebagai folder `<id-modul>/` (berisi `modul.json`, `video.mp4`, dan berkas opsional lain)
yang bisa saya taruh di `apps/pocketbase/content/catatan-pk-praktikum/modul/`, lalu tulis ulang `modul.json` utuh di pesanmu agar saya bisa menyalinnya.
