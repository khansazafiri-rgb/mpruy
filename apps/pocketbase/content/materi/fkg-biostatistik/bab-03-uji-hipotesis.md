<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan logika uji hipotesis.
- Menafsirkan nilai p dengan benar.
- Membedakan galat tipe satu, tipe dua, dan power.
- Membaca interval kepercayaan.
- Memilih uji untuk data numerik.
- Memilih uji kategorik dan korelasi.
- Membedakan makna statistik dan klinis.

## Kasus pembuka

Rian membandingkan skor plak dua puluh pasien sebelum dan sesudah penyuluhan. Ia memasukkan data ke perangkat lunak, memilih uji t untuk dua kelompok bebas, dan mendapat p sama dengan 0,04. Di laporannya ia menulis bahwa penyuluhan terbukti sangat efektif.

Dosennya membaca lalu bertanya tiga hal. Mengapa uji dua kelompok bebas padahal pasiennya sama. Berapa turunnya skor plak. Dan apa yang sebenarnya dimaksud dengan 0,04.

Rian hanya bisa menjawab bahwa angkanya di bawah 0,05.

Di mana letak masalahnya?

Nilai p tidak menyatakan seberapa besar manfaat, dan uji yang salah dapat memberi angka yang keliru. Keputusan tentang bermakna atau tidak hanya sebagian kecil dari cerita.

Dosennya tidak menganggap kesalahan itu memalukan. Perangkat lunak akan menghitung uji apa pun yang diminta tanpa bertanya apakah datanya cocok. Tugas memeriksa kecocokan ada pada orang yang menekan tombol.

Ia meminta Rian menggambar datanya lebih dulu: satu garis untuk tiap pasien, dari skor sebelum ke skor sesudah. Sebagian besar garis turun, beberapa naik, dan dua pasien turun sangat jauh. Gambar itu sudah menceritakan lebih banyak daripada satu angka p.

Lalu pertanyaan terakhir: seandainya skor tidak berubah sama sekali pada kenyataannya, seberapa aneh hasil seperti milik Rian. Itulah yang dijawab oleh nilai p, dan tidak lebih dari itu.

