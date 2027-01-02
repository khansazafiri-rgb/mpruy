<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan pembagian cairan tubuh dan arah perpindahan air.
- Menjelaskan bangunan ginjal, nefron, dan pembuluhnya.
- Menjelaskan filtrasi glomerulus, laju filtrasi, dan klirens.
- Menjelaskan reabsorpsi dan sekresi di tiap segmen serta kerja ADH dan aldosteron.
- Menjelaskan penyangga, peran paru dan ginjal, serta membaca gangguan asam basa.

## Kasus pembuka

Pak Darto, 58 tahun, sudah tiga hari muntah berulang dan hampir tidak bisa makan. Ia lemas, ototnya terasa lembek, mulutnya kering, dan ketika berdiri ia pusing. Pemeriksaan darah menunjukkan pH 7,52, bikarbonat 34, tekanan CO2 47, dan kalium 2,9.

Mengapa orang yang muntah menjadi "terlalu basa"? Mengapa kalium ikut turun padahal yang keluar terutama isi lambung? Dan mengapa ginjalnya, yang biasanya pandai membuang kelebihan, justru mempertahankan keadaan itu? Jawabannya memerlukan seluruh isi bab ini.

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Ginjal dan cairan", "d": "menjaga lingkungan dalam", "anak": [{"t": "Cairan", "d": "kompartemen", "anak": [{"t": "Osmosis"}]}, {"t": "Nefron", "d": "bangunan", "anak": [{"t": "Pembuluh"}]}, {"t": "Saring", "d": "LFG", "anak": [{"t": "Klirens"}]}, {"t": "Tubulus", "d": "ambil, buang", "anak": [{"t": "ADH"}]}, {"t": "pH", "d": "penyangga", "anak": [{"t": "Paru, ginjal"}]}]}}
```

Sel hanya dapat bekerja bila cairan di sekitarnya stabil: volumenya, kepekatannya, kadar ionnya, dan keasamannya. Ginjal adalah penjaga utama keempat hal itu. Kita mulai dari di mana air tubuh berada, lalu melihat bangunan penyaringnya, proses penyaringan, pengolahan hasil saringan, dan terakhir keseimbangan asam basa.

Satu rumus akan menemani kita: yang keluar lewat urin sama dengan yang disaring ditambah yang disekresi dikurangi yang diambil kembali.

Cara berpikir yang berguna ialah membedakan empat pertanyaan yang sering tercampur. Apakah volumenya cukup? Apakah kepekatannya wajar? Apakah ion tertentu berlebih atau kurang? Apakah darahnya terlalu asam atau basa? Tiap pertanyaan diatur mekanisme yang sebagian berbeda, sehingga seorang pasien dapat bermasalah pada satu hal saja atau pada keempatnya sekaligus.

Selama membaca, biasakan menanyakan di segmen mana suatu zat ditangani dan hormon apa yang mengubahnya. Dua pertanyaan itu cukup untuk meramalkan akibat sebagian besar obat diuretik dan gangguan hormon yang menyangkut ginjal.

## Cairan tubuh

Air menyusun sekitar 60 persen berat badan pria dewasa muda, sedikit lebih rendah pada perempuan, lebih tinggi pada bayi, dan lebih rendah pada orang gemuk serta lanjut usia karena jaringan lemak sedikit mengandung air.

```visual
{"id": "kompartemen", "jenis": "hierarki", "judul": "Air tubuh pria 70 kg", "akar": {"t": "Air total 42 L", "d": "sekitar 60% berat", "anak": [{"t": "Intrasel", "d": "28 L", "anak": [{"t": "K+ dominan"}]}, {"t": "Ekstrasel", "d": "14 L", "anak": [{"t": "Na+ dominan"}]}, {"t": "Antarsel", "d": "10,5 L", "anak": [{"t": "3/4 ekstrasel"}]}, {"t": "Plasma", "d": "3,5 L", "anak": [{"t": "1/4 ekstrasel"}]}]}}
```

```visual
{"id": "kair", "jenis": "kalkulator", "judul": "Kalkulator air tubuh", "input": [{"k": "bb", "l": "Berat badan", "v": 70, "u": "kg"}, {"k": "f", "l": "Fraksi air", "v": 0.6, "u": ""}], "langkah": [{"k": "icf", "l": "Intrasel", "f": "bb*f*2/3", "u": "L"}, {"k": "ecf", "l": "Ekstrasel", "f": "bb*f/3", "u": "L"}, {"k": "pl", "l": "Plasma", "f": "bb*f/12", "u": "L"}], "hasil": {"l": "Air total", "f": "bb*f", "u": "L", "catatan": "Intrasel dua pertiga, ekstrasel sepertiga."}, "contoh": [{"nama": "lansia", "nilai": {"f": 0.5}}]}
```

Cairan intrasel kaya kalium, magnesium, fosfat, dan protein. Cairan ekstrasel kaya natrium, klorida, dan bikarbonat. Perbedaan itu dipertahankan oleh **pompa natrium-kalium** yang terus bekerja.

Air bergerak bebas menembus sebagian besar membran menuju sisi yang lebih pekat oleh zat yang tidak bisa ikut berpindah. Karena itu volume sel ditentukan oleh **tonisitas** cairan di luarnya. Di lingkungan hipotonik sel membengkak, di lingkungan hipertonik sel menyusut. Otak yang berada di ruang tertutup paling rentan: perubahan natrium yang terlalu cepat dapat merusaknya, sehingga koreksinya dilakukan perlahan dengan pemantauan.

```visual
{"id": "cairaninfus", "jenis": "banding", "judul": "Cairan ditambahkan, ke mana perginya", "baris": ["Ekstrasel", "Intrasel"], "panel": [{"judul": "Air murni", "nilai": ["bertambah sedikit", "bertambah banyak"], "nada": "info"}, {"judul": "NaCl 0,9%", "nilai": ["bertambah hampir semua", "hampir tetap"], "nada": "good"}, {"judul": "NaCl pekat", "nilai": ["bertambah", "menyusut"], "nada": "warn"}]}
```

Antara plasma dan cairan antarsel, pembatasnya dinding kapiler. Protein plasma, terutama albumin, menarik air tetap di dalam pembuluh. Penyakit ginjal yang membocorkan protein menurunkan tarikan itu dan memberi bengkak.

Keseimbangan harian mengikuti hukum sederhana: yang masuk dari minum, makanan, dan metabolisme harus setara dengan yang keluar lewat urin, keringat, napas, dan feses. Rasa haus dan ADH menjaga sisi air, sedangkan ginjal menjaga sisi garam.

> [!klinis] Air dan garam diatur berbeda
> Kadar natrium plasma terutama mencerminkan perbandingan air terhadap garam, bukan jumlah garam tubuh. Orang yang bengkak dapat mempunyai natrium darah rendah.

Contoh pasien: orang dengan diare banyak yang hanya minum air putih menggantikan airnya tetapi tidak garamnya, sehingga natrium darah turun. Pelari jarak jauh yang minum air berlebihan dapat mengalami hal serupa. Sebaliknya, orang tua yang tidak dapat mengambil minum sendiri mudah mengalami kekurangan air murni dengan natrium tinggi.

Volume yang dirasakan tubuh bukan volume total, melainkan volume darah yang efektif mengisi arteri. Pada gagal jantung atau sirosis, cairan tubuh berlebih tetapi arteri terasa kurang terisi, sehingga ginjal tetap menahan garam dan air. Itu menjelaskan mengapa bengkaknya terus bertambah.

## Anatomi ginjal dan nefron

Ginjal berada di belakang rongga peritoneum di kanan dan kiri tulang belakang, dengan ginjal kanan sedikit lebih rendah karena ada hati. Di hilus, pada sisi cekung, masuk arteri dan keluar vena serta ureter.

```visual
{"id": "anatomi", "jenis": "tahap", "judul": "Ginjal dari luar ke dalam", "tahap": [{"label": "1", "judul": "Kapsul dan lemak", "nada": "info", "butir": ["pelindung"]}, {"label": "2", "judul": "Korteks", "nada": "good", "butir": ["glomerulus, tubulus berkelok"]}, {"label": "3", "judul": "Medula", "nada": "warn", "butir": ["piramid, Henle, duktus"]}, {"label": "4", "judul": "Kaliks dan pelvis", "nada": "info", "butir": ["menampung urin"]}, {"label": "5", "judul": "Ureter", "nada": "bad", "butir": ["menuju kandung kemih"]}]}
```

Ureter menyempit di tiga tempat: sambungan dengan pelvis ginjal, saat melintasi pembuluh panggul, dan saat menembus dinding kandung kemih. Batu sering tersangkut di tempat itu dan menimbulkan nyeri hebat hilang timbul dari pinggang ke selangkangan.

Tiap ginjal mempunyai kira-kira satu juta **nefron**, terdiri dari glomerulus di dalam kapsula Bowman, tubulus proksimal, lengkung Henle, tubulus distal, dan duktus pengumpul.

```visual
{"id": "nefronpeta", "jenis": "skema", "judul": "Segmen nefron: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 118\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"glomerulus: plasma disaring ke kapsula Bowman\"><rect x=\"8\" y=\"40\" width=\"64\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"40.0\" y=\"63.1\" font-size=\"9\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Glomerulus</text></g><g data-tip=\"tubulus proksimal: sebagian besar air, natrium, glukosa diambil kembali\"><rect x=\"82\" y=\"40\" width=\"64\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"114.0\" y=\"63.1\" font-size=\"9\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">TKP</text></g><path d=\"M73 60 L80 60\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"80,60 73.7,63.0 73.7,57.0\" fill=\"var(--muted)\"/><g data-tip=\"lengkung Henle: membentuk gradien osmotik medula\"><rect x=\"156\" y=\"40\" width=\"64\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"188.0\" y=\"63.1\" font-size=\"9\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Henle</text></g><path d=\"M147 60 L154 60\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"154,60 147.7,63.0 147.7,57.0\" fill=\"var(--muted)\"/><g data-tip=\"tubulus distal: pengaturan halus natrium dan kalsium\"><rect x=\"230\" y=\"40\" width=\"64\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"262.0\" y=\"63.1\" font-size=\"9\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Distal</text></g><path d=\"M221 60 L228 60\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"228,60 221.7,63.0 221.7,57.0\" fill=\"var(--muted)\"/><g data-tip=\"duktus pengumpul: air diatur ADH, K+ dan H+ dibuang\"><rect x=\"304\" y=\"40\" width=\"64\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"336.0\" y=\"63.1\" font-size=\"9\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pengumpul</text></g><path d=\"M295 60 L302 60\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"302,60 295.7,63.0 295.7,57.0\" fill=\"var(--muted)\"/><text x=\"188\" y=\"108.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap segmen</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Saring lalu olah"]}, {"judul": "Proksimal", "svg": "<svg viewBox=\"0 0 360 118\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"glomerulus: plasma disaring ke kapsula Bowman\"><rect x=\"8\" y=\"40\" width=\"64\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"40.0\" y=\"63.1\" font-size=\"9\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Glomerulus</text></g><g data-tip=\"tubulus proksimal: sebagian besar air, natrium, glukosa diambil kembali\"><rect x=\"82\" y=\"40\" width=\"64\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"114.0\" y=\"63.1\" font-size=\"9\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">TKP</text></g><path d=\"M73 60 L80 60\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"80,60 73.7,63.0 73.7,57.0\" fill=\"var(--muted)\"/><g data-tip=\"lengkung Henle: membentuk gradien osmotik medula\"><rect x=\"156\" y=\"40\" width=\"64\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"188.0\" y=\"63.1\" font-size=\"9\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Henle</text></g><path d=\"M147 60 L154 60\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"154,60 147.7,63.0 147.7,57.0\" fill=\"var(--muted)\"/><g data-tip=\"tubulus distal: pengaturan halus natrium dan kalsium\"><rect x=\"230\" y=\"40\" width=\"64\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"262.0\" y=\"63.1\" font-size=\"9\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Distal</text></g><path d=\"M221 60 L228 60\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"228,60 221.7,63.0 221.7,57.0\" fill=\"var(--muted)\"/><g data-tip=\"duktus pengumpul: air diatur ADH, K+ dan H+ dibuang\"><rect x=\"304\" y=\"40\" width=\"64\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"336.0\" y=\"63.1\" font-size=\"9\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pengumpul</text></g><path d=\"M295 60 L302 60\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"302,60 295.7,63.0 295.7,57.0\" fill=\"var(--muted)\"/><text x=\"188\" y=\"108.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap segmen</text></svg>", "tab": "TKP", "nada": "good", "butir": ["Pengambilan massal"]}, {"judul": "Henle", "svg": "<svg viewBox=\"0 0 360 118\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"glomerulus: plasma disaring ke kapsula Bowman\"><rect x=\"8\" y=\"40\" width=\"64\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"40.0\" y=\"63.1\" font-size=\"9\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Glomerulus</text></g><g data-tip=\"tubulus proksimal: sebagian besar air, natrium, glukosa diambil kembali\"><rect x=\"82\" y=\"40\" width=\"64\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"114.0\" y=\"63.1\" font-size=\"9\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">TKP</text></g><path d=\"M73 60 L80 60\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"80,60 73.7,63.0 73.7,57.0\" fill=\"var(--muted)\"/><g data-tip=\"lengkung Henle: membentuk gradien osmotik medula\"><rect x=\"156\" y=\"40\" width=\"64\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"188.0\" y=\"63.1\" font-size=\"9\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Henle</text></g><path d=\"M147 60 L154 60\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"154,60 147.7,63.0 147.7,57.0\" fill=\"var(--muted)\"/><g data-tip=\"tubulus distal: pengaturan halus natrium dan kalsium\"><rect x=\"230\" y=\"40\" width=\"64\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"262.0\" y=\"63.1\" font-size=\"9\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Distal</text></g><path d=\"M221 60 L228 60\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"228,60 221.7,63.0 221.7,57.0\" fill=\"var(--muted)\"/><g data-tip=\"duktus pengumpul: air diatur ADH, K+ dan H+ dibuang\"><rect x=\"304\" y=\"40\" width=\"64\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"336.0\" y=\"63.1\" font-size=\"9\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pengumpul</text></g><path d=\"M295 60 L302 60\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"302,60 295.7,63.0 295.7,57.0\" fill=\"var(--muted)\"/><text x=\"188\" y=\"108.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap segmen</text></svg>", "tab": "Henle", "nada": "warn", "butir": ["Gradien medula"]}, {"judul": "Pengumpul", "svg": "<svg viewBox=\"0 0 360 118\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"glomerulus: plasma disaring ke kapsula Bowman\"><rect x=\"8\" y=\"40\" width=\"64\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"40.0\" y=\"63.1\" font-size=\"9\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Glomerulus</text></g><g data-tip=\"tubulus proksimal: sebagian besar air, natrium, glukosa diambil kembali\"><rect x=\"82\" y=\"40\" width=\"64\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"114.0\" y=\"63.1\" font-size=\"9\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">TKP</text></g><path d=\"M73 60 L80 60\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"80,60 73.7,63.0 73.7,57.0\" fill=\"var(--muted)\"/><g data-tip=\"lengkung Henle: membentuk gradien osmotik medula\"><rect x=\"156\" y=\"40\" width=\"64\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"188.0\" y=\"63.1\" font-size=\"9\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Henle</text></g><path d=\"M147 60 L154 60\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"154,60 147.7,63.0 147.7,57.0\" fill=\"var(--muted)\"/><g data-tip=\"tubulus distal: pengaturan halus natrium dan kalsium\"><rect x=\"230\" y=\"40\" width=\"64\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"262.0\" y=\"63.1\" font-size=\"9\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Distal</text></g><path d=\"M221 60 L228 60\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"228,60 221.7,63.0 221.7,57.0\" fill=\"var(--muted)\"/><g data-tip=\"duktus pengumpul: air diatur ADH, K+ dan H+ dibuang\"><rect x=\"304\" y=\"40\" width=\"64\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"336.0\" y=\"63.1\" font-size=\"9\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pengumpul</text></g><path d=\"M295 60 L302 60\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"302,60 295.7,63.0 295.7,57.0\" fill=\"var(--muted)\"/><text x=\"188\" y=\"108.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap segmen</text></svg>", "tab": "DP", "nada": "info", "butir": ["Penentu akhir"]}]}
```

```visual
{"id": "jenisnefron", "jenis": "banding", "judul": "Dua jenis nefron", "baris": ["Letak", "Henle", "Peran"], "panel": [{"judul": "Kortikal", "nilai": ["korteks luar", "pendek", "mayoritas"], "nada": "info"}, {"judul": "Jukstamedular", "nilai": ["dekat medula", "panjang", "memekatkan urin"], "nada": "warn"}]}
```

Ginjal menerima sekitar seperlima sampai seperempat curah jantung. Darah masuk glomerulus lewat arteriol aferen dan keluar lewat arteriol eferen, lalu membentuk kapiler di sekitar tubulus atau pembuluh lurus panjang bernama vasa recta. Kedudukan kapiler glomerulus di antara dua arteriol membuat tekanannya dapat diatur dengan sangat halus.

Di tempat tubulus distal menyentuh arteriol aferen terdapat **aparatus jukstaglomerular**: sel makula densa merasakan jumlah garam di tubulus, sedangkan sel jukstaglomerular menghasilkan renin.

Dari ureter urin ditampung kandung kemih yang berotot detrusor. Pengisian dirasakan reseptor regang; parasimpatis mengerutkan detrusor, simpatis menahannya, dan sfingter luar berotot rangka dapat dikendalikan secara sadar.

Medula ginjal hidup dalam keadaan yang keras: darahnya sedikit, oksigennya rendah, padahal pengangkutan garam di lengkung tebal membutuhkan banyak energi. Karena itu daerah tersebut mudah cedera bila tekanan darah turun lama atau terpapar zat beracun.

Selain menyaring, ginjal bekerja sebagai kelenjar. Ia menghasilkan eritropoietin saat oksigen kurang, renin saat garam atau tekanan turun, dan menyelesaikan pengaktifan vitamin D menjadi kalsitriol. Karena itu penyakit ginjal menahun sering disertai anemia, tekanan darah tinggi, dan gangguan tulang.

Saat buang air kecil, kandung kemih yang terisi mengirim sinyal ke medula spinalis daerah sakral dan pusat di batang otak. Bila saat yang tepat tiba, sfingter luar dikendurkan secara sadar dan detrusor berkontraksi. Pembesaran prostat dapat menghalangi aliran, sedangkan cedera saraf dapat membuat kandung kemih tidak kosong sempurna.

## Filtrasi

```visual
{"id": "sawar", "jenis": "skema", "judul": "Saringan glomerulus: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 135\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"darah di kapiler glomerulus\"><rect x=\"15\" y=\"35\" width=\"90\" height=\"70\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"60.0\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Plasma</text></g><g data-tip=\"endotel berfenestra: menahan sel darah\"><rect x=\"130\" y=\"20\" width=\"30\" height=\"100\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"145.0\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">1</text></g><g data-tip=\"membran basal bermuatan negatif: menghambat protein\"><rect x=\"170\" y=\"20\" width=\"30\" height=\"100\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"185.0\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">2</text></g><g data-tip=\"celah filtrasi podosit: saringan terakhir\"><rect x=\"210\" y=\"20\" width=\"30\" height=\"100\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"225.0\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">3</text></g><g data-tip=\"kapsula Bowman: air dan zat kecil\"><rect x=\"270\" y=\"35\" width=\"95\" height=\"70\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"317.5\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Filtrat</text></g><path d=\"M107 70 L128 70\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"128,70 121.7,73.0 121.7,67.0\" fill=\"var(--muted)\"/><path d=\"M242 70 L268 70\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"268,70 261.7,73.0 261.7,67.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga lapis"]}, {"judul": "Endotel", "svg": "<svg viewBox=\"0 0 360 135\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"darah di kapiler glomerulus\"><rect x=\"15\" y=\"35\" width=\"90\" height=\"70\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"60.0\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Plasma</text></g><g data-tip=\"endotel berfenestra: menahan sel darah\"><rect x=\"130\" y=\"20\" width=\"30\" height=\"100\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"145.0\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">1</text></g><g data-tip=\"membran basal bermuatan negatif: menghambat protein\"><rect x=\"170\" y=\"20\" width=\"30\" height=\"100\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"185.0\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">2</text></g><g data-tip=\"celah filtrasi podosit: saringan terakhir\"><rect x=\"210\" y=\"20\" width=\"30\" height=\"100\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"225.0\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">3</text></g><g data-tip=\"kapsula Bowman: air dan zat kecil\"><rect x=\"270\" y=\"35\" width=\"95\" height=\"70\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"317.5\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Filtrat</text></g><path d=\"M107 70 L128 70\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"128,70 121.7,73.0 121.7,67.0\" fill=\"var(--muted)\"/><path d=\"M242 70 L268 70\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"268,70 261.7,73.0 261.7,67.0\" fill=\"var(--muted)\"/></svg>", "tab": "Endotel", "nada": "good", "butir": ["Menahan sel"]}, {"judul": "Membran basal", "svg": "<svg viewBox=\"0 0 360 135\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"darah di kapiler glomerulus\"><rect x=\"15\" y=\"35\" width=\"90\" height=\"70\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"60.0\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Plasma</text></g><g data-tip=\"endotel berfenestra: menahan sel darah\"><rect x=\"130\" y=\"20\" width=\"30\" height=\"100\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"145.0\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">1</text></g><g data-tip=\"membran basal bermuatan negatif: menghambat protein\"><rect x=\"170\" y=\"20\" width=\"30\" height=\"100\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"185.0\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">2</text></g><g data-tip=\"celah filtrasi podosit: saringan terakhir\"><rect x=\"210\" y=\"20\" width=\"30\" height=\"100\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"225.0\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">3</text></g><g data-tip=\"kapsula Bowman: air dan zat kecil\"><rect x=\"270\" y=\"35\" width=\"95\" height=\"70\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"317.5\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Filtrat</text></g><path d=\"M107 70 L128 70\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"128,70 121.7,73.0 121.7,67.0\" fill=\"var(--muted)\"/><path d=\"M242 70 L268 70\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"268,70 261.7,73.0 261.7,67.0\" fill=\"var(--muted)\"/></svg>", "tab": "Basal", "nada": "warn", "butir": ["Muatan negatif"]}, {"judul": "Podosit", "svg": "<svg viewBox=\"0 0 360 135\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"darah di kapiler glomerulus\"><rect x=\"15\" y=\"35\" width=\"90\" height=\"70\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"60.0\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Plasma</text></g><g data-tip=\"endotel berfenestra: menahan sel darah\"><rect x=\"130\" y=\"20\" width=\"30\" height=\"100\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"145.0\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">1</text></g><g data-tip=\"membran basal bermuatan negatif: menghambat protein\"><rect x=\"170\" y=\"20\" width=\"30\" height=\"100\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"185.0\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">2</text></g><g data-tip=\"celah filtrasi podosit: saringan terakhir\"><rect x=\"210\" y=\"20\" width=\"30\" height=\"100\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"225.0\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">3</text></g><g data-tip=\"kapsula Bowman: air dan zat kecil\"><rect x=\"270\" y=\"35\" width=\"95\" height=\"70\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"317.5\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Filtrat</text></g><path d=\"M107 70 L128 70\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"128,70 121.7,73.0 121.7,67.0\" fill=\"var(--muted)\"/><path d=\"M242 70 L268 70\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"268,70 261.7,73.0 261.7,67.0\" fill=\"var(--muted)\"/></svg>", "tab": "Podosit", "nada": "info", "butir": ["Celah diafragma"]}]}
```

Saringan glomerulus terdiri dari endotel berlubang, membran basal yang bermuatan negatif, dan celah di antara kaki-kaki **podosit**. Air dan zat kecil lolos; sel darah dan sebagian besar protein tertahan. Protein atau darah dalam urin menjadi tanda saringan atau saluran bermasalah.

Laju filtrasi glomerulus ditentukan selisih tekanan: tekanan hidrostatik kapiler mendorong keluar, sedangkan tekanan onkotik plasma dan tekanan di kapsula menahan. Pada orang dewasa sehat lajunya sekitar 125 mL per menit, atau 180 liter per hari. Seluruh plasma disaring puluhan kali sehari.

```visual
{"id": "arteriol", "jenis": "banding", "judul": "Mengubah arteriol, dampak pada filtrasi", "baris": ["Tekanan kapiler", "LFG"], "panel": [{"judul": "Aferen menyempit", "nilai": ["turun", "turun"], "nada": "bad"}, {"judul": "Eferen menyempit ringan", "nilai": ["naik", "naik"], "nada": "good"}, {"judul": "Aferen melebar", "nilai": ["naik", "naik"], "nada": "info"}]}
```

Ginjal mempertahankan laju ini relatif tetap pada rentang tekanan yang lebar lewat respons otot arteriol dan umpan balik tubuloglomerular dari makula densa. Obat antiradang nonsteroid mengurangi prostaglandin yang menjaga arteriol aferen terbuka, sedangkan penghambat ACE melebarkan arteriol eferen. Keduanya dapat menurunkan filtrasi pada orang yang volumenya kurang.

```visual
{"id": "klfg", "jenis": "kalkulator", "judul": "Kalkulator klirens", "input": [{"k": "u", "l": "Kadar di urin", "v": 100, "u": "mg/dL"}, {"k": "v", "l": "Aliran urin", "v": 1.2, "u": "mL/menit"}, {"k": "p", "l": "Kadar plasma", "v": 1, "u": "mg/dL"}], "langkah": [], "hasil": {"l": "Klirens", "f": "u*v/p", "u": "mL/menit", "catatan": "Klirens = U x V / P."}, "contoh": [{"nama": "ginjal terganggu", "nilai": {"p": 3}}]}
```

**Klirens** adalah volume plasma yang dibersihkan dari suatu zat tiap menit. Zat yang disaring bebas tanpa diambil atau ditambah, seperti inulin, memiliki klirens sama dengan laju filtrasi. Di klinik dipakai kreatinin, yang sedikit disekresi sehingga hasilnya agak melebihkan. Nilai kreatinin darah baru naik jelas setelah fungsi ginjal turun banyak, dan dipengaruhi massa otot.

Jumlah zat yang disaring tiap menit disebut beban filtrasi, yaitu laju filtrasi dikali kadar plasma zat itu. Membandingkannya dengan jumlah yang keluar di urin memberi tahu apa yang dilakukan tubulus. Bila yang keluar lebih sedikit, ada pengambilan kembali; bila lebih banyak, ada sekresi.

Penurunan laju filtrasi dapat berasal dari tiga tempat. Sebelum ginjal, alirannya kurang, misalnya dehidrasi atau syok. Di dalam ginjal, saringan atau tubulusnya rusak. Sesudah ginjal, urin terhambat batu atau prostat. Pembagian ini menentukan tindakan: mengisi volume, menghentikan penyebab cedera, atau melancarkan sumbatan.

Penyaringan yang berkurang sering tidak bergejala sampai lanjut karena nefron yang tersisa bekerja lebih keras. Kerja ekstra itu sendiri lama-kelamaan merusaknya. Itulah sebabnya pengendalian tekanan darah dan gula sangat penting untuk menjaga ginjal.

## Reabsorpsi dan sekresi

```visual
{"id": "proses", "jenis": "alur", "judul": "Nasib zat di ginjal", "langkah": [{"t": "Disaring", "d": "ke kapsula", "nada": "info"}, {"t": "Diambil kembali", "d": "ke darah", "nada": "good"}, {"t": "Disekresi", "d": "dari darah", "nada": "warn"}, {"t": "Diekskresi", "d": "lewat urin", "nada": "bad"}]}
```

Sebagian besar dari 180 liter filtrat diambil kembali sehingga urin hanya sekitar satu sampai dua liter.

```visual
{"id": "transpor", "jenis": "banding", "judul": "Pengangkut tiap segmen", "baris": ["Utama", "Obat penghambat"], "panel": [{"judul": "Proksimal", "nilai": ["Na+ dengan glukosa, H+", "penghambat SGLT2"], "nada": "good"}, {"judul": "Henle tebal", "nilai": ["NKCC2", "furosemid"], "nada": "warn"}, {"judul": "Distal", "nilai": ["NCC", "tiazid"], "nada": "info"}, {"judul": "Pengumpul", "nilai": ["ENaC", "amilorid"], "nada": "bad"}]}
```

**Tubulus proksimal** mengambil kembali sekitar dua pertiga natrium dan air, hampir seluruh glukosa dan asam amino, serta sebagian besar bikarbonat. Ia juga menyekresi banyak obat dan hasil metabolisme.

```visual
{"id": "glukosa", "jenis": "kurva", "judul": "Glukosa: disaring, diambil, dibuang", "kualitatif": true, "x": {"min": 0, "max": 600, "label": "Glukosa plasma (mg/dL)"}, "y": {"min": 0, "max": 800, "label": "mg/menit"}, "seri": [{"nama": "Disaring", "nada": "info", "titik": [[0, 0], [100, 125], [200, 250], [400, 500], [600, 750]]}, {"nama": "Diambil kembali", "nada": "good", "titik": [[0, 0], [100, 125], [200, 250], [300, 340], [400, 375], [600, 375]]}, {"nama": "Dibuang", "nada": "bad", "titik": [[0, 0], [200, 0], [300, 35], [400, 125], [600, 375]]}]}
```

Pengangkut glukosa mempunyai kapasitas maksimum. Bila kadar gula darah melampaui ambang, sekitar 200 mg/dL, sebagian glukosa lolos ke urin dan menarik air sehingga urin banyak.

**Lengkung Henle** turun permeabel air; lengkung naik tebal memompa garam keluar tetapi tidak meloloskan air. Perbedaan itu menumpuk zat terlarut di medula. Vasa recta menjaga tumpukan itu tidak terhanyut.

**Tubulus distal** mengatur natrium lewat pengangkut natrium-klorida dan menyerap kalsium di bawah pengaruh hormon paratiroid. Di duktus pengumpul, **aldosteron** menambah penyerapan natrium dan pembuangan kalium, sedangkan sel interkalatus membuang atau menahan ion hidrogen.

```visual
{"id": "adh", "jenis": "alur", "judul": "Memekatkan urin", "langkah": [{"t": "Osmolalitas naik", "d": "", "nada": "warn"}, {"t": "ADH keluar", "d": "hipofisis", "nada": "info"}, {"t": "Aquaporin-2", "d": "di duktus", "nada": "info"}, {"t": "Air diserap", "d": "ke medula pekat", "nada": "good"}, {"t": "Urin pekat", "d": "", "nada": "good"}]}
```

Dengan ADH, air keluar dari duktus pengumpul ke medula pekat dan urin menjadi pekat. Tanpa ADH urin encer dalam jumlah besar. Peptida natriuretik atrium bekerja sebaliknya terhadap retensi garam saat volume berlebih.

Obat diuretik memperlihatkan pentingnya tiap segmen. Penghambat di lengkung tebal paling kuat. Diuretik yang menambah natrium yang sampai di duktus pengumpul cenderung membuang kalium, sedangkan penghambat kanal natrium dan antagonis aldosteron menghemat kalium.

Penanganan kalium mengaitkan ginjal dengan jantung. Sebagian besar kalium tubuh berada di dalam sel, sehingga perubahan kecil di plasma berarti besar bagi listrik jantung. Insulin dan rangsangan beta mendorong kalium masuk sel, sedangkan kerusakan jaringan dan keasaman tertentu dapat mengeluarkannya. Untuk jangka panjang, duktus pengumpul yang menentukan berapa yang dibuang. Aliran tubulus yang deras dan aldosteron menambah pembuangan.

Natrium dan air di tubulus proksimal diambil kembali dalam perbandingan yang setara sehingga kepekatan cairan di sana hampir tidak berubah. Di lengkung naik, garam diambil tanpa air sehingga cairan menjadi encer. Hasil akhirnya, pekat atau encer, diputuskan di duktus pengumpul oleh ada tidaknya ADH.

Urea ikut membantu memekatkan urin dengan bersirkulasi di medula. Orang yang sangat kurang makan protein karena itu kurang mampu memekatkan urin.

```visual
{"id": "diuretik", "jenis": "zona", "judul": "Diuretik dan kalium", "zona": [{"t": "Membuang kalium", "sub": "kuat sampai sedang", "nada": "bad", "butir": ["furosemid, tiazid"]}, {"t": "Menghemat kalium", "sub": "di duktus pengumpul", "nada": "good", "butir": ["amilorid, spironolakton"]}, {"t": "Osmotik", "sub": "menahan air di tubulus", "nada": "info", "butir": ["manitol"]}]}
```

Manitol bekerja dengan cara lain: ia disaring tetapi tidak diambil kembali, sehingga menahan air di dalam tubulus. Glukosa yang berlebih pada diabetes berperilaku serupa, dan itu menjelaskan haus serta sering kencing pada gula darah yang tidak terkendali. Pemakai diuretik perlu dipantau elektrolit, fungsi ginjal, dan tekanan darahnya, terutama pada minggu pertama dan ketika sedang sakit disertai muntah atau diare.

Banyak obat dibuang lewat ginjal, baik dengan disaring maupun disekresi. Dua obat yang memakai pengangkut sekresi yang sama dapat saling menghambat pengeluarannya sehingga salah satunya bertahan lebih lama. Sebaliknya, mengubah keasaman urin mengubah proporsi obat asam atau basa lemah yang bermuatan, sehingga memengaruhi berapa banyak yang diserap kembali.

## Asam basa

pH darah arteri dijaga antara 7,35 dan 7,45. Tiga lapis pertahanan bekerja dengan kecepatan berbeda: **penyangga** kimia dalam detik, paru dalam menit, ginjal dalam jam sampai hari.

Penyangga utama adalah pasangan bikarbonat dan karbon dioksida: CO2 bersama air membentuk asam karbonat yang terurai menjadi H+ dan bikarbonat. Paru mengatur CO2, ginjal mengatur bikarbonat, sehingga kedua sisi dapat dikendalikan terpisah.

```visual
{"id": "ph", "jenis": "kalkulator", "judul": "Kalkulator Henderson-Hasselbalch", "input": [{"k": "h", "l": "Bikarbonat", "v": 24, "u": "mEq/L"}, {"k": "c", "l": "PaCO2", "v": 40, "u": "mmHg"}], "langkah": [], "hasil": {"l": "pH", "f": "6.1+log(h/(0.03*c))/log(10)", "u": "", "catatan": "Rasio bikarbonat terhadap CO2 menentukan pH."}, "contoh": [{"nama": "asidosis metabolik", "nilai": {"h": 12, "c": 26}}]}
```

Ginjal menyerap kembali bikarbonat yang tersaring, membuat bikarbonat baru, dan membuang H+ bersama penyangga urin seperti fosfat dan amonia.

```visual
{"id": "gangguan", "jenis": "banding", "judul": "Empat gangguan asam basa primer", "baris": ["pH", "Perubahan awal", "Kompensasi"], "panel": [{"judul": "Asidosis metabolik", "nilai": ["turun", "HCO3 turun", "napas cepat"], "nada": "bad"}, {"judul": "Alkalosis metabolik", "nilai": ["naik", "HCO3 naik", "napas lambat"], "nada": "info"}, {"judul": "Asidosis respiratorik", "nilai": ["turun", "PCO2 naik", "ginjal tahan HCO3"], "nada": "warn"}, {"judul": "Alkalosis respiratorik", "nilai": ["naik", "PCO2 turun", "ginjal buang HCO3"], "nada": "good"}]}
```

Pada gangguan metabolik paru yang mengimbangi; pada gangguan respiratorik ginjal yang mengimbangi. Kompensasi mengarahkan pH kembali mendekati normal tetapi umumnya tidak sampai melewatinya. Bila PCO2 atau bikarbonat tidak sesuai perkiraan, curigai ada dua gangguan sekaligus.

```visual
{"id": "bacagas", "jenis": "pohon", "judul": "Algoritma: membaca gas darah", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "pH bagaimana?", "opsi": [{"t": "Di bawah 7,35", "ke": "b"}, {"t": "Di atas 7,45", "ke": "c"}]}, "b": {"tanya": "Yang searah dengan asam?", "opsi": [{"t": "HCO3 rendah", "ke": "m"}, {"t": "PCO2 tinggi", "ke": "r"}]}, "c": {"tanya": "Yang searah dengan basa?", "opsi": [{"t": "HCO3 tinggi", "ke": "am"}, {"t": "PCO2 rendah", "ke": "ar"}]}, "m": {"hasil": "Asidosis metabolik", "alasan": "Periksa selisih anion dan kompensasi napas.", "nada": "bad"}, "r": {"hasil": "Asidosis respiratorik", "alasan": "Ventilasi kurang.", "nada": "warn"}, "am": {"hasil": "Alkalosis metabolik", "alasan": "Misalnya muntah atau diuretik.", "nada": "info"}, "ar": {"hasil": "Alkalosis respiratorik", "alasan": "Napas berlebih.", "nada": "good"}}}
```

Pada asidosis metabolik, selisih anion, yaitu natrium dikurangi klorida dan bikarbonat, membantu mencari sebab. Selisih yang melebar menunjukkan ada asam tambahan, misalnya keton atau laktat. Selisih normal sering berasal dari kehilangan bikarbonat lewat diare atau gangguan tubulus.

> [!warning] Kompensasi bukan koreksi
> Kompensasi mengurangi perubahan pH, tetapi penyebabnya tetap harus diatasi.

```visual
{"id": "pasang", "jenis": "pasangan", "judul": "Pasangkan", "pasangan": [{"a": "Renin", "b": "sel jukstaglomerular"}, {"a": "Podosit", "b": "celah filtrasi"}, {"a": "Vasa recta", "b": "mempertahankan gradien medula"}, {"a": "Makula densa", "b": "merasakan NaCl"}, {"a": "Sel interkalatus", "b": "membuang H+"}, {"a": "Eritropoietin", "b": "merangsang sel darah merah"}]}
```

Cara membaca yang tertib mengurangi kekeliruan. Lihat pH dahulu, tentukan komponen mana yang arahnya sesuai, lalu periksa apakah komponen lain berubah sebagai kompensasi. Untuk asidosis metabolik, perkiraan PCO2 adalah satu setengah kali bikarbonat ditambah delapan, dengan rentang sekitar dua. PCO2 yang jauh di atas perkiraan berarti ada gangguan napas tambahan yang perlu segera ditangani.

Gejala gangguan asam basa sering tertutup oleh penyakit penyebabnya. Napas dalam dan cepat, penurunan kesadaran, kelemahan otot, atau kesemutan adalah petunjuk yang membuat kita meminta pemeriksaan gas darah dan elektrolit bersama.

Perubahan asam basa juga memengaruhi ion lain. Saat darah menjadi basa, lebih banyak kalsium terikat albumin sehingga kalsium bebas turun dan dapat timbul kesemutan walaupun kalsium total tampak normal. Keterkaitan seperti ini mengingatkan bahwa hasil laboratorium sebaiknya dibaca bersama, bukan satu per satu.

## Penerapan: kembali ke Pak Darto

Muntah membuang asam klorida lambung sehingga bikarbonat darah naik. Kehilangan cairan mengaktifkan renin, angiotensin, dan aldosteron. Ginjal mengejar natrium dan air, dan sebagai gantinya membuang kalium serta ion hidrogen. Kekurangan klorida membuat bikarbonat sulit dibuang. Itulah sebabnya alkalosis bertahan, dan urin bahkan dapat menjadi asam.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: Pak Darto, muntah dan lemas", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Muntah tiga hari, pH 7,52, HCO3 34, PCO2 47, K+ 2,9. Gangguan utamanya?", "opsi": [{"t": "Alkalosis metabolik", "ke": "b"}, {"t": "Asidosis respiratorik", "ke": "x1"}, {"t": "Alkalosis respiratorik", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "pH tinggi bukan asidosis.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Pada alkalosis napas PCO2 rendah.", "nada": "bad"}, "b": {"tanya": "Mengapa PCO2 sedikit naik?", "opsi": [{"t": "Kompensasi: napas diperlambat", "ke": "c"}, {"t": "Paru rusak", "ke": "x3"}, {"t": "Muntah mengandung CO2", "ke": "x4"}]}, "x3": {"hasil": "Keliru", "alasan": "Perubahan itu sejalan dengan kompensasi.", "nada": "bad"}, "x4": {"hasil": "Keliru", "alasan": "Muntah membuang asam lambung.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Ganti cairan bergaram dan kalium agar ginjal dapat membuang bikarbonat.", "nada": "good"}}}
```

