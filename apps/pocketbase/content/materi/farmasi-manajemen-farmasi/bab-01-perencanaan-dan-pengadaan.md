<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan siklus pengelolaan obat dan dasar seleksi.
- Menghitung kebutuhan dengan metode konsumsi.
- Menghitung kebutuhan dengan metode morbiditas.
- Memakai analisis ABC dan VEN untuk menentukan prioritas.
- Menjalankan proses pengadaan yang benar dan terdokumentasi.

## Kasus pembuka

Di sebuah rumah sakit kecil, antibiotik yang paling dibutuhkan kosong selama dua bulan. Pada saat yang sama, lemari gudang penuh obat mahal yang jarang dipakai dan sebagian mendekati kedaluwarsa. Anggaran tahun itu sudah habis.

Apa yang salah pada cara mereka merencanakan?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Perencanaan", "d": "obat tersedia", "anak": [{"t": "Seleksi", "d": "jenis", "anak": [{"t": "Formularium"}]}, {"t": "Konsumsi", "d": "data pakai", "anak": [{"t": "Rata-rata"}]}, {"t": "Morbiditas", "d": "penyakit", "anak": [{"t": "Standar"}]}, {"t": "ABC VEN", "d": "prioritas", "anak": [{"t": "Anggaran"}]}, {"t": "Pengadaan", "d": "beli", "anak": [{"t": "Pemasok"}]}]}}
```

Obat yang tepat harus ada saat pasien membutuhkannya, dalam jumlah yang cukup tetapi tidak menumpuk. **Manajemen farmasi** mengatur hal itu dengan tahapan yang saling bergantung: kesalahan di awal akan muncul sebagai kekosongan atau pemborosan di ujung.

```visual
{"id": "siklus", "jenis": "alur", "judul": "Siklus pengelolaan obat", "langkah": [{"t": "Seleksi", "d": "", "nada": "info"}, {"t": "Perencanaan dan pengadaan", "d": "", "nada": "warn"}, {"t": "Distribusi", "d": "", "nada": "info"}, {"t": "Penggunaan dan evaluasi", "d": "", "nada": "good"}]}
```

Bab ini membahas dua tahap awal yang paling menentukan, yaitu perencanaan dan pengadaan. Urutannya: memilih jenis obat, menghitung jumlahnya, memprioritaskan dengan anggaran terbatas, lalu membelinya.

```visual
{"id": "alur_s", "jenis": "skema", "judul": "Dari pilih sampai beli: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"pilih jenis\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Seleksi</text></g><g data-tip=\"hitung jumlah\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Perencanaan</text></g><g data-tip=\"beli\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pengadaan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga langkah"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"pilih jenis\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Seleksi</text></g><g data-tip=\"hitung jumlah\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Perencanaan</text></g><g data-tip=\"beli\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pengadaan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Seleksi"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"pilih jenis\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Seleksi</text></g><g data-tip=\"hitung jumlah\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Perencanaan</text></g><g data-tip=\"beli\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pengadaan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Hitung"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"pilih jenis\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Seleksi</text></g><g data-tip=\"hitung jumlah\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Perencanaan</text></g><g data-tip=\"beli\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pengadaan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Beli"]}]}
```

Setiap tahap didukung data, kebijakan, organisasi, dan orang yang terlatih. Tanpa data yang bersih, rumus apa pun hanya menghasilkan angka yang tampak meyakinkan.

Ada satu cara sederhana untuk memahami seluruh bab: bayangkan dapur rumah makan. Pemilik menentukan menu lebih dulu, lalu memperkirakan berapa bahan yang akan habis, memutuskan bahan mana yang tidak boleh kosong, baru memesan kepada pemasok yang dipercaya. Menu yang terlalu panjang membuat banyak bahan basi, dan perkiraan yang meleset membuat pelanggan kecewa atau uang terbuang. Gudang obat bekerja dengan logika yang sama, hanya saja taruhannya kesehatan orang.

Bedanya, permintaan obat tidak bisa dipilih pasien sesuka hati, dan sebagian obat harus tersedia walaupun hampir tidak pernah dipakai, seperti penawar racun. Di sinilah perhitungan biasa harus dibantu pertimbangan klinis.

Sepanjang bab akan muncul tiga pertanyaan yang sama: obat apa, berapa banyak, dan dari siapa. Jawaban pertama datang dari seleksi, kedua dari perencanaan, ketiga dari pengadaan.

Perlu diingat bahwa perencanaan yang baik tidak meniadakan kejutan. Wabah, penarikan produk, atau keterlambatan pabrik tetap bisa terjadi. Yang dilakukan manajemen ialah memperkecil peluang kejutan menjadi krisis, dengan data yang rapi, pengaman untuk obat penting, dan rencana cadangan pemasok.

Karena itu setiap angka rencana sebaiknya disertai catatan asumsinya: periode data yang dipakai, koreksi yang dilakukan, dan perubahan yang diperkirakan. Orang yang meneruskan pekerjaan dapat memahami dan memperbaikinya.

Pegang juga satu ukuran keberhasilan yang mudah: pasien pulang membawa semua obat yang diresepkan. Bila sering ada resep yang hanya terlayani sebagian, ada mata rantai yang putus, entah pada pilihan jenis, perhitungan jumlah, atau pengirimannya.

## Seleksi obat

**Seleksi** adalah memilih jenis obat yang akan disediakan. Makin banyak jenis, makin rumit pengelolaan, makin banyak modal terkunci, dan makin besar peluang salah ambil.

```visual
{"id": "kriteria_seleksi", "jenis": "pasangan", "judul": "Kriteria seleksi obat", "pasangan": [{"a": "Bukti", "b": "khasiat dan aman"}, {"a": "Kebutuhan", "b": "pola penyakit"}, {"a": "Mutu", "b": "terjamin"}, {"a": "Biaya", "b": "total sepadan"}, {"a": "Ketersediaan", "b": "mudah diperoleh"}]}
```

Kriteria seleksi mencakup bukti khasiat dan keamanan, kesesuaian dengan pola penyakit, jaminan mutu, biaya total, dan ketersediaan. Obat dengan beberapa nama dagang untuk zat yang sama sebaiknya dibatasi.

```visual
{"id": "formularium", "jenis": "banding", "judul": "Daftar obat rujukan", "baris": ["Fungsi"], "panel": [{"judul": "DOEN", "nilai": ["obat esensial nasional"], "nada": "info"}, {"judul": "Fornas", "nilai": ["acuan program jaminan"], "nada": "good"}, {"judul": "Formularium RS", "nilai": ["daftar lokal disepakati"], "nada": "warn"}]}
```

Daftar rujukan membantu seleksi. **Daftar Obat Esensial Nasional** memuat obat yang paling dibutuhkan, **Formularium Nasional** menjadi acuan pelayanan program jaminan kesehatan, dan **formularium rumah sakit** adalah daftar yang disepakati komite farmasi dan terapi untuk fasilitas itu.

Usulan menambah obat baru sebaiknya disertai bukti, perbandingan dengan obat yang sudah ada, dan perkiraan dampak anggaran.

Seleksi dilakukan oleh komite, bukan satu orang, agar pilihan tidak mengikuti selera pribadi atau promosi. Anggota komite menyatakan hubungan dengan pemasok bila ada, sehingga keputusan dapat dipercaya. Daftar ditinjau berkala karena bukti baru, obat ditarik, dan pola penyakit berubah.

Contoh keputusan seleksi: bila ada tiga obat tekanan darah dari satu golongan dengan khasiat setara, fasilitas dapat memilih satu atau dua saja. Dokter tetap punya pilihan, gudang lebih ringkas, dan volume pembelian satu produk membesar sehingga harga bisa ditawar.

Permintaan obat di luar formularium diberi jalur yang jelas, dengan alasan klinis dan persetujuan. Jalur itu mencegah pasien yang benar-benar membutuhkan terhalang, sekaligus mencegah daftar membengkak tanpa kendali.

Seleksi juga mempertimbangkan bentuk sediaan. Anak memerlukan sediaan cair atau dosis kecil, dan pasien yang tidak bisa menelan memerlukan pilihan lain.

Seleksi yang baik juga memikirkan keamanan pemakaian. Dua obat dengan nama atau kemasan yang mirip mudah tertukar, sehingga komite dapat memilih kemasan yang berbeda atau menambahkan penanda khusus. Obat dengan risiko tinggi, seperti elektrolit pekat, diberi aturan penyimpanan dan pemesanan tersendiri sejak tahap ini.

Setiap penghapusan obat dari daftar juga diumumkan beserta penggantinya dan masa peralihannya. Tanpa itu, dokter tetap menulis resep obat lama, apotek tidak menyediakannya, dan pasien menunggu tanpa kepastian.

## Metode konsumsi

**Metode konsumsi** memperkirakan kebutuhan dari riwayat pemakaian. Ia cocok bila catatan lengkap, pola penyakit stabil, dan cara terapi tidak banyak berubah.

```visual
{"id": "langkah_konsumsi", "jenis": "alur", "judul": "Metode konsumsi", "langkah": [{"t": "Kumpulkan data pemakaian", "d": "", "nada": "info"}, {"t": "Koreksi saat stok kosong", "d": "", "nada": "warn"}, {"t": "Hitung rata per bulan", "d": "", "nada": "info"}, {"t": "Tambah pengaman kurangi sisa", "d": "", "nada": "good"}]}
```

Rumus dasarnya: kebutuhan sama dengan rata-rata pemakaian per bulan dikali jumlah bulan, ditambah stok pengaman, dikurangi sisa stok yang ada.

```visual
{"id": "kalk_rata", "jenis": "kalkulator", "judul": "Kebutuhan metode konsumsi", "input": [{"k": "r", "l": "Rata pakai per bulan", "v": 100, "u": "box"}, {"k": "n", "l": "Periode", "v": 6, "u": "bulan"}, {"k": "p", "l": "Stok pengaman", "v": 50, "u": "box"}, {"k": "s", "l": "Sisa stok", "v": 80, "u": "box"}], "langkah": [], "hasil": {"l": "Rencana", "f": "r*n+p-s", "u": "box", "catatan": "Pakai kali periode tambah pengaman kurang sisa."}, "contoh": [{"nama": "lain", "nilai": {"r": 200, "n": 3, "p": 100, "s": 150}}]}
```

Contoh: pemakaian rata-rata seratus box per bulan, periode enam bulan, stok pengaman lima puluh box, dan sisa delapan puluh box. Kebutuhan pengadaan ialah enam ratus ditambah lima puluh dikurangi delapan puluh, yaitu lima ratus tujuh puluh box.

```visual
{"id": "koreksi", "jenis": "pasangan", "judul": "Koreksi data pemakaian", "pasangan": [{"a": "Stok kosong", "b": "pemakaian tampak rendah"}, {"a": "Wabah", "b": "lonjakan sesaat"}, {"a": "Kedaluwarsa", "b": "bukan pemakaian"}, {"a": "Pergantian terapi", "b": "tren berubah"}, {"a": "Retur", "b": "dikurangkan"}]}
```

Data pemakaian sering menipu. Saat obat kosong, pemakaian tercatat nol padahal kebutuhan ada. Bila rata-rata dihitung termasuk masa kosong, rencana menjadi terlalu kecil dan kekosongan berulang.

```visual
{"id": "kalk_koreksi", "jenis": "kalkulator", "judul": "Rata pakai saat ada stok kosong", "input": [{"k": "t", "l": "Total dipakai", "v": 900, "u": "box"}, {"k": "h", "l": "Hari tersedia", "v": 300, "u": "hari"}], "langkah": [], "hasil": {"l": "Per 30 hari", "f": "t*30/h", "u": "box", "catatan": "Bagi hari tersedia saja."}, "contoh": [{"nama": "lain", "nilai": {"t": 600, "h": 200}}]}
```

Karena itu pemakaian dibagi dengan hari obat benar-benar tersedia, lalu dikalikan tiga puluh. Wabah, perubahan pedoman, dan barang yang kedaluwarsa juga dipisahkan.

Periode perencanaan dipilih sesuai siklus anggaran dan lama pengiriman. Bila barang lambat datang, ditambahkan kebutuhan selama menunggu, yang dikenal sebagai stok waktu tunggu. Stok pengaman dipakai untuk keadaan di luar dugaan, sedangkan stok waktu tunggu menutup masa yang sudah diperkirakan.

Contoh koreksi: selama satu tahun tercatat sembilan ratus box dipakai, tetapi obat kosong dua bulan sehingga hanya tersedia sekitar tiga ratus hari. Rata-rata yang benar ialah sembilan ratus dikali tiga puluh dibagi tiga ratus, yaitu sembilan puluh box per bulan, lebih tinggi daripada tujuh puluh lima bila dibagi dua belas bulan.

Pemeriksaan kewajaran tetap perlu. Bila hasil hitung melonjak jauh dari tahun lalu, cari penjelasannya: pasien bertambah, pedoman berubah, ada pemborosan, atau data salah ketik. Rencana akhir juga disesuaikan dengan anggaran dan ruang simpan.

Pemakaian diambil dari catatan pengeluaran ke pasien atau unit, bukan dari pembelian, karena pembelian memuat stok yang masih tersisa di rak.

Satu kesalahan yang sering terjadi ialah memakai rata-rata tahunan untuk obat yang bersifat musiman. Obat diare atau infeksi saluran napas dapat naik tajam pada bulan tertentu, sehingga pemesanan dijadwalkan mendahului musimnya.

Bila satu obat diganti dengan obat lain dalam formularium, data pemakaian lama tidak dihapus melainkan dipindahkan dengan penyesuaian dosis setara, agar perkiraan obat baru tidak dimulai dari nol.

Bandingkan pula hasil hitung dengan kapasitas gudang. Volume yang tidak muat di rak atau di lemari pendingin harus dipesan bertahap, karena barang yang disimpan di tempat tidak layak akan rusak sebelum dipakai.

## Metode morbiditas

**Metode morbiditas** berangkat dari penyakit: berapa pasien diperkirakan datang dengan suatu masalah dan bagaimana masing-masing seharusnya diobati menurut pedoman.

```visual
{"id": "morbiditas", "jenis": "alur", "judul": "Metode morbiditas", "langkah": [{"t": "Hitung jumlah kasus", "d": "", "nada": "info"}, {"t": "Ambil pedoman terapi", "d": "", "nada": "info"}, {"t": "Kalikan dosis dan lama", "d": "", "nada": "warn"}, {"t": "Jumlahkan kebutuhan", "d": "", "nada": "good"}]}
```

```visual
{"id": "kalk_kasus", "jenis": "kalkulator", "judul": "Kebutuhan metode morbiditas", "input": [{"k": "k", "l": "Jumlah kasus", "v": 200, "u": "orang"}, {"k": "d", "l": "Tablet per hari", "v": 3, "u": "tablet"}, {"k": "h", "l": "Lama", "v": 5, "u": "hari"}], "langkah": [], "hasil": {"l": "Tablet", "f": "k*d*h", "u": "tablet", "catatan": "Kasus kali dosis kali lama."}, "contoh": [{"nama": "lain", "nilai": {"k": 100, "d": 2, "h": 7}}]}
```

Dua ratus kasus infeksi dengan tiga tablet per hari selama lima hari memerlukan tiga ribu tablet. Perhitungan dilakukan per penyakit, lalu dijumlahkan untuk obat yang sama.

Metode ini berguna untuk fasilitas baru, program khusus, atau saat catatan pemakaian tidak bisa dipercaya. Kelemahannya: butuh data kasus dan pedoman yang benar-benar diikuti. Bila praktik klinik menyimpang dari pedoman, angka rencana meleset.

```visual
{"id": "banding_metode", "jenis": "banding", "judul": "Membandingkan metode", "baris": ["Sifat"], "panel": [{"judul": "Konsumsi", "nilai": ["mudah, mengikuti kebiasaan"], "nada": "info"}, {"judul": "Morbiditas", "nilai": ["berbasis penyakit, butuh data"], "nada": "warn"}, {"judul": "Proksi", "nilai": ["meniru fasilitas mirip"], "nada": "good"}]}
```

Bila kedua data terbatas, dipakai perkiraan dari fasilitas serupa, disebut metode proksi, lalu dikoreksi setelah data sendiri terkumpul.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Memilih metode perhitungan", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Apakah data pemakaian lengkap dan pola stabil?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Metode konsumsi", "alasan": "Praktis dan cukup akurat.", "nada": "good"}, "c": {"tanya": "Apakah ada data kasus dan pedoman terapi?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Metode morbiditas", "alasan": "Berbasis kebutuhan.", "nada": "good"}, "e": {"hasil": "Proksi dari fasilitas serupa", "alasan": "Pantau dan koreksi cepat.", "nada": "warn"}}}
```

