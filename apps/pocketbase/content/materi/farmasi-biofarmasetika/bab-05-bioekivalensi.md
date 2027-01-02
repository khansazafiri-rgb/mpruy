<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Membedakan ekuivalen farmasetik, bioekivalen, dan ekuivalen terapetik.
- Menyebut kriteria penerimaan bioekivalensi.
- Menjelaskan rancangan silang dan washout.
- Membaca hasil analisis statistik.
- Menentukan kapan biowaiver mungkin.

## Kasus pembuka

Seorang pasien ragu menerima obat generik karena harganya jauh lebih murah. Ia bertanya apakah obat itu benar-benar sama. Di ruang penelitian, sebuah studi produk generik gagal karena selang kepercayaannya melewati batas atas. Di bagian registrasi, apoteker menimbang apakah studi pada manusia bisa dibebaskan.

Ketiga cerita itu bertemu pada satu pertanyaan: kapan dua produk dengan zat aktif yang sama boleh saling menggantikan? Jawabannya tidak cukup dari isi label. Tablet yang berisi zat dan dosis sama dapat berbeda dalam bentuk kristal, ukuran partikel, eksipien, tekanan kempa, atau salut. Semua itu memengaruhi seberapa cepat zat larut dan akhirnya seberapa banyak yang tiba di darah.

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Isi bab", "akar": {"t": "Bioekivalensi", "d": "setara di dalam tubuh", "anak": [{"t": "Konsep", "d": "kriteria", "anak": [{"t": "AUC"}, {"t": "Cmax"}]}, {"t": "Studi", "d": "desain", "anak": [{"t": "Silang"}, {"t": "Washout"}]}, {"t": "Data", "d": "analisis", "anak": [{"t": "Log"}, {"t": "IK 90%"}]}, {"t": "Kecuali", "d": "biowaiver", "anak": [{"t": "BCS"}, {"t": "Larutan"}]}]}}
```

Produk generik tidak mengulang seluruh uji klinis obat asli. Ia membuktikan bahwa di dalam tubuh paparan zat aktifnya setara dengan produk acuan. Itulah uji bioekivalensi.

Gagasan dasarnya sederhana dan kuat. Bila dua produk menghasilkan kadar plasma yang setara dari waktu ke waktu pada orang yang sama, efek dan keamanannya diharapkan setara. Dengan anggapan itu, pengembang generik tidak perlu mengulang uji klinis besar yang mahal dan lama, sementara pasien tetap mendapat jaminan yang berbasis pengukuran di tubuh manusia.

Anggapan itu berlaku untuk obat yang bekerja lewat sirkulasi sistemik. Untuk obat yang bekerja lokal, misalnya pada kulit, saluran napas, atau lumen usus, kadar plasma belum tentu mewakili kadar di tempat kerja, sehingga bukti yang diperlukan dapat berbeda dan sering lebih rumit.

Ada gunanya membedakan dua pertanyaan yang sering tercampur. Pertanyaan pertama: apakah produk dibuat dengan baik dan memenuhi spesifikasi? Jawabannya datang dari pengujian mutu setiap bets, seperti kadar, keseragaman, dan disolusi. Pertanyaan kedua: apakah produk ini memberi paparan yang sama di tubuh dengan produk acuan? Jawabannya datang dari studi bioekivalensi, yang dilakukan sekali pada saat pengembangan atau saat ada perubahan bermakna. Keduanya saling melengkapi: bukti bioekivalensi berlaku pada formula dan proses yang diuji, sedangkan mutu rutin menjaga agar bets berikutnya tetap seperti itu.

## Konsep dan kriteria

```visual
{"id": "istilah", "jenis": "banding", "judul": "Tiga istilah", "baris": ["Arti"], "panel": [{"judul": "Ekuivalen farmasetik", "nilai": ["zat, dosis, bentuk sama"], "nada": "info"}, {"judul": "Bioekivalen", "nilai": ["paparan setara"], "nada": "good"}, {"judul": "Terapetik", "nilai": ["efek dan aman setara"], "nada": "good"}]}
```

**Ekuivalen farmasetik** berarti zat aktif, dosis, dan bentuk sediaan sama. Itu belum menjamin pelepasan dan serapannya sama. **Bioekivalen** berarti laju dan jumlah zat aktif yang mencapai sirkulasi tidak berbeda bermakna. Bila keduanya terpenuhi, produk dianggap ekuivalen terapetik.

```visual
{"id": "logika", "jenis": "alur", "judul": "Logika bioekivalensi", "langkah": [{"t": "Paparan setara", "d": "kadar plasma", "nada": "info"}, {"t": "Efek setara", "d": "diasumsikan", "nada": "good"}, {"t": "Boleh ganti", "d": "produk generik", "nada": "good"}]}
```

```visual
{"id": "kriteria", "jenis": "skema", "judul": "Rentang keputusan", "panel": [{"judul": "Lolos", "svg": "<svg viewBox=\"0 0 360 160\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Skala rasio persen.\"><rect x=\"30\" y=\"70\" width=\"300\" height=\"4\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Batas 80.\"><rect x=\"80\" y=\"30\" width=\"4\" height=\"80\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Batas 125.\"><rect x=\"305\" y=\"30\" width=\"4\" height=\"80\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"IK di dalam batas\"><rect x=\"140\" y=\"55\" width=\"80\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"80\" y=\"125.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">80</text><text x=\"305\" y=\"125.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">125</text><text x=\"180\" y=\"150.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">IK di dalam batas</text></svg>", "tab": "Lolos", "nada": "good", "butir": ["Setara"]}, {"judul": "Gagal atas", "svg": "<svg viewBox=\"0 0 360 160\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Skala rasio persen.\"><rect x=\"30\" y=\"70\" width=\"300\" height=\"4\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Batas 80.\"><rect x=\"80\" y=\"30\" width=\"4\" height=\"80\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Batas 125.\"><rect x=\"305\" y=\"30\" width=\"4\" height=\"80\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"melewati 125\"><rect x=\"205\" y=\"55\" width=\"150\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"80\" y=\"125.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">80</text><text x=\"305\" y=\"125.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">125</text><text x=\"180\" y=\"150.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">melewati 125</text></svg>", "tab": "Atas", "nada": "bad", "butir": ["Tidak"]}, {"judul": "Lebar", "svg": "<svg viewBox=\"0 0 360 160\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Skala rasio persen.\"><rect x=\"30\" y=\"70\" width=\"300\" height=\"4\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Batas 80.\"><rect x=\"80\" y=\"30\" width=\"4\" height=\"80\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Batas 125.\"><rect x=\"305\" y=\"30\" width=\"4\" height=\"80\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"terlalu lebar\"><rect x=\"40\" y=\"55\" width=\"290\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"80\" y=\"125.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">80</text><text x=\"305\" y=\"125.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">125</text><text x=\"180\" y=\"150.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">terlalu lebar</text></svg>", "tab": "Lebar", "nada": "warn", "butir": ["Tidak dapat disimpulkan"]}]}
```

```visual
{"id": "angka", "jenis": "banding", "judul": "Angka pokok", "baris": ["Nilai"], "panel": [{"judul": "Batas", "nilai": ["80,00-125,00%"], "nada": "good"}, {"judul": "Keyakinan", "nilai": ["90%"], "nada": "info"}, {"judul": "Washout", "nilai": ["≥5 waktu paruh"], "nada": "info"}, {"judul": "Subjek", "nilai": ["≥12 dapat dievaluasi"], "nada": "warn"}]}
```

```visual
{"id": "putus", "jenis": "kalkulator", "judul": "Lolos atau tidak", "input": [{"k": "lo", "l": "Batas bawah IK", "v": 88, "u": "%"}, {"k": "hi", "l": "Batas atas IK", "v": 112, "u": "%"}], "langkah": [], "hasil": {"l": "Lolos (1=ya)", "f": "lo >= 80 ? (hi <= 125 ? 1 : 0) : 0", "u": "", "catatan": "Kedua ujung di dalam."}, "contoh": [{"nama": "atas 130", "nilai": {"hi": 130}}]}
```

Mengapa batasnya 80,00 sampai 125,00 dan tidak simetris? Karena analisis dilakukan pada skala logaritma. Pada skala itu, rasio 0,8 dan rasio 1,25 berjarak sama dari satu, sebab 1,25 adalah kebalikan 0,8. Jadi batasnya simetris dalam arti matematika, walaupun terlihat tidak simetris pada angka persen biasa.

Yang harus berada di dalam batas adalah seluruh selang kepercayaan 90%, bukan hanya rasio rata-ratanya. Sebuah produk dengan rasio rata-rata 95% bisa gagal bila selangnya lebar, misalnya 76 sampai 119%, karena data belum cukup meyakinkan bahwa perbedaan sebenarnya tidak melampaui batas. Sebaliknya, produk dengan rasio 108% dapat lolos bila selangnya sempit dan seluruhnya di dalam rentang.

Selang lebar berasal dari variasi besar atau subjek terlalu sedikit. Itulah sebabnya jumlah subjek dihitung sebelum studi dimulai, berdasarkan variasi yang diperkirakan dari data sebelumnya dan peluang keberhasilan yang diinginkan. Menambah subjek sesudah melihat hasil, tanpa direncanakan, merusak keabsahan kesimpulan.

Angka 80 sampai 125 juga sering disalahpahami. Ia tidak berarti isi zat aktif produk generik boleh berbeda 20 sampai 25 persen. Ia adalah batas statistik untuk selang kepercayaan rasio paparan, sehingga dalam praktik rasio rata-rata produk yang lolos biasanya jauh lebih dekat ke seratus daripada tepi rentang tersebut.

Produk acuan dipilih menurut ketentuan regulator, umumnya produk inovator yang sudah disetujui berdasarkan data klinis lengkap. Membandingkan generik dengan generik lain berisiko menggeser mutu sedikit demi sedikit dari satu produk ke produk berikutnya, sehingga acuan yang sama perlu dipakai secara konsisten.

Produk uji yang dipakai pada studi harus mewakili produk yang akan dipasarkan: formula, proses, dan skala bets yang memadai. Kadar zat aktif kedua produk diperiksa agar selisihnya kecil, sehingga perbedaan paparan tidak sekadar akibat perbedaan isi.

Contoh pembacaan: GMR AUC 96% dengan selang 90 sampai 103% serta GMR Cmax 104% dengan selang 92 sampai 118% dinyatakan lolos, karena keduanya seluruhnya di dalam rentang. Bila Cmax berselang 101 sampai 131%, studi gagal walaupun AUC sangat baik, sebab kedua parameter harus memenuhi syarat.

Selain AUC sampai sampel terakhir, studi juga memeriksa bahwa sampel menutupi sebagian besar paparan total. Bila ekor ekstrapolasi terlalu besar pada banyak subjek, jadwal pengambilan darah dianggap kurang panjang dan kesimpulannya melemah. Hal ini direncanakan sejak awal berdasarkan waktu paruh zat, bukan diperbaiki sesudah data keluar.

## Desain studi

```visual
{"id": "silang", "jenis": "alur", "judul": "Rancangan silang 2x2", "langkah": [{"t": "Acak", "d": "dua urutan", "nada": "info"}, {"t": "Periode 1", "d": "T atau R", "nada": "info"}, {"t": "Washout", "d": "sisa habis", "nada": "warn"}, {"t": "Periode 2", "d": "kebalikannya", "nada": "info"}, {"t": "Analisis", "d": "per subjek", "nada": "good"}]}
```

Rancangan yang lazim adalah **silang dua periode dua urutan**. Setiap subjek menerima kedua produk pada waktu berbeda sehingga menjadi pembanding bagi dirinya sendiri, dan variasi antarorang tidak mengaburkan perbandingan.

```visual
{"id": "wash", "jenis": "kalkulator", "judul": "Lama washout minimum", "input": [{"k": "t", "l": "Waktu paruh", "v": 10, "u": "jam"}], "langkah": [], "hasil": {"l": "Minimum", "f": "5*t", "u": "jam", "catatan": "Lima waktu paruh."}, "contoh": [{"nama": "t½ 24", "nilai": {"t": 24}}]}
```

```visual
{"id": "sampel", "jenis": "kalkulator", "judul": "Lama sampling minimum", "input": [{"k": "t", "l": "Waktu paruh", "v": 8, "u": "jam"}], "langkah": [], "hasil": {"l": "Minimum", "f": "t < 24 ? 3*t : 72", "u": "jam", "catatan": "Tiga t½ atau 72 jam."}, "contoh": [{"nama": "t½ 40", "nilai": {"t": 40}}]}
```

```visual
{"id": "syarat", "jenis": "banding", "judul": "Kondisi studi", "baris": ["Ketentuan"], "panel": [{"judul": "Puasa", "nilai": ["≥8 jam semalam"], "nada": "info"}, {"judul": "Air", "nilai": ["volume standar"], "nada": "info"}, {"judul": "Makan", "nilai": ["menu baku bila diperlukan"], "nada": "warn"}, {"judul": "Subjek", "nilai": ["sehat, dewasa"], "nada": "good"}]}
```

```visual
{"id": "paralel", "jenis": "pohon", "judul": "Algoritma: pilih rancangan", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Waktu paruh sangat panjang?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Paralel", "alasan": "Dua kelompok.", "nada": "warn"}, "c": {"tanya": "Obat berbahaya bagi sehat?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Pasien, rancangan khusus", "alasan": "Etika diutamakan.", "nada": "bad"}, "e": {"hasil": "Silang 2x2", "alasan": "Subjek jadi pembandingnya.", "nada": "good"}}}
```

Subjek umumnya orang dewasa sehat yang menyetujui ikut setelah mendapat penjelasan, dengan persetujuan komite etik. Orang sehat dipilih agar variasi karena penyakit dan obat lain sekecil mungkin, sehingga perbedaan yang terlihat lebih mungkin berasal dari produk. Kriteria inklusi dan eksklusi ditetapkan di protokol, dan efek samping dipantau selama studi.

Jeda antarperiode atau **washout** harus cukup panjang agar obat dari periode pertama sudah habis. Bila kadar sisa masih ada saat periode kedua dimulai, hasil kedua terbawa hasil pertama. Kadar sebelum dosis pada periode kedua diperiksa; bila masih terlalu tinggi, data subjek tersebut dapat dikeluarkan menurut aturan yang ditulis sebelumnya.

Jadwal pengambilan darah disusun rapat di sekitar waktu puncak yang diharapkan agar Cmax tidak terlewat, lalu cukup panjang sampai eliminasi terlihat jelas. Pada obat berwaktu paruh panjang, sampel sampai 72 jam dianggap cukup untuk menilai paparan karena absorpsi sudah selesai jauh sebelumnya.

Kondisi diseragamkan: puasa semalam, volume air sama, posisi dan aktivitas diatur, serta menu yang sama setelah waktu tertentu. Produk yang diminum bersama makanan diuji pula dalam keadaan makan bila labelnya menyarankan atau bila formulasi berisiko dipengaruhi makanan.

```visual
{"id": "periode", "jenis": "skema", "judul": "Dua urutan subjek", "panel": [{"judul": "Urutan TR", "svg": "<svg viewBox=\"0 0 360 100\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Periode 1.\"><rect x=\"40\" y=\"30\" width=\"100\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"90.0\" y=\"54.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">uji (T)</text></g><g data-tip=\"Periode 2.\"><rect x=\"220\" y=\"30\" width=\"100\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"270.0\" y=\"54.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">acuan (R)</text></g><text x=\"180\" y=\"90.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">uji dulu</text></svg>", "tab": "TR", "nada": "info", "butir": ["Separuh subjek"]}, {"judul": "Urutan RT", "svg": "<svg viewBox=\"0 0 360 100\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Periode 1.\"><rect x=\"40\" y=\"30\" width=\"100\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"90.0\" y=\"54.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">acuan (R)</text></g><g data-tip=\"Periode 2.\"><rect x=\"220\" y=\"30\" width=\"100\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"270.0\" y=\"54.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">uji (T)</text></g><text x=\"180\" y=\"90.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">acuan dulu</text></svg>", "tab": "RT", "nada": "good", "butir": ["Separuh lainnya"]}]}
```

Rancangan **paralel** memberi tiap subjek hanya satu produk. Cara ini dipakai bila waktu paruh sangat panjang sehingga washout tidak praktis, atau bila kondisi pasien berubah dengan waktu. Kelemahannya, variasi antarorang ikut masuk ke perbandingan, sehingga jumlah subjek yang dibutuhkan jauh lebih besar dibanding rancangan silang untuk keyakinan yang sama. Kedua kelompok harus sebanding dalam hal yang memengaruhi paparan, misalnya berat badan, usia, jenis kelamin, dan fungsi organ.

Untuk obat yang diberikan berulang dalam kehidupan nyata, studi dosis tunggal tetap sering menjadi pilihan karena lebih peka terhadap perbedaan pelepasan dibanding pengukuran dalam keadaan tunak. Studi tunak dipakai bila alasan keamanan atau analisis mengharuskannya.

## Analisis data

```visual
{"id": "olah", "jenis": "tahap", "judul": "Urutan analisis", "tahap": [{"label": "1", "judul": "Hitung PK", "nada": "info", "butir": ["AUC, Cmax"]}, {"label": "2", "judul": "Ubah log", "nada": "info", "butir": ["logaritma"]}, {"label": "3", "judul": "Anova", "nada": "info", "butir": ["sekuens, periode, produk"]}, {"label": "4", "judul": "IK 90%", "nada": "warn", "butir": ["rasio geometrik"]}, {"label": "5", "judul": "Putuskan", "nada": "good", "butir": ["80-125"]}]}
```

Parameter utama adalah AUC dan Cmax. Nilainya diubah ke logaritma, dianalisis ragam, lalu dihitung **selang kepercayaan 90%** untuk rasio rata-rata geometrik produk uji terhadap acuan.

```visual
{"id": "gmr", "jenis": "kalkulator", "judul": "Rasio rata-rata geometrik (2 subjek)", "input": [{"k": "a", "l": "Rasio subjek 1", "v": 0.9, "u": ""}, {"k": "b", "l": "Rasio subjek 2", "v": 1.1, "u": ""}], "langkah": [], "hasil": {"l": "GMR", "f": "sqrt(a*b)*100", "u": "%", "catatan": "Akar hasil kali."}, "contoh": [{"nama": "1,25 dan 0,8", "nilai": {"a": 1.25, "b": 0.8}}]}
```

```visual
{"id": "gagal", "jenis": "banding", "judul": "Sebab gagal yang lazim", "baris": ["Arti"], "panel": [{"judul": "Jumlah kurang", "nilai": ["IK lebar"], "nada": "warn"}, {"judul": "Variasi besar", "nilai": ["IK lebar"], "nada": "warn"}, {"judul": "Produk beda", "nilai": ["GMR jauh dari 100"], "nada": "bad"}]}
```

Alasan transformasi logaritma adalah sifat data farmakokinetik yang cenderung miring ke kanan: sebagian orang memiliki paparan jauh lebih tinggi. Setelah diubah, sebarannya mendekati normal dan perbedaan menjadi perbandingan rasio. Model analisis ragam pada rancangan silang memperhitungkan pengaruh urutan, periode, produk, dan subjek dalam urutan.

Rasio rata-rata geometrik menjadi angka pusat, misalnya 97%, dan selang kepercayaannya menjadi dasar keputusan. Tmax biasanya disajikan sebagai median dan rentang, serta dinilai bila kecepatan awal efek penting secara klinis.

Data subjek tidak boleh dibuang hanya karena hasilnya tidak disukai. Pengeluaran subjek harus berdasarkan alasan yang telah ditulis dalam protokol, misalnya muntah dalam waktu tertentu setelah dosis atau pelanggaran ketentuan puasa, dan alasannya didokumentasikan. Semua sampel dianalisis dengan metode bioanalisis yang tervalidasi, dengan pemeriksaan mutu pada setiap seri.

Bila studi gagal, penyebabnya ditelusuri: apakah variasi besar, jumlah subjek kurang, atau produk memang berbeda. Jawaban menentukan apakah studi diulang dengan rancangan yang lebih kuat atau formulanya diperbaiki dahulu.

Metode bioanalisis menentukan mutu seluruh kesimpulan. Metode harus selektif terhadap zat yang diukur, teliti, akurat, dan cukup peka untuk mengukur kadar rendah di ekor kurva. Sampel disimpan pada suhu yang telah dibuktikan menjaga stabilitasnya, diberi kode sehingga analis tidak mengetahui produk mana yang sedang diukur bila memungkinkan, dan setiap penyimpangan dicatat.

Laporan akhir menyajikan data tiap subjek, rata-rata kurva, parameter farmakokinetik, hasil analisis ragam, rasio, dan selang kepercayaan, beserta kejadian yang tidak diinginkan. Regulator dapat memeriksa fasilitas klinik dan laboratorium untuk memastikan data dapat dipercaya.

Ada pula pertimbangan tentang metabolit. Umumnya bioekivalensi dinilai pada zat induk karena kadarnya paling peka menggambarkan pelepasan dan penyerapan produk. Metabolit dipakai sebagai pendukung, atau sebagai penilaian utama hanya pada keadaan khusus, misalnya bila zat induk tidak dapat diukur dengan andal. Pilihan ini ditetapkan sejak protokol supaya tidak dipilih sesudah hasil terlihat.

## Biowaiver

```visual
{"id": "waiver", "jenis": "pohon", "judul": "Algoritma: perlu studi manusia?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Larutan intravena atau larutan oral serupa?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Sering dibebaskan", "alasan": "Sesuai syarat.", "nada": "good"}, "c": {"tanya": "Zat BCS I atau III dan margin tidak sempit?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Biowaiver BCS", "alasan": "Disolusi memenuhi.", "nada": "good"}, "e": {"hasil": "Studi in vivo", "alasan": "Uji manusia.", "nada": "bad"}}}
```

**Biowaiver** adalah pembebasan dari studi pada manusia bila bukti laboratorium cukup menjamin kesetaraan.

```visual
{"id": "bws", "jenis": "banding", "judul": "Jalur biowaiver BCS", "baris": ["Syarat disolusi"], "panel": [{"judul": "Kelas I", "nilai": ["sangat cepat atau cepat sebanding"], "nada": "good"}, {"judul": "Kelas III", "nilai": ["sangat cepat, eksipien mirip"], "nada": "warn"}, {"judul": "II dan IV", "nilai": ["umumnya tidak"], "nada": "bad"}]}
```

Pembebasan ini didasarkan pada ilmu bahwa untuk zat tertentu, bila larut baik dan produknya melarutkan dengan cepat, perbedaan formula hampir tidak berpengaruh pada tubuh. Kelas I, yang larut baik dan permeabilitas tinggi, adalah kandidat utama. Kelas III dapat dipertimbangkan bila produk melarut sangat cepat dan eksipiennya sama atau sangat mirip, karena eksipien tertentu dapat mengubah permeabilitas.

Kelas II dan IV umumnya tidak dapat dibebaskan karena disolusi laboratorium belum menjamin perilaku di saluran cerna. Selain itu, obat bermargin sempit dikecualikan dari jalur ini, demikian pula sediaan lepas modifikasi dan produk yang diserap di mulut.

Ada juga pembebasan yang bukan berbasis BCS, misalnya larutan suntik intravena dengan zat dan konsentrasi setara, atau larutan oral yang eksipiennya tidak mengubah absorpsi. Kekuatan dosis tambahan dari seri produk yang proporsional sering dapat didukung data disolusi bila kekuatan lain sudah terbukti lewat studi.

Semua pembebasan tetap memerlukan bukti dan persetujuan regulator. Biowaiver bukan berarti tanpa pengujian; ia mengganti studi pada manusia dengan data laboratorium yang ketat.

Contoh penerapan: sebuah generik zat BCS kelas I berbentuk tablet lepas segera menunjukkan profil disolusi sebanding dengan acuan pada media pH 1,2, 4,5, dan 6,8. Eksipiennya lazim dan jumlahnya tidak menunjukkan pengaruh pada serapan. Berkas biowaiver berisi bukti kelarutan dan permeabilitas zat, komposisi kedua produk, data disolusi, dan uji stabilitas metode. Bila salah satu media tidak memenuhi, jalur ini tidak dapat dipakai dan studi pada manusia kembali diperlukan.

## Obat khusus

```visual
{"id": "khusus", "jenis": "banding", "judul": "Obat khusus", "baris": ["Penyesuaian"], "panel": [{"judul": "Margin sempit", "nilai": ["batas diperketat"], "nada": "bad"}, {"judul": "Sangat bervariasi", "nilai": ["rancangan replikasi"], "nada": "warn"}, {"judul": "Sitotoksik", "nilai": ["pasien, pengaman"], "nada": "bad"}, {"judul": "Lepas modifikasi", "nilai": ["puasa dan makan"], "nada": "info"}]}
```

Sebagian obat memerlukan perlakuan berbeda, dari batas yang lebih ketat hingga rancangan khusus.

```visual
{"id": "pasang", "jenis": "pasangan", "judul": "Pasangkan", "pasangan": [{"a": "Silang", "b": "subjek jadi pembandingnya"}, {"a": "Washout", "b": "sisa obat habis"}, {"a": "Paralel", "b": "dua kelompok"}, {"a": "Biowaiver", "b": "bebas uji manusia"}, {"a": "GMR", "b": "rasio geometrik"}]}
```

```visual
{"id": "tanggung", "jenis": "banding", "judul": "Peran", "baris": ["Tugas"], "panel": [{"judul": "Sponsor", "nilai": ["rancang dan biayai"], "nada": "info"}, {"judul": "Peneliti", "nilai": ["etika, data"], "nada": "info"}, {"judul": "Regulator", "nilai": ["menilai"], "nada": "good"}, {"judul": "Apoteker", "nilai": ["jelaskan ke pasien"], "nada": "good"}]}
```

> [!klinis] Kembali ke kasus
> Generik yang lulus uji bioekivalensi memberi paparan setara. Studi yang IK-nya melewati batas dinyatakan gagal. Biowaiver hanya untuk zat dan produk tertentu.

> [!warning] Ekuivalen farmasetik belum cukup
> Isi sama tidak menjamin paparan sama.

> [!tip] Kedua ujung
> Seluruh selang 90% harus di dalam batas, bukan hanya rata-ratanya.

Obat dengan margin terapi sempit, seperti beberapa antiepilepsi, antikoagulan, dan imunosupresan, sering memerlukan batas yang lebih ketat karena selisih kecil dapat berarti toksisitas atau kegagalan. Obat yang sangat bervariasi pada orang yang sama sulit lolos dengan rancangan biasa; rancangan replikasi, yang memberi produk berulang pada tiap subjek, memungkinkan variasi itu diukur dan dalam ketentuan tertentu rentang dapat disesuaikan.

Untuk obat sitotoksik atau yang tidak aman bagi orang sehat, studi dilakukan pada pasien yang memang memerlukan obat itu, dalam keadaan tunak bila perlu. Sediaan lepas modifikasi diuji dalam keadaan puasa dan sesudah makan karena ada risiko pelepasan mendadak.

Ketentuan yang berlaku dapat berubah dan berbeda antarnegara, sehingga pengembang merujuk pada peraturan nasional terbaru sebelum merancang studi. Angka dan syarat di bab ini memberi kerangka berpikir, bukan pengganti pedoman resmi.

Studi pada manusia juga menuntut pertimbangan etik yang proporsional. Jumlah darah yang diambil dibatasi, subjek boleh mengundurkan diri kapan saja, kompensasi tidak boleh bersifat memaksa, dan rahasia identitas dijaga. Protokol menyebutkan kapan studi harus dihentikan demi keselamatan. Penelitian yang tidak perlu, misalnya untuk produk yang sah dibebaskan, sebaiknya dihindari agar orang sehat tidak terpapar obat tanpa alasan.

Terakhir, bioekivalensi bukan penilaian satu kali seumur produk. Perubahan bermakna pada formula, proses, lokasi produksi, atau pemasok bahan dapat menuntut bukti ulang, sesuai tingkat perubahannya. Karena itu pemegang izin edar mengelola perubahan dengan tertib, menilai dampaknya terhadap pelepasan dan paparan, dan menyampaikannya kepada regulator sesuai ketentuan sebelum produk yang diubah diedarkan.

## Sudut Dokter

Dokter dapat mengganti produk yang terbukti bioekivalen, tetap memantau pasien pada obat bermargin sempit, dan mencatat produk yang dipakai.

Saat pasien mengeluh obat terasa berbeda setelah diganti, dokter menilai gejala, kepatuhan, waktu minum, dan obat lain sebelum menyimpulkan produknya bermasalah. Bila ada dugaan mutu, produk dan nomor betsnya dicatat dan dilaporkan lewat jalur farmakovigilans. Untuk obat kritis, sebaiknya pasien tidak berpindah-pindah produk tanpa alasan dan tanpa pemantauan.

Dokter tidak perlu menghitung statistik untuk memakai hasil studi, tetapi perlu memahami artinya: produk yang lolos memberi paparan rata-rata yang dekat dengan acuan pada sukarelawan sehat. Pasien dengan penyakit saluran cerna berat atau operasi bariatrik mungkin menyerap berbeda, sehingga respons klinis tetap dipantau.

## Sudut Apoteker

Apoteker memeriksa status bioekivalensi, menjelaskannya kepada pasien, dan berkoordinasi sebelum mengganti merek pada obat kritis.

Apoteker juga menjelaskan bahwa perbedaan warna, bentuk, atau rasa tidak menunjukkan perbedaan zat aktif. Perbedaan eksipien tetap diperhatikan untuk pasien dengan alergi atau kondisi tertentu, misalnya pemanis atau pewarna yang harus dihindari. Informasi status bioekivalensi dicari dari sumber resmi, bukan dari promosi.

Saat ada laporan bahwa suatu merek tidak bekerja, apoteker mengumpulkan data yang bisa ditindaklanjuti: nama produk, nomor bets, tanggal kedaluwarsa, cara penyimpanan di rumah, cara minum, dan gejala yang muncul. Catatan seperti itu jauh lebih berguna bagi penyelidikan daripada kesan umum bahwa obat generik kurang manjur, dan memberi dasar bagi industri serta regulator untuk memeriksa apakah ada masalah mutu pada bets tertentu atau masalah lain pada pemakaian.

## Pola kasus high-yield {highyield}

- Batas 80,00-125,00%, IK 90%.
- AUC dan Cmax ditransformasi log.
- Silang: subjek jadi kontrol sendiri.
- Washout minimal lima waktu paruh.
- Waktu paruh sangat panjang: paralel.
- BCS I dan III tertentu: biowaiver.

## Flashcard {kartu}

- [konsep dan kriteria] Apa arti zat, dosis, dan bentuk sama? :: Ekuivalen farmasetik
- [konsep dan kriteria] Apa arti paparan dua produk setara? :: Bioekivalen produk
- [konsep dan kriteria] Berapa batas bawah kriteria bioekivalensi? :: Delapan puluh persen
- [konsep dan kriteria] Berapa batas atas kriteria bioekivalensi? :: Seratus dua lima
- [konsep dan kriteria] Berapa tingkat keyakinan selang kepercayaannya? :: Sembilan puluh persen
- [konsep dan kriteria] Apa dua parameter utama yang dinilai? :: AUC dan Cmax
- [konsep dan kriteria] Apa hasil ekuivalen farmasetik plus bioekivalen? :: Ekuivalen terapetik
- [konsep dan kriteria] Apa produk pembanding pada studi? :: Produk acuan
- [desain studi] Apa rancangan baku uji bioekivalensi? :: Silang dua periode
- [desain studi] Apa nama jeda pembersihan antara dua periode? :: Washout
- [desain studi] Berapa minimal waktu paruh untuk washout? :: Lima waktu paruh
- [desain studi] Berapa minimal subjek yang dapat dievaluasi? :: Dua belas orang
- [desain studi] Berapa lama puasa sebelum dosis? :: Delapan jam
- [desain studi] Apa rancangan untuk waktu paruh sangat panjang? :: Rancangan paralel
- [desain studi] Apa sampling minimal berdasar waktu paruh? :: Tiga waktu paruh
- [desain studi] Apa fungsi pengacakan urutan subjek? :: Mengurangi bias
- [analisis data] Apa transformasi data sebelum analisis? :: Logaritma data
- [analisis data] Apa singkatan rasio rata-rata geometrik? :: Rasio GMR
- [analisis data] Apa metode statistik pembanding produk? :: Analisis ragam
- [analisis data] Apa akibat variasi besar pada selang? :: Selang melebar
- [analisis data] Apa akibat subjek terlalu sedikit? :: Daya uji kurang
- [analisis data] Apa syarat agar hasil lolos? :: Seluruh selang masuk
- [analisis data] Apa sumber variasi dalam anova silang? :: Sekuens periode produk
- [analisis data] Apa parameter yang menggambarkan laju serap? :: Cmax puncak
- [biowaiver] Apa arti pembebasan uji manusia? :: Biowaiver
- [biowaiver] Apa kelas BCS utama untuk biowaiver? :: Kelas satu
- [biowaiver] Apa kelas lain yang mungkin biowaiver? :: Kelas tiga
- [biowaiver] Apa data laboratorium penunjang biowaiver? :: Disolusi banding
- [biowaiver] Apa sediaan yang sering dibebaskan? :: Larutan intravena
- [biowaiver] Apa obat yang dikecualikan dari biowaiver? :: Margin sempit
- [biowaiver] Apa syarat eksipien pada kelas tiga? :: Mirip acuan
- [biowaiver] Apa media uji pada biowaiver? :: Tiga rentang pH
- [obat khusus] Apa perlakuan obat margin terapi sempit? :: Batas diperketat
- [obat khusus] Apa rancangan untuk variabilitas tinggi? :: Rancangan replikasi
- [obat khusus] Apa subjek untuk obat sitotoksik? :: Pasien terpilih
- [obat khusus] Apa kondisi uji lepas lambat? :: Puasa dan makan
- [obat khusus] Apa nama variabilitas antar pemberian seseorang? :: Variabilitas intrasubjek
- [obat khusus] Apa pertimbangan utama studi pada sehat? :: Keselamatan subjek
- [obat khusus] Apa obat dengan metabolit aktif dinilai? :: Induk terutama
- [obat khusus] Apa persetujuan wajib sebelum studi? :: Persetujuan etik
