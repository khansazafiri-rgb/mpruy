# PROMPT: Pasang "Catatan Patologi Klinik" ke web MEDCOEL (lewat Pull Request)

Kamu bekerja di repositori GitHub web **MEDCOEL** milikku. Tugasmu: menambahkan fitur **Catatan Patologi Klinik interaktif** dari paket data di folder `<PATH_PAKET>` (isi: `README_DATA.md`, `content/`, `assets/`, `referensi/`). **Baca `<PATH_PAKET>/README_DATA.md` dulu**: itu skema data lengkap. Hasil akhirnya satu Pull Request, bukan push ke `main`.

## 0. Cara kerja (hemat tenaga dan aman)
1. **Jangan langsung menulis kode.** Pelajari repo dulu: stack (framework, bundler, router), struktur folder, komponen UI yang sudah ada, design token (warna, font, radius, bayangan, mode gelap/terang), cara halaman dan data dimuat, dan apakah sudah ada sistem akun, progres belajar, atau bank soal.
2. **Cek dulu apakah repo sudah memuat fitur "Catatan Patologi Anatomi"** (dari pekerjaan sebelumnya; cari kata "Catatan Patologi Anatomi", `bab-*`, `visual`, `praktikum`). **Bila sudah ada, jangan membuat fitur baru dari nol.** Jadikan fitur itu mendukung **dua mata kuliah (PA dan PK)** dengan komponen yang sama (daftar bab, halaman bab, mesin visual, latihan soal, glosarium, pencarian, progres). PK hanya menambah **data dan konfigurasi**. Pisahkan kunci penyimpanan progres per mata kuliah supaya tidak bertabrakan. Perbedaan PK dari PA: 34 bab; ambang penekanan ≥3/2/≤1 (bukan ≥4/2-3/0-1); tidak ada modul praktikum; field soal tambahan `tipe`, `qcKunci`, `status_kunci` baru (lihat README_DATA).
3. Kirim **rencana singkat (maks. 25 baris)**: file yang akan dibuat/diubah, bagaimana data dimuat, apa yang dipakai ulang, dan pertanyaanmu. Tunggu aku menyetujui rencana.
4. Buat branch baru `fitur/catatan-pk`. **Jangan menyentuh `main`**, jangan mengubah fitur MEDCOEL lain di luar yang perlu untuk menautkan halaman baru (mis. satu entri menu atau pemilih mata kuliah).
5. Kerjakan **bertahap**. Tahap 1 = pilot: daftar bab + satu bab penuh (**Anemia**, bab 1: 7 bagian, 4 visual) + gaya sudah benar. **Berhenti dan tunjukkan** (screenshot lebar HP 390 px dan desktop, mode terang dan gelap) sebelum mengerjakan 33 bab sisanya.
6. Jangan mengarang isi medis. Data di paket adalah sumber kebenaran; tampilkan apa adanya.

## 1. Gaya tampilan (paling penting)
- **Seluruh tampilan harus mengikuti gaya MEDCOEL yang sudah ada di repo**: pakai komponen, token, font, warna, spacing, bentuk tombol/kartu/tab, dan mode gelap MEDCOEL. Halaman baru harus terasa seperti bagian asli MEDCOEL: tenang, rapi, tidak berlebihan, tidak padat.
- **Jangan menyalin gaya dari `referensi/app.css`.** Folder `referensi/` hanya untuk melihat *perilaku* dan struktur komponen. Warna semantik di sana (merah = bahaya/terhambat, hijau = baik, kuning = perhatian, biru = informasi) harus dipetakan ke token MEDCOEL, bukan ke hex dari file referensi.
- Mobile-first (target 390 px), area ketuk ≥ 44 px, teks isi ≥ 16 px, kontras cukup di kedua mode, bisa dioperasikan dengan keyboard, hormati `prefers-reduced-motion`.

