<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Membedakan desain kohort, kasus kontrol, dan potong lintang.
- Menjelaskan peran pengacakan dan pembutaan pada uji acak.
- Memilih desain sesuai pertanyaan dan kelangkaan kejadian.
- Menghitung insidensi dan prevalensi sederhana.
- Menilai kekuatan dan kelemahan data rutin.

## Kasus pembuka

Apotek rumah sakit menerima tiga laporan pasien dengan gangguan hati setelah memakai obat yang baru setahun beredar. Uji klinis sebelumnya hanya melibatkan beberapa ribu orang dan tidak menemukan masalah itu.

Bagaimana cara yang adil untuk menilai apakah obat itu benar penyebabnya?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Desain studi", "d": "obat di populasi", "anak": [{"t": "Kohort", "d": "ke depan", "anak": [{"t": "RR"}]}, {"t": "Kasus kontrol", "d": "ke belakang", "anak": [{"t": "OR"}]}, {"t": "Potong lintang", "d": "sesaat", "anak": [{"t": "Prevalensi"}]}, {"t": "Uji acak", "d": "intervensi", "anak": [{"t": "RCT"}]}, {"t": "Basis data", "d": "rutin", "anak": [{"t": "Klaim"}]}]}}
```

**Farmakoepidemiologi** mempelajari penggunaan dan efek obat pada populasi. Ia memakai cara epidemiologi untuk menjawab pertanyaan yang tidak dijawab uji klinis, seperti efek yang jarang, efek setelah bertahun-tahun, atau pemakaian pada lansia dan ibu hamil.

```visual
{"id": "mengapa", "jenis": "alur", "judul": "Mengapa perlu studi setelah obat beredar", "langkah": [{"t": "Uji klinis terbatas", "d": "", "nada": "info"}, {"t": "Pasien nyata lebih beragam", "d": "", "nada": "warn"}, {"t": "Efek jarang muncul", "d": "", "nada": "bad"}, {"t": "Pemantauan lanjutan", "d": "", "nada": "good"}]}
```

Bab ini bergerak dari studi pengamatan menuju studi dengan campur tangan, lalu membahas data yang sudah ada di sistem kesehatan.

Pertanyaan menentukan desain. Apakah yang dicari seberapa sering obat dipakai, apakah obat terkait dengan efek tertentu, atau apakah obat benar menyebabkan manfaat? Jawaban yang berbeda memerlukan rancangan yang berbeda pula.

Cara belajar bab ini ialah menggambar garis waktu untuk setiap desain. Tandai kapan paparan diketahui, kapan kejadian diketahui, dan ke arah mana peneliti berjalan. Dari satu gambar itu, sebagian besar kelebihan dan kelemahan tiap desain dapat ditebak sendiri tanpa dihafal.

Pikirkan juga siapa yang dipilih menjadi peserta dan bagaimana mereka dipilih. Banyak kesalahan studi bukan berasal dari hitungan, melainkan dari cara orang masuk ke dalam penelitian. Kelompok yang berbeda sejak awal akan tetap berbeda walaupun angkanya diolah secanggih apa pun.

Satu studi jarang menjadi kata akhir. Keyakinan tumbuh bila beberapa studi dengan rancangan dan data berbeda menunjuk ke arah yang sama.

Seorang apoteker berada pada posisi yang unik untuk ikut dalam penelitian semacam ini, karena catatan penyerahan obat adalah sumber paparan yang dibuat saat kejadian berlangsung, bukan dari ingatan. Catatan yang rapi hari ini bisa menjadi bahan jawaban bertahun-tahun kemudian.

Perlu juga dipahami bahwa tidak ada desain yang terbaik untuk semua pertanyaan. Yang ada ialah desain yang paling sesuai dengan pertanyaan, kelangkaan kejadian, waktu, biaya, dan etika yang ada.

Kelima bagian bab ini dapat dibaca sebagai lima alat dalam satu kotak: masing-masing kuat untuk pekerjaan tertentu dan lemah untuk pekerjaan lain.

Sepanjang bab, tiga kata akan sering muncul. **Paparan** ialah hal yang diduga berpengaruh, di sini pemakaian obat. **Luaran** ialah kejadian yang diamati, misalnya gangguan hati. **Perancu** ialah faktor ketiga yang berkaitan dengan keduanya sehingga dapat menipu, misalnya alkohol yang memengaruhi hati sekaligus memengaruhi obat apa yang diresepkan.

Perancu yang diketahui dapat diukur lalu diperhitungkan. Perancu yang tidak diketahui hanya dapat diseimbangkan lewat pengacakan, dan itulah alasan utama uji acak dipandang kuat.

Bila ketiga istilah itu sudah jelas, membaca judul penelitian menjadi jauh lebih mudah: cari paparannya, cari luarannya, lalu tanyakan apa saja yang bisa menjadi perancu di antara keduanya.

## Kohort

```visual
{"id": "kohort_s", "jenis": "skema", "judul": "Arah studi kohort: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"pakai obat atau tidak\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Paparan</text></g><g data-tip=\"ke depan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ikuti waktu</text></g><g data-tip=\"bandingkan\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kejadian</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga tahap"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"pakai obat atau tidak\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Paparan</text></g><g data-tip=\"ke depan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ikuti waktu</text></g><g data-tip=\"bandingkan\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kejadian</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Paparan"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"pakai obat atau tidak\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Paparan</text></g><g data-tip=\"ke depan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ikuti waktu</text></g><g data-tip=\"bandingkan\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kejadian</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Waktu"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"pakai obat atau tidak\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Paparan</text></g><g data-tip=\"ke depan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ikuti waktu</text></g><g data-tip=\"bandingkan\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kejadian</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Hasil"]}]}
```

**Studi kohort** memulai dari status paparan: sekelompok memakai obat dan sekelompok tidak, lalu diikuti untuk melihat siapa yang mengalami kejadian. Karena paparan diukur sebelum kejadian, urutan waktunya jelas.

```visual
{"id": "kohort_ciri", "jenis": "pasangan", "judul": "Kohort", "pasangan": [{"a": "Mulai dari", "b": "status paparan"}, {"a": "Cocok", "b": "paparan jarang"}, {"a": "Ukuran", "b": "insidensi dan RR"}, {"a": "Kelemahan", "b": "mahal, hilang pantau"}, {"a": "Banyak luaran", "b": "bisa dinilai"}]}
```

Dari kohort dapat dihitung **insidensi**, yaitu kasus baru di antara yang berisiko, serta risiko relatif antara dua kelompok.

```visual
{"id": "kalk_insid", "jenis": "kalkulator", "judul": "Insidensi", "input": [{"k": "k", "l": "Kasus baru", "v": 20, "u": "orang"}, {"k": "n", "l": "Berisiko", "v": 1000, "u": "orang"}], "langkah": [], "hasil": {"l": "Per 100", "f": "k*100/n", "u": "per 100", "catatan": "Kasus dibagi berisiko."}, "contoh": [{"nama": "lain", "nilai": {"k": 30, "n": 500}}]}
```

Kelemahannya ialah mahal dan lama, terutama bila kejadian jarang. Peserta yang hilang dari pengamatan dapat menimbulkan bias bila yang hilang berbeda dari yang bertahan.

```visual
{"id": "kalk_hilang", "jenis": "kalkulator", "judul": "Hilang pantau", "input": [{"k": "h", "l": "Hilang", "v": 40, "u": "orang"}, {"k": "n", "l": "Awal", "v": 500, "u": "orang"}], "langkah": [], "hasil": {"l": "Persen", "f": "h*100/n", "u": "persen", "catatan": "Hilang dibagi awal."}, "contoh": [{"nama": "lain", "nilai": {"h": 60, "n": 300}}]}
```

```visual
{"id": "arah", "jenis": "banding", "judul": "Arah waktu", "baris": ["Contoh"], "panel": [{"judul": "Prospektif", "nilai": ["mengumpulkan ke depan"], "nada": "good"}, {"judul": "Retrospektif", "nilai": ["memakai catatan lampau"], "nada": "warn"}, {"judul": "Potong lintang", "nilai": ["satu waktu"], "nada": "info"}]}
```

Kohort retrospektif memakai catatan masa lalu tetapi tetap berjalan dari paparan ke kejadian. Lebih cepat dan murah, tetapi bergantung pada mutu catatan yang dibuat untuk tujuan lain.

Contoh kohort: seribu pemakai obat A dan seribu pemakai obat lain diikuti dua tahun. Bila dua puluh pemakai A dan sepuluh pemakai lain mengalami gangguan hati, risiko pada pemakai A dua kali lipat. Urutan waktunya jelas karena pemakaian dicatat sebelum gangguan muncul.

Kohort memungkinkan menilai banyak luaran dari satu paparan, misalnya hati, ginjal, dan jantung sekaligus. Hal itu tidak mudah dilakukan pada desain yang memulai dari satu penyakit.

Pemakai obat baru sering dibandingkan dengan pemakai obat lama untuk penyakit yang sama, bukan dengan orang sehat, agar perbedaan akibat penyakit yang diobati dapat ditekan. Cara itu disebut pembanding aktif.

Definisikan kapan seseorang dianggap mulai terpapar dan kapan dianggap berhenti. Definisi yang longgar membuat kejadian tercampur antara masa terpapar dan tidak.

Bila pasien dalam kohort berpindah obat di tengah jalan, peneliti harus memutuskan bagaimana menghitung waktunya. Pilihan yang berbeda dapat menghasilkan angka yang berbeda, sehingga aturan ditetapkan sebelum data dianalisis.

Ada pula jebakan waktu kebal: bila seseorang baru dianggap terpapar setelah menerima resep kedua, masa antara diagnosis dan resep kedua yang dilalui tanpa kejadian bisa salah dihitung sebagai masa terlindungi oleh obat.

Kohort yang besar membutuhkan pendanaan dan tim, tetapi sekali terbentuk dapat menjawab banyak pertanyaan.

Dalam praktik, kohort sering dibangun dari data yang sudah ada: semua pasien yang mulai memakai obat pada tahun tertentu diambil, lalu kejadian pada tahun-tahun sesudahnya dicari. Selama aturan masuk dan ikut sertanya ditetapkan dengan jelas, cara ini tetap sah.

Kelompok pembanding sebaiknya diikuti dengan ketelitian yang sama. Bila pemakai obat baru diperiksa hati lebih sering karena peringatan, kasus ringan akan lebih banyak ditemukan pada kelompok itu tanpa berarti obatnya lebih berbahaya.

Lama pengamatan juga harus masuk akal secara biologis. Gangguan hati akibat obat biasanya muncul dalam hitungan minggu sampai bulan, sedangkan kanker memerlukan bertahun-tahun, sehingga kohort untuk keduanya dirancang berbeda.

## Kasus kontrol

```visual
{"id": "kk_s", "jenis": "skema", "judul": "Arah kasus kontrol: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sudah sakit\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kasus</text></g><g data-tip=\"tidak sakit\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kontrol</text></g><g data-tip=\"paparan dahulu\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Telusur</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga tahap"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sudah sakit\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kasus</text></g><g data-tip=\"tidak sakit\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kontrol</text></g><g data-tip=\"paparan dahulu\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Telusur</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "bad", "butir": ["Kasus"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sudah sakit\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kasus</text></g><g data-tip=\"tidak sakit\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kontrol</text></g><g data-tip=\"paparan dahulu\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Telusur</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "info", "butir": ["Kontrol"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sudah sakit\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kasus</text></g><g data-tip=\"tidak sakit\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kontrol</text></g><g data-tip=\"paparan dahulu\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Telusur</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "warn", "butir": ["Telusur"]}]}
```

**Studi kasus kontrol** memulai dari penyakit: kelompok yang sakit dan kelompok yang tidak, lalu ditelusuri paparan sebelumnya. Desain ini efisien untuk kejadian jarang karena tidak perlu mengikuti puluhan ribu orang.

```visual
{"id": "kk_ciri", "jenis": "pasangan", "judul": "Kasus kontrol", "pasangan": [{"a": "Mulai dari", "b": "status penyakit"}, {"a": "Cocok", "b": "penyakit jarang"}, {"a": "Ukuran", "b": "odds ratio"}, {"a": "Kelemahan", "b": "bias ingatan"}, {"a": "Murah", "b": "dan cepat"}]}
```

Ukuran hubungannya ialah **odds ratio**, yaitu odds paparan pada kasus dibagi odds pada kontrol. Insidensi tidak bisa dihitung langsung karena jumlah kasus dan kontrol ditentukan peneliti.

```visual
{"id": "kontrol", "jenis": "alur", "judul": "Memilih kontrol", "langkah": [{"t": "Dari populasi sumber kasus", "d": "", "nada": "info"}, {"t": "Bebas penyakit yang diteliti", "d": "", "nada": "info"}, {"t": "Dipilih tanpa melihat paparan", "d": "", "nada": "warn"}, {"t": "Boleh dicocokkan", "d": "", "nada": "good"}]}
```

Kontrol harus berasal dari populasi yang sama dengan kasus dan dipilih tanpa mengetahui paparannya. Bila kontrol diambil dari kelompok yang tidak sebanding, hasilnya menyesatkan.

Kelemahan utamanya ialah bias ingatan: orang sakit cenderung mengingat obat yang diminum lebih rinci daripada orang sehat. Catatan apotek dapat mengurangi masalah itu.

Contoh kasus kontrol: dari rekam medis diambil lima puluh pasien dengan gangguan hati dan seratus tanpa gangguan. Tiga puluh kasus ternyata memakai obat itu, dibanding dua puluh kontrol. Odds paparan pada kasus jauh lebih tinggi daripada pada kontrol.

Pencocokan umur dan jenis kelamin membuat kedua kelompok lebih sebanding, tetapi faktor yang dicocokkan tidak lagi bisa diteliti pengaruhnya.

Penetapan paparan dilakukan dengan cara yang sama pada kasus dan kontrol. Bila kasus diwawancarai mendalam sedangkan kontrol hanya sepintas, perbedaan yang muncul bisa berasal dari cara bertanya.

Karena relatif cepat, desain ini sering menjadi langkah pertama menguji dugaan dari laporan kasus.

Pemilihan kontrol adalah titik terlemah dan terpenting. Kontrol dari pasien bangsal yang dirawat karena penyakit yang juga berhubungan dengan obat akan mengaburkan hubungan. Karena itu beberapa studi memakai lebih dari satu kelompok kontrol untuk melihat apakah hasilnya konsisten.

Bila kasus sangat sedikit, menambah jumlah kontrol per kasus dapat menaikkan ketelitian sampai batas tertentu, biasanya sekitar empat kontrol per kasus memberi sebagian besar manfaatnya.

Odds ratio mendekati risiko relatif bila kejadiannya jarang, sehingga sering dipakai sebagai perkiraan risiko pada keadaan itu.

Pertanyaan yang baik sebelum membaca hasil kasus kontrol ialah: seandainya orang di kelompok kontrol mengalami penyakit itu, apakah mereka akan tercatat sebagai kasus dalam studi ini? Bila jawabannya tidak, kontrol kemungkinan berasal dari populasi yang berbeda.

Selalu laporkan berapa calon kontrol yang menolak atau datanya tidak lengkap, karena yang bersedia ikut sering berbeda dari yang tidak.

## Potong lintang

```visual
{"id": "lintang", "jenis": "banding", "judul": "Potong lintang", "baris": ["Sifat"], "panel": [{"judul": "Kelebihan", "nilai": ["cepat, gambaran pemakaian"], "nada": "good"}, {"judul": "Kelemahan", "nilai": ["urutan sebab akibat kabur"], "nada": "bad"}, {"judul": "Ukuran", "nilai": ["prevalensi"], "nada": "info"}]}
```

**Studi potong lintang** mengukur paparan dan keadaan pada satu waktu. Ia memberi gambaran, misalnya berapa persen pasien rawat memakai antibiotik hari ini atau berapa yang memakai lima obat atau lebih.

```visual
{"id": "kalk_prev", "jenis": "kalkulator", "judul": "Prevalensi", "input": [{"k": "k", "l": "Semua kasus", "v": 150, "u": "orang"}, {"k": "n", "l": "Populasi", "v": 1000, "u": "orang"}], "langkah": [], "hasil": {"l": "Persen", "f": "k*100/n", "u": "persen", "catatan": "Kasus dibagi populasi."}, "contoh": [{"nama": "lain", "nilai": {"k": 40, "n": 800}}]}
```

Yang dihitung ialah **prevalensi**, semua kasus yang ada pada satu waktu. Karena paparan dan hasil diukur bersamaan, sulit menentukan mana yang lebih dulu.

Survei berulang pada waktu berbeda dapat menunjukkan tren pemakaian obat, misalnya sebelum dan sesudah kebijakan baru.

Misalnya di satu bangsal dicatat pada hari tertentu bahwa seratus dari dua ratus pasien memakai antibiotik. Prevalensi pemakaian lima puluh persen memberi gambaran beban antibiotik, tetapi tidak menjawab apakah antibiotik tertentu menyebabkan diare yang juga tercatat pada hari itu.

Survei titik semacam itu sering menjadi dasar program pengendalian antibiotik, karena murah dan dapat diulang untuk melihat perubahan.

Perlu diingat bahwa penyakit yang berlangsung lama lebih sering tertangkap dalam survei sesaat daripada yang cepat sembuh atau cepat fatal.

Survei pemakaian obat juga dapat membandingkan antarruangan atau antarrumah sakit. Perbedaan yang mencolok memancing pertanyaan tentang kebiasaan peresepan, yang kemudian dapat diteliti dengan desain yang lebih kuat.

Sampel potong lintang sebaiknya mewakili populasi yang ingin digambarkan. Mengambil data hanya pada hari libur atau hanya di satu poli memberi gambaran yang miring.

Potong lintang juga berguna untuk merencanakan kebutuhan, misalnya berapa pasien yang memakai obat tertentu sehingga persediaan dan pemantauan bisa disiapkan. Untuk tujuan semacam ini, ketiadaan urutan sebab akibat tidak menjadi masalah.

## Uji acak

```visual
{"id": "acak", "jenis": "alur", "judul": "Uji acak terkontrol", "langkah": [{"t": "Pilih peserta layak", "d": "", "nada": "info"}, {"t": "Acak ke kelompok", "d": "", "nada": "warn"}, {"t": "Beri perlakuan, tutup mata", "d": "", "nada": "info"}, {"t": "Bandingkan luaran", "d": "", "nada": "good"}]}
```

**Uji acak terkontrol** membagi peserta ke kelompok secara acak sehingga faktor yang diketahui maupun tidak cenderung seimbang. Dengan pembanding dan pembutaan, ia memberi bukti sebab akibat yang paling kuat.

```visual
{"id": "acak_manfaat", "jenis": "pasangan", "judul": "Unsur uji acak", "pasangan": [{"a": "Pengacakan", "b": "menyeimbangkan perancu"}, {"a": "Pembutaan", "b": "kurangi bias penilaian"}, {"a": "Kontrol", "b": "pembanding"}, {"a": "Niat obati", "b": "sesuai alokasi"}, {"a": "Protokol", "b": "ditetapkan dulu"}]}
```

**Pembutaan** membuat peserta atau penilai tidak tahu kelompok, sehingga harapan tidak memengaruhi hasil. Analisis **niat untuk mengobati** membandingkan peserta menurut kelompok alokasi walaupun sebagian tidak patuh.

```visual
{"id": "efikasi", "jenis": "banding", "judul": "Efikasi dan efektivitas", "baris": ["Kondisi"], "panel": [{"judul": "Efikasi", "nilai": ["kondisi ideal uji"], "nada": "info"}, {"judul": "Efektivitas", "nilai": ["kondisi pemakaian nyata"], "nada": "good"}]}
```

Uji klinis menilai efikasi dalam kondisi terkendali, sedangkan pemakaian sehari-hari menilai efektivitas. Peserta uji sering lebih sehat dan lebih patuh daripada pasien nyata.

Uji acak tidak selalu mungkin atau etis, misalnya memaparkan orang pada sesuatu yang diduga berbahaya. Di situlah studi pengamatan mengambil peran.

Sebelum acak, peserta dinilai kelayakannya dengan kriteria masuk dan keluar. Kriteria yang ketat membuat hasil bersih tetapi kurang mewakili pasien sehari-hari.

Alokasi yang disembunyikan dari orang yang merekrut mencegah mereka menebak kelompok berikutnya dan memilih peserta tertentu.

Pengacakan tidak menjamin kedua kelompok persis sama, terutama bila peserta sedikit, sehingga karakteristik awal tetap diperiksa dan dilaporkan.

Uji acak berukuran beberapa ribu orang sulit menemukan efek yang terjadi pada satu dari sepuluh ribu pemakai. Itu sebabnya pemantauan setelah pemasaran tetap diperlukan.

Uji acak juga punya bentuk yang lebih dekat dengan praktik, disebut uji pragmatis. Kriteria pesertanya longgar dan perlakuannya mengikuti kebiasaan sehari-hari, sehingga hasilnya lebih mudah diterapkan, dengan harga berkurangnya kendali.

Uji yang dihentikan terlalu cepat karena hasil awal tampak bagus cenderung melebih-lebihkan manfaat. Aturan penghentian ditetapkan sejak awal.

Peserta harus memberi persetujuan setelah mendapat penjelasan, dan penelitian ditinjau komite etik.

Hasil uji acak dibaca bersama siapa yang diikutsertakan. Obat yang diuji pada orang dewasa tanpa penyakit lain belum tentu berperilaku sama pada lansia dengan lima obat sekaligus, dan itulah celah yang diisi studi pada data nyata.

Dengan demikian uji acak dan studi pengamatan bukan pesaing, melainkan dua sumber bukti yang saling mengisi sepanjang umur sebuah obat.

## Basis data

```visual
{"id": "basis", "jenis": "banding", "judul": "Sumber data rutin", "baris": ["Catatan"], "panel": [{"judul": "Klaim", "nilai": ["luas, tanpa detail klinis"], "nada": "warn"}, {"judul": "Rekam medis", "nilai": ["rinci, tidak seragam"], "nada": "info"}, {"judul": "Registri", "nilai": ["terarah, butuh kerja"], "nada": "good"}]}
```

Data klaim, rekam medis elektronik, dan registri memungkinkan mempelajari ribuan hingga jutaan pasien. Data itu mencerminkan praktik nyata tetapi dikumpulkan untuk administrasi atau pelayanan, bukan riset.

```visual
{"id": "mutu_data", "jenis": "alur", "judul": "Sebelum memakai data rutin", "langkah": [{"t": "Periksa kelengkapan", "d": "", "nada": "info"}, {"t": "Validasi definisi kasus", "d": "", "nada": "warn"}, {"t": "Jaga kerahasiaan", "d": "", "nada": "bad"}, {"t": "Nyatakan keterbatasan", "d": "", "nada": "good"}]}
```

Diagnosis yang dikode belum tentu benar, obat yang diresepkan belum tentu diminum, dan obat bebas mungkin tidak tercatat. Definisi kasus perlu divalidasi dan keterbatasan dinyatakan terbuka.

Kerahasiaan pasien dijaga, data dianonimkan bila mungkin, dan pemakaian mengikuti izin yang berlaku.

```visual
{"id": "tingkat", "jenis": "alur", "judul": "Kekuatan bukti umum", "langkah": [{"t": "Laporan kasus", "d": "", "nada": "info"}, {"t": "Potong lintang", "d": "", "nada": "info"}, {"t": "Kasus kontrol dan kohort", "d": "", "nada": "warn"}, {"t": "Uji acak", "d": "", "nada": "good"}]}
```

> [!klinis] Dugaan bukan bukti
> Laporan kasus memicu pertanyaan; studi pembanding menguji apakah pertanyaan itu benar.

> [!warning] Hubungan bukan selalu sebab
> Dua hal yang muncul bersama bisa sama-sama dipengaruhi faktor lain.

Contoh keterbatasan: data klaim mencatat obat ditebus, bukan obat diminum. Bila banyak pasien berhenti minum tetapi tetap menebus, paparan yang dianggap ada sebenarnya tidak ada, sehingga hubungan bisa tampak lebih lemah.

Penyakit yang tidak dibawa ke fasilitas kesehatan tidak akan muncul di data, sehingga kejadian ringan sering kurang tercatat.

Data dari satu rumah sakit rujukan mencerminkan pasien yang lebih berat daripada populasi umum. Kesimpulan diterapkan dengan mengingat hal itu.

Penautan data, misalnya menghubungkan catatan apotek dengan hasil laboratorium, memperkaya informasi tetapi menuntut perlindungan identitas yang ketat dan izin yang sesuai.

Saat menemukan hasil mengejutkan dalam data besar, periksa apakah ada perubahan cara pengodean atau sistem pada periode itu. Banyak lonjakan berasal dari perubahan pencatatan, bukan dari obat.

Data rutin paling berguna bila peneliti lebih dulu menulis pertanyaan dan definisi, baru menarik data. Menjelajah data tanpa rencana mudah menghasilkan hubungan kebetulan yang terlihat meyakinkan hanya karena jumlah pasiennya besar.

## Penerapan: kembali ke tiga laporan gangguan hati

Mulai dengan menilai tiap laporan: waktu mulai obat, obat lain, penyakit hati, dan alkohol. Laporkan ke sistem farmakovigilans. Untuk menguji dugaan, kasus kontrol dari rekam medis adalah langkah efisien, dengan kontrol tanpa gangguan hati dari rumah sakit yang sama.

Bila hubungan tampak, periksa perancu dan bias, lalu perkuat dengan kohort dari basis data yang lebih besar. Sambil menunggu, komite dapat menetapkan pemantauan fungsi hati.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Ingin menilai efek samping sangat jarang. Desain?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Apakah efeknya jarang dan lama munculnya?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Kasus kontrol efisien", "alasan": "Mulai dari yang terkena.", "nada": "good"}, "c": {"tanya": "Ingin mengukur pemakaian saat ini?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Potong lintang", "alasan": "Gambaran sesaat.", "nada": "info"}, "e": {"hasil": "Kohort atau uji acak", "alasan": "Sesuai etik dan biaya.", "nada": "warn"}}}
```

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: obat baru dan gangguan hati", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Ada laporan beberapa pasien gangguan hati setelah obat baru. Langkah studi pertama yang efisien?", "opsi": [{"t": "Kasus kontrol dari pasien dengan dan tanpa gangguan hati", "ke": "b"}, {"t": "Uji acak memaparkan pasien untuk cek bahayanya", "ke": "x1"}]}, "x1": {"hasil": "Tidak etis", "alasan": "Tidak boleh sengaja memaparkan risiko.", "nada": "bad"}, "b": {"tanya": "Ditemukan odds paparan lebih tinggi. Lalu?", "opsi": [{"t": "Periksa perancu dan bias, lalu konfirmasi dengan kohort", "ke": "c"}, {"t": "Simpulkan pasti penyebab", "ke": "x2"}]}, "x2": {"hasil": "Terlalu cepat", "alasan": "Satu studi belum memastikan sebab.", "nada": "warn"}, "c": {"hasil": "Tepat", "alasan": "Bukti diperkuat bertahap.", "nada": "good"}}}
```

Keputusan sementara, misalnya memantau fungsi hati atau membatasi obat untuk pasien dengan penyakit hati, tidak harus menunggu studi selesai, asalkan disebut sebagai kewaspadaan dan ditinjau lagi.

Temuan disampaikan kepada komite dengan menyebut besar hubungan, rentang ketidakpastian, dan keterbatasan, sehingga keputusan mencerminkan kekuatan bukti yang sebenarnya.

## Sudut Dokter

Dokter menyumbang penilaian klinis tiap kasus dan memastikan definisi gangguan hati yang dipakai sesuai praktik.

Dokter juga dapat menyarankan faktor perancu yang perlu dicatat, misalnya riwayat hepatitis, konsumsi alkohol, atau obat lain yang membebani hati.

## Sudut Apoteker

Apoteker menelusuri riwayat obat dari catatan apotek, melaporkan efek samping, dan membantu menyusun definisi paparan.

Keduanya dapat menyusun daftar periksa singkat untuk setiap laporan efek samping agar data yang terkumpul seragam dan siap dipakai untuk penelitian.

## Pola kasus high-yield {highyield}

- Kohort: paparan dulu, hasil belakangan.
- Kasus kontrol: penyakit dulu, telusur paparan.
- Kejadian jarang: kasus kontrol.
- Potong lintang: prevalensi.
- Acak menyeimbangkan perancu.
- Data rutin: cek mutunya.

## Flashcard {kartu}

- [kohort] Apa titik awal studi kohort? :: Status paparan obat
- [kohort] Apa arah waktu studi kohort? :: Paparan ke kejadian
- [kohort] Apa ukuran dari studi kohort? :: Insidensi dan risiko
- [kohort] Apa paparan cocok untuk kohort? :: Paparan yang jarang
- [kohort] Apa bahaya peserta banyak hilang? :: Bias hilang pantau
- [kohort] Apa kelemahan utama studi kohort? :: Mahal dan lama
- [kohort] Apa jenis memakai catatan lampau? :: Kohort retrospektif
- [kohort] Apa rumus insidensi sederhana ini? :: Kasus baru per berisiko
- [kasus kontrol] Apa titik awal kasus kontrol? :: Status penyakit peserta
- [kasus kontrol] Apa kejadian cocok desain ini? :: Penyakit yang jarang
- [kasus kontrol] Apa ukuran hubungan kasus kontrol? :: Odds ratio paparan
- [kasus kontrol] Apa sumber kontrol yang benar? :: Populasi sumber kasus
- [kasus kontrol] Apa bias khas desain ini? :: Bias ingatan peserta
- [kasus kontrol] Apa yang tidak bisa dihitung? :: Insidensi secara langsung
- [kasus kontrol] Apa cara kurangi bias ingatan? :: Pakai catatan apotek
- [kasus kontrol] Apa dilakukan menyamakan umur kontrol? :: Pencocokan atau matching
- [potong lintang] Apa waktu pengukuran studi ini? :: Satu waktu saja
- [potong lintang] Apa ukuran utama potong lintang? :: Angka prevalensi kasus
- [potong lintang] Apa kelemahan urutan sebab akibat? :: Sulit ditentukan arahnya
- [potong lintang] Apa contoh kegunaan desain ini? :: Gambaran pakai obat
- [potong lintang] Apa rumus prevalensi sederhana itu? :: Kasus ada per populasi
- [potong lintang] Apa survei berulang dapat tunjukkan? :: Tren pemakaian obat
- [potong lintang] Apa beda prevalensi dan insidensi? :: Ada lawan baru
- [potong lintang] Apa kelebihan utama desain ini? :: Cepat dan murah
- [uji acak] Apa cara membagi peserta uji? :: Diacak ke kelompok
- [uji acak] Apa manfaat utama pengacakan itu? :: Seimbangkan faktor perancu
- [uji acak] Apa tujuan melakukan pembutaan peserta? :: Kurangi bias harapan
- [uji acak] Apa analisis menurut alokasi awal? :: Niat untuk mengobati
- [uji acak] Apa istilah hasil kondisi ideal? :: Efikasi uji klinis
- [uji acak] Apa istilah hasil pemakaian nyata? :: Efektivitas di lapangan
- [uji acak] Apa alasan uji tak selalu dilakukan? :: Masalah etik biaya
- [uji acak] Apa pembanding dalam uji terkontrol? :: Kelompok kontrol peserta
- [basis data] Apa contoh data rutin kesehatan? :: Klaim dan rekam medis
- [basis data] Apa kelebihan data berukuran besar? :: Jutaan pasien nyata
- [basis data] Apa kekurangan data klaim umumnya? :: Detail klinis kurang
- [basis data] Apa dicek pada definisi kasus? :: Divalidasi lebih dulu
- [basis data] Apa resep belum tentu berarti? :: Obat benar diminum
- [basis data] Apa dijaga saat memakai data? :: Kerahasiaan pasien dijaga
- [basis data] Apa yang mungkin tak tercatat? :: Obat dibeli bebas
- [basis data] Apa sikap terhadap keterbatasan data? :: Dinyatakan dengan terbuka
