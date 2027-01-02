<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan rantai infeksi dan cara memutusnya.
- Menjelaskan mekanisme demam dan membedakannya dari hipertermia.
- Mengenali sepsis dan syok septik.
- Menjelaskan perjalanan tuberkulosis laten dan aktif.
- Menjelaskan cara virus berkembang biak dan menimbulkan penyakit.

## Kasus pembuka

Seorang lelaki berusia tujuh puluh tahun dengan diabetes demam dan batuk selama tiga hari. Pagi ini ia tidak mengenali anaknya sendiri, napasnya cepat, dua puluh delapan kali per menit, dan tekanan darahnya sembilan puluh per lima puluh lima. Keluarga memberinya obat penurun panas dan menunggu demamnya turun.

Mengapa bingung dan tekanan rendah lebih mengkhawatirkan daripada angka suhunya?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Infeksi", "d": "kuman dan inang", "anak": [{"t": "Rantai", "d": "penularan", "anak": [{"t": "Putus"}]}, {"t": "Demam", "d": "setelan naik", "anak": [{"t": "Pirogen"}]}, {"t": "Sepsis", "d": "respons kacau", "anak": [{"t": "Syok"}]}, {"t": "TB", "d": "bakteri lambat", "anak": [{"t": "Granuloma"}]}, {"t": "Virus", "d": "numpang sel", "anak": [{"t": "Imun"}]}]}}
```

**Infeksi** adalah masuk dan berkembangnya kuman yang merugikan inang. Tidak semua kuman menimbulkan penyakit; banyak bakteri hidup berdampingan di kulit dan usus. Penyakit muncul bergantung pada jumlah dan keganasan kuman, pintu masuk, serta pertahanan inang. Kuman yang biasanya jinak bisa menjadi masalah bila masuk ke tempat yang salah atau imun lemah.

```visual
{"id": "agen", "jenis": "banding", "judul": "Jenis penyebab", "baris": ["Sifat", "Obat"], "panel": [{"judul": "Bakteri", "nilai": ["sel hidup sendiri", "antibiotik"], "nada": "info"}, {"judul": "Virus", "nilai": ["butuh sel inang", "antivirus tertentu"], "nada": "warn"}, {"judul": "Jamur", "nilai": ["sel berdinding lain", "antijamur"], "nada": "good"}, {"judul": "Parasit", "nilai": ["protozoa atau cacing", "antiparasit"], "nada": "bad"}]}
```

Pertahanan tubuh berlapis. Lapisan pertama adalah kulit utuh, lendir, asam lambung, bulu getar saluran napas, aliran urine, dan bakteri baik yang menempati tempat sehingga pendatang sulit menetap. Bila kuman lolos, imun bawaan bergerak dalam hitungan jam lewat sel pemakan dan radang. Lalu imun adaptif membangun antibodi dan sel khusus dalam beberapa hari serta mengingatnya.

Penyakit sering muncul ketika salah satu lapisan rusak: luka bakar, selang yang menembus kulit, obat penekan imun, diabetes yang tidak terkendali, gizi buruk, atau antibiotik yang menghabiskan bakteri baik. Antibiotik berspektrum luas misalnya dapat memberi ruang bagi Clostridioides difficile yang menimbulkan diare berat.

Infeksi juga dibedakan antara kolonisasi, ketika kuman ada tanpa merugikan, dan penyakit aktif. Menemukan bakteri pada sampel tidak selalu berarti harus diobati; yang dinilai adalah gejala, lokasi, dan cara sampel diambil.

```visual
{"id": "lapis", "jenis": "tahap", "judul": "Tiga lapis pertahanan", "tahap": [{"label": "1", "judul": "Sawar", "nada": "good", "butir": ["kulit, lendir, asam"]}, {"label": "2", "judul": "Bawaan", "nada": "warn", "butir": ["fagosit, radang"]}, {"label": "3", "judul": "Adaptif", "nada": "info", "butir": ["antibodi, memori"]}]}
```

Cara berpikir untuk bab ini adalah menimbang tiga hal bersamaan: kumannya apa, masuk lewat mana, dan siapa inangnya. Orang sehat dan orang dengan imun lemah dapat terpapar kuman yang sama dengan akibat sangat berbeda. Penanganan yang baik menyasar kuman, memperkuat inang, dan memutus penularan sekaligus.

Ciri kuman juga menentukan bentuk penyakitnya. Sebagian merusak karena mengeluarkan racun, sebagian karena menyerbu jaringan, sebagian karena memicu radang berlebihan, dan sebagian bersembunyi di dalam sel sehingga sulit dijangkau. Kapsul melindungi beberapa bakteri dari sel pemakan, sedangkan lapisan biofilm pada alat yang ditanam membuat kuman jauh lebih tahan terhadap antibiotik daripada saat hidup bebas.

Membayangkan infeksi sebagai pertemuan tiga pihak membantu menghindari kesimpulan yang tergesa. Kuman yang sama dapat lewat tanpa bekas pada satu orang dan membuat orang lain dirawat. Karena itu riwayat penyakit, umur, obat yang diminum, status gizi, vaksinasi, dan tempat tinggal sama pentingnya dengan nama kumannya.

## Rantai infeksi

```visual
{"id": "rantai", "jenis": "skema", "judul": "Rantai infeksi: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"kuman\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sumber</text></g><g data-tip=\"penularan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Jalan</text></g><g data-tip=\"rentan\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Inang</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga mata rantai"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"kuman\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sumber</text></g><g data-tip=\"penularan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Jalan</text></g><g data-tip=\"rentan\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Inang</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "warn", "butir": ["Kuman dan tempat hidup"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"kuman\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sumber</text></g><g data-tip=\"penularan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Jalan</text></g><g data-tip=\"rentan\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Inang</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Cara berpindah"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"kuman\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sumber</text></g><g data-tip=\"penularan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Jalan</text></g><g data-tip=\"rentan\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Inang</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "bad", "butir": ["Siapa yang tertular"]}]}
```

Agar infeksi menular, diperlukan sumber kuman, tempat hidupnya, jalan keluar, cara berpindah, pintu masuk, dan **inang yang rentan**. Memutus satu mata rantai saja sudah mencegah penularan.

```visual
{"id": "jalur", "jenis": "pasangan", "judul": "Cara penularan", "pasangan": [{"a": "Udara (partikel halus)", "b": "tuberkulosis, campak"}, {"a": "Percikan napas", "b": "influenza"}, {"a": "Fekal-oral", "b": "diare, tifoid"}, {"a": "Darah dan seks", "b": "HIV, hepatitis B"}, {"a": "Vektor", "b": "nyamuk: dengue, malaria"}]}
```

```visual
{"id": "putus", "jenis": "alur", "judul": "Memutus rantai", "langkah": [{"t": "Cuci tangan", "d": "tangan jalur utama", "nada": "good"}, {"t": "Masker dan etika batuk", "d": "percikan", "nada": "good"}, {"t": "Air dan makanan bersih", "d": "fekal-oral", "nada": "good"}, {"t": "Vaksin", "d": "inang kebal", "nada": "good"}]}
```

Infeksi yang didapat di fasilitas kesehatan sering dibawa tangan, alat, atau selang yang terpasang. Kateter dan infus dipasang hanya bila perlu dan dilepas secepatnya. **Antibiotik** yang dipakai tanpa indikasi atau dihentikan asal-asalan mendorong munculnya kuman kebal.

> [!warning] Antibiotik bukan untuk pilek
> Sebagian besar pilek dan radang tenggorok ringan disebabkan virus.

Masa inkubasi adalah jarak dari masuknya kuman sampai gejala muncul. Sebagian orang sudah menular sebelum merasa sakit, dan sebagian tidak pernah bergejala namun tetap membawa kuman. Inilah sebabnya kebiasaan bersih perlu dilakukan sepanjang waktu, bukan hanya saat ada orang batuk.

Isolasi disesuaikan dengan cara penularan. Penyakit yang menyebar lewat udara membutuhkan ruang berventilasi baik dan masker khusus, sedangkan yang menyebar lewat kontak membutuhkan sarung tangan dan gaun.

Penularan kepada petugas maupun keluarga juga dipengaruhi lama dan dekatnya kontak. Karena itu pelacakan kontak dan pemeriksaan orang serumah menjadi bagian dari pengendalian penyakit menular tertentu, bukan urusan pasien sendiri saja.

Resistensi terjadi karena kuman yang kebetulan tahan selamat lalu berkembang, dan sifat tahan itu dapat dipindahkan antarkuman. Setiap pemakaian antibiotik yang tidak perlu memberi kesempatan seleksi. Akibatnya infeksi yang dulu mudah diobati menjadi sulit, mahal, dan lebih mematikan, sehingga penghematan antibiotik adalah tanggung jawab bersama antara penulis resep, penjual, dan pemakai.

Pembersihan tangan dilakukan sebelum menyentuh pasien, sebelum tindakan bersih, setelah terkena cairan tubuh, setelah menyentuh pasien, dan setelah menyentuh lingkungan pasien. Cairan berbasis alkohol praktis, tetapi tangan yang tampak kotor dan beberapa kuman tertentu tetap membutuhkan sabun dan air mengalir.

Vaksinasi tidak hanya melindungi penerimanya. Bila cukup banyak orang kebal, kuman sulit menemukan inang baru, sehingga bayi yang belum cukup umur dan orang yang tidak boleh divaksin ikut terlindung. Perlindungan bersama ini melemah bila cakupan turun, dan penyakit yang sudah jarang dapat muncul kembali sebagai wabah.

Wabah dikenali dari jumlah kasus yang melebihi biasanya pada tempat dan waktu tertentu. Mencatat kapan gejala mulai, apa yang dimakan, dan siapa yang terkena membantu menemukan sumber bersama.

## Demam

```visual
{"id": "demam", "jenis": "skema", "judul": "Cara demam terjadi: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"dari kuman/imun\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pirogen</text></g><g data-tip=\"setelan naik\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hipotalamus</text></g><g data-tip=\"menggigil, panas\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tubuh</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga langkah"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"dari kuman/imun\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pirogen</text></g><g data-tip=\"setelan naik\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hipotalamus</text></g><g data-tip=\"menggigil, panas\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tubuh</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "warn", "butir": ["Sinyal radang"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"dari kuman/imun\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pirogen</text></g><g data-tip=\"setelan naik\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hipotalamus</text></g><g data-tip=\"menggigil, panas\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tubuh</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "info", "butir": ["Termostat dinaikkan"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"dari kuman/imun\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pirogen</text></g><g data-tip=\"setelan naik\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hipotalamus</text></g><g data-tip=\"menggigil, panas\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tubuh</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "bad", "butir": ["Menghemat dan membuat panas"]}]}
```

**Demam** adalah kenaikan setelan suhu di hipotalamus akibat zat pirogen. Tubuh lalu merasa kedinginan sampai mencapai suhu baru, sehingga menggigil dan menyempitkan pembuluh kulit. Demam membantu pertahanan, sehingga tujuan obat terutama kenyamanan.

```visual
{"id": "fase", "jenis": "tahap", "judul": "Tiga fase demam", "tahap": [{"label": "1", "judul": "Naik", "nada": "warn", "butir": ["menggigil, dingin"]}, {"label": "2", "judul": "Puncak", "nada": "bad", "butir": ["panas"]}, {"label": "3", "judul": "Turun", "nada": "good", "butir": ["berkeringat"]}]}
```

```visual
{"id": "hiper", "jenis": "banding", "judul": "Demam atau hipertermia", "baris": ["Setelan otak", "Penanganan"], "panel": [{"judul": "Demam", "nilai": ["naik", "obat penurun panas, cari sebab"], "nada": "info"}, {"judul": "Hipertermia", "nilai": ["tetap", "dinginkan aktif"], "nada": "bad"}]}
```

```visual
{"id": "kalk_cairan", "jenis": "kalkulator", "judul": "Tambahan cairan karena demam (perkiraan)", "input": [{"k": "s", "l": "Suhu", "v": 39, "u": "°C"}, {"k": "b", "l": "Kebutuhan dasar", "v": 2000, "u": "mL"}], "langkah": [], "hasil": {"l": "Total", "f": "b+b*(s-37)*12/100", "u": "mL/hari", "catatan": "Perkiraan kasar, sekitar 10-12% per 1 °C."}, "contoh": [{"nama": "tinggi", "nilai": {"s": 40}}]}
```

Demam pada bayi muda, lansia, atau orang dengan imun lemah perlu perhatian lebih. Sebagian lansia justru tidak demam walau infeksi berat, sehingga perubahan perilaku menjadi petunjuk penting.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Demam: perlu segera?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Ada sesak, bingung, atau tensi rendah?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "IGD segera", "alasan": "Curiga sepsis atau berat.", "nada": "bad"}, "c": {"tanya": "Demam lebih dari tiga hari?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Periksa", "alasan": "Cari sebab: dengue, tifoid, dan lain.", "nada": "warn"}, "e": {"hasil": "Pantau", "alasan": "Minum, istirahat, ukur suhu.", "nada": "good"}}}
```

Cara mengukur suhu memengaruhi angkanya, sehingga sebaiknya memakai alat dan tempat ukur yang sama saat memantau. Pola suhu dicatat bersama keluhan lain karena dapat memberi petunjuk, walaupun jarang cukup untuk memastikan penyebab.

Kejang demam dapat terjadi pada anak kecil. Menurunkan suhu memberi kenyamanan, tetapi tidak menjamin mencegahnya. Menyelimuti tebal atau kompres es justru tidak membantu; pakaian tipis, ruang nyaman, dan cukup minum lebih masuk akal.

Parasetamol aman bila sesuai dosis, tetapi banyak obat flu gabungan juga mengandungnya sehingga dosis total mudah terlampaui dan merusak hati. Aspirin tidak diberikan pada anak karena berkaitan dengan sindrom Reye.

Demam yang berlangsung berminggu-minggu tanpa sebab jelas memerlukan penelusuran yang sistematis: perjalanan, pekerjaan, hewan peliharaan, obat yang diminum, riwayat keluarga, dan pemeriksaan berulang. Tidak semua demam berasal dari infeksi; penyakit autoimun, keganasan, dan reaksi obat juga dapat menjadi penyebab, sehingga memberi antibiotik berganti-ganti tanpa diagnosis justru mengaburkan gambaran.

Menggigil hebat mendadak disertai demam tinggi dapat menandakan kuman atau racunnya masuk ke aliran darah, sehingga tidak boleh dianggap biasa. Keluarga juga perlu tahu bahwa angka suhu tidak selalu sebanding dengan beratnya penyakit: anak yang panas tinggi tetapi aktif dan mau minum bisa lebih aman daripada anak bersuhu sedang yang lemas dan sulit dibangunkan.

Suhu tubuh normal berubah sepanjang hari, sedikit lebih rendah pagi hari dan lebih tinggi sore, serta dipengaruhi aktivitas, lingkungan, dan siklus haid. Karena itu satu angka di batas perlu dibaca bersama keadaan orangnya dan cara pengukurannya sebelum disebut demam.

## Sepsis

**Sepsis** adalah gangguan organ yang mengancam jiwa akibat respons tubuh yang tidak teratur terhadap infeksi. Bukan kumannya saja yang merusak, melainkan reaksi tubuh yang berlebihan sekaligus kacau.

```visual
{"id": "sepsis", "jenis": "alur", "judul": "Jalan menuju syok septik", "langkah": [{"t": "Infeksi", "d": "", "nada": "warn"}, {"t": "Respons tubuh tak teratur", "d": "", "nada": "bad"}, {"t": "Pembuluh melebar dan bocor", "d": "", "nada": "bad"}, {"t": "Organ kekurangan oksigen", "d": "", "nada": "bad"}]}
```

```visual
{"id": "tanda", "jenis": "pasangan", "judul": "Tanda waspada sepsis (qSOFA)", "pasangan": [{"a": "Napas", "b": "22 kali per menit atau lebih"}, {"a": "Tekanan sistolik", "b": "100 atau kurang"}, {"a": "Kesadaran", "b": "berubah"}, {"a": "Skor", "b": "dua atau lebih: risiko tinggi"}, {"a": "Tindakan", "b": "evaluasi segera"}]}
```

**Syok septik** terjadi bila tekanan tetap rendah walau diberi cairan sehingga memerlukan obat penaik tekanan, disertai laktat tinggi. Setiap jam keterlambatan antibiotik memperburuk hasil.

```visual
{"id": "bundle", "jenis": "tahap", "judul": "Langkah awal sepsis", "tahap": [{"label": "1", "judul": "Laktat dan kultur", "nada": "info", "butir": ["sebelum antibiotik bila tak menunda"]}, {"label": "2", "judul": "Antibiotik", "nada": "bad", "butir": ["segera"]}, {"label": "3", "judul": "Cairan", "nada": "warn", "butir": ["bila hipotensi"]}, {"label": "4", "judul": "Pantau", "nada": "good", "butir": ["tensi, urine"]}]}
```

```visual
{"id": "kalk_map", "jenis": "kalkulator", "judul": "Tekanan arteri rata-rata", "input": [{"k": "s", "l": "Sistolik", "v": 90, "u": ""}, {"k": "d", "l": "Diastolik", "v": 60, "u": ""}], "langkah": [], "hasil": {"l": "MAP", "f": "(s+2*d)/3", "u": "mmHg", "catatan": "Sasaran lazim sekitar 65 atau lebih pada syok septik."}, "contoh": [{"nama": "rendah", "nilai": {"s": 70, "d": 40}}]}
```

> [!klinis] Demam turun belum berarti aman
> Obat penurun panas dapat menutupi gejala sementara organ terus terganggu.

Pada sepsis, mediator radang membuat pembuluh melebar dan bocor, sehingga volume efektif turun walaupun tubuh tampak bengkak. Pembekuan juga terganggu, dengan bekuan kecil di pembuluh halus yang menghambat aliran. Sel kekurangan oksigen menghasilkan laktat, dan ginjal, paru, hati, serta otak dapat gagal satu per satu.

Sumber yang sering adalah paru, saluran kemih, perut, kulit, dan alat yang terpasang. Bila sumbernya berupa kumpulan nanah atau jaringan mati, antibiotik saja tidak cukup; sumbernya harus dialirkan atau dibuang.

Lansia, bayi, dan orang dengan imun lemah dapat tidak menunjukkan demam atau menunjukkan suhu rendah. Bingung baru, lemas mendadak, atau berhenti makan bisa menjadi tanda pertama.

Pemantauan sesudah tindakan awal menentukan arah. Dokter melihat apakah tekanan naik, kesadaran membaik, urine keluar cukup, dan laktat turun. Cairan diberikan bertahap dengan penilaian ulang, karena terlalu banyak dapat membanjiri paru, terutama pada gangguan jantung atau ginjal.

Bagi yang selamat, sepsis dapat meninggalkan kelemahan otot, gangguan ingatan, lelah panjang, dan cemas. Pemulihan perlu latihan bertahap, gizi cukup, dan penilaian ulang obat yang diberikan selama sakit, termasuk yang seharusnya sudah dihentikan.

## Tuberkulosis

```visual
{"id": "tb", "jenis": "alur", "judul": "Perjalanan tuberkulosis", "langkah": [{"t": "Terhirup", "d": "partikel udara", "nada": "warn"}, {"t": "Ditelan makrofag", "d": "lalu dikurung granuloma", "nada": "info"}, {"t": "Laten", "d": "tanpa gejala", "nada": "good"}, {"t": "Aktif", "d": "bila imun turun", "nada": "bad"}]}
```

**Tuberkulosis** disebabkan *Mycobacterium tuberculosis*, bakteri berdinding lilin yang tumbuh lambat. Ia menular lewat udara. Makrofag menelannya dan bersama limfosit membentuk **granuloma** yang mengurungnya.

```visual
{"id": "laten", "jenis": "banding", "judul": "TB laten dan aktif", "baris": ["Gejala", "Menular"], "panel": [{"judul": "Laten", "nilai": ["tidak ada", "tidak"], "nada": "good"}, {"judul": "Aktif paru", "nilai": ["batuk lama, demam, turun berat", "ya"], "nada": "bad"}]}
```

Gejala TB paru aktif meliputi batuk berdahak dua minggu atau lebih, kadang berdarah, demam ringan, keringat malam, lemas, dan berat turun. Diagnosis memakai pemeriksaan dahak, termasuk tes molekuler cepat, dan foto dada.

Pengobatan memakai beberapa obat sekaligus selama berbulan-bulan, biasanya minimal enam bulan. Berhenti karena merasa sehat adalah penyebab utama kambuh dan kebal obat. Efek samping seperti urine kemerahan karena rifampisin perlu dijelaskan agar tidak menakutkan, sementara mata kabur, kuning, atau kesemutan harus dilaporkan.

Orang dengan HIV jauh lebih mudah mengalami TB aktif, sehingga keduanya saling diperiksa. Diabetes, gizi buruk, merokok, dan obat penekan imun juga menaikkan risiko. TB dapat mengenai organ di luar paru seperti kelenjar, tulang, atau selaput otak.

Pendamping minum obat, pemeriksaan dahak ulang, dan pengawasan efek samping membantu pasien menyelesaikan terapi. Pada kasus kebal obat, regimen berbeda dan diperlukan penanganan khusus. Anak serumah dengan pasien TB perlu diperiksa dan bila sesuai diberi pencegahan.

Pasien TB sering merasa jauh lebih baik setelah beberapa minggu, padahal masih ada bakteri yang lambat mati. Karena itu fase lanjutan sama pentingnya dengan fase awal. Etika batuk, ventilasi, sinar matahari, dan masker membantu mengurangi penularan di rumah, terutama sebelum pengobatan berjalan.

Stigma membuat sebagian orang menyembunyikan batuknya atau berobat diam-diam lalu berhenti. Penjelasan bahwa TB dapat disembuhkan dan pengobatan tersedia akan mendorong mereka bertahan sampai tuntas.

Pada TB laten, pemberian pengobatan pencegahan dipertimbangkan bagi mereka yang berisiko tinggi menjadi aktif, setelah penyakit aktif disingkirkan. Membedakan keduanya penting, karena memberi satu atau dua obat pada penyakit aktif dapat menimbulkan kekebalan obat. Tes kulit atau tes darah imun menunjukkan pernah terpapar, bukan memastikan sakit aktif.

Pencegahan infeksi TB juga mencakup imunisasi BCG pada bayi, yang terutama melindungi dari bentuk berat pada anak, serta perbaikan ventilasi, kepadatan hunian, dan gizi. Penyakit ini erat dengan keadaan sosial, sehingga pengobatan yang berhasil sering membutuhkan dukungan di luar resep.

## Infeksi virus

```visual
{"id": "virus", "jenis": "alur", "judul": "Siklus virus", "langkah": [{"t": "Menempel reseptor", "d": "", "nada": "info"}, {"t": "Masuk dan memakai mesin sel", "d": "", "nada": "warn"}, {"t": "Merakit virus baru", "d": "", "nada": "warn"}, {"t": "Keluar, sel rusak", "d": "", "nada": "bad"}]}
```

**Virus** hanya dapat berkembang di dalam sel. Ia menempel pada reseptor tertentu, sehingga tiap virus cenderung menyerang jaringan tertentu. Kerusakan terjadi karena sel pecah, respons imun, atau perubahan sel jangka panjang.

```visual
{"id": "contoh", "jenis": "pasangan", "judul": "Virus dan sasaran", "pasangan": [{"a": "HIV", "b": "limfosit CD4"}, {"a": "Hepatitis B", "b": "sel hati"}, {"a": "Influenza", "b": "saluran napas"}, {"a": "Dengue", "b": "darah dan pembuluh"}, {"a": "HPV", "b": "kulit dan mukosa"}]}
```

Sebagian virus hilang sendiri, sebagian menetap diam dan kambuh, dan sebagian menjadi infeksi menahun yang dapat merusak organ atau memicu kanker. **Vaksin** melatih imun tanpa harus sakit dan menjadi cara pencegahan paling hemat.

Antibiotik tidak bekerja terhadap virus karena virus tidak mempunyai dinding sel atau ribosom sendiri yang menjadi sasaran. Obat antivirus tersedia untuk sebagian virus, misalnya HIV, hepatitis, herpes, dan influenza, dan umumnya paling berguna bila dimulai dini atau diminum teratur.

Dengue layak diperhatikan khusus: fase kritis sering datang saat demam mulai turun. Nyeri perut hebat, muntah terus, perdarahan, gelisah, atau tangan dingin adalah tanda bahaya yang mengharuskan segera ke rumah sakit.

Infeksi virus sering menimbulkan demam, pegal, dan lelah yang membaik sendiri. Namun infeksi bakteri dapat menumpang sesudahnya, misalnya pneumonia setelah influenza. Demam yang sempat hilang lalu kembali lebih tinggi, atau sesak yang baru muncul, adalah alasan untuk diperiksa ulang.

Hepatitis B dapat menetap seumur hidup, terutama bila tertular saat lahir, lalu pelan-pelan menimbulkan sirosis dan kanker hati. Imunisasi segera setelah lahir memutus jalur itu. HIV yang tidak diobati menghabiskan limfosit CD4 sehingga infeksi oportunistik muncul, sedangkan pengobatan teratur menekan virus sampai tidak terdeteksi dan memungkinkan hidup panjang.

Infeksi virus saluran napas biasanya diobati dengan istirahat, cairan, dan pereda gejala. Menjelaskan perkiraan lama batuk dan tanda yang harus diwaspadai membuat pasien lebih tenang tanpa antibiotik.

Pada akhirnya, pemeriksaan virus dipilih sesuai pertanyaan klinisnya. Tes antigen atau materi genetik mencari virus yang sedang ada, sedangkan antibodi menggambarkan respons imun dan bisa baru muncul beberapa hari kemudian, sehingga waktu pengambilan sampel memengaruhi arti hasilnya.

## Penerapan: kembali ke demam dan bingung

Infeksi paru pada orang dengan diabetes sudah menimbulkan gangguan organ: otak (bingung), paru (napas cepat), dan sirkulasi (tensi rendah). Ini sepsis. Menunggu demam turun membuang waktu.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: demam dan bingung", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Lelaki 70 tahun diabetes, demam, batuk, bingung, napas 28, tensi 90/55. Langkah?", "opsi": [{"t": "Rujuk IGD: kultur, antibiotik cepat, cairan", "ke": "b"}, {"t": "Parasetamol di rumah saja", "ke": "x1"}, {"t": "Antibiotik sisa dari lemari", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Demam turun bisa menipu.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Dosis dan jenis bisa salah.", "nada": "bad"}, "b": {"tanya": "Tensi membaik dengan cairan, kultur menunjukkan kuman peka. Lalu?", "opsi": [{"t": "Sesuaikan antibiotik ke spektrum lebih sempit", "ke": "c"}, {"t": "Tetap antibiotik terluas selamanya", "ke": "x3"}]}, "x3": {"hasil": "Keliru", "alasan": "Memicu resistensi.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Pantau organ, tentukan lama terapi.", "nada": "good"}}}
```

Setelah stabil, ia juga dinilai soal vaksinasi, kendali gula, dan kebiasaan yang membuat infeksi berulang.

Keluarga diajari bahwa kebingungan mendadak pada orang tua yang demam atau tampak sakit adalah alasan datang segera, tanpa menunggu sampai pagi berikutnya.

Ia juga dianjurkan mendapat vaksin influenza dan pneumokokus sesuai rekomendasi, sebab pencegahan pada usia lanjut dengan diabetes jauh lebih ringan daripada merawat sepsis berikutnya.

Sebagai rangkuman, infeksi yang berbahaya sering dikenali dari keadaan orangnya, bukan hanya dari termometer. Napas, kesadaran, tekanan darah, urine, dan kemampuan makan minum memberi tahu apakah tubuh masih mampu mengimbangi atau sudah kewalahan.

## Sudut Dokter

Dokter mencari sumber infeksi, menilai beratnya lewat organ, mengambil sampel yang tepat, memulai terapi masuk akal, lalu mempersempit saat hasil tersedia.

Semua temuan dicatat beserta waktu, sehingga tim berikutnya tahu kapan antibiotik pertama diberikan, berapa cairan yang sudah masuk, dan sampel apa yang sudah diambil sebelum terapi dimulai.

Saat hasil belum tersedia, dokter menuliskan alasan pilihan antibiotik dan menetapkan waktu untuk meninjaunya kembali, agar terapi awal yang luas tidak diteruskan hanya karena kebiasaan.

## Sudut Apoteker

Apoteker memastikan dosis sesuai fungsi ginjal, mengawasi interaksi terutama rifampisin, menegaskan kepatuhan, dan menolak permintaan antibiotik tanpa resep dengan penjelasan.

Konseling yang baik juga mencakup menyimpan antibiotik bukan sebagai persediaan, tidak membaginya kepada orang lain, serta membuang sisa obat dengan cara yang aman.

## Pola kasus high-yield {highyield}

- Bingung, napas cepat, tensi rendah: sepsis.
- Batuk lebih dua minggu: periksa TB.
- Urine merah pada obat TB: rifampisin.
- Demam lansia bisa tidak ada.
- Pilek: tanpa antibiotik.
- Demam dengan tanda bahaya: IGD.

## Flashcard {kartu}

- [rantai infeksi] Apa cara terpenting putus penularan? :: Cuci tangan (kebersihan)
- [rantai infeksi] Apa penular penyakit seperti nyamuk? :: Vektor (serangga)
- [rantai infeksi] Apa jalur diare paling umum? :: Fekal oral (air)
- [rantai infeksi] Apa jalur penularan campak utama? :: Udara (partikel halus)
- [rantai infeksi] Apa akibat antibiotik asal pakai? :: Resistensi (kebal)
- [rantai infeksi] Apa inang dengan imun lemah? :: Inang rentan (risiko)
- [rantai infeksi] Apa infeksi didapat rumah sakit? :: Infeksi nosokomial (HAI)
- [rantai infeksi] Apa organisme tak perlu antibiotik? :: Virus (pilek)
- [demam] Apa pusat pengatur suhu tubuh? :: Hipotalamus (otak)
- [demam] Apa zat pemicu kenaikan suhu? :: Pirogen (sitokin)
- [demam] Apa gejala saat suhu naik? :: Menggigil (kedinginan)
- [demam] Apa gejala saat suhu turun? :: Berkeringat (diaforesis)
- [demam] Apa panas tanpa setelan naik? :: Hipertermia (lingkungan)
- [demam] Apa penurun panas lini utama? :: Parasetamol (antipiretik)
- [demam] Apa kebutuhan cairan saat demam? :: Meningkat (tambah)
- [demam] Apa kelompok demam tak muncul? :: Lansia (sebagian)
- [sepsis] Apa definisi inti sepsis modern? :: Gangguan organ karena infeksi
- [sepsis] Apa napas waspada pada qSOFA? :: 22 per menit
- [sepsis] Apa sistolik waspada pada qSOFA? :: 100 atau kurang
- [sepsis] Apa sasaran MAP syok septik? :: Sekitar 65 mmHg
- [sepsis] Apa zat naik saat hipoksia? :: Laktat (asam laktat)
- [sepsis] Apa obat penaik tekanan utama? :: Norepinefrin (vasopresor)
- [sepsis] Apa sampel sebelum antibiotik diberikan? :: Kultur darah (biakan)
- [sepsis] Apa yang tak boleh ditunda? :: Antibiotik (segera)
- [tuberkulosis] Apa bakteri penyebab penyakit TB? :: Mycobacterium tuberculosis (MTB)
- [tuberkulosis] Apa gumpalan sel pengurung kuman? :: Granuloma (tuberkel)
- [tuberkulosis] Apa infeksi TB tanpa gejala? :: TB laten (diam)
- [tuberkulosis] Apa lama batuk curiga TB? :: Dua minggu lebih
- [tuberkulosis] Apa lama minimal obat TB? :: Enam bulan (bulan)
- [tuberkulosis] Apa obat membuat urine merah? :: Rifampisin (R)
- [tuberkulosis] Apa gejala mata etambutol bahaya? :: Penglihatan kabur (warna)
- [tuberkulosis] Apa jalur penularan penyakit TB? :: Udara (batuk)
- [infeksi virus] Apa syarat virus berkembang biak? :: Sel inang hidup
- [infeksi virus] Apa sel sasaran utama HIV? :: Limfosit CD4 (T)
- [infeksi virus] Apa virus menyerang sel hati? :: Hepatitis B (HBV)
- [infeksi virus] Apa pencegahan virus paling efektif? :: Vaksin (imunisasi)
- [infeksi virus] Apa reseptor menentukan virus apa? :: Jaringan sasaran (tropisme)
- [infeksi virus] Apa virus penular lewat nyamuk? :: Dengue (DBD)
- [infeksi virus] Apa virus pemicu kanker serviks? :: HPV (papiloma)
- [infeksi virus] Apa virus diam lalu kambuh? :: Herpes (laten)