Dengan memberikan cairan yang mengandung natrium klorida serta mengganti kalium, volume pulih, dorongan aldosteron mereda, dan ginjal mendapat klorida untuk membuang bikarbonat berlebih. Penyebab muntahnya tetap harus dicari.

Sesudah volume membaik, pemeriksaan diulang untuk memastikan kalium, klorida, dan pH bergerak ke arah normal. Bila tidak, dipikirkan sebab lain seperti pemakaian diuretik, kelebihan hormon adrenal, atau sumbatan di keluaran lambung yang membuat muntah terus berlanjut.

## Sudut Dokter

Dokter menilai status volume dari tekanan darah saat berbaring dan berdiri, nadi, mukosa, dan jumlah urin, lalu memeriksa elektrolit, fungsi ginjal, serta rekaman jantung karena kalium rendah memudahkan gangguan irama.

Ia juga memastikan jumlah cairan yang diberikan sesuai dengan kemampuan jantung dan ginjal pasien. Pada orang tua, pemberian cepat dalam jumlah banyak dapat membanjiri paru, sehingga pernapasan, bunyi paru, dan saturasi diperiksa berulang selama terapi berjalan. Jumlah urin yang kembali bertambah menjadi salah satu tanda bahwa ginjal sudah cukup terisi.

## Sudut Apoteker

