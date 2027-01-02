<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Membedakan empat skala data.
- Menghitung mean, median, dan modus.
- Menghitung dan membaca ukuran sebaran.
- Mengenali bentuk distribusi data.
- Membedakan simpang baku dan galat baku.
- Memilih grafik yang sesuai.
- Membaca ringkasan data dengan kritis.

## Kasus pembuka

Dua klinik gigi sama-sama melaporkan rata-rata waktu tunggu tiga puluh menit. Kepala puskesmas menyimpulkan mutu layanan keduanya setara dan tidak perlu diubah.

Seorang dokter gigi membuka data mentahnya. Di klinik pertama hampir semua pasien menunggu antara dua puluh lima dan tiga puluh lima menit. Di klinik kedua separuh pasien dilayani dalam delapan belas menit, tetapi beberapa menunggu lebih dari satu jam.

Apakah pengalaman pasien di kedua klinik itu sama?

Rata-ratanya sama, tetapi ketidakpastiannya berbeda jauh. Angka tunggal menyembunyikan pasien yang menunggu paling lama, dan justru merekalah yang paling mungkin mengeluh atau pulang.

Dokter itu tidak memakai cara yang rumit. Ia hanya menuliskan jumlah pasien, nilai tengah, dan rentang waktu, lalu menggambar sebarannya. Perbedaan yang tadinya tidak kelihatan langsung tampak.

Kepala puskesmas bertanya mengapa rata-rata yang selama ini dipakai tiba-tiba dianggap kurang. Dokter itu menjawab bahwa rata-rata tidak salah. Ia hanya menjawab satu pertanyaan, yaitu berapa lamanya bila seluruh waktu tunggu dibagi sama rata, dan pembagian sama rata itu tidak pernah terjadi di ruang tunggu.

Pertanyaan yang sebenarnya ingin dijawab adalah berapa lama pasien pada umumnya menunggu dan berapa banyak yang menunggu terlalu lama. Dua pertanyaan itu membutuhkan ukuran yang berbeda, dan memilih ukuran dimulai dari memahami pertanyaannya.

Ia juga memeriksa dari mana angka itu berasal. Waktu tunggu di klinik pertama dicatat oleh petugas pendaftaran, sedangkan di klinik kedua diingat oleh perawat pada akhir hari. Perbedaan cara mencatat ikut memengaruhi kepercayaan terhadap angka sebelum hitungan apa pun dimulai.