Dalam praktik, kedua metode sering dipakai bersama. Metode konsumsi untuk obat rutin yang datanya baik, metode morbiditas untuk program tertentu seperti tuberkulosis, malaria, atau vaksinasi yang sasarannya dapat diperkirakan.

Perkiraan jumlah kasus dapat diambil dari rekam medis tahun lalu, data penyakit wilayah, atau sasaran program. Jangan lupa memperhitungkan pasien yang memerlukan pengobatan lebih lama atau dosis berbeda, serta anak yang dosisnya dihitung menurut berat badan.

Hasil metode morbiditas juga menjadi cermin praktik. Bila kebutuhan menurut pedoman jauh berbeda dari pemakaian nyata, ada dua kemungkinan yang sama-sama layak diperiksa: pedoman tidak diikuti, atau perkiraan kasusnya keliru.

Metode morbiditas memerlukan kerja sama dengan pencatatan penyakit. Kode diagnosis yang asal diisi akan menghasilkan jumlah kasus yang keliru, dan kekeliruan itu dikalikan dengan dosis serta lama pengobatan sehingga membesar. Memeriksa sampel rekam medis sebelum menghitung adalah langkah yang murah.

Untuk program baru yang belum punya data, mulai dengan perkiraan hati-hati, pantau pemakaian tiap bulan pada awal pelaksanaan, lalu sesuaikan pesanan berikutnya. Koreksi cepat lebih berharga daripada angka awal yang tampak teliti.

