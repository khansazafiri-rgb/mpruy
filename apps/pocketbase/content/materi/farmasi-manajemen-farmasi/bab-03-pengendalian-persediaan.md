<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan fungsi dan menghitung stok pengaman.
- Menentukan titik pesan ulang.
- Memahami logika jumlah pesanan ekonomis atau EOQ.
- Menjalankan stok opname dan menelusuri selisih.
- Menghitung dan membaca perputaran persediaan.

## Kasus pembuka

Sebuah apotek mengeluh dua hal sekaligus: obat diabetes sering kosong di akhir bulan, dan rak belakang penuh salep yang hampir tak pernah terjual. Catatan komputer menunjukkan masih ada dua puluh box obat diabetes, padahal raknya kosong.

Mengapa apotek bisa kekurangan dan kelebihan pada saat yang sama?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Persediaan", "d": "cukup, tidak berlebih", "anak": [{"t": "Pengaman", "d": "jaga", "anak": [{"t": "Lonjakan"}]}, {"t": "Titik pesan", "d": "kapan", "anak": [{"t": "ROP"}]}, {"t": "EOQ", "d": "berapa", "anak": [{"t": "Biaya"}]}, {"t": "Opname", "d": "cocokkan", "anak": [{"t": "Selisih"}]}, {"t": "Putaran", "d": "nilai", "anak": [{"t": "Rasio"}]}]}}
```

**Pengendalian persediaan** menjawab dua pertanyaan untuk setiap barang: kapan memesan dan berapa banyak. Jawaban yang baik menjaga layanan tanpa mengubur modal di rak.

```visual
{"id": "dilema", "jenis": "banding", "judul": "Terlalu banyak atau terlalu sedikit", "baris": ["Akibat"], "panel": [{"judul": "Berlebih", "nilai": ["modal mengendap, kedaluwarsa"], "nada": "warn"}, {"judul": "Kurang", "nilai": ["pasien tak terlayani"], "nada": "bad"}, {"judul": "Cukup", "nilai": ["layanan dan biaya seimbang"], "nada": "good"}]}
```

Persediaan adalah uang yang berbentuk barang. Terlalu banyak berarti modal tidak bisa dipakai, ruang penuh, dan barang kedaluwarsa. Terlalu sedikit berarti pasien pulang tanpa obat dan kepercayaan hilang.

```visual
{"id": "gergaji", "jenis": "skema", "judul": "Siklus stok: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"dipakai tiap hari\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Stok turun</text></g><g data-tip=\"saatnya order\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Titik pesan</text></g><g data-tip=\"stok naik\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Barang tiba</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Naik turun berulang"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"dipakai tiap hari\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Stok turun</text></g><g data-tip=\"saatnya order\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Titik pesan</text></g><g data-tip=\"stok naik\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Barang tiba</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "warn", "butir": ["Turun"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"dipakai tiap hari\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Stok turun</text></g><g data-tip=\"saatnya order\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Titik pesan</text></g><g data-tip=\"stok naik\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Barang tiba</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "bad", "butir": ["Order"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"dipakai tiap hari\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Stok turun</text></g><g data-tip=\"saatnya order\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Titik pesan</text></g><g data-tip=\"stok naik\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Barang tiba</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Naik"]}]}
```

Stok sebuah barang naik turun seperti gigi gergaji: naik saat kiriman datang, turun seiring pemakaian, lalu naik lagi. Pengendalian mengatur agar titik terendahnya tidak menyentuh nol.

Cara memahami bab ini ialah memikirkan isi tangki kendaraan. Tidak ada yang menunggu tangki benar-benar kosong untuk mencari bahan bakar. Ada tanda di penunjuk yang membuat kita mulai mencari tempat pengisian, ada cadangan untuk jalan macet, dan ada pertimbangan berapa banyak mengisi sekali jalan. Tiga hal itu adalah titik pesan, stok pengaman, dan jumlah pesanan.

Bedanya, di apotek ada ratusan barang dengan perilaku berbeda. Perhitungan tidak perlu sama teliti untuk semua. Barang bernilai besar dan obat penting mendapat perhatian paling banyak, sedangkan barang murah yang stabil cukup diatur sederhana.

Semua rumus bertumpu pada data yang benar: pemakaian harian, waktu tunggu, dan sisa stok. Bila salah satu keliru, hasilnya ikut keliru tanpa terlihat.

Perhatikan juga bahwa kelima topik saling mengunci. Pengaman menentukan titik pesan, titik pesan bergantung pada catatan stok, catatan stok dijaga oleh opname, dan perputaran menunjukkan apakah semua pengaturan itu menghasilkan gudang yang sehat. Memperbaiki satu tanpa yang lain biasanya hanya memindahkan masalah.

Sepanjang bab akan dipakai satuan yang sama untuk satu barang. Pilih satu satuan dasar, misalnya tablet atau box, dan pakai di semua catatan serta rumus. Banyak hasil aneh berasal dari pemakaian harian dalam tablet yang dicampur dengan stok dalam box.

Biasakan pula memeriksa hasil dengan akal sehat. Bila rumus menyarankan memesan persediaan untuk tiga tahun, atau titik pesan melebihi kapasitas rak, ada yang salah pada data atau satuannya.

Tidak ada parameter yang berlaku selamanya. Perlakukan angka pengaman, titik pesan, dan jumlah pesanan sebagai perkiraan yang diuji oleh kenyataan setiap bulan. Bila barang masih sering kosong, angkanya terlalu kecil atau datanya salah. Bila tak pernah mendekati batas selama berbulan-bulan, mungkin terlalu besar.

Dengan sikap itu, rumus menjadi alat belajar: setiap penyimpangan memberi tahu sesuatu tentang permintaan, pemasok, atau pencatatan, dan angka diperbaiki sedikit demi sedikit.

## Stok pengaman

**Stok pengaman** adalah cadangan untuk hal yang tidak terduga: pemakaian melonjak atau kiriman terlambat. Tanpa cadangan, rata-rata yang tepat pun masih membuat kosong separuh waktu.

```visual
{"id": "faktor_pengaman", "jenis": "pasangan", "judul": "Yang memengaruhi stok pengaman", "pasangan": [{"a": "Variasi pakai", "b": "makin acak makin besar"}, {"a": "Waktu tunggu", "b": "makin lama makin besar"}, {"a": "Keandalan", "b": "pemasok sering telat"}, {"a": "Kepentingan", "b": "vital lebih tinggi"}, {"a": "Biaya", "b": "mahal dibatasi"}]}
```

Cara sederhana menghitungnya ialah selisih pemakaian harian maksimum dan rata-rata dikali waktu tunggu.

```visual
{"id": "kalk_ss", "jenis": "kalkulator", "judul": "Stok pengaman sederhana", "input": [{"k": "m", "l": "Pakai maksimum harian", "v": 30, "u": "box"}, {"k": "r", "l": "Rata harian", "v": 20, "u": "box"}, {"k": "l", "l": "Waktu tunggu", "v": 5, "u": "hari"}], "langkah": [], "hasil": {"l": "Pengaman", "f": "(m-r)*l", "u": "box", "catatan": "Selisih pakai kali waktu tunggu."}, "contoh": [{"nama": "lain", "nilai": {"m": 50, "r": 35, "l": 4}}]}
```

Contoh: pemakaian rata-rata dua puluh box sehari, tertinggi tiga puluh, waktu tunggu lima hari. Stok pengaman ialah sepuluh dikali lima, yaitu lima puluh box.

Besarnya ditimbang menurut kepentingan. Obat vital diberi pengaman lebih besar, sedangkan barang mahal dan mudah kedaluwarsa dijaga tipis dengan pemantauan lebih sering.

Waktu tunggu dihitung dari saat pesanan dibuat sampai barang siap dipakai, bukan sekadar sampai tiba. Pemeriksaan penerimaan dan pemasukan ke sistem ikut dihitung. Waktu tunggu yang dicatat dari pengalaman lebih jujur daripada janji pemasok.

Data maksimum diambil dari periode yang wajar. Satu hari yang luar biasa, misalnya pembelian borongan, dapat membesarkan pengaman secara berlebihan bila tidak disaring. Sebaliknya, musim ramai yang berulang setiap tahun justru harus dimasukkan.

Ada bentuk perhitungan lain yang memakai sebaran pemakaian dan tingkat layanan yang diinginkan. Makin tinggi tingkat layanan, makin besar pengaman, dan tambahannya makin mahal mendekati seratus persen.

Stok pengaman bukan stok mati. Ia ikut berputar bila barang yang lama dikeluarkan lebih dulu sesuai tanggal kedaluwarsa.

Contoh penimbangan: dua obat sama-sama punya selisih pemakaian sepuluh per hari dan waktu tunggu lima hari. Yang satu obat jantung tanpa pengganti, yang lain vitamin. Untuk obat jantung, pengaman lima puluh dapat dinaikkan, sedangkan untuk vitamin dapat diturunkan karena kekosongan beberapa hari tidak membahayakan siapa pun.

Pengaman juga ditinjau saat pemasok berganti. Pemasok yang rutin tepat waktu memungkinkan cadangan lebih tipis, dan modal yang dibebaskan dapat dipakai untuk barang lain.

Jangan lupa ruang. Barang besar seperti cairan infus dengan pengaman tinggi memenuhi gudang, sehingga sering lebih masuk akal memesan lebih sering daripada menimbun.

Ada pilihan antara menambah pengaman dan memperpendek waktu tunggu. Pemasok yang bisa mengirim dalam sehari membuat cadangan jauh lebih kecil, sehingga memilih pemasok juga bagian dari pengendalian persediaan.

Saat ada pengumuman kelangkaan dari produsen, pengaman untuk obat tersebut dapat dinaikkan secara wajar. Menimbun berlebihan justru memperparah kelangkaan bagi fasilitas lain.

Kekosongan yang terjadi meskipun pengaman sudah ada perlu dicatat penyebabnya: pemakaian melebihi perkiraan, pemasok terlambat, atau pesanan lupa dikirim. Tiap penyebab menuntut perbaikan yang berbeda, dan menaikkan pengaman hanya menjawab dua yang pertama.

Catatan penyebab itu juga berguna saat berbicara dengan pemasok, karena keluhan yang disertai tanggal dan jumlah lebih sulit dibantah daripada kesan umum.

## Titik pesan ulang

```visual
{"id": "rop_alur", "jenis": "alur", "judul": "Menentukan kapan memesan", "langkah": [{"t": "Hitung pakai harian", "d": "", "nada": "info"}, {"t": "Kali waktu tunggu", "d": "", "nada": "info"}, {"t": "Tambah pengaman", "d": "", "nada": "warn"}, {"t": "Pesan saat stok menyentuh", "d": "", "nada": "good"}]}
```

**Titik pesan ulang** atau ROP adalah jumlah stok yang memicu pemesanan. Rumusnya pemakaian harian dikali waktu tunggu, ditambah stok pengaman.

```visual
{"id": "kalk_rop", "jenis": "kalkulator", "judul": "Titik pesan ulang", "input": [{"k": "d", "l": "Pakai harian", "v": 20, "u": "box"}, {"k": "l", "l": "Waktu tunggu", "v": 5, "u": "hari"}, {"k": "s", "l": "Pengaman", "v": 50, "u": "box"}], "langkah": [], "hasil": {"l": "ROP", "f": "d*l+s", "u": "box", "catatan": "Pakai selama tunggu tambah pengaman."}, "contoh": [{"nama": "lain", "nilai": {"d": 10, "l": 7, "s": 30}}]}
```

Dengan pemakaian dua puluh box sehari, waktu tunggu lima hari, dan pengaman lima puluh, ROP sama dengan seratus lima puluh box. Begitu stok menyentuh angka itu, pesanan dikirim.

```visual
{"id": "sistem_pesan", "jenis": "banding", "judul": "Sistem pemesanan", "baris": ["Ciri"], "panel": [{"judul": "Titik tetap", "nilai": ["pesan saat mencapai batas"], "nada": "good"}, {"judul": "Periode tetap", "nilai": ["pesan tiap interval"], "nada": "info"}, {"judul": "Dua wadah", "nilai": ["kotak cadangan jadi pemicu"], "nada": "warn"}]}
```

Pada sistem periode tetap, misalnya setiap dua minggu, jumlah pesanan dihitung dari selisih target stok dan stok yang ada. Cara dua wadah praktis untuk barang kecil: saat wadah pertama habis, pesan, dan pakai wadah kedua.

Contoh untuk periode tetap: apotek memesan tiap empat belas hari dengan waktu tunggu tiga hari. Target stok harus menutup tujuh belas hari pemakaian ditambah pengaman. Bila target tiga ratus dan stok hari ini delapan puluh, dipesan dua ratus dua puluh.

Titik pesan diperiksa ulang bila pola berubah. Dokter baru, program kesehatan, atau pesaing yang tutup dapat menggeser pemakaian. Angka yang ditetapkan setahun lalu belum tentu masih cocok.

Pesanan yang sudah dikirim tetapi belum datang juga diperhitungkan. Tanpa mencatatnya, petugas lain bisa memesan barang yang sama dua kali.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Stok menipis. Apa yang diputuskan?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Apakah stok sudah menyentuh titik pesan?", "opsi": [{"t": "Belum", "ke": "x"}, {"t": "Sudah", "ke": "b"}]}, "x": {"hasil": "Pantau saja", "alasan": "Belum saatnya.", "nada": "info"}, "b": {"tanya": "Adakah pesanan yang masih dalam perjalanan?", "opsi": [{"t": "Ada", "ke": "y"}, {"t": "Tidak", "ke": "c"}]}, "y": {"hasil": "Cek jadwal tiba", "alasan": "Hindari pesan ganda.", "nada": "warn"}, "c": {"tanya": "Apakah pola pakai baru berubah?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Hitung ulang jumlah", "alasan": "Sesuaikan data terbaru.", "nada": "warn"}, "e": {"hasil": "Pesan sesuai jumlah biasa", "alasan": "Catat pesanan.", "nada": "good"}}}
```

