<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Memeriksa dan memutuskan penerimaan barang.
- Menata obat dengan FEFO dan aturan penyimpanan khusus.
- Menjaga rantai dingin dan menangani penyimpangan suhu.
- Membandingkan sistem distribusi di rumah sakit.
- Menjalankan pemusnahan obat sesuai tata cara.

## Kasus pembuka

Pagi hari, petugas mendapati lemari es vaksin menunjukkan dua belas derajat. Listrik sempat padam semalam, tidak ada yang tahu berapa lama. Vaksin tampak sama seperti biasa, dan jadwal imunisasi dimulai satu jam lagi.

Apakah vaksin itu boleh dipakai?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Simpan dan salurkan", "d": "mutu terjaga", "anak": [{"t": "Terima", "d": "periksa", "anak": [{"t": "Faktur"}]}, {"t": "Tata", "d": "FEFO", "anak": [{"t": "Rak"}]}, {"t": "Dingin", "d": "suhu", "anak": [{"t": "2 sampai 8"}]}, {"t": "Distribusi", "d": "ke unit", "anak": [{"t": "UDD"}]}, {"t": "Musnah", "d": "berita acara", "anak": [{"t": "Saksi"}]}]}}
```

Obat yang dibeli dengan benar masih bisa rusak di gudang. Suhu, cahaya, kelembapan, tata letak, dan cara penyaluran menentukan apakah pasien menerima obat yang mutunya utuh.

```visual
{"id": "alur_s", "jenis": "skema", "judul": "Perjalanan barang: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"periksa\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Terima</text></g><g data-tip=\"jaga mutu\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Simpan</text></g><g data-tip=\"ke pasien\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Salurkan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga tahap"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"periksa\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Terima</text></g><g data-tip=\"jaga mutu\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Simpan</text></g><g data-tip=\"ke pasien\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Salurkan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Terima"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"periksa\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Terima</text></g><g data-tip=\"jaga mutu\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Simpan</text></g><g data-tip=\"ke pasien\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Salurkan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Simpan"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"periksa\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Terima</text></g><g data-tip=\"jaga mutu\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Simpan</text></g><g data-tip=\"ke pasien\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Salurkan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Salurkan"]}]}
```

Bab ini mengikuti perjalanan barang dari pintu gudang sampai tangan pasien, lalu akhir masa pakainya.

Cara mudah mengingat isi bab ini ialah mengikuti satu dus vaksin. Dus itu diturunkan dari kendaraan, dibuka di meja penerimaan, dimasukkan ke lemari pendingin, dikeluarkan untuk poli, disuntikkan kepada anak, dan sisa yang tak terpakai suatu hari harus dimusnahkan. Di setiap perpindahan ada orang, dokumen, dan peluang kesalahan.

Prosedur tertulis membuat pekerjaan tidak bergantung pada ingatan satu orang. Petugas baru dapat mengerjakan hal yang sama dengan cara yang sama, dan bila ada masalah, titik putusnya dapat ditemukan.

Prinsip yang berulang sepanjang bab ialah ketertelusuran. Setiap produk harus bisa dijawab dari mana asalnya, di mana disimpan, kepada siapa diberikan, dan bagaimana akhirnya.

Sepanjang bab, tanyakan tiga hal pada setiap langkah: apa yang bisa salah di sini, bagaimana kita akan tahu, dan apa yang dilakukan bila terjadi. Lemari yang hangat semalam menjadi masalah besar terutama karena pertanyaan kedua tidak punya jawaban sampai pagi.

Ruang penyimpanan yang baik bersih, terang, berventilasi, terlindung dari sinar matahari langsung, dan hanya dapat dimasuki orang yang berwenang. Suhu dan kelembapannya dicatat, karena tablet pun dapat rusak di ruang yang panas dan lembap.

Satu hal lagi perlu dipegang: penyimpanan dan distribusi bukan pekerjaan gudang saja. Perawat yang menaruh insulin di meja, dokter yang meminta obat mendadak, dan pasien yang menyimpan sirup di mobil panas ikut menentukan apakah mutu obat bertahan sampai dipakai.

Bab ini juga menyambung bab sebelumnya. Rencana yang tepat menentukan berapa banyak barang masuk gudang, dan gudang yang tertata menentukan berapa banyak yang benar-benar sampai ke pasien. Kebocoran di tahap ini membuat perencanaan berikutnya ikut keliru, karena angka pemakaian bercampur dengan barang rusak dan hilang.

Karena itu angka barang rusak dan hilang sebaiknya dicatat terpisah, lengkap dengan sebabnya, agar dapat diperbaiki dan tidak tersembunyi di dalam angka pemakaian.

## Penerimaan

```visual
{"id": "periksa", "jenis": "alur", "judul": "Memeriksa barang datang", "langkah": [{"t": "Cocokkan dokumen", "d": "", "nada": "info"}, {"t": "Hitung dan cek fisik", "d": "", "nada": "info"}, {"t": "Catat bets dan kedaluwarsa", "d": "", "nada": "warn"}, {"t": "Terima atau tolak", "d": "", "nada": "good"}]}
```

**Penerimaan** ialah titik terakhir untuk menolak barang bermasalah sebelum tanggung jawab berpindah. Petugas mencocokkan pesanan, faktur, dan fisik barang: nama, kekuatan, bentuk sediaan, jumlah, nomor bets, tanggal kedaluwarsa, dan kondisi kemasan.

Produk dingin diperiksa suhunya saat tiba, bukan setelah tersimpan.

```visual
{"id": "tolak", "jenis": "banding", "judul": "Keputusan penerimaan", "baris": ["Contoh"], "panel": [{"judul": "Terima", "nilai": ["sesuai pesanan, mutu baik"], "nada": "good"}, {"judul": "Tolak", "nilai": ["rusak, segel terbuka"], "nada": "bad"}, {"judul": "Karantina", "nilai": ["meragukan, menunggu cek"], "nada": "warn"}]}
```

Barang rusak, segel terbuka, label tidak terbaca, atau sisa masa pakai di bawah kesepakatan ditolak. Barang yang meragukan masuk **karantina**: dipisahkan dan diberi tanda sampai ada keputusan.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Barang datang meragukan. Apa tindakan?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Apakah segel dan kemasan utuh?", "opsi": [{"t": "Tidak", "ke": "x"}, {"t": "Ya", "ke": "b"}]}, "x": {"hasil": "Tolak dan catat", "alasan": "Mutu tidak terjamin.", "nada": "bad"}, "b": {"tanya": "Apakah dokumen dan jumlah cocok?", "opsi": [{"t": "Tidak", "ke": "y"}, {"t": "Ya", "ke": "c"}]}, "y": {"hasil": "Catat selisih, klarifikasi", "alasan": "Sebelum ditandatangani.", "nada": "warn"}, "c": {"tanya": "Perlu suhu dingin dan suhunya terjaga?", "opsi": [{"t": "Ragu", "ke": "z"}, {"t": "Baik", "ke": "d"}]}, "z": {"hasil": "Karantina dan hubungi pemasok", "alasan": "Jangan dipakai dulu.", "nada": "warn"}, "d": {"hasil": "Terima dan simpan", "alasan": "Catat bets.", "nada": "good"}}}
```