Sejak itu laporan bulanan puskesmas memuat tiga angka untuk waktu tunggu, bukan satu. Perubahan kecil pada cara meringkas mengubah apa yang dibicarakan dalam rapat, dari apakah mutu setara menjadi mengapa sebagian orang menunggu begitu lama.

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Meringkas data", "akar": {"t": "Langkah", "d": "isi", "anak": [{"t": "Kenali", "d": "skala", "anak": [{"t": "NOIR"}]}, {"t": "Ringkas", "d": "pusat dan sebaran", "anak": [{"t": "mean median"}]}, {"t": "Sajikan", "d": "tabel grafik", "anak": [{"t": "jujur"}]}]}}
```

Ringkas tanpa **menyembunyikan**.

Statistik deskriptif menggambarkan data yang ada di tangan, belum menarik kesimpulan tentang populasi. Urutannya sederhana: kenali jenis datanya, pilih ukuran pusat dan sebaran yang cocok, lalu sajikan dengan jujur.

Bab ini membahas skala data, ukuran pemusatan, ukuran sebaran, bentuk distribusi, beda simpang baku dan galat baku, grafik, serta cara membaca ringkasan dalam laporan atau artikel.

Kesalahan pada tahap ini merambat ke semua analisis berikutnya, karena uji statistik dipilih berdasarkan jenis dan bentuk data yang dikenali di sini.

Contoh-contoh di sepanjang bab memakai angka kecil agar dapat dihitung tanpa alat. Pada data sungguhan perhitungan dilakukan dengan perangkat lunak, tetapi memahami langkahnya membuat hasil yang aneh lebih cepat dikenali.

Pertanyaan penuntun untuk tiap variabel ada dua: apa saja nilai yang mungkin, dan operasi hitung apa yang masuk akal terhadapnya.

## Skala data

```visual
{"id": "sd", "jenis": "banding", "judul": "Empat skala", "baris": ["Contoh"], "panel": [{"judul": "Nominal", "nilai": ["jenis kelamin"], "nada": "info"}, {"judul": "Ordinal", "nilai": ["derajat keparahan"], "nada": "info"}, {"judul": "Interval", "nilai": ["suhu Celsius"], "nada": "warn"}, {"judul": "Rasio", "nilai": ["panjang akar"], "nada": "good"}]}
```

```visual
{"id": "sd_p", "jenis": "pohon", "judul": "Skala apa?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Ada urutan?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Ordinal atau numerik", "alasan": "Cek jarak antar nilai.", "nada": "info"}, "c": {"hasil": "Nominal", "alasan": "Hanya nama kelompok.", "nada": "good"}}}
```

Jenis data menentukan **cara hitung**.

Skala nominal hanya memberi nama kelompok, misalnya jenis kelamin atau jenis bahan tambal. Skala ordinal memiliki urutan tetapi jarak antar tingkatnya tidak pasti sama, misalnya derajat kegoyangan gigi atau skor indeks gingiva.

Skala interval memiliki jarak yang sama tetapi nol-nya tidak berarti tidak ada, contohnya suhu Celsius. Skala rasio memiliki nol yang sejati, sehingga perbandingan dua kali lipat bermakna, misalnya panjang akar, jumlah gigi, atau lama tindakan.

Data nominal dan ordinal sering disebut kategorik, sedangkan interval dan rasio disebut numerik. Numerik masih dibedakan menjadi diskret, yang berupa hitungan seperti jumlah gigi berlubang, dan kontinu, yang berupa ukuran seperti kedalaman poket.

Memberi angka pada kategori tidak mengubahnya menjadi numerik. Bila jenis kelamin dikode satu dan dua, rata-rata satu koma empat tidak berarti apa-apa sebagai ukuran jenis kelamin.

Angka numerik boleh dikelompokkan menjadi kategori, misalnya umur menjadi anak, dewasa, dan lansia. Pengelompokan memudahkan pembacaan tetapi membuang rincian, sehingga sebaiknya data asli tetap disimpan.

Skala yang lebih tinggi dapat diturunkan ke skala yang lebih rendah, tetapi tidak sebaliknya. Kedalaman poket dalam milimeter dapat dikelompokkan menjadi ringan, sedang, dan berat. Dari data yang sejak awal dicatat sebagai ringan, sedang, dan berat, milimeternya tidak bisa didapat kembali.

Karena itu keputusan tentang skala dibuat ketika formulir disusun, bukan ketika data sudah terkumpul. Mencatat umur dalam tahun lebih berguna daripada langsung mencentang kelompok umur, selama pencatatannya tidak memberatkan.

## Ukuran pemusatan

```visual
{"id": "pm", "jenis": "banding", "judul": "Tiga pusat", "baris": ["Arti"], "panel": [{"judul": "Mean", "nilai": ["rata-rata hitung"], "nada": "info"}, {"judul": "Median", "nilai": ["nilai tengah"], "nada": "good"}, {"judul": "Modus", "nilai": ["paling sering"], "nada": "warn"}, {"judul": "Proporsi", "nilai": ["bagian dari semua"], "nada": "info"}]}
```

```visual
{"id": "pm_c", "jenis": "skema", "judul": "Contoh lima poket", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Milimeter.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">data 2 3 3 4 8</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Total.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">jumlahkan 20</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Rata-rata.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">mean 20 bagi 5 sama 4</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Median.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">urutkan lalu ambil tengah 3</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Modus.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">yang tersering 3</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Milimeter.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">data 2 3 3 4 8</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Total.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">jumlahkan 20</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Rata-rata.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">mean 20 bagi 5 sama 4</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Median.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">urutkan lalu ambil tengah 3</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Modus.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">yang tersering 3</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">mean 20 bagi 5 sama 4</text></svg>", "tab": "Ingat", "nada": "bad", "butir": ["Satu nilai 8 menarik mean ke atas median."]}]}
```

Tiga cara menyebut **tengah**.

Mean adalah jumlah semua nilai dibagi banyaknya data. Median adalah nilai di tengah setelah data diurutkan. Bila jumlah data genap, median adalah rata-rata dua nilai tengah. Modus adalah nilai yang paling sering muncul.

Contoh kedalaman poket dalam milimeter: 2, 3, 3, 4, dan 8. Jumlahnya 20 sehingga mean 4. Setelah diurutkan, nilai tengahnya 3, sehingga median 3. Nilai yang paling sering juga 3.

Satu nilai 8 menarik mean ke atas, sementara median tidak bergerak. Bila nilai 8 diganti 18, mean menjadi 6, tetapi median tetap 3.

Untuk data kategorik, ringkasan yang lazim adalah proporsi atau persentase tiap kategori. Untuk data ordinal, median dan persentase per tingkat lebih tepat daripada mean, meskipun banyak laporan indeks tetap memakai rerata sebagai kebiasaan.

Modus berguna untuk data nominal karena median dan mean tidak dapat dihitung di sana. Bahan tambal yang paling sering dipakai adalah contoh modus.

Memilih ukuran pusat juga soal tujuan. Bila yang dibutuhkan adalah perkiraan total, misalnya total bahan yang diperlukan untuk semua pasien, mean lebih berguna karena bila dikalikan jumlah pasien memberi total. Bila yang dibutuhkan gambaran pasien pada umumnya, median sering lebih tepat.

Mean dihitung dari semua nilai sehingga memakai seluruh informasi. Itu kekuatan sekaligus kelemahannya: setiap nilai, termasuk yang keliru ketik, ikut menggeser hasil.

Pada data poket per gigi, perlu diputuskan pula apa satuan hitungnya. Rata-rata dari semua titik pemeriksaan semua orang berbeda maknanya dengan rata-rata dari rata-rata tiap orang, karena orang dengan lebih banyak gigi menyumbang lebih banyak titik.

Rerata berbobot dipakai ketika tiap nilai mewakili jumlah yang berbeda. Bila kelas berisi sepuluh anak memiliki rerata empat dan kelas berisi tiga puluh anak memiliki rerata dua, rerata gabungannya bukan tiga melainkan dua setengah.

## Ukuran sebaran

```visual
{"id": "sb", "jenis": "banding", "judul": "Ukuran sebaran", "baris": ["Arti"], "panel": [{"judul": "Rentang", "nilai": ["maks dikurangi min"], "nada": "warn"}, {"judul": "IQR", "nilai": ["Q3 dikurangi Q1"], "nada": "good"}, {"judul": "Varians", "nilai": ["rerata kuadrat simpangan"], "nada": "info"}, {"judul": "Simpang baku", "nilai": ["akar varians"], "nada": "good"}]}
```

```visual
{"id": "sb_c", "jenis": "alur", "judul": "Menghitung simpang baku", "langkah": [{"t": "Data", "d": "2 4 6", "nada": "info"}, {"t": "Mean", "d": "4", "nada": "info"}, {"t": "Kuadrat selisih", "d": "4 0 4", "nada": "warn"}, {"t": "Bagi n-1 lalu akar", "d": "SD 2", "nada": "good"}]}
```

Seberapa jauh data **menyebar**.

Rentang adalah nilai terbesar dikurangi nilai terkecil. Mudah dihitung, tetapi hanya bergantung pada dua nilai ekstrem. Rentang antarkuartil atau IQR adalah selisih antara kuartil ketiga dan kuartil pertama, mencakup setengah data di tengah sehingga tahan terhadap pencilan.

Varians adalah rata-rata kuadrat selisih tiap nilai dari mean. Pada sampel, pembaginya jumlah data dikurangi satu. Simpang baku adalah akar varians, sehingga satuannya kembali sama dengan data.

Contoh: data 2, 4, dan 6 memiliki mean 4. Selisihnya minus 2, nol, dan 2. Kuadratnya 4, nol, dan 4 dengan jumlah 8. Dibagi dua menjadi 4, dan akarnya 2. Jadi simpang bakunya 2.

Selisih dikuadratkan karena bila dijumlahkan begitu saja, nilai positif dan negatif saling meniadakan dan hasilnya selalu nol.

Koefisien variasi, yaitu simpang baku dibagi mean dikali seratus persen, membantu membandingkan keragaman dua ukuran dengan satuan atau besaran yang berbeda.

```visual
{"id": "kv", "jenis": "alur", "judul": "Koefisien variasi", "langkah": [{"t": "SD", "d": "sebaran", "nada": "info"}, {"t": "Bagi mean", "d": "relatif", "nada": "warn"}, {"t": "Kali 100", "d": "persen", "nada": "info"}, {"t": "Banding", "d": "beda satuan", "nada": "good"}]}
```

Dua kumpulan data dapat memiliki mean yang sama dengan simpang baku yang sangat berbeda, seperti dua klinik pada kasus pembuka. Simpang baku yang kecil berarti nilai berkumpul dekat mean, sedangkan yang besar berarti tersebar jauh.

Kuartil pertama adalah nilai yang di bawahnya terdapat sekitar seperempat data, dan kuartil ketiga sekitar tiga perempat. Persentil bekerja serupa dengan pembagian seratus, dan banyak dipakai pada kurva pertumbuhan.

Ukuran pusat dan sebaran dipasangkan: mean dengan simpang baku, median dengan rentang antarkuartil. Mencampurnya membuat pembaca sulit membayangkan bentuk datanya.

## Distribusi data

```visual
{"id": "dn", "jenis": "zona", "judul": "Distribusi normal", "zona": [{"t": "Mean ± 1 SD", "sub": "sekitar 68 persen", "nada": "good", "butir": ["sebagian besar"]}, {"t": "Mean ± 2 SD", "sub": "sekitar 95 persen", "nada": "info", "butir": ["hampir semua"]}, {"t": "Mean ± 3 SD", "sub": "sekitar 99,7 persen", "nada": "warn", "butir": ["nyaris seluruhnya"]}]}
```

```visual
{"id": "dn_m", "jenis": "banding", "judul": "Kemiringan", "baris": ["Hubungan"], "panel": [{"judul": "Simetris", "nilai": ["mean dekat median"], "nada": "good"}, {"judul": "Miring kanan", "nilai": ["mean di atas median"], "nada": "warn"}, {"judul": "Miring kiri", "nilai": ["mean di bawah median"], "nada": "warn"}, {"judul": "Dua puncak", "nilai": ["mungkin dua kelompok"], "nada": "bad"}]}
```

```visual
{"id": "dn_p", "jenis": "pohon", "judul": "Pilih ringkasan", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Data numerik simetris?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Mean dan SD", "alasan": "Sebut keduanya.", "nada": "good"}, "c": {"hasil": "Median dan IQR", "alasan": "Tahan pencilan.", "nada": "warn"}}}
```

Lihat **bentuknya** sebelum memilih angka.

Distribusi normal berbentuk lonceng yang simetris, dengan mean, median, dan modus berdekatan. Pada bentuk ini sekitar 68 persen data berada dalam satu simpang baku dari mean, sekitar 95 persen dalam dua, dan sekitar 99,7 persen dalam tiga.

Distribusi miring kanan memiliki ekor panjang ke arah nilai besar, misalnya lama nyeri atau biaya perawatan. Mean tertarik ke ekor sehingga lebih besar daripada median. Pada miring kiri keadaannya terbalik.

Data miring lebih tepat diringkas dengan median dan IQR. Salah satu petunjuk kemiringan adalah simpang baku yang lebih besar daripada mean pada ukuran yang tidak mungkin negatif.

Dua puncak sering menandakan ada dua kelompok yang tercampur, misalnya anak dan dewasa. Satu rata-rata untuk campuran itu tidak menggambarkan siapa pun.

Banyak uji statistik mengandaikan distribusi mendekati normal, terutama pada sampel kecil. Bentuk data diperiksa dengan histogram, grafik peluang normal, atau uji kenormalan. Uji kenormalan pada sampel kecil kurang peka, sedangkan pada sampel sangat besar menolak penyimpangan yang tidak berarti, sehingga gambar tetap perlu dilihat.

Nilai z menyatakan seberapa jauh suatu nilai dari mean dalam satuan simpang baku. Nilai z dua berarti dua simpang baku di atas mean.

Transformasi, misalnya logaritma, kadang membuat data miring menjadi lebih simetris untuk analisis. Hasilnya lalu perlu diterjemahkan kembali agar dapat dimengerti.

## Simpang baku dan galat baku

```visual
{"id": "se", "jenis": "banding", "judul": "SD lawan SE", "baris": ["SD", "SE"], "panel": [{"judul": "Menggambarkan", "nilai": ["sebaran individu", "ketelitian mean"], "nada": "info"}, {"judul": "Rumus", "nilai": ["akar varians", "SD bagi akar n"], "nada": "warn"}, {"judul": "Sampel bertambah", "nilai": ["relatif tetap", "mengecil"], "nada": "good"}, {"judul": "Dipakai", "nilai": ["deskripsi", "interval"], "nada": "info"}]}
```

```visual
{"id": "se_c", "jenis": "pasangan", "judul": "SD 10 mm", "pasangan": [{"a": "n 25", "b": "SE 2"}, {"a": "n 100", "b": "SE 1"}, {"a": "n 400", "b": "SE 0,5"}, {"a": "Empat kali n", "b": "SE separuh"}]}
```

```visual
{"id": "se_ci", "jenis": "alur", "judul": "Interval kepercayaan", "langkah": [{"t": "Mean", "d": "perkiraan", "nada": "info"}, {"t": "SE", "d": "ketelitian", "nada": "info"}, {"t": "Kali 1,96", "d": "kira 2", "nada": "warn"}, {"t": "IK 95%", "d": "rentang", "nada": "good"}]}
```

Satu untuk **orang**, satu untuk rata-rata.

Simpang baku menggambarkan seberapa beragam nilai antar individu. Galat baku mean menggambarkan seberapa teliti mean sampel memperkirakan mean populasi, dan dihitung sebagai simpang baku dibagi akar jumlah sampel.

Dengan simpang baku 10, sampel 25 orang memberi galat baku 2, sedangkan sampel 100 orang memberi galat baku 1. Menambah sampel memperkecil galat baku, tetapi tidak membuat orang menjadi lebih seragam.

Interval kepercayaan 95 persen untuk mean kira-kira mean ditambah dan dikurangi 1,96 kali galat baku. Bila mean 30 dan galat baku 1, intervalnya sekitar 28 sampai 32.

Galat baku selalu lebih kecil daripada simpang baku bila sampel lebih dari satu. Karena itu sebagian laporan menampilkannya agar data tampak rapi. Pembaca perlu memeriksa mana yang ditulis setelah tanda tambah kurang.

Konsep yang sama berlaku untuk proporsi. Proporsi dari sampel juga memiliki galat baku, yang mengecil bila sampel bertambah. Persentase dari sepuluh orang memiliki interval yang sangat lebar.

Interval kepercayaan lebih mudah ditafsirkan daripada galat baku saja, karena langsung menunjukkan rentang nilai yang masih masuk akal bagi populasi. Lebarnya memberi tahu seberapa banyak yang belum diketahui.

Dalam tulisan ilmiah, cara penulisan yang jelas menyebut singkatannya, misalnya mean 3,2 dengan SD 1,1. Menulis tanda tambah kurang tanpa keterangan memaksa pembaca menebak, dan tebakan yang keliru membuat sebaran tampak jauh lebih sempit daripada kenyataan.

## Penyajian data

```visual
{"id": "gr", "jenis": "banding", "judul": "Grafik yang cocok", "baris": ["Untuk"], "panel": [{"judul": "Batang", "nilai": ["kategori"], "nada": "good"}, {"judul": "Histogram", "nilai": ["sebaran numerik"], "nada": "good"}, {"judul": "Boxplot", "nilai": ["median dan IQR"], "nada": "info"}, {"judul": "Tebar", "nilai": ["hubungan dua numerik"], "nada": "info"}]}
```

```visual
{"id": "gr_b", "jenis": "banding", "judul": "Cara menipu mata", "baris": ["Perbaikan"], "panel": [{"judul": "Sumbu dipotong", "nilai": ["mulai dari nol"], "nada": "bad"}, {"judul": "Skala beda", "nilai": ["samakan"], "nada": "bad"}, {"judul": "Tanpa n", "nilai": ["tulis jumlah"], "nada": "warn"}, {"judul": "Batang tanpa sebaran", "nilai": ["tambah SD atau IK"], "nada": "warn"}]}
```

Grafik yang baik tidak **memancing** salah baca.

Diagram batang cocok untuk membandingkan kategori. Histogram memperlihatkan bentuk sebaran data numerik dengan batang yang saling menempel. Boxplot menampilkan median, kuartil, dan pencilan sehingga beberapa kelompok mudah dibandingkan. Diagram tebar memperlihatkan hubungan dua variabel numerik.

Diagram lingkaran hanya nyaman untuk sedikit kategori. Tabel lebih baik bila pembaca membutuhkan angka pasti.

Setiap grafik perlu judul, nama sumbu, satuan, dan jumlah data. Sumbu batang sebaiknya mulai dari nol, karena panjang batang dibaca sebagai besaran.

Memilih grafik dimulai dari pesan yang ingin disampaikan. Membandingkan jumlah antar sekolah berbeda kebutuhannya dengan memperlihatkan bahwa sebagian kecil anak menanggung sebagian besar karies. Untuk yang kedua, histogram jauh lebih jelas daripada satu batang rata-rata.

Hiasan tiga dimensi, warna berlebihan, dan terlalu banyak kategori mengaburkan pesan. Grafik sederhana dengan label langsung biasanya paling cepat dipahami.

## Membaca ringkasan

```visual
{"id": "pl", "jenis": "skema", "judul": "Membaca tabel", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"n.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lihat jumlah orang</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"mm atau persen.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lihat satuan</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Mean atau median.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lihat ukuran pusat</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"SD atau IQR.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lihat sebaran</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Hati-hati.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">baru simpulkan</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"n.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lihat jumlah orang</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"mm atau persen.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lihat satuan</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Mean atau median.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lihat ukuran pusat</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"SD atau IQR.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lihat sebaran</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Hati-hati.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">baru simpulkan</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lihat sebaran</text></svg>", "tab": "Ingat", "nada": "good", "butir": ["Rata-rata tanpa sebaran tidak bercerita apa pun tentang keragaman."]}]}
```

```visual
{"id": "pl_k", "jenis": "pasangan", "judul": "Persen dan jumlah", "pasangan": [{"a": "3 dari 4", "b": "goyah"}, {"a": "300 dari 400", "b": "lebih mantap"}, {"a": "Persennya", "b": "sama 75"}, {"a": "Tulis", "b": "keduanya"}]}
```

Angka tanpa **konteks** mudah menyesatkan.

Periksa dulu berapa orang yang datanya diringkas, satuannya apa, ukuran pusat mana yang dipakai, dan sebaran apa yang menyertainya. Persentase dari kelompok kecil sangat goyah: tiga dari empat dan tiga ratus dari empat ratus sama-sama 75 persen, tetapi keyakinannya jauh berbeda.

Perhatikan pula data yang hilang. Bila seratus orang diundang tetapi hanya enam puluh yang datanya lengkap, ringkasan hanya menggambarkan yang enam puluh itu.

Penulisan angka disesuaikan dengan ketelitian alat. Melaporkan kedalaman poket rata-rata sampai empat angka di belakang koma memberi kesan teliti yang tidak dimiliki pengukurannya.

```visual
{"id": "hl", "jenis": "banding", "judul": "Data tidak lengkap", "baris": ["Sikap"], "panel": [{"judul": "Diundang", "nilai": ["100 orang"], "nada": "info"}, {"judul": "Lengkap", "nilai": ["60 orang"], "nada": "warn"}, {"judul": "Hilang", "nilai": ["laporkan"], "nada": "bad"}, {"judul": "Ringkasan", "nilai": ["hanya yang ada"], "nada": "info"}]}
```

Tabel karakteristik peserta pada artikel penelitian adalah contoh statistik deskriptif yang paling sering dibaca. Dari sana pembaca menilai apakah peserta mirip dengan pasiennya sendiri, dan apakah kelompok yang dibandingkan setara pada awal.

Judul tabel dan catatan kaki sering memuat keterangan penting, misalnya apakah angka dalam kurung adalah simpang baku, rentang, atau persentase. Membacanya lebih dulu mencegah salah tafsir.

## Penerapan klinis

```visual
{"id": "ks", "jenis": "banding", "judul": "Dua klinik", "baris": ["Klinik A", "Klinik B"], "panel": [{"judul": "Mean tunggu", "nilai": ["30", "30"], "nada": "info"}, {"judul": "SD", "nilai": ["5", "25"], "nada": "warn"}, {"judul": "Pengalaman", "nilai": ["teratur", "tak menentu"], "nada": "bad"}, {"judul": "Median", "nilai": ["30", "18"], "nada": "good"}]}
```

```visual
{"id": "algo", "jenis": "pohon", "judul": "Ada pencilan", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Nilai ekstrem salah catat?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Perbaiki dari sumber", "alasan": "Catat koreksinya.", "nada": "good"}, "c": {"hasil": "Pertahankan", "alasan": "Pakai median dan jelaskan.", "nada": "warn"}}}
```

Untuk kedua klinik, laporan baru menampilkan median, rentang antarkuartil, dan persentase pasien yang menunggu lebih dari satu jam. Perbaikan diarahkan ke klinik kedua, terutama pada jam ketika antrean menumpuk.

Nilai ekstrem tidak dibuang hanya karena mengganggu. Pertama diperiksa apakah salah tulis. Bila benar terjadi, nilai itu tetap bagian dari kenyataan dan dipertahankan, dengan ringkasan yang tahan terhadapnya.

> [!warning] Tanda tambah kurang bisa berarti dua hal
> Cari apakah itu SD atau SE.

> [!klinis] Lama nyeri biasanya miring
> Median lebih jujur daripada mean.

> [!tip] Cara ingat
> NOIR untuk skala, SD untuk orang, SE untuk rata-rata.

Hal yang sama dapat diterapkan pada catatan praktik sendiri: lama tindakan, angka pembatalan janji, atau umur tambalan sebelum diganti. Ringkasan sederhana dari data sendiri sering menunjukkan masalah yang tidak terasa dalam kesibukan harian.

Sebelum membagikan ringkasan, pastikan tidak ada pasien yang dapat dikenali, terutama bila jumlahnya sedikit atau kasusnya tidak biasa.

Statistik deskriptif belum menjawab apakah perbedaan antara dua kelompok mungkin terjadi karena kebetulan. Pertanyaan itu dibahas pada uji hipotesis. Namun banyak keputusan sehari-hari sudah cukup terbantu oleh deskripsi yang jujur dan gambar yang baik.

Kebiasaan kecil itu, melihat data sebelum meringkasnya, akan berguna pada setiap bab sesudah ini.

## Sudut Dokter Gigi

Sebelum menghitung apa pun, lihat dulu datanya satu per satu.

Latihan pertama: hitung mean, median, dan modus dari sepuluh kedalaman poket.

Latihan kedua: tentukan skala lima variabel rekam medis.

Latihan ketiga: gambar histogram sederhana dan sebutkan bentuknya.

Latihan keempat: cari satu grafik yang menyesatkan dan perbaiki.

## Pola kasus high-yield {highyield}

- Nominal, ordinal, interval, rasio.
- Normal: mean dan SD.
- Miring: median dan IQR.
- SE = SD dibagi akar n.
- 95 persen sekitar dua SD pada normal.

## Flashcard {kartu}

- [skala data] Apa skala untuk jenis kelamin? :: Skala nominal saja
- [skala data] Apa skala derajat keparahan penyakit? :: Skala ordinal berurutan
- [skala data] Apa contoh skala interval lazim? :: Suhu dalam Celsius
- [skala data] Apa ciri utama skala rasio? :: Memiliki nol sejati
- [skala data] Apa jenis data jumlah gigi? :: Numerik diskret hitungan
- [ukuran pemusatan] Apa arti mean suatu data? :: Jumlah dibagi banyaknya
- [ukuran pemusatan] Apa arti median suatu data? :: Nilai tengah terurut
- [ukuran pemusatan] Apa arti modus suatu data? :: Nilai paling sering
- [ukuran pemusatan] Apa ukuran tahan terhadap pencilan? :: Median bukan mean
- [ukuran pemusatan] Apa ringkasan lazim data nominal? :: Proporsi atau persentase
- [ukuran sebaran] Apa rumus rentang suatu data? :: Maksimum kurang minimum
- [ukuran sebaran] Apa rumus rentang antarkuartil data? :: Q3 dikurangi Q1
- [ukuran sebaran] Apa hubungan varians dengan SD? :: SD akar varians
- [ukuran sebaran] Apa pembagi varians sebuah sampel? :: n dikurangi satu
- [ukuran sebaran] Apa rumus koefisien variasi data? :: SD bagi mean
- [distribusi data] Apa bentuk kurva distribusi normal? :: Lonceng yang simetris
- [distribusi data] Berapa persen dalam satu SD? :: Sekitar 68 persen
- [distribusi data] Berapa persen dalam dua SD? :: Sekitar 95 persen
- [distribusi data] Apa hubungan pada miring kanan? :: Mean di atas
- [distribusi data] Apa dugaan bila dua puncak? :: Dua kelompok tercampur
- [simpang baku dan galat baku] Apa digambarkan oleh simpang baku? :: Keragaman antar individu
- [simpang baku dan galat baku] Apa digambarkan oleh galat baku? :: Ketelitian mean sampel
- [simpang baku dan galat baku] Apa rumus galat baku mean? :: SD bagi akar
- [simpang baku dan galat baku] Apa terjadi bila sampel bertambah? :: Galat baku mengecil
- [simpang baku dan galat baku] Apa pengali interval kepercayaan 95? :: Sekitar 1,96 kali
- [penyajian data] Apa grafik cocok untuk kategori? :: Diagram batang biasa
- [penyajian data] Apa grafik sebaran data numerik? :: Histogram atau boxplot
- [penyajian data] Apa grafik hubungan dua numerik? :: Diagram tebar titik
- [penyajian data] Apa ditampilkan oleh sebuah boxplot? :: Median dan kuartil
- [penyajian data] Mengapa sumbu batang mulai nol? :: Panjang dibaca besaran
- [membaca ringkasan] Apa pertama diperiksa pada tabel? :: Jumlah orang datanya
- [membaca ringkasan] Apa harus menyertai suatu rerata? :: Ukuran sebaran data
- [membaca ringkasan] Apa ditulis bersama angka persentase? :: Jumlah aslinya juga
- [membaca ringkasan] Apa dicek pada nilai ekstrem? :: Kemungkinan salah catat
- [membaca ringkasan] Apa akibat desimal terlalu banyak? :: Kesan teliti semu
- [skala data] Apakah kode angka membuat numerik? :: Tidak mengubah jenisnya
- [ukuran pemusatan] Bagaimana median jumlah data genap? :: Rata dua tengah
- [ukuran sebaran] Mengapa selisih perlu dikuadratkan dulu? :: Agar tidak meniadakan
- [distribusi data] Apa ringkasan cocok data miring? :: Median dan IQR
- [penyajian data] Kapan tabel lebih baik daripada grafik? :: Butuh angka pasti
