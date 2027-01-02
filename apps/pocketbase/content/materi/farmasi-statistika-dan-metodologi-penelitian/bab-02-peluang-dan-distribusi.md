<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menerapkan aturan dasar peluang.
- Menghitung peluang bersyarat dan menafsirkan tes diagnostik.
- Mengenali kapan distribusi binomial dipakai.
- Memakai sifat distribusi normal dan skor z.
- Membedakan simpang baku dan galat baku.

## Kasus pembuka

Seorang pasien sehat mengikuti skrining dan hasilnya positif. Ia membaca bahwa alat itu benar pada sembilan puluh persen orang sakit, lalu yakin dirinya sakit.

Apakah kesimpulannya tepat?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Peluang", "d": "mengukur ketidakpastian", "anak": [{"t": "Dasar", "d": "aturan", "anak": [{"t": "0-1"}]}, {"t": "Bersyarat", "d": "informasi", "anak": [{"t": "Bayes"}]}, {"t": "Binomial", "d": "ya/tidak", "anak": [{"t": "n,p"}]}, {"t": "Normal", "d": "lonceng", "anak": [{"t": "SD"}]}, {"t": "Sampling", "d": "galat", "anak": [{"t": "SE"}]}]}}
```

Dunia klinik penuh ketidakpastian. Peluang memberi bahasa untuk mengukurnya, dan distribusi memberi pola yang dapat dipakai untuk memperkirakan.

```visual
{"id": "sampel_s", "jenis": "skema", "judul": "Dari populasi ke perkiraan: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"semua\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Populasi</text></g><g data-tip=\"sebagian\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sampel</text></g><g data-tip=\"dengan galat\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Perkiraan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga langkah"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"semua\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Populasi</text></g><g data-tip=\"sebagian\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sampel</text></g><g data-tip=\"dengan galat\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Perkiraan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Semua orang"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"semua\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Populasi</text></g><g data-tip=\"sebagian\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sampel</text></g><g data-tip=\"dengan galat\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Perkiraan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Diambil sebagian"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"semua\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Populasi</text></g><g data-tip=\"sebagian\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sampel</text></g><g data-tip=\"dengan galat\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Perkiraan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Tidak pasti"]}]}
```

Bayangkan seorang dokter yang mengatakan bahwa efek samping itu jarang, dan seorang pasien yang bertanya sejarang apa. Kata jarang berarti berbeda bagi tiap orang. Peluang membantu menjawabnya dengan angka, misalnya dua dari seratus orang, yang lebih mudah dibayangkan.

Bab ini menggunakan contoh kecil dan hitungan sederhana. Tujuannya bukan menghafal rumus, melainkan mengerti logika di balik angka yang sering muncul pada laporan penelitian dan hasil pemeriksaan.

Dua cara memandang peluang sering dipakai. Sebagai frekuensi, ia adalah proporsi kejadian bila percobaan diulang sangat banyak. Sebagai derajat keyakinan, ia menggambarkan seberapa yakin kita berdasarkan informasi saat ini. Keduanya berguna dalam klinik.

Membingkai angka memengaruhi keputusan. Menyebut sembilan puluh persen berhasil terasa berbeda dari sepuluh persen gagal walaupun artinya sama. Penyaji yang jujur sering menyebutkan keduanya.

Cara membaca bab ini ialah selalu menerjemahkan peluang kembali ke jumlah orang. Kalimat peluangnya 0,03 menjadi tiga dari seratus orang. Terjemahan itu sederhana, tetapi mencegah banyak salah tafsir dan memudahkan menjelaskan kepada orang yang tidak belajar statistika.

Kelima bagian bab ini tersusun seperti tangga. Aturan dasar dipakai untuk peluang bersyarat, peluang bersyarat dipakai memahami tes, lalu dua distribusi penting membawa kita ke pertanyaan tentang ketepatan perkiraan dari sampel.

Satu peringatan sejak awal: intuisi manusia tentang peluang sering keliru. Kita cenderung mengira hasil yang baru saja berulang akan segera berbalik, atau menilai kejadian yang mudah diingat sebagai lebih sering. Angka dan gambar membantu mengoreksi kesan itu.

Karena itu, setiap kali muncul sebuah angka peluang, tanyakan tiga hal: peluang atas kejadian apa, pada kelompok siapa, dan dalam jangka waktu berapa lama. Risiko sepuluh persen dalam setahun sangat berbeda dari sepuluh persen seumur hidup.

Angka tanpa ketiga keterangan itu mudah disalahartikan oleh pasien maupun tenaga kesehatan.

## Dasar peluang

```visual
{"id": "aturan", "jenis": "pasangan", "judul": "Aturan peluang", "pasangan": [{"a": "Nol sampai satu", "b": "batas nilai"}, {"a": "Komplemen", "b": "satu kurang P"}, {"a": "Gabungan saling lepas", "b": "jumlahkan"}, {"a": "Bebas", "b": "kalikan"}, {"a": "Semua kemungkinan", "b": "total satu"}]}
```

**Peluang** sebuah kejadian bernilai antara nol dan satu. Nol berarti mustahil, satu berarti pasti. Peluang dapat ditulis sebagai pecahan, desimal, atau persen.

```visual
{"id": "kalk_komplemen", "jenis": "kalkulator", "judul": "Peluang komplemen", "input": [{"k": "p", "l": "Peluang kejadian", "v": 30, "u": "persen"}], "langkah": [], "hasil": {"l": "Tidak terjadi", "f": "100-p", "u": "persen", "catatan": "Seratus dikurangi."}, "contoh": [{"nama": "lain", "nilai": {"p": 75}}]}
```

Peluang tidak terjadi ialah satu dikurangi peluang terjadi. Untuk kejadian yang saling lepas, peluang salah satu terjadi diperoleh dengan menjumlahkan. Untuk kejadian yang bebas, peluang keduanya terjadi diperoleh dengan mengalikan.

```visual
{"id": "jenis_kej", "jenis": "banding", "judul": "Hubungan antarkejadian", "baris": ["Aturan"], "panel": [{"judul": "Saling lepas", "nilai": ["tak bisa bersamaan"], "nada": "info"}, {"judul": "Bebas", "nilai": ["tak saling memengaruhi"], "nada": "good"}, {"judul": "Bergantung", "nilai": ["peluang berubah"], "nada": "warn"}]}
```

Saling lepas dan bebas bukan hal yang sama. Dua kejadian saling lepas yang berpeluang positif justru bergantung, karena bila satu terjadi, yang lain pasti tidak.

Contoh komplemen: bila peluang efek samping pada satu pasien 0,1, peluang tidak mengalaminya 0,9. Untuk dua pasien yang saling bebas, peluang keduanya bebas efek samping adalah 0,9 dikali 0,9 atau 0,81, sehingga peluang setidaknya satu mengalaminya 0,19.

Cara menghitung setidaknya satu paling mudah ialah lewat komplemennya. Makin banyak pasien, makin besar peluang setidaknya satu kejadian, meskipun peluang pada tiap orang tetap kecil. Itulah mengapa efek samping jarang baru tampak setelah obat dipakai luas.

Aturan jumlah untuk kejadian yang dapat terjadi bersamaan harus mengurangi bagian tumpang tindih, supaya orang yang mengalami keduanya tidak dihitung dua kali.

Contoh penjumlahan: pada satu kelompok, 30 persen pasien punya hipertensi dan 20 persen punya diabetes, dengan 10 persen memiliki keduanya. Peluang seorang pasien memiliki setidaknya satu ialah 30 ditambah 20 dikurangi 10, yaitu 40 persen. Tanpa pengurangan, orang dengan dua penyakit terhitung dua kali.

Contoh perkalian: bila peluang pasien lupa minum obat pada satu hari 0,1 dan hari-harinya dianggap bebas, peluang ia patuh tiga hari berturut-turut ialah 0,9 dipangkatkan tiga, sekitar 0,73. Asumsi bebas di sini sering tidak benar karena kebiasaan cenderung berlanjut, dan itu patut disebut.

Aturan dasar itu berlaku ketika kita belum memiliki informasi tambahan. Begitu ada informasi, misalnya hasil pemeriksaan atau faktor risiko, peluang perlu dihitung ulang, dan di situlah peluang bersyarat masuk.

## Peluang bersyarat

```visual
{"id": "syarat", "jenis": "alur", "judul": "Peluang bersyarat", "langkah": [{"t": "Tahu kejadian B", "d": "", "nada": "info"}, {"t": "Persempit ke kelompok B", "d": "", "nada": "warn"}, {"t": "Hitung A di dalamnya", "d": "", "nada": "good"}]}
```

**Peluang bersyarat** ialah peluang A setelah diketahui B terjadi. Caranya mempersempit perhatian pada kelompok B, lalu menghitung berapa bagian yang juga A.

```visual
{"id": "tabel", "jenis": "banding", "judul": "Tes diagnostik", "baris": ["Arti"], "panel": [{"judul": "Sensitivitas", "nilai": ["positif di antara sakit"], "nada": "good"}, {"judul": "Spesifisitas", "nilai": ["negatif di antara sehat"], "nada": "info"}, {"judul": "Nilai prediksi positif", "nilai": ["sakit di antara positif"], "nada": "warn"}]}
```

```visual
{"id": "kalk_sens", "jenis": "kalkulator", "judul": "Sensitivitas", "input": [{"k": "t", "l": "Positif benar", "v": 90, "u": "orang"}, {"k": "s", "l": "Total sakit", "v": 100, "u": "orang"}], "langkah": [], "hasil": {"l": "Sensitivitas", "f": "t*100/s", "u": "persen", "catatan": "Benar dibagi sakit."}, "contoh": [{"nama": "lain", "nilai": {"t": 45, "s": 60}}]}
```

Sensitivitas menjawab seberapa sering tes positif pada orang sakit. Yang ingin diketahui pasien ialah kebalikannya, yaitu seberapa sering orang yang positif benar sakit. Itu **nilai prediksi positif**, dan besarnya bergantung pada seberapa umum penyakit itu.

```visual
{"id": "prevalensi", "jenis": "alur", "judul": "Prevalensi mengubah nilai prediksi", "langkah": [{"t": "Penyakit jarang", "d": "", "nada": "info"}, {"t": "Positif palsu dominan", "d": "", "nada": "bad"}, {"t": "Nilai prediksi positif rendah", "d": "", "nada": "warn"}, {"t": "Konfirmasi tes kedua", "d": "", "nada": "good"}]}
```

Contoh: dari seribu orang, sepuluh sakit. Tes menemukan sembilan di antaranya, tetapi dari 990 orang sehat, sekitar 99 juga positif. Maka hanya sembilan dari 108 yang positif benar sakit.

Perhatikan perbedaan arah syarat. Peluang positif bila sakit tidak sama dengan peluang sakit bila positif. Menukar keduanya adalah kesalahan yang sangat umum dan dapat menimbulkan kecemasan atau tindakan yang tidak perlu.

Cara yang paling mudah ialah memakai jumlah orang nyata, misalnya seribu orang, lalu mengisi tabel dua kali dua. Dengan jumlah bulat, hubungan antarangka terlihat tanpa rumus yang rumit.

Spesifisitas yang tinggi mengurangi positif palsu, sedangkan sensitivitas yang tinggi mengurangi negatif palsu. Tes skrining biasanya diutamakan peka agar sedikit yang terlewat, dan tes konfirmasi diutamakan spesifik agar yang positif benar-benar meyakinkan.

Nilai prediksi negatif ialah peluang sehat di antara yang hasilnya negatif. Pada penyakit jarang nilainya biasanya sangat tinggi, sehingga hasil negatif cukup menenangkan.

Rasio kemungkinan menggabungkan sensitivitas dan spesifisitas menjadi satu angka yang menyatakan seberapa banyak hasil tes mengubah keyakinan. Cukup kenali keberadaannya pada tahap ini.

Peluang awal sebelum tes sering disebut prevalensi pada kelompok yang sama dengan pasien. Seorang pasien dengan gejala khas memiliki peluang awal jauh lebih tinggi daripada orang tanpa keluhan, sehingga hasil positif pada dirinya jauh lebih meyakinkan. Alat yang sama memberi makna berbeda pada orang berbeda.

Itulah mengapa skrining massal pada penyakit jarang perlu dipikirkan matang. Selain biaya, ia menghasilkan banyak orang cemas yang ternyata sehat dan menjalani pemeriksaan lanjutan yang tidak perlu.

Dalam praktik, hasil tes tidak berdiri sendiri. Riwayat, pemeriksaan fisik, dan perjalanan penyakit memperbarui peluang sedikit demi sedikit sampai cukup yakin untuk bertindak.

Ringkasnya, hasil tes mengubah keyakinan, tetapi besarnya perubahan bergantung pada titik awal. Informasi yang sama tidak pernah bermakna sama bagi dua orang dengan risiko yang berbeda.

Selanjutnya kita melihat pola yang muncul ketika percobaan yang sama diulang beberapa kali.

## Distribusi binomial

```visual
{"id": "binom", "jenis": "pasangan", "judul": "Syarat binomial", "pasangan": [{"a": "Jumlah percobaan", "b": "tetap"}, {"a": "Hasil", "b": "dua macam"}, {"a": "Peluang", "b": "sama tiap kali"}, {"a": "Percobaan", "b": "saling bebas"}, {"a": "Rerata", "b": "n kali p"}]}
```

**Distribusi binomial** menggambarkan jumlah keberhasilan pada sejumlah percobaan yang tetap, masing-masing dengan dua hasil, peluang sama, dan saling bebas.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Sebaran mana yang sesuai?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Apakah hasil tiap percobaan hanya dua?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"tanya": "Jumlah percobaan tetap dan bebas?", "opsi": [{"t": "Ya", "ke": "x"}, {"t": "Tidak", "ke": "y"}]}, "x": {"hasil": "Binomial", "alasan": "n dan p.", "nada": "good"}, "y": {"hasil": "Periksa asumsi", "alasan": "Mungkin model lain.", "nada": "warn"}, "c": {"tanya": "Apakah data kontinu simetris?", "opsi": [{"t": "Ya", "ke": "z"}, {"t": "Tidak", "ke": "w"}]}, "z": {"hasil": "Normal", "alasan": "Rerata dan SD.", "nada": "good"}, "w": {"hasil": "Transformasi atau lain", "alasan": "Jangan paksakan.", "nada": "warn"}}}
```