Setiap penerimaan dicatat pada kartu stok atau sistem komputer, lengkap dengan bets, sehingga produk dapat ditelusuri bila kelak ditarik.

Penerimaan sebaiknya dilakukan di area yang terpisah dari rak penyimpanan, sehingga barang yang belum diperiksa tidak bercampur dengan stok. Dua orang memeriksa barang bernilai tinggi atau berisiko, dan tanda tangan diberikan setelah hitungan selesai, bukan sebelumnya.

Bila ada selisih atau kerusakan, catat saat itu juga pada dokumen pengantar dan minta pengirim ikut menandatangani. Klaim yang disampaikan berhari-hari kemudian sulit dibuktikan.

Contoh pemeriksaan: pesanan seratus ampul, faktur menyebut seratus, tetapi dus berisi sembilan puluh enam dan dua ampul retak. Yang diterima baik ialah sembilan puluh empat, dan selisih enam dicatat sebagai kekurangan serta kerusakan.

Kartu stok mencatat setiap keluar masuk beserta sisa, nomor bets, dan tanggal kedaluwarsa. Pada sistem komputer, pemindaian kode batang mengurangi salah ketik, tetapi tetap memerlukan pemeriksaan fisik sesekali.

Barang konsinyasi atau titipan diberi tanda tersendiri agar tidak tercampur dengan milik fasilitas saat dihitung dan dibayar.