## 2. Yang dibangun
1. **Daftar bab** (34 bab, urut `no`), tiap kartu: judul, jumlah bagian, jumlah soal, progres.
2. **Halaman bab**: bagian-bagian berurutan (daftar isi lengket), **tiga kedalaman baca** (Dari nol, Standar, Ringkas; ingat pilihan pengguna), chip penekanan **🔴 sering / 🟡 penting / 🟢 dasar** (dari jumlah soal per bagian: ≥3 / 2 / 0–1), tombol "sudah paham" per bagian.
3. **Komponen isi** (lihat README_DATA): gambar dengan caption + "Yang perlu kamu lihat" + zoom; tabel (di HP bisa digeser horizontal, jangan memotong); kotak (intuisi, klinis, ujian, cek); **rantai sebab-akibat bertahap** (pengguna menebak dulu, lalu membuka jawaban); **cek diri** (jawaban tersembunyi); **flashcard**; **tooltip glosarium** (istilah pertama pada tiap bagian).
4. **Visual interaktif** (7 jenis: alur, banding, tahap, kurva, pohon, hierarki, zona) dari `content/visual/*.json`. Bila komponen visual PA sudah ada di repo, **pakai ulang**; bila belum, buat satu komponen per jenis yang membaca spesifikasi JSON (jangan menulis satu per satu). Perilaku acuan ada di `referensi/app.js` (cari "mesin visual interaktif"). Tampilkan lencana "Skema interaktif" dan lencana ⚠️ untuk `statusVisual: perlu-dicek`. Kurva `kualitatif` harus diberi keterangan "skema, bukan data ukur".
5. **Latihan soal** dari `content/soal/*.json` (427 soal): filter per bab dan per bagian, kunci + pembahasan, penanda soal yang salah, mode "review yang salah". **Pakai ulang sistem soal MEDCOEL/PA yang sudah ada** dan tulis pengonversi dari format paket; jangan membuat bank soal ganda. Tangani `tipe` (`mcq`, `1234`, `sebab_akibat`, `short`) dan soal tanpa opsi (tombol "Tampilkan jawaban"). Lencana peringatan untuk `status_kunci` = `meragukan` (16 soal) dan `disimpulkan` (11 soal); tampilkan `qcKunci.catatan/usulan` bila ada. Pertahankan `tautanBagian` ("lihat bagian terkait").
6. **Pencarian** lintas bab/bagian/glosarium (dan lintas mata kuliah bila PA sudah ada).
7. **Progres belajar**: pakai mekanisme penyimpanan yang sudah ada di MEDCOEL (akun, bila ada); bila belum ada, `localStorage` dengan `try/catch` dan awalan kunci khusus PK.

## 3. Kinerja dan struktur
- Muat data **per bab** (lazy), bukan semua sekaligus; total aset ±14 MB (WebP), semua gambar `loading="lazy"` dengan lebar/tinggi tetap agar layout tidak melompat.
- Taruh data di folder yang sesuai konvensi repo; jangan mengubah nama field. Tulis pemuat data tipis; jangan mengubah isi JSON.
- Abaikan `bab.md` dan `QC_*.md` untuk tampilan: gunakan JSON.

## 4. Batasan
- Jangan menulis ulang, meringkas, atau "memperbaiki" isi medis; jangan membuat gambar/diagram medis baru.
- Jangan commit rahasia (token, kunci API, `.env`). Jangan menambah dependensi besar tanpa alasan; sebutkan di rencana bila perlu.
- Jangan menghapus atau memformat ulang file MEDCOEL yang tidak terkait, dan jangan mengubah data Patologi Anatomi.

## 5. Selesai bila
- PR terbuka dari `fitur/catatan-pk` dengan deskripsi: apa yang dibuat, cara menjalankan, screenshot (HP + desktop, terang + gelap), dan daftar yang **belum** dikerjakan.
- Semua 34 bab terbuka tanpa galat konsol, tanpa gambar rusak, tanpa scroll horizontal pada halaman di lebar 390 px.
- Satu bab diuji menyeluruh: ketiga kedalaman baca, semua jenis komponen, semua visual bab itu, dan latihan soal bab itu (termasuk satu soal tipe `1234`).
- Data PA tetap utuh dan fitur PA tetap berjalan.
- Bila ada keputusan desain yang tidak jelas, tanyakan di PR atau di rencana; jangan menebak.