Rerata jumlah keberhasilan ialah n kali p, dan variansnya n kali p kali satu kurang p. Contoh pemakaian ialah jumlah pasien yang mengalami efek samping dari sekelompok pasien.

Peluang tepat satu keberhasilan dari beberapa percobaan memperhitungkan semua urutan yang menghasilkan jumlah itu.

Contoh: sebuah obat menimbulkan mual pada 20 persen orang. Pada sepuluh pasien, rata-rata yang diharapkan mual ialah dua. Kenyataannya bisa nol, satu, tiga, atau lebih, dan semua itu mungkin walau peluangnya berbeda.

Bila ada empat mual dari sepuluh, kita tidak langsung menyimpulkan obat berbeda. Pertanyaan yang wajar ialah seberapa sering hasil seperti itu muncul secara kebetulan bila angka 20 persen benar. Cara berpikir ini menjadi dasar uji hipotesis pada bab berikutnya.

Asumsi bebas penting. Bila pasien berasal dari satu keluarga atau satu ruang dengan paparan yang sama, kejadiannya cenderung berkelompok dan model binomial sederhana tidak lagi tepat.

Untuk dua percobaan dengan peluang berhasil p, ada tiga kemungkinan jumlah keberhasilan: nol, satu, atau dua. Peluang nol adalah komplemen dikalikan dua kali, peluang dua adalah p dikalikan dua kali, dan peluang satu dikali dua karena ada dua urutan. Jumlah ketiganya selalu satu.