Produk yang ditarik pabrik atau otoritas dicari dengan nomor bets dari catatan penerimaan dan pengeluaran. Bila sudah sampai ke pasien, tindakannya ditentukan bersama berdasarkan tingkat risikonya. Tanpa catatan bets, satu-satunya pilihan adalah menarik semuanya atau berharap.

Pengembalian barang dari ruangan ke apotek juga diperiksa. Obat yang kemasannya rusak, suhunya tidak terjamin, atau asalnya tidak jelas tidak dimasukkan kembali ke stok siap pakai.

Penerimaan di luar jam kerja juga perlu aturan: siapa yang berwenang menerima, di mana barang disimpan sementara, dan kapan diperiksa ulang oleh apoteker. Barang dingin tidak boleh menunggu di meja sampai pagi, sehingga petugas jaga harus tahu tempatnya dan mencatat jam masuknya.

Dokumen asli disimpan berurutan menurut tanggal agar mudah dicari saat audit atau saat ada sengketa dengan pemasok.

Bila ragu, lebih baik menahan barang di karantina sehari daripada menyalurkannya lalu harus menarik kembali dari banyak pasien.

## Tata letak dan FEFO

```visual
{"id": "tata", "jenis": "pasangan", "judul": "Cara menata", "pasangan": [{"a": "Bentuk sediaan", "b": "padat, cair, salep"}, {"a": "Alfabetis", "b": "mudah dicari"}, {"a": "Terapi", "b": "menurut golongan"}, {"a": "FEFO", "b": "kedaluwarsa dulu keluar"}, {"a": "FIFO", "b": "datang dulu keluar"}]}
```

Obat ditata agar mudah dicari dan tidak mudah tertukar: menurut bentuk sediaan, golongan terapi, dan abjad. Yang terpenting ialah **FEFO**, first expired first out, yaitu yang paling cepat kedaluwarsa dikeluarkan lebih dulu. **FIFO** mengeluarkan yang datang lebih dulu, berguna bila tanggal kedaluwarsanya serupa.

```visual
{"id": "khusus", "jenis": "pasangan", "judul": "Penyimpanan khusus", "pasangan": [{"a": "Narkotika", "b": "lemari terkunci ganda"}, {"a": "LASA", "b": "tanda dan jarak"}, {"a": "Risiko tinggi", "b": "label peringatan"}, {"a": "Mudah terbakar", "b": "area terpisah"}, {"a": "B3", "b": "lembar data keamanan"}]}
```

Obat yang nama atau rupanya mirip disebut **LASA** dan diberi penanda serta jarak. Obat risiko tinggi diberi label peringatan. Narkotika dan psikotropika disimpan dalam lemari khusus terkunci dengan pencatatan ketat. Bahan mudah terbakar ditaruh terpisah.

Obat tidak diletakkan langsung di lantai atau menempel dinding. Sirkulasi udara, kebersihan, dan pengendalian hama dijaga.

Penataan juga memperhatikan alur kerja. Obat yang paling sering diambil diletakkan di tempat yang mudah dijangkau, obat berat di bagian bawah, dan jarak antar rak cukup untuk troli. Setiap rak diberi label lokasi yang sama dengan catatan pada sistem.

Pemeriksaan tanggal kedaluwarsa dilakukan rutin, misalnya tiap bulan. Produk yang mendekati batas diberi tanda warna, lalu diprioritaskan pakai atau dikembalikan.

Kemasan yang sudah dibuka memiliki batas pakai sendiri yang lebih pendek daripada tanggal pada label. Tanggal pembukaan dan batas pakainya ditulis di wadah, misalnya pada vial dosis ganda dan sirup yang sudah diencerkan.

Stok opname berkala membandingkan jumlah fisik dengan catatan. Selisih ditelusuri, bukan sekadar disesuaikan angkanya.

```visual
{"id": "kalk_opname", "jenis": "kalkulator", "judul": "Selisih stok opname", "input": [{"k": "c", "l": "Catatan", "v": 200, "u": "box"}, {"k": "f", "l": "Fisik", "v": 194, "u": "box"}], "langkah": [], "hasil": {"l": "Selisih", "f": "c-f", "u": "box", "catatan": "Catatan dikurangi fisik."}, "contoh": [{"nama": "lain", "nilai": {"c": 500, "f": 480}}]}
```

