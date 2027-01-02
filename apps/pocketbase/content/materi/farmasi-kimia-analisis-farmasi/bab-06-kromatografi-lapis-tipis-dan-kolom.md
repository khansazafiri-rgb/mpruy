<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan dasar pemisahan kromatografi.
- Memilih fase diam dan fase gerak.
- Menghitung dan menafsirkan Rf.
- Menjalankan dan memantau kromatografi kolom.
- Menampakkan noda dengan cara yang sesuai.

## Kasus pembuka

Seorang mahasiswa menotolkan ekstrak daun pada pelat silika dan mengelusinya dengan heksana. Setelah elusi selesai, hanya ada satu noda hijau gelap di garis awal. Ia menyimpulkan ekstraknya berisi satu senyawa murni.

Apakah kesimpulan itu benar, dan apa yang perlu dicoba berikutnya?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "KLT dan kolom", "d": "pemisahan", "anak": [{"t": "Prinsip", "d": "partisi", "anak": [{"t": "Adsorpsi"}]}, {"t": "Fase", "d": "diam, gerak", "anak": [{"t": "Polaritas"}]}, {"t": "Rf", "d": "jarak", "anak": [{"t": "Identitas"}]}, {"t": "Kolom", "d": "preparatif", "anak": [{"t": "Fraksi"}]}, {"t": "Deteksi", "d": "noda", "anak": [{"t": "UV"}]}]}}
```

**Kromatografi** memisahkan campuran dengan memanfaatkan perbedaan kecenderungan tiap zat antara **fase diam** dan **fase gerak**. Zat yang lebih menyukai fase diam bergerak lambat, sedangkan yang lebih menyukai fase gerak bergerak cepat.

Lapis tipis dan kolom adalah dua bentuk yang paling sering dijumpai di praktikum dan di laboratorium bahan alam. Keduanya memakai prinsip yang sama tetapi berbeda skala dan tujuan.

```visual
{"id": "beda", "jenis": "banding", "judul": "KLT dan kolom", "baris": ["Skala", "Tujuan"], "panel": [{"judul": "KLT", "nilai": ["mikrogram", "memantau, identifikasi"], "nada": "info"}, {"judul": "Kolom", "nilai": ["miligram sampai gram", "memisahkan dan mengumpulkan"], "nada": "good"}]}
```

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Noda tidak terpisah?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Keduanya Rf rendah?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Naikkan polaritas eluen", "alasan": "Lalu ulangi.", "nada": "good"}, "c": {"tanya": "Keduanya Rf tinggi?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Turunkan polaritas", "alasan": "Lalu ulangi.", "nada": "warn"}, "e": {"hasil": "Ganti campuran atau fase diam", "alasan": "Selektivitas berbeda.", "nada": "info"}}}
```

Cara termudah memahami bab ini adalah membayangkan lomba lari di lintasan yang lengket. Semua pelari didorong oleh arus yang sama, tetapi sebagian lebih sering tersangkut di lantai lengket. Yang sering tersangkut tiba belakangan. Bahan yang lengket, seberapa lengket, dan cairan apa yang mendorong adalah seluruh isi pekerjaan kromatografi.

Kelebihan kromatografi lapis tipis adalah murah, cepat, dan dapat menguji banyak sampel sekaligus pada satu pelat. Kelemahannya adalah daya pisah dan kepekaan yang terbatas dibandingkan kromatografi cair kinerja tinggi, serta hasil yang lebih bergantung pada tangan dan kondisi ruangan.

Nama kromatografi berasal dari percobaan awal memisahkan pigmen tumbuhan, sehingga muncul pita berwarna. Sekarang sebagian besar zat yang dipisahkan tidak berwarna, tetapi prinsipnya tetap sama. Yang berubah hanyalah cara melihatnya, mulai dari lampu ultraviolet, pereaksi warna, hingga detektor elektronik pada alat modern.

Bab ini menekankan penalaran. Ketika pemisahan gagal, jangan langsung mengganti semuanya. Tanyakan dulu apakah zat terlalu kuat tertahan atau justru terlalu mudah terbawa, lalu ubah satu hal pada satu waktu agar penyebab perbaikannya dapat diketahui.