Pola itu berlanjut pada jumlah percobaan yang lebih banyak, dengan semakin banyak urutan yang mungkin. Perangkat lunak menghitungnya cepat, tetapi memahami contoh kecil membuat hasil komputer tidak terasa sebagai kotak hitam.

Ketika n besar dan p tidak ekstrem, bentuk binomial mendekati lonceng sehingga pendekatan normal dapat dipakai.

Binomial menghitung banyaknya kejadian. Untuk pengukuran yang nilainya bersambung, seperti tinggi badan atau tekanan darah, diperlukan model lain yang digambarkan sebagai kurva halus.

## Distribusi normal

```visual
{"id": "normal_ciri", "jenis": "pasangan", "judul": "Ciri sebaran normal", "pasangan": [{"a": "Bentuk", "b": "simetris lonceng"}, {"a": "Pusat", "b": "rerata sama median"}, {"a": "Lebar", "b": "ditentukan SD"}, {"a": "Skor z", "b": "jarak dalam SD"}, {"a": "Baku", "b": "rerata nol SD satu"}]}
```

**Distribusi normal** berbentuk lonceng, simetris, dan sepenuhnya ditentukan oleh rerata serta simpang baku. Banyak pengukuran biologis mendekatinya, walaupun tidak semua.

```visual
{"id": "normal_s", "jenis": "skema", "judul": "Aturan sebaran normal: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sekitar 68%\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Satu SD</text></g><g data-tip=\"sekitar 95%\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dua SD</text></g><g data-tip=\"sekitar 99,7%\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tiga SD</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Semakin lebar"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sekitar 68%\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Satu SD</text></g><g data-tip=\"sekitar 95%\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dua SD</text></g><g data-tip=\"sekitar 99,7%\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tiga SD</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Sekitar dua pertiga"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sekitar 68%\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Satu SD</text></g><g data-tip=\"sekitar 95%\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dua SD</text></g><g data-tip=\"sekitar 99,7%\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tiga SD</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Hampir semua"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sekitar 68%\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Satu SD</text></g><g data-tip=\"sekitar 95%\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dua SD</text></g><g data-tip=\"sekitar 99,7%\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tiga SD</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Nyaris seluruh"]}]}
```