Keputusan memesan sehari-hari jarang serumit rumusnya. Yang diperlukan ialah tiga pemeriksaan singkat: apakah batas sudah tersentuh, apakah ada pesanan yang belum datang, dan apakah ada perubahan yang membuat angka lama tidak berlaku. Urutan ini mencegah dua kesalahan yang berlawanan, yaitu terlambat memesan dan memesan dua kali.

Pencatatan pemakaian harian yang disiplin lebih berharga daripada rumus yang canggih. Bila pengeluaran dicatat terlambat beberapa hari, sistem mengira stok masih aman padahal sudah di bawah batas.

Untuk barang bermusim, titik pesan dapat dibuat dua versi, satu untuk musim ramai dan satu untuk musim sepi, lalu diganti sesuai jadwal yang disepakati.

Daftar barang yang sudah menyentuh titik pesan sebaiknya diperiksa pada jam yang tetap setiap hari. Rutinitas sederhana ini mencegah pesanan tertunda karena semua orang mengira orang lain sudah melakukannya.

Beberapa program apotek menampilkan daftar ini otomatis, tetapi petugas tetap perlu memastikan stok di rak sama dengan angka di layar sebelum memesan barang penting.

## EOQ

```visual
{"id": "kenapa_eoq", "jenis": "alur", "judul": "Alasan EOQ", "langkah": [{"t": "Sering pesan: biaya order naik", "d": "", "nada": "warn"}, {"t": "Pesan besar: biaya simpan naik", "d": "", "nada": "warn"}, {"t": "Cari jumlah total terkecil", "d": "", "nada": "info"}, {"t": "Sesuaikan kenyataan", "d": "", "nada": "good"}]}
```