## Analisis ABC VEN

```visual
{"id": "abc_s", "jenis": "skema", "judul": "Kelas ABC: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"nilai besar\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">A</text></g><g data-tip=\"sedang\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">B</text></g><g data-tip=\"nilai kecil\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">C</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga kelas"]}, {"judul": "A", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"nilai besar\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">A</text></g><g data-tip=\"sedang\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">B</text></g><g data-tip=\"nilai kecil\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">C</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "A", "nada": "bad", "butir": ["Ketat"]}, {"judul": "B", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"nilai besar\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">A</text></g><g data-tip=\"sedang\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">B</text></g><g data-tip=\"nilai kecil\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">C</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "B", "nada": "warn", "butir": ["Sedang"]}, {"judul": "C", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"nilai besar\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">A</text></g><g data-tip=\"sedang\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">B</text></g><g data-tip=\"nilai kecil\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">C</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "C", "nada": "good", "butir": ["Longgar"]}]}
```

Anggaran jarang cukup untuk semua. **Analisis ABC** mengurutkan obat menurut nilai pemakaian setahun, yaitu jumlah dikali harga. Kelas A adalah sebagian kecil jenis yang menyerap sebagian besar biaya, kelas B menengah, dan kelas C banyak jenis dengan nilai kecil.

Pembagian yang lazim ialah kelas A kira-kira tujuh puluh sampai delapan puluh persen nilai, B lima belas sampai dua puluh, dan C sisanya. Angka itu patokan, bukan hukum.