```visual
{"id": "zlangkah", "jenis": "alur", "judul": "Menghitung skor z", "langkah": [{"t": "Kurangi rerata", "d": "", "nada": "info"}, {"t": "Bagi simpang baku", "d": "", "nada": "warn"}, {"t": "Cari peluang di tabel", "d": "", "nada": "good"}]}
```

**Skor z** menyatakan jarak sebuah nilai dari rerata dalam satuan simpang baku, sehingga nilai dari skala berbeda dapat dibandingkan.

```visual
{"id": "kalk_z", "jenis": "kalkulator", "judul": "Skor z", "input": [{"k": "x", "l": "Nilai", "v": 130, "u": "mmHg"}, {"k": "m", "l": "Rerata", "v": 120, "u": "mmHg"}, {"k": "s", "l": "SD", "v": 10, "u": "mmHg"}], "langkah": [], "hasil": {"l": "z", "f": "(x-m)/s", "u": "SD", "catatan": "Selisih dibagi SD."}, "contoh": [{"nama": "lain", "nilai": {"x": 100, "m": 120, "s": 10}}]}
```

Rentang rujukan laboratorium sering disusun dari sekitar dua simpang baku dari rerata orang sehat, sehingga kira-kira lima persen orang sehat berada di luarnya. Nilai di luar rentang bukan otomatis penyakit.

