<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Membedakan jenis modal dan biaya usaha.
- Menentukan harga jual dengan markup atau margin.
- Membaca dan menghitung laporan laba rugi.
- Menghitung titik impas.
- Membedakan laba dan arus kas serta menjaga likuiditas.

## Kasus pembuka

Pemilik sebuah apotek heran. Laporan akhir bulan menunjukkan laba, tetapi ia harus meminjam uang untuk membayar gaji. Gudangnya penuh karena ia baru membeli banyak obat dengan diskon.

Ke mana perginya laba itu?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Keuangan apotek", "d": "hidup dan sehat", "anak": [{"t": "Modal", "d": "biaya", "anak": [{"t": "Tetap"}]}, {"t": "Harga", "d": "jual", "anak": [{"t": "Margin"}]}, {"t": "Laba rugi", "d": "periode", "anak": [{"t": "HPP"}]}, {"t": "Impas", "d": "BEP", "anak": [{"t": "Volume"}]}, {"t": "Kas", "d": "arus", "anak": [{"t": "Likuid"}]}]}}
```

Apotek adalah layanan kesehatan sekaligus usaha. Tanpa keuangan yang sehat, obat tidak bisa dibeli dan karyawan tidak bisa digaji, betapapun baiknya pelayanan. Bab ini membekali apoteker dengan bahasa keuangan dasar agar dapat mengambil keputusan dan membaca laporan.

```visual
{"id": "putar_uang", "jenis": "skema", "judul": "Uang berputar: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"ditanam\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Modal</text></g><g data-tip=\"dibeli\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Barang</text></g><g data-tip=\"jadi uang\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Penjualan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Siklus uang"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"ditanam\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Modal</text></g><g data-tip=\"dibeli\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Barang</text></g><g data-tip=\"jadi uang\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Penjualan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Modal"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"ditanam\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Modal</text></g><g data-tip=\"dibeli\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Barang</text></g><g data-tip=\"jadi uang\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Penjualan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Barang"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"ditanam\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Modal</text></g><g data-tip=\"dibeli\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Barang</text></g><g data-tip=\"jadi uang\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Penjualan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Jual"]}]}
```

Cara paling mudah memahami keuangan ialah mengikuti satu lembar uang. Pemilik menaruhnya sebagai modal, sebagian berubah menjadi rak dan lemari pendingin yang dipakai bertahun-tahun, sebagian berubah menjadi obat di rak. Saat obat terjual, uang itu kembali, sedikit lebih besar bila harga dan biaya diatur dengan baik. Bila obat tidak terjual, uang itu tetap diam di rak.

Empat laporan atau hitungan di bab ini melihat perjalanan yang sama dari sudut berbeda. Harga jual menentukan selisih tiap transaksi. Laba rugi menjumlahkan selisih itu selama sebulan atau setahun. Titik impas bertanya berapa transaksi yang dibutuhkan agar biaya tetap tertutup. Arus kas memeriksa apakah uangnya benar tersedia saat dibutuhkan.

Apoteker tidak harus menjadi akuntan, tetapi harus dapat bertanya dengan tepat dan mengenali tanda bahaya lebih awal.

Tujuan bab ini bukan menghafal istilah, melainkan mampu menjawab tiga pertanyaan praktis: apakah harga kita menutup biaya, apakah usaha ini menguntungkan, dan apakah kita sanggup membayar tagihan minggu depan.

Sepanjang bab akan dipakai satu apotek contoh yang kecil: satu apoteker, dua tenaga, sewa bulanan, dan beberapa ratus jenis obat. Angkanya dibuat bulat agar perhatian tertuju pada cara berpikir, bukan pada hitungan panjang. Setelah caranya dikuasai, angka sungguhan tinggal dimasukkan ke pola yang sama.

Ada satu kebiasaan yang membantu sejak awal, yaitu selalu menyebut satuan waktu. Sewa dua puluh juta per tahun dan per bulan adalah dua hal yang sangat berbeda, dan mencampurnya dalam satu hitungan menghasilkan kesimpulan yang salah besar.

Bila di tengah bab Anda merasa tersesat, kembali ke selembar uang tadi dan tanyakan di mana ia sekarang: masih di laci, sudah menjadi obat di rak, masih ditagih ke penjamin, atau sudah dibayarkan sebagai sewa. Hampir semua istilah keuangan hanyalah cara menamai tempat dan perpindahan itu.

## Modal dan biaya

```visual
{"id": "jenis_modal", "jenis": "banding", "judul": "Jenis modal", "baris": ["Contoh"], "panel": [{"judul": "Investasi", "nilai": ["sewa, rak, lemari es"], "nada": "info"}, {"judul": "Modal kerja", "nilai": ["persediaan dan kas"], "nada": "warn"}, {"judul": "Cadangan", "nilai": ["keadaan tak terduga"], "nada": "good"}]}
```

**Modal** adalah dana untuk memulai dan menjalankan usaha. Modal investasi membiayai hal yang dipakai lama seperti tempat, rak, lemari pendingin, dan komputer. **Modal kerja** membiayai persediaan dan kebutuhan harian.

Modal dapat berasal dari pemilik, mitra, atau pinjaman. Pinjaman memberi tambahan dana tetapi membawa bunga dan cicilan yang harus dibayar walaupun usaha sedang sepi.

```visual
{"id": "jenis_biaya", "jenis": "banding", "judul": "Biaya tetap dan berubah", "baris": ["Contoh"], "panel": [{"judul": "Tetap", "nilai": ["sewa, gaji pokok"], "nada": "info"}, {"judul": "Berubah", "nilai": ["harga pokok, kemasan"], "nada": "warn"}, {"judul": "Semi", "nilai": ["listrik, telepon"], "nada": "good"}]}
```

**Biaya tetap** tidak bergantung pada banyaknya penjualan dalam rentang tertentu, misalnya sewa dan gaji pokok. **Biaya berubah** naik turun mengikuti penjualan, terutama harga pokok barang.

Penyusutan membagi harga peralatan menjadi beban selama masa pakainya, sehingga laba tidak hanya anjlok pada tahun pembelian.

Contoh modal awal apotek: tempat dan renovasi, perizinan, peralatan, komputer dan perangkat lunak, persediaan awal, serta cadangan kas untuk beberapa bulan pertama. Bagian terakhir sering dilupakan, padahal pada bulan-bulan awal penjualan biasanya belum cukup menutup biaya.

Memisahkan uang usaha dari uang pribadi adalah aturan pertama. Tanpa pemisahan, laba tidak dapat diketahui dan modal kerja perlahan habis tanpa disadari.

Biaya semi tetap memiliki bagian yang tetap dan bagian yang berubah, misalnya listrik dengan beban dasar ditambah pemakaian. Untuk perhitungan titik impas, bagian itu biasanya dipisahkan atau diperkirakan.

Biaya yang sudah terlanjur dikeluarkan dan tidak bisa kembali tidak perlu memengaruhi keputusan ke depan. Yang dipertimbangkan ialah biaya dan pendapatan yang berubah akibat keputusan itu.

Biaya peluang juga layak dipikirkan. Uang yang dipakai membeli stok berlebih tidak bisa dipakai memperbaiki layanan, menambah jam buka, atau sekadar disimpan sebagai cadangan. Walaupun tidak tercatat dalam buku, biaya itu nyata.

Anggaran tahunan membantu membandingkan rencana dengan kenyataan. Bila sewa naik atau penjualan turun, penyimpangan terlihat cepat dan dapat dibahas.

Keputusan membeli atau menyewa peralatan juga soal keuangan. Membeli menguras kas sekaligus tetapi tidak menimbulkan pembayaran bulanan, sedangkan menyewa menjaga kas namun menambah beban tetap yang menaikkan titik impas. Pilihan bergantung pada seberapa sering alat dipakai dan seberapa kuat kas saat ini.

Pinjaman layak diambil bila tambahan laba yang diharapkan melebihi biaya bunga dengan cukup jarak, serta cicilannya tetap dapat dibayar pada bulan yang sepi.

Investasi dinilai juga dari waktu kembali modal, yaitu berapa lama sampai tambahan kas menutup pengeluaran awal. Layanan baru yang menguras dana besar dan baru kembali setelah sepuluh tahun perlu alasan yang kuat selain angka.

Catat juga alasan di balik setiap keputusan modal, berikut perkiraan yang dipakai. Setahun kemudian, perkiraan itu dibandingkan dengan kenyataan, dan keputusan berikutnya menjadi lebih baik.

## Harga jual

```visual
{"id": "harga_unsur", "jenis": "pasangan", "judul": "Unsur harga jual obat", "pasangan": [{"a": "HPP", "b": "harga perolehan"}, {"a": "Margin", "b": "persen tambahan"}, {"a": "Pajak", "b": "sesuai aturan"}, {"a": "Jasa", "b": "pelayanan resep"}, {"a": "Batas", "b": "harga eceran tertinggi"}]}
```

Harga jual harus menutup biaya perolehan barang, biaya usaha, pajak sesuai ketentuan, dan memberi laba yang wajar, tanpa melampaui **harga eceran tertinggi** bila berlaku.

```visual
{"id": "margin_markup", "jenis": "banding", "judul": "Margin dan markup", "baris": ["Dasar"], "panel": [{"judul": "Markup", "nilai": ["persen dari harga beli"], "nada": "info"}, {"judul": "Margin", "nilai": ["persen dari harga jual"], "nada": "warn"}, {"judul": "Akibat", "nilai": ["angka markup lebih besar"], "nada": "good"}]}
```

**Markup** dihitung dari harga beli, sedangkan **margin** dihitung dari harga jual. Barang dibeli dua puluh ribu dan dijual dua puluh lima ribu memiliki markup dua puluh lima persen tetapi margin dua puluh persen.

```visual
{"id": "kalk_harga", "jenis": "kalkulator", "judul": "Harga jual dengan markup", "input": [{"k": "h", "l": "Harga beli", "v": 20000, "u": "rupiah"}, {"k": "m", "l": "Markup", "v": 25, "u": "persen"}], "langkah": [], "hasil": {"l": "Harga jual", "f": "h*(100+m)/100", "u": "rupiah", "catatan": "Harga beli tambah markup."}, "contoh": [{"nama": "lain", "nilai": {"h": 40000, "m": 15}}]}
```

```visual
{"id": "cara_harga", "jenis": "alur", "judul": "Menentukan harga", "langkah": [{"t": "Hitung harga perolehan", "d": "", "nada": "info"}, {"t": "Tetapkan margin per kelompok", "d": "", "nada": "info"}, {"t": "Cek batas atas dan pesaing", "d": "", "nada": "warn"}, {"t": "Tinjau berkala", "d": "", "nada": "good"}]}
```

Margin tidak harus sama untuk semua barang. Obat yang sering dibeli dan mudah dibandingkan harganya sering diberi margin tipis, sedangkan barang lain dapat lebih tinggi selama tetap wajar.

Contoh menghitung dari margin: bila margin yang diinginkan dua puluh persen dan harga beli delapan puluh ribu, harga jual ialah delapan puluh ribu dibagi nol koma delapan, yaitu seratus ribu. Mengalikan delapan puluh ribu dengan satu koma dua hanya menghasilkan sembilan puluh enam ribu, margin yang sebenarnya lebih kecil.

Potongan harga mengurangi selisih lebih besar daripada yang tampak. Bila markup dua puluh lima persen, potongan sepuluh persen pada harga jual memangkas sekitar separuh selisih. Karena itu diskon dihitung dulu sebelum diumumkan.

Harga juga punya sisi pelayanan. Resep yang memerlukan peracikan dan konseling memiliki jasa yang layak dihargai, dan penetapannya sebaiknya terbuka bagi pasien.

Ketika harga beli naik, harga jual disesuaikan dengan memperhatikan batas yang berlaku dan kemampuan pasien, bukan sekadar mengalikan angka lama.

```visual
{"id": "kalk_margin", "jenis": "kalkulator", "judul": "Harga jual dari margin", "input": [{"k": "h", "l": "Harga beli", "v": 80000, "u": "rupiah"}, {"k": "m", "l": "Margin", "v": 20, "u": "persen"}], "langkah": [], "hasil": {"l": "Harga jual", "f": "h*100/(100-m)", "u": "rupiah", "catatan": "Dibagi satu kurang margin."}, "contoh": [{"nama": "lain", "nilai": {"h": 60000, "m": 25}}]}
```

Perbedaan dua cara ini sering menimbulkan salah paham saat pemilik meminta untung dua puluh persen. Tanyakan lebih dulu dua puluh persen dari apa. Dari harga beli atau dari harga jual, karena angka rupiahnya tidak sama.

Harga yang terlalu rendah tidak selalu menarik lebih banyak pelanggan. Bila orang memilih apotek karena dekat, ramah, dan obatnya lengkap, potongan besar hanya mengurangi selisih tanpa menambah penjualan. Uji dulu pada beberapa barang sebelum menerapkan luas.

Obat dengan harga yang dikendalikan pemerintah mengikuti batasnya. Selisih untuk barang itu sempit, sehingga pengelolaan stok yang efisien menjadi cara utama menjaga keuangan.

Daftar harga diperbarui segera setelah faktur baru masuk dengan harga berbeda, agar apotek tidak menjual di bawah harga perolehan tanpa sadar.

Pelanggan berhak tahu harga sebelum membayar. Harga yang jelas dan konsisten membangun kepercayaan yang nilainya lebih besar daripada selisih beberapa ribu rupiah.

## Laporan laba rugi

```visual
{"id": "tangga_laba", "jenis": "skema", "judul": "Dari penjualan ke laba: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"penjualan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pendapatan</text></g><g data-tip=\"laba kotor\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dikurangi HPP</text></g><g data-tip=\"laba bersih\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dikurangi beban</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga tangga"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"penjualan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pendapatan</text></g><g data-tip=\"laba kotor\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dikurangi HPP</text></g><g data-tip=\"laba bersih\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dikurangi beban</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Penjualan"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"penjualan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pendapatan</text></g><g data-tip=\"laba kotor\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dikurangi HPP</text></g><g data-tip=\"laba bersih\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dikurangi beban</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Kotor"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"penjualan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pendapatan</text></g><g data-tip=\"laba kotor\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dikurangi HPP</text></g><g data-tip=\"laba bersih\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dikurangi beban</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Bersih"]}]}
```

**Laporan laba rugi** merangkum pendapatan dan beban selama satu periode. Penjualan dikurangi harga pokok penjualan menghasilkan laba kotor, dikurangi beban usaha menghasilkan laba bersih.

```visual
{"id": "lr", "jenis": "pasangan", "judul": "Baris laporan laba rugi", "pasangan": [{"a": "Penjualan", "b": "uang dari barang dan jasa"}, {"a": "HPP", "b": "biaya barang terjual"}, {"a": "Laba kotor", "b": "penjualan kurang HPP"}, {"a": "Beban usaha", "b": "gaji, sewa, listrik"}, {"a": "Laba bersih", "b": "sisa setelah beban"}]}
```

```visual
{"id": "hpp_alur", "jenis": "alur", "judul": "Menghitung HPP", "langkah": [{"t": "Persediaan awal", "d": "", "nada": "info"}, {"t": "Tambah pembelian", "d": "", "nada": "info"}, {"t": "Kurangi persediaan akhir", "d": "", "nada": "warn"}, {"t": "Hasilnya HPP", "d": "", "nada": "good"}]}
```

**Harga pokok penjualan** atau HPP dihitung dari persediaan awal ditambah pembelian dikurangi persediaan akhir. Karena itu stok opname yang salah langsung mengubah laba yang dilaporkan.

```visual
{"id": "kalk_lb", "jenis": "kalkulator", "judul": "Laba bersih", "input": [{"k": "j", "l": "Penjualan", "v": 200, "u": "juta"}, {"k": "h", "l": "HPP", "v": 150, "u": "juta"}, {"k": "b", "l": "Beban", "v": 30, "u": "juta"}], "langkah": [], "hasil": {"l": "Laba bersih", "f": "j-h-b", "u": "juta", "catatan": "Penjualan kurang HPP dan beban."}, "contoh": [{"nama": "lain", "nilai": {"j": 300, "h": 220, "b": 50}}]}
```

Contoh laporan sebulan: penjualan dua ratus juta, persediaan awal seratus juta, pembelian seratus enam puluh juta, persediaan akhir seratus sepuluh juta. HPP seratus lima puluh juta, laba kotor lima puluh juta. Dengan beban tiga puluh juta, laba bersih sebelum pajak dua puluh juta.

Laporan dibaca bersama perbandingan. Laba yang turun dapat berasal dari penjualan turun, HPP naik karena harga beli atau barang hilang, atau beban membengkak. Memisahkan ketiganya menunjukkan tindakan yang berbeda.

Barang kedaluwarsa dan hilang mengecilkan persediaan akhir sehingga HPP membesar. Kebocoran di gudang akhirnya muncul sebagai laba yang menyusut.

Persen laba kotor terhadap penjualan dipantau dari bulan ke bulan sebagai tanda awal masalah.

Pencatatan yang disiplin adalah dasar semua hitungan. Penjualan tunai yang tidak dicatat, obat yang diambil keluarga tanpa nota, atau faktur yang hilang membuat laporan tidak mencerminkan kenyataan.

Perangkat lunak kasir membantu, tetapi hasilnya hanya sebaik data yang dimasukkan. Pemeriksaan acak antara kas di laci dan catatan harian mencegah selisih menumpuk.

Laporan laba rugi disusun secara rutin, bukan hanya akhir tahun. Laporan bulanan memberi kesempatan memperbaiki masalah ketika masih kecil, misalnya beban listrik yang melonjak karena lemari pendingin rusak.

Selain laba rugi ada neraca, yang memotret harta, utang, dan modal pada satu tanggal. Persediaan muncul di neraca sebagai harta, dan nilainya sama dengan yang dipakai menghitung HPP.

Laba kotor yang baik tetapi laba bersih tipis menandakan beban usaha terlalu besar untuk volume penjualan yang ada.

Bandingkan pula laporan dengan bulan yang sama tahun sebelumnya, karena penjualan obat sering mengikuti musim penyakit.

## Titik impas

```visual
{"id": "bep_alur", "jenis": "alur", "judul": "Mencari titik impas", "langkah": [{"t": "Pisahkan biaya", "d": "", "nada": "info"}, {"t": "Hitung kontribusi per rupiah", "d": "", "nada": "info"}, {"t": "Bagi biaya tetap", "d": "", "nada": "warn"}, {"t": "Bandingkan dengan target", "d": "", "nada": "good"}]}
```

**Titik impas** atau BEP adalah tingkat penjualan saat total pendapatan sama dengan total biaya, sehingga tidak untung dan tidak rugi.

```visual
{"id": "kalk_bep", "jenis": "kalkulator", "judul": "Titik impas dalam rupiah", "input": [{"k": "f", "l": "Biaya tetap", "v": 30, "u": "juta"}, {"k": "c", "l": "Margin kontribusi", "v": 25, "u": "persen"}], "langkah": [], "hasil": {"l": "Penjualan impas", "f": "f*100/c", "u": "juta", "catatan": "Biaya tetap dibagi rasio kontribusi."}, "contoh": [{"nama": "lain", "nilai": {"f": 45, "c": 30}}]}
```

Bila biaya tetap tiga puluh juta sebulan dan dari setiap seratus rupiah penjualan tersisa dua puluh lima rupiah setelah biaya berubah, penjualan impas seratus dua puluh juta. Bagian yang tersisa itu disebut **margin kontribusi**.

Dalam satuan, titik impas ialah biaya tetap dibagi kontribusi per unit. Hasilnya dipakai menilai apakah target penjualan realistis.

Contoh dalam unit: sebuah layanan pemeriksaan dijual dua puluh ribu dengan biaya bahan delapan ribu, sehingga kontribusinya dua belas ribu per pemeriksaan. Bila biaya tetap layanan itu enam juta sebulan, titik impas lima ratus pemeriksaan.

Titik impas mengandaikan harga dan biaya tetap selama rentang yang dihitung. Bila apotek menambah karyawan atau pindah tempat, biaya tetap berubah dan hitungan diulang.

Selisih antara penjualan nyata dan penjualan impas disebut batas aman. Makin besar, makin tahan usaha terhadap bulan sepi.

Kontribusi tiap produk berbeda. Mengganti penjualan dari produk berkontribusi tipis ke produk berkontribusi lebih baik dapat menurunkan titik impas, selama kebutuhan pasien tetap dipenuhi dan rekomendasi tidak didorong keuntungan semata.

Bila apotek menjual banyak jenis, titik impas dalam rupiah memakai rata-rata rasio kontribusi tertimbang, dan hasilnya berubah bila komposisi penjualan bergeser.

Contoh: biaya tetap empat puluh lima juta dengan rasio kontribusi tiga puluh persen memberi titik impas seratus lima puluh juta. Bila penjualan saat ini seratus delapan puluh juta, batas aman hanya tiga puluh juta, sehingga penurunan seperenam saja sudah menghapus laba.

Menurunkan biaya tetap, menaikkan kontribusi, atau menambah volume adalah tiga jalan menurunkan risiko. Masing-masing punya batas: sewa sulit diubah di tengah kontrak, harga dibatasi pasar, dan volume bergantung pada layanan yang dipercaya pelanggan.

Angka impas sebaiknya dihitung juga per hari buka, misalnya penjualan harian yang dibutuhkan, karena target harian lebih mudah dipantau oleh tim daripada angka bulanan.

## Arus kas

```visual
{"id": "kas_laba", "jenis": "banding", "judul": "Laba dan kas berbeda", "baris": ["Contoh"], "panel": [{"judul": "Laba", "nilai": ["dicatat saat penjualan"], "nada": "info"}, {"judul": "Kas", "nilai": ["uang benar masuk keluar"], "nada": "warn"}, {"judul": "Bahaya", "nilai": ["laba ada tapi tak mampu bayar"], "nada": "bad"}]}
```

Laba dan kas bukan hal yang sama. Penjualan kredit menambah laba sebelum uangnya diterima, dan pembelian stok besar menguras kas tanpa langsung mengurangi laba.

```visual
{"id": "arus", "jenis": "pasangan", "judul": "Kelompok arus kas", "pasangan": [{"a": "Operasi", "b": "jual beli harian"}, {"a": "Investasi", "b": "beli peralatan"}, {"a": "Pendanaan", "b": "pinjaman dan setoran"}, {"a": "Piutang", "b": "belum diterima"}, {"a": "Utang", "b": "belum dibayar"}]}
```

**Arus kas** dikelompokkan menjadi operasi, investasi, dan pendanaan. Usaha dapat mencetak laba tetapi tidak mampu membayar kewajiban jatuh tempo bila uangnya terkunci.

```visual
{"id": "jaga_kas", "jenis": "alur", "judul": "Menjaga kas sehat", "langkah": [{"t": "Proyeksikan masuk keluar", "d": "", "nada": "info"}, {"t": "Atur jatuh tempo", "d": "", "nada": "warn"}, {"t": "Tagih piutang", "d": "", "nada": "info"}, {"t": "Simpan cadangan", "d": "", "nada": "good"}]}
```

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Apotek untung tetapi uang kurang. Periksa apa?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Apakah piutang menumpuk?", "opsi": [{"t": "Ya", "ke": "x"}, {"t": "Tidak", "ke": "b"}]}, "x": {"hasil": "Percepat penagihan", "alasan": "Uang masih di luar.", "nada": "warn"}, "b": {"tanya": "Apakah uang terkunci di persediaan?", "opsi": [{"t": "Ya", "ke": "y"}, {"t": "Tidak", "ke": "c"}]}, "y": {"hasil": "Kurangi stok lambat", "alasan": "Bebaskan modal.", "nada": "warn"}, "c": {"tanya": "Adakah pembelian alat atau cicilan besar?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Sesuaikan jadwal dan pendanaan", "alasan": "Arus investasi.", "nada": "info"}, "e": {"hasil": "Periksa kebocoran dan pencatatan", "alasan": "Cari selisih.", "nada": "bad"}}}
```

