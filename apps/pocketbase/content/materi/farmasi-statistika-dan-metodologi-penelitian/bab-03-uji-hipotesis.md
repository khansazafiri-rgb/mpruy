<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Merumuskan hipotesis nol dan alternatif.
- Menafsirkan nilai p dengan benar.
- Membedakan galat tipe I, galat tipe II, dan kuasa.
- Memilih uji t, uji kategorik, atau uji nonparametrik yang sesuai.
- Memisahkan kemaknaan statistik dari manfaat klinis.

## Kasus pembuka

Sebuah penelitian melaporkan bahwa obat baru menurunkan tekanan darah lebih besar daripada obat lama, dengan nilai p 0,03. Selisih rata-ratanya hanya 1 mmHg.

Apakah obat baru perlu segera dipakai menggantikan obat lama?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Uji hipotesis", "d": "memutuskan dari sampel", "anak": [{"t": "Nilai p", "d": "H0", "anak": [{"t": "alfa"}]}, {"t": "Galat", "d": "dua jenis", "anak": [{"t": "kuasa"}]}, {"t": "Uji t", "d": "rerata", "anak": [{"t": "dua kelompok"}]}, {"t": "Kategorik", "d": "proporsi", "anak": [{"t": "chi"}]}, {"t": "Nonparametrik", "d": "peringkat", "anak": [{"t": "miring"}]}]}}
```

Dari sampel kita sering ingin memutuskan sesuatu tentang populasi: apakah dua obat berbeda, apakah suatu faktor berhubungan dengan penyakit. Uji hipotesis memberi aturan untuk memutuskan sambil mengakui bahwa keputusan itu bisa keliru.

```visual
{"id": "alur_s", "jenis": "skema", "judul": "Dari hipotesis ke keputusan: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"nol\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hipotesis</text></g><g data-tip=\"sampel\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Data</text></g><g data-tip=\"tolak/tidak\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Keputusan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga langkah"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"nol\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hipotesis</text></g><g data-tip=\"sampel\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Data</text></g><g data-tip=\"tolak/tidak\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Keputusan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Tidak ada beda"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"nol\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hipotesis</text></g><g data-tip=\"sampel\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Data</text></g><g data-tip=\"tolak/tidak\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Keputusan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Kumpulkan"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"nol\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hipotesis</text></g><g data-tip=\"sampel\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Data</text></g><g data-tip=\"tolak/tidak\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Keputusan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Nyatakan hasil"]}]}
```

Bab ini tidak meminta menurunkan rumus. Yang diperlukan ialah memahami pertanyaan apa yang dijawab sebuah uji, syarat pemakaiannya, dan apa yang tidak dapat dijawabnya. Kesalahan paling mahal dalam praktik jarang berupa salah hitung, melainkan salah tafsir.

Bayangkan melempar sebuah koin dua puluh kali dan memperoleh tujuh belas gambar. Koin yang adil bisa saja menghasilkan itu, tetapi sangat jarang. Karena jarangnya, kita mulai curiga bahwa koin itu tidak adil. Seluruh logika uji hipotesis sudah ada dalam cerita kecil ini: anggap tidak ada yang istimewa, hitung seberapa aneh hasilnya, lalu putuskan.

Perhatikan bahwa kita tidak pernah membuktikan koin itu curang. Kita hanya menyatakan bahwa penjelasan koin adil sulit dipertahankan. Bisa saja kita salah, dan besar peluang salah itulah yang diatur sejak awal.

Bab ini dipakai setiap kali membaca jurnal. Hampir semua artikel penelitian klinik memuat nilai p, dan banyak keputusan formularium bersandar pada angka itu. Karena itu memahami apa yang dikatakan dan tidak dikatakannya sangat penting.

Cara membaca bab ini: setiap kali bertemu sebuah uji, ajukan tiga pertanyaan. Apa yang dibandingkan, jenis data apa yang dipakai, dan apakah pengamatannya berpasangan. Tiga jawaban itu hampir selalu cukup untuk sampai pada pilihan yang benar.

## Hipotesis dan nilai p

```visual
{"id": "hipo", "jenis": "pasangan", "judul": "Dua hipotesis", "pasangan": [{"a": "H0", "b": "tidak ada perbedaan"}, {"a": "H1", "b": "ada perbedaan"}, {"a": "Alfa", "b": "batas galat tipe I"}, {"a": "Nilai p", "b": "seberapa ekstrem data"}, {"a": "Dua arah", "b": "beda ke mana pun"}]}
```

**Hipotesis nol** menyatakan tidak ada perbedaan atau tidak ada hubungan. **Hipotesis alternatif** menyatakan ada. Uji dimulai dengan menganggap hipotesis nol benar, lalu melihat apakah data yang diperoleh masuk akal di bawah anggapan itu.

Cara berpikir ini mirip pengadilan. Terdakwa dianggap tidak bersalah sampai bukti cukup kuat. Bila bukti tidak cukup, putusannya bukan membuktikan tidak bersalah, hanya belum terbukti bersalah.

```visual
{"id": "langkah", "jenis": "alur", "judul": "Langkah uji", "langkah": [{"t": "Rumuskan hipotesis", "d": "", "nada": "info"}, {"t": "Tetapkan alfa", "d": "", "nada": "info"}, {"t": "Hitung statistik uji", "d": "", "nada": "warn"}, {"t": "Dapatkan nilai p", "d": "", "nada": "warn"}, {"t": "Putuskan dan tafsirkan", "d": "", "nada": "good"}]}
```

**Nilai p** ialah peluang memperoleh hasil seekstrem yang diamati, atau lebih ekstrem, bila hipotesis nol benar. Nilai p kecil berarti data seperti itu jarang terjadi di dunia tanpa perbedaan, sehingga hipotesis nol menjadi kurang masuk akal.

```visual
{"id": "arti_p", "jenis": "banding", "judul": "Arti nilai p", "baris": ["Benar atau tidak"], "panel": [{"judul": "Peluang data seekstrem ini bila H0 benar", "nilai": ["benar"], "nada": "good"}, {"judul": "Peluang H0 benar", "nilai": ["salah"], "nada": "bad"}, {"judul": "Besar manfaat klinis", "nilai": ["salah"], "nada": "bad"}]}
```

Nilai p bukan peluang hipotesis nol benar, bukan peluang hasil terjadi karena kebetulan semata, dan bukan ukuran besar manfaat. Dua penelitian dengan efek sama dapat menghasilkan nilai p berbeda hanya karena jumlah pesertanya berbeda.

Batas yang lazim dipakai ialah alfa 0,05. Angka itu kesepakatan, bukan hukum alam. Hasil dengan p 0,049 dan p 0,051 hampir sama kuat buktinya, walaupun satu disebut bermakna dan yang lain tidak.

Uji **dua arah** memeriksa perbedaan ke mana pun, lebih baik maupun lebih buruk. Uji satu arah hanya sah bila arah sebaliknya tidak mungkin atau tidak relevan, dan harus diputuskan sebelum melihat data.

Bila banyak hipotesis diuji sekaligus, peluang memperoleh setidaknya satu hasil bermakna karena kebetulan naik. Dua puluh uji pada data tanpa perbedaan diperkirakan menghasilkan satu yang lolos batas 0,05. Koreksi Bonferroni membagi alfa dengan jumlah uji.

```visual
{"id": "kalk_bonf", "jenis": "kalkulator", "judul": "Koreksi Bonferroni", "input": [{"k": "a", "l": "Alfa total", "v": 50, "u": "per 1000"}, {"k": "m", "l": "Jumlah uji", "v": 5, "u": ""}], "langkah": [], "hasil": {"l": "Alfa tiap uji", "f": "a/m", "u": "per 1000", "catatan": "Alfa dibagi jumlah uji."}, "contoh": [{"nama": "lain", "nilai": {"a": 50, "m": 10}}]}
```

Nilai p dan interval kepercayaan saling berhubungan. Bila interval 95 persen untuk selisih rerata tidak memuat nol, uji dua arah pada alfa 0,05 bermakna. Interval lebih informatif karena memperlihatkan kisaran besar efek yang masih masuk akal.

```visual
{"id": "ci_p", "jenis": "alur", "judul": "Interval selisih dan keputusan", "langkah": [{"t": "Hitung interval 95%", "d": "", "nada": "info"}, {"t": "Memuat nol?", "d": "", "nada": "warn"}, {"t": "Ya: tidak bermakna", "d": "", "nada": "bad"}, {"t": "Tidak: bermakna", "d": "", "nada": "good"}]}
```

Contoh: dalam sebuah penelitian, dua kelompok masing-masing berisi dua puluh pasien, dan selisih tekanan darahnya 5 mmHg dengan nilai p 0,20. Kesimpulan yang tepat ialah bahwa data belum cukup untuk menyatakan ada perbedaan. Menulis kedua obat sama efektif adalah lompatan yang tidak didukung.

Bila peneliti ingin menyatakan dua obat setara atau tidak lebih buruk, diperlukan rancangan khusus, yaitu uji kesetaraan atau noninferioritas, dengan batas selisih yang ditetapkan lebih dulu. Uji perbedaan biasa tidak dapat melakukan tugas itu.

Urutan berpikir yang sehat ialah melihat besar efek, lalu interval kepercayaannya, baru nilai p. Angka p hanyalah salah satu petunjuk.

Perlu diingat pula bahwa penelitian dengan hasil bermakna lebih mudah diterbitkan daripada yang tidak. Akibatnya bukti yang beredar dapat tampak lebih meyakinkan daripada kenyataan, sehingga pendaftaran penelitian dan pelaporan semua hasil menjadi penting.

```visual
{"id": "multi", "jenis": "alur", "judul": "Bahaya banyak uji", "langkah": [{"t": "Banyak hipotesis", "d": "", "nada": "info"}, {"t": "Sebagian lolos kebetulan", "d": "", "nada": "bad"}, {"t": "Koreksi atau tetapkan dulu", "d": "", "nada": "good"}]}
```

Masalah banyak uji tidak selalu kelihatan. Memeriksa banyak hasil, banyak subkelompok, banyak titik waktu, atau mengintip data berulang kali sebelum selesai, semuanya menambah kesempatan memperoleh hasil yang tampak bermakna secara kebetulan. Temuan dari subkelompok yang tidak direncanakan sebaiknya dianggap gagasan untuk diuji pada penelitian berikutnya, bukan kesimpulan.

## Galat tipe I dan II

```visual
{"id": "matriks", "jenis": "banding", "judul": "Keputusan lawan kenyataan", "baris": ["Hasil"], "panel": [{"judul": "Tolak H0, H0 benar", "nilai": ["galat tipe I"], "nada": "bad"}, {"judul": "Terima, H0 salah", "nilai": ["galat tipe II"], "nada": "warn"}, {"judul": "Keputusan cocok", "nilai": ["tepat"], "nada": "good"}]}
```

Karena keputusan diambil dari sampel, ada dua cara keliru. **Galat tipe I** ialah menolak hipotesis nol yang sebenarnya benar, semacam alarm palsu. Peluangnya dibatasi oleh alfa. **Galat tipe II** ialah gagal menolak hipotesis nol yang sebenarnya salah, artinya perbedaan nyata terlewat. Peluangnya disebut beta.

```visual
{"id": "galat_s", "jenis": "skema", "judul": "Dua jenis galat: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"alarm palsu\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tipe I</text></g><g data-tip=\"terlewat\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tipe II</text></g><g data-tip=\"1 - beta\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kuasa</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Dua risiko"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"alarm palsu\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tipe I</text></g><g data-tip=\"terlewat\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tipe II</text></g><g data-tip=\"1 - beta\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kuasa</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "bad", "butir": ["Menolak H0 benar"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"alarm palsu\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tipe I</text></g><g data-tip=\"terlewat\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tipe II</text></g><g data-tip=\"1 - beta\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kuasa</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Gagal menolak H0 salah"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"alarm palsu\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tipe I</text></g><g data-tip=\"terlewat\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tipe II</text></g><g data-tip=\"1 - beta\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kuasa</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Peluang menemukan beda"]}]}
```

**Kuasa** ialah satu dikurangi beta, yaitu peluang menemukan perbedaan yang memang ada. Penelitian biasanya dirancang dengan kuasa 80 atau 90 persen.

```visual
{"id": "kalk_kuasa", "jenis": "kalkulator", "judul": "Kuasa uji", "input": [{"k": "b", "l": "Beta", "v": 20, "u": "persen"}], "langkah": [], "hasil": {"l": "Kuasa", "f": "100-b", "u": "persen", "catatan": "Satu kurang beta."}, "contoh": [{"nama": "lain", "nilai": {"b": 10}}]}
```

```visual
{"id": "kuasa", "jenis": "pasangan", "judul": "Yang menaikkan kuasa", "pasangan": [{"a": "Sampel", "b": "diperbesar"}, {"a": "Efek", "b": "lebih besar"}, {"a": "Variasi", "b": "diperkecil"}, {"a": "Alfa", "b": "dilonggarkan"}, {"a": "Desain", "b": "berpasangan"}]}
```

Kuasa naik bila sampel diperbesar, efek yang dicari lebih besar, variasi data lebih kecil, atau alfa dilonggarkan. Memperkecil alfa tanpa menambah sampel menurunkan galat tipe I tetapi menaikkan galat tipe II.

Akibat dua galat berbeda menurut keadaan. Pada obat yang berisiko, menerima obat tak berguna sangat merugikan sehingga alfa dijaga ketat. Pada skrining awal calon obat, melewatkan kandidat baik mungkin lebih mahal.

Hasil tidak bermakna dari penelitian kecil tidak membuktikan tidak ada perbedaan. Mungkin kuasanya terlalu rendah untuk melihatnya. Tidak adanya bukti bukan bukti tidak adanya.

Karena itu besar sampel dihitung sebelum penelitian dimulai, berdasarkan selisih terkecil yang dianggap penting secara klinis, variasi data, alfa, dan kuasa yang diinginkan.

Mudahnya, bayangkan alarm kebakaran. Alarm yang terlalu peka sering berbunyi saat orang memasak, itulah galat tipe I. Alarm yang kurang peka diam saat ada api, itulah galat tipe II. Menyetel alarm agar lebih jarang berbunyi palsu membuatnya juga lebih mungkin melewatkan api kecil.

Satu-satunya cara memperbaiki keduanya sekaligus ialah memperoleh informasi lebih banyak, yaitu sampel yang lebih besar atau pengukuran yang lebih teliti.

Contoh perencanaan: peneliti memutuskan selisih 5 mmHg sebagai yang terkecil yang berarti, memperkirakan simpang baku 10, memilih alfa 0,05 dan kuasa 80 persen, lalu menghitung jumlah peserta. Bila selisih yang dicari diperkecil menjadi separuh, jumlah peserta yang diperlukan menjadi sekitar empat kali.

Peserta yang keluar di tengah jalan mengurangi kuasa, sehingga jumlah awal biasanya ditambah sebagai cadangan.

Ingat pula bahwa galat acak berbeda dari bias. Alfa dan beta hanya mengatur kesalahan akibat kebetulan pengambilan sampel. Alat ukur yang keliru, kelompok yang sejak awal tidak setara, atau peneliti yang tahu siapa mendapat obat apa dapat menghasilkan kesimpulan salah walaupun nilai p sangat kecil.

Bab tentang desain penelitian akan membahas cara mencegah bias, karena tidak ada uji statistik yang dapat memperbaikinya sesudah data terkumpul.

## Uji t

```visual
{"id": "jenis_t", "jenis": "banding", "judul": "Jenis uji t", "baris": ["Dipakai bila"], "panel": [{"judul": "Satu sampel", "nilai": ["dibanding nilai acuan"], "nada": "info"}, {"judul": "Dua kelompok bebas", "nilai": ["orang berbeda"], "nada": "good"}, {"judul": "Berpasangan", "nilai": ["orang sama dua kali"], "nada": "warn"}]}
```

**Uji t** membandingkan rerata. Uji satu sampel membandingkan rerata sampel dengan nilai acuan. Uji dua sampel bebas membandingkan rerata dua kelompok orang yang berbeda. Uji berpasangan membandingkan dua pengukuran pada orang yang sama atau pada pasangan yang dicocokkan.

```visual
{"id": "kalk_selisih", "jenis": "kalkulator", "judul": "Selisih rerata", "input": [{"k": "a", "l": "Rerata A", "v": 140, "u": "mmHg"}, {"k": "b", "l": "Rerata B", "v": 132, "u": "mmHg"}], "langkah": [], "hasil": {"l": "Selisih", "f": "a-b", "u": "mmHg", "catatan": "A dikurangi B."}, "contoh": [{"nama": "lain", "nilai": {"a": 90, "b": 95}}]}
```

Statistik t pada dasarnya selisih dibagi galat bakunya. Selisih besar, variasi kecil, dan sampel banyak membuat nilai t membesar dan nilai p mengecil.

```visual
{"id": "syarat_t", "jenis": "alur", "judul": "Periksa sebelum uji t", "langkah": [{"t": "Data numerik", "d": "", "nada": "info"}, {"t": "Sebaran kira-kira normal", "d": "", "nada": "warn"}, {"t": "Pengamatan bebas", "d": "", "nada": "warn"}, {"t": "Varians dipertimbangkan", "d": "", "nada": "good"}]}
```

Syarat pokoknya ialah data numerik, pengamatan saling bebas di dalam kelompok, dan sebaran yang tidak terlalu jauh dari normal, terutama pada sampel kecil. Bila varians kedua kelompok sangat berbeda, dipakai versi Welch.

Memakai uji bebas pada data berpasangan membuang informasi, karena variasi antarorang yang seharusnya hilang tetap ikut dihitung. Memakai uji berpasangan pada orang berbeda sama sekali tidak sah.

Untuk tiga kelompok atau lebih, uji t berulang menggandakan peluang alarm palsu. Dipakai analisis varians atau ANOVA, lalu bila bermakna dilakukan uji lanjut untuk mengetahui pasangan mana yang berbeda.

Contoh berpasangan: tekanan darah dua belas pasien diukur sebelum dan sesudah diet. Yang dianalisis ialah selisih tiap orang, lalu diuji apakah rerata selisih itu berbeda dari nol. Dengan cara ini perbedaan besar antarorang dalam tekanan darah awal tidak mengaburkan efek diet.

Contoh bebas: pasien dibagi acak ke dua kelompok obat, lalu tekanan darah akhir dibandingkan. Tidak ada pasangan alami antara pasien di kelompok satu dan kelompok lain, sehingga dipakai uji dua sampel bebas.

Memeriksa normalitas pada sampel kecil sulit karena uji normalitas lemah. Gambar titik dan pengetahuan tentang variabel itu sering lebih berguna. Pada sampel besar, uji t cukup tahan terhadap penyimpangan sedang berkat teorema limit pusat.

Perhatikan satuan analisis. Mengukur dua mata atau beberapa gigi pada satu orang lalu memperlakukannya sebagai pengamatan bebas membesarkan jumlah sampel secara semu.

Sampai di sini pembahasan menyangkut data numerik. Banyak pertanyaan klinis justru berujung pada jawaban ya atau tidak, seperti sembuh, kambuh, atau mengalami efek samping, sehingga diperlukan alat yang berbeda.

## Uji kategorik

Bila hasilnya berupa kategori, misalnya sembuh atau tidak, yang dibandingkan ialah proporsi. Data disusun dalam tabel kontingensi.

```visual
{"id": "kategori", "jenis": "banding", "judul": "Uji data kategorik", "baris": ["Dipakai bila"], "panel": [{"judul": "Chi kuadrat", "nilai": ["tabel frekuensi cukup besar"], "nada": "info"}, {"judul": "Fisher", "nilai": ["frekuensi harapan kecil"], "nada": "warn"}, {"judul": "McNemar", "nilai": ["data berpasangan"], "nada": "good"}]}
```

**Uji chi kuadrat** membandingkan frekuensi yang diamati dengan frekuensi yang diharapkan bila tidak ada hubungan. Makin jauh keduanya, makin besar statistiknya.

```visual
{"id": "kalk_harapan", "jenis": "kalkulator", "judul": "Frekuensi harapan", "input": [{"k": "b", "l": "Total baris", "v": 40, "u": ""}, {"k": "k", "l": "Total kolom", "v": 50, "u": ""}, {"k": "n", "l": "Total semua", "v": 100, "u": ""}], "langkah": [], "hasil": {"l": "E", "f": "b*k/n", "u": "", "catatan": "Baris kali kolom dibagi total."}, "contoh": [{"nama": "lain", "nilai": {"b": 30, "k": 20, "n": 60}}]}
```

Frekuensi harapan tiap sel ialah total baris dikali total kolom dibagi total semua. Bila ada frekuensi harapan kecil, lazimnya di bawah lima, pendekatan chi kuadrat kurang tepat dan dipakai uji eksak Fisher.

Untuk data berpasangan, misalnya orang yang sama dinilai sebelum dan sesudah, dipakai uji McNemar yang memperhatikan mereka yang berubah status.

Uji chi kuadrat memberi tahu apakah ada hubungan, bukan seberapa kuat. Kekuatan hubungan dilaporkan dengan selisih risiko, risiko relatif, atau rasio odds beserta intervalnya.

Contoh tabel: dari 50 pasien yang memakai obat A, 35 sembuh, dan dari 50 pasien obat B, 25 sembuh. Proporsinya 70 dan 50 persen, selisih 20 poin persen. Uji chi kuadrat menanyakan apakah selisih sebesar itu masuk akal muncul bila sebenarnya kedua obat sama.

Dari angka yang sama, risiko relatif sembuh ialah 1,4 dan jumlah yang perlu diobati agar satu orang tambahan sembuh ialah lima. Angka seperti itu membantu dokter dan pasien menimbang, sesuatu yang tidak diberikan nilai p.

Perhatikan bahwa chi kuadrat dihitung dari jumlah orang, bukan dari persen. Memasukkan persen ke dalam rumus memberi hasil yang salah karena ukuran sampel hilang.

Bila kategori berurutan, misalnya tidak ada, ringan, berat, ada uji tren yang memanfaatkan urutan itu sehingga lebih peka daripada chi kuadrat biasa.

## Uji nonparametrik

Uji t bergantung pada asumsi tentang bentuk sebaran. Bila data sangat miring, berskala ordinal, atau sampel sangat kecil, dipakai **uji nonparametrik** yang bekerja dengan peringkat.

```visual
{"id": "nonpar", "jenis": "pasangan", "judul": "Padanan nonparametrik", "pasangan": [{"a": "t bebas", "b": "Mann-Whitney"}, {"a": "t berpasangan", "b": "Wilcoxon"}, {"a": "ANOVA", "b": "Kruskal-Wallis"}, {"a": "Pearson", "b": "Spearman"}, {"a": "Data ordinal", "b": "pakai peringkat"}]}
```

Mann-Whitney membandingkan dua kelompok bebas, Wilcoxon peringkat bertanda untuk data berpasangan, dan Kruskal-Wallis untuk tiga kelompok atau lebih. Spearman mengukur hubungan monoton berdasarkan peringkat.

Keunggulannya ialah tahan terhadap pencilan dan tidak menuntut normal. Harganya, bila data sebenarnya normal, kuasanya sedikit lebih rendah daripada uji parametrik, dan hasilnya lebih sulit diterjemahkan menjadi selisih rerata.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Uji mana yang dipakai?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Data hasilnya numerik?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "k"}]}, "b": {"tanya": "Sebaran kira-kira normal?", "opsi": [{"t": "Ya", "ke": "t"}, {"t": "Tidak", "ke": "n"}]}, "t": {"hasil": "Uji t atau ANOVA", "alasan": "Sesuai jumlah kelompok.", "nada": "good"}, "n": {"hasil": "Nonparametrik", "alasan": "Pakai peringkat.", "nada": "warn"}, "k": {"tanya": "Pengamatan berpasangan?", "opsi": [{"t": "Ya", "ke": "m"}, {"t": "Tidak", "ke": "c"}]}, "m": {"hasil": "McNemar", "alasan": "Orang yang sama.", "nada": "good"}, "c": {"hasil": "Chi kuadrat atau Fisher", "alasan": "Lihat frekuensi harapan.", "nada": "good"}}}
```

