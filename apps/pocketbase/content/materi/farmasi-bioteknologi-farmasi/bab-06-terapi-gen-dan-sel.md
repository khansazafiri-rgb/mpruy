<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Membedakan terapi gen in vivo dan ex vivo serta sifat pengantarnya.
- Menjelaskan konsep penyuntingan gen dan risikonya.
- Memahami terapi sel dan efek samping khasnya.
- Membedakan jenis obat berbasis RNA.
- Menimbang etika, keadilan, dan pemantauan jangka panjang.

## Kasus pembuka

Seorang anak muda dengan leukemia yang kambuh menerima terapi sel T dari tubuhnya sendiri yang telah dibekali reseptor pengenal kanker. Lima hari setelah infus ia demam tinggi, tekanan darahnya turun, dan napasnya sesak. Keluarga bertanya apakah ini tanda obat gagal.

Apa yang sedang terjadi, dan apa yang harus segera dilakukan?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Terapi gen dan sel", "d": "mengobati dari sumbernya", "anak": [{"t": "Vektor", "d": "pengantar", "anak": [{"t": "AAV"}]}, {"t": "Suntingan", "d": "ubah gen", "anak": [{"t": "CRISPR"}]}, {"t": "Sel", "d": "sel sebagai obat", "anak": [{"t": "CAR-T"}]}, {"t": "RNA", "d": "atur pesan", "anak": [{"t": "siRNA"}]}, {"t": "Etika", "d": "aman, adil", "anak": [{"t": "Persetujuan"}]}]}}
```

Kebanyakan obat mengurangi gejala atau menghambat satu protein. Terapi gen dan sel bekerja lebih ke hulu: menambahkan, memperbaiki, atau meredam petunjuk genetik, atau memakai sel hidup sebagai obat. Harapannya besar, terutama untuk penyakit yang dulu tidak punya pilihan.

Namun banyak di antaranya baru, mahal, dan efek jangka panjangnya belum lengkap diketahui. Tenaga kefarmasian perlu memahami konsepnya agar bisa menjelaskan dengan jujur, menjaga penanganan yang benar, dan memantau pasien.

Bab ini berada di garis depan pengobatan, sehingga dua sikap sama pentingnya: terbuka terhadap kemungkinan baru dan berhati-hati terhadap klaim yang berlebihan. Satu laporan keberhasilan pada beberapa pasien belum berarti terapi itu aman dan efektif untuk semua orang.

Untuk memahaminya, ingat alur dasar genetika: DNA menyimpan petunjuk, RNA membawa salinan petunjuk, dan protein menjalankan pekerjaan. Terapi dapat bekerja di salah satu dari tiga titik itu. Makin dekat dengan DNA, makin panjang kemungkinan efeknya, dan makin besar kehati-hatian yang diperlukan.

Penyakit akibat satu gen rusak, seperti sebagian penyakit darah, otot, dan mata, menjadi sasaran yang paling jelas. Penyakit umum yang dipengaruhi banyak gen dan gaya hidup jauh lebih rumit dan tidak dapat diperbaiki dengan mengganti satu gen.

Bagi mahasiswa farmasi, cara termudah mempelajari bidang ini ialah mengajukan pertanyaan yang sama pada setiap contoh: bahan apa yang diantar, dengan kendaraan apa, ke sel mana, berapa lama bekerja, dan apa yang dipantau sesudahnya. Dari lima jawaban itu perbedaan antarterapi menjadi jelas tanpa perlu menghafal nama produk yang terus bertambah.

Istilah terapi gen, terapi sel, dan obat RNA juga sering tercampur dalam berita. Terapi gen mengubah atau menambah petunjuk genetik, terapi sel memberi sel hidup, dan obat RNA mengatur pesan untuk sementara. Sebagian produk menggabungkan keduanya, seperti sel yang terlebih dahulu dibekali gen.

Bab ini tidak menuntut kemampuan merancang terapi. Yang dituju adalah kemampuan membaca informasi produk, mengenali tanda bahaya, menjaga identitas dan penyimpanan, serta menjawab pertanyaan pasien dengan jujur dan proporsional.

## Vektor terapi gen

```visual
{"id": "vivo", "jenis": "banding", "judul": "Dua cara memberi", "baris": ["Tempat pengubahan"], "panel": [{"judul": "In vivo", "nilai": ["di dalam tubuh"], "nada": "info"}, {"judul": "Ex vivo", "nilai": ["di luar tubuh lalu dikembalikan"], "nada": "good"}]}
```

Pada cara **in vivo**, pengantar gen diberikan langsung ke tubuh dan bekerja di jaringan sasaran. Pada cara **ex vivo**, sel pasien diambil, diubah di laboratorium, diperiksa, lalu dikembalikan.

```visual
{"id": "vektor", "jenis": "pasangan", "judul": "Pengantar gen", "pasangan": [{"a": "AAV", "b": "jarang menyisip genom"}, {"a": "Lentivirus", "b": "menyisip pada genom"}, {"a": "Adenovirus", "b": "respons imun kuat"}, {"a": "Nanopartikel lipid", "b": "bukan virus"}, {"a": "Somatik", "b": "sel tubuh, tak diwariskan"}]}
```

**Vektor** adalah kendaraan pengantar bahan genetik. Banyak vektor berasal dari virus yang bagian penyebab penyakitnya dihilangkan. Vektor adeno terkait atau AAV banyak dipakai in vivo dan umumnya tetap di luar kromosom, sedangkan vektor lentivirus menyisipkan gen ke dalam genom sehingga diturunkan ke sel anak.

Penyisipan memberi efek bertahan lama pada sel yang membelah, tetapi membawa risiko gangguan gen penting di tempat sisipan. Karena itu pemantauan keganasan menjadi bagian dari keselamatan.

Pengantar bukan virus, misalnya nanopartikel lipid, dapat diproduksi lebih mudah dan tidak memicu kekebalan terhadap virus, tetapi efeknya sering lebih singkat dan harus diulang.

```visual
{"id": "tantang", "jenis": "banding", "judul": "Tantangan pengantar", "baris": ["Akibat"], "panel": [{"judul": "Antibodi sebelumnya", "nilai": ["vektor dinetralkan"], "nada": "warn"}, {"judul": "Kapasitas terbatas", "nilai": ["gen besar sulit"], "nada": "info"}, {"judul": "Imun terhadap sel", "nilai": ["efek hilang"], "nada": "bad"}]}
```

Orang yang pernah terpapar virus sejenis dapat memiliki antibodi yang menetralkan vektor, sehingga dilakukan pemeriksaan sebelum terapi. Respons imun terhadap sel yang terubah juga dapat menghilangkan efek atau merusak organ, terutama hati, sehingga fungsinya dipantau.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Penyakit akibat satu gen rusak. Apa yang perlu dipertanyakan?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Apakah gen sehat cukup ditambahkan?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Pertimbangkan penambahan gen lewat vektor", "alasan": "Periksa antibodi terhadap vektor.", "nada": "good"}, "c": {"tanya": "Perlu memperbaiki atau mematikan gen rusak?", "opsi": [{"t": "Mematikan", "ke": "d"}, {"t": "Memperbaiki", "ke": "e"}]}, "d": {"hasil": "Pertimbangkan obat RNA", "alasan": "Efek dapat diulang dan dihentikan.", "nada": "info"}, "e": {"hasil": "Pertimbangkan penyuntingan", "alasan": "Risiko di luar sasaran dinilai.", "nada": "warn"}}}
```