Sebagai ringkasan awal, ada tiga tuas yang dapat digerakkan: fase diam, fase gerak, dan jumlah sampel. Fase diam menentukan jenis interaksi, fase gerak mengatur seberapa cepat zat terbawa, dan jumlah sampel menentukan apakah noda tetap bulat atau melebar. Hampir semua masalah praktikum dapat dilacak ke salah satu dari ketiganya.

Sebelum mengerjakan, ada satu kebiasaan yang menghemat waktu: tulis dulu apa yang diharapkan, misalnya berapa komponen dan seberapa polar. Bila hasilnya jauh dari harapan, perbedaan itulah yang perlu dijelaskan, bukan diabaikan.

Kedua teknik di bab ini juga menjadi pintu masuk untuk memahami metode instrumen di bab berikutnya. Kromatografi cair kinerja tinggi pada dasarnya adalah kolom yang sangat teratur dengan partikel halus, tekanan tinggi, dan detektor otomatis, sehingga istilah seperti fase diam, eluen, dan urutan keluar akan muncul lagi dengan cara yang sama.

## Prinsip pemisahan

```visual
{"id": "prinsip", "jenis": "banding", "judul": "Mekanisme pemisahan", "baris": ["Dasar"], "panel": [{"judul": "Adsorpsi", "nilai": ["tempel pada permukaan padat"], "nada": "info"}, {"judul": "Partisi", "nilai": ["larut antara dua fase cair"], "nada": "good"}, {"judul": "Penukar ion", "nilai": ["tarikan muatan"], "nada": "warn"}, {"judul": "Ukuran", "nilai": ["pori menahan molekul kecil"], "nada": "bad"}]}
```

Pada **adsorpsi**, zat menempel pada permukaan padat dan bersaing dengan pelarut untuk tempat yang sama. Pada **partisi**, zat larut di antara lapisan cair yang menempel pada penyangga dan cairan yang mengalir. Kedua mekanisme sering bekerja bersama.

Pemisahan terjadi karena perbedaan kecepatan, bukan karena zat diubah. Dua zat dengan perilaku sama akan tetap bersama, sehingga satu noda belum membuktikan kemurnian. Selalu ada kemungkinan dua zat berjalan beriringan.

Kekuatan tarik antara zat dan permukaan ditentukan oleh polaritas, kemampuan membentuk ikatan hidrogen, serta bentuk molekul. Gugus seperti hidroksil dan karboksilat membuat zat tertahan kuat pada silika.

Daya pisah dipengaruhi pula oleh ukuran partikel fase diam. Partikel yang kecil dan seragam memberi noda lebih tajam dan pemisahan lebih baik, sedangkan lintasan elusi yang lebih panjang memberi ruang lebih bagi zat untuk terpisah, walaupun noda juga cenderung melebar seiring waktu.

Sebelum elusi, pelat sering diaktifkan dengan pemanasan untuk mengusir air yang terikat. Air menutupi tempat adsorpsi dan membuat noda berjalan lebih cepat, sehingga kelembapan ruangan dapat menjelaskan mengapa hasil di hari hujan berbeda.

Bejana dijenuhkan dengan uap eluen beberapa waktu sebelum pelat dimasukkan. Bejana yang tidak jenuh menyebabkan pelarut di tepi menguap lebih cepat sehingga garis pelarut melengkung dan Rf di pinggir berbeda dari di tengah.

Ada pula mekanisme yang bukan adsorpsi atau partisi. Pada penukar ion, fase diam membawa muatan tetap yang menarik ion berlawanan, dan zat dilepas dengan mengubah pH atau menambah garam. Pada eksklusi ukuran, molekul kecil masuk ke pori sehingga tertahan lebih lama, sedangkan molekul besar lewat di luar pori dan keluar lebih dulu.

Perbedaan itu menjelaskan mengapa urutan keluar tidak selalu sama. Satu campuran dapat dipisahkan dengan cara berbeda dan memberi urutan yang berbeda pula, yang justru berguna untuk memastikan bahwa dua noda memang dua zat.

Sifat asam permukaan silika juga perlu diingat. Sebagian zat peka asam dapat terurai selama berada di pelat atau kolom, terutama bila terlalu lama. Pemeriksaan sederhana dengan elusi dua arah menunjukkan hal itu: pelat dielusi, diputar sembilan puluh derajat, lalu dielusi lagi. Zat yang stabil jatuh pada garis diagonal, sedangkan hasil urai menyimpang dari garis tersebut.