Selisih antara catatan dan fisik dapat berasal dari salah tulis, salah satuan, pengeluaran yang belum dicatat, barang rusak, atau kehilangan. Untuk obat yang diawasi ketat, selisih sekecil apa pun ditelusuri dan dilaporkan sesuai ketentuan.

Contoh FEFO: ada dua bets sirup yang sama, bets pertama datang bulan lalu dengan kedaluwarsa dua tahun lagi, bets kedua datang kemarin dengan kedaluwarsa enam bulan lagi. Menurut FEFO, bets kedua dikeluarkan dulu walaupun datang belakangan. Menurut FIFO, yang pertama keluar, dan bets kedua berisiko terbuang.

Obat LASA dapat ditulis dengan huruf kapital pada bagian nama yang berbeda, misalnya pada label rak, sehingga mata menangkap perbedaannya. Pemisahan rak saja tidak cukup bila kemasannya nyaris sama.

Gudang yang rapi memudahkan pemeriksaan. Bila petugas dapat menemukan produk tertentu dalam satu menit, lengkap dengan bets dan tanggalnya, tata letaknya bekerja. Bila harus membongkar tumpukan, kesalahan tinggal menunggu waktu.

Ruang untuk barang ditolak, ditarik, dan kedaluwarsa dipisahkan secara jelas dari stok aktif, diberi label, dan hanya boleh diambil dengan dokumen.

Jarak antar rak, ventilasi, dan jalur evakuasi juga bagian dari tata letak. Alat pemadam diletakkan dekat area bahan mudah terbakar, dan petugas tahu cara memakainya. Obat yang tumpah ditangani sesuai lembar data keamanannya.

Akses ke gudang dibatasi dan dicatat. Kunci lemari narkotika tidak ditinggalkan di laci, dan serah terima kunci antarshift ditulis.

Denah gudang yang ditempel di dekat pintu membantu petugas pengganti menemukan produk tanpa bertanya, terutama pada malam hari ketika petugas tetap tidak ada.

## Rantai dingin

```visual
{"id": "dingin_s", "jenis": "skema", "judul": "Rantai dingin: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"dingin\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pabrik</text></g><g data-tip=\"kotak pendingin\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kirim</text></g><g data-tip=\"lemari es\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Unit</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tak boleh putus"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"dingin\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pabrik</text></g><g data-tip=\"kotak pendingin\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kirim</text></g><g data-tip=\"lemari es\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Unit</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Pabrik"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"dingin\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pabrik</text></g><g data-tip=\"kotak pendingin\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kirim</text></g><g data-tip=\"lemari es\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Unit</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Perjalanan"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"dingin\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pabrik</text></g><g data-tip=\"kotak pendingin\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kirim</text></g><g data-tip=\"lemari es\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Unit</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Unit"]}]}
```

**Rantai dingin** adalah rangkaian penyimpanan dan pengiriman pada suhu yang ditetapkan dari pabrik sampai pemakaian. Vaksin, insulin, dan sejumlah produk biologis umumnya disimpan dua sampai delapan derajat. Suhu mengikuti label masing-masing produk.

```visual
{"id": "kondisi", "jenis": "banding", "judul": "Suhu penyimpanan", "baris": ["Rentang"], "panel": [{"judul": "Beku", "nilai": ["di bawah nol"], "nada": "info"}, {"judul": "Dingin", "nilai": ["2 sampai 8 derajat"], "nada": "warn"}, {"judul": "Sejuk ruang", "nilai": ["sesuai label"], "nada": "good"}]}
```

```visual
{"id": "pantau", "jenis": "alur", "judul": "Memantau suhu", "langkah": [{"t": "Termometer di tempat tepat", "d": "", "nada": "info"}, {"t": "Catat dua kali sehari", "d": "", "nada": "info"}, {"t": "Suhu menyimpang", "d": "", "nada": "bad"}, {"t": "Tindak dan laporkan", "d": "", "nada": "good"}]}
```

Termometer diletakkan di bagian tengah, suhu dicatat sedikitnya dua kali sehari, dan alat dikalibrasi berkala. Produk tidak ditaruh di pintu lemari es karena suhu di sana berubah-ubah.