> [!klinis] Layanan bergantung pada kas
> Kas yang habis membuat obat penting tidak terbeli.

> [!warning] Diskon bukan selalu hemat
> Barang yang kedaluwarsa tidak pernah murah.

Proyeksi kas disusun per minggu atau bulan: saldo awal, perkiraan uang masuk, daftar pembayaran yang jatuh tempo, dan saldo akhir. Bila saldo diperkirakan minus, tindakan diambil sebelum terjadi, misalnya menunda pembelian tidak mendesak atau berunding dengan pemasok.

Piutang dari penjamin atau perusahaan yang dibayar belakangan dicatat dengan tanggal tagih. Piutang lama makin sulit ditagih.

Utang kepada pemasok memberi jeda yang bermanfaat, tetapi melewati jatuh tempo dapat menghentikan pengiriman, sehingga pasien ikut terdampak.

Rasio sederhana berupa aset lancar dibagi kewajiban lancar memberi gambaran kemampuan membayar jangka pendek, dengan catatan bahwa persediaan lambat tidak secepat itu menjadi uang.

Arus kas operasi yang negatif berbulan-bulan adalah tanda bahaya walaupun laporan masih berlaba. Sebaliknya arus kas positif karena pinjaman bukan tanda usaha sehat.

Cadangan kas yang wajar sering disebut cukup untuk beberapa bulan biaya tetap. Besarnya disesuaikan dengan kestabilan penjualan dan kecepatan penerimaan dari penjamin.