Pelat silika berindikator fluoresensi ditandai dengan kode seperti F254. Huruf dan angka itu menunjukkan bahwa lapisannya berpendar hijau bila disinari panjang gelombang tersebut, sehingga senyawa penyerap tampak sebagai bayangan gelap.

Untuk senyawa yang sukar dipisahkan, silika yang diberi perlakuan garam perak atau asam borat kadang dipakai karena interaksi khusus dengan ikatan rangkap atau gugus gula yang berdekatan. Ini contoh bahwa fase diam bukan sekadar permukaan pasif, melainkan dapat dirancang untuk mengenali struktur tertentu.

## Fase diam dan gerak

```visual
{"id": "silika", "jenis": "banding", "judul": "Fase diam", "baris": ["Sifat", "Menahan"], "panel": [{"judul": "Silika gel", "nilai": ["polar, sedikit asam", "senyawa polar"], "nada": "info"}, {"judul": "Alumina", "nilai": ["polar, bisa basa", "senyawa polar"], "nada": "good"}, {"judul": "C18 terbalik", "nilai": ["nonpolar", "senyawa nonpolar"], "nada": "warn"}, {"judul": "Selulosa", "nilai": ["partisi air", "gula, asam amino"], "nada": "bad"}]}
```

**Silika gel** adalah fase diam paling umum. Permukaannya penuh gugus silanol yang polar, sehingga senyawa polar tertahan lebih kuat. Fase diam terbalik seperti C18 bekerja sebaliknya: permukaannya nonpolar dan zat nonpolar yang tertahan.

```visual
{"id": "eluen", "jenis": "tahap", "judul": "Kekuatan eluen pada silika", "tahap": [{"label": "1", "judul": "Heksana", "nada": "info", "butir": ["lemah"]}, {"label": "2", "judul": "Kloroform", "nada": "good", "butir": ["sedang"]}, {"label": "3", "judul": "Etil asetat", "nada": "warn", "butir": ["cukup kuat"]}, {"label": "4", "judul": "Metanol", "nada": "bad", "butir": ["kuat"]}]}
```

Kekuatan eluen pada silika naik seiring polaritas pelarut. Campuran dua pelarut sering dipakai agar kekuatannya dapat disetel halus, misalnya heksana dan etil asetat. Untuk senyawa asam atau basa, sedikit asam asetat atau amonia ditambahkan agar noda tidak berekor.

```visual
{"id": "ekor", "jenis": "alur", "judul": "Noda berekor", "langkah": [{"t": "Muatan berlebih", "d": "encerkan", "nada": "warn"}, {"t": "Sampel asam atau basa", "d": "tambah asam/basa encer", "nada": "info"}, {"t": "Pelat rusak", "d": "ganti", "nada": "bad"}, {"t": "Noda bulat", "d": "hasil yang baik", "nada": "good"}]}
```

Memilih eluen biasanya dimulai dari percobaan kecil dengan beberapa perbandingan. Tujuannya menempatkan zat yang dicari sekitar tengah pelat dan memisahkannya dari tetangganya. Bila satu campuran memisahkan sebagian, campuran dengan pelarut yang sifatnya berbeda, misalnya yang membentuk ikatan hidrogen, sering mengubah urutan dan membuka pemisahan yang sebelumnya tertutup.

Pada praktik bahan alam, sistem eluen yang lazim untuk senyawa kurang polar adalah heksana dengan etil asetat, sedangkan senyawa lebih polar memakai kloroform atau diklorometana dengan metanol. Glikosida dan senyawa sangat polar kadang memerlukan campuran yang mengandung air dan sedikit asam.

Karena kloroform dan diklorometana beracun, banyak laboratorium mencoba pengganti yang lebih aman bila memberi hasil setara. Pemilihan pelarut juga mempertimbangkan titik didih, sebab pelarut yang terlalu sulit menguap mempersulit penampakan.