**EOQ** atau jumlah pesanan ekonomis mencari ukuran pesanan yang membuat total biaya pemesanan dan penyimpanan paling rendah.

```visual
{"id": "eoq_s", "jenis": "skema", "judul": "Keseimbangan EOQ: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"biaya tiap order\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pesan</text></g><g data-tip=\"biaya tiap unit\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Simpan</text></g><g data-tip=\"imbang\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">EOQ</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Dua biaya"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"biaya tiap order\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pesan</text></g><g data-tip=\"biaya tiap unit\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Simpan</text></g><g data-tip=\"imbang\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">EOQ</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "warn", "butir": ["Order"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"biaya tiap order\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pesan</text></g><g data-tip=\"biaya tiap unit\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Simpan</text></g><g data-tip=\"imbang\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">EOQ</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Gudang"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"biaya tiap order\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pesan</text></g><g data-tip=\"biaya tiap unit\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Simpan</text></g><g data-tip=\"imbang\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">EOQ</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Seimbang"]}]}
```

Rumus klasiknya akar dari dua kali permintaan setahun kali biaya sekali pesan, dibagi biaya simpan per unit per tahun. Contoh: permintaan seribu unit, biaya pesan lima puluh ribu, biaya simpan sepuluh ribu. Di dalam akar ada sepuluh ribu, sehingga EOQ seratus unit dan dalam setahun dipesan sepuluh kali.