Skor z dari 1 berarti satu simpang baku di atas rerata, dan minus 2 berarti dua simpang baku di bawahnya. Dengan skor z, nilai tekanan darah dan nilai ujian yang skalanya sama sekali berbeda dapat dibandingkan posisi relatifnya.

Tidak semua variabel normal. Lama rawat dan kadar obat sering miring ke kanan, dan transformasi logaritma dapat membuatnya mendekati normal. Memeriksa gambar sebaran lebih dulu lebih aman daripada mengasumsikan.

Rentang rujukan bukan batas sehat dan sakit. Bila dua puluh pemeriksaan dilakukan pada orang sehat, wajar bila satu di antaranya berada di luar rentang hanya karena kebetulan.

Sifat simetri berguna untuk menghitung cepat. Bila rerata tekanan darah suatu kelompok 120 dengan simpang baku 10, sekitar 95 persen berada antara 100 dan 140, dan di atas 140 hanya sekitar 2,5 persen karena sisa 5 persen terbagi dua ekor.

Nilai ekstrem tidak mustahil pada sebaran normal, hanya jarang. Pada ribuan orang, wajar menemukan beberapa yang berada lebih dari tiga simpang baku.

Sejauh ini sebaran menggambarkan individu. Sekarang kita beralih ke pertanyaan yang berbeda, yaitu seberapa jauh rerata sebuah sampel dapat dipercaya sebagai wakil populasi.