```visual
{"id": "kalk_suhu", "jenis": "kalkulator", "judul": "Kepatuhan pencatatan suhu", "input": [{"k": "c", "l": "Catatan terisi", "v": 54, "u": "kali"}, {"k": "s", "l": "Seharusnya", "v": 60, "u": "kali"}], "langkah": [], "hasil": {"l": "Persen", "f": "c*100/s", "u": "persen", "catatan": "Terisi dibagi seharusnya."}, "contoh": [{"nama": "lain", "nilai": {"c": 40, "s": 60}}]}
```

Beberapa vaksin rusak bila membeku, sehingga dingin berlebih sama berbahayanya dengan panas. Indikator pada vial vaksin membantu menilai paparan panas.

```visual
{"id": "listrik", "jenis": "alur", "judul": "Saat listrik padam", "langkah": [{"t": "Jangan buka lemari es", "d": "", "nada": "warn"}, {"t": "Pantau suhu", "d": "", "nada": "info"}, {"t": "Pindah ke kotak dingin", "d": "", "nada": "warn"}, {"t": "Nilai produk sebelum dipakai", "d": "", "nada": "bad"}]}
```

Saat mengirim produk dingin, dipakai kotak berinsulasi dengan bantalan pendingin yang disusun sesuai petunjuk agar produk tidak menyentuh es langsung. Indikator suhu disertakan, dan waktu berangkat serta tiba dicatat.

Lemari pendingin vaksin tidak dipakai untuk makanan atau minuman. Pintu yang sering dibuka menaikkan suhu dan menambah peluang salah ambil.

Bila suhu menyimpang, informasi yang dikumpulkan ialah suhu tertinggi atau terendah, perkiraan lama, produk yang terpapar, dan tindakan yang sudah diambil. Tanpa data itu, pabrik sulit memberi saran apakah produk masih layak.

Memuat lemari pendingin juga ada aturannya. Beri ruang di antara kotak agar udara dingin beredar, jangan memenuhi sampai rapat, dan letakkan vaksin yang peka beku jauh dari sumber dingin. Botol air di bagian bawah membantu menahan suhu saat pintu dibuka.

Satu orang ditunjuk bertanggung jawab atas rantai dingin setiap hari, termasuk akhir pekan, dengan pengganti yang jelas. Alarm suhu yang berbunyi tanpa penerima sama dengan tidak ada alarm.

Penyimpangan suhu singkat saat pintu dibuka berbeda dengan penyimpangan berjam-jam. Perekam suhu otomatis membantu menjawab berapa lama dan seberapa jauh, sehingga keputusan tidak bergantung pada tebakan.

Latihan simulasi listrik padam sesekali mengungkap masalah kecil, seperti kotak pendingin yang hilang atau nomor telepon yang sudah tidak aktif.

Insulin yang sedang dipakai pasien sering boleh disimpan di suhu ruang untuk waktu terbatas, sedangkan cadangannya tetap dingin. Aturan semacam ini berbeda antarproduk, sehingga leaflet menjadi rujukan dan pasien diberi tahu dengan jelas.

Saat vaksin dibawa ke kegiatan di luar gedung, wadah pendingin dibuka hanya seperlunya dan sisa vial diperlakukan sesuai pedoman program, bukan otomatis dikembalikan ke lemari.

## Sistem distribusi

```visual
{"id": "sistem", "jenis": "banding", "judul": "Sistem distribusi", "baris": ["Ciri"], "panel": [{"judul": "Persediaan ruangan", "nilai": ["cepat, sulit diawasi"], "nada": "warn"}, {"judul": "Resep perorangan", "nilai": ["ditinjau, lambat"], "nada": "info"}, {"judul": "Dosis unit", "nilai": ["siap minum, aman"], "nada": "good"}]}
```

**Distribusi** menyalurkan obat dari gudang atau apotek ke ruangan dan pasien. Persediaan di ruangan membuat obat cepat diambil tetapi sulit diawasi. Resep perorangan memberi kesempatan ditinjau. **Dosis unit** menyiapkan obat per waktu minum untuk tiap pasien.