Perhatikan bahwa Rf adalah angka relatif terhadap jarak pelarut, sehingga panjang lintasan yang berbeda tetap memberi Rf serupa selama kondisinya sama. Namun perbandingan antar pelat selalu lebih lemah daripada perbandingan pada satu pelat, karena kelembapan, ketebalan lapisan, dan kejenuhan bejana bisa berbeda.

Tanda pensil, bukan pena, dipakai untuk menggambar garis awal dan lingkaran noda, sebab tinta pena sendiri akan ikut bergerak bersama eluen dan mengacaukan pengamatan.

Bila noda saling menimpa, mengulang dengan lintasan lebih panjang atau elusi dua kali setelah pelat dikeringkan dapat menambah jarak di antara keduanya tanpa mengganti bahan.

## Nilai Rf

```visual
{"id": "klt", "jenis": "skema", "judul": "Alur KLT: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"garis awal\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Totol sampel</text></g><g data-tip=\"pelarut naik\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Elusi</text></g><g data-tip=\"UV atau pereaksi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Deteksi</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga langkah"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"garis awal\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Totol sampel</text></g><g data-tip=\"pelarut naik\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Elusi</text></g><g data-tip=\"UV atau pereaksi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Deteksi</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Noda kecil"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"garis awal\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Totol sampel</text></g><g data-tip=\"pelarut naik\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Elusi</text></g><g data-tip=\"UV atau pereaksi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Deteksi</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Bejana jenuh"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"garis awal\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Totol sampel</text></g><g data-tip=\"pelarut naik\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Elusi</text></g><g data-tip=\"UV atau pereaksi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Deteksi</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Tandai noda"]}]}
```

**Rf** adalah jarak yang ditempuh noda dibagi jarak yang ditempuh pelarut dari garis awal, sehingga nilainya antara nol dan satu. Rf bergantung pada kondisi, sehingga perbandingan yang adil dilakukan pada pelat yang sama.

```visual
{"id": "kalk_rf", "jenis": "kalkulator", "judul": "Nilai Rf", "input": [{"k": "a", "l": "Jarak noda", "v": 3, "u": "cm"}, {"k": "b", "l": "Jarak pelarut", "v": 6, "u": "cm"}], "langkah": [], "hasil": {"l": "Rf", "f": "a/b", "u": "", "catatan": "Antara 0 dan 1."}, "contoh": [{"nama": "lain", "nilai": {"a": 4.5, "b": 9}}]}
```

```visual
{"id": "rf", "jenis": "banding", "judul": "Membaca Rf", "baris": ["Arti", "Atur"], "panel": [{"judul": "Rf mendekati 0", "nilai": ["terikat kuat", "naikkan polaritas eluen"], "nada": "bad"}, {"judul": "Rf 0,2 sampai 0,8", "nilai": ["ideal", "pertahankan"], "nada": "good"}, {"judul": "Rf mendekati 1", "nilai": ["nyaris tak tertahan", "turunkan polaritas"], "nada": "warn"}]}
```

```visual
{"id": "urut", "jenis": "alur", "judul": "Urutan noda pada silika", "langkah": [{"t": "Nonpolar", "d": "Rf tinggi", "nada": "good"}, {"t": "Sedang", "d": "", "nada": "info"}, {"t": "Polar", "d": "", "nada": "warn"}, {"t": "Sangat polar", "d": "hampir di garis awal", "nada": "bad"}]}
```

```visual
{"id": "faktor", "jenis": "pasangan", "judul": "Faktor yang mengubah Rf", "pasangan": [{"a": "Kelembapan pelat", "b": "aktivitas berubah"}, {"a": "Jenuh bejana", "b": "penguapan pinggir"}, {"a": "Suhu", "b": "kekentalan eluen"}, {"a": "Totolan berlebih", "b": "ekor noda"}, {"a": "Komposisi eluen", "b": "kekuatan berubah"}]}
```

```visual
{"id": "kalk_rrf", "jenis": "kalkulator", "judul": "Rf relatif", "input": [{"k": "a", "l": "Rf sampel", "v": 0.4, "u": ""}, {"k": "b", "l": "Rf baku", "v": 0.5, "u": ""}], "langkah": [], "hasil": {"l": "Rst", "f": "a/b", "u": "", "catatan": "Dibanding baku."}, "contoh": [{"nama": "lain", "nilai": {"a": 0.6, "b": 0.5}}]}
```

