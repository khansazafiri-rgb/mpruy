# Paket data: Catatan Patologi Klinik Interaktif (untuk MEDCOEL)

Isi paket ini sudah lolos build dan QC (34 bab, 427 soal, 66 visual interaktif). **Jangan mengedit file JSON di `content/` dengan tangan**; JSON dihasilkan dari `bab.md` per bab. Perubahan isi dilakukan di proyek sumber, bukan di sini. Tidak ada modul praktikum pada paket ini.

```
content/
  bab-NN-<id>/            34 folder bab (NN = nomor kolom tabulasi; id = id bab)
    bab.md                sumber teks bab (mudah dibaca manusia)
    bab.json              metadata bab + urutan bagian (field "urutan") + pembuka
    <bagian>.json         satu file per bagian bab (isi utama)
    gambar.json           daftar gambar bab (id -> alt, caption, lihat, slide)
  glosarium-<id-bab>.json istilah per bab (tooltip)
  soal/NN-<id-bab>.json   soal latihan per bab (34 file; 427 soal); QC_*.md = laporan untuk manusia (boleh diabaikan)
  visual/<id>.json        spesifikasi visual interaktif (66 file; _peta.json = pemetaan ke bagian)
assets/
  <id-bab>/<idGambar>.webp   gambar slide dosen (WebP)
referensi/
  app.js app.css template.html   implementasi referensi (satu halaman, JS murni) untuk melihat perilaku komponen
```

## Bagian bab (`<bagian>.json`)
`id, judul, slides[], soal[] (nomor soal tabulasi), pemicu (pertanyaan pembuka), dariNol (penjelasan dasar, markdown), standar (isi utama, markdown + token), ringkas[] (poin ringkas), rantai[] (langkah sebab-akibat: {langkah, kenapa, tanya?}), kotak[] ({jenis: intuisi|mikroskop|klinis|ujian|cek, isi}), tabel[] ({judul, kolom[], baris[][]}), cekDiri[] ({tanya, jawab}), flashcard[] ({depan, belakang}), istilah[] (kunci glosarium), tautan[] ("bab#bagian"), perluDicek[] (catatan ⚠️), visual[] ({id, tipe:"spec", file})`.

**Markdown ringan** (di `dariNol`, `standar`, `isi`, sel tabel): `**tebal**`, `*miring*`, daftar `-`, sub-judul `###`.
**Token baris tunggal** di `standar`: `{{img:<idGambar>}}`, `{{tabel:<n>}}`, `{{kotak:<n>}}`, `{{rantai:0}}`, `{{viz:<idVisual>}}`. Token memanggil elemen dengan indeks pada array bagian yang sama. Visual/kotak/tabel yang tidak dipanggil token ditampilkan di akhir bagian. Tiga kedalaman baca: **Dari nol** (`dariNol` + `standar`), **Standar** (`standar`), **Ringkas** (`ringkas[]`).

**Penekanan 🔴🟡🟢** dihitung dari jumlah soal per bagian (`soal[]`): **≥ 3 = sering (🔴), 2 = penting (🟡), 0–1 = dasar (🟢)**. (Ambang ini beda dari Patologi Anatomi karena rata-rata soal per bab di PK lebih sedikit.)

## Gambar
`gambar.json`: `{ "<idGambar>": { alt, caption, lihat, slide, clip } }`; file di `assets/<id-bab>/<idGambar>.webp`. Tampilkan caption dan kalimat "Yang perlu kamu lihat: …" (`lihat`). Sediakan zoom.

## Soal (`soal/NN-<bab>.json`)
`{ bab, judul, jumlah, soal[], qcRingkas }`; tiap soal: `id, bab, nomorAsli, tipe, subtopik (id bagian), stem, opsi {A..E}, kunci, status_kunci, sumberKunci, pembahasan {benar, opsi{}}, tautanBagian ("bab#bagian"), qcKunci?`.

- `tipe`: `mcq` (394 soal; satu jawaban), `1234` (22; pilih kombinasi pernyataan 1–2–3–4: tampilkan sebagai pilihan A–E seperti biasa dan pernyataan 1–4 di stem), `sebab_akibat` (10; pernyataan, kata "sebab", alasan: opsi A–E tetap), `short` (1; tanpa opsi).
- Soal **tanpa opsi** (`enzim-hati-jantung-pankreas-220`): tampilkan stem dengan tombol "Tampilkan jawaban" (kunci + pembahasan), jangan memaksa pilihan.
- `status_kunci`: `dari-pengguna` (382; kunci dari tabulasi pengguna, belum dicocokkan slide), `terverifikasi-sumber` (18), `disimpulkan` (11), `meragukan` (16). **Beri lencana peringatan hanya untuk `meragukan` dan `disimpulkan`** (teks: "kunci diragukan, cek dosen"/"kunci disimpulkan"). Tidak perlu lencana untuk dua status lain.
- `qcKunci` ({hasil: setuju|cek-slide|meragukan, catatan, usulan, diperiksa}): bila `catatan` atau `usulan` tidak kosong, tampilkan sebagai "Catatan QC" kecil di bawah pembahasan.
- Pertahankan `tautanBagian` ("lihat bagian terkait").

## Visual interaktif (`visual/<id>.json`)
Semua punya `judul, caption, statusVisual, dibuatOleh, sumberCek, luarBab, cek[], jenis`. Jenis dan isinya:
- `alur`: `langkah[]` ({t, d, nada} atau {cabang:[...]}); kartu berurutan, tombol Putar, ketuk untuk rincian.
- `banding`: `panel[]` ({judul, nada, nilai[], hasil?, sub?}) + `baris[]` label baris; baris sejajar disorot bersama.
- `tahap`: `tahap[]` ({label, judul, nada, butir[], catatan?}) + `batas?` ({setelah, teks}); penggeser.
- `kurva`: `x`, `y`, `seri[]` ({nama, nada, titik[[x,y]]}), `sorot[]`, `kualitatif`; geser untuk membaca nilai. Kurva `kualitatif` menggambarkan tren, bukan data ukur.
- `pohon`: `mulai`, `simpul{}` (tanya+opsi atau hasil+alasan).
- `hierarki`: `akar` ({t, d?, nada, anak[]}); buka/tutup.
- `zona`: `zona[]` ({t, sub?, nada, butir[], bobot?}), `tegak?`; ketuk bagian.
`nada`: bad (merah) | good (hijau) | info (biru) | warn (kuning) | kosong (netral). Lihat `referensi/app.js` bagian "mesin visual interaktif" dan `referensi/app.css` bagian "visual interaktif". Visual berstatus `perlu-dicek` tampil dengan lencana ⚠️; `luarBab` berisi catatan bila isi visual berasal dari luar slide dosen (tampilkan sebagai catatan kecil).

## Aturan
- Isi medis adalah sumber kebenaran. Jangan menulis ulang, meringkas, atau "memperbaiki" isi.
- Jangan membuat/menggambar ulang gambar atau diagram medis; pakai file yang ada.
- Semua gambar sudah WebP; muat dengan lazy-loading.
- Bahasa antarmuka: Indonesia.
