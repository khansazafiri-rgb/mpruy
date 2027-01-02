<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menyusun tabel dua kali dua.
- Menghitung sensitivitas dan spesifisitas.
- Menghitung nilai ramal positif dan negatif.
- Menjelaskan pengaruh prevalensi.
- Memakai rasio kemungkinan.
- Membaca kurva ROC dan batas.
- Menilai mutu studi diagnostik.

## Kasus pembuka

Sari membaca brosur alat deteksi karies yang menjanjikan akurasi sembilan puluh persen. Di program pemeriksaan sekolah ia memakainya pada ratusan anak. Beberapa hari kemudian orang tua datang membawa anaknya yang dinyatakan positif, tetapi dokter gigi tidak menemukan lesi apa pun.

Sari heran. Alatnya kan sembilan puluh persen akurat.

Pembimbingnya bertanya: sembilan puluh persen dari apa. Dari anak yang sakit, dari anak yang sehat, atau dari anak yang hasilnya positif? Dan berapa anak di sekolah itu yang memang punya lesi?

Sari tidak tahu.

Satu angka akurasi tidak menjawab pertanyaan orang tua tersebut. Yang mereka tanyakan adalah apakah anak mereka sakit, dan jawabannya bergantung pada alat sekaligus pada siapa yang diperiksa.

Orang tua itu tidak marah. Mereka hanya ingin tahu apakah anaknya perlu ditambal, mengapa dua pemeriksaan memberi jawaban berbeda, dan apakah alat itu rusak. Sari menyadari bahwa ketiga pertanyaan itu layak dijawab dengan jelas, dan bahwa ia belum siap.

Alatnya tidak rusak. Ia bekerja sesuai sifatnya. Yang keliru adalah anggapan bahwa hasil positif sama dengan sakit. Pada kelompok dengan sedikit lesi, banyak tanda positif berasal dari gigi sehat, misalnya karena pewarnaan pada fisura atau plak yang tertinggal.

Pembimbingnya mengajak Sari menggambar seratus kotak kecil, mewarnai yang benar sakit, lalu menandai yang akan berbunyi positif. Setelah menghitung sendiri, ia tidak lagi membutuhkan rumus untuk memahami mengapa hal itu terjadi.

