<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Membedakan paparan, dosis, dan efek.
- Membaca kurva dosis-respons serta istilah ED50, TD50, dan NOAEL.
- Menghitung indeks keamanan dan batas asupan sederhana.
- Menjelaskan bentuk interaksi antarzat.
- Mengurutkan langkah penilaian risiko.

## Kasus pembuka

Seorang perempuan berusia tujuh puluh delapan tahun diantar keluarganya karena sulit dibangunkan. Ia memakai obat tidur dari dua dokter berbeda, dan semalam minum sedikit alkohol untuk menghangatkan badan. Keluarga berkata dosis tiap obat sesuai anjuran.

Bagaimana dosis yang masing-masing tampak wajar bisa menjadi berbahaya?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Dosis-respons", "d": "dosis membuat racun", "anak": [{"t": "Paparan", "d": "rute dan lama", "anak": [{"t": "Dosis"}]}, {"t": "Kurva", "d": "hubungan", "anak": [{"t": "ED50"}]}, {"t": "Indeks", "d": "jarak aman", "anak": [{"t": "TI"}]}, {"t": "Interaksi", "d": "gabungan", "anak": [{"t": "Sinergi"}]}, {"t": "Risiko", "d": "penilaian", "anak": [{"t": "ADI"}]}]}}
```

Ungkapan lama dalam toksikologi menyatakan bahwa dosislah yang membuat sesuatu menjadi racun. Air dan oksigen yang kita perlukan pun dapat membahayakan bila berlebihan, sedangkan zat yang sangat beracun dapat tidak berefek pada jumlah yang amat kecil.

Karena itu pertanyaan toksikologi bukan sekadar apakah suatu zat berbahaya, melainkan pada jumlah berapa, lewat jalan apa, berapa lama, dan pada siapa. Bab ini memberi alat untuk menjawabnya.

Prinsip ini dipakai di banyak tempat: menetapkan dosis obat, membaca hasil uji praklinik, menentukan batas cemaran pangan, menilai paparan pekerja, dan menjelaskan kepada pasien mengapa aturan pakai tidak boleh dilampaui.

Toksikologi farmasi tidak hanya mempelajari racun dari luar. Sebagian besar keracunan yang ditemui tenaga kesehatan berkaitan dengan obat, bahan rumah tangga, dan produk yang dianggap biasa. Kesalahan menghitung dosis, memakai dua produk yang berisi zat sama, atau menyimpan cairan pembersih di botol minuman merupakan penyebab yang berulang.

Karena itu mempelajari dosis-respons bukan latihan teori saja. Ia menjadi dasar saat memutuskan apakah seorang anak yang menelan beberapa tablet perlu segera dirujuk, atau mengapa pasien dengan fungsi ginjal menurun perlu dosis yang disesuaikan.

Satu kebiasaan berpikir yang baik ialah memisahkan tiga pertanyaan. Pertama, apa yang bisa dilakukan zat itu terhadap tubuh. Kedua, pada jumlah berapa hal itu terjadi. Ketiga, apakah orang di depan kita benar-benar terpapar sebanyak itu. Mencampur ketiganya sering menimbulkan kepanikan yang tidak perlu atau sebaliknya rasa aman yang palsu.

## Konsep dosis dan paparan

```visual
{"id": "paparan_s", "jenis": "skema", "judul": "Dari paparan ke efek: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"kontak dengan zat\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Paparan</text></g><g data-tip=\"yang diserap\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dosis dalam</text></g><g data-tip=\"tergantung sasaran\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Efek</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga mata rantai"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"kontak dengan zat\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Paparan</text></g><g data-tip=\"yang diserap\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dosis dalam</text></g><g data-tip=\"tergantung sasaran\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Efek</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Kontak"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"kontak dengan zat\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Paparan</text></g><g data-tip=\"yang diserap\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dosis dalam</text></g><g data-tip=\"tergantung sasaran\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Efek</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Serapan"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"kontak dengan zat\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Paparan</text></g><g data-tip=\"yang diserap\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dosis dalam</text></g><g data-tip=\"tergantung sasaran\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Efek</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Akibat"]}]}
```

**Paparan** adalah kontak antara zat dan tubuh. **Dosis** adalah jumlah zat, biasanya dinyatakan per kilogram berat badan. Yang menentukan efek pada organ ialah jumlah yang benar-benar sampai ke sana, sehingga paparan yang sama dapat menghasilkan akibat berbeda pada dua orang.

```visual
{"id": "rute", "jenis": "banding", "judul": "Rute paparan", "baris": ["Ciri"], "panel": [{"judul": "Tertelan", "nilai": ["lewat hati dahulu"], "nada": "info"}, {"judul": "Terhirup", "nilai": ["cepat masuk darah"], "nada": "bad"}, {"judul": "Kulit", "nilai": ["tergantung sawar kulit"], "nada": "warn"}, {"judul": "Suntikan", "nilai": ["langsung masuk"], "nada": "bad"}]}
```

Rute paparan memengaruhi kecepatan dan jumlah yang masuk. Zat yang tertelan melewati usus dan hati lebih dahulu sehingga sebagian dapat diubah sebelum mencapai seluruh tubuh. Zat yang terhirup menembus paru dengan cepat, sedangkan kulit yang utuh menjadi sawar bagi banyak zat, tetapi tidak bagi yang larut lemak.

```visual
{"id": "lama", "jenis": "pasangan", "judul": "Lama paparan", "pasangan": [{"a": "Akut", "b": "sekali atau dalam sehari"}, {"a": "Subakut", "b": "berulang sampai sebulan"}, {"a": "Subkronik", "b": "satu sampai tiga bulan"}, {"a": "Kronik", "b": "lebih dari tiga bulan"}]}
```

Lama dan frekuensi paparan sama pentingnya. Satu dosis besar dan dosis kecil berulang selama setahun dapat merusak organ yang berbeda. Bila jarak antardosis lebih pendek daripada waktu tubuh membuang zat, zat akan menumpuk.

Pada anak, lansia, ibu hamil, dan orang dengan gangguan hati atau ginjal, dosis yang aman bagi orang lain dapat menjadi toksik. Berat badan, lemak tubuh, dan obat lain juga ikut menentukan.

Dalam anamnesis keracunan, tanyakan zat apa, berapa banyak, kapan, lewat jalan apa, dan apakah disertai zat lain. Bawa kemasannya bila ada, karena nama dagang yang mirip bisa berisi zat berbeda.

Pencatatan berat badan yang benar juga penting, sebab perkiraan dosis per kilogram yang salah dapat membuat penilaian bahaya meleset jauh, terutama pada anak kecil.

Perlu dibedakan antara **dosis yang diberikan** dan **dosis dalam**. Dosis yang diberikan ialah jumlah yang ditelan, dioleskan, atau dihirup. Dosis dalam ialah bagian yang benar-benar diserap. Dosis yang sampai ke organ sasaran bisa lebih kecil lagi karena pengikatan protein, pemecahan, dan pembuangan.

Sebagai gambaran, dua pekerja yang berada di ruangan dengan uap pelarut yang sama dapat menerima dosis berbeda. Yang bekerja berat bernapas lebih cepat sehingga menghirup lebih banyak. Yang kulitnya terluka menyerap lebih banyak lewat kulit.

Tubuh memiliki kapasitas perbaikan. Bila paparan kecil dan jaraknya cukup jauh, kerusakan dapat diperbaiki. Bila paparan datang terus sebelum perbaikan selesai, kerusakan menumpuk meskipun zatnya sendiri sudah dibuang.

Waktu juga membentuk dosis dalam. Zat yang dibuang lambat masih ada ketika dosis berikutnya datang, sehingga kadarnya naik bertahap sampai masuk dan keluar seimbang. Keseimbangan itu kira-kira tercapai setelah beberapa kali waktu paruh, dan itulah sebabnya keracunan akibat dosis berulang sering muncul terlambat, bukan pada hari pertama.

## Kurva dosis-respons

```visual
{"id": "kurva_s", "jenis": "skema", "judul": "Bagian kurva dosis-respons: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"tanpa efek tampak\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Di bawah ambang</text></g><g data-tip=\"efek naik\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Lereng kurva</text></g><g data-tip=\"efek maksimal\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dataran</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga daerah"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"tanpa efek tampak\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Di bawah ambang</text></g><g data-tip=\"efek naik\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Lereng kurva</text></g><g data-tip=\"efek maksimal\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dataran</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "good", "butir": ["Ambang"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"tanpa efek tampak\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Di bawah ambang</text></g><g data-tip=\"efek naik\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Lereng kurva</text></g><g data-tip=\"efek maksimal\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dataran</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Naik"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"tanpa efek tampak\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Di bawah ambang</text></g><g data-tip=\"efek naik\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Lereng kurva</text></g><g data-tip=\"efek maksimal\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dataran</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "bad", "butir": ["Puncak"]}]}
```

Bila dosis dinaikkan, efek umumnya bertambah. Pada dosis sangat kecil sering tidak tampak efek, lalu terdapat **ambang**, bagian kurva yang naik, dan akhirnya dataran ketika sasaran sudah jenuh atau efek maksimal tercapai.

```visual
{"id": "jenis_kurva", "jenis": "banding", "judul": "Dua jenis respons", "baris": ["Yang diukur"], "panel": [{"judul": "Gradual", "nilai": ["besar efek pada satu individu"], "nada": "info"}, {"judul": "Kuantal", "nilai": ["ya atau tidak pada populasi"], "nada": "good"}]}
```

Respons **gradual** mengukur besar efek, misalnya penurunan tekanan darah pada satu orang. Respons **kuantal** menghitung berapa orang yang mengalami atau tidak mengalami suatu kejadian pada tiap dosis, dan dari situ diperoleh nilai seperti ED50 dan TD50.

```visual
{"id": "istilah", "jenis": "pasangan", "judul": "Istilah kurva", "pasangan": [{"a": "ED50", "b": "separuh menunjukkan efek"}, {"a": "TD50", "b": "separuh menunjukkan toksik"}, {"a": "LD50", "b": "separuh hewan uji mati"}, {"a": "NOAEL", "b": "dosis tanpa efek merugikan"}, {"a": "LOAEL", "b": "dosis terendah berefek"}]}
```

**NOAEL** adalah dosis tertinggi yang diuji tanpa efek merugikan yang bermakna, sedangkan **LOAEL** adalah dosis terendah yang sudah menimbulkan efek tersebut. Keduanya bergantung pada rancangan uji, jumlah hewan, dan jarak antardosis yang dipilih.

```visual
{"id": "potensi", "jenis": "banding", "judul": "Potensi dan efikasi", "baris": ["Arti"], "panel": [{"judul": "Potensi", "nilai": ["dosis yang diperlukan"], "nada": "info"}, {"judul": "Efikasi", "nilai": ["efek maksimal yang dicapai"], "nada": "good"}]}
```

**Potensi** menyatakan berapa dosis yang dibutuhkan untuk efek tertentu, sedangkan **efikasi** menyatakan efek maksimal yang bisa dicapai. Zat yang lebih poten belum tentu lebih berbahaya; yang dinilai ialah jarak antara dosis berguna dan dosis merugikan.

```visual
{"id": "lereng", "jenis": "banding", "judul": "Lereng kurva", "baris": ["Akibat"], "panel": [{"judul": "Curam", "nilai": ["sedikit tambah dosis, efek melonjak"], "nada": "bad"}, {"judul": "Landai", "nilai": ["perubahan bertahap"], "nada": "good"}]}
```

Lereng yang curam berarti selisih kecil antara hampir tanpa efek dan efek berat, sehingga kesalahan dosis sedikit saja bisa fatal. Pada zat seperti itu pemantauan kadar sering diperlukan.

Beberapa zat tidak mengikuti pola sederhana. Zat gizi seperti vitamin A merugikan bila kurang dan bila berlebih. Untuk sebagian zat pemicu kanker yang merusak DNA, sering diambil anggapan hati-hati bahwa tidak ada ambang yang pasti aman.

Kurva sering digambar dengan sumbu dosis berskala logaritma sehingga berbentuk seperti huruf S. Bagian tengahnya hampir lurus dan mudah dipakai untuk membandingkan dua zat. Dua kurva yang sejajar sering menunjukkan mekanisme yang serupa, meskipun tidak selalu.

Nilai LD50 berguna untuk membandingkan kekuatan toksik akut pada hewan dalam kondisi tertentu, tetapi tidak boleh dibaca sebagai dosis mematikan pada manusia. Spesies, cara pemberian, dan keadaan uji sangat memengaruhi angkanya, dan LD50 tidak menceritakan apa pun tentang efek jangka panjang.

Data dari manusia biasanya berasal dari laporan kasus, pengalaman keracunan, dan pengamatan pekerja. Data itu berharga tetapi sering tidak lengkap, karena jumlah yang terpapar jarang diketahui dengan tepat.

Uji dengan jumlah hewan terbatas tidak mampu mendeteksi efek yang jarang. NOAEL dari uji kecil dapat tampak tinggi hanya karena efeknya terlewat. Karena itu sebagian penilai memakai pendekatan dosis acuan yang memodelkan seluruh kurva, bukan hanya satu titik yang kebetulan diuji.

Saat membaca hasil uji, perhatikan pula apakah efek yang diamati memang merugikan. Perubahan kecil yang merupakan penyesuaian tubuh dan pulih setelah paparan dihentikan dinilai berbeda dari kerusakan jaringan yang menetap.

## Indeks keamanan

```visual
{"id": "jendela", "jenis": "alur", "judul": "Jendela terapi", "langkah": [{"t": "Kadar terlalu rendah", "d": "tidak bekerja", "nada": "warn"}, {"t": "Rentang terapi", "d": "efektif dan dapat diterima", "nada": "good"}, {"t": "Kadar terlalu tinggi", "d": "toksik", "nada": "bad"}]}
```

**Indeks terapi** membandingkan dosis toksik dan dosis efektif, umumnya TD50 dibagi ED50. Semakin besar angkanya, semakin lebar jarak antara manfaat dan bahaya. Obat dengan indeks sempit memerlukan penyesuaian dosis yang teliti.

```visual
{"id": "kalk_ti", "jenis": "kalkulator", "judul": "Indeks terapi", "input": [{"k": "t", "l": "TD50", "v": 400, "u": "mg"}, {"k": "e", "l": "ED50", "v": 20, "u": "mg"}], "langkah": [], "hasil": {"l": "Indeks", "f": "t/e", "u": "kali", "catatan": "TD50 dibagi ED50."}, "contoh": [{"nama": "lain", "nilai": {"t": 200, "e": 50}}]}
```

Indeks berbasis nilai tengah tidak melihat tumpang tindih kedua kurva. Karena itu dipakai pula **batas keamanan**, misalnya membandingkan dosis toksik pada sebagian kecil populasi dengan dosis efektif pada hampir semua orang.

Contoh obat berindeks sempit antara lain digoksin, litium, warfarin, dan beberapa obat kejang. Pada obat seperti ini, perubahan kecil pada fungsi ginjal, hati, atau obat pendamping dapat menggeser kadar ke daerah toksik.

Angka indeks yang besar bukan jaminan bebas bahaya. Reaksi alergi dan reaksi yang tidak bergantung dosis dapat terjadi pada jumlah kecil, dan kelompok rentan dapat memiliki kurva yang bergeser.

Reaksi idiosinkratik muncul pada segelintir orang karena susunan genetik atau keadaan kekebalannya. Reaksi semacam ini sulit diperkirakan dari hewan uji dan sering baru terlihat setelah obat dipakai banyak orang, sehingga pelaporan efek samping tetap penting.

Perbedaan genetik pada enzim juga dapat membuat sebagian orang menjadi pemetabolisme lambat atau cepat. Dosis yang sama lalu menghasilkan kadar yang jauh berbeda.

Dalam pemantauan obat berindeks sempit, waktu pengambilan darah harus dicatat relatif terhadap dosis terakhir. Angka kadar tanpa keterangan waktu mudah disalahtafsirkan, dan keputusan selalu digabung dengan keadaan klinis pasien.

Jendela terapi bukan garis yang sama bagi semua orang. Pasien dengan gangguan elektrolit, misalnya kalium rendah pada pemakai digoksin, dapat mengalami toksisitas pada kadar yang tampak masih dalam rentang. Angka laboratorium membantu, tetapi gejala pasien tetap menjadi penentu.

## Interaksi zat

```visual
{"id": "gabung", "jenis": "pasangan", "judul": "Efek gabungan zat", "pasangan": [{"a": "Aditif", "b": "jumlah efek keduanya"}, {"a": "Sinergistik", "b": "lebih dari jumlahnya"}, {"a": "Potensiasi", "b": "zat tak toksik memperkuat"}, {"a": "Antagonis", "b": "saling melemahkan"}, {"a": "Toleransi", "b": "respons turun setelah berulang"}]}
```

Dua zat dapat saling memengaruhi. Efek **aditif** sama dengan jumlah keduanya, **sinergistik** melebihi jumlahnya, dan **potensiasi** terjadi ketika zat yang sendirinya tidak toksik memperkuat zat lain. Antagonisme melemahkan efek.

```visual
{"id": "antagonis", "jenis": "banding", "judul": "Bentuk antagonisme", "baris": ["Cara"], "panel": [{"judul": "Kimia", "nilai": ["mengikat zat"], "nada": "info"}, {"judul": "Farmakologi", "nilai": ["berebut reseptor"], "nada": "warn"}, {"judul": "Fisiologi", "nilai": ["efek berlawanan"], "nada": "good"}, {"judul": "Disposisi", "nilai": ["mengubah kadar"], "nada": "info"}]}
```

Antagonisme dimanfaatkan dalam pengobatan keracunan: ada zat yang mengikat racun, ada yang berebut reseptor, ada yang bekerja berlawanan di tubuh, dan ada yang mengurangi penyerapan atau mengubah metabolisme.

Interaksi juga terjadi lewat enzim hati. Satu zat dapat memperlambat pemecahan zat lain sehingga kadarnya naik, atau mempercepatnya sehingga obat kehilangan efek. Pada zat yang baru menjadi toksik setelah diubah, percepatan metabolisme justru menambah bahaya.

Paparan berulang dapat menimbulkan **toleransi**. Sayangnya toleransi terhadap satu efek tidak selalu diikuti toleransi terhadap efek yang mematikan, sehingga menaikkan dosis sendiri sangat berisiko.

Di pelayanan, riwayat obat harus mencakup obat bebas, jamu, suplemen, alkohol, dan rokok. Banyak interaksi tidak terlihat karena pasien menganggap bahan tersebut bukan obat.

Sebagai contoh konsep, bila dua zat masing-masing menimbulkan efek setara dua puluh persen, hasil gabungan sekitar empat puluh persen dianggap aditif, sedangkan hasil yang jauh lebih tinggi menunjukkan sinergisme. Dalam praktik, penentuan jenis interaksi memerlukan model yang teliti, bukan sekadar penjumlahan angka.

Campuran di lingkungan dan tempat kerja jarang berisi satu zat. Dua pelarut yang sama-sama menekan saraf perlu dipertimbangkan bersama, walaupun masing-masing berada di bawah batasnya.

Interaksi tidak selalu buruk. Kombinasi obat sering dirancang agar efek bermanfaat bertambah dengan dosis tiap komponen yang lebih kecil. Yang perlu dipantau ialah apakah efek merugikannya juga ikut bertambah.

Urutan waktu ikut menentukan. Zat yang mempercepat enzim memerlukan beberapa hari untuk bekerja penuh dan efeknya juga bertahan setelah dihentikan, sedangkan zat yang menghambat enzim dapat terasa lebih cepat. Perubahan obat perlu dipantau pada saat mulai maupun saat berhenti.

## Penilaian risiko

```visual
{"id": "bahaya", "jenis": "banding", "judul": "Bahaya dan risiko", "baris": ["Pengertian"], "panel": [{"judul": "Bahaya", "nilai": ["kemampuan merugikan"], "nada": "warn"}, {"judul": "Risiko", "nilai": ["peluang terjadi pada kondisi paparan"], "nada": "bad"}]}
```

**Bahaya** adalah kemampuan zat menimbulkan kerugian, sedangkan **risiko** adalah peluang kerugian itu terjadi pada cara dan tingkat paparan tertentu. Bensin berbahaya, tetapi risikonya bergantung pada bagaimana ia disimpan dan dipakai.

```visual
{"id": "risiko", "jenis": "alur", "judul": "Langkah penilaian risiko", "langkah": [{"t": "Identifikasi bahaya", "d": "", "nada": "info"}, {"t": "Hubungan dosis-respons", "d": "", "nada": "good"}, {"t": "Penilaian paparan", "d": "", "nada": "warn"}, {"t": "Karakterisasi risiko", "d": "", "nada": "bad"}]}
```

Penilaian dimulai dengan mengenali bahaya, lalu mempelajari hubungan dosis dengan efek, memperkirakan berapa orang terpapar, dan akhirnya menggabungkan semuanya untuk menilai besarnya risiko.

```visual
{"id": "batas", "jenis": "alur", "judul": "Dari hewan ke batas aman", "langkah": [{"t": "NOAEL dari uji", "d": "", "nada": "info"}, {"t": "Dibagi faktor ketidakpastian", "d": "", "nada": "warn"}, {"t": "Batas asupan harian", "d": "", "nada": "good"}]}
```

Batas asupan yang dapat diterima sering diturunkan dari NOAEL pada hewan dibagi **faktor ketidakpastian**, lazimnya sepuluh untuk perbedaan antarspesies dan sepuluh untuk perbedaan antarmanusia. Faktor tambahan dipakai bila data kurang.

```visual
{"id": "kalk_adi", "jenis": "kalkulator", "judul": "Batas asupan", "input": [{"k": "n", "l": "NOAEL", "v": 50, "u": "mg/kg/hari"}, {"k": "f", "l": "Faktor", "v": 100, "u": ""}], "langkah": [], "hasil": {"l": "Batas", "f": "n/f", "u": "mg/kg/hari", "catatan": "NOAEL dibagi faktor."}, "contoh": [{"nama": "lain", "nilai": {"n": 20, "f": 1000}}]}
```

```visual
{"id": "kalk_hq", "jenis": "kalkulator", "judul": "Rasio bahaya", "input": [{"k": "p", "l": "Paparan", "v": 3, "u": "satuan"}, {"k": "a", "l": "Batas aman", "v": 10, "u": "satuan"}], "langkah": [], "hasil": {"l": "Rasio", "f": "p/a", "u": "", "catatan": "Di atas 1 perlu perhatian."}, "contoh": [{"nama": "lain", "nilai": {"p": 30, "a": 10}}]}
```

Rasio paparan terhadap batas aman di atas satu menandakan perlunya perhatian, bukan berarti setiap orang pasti sakit. Sebaliknya, angka di bawah satu tetap bergantung pada mutu data.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Suatu zat ditemukan di tempat kerja. Apakah berisiko?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Apakah zat punya bahaya yang diketahui?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak diketahui", "ke": "c"}]}, "b": {"tanya": "Apakah pekerja terpapar?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "c": {"hasil": "Cari data dan batasi paparan dulu", "alasan": "Kurang data bukan berarti aman.", "nada": "warn"}, "d": {"hasil": "Ukur paparan dan bandingkan batas", "alasan": "Kendalikan bila melampaui.", "nada": "bad"}, "e": {"hasil": "Risiko rendah saat ini", "alasan": "Tetap awasi perubahan.", "nada": "good"}}}
```

Komunikasi risiko menuntut bahasa yang jujur dan dapat dipahami. Mengatakan suatu bahan mengandung zat berbahaya tanpa menyebut jumlahnya dapat menakutkan tanpa dasar, sedangkan mengatakan pasti aman juga menyesatkan.

> [!klinis] Depresi napas
> Gabungan obat penenang, opioid, atau alkohol dapat menekan napas walaupun tiap dosis tampak biasa.

> [!warning] Dosis anjuran bukan jaminan
> Lansia dan pasien dengan gangguan organ dapat keracunan pada dosis yang lazim.

Faktor ketidakpastian bukan angka sakti. Ia mencerminkan apa yang belum diketahui. Bila data manusia yang baik tersedia, faktor antarspesies tidak diperlukan. Bila yang ada hanya LOAEL atau data jangka pendek, faktor tambahan dipakai.

Penilaian paparan memerlukan perkiraan berapa banyak, seberapa sering, dan berapa lama orang terpapar, misalnya dari kadar zat dalam makanan dikalikan banyaknya yang dimakan, lalu dibagi berat badan. Anak makan lebih banyak per kilogram berat badan sehingga paparannya bisa lebih tinggi.

Setelah risiko dikarakterisasi, langkah pengelolaan dipilih: menghilangkan sumber, mengganti bahan dengan yang lebih aman, mengurangi paparan lewat ventilasi dan alat pelindung, menetapkan batas, serta memantau hasilnya. Keputusan pengelolaan juga menimbang manfaat, biaya, dan kelayakan.

Bagi pasien, penjelasan yang berguna biasanya konkret: jumlah maksimal per hari, jarak antardosis, produk lain yang tidak boleh digabung, dan tanda yang mengharuskan segera mencari pertolongan.

Persepsi masyarakat sering berbeda dari perhitungan. Bahan yang dipaksakan, tidak dikenal, atau mengenai anak terasa jauh lebih menakutkan daripada bahaya sehari-hari yang sebenarnya lebih besar. Komunikator yang baik mengakui kekhawatiran itu, menyebut apa yang diketahui dan belum, serta memberi tindakan yang dapat dilakukan.

## Penerapan: kembali ke lansia yang sulit dibangunkan

Dua obat tidur dan alkohol sama-sama menekan saraf pusat sehingga efeknya saling menambah bahkan menguat. Usia lanjut memperlambat pembuangan obat dan membuat otak lebih peka. Dosis yang wajar bagi tiap obat menjadi berlebihan ketika digabung.

Tindakan pertama adalah menilai jalan napas, pernapasan, dan sirkulasi serta memanggil pertolongan. Bawa seluruh obat yang diminum. Setelah stabil, lakukan peninjauan obat, hentikan duplikasi, dan jelaskan kepada keluarga mengapa alkohol tidak boleh digabung.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: dua obat penenang", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Pasien lansia minum obat tidur dari dua dokter, ditambah alkohol, dan sulit dibangunkan. Efek gabungan yang mungkin?", "opsi": [{"t": "Penekanan saraf pusat saling menguatkan", "ke": "b"}, {"t": "Saling meniadakan", "ke": "x1"}]}, "x1": {"hasil": "Keliru", "alasan": "Ketiganya menekan saraf pusat.", "nada": "bad"}, "b": {"tanya": "Tindakan?", "opsi": [{"t": "Nilai napas dan kesadaran, panggil bantuan, bawa semua obat", "ke": "c"}, {"t": "Biarkan tidur", "ke": "x2"}]}, "x2": {"hasil": "Berbahaya", "alasan": "Napas dapat berhenti.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Setelah stabil, tinjau seluruh obat.", "nada": "good"}}}
```

Keluarga pada kasus ini juga perlu diajak membuat satu daftar obat yang dibawa ke setiap kunjungan, menunjuk satu dokter sebagai pengatur, dan menebus obat di satu tempat bila memungkinkan. Langkah sederhana itu mencegah duplikasi yang sama terulang.

## Sudut Dokter

Dokter menilai keparahan berdasarkan keadaan pasien, bukan hanya perkiraan jumlah yang diminum, dan memantau sampai efek puncak terlewati.

Bila pasien tidak sadar, dokter juga mempertimbangkan penyebab lain seperti kadar gula rendah, stroke, atau cedera kepala, sehingga dugaan keracunan tidak boleh menutup pemeriksaan lain.

## Sudut Apoteker

Apoteker menelusuri seluruh sumber obat, mengenali duplikasi dan interaksi, serta memberi tahu dokter sebelum obat diserahkan.

Edukasi penyimpanan juga bagian dari pencegahan: obat dan bahan kimia disimpan pada wadah asli berlabel, terkunci dari anak, dan sisa obat yang tidak dipakai tidak ditimbun di rumah.

Catatan penyerahan obat yang rapi membantu tim menelusuri kapan duplikasi mulai terjadi dan obat mana yang perlu dihentikan lebih dahulu.

## Pola kasus high-yield {highyield}

- Dosis membuat racun.
- ED50, TD50, LD50 berasal dari respons kuantal.
- Indeks terapi sempit perlu pemantauan.
- Sinergistik: lebih dari jumlah.
- Risiko bergantung bahaya dan paparan.
- Batas asupan: NOAEL dibagi faktor.

## Flashcard {kartu}

- [konsep dosis dan paparan] Apa arti paparan suatu zat? :: Kontak zat dengan tubuh
- [konsep dosis dan paparan] Apa satuan dosis yang lazim? :: Jumlah per kilogram
- [konsep dosis dan paparan] Apa rute yang cepat masuk darah? :: Terhirup lewat paru
- [konsep dosis dan paparan] Apa organ dilalui zat tertelan? :: Usus lalu hati
- [konsep dosis dan paparan] Apa paparan sekali dalam sehari? :: Paparan akut
- [konsep dosis dan paparan] Apa paparan lebih tiga bulan? :: Paparan kronik
- [konsep dosis dan paparan] Apa akibat dosis terlalu rapat? :: Zat dapat menumpuk
- [konsep dosis dan paparan] Apa kelompok yang lebih rentan? :: Anak dan lansia
- [kurva dosis-respons] Apa dosis separuh populasi berefek? :: Nilai ED50
- [kurva dosis-respons] Apa dosis separuh populasi toksik? :: Nilai TD50
- [kurva dosis-respons] Apa dosis tanpa efek merugikan? :: Nilai NOAEL
- [kurva dosis-respons] Apa dosis terendah yang merugikan? :: Nilai LOAEL
- [kurva dosis-respons] Apa respons ya atau tidak? :: Respons kuantal
- [kurva dosis-respons] Apa respons besar efek bertahap? :: Respons gradual
- [kurva dosis-respons] Apa arti potensi suatu zat? :: Dosis yang diperlukan
- [kurva dosis-respons] Apa arti lereng kurva curam? :: Selisih dosis sempit
- [indeks keamanan] Apa rumus umum indeks terapi? :: TD50 dibagi ED50
- [indeks keamanan] Apa arti indeks terapi besar? :: Jarak aman lebar
- [indeks keamanan] Apa contoh obat indeks sempit? :: Digoksin dan litium
- [indeks keamanan] Apa kebutuhan obat indeks sempit? :: Pemantauan kadar teliti
- [indeks keamanan] Apa kelemahan indeks nilai tengah? :: Tumpang tindih tak terlihat
- [indeks keamanan] Apa reaksi yang tak bergantung dosis? :: Reaksi alergi
- [indeks keamanan] Apa rentang efektif dan dapat diterima? :: Jendela terapi
- [indeks keamanan] Apa organ penentu geser kadar obat? :: Ginjal dan hati
- [interaksi zat] Apa efek gabungan sama jumlahnya? :: Efek aditif
- [interaksi zat] Apa efek melebihi jumlah keduanya? :: Efek sinergistik
- [interaksi zat] Apa zat tak toksik menguatkan lain? :: Potensiasi
- [interaksi zat] Apa efek yang saling melemahkan? :: Efek antagonis
- [interaksi zat] Apa respons turun setelah berulang? :: Toleransi obat
- [interaksi zat] Apa antagonisme karena rebutan reseptor? :: Antagonisme farmakologi
- [interaksi zat] Apa organ pengatur metabolisme interaksi? :: Enzim di hati
- [interaksi zat] Apa bahan yang sering terlewat ditanya? :: Jamu dan suplemen
- [penilaian risiko] Apa arti bahaya suatu zat? :: Kemampuan untuk merugikan
- [penilaian risiko] Apa arti risiko suatu paparan? :: Peluang kerugian terjadi
- [penilaian risiko] Apa langkah awal penilaian risiko? :: Identifikasi bahaya
- [penilaian risiko] Apa langkah akhir penilaian risiko? :: Karakterisasi risiko
- [penilaian risiko] Apa pembagi NOAEL menjadi batas? :: Faktor ketidakpastian
- [penilaian risiko] Apa faktor untuk beda spesies? :: Lazimnya sepuluh
- [penilaian risiko] Apa arti rasio bahaya lebih satu? :: Perlu perhatian lebih
- [penilaian risiko] Apa syarat komunikasi risiko yang baik? :: Jujur dan mudah dipahami