## Sampling dan galat baku

Kita jarang mengukur seluruh populasi. **Sampel** yang diambil memberi perkiraan yang berbeda dari satu sampel ke sampel lain.

```visual
{"id": "clt", "jenis": "alur", "judul": "Teorema limit pusat", "langkah": [{"t": "Ambil banyak sampel", "d": "", "nada": "info"}, {"t": "Hitung rerata tiap sampel", "d": "", "nada": "info"}, {"t": "Sebaran rerata mendekati normal", "d": "", "nada": "good"}]}
```

Teorema limit pusat menyatakan bahwa sebaran rerata sampel mendekati normal bila sampel cukup besar, walaupun data asalnya tidak normal.

```visual
{"id": "se_sd", "jenis": "banding", "judul": "SD lawan SE", "baris": ["Menggambarkan"], "panel": [{"judul": "Simpang baku", "nilai": ["variasi individu"], "nada": "info"}, {"judul": "Galat baku", "nilai": ["ketidakpastian rerata"], "nada": "warn"}, {"judul": "Interval kepercayaan", "nilai": ["rentang perkiraan populasi"], "nada": "good"}]}
```

**Galat baku** rerata diperoleh dari simpang baku dibagi akar jumlah sampel. Ia mengecil bila sampel membesar.

```visual
{"id": "kalk_se", "jenis": "kalkulator", "judul": "Galat baku", "input": [{"k": "s", "l": "Simpang baku", "v": 10, "u": "mg"}, {"k": "r", "l": "Akar jumlah sampel", "v": 5, "u": ""}], "langkah": [], "hasil": {"l": "SE", "f": "s/r", "u": "mg", "catatan": "SD dibagi akar n."}, "contoh": [{"nama": "lain", "nilai": {"s": 10, "r": 10}}]}
```

```visual
{"id": "ci", "jenis": "alur", "judul": "Interval kepercayaan 95%", "langkah": [{"t": "Rerata sampel", "d": "", "nada": "info"}, {"t": "Galat baku", "d": "", "nada": "info"}, {"t": "Rerata tambah kurang 1,96 SE", "d": "", "nada": "warn"}, {"t": "Tafsirkan", "d": "", "nada": "good"}]}
```

Interval kepercayaan 95 persen memberi rentang yang wajar untuk nilai populasi. Interval lebar berarti perkiraannya kurang tepat.

> [!klinis] Positif belum tentu sakit
> Pada penyakit jarang, banyak hasil positif adalah palsu.

> [!warning] SE bukan SD
> Menampilkan SE seolah SD membuat variasi tampak kecil.

Pengambilan sampel yang acak memberi setiap anggota populasi peluang untuk terpilih dan membuat galatnya dapat diperkirakan. Sampel yang dipilih karena mudah dijangkau dapat berbeda secara sistematis, dan galat baku yang kecil tidak memperbaiki bias itu.

Memperbesar sampel empat kali hanya memperkecil galat baku menjadi separuh, karena bergantung pada akar jumlah. Ada titik ketika menambah sampel tidak lagi sepadan dengan biayanya.

Galat baku proporsi dihitung dari akar p kali satu kurang p dibagi n. Prinsipnya sama: sampel lebih besar memberi perkiraan lebih tepat.

Interval kepercayaan 95 persen bukan berarti peluang nilai populasi berada di dalamnya 95 persen, melainkan bila cara pengambilan sampel diulang banyak kali, sekitar 95 persen interval yang dibentuk akan memuat nilai sebenarnya.

Contoh galat baku: tekanan darah dengan simpang baku 20 pada 100 orang memberi galat baku 2, sehingga rerata diperkirakan dalam kisaran kira-kira 4 di atas atau di bawah nilai sampel dengan kepercayaan 95 persen. Pada 400 orang, galat bakunya 1.

Perhatikan bahwa variasi antarorang tidak berubah ketika sampel diperbesar. Yang berubah hanyalah ketepatan kita mengetahui reratanya.