```visual
{"id": "ven", "jenis": "banding", "judul": "Kelas VEN", "baris": ["Makna"], "panel": [{"judul": "Vital", "nilai": ["penyelamat nyawa"], "nada": "bad"}, {"judul": "Esensial", "nilai": ["penting, pengganti ada"], "nada": "warn"}, {"judul": "Non esensial", "nilai": ["penunjang"], "nada": "info"}]}
```

**Analisis VEN** mengelompokkan menurut kepentingan klinis. Vital bila ketiadaannya mengancam nyawa, esensial bila penting tetapi ada jalan lain, dan non esensial bila hanya penunjang.

```visual
{"id": "matriks", "jenis": "pasangan", "judul": "Gabungan ABC dan VEN", "pasangan": [{"a": "AV", "b": "mahal dan wajib dijaga"}, {"a": "AE", "b": "mahal, cari efisiensi"}, {"a": "AN", "b": "kandidat dipangkas"}, {"a": "CV", "b": "murah tapi jangan kosong"}, {"a": "CN", "b": "prioritas terakhir"}]}
```

Gabungan keduanya menunjukkan tindakan. Obat AN layak dipangkas lebih dulu, obat AV dijaga dan dinegosiasikan harganya, obat CV murah tetapi tidak boleh kosong.

