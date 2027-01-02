<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menghitung AUC dengan aturan trapesium linear dan logaritmik.
- Menghitung AUMC, MRT, dan MAT.
- Memperoleh klirens dan volume tunak tanpa memilih model kompartemen.
- Mengekstrapolasi kurva ke tak hingga dan menilai mutunya.
- Merancang jadwal sampel untuk studi bioavailabilitas dan bioekivalensi.

## Kasus pembuka

Sebuah tim menguji tablet Obat N, obat rekaan untuk latihan, terhadap tablet pembanding. Sampel darah diambil pada jam ke-0, 1, 2, 4, dan 8, lalu pengambilan dihentikan karena relawan ingin pulang. Ketika dihitung, luas kurva sampai jam ke-8 hanya sekitar dua pertiga dari perkiraan luas sampai tak hingga.

Ketua tim bertanya apakah hasilnya tetap bisa dipakai. Jawabannya memerlukan cara menghitung paparan langsung dari data, dan pengertian tentang berapa banyak dari angka akhir itu yang sungguh diukur.

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Nonkompartemen", "d": "parameter dari luas kurva", "anak": [{"t": "AUC", "d": "paparan", "anak": [{"t": "Trapesium"}]}, {"t": "Momen", "d": "waktu tinggal", "anak": [{"t": "AUMC"}, {"t": "MRT"}]}, {"t": "Turunan", "d": "tanpa model", "anak": [{"t": "CL"}, {"t": "Vss"}]}, {"t": "Ekor", "d": "ekstrapolasi", "anak": [{"t": "λz"}]}, {"t": "Desain", "d": "ambil sampel", "anak": [{"t": "BA/BE"}]}]}}
```

Pada bab-bab sebelumnya kita memilih model lebih dulu, lalu mencocokkan data. **Analisis nonkompartemen** mengambil jalan lain. Ia tidak menanyakan ada berapa ruang di dalam tubuh. Ia hanya mengukur luas di bawah kurva dan beberapa turunannya. Karena anggapannya sedikit, cara ini menjadi bahasa baku studi bioavailabilitas dan bioekivalensi.

```visual
{"id": "banding1", "jenis": "banding", "judul": "Model kompartemen dibanding nonkompartemen", "baris": ["Anggapan", "Hasil", "Kapan unggul"], "panel": [{"judul": "Kompartemen", "nilai": ["struktur ruang tertentu", "konstanta dan volume", "meramal rejimen baru"], "nada": "info"}, {"judul": "Nonkompartemen", "nilai": ["eliminasi linear dari sirkulasi sampel", "AUC, CL, MRT, Vss", "studi BA/BE"], "nada": "good"}]}
```

Sedikit anggapan bukan berarti tanpa anggapan. Eliminasi tetap dianggap linear, obat dibuang dari sirkulasi yang disampel, dan tidak ada sisa dosis sebelumnya yang ikut terukur.

```visual
{"id": "syarat", "jenis": "banding", "judul": "Anggapan yang tetap ada", "baris": ["Bila dilanggar"], "panel": [{"judul": "Linear", "nilai": ["CL dan Vss menyesatkan"], "nada": "bad"}, {"judul": "Eliminasi dari sirkulasi yang disampel", "nilai": ["Vss terlalu kecil"], "nada": "warn"}, {"judul": "Tidak ada sisa dosis lama", "nilai": ["AUC berlebih"], "nada": "warn"}]}
```

Urutan kerjanya selalu sama. Periksa dulu datanya, hitung luas dari titik ke titik, tentukan kemiringan ekor, perkirakan sisanya, baru turunkan parameter lain. Kesalahan pada langkah awal ikut terbawa ke semua angka sesudahnya.

Data juga perlu dilihat sebagai gambar, pada skala biasa dan skala logaritma. Pada skala biasa tampak puncak dan bentuk naiknya. Pada skala logaritma tampak apakah titik akhir sungguh membentuk garis lurus. ICH M13A meminta kedua jenis grafik disertakan dalam laporan studi.

## AUC

**AUC** adalah luas di bawah kurva kadar terhadap waktu. Satuannya kadar dikali waktu, misalnya mg.jam/L. Ia menggambarkan paparan total: tinggi dan lamanya sekaligus.

Kurva tidak diketahui secara utuh; yang ada hanya titik-titik. Cara paling sederhana ialah menghubungkan titik berurutan dengan garis lurus sehingga terbentuk trapesium. Luas tiap potongan = rata-rata dua kadar dikali selang waktunya. Semua potongan dijumlahkan.

```visual
{"id": "luas", "jenis": "skema", "judul": "Luas kurva sebagai trapesium: ketuk potongannya", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 180\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M45 10 L45 140 L340 140\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g data-tip=\"jam 0-1: (0 + 8) / 2 x 1 = 4\"><path d=\"M45.0 140 L45.0 140.0 L69.2 49.1 L69.2 140 Z\" fill=\"var(--surface2)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g data-tip=\"jam 1-2: (8 + 10) / 2 x 1 = 9\"><path d=\"M69.2 140 L69.2 49.1 L93.3 26.4 L93.3 140 Z\" fill=\"var(--surface2)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g data-tip=\"jam 2-4: (10 + 7) / 2 x 2 = 17\"><path d=\"M93.3 140 L93.3 26.4 L141.7 60.5 L141.7 140 Z\" fill=\"var(--surface2)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g data-tip=\"jam 4-8: (7 + 3) / 2 x 4 = 20\"><path d=\"M141.7 140 L141.7 60.5 L238.3 105.9 L238.3 140 Z\" fill=\"var(--surface2)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g data-tip=\"jam 8-12: (3 + 1,3) / 2 x 4 = 8,6\"><path d=\"M238.3 140 L238.3 105.9 L335.0 125.2 L335.0 140 Z\" fill=\"var(--surface2)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><text x=\"190\" y=\"168.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">waktu (jam)</text><text x=\"14\" y=\"10.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"start\">C</text><text x=\"45.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">0</text><text x=\"69.16666666666666\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">1</text><text x=\"93.33333333333333\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">2</text><text x=\"141.66666666666666\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">4</text><text x=\"238.33333333333331\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">8</text><text x=\"335.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">12</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Jumlahkan seluruh potongan: 58,6 mg.jam/L"]}, {"judul": "Awal", "svg": "<svg viewBox=\"0 0 360 180\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M45 10 L45 140 L340 140\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g data-tip=\"jam 0-1: (0 + 8) / 2 x 1 = 4\"><path d=\"M45.0 140 L45.0 140.0 L69.2 49.1 L69.2 140 Z\" fill=\"var(--surface2)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g data-tip=\"jam 1-2: (8 + 10) / 2 x 1 = 9\"><path d=\"M69.2 140 L69.2 49.1 L93.3 26.4 L93.3 140 Z\" fill=\"var(--surface2)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g data-tip=\"jam 2-4: (10 + 7) / 2 x 2 = 17\"><path d=\"M93.3 140 L93.3 26.4 L141.7 60.5 L141.7 140 Z\" fill=\"var(--surface2)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g data-tip=\"jam 4-8: (7 + 3) / 2 x 4 = 20\"><path d=\"M141.7 140 L141.7 60.5 L238.3 105.9 L238.3 140 Z\" fill=\"var(--surface2)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g data-tip=\"jam 8-12: (3 + 1,3) / 2 x 4 = 8,6\"><path d=\"M238.3 140 L238.3 105.9 L335.0 125.2 L335.0 140 Z\" fill=\"var(--surface2)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><text x=\"190\" y=\"168.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">waktu (jam)</text><text x=\"14\" y=\"10.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"start\">C</text><text x=\"45.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">0</text><text x=\"69.16666666666666\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">1</text><text x=\"93.33333333333333\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">2</text><text x=\"141.66666666666666\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">4</text><text x=\"238.33333333333331\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">8</text><text x=\"335.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">12</text></svg>", "tab": "Awal", "nada": "good", "butir": ["Fase naik"]}, {"judul": "Tengah", "svg": "<svg viewBox=\"0 0 360 180\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M45 10 L45 140 L340 140\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g data-tip=\"jam 0-1: (0 + 8) / 2 x 1 = 4\"><path d=\"M45.0 140 L45.0 140.0 L69.2 49.1 L69.2 140 Z\" fill=\"var(--surface2)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g data-tip=\"jam 1-2: (8 + 10) / 2 x 1 = 9\"><path d=\"M69.2 140 L69.2 49.1 L93.3 26.4 L93.3 140 Z\" fill=\"var(--surface2)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g data-tip=\"jam 2-4: (10 + 7) / 2 x 2 = 17\"><path d=\"M93.3 140 L93.3 26.4 L141.7 60.5 L141.7 140 Z\" fill=\"var(--surface2)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g data-tip=\"jam 4-8: (7 + 3) / 2 x 4 = 20\"><path d=\"M141.7 140 L141.7 60.5 L238.3 105.9 L238.3 140 Z\" fill=\"var(--surface2)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g data-tip=\"jam 8-12: (3 + 1,3) / 2 x 4 = 8,6\"><path d=\"M238.3 140 L238.3 105.9 L335.0 125.2 L335.0 140 Z\" fill=\"var(--surface2)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><text x=\"190\" y=\"168.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">waktu (jam)</text><text x=\"14\" y=\"10.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"start\">C</text><text x=\"45.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">0</text><text x=\"69.16666666666666\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">1</text><text x=\"93.33333333333333\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">2</text><text x=\"141.66666666666666\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">4</text><text x=\"238.33333333333331\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">8</text><text x=\"335.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">12</text></svg>", "tab": "Tengah", "nada": "warn", "butir": ["Sekitar puncak dan sesudahnya"]}, {"judul": "Ekor", "svg": "<svg viewBox=\"0 0 360 180\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M45 10 L45 140 L340 140\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g data-tip=\"jam 0-1: (0 + 8) / 2 x 1 = 4\"><path d=\"M45.0 140 L45.0 140.0 L69.2 49.1 L69.2 140 Z\" fill=\"var(--surface2)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g data-tip=\"jam 1-2: (8 + 10) / 2 x 1 = 9\"><path d=\"M69.2 140 L69.2 49.1 L93.3 26.4 L93.3 140 Z\" fill=\"var(--surface2)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g data-tip=\"jam 2-4: (10 + 7) / 2 x 2 = 17\"><path d=\"M93.3 140 L93.3 26.4 L141.7 60.5 L141.7 140 Z\" fill=\"var(--surface2)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g data-tip=\"jam 4-8: (7 + 3) / 2 x 4 = 20\"><path d=\"M141.7 140 L141.7 60.5 L238.3 105.9 L238.3 140 Z\" fill=\"var(--surface2)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g data-tip=\"jam 8-12: (3 + 1,3) / 2 x 4 = 8,6\"><path d=\"M238.3 140 L238.3 105.9 L335.0 125.2 L335.0 140 Z\" fill=\"var(--surface2)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><text x=\"190\" y=\"168.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">waktu (jam)</text><text x=\"14\" y=\"10.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"start\">C</text><text x=\"45.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">0</text><text x=\"69.16666666666666\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">1</text><text x=\"93.33333333333333\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">2</text><text x=\"141.66666666666666\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">4</text><text x=\"238.33333333333331\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">8</text><text x=\"335.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">12</text></svg>", "tab": "Akhir", "nada": "bad", "butir": ["Selang panjang, galat lebih besar"]}]}
```

Pada contoh di gambar, kadar 0, 8, 10, 7, 3, dan 1,3 mg/L pada jam 0, 1, 2, 4, 8, dan 12. Luas tiap potongan 4, 9, 17, 20, dan 8,6, sehingga AUC0-12 sebesar 58,6 mg.jam/L. Biasakan menulis tiap potongan dalam satu baris, karena galat paling sering berasal dari selang waktu yang tidak seragam.

Pada fase turun yang eksponensial, garis lurus berada sedikit di atas kurva sebenarnya, sehingga luas terhitung agak berlebih. Makin panjang selangnya, makin besar selisihnya. **Trapesium logaritmik** mengatasinya: luas = (C1 - C2) x Δt / ln(C1/C2). Rumus ini tidak dapat dipakai bila salah satu kadar nol atau kedua kadar sama.

```visual
{"id": "trap", "jenis": "banding", "judul": "Dua aturan trapesium", "baris": ["Rumus potongan", "Cocok untuk"], "panel": [{"judul": "Linear", "nilai": ["(C1 + C2)/2 x Δt", "fase naik dan sekitar puncak"], "nada": "good"}, {"judul": "Logaritmik", "nilai": ["(C1 - C2) Δt / ln(C1/C2)", "fase turun eksponensial"], "nada": "info"}]}
```

```visual
{"id": "ktrap", "jenis": "kalkulator", "judul": "Kalkulator satu potongan", "input": [{"k": "c1", "l": "Kadar awal", "v": 8, "u": "mg/L"}, {"k": "c2", "l": "Kadar akhir", "v": 2, "u": "mg/L"}, {"k": "dt", "l": "Selang", "v": 4, "u": "jam"}], "langkah": [{"k": "lin", "l": "Luas linear", "f": "(c1+c2)/2*dt", "u": "mg.jam/L"}], "hasil": {"l": "Luas logaritmik", "f": "(c1-c2)*dt/log(c1/c2)", "u": "mg.jam/L", "catatan": "Pada fase turun hasilnya lebih kecil daripada linear."}, "contoh": [{"nama": "selang lebih rapat", "nilai": {"c2": 4, "dt": 2}}]}
```

Contoh: kadar turun dari 8 ke 2 mg/L dalam 4 jam. Aturan linear memberi 20 mg.jam/L, aturan logaritmik memberi 6 x 4 / ln 4, sekitar 17,3. Perbedaan itu hampir lima belas persen pada satu potongan saja.

Perbandingan paparan antar sediaan memakai AUC. Pada kinetika linear, AUC sebanding dengan jumlah obat yang masuk. Karena itu F = (AUC uji / dosis uji) dibagi (AUC pembanding / dosis pembanding).

Dua sediaan dapat mempunyai AUC yang sama tetapi bentuk kurva berbeda. Yang satu naik cepat dan tinggi, yang lain rendah dan panjang. Paparan totalnya setara, tetapi puncaknya tidak, sehingga efek dan efek sampingnya bisa berbeda. Karena itu AUC selalu dibaca bersama Cmaks dan Tmaks.

Cmaks dan Tmaks dalam analisis nonkompartemen dibaca langsung dari data: kadar tertinggi yang terukur dan waktu terjadinya. Keduanya tidak diperoleh dari rumus, sehingga mutunya sepenuhnya bergantung pada kerapatan sampel di sekitar puncak.

Untuk dosis berulang pada keadaan tunak, yang dihitung adalah AUC selama satu selang dosis, AUC0-τ. Kadar rata-rata tunak diperoleh dengan membaginya dengan τ. Pada kinetika linear, AUC0-τ pada keadaan tunak sama dengan AUC tak hingga setelah dosis tunggal yang sama. Kesamaan itu dapat dipakai untuk memeriksa apakah suatu obat berperilaku linear.

## AUMC dan MRT

Luas kurva memberi tahu seberapa besar paparan, tetapi tidak memberi tahu kapan paparan itu terjadi. Untuk itu dipakai momen pertama. Tiap kadar dikalikan dengan waktunya, lalu luas kurva hasil perkalian itu dihitung. Hasilnya disebut **AUMC**, bersatuan mg.jam²/L.

**MRT** atau waktu tinggal rata-rata = AUMC / AUC. Ia dapat dibayangkan sebagai rata-rata lama sebuah molekul berada di tubuh sebelum keluar.

```visual
{"id": "momen", "jenis": "alur", "judul": "Dari kadar ke momen", "langkah": [{"t": "C(t)", "d": "data asli", "nada": "info"}, {"t": "AUC", "d": "luas C terhadap t", "nada": "good"}, {"t": "t x C", "d": "kalikan tiap titik", "nada": "info"}, {"t": "AUMC", "d": "luas t x C", "nada": "warn"}, {"t": "MRT", "d": "AUMC / AUC", "nada": "good"}]}
```

```visual
{"id": "duakurva", "jenis": "skema", "judul": "Kurva kadar dan kurva momen", "panel": [{"judul": "Keduanya", "svg": "<svg viewBox=\"0 0 360 180\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M45 10 L45 140 L340 140\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45.0 140.0 L69.2 106.7 L93.3 98.3 L141.7 110.8 L238.3 127.5 L335.0 134.6\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45.0 140.0 L69.2 106.7 L93.3 56.7 L141.7 23.3 L238.3 40.0 L335.0 75.0\" fill=\"none\" stroke=\"var(--amber)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g data-tip=\"jam 1: C = 8 mg/L\"><circle cx=\"69.2\" cy=\"106.7\" r=\"6\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/></g><g data-tip=\"jam 1: t x C = 8\"><circle cx=\"69.2\" cy=\"106.7\" r=\"6\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/></g><g data-tip=\"jam 2: C = 10 mg/L\"><circle cx=\"93.3\" cy=\"98.3\" r=\"6\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/></g><g data-tip=\"jam 2: t x C = 20\"><circle cx=\"93.3\" cy=\"56.7\" r=\"6\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/></g><g data-tip=\"jam 4: C = 7 mg/L\"><circle cx=\"141.7\" cy=\"110.8\" r=\"6\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/></g><g data-tip=\"jam 4: t x C = 28\"><circle cx=\"141.7\" cy=\"23.3\" r=\"6\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/></g><g data-tip=\"jam 8: C = 3 mg/L\"><circle cx=\"238.3\" cy=\"127.5\" r=\"6\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/></g><g data-tip=\"jam 8: t x C = 24\"><circle cx=\"238.3\" cy=\"40.0\" r=\"6\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/></g><g data-tip=\"jam 12: C = 1,3 mg/L\"><circle cx=\"335.0\" cy=\"134.6\" r=\"6\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/></g><g data-tip=\"jam 12: t x C = 15,6\"><circle cx=\"335.0\" cy=\"75.0\" r=\"6\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/></g><text x=\"330\" y=\"120.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">C</text><text x=\"300\" y=\"80.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">t x C</text><text x=\"190\" y=\"168.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">waktu (jam)</text><text x=\"45.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">0</text><text x=\"69.16666666666666\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">1</text><text x=\"93.33333333333333\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">2</text><text x=\"141.66666666666666\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">4</text><text x=\"238.33333333333331\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">8</text><text x=\"335.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">12</text></svg>", "tab": "Keduanya", "nada": "info", "butir": ["Kurva momen memuncak lebih belakang"]}, {"judul": "Kadar", "svg": "<svg viewBox=\"0 0 360 180\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M45 10 L45 140 L340 140\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45.0 140.0 L69.2 106.7 L93.3 98.3 L141.7 110.8 L238.3 127.5 L335.0 134.6\" fill=\"none\" stroke=\"var(--red)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45.0 140.0 L69.2 106.7 L93.3 56.7 L141.7 23.3 L238.3 40.0 L335.0 75.0\" fill=\"none\" stroke=\"var(--amber)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g data-tip=\"jam 1: C = 8 mg/L\"><circle cx=\"69.2\" cy=\"106.7\" r=\"6\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/></g><g data-tip=\"jam 1: t x C = 8\"><circle cx=\"69.2\" cy=\"106.7\" r=\"6\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/></g><g data-tip=\"jam 2: C = 10 mg/L\"><circle cx=\"93.3\" cy=\"98.3\" r=\"6\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/></g><g data-tip=\"jam 2: t x C = 20\"><circle cx=\"93.3\" cy=\"56.7\" r=\"6\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/></g><g data-tip=\"jam 4: C = 7 mg/L\"><circle cx=\"141.7\" cy=\"110.8\" r=\"6\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/></g><g data-tip=\"jam 4: t x C = 28\"><circle cx=\"141.7\" cy=\"23.3\" r=\"6\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/></g><g data-tip=\"jam 8: C = 3 mg/L\"><circle cx=\"238.3\" cy=\"127.5\" r=\"6\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/></g><g data-tip=\"jam 8: t x C = 24\"><circle cx=\"238.3\" cy=\"40.0\" r=\"6\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/></g><g data-tip=\"jam 12: C = 1,3 mg/L\"><circle cx=\"335.0\" cy=\"134.6\" r=\"6\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/></g><g data-tip=\"jam 12: t x C = 15,6\"><circle cx=\"335.0\" cy=\"75.0\" r=\"6\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/></g><text x=\"330\" y=\"120.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">C</text><text x=\"300\" y=\"80.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">t x C</text><text x=\"190\" y=\"168.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">waktu (jam)</text><text x=\"45.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">0</text><text x=\"69.16666666666666\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">1</text><text x=\"93.33333333333333\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">2</text><text x=\"141.66666666666666\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">4</text><text x=\"238.33333333333331\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">8</text><text x=\"335.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">12</text></svg>", "tab": "AUC", "nada": "good", "butir": ["Luasnya AUC"]}, {"judul": "Momen", "svg": "<svg viewBox=\"0 0 360 180\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M45 10 L45 140 L340 140\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45.0 140.0 L69.2 106.7 L93.3 98.3 L141.7 110.8 L238.3 127.5 L335.0 134.6\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45.0 140.0 L69.2 106.7 L93.3 56.7 L141.7 23.3 L238.3 40.0 L335.0 75.0\" fill=\"none\" stroke=\"var(--red)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g data-tip=\"jam 1: C = 8 mg/L\"><circle cx=\"69.2\" cy=\"106.7\" r=\"6\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/></g><g data-tip=\"jam 1: t x C = 8\"><circle cx=\"69.2\" cy=\"106.7\" r=\"6\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/></g><g data-tip=\"jam 2: C = 10 mg/L\"><circle cx=\"93.3\" cy=\"98.3\" r=\"6\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/></g><g data-tip=\"jam 2: t x C = 20\"><circle cx=\"93.3\" cy=\"56.7\" r=\"6\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/></g><g data-tip=\"jam 4: C = 7 mg/L\"><circle cx=\"141.7\" cy=\"110.8\" r=\"6\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/></g><g data-tip=\"jam 4: t x C = 28\"><circle cx=\"141.7\" cy=\"23.3\" r=\"6\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/></g><g data-tip=\"jam 8: C = 3 mg/L\"><circle cx=\"238.3\" cy=\"127.5\" r=\"6\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/></g><g data-tip=\"jam 8: t x C = 24\"><circle cx=\"238.3\" cy=\"40.0\" r=\"6\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/></g><g data-tip=\"jam 12: C = 1,3 mg/L\"><circle cx=\"335.0\" cy=\"134.6\" r=\"6\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/></g><g data-tip=\"jam 12: t x C = 15,6\"><circle cx=\"335.0\" cy=\"75.0\" r=\"6\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/></g><text x=\"330\" y=\"120.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">C</text><text x=\"300\" y=\"80.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">t x C</text><text x=\"190\" y=\"168.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">waktu (jam)</text><text x=\"45.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">0</text><text x=\"69.16666666666666\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">1</text><text x=\"93.33333333333333\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">2</text><text x=\"141.66666666666666\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">4</text><text x=\"238.33333333333331\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">8</text><text x=\"335.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">12</text></svg>", "tab": "AUMC", "nada": "warn", "butir": ["Luasnya AUMC, ekor berbobot besar"]}]}
```

Contoh potongan: kadar 8 mg/L pada jam 1 dan 10 mg/L pada jam 2. Nilai t x C adalah 8 dan 20, sehingga luas momennya (8 + 20)/2 x 1 = 14. Perhatikan bahwa yang dirata-ratakan adalah hasil kali, bukan kadar lalu dikalikan waktu tengah.

Titik akhir memberi sumbangan besar pada AUMC karena dikalikan waktu yang besar. Akibatnya AUMC jauh lebih peka daripada AUC terhadap galat pada ekor kurva. Angka MRT dari sampling pendek sebaiknya dibaca dengan curiga.

Pada satu kompartemen dengan bolus IV, MRT = 1/k. Karena t½ = 0,693/k, maka t½ sekitar 0,693 x MRT, dan pada waktu MRT sekitar 63 persen dosis sudah keluar.

Bila obat masuk tidak sekaligus, MRT yang terukur memuat waktu masuknya. Pada infus selama T jam, MRT disposisi = AUMC/AUC - T/2. Pada pemberian oral, selisih MRT oral dengan MRT IV adalah **MAT**, waktu absorpsi rata-rata. Bila absorpsinya orde satu, ka diperkirakan 1/MAT.

```visual
{"id": "rute", "jenis": "zona", "judul": "Koreksi MRT menurut cara masuk", "zona": [{"t": "Bolus IV", "sub": "tanpa koreksi", "nada": "good", "butir": ["MRT = AUMC/AUC"]}, {"t": "Infus", "sub": "kurangi T/2", "nada": "warn", "butir": ["MRT = AUMC/AUC - T/2"]}, {"t": "Oral", "sub": "memuat MAT", "nada": "info", "butir": ["MAT = MRT oral - MRT IV"]}]}
```

```visual
{"id": "kmat", "jenis": "kalkulator", "judul": "Kalkulator waktu absorpsi rata-rata", "input": [{"k": "po", "l": "MRT oral", "v": 7, "u": "jam"}, {"k": "iv", "l": "MRT IV", "v": 5, "u": "jam"}], "langkah": [{"k": "mat", "l": "MAT", "f": "po-iv", "u": "jam"}], "hasil": {"l": "ka perkiraan", "f": "1/mat", "u": "/jam", "catatan": "Hanya bila absorpsi orde satu."}, "contoh": [{"nama": "absorpsi lambat", "nilai": {"po": 10}}]}
```

Contoh: dua sediaan oral memberi AUC sama, tetapi MRT sediaan lepas lambat 11 jam dan sediaan biasa 7 jam. Selisih 4 jam itu berasal dari masuknya obat yang lebih lama, sebab tubuh yang membuangnya sama. MRT memberi satu angka ringkas untuk perbedaan bentuk yang tidak terlihat dari AUC.

MRT tidak boleh ditafsirkan sebagai waktu sampai obat habis. Sebagian molekul keluar jauh lebih cepat dan sebagian jauh lebih lambat daripada rata-ratanya.

Latihan yang berguna ialah menebak arah jawaban sebelum menghitung angkanya. Bila sebagian besar paparan terjadi pada dua jam pertama, MRT mestinya kecil. Bila kurva panjang dan datar, MRT besar. Hasil hitungan yang berlawanan dengan bentuk kurva menandakan salah kalikan atau salah satuan waktu, misalnya menit tercampur dengan jam pada satu baris tabel.

## Klirens dan volume tanpa model

Dengan dosis IV dan AUC sampai tak hingga, **CL = D / AUC**. Untuk pemberian oral yang diperoleh adalah CL/F, sebab yang diketahui hanya dosis yang ditelan, bukan dosis yang masuk. Nilai CL/F yang tinggi bisa berarti klirens besar atau bioavailabilitas rendah, dan data oral saja tidak dapat membedakannya.

Volume keadaan tunak diperoleh dari **Vss = CL x MRT**. Bila ditulis lengkap, Vss = D x AUMC / AUC². Untuk infus, MRT yang dipakai sudah dikurangi T/2.

```visual
{"id": "kmrt", "jenis": "kalkulator", "judul": "Kalkulator MRT dan volume", "input": [{"k": "D", "l": "Dosis IV", "v": 500, "u": "mg"}, {"k": "auc", "l": "AUC", "v": 100, "u": "mg.jam/L"}, {"k": "aumc", "l": "AUMC", "v": 600, "u": "mg.jam²/L"}], "langkah": [{"k": "cl", "l": "Klirens", "f": "D/auc", "u": "L/jam"}, {"k": "mrt", "l": "MRT", "f": "aumc/auc", "u": "jam"}], "hasil": {"l": "Vss", "f": "cl*mrt", "u": "L", "catatan": "Vss = CL x MRT untuk bolus IV."}, "contoh": [{"nama": "ekor lebih panjang", "nilai": {"aumc": 900}}]}
```

Volume fase terminal juga dapat dihitung, Vz = CL / λz, dengan λz kemiringan negatif fase terminal pada skala ln. Nilainya lebih besar daripada atau sama dengan Vss, seperti Vβ pada bab sebelumnya.

Contoh: dosis 500 mg IV, AUC 100 mg.jam/L, AUMC 600 mg.jam²/L. CL = 5 L/jam, MRT = 6 jam, dan Vss = 30 L.

Keuntungan cara ini ialah hasilnya tidak bergantung pada pilihan model. Kelemahannya, ia tidak langsung meramalkan kadar puncak atau palung pada rejimen baru tanpa anggapan tambahan.

Ketiga angka tadi saling memeriksa. Vss tidak mungkin lebih kecil daripada volume plasma pada obat apa pun, dan klirens hati ditambah ginjal yang jauh melampaui aliran darah organ patut dicurigai. Bila hasilnya janggal, periksa satuan dosis, satuan kadar, dan apakah kadar diukur dalam plasma atau darah utuh. Kesalahan satuan seribu kali antara mg dan µg adalah yang paling mudah terjadi.

Pasien dengan klirens dan volume yang sama-sama berubah juga dapat mempunyai MRT yang tetap. Jadi jangan menyimpulkan tidak ada perubahan hanya dari satu angka.

## Ekstrapolasi

Sampel selalu berhenti pada suatu waktu, padahal obat belum habis. Bagian yang belum terukur diperkirakan dari fase terminal. Lebih dulu ditentukan **λz** dengan regresi ln kadar pada titik-titik akhir. ICH M13A menyarankan tiga titik atau lebih pada fase log-linear terminal.

```visual
{"id": "ekor", "jenis": "tahap", "judul": "Ekstrapolasi ke tak hingga", "tahap": [{"label": "1", "judul": "Pilih titik akhir", "nada": "info", "butir": ["≥ 3 titik log-linear"]}, {"label": "2", "judul": "Regresi", "nada": "info", "butir": ["λz = - kemiringan"]}, {"label": "3", "judul": "AUC ekor", "nada": "warn", "butir": ["Clast / λz"]}, {"label": "4", "judul": "Cek porsi", "nada": "good", "butir": ["ekor ≤ 20%"]}]}
```

AUC ekor = Clast / λz. AUC sampai tak hingga = AUC0-t + Clast / λz. Untuk AUMC, ekornya = tlast x Clast / λz + Clast / λz².

```visual
{"id": "kekor", "jenis": "kalkulator", "judul": "Kalkulator ekor", "input": [{"k": "c", "l": "Kadar terakhir", "v": 2, "u": "mg/L"}, {"k": "k", "l": "λz", "v": 0.2, "u": "/jam"}, {"k": "t", "l": "Waktu terakhir", "v": 12, "u": "jam"}, {"k": "a", "l": "AUC 0-t", "v": 60, "u": "mg.jam/L"}], "langkah": [{"k": "e", "l": "AUC ekor", "f": "c/k", "u": "mg.jam/L"}, {"k": "m", "l": "AUMC ekor", "f": "t*c/k+c/(k*k)", "u": "mg.jam²/L"}], "hasil": {"l": "Porsi ekstrapolasi", "f": "e/(a+e)*100", "u": "%", "catatan": "Makin kecil makin baik."}, "contoh": [{"nama": "berhenti terlalu dini", "nilai": {"c": 6}}]}
```

Contoh: kadar terakhir 2 mg/L pada jam 12 dan λz 0,2 per jam. AUC ekor 10. AUMC ekor = 120 + 50 = 170. Bila AUC0-12 adalah 60, ekor menyumbang sekitar 14 persen. Ekor AUMC relatif jauh lebih besar daripada ekor AUC, sesuai dengan kepekaannya.

Kesalahan kecil pada λz berpengaruh besar karena ia menjadi penyebut. Bila titik yang dipilih masih berada pada fase distribusi, λz terlalu besar dan ekor terlalu kecil. Bila titik terakhir dekat batas kuantifikasi, galat ukurnya besar dan garisnya goyah.

ICH M13A menyatakan sampling memadai bila AUC0-t mencakup sedikitnya 80 persen AUC tak hingga. Bila lebih dari seperlima pengamatan tidak memenuhinya, keabsahan studi perlu dibahas.

```visual
{"id": "cakup", "jenis": "zona", "judul": "Cakupan AUC0-t terhadap AUC tak hingga", "zona": [{"t": "Di bawah 80%", "sub": "sampling terlalu pendek", "nada": "bad", "butir": ["ekor terlalu banyak diperkirakan"]}, {"t": "80% ke atas", "sub": "memadai", "nada": "good", "butir": ["sesuai ICH M13A"]}]}
```

Berapa titik yang dipakai untuk λz harus diputuskan sebelum melihat apakah hasil akhirnya menguntungkan. Memilih titik yang membuat angka tampak bagus merusak kejujuran analisis. Tuliskan aturan pemilihan di protokol, misalnya sedikitnya tiga titik terakhir di atas batas kuantifikasi dan sesudah puncak.

Kadar di bawah batas kuantifikasi di ujung kurva tidak boleh diam-diam diganti angka karangan. Cara menanganinya juga ditetapkan sebelum analisis.

Contoh pasien: pada seorang relawan, kadar jam ke-24 lebih tinggi daripada jam ke-16. Kemiringan dari titik-titik itu tidak menggambarkan eliminasi. Laporkan bahwa λz subjek tersebut tidak andal, dan telusuri kemungkinan salah label sampel.

Contoh pasien: pemantauan obat pada seorang pasien hanya menyediakan sampel sampai jam ke-6, sedangkan waktu paruhnya diperkirakan 10 jam. Ekstrapolasi dari data seperti itu akan mendominasi hasil. Lebih jujur melaporkan AUC0-6 apa adanya, lalu menyebut bahwa paparan total belum dapat ditentukan.

## Desain sampling

Hasil terbaik dimulai dari jadwal yang tepat, bukan dari rumus. ICH M13A meminta sampel sebelum dosis, beberapa sampel pada fase absorpsi, sampel rapat di sekitar waktu puncak yang diperkirakan, dan cukup sampel untuk menggambarkan paparan serta fase terminal.

```visual
{"id": "jadwal", "jenis": "tahap", "judul": "Jadwal sampel studi dosis tunggal", "tahap": [{"label": "Pre-dose", "judul": "sebelum obat", "nada": "info", "butir": ["nilai dasar"]}, {"label": "Absorpsi", "judul": "beberapa titik", "nada": "info", "butir": ["fase naik"]}, {"label": "Sekitar Tmaks", "judul": "rapat", "nada": "warn", "butir": ["Cmaks"]}, {"label": "Terminal", "judul": "≥ 3 titik", "nada": "good", "butir": ["λz"]}, {"label": "Lama", "judul": "≥ 3 t½", "nada": "good", "butir": ["kecuali dipotong 72 jam"]}]}
```

Periode pengambilan umumnya sedikitnya tiga kali waktu paruh terminal. Untuk obat berwaktu paruh sangat panjang, AUC dapat dipotong pada 72 jam, dan dalam hal itu AUC tak hingga tidak diwajibkan.

Bila kadar tertinggi muncul pada sampel pertama sesudah dosis, puncak sebenarnya mungkin lebih tinggi dan lebih awal. Jadwal awal perlu dirapatkan. Waktu yang dipakai dalam hitungan adalah waktu pengambilan yang sebenarnya, bukan waktu di jadwal.

```visual
{"id": "galat", "jenis": "banding", "judul": "Kesalahan yang sering", "baris": ["Akibat"], "panel": [{"judul": "Puncak pada sampel pertama", "nilai": ["Cmaks mungkin terlewat"], "nada": "bad"}, {"judul": "Titik terminal dua saja", "nilai": ["λz tidak andal"], "nada": "warn"}, {"judul": "Jam sampel memakai jadwal", "nilai": ["AUC bergeser; pakai jam nyata"], "nada": "warn"}, {"judul": "Sampling pendek", "nilai": ["ekor besar"], "nada": "bad"}]}
```

Kadar sebelum dosis harus mendekati nol, karena itu jeda antar perlakuan harus cukup. ICH M13A memberi penanganan khusus bila kadar sebelum dosis melebihi 5 persen Cmaks subjek tersebut.

```visual
{"id": "ba", "jenis": "alur", "judul": "Dari sampel ke keputusan BA/BE", "langkah": [{"t": "Sampel", "d": "jam nyata", "nada": "info"}, {"t": "NCA", "d": "Cmaks, AUC", "nada": "info"}, {"t": "Rasio", "d": "uji terhadap pembanding", "nada": "warn"}, {"t": "90% CI", "d": "80,00-125,00%", "nada": "good"}]}
```

Dalam analisis bioekivalensi, AUC dan Cmaks ditransformasi logaritma, lalu rasio rata-rata geometriknya beserta 90% interval kepercayaan dibandingkan dengan rentang 80,00 sampai 125,00 persen.

```visual
{"id": "algoritma", "jenis": "pohon", "judul": "Algoritma: menilai mutu hasil NCA", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Ada ≥ 3 titik terminal log-linear?", "opsi": [{"t": "Tidak", "ke": "b"}, {"t": "Ya", "ke": "c"}]}, "b": {"hasil": "λz tidak dilaporkan andal", "alasan": "AUC tak hingga dan t½ tidak dipercaya.", "nada": "bad"}, "c": {"tanya": "AUC0-t mencakup ≥ 80% AUC tak hingga?", "opsi": [{"t": "Tidak", "ke": "d"}, {"t": "Ya", "ke": "e"}]}, "d": {"hasil": "Sampling terlalu pendek", "alasan": "Perpanjang pengambilan sampel.", "nada": "warn"}, "e": {"tanya": "Kadar sebelum dosis mendekati nol?", "opsi": [{"t": "Ya", "ke": "f"}, {"t": "Tidak", "ke": "g"}]}, "f": {"hasil": "Hasil layak ditafsirkan", "alasan": "Laporkan metode dan jumlah titik.", "nada": "good"}, "g": {"hasil": "Periksa sisa dosis sebelumnya", "alasan": "M13A: kadar awal di atas 5% Cmaks perlu penanganan khusus.", "nada": "info"}}}
```

Jadwal yang baik juga memperhitungkan orangnya. Jumlah tusukan dan volume darah total dibatasi, sehingga titik ditempatkan di tempat yang paling banyak memberi informasi. Studi pendahuluan kecil atau data yang sudah diterbitkan dipakai untuk memperkirakan kapan puncak terjadi dan berapa waktu paruhnya, lalu jadwal disusun dari perkiraan itu.

## Penerapan: kembali ke Obat N

Sampling yang berhenti pada jam ke-8 membuat AUC0-t hanya sekitar 65 persen. Angka tak hingga yang dihasilkan sebagian besar bergantung pada satu perkiraan λz. Hasil seperti itu lemah untuk menilai jumlah paparan. Studi berikutnya perlu jadwal yang lebih panjang, dengan sedikitnya tiga titik pada fase terminal.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: studi tablet Obat N", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Sampel diambil sampai jam ke-8; AUC0-t hanya 65% dari AUC tak hingga. Apa keputusan untuk studi lanjutan?", "opsi": [{"t": "Perpanjang sampling, minimal 3 t½", "ke": "b"}, {"t": "Laporkan AUC tak hingga saja", "ke": "x1"}, {"t": "Tambah titik di jam pertama", "ke": "x2"}]}, "x1": {"hasil": "Belum tepat", "alasan": "Sepertiga lebih paparan hanyalah perkiraan.", "nada": "bad"}, "x2": {"hasil": "Belum tepat", "alasan": "Membantu Cmaks, tidak memperpanjang ekor.", "nada": "bad"}, "b": {"tanya": "Pada studi baru, AUC0-t 92% dan 90% CI AUC 93-108, Cmaks 78-104. Kesimpulan?", "opsi": [{"t": "Belum bioekivalen", "ke": "c"}, {"t": "Bioekivalen karena AUC lolos", "ke": "x3"}, {"t": "Bioekivalen karena rata-rata Cmaks 90", "ke": "x4"}]}, "x3": {"hasil": "Keliru", "alasan": "Cmaks juga harus di dalam rentang.", "nada": "bad"}, "x4": {"hasil": "Keliru", "alasan": "Yang dinilai batas interval, bukan titik tengah.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Batas bawah Cmaks 78 di luar 80,00.", "nada": "good"}}}
```

Rencana yang realistis menyertakan pertimbangan relawan: jadwal sampel lanjutan dapat dilakukan lewat kunjungan singkat keesokan hari, dengan jam pengambilan dicatat tepat.

> [!klinis] Tanya porsi yang diekstrapolasi
> Setiap kali membaca AUC tak hingga, cari berapa persen yang berasal dari ekstrapolasi. Angka itu menunjukkan seberapa banyak yang sungguh diukur.

> [!warning] AUC bukan untuk klirens obat jenuh
> Katzung mengingatkan bahwa pada eliminasi berkapasitas terbatas, AUC tidak dipakai untuk menghitung klirens.

Sebelum studi ulang dimulai, tim juga menuliskan ulang rencana analisisnya: aturan trapesium yang dipakai, cara memilih titik terminal, penanganan kadar di bawah batas kuantifikasi, dan syarat cakupan AUC. Dengan begitu tidak ada keputusan yang dibuat setelah melihat hasil. Jumlah relawan dihitung dari perkiraan variabilitas, bukan dari ketersediaan orang. Jeda antar periode ditetapkan cukup panjang agar sisa obat dari periode pertama sudah habis sebelum periode kedua dimulai, dan hal itu diperiksa dari sampel sebelum dosis.

## Sudut Dokter

Dokter jarang menghitung momen di samping pasien, tetapi memakai hasilnya. Pernyataan bahwa dua sediaan bioekivalen bertumpu pada AUC dan Cmaks dari studi seperti ini. Dokter juga perlu tahu batasnya: studi dilakukan pada kelompok tertentu, sering relawan sehat, sehingga paparan pada pasien dengan gangguan organ dapat berbeda.

```visual
{"id": "pasang", "jenis": "pasangan", "judul": "Pasangkan", "pasangan": [{"a": "AUC", "b": "luas kadar terhadap waktu"}, {"a": "AUMC", "b": "luas t kali kadar terhadap waktu"}, {"a": "MRT", "b": "rata-rata lama molekul tinggal"}, {"a": "λz", "b": "konstanta fase terminal"}, {"a": "MAT", "b": "selisih MRT oral dan IV"}, {"a": "Vss", "b": "CL dikali MRT intravena"}]}
```

## Sudut Apoteker

Apoteker yang terlibat dalam studi atau penilaian sediaan memeriksa jadwal sampel, catatan jam nyata, kadar sebelum dosis, jumlah titik terminal, dan porsi ekstrapolasi sebelum membaca rasio. Metode trapesium dan jumlah titik λz dituliskan dalam laporan agar hitungan dapat diulang orang lain.

Untuk pemantauan klinis dengan beberapa titik kadar, AUC dapat diperkirakan dengan trapesium dan klirens pasien dihitung dari dosis per AUC, asalkan keadaannya linear dan waktu sampelnya jelas.

Bila diminta menafsirkan laporan studi orang lain, mulailah dari tabel cakupan AUC dan jumlah titik terminal per subjek. Dua keterangan itu cepat dibaca dan sering sudah menunjukkan seberapa jauh angka di halaman berikutnya boleh dipercaya. Periksa juga apakah subjek yang dikeluarkan dari analisis mempunyai alasan yang ditetapkan sebelumnya.

Saat menjelaskan hasil kepada penulis resep, pakai bahasa yang sederhana: paparan total, kadar puncak, dan lamanya obat tinggal. Sebutkan juga siapa yang diteliti, karena kesimpulan dari orang sehat yang puasa tidak otomatis berlaku pada pasien yang minum obat bersama makanan.

## Pola kasus high-yield {highyield}

- AUC trapesium: (C1 + C2)/2 x Δt.
- MRT = AUMC/AUC; infus dikurangi T/2.
- CL = D/AUC; oral memberi CL/F.
- Vss = CL x MRT.
- Ekor AUC = Clast/λz; tiga titik terminal atau lebih.
- AUC0-t minimal 80% AUC tak hingga.
- MAT = MRT oral - MRT IV.

## Flashcard {kartu}

- [AUC] Apa arti AUC bagi paparan obat? :: Paparan total
- [AUC] Apa rumus luas satu trapesium linear? :: Rata-rata kadar kali selang
- [AUC] Apa rumus trapesium logaritmik satu potongan? :: (C1-C2)Δt / ln(C1/C2)
- [AUC] Apa satuan AUC yang lazim dipakai? :: mg.jam/L
- [AUC] Apa arah galat trapesium linear fase turun? :: Cenderung berlebih
- [AUC] Kapan trapesium logaritmik tidak bisa dipakai? :: Kadar nol atau sama
- [AUC] Apa rumus F dari AUC dua sediaan? :: Rasio AUC per dosis
- [AUC] Apa metode NCA lazim dalam studi BE? :: Trapesium linear
- [AUMC dan MRT] Apa arti AUMC dalam teori momen? :: Luas t kali kadar
- [AUMC dan MRT] Apa rumus waktu tinggal rata-rata? :: AUMC dibagi AUC
- [AUMC dan MRT] Apa rumus MRT satu kompartemen bolus? :: Satu dibagi k
- [AUMC dan MRT] Berapa dosis keluar saat waktu MRT? :: Sekitar 63 persen
- [AUMC dan MRT] Apa koreksi MRT pada pemberian infus? :: Dikurangi T/2
- [AUMC dan MRT] Apa rumus waktu absorpsi rata-rata? :: MRT oral dikurangi IV
- [AUMC dan MRT] Apa perkiraan ka dari nilai MAT? :: Satu dibagi MAT
- [AUMC dan MRT] Apa parameter yang lebih peka terhadap ekor? :: AUMC, bukan AUC
- [klirens dan volume tanpa model] Apa rumus klirens dari dosis IV? :: Dosis dibagi AUC
- [klirens dan volume tanpa model] Apa yang diperoleh dari AUC data oral? :: CL dibagi F
- [klirens dan volume tanpa model] Apa rumus Vss dari klirens dan MRT? :: CL kali MRT
- [klirens dan volume tanpa model] Apa rumus Vss lengkap dari momen? :: D AUMC / AUC kuadrat
- [klirens dan volume tanpa model] Apa rumus volume fase terminal Vz? :: CL dibagi lambda z
- [klirens dan volume tanpa model] Apa anggapan pokok analisis nonkompartemen ini? :: Eliminasi linear
- [klirens dan volume tanpa model] Apa keunggulan analisis tanpa model kompartemen? :: Sedikit anggapan
- [klirens dan volume tanpa model] Apa kelemahan analisis tanpa model kompartemen? :: Sulit meramal rejimen
- [ekstrapolasi] Apa rumus AUC ekor setelah sampel terakhir? :: Clast dibagi lambda z
- [ekstrapolasi] Berapa titik terminal minimum yang disarankan? :: Tiga titik
- [ekstrapolasi] Apa rumus ekor AUMC setelah sampel terakhir? :: tC/λz + C/λz²
- [ekstrapolasi] Berapa cakupan minimal AUC0-t dari total? :: 80 persen
- [ekstrapolasi] Apa akibat titik fase distribusi pada lambda z? :: Terlalu besar
- [ekstrapolasi] Apa arti lambang lambda z pada NCA? :: Konstanta fase terminal
- [ekstrapolasi] Apa dampak porsi ekstrapolasi yang besar? :: Hasil kurang andal
- [ekstrapolasi] Apa batas pemotongan AUC obat t½ panjang? :: 72 jam
- [desain sampling] Apa sampel pertama dalam jadwal studi? :: Sebelum dosis
- [desain sampling] Di mana sampel perlu dibuat rapat? :: Sekitar Tmaks
- [desain sampling] Berapa lama periode sampling umumnya? :: Minimal tiga t½
- [desain sampling] Apa waktu yang dipakai dalam hitungan? :: Jam pengambilan nyata
- [desain sampling] Apa tanda jadwal awal kurang rapat? :: Cmaks di sampel pertama
- [desain sampling] Berapa batas kadar pre-dose yang dicermati? :: 5 persen Cmaks
- [desain sampling] Apa rentang penerimaan 90% CI BE? :: 80,00 sampai 125,00 persen
- [desain sampling] Apa transformasi data AUC pada analisis BE? :: Logaritma