```visual
{"id": "kalk_dosis", "jenis": "kalkulator", "judul": "Dosis per berat", "input": [{"k": "d", "l": "Dosis per kg", "v": 3, "u": "satuan"}, {"k": "b", "l": "Berat", "v": 60, "u": "kg"}], "langkah": [], "hasil": {"l": "Total", "f": "d*b", "u": "satuan", "catatan": "Ilustrasi hitung."}, "contoh": [{"nama": "lain", "nilai": {"d": 2, "b": 70}}]}
```

Memilih pengantar menimbang beberapa hal: jaringan apa yang dituju, seberapa besar gen yang harus dibawa, berapa lama efek diinginkan, apakah pemberian ulang mungkin, dan risiko apa yang dapat diterima. Tidak ada satu pengantar yang unggul di semua hal.

Pemberian ulang vektor virus sering sulit karena dosis pertama memicu antibodi. Itu sebabnya terapi semacam ini umumnya dirancang sebagai satu kali pemberian, dan keputusan untuk memberikannya dipertimbangkan sangat matang.

Jaringan yang selnya terus membelah akan membagi-bagi gen yang tidak menyisip sehingga efeknya makin encer. Karena itu AAV lebih cocok untuk sel yang jarang membelah, misalnya sel otot atau saraf, sedangkan sel punca darah memerlukan pengantar yang menyisip atau penyuntingan yang diwariskan ke sel anaknya.