Untuk identifikasi, sampel dan baku ditotol berdampingan, dan ditambah satu totolan campuran keduanya. Bila campuran tetap memberi satu noda dengan beberapa eluen yang berbeda, dugaan kesamaannya menguat.

Saat menghitung, ukur dari garis awal tempat sampel ditotol, bukan dari tepi bawah pelat, dan jarak pelarut diambil dari garis depan yang ditandai segera setelah pelat diangkat sebelum menguap. Pengukuran noda diambil di pusat noda, bukan di ujung ekornya.

Contoh hitungan Rf: noda bergerak 3 sentimeter dan pelarut 6 sentimeter dari garis awal, sehingga Rf 0,5. Jika pada pelat yang sama baku bergerak 2,4 sentimeter, Rf baku 0,4 dan perbandingan sampel terhadap baku 1,25. Angka itu menunjukkan bahwa keduanya tidak sama, walaupun letaknya berdekatan.

Pada sistem terbalik seperti C18 urutan berbalik: zat polar berjalan cepat dan zat nonpolar tertahan. Eluennya campuran air dengan metanol atau asetonitril, dan kekuatannya naik bila porsi pelarut organik bertambah.

Sisa sampel yang menempel di dinding tabung atas sebaiknya dibilas turun dengan sedikit eluen. Setelah sampel meresap, lapisan tipis pasir atau kapas ditaruh di atasnya agar penambahan eluen tidak mengacaukan permukaan. Kran dijaga agar aliran tetap dan tidak terlalu deras.

Kromatografi kilat memakai tekanan udara ringan untuk mempercepat aliran dengan partikel fase diam yang lebih halus, sehingga pemisahan yang biasanya memakan berjam-jam selesai dalam puluhan menit.

Fraksi awal yang tidak berisi apa pun tetap diperiksa sebelum dibuang, sebab zat yang sangat nonpolar dapat keluar lebih cepat daripada dugaan.

Selama bekerja, posisi pita berwarna memberi petunjuk, tetapi sebagian besar senyawa tak berwarna sehingga pemantauan dengan pelat tetap menjadi cara yang dapat diandalkan untuk menentukan kapan fraksi diganti dan kapan eluen dinaikkan.

## Kromatografi kolom

```visual
{"id": "kolom", "jenis": "skema", "judul": "Kromatografi kolom: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"fase diam\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Isi kolom</text></g><g data-tip=\"lapisan tipis\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Muat sampel</text></g><g data-tip=\"kumpulkan fraksi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Alirkan eluen</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga tahap"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"fase diam\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Isi kolom</text></g><g data-tip=\"lapisan tipis\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Muat sampel</text></g><g data-tip=\"kumpulkan fraksi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Alirkan eluen</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Tanpa rongga"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"fase diam\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Isi kolom</text></g><g data-tip=\"lapisan tipis\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Muat sampel</text></g><g data-tip=\"kumpulkan fraksi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Alirkan eluen</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Volume kecil"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"fase diam\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Isi kolom</text></g><g data-tip=\"lapisan tipis\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Muat sampel</text></g><g data-tip=\"kumpulkan fraksi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Alirkan eluen</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Pantau KLT"]}]}
```

Pada **kromatografi kolom**, fase diam dikemas dalam tabung dan fase gerak dialirkan turun oleh gravitasi atau tekanan ringan. Cairan yang keluar ditampung dalam bagian-bagian yang disebut **fraksi**.

```visual
{"id": "kalk_vol", "jenis": "kalkulator", "judul": "Volume kolom kosong", "input": [{"k": "r", "l": "Jari-jari", "v": 1, "u": "cm"}, {"k": "h", "l": "Tinggi", "v": 20, "u": "cm"}], "langkah": [], "hasil": {"l": "V", "f": "3.14*r*r*h", "u": "mL", "catatan": "pi r2 t."}, "contoh": [{"nama": "r 2", "nilai": {"r": 2, "h": 20}}]}
```

```visual
{"id": "gradien", "jenis": "alur", "judul": "Elusi bertahap", "langkah": [{"t": "Mulai eluen lemah", "d": "keluarkan nonpolar", "nada": "info"}, {"t": "Naikkan polaritas", "d": "", "nada": "warn"}, {"t": "Keluar yang polar", "d": "", "nada": "bad"}, {"t": "Gabung fraksi serupa", "d": "berdasar KLT", "nada": "good"}]}
```