## Penerapan: kembali ke apotek yang berlaba tetapi kekurangan uang

Laba tercatat karena obat yang terjual memberi selisih, tetapi uangnya sudah dipakai membeli stok besar yang belum terjual. Perbaikannya: susun proyeksi kas, beli bertahap, atur jatuh tempo, tagih piutang, dan pantau perputaran persediaan.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: diskon besar menarik", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Pemasok menawarkan diskon bila beli stok setahun. Langkah?", "opsi": [{"t": "Bandingkan hemat dengan biaya simpan, kedaluwarsa, dan kas", "ke": "b"}, {"t": "Ambil karena diskon besar", "ke": "x1"}]}, "x1": {"hasil": "Berisiko", "alasan": "Kas bisa habis dan barang kedaluwarsa.", "nada": "bad"}, "b": {"tanya": "Kas hanya cukup untuk tiga bulan operasi. Lalu?", "opsi": [{"t": "Negosiasikan pengiriman bertahap dengan harga sama", "ke": "c"}, {"t": "Tunda bayar gaji", "ke": "x2"}]}, "x2": {"hasil": "Keliru", "alasan": "Merusak kepercayaan dan melanggar kewajiban.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Hemat tanpa mengunci kas.", "nada": "good"}}}
```

Setelah tiga bulan, periksa apakah saldo terendah membaik, apakah piutang tertagih, dan apakah perputaran persediaan naik. Tiga tanda itu lebih jujur daripada laba satu bulan.

Diskusikan temuan dengan pemilik memakai satu halaman: saldo terendah bulan depan, stok yang paling lama diam, dan tiga pembelian terbesar yang bisa ditunda. Percakapan yang berangkat dari angka lebih mudah menghasilkan keputusan.

## Sudut Dokter

Dokter yang bekerja sama dengan apotek memahami mengapa ketersediaan obat bergantung pada kesehatan keuangan, sehingga perubahan peresepan besar sebaiknya diberitahukan.

Dokter juga dapat membantu dengan memberi tahu rencana kegiatan yang akan menaikkan permintaan obat tertentu, sehingga apotek menyiapkan kas dan stok pada waktunya.

## Sudut Apoteker

Apoteker pengelola memantau margin, laba rugi, titik impas, dan kas, serta menimbang setiap keputusan pembelian terhadap pelayanan pasien.

Keputusan membuka layanan baru, menambah jam buka, atau mengikuti program penjaminan ditimbang dengan hitungan titik impas dan dampaknya pada kas, bukan hanya harapan penjualan.

Keduanya dapat menyepakati daftar obat yang harus selalu tersedia, sehingga penghematan tidak pernah memotong kebutuhan pasien yang sama sekali tidak dapat ditunda.

## Pola kasus high-yield {highyield}

- Markup dari beli, margin dari jual.
- HPP: awal tambah beli kurang akhir.
- BEP: biaya tetap dibagi rasio kontribusi.
- Laba tidak sama dengan kas.
- Stok besar mengunci kas.
- Diskon ditimbang terhadap risiko.

## Flashcard {kartu}

- [modal dan biaya] Apa dana untuk membeli peralatan? :: Modal investasi usaha
- [modal dan biaya] Apa dana persediaan dan harian? :: Modal kerja usaha
- [modal dan biaya] Apa contoh biaya bersifat tetap? :: Sewa dan gaji pokok
- [modal dan biaya] Apa contoh biaya bersifat berubah? :: Harga pokok barang
- [modal dan biaya] Apa akibat pinjaman saat sepi? :: Cicilan tetap harus dibayar
- [modal dan biaya] Apa tujuan mencatat penyusutan alat? :: Membagi harga selama pakai
- [modal dan biaya] Apa sumber modal selain pemilik? :: Mitra atau pinjaman
- [modal dan biaya] Apa listrik termasuk biaya apa? :: Biaya semi tetap
- [harga jual] Apa dasar perhitungan angka markup? :: Harga beli barang
- [harga jual] Apa dasar perhitungan angka margin? :: Harga jual barang
- [harga jual] Apa batas atas harga obat? :: Harga eceran tertinggi
- [harga jual] Apa unsur wajib ditutup harga? :: Perolehan biaya dan laba
- [harga jual] Apa markup beli dijual lebih? :: Selisih dibagi harga beli
- [harga jual] Apa margin barang sering dibanding? :: Cenderung lebih tipis
- [harga jual] Apa harga perlu dilakukan berkala? :: Ditinjau kembali secara rutin
- [harga jual] Apa angka lebih besar biasanya? :: Markup dibanding margin
- [laporan laba rugi] Apa rumus laba kotor sederhana? :: Penjualan kurang harga pokok
- [laporan laba rugi] Apa rumus laba bersih usaha? :: Laba kotor kurang beban
- [laporan laba rugi] Apa rumus harga pokok penjualan? :: Awal tambah beli kurang akhir
- [laporan laba rugi] Apa periode laporan laba rugi? :: Satu rentang waktu tertentu
- [laporan laba rugi] Apa akibat opname keliru pada? :: Laba yang salah dilaporkan
- [laporan laba rugi] Apa contoh beban usaha apotek? :: Gaji sewa dan listrik
- [laporan laba rugi] Apa singkatan harga pokok penjualan? :: HPP barang terjual
- [laporan laba rugi] Apa persediaan akhir lebih besar? :: HPP menjadi lebih kecil
- [titik impas] Apa arti titik impas usaha? :: Tidak untung tidak rugi
- [titik impas] Apa singkatan bahasa Inggris impas? :: BEP break even point
- [titik impas] Apa rumus impas dalam rupiah? :: Biaya tetap bagi rasio
- [titik impas] Apa rumus impas dalam unit? :: Biaya tetap bagi kontribusi
- [titik impas] Apa arti margin kontribusi penjualan? :: Sisa setelah biaya berubah
- [titik impas] Apa pengaruh biaya tetap naik? :: Titik impas ikut naik
- [titik impas] Apa pengaruh margin kontribusi naik? :: Titik impas jadi turun
- [titik impas] Apa kegunaan angka impas itu? :: Menilai target realistis
- [arus kas] Apa beda laba dengan kas? :: Kas uang benar bergerak
- [arus kas] Apa tiga kelompok arus kas? :: Operasi investasi pendanaan
- [arus kas] Apa akibat penjualan secara kredit? :: Laba ada uang belum
- [arus kas] Apa akibat stok dibeli besar? :: Kas terkunci dalam barang
- [arus kas] Apa alat memperkirakan uang masuk? :: Proyeksi arus kas
- [arus kas] Apa pinjaman termasuk arus apa? :: Arus kas pendanaan
- [arus kas] Apa beli lemari termasuk arus? :: Arus kas investasi
- [arus kas] Apa disiapkan untuk keadaan darurat? :: Cadangan uang tunai