Sebelum vektor diberikan, pasien biasanya diperiksa antibodinya terhadap vektor, fungsi hati, infeksi aktif, dan keadaan umumnya. Setelah diberikan, enzim hati dipantau berkala selama beberapa bulan. Kenaikan dapat ditangani dokter dengan obat penekan imun agar efek terapi tidak hilang.

Dosis vektor yang sangat tinggi pernah dikaitkan dengan kerusakan hati dan gangguan pembekuan, sehingga lebih banyak tidak selalu lebih baik.

## Penyuntingan gen

```visual
{"id": "sunting", "jenis": "pasangan", "judul": "Alat dan risiko suntingan", "pasangan": [{"a": "Nuklease terarah", "b": "memotong DNA"}, {"a": "RNA pemandu", "b": "menentukan lokasi"}, {"a": "Perbaikan sel", "b": "menyambung atau menyalin"}, {"a": "Potongan tak sengaja", "b": "risiko di luar sasaran"}, {"a": "Mosaik", "b": "tidak semua sel sama"}]}
```

**Penyuntingan gen** bertujuan mengubah urutan DNA di lokasi tertentu. Alat yang banyak dibicarakan memakai protein pemotong yang diarahkan oleh RNA pemandu, dikenal sebagai CRISPR. Setelah DNA terpotong, sel memperbaikinya, dan cara perbaikan itu menentukan apakah gen dimatikan atau diganti.

Risiko utamanya adalah perubahan di tempat yang tidak dituju, perubahan besar yang tidak diharapkan, serta hasil yang tidak seragam antarsel. Karena itu sebelum diberikan, sel diperiksa secara ketat dan pasien dipantau lama.

```visual
{"id": "somatik", "jenis": "banding", "judul": "Somatik dan germinal", "baris": ["Diwariskan", "Status"], "panel": [{"judul": "Somatik", "nilai": ["tidak", "diteliti dan diterapkan"], "nada": "good"}, {"judul": "Germinal", "nilai": ["ya", "sangat dibatasi"], "nada": "bad"}]}
```

Perubahan pada **sel somatik** hanya memengaruhi pasien itu sendiri. Perubahan pada sel telur, sperma, atau embrio dapat diwariskan ke generasi berikutnya, sehingga dibatasi dengan sangat ketat dan menjadi perdebatan etika yang luas.

Terapi berbasis penyuntingan pertama untuk penyakit darah tertentu sudah memperoleh persetujuan di beberapa negara, tetapi akses, biaya, dan data jangka panjang masih menjadi tantangan.

Ada pula cara penyuntingan yang mengubah satu huruf DNA tanpa memutus kedua untai, dikenal sebagai penyuntingan basa, dan cara lain yang menyalin urutan pendek baru. Tujuannya mengurangi perubahan yang tidak diinginkan, meskipun tetap memerlukan pemeriksaan keamanan.

Pada penyuntingan ex vivo, sel dapat diperiksa sebelum dikembalikan, misalnya berapa persen sel yang berubah sesuai rencana dan apakah ada perubahan berbahaya. Pada penyuntingan in vivo, pemeriksaan seperti itu jauh lebih terbatas.

Sebagai contoh konsep, pada penyakit sel sabit salah satu pendekatan tidak memperbaiki gen yang rusak, tetapi menghidupkan kembali pembentukan hemoglobin janin yang dapat menggantikan fungsinya. Ini menunjukkan bahwa tujuan terapi bisa dicapai lewat jalan memutar.

Penyuntingan juga dipakai di laboratorium sebagai alat penelitian untuk memahami fungsi gen, terlepas dari penggunaannya sebagai obat. Penting membedakan percobaan pada sel atau hewan dari bukti pada manusia saat membaca berita.