```visual
{"id": "udd", "jenis": "alur", "judul": "Dosis unit harian", "langkah": [{"t": "Resep ditinjau apoteker", "d": "", "nada": "info"}, {"t": "Obat disiapkan per waktu", "d": "", "nada": "info"}, {"t": "Diperiksa ulang", "d": "", "nada": "warn"}, {"t": "Diberikan perawat", "d": "", "nada": "good"}]}
```

Dosis unit mengurangi kesalahan dan sisa obat, tetapi membutuhkan tenaga dan ruang lebih. Banyak rumah sakit memakai gabungan, dengan persediaan darurat di ruangan tertentu yang diawasi.

```visual
{"id": "aman", "jenis": "pasangan", "judul": "Pencegah salah beri", "pasangan": [{"a": "Benar pasien", "b": "dua identitas"}, {"a": "Benar obat", "b": "cocok resep"}, {"a": "Benar dosis", "b": "hitung ulang"}, {"a": "Benar waktu", "b": "jadwal"}, {"a": "Benar rute", "b": "oral atau suntik"}]}
```

Sebelum obat diberikan, dipastikan lima hal benar: pasien, obat, dosis, waktu, dan rute. Identitas pasien diperiksa dengan sedikitnya dua penanda.

Dalam sistem dosis unit, obat dikemas dengan label nama pasien, obat, dosis, dan waktu. Obat yang tidak jadi diminum dikembalikan ke apotek dengan keterangan alasan, sehingga pola penghentian atau penolakan terlihat.

Persediaan darurat seperti kit henti jantung disegel, diperiksa berkala, dan diisi kembali segera setelah dipakai. Daftar isinya ditetapkan bersama tim medis.

Di luar rumah sakit, apotek menyerahkan obat dengan penjelasan cara pakai, cara simpan, dan apa yang harus diperhatikan, karena tahap penyimpanan berlanjut di rumah pasien.

Distribusi yang baik juga memperhatikan waktu. Obat yang jadwalnya ketat, seperti antibiotik dan obat kejang, harus sampai sebelum jam pemberian. Bila sistem terlalu lambat, ruangan akan menimbun cadangan sendiri yang tidak tercatat.

Rekonsiliasi obat saat pasien pindah ruangan mencegah obat terlewat atau terduplikasi, terutama bila daftar di ruang asal dan tujuan berbeda.

Ukuran mutu distribusi antara lain persentase obat yang terlambat, jumlah kesalahan penyiapan yang tertangkap saat pemeriksaan ulang, dan jumlah obat yang dikembalikan. Angka itu dikumpulkan tanpa menyalahkan agar orang mau melaporkan.

Pemberian obat dicatat segera setelah dilakukan, bukan dirapel di akhir jaga. Catatan yang tertunda membuat dosis bisa diberikan dua kali atau terlewat.

Keluhan dari ruangan tentang obat yang datang terlambat atau keliru diberi jalur pelaporan yang mudah, sehingga masalah kecil diperbaiki sebelum menjadi kejadian yang mencelakakan.

## Pemusnahan

```visual
{"id": "kembali", "jenis": "banding", "judul": "Nasib obat bermasalah", "baris": ["Tindakan"], "panel": [{"judul": "Dekat kedaluwarsa", "nilai": ["retur atau pakai dulu"], "nada": "warn"}, {"judul": "Kedaluwarsa", "nilai": ["pisahkan dan musnahkan"], "nada": "bad"}, {"judul": "Ditarik", "nilai": ["hentikan dan kumpulkan"], "nada": "bad"}]}
```

Obat kedaluwarsa, rusak, atau ditarik segera dipisahkan dan diberi tanda agar tidak tersalurkan. Bila perjanjian memungkinkan, barang dikembalikan kepada pemasok.

```visual
{"id": "musnah", "jenis": "alur", "judul": "Pemusnahan", "langkah": [{"t": "Inventarisasi dan pisahkan", "d": "", "nada": "info"}, {"t": "Ajukan dan jadwalkan", "d": "", "nada": "info"}, {"t": "Disaksikan", "d": "", "nada": "warn"}, {"t": "Berita acara", "d": "", "nada": "good"}]}
```

**Pemusnahan** dilakukan sesuai jenis bahan dan peraturan, disaksikan pihak yang ditentukan, dan dicatat dalam berita acara. Narkotika dan psikotropika memiliki tata cara khusus. Obat tidak dibuang ke saluran air atau tempat sampah biasa karena dapat mencemari lingkungan atau disalahgunakan.