Rian sempat merasa pekerjaannya sia-sia. Dosennya membantah: datanya tetap berharga, pengukurannya rapi, dan semua pasien kembali. Yang perlu diperbaiki hanya cara membacanya, dan itu masih bisa dikerjakan malam itu juga.

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Dari dugaan ke keputusan", "akar": {"t": "Uji", "d": "alat", "anak": [{"t": "Logika", "d": "H0 dan p", "anak": [{"t": "galat"}]}, {"t": "Perkiraan", "d": "interval", "anak": [{"t": "besar efek"}]}, {"t": "Pilihan", "d": "jenis data", "anak": [{"t": "berpasangan atau tidak"}]}]}}
```

```visual
{"id": "al", "jenis": "skema", "judul": "Merencanakan analisis", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"H0.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tulis hipotesis</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Satu.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tentukan luaran utama</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Skala.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kenali jenis data</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Sesuai.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pilih uji</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Di muka.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tetapkan alfa</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"H0.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tulis hipotesis</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Satu.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tentukan luaran utama</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Skala.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kenali jenis data</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Sesuai.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pilih uji</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Di muka.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tetapkan alfa</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tentukan luaran utama</text></svg>", "tab": "Ingat", "nada": "good", "butir": ["Luaran utama ditetapkan sebelum data dilihat agar tidak memilih yang kebetulan bermakna."]}]}
```

Uji hipotesis membantu menilai apakah **kebetulan** cukup menjelaskan hasil.

Rencana analisis disusun sebelum data dikumpulkan: pertanyaan diubah menjadi hipotesis, luaran utama dipilih, jenis datanya dikenali, dan uji ditentukan. Memilih uji setelah melihat hasil membuka peluang memilih yang paling menyenangkan.

Bab ini membahas logika uji, nilai p, dua jenis galat, interval kepercayaan, pemilihan uji, dan makna klinis.

Sebelum menguji, data selalu dilihat dan diringkas. Uji tidak menggantikan deskripsi; ia hanya menambahkan satu penilaian tentang peran kebetulan. Kesalahan entri, nilai ekstrem, dan bentuk sebaran lebih dulu ketahuan dari tabel dan grafik.

Penelitian yang hanya ingin menggambarkan, misalnya prevalensi karies pada satu sekolah, tidak memerlukan uji hipotesis sama sekali. Interval kepercayaan sudah cukup menyatakan ketelitiannya.

Urutan kerja yang aman adalah lihat, ringkas, baru uji. Melompati dua langkah pertama membuat hasil uji diterima tanpa pemeriksaan.

Satu hal lagi perlu disadari sejak awal: uji statistik tidak dapat memperbaiki data yang dikumpulkan dengan buruk. Alat yang tidak dikalibrasi, pemeriksa yang tahu kelompok subjek, atau subjek yang hilang secara tidak acak menghasilkan angka yang rapi tetapi menyesatkan.

## Hipotesis dan logika uji

```visual
{"id": "h0", "jenis": "alur", "judul": "Logika uji", "langkah": [{"t": "Anggap H0", "d": "tidak ada beda", "nada": "info"}, {"t": "Kumpulkan data", "d": "ukur", "nada": "info"}, {"t": "Hitung p", "d": "seberapa janggal", "nada": "warn"}, {"t": "Putuskan", "d": "tolak atau tidak", "nada": "good"}]}
```

```visual
{"id": "h0_k", "jenis": "pasangan", "judul": "Istilah", "pasangan": [{"a": "H0", "b": "tidak ada beda"}, {"a": "H1", "b": "ada beda"}, {"a": "Dua arah", "b": "lebih atau kurang"}, {"a": "Satu arah", "b": "satu sisi saja"}]}
```

Uji berangkat dari anggapan **tidak ada** perbedaan.

Hipotesis nol menyatakan tidak ada perbedaan atau hubungan, sedangkan hipotesis alternatif menyatakan ada. Uji menghitung seberapa janggal data yang diperoleh bila hipotesis nol benar. Bila sangat janggal, hipotesis nol ditolak.

Logikanya mirip pembuktian terbalik. Kita tidak membuktikan hipotesis alternatif secara langsung. Kita menunjukkan bahwa data sulit dijelaskan oleh hipotesis nol.

Uji dua arah mempertimbangkan perbedaan ke arah mana pun. Uji satu arah hanya satu arah dan perlu alasan kuat yang ditetapkan sebelum data dilihat.

Gagal menolak hipotesis nol tidak sama dengan membuktikannya. Terdakwa yang tidak terbukti bersalah belum tentu tidak bersalah; buktinya saja yang tidak cukup. Untuk menunjukkan dua perlakuan setara diperlukan rancangan kesetaraan dengan batas selisih yang ditetapkan lebih dulu.

Hipotesis disusun dari pertanyaan yang jelas: siapa pesertanya, apa yang dibandingkan, luaran apa yang diukur, dan kapan. Pertanyaan kabur menghasilkan banyak uji yang tidak menjawab apa pun.

Contoh pasangan hipotesis: hipotesis nol menyatakan rerata skor plak sebelum dan sesudah penyuluhan sama, sedangkan hipotesis alternatif menyatakan keduanya berbeda. Keduanya berbicara tentang populasi, bukan tentang dua puluh pasien yang kebetulan diukur. Pada dua puluh pasien itu perbedaannya sudah terlihat langsung; yang dipertanyakan adalah apakah perbedaan serupa dapat diharapkan pada orang lain seperti mereka.

Karena menyangkut populasi, cara memilih subjek ikut menentukan sejauh mana jawaban berlaku.

## Nilai p

```visual
{"id": "np", "jenis": "banding", "judul": "Nilai p", "baris": ["Benar?"], "panel": [{"judul": "Peluang data sejauh ini bila H0 benar", "nilai": ["ya"], "nada": "good"}, {"judul": "Peluang H0 benar", "nilai": ["tidak"], "nada": "bad"}, {"judul": "Besar efek", "nilai": ["tidak"], "nada": "bad"}, {"judul": "Penting klinis", "nilai": ["tidak"], "nada": "bad"}]}
```

```visual
{"id": "np_z", "jenis": "zona", "judul": "Membaca p", "zona": [{"t": "Kecil", "sub": "di bawah alfa", "nada": "good", "butir": ["tolak H0"]}, {"t": "Sekitar alfa", "sub": "batas rapuh", "nada": "warn", "butir": ["jangan mutlak"]}, {"t": "Besar", "sub": "di atas alfa", "nada": "info", "butir": ["belum cukup bukti"]}]}
```

Nilai p adalah ukuran **kejanggalan**, bukan kebenaran.

Nilai p adalah peluang memperoleh hasil sejauh itu atau lebih ekstrem bila hipotesis nol benar. Ia bukan peluang hipotesis nol benar, bukan peluang hasil terjadi karena kebetulan semata, dan bukan ukuran besar efek.

Batas 0,05 adalah kesepakatan, bukan hukum alam. Nilai 0,049 dan 0,051 hampir sama kuatnya sebagai bukti, sehingga memperlakukan keduanya sebagai hitam dan putih menyesatkan.

Nilai p bergantung pada besar efek dan jumlah sampel. Efek kecil dapat menjadi bermakna bila sampel sangat besar.

Bayangkan koin yang dilempar sepuluh kali dan menghasilkan sembilan gambar. Bila koinnya seimbang, hasil seekstrem itu jarang, sehingga kita curiga. Kecurigaan itu bukan hitungan peluang bahwa koinnya seimbang, melainkan pernyataan bahwa data tersebut sulit diharapkan dari koin seimbang.

Melaporkan nilai p sebenarnya, misalnya 0,032, lebih informatif daripada hanya menulis kurang dari 0,05. Nilai yang sangat kecil ditulis kurang dari 0,001, bukan nol.

Nilai p juga mengandaikan model yang dipakai benar: pengamatan saling bebas sesuai rancangan, bentuk data sesuai syarat uji, dan analisis tidak dipilih-pilih. Bila andaian itu dilanggar, angkanya bisa tampak meyakinkan padahal tidak berarti.

Mencoba berbagai cara sampai muncul nilai di bawah 0,05, atau menambah subjek sambil terus mengintip hasil lalu berhenti ketika bermakna, menaikkan positif palsu jauh di atas alfa yang ditulis.

Karena itu kalimat seperti terbukti dengan p sekian sebaiknya dihindari. Kalimat yang lebih jujur menyebut seberapa besar selisih yang diamati, dalam rentang berapa, dan bahwa hasil sebesar itu jarang muncul bila sebenarnya tidak ada perbedaan.

## Galat dan power

```visual
{"id": "ge", "jenis": "banding", "judul": "Dua galat", "baris": ["H0 sebenarnya benar", "H0 sebenarnya salah"], "panel": [{"judul": "Tolak H0", "nilai": ["tipe satu", "tepat"], "nada": "warn"}, {"judul": "Tidak tolak", "nilai": ["tepat", "tipe dua"], "nada": "info"}]}
```

```visual
{"id": "ge_p", "jenis": "pasangan", "judul": "Angka", "pasangan": [{"a": "Alfa", "b": "batas tipe satu"}, {"a": "Beta", "b": "peluang tipe dua"}, {"a": "Power", "b": "1 kurang beta"}, {"a": "Banyak uji", "b": "positif palsu naik"}]}
```

Keputusan dari sampel selalu bisa **keliru**.

Galat tipe satu adalah menolak hipotesis nol yang sebenarnya benar, atau positif palsu. Alfa membatasi peluangnya. Galat tipe dua adalah gagal menolak hipotesis nol yang sebenarnya salah, atau negatif palsu, dengan peluang beta.

Power sama dengan satu dikurangi beta. Sampel kecil memberi power rendah sehingga efek nyata mudah terlewat.

Makin banyak uji dilakukan, makin besar peluang setidaknya satu tampak bermakna hanya karena kebetulan. Pada dua puluh uji independen dengan alfa 0,05 dan semua hipotesis nol benar, peluang minimal satu positif palsu sekitar 64 persen.

Kedua galat memiliki akibat yang berbeda. Positif palsu dapat membuat praktik mengadopsi bahan yang tidak lebih baik, sedangkan negatif palsu membuat manfaat yang nyata ditinggalkan. Penetapan alfa dan beta mencerminkan mana yang lebih dikhawatirkan.

Koreksi Bonferroni membagi alfa dengan jumlah uji. Cara ini sederhana tetapi konservatif. Yang lebih mendasar ialah membatasi jumlah pertanyaan dan menyebut analisis tambahan sebagai eksploratif.

Contoh sehari-hari: pemeriksaan penyaring yang menyatakan lesi pada gigi sehat mirip galat tipe satu, sedangkan lesi nyata yang terlewat mirip tipe dua. Bedanya, pada uji statistik yang dinilai adalah klaim tentang populasi, bukan satu gigi.

Hasil penelitian tunggal yang mengejutkan layak ditunggu pengulangannya. Temuan yang muncul lagi pada sampel lain jauh lebih meyakinkan daripada satu nilai p yang kecil.

## Interval kepercayaan

```visual
{"id": "ik", "jenis": "alur", "judul": "Interval 95 persen", "langkah": [{"t": "Perkiraan", "d": "selisih 1,2", "nada": "info"}, {"t": "Margin", "d": "0,8", "nada": "warn"}, {"t": "Rentang", "d": "0,4 sampai 2,0", "nada": "info"}, {"t": "Baca", "d": "tidak memuat 0", "nada": "good"}]}
```

```visual
{"id": "ik_b", "jenis": "banding", "judul": "Nilai tanpa efek", "baris": ["Angka batas"], "panel": [{"judul": "Selisih rerata", "nilai": ["nol"], "nada": "info"}, {"judul": "Rasio risiko", "nilai": ["satu"], "nada": "info"}, {"judul": "Odds ratio", "nilai": ["satu"], "nada": "info"}, {"judul": "Memuat batas", "nilai": ["tidak bermakna"], "nada": "warn"}]}
```

Interval memberi **besar** dan ketidakpastian sekaligus.

Interval kepercayaan 95 persen adalah rentang yang dibentuk dengan cara yang, bila diulang berkali-kali, sekitar 95 persen di antaranya memuat nilai populasi. Interval sempit berarti perkiraan teliti.

Untuk selisih, interval yang memuat nol berarti tidak bermakna pada tingkat yang setara. Untuk rasio seperti risiko relatif atau odds ratio, nilai tanpa efek adalah satu.

Interval juga memudahkan perbandingan dengan batas klinis. Bila selisih terkecil yang berarti adalah 0,5 milimeter dan seluruh interval berada di atasnya, manfaatnya meyakinkan. Bila seluruhnya di bawahnya, manfaatnya ada tetapi kecil. Bila interval melintasi batas, jawabannya belum pasti.

Interval kepercayaan tidak memperbaiki bias. Perkiraan yang miring tetap miring walaupun rentangnya sempit.

Lebar interval dipengaruhi jumlah sampel, keragaman data, dan tingkat kepercayaan yang dipilih. Interval 99 persen lebih lebar daripada 95 persen untuk data yang sama, karena menuntut keyakinan lebih tinggi.

Dua interval kelompok yang sedikit bertumpang tindih tidak otomatis berarti selisihnya tidak bermakna. Yang perlu dilihat adalah interval untuk selisihnya.

Saat membaca abstrak yang hanya memuat nilai p, cari tabel hasil di dalam artikel. Rerata tiap kelompok, simpang baku, dan jumlah subjek memungkinkan pembaca memperkirakan sendiri besar selisih dan ketelitiannya. Bila angka itu pun tidak ada, kesimpulan penulis sulit diperiksa.

## Pemilihan uji numerik

```visual
{"id": "pu", "jenis": "banding", "judul": "Numerik", "baris": ["Normal", "Tidak normal"], "panel": [{"judul": "Dua bebas", "nilai": ["t tak berpasangan", "Mann-Whitney"], "nada": "info"}, {"judul": "Dua berpasangan", "nilai": ["t berpasangan", "Wilcoxon"], "nada": "good"}, {"judul": "Tiga atau lebih", "nilai": ["ANOVA", "Kruskal-Wallis"], "nada": "warn"}, {"judul": "Korelasi", "nilai": ["Pearson", "Spearman"], "nada": "info"}]}
```

```visual
{"id": "pu_p", "jenis": "pohon", "judul": "Uji numerik", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Subjek sama diukur dua kali?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Uji berpasangan", "alasan": "t atau Wilcoxon.", "nada": "good"}, "c": {"hasil": "Uji bebas", "alasan": "t, Mann-Whitney, ANOVA.", "nada": "info"}}}
```

```visual
{"id": "pu_a", "jenis": "skema", "judul": "Sesudah ANOVA", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Semua.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">uji keseluruhan</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Cek p.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bermakna?</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Post hoc.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">uji lanjut</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Alfa.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">koreksi ganda</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Mana.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lapor pasangan</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Semua.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">uji keseluruhan</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Cek p.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bermakna?</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Post hoc.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">uji lanjut</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Alfa.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">koreksi ganda</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Mana.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lapor pasangan</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">uji lanjut</text></svg>", "tab": "Ingat", "nada": "warn", "butir": ["ANOVA hanya menyatakan ada perbedaan di antara kelompok, bukan pasangan mana."]}]}
```

Tiga pertanyaan: berapa **kelompok**, berpasangan atau tidak, dan normalkah.

Untuk dua kelompok bebas dengan data numerik normal dipakai uji t tidak berpasangan, dan bila tidak normal uji Mann-Whitney. Untuk pengukuran berpasangan dipakai uji t berpasangan atau Wilcoxon. Untuk lebih dari dua kelompok bebas dipakai ANOVA satu arah atau Kruskal-Wallis.

ANOVA yang bermakna menyatakan ada perbedaan di antara kelompok, belum menunjukkan pasangan yang mana. Uji lanjut dengan koreksi perbandingan ganda menjawabnya.

Berpasangan tidak hanya berarti sebelum dan sesudah. Gigi kiri dan kanan pada mulut yang sama dalam rancangan belah mulut juga berpasangan, begitu pula pasangan kasus dan kontrol yang dicocokkan satu per satu.

Beberapa gigi dari satu orang tidak saling bebas. Menghitung tiap gigi sebagai subjek tersendiri membuat sampel tampak lebih besar daripada sebenarnya. Analisis perlu memakai rerata per orang atau metode yang memperhitungkan pengelompokan.

Kenormalan dinilai pada hal yang sesuai: untuk uji t berpasangan yang diperiksa adalah bentuk selisih tiap pasangan, bukan bentuk skor sebelum dan sesudah secara terpisah. Untuk uji t bebas diperiksa bentuk tiap kelompok, dan keragaman keduanya juga diperhatikan; ada koreksi Welch bila ragamnya berbeda.

Uji nonparametrik bekerja dengan peringkat sehingga tahan terhadap nilai ekstrem, dengan harga sedikit kehilangan power bila data sebenarnya normal.

Membandingkan tiga kelompok dengan tiga uji t terpisah menaikkan peluang positif palsu. Karena itu perbandingan keseluruhan dilakukan lebih dulu.

## Uji kategorik dan korelasi

```visual
{"id": "uk", "jenis": "banding", "judul": "Kategorik", "baris": ["Uji"], "panel": [{"judul": "Dua kelompok bebas", "nilai": ["chi-kuadrat"], "nada": "info"}, {"judul": "Harapan sel kecil", "nilai": ["Fisher"], "nada": "warn"}, {"judul": "Berpasangan", "nilai": ["McNemar"], "nada": "good"}, {"judul": "Lebih dari dua", "nilai": ["chi-kuadrat"], "nada": "info"}]}
```

```visual
{"id": "uk_r", "jenis": "banding", "judul": "Koefisien r", "baris": ["Arti"], "panel": [{"judul": "Mendekati +1", "nilai": ["searah kuat"], "nada": "good"}, {"judul": "Mendekati -1", "nilai": ["berlawanan kuat"], "nada": "warn"}, {"judul": "Mendekati 0", "nilai": ["tak linear"], "nada": "info"}, {"judul": "Sebab akibat", "nilai": ["tidak terbukti"], "nada": "bad"}]}
```

Data kategorik dibandingkan lewat **frekuensi**.

Dua kelompok bebas dibandingkan dengan chi-kuadrat, atau uji eksak Fisher bila frekuensi harapan sel kecil. Data kategorik berpasangan, misalnya status ya atau tidak sebelum dan sesudah pada orang yang sama, memakai McNemar.

Hubungan linear dua variabel numerik diukur dengan korelasi Pearson, atau Spearman bila data tidak normal atau ordinal. Koefisien berada antara minus satu dan satu. Korelasi tidak membuktikan sebab akibat.

Sebelum menghitung korelasi, lihat diagram tebarnya. Hubungan melengkung dapat memberi koefisien mendekati nol walaupun hubungannya kuat, dan satu titik jauh dapat menciptakan korelasi yang tidak ada pada titik lain.

Tabel dua kali dua untuk chi-kuadrat berisi jumlah orang, bukan persentase. Memasukkan persentase ke perhitungan menghasilkan angka yang tidak bermakna.

```visual
{"id": "gp", "jenis": "banding", "judul": "Satuan analisis", "baris": ["Risiko"], "panel": [{"judul": "Orang", "nilai": ["sesuai"], "nada": "good"}, {"judul": "Gigi dari satu orang", "nilai": ["tidak bebas"], "nada": "warn"}, {"judul": "Sisi mulut", "nilai": ["berpasangan"], "nada": "info"}, {"judul": "Titik poket", "nilai": ["terkelompok"], "nada": "warn"}]}
```

Kesepakatan antar pemeriksa tidak diukur dengan korelasi, karena dua pemeriksa dapat berkorelasi sempurna walaupun yang satu selalu mencatat satu milimeter lebih dalam. Untuk kesepakatan dipakai kappa pada data kategorik atau koefisien korelasi intrakelas pada data numerik.

Regresi melangkah lebih jauh dengan memperkirakan nilai satu variabel dari variabel lain, dan dapat memasukkan beberapa faktor sekaligus.

Memilih uji bukan mencari yang memberi nilai p paling kecil. Pilihan mengikuti rancangan dan jenis data, sehingga dua orang yang membaca rencana yang sama akan memilih uji yang sama. Bila ragu, tanyakan kepada ahli statistik sebelum data dikumpulkan, karena sesudahnya pilihan untuk memperbaiki rancangan sudah tertutup.

## Makna klinis

```visual
{"id": "mk", "jenis": "banding", "judul": "Statistik lawan klinis", "baris": ["Contoh"], "panel": [{"judul": "Bermakna, kecil", "nilai": ["beda 0,05 mm"], "nada": "warn"}, {"judul": "Tak bermakna, lebar", "nilai": ["sampel kecil"], "nada": "bad"}, {"judul": "Bermakna, besar", "nilai": ["layak dipakai"], "nada": "good"}, {"judul": "Tak bermakna, sempit", "nilai": ["efek kecil"], "nada": "info"}]}
```

```visual
{"id": "mk_a", "jenis": "alur", "judul": "Urutan membaca", "langkah": [{"t": "Besar efek", "d": "berapa", "nada": "good"}, {"t": "Interval", "d": "seberapa pasti", "nada": "info"}, {"t": "Nilai p", "d": "pelengkap", "nada": "warn"}, {"t": "Klinis", "d": "layak?", "nada": "good"}]}
```

Bermakna secara statistik belum tentu **berarti** bagi pasien.

Makna klinis menanyakan apakah selisihnya cukup besar untuk mengubah keputusan, dengan mempertimbangkan biaya, risiko, dan kenyamanan. Selisih kedalaman poket beberapa perseratus milimeter tidak terasa bagi pasien walaupun nilai p-nya sangat kecil.

Sebaliknya, hasil tidak bermakna dengan interval lebar belum menyingkirkan manfaat yang penting.

Selisih minimal yang bermakna klinis sebaiknya ditentukan sebelum penelitian, misalnya dari kesepakatan ahli atau dari perubahan yang dirasakan pasien. Angka yang sama dipakai untuk menghitung besar sampel.

Luaran pengganti seperti skor plak tidak selalu sejalan dengan luaran yang dirasakan, misalnya perdarahan, kegoyangan, atau kehilangan gigi. Semakin jauh luaran dari kepentingan pasien, semakin hati-hati kesimpulannya.

```visual
{"id": "bp", "jenis": "zona", "judul": "Interval terhadap batas klinis", "zona": [{"t": "Di atas batas", "sub": "seluruh interval", "nada": "good", "butir": ["manfaat meyakinkan"]}, {"t": "Melintasi", "sub": "belum pasti", "nada": "warn", "butir": ["perlu data"]}, {"t": "Di bawah batas", "sub": "seluruh interval", "nada": "info", "butir": ["manfaat kecil"]}]}
```

Ukuran yang membantu keputusan antara lain selisih risiko dan jumlah pasien yang perlu ditangani agar satu orang tambahan mendapat manfaat. Bila risiko karies turun dari 20 persen menjadi 10 persen, selisih risikonya 10 poin dan sekitar sepuluh orang perlu diberi perlakuan untuk mencegah satu kejadian.

Penurunan dari 2 persen ke 1 persen juga berarti separuh, tetapi seratus orang perlu diberi perlakuan untuk hasil yang sama.

## Penerapan klinis

```visual
{"id": "ks", "jenis": "banding", "judul": "Laporan Rian", "baris": ["Perbaikan"], "panel": [{"judul": "Hanya p 0,04", "nilai": ["beri selisih dan interval"], "nada": "bad"}, {"judul": "Uji t pada data pasangan", "nilai": ["ganti berpasangan"], "nada": "bad"}, {"judul": "Banyak uji", "nilai": ["tetapkan utama"], "nada": "warn"}, {"judul": "Klaim penting", "nilai": ["nilai klinis"], "nada": "warn"}]}
```

```visual
{"id": "algo", "jenis": "pohon", "judul": "p besar", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Interval masih memuat efek penting?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Belum dapat disimpulkan", "alasan": "Perlu data lebih.", "nada": "warn"}, "c": {"hasil": "Efek besar tak didukung", "alasan": "Efek mungkin kecil.", "nada": "info"}}}
```

Rian mengulang analisisnya dengan uji berpasangan, atau Wilcoxon karena skor plaknya tidak normal. Ia melaporkan median penurunan, interval kepercayaan, dan nilai p, lalu menilai apakah penurunan sebesar itu berarti bagi kesehatan gusi.

> [!warning] p bukan besar efek
> Selalu cari selisih dan intervalnya.

> [!klinis] Tetapkan luaran utama di muka
> Satu pertanyaan, satu jawaban utama.

> [!tip] Cara ingat
> Pasangan dulu, normal kemudian.

Dalam laporan barunya Rian menulis bahwa median skor plak turun, menyebut rentang interval, dan menambahkan bahwa tanpa kelompok pembanding ia tidak dapat memastikan penurunan itu disebabkan penyuluhan. Pasien yang tahu akan diperiksa lagi mungkin menyikat lebih rajin.

Kalimat terakhir itu tidak melemahkan laporannya. Justru karena batasnya disebut, pembaca dapat mempercayai sisanya.

Dalam jurnal, perhatikan apakah luaran utama disebut di bagian metode dan apakah hasilnya yang paling ditonjolkan di ringkasan. Bila yang ditonjolkan justru temuan subkelompok yang tidak direncanakan, perlakukan sebagai dugaan untuk diuji lagi.

Di klinik, cara berpikir yang sama berguna ketika tenaga penjual menyebut produknya terbukti bermakna. Tanyakan selisihnya berapa, diukur pada siapa, dibandingkan dengan apa, dan selama berapa lama. Empat pertanyaan itu biasanya cukup untuk menilai apakah klaimnya pantas mengubah kebiasaan.

## Sudut Dokter Gigi

Membaca artikel dengan urutan besar efek, interval, lalu nilai p menghindarkan dari kesimpulan yang berlebihan.

Latihan pertama: tentukan uji untuk tiga bahan yang kekerasannya normal.

Latihan kedua: tafsirkan p 0,30 dengan interval lebar.

Latihan ketiga: sebutkan arti interval odds ratio 0,8 sampai 2,4.

Latihan keempat: hitung peluang positif palsu dari dua uji.

## Pola kasus high-yield {highyield}

- Sebelum dan sesudah pada orang sama: uji berpasangan.
- Tiga kelompok normal: ANOVA.
- Sel harapan kecil: Fisher.
- Interval selisih memuat nol: tidak bermakna.
- p kecil bukan berarti efek besar.

## Flashcard {kartu}

- [hipotesis dan logika uji] Apa isi hipotesis nol penelitian? :: Tidak ada perbedaan
- [hipotesis dan logika uji] Apa isi hipotesis alternatif penelitian? :: Ada suatu perbedaan
- [hipotesis dan logika uji] Apa dinilai pada uji statistik? :: Kejanggalan data teramati
- [hipotesis dan logika uji] Apa arti uji dua arah? :: Beda arah manapun
- [hipotesis dan logika uji] Kapan arah uji harus ditetapkan? :: Sebelum melihat data
- [nilai p] Apa arti nilai p sebenarnya? :: Peluang data bila H0
- [nilai p] Apakah p peluang H0 benar? :: Bukan begitu artinya
- [nilai p] Apa batas lazim nilai p? :: Nol koma nol lima
- [nilai p] Apa dipengaruhi oleh jumlah sampel? :: Nilai p teramati
- [nilai p] Apa tidak digambarkan nilai p? :: Besar efek nyata
- [galat dan power] Apa arti galat tipe satu? :: Positif palsu saja
- [galat dan power] Apa arti galat tipe dua? :: Negatif palsu saja
- [galat dan power] Apa rumus power sebuah uji? :: Satu kurang beta
- [galat dan power] Apa akibat uji terlalu banyak? :: Positif palsu naik
- [galat dan power] Apa akibat sampel terlalu kecil? :: Power menjadi rendah
- [interval kepercayaan] Apa arti interval yang sempit? :: Perkiraan lebih teliti
- [interval kepercayaan] Berapa nilai tanpa efek selisih? :: Angka nol saja
- [interval kepercayaan] Berapa nilai tanpa efek rasio? :: Angka satu saja
- [interval kepercayaan] Apa arti interval memuat nol? :: Tidak bermakna statistik
- [interval kepercayaan] Apa diberikan interval selain arah? :: Besar dan ketidakpastian
- [pemilihan uji numerik] Apa uji dua kelompok bebas normal? :: Uji t bebas
- [pemilihan uji numerik] Apa uji berpasangan data normal? :: Uji t berpasangan
- [pemilihan uji numerik] Apa pengganti t bebas nonparametrik? :: Uji Mann-Whitney saja
- [pemilihan uji numerik] Apa pengganti t berpasangan nonparametrik? :: Uji Wilcoxon saja
- [pemilihan uji numerik] Apa uji tiga kelompok normal? :: Uji ANOVA satu
- [pemilihan uji numerik] Apa pengganti ANOVA data miring? :: Uji Kruskal-Wallis saja
- [uji kategorik dan korelasi] Apa uji proporsi kelompok bebas? :: Uji chi kuadrat
- [uji kategorik dan korelasi] Apa uji bila sel kecil? :: Uji eksak Fisher
- [uji kategorik dan korelasi] Apa uji kategorik yang berpasangan? :: Uji McNemar saja
- [uji kategorik dan korelasi] Apa korelasi data normal numerik? :: Korelasi Pearson saja
- [uji kategorik dan korelasi] Apa korelasi untuk data ordinal? :: Korelasi Spearman saja
- [uji kategorik dan korelasi] Apakah korelasi membuktikan sebab akibat? :: Tidak membuktikan sebab
- [makna klinis] Apa ditanyakan makna klinis penelitian? :: Apakah mengubah keputusan
- [makna klinis] Apa dibaca sebelum nilai p? :: Besar efek dahulu
- [makna klinis] Bisakah efek remeh bermakna statistik? :: Bisa bila besar
- [makna klinis] Apa dipertimbangkan selain besar selisih? :: Biaya dan risiko
- [pemilihan uji numerik] Apa dijawab uji lanjut ANOVA? :: Pasangan mana berbeda
- [hipotesis dan logika uji] Apa ditetapkan sebelum melihat data? :: Luaran utama penelitian
- [galat dan power] Apa dibatasi oleh nilai alfa? :: Galat tipe satu
- [nilai p] Apa arti p sangat besar? :: Belum cukup bukti