Regulasi di tiap negara menentukan produk mana yang boleh dipakai dan di fasilitas mana. Sebelum menyampaikan bahwa suatu terapi tersedia, periksa status izinnya pada sumber resmi yang terbaru.

## Terapi sel

```visual
{"id": "sel", "jenis": "banding", "judul": "Jenis terapi sel", "baris": ["Sumber"], "panel": [{"judul": "Punca darah", "nilai": ["sumsum atau darah tali pusat"], "nada": "good"}, {"judul": "CAR-T", "nilai": ["sel T pasien yang dibekali"], "nada": "warn"}, {"judul": "Autolog", "nilai": ["diri sendiri"], "nada": "info"}, {"judul": "Alogenik", "nilai": ["donor"], "nada": "info"}]}
```

Transplantasi **sel punca** darah adalah terapi sel yang sudah lama dipakai untuk penyakit darah. Sel dapat berasal dari pasien sendiri (autolog) atau donor (alogenik). Sel donor memerlukan kecocokan jaringan dan membawa risiko penyakit cangkok melawan inang.

```visual
{"id": "cart_s", "jenis": "skema", "judul": "Alur terapi sel dari pasien sendiri: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"dari pasien\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ambil sel</text></g><g data-tip=\"di laboratorium\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Bekali</text></g><g data-tip=\"infus ke pasien\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kembalikan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga tahap"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"dari pasien\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ambil sel</text></g><g data-tip=\"di laboratorium\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Bekali</text></g><g data-tip=\"infus ke pasien\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kembalikan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Koleksi"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"dari pasien\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ambil sel</text></g><g data-tip=\"di laboratorium\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Bekali</text></g><g data-tip=\"infus ke pasien\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kembalikan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Penyiapan"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"dari pasien\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ambil sel</text></g><g data-tip=\"di laboratorium\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Bekali</text></g><g data-tip=\"infus ke pasien\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kembalikan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Pemberian"]}]}
```

Pada **CAR-T**, sel T pasien dibekali reseptor buatan yang mengenali penanda pada sel kanker. Setelah diperbanyak dan diuji, sel dikembalikan lewat infus, biasanya sesudah kemoterapi ringan untuk memberi ruang.

```visual
{"id": "crs", "jenis": "alur", "judul": "Memantau setelah terapi sel T", "langkah": [{"t": "Demam dan tekanan darah", "d": "", "nada": "info"}, {"t": "Oksigen", "d": "", "nada": "warn"}, {"t": "Fungsi saraf", "d": "", "nada": "warn"}, {"t": "Segera tangani bila memburuk", "d": "", "nada": "bad"}]}
```

Efek samping khasnya adalah **sindrom pelepasan sitokin**: demam, tekanan darah turun, dan kebutuhan oksigen karena sel imun yang aktif melepaskan banyak zat peradangan. Gangguan saraf seperti bingung, sulit bicara, atau kejang juga dapat terjadi. Keduanya ditangani segera sesuai protokol rumah sakit.

Karena sel T ikut menghabiskan sel B normal yang membawa penanda sama, pasien dapat rentan infeksi dan memerlukan pemantauan serta kadang pemberian imunoglobulin.

```visual
{"id": "kalk_ef", "jenis": "kalkulator", "judul": "Persentase respons", "input": [{"k": "r", "l": "Pasien merespons", "v": 18, "u": "orang"}, {"k": "n", "l": "Total pasien", "v": 30, "u": "orang"}], "langkah": [], "hasil": {"l": "Respons", "f": "r*100/n", "u": "%", "catatan": "Dari satu studi."}, "contoh": [{"nama": "lain", "nilai": {"r": 12, "n": 40}}]}
```

Sel sebagai obat berbeda dengan tablet. Ia hidup, dapat berkembang biak di tubuh, berpindah tempat, dan bertahan lama. Dosis tidak mudah dikurangi setelah diberikan, dan pembuatannya untuk satu pasien dapat memakan beberapa minggu. Selama menunggu, penyakit tetap berjalan sehingga pasien kadang memerlukan pengobatan jembatan.

Identitas produk menjadi urusan keselamatan utama. Sel milik satu pasien tidak boleh tertukar dengan pasien lain, sehingga setiap tahap dari pengambilan sampai infus diberi label dan diverifikasi oleh dua orang.