Cara membuat analisis ABC cukup mudah dikerjakan dengan lembar kerja. Kalikan jumlah pakai setahun dengan harga satuan untuk tiap obat, urutkan dari nilai terbesar, hitung persen tiap obat terhadap total, lalu jumlahkan secara kumulatif. Garis batas ditarik pada persentase kumulatif yang disepakati.

Contoh: lima obat dengan nilai setahun lima puluh, dua puluh lima, lima belas, tujuh, dan tiga juta. Totalnya seratus juta. Dua obat pertama sudah mencapai tujuh puluh lima persen, sehingga keduanya kelas A.

Penilaian VEN dilakukan bersama klinisi karena satu obat bisa vital di satu rumah sakit dan tidak di rumah sakit lain. Keputusan ditulis agar tidak berubah mengikuti orang yang sedang bertugas.

Bila anggaran dipotong, pangkas dari AN dan BN lebih dulu, cari sediaan generik yang setara untuk AE, dan jangan menyentuh obat vital tanpa rencana pengganti.

Analisis prioritas diulang setidaknya setahun sekali karena harga dan pola pakai berubah. Obat yang dulu kelas C bisa naik menjadi kelas A setelah pedoman baru atau pasien bertambah.

Ingat bahwa ABC hanya melihat uang. Tanpa VEN, obat penyelamat yang murah bisa diperlakukan sepele, dan obat mahal yang tidak penting mendapat perhatian berlebihan.