```visual
{"id": "batas_eoq", "jenis": "pasangan", "judul": "Asumsi EOQ yang sering dilanggar", "pasangan": [{"a": "Permintaan", "b": "dianggap tetap"}, {"a": "Waktu tunggu", "b": "dianggap pasti"}, {"a": "Harga", "b": "dianggap sama"}, {"a": "Kedaluwarsa", "b": "tidak diperhitungkan"}, {"a": "Satu barang", "b": "tanpa kemasan minimal"}]}
```

EOQ adalah titik awal, bukan perintah. Ia mengandaikan permintaan tetap dan harga sama. Kemasan minimal, diskon, masa kedaluwarsa, dan keterbatasan ruang bisa membuat jumlah akhir berbeda.

Bentuk kurva total biaya di sekitar titik optimum cukup landai, sehingga membulatkan ke kemasan yang tersedia biasanya tidak menambah biaya banyak.

Biaya pemesanan mencakup waktu menyiapkan pesanan, komunikasi, penerimaan, dan pembayaran. Biaya simpan mencakup modal yang terikat, ruang, pendingin, asuransi, serta risiko rusak dan kedaluwarsa. Menaksir kedua angka ini sering lebih sulit daripada menghitung akarnya.

Bila biaya sekali pesan naik, masuk akal memesan lebih jarang dengan jumlah lebih besar. Bila biaya simpan naik, misalnya barang mahal atau perlu pendingin, pesanan diperkecil dan dipercepat.