Kemasan harus rata tanpa gelembung atau retakan, dan permukaan atas tidak boleh kering selama bekerja, sebab rongga udara merusak pita pemisahan. Sampel dimuat sebagai lapisan tipis dalam pelarut sesedikit mungkin.

Cara basah, yaitu mengaduk fase diam dengan eluen menjadi bubur lalu menuangnya, biasanya memberi kemasan yang rata. Sampel yang sukar larut dalam eluen dapat lebih dulu dijerap pada sedikit silika lalu diuapkan pelarutnya, kemudian serbuk itu ditaburkan di atas kolom, cara yang dikenal sebagai pemuatan kering.

Kecepatan aliran juga memengaruhi hasil. Terlalu cepat membuat zat tidak sempat mencapai kesetimbangan antara dua fase sehingga pita melebar, sedangkan terlalu lambat membuang waktu dan memberi kesempatan pita menyebar oleh difusi.

Berapa banyak sampel yang boleh dimuat bergantung pada jumlah fase diam. Perbandingan yang lazim adalah puluhan bagian fase diam untuk satu bagian sampel, dan lebih banyak lagi bila zatnya sulit dipisahkan. Muatan berlebih membuat pita lebar dan saling tumpang tindih.

Fraksi diperiksa satu per satu pada pelat KLT. Fraksi yang menunjukkan noda sama digabung, lalu pelarutnya diuapkan, sebaiknya dengan penguap putar pada suhu rendah agar zat yang peka panas tidak rusak.

Pereaksi penampak disemprotkan tipis dan merata, lalu sering dipanaskan agar warna muncul. Asam sulfat dalam etanol menghanguskan hampir semua senyawa organik menjadi noda gelap, sehingga berguna sebagai penampak umum tetapi merusak pelat dan sampel.

Selalu periksa pelat di bawah UV sebelum menyemprot pereaksi, karena setelah pelat diperlakukan secara kimia sebagian senyawa tidak lagi dapat diamati dengan cara semula.

## Deteksi noda

```visual
{"id": "deteksi", "jenis": "pasangan", "judul": "Cara menampakkan noda", "pasangan": [{"a": "UV 254 nm", "b": "pelat berfluor, noda gelap"}, {"a": "UV 366 nm", "b": "noda berfluoresensi"}, {"a": "Uap iodium", "b": "noda cokelat"}, {"a": "Ninhidrin", "b": "asam amino ungu"}, {"a": "Dragendorff", "b": "alkaloid jingga"}]}
```

```visual
{"id": "deteksi2", "jenis": "banding", "judul": "Jenis penampak", "baris": ["Sifat"], "panel": [{"judul": "Tidak merusak", "nilai": ["UV; sampel dapat diambil lagi"], "nada": "good"}, {"judul": "Merusak", "nilai": ["pereaksi, pemanasan"], "nada": "bad"}]}
```

Banyak senyawa tidak berwarna sehingga perlu ditampakkan. Lampu UV pada pelat yang mengandung indikator fluoresensi membuat senyawa yang menyerap tampak gelap di atas latar hijau.

```visual
{"id": "kuant", "jenis": "alur", "judul": "KLT kuantitatif", "langkah": [{"t": "Totol volume teliti", "d": "", "nada": "info"}, {"t": "Elusi dan keringkan", "d": "", "nada": "warn"}, {"t": "Pindai densitometer", "d": "luas puncak", "nada": "good"}, {"t": "Bandingkan baku", "d": "", "nada": "bad"}]}
```

Penampak pereaksi memberi petunjuk golongan, misalnya warna jingga pada uji alkaloid atau warna ungu pada asam amino. Petunjuk golongan bukan identifikasi senyawa tunggal.

> [!klinis] Mutu bahan alam
> Profil noda ekstrak dapat menunjukkan pemalsuan atau campuran bahan obat kimia ke dalam produk herbal.

> [!warning] Pelarut organik
> Elusi dikerjakan dalam lemari asam atau ruang berventilasi karena uapnya mudah terbakar dan beracun.

