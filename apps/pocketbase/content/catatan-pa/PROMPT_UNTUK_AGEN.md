# PROMPT: Pasang "Catatan Patologi Anatomi" ke web MEDCOEL (lewat Pull Request)

Kamu bekerja di repositori GitHub web **MEDCOEL** milikku. Tugasmu: menambahkan fitur **Catatan Patologi Anatomi interaktif** dari paket data di folder `<PATH_PAKET>` (isi: `README_DATA.md`, `content/`, `assets/`, `referensi/`). **Baca `<PATH_PAKET>/README_DATA.md` dulu**: itu skema data lengkap. Hasil akhirnya satu Pull Request, bukan push ke `main`.

## 0. Cara kerja (hemat tenaga dan aman)
1. **Jangan langsung menulis kode.** Pelajari repo dulu: stack (framework, bundler, router), struktur folder, komponen UI yang sudah ada, design token (warna, font, radius, bayangan, mode gelap/terang), cara halaman dan data dimuat, dan apakah sudah ada sistem akun, progres belajar, atau bank soal. Lalu kirim **rencana singkat (maks. 25 baris)**: file yang akan dibuat/diubah, bagaimana data dimuat, apa yang dipakai ulang dari MEDCOEL, dan pertanyaanmu. Tunggu aku menyetujui rencana.
2. Buat branch baru `fitur/catatan-pa`. **Jangan menyentuh `main`**, jangan mengubah fitur MEDCOEL lain di luar yang perlu untuk menautkan halaman baru (mis. satu entri menu).
3. Kerjakan **bertahap**. Tahap 1 = pilot: daftar bab + satu bab penuh (**Inflammation**) + gaya sudah benar. **Berhenti dan tunjukkan** (screenshot lebar HP 390 px dan desktop, mode terang dan gelap) sebelum mengerjakan 23 bab sisanya.
4. Jangan mengarang isi medis. Data di paket adalah sumber kebenaran; tampilkan apa adanya.

## 1. Gaya tampilan (paling penting)
- **Seluruh tampilan harus mengikuti gaya MEDCOEL yang sudah ada di repo**: pakai komponen, token, font, warna, spacing, bentuk tombol/kartu/tab, dan mode gelap MEDCOEL. Tampilan halaman baru harus terasa seperti bagian asli MEDCOEL: tenang, rapi, tidak berlebihan, tidak padat.
- **Jangan menyalin gaya dari `referensi/app.css`.** Folder `referensi/` hanya untuk melihat *perilaku* dan struktur komponen. Warna semantik di sana (merah = bahaya/terhambat, hijau = baik, kuning = perhatian, biru = informasi) harus dipetakan ke token MEDCOEL, bukan ke hex dari file referensi.
- Mobile-first (target 390 px), area ketuk ≥ 44 px, teks isi ≥ 16 px, kontras cukup di kedua mode, bisa dioperasikan dengan keyboard, hormati `prefers-reduced-motion`.

## 2. Yang dibangun
1. **Daftar bab** (24 bab, urut `no`), tiap kartu: judul, jumlah bagian, jumlah soal, progres.
2. **Halaman bab**: bagian-bagian berurutan (daftar isi lengket), **tiga kedalaman baca** (Dari nol, Standar, Ringkas; ingat pilihan pengguna), chip penekanan **🔴 sering / 🟡 penting / 🟢 dasar** (hitung dari jumlah soal per bagian: ≥4 / 2–3 / 0–1), tombol "sudah paham" per bagian.
3. **Komponen isi** (lihat README_DATA): gambar dengan caption + "Yang perlu kamu lihat" + zoom; tabel (di HP bisa digeser horizontal, jangan memotong); kotak (intuisi, mikroskop, klinis, ujian, cek); **rantai sebab-akibat bertahap** (pengguna menebak dulu, lalu membuka jawaban); **cek diri** (jawaban tersembunyi); **flashcard**; **tooltip glosarium** (istilah pertama pada tiap bagian).
4. **Visual interaktif** (7 jenis: alur, banding, tahap, kurva, pohon, hierarki, zona) dari `content/visual/*.json`. Buat satu komponen per jenis yang membaca spesifikasi JSON (jangan menulis satu per satu). Perilaku acuan ada di `referensi/app.js` (cari "mesin visual interaktif"). Tampilkan lencana "Skema interaktif (bukan preparat sebenarnya)" dan lencana ⚠️ untuk `statusVisual: perlu-dicek`.
5. **Latihan soal** dari `content/soal/*.json` (460 soal): filter per bab dan per bagian, kunci + pembahasan, penanda soal yang salah, mode "review yang salah". **Cek dulu apakah MEDCOEL sudah punya sistem soal.** Kalau ada, gunakan ulang (tampilan, penyimpanan jawaban) dan tulis pengonversi dari format paket ke format MEDCOEL, **jangan membuat bank soal ganda**. Soal berstatus `meragukan` (#118, #308) tampil dengan lencana peringatan. Pertahankan `tautanBagian` ("lihat bagian terkait").
6. **Praktikum P2–P6** dari `content/praktikum-pN.json`: kartu lesi, tab (Deskripsi, Klinis, Makroskopis, Mikroskopis, Bentukan normal), foto dengan zoom, slider normal vs patologis, **Spot Test** (foto tanpa nama + 3 petunjuk bertahap).
7. **Pencarian** lintas bab/bagian/glosarium/lesi.
8. **Progres belajar**: pakai mekanisme penyimpanan yang sudah ada di MEDCOEL (akun, bila ada); bila belum ada, `localStorage` dengan `try/catch`.

## 3. Kinerja dan struktur
- Muat data **per bab** (lazy), bukan semua sekaligus; total aset ±40 MB (WebP), semua gambar `loading="lazy"` dengan lebar/tinggi tetap agar layout tidak melompat.
- Taruh data di folder yang sesuai konvensi repo; jangan mengubah nama field. Tulis pemuat data tipis; jangan mengubah isi JSON.
- Bila perlu bundel `bab.md` untuk tampilan teks mentah, abaikan: gunakan JSON.

## 4. Batasan
- Jangan menulis ulang, meringkas, atau "memperbaiki" isi medis; jangan membuat gambar/diagram medis baru.
- Jangan commit rahasia (token, kunci API, `.env`). Jangan menambah dependensi besar tanpa alasan; sebutkan di rencana bila perlu.
- Jangan menghapus atau memformat ulang file MEDCOEL yang tidak terkait.

## 5. Selesai bila
- PR terbuka dari `fitur/catatan-pa` dengan deskripsi: apa yang dibuat, cara menjalankan, screenshot (HP + desktop, terang + gelap), dan daftar yang **belum** dikerjakan.
- Semua 24 bab terbuka tanpa galat konsol, tanpa gambar rusak, tanpa scroll horizontal pada halaman di lebar 390 px.
- Satu bab diuji menyeluruh: ketiga kedalaman baca, semua jenis komponen, latihan soal bab itu, dan satu modul praktikum (Spot Test jalan).
- Bila ada keputusan desain yang tidak jelas, tanyakan di PR atau di rencana; jangan menebak.
