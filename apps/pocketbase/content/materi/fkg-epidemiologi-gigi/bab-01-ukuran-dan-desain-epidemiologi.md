<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Membedakan prevalensi dan insidensi serta menghitungnya.
- Menjelaskan studi potong lintang.
- Menjelaskan studi kasus kontrol.
- Menjelaskan studi kohort.
- Menyebut ciri uji acak terkontrol.
- Menghitung dan menafsirkan risiko relatif serta odds ratio.
- Mengenali bias dan perancu.

## Kasus pembuka

Dokter Sinta memeriksa seratus murid pada satu pagi dan sekaligus menanyakan berapa sering mereka minum teh manis. Anak yang sering minum teh manis ternyata lebih banyak berlubang. Ia menulis di laporan bahwa teh manis menyebabkan karies pada murid sekolah itu.

Seorang rekan bertanya: dari pemeriksaan satu pagi, bagaimana kamu tahu mana yang terjadi lebih dulu?

Bisa jadi teh manis menambah lubang. Bisa jadi pula anak yang sakit gigi berat justru diberi teh manis karena sulit makan. Atau ada hal ketiga, misalnya keadaan keluarga, yang memengaruhi keduanya.

Apa yang sebenarnya boleh disimpulkan?

Pertanyaan itu mengganggu Dokter Sinta sepanjang hari. Datanya nyata: anak yang sering minum teh manis memang lebih banyak berlubang pada pagi itu. Yang belum nyata adalah ceritanya. Data yang sama dapat dijelaskan dengan beberapa cara, dan pemeriksaan satu kali tidak dapat memilih di antaranya.

Ia kemudian membuka kembali catatannya. Ternyata sebagian besar anak yang sering minum teh manis berasal dari dusun yang jauh dari sumber air bersih dan jarang ke puskesmas. Faktor dusun mungkin menjelaskan sebagian perbedaan yang ia lihat.

Kejadian seperti ini biasa, bukan aib. Hampir setiap temuan awal berbentuk hubungan. Keahlian epidemiologi terletak pada tahu apa yang boleh dikatakan dari temuan itu dan desain apa yang dibutuhkan untuk melangkah lebih jauh.