Dari kejadian itu Sari belajar bahwa memilih alat hanyalah separuh pekerjaan. Separuh lainnya adalah memutuskan pada siapa alat itu dipakai, apa yang dilakukan sesudah hasil positif, dan bagaimana hasil dijelaskan kepada orang yang menerimanya. Ketiganya perlu disepakati sebelum anak pertama diperiksa.

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Seberapa bisa dipercaya", "akar": {"t": "Hasil tes", "d": "arti", "anak": [{"t": "Alat", "d": "Se dan Sp", "anak": [{"t": "sifat tes"}]}, {"t": "Pasien", "d": "nilai ramal", "anak": [{"t": "prevalensi"}]}, {"t": "Keputusan", "d": "LR dan batas", "anak": [{"t": "tindakan"}]}]}}
```

```visual
{"id": "al", "jenis": "alur", "judul": "Sebelum memesan tes", "langkah": [{"t": "Dugaan awal", "d": "seberapa mungkin", "nada": "info"}, {"t": "Pilih tes", "d": "Se atau Sp", "nada": "info"}, {"t": "Baca hasil", "d": "perbarui peluang", "nada": "warn"}, {"t": "Tindak", "d": "sesuai ambang", "nada": "good"}]}
```

Tes tidak memberi kepastian; ia **mengubah** peluang.

Sebelum tes sudah ada dugaan, berdasarkan keluhan, pemeriksaan, dan seberapa sering penyakit itu pada kelompok serupa. Hasil tes menaikkan atau menurunkan dugaan tersebut. Keputusan diambil setelah peluang yang baru dibandingkan dengan ambang untuk bertindak.

Bab ini membahas tabel dasar, sifat tes, nilai ramal, prevalensi, rasio kemungkinan, batas positif, dan mutu studi.

Dokter gigi melakukan uji diagnostik setiap hari tanpa selalu menyebutnya demikian: sondasi, radiograf, tes vitalitas, perkusi, dan pemeriksaan klinis itu sendiri. Masing-masing dapat keliru ke dua arah, dan mengetahui arah yang lebih sering membantu menafsirkan hasil.

Sebelum memesan pemeriksaan apa pun, ada gunanya bertanya apa yang akan dilakukan bila hasilnya positif dan apa bila negatif. Bila jawabannya sama, pemeriksaan itu hanya menambah biaya, waktu, paparan, dan kemungkinan temuan palsu.

Penting juga membedakan dua tujuan. Penyaringan dilakukan pada orang tanpa keluhan untuk menemukan yang perlu diperiksa lebih lanjut. Diagnosis dilakukan pada orang yang sudah dicurigai untuk memutuskan tindakan. Alat dan batas yang cocok untuk tujuan pertama belum tentu cocok untuk yang kedua.

## Tabel dua kali dua

```visual
{"id": "tb", "jenis": "banding", "judul": "Tabel dua kali dua", "baris": ["Sakit", "Tidak sakit"], "panel": [{"judul": "Tes positif", "nilai": ["a benar positif", "b palsu positif"], "nada": "info"}, {"judul": "Tes negatif", "nilai": ["c palsu negatif", "d benar negatif"], "nada": "warn"}]}
```

```visual
{"id": "tb_s", "jenis": "skema", "judul": "Mengisi tabel", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Acuan.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tentukan baku emas</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Kolom satu.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">hitung yang sakit</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Kolom dua.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">hitung yang sehat</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Sel.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">isi hasil tes</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Cek total.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">jumlahkan</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Acuan.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tentukan baku emas</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Kolom satu.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">hitung yang sakit</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Kolom dua.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">hitung yang sehat</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Sel.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">isi hasil tes</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Cek total.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">jumlahkan</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tentukan baku emas</text></svg>", "tab": "Ingat", "nada": "good", "butir": ["Kolom ditentukan oleh baku emas, baris ditentukan oleh hasil tes yang diuji."]}]}
```

Semua ukuran lahir dari empat **kotak**.

Hasil tes yang dinilai dibandingkan dengan baku emas, yaitu cara terbaik yang tersedia untuk menentukan ada tidaknya penyakit. Sel a adalah benar positif, b palsu positif, c palsu negatif, dan d benar negatif.

Kolom ditentukan oleh baku emas, baris oleh hasil tes. Menukar keduanya membuat semua rumus salah. Memeriksa jumlah baris dan kolom sebelum menghitung mencegah kekeliruan.

Baku emas yang ideal tidak selalu tersedia. Untuk karies proksimal, pemeriksaan histologis gigi yang dicabut adalah acuan di laboratorium, tetapi tidak mungkin dipakai pada pasien. Penelitian klinis memakai acuan terbaik yang layak, misalnya pembukaan lesi pada kasus yang memang perlu dirawat atau pengamatan lanjutan.

Kekurangan acuan perlu disebut, karena tes baru yang sebenarnya lebih baik dapat tampak salah bila dibandingkan dengan acuan yang lemah.

Angka dalam tabel selalu jumlah orang atau jumlah unit, bukan persentase. Satuan unit juga perlu dinyatakan: gigi, permukaan, atau pasien. Alat yang tampak baik per permukaan dapat memberi banyak pasien setidaknya satu tanda palsu, karena tiap mulut memiliki banyak permukaan untuk diperiksa.

Contoh sepanjang bab ini memakai 200 permukaan gigi: 50 di antaranya berlesi menurut acuan dan 150 sehat. Tes yang dinilai memberi tanda positif pada 40 permukaan berlesi dan pada 15 permukaan sehat. Dari empat angka itu seluruh ukuran dapat dihitung tanpa data tambahan.

Total positif 55, total negatif 145, dan jumlah keseluruhan tetap 200. Bila penjumlahan tidak cocok, ada angka yang salah tempat.

## Sensitivitas dan spesifisitas

```visual
{"id": "ss", "jenis": "pasangan", "judul": "Rumus", "pasangan": [{"a": "Sensitivitas", "b": "a/(a+c)"}, {"a": "Spesifisitas", "b": "d/(b+d)"}, {"a": "Palsu negatif", "b": "1 kurang Se"}, {"a": "Palsu positif", "b": "1 kurang Sp"}]}
```

```visual
{"id": "ss_z", "jenis": "banding", "judul": "SnNout dan SpPin", "baris": ["Kegunaan"], "panel": [{"judul": "Se tinggi, negatif", "nilai": ["singkirkan"], "nada": "good"}, {"judul": "Sp tinggi, positif", "nilai": ["tegakkan"], "nada": "good"}, {"judul": "Penyaringan", "nilai": ["utamakan Se"], "nada": "info"}, {"judul": "Konfirmasi", "nilai": ["utamakan Sp"], "nada": "warn"}]}
```

Dua sifat tes dibaca per **kolom**.

Sensitivitas adalah proporsi orang sakit yang hasil tesnya positif, a dibagi a tambah c. Spesifisitas adalah proporsi orang sehat yang hasilnya negatif, d dibagi b tambah d.

Tes yang sangat sensitif jarang melewatkan penyakit, sehingga hasil negatif membantu menyingkirkan. Tes yang sangat spesifik jarang memberi positif palsu, sehingga hasil positif membantu menegakkan.

Contoh: dari 50 gigi berlesi, tes positif pada 40. Sensitivitasnya 40 dibagi 50, yaitu 80 persen. Dari 150 gigi sehat, tes negatif pada 135, sehingga spesifisitasnya 90 persen. Angka pertama tidak memakai gigi sehat sama sekali, dan angka kedua tidak memakai gigi sakit.

Sensitivitas tinggi tidak otomatis berarti tes bagus. Tes yang selalu menyatakan positif memiliki sensitivitas seratus persen dan spesifisitas nol, sehingga tidak berguna. Keduanya selalu dibaca berpasangan.

Akurasi total, yaitu a tambah d dibagi semua, pada contoh itu 175 dari 200 atau sekitar 88 persen. Angka ini terdengar baik tetapi mencampur dua sifat, dan sangat dipengaruhi perbandingan sakit dan sehat. Pada penyakit yang hanya dimiliki satu dari seratus orang, menyatakan semua orang sehat sudah akurat 99 persen walaupun tidak menemukan satu pun kasus.

## Nilai ramal

```visual
{"id": "nr", "jenis": "pasangan", "judul": "Nilai ramal", "pasangan": [{"a": "PPV", "b": "a/(a+b)"}, {"a": "NPV", "b": "d/(c+d)"}, {"a": "Dibaca dari", "b": "baris tes"}, {"a": "Pertanyaan pasien", "b": "apakah saya sakit"}]}
```

```visual
{"id": "nr_c", "jenis": "alur", "judul": "Contoh 1000 orang", "langkah": [{"t": "Prevalensi 10%", "d": "100 sakit", "nada": "info"}, {"t": "Se 90%", "d": "90 terdeteksi", "nada": "good"}, {"t": "Sp 80%", "d": "180 palsu", "nada": "bad"}, {"t": "PPV", "d": "90 dari 270", "nada": "warn"}]}
```

Pasien bertanya dari sisi **hasil**.

Nilai ramal positif adalah proporsi orang dengan hasil positif yang benar sakit, a dibagi a tambah b. Nilai ramal negatif adalah proporsi orang dengan hasil negatif yang benar sehat, d dibagi c tambah d.

Pada seribu anak dengan seratus yang memiliki lesi, tes dengan sensitivitas 90 persen menemukan 90. Dengan spesifisitas 80 persen, dari 900 anak sehat 180 dinyatakan positif. Dari 270 hasil positif hanya 90 yang benar, sekitar sepertiga.

Dari tabel contoh tadi, ada 40 benar positif dan 15 positif palsu, sehingga nilai ramal positifnya 40 dari 55, sekitar 73 persen. Ada 10 negatif palsu dan 135 benar negatif, sehingga nilai ramal negatifnya 135 dari 145, sekitar 93 persen.

Perhatikan bahwa nilai ramal membaca baris, sedangkan sensitivitas membaca kolom. Pertanyaan pasien selalu berangkat dari hasil yang ia pegang, sehingga nilai ramal yang menjawabnya.

```visual
{"id": "ex", "jenis": "banding", "judul": "200 gigi", "baris": ["Berlesi", "Sehat"], "panel": [{"judul": "Tes positif", "nilai": ["40", "15"], "nada": "info"}, {"judul": "Tes negatif", "nilai": ["10", "135"], "nada": "warn"}, {"judul": "Jumlah", "nilai": ["50", "150"], "nada": "good"}]}
```

Nilai ramal negatif yang tinggi pada penyaringan menenangkan, tetapi perlu dibaca hati-hati. Bila penyakitnya jarang, angka itu tinggi bahkan untuk tes yang lemah, sebab sebagian besar orang memang sehat sejak awal.

## Pengaruh prevalensi

```visual
{"id": "pv", "jenis": "banding", "judul": "Se 90 Sp 80", "baris": ["PPV", "NPV"], "panel": [{"judul": "Prevalensi 2%", "nilai": ["8%", "99,7%"], "nada": "bad"}, {"judul": "Prevalensi 10%", "nilai": ["33%", "99%"], "nada": "warn"}, {"judul": "Prevalensi 50%", "nilai": ["82%", "89%"], "nada": "good"}]}
```

```visual
{"id": "pv_z", "jenis": "zona", "judul": "Populasi", "zona": [{"t": "Penyaringan umum", "sub": "jarang sakit", "nada": "info", "butir": ["palsu positif banyak"]}, {"t": "Klinik umum", "sub": "sedang", "nada": "warn", "butir": ["perlu konfirmasi"]}, {"t": "Klinik rujukan", "sub": "sering sakit", "nada": "good", "butir": ["positif lebih bermakna"]}]}
```

Tes yang sama, arti yang **berbeda**.

Bila penyakit jarang, sebagian besar yang diperiksa sehat, sehingga sedikit persentase positif palsu sudah menghasilkan banyak orang. Nilai ramal positif turun dan nilai ramal negatif naik. Bila penyakit sering, sebaliknya.

Karena itu nilai ramal dari penelitian di klinik rujukan tidak dapat langsung dipakai untuk penyaringan di sekolah.

Prevalensi di sini dapat dipahami sebagai peluang awal. Pasien dengan keluhan nyeri dan lubang yang terlihat memiliki peluang awal jauh lebih tinggi daripada anak tanpa keluhan pada penyaringan, walaupun keduanya diperiksa dengan alat yang sama.

Sensitivitas dan spesifisitas relatif lebih stabil, tetapi tidak sepenuhnya. Keduanya dapat berbeda bila beratnya penyakit pada kelompok berbeda, karena lesi besar lebih mudah ditemukan daripada lesi awal.

Cara menaikkan nilai ramal positif tanpa mengganti alat adalah memilih siapa yang diperiksa. Memeriksa hanya permukaan yang meragukan atau anak berisiko tinggi menaikkan peluang awal, sehingga tanda positif lebih sering benar.

## Rasio kemungkinan

```visual
{"id": "lr", "jenis": "banding", "judul": "Rasio kemungkinan", "baris": ["Nilai"], "panel": [{"judul": "LR positif", "nilai": ["Se bagi 1 kurang Sp"], "nada": "good"}, {"judul": "LR negatif", "nilai": ["1 kurang Se bagi Sp"], "nada": "warn"}, {"judul": "LR sekitar 1", "nilai": ["tak mengubah"], "nada": "bad"}, {"judul": "LR lebih 10", "nilai": ["kuat menaikkan"], "nada": "good"}]}
```

```visual
{"id": "lr_a", "jenis": "alur", "judul": "Odds", "langkah": [{"t": "Peluang awal", "d": "20 persen", "nada": "info"}, {"t": "Odds awal", "d": "0,25", "nada": "info"}, {"t": "Kali LR 8", "d": "2", "nada": "warn"}, {"t": "Peluang akhir", "d": "sekitar 67", "nada": "good"}]}
```

Satu angka yang memperbarui **peluang**.

Rasio kemungkinan positif adalah sensitivitas dibagi satu kurang spesifisitas. Rasio kemungkinan negatif adalah satu kurang sensitivitas dibagi spesifisitas. Nilai mendekati satu berarti hasil hampir tidak mengubah dugaan.

Peluang awal diubah menjadi odds, dikalikan rasio kemungkinan, lalu diubah kembali. Dengan peluang awal 20 persen, odds-nya 0,25. Dikali LR 8 menjadi 2, setara peluang sekitar 67 persen.

Keunggulan rasio kemungkinan adalah dapat diterapkan pada peluang awal pasien yang berbeda-beda, dan dapat dihitung untuk beberapa tingkat hasil, bukan hanya positif dan negatif. Dari contoh sensitivitas 80 persen dan spesifisitas 90 persen, LR positifnya 8 dan LR negatifnya sekitar 0,22.

Sebagai pegangan kasar, LR di atas sepuluh atau di bawah 0,1 mengubah dugaan secara besar, sedangkan antara setengah dan dua hanya sedikit mengubah.

Dua hasil tes dapat dikalikan rasio kemungkinannya secara berurutan hanya bila keduanya memberi informasi yang tidak bergantung. Dua pemeriksaan yang mengukur hal yang sama, misalnya dua alat dengan prinsip serupa, tidak menggandakan keyakinan.

Odds adalah peluang kejadian dibagi peluang tidak terjadi. Untuk kembali ke peluang, odds dibagi odds tambah satu.

## Kurva ROC dan batas

```visual
{"id": "rc", "jenis": "skema", "judul": "Membuat kurva ROC", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Batas.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pilih banyak batas</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Tegak.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">hitung Se</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Datar.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">hitung 1 kurang Sp</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Hubungkan.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">gambar titik</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"AUC.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">hitung luas</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Batas.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pilih banyak batas</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Tegak.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">hitung Se</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Datar.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">hitung 1 kurang Sp</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Hubungkan.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">gambar titik</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"AUC.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">hitung luas</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">hitung luas</text></svg>", "tab": "Ingat", "nada": "warn", "butir": ["Luas setengah setara tebakan, luas satu berarti pemisahan sempurna."]}]}
```

```visual
{"id": "rc_b", "jenis": "banding", "judul": "Menggeser batas", "baris": ["Se", "Sp"], "panel": [{"judul": "Batas diturunkan", "nilai": ["naik", "turun"], "nada": "info"}, {"judul": "Batas dinaikkan", "nilai": ["turun", "naik"], "nada": "warn"}]}
```

Memilih batas berarti memilih jenis **kesalahan**.

Banyak tes menghasilkan angka, bukan ya atau tidak. Menentukan batas positif yang lebih rendah menaikkan sensitivitas dan menurunkan spesifisitas. Kurva ROC menggambarkan sensitivitas terhadap satu kurang spesifisitas pada berbagai batas.

Luas di bawah kurva merangkum kemampuan membedakan. Setengah setara menebak, satu berarti sempurna. Batas yang dipilih tetap bergantung pada akibat positif palsu dan negatif palsu.

Untuk lesi yang akan dirawat secara tidak bisa dibalik, spesifisitas diutamakan agar gigi sehat tidak dibur. Untuk penyaringan penyakit berbahaya yang masih bisa disembuhkan bila ditemukan dini, misalnya lesi mulut yang mencurigakan, melewatkan kasus lebih mahal daripada memeriksa ulang yang ternyata jinak.

Batas yang dilaporkan terbaik pada satu studi sering dipilih dari data yang sama sehingga terlalu optimis. Ia perlu diuji pada sampel lain.

```visual
{"id": "bk", "jenis": "banding", "judul": "Biaya salah", "baris": ["Utamakan"], "panel": [{"judul": "Tindakan tak bisa dibalik", "nilai": ["spesifisitas"], "nada": "warn"}, {"judul": "Penyakit berbahaya", "nilai": ["sensitivitas"], "nada": "bad"}, {"judul": "Bisa dipantau", "nilai": ["seimbang"], "nada": "info"}, {"judul": "Tes mahal", "nilai": ["pilih sasaran"], "nada": "info"}]}
```

Dua studi alat yang sama dapat melaporkan sensitivitas berbeda karena memakai batas positif berbeda. Saat membandingkan alat, bandingkan pada batas yang jelas atau lihat kurvanya secara utuh. Kurva yang berada lebih dekat sudut kiri atas menunjukkan pemisahan lebih baik.

## Mutu studi diagnostik

```visual
{"id": "md", "jenis": "banding", "judul": "Bias studi diagnostik", "baris": ["Arah masalah"], "panel": [{"judul": "Spektrum", "nilai": ["kasus ekstrem saja"], "nada": "bad"}, {"judul": "Verifikasi", "nilai": ["hanya positif dicek"], "nada": "bad"}, {"judul": "Tahu hasil", "nilai": ["pemeriksa tak buta"], "nada": "warn"}, {"judul": "Baku emas lemah", "nilai": ["acuan salah"], "nada": "warn"}]}
```

```visual
{"id": "sp", "jenis": "banding", "judul": "Tes beruntun dan serentak", "baris": ["Se", "Sp"], "panel": [{"judul": "Serentak, satu positif cukup", "nilai": ["naik", "turun"], "nada": "info"}, {"judul": "Beruntun, dua positif", "nilai": ["turun", "naik"], "nada": "warn"}]}
```

Angka bagus dapat lahir dari rancangan yang **miring**.

Peserta studi harus mirip pasien yang akan diperiksa, termasuk kasus ringan yang sulit. Semua peserta diperiksa dengan baku emas yang sama, dan pembaca tes tidak mengetahui hasil acuan.

Menggabungkan tes secara serentak dengan aturan satu positif sudah dianggap positif menaikkan sensitivitas. Melakukan tes beruntun dan mensyaratkan dua positif menaikkan spesifisitas.

Saat membaca studi alat, perhatikan bagaimana peserta dipilih. Membandingkan gigi dengan kavitas besar terhadap gigi yang jelas sehat akan menghasilkan angka yang mengagumkan, padahal di klinik yang sulit justru keadaan di antaranya.

Perhatikan pula hasil yang tidak terbaca dan bagaimana diperlakukan. Mengeluarkannya diam-diam membuat alat tampak lebih baik daripada ketika dipakai sehari-hari.

Laporan studi yang baik menyebut alur peserta, berapa yang tidak menerima baku emas dan mengapa, jarak waktu antara tes dan acuan, serta interval kepercayaan untuk sensitivitas dan spesifisitas. Angka dari dua puluh orang sakit jauh kurang mantap daripada dari dua ratus.

Jarak waktu yang panjang memberi kesempatan penyakit berkembang atau dirawat di antara kedua pemeriksaan, sehingga keduanya tidak lagi menilai keadaan yang sama.

Konsistensi antar pemeriksa ikut menentukan mutu. Alat yang hasilnya bergantung pada cara memegang atau pengeringan gigi memerlukan pelatihan dan kalibrasi, dan angka dari pemeriksa ahli belum tentu tercapai oleh pengguna biasa.

## Penerapan klinis

```visual
{"id": "ks", "jenis": "banding", "judul": "Laporan Sari", "baris": ["Perbaikan"], "panel": [{"judul": "Alat 90 persen akurat", "nilai": ["sebut Se dan Sp"], "nada": "bad"}, {"judul": "Positif pasti karies", "nilai": ["hitung PPV"], "nada": "bad"}, {"judul": "Uji di kasus berat", "nilai": ["spektrum lengkap"], "nada": "warn"}, {"judul": "Langsung tambal", "nilai": ["konfirmasi"], "nada": "warn"}]}
```

```visual
{"id": "md_k", "jenis": "pohon", "judul": "Apakah berguna?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Hasil mengubah tindakan?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Tes layak dipertimbangkan", "alasan": "Timbang biaya dan risiko.", "nada": "good"}, "c": {"hasil": "Tidak perlu diperiksa", "alasan": "Hindari tes tanpa tujuan.", "nada": "warn"}}}
```

```visual
{"id": "algo", "jenis": "pohon", "judul": "Hasil positif", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Peluang awal rendah?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Konfirmasi dulu", "alasan": "Palsu positif mungkin besar.", "nada": "warn"}, "c": {"hasil": "Lebih dapat dipercaya", "alasan": "Cocokkan dengan klinis.", "nada": "good"}}}
```

Sari menghitung ulang dengan prevalensi sekolah itu dan menulis surat kepada orang tua bahwa hasil positif adalah tanda untuk diperiksa lebih lanjut, bukan diagnosis.

> [!warning] Akurasi satu angka bisa menipu
> Minta sensitivitas dan spesifisitasnya.

> [!klinis] Konfirmasi sebelum tindakan yang tidak bisa dibalik
> Preparasi gigi tidak dapat dikembalikan.

> [!tip] Cara ingat
> SnNout dan SpPin.

Dalam surat itu ia juga menjelaskan bahwa anak dengan hasil negatif tetap perlu diperiksa berkala, karena tidak ada alat yang menemukan semua lesi. Program berikutnya memakai pemeriksaan visual lebih dulu, dan alat tambahan hanya pada permukaan yang meragukan.

Dengan urutan itu, jumlah anak yang dipanggil kembali tanpa alasan berkurang, dan orang tua lebih percaya pada hasil yang disampaikan.

Ia menyimpan gambar seratus kotak itu di buku catatannya. Setiap kali ada alat baru ditawarkan, pertanyaan pertamanya kini tetap sama: diuji pada siapa, dibandingkan dengan apa, dan dipakai untuk memutuskan apa.

Kepala sekolah yang semula ragu akhirnya meminta penjelasan serupa dimasukkan ke lembar informasi sebelum pemeriksaan tahun depan, sehingga orang tua tahu arti hasil sebelum menerimanya. Lembar itu hanya setengah halaman, ditulis tanpa istilah teknis, dan memuat nomor yang bisa dihubungi.

Ia juga mencatat hasil pemeriksaan lanjutan dari anak yang dirujuk. Setelah beberapa bulan, catatan itu memberinya perkiraan nilai ramal positif untuk sekolahnya sendiri, angka yang jauh lebih berguna daripada janji di brosur.

Bagi pasien dewasa pun cara yang sama berlaku. Ketika tes vitalitas memberi hasil yang bertentangan dengan gambaran klinis, dokter tidak langsung memilih salah satu, melainkan mengulang, membandingkan dengan gigi sejenis, dan mencari bukti lain sebelum membuka ruang pulpa.

Pada akhirnya angka dari bab ini hanyalah alat bantu untuk satu percakapan: apa arti hasil ini bagi orang yang duduk di depan kita, seberapa yakin kita, dan apa langkah yang paling aman berikutnya. Bila ketiganya dapat dijelaskan dengan bahasa sehari-hari, pemeriksaan itu sudah dipakai dengan baik dan pasien dapat ikut memutuskan.

Dengan kebiasaan itu, angka di brosur tidak lagi diterima begitu saja, melainkan diperlakukan sebagai klaim yang perlu diperiksa.

## Sudut Dokter Gigi

Menjelaskan hasil dengan jumlah orang, misalnya dari sepuluh anak bertanda positif sekitar tiga yang benar, lebih mudah dipahami daripada persentase bersyarat.

Latihan pertama: isi tabel dari 200 gigi dengan data yang diberikan.

Latihan kedua: hitung PPV pada dua prevalensi.

Latihan ketiga: hitung LR positif dari Se 80 dan Sp 90.

Latihan keempat: sebutkan bias pada satu studi alat.

## Pola kasus high-yield {highyield}

- Se dihitung pada yang sakit, Sp pada yang sehat.
- Prevalensi rendah: PPV turun.
- Batas diturunkan: Se naik, Sp turun.
- LR satu tidak berguna.
- Tes beruntun menaikkan Sp.

## Flashcard {kartu}

- [tabel dua kali dua] Apa isi sel a tabel? :: Benar positif saja
- [tabel dua kali dua] Apa isi sel b tabel? :: Palsu positif saja
- [tabel dua kali dua] Apa isi sel c tabel? :: Palsu negatif saja
- [tabel dua kali dua] Apa isi sel d tabel? :: Benar negatif saja
- [tabel dua kali dua] Apa acuan menentukan sakit atau tidak? :: Baku emas pemeriksaan
- [sensitivitas dan spesifisitas] Apa rumus sensitivitas sebuah tes? :: a bagi a+c
- [sensitivitas dan spesifisitas] Apa rumus spesifisitas sebuah tes? :: d bagi b+d
- [sensitivitas dan spesifisitas] Apa arti SnNout pada tes? :: Negatif menyingkirkan penyakit
- [sensitivitas dan spesifisitas] Apa arti SpPin pada tes? :: Positif menegakkan penyakit
- [sensitivitas dan spesifisitas] Apa diutamakan tes untuk penyaringan? :: Sensitivitas yang tinggi
- [nilai ramal] Apa rumus nilai ramal positif? :: a bagi a+b
- [nilai ramal] Apa rumus nilai ramal negatif? :: d bagi c+d
- [nilai ramal] Apa arti nilai ramal positif? :: Positif benar sakit
- [nilai ramal] Apa arti nilai ramal negatif? :: Negatif benar sehat
- [nilai ramal] Apa dipedulikan pasien dari hasil? :: Apakah benar sakit
- [pengaruh prevalensi] Apa akibat prevalensi rendah pada PPV? :: PPV menjadi turun
- [pengaruh prevalensi] Apa akibat prevalensi rendah pada NPV? :: NPV menjadi naik
- [pengaruh prevalensi] Apa akibat prevalensi tinggi pada PPV? :: PPV menjadi naik
- [pengaruh prevalensi] Apakah sensitivitas berubah oleh prevalensi? :: Prinsipnya tidak berubah
- [pengaruh prevalensi] Apa risiko penyaringan penyakit jarang? :: Banyak positif palsu
- [rasio kemungkinan] Apa rumus LR positif itu? :: Se bagi 1-Sp
- [rasio kemungkinan] Apa rumus LR negatif itu? :: 1-Se bagi Sp
- [rasio kemungkinan] Apa arti LR bernilai satu? :: Tidak mengubah dugaan
- [rasio kemungkinan] Apa dikalikan dengan odds awal? :: Rasio kemungkinan tes
- [rasio kemungkinan] Berapa odds peluang dua puluh? :: Sekitar 0,25 saja
- [kurva ROC dan batas] Apa sumbu tegak kurva ROC? :: Sensitivitas tes itu
- [kurva ROC dan batas] Apa sumbu datar kurva ROC? :: Satu kurang spesifisitas
- [kurva ROC dan batas] Apa arti luas setengah kurva? :: Setara menebak saja
- [kurva ROC dan batas] Apa akibat batas positif diturunkan? :: Sensitivitas menjadi naik
- [kurva ROC dan batas] Apa dipertimbangkan saat memilih batas? :: Akibat tiap kesalahan
- [mutu studi diagnostik] Apa bias kasus ekstrem saja? :: Bias spektrum penyakit
- [mutu studi diagnostik] Apa bias hanya positif dicek? :: Bias verifikasi diagnosis
- [mutu studi diagnostik] Apa harus dibutakan pada pembaca? :: Hasil baku emas
- [mutu studi diagnostik] Apa akibat tes beruntun dua positif? :: Spesifisitas menjadi naik
- [mutu studi diagnostik] Apa akibat tes serentak satu positif? :: Sensitivitas menjadi naik
- [sensitivitas dan spesifisitas] Apa diutamakan tes untuk konfirmasi? :: Spesifisitas yang tinggi
- [tabel dua kali dua] Apa menentukan kolom pada tabel? :: Baku emas acuan
- [pengaruh prevalensi] Apa tidak bisa dipakai antar populasi? :: Nilai ramal langsung
- [rasio kemungkinan] Apa arti LR lebih sepuluh? :: Kuat menaikkan dugaan
- [nilai ramal] Berapa PPV contoh seribu anak? :: Sekitar sepertiga saja