Untuk obat yang cepat kedaluwarsa, batas atas pesanan ialah jumlah yang pasti habis sebelum tanggalnya, berapa pun hasil rumus.

Diskon pembelian besar menggoda, tetapi keuntungan harga dibandingkan dengan tambahan biaya simpan dan risiko tidak habis sebelum memutuskan.

Pada contoh tadi, bila barang hanya tersedia dalam dus berisi dua puluh empat, pesanan seratus dibulatkan menjadi empat dus atau sembilan puluh enam. Selisih kecil seperti itu tidak berarti bagi total biaya.

Permintaan yang sangat tidak teratur, misalnya obat untuk pasien tertentu, tidak cocok dengan EOQ. Barang semacam itu dipesan sesuai kebutuhan dengan memberi tahu pemasok lebih awal.

Rumus juga tidak melihat arus kas. Pesanan optimal di atas kertas bisa terlalu besar untuk uang yang tersedia minggu ini, sehingga jadwal pembayaran pemasok ikut dipertimbangkan.

Total biaya persediaan setahun adalah jumlah pesanan dikali biaya pesan ditambah rata-rata stok dikali biaya simpan. Rata-rata stok kira-kira separuh jumlah pesanan ditambah pengaman. Dengan memahami dua suku ini, arah perubahan biaya dapat ditebak tanpa menghitung akar.

Hasil perhitungan EOQ sebaiknya ditinjau bersama harga dan pola pakai terbaru setidaknya setahun sekali, karena keduanya berubah.

Bila harga dan pola tidak banyak berubah, jumlah lama boleh dipertahankan, asalkan ruang dan uang masih mencukupi.

## Stok opname

```visual
{"id": "opname_alur", "jenis": "alur", "judul": "Stok opname", "langkah": [{"t": "Tentukan waktu dan tim", "d": "", "nada": "info"}, {"t": "Hentikan mutasi sementara", "d": "", "nada": "warn"}, {"t": "Hitung fisik", "d": "", "nada": "info"}, {"t": "Telusuri selisih", "d": "", "nada": "good"}]}
```

**Stok opname** adalah menghitung fisik barang lalu membandingkannya dengan catatan. Tanpa itu, sistem komputer perlahan menjauh dari kenyataan.

```visual
{"id": "siklus_hitung", "jenis": "banding", "judul": "Cara menghitung", "baris": ["Sifat"], "panel": [{"judul": "Tahunan penuh", "nilai": ["semua sekaligus"], "nada": "warn"}, {"judul": "Bergiliran", "nilai": ["sebagian tiap hari"], "nada": "good"}, {"judul": "Acak", "nilai": ["uji mendadak"], "nada": "info"}]}
```