Produk sel biasanya disimpan sangat dingin dan dicairkan tepat sebelum diberikan. Waktu antara pencairan dan infus dibatasi karena sel yang hidup cepat menurun mutunya.

Terapi lain yang terus diteliti memakai sel kekebalan berbeda atau sel punca yang diarahkan menjadi jaringan tertentu. Sebagian besar masih berada pada tahap penelitian.

Tidak semua pasien memenuhi syarat terapi sel. Keadaan umum yang sangat lemah, infeksi yang belum terkendali, atau organ yang terganggu dapat membuat risikonya terlalu besar. Penilaian dilakukan oleh tim yang berpengalaman.

Setelah terapi, sebagian pasien mengalami penurunan sel darah yang berlangsung berminggu-minggu sehingga memerlukan transfusi dan perlindungan dari infeksi.

## RNA terapeutik

```visual
{"id": "aso", "jenis": "pasangan", "judul": "Jenis obat RNA", "pasangan": [{"a": "Antisense", "b": "menempel pada RNA sasaran"}, {"a": "siRNA", "b": "meredam lewat pemotongan"}, {"a": "mRNA", "b": "memberi petunjuk protein"}, {"a": "Aptamer", "b": "mengikat protein"}, {"a": "Modifikasi kimia", "b": "tahan pemecahan"}]}
```

Obat berbasis **RNA** mengatur pesan dari gen tanpa harus mengubah DNA. Oligonukleotida antisense dan siRNA menargetkan RNA tertentu agar protein yang bermasalah berkurang, atau agar penyambungan RNA berubah. Obat mRNA memberi petunjuk sementara untuk membuat protein.

```visual
{"id": "rna_s", "jenis": "skema", "judul": "Cara siRNA meredam gen: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"masuk sitoplasma\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">siRNA</text></g><g data-tip=\"dipotong\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">mRNA sasaran</text></g><g data-tip=\"berkurang\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Protein</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga tahap"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"masuk sitoplasma\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">siRNA</text></g><g data-tip=\"dipotong\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">mRNA sasaran</text></g><g data-tip=\"berkurang\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Protein</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Masuk"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"masuk sitoplasma\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">siRNA</text></g><g data-tip=\"dipotong\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">mRNA sasaran</text></g><g data-tip=\"berkurang\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Protein</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Potong"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"masuk sitoplasma\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">siRNA</text></g><g data-tip=\"dipotong\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">mRNA sasaran</text></g><g data-tip=\"berkurang\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Protein</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Redam"]}]}
```

```visual
{"id": "antar", "jenis": "alur", "judul": "Sampai ke sasaran", "langkah": [{"t": "Hindari pemecahan di darah", "d": "", "nada": "warn"}, {"t": "Masuk ke sel sasaran", "d": "", "nada": "info"}, {"t": "Keluar dari endosom", "d": "", "nada": "warn"}, {"t": "Bekerja di tempat tujuan", "d": "", "nada": "good"}]}
```

RNA mudah dipecah enzim dan sulit masuk sel, sehingga memerlukan modifikasi kimia atau pembungkus seperti nanopartikel lipid. Sebagian siRNA ditempel gula yang dikenali sel hati sehingga sampai ke hati dan dapat diberikan berselang berbulan-bulan.

Keunggulannya, efek dapat dihentikan dengan tidak mengulang dosis, sehingga lebih mudah dikendalikan daripada perubahan permanen pada DNA.

Karena efek RNA terapeutik tidak permanen, jadwal dosis ulang menjadi bagian dari terapi. Pasien perlu memahami bahwa satu suntikan tidak menyembuhkan selamanya, dan menghentikan jadwal berarti protein yang ditekan akan kembali.

Efek samping yang mungkin meliputi reaksi di tempat suntik, demam atau reaksi akibat rangsangan imun, serta gangguan hati atau ginjal pada sebagian produk. Pemantauan laboratorium mengikuti informasi produk masing-masing.

Obat RNA juga dapat menempel pada urutan lain yang mirip sehingga meredam protein yang tidak dituju. Perancangan urutan dan uji keamanan berupaya memperkecil kemungkinan itu.