Hasil analisis disampaikan kepada pimpinan dalam bentuk ringkas: berapa jenis di tiap kelas, berapa nilainya, dan keputusan yang diusulkan. Satu halaman yang jelas lebih mungkin ditindaklanjuti daripada puluhan lembar angka.

## Proses pengadaan

**Pengadaan** adalah mendapatkan barang yang direncanakan dengan jumlah, mutu, waktu, dan harga yang sesuai dari sumber resmi.

```visual
{"id": "cara_beli", "jenis": "banding", "judul": "Cara pengadaan", "baris": ["Ciri"], "panel": [{"judul": "E-purchasing", "nilai": ["lewat katalog elektronik"], "nada": "good"}, {"judul": "Pembelian langsung", "nilai": ["nilai kecil, cepat"], "nada": "info"}, {"judul": "Tender", "nilai": ["nilai besar, bersaing"], "nada": "warn"}]}
```

Fasilitas pemerintah umumnya memakai katalog elektronik untuk obat yang tercantum. Di luar itu dipakai pembelian langsung atau tender sesuai nilai dan aturan. Apotek swasta membeli dari pedagang besar farmasi.

```visual
{"id": "pemasok", "jenis": "alur", "judul": "Memilih pemasok", "langkah": [{"t": "Izin resmi", "d": "", "nada": "info"}, {"t": "Mutu dan asal jelas", "d": "", "nada": "warn"}, {"t": "Waktu kirim", "d": "", "nada": "info"}, {"t": "Nilai kinerja berkala", "d": "", "nada": "good"}]}
```

Pemasok dipilih karena izinnya sah, asal barang dapat ditelusuri, mutu terjaga, dan pengiriman tepat waktu. Harga terendah dari sumber yang tidak jelas membuka pintu bagi obat palsu.

```visual
{"id": "dokumen", "jenis": "pasangan", "judul": "Dokumen pengadaan", "pasangan": [{"a": "Surat pesanan", "b": "permintaan resmi"}, {"a": "Faktur", "b": "tagihan pemasok"}, {"a": "Surat jalan", "b": "bukti kirim"}, {"a": "Khusus narkotika", "b": "surat pesanan terpisah"}, {"a": "Berita acara", "b": "catat selisih"}]}
```

Surat pesanan ditandatangani apoteker penanggung jawab. Narkotika, psikotropika, dan prekursor memakai surat pesanan khusus sesuai ketentuan. Saat barang datang, cocokkan dengan pesanan dan faktur, periksa nomor bets dan tanggal kedaluwarsa, lalu catat setiap selisih.

> [!klinis] Vital jangan pernah nol
> Obat penyelamat nyawa dihitung dengan pengaman khusus walaupun jarang dipakai.

> [!warning] Nol bukan berarti tak dibutuhkan
> Catatan kosong saat stok habis menyembunyikan kebutuhan.

Waktu memesan mengikuti lama pengiriman pemasok. Pemesanan yang terlambat membuat kekosongan walaupun jumlah yang direncanakan sudah benar. Karena itu jadwal pengadaan disusun bersama rencana, bukan setelahnya.