Apoteker meninjau obat yang memengaruhi ginjal dan kalium, seperti diuretik, obat antiradang, dan penghambat ACE, menghitung penyesuaian dosis obat yang dibuang lewat ginjal, serta mengingatkan kecepatan pemberian kalium intravena yang aman sesuai protokol.

## Pola kasus high-yield {highyield}

- Air total 60%: dua pertiga intrasel.
- Saline isotonik tinggal di ekstrasel.
- Saringan: endotel, membran basal, podosit.
- LFG sekitar 125 mL per menit.
- Proksimal mengambil dua pertiga filtrat.
- Henle naik tidak meloloskan air.
- Metabolik dikompensasi paru, respiratorik dikompensasi ginjal.
- Muntah: alkalosis, hipokalemia, hipokloremia.

## Flashcard {kartu}

- [cairan tubuh] Apa persentase air pada pria dewasa? :: Sekitar 60%
- [cairan tubuh] Apa kation utama cairan di luar sel? :: Natrium
- [cairan tubuh] Apa kation utama cairan di dalam sel? :: Kalium
- [cairan tubuh] Apa bagian terbesar dari air tubuh? :: Cairan intrasel
- [cairan tubuh] Apa yang terjadi sel dalam larutan hipotonik? :: Membengkak
- [cairan tubuh] Apa pompa penjaga beda ion sel? :: Pompa Na+/K+
- [cairan tubuh] Apa protein penahan cairan dalam pembuluh? :: Albumin
- [cairan tubuh] Apa hormon pengatur air saat haus? :: ADH (vasopresin)
- [anatomi ginjal dan nefron] Apa unit fungsional terkecil pada ginjal? :: Nefron
- [anatomi ginjal dan nefron] Apa letak ginjal terhadap selaput perut? :: Retroperitoneal
- [anatomi ginjal dan nefron] Apa sel yang merasakan garam tubulus? :: Makula densa
- [anatomi ginjal dan nefron] Apa sel penghasil renin pada ginjal? :: Sel jukstaglomerular
- [anatomi ginjal dan nefron] Apa jumlah tempat sempit alami ureter? :: Tiga tempat
- [anatomi ginjal dan nefron] Apa otot pengosong utama kandung kemih? :: Otot detrusor
- [anatomi ginjal dan nefron] Apa nefron penting untuk memekatkan urin? :: Nefron jukstamedular
- [anatomi ginjal dan nefron] Apa pembuluh yang keluar dari glomerulus? :: Arteriol eferen
- [filtrasi] Apa lapisan saringan bermuatan negatif glomerulus? :: Membran basal
- [filtrasi] Apa sel berkaki pembentuk celah filtrasi? :: Podosit
- [filtrasi] Apa nilai normal laju filtrasi dewasa? :: 125 mL per menit
- [filtrasi] Apa gaya utama pendorong proses filtrasi? :: Tekanan hidrostatik kapiler
- [filtrasi] Apa zat acuan baku mengukur filtrasi? :: Inulin
- [filtrasi] Apa zat klinis penaksir fungsi ginjal? :: Kreatinin
- [filtrasi] Apa rumus untuk menghitung klirens zat? :: UV dibagi P
- [filtrasi] Apa efek menyempitnya arteriol aferen ginjal? :: Filtrasi turun
- [reabsorpsi dan sekresi] Apa segmen penyerap dua pertiga filtrat? :: Tubulus proksimal
- [reabsorpsi dan sekresi] Apa segmen Henle yang kedap air? :: Lengkung naik
- [reabsorpsi dan sekresi] Apa pengangkut sasaran obat furosemid ginjal? :: NKCC2
- [reabsorpsi dan sekresi] Apa pengangkut sasaran diuretik golongan tiazid? :: Kotransporter NCC
- [reabsorpsi dan sekresi] Apa hormon pembuang kalium di duktus? :: Aldosteron
- [reabsorpsi dan sekresi] Apa saluran air yang dipasang ADH? :: Aquaporin-2
- [reabsorpsi dan sekresi] Apa ambang ginjal glukosa secara pendekatan? :: Sekitar 200 mg/dL
- [reabsorpsi dan sekresi] Apa sel duktus pembuang ion hidrogen? :: Sel interkalatus
- [asam basa] Apa rentang normal pH darah arteri? :: 7,35 sampai 7,45
- [asam basa] Apa penyangga utama cairan luar sel? :: Bikarbonat
- [asam basa] Apa organ pengatur komponen karbon dioksida? :: Organ paru
- [asam basa] Apa organ pengatur komponen bikarbonat darah? :: Ginjal
- [asam basa] Apa kompensasi tubuh pada asidosis metabolik? :: Napas cepat dalam
- [asam basa] Apa gangguan akibat muntah berulang lama? :: Alkalosis metabolik
- [asam basa] Apa rumus selisih anion serum darah? :: Na dikurangi Cl, HCO3
- [asam basa] Apa gangguan bila karbon dioksida tertahan? :: Asidosis respiratorik