Sebagian obat RNA diberikan langsung ke tempat yang dituju, misalnya ke cairan tulang belakang atau ke mata, karena sulit menembus pembatas tubuh bila diberikan lewat pembuluh darah. Cara pemberian itu membawa risiko prosedur tersendiri yang perlu dipantau.

Obat RNA umumnya disimpan sesuai petunjuk pabrik, sebagian beku, dan tidak boleh dicairkan berulang kali.

Bila suatu obat RNA dihentikan karena efek samping, pemantauan diteruskan sampai efeknya mereda, karena sebagian bertahan berminggu-minggu setelah dosis terakhir.

## Etika dan keamanan

```visual
{"id": "setuju", "jenis": "alur", "judul": "Persetujuan setelah penjelasan", "langkah": [{"t": "Jelaskan manfaat dan risiko", "d": "", "nada": "info"}, {"t": "Jelaskan ketidakpastian", "d": "", "nada": "warn"}, {"t": "Beri waktu bertanya", "d": "", "nada": "good"}, {"t": "Boleh menarik diri", "d": "", "nada": "info"}]}
```

**Persetujuan setelah penjelasan** harus menyampaikan manfaat yang diharapkan, risiko, ketidakpastian, pilihan lain, dan hak untuk menolak atau berhenti. Pada anak, wali memberi persetujuan dan anak dilibatkan sesuai kemampuannya.

```visual
{"id": "pantau", "jenis": "banding", "judul": "Pemantauan jangka panjang", "baris": ["Dipantau"], "panel": [{"judul": "Efek tertunda", "nilai": ["bertahun-tahun"], "nada": "warn"}, {"judul": "Keganasan", "nilai": ["bila menyisip genom"], "nada": "bad"}, {"judul": "Hasil klinis", "nilai": ["apakah bertahan"], "nada": "info"}]}
```

```visual
{"id": "etika", "jenis": "pasangan", "judul": "Pertanyaan etika", "pasangan": [{"a": "Keadilan", "b": "siapa bisa mengakses"}, {"a": "Biaya", "b": "sangat tinggi"}, {"a": "Persetujuan", "b": "anak dan wali"}, {"a": "Privasi", "b": "data genetik"}, {"a": "Batas", "b": "terapi bukan peningkatan"}]}
```

Harga terapi gen dan sel dapat sangat tinggi, sehingga muncul pertanyaan keadilan: siapa yang mendapat, siapa yang membayar, dan bagaimana menilai manfaat jangka panjang yang belum pasti. Data genetik juga pribadi dan harus dilindungi.

```visual
{"id": "kalk_biaya", "jenis": "kalkulator", "judul": "Biaya per tahun manfaat", "input": [{"k": "b", "l": "Biaya sekali", "v": 1000, "u": "juta"}, {"k": "t", "l": "Tahun manfaat", "v": 10, "u": "tahun"}], "langkah": [], "hasil": {"l": "Per tahun", "f": "b/t", "u": "juta", "catatan": "Ilustrasi."}, "contoh": [{"nama": "lain", "nilai": {"b": 2000, "t": 5}}]}
```

Klinik yang menawarkan suntikan sel punca untuk segala penyakit tanpa bukti dan izin patut dicurigai. Risikonya nyata: infeksi, reaksi, tumor, kerugian biaya, dan tertundanya pengobatan yang terbukti.

> [!klinis] Demam setelah terapi sel T
> Demam, tekanan turun, sesak, atau bingung setelah CAR-T adalah keadaan gawat yang harus ditangani segera.

> [!warning] Klinik tanpa bukti
> Terapi sel tanpa izin dan uji yang jelas tidak boleh disamakan dengan terapi resmi.

Keamanan produk sel dan gen juga mencakup pengawasan laboratorium pembuatan, uji sterilitas, identitas, dan jumlah sel hidup. Produk yang tidak lolos tidak boleh diberikan walaupun pasien sudah menunggu, dan keputusan darurat harus melalui prosedur resmi.

Registri jangka panjang mengumpulkan data hasil dan kejadian dari banyak pasien. Tanpa registri, manfaat yang bertahan dan efek langka yang muncul bertahun-tahun kemudian tidak akan diketahui.