> [!klinis] Bermakna belum tentu penting
> Dengan sampel sangat besar, selisih yang sangat kecil pun dapat bermakna statistik.

> [!warning] Jangan berburu nilai p
> Mencoba banyak uji sampai ada yang lolos membuat hasil tidak dapat dipercaya.

Contoh: skor nyeri sepuluh pasien obat A dan sepuluh pasien obat B. Skor berskala ordinal dan sampelnya kecil, sehingga Mann-Whitney wajar dipilih. Laporannya menyertakan median dan rentang antarkuartil tiap kelompok, bukan rerata saja.

Memilih uji sebaiknya ditetapkan dalam rencana analisis sebelum data dikumpulkan. Mengganti uji setelah melihat mana yang memberi p lebih kecil adalah bentuk berburu nilai p.

Hasil uji peringkat dapat dilaporkan bersama ukuran efek yang mudah dipahami, misalnya selisih median beserta intervalnya, atau peluang bahwa seorang dari kelompok pertama memiliki nilai lebih tinggi daripada seorang dari kelompok kedua.

Bila data miring tetapi positif, transformasi logaritma lalu uji t juga merupakan pilihan yang sah, dengan hasil ditafsirkan sebagai rasio rerata geometrik.

Apa pun pilihannya, tuliskan dengan jelas uji yang dipakai dan alasannya agar pembaca dapat menilai sendiri kelayakannya.