Perhitungan bergiliran membagi barang menjadi kelompok yang dihitung bergantian, dengan kelas A lebih sering. Cara ini tidak memerlukan penutupan layanan.

```visual
{"id": "penyebab", "jenis": "pasangan", "judul": "Sumber selisih", "pasangan": [{"a": "Salah catat", "b": "angka atau satuan"}, {"a": "Belum dientri", "b": "keluar tanpa tulis"}, {"a": "Rusak", "b": "tak dilaporkan"}, {"a": "Hilang", "b": "dicuri"}, {"a": "Salah taruh", "b": "ada di rak lain"}]}
```

Selisih ditelusuri sampai ditemukan sebabnya, baru angka disesuaikan dengan persetujuan. Obat yang diawasi ketat dilaporkan sesuai aturan.

Waktu opname dipilih saat mutasi sedikit. Rak ditata dulu, barang yang sama disatukan, dan lembar hitung tidak memuat angka sistem agar petugas benar-benar menghitung. Dua tim yang berbeda menghitung ulang barang dengan selisih besar.

Contoh selisih satuan: obat dicatat dalam tablet tetapi dihitung dalam strip. Angka tampak jauh berbeda padahal barangnya lengkap. Karena itu satuan dasar ditetapkan seragam.

Hasil opname juga menilai petugas dan sistem secara adil bila dibaca sebagai petunjuk titik lemah, bukan tuduhan.

Sebelum angka sistem diubah, periksa kemungkinan barang terselip, transaksi yang belum dimasukkan, dan retur yang belum diproses. Banyak selisih hilang setelah tiga pemeriksaan itu.

Penyesuaian disahkan oleh penanggung jawab dan diberi keterangan, sehingga jejaknya dapat dibaca kembali. Penyesuaian yang berulang pada barang yang sama menandakan proses yang bocor.

Barang yang mendekati kedaluwarsa ditandai saat opname, sekalian dikumpulkan daftarnya untuk diprioritaskan pakai atau diretur. Opname yang hanya menghitung jumlah melewatkan kesempatan itu.

Bagi apotek kecil, opname bergiliran beberapa barang setiap pagi lebih realistis daripada menutup pelayanan seharian, dan kesalahan ditemukan selagi penyebabnya masih diingat.

Catat juga siapa menghitung dan kapan, agar pertanyaan di kemudian hari dapat dijawab.

## Perputaran persediaan

**Perputaran persediaan** menunjukkan berapa kali rata-rata persediaan terjual dalam setahun. Dihitung sebagai harga pokok penjualan dibagi rata-rata nilai persediaan.

```visual
{"id": "kalk_putar", "jenis": "kalkulator", "judul": "Perputaran persediaan", "input": [{"k": "h", "l": "Harga pokok penjualan", "v": 600, "u": "juta"}, {"k": "r", "l": "Rata persediaan", "v": 100, "u": "juta"}], "langkah": [], "hasil": {"l": "Kali", "f": "h/r", "u": "kali", "catatan": "HPP dibagi rata persediaan."}, "contoh": [{"nama": "lain", "nilai": {"h": 900, "r": 150}}]}
```

Rata-rata persediaan sering dihitung dari stok awal ditambah stok akhir dibagi dua.

```visual
{"id": "kalk_hari", "jenis": "kalkulator", "judul": "Lama persediaan", "input": [{"k": "p", "l": "Perputaran", "v": 6, "u": "kali"}], "langkah": [], "hasil": {"l": "Hari", "f": "360/p", "u": "hari", "catatan": "Setahun dibagi perputaran."}, "contoh": [{"nama": "lain", "nilai": {"p": 12}}]}
```

Perputaran enam kali berarti barang rata-rata berada di gudang sekitar dua bulan.

```visual
{"id": "putaran", "jenis": "banding", "judul": "Membaca perputaran", "baris": ["Arti"], "panel": [{"judul": "Rendah", "nilai": ["stok lama mengendap"], "nada": "bad"}, {"judul": "Wajar", "nilai": ["sesuai jenis usaha"], "nada": "good"}, {"judul": "Sangat tinggi", "nilai": ["risiko kosong"], "nada": "warn"}]}
```

