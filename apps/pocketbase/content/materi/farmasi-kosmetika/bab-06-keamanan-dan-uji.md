<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Membedakan iritasi, alergi, dan fotoreaksi.
- Menjelaskan alur kosmetovigilans.
- Menerangkan uji kulit, stabilitas, dan mikrobiologi.
- Menyebut parameter mutu dan cemaran.
- Mengenali bahan berbahaya dan produk ilegal.

## Kasus pembuka

Seorang perempuan memakai krim pemutih tanpa label yang dibeli daring. Dalam dua minggu kulitnya sangat cerah, lalu muncul jerawat, pembuluh darah halus, dan rasa perih ketika berhenti. Temannya mengeluh gatal dua hari setelah berganti pelembap. Keduanya bertanya apa yang salah.

Kedua keluhan tampak serupa karena sama-sama terjadi di kulit, tetapi mekanismenya berbeda jauh. Yang pertama melibatkan dugaan bahan obat kuat yang disembunyikan di dalam kosmetik, dengan dampak yang baru terlihat ketika dihentikan. Yang kedua adalah reaksi sistem imun terhadap salah satu komponen produk. Membedakan keduanya menentukan apa yang harus dilakukan, siapa yang perlu diberi tahu, dan bagaimana mencegah kejadian berulang.

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Isi bab", "akar": {"t": "Keamanan dan uji", "d": "dari bahan sampai pasar", "anak": [{"t": "Efek", "d": "keluhan", "anak": [{"t": "Lapor"}, {"t": "Nilai"}]}, {"t": "Kulit", "d": "uji", "anak": [{"t": "Iritasi"}, {"t": "Alergi"}]}, {"t": "Awet", "d": "stabil", "anak": [{"t": "Fisik"}, {"t": "Mikroba"}]}, {"t": "Mutu", "d": "uji", "anak": [{"t": "pH"}, {"t": "Logam"}]}, {"t": "Bahaya", "d": "bahan", "anak": [{"t": "Dilarang"}, {"t": "Cemaran"}]}]}}
```

Keamanan kosmetik tidak berhenti pada saat produk diluncurkan. Ia dimulai dari pemilihan bahan, diuji sebelum beredar, dipantau sesudah dipakai, dan ditindak bila masalah muncul.

Bab ini menutup mata kuliah dengan menyatukan hal-hal yang sudah dipelajari. Pengetahuan tentang struktur kulit, emulsi, pengawet, penyaring ultraviolet, pewarna, dan bahan aktif kini dipakai untuk menjawab pertanyaan yang lebih besar: bagaimana memastikan sebuah produk aman dan bermutu, serta apa yang dilakukan ketika ternyata tidak demikian. Pertanyaan ini menjadi tanggung jawab bersama produsen, pengawas, tenaga kesehatan, dan pengguna.

Cara berpikir yang dipakai ialah menimbang bahaya dan paparan. Bahan yang sangat berbahaya tetapi tidak pernah menyentuh tubuh memiliki risiko kecil, sedangkan bahan yang tampak ringan tetapi dipakai setiap hari di seluruh tubuh perlu dinilai lebih cermat. Penilaian keamanan menghitung berapa banyak yang dipakai, berapa sering, di mana, berapa lama menempel, dan siapa penggunanya, termasuk bayi, ibu hamil, serta orang dengan kulit meradang yang lebih rentan.

Keamanan juga menyangkut cara informasi disampaikan. Label memuat daftar bahan, cara pakai, peringatan, nomor bets, dan identitas penanggung jawab. Klaim tidak boleh menyesatkan atau menjanjikan penyembuhan. Pengguna yang membaca label dapat menghindari bahan pemicu alerginya, memahami batas pemakaian, dan tahu siapa yang harus dihubungi bila terjadi keluhan.

Ada tiga pertanyaan yang akan terus kembali sepanjang bab: apa bahayanya, seberapa besar paparannya, dan bagaimana kita tahu jawabannya. Pertanyaan pertama dijawab dengan pengetahuan tentang bahan, pertanyaan kedua dengan cara pakai dan populasi pengguna, dan pertanyaan ketiga dengan pengujian yang dirancang baik serta laporan dari lapangan. Tanpa jawaban yang ketiga, dua yang pertama hanyalah dugaan.

## Efek samping dan kosmetovigilans

```visual
{"id": "efek", "jenis": "banding", "judul": "Jenis reaksi", "baris": ["Ciri"], "panel": [{"judul": "Iritasi", "nilai": ["langsung, bergantung dosis"], "nada": "warn"}, {"judul": "Alergi", "nilai": ["lambat, perlu sensitisasi"], "nada": "bad"}, {"judul": "Fotoreaksi", "nilai": ["butuh cahaya"], "nada": "info"}, {"judul": "Komedo", "nilai": ["sumbatan pori"], "nada": "info"}]}
```

**Kosmetovigilans** adalah kegiatan mengumpulkan, menilai, dan menindaklanjuti laporan efek yang tidak diinginkan akibat kosmetik.

```visual
{"id": "lapor", "jenis": "alur", "judul": "Alur laporan efek", "langkah": [{"t": "Keluhan", "d": "catat rinci", "nada": "info"}, {"t": "Nilai hubungan", "d": "waktu dan lokasi", "nada": "warn"}, {"t": "Lapor", "d": "produsen dan otoritas", "nada": "good"}, {"t": "Tindak", "d": "tarik bila perlu", "nada": "bad"}]}
```

```visual
{"id": "kausal", "jenis": "pohon", "judul": "Algoritma: menilai hubungan", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Keluhan muncul setelah pemakaian?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"tanya": "Membaik setelah dihentikan?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "c": {"hasil": "Cari penyebab lain", "alasan": "Hubungan kecil.", "nada": "info"}, "d": {"hasil": "Hubungan mungkin", "alasan": "Catat dan lapor.", "nada": "warn"}, "e": {"hasil": "Perlu evaluasi", "alasan": "Rujuk bila berat.", "nada": "bad"}}}
```

```visual
{"id": "jalur", "jenis": "banding", "judul": "Penanggung jawab", "baris": ["Tugas"], "panel": [{"judul": "Produsen", "nilai": ["keamanan dan data"], "nada": "good"}, {"judul": "Otoritas", "nilai": ["pengawasan"], "nada": "info"}, {"judul": "Tenaga kesehatan", "nilai": ["kenali dan lapor"], "nada": "warn"}, {"judul": "Konsumen", "nilai": ["baca label, lapor"], "nada": "good"}]}
```

Efek yang tidak diinginkan sangat beragam, mulai dari rasa perih sesaat, kemerahan, gatal, jerawat, perubahan warna kulit, sampai reaksi berat berupa pembengkakan atau lepuh. Sebagian besar ringan dan hilang setelah produk dihentikan, tetapi beberapa meninggalkan bekas lama atau membahayakan organ dalam, terutama bila bahan terlarang terlibat.

Laporan yang baik mencatat siapa pemakainya secara terbatas sesuai kebutuhan, produk dan nomor betsnya, cara dan frekuensi pakai, kapan gejala muncul, apa yang dirasakan, apakah membaik setelah dihentikan, serta produk lain dan obat yang dipakai bersamaan. Data pribadi dijaga dan hanya dikumpulkan seperlunya. Satu laporan jarang membuktikan sebab, tetapi kumpulan laporan dapat memunculkan sinyal, misalnya banyak keluhan pada bets tertentu.

Penilaian hubungan memakai petunjuk seperti urutan waktu yang masuk akal, perbaikan saat dihentikan, kekambuhan bila dipakai lagi yang sebaiknya tidak sengaja dicoba pada reaksi berat, serta tidak adanya penjelasan lain. Produsen wajib menyimpan data keamanan dan menindaklanjuti keluhan, sedangkan otoritas dapat memeriksa, memperingatkan, atau menarik produk dari peredaran.

Jenis reaksi yang mirip dapat memiliki sebab berbeda. Perih saat dioles pada kulit yang pecah belum tentu alergi, sedangkan gatal disertai bintik yang menyebar di luar area olesan lebih mencurigakan untuk alergi. Jerawat yang muncul setelah berganti produk dapat disebabkan bahan yang menyumbat pori. Ada pula keluhan yang hanya muncul bila kulit terkena matahari setelah pemakaian bahan tertentu. Karena itu pertanyaan tentang waktu, lokasi, dan paparan cahaya sangat membantu.

Kosmetovigilans yang baik bergantung pada budaya melapor. Banyak orang tidak melapor karena menganggap keluhan sepele, malu, atau tidak tahu caranya. Tenaga kesehatan dapat memudahkan dengan menanyakan produk yang dipakai saat menemukan masalah kulit dan menjelaskan bahwa laporan membantu melindungi orang lain, bukan untuk menyalahkan pelapor. Menutup masukan ini berarti menutup mata terhadap bahaya yang baru muncul.

Tingkat keparahan menentukan respons. Keluhan ringan cukup dihentikan, dipantau, dan dicatat. Keluhan sedang, misalnya ruam luas atau tidak membaik dalam beberapa hari, perlu diperiksa. Keluhan berat seperti bengkak wajah, sulit bernapas, lepuh luas, atau cedera mata adalah keadaan yang memerlukan pertolongan segera. Informasi tingkat keparahan juga dicantumkan dalam laporan agar prioritas penanganan jelas.

## Uji iritasi dan sensitisasi

```visual
{"id": "kulit", "jenis": "skema", "judul": "Iritasi dibanding alergi", "panel": [{"judul": "Iritasi", "svg": "<svg viewBox=\"0 0 360 137\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"bahan kena kulit\"><rect x=\"40\" y=\"15\" width=\"280\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"34.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bahan kena kulit</text></g><g data-tip=\"sawar rusak\"><rect x=\"40\" y=\"49\" width=\"280\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"68.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">sawar rusak</text></g><g data-tip=\"perih, merah\"><rect x=\"40\" y=\"83\" width=\"280\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"102.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">perih, merah</text></g><text x=\"180\" y=\"127.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tanpa sensitisasi</text></svg>", "tab": "Iritasi", "nada": "warn", "butir": ["Dosis penting"]}, {"judul": "Alergi", "svg": "<svg viewBox=\"0 0 360 137\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"paparan pertama: peka\"><rect x=\"40\" y=\"15\" width=\"280\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"34.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">paparan pertama: peka</text></g><g data-tip=\"paparan ulang: imun bereaksi\"><rect x=\"40\" y=\"49\" width=\"280\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"68.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">paparan ulang: imun bereaksi</text></g><g data-tip=\"gatal, muncul 1-3 hari\"><rect x=\"40\" y=\"83\" width=\"280\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"102.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">gatal, muncul 1-3 hari</text></g><text x=\"180\" y=\"127.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">perlu sensitisasi</text></svg>", "tab": "Alergi", "nada": "bad", "butir": ["Sedikit bisa cukup"]}]}
```

```visual
{"id": "uji", "jenis": "banding", "judul": "Uji pada kulit", "baris": ["Tujuan"], "panel": [{"judul": "Uji iritasi", "nilai": ["reaksi setelah paparan"], "nada": "warn"}, {"judul": "Uji sensitisasi", "nilai": ["induksi lalu tantangan"], "nada": "bad"}, {"judul": "Patch test", "nilai": ["cari alergen"], "nada": "info"}, {"judul": "Uji pemakaian", "nilai": ["kondisi nyata"], "nada": "good"}]}
```

```visual
{"id": "tempel", "jenis": "tahap", "judul": "Uji tempel klinis", "tahap": [{"label": "1", "judul": "Tempel", "nada": "info", "butir": ["di punggung"]}, {"label": "2", "judul": "Lepas", "nada": "warn", "butir": ["48 jam"]}, {"label": "3", "judul": "Baca", "nada": "good", "butir": ["48 dan 72-96 jam"]}, {"label": "4", "judul": "Nilai", "nada": "good", "butir": ["relevansi"]}]}
```

```visual
{"id": "skor", "jenis": "kalkulator", "judul": "Indeks iritasi sederhana", "input": [{"k": "e", "l": "Jumlah skor eritema", "v": 6, "u": ""}, {"k": "o", "l": "Jumlah skor edema", "v": 4, "u": ""}, {"k": "n", "l": "Jumlah subjek", "v": 20, "u": ""}], "langkah": [], "hasil": {"l": "Indeks", "f": "(e+o)/n", "u": "", "catatan": "Rata-rata skor per subjek."}, "contoh": [{"nama": "skor tinggi", "nilai": {"e": 20, "o": 10}}]}
```

Iritasi terjadi ketika bahan merusak sawar atau sel kulit secara langsung. Ia tidak memerlukan paparan sebelumnya, bergantung pada kadar dan lama kontak, dan dapat dialami siapa saja. Alergi kontak memerlukan sensitisasi terlebih dahulu; setelah peka, jumlah kecil pun dapat memicu reaksi yang muncul terlambat, sering satu sampai tiga hari.

Uji iritasi menilai eritema dan edema sesudah paparan menurut skala baku. Uji sensitisasi memakai tahap induksi berulang lalu tantangan setelah jeda. Uji tempel klinis mencari alergen pada orang yang sudah bergejala, dengan bahan dipasang di punggung, dilepas sekitar dua hari, dan dibaca beberapa kali. Reaksi iritasi dapat menyerupai alergi sehingga pembacaan dilakukan oleh orang terlatih.

Semua pengujian pada manusia memerlukan persetujuan yang dipahami, pertimbangan etik, dan penghentian bila reaksi berat. Metode pengganti di luar tubuh, misalnya memakai model jaringan, semakin banyak digunakan untuk menyaring bahan sebelum uji pada manusia dan mengurangi penggunaan hewan.

Uji pemakaian pada kondisi nyata melengkapi uji laboratorium karena memperlihatkan bagaimana produk berperilaku pada kulit beragam, iklim setempat, dan kebiasaan pemakaian sehari-hari.

Hasil uji selalu dibaca bersama konteksnya. Lolos uji iritasi pada sekelompok relawan tidak menjamin seluruh pemakai bebas keluhan, karena kepekaan individu berbeda dan jumlah subjek terbatas. Itulah sebabnya pemantauan sesudah beredar tetap diperlukan: reaksi yang jarang baru tampak setelah produk dipakai oleh sangat banyak orang dalam waktu lama.

Selain uji pada kulit, keamanan bahan dinilai dari data toksikologi, penyerapan lewat kulit, dan margin antara paparan yang diperkirakan dengan kadar yang tidak menimbulkan efek. Margin yang besar memberi kepercayaan, margin sempit menuntut pembatasan kadar atau pelarangan pemakaian pada kelompok tertentu.

Penjelasan mengenai skor sangat berguna. Eritema adalah kemerahan dan edema adalah pembengkakan; keduanya diberi nilai menurut derajat, lalu dirata-ratakan di antara subjek. Angka rata-rata memberi gambaran kasar potensi iritasi, tetapi satu subjek dengan reaksi berat tetap penting walaupun rata-ratanya kecil. Membaca data berarti melihat sebaran, bukan hanya rata-rata.

## Stabilitas dan mikrobiologi

```visual
{"id": "stabil", "jenis": "banding", "judul": "Uji stabilitas", "baris": ["Kondisi"], "panel": [{"judul": "Dipercepat", "nilai": ["suhu tinggi"], "nada": "warn"}, {"judul": "Jangka panjang", "nilai": ["suhu simpan"], "nada": "good"}, {"judul": "Siklus suhu", "nilai": ["panas dingin"], "nada": "info"}, {"judul": "Cahaya", "nilai": ["paparan sinar"], "nada": "info"}]}
```

```visual
{"id": "mikroba", "jenis": "pohon", "judul": "Algoritma: uji pengawet", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Sediaan mengandung air?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"tanya": "Lolos uji tantang?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "c": {"hasil": "Risiko mikroba rendah", "alasan": "Tetap uji cemaran.", "nada": "info"}, "d": {"hasil": "Sistem pengawet memadai", "alasan": "Pantau bets.", "nada": "good"}, "e": {"hasil": "Perbaiki formula atau kemasan", "alasan": "Uji ulang.", "nada": "bad"}}}
```

```visual
{"id": "log", "jenis": "kalkulator", "judul": "Reduksi log pada uji tantang", "input": [{"k": "a", "l": "Koloni awal (juta/g)", "v": 1, "u": ""}, {"k": "b", "l": "Koloni akhir (ribu/g)", "v": 1, "u": ""}], "langkah": [], "hasil": {"l": "Perbandingan", "f": "a*1000/b", "u": "kali", "catatan": "1000 kali sama dengan 3 log."}, "contoh": [{"nama": "akhir 10", "nilai": {"b": 10}}]}
```

Stabilitas memastikan produk tetap aman, berfungsi, dan menarik sepanjang masa simpan. Perubahan yang dipantau mencakup pemisahan fase, perubahan warna dan bau, pH, kekentalan, kadar bahan aktif, serta mutu mikroba. Uji dipercepat memakai suhu lebih tinggi untuk memberi gambaran awal, tetapi hasilnya tidak selalu dapat diterjemahkan langsung sehingga uji jangka panjang tetap diperlukan.

Siklus panas dingin menguji ketahanan emulsi terhadap perubahan suhu yang dapat terjadi saat pengiriman. Uji cahaya penting untuk bahan peka sinar. Kemasan diuji bersama isinya karena dapat menyerap bahan, melepaskan zat, atau gagal menahan udara.

Uji mikrobiologi memeriksa jumlah mikroba dan tidak adanya patogen tertentu. Uji tantang memasukkan mikroba secara sengaja ke dalam produk lalu memantau penurunannya pada waktu tertentu untuk menilai apakah sistem pengawet memadai. Pengawet tidak boleh dipakai untuk menutupi proses produksi yang tidak bersih.

```visual
{"id": "emulsi", "jenis": "skema", "judul": "Emulsi stabil dan rusak", "panel": [{"judul": "Stabil", "svg": "<svg viewBox=\"0 0 360 103\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"tetes kecil merata\"><rect x=\"40\" y=\"15\" width=\"280\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"34.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tetes kecil merata</text></g><g data-tip=\"lapisan pengemulsi utuh\"><rect x=\"40\" y=\"49\" width=\"280\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"68.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lapisan pengemulsi utuh</text></g><text x=\"180\" y=\"93.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tampak homogen</text></svg>", "tab": "Stabil", "nada": "good", "butir": ["Sesuai spesifikasi"]}, {"judul": "Rusak", "svg": "<svg viewBox=\"0 0 360 103\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"tetes bergabung\"><rect x=\"40\" y=\"15\" width=\"280\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"34.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tetes bergabung</text></g><g data-tip=\"fase memisah\"><rect x=\"40\" y=\"49\" width=\"280\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"68.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">fase memisah</text></g><text x=\"180\" y=\"93.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ditolak</text></svg>", "tab": "Rusak", "nada": "bad", "butir": ["Selidiki sebab"]}]}
```

Masa simpan pada kemasan adalah hasil kesimpulan dari data stabilitas. Setelah dibuka, umur produk dapat lebih pendek karena paparan udara, air, dan tangan. Simbol masa pakai setelah dibuka membantu pengguna memperkirakannya, tetapi perubahan nyata pada bau, warna, atau tekstur tetap menjadi alasan untuk berhenti memakai.

Pertumbuhan mikroba tidak selalu terlihat. Produk bisa tampak normal namun mengandung bakteri yang berbahaya bila masuk ke kulit luka atau mata. Karena itu pengujian tidak bisa digantikan oleh pengamatan mata saja.

Dalam uji tantang, produk diberi mikroba uji dari beberapa kelompok, termasuk bakteri, ragi, dan kapang, kemudian jumlahnya dihitung pada hari tertentu. Penurunan dinyatakan dalam logaritma: satu log berarti berkurang sepuluh kali, tiga log berarti seribu kali. Kriteria keberhasilan mengikuti metode yang dipakai. Produk yang gagal biasanya diperbaiki dengan mengubah sistem pengawet, pH, kemasan, atau kombinasi ketiganya, lalu diuji ulang.

Emulsi yang rusak dapat memperlihatkan creaming, penggumpalan, atau pemisahan penuh. Mengenali tahap awal membantu memperbaiki formula sebelum produk sampai ke pengguna.

## Pengujian mutu

```visual
{"id": "mutu", "jenis": "banding", "judul": "Parameter mutu", "baris": ["Contoh"], "panel": [{"judul": "Organoleptik", "nilai": ["warna, bau, tekstur"], "nada": "good"}, {"judul": "Fisik", "nilai": ["pH, viskositas"], "nada": "info"}, {"judul": "Kimia", "nilai": ["kadar zat aktif"], "nada": "warn"}, {"judul": "Cemaran", "nilai": ["logam, mikroba"], "nada": "bad"}]}
```

```visual
{"id": "persen", "jenis": "kalkulator", "judul": "Persen dari batas cemaran", "input": [{"k": "h", "l": "Hasil", "v": 3, "u": "ppm"}, {"k": "b", "l": "Batas berlaku", "v": 5, "u": "ppm"}], "langkah": [], "hasil": {"l": "Persen", "f": "h/b*100", "u": "%", "catatan": "Di bawah 100 memenuhi."}, "contoh": [{"nama": "hasil 7", "nilai": {"h": 7}}]}
```

Pengujian mutu rutin membandingkan tiap bets dengan spesifikasi. Pemeriksaan bahan baku dilakukan sebelum dipakai, pengawasan selama proses menangkap penyimpangan lebih awal, dan produk jadi diperiksa sebelum dilepas. Sampel pertinggal disimpan agar bisa diperiksa bila kelak ada keluhan.

Cemaran logam, mikroba, dan residu tertentu memiliki batas menurut ketentuan. Nilai batas tidak dihafal tanpa sumber, melainkan dirujuk pada peraturan yang berlaku karena dapat berubah. Hasil yang melampaui batas berarti bets ditahan dan penyebabnya diselidiki, bukan diencerkan diam-diam.

Cara produksi yang baik menuntut pencatatan, kebersihan, pelatihan personel, kalibrasi alat, pelacakan bets, dan penanganan keluhan. Mutu dibangun selama proses, bukan hanya diperiksa di akhir.

```visual
{"id": "bets", "jenis": "tahap", "judul": "Alur mutu satu bets", "tahap": [{"label": "1", "judul": "Bahan", "nada": "info", "butir": ["diperiksa"]}, {"label": "2", "judul": "Proses", "nada": "warn", "butir": ["diawasi"]}, {"label": "3", "judul": "Produk jadi", "nada": "good", "butir": ["diuji"]}, {"label": "4", "judul": "Pertinggal", "nada": "info", "butir": ["disimpan"]}]}
```

Metode analisis juga harus tervalidasi agar hasilnya dapat dipercaya: cukup teliti, tepat, spesifik terhadap zat yang diukur, dan mampu mendeteksi pada kadar yang relevan. Alat yang canggih tanpa kalibrasi dan prosedur yang benar tetap dapat memberi angka yang menyesatkan.

Kadar zat aktif diukur untuk memastikan produk memberi jumlah sesuai label sepanjang masa simpan. Penyaring ultraviolet, misalnya, perlu tetap dalam rentang yang diharapkan agar perlindungan tidak turun. pH yang bergeser dapat menandakan reaksi kimia atau pertumbuhan mikroba. Perubahan kecil yang konsisten ke satu arah patut diselidiki sebelum melewati batas.

## Bahan berbahaya

```visual
{"id": "bahan", "jenis": "banding", "judul": "Bahan yang sering disalahgunakan", "baris": ["Risiko"], "panel": [{"judul": "Merkuri", "nilai": ["ginjal, saraf"], "nada": "bad"}, {"judul": "Hidrokuinon tanpa resep", "nilai": ["okronosis, iritasi"], "nada": "warn"}, {"judul": "Kortikosteroid tersembunyi", "nilai": ["atrofi, ketergantungan"], "nada": "bad"}, {"judul": "Pewarna tekstil", "nilai": ["toksik"], "nada": "warn"}]}
```

```visual
{"id": "waspada", "jenis": "pohon", "judul": "Algoritma: krim pemutih mencurigakan", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Ada nomor notifikasi yang cocok?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"tanya": "Hasil terlalu cepat atau ruam?", "opsi": [{"t": "Ya", "ke": "c"}, {"t": "Tidak", "ke": "d"}]}, "c": {"hasil": "Hentikan dan laporkan", "alasan": "Periksa dokter.", "nada": "bad"}, "d": {"hasil": "Pakai sesuai label", "alasan": "Pantau.", "nada": "good"}}}
```

```visual
{"id": "pasang", "jenis": "pasangan", "judul": "Pasangkan", "pasangan": [{"a": "Iritasi", "b": "tanpa sensitisasi"}, {"a": "Alergi", "b": "reaksi lambat imun"}, {"a": "Uji tantang", "b": "efektivitas pengawet"}, {"a": "Merkuri", "b": "kerusakan ginjal"}, {"a": "Siklus suhu", "b": "stabilitas fisik"}]}
```

> [!klinis] Kembali ke kasus
> Krim pertama patut dicurigai mengandung kortikosteroid atau bahan terlarang dan pemakainya perlu diperiksa. Gatal yang muncul setelah dua hari mengarah pada alergi kontak.

> [!warning] Hasil terlalu cepat
> Putih dalam hitungan hari bukan tanda mutu, melainkan alasan untuk curiga.

> [!tip] Simpan kemasan
> Nomor bets dan kemasan asli mempermudah penelusuran.

Beberapa bahan berbahaya masih ditemukan pada produk ilegal. Merkuri dipakai untuk mencerahkan cepat, diserap lewat kulit, dan dapat merusak ginjal serta saraf, bahkan memengaruhi orang di sekitar yang terpapar. Hidrokuinon adalah obat yang penggunaannya memerlukan pengawasan; pemakaian lama dan tak terkendali dapat menimbulkan okronosis, yaitu penggelapan kebiruan yang sukar pulih.

Kortikosteroid yang disembunyikan menekan peradangan sehingga kulit terlihat halus dan cerah, tetapi lama-kelamaan menipiskan kulit, menimbulkan jerawat, pembuluh melebar, dan rebound ketika dihentikan. Asam retinoat adalah obat keras yang tidak boleh dicampur sembarangan ke kosmetik, apalagi untuk perempuan yang hamil atau berencana hamil.

Pewarna tekstil seperti rhodamin B dan metanil yellow tidak boleh ada pada kosmetik. Ciri produk patut dicurigai meliputi tidak ada identitas produsen, tidak ada nomor notifikasi atau nomor yang tidak cocok, klaim hasil instan, warna mencolok, bau logam, dan harga tidak masuk akal. Pembelian daring memerlukan kehati-hatian ekstra.

```visual
{"id": "notif", "jenis": "banding", "judul": "Tanda produk patut dicurigai", "baris": ["Mengapa"], "panel": [{"judul": "Tanpa produsen", "nilai": ["tak bisa ditelusuri"], "nada": "bad"}, {"judul": "Hasil instan", "nilai": ["dugaan bahan keras"], "nada": "warn"}, {"judul": "Warna mencolok", "nilai": ["dugaan pewarna terlarang"], "nada": "warn"}, {"judul": "Harga tak wajar", "nilai": ["mutu diragukan"], "nada": "info"}]}
```

Pengrajin kosmetik kecil sering bertanya apakah cukup membuat lalu menjual. Jawabannya tidak: produk perlu memenuhi persyaratan notifikasi, diproduksi sesuai cara yang baik, memiliki data keamanan, dan diuji mutunya. Menyalin resep dari internet tanpa uji tidak memberi jaminan apa pun, terlebih bila memakai bahan yang dibeli tanpa spesifikasi.

Dampak bahan berbahaya sering tidak berhenti pada pemakai. Merkuri pada krim dapat berpindah ke pakaian, handuk, dan permukaan, lalu mengenai anak atau anggota keluarga lain. Krim yang dicurigai disimpan tertutup, tidak dibuang sembarangan, dan diserahkan sesuai arahan pihak berwenang. Pengguna diyakinkan bahwa melaporkan temuan tidak sama dengan mengakui kesalahan.

## Sudut Dokter

Dokter menilai keluhan, memastikan diagnosis, melakukan atau merujuk uji tempel, dan menangani dampak bahan berbahaya.

Dokter menghentikan paparan, menilai tingkat keparahan, dan menangani kulit yang rusak. Pada dugaan merkuri, pemeriksaan kadar dan fungsi ginjal dapat dipertimbangkan, sedangkan pada dugaan steroid penghentian dilakukan dengan rencana agar rebound tertangani. Pasien diajak membawa semua produk yang dipakai.

Dokter mencatat foto kulit untuk memantau perkembangan, menilai apakah perlu rujukan ke spesialis, dan memberi surat keterangan bila diperlukan untuk pelaporan. Pendekatan empatik penting karena banyak pasien malu mengakui memakai produk yang tidak jelas asalnya.

Dokter juga menilai dampak psikologis. Perubahan warna kulit, bekas jerawat, atau kulit menipis dapat memengaruhi rasa percaya diri, sehingga penjelasan tentang perjalanan pemulihan yang realistis membantu pasien bertahan pada perawatan dan tidak kembali mencari jalan pintas yang sama berbahayanya.

## Sudut Apoteker

Apoteker memeriksa legalitas, mengenali produk mencurigakan, dan melaporkan efek yang tidak diinginkan.

Apoteker memeriksa nomor notifikasi pada sumber resmi, tidak menyarankan produk tanpa identitas, menjelaskan bahwa kemerahan setelah berhenti memakai krim instan bukan tanda krim itu baik, dan membantu pelaporan. Edukasi disampaikan tanpa menyalahkan, karena pengguna biasanya tertipu oleh janji yang terdengar meyakinkan.

Saat melihat pola keluhan berulang pada satu produk, apoteker mengumpulkan data secukupnya, menyarankan penghentian, menyimpan contoh kemasan, dan meneruskan laporan kepada otoritas. Langkah kecil ini dapat melindungi banyak orang lain yang memakai produk yang sama.

Apoteker juga dapat mengingatkan bahwa keterangan alami, herbal, atau tanpa bahan kimia bukan jaminan keamanan, sebab ramuan tumbuhan pun dapat menimbulkan alergi dan fotoreaksi, dan sebagian produk yang mengaku alami ternyata mengandung obat sintetik. Ukuran yang lebih bisa dipercaya ialah identitas jelas, notifikasi yang cocok, daftar bahan lengkap, dan pengawasan.

Sebagai penutup, rangkum keenam bab dalam satu kebiasaan: sebelum menyarankan atau memakai sebuah produk, periksa identitas dan notifikasinya, baca daftar bahan, sesuaikan dengan kondisi kulit dan pemakai, jelaskan cara pakai yang benar, lalu tanyakan hasilnya setelah beberapa waktu. Kebiasaan sederhana itu menyatukan ilmu formulasi dengan pelayanan, dan membantu mengenali masalah sebelum menjadi besar, baik bagi satu orang maupun bagi banyak pengguna lain yang memakai produk sama.

## Pola kasus high-yield {highyield}

- Iritasi langsung; alergi lambat.
- Uji tantang menilai pengawet.
- Stabilitas dipercepat memakai suhu tinggi.
- Merkuri merusak ginjal.
- Kortikosteroid tersembunyi: ketergantungan.
- Laporkan dan simpan kemasan.

## Flashcard {kartu}

- [efek samping dan kosmetovigilans] Apa nama pemantauan efek kosmetik? :: Kosmetovigilans
- [efek samping dan kosmetovigilans] Apa reaksi langsung bergantung dosis? :: Dermatitis iritan
- [efek samping dan kosmetovigilans] Apa reaksi lambat yang butuh sensitisasi? :: Dermatitis alergi
- [efek samping dan kosmetovigilans] Apa reaksi yang memerlukan paparan cahaya? :: Reaksi fotosensitif
- [efek samping dan kosmetovigilans] Apa data penting dalam laporan keluhan? :: Produk dan bets
- [efek samping dan kosmetovigilans] Apa tanda hubungan kuat dengan produk? :: Membaik berhenti
- [efek samping dan kosmetovigilans] Apa nama sumbatan pori oleh produk? :: Komedogenik akne
- [efek samping dan kosmetovigilans] Apa tindakan pertama saat bereaksi? :: Hentikan pemakaian
- [uji iritasi dan sensitisasi] Apa uji pencari alergen penyebab dermatitis? :: Uji tempel
- [uji iritasi dan sensitisasi] Apa lokasi lazim uji tempel klinis? :: Punggung atas
- [uji iritasi dan sensitisasi] Apa waktu patokan pelepasan uji tempel? :: Empat puluh delapan
- [uji iritasi dan sensitisasi] Apa dua tahap uji sensitisasi? :: Induksi tantangan
- [uji iritasi dan sensitisasi] Apa tanda utama kulit yang diskor? :: Eritema edema
- [uji iritasi dan sensitisasi] Apa prinsip uji pada manusia? :: Persetujuan etik
- [uji iritasi dan sensitisasi] Apa reaksi alergi tipe kulit? :: Hipersensitivitas lambat
- [uji iritasi dan sensitisasi] Apa keunggulan uji pemakaian nyata? :: Kondisi asli
- [stabilitas dan mikrobiologi] Apa uji pada suhu dinaikkan? :: Uji dipercepat
- [stabilitas dan mikrobiologi] Apa uji panas dingin bergantian? :: Siklus suhu
- [stabilitas dan mikrobiologi] Apa tanda emulsi tidak stabil? :: Fase memisah
- [stabilitas dan mikrobiologi] Apa nama uji untuk menilai pengawet? :: Uji tantang
- [stabilitas dan mikrobiologi] Apa sediaan paling rawan mikroba? :: Sediaan berair
- [stabilitas dan mikrobiologi] Apa arti penurunan tiga log? :: Seribu kali
- [stabilitas dan mikrobiologi] Apa mikroba patogen yang dilarang ada? :: Pseudomonas aeruginosa
- [stabilitas dan mikrobiologi] Apa label masa pakai setelah dibuka? :: Simbol PAO
- [pengujian mutu] Apa parameter yang diamati mata? :: Organoleptik
- [pengujian mutu] Apa alat pengukur keasaman sediaan? :: Meter pH
- [pengujian mutu] Apa alat pengukur kekentalan sediaan? :: Alat viskometer
- [pengujian mutu] Apa metode umum uji logam berat? :: Spektrometri atom
- [pengujian mutu] Apa metode pemisahan untuk kadar zat? :: Kromatografi cair
- [pengujian mutu] Apa dokumen hasil uji tiap bets? :: Sertifikat analisis
- [pengujian mutu] Apa pedoman produksi kosmetik yang baik? :: CPKB kosmetik
- [pengujian mutu] Apa sampel yang disimpan tiap bets? :: Sampel pertinggal
- [bahan berbahaya] Apa logam pemutih yang dilarang? :: Merkuri anorganik
- [bahan berbahaya] Apa organ utama rusak oleh merkuri? :: Ginjal saraf
- [bahan berbahaya] Apa akibat hidrokuinon lama tanpa awasan? :: Okronosis eksogen
- [bahan berbahaya] Apa akibat steroid tersembunyi lama? :: Atrofi kulit
- [bahan berbahaya] Apa pewarna tekstil yang terlarang? :: Rhodamin B
- [bahan berbahaya] Apa asam retinoat bebas tanpa resep? :: Obat keras
- [bahan berbahaya] Apa cemaran dari talk tak murni? :: Serat asbes
- [bahan berbahaya] Apa cek pertama legalitas produk? :: Nomor notifikasi