## Penerapan: kembali ke obat baru

Selisih 1 mmHg dengan p 0,03 berarti perbedaan itu sulit dijelaskan oleh kebetulan saja, bukan berarti penting bagi pasien. Periksa interval selisihnya, efek samping, biaya, dan hasil klinis yang sesungguhnya sebelum memutuskan.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: obat baru lebih baik?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Uji menunjukkan p = 0,03 dengan selisih tekanan darah 1 mmHg. Kesimpulan?", "opsi": [{"t": "Bermakna statistik, manfaat klinis dinilai terpisah", "ke": "b"}, {"t": "Obat pasti sangat bermanfaat", "ke": "x1"}]}, "x1": {"hasil": "Keliru", "alasan": "Nilai p tidak mengukur besar manfaat.", "nada": "bad"}, "b": {"tanya": "Apa yang diperiksa berikutnya?", "opsi": [{"t": "Besar efek, interval, dan efek samping", "ke": "c"}, {"t": "Hanya nilai p", "ke": "x2"}]}, "x2": {"hasil": "Kurang", "alasan": "Keputusan klinis perlu lebih dari satu angka.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Timbang manfaat dan risiko.", "nada": "good"}}}
```

Bayangkan pula pasien bertanya apakah ia perlu pindah ke obat baru. Jawaban yang jujur: penurunannya rata-rata hanya sedikit lebih besar, terlalu kecil untuk terasa, sehingga keputusan lebih ditentukan oleh harga, kenyamanan, dan efek samping.

Jangan lupa bahwa keputusan akhir juga mempertimbangkan pilihan pasien. Dua orang dengan angka yang sama dapat memilih berbeda karena menilai manfaat kecil dan kerepotan dengan cara yang berbeda, dan keduanya sama-sama masuk akal.

## Sudut Dokter

Dokter bertanya apakah selisih yang dilaporkan cukup besar untuk mengubah keadaan pasien, apakah pesertanya mirip dengan pasien yang dihadapi, dan apakah hasil yang diukur memang yang penting, misalnya kejadian stroke, bukan hanya angka laboratorium.

## Sudut Apoteker

Apoteker yang menelaah usulan obat untuk formularium memeriksa besar efek dan intervalnya, bukan hanya tanda bermakna. Ia juga memperhatikan apakah analisis yang dipakai sesuai jenis data dan apakah hipotesis ditetapkan sebelum penelitian.

Saat menyusun ringkasan untuk panitia, apoteker dapat menampilkan satu tabel berisi besar efek, interval, jumlah yang perlu diobati, efek samping utama, dan biaya, sehingga keputusan tidak digantungkan pada satu bintang penanda bermakna.

Sebagai latihan, ambil abstrak satu artikel, temukan hipotesis nolnya, jenis data hasilnya, uji yang dipakai, besar efek, dan intervalnya, lalu tulis satu kalimat kesimpulan yang tidak melebih-lebihkan temuan.

Kebiasaan itu jauh lebih berguna daripada menghafal nama uji tanpa tahu pertanyaan yang dijawabnya.

Bila ragu, minta bantuan ahli statistik sejak tahap perencanaan, bukan setelah data terkumpul, karena banyak masalah rancangan tidak dapat diperbaiki kemudian.

## Pola kasus high-yield {highyield}

- Nilai p dihitung dengan anggapan H0 benar.
- Tipe I alarm palsu, tipe II terlewat.
- Dua kelompok orang berbeda: t bebas.
- Orang sama dua kali: berpasangan.
- Harapan kecil: Fisher.
- Miring atau ordinal: nonparametrik.

## Flashcard {kartu}

- [hipotesis dan nilai p] Apa isi dari hipotesis nol? :: Tidak ada perbedaan nyata
- [hipotesis dan nilai p] Apa isi dari hipotesis alternatif? :: Ada perbedaan atau hubungan
- [hipotesis dan nilai p] Apa arti nilai p sebenarnya? :: Peluang data bila H0
- [hipotesis dan nilai p] Apa batas alfa yang lazim? :: Nol koma nol lima
- [hipotesis dan nilai p] Apa nilai p mengukur manfaat? :: Tidak mengukur besar efek
- [hipotesis dan nilai p] Apa arti uji dua arah? :: Memeriksa beda ke mana
- [hipotesis dan nilai p] Apa koreksi untuk banyak uji? :: Koreksi Bonferroni pada alfa
- [hipotesis dan nilai p] Apa tanda interval selisih bermakna? :: Tidak memuat angka nol
- [galat tipe I dan II] Apa arti galat tipe I? :: Menolak H0 yang benar
- [galat tipe I dan II] Apa arti galat tipe II? :: Melewatkan beda yang nyata
- [galat tipe I dan II] Apa lambang peluang tipe II? :: Disebut dengan huruf beta
- [galat tipe I dan II] Apa rumus kuasa sebuah uji? :: Satu dikurangi nilai beta
- [galat tipe I dan II] Apa kuasa yang lazim dirancang? :: Delapan puluh persen lebih
- [galat tipe I dan II] Apa menaikkan kuasa sebuah uji? :: Memperbesar jumlah sampel penelitian
- [galat tipe I dan II] Apa makna hasil tak bermakna? :: Belum tentu tanpa beda
- [galat tipe I dan II] Apa dihitung sebelum penelitian dimulai? :: Besar sampel yang diperlukan
- [uji t] Apa yang dibandingkan uji t? :: Rerata dari data numerik
- [uji t] Apa uji untuk orang sama? :: Uji t secara berpasangan
- [uji t] Apa uji dua kelompok berbeda? :: Uji t sampel bebas
- [uji t] Apa versi untuk varians berbeda? :: Uji Welch yang disesuaikan
- [uji t] Apa uji untuk tiga kelompok? :: Analisis varians atau ANOVA
- [uji t] Apa risiko uji t berulang? :: Alarm palsu makin bertambah
- [uji t] Apa dasar dari statistik t? :: Selisih dibagi galat baku
- [uji t] Apa syarat data uji t? :: Numerik dan hampir normal
- [uji kategorik] Apa uji utama data proporsi? :: Uji chi kuadrat frekuensi
- [uji kategorik] Apa rumus frekuensi harapan sel? :: Baris kali kolom dibagi
- [uji kategorik] Apa uji bila harapan kecil? :: Uji eksak dari Fisher
- [uji kategorik] Apa uji kategorik data berpasangan? :: Uji McNemar untuk perubahan
- [uji kategorik] Apa chi kuadrat ukur kekuatan? :: Tidak hanya keberadaan hubungan
- [uji kategorik] Apa ukuran kekuatan hubungan kategorik? :: Risiko relatif atau odds
- [uji kategorik] Apa nama tabel data kategorik? :: Tabel kontingensi baris kolom
- [uji kategorik] Apa batas harapan sel lazim? :: Sekitar di bawah lima
- [uji nonparametrik] Apa dasar uji nonparametrik itu? :: Peringkat dari nilai data
- [uji nonparametrik] Apa padanan uji t bebas? :: Uji dari Mann Whitney
- [uji nonparametrik] Apa padanan uji t berpasangan? :: Wilcoxon untuk peringkat bertanda
- [uji nonparametrik] Apa padanan nonparametrik dari ANOVA? :: Uji dari Kruskal Wallis
- [uji nonparametrik] Apa padanan korelasi dari Pearson? :: Korelasi peringkat menurut Spearman
- [uji nonparametrik] Apa keunggulan uji berbasis peringkat? :: Tahan terhadap nilai ekstrem
- [uji nonparametrik] Apa kelemahan uji berbasis peringkat? :: Kuasa sedikit lebih rendah
- [uji nonparametrik] Apa data cocok uji peringkat? :: Ordinal atau sangat miring