Sore itu ia menggambar tiga panah di kertas: dari teh manis ke karies, dari karies ke teh manis, dan dari keadaan dusun ke keduanya. Ketiga gambar cocok dengan data yang ia punya. Untuk memilih, ia membutuhkan informasi tentang waktu dan tentang dusun.

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Bertanya tentang kelompok", "akar": {"t": "Bagian", "d": "isi", "anak": [{"t": "Seberapa", "d": "frekuensi", "anak": [{"t": "prevalensi"}]}, {"t": "Mengapa", "d": "desain", "anak": [{"t": "asosiasi"}]}, {"t": "Waspada", "d": "kesalahan", "anak": [{"t": "bias"}]}]}}
```

```visual
{"id": "des", "jenis": "banding", "judul": "Memilih desain", "baris": ["Pertanyaan"], "panel": [{"judul": "Potong lintang", "nilai": ["seberapa banyak"], "nada": "info"}, {"judul": "Kasus kontrol", "nilai": ["sebab penyakit jarang"], "nada": "warn"}, {"judul": "Kohort", "nilai": ["apa akibat paparan"], "nada": "good"}, {"judul": "Uji acak", "nilai": ["apakah intervensi bekerja"], "nada": "good"}]}
```

Desain menentukan **kesimpulan**.

Epidemiologi mempelajari sebaran dan penentu penyakit pada kelompok. Bab ini membahas cara menghitung frekuensi, empat desain studi yang paling sering muncul, ukuran hubungan, dan kesalahan yang dapat menipu.

Urutan pembahasan mengikuti pertanyaan yang wajar muncul: seberapa banyak, mengapa, seberapa kuat hubungannya, dan apa yang bisa membuat kita keliru. Rumusnya sedikit, tetapi setiap rumus punya syarat tentang siapa yang dihitung.

Satu kebiasaan membantu sepanjang bab: sebelum menghitung, tanyakan siapa yang berada di pembilang, siapa di penyebut, dan kapan mereka diamati. Banyak kesalahan menjawab soal berasal dari penyebut yang keliru.

## Ukuran frekuensi

```visual
{"id": "fk", "jenis": "banding", "judul": "Dua ukuran", "baris": ["Isi"], "panel": [{"judul": "Prevalensi", "nilai": ["semua kasus"], "nada": "info"}, {"judul": "Insidensi", "nilai": ["kasus baru"], "nada": "warn"}, {"judul": "Pembagi", "nilai": ["populasi atau berisiko"], "nada": "info"}, {"judul": "Waktu", "nilai": ["titik atau kurun"], "nada": "good"}]}
```

```visual
{"id": "fk_b", "jenis": "alur", "judul": "Bak kolam kasus", "langkah": [{"t": "Kasus baru", "d": "masuk", "nada": "warn"}, {"t": "Kolam", "d": "prevalensi", "nada": "info"}, {"t": "Sembuh", "d": "keluar", "nada": "good"}, {"t": "Meninggal", "d": "keluar", "nada": "bad"}]}
```

```visual
{"id": "fk_h", "jenis": "pasangan", "judul": "Contoh hitung", "pasangan": [{"a": "Diperiksa", "b": "200 murid"}, {"a": "Karies aktif", "b": "50 murid"}, {"a": "Prevalensi", "b": "25 persen"}, {"a": "Bebas di awal", "b": "dasar insidensi"}]}
```

Semua atau **baru**.

Prevalensi adalah proporsi orang yang mengalami suatu kondisi, baik kasus lama maupun baru, pada suatu waktu. Insidensi menghitung kasus baru dalam kurun tertentu dibanding populasi yang berisiko, yaitu mereka yang belum mengalaminya di awal.

Bayangkan kolam. Kasus baru mengalir masuk, sedangkan kesembuhan dan kematian mengalirkannya keluar. Isi kolam pada satu saat adalah prevalensi, dan derasnya aliran masuk adalah insidensi. Penyakit kronik yang bertahan lama membuat kolam penuh meskipun aliran masuk kecil.

Untuk perencanaan pelayanan, prevalensi menunjukkan berapa banyak yang perlu ditangani. Untuk menilai pencegahan, insidensi menunjukkan apakah penyakit baru berkurang.

Contoh: dari 200 murid diperiksa, 50 memiliki karies aktif. Prevalensi karies aktif saat itu 50 dibagi 200, yaitu 25 persen. Setahun kemudian, dari 150 murid yang semula bebas karies aktif, 30 memperoleh lesi baru. Insidensi kumulatifnya 30 dibagi 150, yaitu 20 persen dalam setahun. Perhatikan pembaginya berubah: anak yang sudah sakit di awal tidak lagi berisiko menjadi kasus baru.

Bila lama pengamatan tiap orang berbeda, dipakai laju insidensi dengan pembagi orang-waktu, misalnya kasus baru per seratus orang-tahun. Gagasannya sama, yaitu membagi kejadian baru dengan kesempatan untuk mengalaminya.

Karies juga bisa dihitung per permukaan gigi, bukan per orang, ketika yang ditanyakan adalah berapa permukaan baru yang terkena. Selalu periksa satuan yang dipakai.

Hubungan antara prevalensi, insidensi, dan lama penyakit dapat dipahami secara kira-kira: prevalensi bertambah bila insidensi naik atau bila orang bertahan lebih lama dengan kondisinya. Perawatan yang memperpanjang hidup penderita penyakit kronik dapat menaikkan prevalensi walaupun pencegahan berjalan baik.

Pada karies gigi tetap, indeks yang menghitung riwayat penyakit tidak pernah turun pada orang yang sama. Karena itu penurunan prevalensi di masyarakat baru terlihat ketika generasi yang lebih muda tumbuh dengan lebih sedikit karies.

Angka tanpa keterangan waktu tidak lengkap. Prevalensi titik menggambarkan satu saat, sedangkan prevalensi periode mencakup semua yang pernah mengalaminya dalam suatu rentang, misalnya sakit gigi dalam sebulan terakhir. Keduanya bisa sangat berbeda untuk keluhan yang hilang timbul.

## Studi potong lintang

```visual
{"id": "pl", "jenis": "alur", "judul": "Potong lintang", "langkah": [{"t": "Populasi", "d": "satu waktu", "nada": "info"}, {"t": "Ukur paparan", "d": "sekarang", "nada": "info"}, {"t": "Ukur penyakit", "d": "sekarang", "nada": "info"}, {"t": "Hasil", "d": "prevalensi", "nada": "good"}]}
```

Satu **jepretan** waktu.

Studi potong lintang mengukur paparan dan penyakit pada saat yang sama. Ia relatif cepat dan murah serta menghasilkan prevalensi, sehingga cocok untuk survei kesehatan gigi dan perencanaan layanan.

Kelemahannya urutan waktu tidak jelas. Hubungan yang terlihat hanya dugaan yang perlu diuji dengan desain lain. Kasus yang cepat sembuh atau hilang juga cenderung kurang terwakili.

Sampel menentukan kepada siapa hasil berlaku. Survei pada murid yang hadir di sekolah kota tidak dapat mewakili anak putus sekolah atau anak desa. Pengambilan sampel acak dari daftar yang lengkap memberi peluang setiap orang terpilih dan membuat perkiraan lebih dapat dipercaya.

Studi potong lintang berulang pada populasi yang sama di tahun berbeda dapat menunjukkan kecenderungan, walaupun orang yang diperiksa tidak harus sama.

Dalam membaca laporan survei, perhatikan angka kehadiran. Bila sepertiga sasaran tidak diperiksa dan mereka yang absen berbeda keadaannya, hasil dapat jauh dari kenyataan walaupun jumlah yang diperiksa tampak besar.

## Studi kasus kontrol

```visual
{"id": "kk", "jenis": "alur", "judul": "Kasus kontrol", "langkah": [{"t": "Sakit", "d": "kasus", "nada": "bad"}, {"t": "Tidak sakit", "d": "kontrol", "nada": "good"}, {"t": "Telusur mundur", "d": "paparan", "nada": "info"}, {"t": "Hasil", "d": "odds ratio", "nada": "warn"}]}
```

```visual
{"id": "kk_p", "jenis": "banding", "judul": "Kelebihan dan batas", "baris": ["Ciri"], "panel": [{"judul": "Cepat", "nilai": ["penyakit jarang"], "nada": "good"}, {"judul": "Murah", "nilai": ["data sedikit"], "nada": "good"}, {"judul": "Ingatan", "nilai": ["bias mengingat"], "nada": "bad"}, {"judul": "Insidensi", "nilai": ["tak bisa"], "nada": "warn"}]}
```

Berangkat dari yang **sakit**.

Peneliti memilih orang yang sakit sebagai kasus dan orang yang tidak sakit sebagai kontrol, lalu menelusuri paparan di masa lalu. Desain ini efisien untuk penyakit jarang, misalnya kanker mulut.

Kelemahannya bergantung pada ingatan dan catatan lama. Orang sakit cenderung lebih mengingat kebiasaan buruknya. Pemilihan kontrol yang tidak sebanding dapat menyesatkan. Ukuran yang dihasilkan adalah odds ratio, bukan insidensi.

Kontrol dipilih untuk menggambarkan seberapa sering paparan ada pada populasi asal kasus. Bila kasus kanker mulut diambil dari rumah sakit rujukan, kontrol yang diambil dari mahasiswa jelas tidak sebanding dalam umur dan kebiasaan.

Pencocokan, misalnya menurut umur dan jenis kelamin, membantu membuat dua kelompok setara pada faktor itu. Pewawancara yang tahu siapa kasus dapat tanpa sadar menggali lebih dalam pada mereka, sehingga pertanyaan dibuat baku.

Kanker rongga mulut adalah contoh yang baik. Mengikuti ribuan orang sehat sampai sebagian sakit memerlukan waktu sangat panjang, sedangkan mengumpulkan pasien yang sudah terdiagnosis lalu menanyakan riwayat merokok dan menyirih dapat dikerjakan jauh lebih cepat.

## Studi kohort

```visual
{"id": "kh", "jenis": "alur", "judul": "Kohort", "langkah": [{"t": "Terpapar", "d": "dan tidak", "nada": "info"}, {"t": "Ikuti", "d": "ke depan", "nada": "good"}, {"t": "Kasus baru", "d": "dihitung", "nada": "warn"}, {"t": "Hasil", "d": "risiko relatif", "nada": "good"}]}
```

```visual
{"id": "kh_p", "jenis": "banding", "judul": "Untung dan biaya", "baris": ["Ciri"], "panel": [{"judul": "Urutan waktu", "nilai": ["jelas"], "nada": "good"}, {"judul": "Lama", "nilai": ["bertahun"], "nada": "warn"}, {"judul": "Hilang peserta", "nilai": ["bias"], "nada": "bad"}, {"judul": "Paparan jarang", "nilai": ["cocok"], "nada": "good"}]}
```

Ikuti dari **paparan**.

Kohort mengelompokkan orang menurut paparan, lalu mengikuti mereka dan mencatat siapa yang sakit. Urutan waktunya jelas: paparan lebih dulu. Insidensi dapat dihitung di tiap kelompok dan dibandingkan sebagai risiko relatif.

Biayanya waktu dan tenaga. Peserta yang hilang di tengah jalan dapat menimbulkan bias, apalagi bila yang hilang berbeda dari yang bertahan. Kohort juga dapat disusun dari catatan masa lalu, disebut retrospektif, asalkan paparan tercatat sebelum penyakit muncul.

Sebagai contoh, anak kelas satu yang bebas karies dikelompokkan menurut kebiasaan minum manis, lalu diperiksa setiap enam bulan. Pada akhir tahun kedua dihitung berapa yang memperoleh karies di tiap kelompok. Karena semua bebas karies di awal, jelas bahwa paparan mendahului penyakit.

Meski begitu, kelompok kohort tidak dibentuk oleh pengacakan. Anak yang sering minum manis mungkin juga jarang menyikat dan berasal dari keluarga berbeda, sehingga perancu tetap harus diukur dan dikendalikan.

Kohort juga dapat menilai lebih dari satu akibat dari satu paparan. Kelompok perokok yang diikuti dapat diperiksa untuk penyakit periodontal, kehilangan gigi, dan lesi mukosa sekaligus. Hal ini sulit dilakukan pada kasus kontrol yang berangkat dari satu penyakit.

Perlu diingat bahwa hasil kohort berlaku paling kuat bagi orang yang mirip pesertanya. Temuan pada mahasiswa kota belum tentu sama pada petani lansia, karena paparan lain yang menyertai hidup mereka berbeda.

## Uji acak terkontrol

```visual
{"id": "ra", "jenis": "skema", "judul": "Uji acak terkontrol", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 262\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Kriteria.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"26.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tentukan peserta</text></g><path d=\"M180 39 L180 44\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,44 177.0,37.7 183.0,37.7\" fill=\"var(--muted)\"/><g data-tip=\"Seimbangkan.\"><rect x=\"24\" y=\"46\" width=\"312\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"64.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">acak ke kelompok</text></g><path d=\"M180 77 L180 82\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,82 177.0,75.7 183.0,75.7\" fill=\"var(--muted)\"/><g data-tip=\"Kurangi bias.\"><rect x=\"24\" y=\"84\" width=\"312\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"102.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">samarkan bila bisa</text></g><path d=\"M180 115 L180 120\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,120 177.0,113.7 183.0,113.7\" fill=\"var(--muted)\"/><g data-tip=\"Sesuai protokol.\"><rect x=\"24\" y=\"122\" width=\"312\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"140.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">beri intervensi</text></g><path d=\"M180 153 L180 158\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,158 177.0,151.7 183.0,151.7\" fill=\"var(--muted)\"/><g data-tip=\"Seragam.\"><rect x=\"24\" y=\"160\" width=\"312\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"178.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ukur hasil sama</text></g><path d=\"M180 191 L180 196\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,196 177.0,189.7 183.0,189.7\" fill=\"var(--muted)\"/><g data-tip=\"Sesuai rencana.\"><rect x=\"24\" y=\"198\" width=\"312\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"216.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">analisis</text></g><text x=\"180\" y=\"250.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 262\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Kriteria.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"26.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tentukan peserta</text></g><path d=\"M180 39 L180 44\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,44 177.0,37.7 183.0,37.7\" fill=\"var(--muted)\"/><g data-tip=\"Seimbangkan.\"><rect x=\"24\" y=\"46\" width=\"312\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"64.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">acak ke kelompok</text></g><path d=\"M180 77 L180 82\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,82 177.0,75.7 183.0,75.7\" fill=\"var(--muted)\"/><g data-tip=\"Kurangi bias.\"><rect x=\"24\" y=\"84\" width=\"312\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"102.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">samarkan bila bisa</text></g><path d=\"M180 115 L180 120\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,120 177.0,113.7 183.0,113.7\" fill=\"var(--muted)\"/><g data-tip=\"Sesuai protokol.\"><rect x=\"24\" y=\"122\" width=\"312\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"140.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">beri intervensi</text></g><path d=\"M180 153 L180 158\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,158 177.0,151.7 183.0,151.7\" fill=\"var(--muted)\"/><g data-tip=\"Seragam.\"><rect x=\"24\" y=\"160\" width=\"312\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"178.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ukur hasil sama</text></g><path d=\"M180 191 L180 196\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,196 177.0,189.7 183.0,189.7\" fill=\"var(--muted)\"/><g data-tip=\"Sesuai rencana.\"><rect x=\"24\" y=\"198\" width=\"312\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"216.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">analisis</text></g><text x=\"180\" y=\"250.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">acak ke kelompok</text></svg>", "tab": "Ingat", "nada": "good", "butir": ["Pengacakan menyeimbangkan perancu yang diketahui maupun tidak."]}]}
```

Acak lalu **bandingkan**.

Pada uji acak terkontrol peneliti memberikan intervensi, dan peserta dibagi ke kelompok secara acak. Pengacakan cenderung menyeimbangkan faktor yang diketahui maupun tidak. Penyamaran membuat peserta atau penilai tidak tahu kelompoknya sehingga harapan tidak memengaruhi hasil.

Desain ini kuat untuk menilai efek suatu tindakan, misalnya varnis fluorida terhadap karies baru. Tidak semua pertanyaan bisa diacak: tidak etis meminta orang merokok demi penelitian.

Pada uji varnis, misalnya, peserta diperiksa kariesnya di awal, diacak, lalu kelompok intervensi diberi varnis berkala sementara kelompok pembanding menerima perawatan yang lazim. Pemeriksa hasil sebaiknya tidak tahu kelompok tiap anak.

Analisis menurut kelompok yang ditetapkan saat pengacakan, walaupun sebagian tidak patuh, dikenal sebagai analisis intention to treat. Cara ini menjaga keseimbangan hasil pengacakan dan menggambarkan efek anjuran dalam keadaan yang mendekati nyata.

Etika mengharuskan persetujuan setelah penjelasan, tinjauan komite etik, dan kelompok pembanding tidak boleh sengaja dirugikan.

Pada gigi ada desain yang memanfaatkan satu mulut sebagai dua kelompok, disebut mulut terbagi: satu sisi diberi perlakuan dan sisi lain menjadi pembanding. Faktor orangnya sama, tetapi perlu diwaspadai bila bahan dari satu sisi menyebar ke sisi lain, seperti fluorida yang terbawa liur.

Bukti dari banyak uji dapat dirangkum dalam tinjauan sistematis, dengan atau tanpa meta analisis. Mutunya tetap bergantung pada mutu studi yang dikumpulkan.

## Ukuran asosiasi

```visual
{"id": "as", "jenis": "pasangan", "judul": "Tabel dua kali dua", "pasangan": [{"a": "a", "b": "terpapar sakit"}, {"a": "b", "b": "terpapar sehat"}, {"a": "c", "b": "tak terpapar sakit"}, {"a": "d", "b": "tak terpapar sehat"}]}
```

```visual
{"id": "as_r", "jenis": "banding", "judul": "Rumus", "baris": ["Isi"], "panel": [{"judul": "Risiko relatif", "nilai": ["a/(a+b) bagi c/(c+d)"], "nada": "good"}, {"judul": "Odds ratio", "nilai": ["ad bagi bc"], "nada": "warn"}, {"judul": "Selisih risiko", "nilai": ["dikurangkan"], "nada": "info"}, {"judul": "Nilai 1", "nilai": ["tak ada asosiasi"], "nada": "info"}]}
```

Satu berarti **netral**.

Risiko relatif membandingkan risiko pada kelompok terpapar dengan tidak terpapar. Odds ratio membandingkan odds, dan pada tabel dua kali dua dihitung dengan mengalikan silang, ad dibagi bc. Nilai satu berarti tidak ada asosiasi, di atas satu paparan berkaitan dengan lebih banyak penyakit, di bawah satu dengan lebih sedikit.

Sebagai ilustrasi, dari 100 anak terpapar ada 30 yang berkaries baru, dan dari 100 anak tidak terpapar ada 15. Risiko relatifnya 0,30 dibagi 0,15, yaitu 2. Odds ratio dihitung 30 kali 85 dibagi 70 kali 15, sekitar 2,4. Odds ratio mendekati risiko relatif bila penyakitnya jarang.

Angka asosiasi selalu dibaca bersama rentang kepercayaan. Rentang yang memuat angka satu berarti data belum cukup meyakinkan.

```visual
{"id": "hit", "jenis": "skema", "judul": "Menghitung dari tabel", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"a b c d.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">susun empat sel</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"a/(a+b), c/(c+d).\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">hitung risiko tiap kelompok</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Risiko relatif.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bagi keduanya</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Naik atau turun.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tafsirkan terhadap satu</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Seberapa yakin.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lihat rentang kepercayaan</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"a b c d.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">susun empat sel</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"a/(a+b), c/(c+d).\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">hitung risiko tiap kelompok</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Risiko relatif.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bagi keduanya</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Naik atau turun.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tafsirkan terhadap satu</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Seberapa yakin.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lihat rentang kepercayaan</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">susun empat sel</text></svg>", "tab": "Ingat", "nada": "bad", "butir": ["Pastikan baris dan kolom tidak tertukar."]}]}
```

Risiko relatif dua terdengar besar, tetapi artinya bergantung pada risiko dasarnya. Dari satu per seribu menjadi dua per seribu dan dari tiga puluh menjadi enam puluh persen sama-sama risiko relatif dua, tetapi jumlah orang yang terdampak sangat berbeda. Karena itu selisih risiko juga dilaporkan.

Nilai kemaknaan statistik tidak sama dengan arti klinis. Perbedaan sangat kecil dapat bermakna statistik pada sampel besar, dan perbedaan yang penting dapat luput pada sampel kecil.

Rentang kepercayaan memberi dua informasi sekaligus: arah dan ketelitian. Rentang yang sempit menunjukkan perkiraan lebih teliti, biasanya karena sampel lebih besar. Rentang risiko relatif dari 1,1 sampai 6 berarti arah kaitannya cukup jelas, tetapi besarnya masih sangat tidak pasti.

## Bias dan perancu

```visual
{"id": "bp", "jenis": "zona", "judul": "Yang bisa menipu", "zona": [{"t": "Bias seleksi", "sub": "siapa masuk", "nada": "warn", "butir": ["sukarelawan"]}, {"t": "Bias informasi", "sub": "cara ukur", "nada": "bad", "butir": ["ingatan"]}, {"t": "Perancu", "sub": "faktor ketiga", "nada": "info", "butir": ["pendapatan"]}]}
```

```visual
{"id": "bp_c", "jenis": "alur", "judul": "Perancu", "langkah": [{"t": "Kopi", "d": "tampak", "nada": "info"}, {"t": "Penyakit gusi", "d": "tampak terkait", "nada": "warn"}, {"t": "Merokok", "d": "terkait keduanya", "nada": "bad"}, {"t": "Kendalikan", "d": "saat analisis", "nada": "good"}]}
```

Waspadai yang **ketiga**.

Bias adalah kesalahan sistematis. Bias seleksi muncul dari siapa yang masuk penelitian, bias informasi dari cara data dikumpulkan. Perancu adalah faktor yang terkait dengan paparan sekaligus dengan penyakit sehingga membuat hubungan tampak lebih kuat, lebih lemah, atau semu.

Perancu dapat dikendalikan saat merancang, misalnya dengan pengacakan, pembatasan, atau pencocokan, dan saat menganalisis dengan pengelompokan atau model statistik. Sampel yang besar tidak menghapus bias.

```visual
{"id": "bk", "jenis": "banding", "judul": "Kekuatan dugaan sebab", "baris": ["Alasan"], "panel": [{"judul": "Potong lintang", "nilai": ["waktu kabur"], "nada": "bad"}, {"judul": "Kasus kontrol", "nilai": ["ingatan"], "nada": "warn"}, {"judul": "Kohort", "nilai": ["urutan jelas"], "nada": "info"}, {"judul": "Uji acak", "nilai": ["perancu seimbang"], "nada": "good"}]}
```

Perancu berbeda dari perantara. Bila kebiasaan minum manis menyebabkan karies melalui turunnya pH plak, pH plak adalah bagian dari jalur sebab, bukan perancu, sehingga tidak boleh dikendalikan seperti perancu. Menggambar panah sebab sebelum menganalisis membantu membedakannya.

Bias informasi pada pemeriksaan gigi dapat dikurangi dengan kriteria tertulis dan kalibrasi pemeriksa, yaitu melatih mereka sampai memberi penilaian yang serupa pada gigi yang sama.

Perancu yang tidak diukur tidak dapat dikendalikan saat analisis. Karena itu daftar perancu yang mungkin disusun sebelum data dikumpulkan, berdasarkan pengetahuan tentang penyakitnya. Untuk karies, calon perancu yang lazim antara lain usia, kebersihan mulut, paparan fluorida, dan keadaan sosial ekonomi.

Dua pertanyaan membantu menguji sebuah temuan. Pertama, adakah penjelasan lain yang sama masuk akalnya. Kedua, apakah temuan serupa muncul pada penelitian lain dengan desain dan populasi berbeda. Makin banyak jawaban yang mendukung, makin layak dugaan sebab dipertimbangkan.

## Penerapan klinis

```visual
{"id": "ks", "jenis": "banding", "judul": "Kasus dr. Sinta", "baris": ["Temuan"], "panel": [{"judul": "Data", "nilai": ["satu kali periksa"], "nada": "info"}, {"judul": "Temuan", "nilai": ["minum manis dan karies"], "nada": "warn"}, {"judul": "Klaim", "nilai": ["pasti sebab"], "nada": "bad"}, {"judul": "Seharusnya", "nilai": ["dugaan"], "nada": "good"}]}
```

```visual
{"id": "algo", "jenis": "pohon", "judul": "Desain apa?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Peneliti memberi intervensi?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Eksperimen", "alasan": "Acak bila memungkinkan.", "nada": "good"}, "c": {"hasil": "Observasi", "alasan": "Lihat arah waktu.", "nada": "info"}}}
```

```visual
{"id": "algo2", "jenis": "pohon", "judul": "Arah waktu observasi", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Berangkat dari penyakit?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Kasus kontrol", "alasan": "Telusur paparan.", "nada": "warn"}, "c": {"hasil": "Kohort atau potong lintang", "alasan": "Apakah diikuti ke depan.", "nada": "info"}}}
```

Dokter Sinta memperbaiki laporannya: ditemukan hubungan antara sering minum teh manis dan karies pada satu kali pemeriksaan; urutan waktu dan faktor keluarga belum bisa disingkirkan. Ia mengusulkan mengikuti murid kelas satu yang bebas karies selama dua tahun.

Nasihat mengurangi teh manis tetap disampaikan, karena ada bukti lain yang mendukung peran gula. Yang ia koreksi adalah klaim tentang apa yang dibuktikan oleh datanya sendiri.

> [!warning] Hubungan belum tentu sebab
> Periksa urutan waktu dan perancu.

> [!klinis] Baca desain studi sebelum mengubah praktik
> Kekuatan bukti mengikutinya.

> [!tip] Cara ingat
> Potong sekali, kasus mundur, kohort maju, acak diberi.

Ketika orang tua bertanya apakah teh manis pasti membuat gigi anaknya berlubang, jawaban yang jujur menyebut risiko, bukan kepastian: makin sering gula, makin besar peluang berlubang, dan banyak hal lain ikut menentukan. Kalimat seperti itu tetap mendorong perubahan tanpa menjanjikan yang tidak diketahui.

Dua tahun kemudian kohort kecil itu memberi gambaran yang lebih jelas: anak yang sering minum manis memperoleh lebih banyak lesi baru, juga setelah dibandingkan di dalam dusun yang sama. Ia tetap menulis keterbatasannya, yaitu jumlah murid yang sedikit dan kebiasaan yang hanya ditanyakan, bukan diamati.

Membaca jurnal pun menjadi berbeda baginya. Ia mulai dari bagian metode, mencari siapa pesertanya, apa yang diukur lebih dulu, dan siapa yang tidak sampai akhir, baru kemudian membaca kesimpulan. Urutan itu sering mengubah seberapa jauh ia mempercayai sebuah judul.

Keterbatasan itu tidak membuat temuannya sia-sia; ia menjadi bahan untuk penelitian berikutnya yang lebih rapi.

## Sudut Dokter Gigi

Setiap abstrak jurnal menjawab pertanyaan dengan desain tertentu; kenali desainnya dulu.

Latihan pertama: hitung prevalensi dari satu tabel.

Latihan kedua: isi tabel dua kali dua dan hitung odds ratio.

Latihan ketiga: sebutkan satu perancu untuk rokok dan penyakit gusi.

Latihan keempat: rancang studi untuk satu pertanyaan klinik.

## Pola kasus high-yield {highyield}

- Prevalensi semua kasus, insidensi kasus baru.
- Potong lintang menghasilkan prevalensi.
- Kasus kontrol mundur, odds ratio.
- Kohort maju, risiko relatif.
- Pengacakan mengurangi perancu.

## Flashcard {kartu}

- [ukuran frekuensi] Apa yang dihitung oleh prevalensi? :: Semua kasus ada
- [ukuran frekuensi] Apa yang dihitung oleh insidensi? :: Kasus baru saja
- [ukuran frekuensi] Siapa pembagi pada hitungan insidensi? :: Populasi yang berisiko
- [ukuran frekuensi] Apa ukuran untuk merencanakan layanan? :: Prevalensi masalah setempat
- [ukuran frekuensi] Apa pengaruh penyakit yang lama? :: Prevalensi menjadi tinggi
- [studi potong lintang] Kapan paparan dan penyakit diukur? :: Pada saat sama
- [studi potong lintang] Apa ukuran dihasilkan potong lintang? :: Prevalensi pada kelompok
- [studi potong lintang] Apa kelemahan utama potong lintang? :: Urutan waktu kabur
- [studi potong lintang] Apa contoh penerapan potong lintang? :: Survei kesehatan gigi
- [studi potong lintang] Apa sifat biaya studi ini? :: Relatif lebih murah
- [studi kasus kontrol] Apa titik awal studi kasus kontrol? :: Status sakit peserta
- [studi kasus kontrol] Apa arah penelusuran kasus kontrol? :: Mundur ke paparan
- [studi kasus kontrol] Apa ukuran hasil kasus kontrol? :: Odds ratio asosiasi
- [studi kasus kontrol] Apa penyakit cocok kasus kontrol? :: Penyakit yang jarang
- [studi kasus kontrol] Apa bias khas kasus kontrol? :: Bias daya ingat
- [studi kohort] Apa titik awal studi kohort? :: Status paparan peserta
- [studi kohort] Apa ukuran hasil studi kohort? :: Risiko relatif insidensi
- [studi kohort] Apa keunggulan kohort soal waktu? :: Paparan mendahului penyakit
- [studi kohort] Apa ancaman utama pada kohort? :: Peserta yang hilang
- [studi kohort] Apa kohort dari catatan lama? :: Kohort retrospektif data
- [uji acak terkontrol] Apa tujuan pengacakan peserta penelitian? :: Menyeimbangkan faktor perancu
- [uji acak terkontrol] Apa tujuan penyamaran dalam uji? :: Mengurangi bias harapan
- [uji acak terkontrol] Apa dilakukan peneliti pada eksperimen? :: Memberikan suatu intervensi
- [uji acak terkontrol] Mengapa rokok tak boleh diacak? :: Tidak etis dilakukan
- [uji acak terkontrol] Apa contoh intervensi diuji acak? :: Varnis fluorida gigi
- [ukuran asosiasi] Apa arti nilai satu asosiasi? :: Tidak ada hubungan
- [ukuran asosiasi] Apa arti nilai di bawah satu? :: Kaitan lebih sedikit
- [ukuran asosiasi] Apa rumus odds ratio tabel? :: ad dibagi bc
- [ukuran asosiasi] Kapan odds ratio mendekati risiko? :: Saat penyakit jarang
- [ukuran asosiasi] Apa arti rentang memuat satu? :: Bukti belum meyakinkan
- [bias dan perancu] Apa definisi bias dalam penelitian? :: Kesalahan secara sistematis
- [bias dan perancu] Apa bias dari pemilihan peserta? :: Disebut bias seleksi
- [bias dan perancu] Apa bias dari cara mengukur? :: Disebut bias informasi
- [bias dan perancu] Apa ciri variabel perancu penelitian? :: Terkait dua hal
- [bias dan perancu] Apakah sampel besar menghapus bias? :: Tidak, bias tetap
- [bias dan perancu] Apa cara mengendalikan perancu awal? :: Acak atau cocokkan
- [studi kohort] Apa paparan jarang cocok diteliti? :: Dengan studi kohort
- [ukuran frekuensi] Apa satuan umum bagi prevalensi? :: Persen atau proporsi
- [ukuran asosiasi] Apa ukuran selisih dua risiko? :: Selisih risiko absolut
- [bias dan perancu] Apa perancu rokok penyakit gusi? :: Keadaan sosial ekonomi
