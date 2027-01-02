<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan arti steril dan tingkat jaminan sterilitas.
- Memakai nilai D, z, dan F0 secara sederhana.
- Memilih metode sterilisasi sesuai bahan.
- Menerapkan teknik aseptik.
- Memahami kelas ruang bersih dan pemantauannya.

## Kasus pembuka

Sebuah rumah sakit menyiapkan larutan suntik yang mengandung protein peka panas, serta harus mensterilkan vial kaca dan alat karet. Seorang petugas ingin memasukkan semuanya ke autoklaf. Di ruang pengisian, cawan pemantau di dekat vial terbuka menunjukkan koloni. Metode apa untuk masing-masing bahan, dan apa arti temuan koloni itu?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Isi bab", "akar": {"t": "Steril", "d": "bebas mikroba hidup", "anak": [{"t": "Konsep", "d": "SAL", "anak": [{"t": "D, z, F0"}]}, {"t": "Metode", "d": "cara", "anak": [{"t": "Panas"}, {"t": "Filter"}, {"t": "Radiasi"}]}, {"t": "Aseptis", "d": "proses", "anak": [{"t": "Teknik"}, {"t": "Ruang"}]}]}}
```

**Steril** berarti bebas dari mikroorganisme hidup. Karena sterilitas tidak dapat dibuktikan untuk setiap unit dengan cara merusaknya, mutu dijamin lewat proses yang tervalidasi, pengendalian lingkungan, dan pemantauan. Pengujian sterilitas pada akhir hanyalah salah satu pemeriksaan, bukan pengganti jaminan proses.

Sediaan yang wajib steril meliputi suntikan, infus, sediaan mata, sediaan untuk luka terbuka tertentu, dan alat yang menembus jaringan.

Sejarah sediaan steril mengajarkan satu hal sederhana: obat yang masuk melewati pertahanan tubuh tidak boleh membawa mikroba. Kulit dan mukosa adalah penghalang, dan suntikan menembus keduanya. Bila larutan tercemar, mikroba langsung berada di jaringan atau darah, tempat ia dapat berkembang tanpa hambatan. Mata juga rapuh karena kornea tidak berpembuluh darah dan infeksinya dapat merusak penglihatan.

Ada dua jalan besar menuju sediaan steril. Pertama, **sterilisasi akhir**: produk sudah berada di wadah tertutup lalu disterilkan. Kedua, **pembuatan aseptik**: tiap komponen disterilkan terpisah lalu digabung dalam lingkungan terkendali. Jalan pertama lebih disukai karena memberi jaminan yang dapat diukur, sedangkan jalan kedua bergantung pada lingkungan, peralatan, dan disiplin manusia.

Perlu dibedakan pula istilah yang mirip. **Desinfeksi** mengurangi mikroba pada permukaan benda mati, **antiseptik** dipakai pada jaringan hidup, dan **sanitasi** menurunkan jumlah mikroba sampai tingkat aman. Tak satu pun menjamin bebas mikroba seperti sterilisasi.

```visual
{"id": "istilah", "jenis": "banding", "judul": "Istilah kebersihan", "baris": ["Sasaran"], "panel": [{"judul": "Sterilisasi", "nilai": ["bebas mikroba hidup"], "nada": "good"}, {"judul": "Desinfeksi", "nilai": ["permukaan benda mati"], "nada": "info"}, {"judul": "Antiseptik", "nilai": ["jaringan hidup"], "nada": "warn"}]}
```

Kapan sterilitas saja tidak cukup? Ketika produk harus juga bebas pirogen dan partikel. Mikroba mati tetap meninggalkan bagian dindingnya yang dapat menimbulkan demam, dan serpihan kaca, serat, atau karet dapat menyumbat pembuluh kecil. Karena itu mutu sediaan steril dibangun sejak bahan awal, air, wadah, dan lingkungan, bukan hanya pada tahap sterilisasi. Seorang apoteker yang baik memeriksa seluruh rantai itu ketika menilai sebuah produk.

## Sterilitas dan SAL

**Sterility assurance level** atau SAL adalah peluang satu unit tidak steril setelah proses. SAL sepuluh pangkat minus enam berarti paling banyak satu dari sejuta unit diperkirakan tidak steril. Angka itu peluang, bukan hitungan pasti.

```visual
{"id": "sal_hit", "jenis": "kalkulator", "judul": "Perkiraan jumlah tak steril", "input": [{"k": "n", "l": "Unit diproses", "v": 1000000, "u": "unit"}, {"k": "s", "l": "Eksponen SAL", "v": 6, "u": ""}], "langkah": [], "hasil": {"l": "Perkiraan unit tak steril", "f": "n*pow(10,-s)", "u": "unit", "catatan": "Nilai peluang."}, "contoh": [{"nama": "SAL 10^-3", "nilai": {"s": 3}}]}
```

Kematian mikroba oleh panas mengikuti penurunan logaritmik: dalam selang waktu yang sama, proporsi yang mati sama. **Nilai D** adalah waktu pada suhu tertentu untuk menurunkan jumlah mikroba sepuluh kali atau satu log. **Nilai z** adalah perubahan suhu yang membuat nilai D berubah sepuluh kali. **F0** menyatakan setara waktu pada 121 °C dengan z = 10 °C.

```visual
{"id": "kurva_mati", "jenis": "kurva", "judul": "Penurunan jumlah mikroba", "kualitatif": true, "x": {"min": 0, "max": 12, "label": "Menit"}, "y": {"min": 0, "max": 6, "label": "log10 jumlah"}, "seri": [{"nama": "D = 2 menit", "nada": "good", "titik": [[0, 6], [2, 5], [4, 4], [6, 3], [8, 2], [10, 1], [12, 0]]}, {"nama": "D = 4 menit", "nada": "warn", "titik": [[0, 6], [4, 5], [8, 4], [12, 3]]}]}
```

```visual
{"id": "d_hit", "jenis": "kalkulator", "judul": "Waktu untuk reduksi log", "input": [{"k": "d", "l": "Nilai D", "v": 1.5, "u": "menit"}, {"k": "n", "l": "Reduksi", "v": 8, "u": "log"}], "langkah": [], "hasil": {"l": "Waktu", "f": "d*n", "u": "menit", "catatan": "Tiap D menurunkan satu log."}, "contoh": [{"nama": "n 12", "nilai": {"n": 12}}]}
```

```visual
{"id": "f0", "jenis": "kalkulator", "judul": "F0 sederhana", "input": [{"k": "t", "l": "Suhu", "v": 121, "u": "C"}, {"k": "m", "l": "Waktu", "v": 15, "u": "menit"}], "langkah": [], "hasil": {"l": "F0", "f": "m*pow(10,(t-121)/10)", "u": "menit", "catatan": "z = 10 C, acuan 121 C."}, "contoh": [{"nama": "111 C", "nilai": {"t": 111}}]}
```

Semakin banyak mikroba awal, semakin lama proses yang diperlukan untuk mencapai jaminan yang sama. Karena itu **bioburden** sebelum sterilisasi dikendalikan lewat kebersihan bahan, air, dan alat. Sterilisasi tidak boleh dijadikan alasan untuk proses yang kotor, sebab selain mikroba juga dapat tertinggal pirogen.

Contoh angka membantu. Bila sebuah suspensi spora memiliki nilai D satu setengah menit pada 121 °C, untuk menurunkan jumlah dari sejuta menjadi satu spora dibutuhkan enam kali satu setengah, yaitu sembilan menit. Untuk mencapai peluang satu dari sejuta unit tak steril, diperlukan enam log tambahan, sehingga total dua belas log atau delapan belas menit. Siklus yang dirancang atas cara ini disebut pendekatan berlebih karena memberi cadangan besar untuk mikroba paling tahan.

Bila produk tidak tahan siklus sepanjang itu, dipakai pendekatan berdasarkan bioburden: jumlah dan daya tahan mikroba awal diketahui, sehingga siklus cukup panjang untuk mencapai SAL tetapi tidak berlebihan. Pendekatan ini memerlukan pemantauan bioburden yang ketat pada setiap bets.

Nilai z membantu membandingkan suhu. Dengan z sepuluh derajat, menurunkan suhu dari 121 ke 111 °C membuat nilai D sepuluh kali lebih besar, sehingga lima belas menit pada 121 °C setara dengan sekitar seratus lima puluh menit pada 111 °C. Sebaliknya, menaikkan suhu sepuluh derajat memperpendek waktu sepuluh kali. Hubungan ini menjelaskan mengapa siklus suhu tinggi dan singkat dipakai untuk produk tertentu, selama zat aktif tidak rusak lebih cepat daripada mikroba mati.

## Panas basah

Panas basah dengan uap jenuh bertekanan, yaitu **autoklaf**, adalah metode pilihan bila produk tahan. Uap memindahkan panas dengan cepat dan mengendap sebagai air yang melepaskan panas laten, sehingga protein mikroba menggumpal. Kondisi klasik adalah 121 °C selama 15 menit pada tekanan sekitar satu atmosfer di atas tekanan udara.

```visual
{"id": "autoklaf", "jenis": "tahap", "judul": "Siklus autoklaf", "tahap": [{"label": "1", "judul": "Buang udara", "nada": "info", "butir": ["uap masuk"]}, {"label": "2", "judul": "Naikkan suhu", "nada": "warn", "butir": ["121 C"]}, {"label": "3", "judul": "Tahan", "nada": "good", "butir": ["15 menit atau F0"]}, {"label": "4", "judul": "Turunkan", "nada": "info", "butir": ["pelan"]}]}
```

Udara di dalam ruang dan di dalam benda berongga harus dibuang, sebab kantung udara menghalangi uap dan membuat titik tersebut tidak mencapai suhu. Posisi muatan diatur agar uap dapat beredar. Larutan dalam wadah tertutup dipanaskan lewat airnya sendiri, sedangkan benda kering memerlukan kontak uap langsung.

```visual
{"id": "indikator", "jenis": "banding", "judul": "Indikator proses", "baris": ["Menunjukkan"], "panel": [{"judul": "Fisik", "nilai": ["suhu, tekanan, waktu"], "nada": "info"}, {"judul": "Kimia", "nilai": ["paparan kondisi"], "nada": "warn"}, {"judul": "Biologi", "nilai": ["kematian spora"], "nada": "good"}]}
```

```visual
{"id": "spora", "jenis": "banding", "judul": "Indikator biologi", "baris": ["Metode"], "panel": [{"judul": "Geobacillus stearothermophilus", "nilai": ["panas basah"], "nada": "good"}, {"judul": "Bacillus atrophaeus", "nilai": ["panas kering, EtO"], "nada": "info"}, {"judul": "Brevundimonas diminuta", "nilai": ["uji filter"], "nada": "warn"}]}
```

Autoklaf memiliki sejumlah jenis menurut cara membuang udara. Jenis perpindahan gravitasi mengandalkan uap yang lebih ringan mendorong udara ke bawah, sedangkan jenis pravakum memompa udara keluar lebih dulu sehingga cocok untuk benda berpori atau berongga. Pemilihan siklus bergantung pada muatan. Kain yang dibungkus rapat, selang panjang, dan alat berongga sulit ditembus uap.

Sesudah siklus, pengeluaran uap dari larutan dilakukan perlahan agar cairan tidak meluap atau wadah pecah. Muatan kering dibiarkan sampai kering karena kemasan basah dapat ditembus mikroba saat disentuh. Catatan suhu dan tekanan setiap siklus disimpan sebagai bukti.

Indikator kimia berubah warna bila terkena kondisi tertentu, sehingga membedakan barang yang sudah dan belum diproses, tetapi belum membuktikan sterilitas. Indikator biologi berisi spora tahan panas; bila tidak tumbuh setelah inkubasi, siklus mampu membunuh spora itu.

## Panas kering

Panas kering membunuh dengan oksidasi, lebih lambat daripada uap sehingga memerlukan suhu lebih tinggi dan waktu lebih panjang. Cocok untuk kaca, logam, minyak, dan serbuk yang tidak boleh terkena lembap. Kondisi sering dikutip misalnya 160 °C dua jam atau 170 °C satu jam, dan nilai tepatnya mengikuti validasi.

```visual
{"id": "pirogen_panas", "jenis": "banding", "judul": "Panas kering", "baris": ["Tujuan"], "panel": [{"judul": "160-180 C", "nilai": ["sterilisasi"], "nada": "info"}, {"judul": "250 C", "nilai": ["depirogenasi kaca"], "nada": "good"}]}
```

**Depirogenasi**, yaitu penghancuran endotoksin bakteri, memerlukan panas kering sangat tinggi, misalnya sekitar 250 °C, sehingga umum dipakai untuk vial dan ampul kaca. Autoklaf biasa membunuh mikroba tetapi tidak menghancurkan endotoksin.

Oven panas kering bekerja lewat hantaran dan aliran udara panas. Distribusi suhu di dalam ruang tidak selalu rata, sehingga validasi memetakan titik dingin. Muatan jangan terlalu padat supaya udara panas beredar. Waktu dihitung setelah titik terdingin mencapai suhu sasaran, bukan sejak alat dinyalakan.

Minyak dan bahan berlemak tidak dapat disterilkan dengan uap karena uap tidak menembus dan tidak mencampur. Serbuk kering yang tidak boleh lembap juga memakai panas kering bila tahan. Endotoksin adalah bagian dinding bakteri yang sangat tahan panas; pencegahan cemaran sejak awal lebih penting daripada mengandalkan penghancurannya.

Pemilihan suhu dan waktu pada panas kering juga memperhitungkan daya tahan benda. Alat tajam dapat menjadi tumpul, karet dan plastik meleleh, dan kertas menghangus. Karena itu daftar bahan yang boleh masuk oven ditetapkan. Setelah dingin, benda disimpan dalam kemasan tertutup dan diberi tanggal, sebab sterilitas dapat hilang begitu kemasan rusak atau lembap.

## Filtrasi dan radiasi

**Filtrasi** memakai membran berpori sekitar 0,22 mikrometer untuk menahan bakteri dari larutan yang peka panas. Filtrasi menyingkirkan, bukan membunuh, sehingga hasil saringan harus ditangani aseptik. Filter diuji integritasnya, misalnya dengan uji gelembung, sebelum dan sesudah pemakaian.

```visual
{"id": "filter", "jenis": "skema", "judul": "Ukuran pori filter", "panel": [{"judul": "Saring", "svg": "<svg viewBox=\"0 0 360 130\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Membran 0,22 um menahan bakteri.\"><rect x=\"100\" y=\"50\" width=\"160\" height=\"14\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Bakteri tertahan.\"><ellipse cx=\"150\" cy=\"25\" rx=\"24\" ry=\"24\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Bakteri tertahan.\"><ellipse cx=\"210\" cy=\"25\" rx=\"24\" ry=\"24\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Molekul terlarut lolos.\"><ellipse cx=\"180\" cy=\"100\" rx=\"10\" ry=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"122.0\" font-size=\"13\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">0,22 um</text></svg>", "tab": "Saring", "nada": "good", "butir": ["Tahan bakteri"]}, {"judul": "Integritas", "svg": "<svg viewBox=\"0 0 360 130\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Uji tekanan gelembung.\"><rect x=\"100\" y=\"40\" width=\"160\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"64.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bubble point</text></g><text x=\"180\" y=\"110.0\" font-size=\"12\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">uji sebelum dan sesudah</text></svg>", "tab": "Integritas", "nada": "warn", "butir": ["Uji filter"]}]}
```

```visual
{"id": "filtrat", "jenis": "kalkulator", "judul": "Laju filtrasi", "input": [{"k": "v", "l": "Volume", "v": 500, "u": "mL"}, {"k": "t", "l": "Waktu", "v": 10, "u": "menit"}], "langkah": [], "hasil": {"l": "Laju", "f": "v/t", "u": "mL/menit", "catatan": "Perhatikan penyumbatan."}, "contoh": [{"nama": "1000 mL", "nilai": {"v": 1000}}]}
```

**Radiasi** pengion seperti sinar gamma atau berkas elektron mensterilkan alat sekali pakai dan beberapa bahan dalam kemasan akhir. Perlu diperiksa apakah bahan atau kemasan rusak oleh radiasi. Sinar ultraviolet daya tembusnya rendah sehingga hanya untuk permukaan dan udara. **Gas etilen oksida** dipakai untuk benda peka panas, namun sisa gas harus dikeluarkan karena beracun.

```visual
{"id": "metode", "jenis": "banding", "judul": "Metode sterilisasi", "baris": ["Cocok untuk", "Kelemahan"], "panel": [{"judul": "Panas basah", "nilai": ["larutan air, karet", "bahan peka panas"], "nada": "good"}, {"judul": "Panas kering", "nilai": ["kaca, minyak, serbuk", "suhu tinggi"], "nada": "warn"}, {"judul": "Filtrasi", "nilai": ["larutan peka panas", "tak membunuh, hanya menyaring"], "nada": "info"}, {"judul": "Radiasi", "nilai": ["alat sekali pakai", "dapat merusak bahan"], "nada": "info"}]}
```

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Algoritma: memilih metode", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Tahan panas lembap?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Autoklaf", "alasan": "Metode pilihan utama bila produk tahan.", "nada": "good"}, "c": {"tanya": "Berupa larutan dapat disaring?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Filtrasi lalu isi aseptik", "alasan": "Filter 0,22 um dan uji integritas.", "nada": "warn"}, "e": {"tanya": "Tahan panas kering?", "opsi": [{"t": "Ya", "ke": "f"}, {"t": "Tidak", "ke": "g"}]}, "f": {"hasil": "Panas kering", "alasan": "Untuk minyak, serbuk, kaca.", "nada": "info"}, "g": {"hasil": "Radiasi atau proses aseptik penuh", "alasan": "Sesuai bahan.", "nada": "info"}}}
```

Filtrasi steril dilakukan sedekat mungkin dengan titik pengisian, agar jalur setelah filter pendek. Bahan filter dipilih menurut pelarut dan zat: sebagian zat terserap ke membran, sebagian pelarut merusaknya. Volume awal dapat dibuang bila adsorpsi diperhatikan. Ukuran pori nominal tidak berarti semua mikroba tertahan; mikroba yang sangat kecil dapat lolos, sehingga bioburden sebelum saring tetap dibatasi.

Radiasi gamma menembus kemasan sehingga alat dapat disterilkan setelah dikemas. Dosisnya ditetapkan lewat validasi. Sebagian polimer menjadi rapuh atau berubah warna, dan sebagian zat obat terurai, sehingga uji kompatibilitas wajib. Gas etilen oksida membutuhkan kelembapan, suhu, konsentrasi, dan waktu yang terkendali, disusul aerasi panjang untuk mengurangi residu.

## Teknik aseptis

**Proses aseptik** menjaga bahan yang sudah steril agar tidak tercemar ketika digabung dan diisi ke wadah steril, tanpa sterilisasi akhir. Risikonya lebih tinggi dibanding sterilisasi akhir, sehingga sterilisasi akhir diutamakan bila produk tahan.

```visual
{"id": "aseptik", "jenis": "alur", "judul": "Alur aseptik", "langkah": [{"t": "Persiapan", "d": "alat steril", "nada": "info"}, {"t": "Ganti baju", "d": "gowning", "nada": "warn"}, {"t": "Desinfeksi", "d": "permukaan", "nada": "info"}, {"t": "Kerja di A", "d": "aliran searah", "nada": "good"}, {"t": "Pantau", "d": "mikroba", "nada": "info"}]}
```

Prinsipnya: cuci tangan dan pakai pakaian steril yang menutup kulit dan rambut, desinfeksi permukaan dan wadah, bekerja di dalam zona udara searah, jangan menghalangi aliran udara pada benda kritis, jangan berbicara di atas wadah terbuka, batasi gerak cepat, dan segera tutup wadah. Manusia adalah sumber cemaran terbesar, sehingga jumlah orang dan gerak dibatasi. Uji simulasi media, yaitu mengisi media pertumbuhan seolah produk, menilai apakah proses dan petugas mampu bekerja aseptik.

Di dalam kabinet aliran searah, petugas menempatkan benda kritis di jalur udara bersih pertama, yaitu udara yang baru keluar dari filter, tanpa ada benda atau tangan yang lebih dulu dilewati. Aliran horizontal dan vertikal mempunyai arah berbeda sehingga posisi tangan diatur sesuai jenis kabinet. Desinfektan dibiarkan kontak selama waktu yang cukup dan bergantian jenisnya sesuai program kebersihan.

Penggunaan isolator atau sistem penghalang tertutup mengurangi kontak manusia dengan zona kritis, sehingga risikonya lebih rendah daripada ruang terbuka. Tetapi sarung tangan isolator harus diperiksa kebocorannya.

Kesalahan aseptik yang sering terjadi tampak sepele: tangan melewati di atas vial terbuka, jarum menyentuh permukaan yang tidak steril, port tidak didesinfeksi, sarung tangan tidak diganti setelah menyentuh benda luar, atau petugas menggaruk wajah di balik masker. Pelatihan berulang dan pengamatan langsung membantu membentuk kebiasaan. Uji simulasi media dilakukan secara berkala dengan mengisi media pertumbuhan mengikuti seluruh gerakan proses, termasuk gangguan yang lazim terjadi, kemudian diinkubasi. Pertumbuhan pada satu saja wadah memerlukan penyelidikan.

Batas pakai sediaan racikan steril bergantung pada tingkat risiko dan kondisi pembuatan. Sediaan yang dicampur dari beberapa komponen dengan banyak manipulasi memiliki risiko lebih tinggi dibanding pencampuran satu vial ke satu kantong. Penyimpanan dingin memperpanjang waktu aman, tetapi tidak menghapus kemungkinan cemaran yang sudah terjadi saat pencampuran.

## Ruang bersih

Ruang bersih dikendalikan untuk partikel dan mikroba. Dalam pedoman pembuatan steril dikenal **kelas A, B, C, dan D** dari yang paling ketat.

```visual
{"id": "ruang_vis", "jenis": "skema", "judul": "Zona ruang bersih", "panel": [{"judul": "A", "svg": "<svg viewBox=\"0 0 360 192\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Ruang kelas D, latar paling luar.\"><rect x=\"20\" y=\"20\" width=\"320\" height=\"140\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kelas C.\"><rect x=\"70\" y=\"40\" width=\"220\" height=\"100\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kelas B, latar zona kritis.\"><rect x=\"120\" y=\"55\" width=\"120\" height=\"70\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kelas A, zona kritis aliran searah.\"><rect x=\"150\" y=\"68\" width=\"60\" height=\"42\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"180.0\" font-size=\"13\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">zona kritis A</text></svg>", "tab": "A", "nada": "bad", "butir": ["Kritis"]}, {"judul": "B", "svg": "<svg viewBox=\"0 0 360 192\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Ruang kelas D, latar paling luar.\"><rect x=\"20\" y=\"20\" width=\"320\" height=\"140\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kelas C.\"><rect x=\"70\" y=\"40\" width=\"220\" height=\"100\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kelas B, latar zona kritis.\"><rect x=\"120\" y=\"55\" width=\"120\" height=\"70\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kelas A, zona kritis aliran searah.\"><rect x=\"150\" y=\"68\" width=\"60\" height=\"42\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"180.0\" font-size=\"13\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">latar B</text></svg>", "tab": "B", "nada": "warn", "butir": ["Latar"]}, {"judul": "C-D", "svg": "<svg viewBox=\"0 0 360 192\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Ruang kelas D, latar paling luar.\"><rect x=\"20\" y=\"20\" width=\"320\" height=\"140\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kelas C.\"><rect x=\"70\" y=\"40\" width=\"220\" height=\"100\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kelas B, latar zona kritis.\"><rect x=\"120\" y=\"55\" width=\"120\" height=\"70\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kelas A, zona kritis aliran searah.\"><rect x=\"150\" y=\"68\" width=\"60\" height=\"42\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"180.0\" font-size=\"13\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pendukung C dan D</text></svg>", "tab": "C/D", "nada": "good", "butir": ["Pendukung"]}]}
```

```visual
{"id": "kelas", "jenis": "banding", "judul": "Kelas kebersihan", "baris": ["Fungsi"], "panel": [{"judul": "A", "nilai": ["pengisian, operasi berisiko tinggi"], "nada": "bad"}, {"judul": "B", "nilai": ["latar A pada aseptik"], "nada": "warn"}, {"judul": "C", "nilai": ["pembuatan larutan"], "nada": "info"}, {"judul": "D", "nilai": ["tahap kurang kritis"], "nada": "good"}]}
```

```visual
{"id": "aliran", "jenis": "banding", "judul": "Aliran udara", "baris": ["Ciri"], "panel": [{"judul": "Searah (laminar)", "nilai": ["menyapu partikel"], "nada": "good"}, {"judul": "Turbulen", "nilai": ["mengencerkan"], "nada": "info"}]}
```

Udara disaring lewat filter **HEPA** dan diberi tekanan lebih tinggi di area bersih agar udara kotor tidak masuk. Ruang antara atau airlock dengan pintu saling kunci memisahkan kelas. Pemantauan meliputi penghitung partikel, cawan pengendapan, pengambilan udara aktif, cetakan sarung tangan, serta suhu, kelembapan, dan beda tekanan.

```visual
{"id": "kontam", "jenis": "pohon", "judul": "Algoritma: hasil pemantauan melebihi batas", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Zona kritis?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Tahan bets dan selidiki", "alasan": "Identifikasi mikroba dan jejak penyebab.", "nada": "bad"}, "c": {"tanya": "Berulang?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Tindakan perbaikan menyeluruh", "alasan": "Tinjau kebersihan dan prosedur.", "nada": "warn"}, "e": {"hasil": "Catat dan pantau", "alasan": "Perbaikan segera.", "nada": "info"}}}
```

```visual
{"id": "pasangan", "jenis": "pasangan", "judul": "Pasangkan", "pasangan": [{"a": "121 C 15 menit", "b": "panas basah"}, {"a": "250 C", "b": "depirogenasi"}, {"a": "0,22 um", "b": "filtrasi"}, {"a": "Kelas A", "b": "zona kritis"}, {"a": "SAL 10^-6", "b": "jaminan sterilitas"}]}
```

> [!klinis] Kembali ke kasus rumah sakit
> Protein peka panas disterilkan dengan filtrasi lalu diisi aseptik. Vial kaca memakai panas kering suhu tinggi untuk depirogenasi. Karet tahan uap masuk autoklaf. Koloni di zona kritis berarti bets ditahan dan diselidiki.

> [!warning] Filter bukan pembunuh
> Hasil filtrasi harus tetap aseptik sampai tertutup.

> [!tip] F0
> Acuan 121 °C, z = 10 °C: tiap turun 10 °C, waktu setara dibagi sepuluh.

Pemantauan lingkungan bukan sekadar mengisi formulir. Data dikumpulkan menurut titik dan waktu, lalu dicari kecenderungannya. Titik yang perlahan naik lebih berarti daripada satu temuan tunggal, karena menunjukkan perubahan pada sistem udara, pembersihan, atau kebiasaan petugas. Bila hasil melewati batas tindakan, bets terkait ditinjau dan mikroba diidentifikasi agar sumbernya dapat dilacak.

Kualifikasi ruang bersih diulang berkala dan setelah perbaikan besar. Beda tekanan diperiksa setiap hari. Pakaian kerja dicuci dan disterilkan dengan cara tertentu, dan petugas yang sakit kulit atau infeksi saluran napas tidak ditugaskan di area aseptik.

Satu hal yang sering terlupa: sterilitas adalah sifat yang harus dipertahankan sampai pemakaian. Kemasan robek, segel longgar, tutup karet yang ditusuk berkali-kali, atau penyimpanan lembap dapat mengembalikan mikroba ke sediaan yang tadinya steril. Karena itu pemeriksaan kemasan sebelum dipakai merupakan bagian dari mutu, sama pentingnya dengan proses di pabrik. Setiap tenaga kesehatan yang membuka kemasan ikut memegang tanggung jawab ini.

## Sudut Dokter

Dokter yang memasang akses atau menyuntik obat menerapkan teknik aseptik: kebersihan tangan, desinfeksi kulit dan port, tidak menyentuh bagian kritis, serta tidak memakai wadah yang rusak atau keruh. Infeksi terkait alat sering berasal dari kelalaian kecil yang berulang.

Dokumentasi menjadi bukti mutu. Setiap bets sterilisasi mencatat alat, muatan, siklus, suhu, tekanan, waktu, hasil indikator, nama petugas, dan keputusan. Penyimpangan sekecil apa pun dicatat dan dinilai. Bila ada keraguan, lebih aman menahan bets dan menyelidiki daripada meluluskan dan menghadapi kejadian pada pasien.

Untuk pelayanan di apotek atau rumah sakit, peralatan sederhana seperti kabinet aliran searah dirawat dan diuji berkala: kecepatan udara, keutuhan filter, serta kebersihan permukaan kerja. Alat yang tidak terawat dapat memberi rasa aman palsu dan menjadi sumber cemaran.

## Sudut Apoteker

Apoteker memilih metode sterilisasi yang sesuai bahan, menilai validasi siklus, mengawasi indikator dan pemantauan lingkungan, melatih petugas aseptik, dan memutuskan pelulusan atau penahanan bets berdasarkan catatan proses. Pada pencampuran steril di rumah sakit, apoteker menetapkan batas pakai dan label yang jelas.

Obat kemoterapi yang diracik aseptik memerlukan perlindungan ganda: melindungi produk dari cemaran dan melindungi petugas dari paparan obat. Kabinet yang dipakai berbeda dari kabinet aliran searah biasa. Ruang dengan tekanan negatif tertentu dipakai agar uap dan percikan tidak keluar. Ini contoh bahwa arah tekanan udara mengikuti tujuan: positif untuk melindungi produk, negatif untuk menahan bahaya.

Di ruang rawat, sisa vial dosis tunggal tidak dipakai ulang untuk pasien lain karena tidak mengandung pengawet. Vial dosis ganda diberi tanggal saat dibuka dan dibuang menurut batas yang ditetapkan.

## Pola kasus high-yield {highyield}

- Tahan panas lembap: autoklaf.
- Peka panas, larutan: filtrasi 0,22 um.
- Kaca dan depirogenasi: panas kering tinggi.
- Sisa gas beracun: etilen oksida.
- Zona pengisian aseptik: kelas A.
- Uji kemampuan aseptik: simulasi media.

## Flashcard {kartu}

- [sterilitas dan SAL] Apa arti steril pada suatu sediaan? :: Bebas mikroba hidup
- [sterilitas dan SAL] Berapa SAL lazim untuk sterilisasi akhir? :: Sepuluh pangkat minus enam
- [sterilitas dan SAL] Apa nama waktu penurunan satu log? :: Nilai D
- [sterilitas dan SAL] Apa nama beban mikroba sebelum sterilisasi? :: Bioburden
- [sterilitas dan SAL] Apa acuan suhu pada nilai F0? :: Suhu 121 derajat
- [panas basah] Alat apa memakai uap bertekanan jenuh? :: Autoklaf
- [panas basah] Berapa kondisi klasik autoklaf standar? :: 121 derajat 15 menit
- [panas basah] Apa yang harus dibuang dari ruang autoklaf? :: Kantung udara
- [panas basah] Sebutkan spora indikator untuk panas basah! :: Geobacillus stearothermophilus
- [panas basah] Apa yang merusak protein mikroba pada uap? :: Panas laten uap
- [panas kering] Apa cara membunuh pada panas kering? :: Oksidasi
- [panas kering] Proses apa menghancurkan endotoksin kaca? :: Depirogenasi
- [panas kering] Berapa suhu depirogenasi yang lazim dikutip? :: Sekitar 250 derajat
- [panas kering] Sebutkan bahan cocok panas kering selain kaca! :: Minyak dan serbuk
- [panas kering] Panas kering dibanding uap memerlukan apa? :: Suhu lebih tinggi
- [filtrasi dan radiasi] Berapa ukuran pori filter sterilisasi? :: 0,22 mikrometer
- [filtrasi dan radiasi] Apa uji untuk integritas filter membran? :: Uji gelembung
- [filtrasi dan radiasi] Apa sinar pengion untuk alat sekali pakai? :: Sinar gamma
- [filtrasi dan radiasi] Apa gas sterilan untuk benda peka panas? :: Etilen oksida
- [filtrasi dan radiasi] Mengapa ultraviolet hanya untuk permukaan? :: Daya tembus rendah
- [teknik aseptis] Apa sumber cemaran terbesar proses aseptik? :: Manusia petugas
- [teknik aseptis] Uji apa menilai kemampuan proses aseptik? :: Simulasi media
- [teknik aseptis] Apa dihindari di atas wadah terbuka? :: Berbicara dan menyentuh
- [teknik aseptis] Mana yang diutamakan bila produk tahan? :: Sterilisasi akhir
- [teknik aseptis] Apa dilakukan pada permukaan sebelum bekerja? :: Desinfeksi
- [ruang bersih] Kelas mana untuk pengisian zona kritis? :: Kelas A
- [ruang bersih] Apa filter udara ruang bersih yang lazim? :: Filter HEPA
- [ruang bersih] Apa nama ruang antara berpintu saling kunci? :: Ruang airlock
- [ruang bersih] Bagaimana tekanan udara di area bersih? :: Lebih tinggi
- [ruang bersih] Sebutkan contoh pemantauan mikroba udara! :: Cawan pengendapan
- [sterilitas dan SAL] Apa yang menjamin mutu selain uji? :: Proses tervalidasi
- [panas basah] Apa indikator yang menunjukkan kematian spora? :: Indikator biologi
- [panas kering] Autoklaf menghancurkan endotoksin atau tidak? :: Umumnya tidak
- [filtrasi dan radiasi] Filtrasi membunuh mikroba atau menyingkirkan? :: Menyingkirkan saja
- [ruang bersih] Kelas apa menjadi latar kelas A? :: Kelas B
- [teknik aseptis] Aliran udara apa dipakai di zona kritis? :: Aliran searah
- [sterilitas dan SAL] Sebutkan sediaan yang wajib steril! :: Suntikan dan mata
- [filtrasi dan radiasi] Apa yang dibersihkan sisanya setelah gas? :: Residu etilen oksida
- [ruang bersih] Sebutkan empat kelas ruang bersih! :: A, B, C, D
- [teknik aseptis] Kapan wadah ditutup setelah diisi? :: Segera mungkin
