<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan tujuan uji praklinik.
- Membedakan uji akut dan uji berulang.
- Memahami dasar uji genotoksisitas.
- Menjelaskan uji reproduksi dan karsinogenisitas.
- Menerapkan prinsip etika dan mutu data.

## Kasus pembuka

Dalam sebuah studi toksisitas berulang, seorang peneliti muda mendapati beberapa berat badan hewan pada hari keempat belas tidak tercatat. Karena laporan harus segera selesai, ia berniat mengisinya dengan angka perkiraan dari hari sebelum dan sesudahnya.

Apa yang salah dengan rencana itu, dan bagaimana seharusnya ia bertindak?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Uji praklinik", "d": "aman sebelum manusia", "anak": [{"t": "Akut", "d": "sekali", "anak": [{"t": "LD"}]}, {"t": "Berulang", "d": "organ", "anak": [{"t": "NOAEL"}]}, {"t": "Genetik", "d": "DNA", "anak": [{"t": "Ames"}]}, {"t": "Repro, kanker", "d": "jangka panjang", "anak": [{"t": "Janin"}]}, {"t": "Etika", "d": "mutu", "anak": [{"t": "GLP"}]}]}}
```

Sebelum suatu calon obat, bahan tambahan, atau bahan kimia baru boleh bersentuhan dengan manusia dalam jumlah berarti, keamanannya diuji lebih dahulu. Uji itu disebut **praklinik** karena dilakukan sebelum atau mendampingi uji pada manusia.

Tujuannya bukan membuktikan bahwa zat aman mutlak, karena itu tidak mungkin. Tujuannya menemukan organ sasaran, hubungan dosis dengan efek, apakah kerusakan dapat pulih, dan jarak antara dosis yang berguna dengan dosis yang merugikan.

```visual
{"id": "tahap_s", "jenis": "skema", "judul": "Dari laboratorium ke manusia: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"uji in vitro\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sel dan bakteri</text></g><g data-tip=\"uji in vivo\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hewan</text></g><g data-tip=\"uji klinik\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Manusia</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga tingkat"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"uji in vitro\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sel dan bakteri</text></g><g data-tip=\"uji in vivo\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hewan</text></g><g data-tip=\"uji klinik\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Manusia</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Skrining"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"uji in vitro\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sel dan bakteri</text></g><g data-tip=\"uji in vivo\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hewan</text></g><g data-tip=\"uji klinik\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Manusia</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Tubuh utuh"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"uji in vitro\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sel dan bakteri</text></g><g data-tip=\"uji in vivo\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hewan</text></g><g data-tip=\"uji klinik\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Manusia</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Bertahap"]}]}
```

```visual
{"id": "jenis", "jenis": "banding", "judul": "In vitro dan in vivo", "baris": ["Sifat"], "panel": [{"judul": "In vitro", "nilai": ["sel atau jaringan, cepat"], "nada": "good"}, {"judul": "In vivo", "nilai": ["hewan utuh, kompleks"], "nada": "warn"}, {"judul": "In silico", "nilai": ["model komputer"], "nada": "info"}]}
```

Uji **in vitro** memakai sel, jaringan, atau bakteri; cepat dan hemat, tetapi tidak menggambarkan seluruh tubuh. Uji **in vivo** memakai hewan utuh sehingga penyerapan, metabolisme, dan interaksi organ ikut terlihat. Model komputer membantu memperkirakan bahaya sejak awal.

Bab ini penting bagi farmasi karena hampir semua informasi keamanan pada brosur obat baru berawal dari sini. Kalimat seperti belum diketahui keamanannya pada kehamilan atau hindari pada gangguan hati berat sering berasal dari temuan praklinik ditambah keterbatasan data pada manusia.

Uji praklinik memiliki batas yang jelas. Hewan tidak sama dengan manusia dalam metabolisme, umur, dan kepekaan. Jumlah hewan terbatas sehingga efek yang jarang mudah terlewat. Gejala yang bersifat subjektif, seperti sakit kepala atau mual ringan, sulit dikenali pada hewan. Karena itu uji pada manusia dan pengawasan setelah obat beredar tetap diperlukan.

Pemilihan spesies mempertimbangkan kemiripan metabolisme dan sasaran obat. Biasanya dipakai satu hewan pengerat dan satu bukan pengerat untuk toksisitas berulang. Bila obat berupa protein yang hanya mengenali sasaran pada manusia atau primata, pilihan hewan menjadi jauh lebih sempit.

Cara membaca hasil praklinik sama seperti membaca bukti lain. Tanyakan pada model apa temuan diperoleh, pada paparan berapa, apakah bergantung dosis, apakah pulih, dan apakah mekanismenya mungkin terjadi pada manusia. Temuan berat pada paparan yang jauh di atas perkiraan pemakaian dinilai berbeda dari temuan ringan yang muncul dekat dosis terapi.

Bahan yang diuji harus sama mutunya dengan yang akan dipakai, termasuk cemaran utamanya. Cemaran yang berbeda antara bets uji dan bets produksi dapat membuat data keamanan tidak lagi mewakili produk yang sampai ke pasien.

Kondisi pemeliharaan hewan, seperti suhu, pakan, siklus terang gelap, dan kepadatan kandang, memengaruhi hasil. Pengacakan dan penilaian tanpa mengetahui kelompok dosis membantu mengurangi bias pada pengamat.

Bayangkan uji praklinik sebagai penyaringan berlapis. Lapisan pertama menyingkirkan calon yang jelas berbahaya dengan cara cepat dan murah. Lapisan berikutnya mempelajari yang lolos dengan lebih teliti. Makin dekat ke manusia, makin ketat pertanyaannya dan makin besar biayanya. Sebagian besar calon obat gugur di sepanjang jalan, dan itu memang tujuan penyaringan.

Penyaringan berlapis itu juga menghemat hewan dan melindungi relawan. Calon yang gugur lebih awal tidak perlu melalui studi panjang, dan manusia tidak pernah terpapar bahan yang sudah menunjukkan bahaya berat.

## Uji akut

```visual
{"id": "waktu_s", "jenis": "skema", "judul": "Lama pemberian dan tujuan: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"efek akut\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dosis tunggal</text></g><g data-tip=\"organ sasaran\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dosis berulang</text></g><g data-tip=\"karsinogenisitas\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Seumur hidup</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga lama"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"efek akut\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dosis tunggal</text></g><g data-tip=\"organ sasaran\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dosis berulang</text></g><g data-tip=\"karsinogenisitas\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Seumur hidup</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Akut"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"efek akut\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dosis tunggal</text></g><g data-tip=\"organ sasaran\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dosis berulang</text></g><g data-tip=\"karsinogenisitas\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Seumur hidup</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Berulang"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"efek akut\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dosis tunggal</text></g><g data-tip=\"organ sasaran\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dosis berulang</text></g><g data-tip=\"karsinogenisitas\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Seumur hidup</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "bad", "butir": ["Panjang"]}]}
```

**Uji toksisitas akut** menilai efek setelah satu kali pemberian atau beberapa pemberian dalam sehari, lalu hewan diamati sekitar dua minggu. Hasilnya memberi gambaran tingkat bahaya dan membantu memilih dosis uji berikutnya.

```visual
{"id": "akut", "jenis": "pasangan", "judul": "Yang diamati pada uji akut", "pasangan": [{"a": "Kematian", "b": "jumlah dan waktu"}, {"a": "Gejala", "b": "perilaku dan fungsi"}, {"a": "Berat badan", "b": "tanda kesehatan umum"}, {"a": "Nekropsi", "b": "periksa organ"}, {"a": "Pemulihan", "b": "apakah efek hilang"}]}
```

```visual
{"id": "metode", "jenis": "banding", "judul": "Rancangan uji akut", "baris": ["Ciri"], "panel": [{"judul": "LD50 klasik", "nilai": ["banyak hewan"], "nada": "bad"}, {"judul": "Dosis tetap", "nilai": ["fokus tanda toksik"], "nada": "good"}, {"judul": "Naik-turun", "nilai": ["hewan sedikit"], "nada": "good"}]}
```

Dahulu angka **LD50** dicari dengan banyak hewan. Rancangan yang lebih baru seperti dosis tetap atau metode naik-turun memberi informasi yang cukup dengan hewan jauh lebih sedikit dan menekankan tanda toksik, bukan kematian semata.

Pengamatan mencakup perilaku, napas, gerak, asupan makan, berat badan, dan waktu munculnya gejala. Hewan yang mati maupun yang bertahan diperiksa organnya.

```visual
{"id": "kalk_bw", "jenis": "kalkulator", "judul": "Dosis kelompok hewan", "input": [{"k": "d", "l": "Dosis per kg", "v": 100, "u": "mg/kg"}, {"k": "b", "l": "Berat hewan", "v": 200, "u": "gram"}], "langkah": [], "hasil": {"l": "Per ekor", "f": "d*b/1000", "u": "mg", "catatan": "Gram diubah ke kg."}, "contoh": [{"nama": "lain", "nilai": {"d": 500, "b": 20}}]}
```

Rute pemberian dipilih semirip mungkin dengan rute pada manusia, sebab toksisitas zat yang ditelan dapat berbeda dari yang dioleskan atau disuntikkan. Pelarut yang dipakai juga harus tidak berbahaya agar tidak mengacaukan hasil.

Hasil uji akut tidak boleh dibaca sebagai batas aman untuk pemakaian berulang. Suatu zat dapat memiliki toksisitas akut rendah tetapi merusak organ bila diberikan terus-menerus, atau sebaliknya. Keduanya menjawab pertanyaan yang berbeda.

Setelah uji, zat dikelompokkan menurut tingkat bahaya untuk keperluan pelabelan bahan kimia. Pengelompokan itu membantu pengguna mengetahui kewaspadaan yang diperlukan saat menyimpan dan menangani bahan.

Tanda toksik sering muncul sebelum kematian, seperti lesu, bulu berdiri, napas tidak teratur, gemetar, atau berkurangnya gerak. Mencatat waktu mulai dan hilangnya tanda itu memberi informasi tentang kecepatan serapan dan pembuangan yang berguna untuk memperkirakan bahaya pada manusia.

Penetapan dosis uji akut dimulai dengan kelompok kecil pada dosis tunggal, lalu dosis berikutnya dipilih berdasarkan apa yang terlihat. Cara bertahap ini menghindari pemberian dosis besar kepada banyak hewan sekaligus dan sejalan dengan prinsip pengurangan penderitaan.

Zat yang pada dosis sangat tinggi pun tidak menimbulkan tanda toksik tidak perlu diuji terus menerus ke dosis yang tidak masuk akal. Pedoman menetapkan batas atas, sehingga hewan tidak dipaksa menerima jumlah yang mustahil dialami manusia.

Data akut juga dipakai untuk penanganan kecelakaan di laboratorium dan tempat produksi, misalnya menentukan alat pelindung dan langkah pertolongan bila bahan tertumpah atau terhirup.

## Uji berulang

**Uji toksisitas berulang** memberikan zat setiap hari selama waktu tertentu, misalnya beberapa minggu sampai beberapa bulan, disesuaikan dengan lama pemakaian yang direncanakan pada manusia.

```visual
{"id": "dosis", "jenis": "alur", "judul": "Memilih dosis pada uji berulang", "langkah": [{"t": "Dosis rendah", "d": "mendekati efek", "nada": "good"}, {"t": "Dosis sedang", "d": "bertingkat", "nada": "info"}, {"t": "Dosis tinggi", "d": "memunculkan toksik", "nada": "warn"}, {"t": "Kontrol", "d": "pembanding", "nada": "info"}]}
```

Dosis disusun bertingkat dengan satu kelompok kontrol. Dosis tertinggi dimaksudkan memunculkan efek toksik agar organ sasaran diketahui, sedangkan dosis terendah diharapkan mendekati dosis tanpa efek merugikan.

```visual
{"id": "ulang", "jenis": "pasangan", "judul": "Pemeriksaan uji berulang", "pasangan": [{"a": "Hematologi", "b": "sel darah"}, {"a": "Kimia darah", "b": "hati dan ginjal"}, {"a": "Histopatologi", "b": "jaringan diiris"}, {"a": "Kelompok kontrol", "b": "pembanding tanpa zat"}, {"a": "Kelompok pemulihan", "b": "efek reversibel"}]}
```

Di akhir studi dilakukan pemeriksaan darah, kimia, urin, penimbangan organ, dan pemeriksaan jaringan di bawah mikroskop. Kelompok pemulihan diamati setelah pemberian dihentikan untuk menilai apakah perubahan dapat kembali.

Temuan dinilai merugikan atau tidak dengan melihat besar perubahan, hubungan dengan dosis, dukungan temuan jaringan, dan rentang nilai normal hewan tersebut. Perubahan yang bermakna secara statistik belum tentu bermakna secara biologis, dan sebaliknya.

Dari studi inilah NOAEL ditetapkan dan menjadi dasar perhitungan dosis awal yang hati-hati pada manusia.

```visual
{"id": "kalk_mk", "jenis": "kalkulator", "judul": "Dosis awal dari NOAEL", "input": [{"k": "n", "l": "NOAEL setara manusia", "v": 50, "u": "mg"}, {"k": "f", "l": "Faktor aman", "v": 10, "u": ""}], "langkah": [], "hasil": {"l": "Dosis awal", "f": "n/f", "u": "mg", "catatan": "Dibagi faktor aman."}, "contoh": [{"nama": "lain", "nilai": {"n": 100, "f": 10}}]}
```

Selain dosis, lama studi dipilih agar sepadan dengan rencana pemakaian. Obat yang dipakai beberapa hari tidak memerlukan studi sepanjang obat yang diminum seumur hidup. Untuk pemakaian jangka panjang, studi diperpanjang agar efek yang muncul lambat bisa tertangkap.

Selain toksisitas, kadar obat dalam darah hewan diukur pada studi berulang. Pengukuran ini menunjukkan paparan yang sebenarnya, sehingga perbandingan dengan manusia bisa dilakukan berdasarkan paparan, bukan hanya berdasarkan dosis per kilogram.

```visual
{"id": "lapor", "jenis": "banding", "judul": "Jenis temuan dan sikap", "baris": ["Tindakan"], "panel": [{"judul": "Reversibel ringan", "nilai": ["pantau dan catat"], "nada": "good"}, {"judul": "Menetap", "nilai": ["nilai ulang dosis"], "nada": "warn"}, {"judul": "Berat", "nilai": ["hentikan atau ubah"], "nada": "bad"}]}
```

Perbedaan jenis kelamin juga diperiksa, karena hewan jantan dan betina kadang memetabolisme zat dengan kecepatan berbeda. Bila salah satu jauh lebih peka, temuan itu dijelaskan dalam laporan dan dipertimbangkan pada perhitungan keamanan.

Berat organ dibandingkan dengan berat badan agar perubahan akibat hewan yang kurang makan tidak disalahartikan sebagai kerusakan organ tertentu.

Temuan yang hanya muncul pada satu spesies perlu ditelusuri mekanismenya. Sebagian perubahan pada hewan pengerat berkaitan dengan sifat khas spesies tersebut dan tidak terjadi pada manusia, tetapi kesimpulan itu harus dibuktikan, bukan sekadar diasumsikan demi meloloskan calon obat.

Pemantauan pada manusia diarahkan oleh temuan ini. Bila hati menjadi sasaran pada hewan, enzim hati relawan diperiksa berkala. Bila ginjal, fungsi ginjal dipantau sejak awal.

## Genotoksisitas

```visual
{"id": "genetik", "jenis": "pasangan", "judul": "Uji genotoksisitas", "pasangan": [{"a": "Ames", "b": "mutasi pada bakteri"}, {"a": "Mikronukleus", "b": "kromosom pecah"}, {"a": "Aberasi kromosom", "b": "bentuk kromosom berubah"}, {"a": "Uji komet", "b": "untai DNA putus"}, {"a": "Aktivasi S9", "b": "enzim hati tiruan"}]}
```

**Genotoksisitas** adalah kemampuan zat merusak bahan genetik, berupa mutasi, patahan untai, atau perubahan kromosom. Kerusakan pada sel tubuh berkaitan dengan risiko kanker, sedangkan pada sel reproduksi dapat diwariskan.

Satu uji tidak cukup karena tiap uji mendeteksi jenis kerusakan berbeda. Karena itu dipakai **baterai uji**: mutasi pada bakteri, pemeriksaan pada sel mamalia, dan uji pada hewan.

Banyak zat baru berbahaya setelah diubah enzim hati. Bakteri dan sel dalam tabung tidak punya enzim itu, sehingga ditambahkan fraksi hati yang disebut **S9** untuk meniru metabolisme.

```visual
{"id": "kalk_mi", "jenis": "kalkulator", "judul": "Rasio mikronukleus", "input": [{"k": "m", "l": "Sel bermikronukleus", "v": 30, "u": "sel"}, {"k": "t", "l": "Sel diperiksa", "v": 2000, "u": "sel"}], "langkah": [], "hasil": {"l": "Frekuensi", "f": "m*1000/t", "u": "per 1000", "catatan": "Per seribu sel."}, "contoh": [{"nama": "lain", "nilai": {"m": 10, "t": 2000}}]}
```

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Hasil Ames positif pada zat calon obat. Langkah?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Apakah dikonfirmasi uji pada sel mamalia atau hewan?", "opsi": [{"t": "Belum", "ke": "b"}, {"t": "Sudah", "ke": "c"}]}, "b": {"hasil": "Lakukan uji lanjutan", "alasan": "Satu hasil belum final.", "nada": "warn"}, "c": {"tanya": "Apakah tetap positif dan relevan?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Pertimbangkan menghentikan atau ubah struktur", "alasan": "Risiko DNA serius.", "nada": "bad"}, "e": {"hasil": "Nilai mekanisme dan lanjutkan hati-hati", "alasan": "Catat alasannya.", "nada": "good"}}}
```

Hasil positif pada satu uji tidak otomatis menghentikan pengembangan, tetapi tidak boleh diabaikan. Dilakukan uji lanjutan untuk menilai apakah temuan itu relevan pada tubuh utuh dan pada tingkat paparan yang mungkin terjadi.

Baterai uji genotoksisitas umumnya dilakukan sebelum manusia terpapar berulang. Bila ada tanda bahaya pada struktur kimianya, misalnya gugus yang diketahui reaktif terhadap DNA, model komputer dapat memberi peringatan dini sebelum bahan dibuat dalam jumlah besar.

Hasil negatif tidak membuktikan zat sama sekali tidak bisa menimbulkan kanker, karena sebagian pemicu kanker tidak bekerja dengan merusak DNA secara langsung.

Pada uji pada sel mamalia, kematian sel yang berat dapat menghasilkan patahan semu. Karena itu tingkat kerusakan sel ikut diukur, dan hasil pada konsentrasi yang sangat beracun dibaca dengan hati-hati.

Temuan genotoksik pada bahan tambahan atau cemaran obat diperlakukan serius, karena pasien bisa terpapar bertahun-tahun. Batas asupan yang sangat rendah biasanya ditetapkan untuk cemaran semacam itu.

Rangkaian uji genetik menghasilkan kesimpulan dari keseluruhan bukti, bukan dari satu angka. Kekuatan, pengulangan hasil, hubungan dengan dosis, dan masuk akal tidaknya secara biologis ditimbang bersama.

## Reproduksi dan karsinogenisitas

```visual
{"id": "repro", "jenis": "banding", "judul": "Uji reproduksi", "baris": ["Dinilai"], "panel": [{"judul": "Fertilitas", "nilai": ["kemampuan berketurunan"], "nada": "info"}, {"judul": "Embriofetal", "nilai": ["cacat janin"], "nada": "bad"}, {"judul": "Pra dan pascalahir", "nilai": ["perkembangan anak"], "nada": "warn"}]}
```

Uji reproduksi menilai pengaruh zat terhadap kesuburan, perkembangan janin, serta perkembangan keturunan setelah lahir. Paparan saat organ janin sedang terbentuk dapat menimbulkan **cacat bawaan** walaupun induknya tampak sehat.

Sejarah menunjukkan bahwa kegagalan menguji efek pada janin dapat berakibat tragis, seperti kasus obat mual pada ibu hamil yang menyebabkan cacat anggota gerak. Sejak itu pengujian reproduksi menjadi bagian penting.

```visual
{"id": "kanker", "jenis": "banding", "judul": "Karsinogenisitas", "baris": ["Catatan"], "panel": [{"judul": "Lama", "nilai": ["sebagian besar umur hewan"], "nada": "warn"}, {"judul": "Genotoksik", "nilai": ["merusak DNA"], "nada": "bad"}, {"judul": "Non-genotoksik", "nilai": ["lewat cara lain"], "nada": "info"}]}
```

Uji **karsinogenisitas** berlangsung lama, mencakup sebagian besar umur hewan, sehingga mahal dan hanya diminta bila pemakaian pada manusia diperkirakan panjang atau ada alasan khusus untuk curiga.

Karsinogen genotoksik merusak DNA secara langsung sehingga sering dianggap tidak mempunyai ambang yang pasti aman. Karsinogen non-genotoksik bekerja lewat cara lain, misalnya merangsang pembelahan sel atau gangguan hormon, sehingga ambang mungkin dapat ditetapkan.

Informasi reproduksi memengaruhi keputusan klinis. Perempuan usia subur yang ikut uji klinik sering diminta memakai kontrasepsi selama penelitian bila data keamanan janin belum lengkap. Di apotek, penjelasan tentang kehamilan pada obat baru harus jujur tentang apa yang belum diketahui.

Toksisitas pada air susu dan paparan pada bayi juga perlu dipertimbangkan, sebab sebagian zat keluar lewat air susu dan bayi memiliki kemampuan membuang yang terbatas.

Karena paparan pada masa pembentukan organ paling berpengaruh, banyak obat dianjurkan dihindari pada trimester pertama bila ada pilihan yang lebih aman. Namun menghentikan obat penting secara mendadak juga berbahaya, sehingga keputusan diambil bersama dokter.

Paparan pada ayah juga dapat diperhitungkan, misalnya terhadap mutu sperma. Karena itu beberapa obat memerlukan anjuran bagi pasien laki-laki maupun perempuan yang merencanakan kehamilan.

Semua temuan dirangkum bersama agar pembaca dapat melihat gambaran menyeluruh, bukan potongan yang terpisah tanpa kaitan.

## Etika dan mutu uji

```visual
{"id": "tiga_r", "jenis": "pasangan", "judul": "Prinsip tiga R", "pasangan": [{"a": "Replacement", "b": "ganti dengan cara tanpa hewan"}, {"a": "Reduction", "b": "kurangi jumlah hewan"}, {"a": "Refinement", "b": "kurangi penderitaan"}, {"a": "Komisi etik", "b": "menilai protokol"}, {"a": "Titik akhir manusiawi", "b": "hentikan lebih awal"}]}
```

Pemakaian hewan harus dibenarkan oleh manfaat ilmiah dan dilakukan dengan prinsip **tiga R**. Protokol dinilai komisi etik sebelum dimulai. Hewan yang menderita berat dihentikan dari studi lebih awal sesuai kriteria yang ditetapkan.

```visual
{"id": "mutu", "jenis": "alur", "judul": "Mutu data uji", "langkah": [{"t": "Protokol tertulis", "d": "", "nada": "info"}, {"t": "Praktik laboratorium baik", "d": "", "nada": "good"}, {"t": "Data asli tercatat", "d": "", "nada": "warn"}, {"t": "Laporan dan audit", "d": "", "nada": "info"}]}
```

**Praktik laboratorium yang baik** mengatur organisasi, peralatan, pencatatan, dan penyimpanan agar hasil dapat dipercaya dan ditelusuri. Data dicatat pada saat diamati, tidak boleh dihapus, dan setiap koreksi diberi tanggal, paraf, serta alasan.

Data yang hilang ditulis sebagai hilang. Mengisinya dengan perkiraan lalu menyajikannya seolah diukur adalah pemalsuan, dan keputusan keamanan pada manusia dapat bergantung pada angka itu.

```visual
{"id": "urutan", "jenis": "alur", "judul": "Dari uji ke uji klinik", "langkah": [{"t": "Penapisan awal", "d": "", "nada": "info"}, {"t": "Toksisitas inti", "d": "", "nada": "warn"}, {"t": "Perkiraan dosis awal manusia", "d": "", "nada": "good"}, {"t": "Pemantauan uji klinik", "d": "", "nada": "info"}]}
```

> [!klinis] Data keamanan dan pasien
> Dosis awal pada uji klinik bertumpu pada data praklinik, sehingga mutu data berhubungan langsung dengan keselamatan relawan.

> [!warning] Jangan mengarang data
> Mengisi data hilang dengan tebakan tanpa penjelasan adalah pelanggaran ilmiah.

Integritas data bukan hanya urusan peneliti senior. Siapa pun yang menimbang, mencatat, atau memasukkan angka ikut memikul tanggung jawab. Budaya yang baik membuat orang merasa aman melaporkan kesalahan tanpa takut dipermalukan, sehingga masalah terungkap cepat.

Penyimpanan sampel dan catatan asli memungkinkan pemeriksaan ulang bertahun-tahun kemudian, misalnya ketika muncul pertanyaan baru tentang suatu temuan jaringan.

Pengembangan metode tanpa hewan terus maju, seperti jaringan tiruan, organ dalam cip, dan model komputer. Sebagian sudah diterima untuk menggantikan uji tertentu, misalnya iritasi kulit pada model jaringan, tetapi belum bisa menggantikan seluruh pengamatan pada tubuh utuh.

Regulator dapat memeriksa laboratorium dan menelusuri data mentah. Ketidaksesuaian antara catatan asli dan laporan dapat membuat seluruh studi ditolak, sehingga satu angka rekaan bisa menghapus pekerjaan banyak orang dan menunda obat yang mungkin bermanfaat.

## Penerapan: kembali ke data yang hilang

Peneliti tidak boleh mengisi berat badan dengan perkiraan. Ia mencatat bahwa data tidak diperoleh, beserta alasannya bila diketahui, lalu melapor kepada penanggung jawab studi. Analisis dilakukan dengan cara yang menangani data hilang secara terbuka.

Setelah itu prosedur diperbaiki, misalnya jadwal penimbangan dibuat daftar periksa dan ada orang kedua yang memverifikasi kelengkapan hari itu juga.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: data hilang", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Peneliti mendapati beberapa berat badan hewan tidak dicatat, lalu berniat mengisinya dengan perkiraan. Sikap yang benar?", "opsi": [{"t": "Jangan isi, catat sebagai data hilang dan jelaskan", "ke": "b"}, {"t": "Isi dengan rata-rata agar rapi", "ke": "x1"}]}, "x1": {"hasil": "Pelanggaran", "alasan": "Itu memalsukan data.", "nada": "bad"}, "b": {"tanya": "Langkah berikutnya?", "opsi": [{"t": "Laporkan ke penanggung jawab studi dan perbaiki prosedur", "ke": "c"}, {"t": "Diam saja", "ke": "x2"}]}, "x2": {"hasil": "Berbahaya", "alasan": "Kesalahan akan berulang.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Kejujuran data melindungi pasien.", "nada": "good"}}}
```

Tekanan tenggat sering menjadi akar pelanggaran. Jalan keluarnya adalah berbicara jujur kepada pimpinan studi tentang apa yang bisa dan tidak bisa diselesaikan, bukan menutup lubang data dengan angka buatan.

## Sudut Dokter

Dokter yang terlibat dalam uji klinik membaca ringkasan data praklinik untuk mengetahui organ yang harus dipantau pada relawan.

Dokter juga perlu melaporkan kejadian tidak diinginkan pada relawan dengan segera, karena temuan manusia bisa mengoreksi dugaan yang dibuat dari data hewan.

Dokter peneliti memastikan relawan memahami bahwa data praklinik tidak menjamin keamanan, sehingga keluhan sekecil apa pun perlu disampaikan selama penelitian.

Dokter kemudian menggunakan ringkasan itu untuk menyusun daftar keluhan yang perlu ditanyakan kepada relawan pada setiap kali kunjungan.

## Sudut Apoteker

Apoteker memahami data praklinik saat menilai sediaan baru, menjelaskan batas pengetahuan, terutama pada ibu hamil, dan menjaga integritas pencatatan.

Saat membaca informasi obat baru, perhatikan dari mana data keamanannya berasal, apakah dari hewan atau manusia, dan berapa lama pemakaiannya telah diamati.

Bila pasien hamil bertanya tentang obat yang datanya terbatas, katakan terus terang apa yang diketahui, lalu bantu mencari pilihan yang rekam keamanannya lebih panjang.

Catatan yang jujur, termasuk tentang hal yang tidak diketahui, membuat keputusan berikutnya dapat diambil dengan hati-hati.

## Pola kasus high-yield {highyield}

- Akut: sekali; berulang: organ sasaran.
- NOAEL menjadi dasar dosis awal manusia.
- Ames: mutasi bakteri, perlu S9.
- Organogenesis paling rentan cacat.
- Tiga R: ganti, kurangi, perhalus.
- Data hilang ditulis hilang.

## Flashcard {kartu}

- [uji akut] Apa arti uji toksisitas akut? :: Efek satu pemberian
- [uji akut] Apa lama pengamatan uji akut? :: Sekitar dua minggu
- [uji akut] Apa angka dosis mematikan separuh? :: Nilai LD50
- [uji akut] Apa rancangan hemat jumlah hewan? :: Metode naik turun
- [uji akut] Apa pemeriksaan organ setelah mati? :: Nekropsi
- [uji akut] Apa rute pemberian yang dipilih? :: Mirip rute manusia
- [uji akut] Apa tanda umum kesehatan hewan? :: Berat badan
- [uji akut] Apa syarat pelarut uji akut? :: Tidak berbahaya
- [uji berulang] Apa tujuan utama uji berulang? :: Menemukan organ sasaran
- [uji berulang] Apa kelompok pembanding tanpa zat? :: Kelompok kontrol
- [uji berulang] Apa kelompok menilai efek pulih? :: Kelompok pemulihan
- [uji berulang] Apa pemeriksaan jaringan diiris tipis? :: Histopatologi
- [uji berulang] Apa dasar dosis awal manusia? :: Nilai NOAEL
- [uji berulang] Apa tujuan dosis tertinggi uji? :: Memunculkan efek toksik
- [uji berulang] Apa pembagi NOAEL dosis awal? :: Faktor keamanan
- [uji berulang] Apa pemeriksaan sel darah disebut? :: Hematologi
- [genotoksisitas] Apa arti genotoksisitas suatu zat? :: Merusak bahan genetik
- [genotoksisitas] Apa uji mutasi pada bakteri? :: Uji Ames
- [genotoksisitas] Apa fraksi hati tiruan metabolisme? :: Fraksi S9
- [genotoksisitas] Apa uji patahan untai DNA? :: Uji komet
- [genotoksisitas] Apa uji pecahan kromosom kecil? :: Uji mikronukleus
- [genotoksisitas] Apa alasan uji berupa baterai? :: Deteksi jenis berbeda
- [genotoksisitas] Apa risiko mutasi sel reproduksi? :: Dapat diwariskan
- [genotoksisitas] Apa tindakan hasil positif tunggal? :: Uji lanjutan
- [reproduksi dan karsinogenisitas] Apa yang dinilai uji fertilitas? :: Kemampuan berketurunan
- [reproduksi dan karsinogenisitas] Apa periode paling rentan cacat? :: Masa organogenesis
- [reproduksi dan karsinogenisitas] Apa arti teratogen suatu zat? :: Penyebab cacat janin
- [reproduksi dan karsinogenisitas] Apa sejarah obat mual bermasalah? :: Kasus talidomid
- [reproduksi dan karsinogenisitas] Apa lama dari uji karsinogenisitas pada hewan? :: Sebagian besar umur
- [reproduksi dan karsinogenisitas] Apa karsinogen perusak DNA langsung? :: Karsinogen genotoksik
- [reproduksi dan karsinogenisitas] Apa jenis karsinogen yang bekerja lewat hormon? :: Non genotoksik
- [reproduksi dan karsinogenisitas] Apa syarat diminta uji kanker? :: Pemakaian jangka panjang
- [etika dan mutu uji] Apa singkatan tiga prinsip etik? :: Prinsip tiga R
- [etika dan mutu uji] Apa arti replacement pada uji? :: Ganti tanpa hewan
- [etika dan mutu uji] Apa arti reduction pada uji? :: Kurangi jumlah hewan
- [etika dan mutu uji] Apa arti refinement pada uji? :: Kurangi penderitaan hewan
- [etika dan mutu uji] Apa penilai protokol hewan uji? :: Komisi etik
- [etika dan mutu uji] Apa standar mutu laboratorium uji? :: Praktik laboratorium baik
- [etika dan mutu uji] Apa cara mencatat data hilang? :: Tulis sebagai hilang
- [etika dan mutu uji] Apa syarat koreksi data tertulis? :: Tanggal, paraf, alasan