```visual
{"id": "kalk_isi", "jenis": "kalkulator", "judul": "Nilai kedaluwarsa terhadap stok", "input": [{"k": "k", "l": "Nilai kedaluwarsa", "v": 5, "u": "juta"}, {"k": "s", "l": "Nilai stok", "v": 500, "u": "juta"}], "langkah": [], "hasil": {"l": "Persen", "f": "k*100/s", "u": "persen", "catatan": "Bagian yang terbuang."}, "contoh": [{"nama": "lain", "nilai": {"k": 12, "n": 400, "s": 400}}]}
```

Nilai barang yang dimusnahkan dibaca sebagai umpan balik bagi perencanaan. Angka yang tinggi menandakan jumlah atau pilihan obat perlu dikoreksi.

> [!klinis] Rupa bukan bukti mutu
> Vaksin rusak sering tampak sama dengan yang baik.

> [!warning] Jangan asal dibekukan
> Beberapa vaksin kehilangan khasiat bila membeku.

Pemusnahan juga menyangkut kemasan dan dokumen. Label pada wadah bekas dirusak agar tidak dipakai ulang oleh pihak yang tidak berhak. Limbah bahan sitotoksik, antibiotik, dan produk biologis memerlukan wadah dan pengolahan khusus yang umumnya diserahkan kepada pengolah berizin.

Berita acara memuat nama produk, jumlah, bets, alasan, cara, tempat, tanggal, dan nama saksi. Arsipnya disimpan untuk keperluan audit.

Sisa obat milik pasien di rumah dapat dikumpulkan melalui program pengembalian obat bila tersedia, agar tidak dipakai ulang sembarangan.

## Penerapan: kembali ke lemari vaksin