Dalam membaca jurnal, periksa apakah tanda tambah kurang di tabel berarti simpang baku atau galat baku. Keduanya sering ditulis sama padahal maknanya sangat berbeda.

Prinsip yang perlu dibawa pulang ialah bahwa setiap angka dari sampel membawa ketidakpastian, dan melaporkan ketidakpastian itu adalah bagian dari kejujuran, bukan tanda kelemahan penelitian.

## Penerapan: kembali ke skrining

Jelaskan bahwa hasil positif menaikkan kemungkinan sakit tetapi belum memastikannya. Sebutkan angka yang bisa dibayangkan, lalu lakukan tes konfirmasi.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: tes skrining positif", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Pasien dari kelompok berisiko rendah mendapat hasil skrining positif. Penjelasan?", "opsi": [{"t": "Perlu tes konfirmasi, kemungkinan palsu tinggi", "ke": "b"}, {"t": "Pasti sakit", "ke": "x1"}]}, "x1": {"hasil": "Keliru", "alasan": "Sensitivitas tinggi bukan berarti positif pasti benar.", "nada": "bad"}, "b": {"tanya": "Tes konfirmasi juga positif. Lalu?", "opsi": [{"t": "Kemungkinan sakit naik, tindak lanjuti", "ke": "c"}, {"t": "Abaikan", "ke": "x2"}]}, "x2": {"hasil": "Berbahaya", "alasan": "Dua hasil positif tidak boleh diabaikan.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Peluang diperbarui bertahap.", "nada": "good"}}}
```

Penjelasan yang baik kepada pasien misalnya: dari seratus orang dengan hasil seperti Anda, hanya sekitar delapan yang benar sakit, jadi kita periksa lagi. Kalimat dengan jumlah orang lebih mudah dipahami daripada persen bersyarat.

Setelah penjelasan, tanyakan kepada pasien apa yang ia pahami dengan kata-katanya sendiri. Bila ia masih menyimpulkan pasti sakit, ulangi dengan gambar sederhana berisi seratus titik.

## Sudut Dokter

Dokter memikirkan peluang sebelum tes dari keluhan dan faktor risiko, lalu memperbaruinya setelah hasil tes datang.

Saat dokter menyampaikan peluang, apoteker dapat memakai angka yang sama saat konseling sehingga pasien tidak mendengar cerita yang berbeda.

## Sudut Apoteker

Apoteker memakai peluang untuk menafsirkan efek samping yang jarang, memahami interval kepercayaan pada uji klinik, dan menjelaskan angka dengan jujur.

Keduanya perlu menghindari kesan pasti yang tidak ada. Kejujuran tentang ketidakpastian justru membangun kepercayaan bila disertai rencana yang jelas tentang langkah berikutnya.

Latihan yang berguna ialah menghitung nilai prediksi positif untuk dua prevalensi yang berbeda dengan tes yang sama, lalu membandingkan hasilnya.

Saat pasien bertanya tentang efek samping yang jarang, berikan jumlah orang dan tanda yang perlu diwaspadai, bukan sekadar kata jarang. Dengan begitu ia dapat memutuskan dan bertindak.

Hubungkan pula bab ini dengan bab sebelumnya: rerata dan simpang baku yang dulu hanya meringkas data kini menjadi bahan untuk menyatakan seberapa yakin kita tentang populasi.

Pada bab berikutnya nanti, cara berpikir yang sama akan dipakai pula untuk memutuskan apakah perbedaan antarkelompok masuk akal sebagai kebetulan.

Sebagai latihan tambahan, ambil satu laporan berisi persentase, lalu tuliskan ulang tiap angkanya dalam bentuk jumlah orang dari seratus atau dari seribu, dan periksa apakah pesannya masih terasa sama.

Cobalah menjelaskan ulang isi bab ini kepada seorang teman dengan memakai contoh jumlah orang saja, tanpa satu rumus pun, lalu periksa apakah ia memahaminya.

## Pola kasus high-yield {highyield}

- Komplemen, jumlah, kali.
- Nilai prediksi bergantung prevalensi.
- Binomial: tetap, dua, sama, bebas.
- Normal: 68, 95, 99,7.
- SE mengecil dengan akar n.

## Flashcard {kartu}

- [dasar peluang] Apa rentang nilai sebuah peluang? :: Dari nol sampai satu
- [dasar peluang] Apa rumus peluang komplemen kejadian? :: Satu dikurangi peluang terjadi
- [dasar peluang] Apa aturan kejadian saling lepas? :: Jumlahkan masing masing peluang
- [dasar peluang] Apa aturan untuk kejadian bebas? :: Kalikan masing masing peluang
- [dasar peluang] Apa arti peluang bernilai satu? :: Kejadian pasti akan terjadi
- [dasar peluang] Apa arti dua kejadian lepas? :: Tidak dapat terjadi bersamaan
- [dasar peluang] Apa jumlah peluang semua hasil? :: Sama dengan satu penuh
- [dasar peluang] Apa lepas sama dengan bebas? :: Tidak keduanya berbeda arti
- [peluang bersyarat] Apa arti peluang A diberi? :: A setelah B diketahui
- [peluang bersyarat] Apa arti sensitivitas sebuah tes? :: Positif pada orang sakit
- [peluang bersyarat] Apa arti spesifisitas sebuah tes? :: Negatif pada orang sehat
- [peluang bersyarat] Apa arti nilai prediksi positif? :: Sakit di antara positif
- [peluang bersyarat] Apa memengaruhi nilai prediksi positif? :: Prevalensi penyakit di populasi
- [peluang bersyarat] Apa dilakukan pada positif skrining? :: Lakukan tes konfirmasi lagi
- [peluang bersyarat] Apa masalah pada penyakit jarang? :: Banyak hasil positif palsu
- [peluang bersyarat] Apa peluang sebelum tes disebut? :: Probabilitas awal sebelum tes
- [distribusi binomial] Apa syarat jumlah percobaan binomial? :: Ditetapkan sejak awal percobaan
- [distribusi binomial] Apa jumlah hasil tiap percobaan? :: Hanya dua macam saja
- [distribusi binomial] Apa sifat peluang tiap percobaan? :: Sama pada setiap percobaan
- [distribusi binomial] Apa hubungan antar tiap percobaan? :: Saling bebas satu sama
- [distribusi binomial] Apa rerata binomial dari keberhasilan? :: Jumlah n dikali p
- [distribusi binomial] Apa varians binomial dari keberhasilan? :: n kali p kali komplemen
- [distribusi binomial] Apa contoh pemakaian binomial klinis? :: Jumlah pasien efek samping
- [distribusi binomial] Apa parameter distribusi binomial itu? :: Dua yaitu n p
- [distribusi normal] Apa bentuk sebaran normal itu? :: Lonceng yang simetris sempurna
- [distribusi normal] Apa parameter penentu sebaran normal? :: Rerata dan simpang baku
- [distribusi normal] Apa persen dalam satu SD? :: Sekitar enam puluh delapan
- [distribusi normal] Apa persen dalam dua SD? :: Sekitar sembilan puluh lima
- [distribusi normal] Apa arti sebuah skor z? :: Jarak dalam satuan SD
- [distribusi normal] Apa rumus skor z baku? :: Nilai kurang rerata dibagi
- [distribusi normal] Apa rentang rujukan laboratorium lazim? :: Dua SD dari rerata
- [distribusi normal] Apa nilai luar rentang sakit? :: Tidak otomatis berarti penyakit
- [sampling dan galat baku] Apa arti sampel dari populasi? :: Sebagian yang diambil diukur
- [sampling dan galat baku] Apa rumus galat baku rerata? :: SD dibagi akar n
- [sampling dan galat baku] Apa pengaruh sampel makin besar? :: Galat baku makin mengecil
- [sampling dan galat baku] Apa isi teorema limit pusat? :: Rerata sampel mendekati normal
- [sampling dan galat baku] Apa pengali interval kepercayaan 95? :: Sekitar satu koma sembilan
- [sampling dan galat baku] Apa arti interval yang lebar? :: Perkiraan kurang tepat sekali
- [sampling dan galat baku] Apa beda SD dengan SE? :: SD individu SE rerata
- [sampling dan galat baku] Apa syarat sampel mewakili populasi? :: Dipilih secara acak baik
