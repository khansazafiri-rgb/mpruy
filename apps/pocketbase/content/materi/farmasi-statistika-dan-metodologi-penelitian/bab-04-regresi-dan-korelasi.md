<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menafsirkan koefisien korelasi.
- Membaca persamaan regresi linier.
- Menilai kelayakan sebuah model.
- Memahami rasio odds dari regresi logistik.
- Mengenali dan mengendalikan perancu.

## Kasus pembuka

Sebuah survei menemukan bahwa orang yang banyak minum kopi lebih sering menderita kanker paru. Seorang teman lalu berhenti minum kopi karena takut.

Apakah keputusannya didukung oleh data itu?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Hubungan", "d": "antarvariabel", "anak": [{"t": "Korelasi", "d": "r", "anak": [{"t": "kekuatan"}]}, {"t": "Regresi", "d": "garis", "anak": [{"t": "b"}]}, {"t": "Penilaian", "d": "R2", "anak": [{"t": "residual"}]}, {"t": "Logistik", "d": "odds", "anak": [{"t": "OR"}]}, {"t": "Perancu", "d": "pihak ketiga", "anak": [{"t": "sesuaikan"}]}]}}
```

Bab sebelumnya membandingkan kelompok. Sekarang kita menanyakan hubungan antarvariabel: apakah dua hal bergerak bersama, seberapa besar perubahan yang satu bila yang lain berubah, dan apakah hubungan itu dapat dipercaya.

Alat dalam bab ini dipakai hampir di seluruh penelitian kesehatan. Dosis dan kadar obat, umur dan tekanan darah, merokok dan penyakit paru, semuanya dianalisis dengan cara ini. Yang perlu dijaga ialah batas tafsirnya, sebab hubungan statistik tidak otomatis berarti sebab akibat.

Pembahasan disusun dari yang paling sederhana. Mula-mula mengukur keeratan dua angka, kemudian menarik garis untuk menduga, lalu memeriksa apakah garis itu layak dipercaya, dilanjutkan model untuk hasil ya atau tidak, dan ditutup dengan masalah perancu yang mengancam semuanya.

Sebagai pegangan, bayangkan setiap pasien sebagai satu titik pada bidang, dengan satu ukuran di sumbu mendatar dan ukuran lain di sumbu tegak. Seluruh bab ini pada dasarnya bertanya bentuk apa yang dibuat oleh titik-titik itu dan seberapa dapat dipercaya bentuk tersebut.

Ada satu kebiasaan yang berguna sejak awal: setiap kali membaca kalimat berhubungan dengan, tanyakan diukur pada siapa, pada rentang berapa, dan apa lagi yang mungkin berbeda di antara orang-orang itu. Tiga pertanyaan itu mencegah sebagian besar salah tafsir sebelum satu angka pun dihitung.

Perhatikan pula arah cerita yang kita buat. Manusia cepat sekali menyusun alasan mengapa dua hal berkaitan, dan alasan yang masuk akal terasa seperti bukti padahal belum diuji.

## Korelasi

```visual
{"id": "korel", "jenis": "pasangan", "judul": "Dua koefisien", "pasangan": [{"a": "Pearson", "b": "hubungan linier"}, {"a": "Spearman", "b": "hubungan peringkat"}, {"a": "Tanda", "b": "arah hubungan"}, {"a": "Besar", "b": "kekuatan hubungan"}, {"a": "Kuadrat r", "b": "porsi variasi"}]}
```

**Korelasi** mengukur seberapa erat dua variabel numerik bergerak bersama. Koefisien Pearson, dilambangkan r, bernilai antara minus satu dan plus satu. Tandanya menunjukkan arah, besarnya menunjukkan keeratan hubungan garis lurus.

```visual
{"id": "r_s", "jenis": "skema", "judul": "Nilai r: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"turun rapi\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">r = -1</text></g><g data-tip=\"tak linier\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">r = 0</text></g><g data-tip=\"naik rapi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">r = +1</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Arah dan kekuatan"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"turun rapi\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">r = -1</text></g><g data-tip=\"tak linier\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">r = 0</text></g><g data-tip=\"naik rapi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">r = +1</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "-1", "nada": "warn", "butir": ["Satu naik, lain turun"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"turun rapi\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">r = -1</text></g><g data-tip=\"tak linier\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">r = 0</text></g><g data-tip=\"naik rapi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">r = +1</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "0", "nada": "info", "butir": ["Tanpa pola garis"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"turun rapi\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">r = -1</text></g><g data-tip=\"tak linier\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">r = 0</text></g><g data-tip=\"naik rapi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">r = +1</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "+1", "nada": "good", "butir": ["Naik bersama"]}]}
```

Nilai positif berarti keduanya cenderung naik bersama, nilai negatif berarti yang satu naik saat yang lain turun. Nilai nol berarti tidak ada kecenderungan garis lurus, tetapi belum tentu tidak ada hubungan. Bentuk huruf U dapat memberi r mendekati nol meskipun polanya sangat jelas.

Karena itu gambar titik, yaitu diagram sebar, harus dilihat sebelum angka r. Satu titik yang jauh dari yang lain dapat menciptakan korelasi semu atau menghapus korelasi yang ada.

```visual
{"id": "kalk_r2", "jenis": "kalkulator", "judul": "Porsi variasi", "input": [{"k": "r", "l": "Nilai r", "v": 80, "u": "per 100"}], "langkah": [], "hasil": {"l": "R kuadrat", "f": "r*r/100", "u": "persen", "catatan": "r dikuadratkan."}, "contoh": [{"nama": "lain", "nilai": {"r": 50}}]}
```

Kuadrat r menyatakan porsi variasi satu variabel yang dapat diterangkan oleh hubungan garis dengan variabel lain. r sebesar 0,5 berarti hanya 25 persen variasi yang terjelaskan, jauh lebih kecil daripada kesan yang timbul dari angka setengah.

Bila data berskala ordinal, sangat miring, atau hubungannya monoton tetapi melengkung, dipakai korelasi peringkat Spearman.

Korelasi juga dipengaruhi rentang data. Bila hanya orang dengan umur berdekatan yang diteliti, hubungan umur dengan tekanan darah tampak lemah walaupun pada rentang umur luas sangat jelas.

Nilai r yang bermakna statistik belum tentu kuat. Pada sampel ribuan orang, r sebesar 0,05 dapat bermakna padahal hampir tidak berguna untuk menduga apa pun.

```visual
{"id": "sebab", "jenis": "banding", "judul": "Mengapa dua hal berkorelasi", "baris": ["Contoh"], "panel": [{"judul": "Sebab akibat", "nilai": ["dosis menaikkan kadar"], "nada": "good"}, {"judul": "Sebab terbalik", "nilai": ["sakit membuat kurang gerak"], "nada": "warn"}, {"judul": "Perancu", "nilai": ["panas: es krim dan tenggelam"], "nada": "bad"}, {"judul": "Kebetulan", "nilai": ["banyak variabel diuji"], "nada": "info"}]}
```

Dua variabel yang berkorelasi bisa karena yang satu menyebabkan yang lain, karena arah sebabnya terbalik, karena ada faktor ketiga, atau sekadar kebetulan. Korelasi saja tidak dapat memilih di antara keempatnya.

Contoh membaca: peneliti melaporkan r sebesar 0,7 antara dosis dan kadar obat dalam darah. Arahnya positif dan hubungannya cukup erat, tetapi 51 persen variasi kadar masih tidak diterangkan dosis. Perbedaan bobot badan, fungsi ginjal, dan kepatuhan mungkin berperan.

Label seperti lemah, sedang, dan kuat berbeda antarbidang. Dalam kimia analisis, r 0,95 pada kurva kalibrasi dianggap buruk, sedangkan dalam penelitian perilaku r 0,4 sudah menarik. Nilai r perlu dibaca menurut konteksnya.

Korelasi juga tidak menyatakan kesepakatan antara dua alat ukur. Alat yang selalu membaca lima satuan lebih tinggi berkorelasi sempurna dengan alat pembanding, tetapi jelas tidak sepakat. Untuk itu dipakai analisis selisih, misalnya cara Bland-Altman.

Korelasi memberi tahu seberapa rapat titik-titik mengikuti garis, tetapi belum memberi garisnya. Untuk menjawab berapa kira-kira nilai y pada x tertentu, kita memerlukan persamaan.

## Regresi linier

**Regresi linier** menggambarkan hubungan dengan persamaan garis, y sama dengan a ditambah b kali x. Variabel x menjadi penduga dan y menjadi yang diduga.

```visual
{"id": "garis", "jenis": "alur", "judul": "Membangun garis regresi", "langkah": [{"t": "Gambar titik", "d": "", "nada": "info"}, {"t": "Cari garis jumlah kuadrat terkecil", "d": "", "nada": "warn"}, {"t": "Baca intersep dan kemiringan", "d": "", "nada": "good"}, {"t": "Periksa residual", "d": "", "nada": "info"}]}
```

Garis dipilih agar jumlah kuadrat jarak tegak titik ke garis sekecil mungkin, sehingga disebut metode kuadrat terkecil. Jarak tegak tiap titik terhadap garis disebut residual.

```visual
{"id": "koef", "jenis": "pasangan", "judul": "Arti bagian persamaan", "pasangan": [{"a": "Intersep", "b": "nilai saat x nol"}, {"a": "Kemiringan", "b": "perubahan per satu x"}, {"a": "Residual", "b": "amatan kurang dugaan"}, {"a": "Variabel x", "b": "penduga"}, {"a": "Variabel y", "b": "yang diduga"}]}
```

**Intersep** a ialah nilai dugaan ketika x nol. Kadang nilai itu tidak bermakna, misalnya berat badan pada tinggi nol, dan hanya berfungsi menempatkan garis. **Kemiringan** b ialah perubahan rata-rata y untuk setiap kenaikan satu satuan x.

```visual
{"id": "kalk_garis", "jenis": "kalkulator", "judul": "Dugaan dari garis", "input": [{"k": "a", "l": "Intersep", "v": 100, "u": ""}, {"k": "b", "l": "Kemiringan", "v": 2, "u": ""}, {"k": "x", "l": "Nilai x", "v": 10, "u": ""}], "langkah": [], "hasil": {"l": "y", "f": "a+b*x", "u": "", "catatan": "a ditambah b kali x."}, "contoh": [{"nama": "lain", "nilai": {"a": 80, "b": 1, "x": 50}}]}
```

Contoh: tekanan sistolik diduga 100 ditambah 0,5 kali umur. Orang berumur 60 tahun diduga memiliki tekanan 130. Kemiringan 0,5 berarti tiap tambahan satu tahun umur berkaitan dengan kenaikan rata-rata setengah mmHg pada kelompok itu.

Kata berkaitan lebih tepat daripada menyebabkan, kecuali rancangan penelitiannya mendukung sebab akibat.

Besar kemiringan bergantung pada satuan. Umur dalam tahun dan dalam dasawarsa memberi angka yang berbeda sepuluh kali padahal hubungannya sama, sehingga satuan selalu harus disebut.

Bila kemiringan disertai interval kepercayaan yang memuat nol, data belum cukup menunjukkan adanya hubungan garis.

Regresi berganda memasukkan beberapa penduga sekaligus. Tiap koefisien dibaca sebagai perubahan y untuk kenaikan satu satuan penduga itu, dengan penduga lain dipertahankan tetap.

Dalam regresi berganda, misalnya tekanan darah diduga dari umur, indeks massa tubuh, dan asupan garam, koefisien umur menyatakan perubahan tekanan untuk tiap tahun bila dua hal lain sama. Cara ini memungkinkan kita memisahkan sumbangan masing-masing, sejauh variabel penting memang diukur.

Penduga kategorik, seperti jenis kelamin, dimasukkan sebagai variabel bernilai nol atau satu. Koefisiennya menyatakan selisih rata-rata antara kelompok itu dan kelompok acuan.

Dua penduga yang sangat mirip, misalnya berat badan dan indeks massa tubuh, membuat koefisien menjadi tidak stabil. Keadaan ini disebut multikolinieritas, dan biasanya salah satunya dipilih.

Interaksi berarti pengaruh suatu penduga berbeda menurut nilai penduga lain, misalnya efek obat yang lebih besar pada lanjut usia. Bila ada interaksi, satu koefisien tunggal tidak cukup menggambarkan efek.

Perlu diingat juga bahwa dugaan untuk satu orang jauh lebih tidak pasti daripada dugaan untuk rata-rata kelompok. Dua orang berumur sama dapat memiliki tekanan darah yang sangat berbeda, dan garis hanya menunjuk titik tengahnya.

Karena itu laporan yang baik membedakan interval untuk rerata dan interval untuk dugaan perorangan, yang selalu lebih lebar.

## Penilaian model

```visual
{"id": "nilai_m", "jenis": "alur", "judul": "Menilai model", "langkah": [{"t": "R kuadrat", "d": "", "nada": "info"}, {"t": "Pola residual", "d": "", "nada": "warn"}, {"t": "Titik berpengaruh", "d": "", "nada": "bad"}, {"t": "Validasi data baru", "d": "", "nada": "good"}]}
```

Model yang dibuat komputer belum tentu layak. **R kuadrat** menyatakan porsi variasi y yang diterangkan model. Nilai tinggi belum menjamin model benar, dan nilai rendah tidak berarti hubungannya palsu, karena banyak variabel biologis dipengaruhi puluhan hal.

```visual
{"id": "kalk_res", "jenis": "kalkulator", "judul": "Residual", "input": [{"k": "o", "l": "Amatan", "v": 130, "u": ""}, {"k": "d", "l": "Dugaan", "v": 120, "u": ""}], "langkah": [], "hasil": {"l": "Residual", "f": "o-d", "u": "", "catatan": "Amatan dikurangi dugaan."}, "contoh": [{"nama": "lain", "nilai": {"o": 90, "d": 100}}]}
```

**Residual** ialah amatan dikurangi dugaan. Bila model cocok, residual tersebar acak di sekitar nol. Pola melengkung menandakan hubungan tidak linier, dan bentuk corong menandakan variasi tidak seragam.

```visual
{"id": "asumsi", "jenis": "banding", "judul": "Asumsi regresi linier", "baris": ["Cara periksa"], "panel": [{"judul": "Linieritas", "nilai": ["gambar titik dan residual"], "nada": "info"}, {"judul": "Bebas", "nilai": ["desain pengambilan data"], "nada": "warn"}, {"judul": "Varians seragam", "nilai": ["residual tidak melebar"], "nada": "good"}]}
```

Titik dengan nilai x yang sangat jauh dapat menarik garis ke arahnya. Bandingkan hasil dengan dan tanpa titik itu, lalu periksa apakah ada salah catat.

```visual
{"id": "ekstra", "jenis": "alur", "judul": "Bahaya ekstrapolasi", "langkah": [{"t": "Data hanya pada rentang tertentu", "d": "", "nada": "info"}, {"t": "Garis ditarik keluar", "d": "", "nada": "warn"}, {"t": "Dugaan bisa jauh salah", "d": "", "nada": "bad"}]}
```

**Ekstrapolasi** ialah menduga di luar rentang data. Hubungan dosis dengan efek yang lurus pada dosis rendah dapat mendatar atau menjadi toksik pada dosis tinggi, dan data tidak memberi tahu apa yang terjadi di sana.

Model dengan terlalu banyak penduga dibanding jumlah pengamatan dapat mengikuti kebetulan data, disebut kelebihan pencocokan. Model semacam itu tampak hebat pada data asal tetapi buruk pada data baru, sehingga perlu validasi.

Saat membaca laporan model, periksa berapa banyak pengamatan dibanding jumlah penduga, apakah asumsi diperiksa, dan apakah model diuji pada data yang tidak dipakai untuk membuatnya. Tanpa validasi, kemampuan menduga yang dilaporkan cenderung terlalu optimistis.

Pemilihan penduga sebaiknya berdasar pengetahuan tentang penyakit, bukan sekadar membiarkan komputer memilih yang memberi angka terbaik. Pemilihan otomatis pada data kecil sering menghasilkan model yang tidak terulang.

Sejauh ini hasil yang diduga berupa angka. Banyak pertanyaan klinis justru menanyakan apakah suatu kejadian terjadi, sehingga diperlukan bentuk model yang berbeda.

## Regresi logistik

Bila hasilnya ya atau tidak, misalnya sembuh atau tidak, regresi linier tidak cocok karena dapat menduga peluang di bawah nol atau di atas satu. Dipakai **regresi logistik** yang memodelkan logaritma odds.

```visual
{"id": "logi", "jenis": "banding", "judul": "Linier lawan logistik", "baris": ["Hasil"], "panel": [{"judul": "Regresi linier", "nilai": ["numerik"], "nada": "info"}, {"judul": "Regresi logistik", "nilai": ["ya atau tidak"], "nada": "good"}, {"judul": "Koefisien logistik", "nilai": ["diubah jadi rasio odds"], "nada": "warn"}]}
```

**Odds** ialah peluang kejadian dibagi peluang tidak terjadi. Peluang 0,2 setara odds 0,25. Koefisien logistik bila dipangkatkan menjadi **rasio odds**.

```visual
{"id": "or_p", "jenis": "banding", "judul": "Membaca rasio odds", "baris": ["Arti"], "panel": [{"judul": "OR 1", "nilai": ["tidak ada hubungan"], "nada": "info"}, {"judul": "OR di atas 1", "nilai": ["odds lebih besar"], "nada": "bad"}, {"judul": "OR di bawah 1", "nilai": ["odds lebih kecil"], "nada": "good"}]}
```

```visual
{"id": "kalk_or", "jenis": "kalkulator", "judul": "Rasio odds", "input": [{"k": "a", "l": "Terpajan sakit", "v": 30, "u": ""}, {"k": "b", "l": "Terpajan sehat", "v": 70, "u": ""}, {"k": "c", "l": "Tak terpajan sakit", "v": 10, "u": ""}, {"k": "d", "l": "Tak terpajan sehat", "v": 90, "u": ""}], "langkah": [], "hasil": {"l": "OR", "f": "a*d/(b*c)", "u": "", "catatan": "ad dibagi bc."}, "contoh": [{"nama": "lain", "nilai": {"a": 20, "b": 80, "c": 10, "d": 90}}]}
```

Rasio odds 2 berarti odds kejadian dua kali lebih besar, bukan berarti peluangnya selalu dua kali. Pada kejadian jarang, rasio odds mendekati risiko relatif, sedangkan pada kejadian sering keduanya dapat berbeda jauh.

Interval kepercayaan rasio odds yang memuat angka satu menandakan hubungan belum bermakna.

Contoh hitung: dari 100 orang terpajan, 30 sakit dan 70 sehat, sedangkan dari 100 tak terpajan, 10 sakit dan 90 sehat. Odds pada kelompok terpajan 30 banding 70, pada kelompok lain 10 banding 90. Rasio odds sekitar 3,9, sementara risiko relatifnya hanya 3.

Untuk penduga numerik, rasio odds dinyatakan per satu satuan. Rasio odds 1,05 per tahun umur tampak kecil, tetapi selama dua puluh tahun pengaruhnya berlipat karena perkalian berulang, menjadi sekitar 2,7.

Model logistik juga menghasilkan peluang dugaan untuk tiap orang. Kemampuannya membedakan yang mengalami kejadian dan yang tidak sering diringkas dengan luas di bawah kurva ROC, yang bernilai 0,5 bila setara menebak dan 1 bila sempurna.

Semua model di atas, serumit apa pun, hanya memakai variabel yang dimasukkan. Yang tidak masuk tetap dapat bekerja di belakang layar, dan itulah pokok bahasan terakhir.

Karena itu keluaran komputer yang rapi tidak boleh dianggap sebagai akhir dari pemikiran.

## Perancu

```visual
{"id": "perancu_s", "jenis": "skema", "judul": "Segitiga perancu: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"diteliti\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pajanan</text></g><g data-tip=\"pihak ketiga\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Perancu</text></g><g data-tip=\"diamati\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hasil</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga peran"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"diteliti\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pajanan</text></g><g data-tip=\"pihak ketiga\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Perancu</text></g><g data-tip=\"diamati\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hasil</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Faktor yang diteliti"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"diteliti\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pajanan</text></g><g data-tip=\"pihak ketiga\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Perancu</text></g><g data-tip=\"diamati\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hasil</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "bad", "butir": ["Terkait keduanya"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"diteliti\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pajanan</text></g><g data-tip=\"pihak ketiga\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Perancu</text></g><g data-tip=\"diamati\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hasil</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Luaran"]}]}
```

**Perancu** ialah faktor ketiga yang berkaitan dengan pajanan dan juga memengaruhi hasil, tanpa berada di jalur sebab akibat di antara keduanya. Akibatnya hubungan tampak ada, menguat, melemah, atau bahkan berbalik arah.

Contoh klasik: penjualan es krim berkorelasi dengan jumlah orang tenggelam. Panas cuaca menaikkan keduanya. Melarang es krim tidak mencegah seorang pun tenggelam.

```visual
{"id": "kendali", "jenis": "alur", "judul": "Cara mengendalikan perancu", "langkah": [{"t": "Acak", "d": "", "nada": "good"}, {"t": "Batasi atau cocokkan", "d": "", "nada": "info"}, {"t": "Stratifikasi", "d": "", "nada": "info"}, {"t": "Model multivariabel", "d": "", "nada": "warn"}]}
```

Pada tahap rancangan, perancu dikendalikan dengan pengacakan, pembatasan peserta, atau pencocokan. Pada tahap analisis dipakai stratifikasi atau model multivariabel. Pengacakan istimewa karena menyeimbangkan juga perancu yang belum diketahui.

Perancu yang tidak diukur tidak dapat disesuaikan secara statistik. Karena itu penelitian pengamatan selalu menyisakan keraguan.

Variabel yang merupakan jalur antara pajanan dan hasil tidak boleh disesuaikan sebagai perancu, karena menghapus bagian efek yang ingin diukur.

> [!klinis] Asosiasi bukan sebab
> Tanyakan selalu faktor ketiga apa yang dapat menjelaskan hubungan.

> [!warning] Jangan ekstrapolasi
> Garis hanya dipercaya di dalam rentang data yang membentuknya.

Cara mengenali kemungkinan perancu ialah bertanya apakah faktor itu berhubungan dengan pajanan, apakah ia sendiri dapat menyebabkan hasil, dan apakah ia bukan akibat dari pajanan. Bila tiga jawaban mengarah ya, ya, dan ya untuk syarat terakhir, faktor itu perlu diperhitungkan.

Perancu karena indikasi sangat sering muncul pada penelitian obat. Pasien yang lebih sakit lebih sering diberi obat yang kuat, sehingga obat tersebut tampak berkaitan dengan hasil buruk padahal penyakitnya yang menjadi penyebab.

Setelah analisis disesuaikan, bandingkan koefisien sebelum dan sesudahnya. Perubahan besar menandakan faktor yang disesuaikan memang ikut membentuk hubungan semula.

Stratifikasi memiliki keunggulan karena hasilnya dapat dilihat langsung tiap lapisan. Kelemahannya, bila faktor yang disesuaikan banyak, lapisan menjadi terlalu kecil, dan di situ model multivariabel lebih praktis.

Contoh berbalik arah, dikenal sebagai paradoks Simpson: suatu obat tampak lebih buruk pada gabungan data, tetapi lebih baik pada kelompok ringan maupun kelompok berat bila dilihat terpisah. Penyebabnya obat itu jauh lebih sering diberikan kepada pasien berat.

Contoh semacam ini menunjukkan mengapa angka gabungan harus diperiksa bersama susunan kelompoknya. Keputusan yang diambil dari gabungan saja dapat berlawanan dengan yang benar.

## Penerapan: kembali ke kopi

Peminum kopi berat lebih sering merokok, dan merokok menyebabkan kanker paru. Bila analisis dipisah menurut status merokok dan hubungan kopi dengan kanker hilang, merokoklah penjelasannya. Teman itu lebih perlu diberi tahu soal rokok daripada kopi.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Model apa yang dipakai?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Tujuan hanya mengukur keeratan?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak, menduga", "ke": "c"}]}, "b": {"tanya": "Hubungan tampak linier?", "opsi": [{"t": "Ya", "ke": "p"}, {"t": "Tidak, monoton", "ke": "s"}]}, "p": {"hasil": "Pearson", "alasan": "Gambar dulu.", "nada": "good"}, "s": {"hasil": "Spearman", "alasan": "Berdasar peringkat.", "nada": "warn"}, "c": {"tanya": "Hasilnya numerik?", "opsi": [{"t": "Ya", "ke": "l"}, {"t": "Tidak, ya/tidak", "ke": "g"}]}, "l": {"hasil": "Regresi linier", "alasan": "Periksa residual.", "nada": "good"}, "g": {"hasil": "Regresi logistik", "alasan": "Rasio odds.", "nada": "good"}}}
```

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: kopi dan kanker", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Data menunjukkan peminum kopi lebih sering kanker paru. Langkah pertama?", "opsi": [{"t": "Cari faktor ketiga, misalnya merokok", "ke": "b"}, {"t": "Simpulkan kopi penyebab", "ke": "x1"}]}, "x1": {"hasil": "Keliru", "alasan": "Asosiasi belum tentu sebab akibat.", "nada": "bad"}, "b": {"tanya": "Setelah dikelompokkan menurut merokok, hubungan hilang. Artinya?", "opsi": [{"t": "Merokok merupakan perancu", "ke": "c"}, {"t": "Kopi tetap berbahaya", "ke": "x2"}]}, "x2": {"hasil": "Tidak didukung", "alasan": "Hubungan lenyap setelah disesuaikan.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Perancu menjelaskan asosiasi semu.", "nada": "good"}}}
```

```visual
{"id": "urut_baca", "jenis": "alur", "judul": "Urutan membaca hasil model", "langkah": [{"t": "Rancangan penelitian", "d": "", "nada": "info"}, {"t": "Besar koefisien dan interval", "d": "", "nada": "warn"}, {"t": "Perancu yang disesuaikan", "d": "", "nada": "warn"}, {"t": "Makna klinis", "d": "", "nada": "good"}]}
```

Bila seorang pasien bertanya apakah suatu makanan menyebabkan penyakit karena ada berita penelitian, jelaskan bahwa penelitian pengamatan menunjukkan dua hal sering muncul bersama, dan itu baru langkah awal sebelum dapat disebut penyebab.

Ringkasnya, hubungan yang kuat, berulang pada banyak penelitian, mengikuti urutan waktu yang benar, dan naik seiring besar pajanan lebih meyakinkan sebagai sebab akibat, walaupun tetap perlu ditimbang bersama pengetahuan biologi.

Tidak satu pun dari ciri itu, sendirian, cukup untuk membuktikan. Penilaian sebab akibat selalu merupakan pertimbangan atas seluruh bukti.

## Sudut Dokter

Dokter memakai model risiko untuk menduga peluang kejadian pada pasien, lalu mengingat bahwa model itu dibuat pada populasi tertentu. Pasien yang sangat berbeda dari populasi asal mungkin tidak terwakili.

Dalam menduga risiko, dokter juga memperhatikan interval di sekitar angka dugaan. Angka tunggal memberi kesan pasti yang sebenarnya tidak dimiliki model.

## Sudut Apoteker

Apoteker bertemu regresi pada kurva kalibrasi penetapan kadar dan pada hubungan dosis dengan kadar dalam darah. Kalibrasi hanya sah pada rentang baku yang diukur, dan kadar di luar rentang perlu diencerkan lalu diukur ulang.

Pada kurva kalibrasi, periksa bukan hanya r kuadrat tetapi juga pola residualnya. Lengkungan kecil di ujung atas dapat tersembunyi di balik nilai 0,999 dan menyebabkan kesalahan pada sampel berkadar tinggi.

Dalam pemantauan terapi obat, model farmakokinetik juga merupakan model dugaan. Hasil ukur kadar pasien dipakai untuk memeriksa apakah dugaan itu cocok baginya.

Saat menulis kesimpulan, pilih kata yang sesuai dengan rancangan. Penelitian pengamatan menemukan hubungan atau asosiasi, sedangkan uji acak yang baik dapat mendukung pernyataan bahwa sebuah intervensi menyebabkan perubahan.

Latihan yang disarankan ialah mengambil satu berita kesehatan, menebak dua perancu yang mungkin, lalu mencari apakah peneliti aslinya sudah memperhitungkan keduanya.

Bab berikutnya akan membahas rancangan penelitian, yaitu hal penting yang menentukan sejak awal seberapa jauh sebuah hubungan dapat ditafsirkan sebagai sebab akibat.

## Pola kasus high-yield {highyield}

- r menyatakan arah dan keeratan garis lurus.
- r kuadrat menyatakan porsi variasi.
- Kemiringan: perubahan y per satu x.
- Hasil ya atau tidak: logistik.
- OR satu: tanpa hubungan.
- Faktor ketiga: perancu.

## Flashcard {kartu}

- [korelasi] Apa rentang nilai koefisien Pearson? :: Minus satu sampai satu
- [korelasi] Apa arti tanda negatif korelasi? :: Satu naik lainnya turun
- [korelasi] Apa arti nilai r nol? :: Tidak ada pola linier
- [korelasi] Apa diperiksa sebelum menghitung korelasi? :: Diagram sebar dari datanya
- [korelasi] Apa arti kuadrat dari r? :: Porsi variasi yang terjelaskan
- [korelasi] Apa korelasi untuk data peringkat? :: Korelasi dari Spearman peringkat
- [korelasi] Apa korelasi membuktikan sebab akibat? :: Tidak bisa membuktikannya sendiri
- [korelasi] Apa pengaruh rentang data sempit? :: Korelasi tampak lebih lemah
- [regresi linier] Apa arti kemiringan garis regresi? :: Perubahan y per satuan
- [regresi linier] Apa arti intersep pada persamaan? :: Nilai y saat x
- [regresi linier] Apa disebut selisih amatan dugaan? :: Residual dari titik tersebut
- [regresi linier] Apa metode penentuan garis terbaik? :: Metode kuadrat paling kecil
- [regresi linier] Apa peran variabel x regresi? :: Menjadi penduga nilai y
- [regresi linier] Apa dipertahankan pada regresi berganda? :: Penduga lain dianggap tetap
- [regresi linier] Apa bergantung pada satuan x? :: Besar angka kemiringan garis
- [regresi linier] Apa makna interval memuat nol? :: Hubungan garis belum terbukti
- [penilaian model] Apa arti R kuadrat tinggi? :: Banyak variasi terjelaskan model
- [penilaian model] Apa pola residual yang baik? :: Tersebar acak sekitar nol
- [penilaian model] Apa tanda residual berbentuk corong? :: Varians tidak seragam sepanjang
- [penilaian model] Apa tanda residual melengkung jelas? :: Hubungan tidak benar linier
- [penilaian model] Apa nama menduga luar rentang? :: Ekstrapolasi yang berisiko salah
- [penilaian model] Apa akibat terlalu banyak penduga? :: Model kelebihan pencocokan data
- [penilaian model] Apa cara menguji ketahanan model? :: Validasi pada data baru
- [penilaian model] Apa bahaya titik sangat jauh? :: Menarik garis ke arahnya
- [regresi logistik] Apa jenis hasil regresi logistik? :: Ya atau tidak saja
- [regresi logistik] Apa arti odds sebuah kejadian? :: Peluang dibagi peluang tidak
- [regresi logistik] Apa hasil pangkat koefisien logistik? :: Rasio odds dari penduga
- [regresi logistik] Apa arti rasio odds satu? :: Tidak ada hubungan odds
- [regresi logistik] Apa arti rasio odds dua? :: Odds dua kali lipat
- [regresi logistik] Apa kondisi OR mendekati RR? :: Bila kejadiannya sangat jarang
- [regresi logistik] Apa masalah linier untuk biner? :: Dugaan peluang di luar
- [regresi logistik] Apa interval OR memuat satu? :: Hubungan belum cukup bermakna
- [perancu] Apa definisi faktor perancu itu? :: Terkait pajanan dan hasil
- [perancu] Apa contoh klasik perancu cuaca? :: Es krim dan tenggelam
- [perancu] Apa cara kendali paling kuat? :: Pengacakan peserta ke kelompok
- [perancu] Apa kendali tahap analisis data? :: Stratifikasi atau model multivariabel
- [perancu] Apa kendali dengan memilah pasangan? :: Pencocokan peserta menurut faktor
- [perancu] Apa keterbatasan penyesuaian secara statistik? :: Perancu tak terukur tertinggal
- [perancu] Apa tak boleh disesuaikan model? :: Variabel jalur antara sebab
- [perancu] Apa perancu kopi kanker paru? :: Kebiasaan merokok para peminum