Densitometri mengukur pantulan cahaya sepanjang lintasan sehingga noda menjadi puncak yang luasnya sebanding dengan jumlah zat dalam rentang tertentu. Volume totolan harus teliti, sebaiknya dengan pipet mikro atau alat penotol otomatis, dan baku ditotol pada pelat yang sama agar pengaruh kondisi saling meniadakan.

Dokumentasi pelat dengan foto di bawah cahaya yang sama menjadi catatan mutu. Ukuran pelat, jenis fase diam, komposisi eluen, suhu, dan cara penampakan dicatat bersama foto tersebut.

Kromatografi lapis tipis preparatif, yaitu pelat dengan lapisan lebih tebal, dapat memisahkan beberapa miligram zat. Pita yang diinginkan dikerok, lalu zatnya dilarutkan dari serbuk dan disaring. Cara ini berguna untuk memurnikan jumlah kecil yang tidak layak memakai kolom besar.

Kasus ini memberi pelajaran yang berlaku luas. Data yang tampak rapi, yaitu satu noda tunggal, justru paling perlu dicurigai bila kondisinya tidak pernah diubah. Mengganti eluen adalah cara paling murah untuk menguji kesimpulan sebelum mempercayainya.

Semua keputusan, termasuk alasan mengganti eluen dan gambar pelat sebelum dan sesudah, dicatat agar percobaan dapat diulang orang lain.

Bila eluen yang lebih polar pun tidak memecah noda, fase diam lain atau penampak yang berbeda masih perlu dicoba sebelum menyimpulkan kemurnian.

## Penerapan: kembali ke noda diam