Kontrak atau kesepakatan sebaiknya memuat jaminan mutu, batas minimal sisa masa pakai saat barang datang, cara retur, dan tindakan bila pengiriman terlambat. Barang dengan masa kedaluwarsa dekat ditolak kecuali ada alasan dan kesepakatan khusus.

Pemisahan tugas antara yang memesan, menerima, dan membayar mengurangi peluang kecurangan. Semua dokumen disimpan rapi agar dapat diaudit.

Kinerja pemasok dinilai berkala dari ketepatan jumlah, waktu, mutu, dan kemudahan menyelesaikan masalah, lalu hasilnya dipakai pada periode berikutnya.

Pengadaan juga dapat dilakukan bertahap, beberapa kali dalam setahun, sehingga modal tidak menumpuk di rak dan masa kedaluwarsa barang lebih panjang. Konsekuensinya biaya pemesanan dan kerja administrasi bertambah, sehingga frekuensinya ditimbang.

Bila pemasok utama gagal mengirim, pemasok cadangan yang sudah dinilai dapat dihubungi tanpa melewati pemeriksaan dari awal. Pinjam antarfasilitas hanya dilakukan dengan dokumen yang jelas.

Periksa juga kemasan saat penerimaan. Dus yang rusak, segel terbuka, atau barang dingin yang datang tanpa penjaga suhu ditolak dan dicatat, karena sekali diterima tanggung jawabnya berpindah ke fasilitas.

## Penerapan: kembali ke gudang yang timpang

