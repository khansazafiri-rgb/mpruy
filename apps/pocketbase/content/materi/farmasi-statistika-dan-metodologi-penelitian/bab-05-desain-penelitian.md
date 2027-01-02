<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Membedakan potong lintang, kasus kontrol, dan kohort.
- Menjelaskan pengaman dalam uji klinik acak.
- Mengenali jenis bias dan cara mencegahnya.
- Membedakan validitas internal dan eksternal.
- Menyusun pertanyaan penelitian dengan PICO dan FINER.

## Kasus pembuka

Sebuah iklan menyatakan bahwa orang yang rutin minum suplemen tertentu memiliki daya ingat lebih baik. Datanya berasal dari kuesioner pada pembeli setia produk itu.

Seberapa kuat bukti tersebut?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Desain", "d": "cara menjawab", "anak": [{"t": "Observasi", "d": "amati", "anak": [{"t": "kohort"}]}, {"t": "Uji klinik", "d": "intervensi", "anak": [{"t": "acak"}]}, {"t": "Bias", "d": "galat arah", "anak": [{"t": "seleksi"}]}, {"t": "Validitas", "d": "sahih", "anak": [{"t": "luar dalam"}]}, {"t": "Pertanyaan", "d": "PICO", "anak": [{"t": "FINER"}]}]}}
```

Analisis secanggih apa pun tidak dapat menyelamatkan rancangan yang keliru. Desain menentukan pertanyaan apa yang dapat dijawab, kesalahan apa yang mungkin menyusup, dan seberapa jauh hasil boleh dipercaya. Bab ini memberi peta untuk memilih dan menilai rancangan.

Cara paling mudah memahami desain ialah bertanya dua hal. Apakah peneliti hanya mengamati atau ikut memberi perlakuan? Dari mana penelusuran dimulai, dari pajanan, dari hasil, atau dari keadaan keduanya pada satu saat? Jawaban dua pertanyaan itu sudah menentukan nama rancangannya.

Kita akan mulai dari pengamatan, karena itu yang paling banyak ditemui. Setelah itu dibahas uji klinik, lalu bias yang mengancam semua rancangan, ukuran mutu berupa validitas, dan akhirnya cara merumuskan pertanyaan yang layak diteliti.

Bayangkan seorang apoteker melihat bahwa beberapa pasien yang memakai suatu obat batuk mengeluh jantung berdebar. Dari pengamatan itu dapat lahir beberapa penelitian dengan rancangan berbeda: mencatat semua pengguna hari ini, menelusuri riwayat obat pada mereka yang berdebar, atau mengikuti pengguna baru ke depan. Ketiganya menjawab pertanyaan yang sedikit berbeda.

Perlu diingat sejak awal bahwa tidak ada satu rancangan pun yang paling baik untuk semua keadaan. Yang ada ialah rancangan yang paling sesuai dengan pertanyaan, waktu, biaya, dan etika yang dihadapi.

Satu latihan yang berguna sebelum membaca lebih jauh: untuk setiap berita kesehatan, coba tebak rancangannya. Kata para peneliti mengikuti selama sepuluh tahun menunjuk pada kohort, kata responden ditanya menunjuk pada survei satu waktu, dan kata dibagi secara acak menunjuk pada uji klinik.

## Studi observasional

```visual
{"id": "obs", "jenis": "banding", "judul": "Studi observasional", "baris": ["Arah"], "panel": [{"judul": "Potong lintang", "nilai": ["satu waktu"], "nada": "info"}, {"judul": "Kasus kontrol", "nilai": ["dari hasil ke pajanan"], "nada": "warn"}, {"judul": "Kohort", "nilai": ["dari pajanan ke hasil"], "nada": "good"}]}
```

Pada **studi observasional** peneliti tidak mengatur siapa terpajan. Ia hanya mengamati apa yang terjadi secara alami. Karena pajanan dipilih oleh keadaan hidup orang itu sendiri, kelompok yang dibandingkan sering berbeda dalam banyak hal lain.

**Potong lintang** mengukur pajanan dan hasil pada saat yang sama. Ia cepat, murah, dan tepat untuk menghitung prevalensi, yaitu proporsi orang yang mengalami suatu keadaan pada waktu tertentu. Kelemahannya, urutan waktu sering tidak jelas. Apakah kurang olahraga menyebabkan nyeri sendi, atau nyeri sendi menyebabkan orang berhenti berolahraga?

```visual
{"id": "kalk_prev", "jenis": "kalkulator", "judul": "Prevalensi", "input": [{"k": "k", "l": "Kasus saat ini", "v": 50, "u": "orang"}, {"k": "n", "l": "Populasi", "v": 500, "u": "orang"}], "langkah": [], "hasil": {"l": "Prevalensi", "f": "k*100/n", "u": "persen", "catatan": "Kasus dibagi populasi."}, "contoh": [{"nama": "lain", "nilai": {"k": 12, "n": 60}}]}
```

**Kasus kontrol** dimulai dari orang yang sudah sakit, disebut kasus, dan orang yang tidak sakit, disebut kontrol. Riwayat pajanan keduanya ditelusuri ke belakang. Rancangan ini efisien untuk penyakit jarang dan masa laten panjang, karena tidak perlu menunggu kasus muncul.

Ukuran yang diperoleh ialah rasio odds. Insidens tidak dapat dihitung langsung karena jumlah kasus dan kontrol ditentukan peneliti. Pemilihan kontrol adalah titik paling rawan: kontrol harus berasal dari populasi yang sama yang akan menghasilkan kasus bila mereka sakit.

**Kohort** mengikuti orang yang terpajan dan tidak terpajan ke depan lalu menghitung siapa yang sakit. Urutan waktunya jelas, insidens dan risiko relatif dapat dihitung, dan satu kohort dapat meneliti banyak hasil. Biayanya besar, waktunya lama, dan peserta dapat hilang.

```visual
{"id": "kohort_s", "jenis": "skema", "judul": "Alur kohort: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"diukur dulu\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pajanan</text></g><g data-tip=\"waktu\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Diikuti</text></g><g data-tip=\"muncul\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hasil</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Maju waktu"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"diukur dulu\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pajanan</text></g><g data-tip=\"waktu\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Diikuti</text></g><g data-tip=\"muncul\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hasil</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Siapa terpajan"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"diukur dulu\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pajanan</text></g><g data-tip=\"waktu\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Diikuti</text></g><g data-tip=\"muncul\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hasil</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Tunggu"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"diukur dulu\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pajanan</text></g><g data-tip=\"waktu\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Diikuti</text></g><g data-tip=\"muncul\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hasil</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Hitung insidens"]}]}
```

Kohort dapat pula retrospektif, yaitu memakai catatan lama untuk menentukan pajanan di masa lalu dan hasil sesudahnya. Yang membedakannya dari kasus kontrol bukan arah waktu pencarian data, melainkan dari mana kelompok dibentuk: kohort dibentuk menurut pajanan, kasus kontrol menurut hasil.

```visual
{"id": "kalk_rr", "jenis": "kalkulator", "judul": "Risiko relatif", "input": [{"k": "a", "l": "Sakit terpajan", "v": 20, "u": ""}, {"k": "n1", "l": "Total terpajan", "v": 100, "u": ""}, {"k": "c", "l": "Sakit tak terpajan", "v": 10, "u": ""}, {"k": "n0", "l": "Total tak terpajan", "v": 100, "u": ""}], "langkah": [], "hasil": {"l": "RR", "f": "(a/n1)/(c/n0)", "u": "", "catatan": "Insidens dibagi insidens."}, "contoh": [{"nama": "lain", "nilai": {"a": 30, "n1": 200, "c": 10, "n0": 200}}]}
```

Contoh: dari 100 perokok, 20 mengalami penyakit, dan dari 100 bukan perokok, 10. Insidens 20 dan 10 persen memberi risiko relatif 2.

```visual
{"id": "ukuran", "jenis": "pasangan", "judul": "Desain dan ukurannya", "pasangan": [{"a": "Potong lintang", "b": "prevalensi"}, {"a": "Kohort", "b": "risiko relatif"}, {"a": "Kasus kontrol", "b": "rasio odds"}, {"a": "Uji acak", "b": "efek intervensi"}, {"a": "Laporan kasus", "b": "gambaran awal"}]}
```

Laporan kasus dan seri kasus menggambarkan pengamatan pada satu atau beberapa pasien tanpa pembanding. Nilainya besar untuk memunculkan dugaan, misalnya efek samping baru, tetapi tidak dapat membuktikannya.

```visual
{"id": "tingkat", "jenis": "alur", "judul": "Tangga kekuatan bukti", "langkah": [{"t": "Laporan kasus", "d": "", "nada": "bad"}, {"t": "Kasus kontrol dan kohort", "d": "", "nada": "warn"}, {"t": "Uji acak", "d": "", "nada": "good"}, {"t": "Tinjauan sistematis", "d": "", "nada": "good"}]}
```

Tangga bukti hanya pedoman kasar. Kohort yang dirancang rapi dapat lebih meyakinkan daripada uji acak yang buruk, dan tinjauan sistematis hanya sebaik penelitian yang dikumpulkannya.

Contoh kasus kontrol: peneliti ingin tahu apakah suatu pajanan terkait dengan cacat lahir yang sangat jarang. Mengikuti seratus ribu ibu hamil akan mahal dan lama. Lebih efisien mengumpulkan ibu yang bayinya mengalami cacat itu, memilih ibu pembanding dari wilayah yang sama, lalu menanyakan dan memeriksa catatan pajanan keduanya.

Catatan medis yang dibuat sebelum hasil diketahui lebih dapat dipercaya daripada ingatan. Bila memakai wawancara, pewawancara sebaiknya tidak tahu siapa kasus dan siapa kontrol serta memakai daftar pertanyaan yang sama.

Pada kohort, ukuran yang dipakai ialah insidens, yaitu banyaknya kasus baru selama periode tertentu di antara orang yang semula belum sakit. Insidens berbeda dari prevalensi yang menghitung kasus lama dan baru sekaligus.

Orang-waktu dipakai bila peserta diikuti dengan lama berbeda. Sepuluh orang yang masing-masing diikuti dua tahun menyumbang dua puluh orang-tahun.

Semua rancangan pengamatan berbagi satu keterbatasan pokok, yaitu kelompok yang dibandingkan tidak dibentuk oleh peneliti. Untuk mengatasinya diperlukan rancangan tempat peneliti yang menentukan siapa mendapat apa.

## Uji klinik

Pada **uji klinik** peneliti memberi intervensi. Bila alokasinya acak, disebut uji acak terkendali, rancangan terkuat untuk menilai sebab akibat dari suatu pengobatan.

```visual
{"id": "rct_s", "jenis": "skema", "judul": "Alur uji acak: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"dua kelompok\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Acak</text></g><g data-tip=\"tak tahu\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Samar</text></g><g data-tip=\"sesuai alokasi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Analisis</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga pengaman"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"dua kelompok\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Acak</text></g><g data-tip=\"tak tahu\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Samar</text></g><g data-tip=\"sesuai alokasi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Analisis</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "good", "butir": ["Menyeimbangkan perancu"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"dua kelompok\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Acak</text></g><g data-tip=\"tak tahu\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Samar</text></g><g data-tip=\"sesuai alokasi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Analisis</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Mencegah harapan"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"dua kelompok\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Acak</text></g><g data-tip=\"tak tahu\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Samar</text></g><g data-tip=\"sesuai alokasi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Analisis</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "info", "butir": ["Mempertahankan keseimbangan"]}]}
```

**Pengacakan** memberi setiap peserta peluang yang ditentukan untuk masuk ke kelompok mana pun. Hasilnya, faktor yang diketahui maupun tidak diketahui cenderung tersebar seimbang. Penyembunyian alokasi menjaga agar orang yang mendaftarkan peserta tidak dapat menebak kelompok berikutnya.

**Penyamaran** mencegah harapan peserta atau penilai memengaruhi hasil. Ia paling penting untuk hasil yang bergantung pada penilaian, seperti nyeri atau kualitas tidur, dan kurang genting untuk hasil seperti kematian.

```visual
{"id": "samar", "jenis": "banding", "judul": "Penyamaran", "baris": ["Tidak tahu alokasi"], "panel": [{"judul": "Terbuka", "nilai": ["tidak ada"], "nada": "bad"}, {"judul": "Buta tunggal", "nilai": ["peserta"], "nada": "warn"}, {"judul": "Buta ganda", "nilai": ["peserta dan peneliti"], "nada": "good"}]}
```

Kelompok pembanding dapat menerima plasebo atau terapi baku. Plasebo tidak etis bila sudah ada terapi yang terbukti dan menundanya membahayakan.

```visual
{"id": "fase", "jenis": "alur", "judul": "Fase uji klinik", "langkah": [{"t": "Fase 1: keamanan", "d": "", "nada": "info"}, {"t": "Fase 2: efek dan dosis", "d": "", "nada": "info"}, {"t": "Fase 3: konfirmasi", "d": "", "nada": "good"}, {"t": "Fase 4: pasca pemasaran", "d": "", "nada": "warn"}]}
```

Fase satu menilai keamanan pada sedikit orang, fase dua mencari dosis dan tanda efek, fase tiga membandingkan dalam skala besar sebagai dasar izin edar, dan fase empat memantau setelah obat beredar, tempat efek samping jarang baru terlihat.

```visual
{"id": "itt", "jenis": "banding", "judul": "Analisis pada uji acak", "baris": ["Siapa dianalisis"], "panel": [{"judul": "Niat mengobati", "nilai": ["sesuai alokasi awal"], "nada": "good"}, {"judul": "Per protokol", "nilai": ["yang patuh saja"], "nada": "warn"}, {"judul": "As treated", "nilai": ["sesuai yang diminum"], "nada": "bad"}]}
```

Analisis **niat mengobati** memasukkan setiap peserta dalam kelompok alokasinya, walaupun tidak patuh atau berhenti. Cara ini mempertahankan keseimbangan hasil pengacakan dan mencerminkan keadaan nyata. Analisis per protokol hanya memasukkan yang patuh dan dapat membesar-besarkan efek.

```visual
{"id": "kalk_nnt", "jenis": "kalkulator", "judul": "Jumlah perlu diobati", "input": [{"k": "c", "l": "Risiko kontrol", "v": 30, "u": "persen"}, {"k": "t", "l": "Risiko obat", "v": 20, "u": "persen"}], "langkah": [], "hasil": {"l": "NNT", "f": "100/(c-t)", "u": "orang", "catatan": "Seratus dibagi selisih."}, "contoh": [{"nama": "lain", "nilai": {"c": 10, "t": 5}}]}
```

Bila risiko kejadian 30 persen pada kontrol dan 20 persen pada obat, selisihnya 10 poin persen dan satu kejadian dicegah untuk setiap sepuluh orang yang diobati.

Rancangan silang memberi tiap peserta kedua perlakuan secara berurutan dengan jeda pembilasan. Ia efisien untuk keadaan stabil, tetapi tidak cocok bila penyakit sembuh atau efek obat menetap lama.

Sebelum uji klinik dimulai, peserta diberi penjelasan dan menandatangani persetujuan, rancangan ditinjau komite etik, dan hasil utama serta aturan penghentian dituliskan. Komite pemantau independen dapat menghentikan penelitian bila ada bahaya yang jelas atau manfaat yang sudah sangat meyakinkan.

Uji acak tidak dipakai untuk pertanyaan tentang bahaya yang sengaja diberikan. Tidak etis mengacak orang untuk merokok, sehingga bukti bahaya rokok datang dari pengamatan yang kuat dan konsisten.

Perlu dibedakan antara efikasi, yaitu manfaat pada kondisi ideal yang terkontrol, dan efektivitas, yaitu manfaat dalam praktik sehari-hari. Obat yang manjur dalam uji ketat dapat lebih lemah di lapangan karena kepatuhan dan pasien yang lebih beragam.

Pengacakan dan penyamaran menutup banyak celah, tetapi tidak semua. Peserta masih dapat keluar, alat masih dapat salah, dan laporan masih dapat dipilih. Karena itu kita perlu mengenali jenis galat yang mengarah.

Jenis bias perlu dikenali satu per satu, sebab cara mencegahnya berbeda-beda.

Perlu diingat juga perbedaan antara bias dan galat acak. Galat acak seperti bidikan panah yang berserakan di sekitar sasaran, sedangkan bias seperti bidikan yang rapi tetapi semuanya melenceng ke kiri. Menambah jumlah anak panah tidak memindahkan kumpulan itu ke tengah.

## Bias

**Bias** adalah galat sistematis, yang mendorong hasil ke satu arah. Berbeda dengan galat acak, bias tidak mengecil walaupun sampel diperbesar.

```visual
{"id": "bias_p", "jenis": "pasangan", "judul": "Jenis bias", "pasangan": [{"a": "Seleksi", "b": "pemilihan peserta"}, {"a": "Ingatan", "b": "kasus mengingat lebih"}, {"a": "Pengukuran", "b": "alat tak setara"}, {"a": "Atrisi", "b": "peserta hilang"}, {"a": "Publikasi", "b": "hasil positif terbit"}]}
```

**Bias seleksi** terjadi bila cara memilih atau mempertahankan peserta membuat sampel tidak mewakili hubungan yang sebenarnya. Contohnya, relawan yang mendaftar biasanya lebih sehat dan lebih peduli kesehatan daripada umum.

**Bias ingatan** khas pada kasus kontrol: orang sakit cenderung mengingat pajanan lebih rinci karena mencari penjelasan. Bias pengamat terjadi bila penilai yang tahu kelompok peserta mencatat lebih teliti atau menafsirkan berbeda.

Bias pengukuran timbul bila alat tidak dikalibrasi atau cara mengukur berbeda antarkelompok. Bias atrisi muncul bila yang keluar dari penelitian berbeda dari yang bertahan, misalnya yang berhenti karena efek samping.

Bias publikasi membuat penelitian bermakna lebih mudah ditemukan daripada yang tidak. Pendaftaran uji klinik sebelum mulai membantu menelusuri penelitian yang tidak terbit dan mencegah penggantian hasil utama.

```visual
{"id": "cegah", "jenis": "alur", "judul": "Mencegah bias", "langkah": [{"t": "Kriteria jelas", "d": "", "nada": "info"}, {"t": "Acak dan samarkan", "d": "", "nada": "good"}, {"t": "Alat sama untuk semua", "d": "", "nada": "info"}, {"t": "Lacak peserta", "d": "", "nada": "warn"}]}
```

Bias dicegah saat merancang. Setelah data terkumpul, sebagian besar tidak dapat diperbaiki.

Contoh menggabungkan beberapa bias: peneliti bertanya kepada pasien klinik diet tentang kebiasaan makan lima tahun lalu. Pesertanya bukan orang umum, ingatannya tidak akurat, dan mereka cenderung menjawab sesuai yang dianggap baik. Kesimpulan apa pun dari data itu perlu dibaca sangat hati-hati.

Efek Hawthorne menyebutkan bahwa orang mengubah perilaku karena tahu sedang diamati, sehingga kedua kelompok sebaiknya diperlakukan sama.

Setelah mengenal ancaman-ancaman itu, kita dapat bertanya secara menyeluruh seberapa sahih sebuah penelitian, dan untuk siapa hasilnya berlaku.

Pelaporan yang terbuka ikut membantu. Panduan pelaporan, misalnya CONSORT untuk uji acak dan STROBE untuk studi pengamatan, berisi daftar hal yang perlu dicantumkan sehingga pembaca dapat menilai sendiri kemungkinan bias. Cukup kenali nama dan kegunaannya.

Bagan alur peserta, berapa yang disaring, diacak, keluar, dan dianalisis, sering menunjukkan masalah yang tidak disebut di abstrak.

## Validitas

**Validitas internal** menanyakan apakah hasil benar menggambarkan hubungan pada peserta yang diteliti. Ia terancam oleh bias, perancu, dan galat acak.

```visual
{"id": "valid", "jenis": "banding", "judul": "Dua jenis validitas", "baris": ["Menjawab"], "panel": [{"judul": "Internal", "nilai": ["benarkah pada peserta ini"], "nada": "good"}, {"judul": "Eksternal", "nilai": ["berlakukah di tempat lain"], "nada": "info"}, {"judul": "Reliabilitas", "nilai": ["konsistenkah"], "nada": "warn"}]}
```

**Validitas eksternal** atau generalisasi menanyakan apakah hasil dapat diterapkan pada orang dan tempat lain. Uji klinik dengan kriteria sangat ketat, misalnya mengecualikan lansia dan pasien dengan gangguan ginjal, dapat memiliki validitas internal tinggi tetapi eksternal terbatas.

Tanpa validitas internal, pertanyaan tentang generalisasi tidak ada gunanya, karena hasil yang salah tidak layak diperluas.

Pada pengukuran, **validitas** berarti alat mengukur apa yang dimaksud, dan **reliabilitas** berarti hasilnya konsisten bila diulang. Timbangan yang selalu lebih berat dua kilogram reliabel tetapi tidak valid.

Kuesioner perlu diuji pada populasi sasaran. Terjemahan harfiah dari bahasa lain dapat mengubah makna, sehingga alat yang valid di satu tempat belum tentu valid di tempat lain.

```visual
{"id": "baca", "jenis": "alur", "judul": "Urutan menelaah sebuah penelitian", "langkah": [{"t": "Pertanyaannya apa", "d": "", "nada": "info"}, {"t": "Desainnya apa", "d": "", "nada": "info"}, {"t": "Bias apa mungkin", "d": "", "nada": "warn"}, {"t": "Berlaku bagi pasien saya", "d": "", "nada": "good"}]}
```

Validitas internal dan eksternal sering harus diseimbangkan. Mengontrol ketat membuat penyebab lebih jelas tetapi pesertanya makin berbeda dari pasien sehari-hari. Uji pragmatis sengaja memakai kriteria longgar agar hasilnya lebih relevan untuk praktik.

Semua pembahasan rancangan berawal dari satu hal yang sering dikerjakan terburu-buru, yaitu merumuskan apa sebenarnya yang ingin diketahui.

Pertanyaan yang tajam memudahkan pemilihan rancangan, ukuran hasil, dan uji statistik sekaligus.

## Pertanyaan penelitian

Penelitian yang baik dimulai dari pertanyaan yang jelas. Pertanyaan yang kabur seperti apakah obat ini bagus tidak dapat dijawab.

```visual
{"id": "pico", "jenis": "pasangan", "judul": "PICO", "pasangan": [{"a": "Populasi", "b": "siapa pasiennya"}, {"a": "Intervensi", "b": "apa yang diberikan"}, {"a": "Pembanding", "b": "dibanding apa"}, {"a": "Outcome", "b": "apa yang diukur"}, {"a": "Waktu", "b": "berapa lama"}]}
```

**PICO** memecah pertanyaan menjadi populasi, intervensi, pembanding, dan hasil, kadang ditambah waktu. Contoh: pada orang dewasa dengan hipertensi, apakah obat A dibanding obat B menurunkan kejadian stroke dalam lima tahun?

```visual
{"id": "finer", "jenis": "pasangan", "judul": "Pertanyaan yang baik: FINER", "pasangan": [{"a": "Feasible", "b": "dapat dikerjakan"}, {"a": "Interesting", "b": "menarik diteliti"}, {"a": "Novel", "b": "membawa hal baru"}, {"a": "Ethical", "b": "sesuai etika"}, {"a": "Relevant", "b": "bermakna bagi pasien"}]}
```

**FINER** menilai apakah pertanyaan itu layak: dapat dikerjakan, menarik, baru, etis, dan relevan. Pertanyaan yang bagus tetapi memerlukan puluhan ribu pasien mungkin tidak layak bagi peneliti tunggal.

Hasil utama ditetapkan satu dan di awal, karena menentukan besar sampel dan mencegah pemilihan hasil sesudahnya. Hasil pengganti, seperti kadar laboratorium, lebih cepat diukur tetapi belum tentu sejalan dengan manfaat yang dirasakan pasien.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Desain mana yang cocok?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Peneliti memberi intervensi?", "opsi": [{"t": "Ya", "ke": "r"}, {"t": "Tidak", "ke": "b"}]}, "r": {"hasil": "Uji klinik", "alasan": "Acak bila mungkin.", "nada": "good"}, "b": {"tanya": "Penyakit sangat jarang?", "opsi": [{"t": "Ya", "ke": "k"}, {"t": "Tidak", "ke": "c"}]}, "k": {"hasil": "Kasus kontrol", "alasan": "Mulai dari kasus.", "nada": "good"}, "c": {"tanya": "Perlu urutan waktu?", "opsi": [{"t": "Ya", "ke": "o"}, {"t": "Tidak", "ke": "p"}]}, "o": {"hasil": "Kohort", "alasan": "Ikuti maju.", "nada": "good"}, "p": {"hasil": "Potong lintang", "alasan": "Prevalensi.", "nada": "warn"}}}
```

> [!klinis] Lihat hasil yang bermakna bagi pasien
> Perbaikan angka tidak selalu berarti hidup lebih panjang atau lebih baik.

> [!warning] Bias tidak hilang oleh sampel besar
> Sampel besar hanya membuat angka yang bias tampak lebih pasti.

Contoh pertanyaan yang diperbaiki: dari apakah konseling membantu menjadi apakah pada pasien diabetes dewasa, konseling apoteker bulanan dibanding penjelasan biasa meningkatkan kepatuhan minum obat yang diukur dengan hitung sisa tablet setelah enam bulan.

Pertanyaan yang jelas langsung menunjukkan siapa yang direkrut, apa yang dilakukan, apa yang diukur, dan kapan.

Sebelum memulai, cari apakah pertanyaan itu sudah terjawab. Tinjauan pustaka mencegah pengulangan yang membuang sumber daya dan waktu peserta.

Untuk pertanyaan tentang bahaya yang jarang dan muncul lambat, rancangan pengamatan tetap menjadi sumber bukti utama, sedangkan untuk manfaat pengobatan baru, uji acak menjadi patokan. Memilih rancangan berarti menyesuaikan alat dengan pertanyaan.

Etika juga membatasi rancangan. Peneliti wajib memastikan bahwa risiko yang ditanggung peserta sebanding dengan pengetahuan yang mungkin diperoleh, dan penelitian yang rancangannya terlalu lemah untuk menjawab apa pun justru tidak etis karena membebani orang tanpa hasil.

## Penerapan: kembali ke suplemen

Kuesioner pada pembeli setia menggabungkan bias seleksi, bias ingatan, dan harapan. Orang yang rutin membeli mungkin lebih berpendidikan, lebih sehat, dan ingin merasa uangnya berguna. Bukti itu hanya cukup untuk memunculkan dugaan. Uji acak buta ganda dengan plasebo dan tes daya ingat objektif akan menjawabnya.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: suplemen dan daya ingat", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Orang yang rutin minum suplemen punya daya ingat lebih baik. Apa dipikirkan dulu?", "opsi": [{"t": "Kelompok itu mungkin berbeda sejak awal", "ke": "b"}, {"t": "Suplemen terbukti", "ke": "x1"}]}, "x1": {"hasil": "Keliru", "alasan": "Pengamatan tidak menjamin sebab.", "nada": "bad"}, "b": {"tanya": "Bagaimana membuktikan?", "opsi": [{"t": "Uji acak buta ganda dengan plasebo", "ke": "c"}, {"t": "Tanya pemakai apakah merasa terbantu", "ke": "x2"}]}, "x2": {"hasil": "Lemah", "alasan": "Harapan dan ingatan membiaskan.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Acak, samar, ukur objektif.", "nada": "good"}}}
```

Perusahaan yang jujur dapat mendanai penelitian, tetapi sumber dana dan konflik kepentingan perlu diungkapkan sehingga pembaca dapat menimbangnya.

## Sudut Dokter

Saat membaca penelitian, dokter memeriksa desainnya, apakah pasiennya mirip dengan pasien yang ia rawat, dan apakah hasil yang diukur memang penting bagi mereka.

Bila pasien menanyakan berita bahwa suatu makanan menyembuhkan, dokter dapat menjelaskan dengan bahasa sederhana apa yang diuji, pada siapa, dan apa yang belum diketahui, tanpa meremehkan rasa ingin tahu pasien.

## Sudut Apoteker

Apoteker memakai tinjauan desain ketika menilai klaim produk, menyusun evaluasi formularium, dan memantau efek samping setelah obat beredar, tempat laporan pengamatan sangat berharga.

Dalam pemantauan efek samping, satu laporan saja jarang membuktikan apa pun, tetapi kumpulan laporan dari banyak tempat dapat memunculkan sinyal yang kemudian diperiksa dengan rancangan yang lebih kuat. Melaporkan kejadian yang dicurigai merupakan bagian dari pekerjaan apoteker.

Bab berikutnya kemudian akan membahas lebih jauh lagi mengenai bagaimana sebenarnya para peserta dalam penelitian itu dipilih secara tepat, berapa banyak yang diperlukan, dan bagaimana hak mereka dilindungi.

## Pola kasus high-yield {highyield}

- Prevalensi: potong lintang.
- Penyakit jarang: kasus kontrol.
- Urutan waktu dan insidens: kohort.
- Sebab dari terapi: uji acak.
- Kasus mengingat lebih: bias ingatan.
- Berlakukah di luar: validitas eksternal.

## Flashcard {kartu}

- [studi observasional] Apa ciri studi potong lintang? :: Pajanan hasil diukur bersamaan
- [studi observasional] Apa ukuran utama potong lintang? :: Prevalensi pada suatu waktu
- [studi observasional] Apa titik awal kasus kontrol? :: Orang sakit dan tidak
- [studi observasional] Apa ukuran dari kasus kontrol? :: Rasio odds dari pajanan
- [studi observasional] Apa desain cocok penyakit jarang? :: Studi kasus kontrol retrospektif
- [studi observasional] Apa titik awal sebuah kohort? :: Kelompok menurut status pajanan
- [studi observasional] Apa ukuran utama sebuah kohort? :: Insidens dan risiko relatif
- [studi observasional] Apa nilai dari laporan kasus? :: Memunculkan dugaan awal baru
- [uji klinik] Apa manfaat utama dari pengacakan? :: Menyeimbangkan faktor antarkelompok sekaligus
- [uji klinik] Apa arti buta ganda itu? :: Peserta peneliti tidak tahu
- [uji klinik] Apa fase menilai keamanan awal? :: Fase satu uji klinik
- [uji klinik] Apa fase dasar izin edar? :: Fase tiga skala besar
- [uji klinik] Apa fase memantau pasca edar? :: Fase empat setelah pemasaran
- [uji klinik] Apa arti analisis niat mengobati? :: Dianalisis menurut alokasi awal
- [uji klinik] Apa syarat rancangan silang memakai? :: Keadaan stabil dan pembilasan
- [uji klinik] Apa kapan plasebo tidak etis? :: Ada terapi yang terbukti
- [bias] Apa definisi bias dalam penelitian? :: Galat sistematis satu arah
- [bias] Apa bias khas kasus kontrol? :: Bias ingatan tentang pajanan
- [bias] Apa bias akibat peserta keluar? :: Bias atrisi dari kehilangan
- [bias] Apa bias dari alat tak setara? :: Bias pengukuran antar kelompok
- [bias] Apa bias terbit hasil positif? :: Bias publikasi dalam literatur
- [bias] Apa relawan cenderung lebih bagaimana? :: Sehat dan peduli kesehatan
- [bias] Apa sampel besar menghapus bias? :: Tidak sama sekali menghapusnya
- [bias] Apa mencegah bias pengamat itu? :: Penyamaran penilai hasil penelitian
- [validitas] Apa ditanyakan validitas internal itu? :: Benarkah hubungan pada peserta
- [validitas] Apa ditanyakan validitas eksternal itu? :: Berlakukah pada tempat lain
- [validitas] Apa arti alat yang reliabel? :: Hasil konsisten saat diulang
- [validitas] Apa arti alat yang valid? :: Mengukur yang memang dimaksud
- [validitas] Apa akibat kriteria sangat ketat? :: Generalisasi hasil menjadi terbatas
- [validitas] Apa mengancam validitas internal suatu? :: Bias perancu galat acak
- [validitas] Apa timbangan selalu lebih berat? :: Reliabel tetapi tidak valid
- [validitas] Apa perlu untuk kuesioner terjemahan? :: Diuji pada populasi sasaran
- [pertanyaan penelitian] Apa huruf P dalam PICO? :: Populasi pasien yang diteliti
- [pertanyaan penelitian] Apa huruf I dalam PICO? :: Intervensi atau pajanan diberikan
- [pertanyaan penelitian] Apa huruf C dalam PICO? :: Pembanding terhadap intervensi tersebut
- [pertanyaan penelitian] Apa huruf O dalam PICO? :: Outcome atau hasil diukur
- [pertanyaan penelitian] Apa huruf F dalam FINER? :: Feasible yaitu dapat dikerjakan
- [pertanyaan penelitian] Apa huruf E dalam FINER? :: Ethical yaitu sesuai etika
- [pertanyaan penelitian] Apa penetapan hasil utama penelitian? :: Satu dan ditetapkan awal
- [pertanyaan penelitian] Apa risiko memakai hasil pengganti? :: Belum tentu bermanfaat nyata