Heksana terlalu lemah untuk menggerakkan sebagian besar komponen daun pada silika. Noda diam hanya berarti zat tertahan kuat, bukan murni. Dengan eluen lebih polar, noda itu kemungkinan terpecah menjadi beberapa.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: ekstrak daun", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Ekstrak daun memberi satu noda besar di garis awal dengan heksana. Langkah?", "opsi": [{"t": "Naikkan polaritas eluen, misalnya campuran etil asetat dan metanol", "ke": "b"}, {"t": "Tambah sampel lebih banyak", "ke": "x1"}, {"t": "Simpulkan hanya satu senyawa", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Muatan berlebih memperburuk ekor.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Noda diam belum berarti murni.", "nada": "bad"}, "b": {"tanya": "Noda terpecah menjadi empat. Selanjutnya?", "opsi": [{"t": "Uji dengan penampak berbeda dan eluen kedua", "ke": "c"}, {"t": "Langsung nyatakan identitas", "ke": "x3"}]}, "x3": {"hasil": "Keliru", "alasan": "Rf tunggal tak cukup.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Bandingkan dengan pembanding.", "nada": "good"}}}
```

Dengan eluen kedua dan penampak yang berbeda, peneliti mendapat gambaran yang lebih lengkap: satu noda hijau mungkin terdiri dari klorofil dan karotenoid yang terpisah, sementara senyawa tak berwarna baru terlihat setelah disemprot pereaksi.

Penjelasan kepada pasien cukup sederhana: produk diperiksa untuk memastikan isinya sesuai yang tertera, dan sementara menunggu hasil, pemakaiannya dihentikan.

## Sudut Dokter

Dokter yang mendapati efek tak wajar setelah pasien memakai jamu dapat menyarankan produknya diperiksa, karena campuran obat kimia dapat ditemukan dengan cara seperti ini.

Dokter yang menemukan kemungkinan itu juga dapat menghubungi pusat informasi obat agar pelaporan diteruskan ke badan pengawas.

Sisa produk beserta kemasannya disimpan dalam kantong tertutup agar dapat diperiksa, dan catatan tentang kapan serta berapa banyak diminum ikut disertakan untuk membantu penelusuran.

Bila keluhan berat, penanganan medis didahulukan dan pemeriksaan produk menyusul.

## Sudut Apoteker

Apoteker memakai KLT untuk identitas bahan alam, memantau kemurnian, mengawasi fraksinasi, dan mendokumentasikan pelat beserta kondisi percobaannya.

## Pola kasus high-yield {highyield}

- Silika menahan zat polar.
- Fase terbalik menahan zat nonpolar.
- Rf nol: naikkan polaritas eluen.
- Rf satu: turunkan polaritas.
- Noda tunggal belum tentu murni.
- UV tidak merusak sampel.

## Flashcard {kartu}

- [prinsip pemisahan] Apa dasar pemisahan secara kromatografi? :: Beda distribusi antarfase
- [prinsip pemisahan] Apa nama fase yang diam? :: Fase diam (stasioner)
- [prinsip pemisahan] Apa nama fase yang mengalir? :: Fase gerak (eluen)
- [prinsip pemisahan] Apa mekanisme tempel permukaan padat? :: Adsorpsi (penempelan)
- [prinsip pemisahan] Apa mekanisme larut dua fase? :: Partisi (distribusi)
- [prinsip pemisahan] Apa pemisah berdasar muatan listrik? :: Penukar ion (muatan)
- [prinsip pemisahan] Apa pemisah berdasar besar molekul? :: Eksklusi ukuran (pori)
- [prinsip pemisahan] Apa arti satu noda saja? :: Belum pasti murni
- [fase diam dan gerak] Apa fase diam paling umum? :: Silika gel (polar)
- [fase diam dan gerak] Apa fase diam nonpolar terkenal? :: C18 (fase terbalik)
- [fase diam dan gerak] Apa gugus aktif permukaan silika? :: Silanol (Si-OH)
- [fase diam dan gerak] Apa pelarut lemah pada silika? :: Heksana (nonpolar)
- [fase diam dan gerak] Apa pelarut kuat pada silika? :: Metanol (polar)
- [fase diam dan gerak] Apa bahan tambahan senyawa basa? :: Amonia encer
- [fase diam dan gerak] Apa bahan tambahan senyawa asam? :: Asam asetat encer
- [fase diam dan gerak] Apa cara menyetel kekuatan eluen? :: Campur dua pelarut
- [nilai Rf] Apa rumus nilai Rf noda? :: Jarak noda per pelarut
- [nilai Rf] Apa rentang nilai Rf mungkin? :: Nol sampai satu
- [nilai Rf] Apa rentang Rf paling ideal? :: Sekitar 0,2-0,8
- [nilai Rf] Apa arti Rf sangat kecil? :: Tertahan kuat (lambat)
- [nilai Rf] Apa arti Rf sangat besar? :: Nyaris tak tertahan
- [nilai Rf] Apa pembanding dalam satu pelat? :: Baku berdampingan sampel
- [nilai Rf] Apa totolan ketiga untuk identitas? :: Campuran sampel baku
- [nilai Rf] Apa pengganggu keterulangan nilai Rf? :: Kelembapan dan suhu
- [kromatografi kolom] Apa cairan keluar ditampung bernama? :: Fraksi (tampungan)
- [kromatografi kolom] Apa masalah rongga udara kolom? :: Pita pemisahan rusak
- [kromatografi kolom] Apa cara muat sampel kolom? :: Lapisan tipis, sedikit
- [kromatografi kolom] Apa nama elusi makin polar? :: Elusi gradien bertahap
- [kromatografi kolom] Apa alat pantau fraksi kolom? :: Pelat KLT tiap fraksi
- [kromatografi kolom] Apa beda skala terhadap KLT? :: Miligram sampai gram
- [kromatografi kolom] Apa tindakan fraksi serupa hasil? :: Digabung lalu diuapkan
- [kromatografi kolom] Apa bahaya permukaan kolom kering? :: Retakan dan kanal
- [deteksi noda] Apa lampu untuk pelat fluoresensi? :: UV 254 nm
- [deteksi noda] Apa panjang gelombang noda berfluor? :: UV 366 nm
- [deteksi noda] Apa penampak warna asam amino? :: Ninhidrin (ungu)
- [deteksi noda] Apa penampak golongan alkaloid umum? :: Dragendorff (jingga)
- [deteksi noda] Apa uap penampak noda cokelat? :: Uap iodium (kristal)
- [deteksi noda] Apa cara tidak merusak sampel? :: Lampu ultraviolet
- [deteksi noda] Apa alat ukur luas noda? :: Densitometer (pindai)
- [deteksi noda] Apa keterbatasan penampak golongan itu? :: Bukan identitas tunggal