```visual
{"id": "perbaiki", "jenis": "alur", "judul": "Memperbaiki perputaran", "langkah": [{"t": "Temukan barang lambat", "d": "", "nada": "info"}, {"t": "Kurangi pesanan", "d": "", "nada": "warn"}, {"t": "Retur atau alihkan", "d": "", "nada": "info"}, {"t": "Pantau lagi", "d": "", "nada": "good"}]}
```

> [!klinis] Rata-rata tidak cukup
> Barang yang rata-ratanya aman tetap bisa kosong pada minggu yang ramai.

> [!warning] Komputer bisa salah
> Pesanan otomatis dari data yang salah memperbesar kekeliruan.

Perputaran dibaca per kelompok, bukan hanya total. Total yang tampak wajar dapat menyembunyikan sebagian barang yang berputar sangat cepat dan sebagian yang diam berbulan-bulan.

Barang tanpa penjualan selama jangka tertentu, misalnya enam bulan, disebut stok mati. Daftarnya ditinjau rutin agar tidak menunggu sampai kedaluwarsa.

Membandingkan perputaran antarapotek harus memperhatikan jenis pelayanan, karena apotek di dekat rumah sakit punya pola berbeda dari apotek di perumahan.

Angka perputaran yang rendah perlu dibaca bersama alasan barang itu disediakan. Penawar racun memang jarang bergerak dan tidak layak dihapus hanya karena rasio. Sebaliknya suplemen yang diam enam bulan patut ditinjau.

Harga pokok penjualan dipakai, bukan harga jual, agar pembilang dan penyebut memakai dasar nilai yang sama. Mencampurnya membuat perputaran tampak lebih tinggi daripada kenyataan.

## Penerapan: kembali ke apotek yang timpang