Jangan dipakai dan jangan dibuang terlebih dulu. Pisahkan, beri tanda, catat suhu dan perkiraan waktu padam, lalu hubungi penanggung jawab program atau pabrik. Periksa indikator vial. Keputusan pakai atau tidak ditulis beserta dasarnya.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: lemari vaksin hangat semalam", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Pagi hari termometer menunjukkan 12 derajat. Langkah pertama?", "opsi": [{"t": "Karantina vaksin dan catat, jangan buang dulu", "ke": "b"}, {"t": "Pakai saja karena masih dingin", "ke": "x1"}]}, "x1": {"hasil": "Berbahaya", "alasan": "Potensi vaksin bisa hilang tanpa terlihat.", "nada": "bad"}, "b": {"tanya": "Lama paparan tidak jelas. Lalu?", "opsi": [{"t": "Konsultasi pabrik dan program, cek indikator", "ke": "c"}, {"t": "Bekukan agar dingin lagi", "ke": "x2"}]}, "x2": {"hasil": "Keliru", "alasan": "Beku merusak banyak vaksin.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Keputusan berdasar data.", "nada": "good"}}}
```

Setelah itu perbaiki sumber masalah: alarm suhu, rencana listrik cadangan, dan daftar orang yang dihubungi di luar jam kerja.

Kejadian itu juga dibahas bersama tim tanpa menyalahkan, dengan pertanyaan: mengapa tidak ada yang tahu listrik padam, dan apa yang membuat masalah ini bisa terulang.

## Sudut Dokter

Dokter perlu mengetahui bila produk dikarantina agar jadwal pasien disesuaikan dan tidak memakai produk yang mutunya belum pasti.

Dokter juga membantu dengan menulis resep yang jelas dan menghentikan obat yang tidak lagi diperlukan, sehingga obat tidak menumpuk di ruangan.

## Sudut Apoteker

Apoteker menetapkan prosedur penerimaan dan penyimpanan, memeriksa catatan suhu, mengatur distribusi, serta memimpin pemusnahan.

Keduanya dapat menyepakati daftar produk yang kritis bila terputus pasokannya, sehingga ada rencana pengganti sebelum keadaan darurat.

## Pola kasus high-yield {highyield}

- Terima: cocokkan pesanan, faktur, fisik.
- FEFO: paling cepat kedaluwarsa keluar dulu.
- Rantai dingin umum dua sampai delapan derajat.
- LASA diberi tanda dan jarak.
- Dosis unit menurunkan kesalahan.
- Pemusnahan dengan berita acara.

## Flashcard {kartu}

- [penerimaan] Apa dicocokkan saat barang tiba? :: Pesanan faktur dan fisik
- [penerimaan] Apa dilakukan pada barang meragukan? :: Dikarantina menunggu keputusan
- [penerimaan] Apa alasan mencatat nomor bets? :: Untuk penelusuran produk
- [penerimaan] Apa kapan produk dingin diperiksa? :: Saat barang baru tiba
- [penerimaan] Apa nasib barang segel terbuka? :: Ditolak dan dicatat
- [penerimaan] Apa tempat mencatat penerimaan barang? :: Kartu stok atau sistem
- [penerimaan] Apa penerimaan menjadi titik penting? :: Terakhir sebelum tanggung jawab
- [penerimaan] Apa dicek selain jumlah barang? :: Kedaluwarsa dan kemasan utuh
- [tata letak dan FEFO] Apa kepanjangan singkatan FEFO itu? :: First expired first out
- [tata letak dan FEFO] Apa obat keluar lebih dulu? :: Paling dekat kedaluwarsa
- [tata letak dan FEFO] Apa arti singkatan LASA obat? :: Nama atau rupa mirip
- [tata letak dan FEFO] Apa penanganan obat LASA tersebut? :: Beri tanda dan jarak
- [tata letak dan FEFO] Apa tempat menyimpan obat narkotika? :: Lemari khusus terkunci
- [tata letak dan FEFO] Apa tidak boleh menyentuh obat? :: Lantai dan dinding langsung
- [tata letak dan FEFO] Apa kapan FIFO tepat dipakai? :: Saat kedaluwarsa serupa
- [tata letak dan FEFO] Apa bahan mudah terbakar disimpan? :: Area yang terpisah
- [rantai dingin] Apa rentang suhu vaksin umumnya? :: Dua sampai delapan derajat
- [rantai dingin] Apa tempat tidak dipakai vaksin? :: Pintu lemari es
- [rantai dingin] Apa jumlah pencatatan suhu harian? :: Sedikitnya dua kali
- [rantai dingin] Apa bahaya vaksin yang membeku? :: Khasiatnya bisa rusak
- [rantai dingin] Apa dilakukan saat listrik padam? :: Jangan sering membuka lemari
- [rantai dingin] Apa alat ukur perlu dijaga? :: Kalibrasi termometer berkala
- [rantai dingin] Apa indikator vial membantu menilai? :: Paparan panas sebelumnya
- [rantai dingin] Apa nasib vaksin suhu menyimpang? :: Karantina dan dikonsultasikan
- [sistem distribusi] Apa sistem dosis siap minum? :: Dosis unit pasien
- [sistem distribusi] Apa kelemahan persediaan di ruangan? :: Sulit untuk diawasi
- [sistem distribusi] Apa manfaat utama dosis unit? :: Kesalahan dan sisa berkurang
- [sistem distribusi] Apa kelemahan utama dosis unit? :: Butuh tenaga dan ruang
- [sistem distribusi] Apa jumlah hal benar diperiksa? :: Lima hal yang benar
- [sistem distribusi] Apa cara identifikasi pasien aman? :: Dua penanda identitas
- [sistem distribusi] Apa resep perorangan memberi kesempatan? :: Ditinjau oleh apoteker
- [sistem distribusi] Apa persediaan darurat ruangan harus? :: Diawasi dengan ketat
- [pemusnahan] Apa dokumen wajib saat pemusnahan? :: Berita acara pemusnahan
- [pemusnahan] Apa obat kedaluwarsa segera diperlakukan? :: Dipisahkan dan diberi tanda
- [pemusnahan] Apa pilihan sebelum dimusnahkan sendiri? :: Retur ke pemasok
- [pemusnahan] Apa tempat tidak boleh membuang? :: Saluran air atau sampah
- [pemusnahan] Apa obat ditarik segera dilakukan? :: Hentikan dan kumpulkan
- [pemusnahan] Apa pihak hadir saat pemusnahan? :: Saksi yang ditentukan
- [pemusnahan] Apa arti nilai musnah tinggi? :: Perencanaan perlu dikoreksi
- [pemusnahan] Apa narkotika memakai tata cara? :: Khusus sesuai peraturan
