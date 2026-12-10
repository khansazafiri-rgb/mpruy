# Paket data: Catatan Patologi Anatomi Interaktif (untuk MEDCOEL)

Isi paket ini sudah final dan sudah lolos QC (24 bab, 460 soal, praktikum P2–P6, 82 visual interaktif). **Jangan mengedit file JSON di `content/` dengan tangan**; JSON itu dihasilkan dari `bab.md` per bab. Perubahan isi dilakukan di proyek sumber, bukan di sini.

```
content/
  bab-NN-<id>/            24 folder bab (NN = urutan; id = id bab)
    bab.md                sumber teks bab (mudah dibaca manusia)
    bab.json              metadata bab + urutan bagian + pembuka
    <bagian>.json         satu file per bagian bab (isi utama)
    gambar.json           daftar gambar bab (id -> alt, caption, lihat, sumber slide)
  glosarium-<id-bab>.json istilah per bab (tooltip)
  soal/NN-<id-bab>.json   soal latihan per bab (25 file; 460 soal; + farmakologi 24 soal tanpa catatan)
  praktikum-p2..p6.json   modul praktikum (lesi + foto + Spot Test)
  visual/<id>.json        spesifikasi visual interaktif (82 file; _peta.json = pemetaan ke bagian)
assets/
  <id-bab>/<idGambar>.webp   gambar slide dosen (WebP)
  praktikum/pN/*.webp         foto preparat praktikum
  soal/*.webp                 gambar pendamping soal
referensi/
  app.js app.css template.html   implementasi referensi (satu halaman, JS murni) untuk melihat perilaku komponen
```

## Bagian bab (`<bagian>.json`)
`id, judul, slides[], soal[] (nomor soal tabulasi), pemicu (pertanyaan pembuka), dariNol (penjelasan dasar, markdown), standar (isi utama, markdown + token), ringkas[] (poin ringkas), rantai[] (langkah sebab-akibat: {langkah, kenapa, tanya?}), kotak[] ({jenis: intuisi|mikroskop|klinis|ujian|cek, isi}), tabel[] ({judul, kolom[], baris[][]}), cekDiri[] ({tanya, jawab}), flashcard[] ({depan, belakang}), istilah[] (kunci glosarium), tautan[] ("bab#bagian"), perluDicek[] (catatan ⚠️), visual[] ({id, tipe:"spec", file})`.

**Markdown ringan** (di `dariNol`, `standar`, `isi`, sel tabel): `**tebal**`, `*miring*`, daftar `-`, sub-judul `###`. 
**Token baris tunggal** di `standar`: `{{img:<idGambar>}}`, `{{tabel:<n>}}`, `{{kotak:<n>}}`, `{{rantai:0}}`, `{{viz:<idVisual>}}`. Token memanggil elemen dengan indeks pada array bagian yang sama. Visual/kotak/tabel yang tidak dipanggil token ditampilkan di akhir bagian. Tiga kedalaman baca: **Dari nol** (`dariNol` + `standar`), **Standar** (`standar`), **Ringkas** (`ringkas[]`).

**Penekanan 🔴🟡🟢**: dihitung dari jumlah soal per bagian (`soal[]`): ≥ 4 = sering, 2–3 = penting, 0–1 = dasar.

## Gambar
`gambar.json` : `{ "<idGambar>": { alt, caption, lihat, slide } }`; file di `assets/<id-bab>/<idGambar>.webp`. Tampilkan caption dan kalimat "Yang perlu kamu lihat: …" (`lihat`). Sediakan zoom.

## Soal (`soal/NN-<bab>.json`)
`{ bab, judul, jumlah, soal[], qcRingkas }`; tiap soal: `id, bab, nomorAsli, subtopik (id bagian), stem, opsi {A..E}, kunci, status_kunci (terverifikasi-sumber|disimpulkan|meragukan|dari-pengguna), sumberKunci, pembahasan {benar, ...}, tautanBagian ("bab#bagian"), gambar?/catatanGambar?, qc?`. Semua kunci sudah ditetapkan (tidak ada lagi soal berstatus `meragukan`); UI tidak menampilkan lencana atau catatan peninjauan. Kotak `cek` dan `perluDicek[]` pada data bab tidak ditampilkan.

## Visual interaktif (`visual/<id>.json`)
Semua punya `judul, caption, statusVisual, dibuatOleh, sumberCek, luarBab, cek[], jenis`. Jenis dan isinya:
- `alur`: `langkah[]` ({t, d, nada} atau {cabang:[...]}); kartu berurutan, tombol Putar, ketuk untuk rincian.
- `banding`: `panel[]` ({judul, nada, nilai[], hasil?, sub?}) + `baris[]` label baris; baris sejajar disorot bersama.
- `tahap`: `tahap[]` ({label, judul, nada, butir[], catatan?}) + `batas?` ({setelah, teks}); penggeser.
- `kurva`: `x`, `y`, `seri[]` ({nama, nada, titik[[x,y]]}), `sorot[]`, `kualitatif`; geser untuk membaca nilai.
- `pohon`: `mulai`, `simpul{}` (tanya+opsi atau hasil+alasan).
- `hierarki`: `akar` ({t, d?, nada, anak[]}); buka/tutup.
- `zona`: `zona[]` ({t, sub?, nada, butir[], bobot?}), `tegak?`; ketuk bagian.
`nada`: bad (merah) | good (hijau) | info (biru) | warn (kuning) | kosong (netral). Lihat `referensi/app.js` bagian "mesin visual interaktif" dan `referensi/app.css` bagian "visual interaktif" untuk perilakunya. Visual berstatus `perlu-dicek` tampil dengan lencana ⚠️.

## Praktikum (`praktikum-pN.json`)
`id, judul, sumber, pengantar, lesi[], pembedaTabel?`. Tiap lesi: `id, nama, organ, kelompok, ciriKunci, tab{deskripsi, klinis, makro, mikro, normal}, gambar[] ({file, jenis: makro|mikro|normal, caption, lihat}), pembanding? ({normal, patologis, catNormal, catPato}; slider geser), pembeda, spot ({gambar, hintKlinis, hintMakro, hintMikro, penjelasan}), perluDicek[]`. Spot Test: tampilkan foto `spot.gambar` tanpa nama, 3 petunjuk bertahap, pilihan = semua lesi modul.
Teks dapat memuat `{{ed:catatan editor}}` (koreksi/komentar editor); tampilkan sebagai catatan kecil.

## Aturan
- Isi medis adalah sumber kebenaran. Jangan menulis ulang, meringkas, atau "memperbaiki" isi.
- Jangan membuat/menggambar ulang gambar atau diagram medis; pakai file yang ada.
- Semua gambar sudah WebP; muat dengan lazy-loading.
- Bahasa antarmuka: Indonesia.