Uji klinik pada penyakit langka sering melibatkan peserta sedikit, sehingga ketidakpastiannya lebih besar. Hal ini perlu disampaikan dengan terbuka kepada pasien yang berharap banyak.

Harapan pasien sering sangat tinggi karena terapi ini dianggap pilihan terakhir. Keadaan itu membuat mereka rentan terhadap tekanan dan janji berlebihan. Tenaga kesehatan berkewajiban menjaga agar keputusan diambil dengan informasi yang lengkap.

Adil juga berarti kriteria pemilihan pasien jelas dan dapat dipertanggungjawabkan, bukan ditentukan kedekatan atau kemampuan membayar semata.

## Penerapan: kembali ke anak muda demam

Demam, hipotensi, dan sesak beberapa hari setelah infus sel T yang dibekali sesuai dengan sindrom pelepasan sitokin. Itu bukan tanda obat gagal; sebaliknya sel sedang aktif, tetapi responsnya bisa berlebihan dan berbahaya.

Tindakan: rawat di unit yang siap, pantau tanda vital dan oksigen, singkirkan infeksi, berikan penanganan sesuai protokol pusat, dan amati fungsi saraf. Jelaskan kepada keluarga dengan jujur bahwa kondisi ini dikenal, dapat ditangani, tetapi serius.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: demam setelah CAR-T", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Lima hari setelah infus sel T yang dibekali, pasien demam tinggi, tekanan turun, dan sesak. Dugaan?", "opsi": [{"t": "Sindrom pelepasan sitokin", "ke": "b"}, {"t": "Hanya flu biasa", "ke": "x1"}]}, "x1": {"hasil": "Berbahaya", "alasan": "Dapat cepat memburuk.", "nada": "bad"}, "b": {"tanya": "Tindakan?", "opsi": [{"t": "Rawat segera, tangani sesuai protokol, singkirkan infeksi", "ke": "c"}, {"t": "Beri pulang", "ke": "x2"}]}, "x2": {"hasil": "Berbahaya", "alasan": "Pasien bisa syok.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Pantau fungsi saraf juga.", "nada": "good"}}}
```

Keluarga juga perlu tahu bahwa pemantauan berlanjut setelah pulang. Mereka diminta tinggal dekat rumah sakit untuk beberapa waktu, mengenali tanda bahaya, dan tidak menyetir selama masa yang dianjurkan karena kemungkinan gangguan saraf.

Demam pada pasien dengan sel darah rendah tetap harus dianggap mungkin infeksi, sehingga antibiotik sering diberikan sambil menilai sindrom sitokin. Kedua kemungkinan tidak saling meniadakan.

## Sudut Dokter

Dokter menilai kelayakan pasien, menyiapkan persetujuan, memantau efek dini dan lambat, serta mencatat hasil jangka panjang dalam registri.

Dokter juga perlu memberi tahu dokter keluarga dan fasilitas terdekat, agar keluhan yang muncul setelah pasien pulang ditangani dengan mengetahui riwayat terapi tersebut.

Ringkasnya, ketelitian di awal dan pemantauan yang sabar di belakang adalah dua hal yang membuat terapi canggih ini tetap aman bagi pasien yang menerimanya dan juga bagi keluarga yang setia mendampingi mereka.

## Sudut Apoteker

Apoteker menjaga rantai penanganan bahan biologis, memverifikasi identitas produk dan pasien, menyiapkan obat untuk efek samping, serta memberi informasi yang jujur.

Saat pasien bertanya tentang iklan terapi gen atau sel, langkah pertama adalah menanyakan sumbernya, status izin, dan apakah itu bagian dari uji klinik resmi, lalu menjelaskan bedanya dengan sabar tanpa meremehkan harapan mereka.

Catatan pelayanan sebaiknya memuat jenis produk, nomor identitas sel atau bets, waktu pemberian, tanda vital, gejala, dan obat yang diberikan untuk menanganinya.

Persediaan obat untuk menangani efek samping berat sebaiknya dipastikan sebelum infus dimulai, bukan dicari ketika keadaan sudah darurat.

## Pola kasus high-yield {highyield}

- In vivo di tubuh, ex vivo di luar tubuh.
- Lentivirus menyisip, AAV umumnya tidak.
- Germinal diwariskan dan dibatasi.
- CAR-T: sindrom pelepasan sitokin.
- siRNA meredam pesan, DNA tidak berubah.
- Klinik sel punca tanpa bukti: curigai.

## Flashcard {kartu}

- [vektor terapi gen] Apa arti pemberian gen in vivo? :: Langsung di dalam tubuh
- [vektor terapi gen] Apa arti pemberian gen ex vivo? :: Sel diubah di luar
- [vektor terapi gen] Apa vektor yang menyisip ke genom? :: Vektor lentivirus
- [vektor terapi gen] Apa vektor umum yang jarang menyisip? :: Vektor adeno terkait
- [vektor terapi gen] Apa contoh pengantar bukan virus? :: Nanopartikel lipid
- [vektor terapi gen] Apa hambatan antibodi terhadap vektor? :: Vektor dinetralkan
- [vektor terapi gen] Apa risiko penyisipan gen acak? :: Gangguan gen penting
- [vektor terapi gen] Apa organ dipantau setelah vektor? :: Organ hati
- [penyuntingan gen] Apa alat pemotong berpemandu RNA? :: Sistem CRISPR
- [penyuntingan gen] Apa penentu lokasi pemotongan DNA? :: RNA pemandu
- [penyuntingan gen] Apa risiko utama suntingan gen? :: Perubahan di luar sasaran
- [penyuntingan gen] Apa arti mosaik hasil suntingan? :: Sel tidak seragam
- [penyuntingan gen] Apa suntingan yang diwariskan keturunan? :: Suntingan sel germinal
- [penyuntingan gen] Apa suntingan hanya untuk pasien? :: Suntingan sel somatik
- [penyuntingan gen] Apa penentu gen dimatikan atau diganti? :: Cara sel memperbaiki
- [penyuntingan gen] Apa hambatan utama akses terapi? :: Biaya sangat tinggi
- [terapi sel] Apa terapi sel paling lama dipakai? :: Transplantasi sel punca darah
- [terapi sel] Apa arti sumber sel autolog? :: Dari pasien sendiri
- [terapi sel] Apa arti sumber sel alogenik? :: Dari donor lain
- [terapi sel] Apa penyakit dari sel donor? :: Cangkok melawan inang
- [terapi sel] Apa singkatan sel T berreseptor buatan? :: Sel CAR-T
- [terapi sel] Apa efek khas demam hipotensi CAR-T? :: Sindrom pelepasan sitokin
- [terapi sel] Apa gejala saraf setelah CAR-T? :: Bingung dan sulit bicara
- [terapi sel] Apa akibat sel B normal habis? :: Rentan infeksi
- [RNA terapeutik] Apa obat RNA yang menempel sasaran? :: Oligonukleotida antisense
- [RNA terapeutik] Apa fungsi utama suatu siRNA? :: Meredam pesan gen
- [RNA terapeutik] Apa peran mRNA sebagai obat? :: Petunjuk membuat protein
- [RNA terapeutik] Apa hambatan alami molekul RNA? :: Mudah dipecah enzim
- [RNA terapeutik] Apa cara RNA sampai hati? :: Ditempel gula khusus
- [RNA terapeutik] Apa pembungkus mRNA yang umum? :: Nanopartikel lipid
- [RNA terapeutik] Apa obat RNA mengubah DNA? :: Umumnya tidak mengubah
- [RNA terapeutik] Apa keunggulan efek yang reversibel? :: Dapat dihentikan dengan stop
- [etika dan keamanan] Apa dokumen sebelum terapi eksperimental? :: Persetujuan setelah penjelasan
- [etika dan keamanan] Apa hak peserta penelitian utama? :: Menolak atau berhenti
- [etika dan keamanan] Apa alasan pantau jangka panjang? :: Efek dapat muncul lambat
- [etika dan keamanan] Apa data yang harus dilindungi? :: Data genetik pribadi
- [etika dan keamanan] Apa masalah keadilan akses utama? :: Harga sangat mahal
- [etika dan keamanan] Apa batas etika terapi gen? :: Mengobati, bukan peningkatan
- [etika dan keamanan] Apa tanda klinik sel curang? :: Janji segala penyakit
- [etika dan keamanan] Apa peran registri pasien terapi? :: Mencatat hasil jangka panjang