Lakukan opname dan perbaiki pencatatan lebih dulu. Tetapkan titik pesan dan stok pengaman untuk obat diabetes berdasarkan pemakaian dan waktu tunggu nyata. Untuk salep yang mengendap, hentikan pesanan, retur bila bisa, dan pantau perputarannya.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: sering kosong, gudang penuh", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Obat cepat habis, obat lambat menumpuk. Langkah awal?", "opsi": [{"t": "Hitung titik pesan tiap obat penting dan lihat perputaran", "ke": "b"}, {"t": "Tambah pesanan semua barang", "ke": "x1"}]}, "x1": {"hasil": "Keliru", "alasan": "Barang lambat makin menumpuk.", "nada": "bad"}, "b": {"tanya": "Stok catatan tak cocok dengan rak. Lalu?", "opsi": [{"t": "Opname dan perbaiki pencatatan dulu", "ke": "c"}, {"t": "Percaya catatan dan pesan", "ke": "x2"}]}, "x2": {"hasil": "Berisiko", "alasan": "Perhitungan berdiri di atas angka salah.", "nada": "warn"}, "c": {"hasil": "Tepat", "alasan": "Baru rumus bisa dipercaya.", "nada": "good"}}}
```

Setelah tiga bulan, ukur lagi hari kosong, nilai stok lambat, dan selisih opname.

Pembagian tugas dibuat jelas: siapa memantau titik pesan setiap hari, siapa mencatat pesanan tertunda, dan siapa memeriksa barang lambat tiap bulan.

Laporan singkat bulanan berisi hari kosong, nilai stok mati, dan selisih opname membuat pimpinan melihat kemajuan tanpa harus membaca seluruh catatan gudang.

## Sudut Dokter

Dokter memberi tahu perubahan pola resep, misalnya pasien program baru, sehingga titik pesan disesuaikan sebelum terjadi kekosongan.

Dokter juga dapat menyepakati obat pengganti yang boleh diberikan saat kekosongan terjadi, sehingga pasien tidak pulang tanpa terapi.

Bila muncul gelombang penyakit, informasi dini dari dokter memberi apotek waktu beberapa hari untuk menambah pesanan.

## Sudut Apoteker

Apoteker menetapkan parameter tiap obat, memimpin opname, menganalisis selisih, dan menjelaskan pilihan kepada pemilik atau pimpinan.

Keduanya dapat meninjau bersama daftar obat yang paling sering kosong setiap akhir bulan dan menetapkan tindakan untuk masing-masing.

## Pola kasus high-yield {highyield}

- Pengaman untuk lonjakan dan keterlambatan.
- ROP: pakai harian kali tunggu tambah pengaman.
- EOQ menyeimbangkan biaya pesan dan simpan.
- Opname: cocokkan fisik dan catatan.
- Perputaran: HPP dibagi rata persediaan.
- Telusuri sebelum menyesuaikan angka.

## Flashcard {kartu}

- [stok pengaman] Apa fungsi utama stok pengaman? :: Menutup hal tak terduga
- [stok pengaman] Apa rumus sederhana stok pengaman? :: Maksimum kurang rata kali tunggu
- [stok pengaman] Apa pengaruh waktu tunggu panjang? :: Pengaman perlu lebih besar
- [stok pengaman] Apa obat diberi pengaman tinggi? :: Obat yang bersifat vital
- [stok pengaman] Apa pengaruh pemakaian sangat acak? :: Pengaman perlu diperbesar
- [stok pengaman] Apa barang mahal mudah rusak? :: Dijaga tipis dan dipantau
- [stok pengaman] Apa tanpa cadangan dapat terjadi? :: Kosong saat ada lonjakan
- [stok pengaman] Apa pemasok sering telat berarti? :: Cadangan perlu ditambah
- [titik pesan ulang] Apa rumus titik pesan ulang? :: Pakai kali tunggu tambah pengaman
- [titik pesan ulang] Apa singkatan titik pesan ulang? :: ROP reorder point
- [titik pesan ulang] Apa dilakukan saat stok menyentuh? :: Segera mengirim pesanan
- [titik pesan ulang] Apa sistem dipesan tiap interval? :: Sistem periode tetap
- [titik pesan ulang] Apa sistem dua wadah memicu? :: Wadah pertama yang habis
- [titik pesan ulang] Apa pemakaian harian naik berarti? :: Titik pesan ikut naik
- [titik pesan ulang] Apa periode tetap menghitung pesanan? :: Target kurang stok ada
- [titik pesan ulang] Apa waktu tunggu artinya ini? :: Jeda pesan sampai datang
- [EOQ] Apa kepanjangan singkatan EOQ itu? :: Economic order quantity
- [EOQ] Apa biaya diseimbangkan oleh EOQ? :: Biaya pesan dan simpan
- [EOQ] Apa asumsi permintaan dalam EOQ? :: Dianggap selalu tetap
- [EOQ] Apa sering pesan berakibat apa? :: Biaya pemesanan naik
- [EOQ] Apa pesan besar berakibat apa? :: Biaya penyimpanan naik
- [EOQ] Apa biaya sekali pesan naik? :: EOQ ikut bertambah
- [EOQ] Apa biaya simpan naik berarti? :: EOQ menjadi lebih kecil
- [EOQ] Apa hasil EOQ sebenarnya berfungsi? :: Titik awal pertimbangan
- [stok opname] Apa tujuan melakukan stok opname? :: Cocokkan fisik dan catatan
- [stok opname] Apa cara menghitung bergiliran itu? :: Sebagian barang tiap waktu
- [stok opname] Apa kelas sering dihitung ulang? :: Kelas A bernilai besar
- [stok opname] Apa dilakukan sebelum menyesuaikan angka? :: Telusuri sebab selisih
- [stok opname] Apa dihentikan saat menghitung penuh? :: Mutasi barang sementara
- [stok opname] Apa contoh sumber selisih umum? :: Salah catat satuan
- [stok opname] Apa obat diawasi ketat diperlakukan? :: Dilaporkan sesuai aturan
- [stok opname] Apa keuntungan hitung bergiliran tersebut? :: Layanan tidak perlu tutup
- [perputaran persediaan] Apa rumus perputaran persediaan barang? :: HPP dibagi rata persediaan
- [perputaran persediaan] Apa cara rata persediaan dihitung? :: Awal tambah akhir dibagi
- [perputaran persediaan] Apa arti perputaran yang rendah? :: Barang lama mengendap
- [perputaran persediaan] Apa risiko perputaran terlalu tinggi? :: Stok mudah sekali kosong
- [perputaran persediaan] Apa rumus lama barang disimpan? :: Setahun dibagi angka perputaran
- [perputaran persediaan] Apa arti enam kali setahun? :: Sekitar dua bulan disimpan
- [perputaran persediaan] Apa langkah pada barang lambat? :: Kurangi pesan atau retur
- [perputaran persediaan] Apa penentu perputaran dianggap wajar? :: Jenis usaha dan barang