Mereka memakai rata-rata yang memuat dua bulan kosong, sehingga antibiotik direncanakan terlalu sedikit. Obat mahal dibeli tanpa analisis prioritas dan tanpa batas seleksi. Perbaikannya: koreksi data pemakaian, jalankan ABC VEN, tetapkan stok pengaman untuk obat vital, dan batasi obat mahal non esensial.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: obat habis di tengah tahun", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Antibiotik vital habis dua bulan, obat mahal jarang dipakai menumpuk. Langkah pertama?", "opsi": [{"t": "Analisis ABC VEN dan data pemakaian terkoreksi", "ke": "b"}, {"t": "Pesan semua obat dua kali lipat", "ke": "x1"}]}, "x1": {"hasil": "Boros", "alasan": "Uang terkunci dan kedaluwarsa bertambah.", "nada": "bad"}, "b": {"tanya": "Data menunjukkan pemakaian dihitung termasuk masa kosong. Lalu?", "opsi": [{"t": "Hitung ulang dari hari tersedia dan beri stok pengaman", "ke": "c"}, {"t": "Pakai angka lama", "ke": "x2"}]}, "x2": {"hasil": "Keliru", "alasan": "Kekurangan akan berulang.", "nada": "warn"}, "c": {"hasil": "Tepat", "alasan": "Rencana mencerminkan kebutuhan.", "nada": "good"}}}
```

Sisa obat yang menumpuk diperiksa tanggal kedaluwarsanya, dikembalikan bila perjanjian memungkinkan, atau dialihkan ke unit yang memerlukan.

Setelah perbaikan diterapkan, ukurlah hasilnya: berapa hari obat vital kosong, berapa nilai barang kedaluwarsa, dan berapa persen resep yang terlayani penuh. Tiga angka sederhana itu menunjukkan apakah perencanaan benar-benar membaik.

## Sudut Dokter

Dokter menjelaskan kebutuhan klinis, ikut menyusun formularium, dan memberi tahu perubahan kebiasaan terapi sebelum perencanaan disusun.

Dokter juga membantu dengan melaporkan segera bila suatu obat sulit diperoleh atau mutunya diragukan, sehingga pengadaan dapat bertindak sebelum pasien terdampak.

## Sudut Apoteker

Apoteker menjaga data pemakaian, menghitung kebutuhan, menyiapkan analisis prioritas, memilih pemasok, dan menandatangani surat pesanan.

Dengan pembagian peran itu, rencana obat menjadi pekerjaan bersama yang dapat diperiksa, bukan tebakan satu orang di akhir tahun.

## Pola kasus high-yield {highyield}

- Siklus: seleksi, rencana, pengadaan, distribusi, penggunaan.
- Konsumsi: rata kali periode tambah pengaman kurang sisa.
- Koreksi data saat stok kosong.
- Morbiditas: kasus kali dosis kali lama.
- ABC: nilai uang; VEN: kepentingan klinis.
- AN dipangkas, CV jangan kosong.

## Flashcard {kartu}

- [seleksi obat] Apa tujuan membatasi jenis obat? :: Pengelolaan lebih mudah aman
- [seleksi obat] Apa dasar utama memilih obat? :: Bukti khasiat dan keamanan
- [seleksi obat] Apa daftar esensial tingkat nasional? :: DOEN obat esensial
- [seleksi obat] Apa acuan obat program jaminan? :: Formularium Nasional
- [seleksi obat] Apa tim menyusun formularium rumah? :: Komite farmasi dan terapi
- [seleksi obat] Apa disertakan usulan obat baru? :: Bukti dan dampak anggaran
- [seleksi obat] Apa bahaya terlalu banyak jenis? :: Modal terkunci dan keliru
- [seleksi obat] Apa tahap sesudah seleksi obat? :: Perencanaan jumlah kebutuhan
- [metode konsumsi] Apa dasar data metode konsumsi? :: Riwayat pemakaian sebelumnya
- [metode konsumsi] Apa rumus kebutuhan metode konsumsi? :: Pakai tambah pengaman kurang sisa
- [metode konsumsi] Apa syarat metode konsumsi tepat? :: Data lengkap pola stabil
- [metode konsumsi] Apa akibat menghitung masa kosong? :: Rencana menjadi terlalu kecil
- [metode konsumsi] Apa pembagi saat stok kosong? :: Hari obat benar tersedia
- [metode konsumsi] Apa fungsi stok pengaman obat? :: Menutup lonjakan dan telat
- [metode konsumsi] Apa dikurangkan dari total kebutuhan? :: Sisa stok tersedia
- [metode konsumsi] Apa lonjakan wabah perlu diperlakukan? :: Dipisahkan dari rata-rata
- [metode morbiditas] Apa titik awal metode morbiditas? :: Perkiraan jumlah kasus
- [metode morbiditas] Apa rumus kebutuhan satu penyakit? :: Kasus kali dosis lama
- [metode morbiditas] Apa rujukan dosis metode morbiditas? :: Pedoman terapi yang disepakati
- [metode morbiditas] Apa cocok untuk fasilitas baru? :: Metode morbiditas atau proksi
- [metode morbiditas] Apa kelemahan utama metode ini? :: Butuh data kasus lengkap
- [metode morbiditas] Apa bila praktik menyimpang pedoman? :: Rencana menjadi meleset
- [metode morbiditas] Apa metode meniru fasilitas serupa? :: Metode proksi
- [metode morbiditas] Apa dilakukan pada obat sama? :: Dijumlahkan antar penyakit
- [analisis ABC VEN] Apa dasar urutan analisis ABC? :: Nilai pemakaian per tahun
- [analisis ABC VEN] Apa isi kelas A analisis? :: Sedikit jenis bernilai besar
- [analisis ABC VEN] Apa isi kelas C analisis? :: Banyak jenis bernilai kecil
- [analisis ABC VEN] Apa arti huruf V pada VEN? :: Vital penyelamat nyawa
- [analisis ABC VEN] Apa arti huruf E pada VEN? :: Esensial tetapi tergantikan
- [analisis ABC VEN] Apa kelompok pertama yang dipangkas? :: Obat kelas AN
- [analisis ABC VEN] Apa perlakuan obat kelas CV? :: Murah jangan pernah kosong
- [analisis ABC VEN] Apa dasar pengelompokan analisis VEN? :: Kepentingan klinis obat
- [proses pengadaan] Apa tujuan proses pengadaan obat? :: Barang sesuai mutu waktu
- [proses pengadaan] Apa cara beli lewat katalog? :: E-purchasing katalog elektronik
- [proses pengadaan] Apa syarat utama memilih pemasok? :: Izin sah dan tertelusur
- [proses pengadaan] Apa dokumen permintaan ke pemasok? :: Surat pesanan resmi
- [proses pengadaan] Apa pesanan narkotika harus memakai? :: Surat pesanan khusus
- [proses pengadaan] Apa dicek saat barang datang? :: Bets dan tanggal kedaluwarsa
- [proses pengadaan] Apa penandatangan surat pesanan obat? :: Apoteker penanggung jawab
- [proses pengadaan] Apa bila jumlah tak cocok? :: Catat selisih dan laporkan
