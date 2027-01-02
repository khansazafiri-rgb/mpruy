<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Memahami alur perencanaan produksi.
- Menghitung kebutuhan bahan dan titik pesan ulang.
- Mengelola persediaan dengan status dan rotasi.
- Menilai rendemen dan kapasitas.
- Menggunakan cara sederhana untuk perbaikan proses.

## Kasus pembuka

Sebuah pabrik sering menghentikan produksi karena eksipien habis, padahal di gudang menumpuk bahan lain yang hampir kedaluwarsa. Rendemen tablet tiba-tiba turun dari 98% ke 93%, dan satu mesin pencetak selalu menjadi antrean. Apa yang perlu dibenahi?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Isi bab", "akar": {"t": "Produksi", "d": "rencana dan hasil", "anak": [{"t": "Rencana", "d": "kebutuhan", "anak": [{"t": "Ramalan"}, {"t": "Bets"}]}, {"t": "Persediaan", "d": "bahan", "anak": [{"t": "Stok aman"}, {"t": "FEFO"}]}, {"t": "Jalan", "d": "jadwal", "anak": [{"t": "Kapasitas"}, {"t": "Urutan"}]}, {"t": "Ukur", "d": "hasil", "anak": [{"t": "Rendemen"}, {"t": "Perbaikan"}]}]}}
```

Produksi yang baik bukan hanya soal membuat obat yang bermutu, tetapi juga membuatnya tepat waktu dan tanpa pemborosan. Perencanaan menjembatani permintaan, bahan, alat, dan orang.

Bayangkan produksi sebagai rangkaian janji. Bagian pemasaran menjanjikan produk tersedia, pembelian menjanjikan bahan datang, gudang menjanjikan bahan yang benar dan lulus, produksi menjanjikan jadwal, dan mutu menjanjikan tidak ada produk yang lolos tanpa syarat terpenuhi. Kalau satu janji putus, seluruh rantai ikut terganggu. Perencanaan yang baik membuat janji itu terlihat, terukur, dan dapat diperbaiki sebelum menimbulkan kekosongan obat.

Di farmasi ada batas yang tidak boleh ditawar. Jadwal yang padat tidak pernah membenarkan bahan yang belum lulus dipakai, pembersihan yang dipersingkat, atau pemeriksaan yang dilewati. Tugas perencana justru menyediakan cukup waktu dan bahan agar aturan mutu dapat dipatuhi tanpa tekanan.

Perencanaan dapat dipandang dalam tiga jangkauan waktu. Jangka panjang menyangkut kapasitas: apakah perlu mesin, ruang, atau tenaga tambahan. Jangka menengah menyangkut jadwal bulanan dan pembelian bahan dengan waktu tunggu panjang. Jangka pendek menyangkut urutan harian, penimbangan, dan pembagian tugas. Kesalahan di jangka panjang tidak bisa ditutup dengan lembur di jangka pendek.

Setiap tingkat memerlukan informasi yang berbeda dan ditinjau secara berkala. Pertemuan rutin antara pemasaran, produksi, gudang, pembelian, dan mutu membantu menyelaraskan angka sebelum masalah menjadi darurat.

Contoh sederhana memperlihatkan alurnya. Bila permintaan diperkirakan sejuta tablet sebulan dan satu bets berisi seratus ribu tablet, diperlukan sekitar sepuluh bets, ditambah penyesuaian terhadap stok produk jadi yang sudah ada dan cadangan yang ingin dipertahankan. Sepuluh bets itu lalu ditempatkan pada tanggal tertentu, dan dari tanggal tersebut dihitung mundur kapan bahan harus datang, kapan harus diuji, dan kapan alat harus bersih.

Hitungan mundur ini sering menyingkap masalah yang tidak terlihat dari angka bulanan. Uji mikrobiologi membutuhkan beberapa hari, pemesanan bahan impor bisa berbulan-bulan, dan pelulusan produk jadi tidak bisa dipercepat dengan memaksa. Rencana yang jujur mencantumkan semua waktu itu.

## Perencanaan produksi

```visual
{"id": "alurrencana", "jenis": "alur", "judul": "Alur perencanaan", "langkah": [{"t": "Ramal kebutuhan", "d": "permintaan", "nada": "info"}, {"t": "Jadwal induk", "d": "kapan, berapa", "nada": "info"}, {"t": "Hitung bahan", "d": "per bets", "nada": "warn"}, {"t": "Pesan", "d": "bahan kurang", "nada": "warn"}, {"t": "Produksi", "d": "sesuai jadwal", "nada": "good"}]}
```

Perencanaan dimulai dari **peramalan kebutuhan**, yang lalu diterjemahkan menjadi **jadwal induk**: produk apa, berapa banyak, dan kapan. Dari jadwal itu dihitung kebutuhan bahan, waktu alat, dan tenaga.

```visual
{"id": "jenis", "jenis": "banding", "judul": "Strategi produksi", "baris": ["Ciri"], "panel": [{"judul": "Untuk stok", "nilai": ["dibuat sebelum dipesan"], "nada": "good"}, {"judul": "Untuk pesanan", "nilai": ["dibuat setelah ada pesanan"], "nada": "info"}, {"judul": "Campuran", "nilai": ["gabungan keduanya"], "nada": "warn"}]}
```

```visual
{"id": "ramal", "jenis": "kalkulator", "judul": "Rata-rata bergerak 3 bulan", "input": [{"k": "a", "l": "Bulan 1", "v": 100, "u": ""}, {"k": "b", "l": "Bulan 2", "v": 120, "u": ""}, {"k": "c", "l": "Bulan 3", "v": 140, "u": ""}], "langkah": [], "hasil": {"l": "Ramalan", "f": "(a+b+c)/3", "u": "unit", "catatan": "Sederhana."}, "contoh": [{"nama": "naik", "nilai": {"c": 170}}]}
```

```visual
{"id": "butuh", "jenis": "kalkulator", "judul": "Kebutuhan bahan per bets", "input": [{"k": "t", "l": "Tablet", "v": 100000, "u": ""}, {"k": "d", "l": "Zat per tablet", "v": 500, "u": "mg"}, {"k": "s", "l": "Kelebihan susut", "v": 1.02, "u": "x"}], "langkah": [], "hasil": {"l": "Bahan", "f": "t*d*s/1000000", "u": "kg", "catatan": "Zat aktif per bets."}, "contoh": [{"nama": "250 mg", "nilai": {"d": 250}}]}
```

Peramalan tidak pernah tepat sepenuhnya, sehingga rencana harus dapat disesuaikan. Data penjualan, musim penyakit, jadwal program pemerintah, dan stok yang ada di saluran distribusi ikut diperhitungkan. Cara sederhana seperti rata-rata bergerak memperhalus naik turunnya data, tetapi lambat menangkap perubahan mendadak, sehingga pertimbangan orang yang memahami pasar tetap diperlukan.

Jadwal induk lalu dipecah menjadi kebutuhan bahan. Jumlah zat aktif dihitung dari ukuran bets, kekuatan per satuan, kadar bahan baku, dan cadangan susut yang wajar. Bahan baku dengan kadar di bawah seratus persen atau mengandung air perlu koreksi, agar jumlah zat aktif dalam produk tetap sesuai label. Bahan pengemas pun dihitung, karena tablet yang sudah jadi tidak bisa keluar tanpa blister dan kotak.

Komunikasi dua arah penting. Produksi memberi tahu kapasitas nyata, gudang melaporkan stok yang benar-benar tersedia, dan pembelian mengabarkan keterlambatan pemasok. Rencana yang dibuat di atas data keliru akan gagal walau rumusnya benar.

Ukuran bets ikut menentukan efisiensi. Bets besar mengurangi jumlah persiapan dan pembersihan per satuan, tetapi membutuhkan alat yang sesuai rentang validasi dan menambah jumlah produk yang tertahan bila terjadi penyimpangan. Ukuran bets tidak boleh diubah sesuka hati, karena perubahan skala dapat mengubah perilaku pencampuran, granulasi, dan pengeringan sehingga memerlukan penilaian dan validasi.

Perencana juga memperhatikan masa simpan. Produk dengan masa simpan pendek tidak boleh dibuat terlalu banyak sekaligus, karena sebagian akan kedaluwarsa sebelum terjual. Sebaliknya, produk penting yang permintaannya melonjak musiman dapat dibuat lebih awal dengan memperhitungkan sisa masa simpan yang masih diterima pelanggan.

Ketergantungan pada satu pemasok bahan adalah risiko yang perlu dipetakan. Memiliki pemasok cadangan yang sudah dikualifikasi membantu menjaga pasokan, tetapi menambah pemasok bukan pekerjaan semalam karena mutu bahan dan kesetaraannya harus dinilai lebih dulu.

Penyimpangan antara rencana dan kenyataan perlu dipelajari, bukan sekadar diterima. Jika jadwal sering terlewat, cari apakah penyebabnya kerusakan alat, hasil uji yang terlambat, bahan datang tidak sesuai, atau perkiraan waktu yang terlalu optimistis. Perbaikan perkiraan membuat rencana berikutnya lebih dapat dipercaya.

## Persediaan bahan

```visual
{"id": "stok", "jenis": "skema", "judul": "Persediaan sepanjang waktu", "panel": [{"judul": "Aman", "svg": "<svg viewBox=\"0 0 360 150\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Stok penuh.\"><rect x=\"30\" y=\"20\" width=\"40\" height=\"100\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Berkurang.\"><rect x=\"100\" y=\"50\" width=\"40\" height=\"70\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Titik pesan.\"><rect x=\"170\" y=\"80\" width=\"40\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Datang.\"><rect x=\"240\" y=\"20\" width=\"40\" height=\"100\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"138.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pesan sebelum habis</text></svg>", "tab": "Aman", "nada": "good", "butir": ["Titik pesan ulang"]}, {"judul": "Terlambat", "svg": "<svg viewBox=\"0 0 360 150\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Stok.\"><rect x=\"30\" y=\"20\" width=\"40\" height=\"100\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Turun.\"><rect x=\"100\" y=\"70\" width=\"40\" height=\"50\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Habis.\"><rect x=\"170\" y=\"115\" width=\"40\" height=\"5\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"138.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">stok kosong</text></svg>", "tab": "Habis", "nada": "bad", "butir": ["Produksi berhenti"]}]}
```

Persediaan berada di antara dua risiko: kehabisan yang menghentikan produksi, dan kelebihan yang mengikat modal serta berisiko kedaluwarsa. **Titik pesan ulang** menandai kapan memesan agar bahan tiba sebelum stok habis, dengan cadangan pengaman untuk ketidakpastian.

```visual
{"id": "rop", "jenis": "kalkulator", "judul": "Titik pesan ulang", "input": [{"k": "p", "l": "Pakai per hari", "v": 20, "u": "kg"}, {"k": "l", "l": "Waktu tunggu", "v": 10, "u": "hari"}, {"k": "a", "l": "Stok pengaman", "v": 100, "u": "kg"}], "langkah": [], "hasil": {"l": "Pesan saat", "f": "p*l+a", "u": "kg", "catatan": "Model sederhana."}, "contoh": [{"nama": "tunggu 15", "nilai": {"l": 15}}]}
```

```visual
{"id": "abc", "jenis": "banding", "judul": "Kelompok ABC", "baris": ["Perlakuan"], "panel": [{"judul": "A nilai besar", "nilai": ["pantau ketat"], "nada": "bad"}, {"judul": "B sedang", "nilai": ["pantau berkala"], "nada": "warn"}, {"judul": "C kecil", "nilai": ["kendali sederhana"], "nada": "good"}]}
```

```visual
{"id": "fefo", "jenis": "pasangan", "judul": "Pasangkan", "pasangan": [{"a": "FEFO", "b": "ED dekat keluar dulu"}, {"a": "FIFO", "b": "datang dulu keluar dulu"}, {"a": "Karantina", "b": "belum lulus"}, {"a": "Lulus", "b": "boleh dipakai"}, {"a": "Ditolak", "b": "dipisahkan"}]}
```

```visual
{"id": "ambil", "jenis": "pohon", "judul": "Algoritma: memilih bahan", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Status lulus?", "opsi": [{"t": "Tidak", "ke": "b"}, {"t": "Ya", "ke": "c"}]}, "b": {"hasil": "Jangan dipakai", "alasan": "Karantina atau ditolak.", "nada": "bad"}, "c": {"tanya": "Ada ED paling dekat?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Sama", "ke": "e"}]}, "d": {"hasil": "Pakai itu dulu", "alasan": "FEFO.", "nada": "good"}, "e": {"hasil": "Pakai yang datang dulu", "alasan": "FIFO.", "nada": "good"}}}
```

Stok pengaman menutupi dua ketidakpastian: pemakaian yang lebih tinggi daripada perkiraan dan pasokan yang lebih lambat daripada janji. Besarnya ditentukan dari variasi yang pernah terjadi dan seberapa parah akibat kehabisan. Bahan yang hanya punya satu pemasok, waktu tunggu panjang, atau sulit diganti layak diberi cadangan lebih besar.

Gudang membedakan status bahan dengan jelas. Bahan yang baru datang dikarantina, diambil sampel, diuji, lalu diluluskan atau ditolak. Hanya bahan berstatus lulus yang boleh ditimbang. Bahan ditolak dipisahkan agar tidak mungkin terambil. Catatan stok dan penghitungan fisik berkala menjaga agar angka di sistem cocok dengan isi rak, dan selisih dijelaskan.

Kondisi simpan dipantau. Bahan yang peka panas atau lembap disimpan sesuai syarat, karena bahan yang rusak tetap terhitung sebagai stok di sistem tetapi tidak dapat dipakai. Pengujian ulang pada tanggal tertentu memastikan bahan lama masih memenuhi spesifikasi.

Pengelompokan ABC membantu membagi perhatian. Sedikit jenis bahan yang nilainya besar dipantau ketat dan dipesan lebih sering dalam jumlah terukur, sedangkan bahan murah yang banyak jenisnya cukup dikendalikan dengan cara sederhana. Pengelompokan menurut nilai dapat digabung dengan pertimbangan kekritisan: bahan murah tetapi tidak tergantikan tetap harus dijaga agar tidak habis.

Penerimaan bahan diperiksa sejak di pintu gudang: kesesuaian dengan pesanan, keutuhan wadah, label, nomor bets pemasok, dan sertifikat analisis. Sertifikat tidak menggantikan uji identitas yang dilakukan sendiri sesuai ketentuan. Setiap wadah diberi identitas agar dapat dilacak sampai produk jadi mana bahan itu dipakai, sehingga bila kelak ditemukan masalah, produk terdampak bisa ditemukan dengan cepat.

Rotasi FEFO mensyaratkan data kedaluwarsa dan lokasi yang akurat. Penataan rak yang membuat stok lama terdorong ke belakang akan menggagalkan sistem, walaupun tercatat rapi di komputer. Karena itu penempatan barang baru di belakang dan pengambilan dari depan menjadi kebiasaan yang diajarkan, serta stok mendekati kedaluwarsa dilaporkan lebih awal agar dapat diputuskan tindakannya.

Bahan dan produk yang sudah lewat tanggal tidak boleh dipakai maupun dikembalikan ke peredaran. Ia dipisahkan, dicatat, dan dimusnahkan sesuai ketentuan. Biaya pemusnahan sering menjadi pengingat bahwa pembelian berlebih bukan penghematan.

## Hasil dan rendemen

**Rendemen** adalah perbandingan hasil nyata dengan hasil teoretis. Batasnya ditetapkan dari pengalaman dan validasi. Rendemen di luar batas, baik terlalu rendah maupun terlalu tinggi, harus diselidiki sebelum bets diluluskan.

```visual
{"id": "rendemen", "jenis": "kalkulator", "judul": "Rendemen bets", "input": [{"k": "h", "l": "Hasil", "v": 98.5, "u": "kg"}, {"k": "t", "l": "Teoretis", "v": 100, "u": "kg"}], "langkah": [], "hasil": {"l": "Rendemen", "f": "h/t*100", "u": "%", "catatan": "Bandingkan batas."}, "contoh": [{"nama": "rendah", "nilai": {"h": 94}}]}
```

```visual
{"id": "susut", "jenis": "banding", "judul": "Sumber susut", "baris": ["Contoh"], "panel": [{"judul": "Saat timbang", "nilai": ["tumpah"], "nada": "warn"}, {"judul": "Saat campur", "nilai": ["menempel di alat"], "nada": "info"}, {"judul": "Saat cetak", "nilai": ["tablet rusak awal"], "nada": "warn"}, {"judul": "Saat kemas", "nilai": ["strip cacat"], "nada": "bad"}]}
```

```visual
{"id": "rekon", "jenis": "alur", "judul": "Menilai rendemen", "langkah": [{"t": "Hitung teoretis", "d": "dari bahan", "nada": "info"}, {"t": "Ukur hasil", "d": "nyata", "nada": "info"}, {"t": "Bandingkan batas", "d": "sah?", "nada": "warn"}, {"t": "Selidiki", "d": "bila di luar", "nada": "bad"}, {"t": "Catat", "d": "di bets", "nada": "good"}]}
```

Rendemen memberi petunjuk tentang kesehatan proses. Penurunan mendadak dapat berarti bahan menempel di alat, kebocoran pada pengisian, setelan mesin berubah, atau tablet rusak pada awal pencetakan lebih banyak dari biasanya. Rendemen yang melampaui seratus persen juga janggal: mungkin ada campur dengan bahan dari bets lain, kadar air yang berubah, atau kesalahan timbang dan catat.

Karena itu rendemen dihitung per tahap, bukan hanya di akhir, sehingga lokasi masalah cepat ditemukan. Penyimpangan dicatat, penyebabnya diselidiki, dampaknya pada mutu dinilai, dan keputusan pelulusan diambil oleh bagian mutu dengan bukti, bukan dengan tebakan.

Rekonsiliasi berbeda sedikit dari rendemen. Rendemen menilai seberapa banyak hasil yang diperoleh, sedangkan rekonsiliasi memastikan seluruh bahan yang masuk dapat dipertanggungjawabkan: menjadi produk, sampel uji, sisa yang tercatat, atau buangan. Bahan cetak direkonsiliasi lebih ketat karena satu label yang hilang bisa saja terpasang pada produk lain.

Batas rendemen yang baik tidak dibuat terlalu lebar, sebab masalah akan lolos tanpa diselidiki, dan tidak terlalu sempit, sebab variasi wajar akan memicu penyelidikan yang tidak perlu. Data dari banyak bets dipantau sebagai tren. Penurunan perlahan yang masih di dalam batas sudah cukup menjadi alasan untuk memeriksa alat sebelum benar-benar melewati batas.

Rendemen juga dipakai untuk membandingkan proses sebelum dan sesudah perubahan. Bila setelah ganti pemasok bahan pengikat rendemen pencetakan turun, data itu menjadi petunjuk bahwa sifat bahan berbeda walaupun masih memenuhi spesifikasi dasar. Temuan seperti ini dibawa ke pengendalian perubahan dan, bila perlu, ke penilaian ulang pemasok.

Catatan bets harus menuliskan hasil tiap tahap, perhitungan rendemen, dan paraf pemeriksa. Angka yang dikoreksi dicoret satu garis, diberi paraf, tanggal, dan alasan, sehingga riwayatnya tetap terbaca. Menghapus atau menimpa angka merusak kepercayaan terhadap seluruh catatan.

## Penjadwalan

```visual
{"id": "gantt", "jenis": "skema", "judul": "Jadwal alat", "panel": [{"judul": "Urut", "svg": "<svg viewBox=\"0 0 360 155\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><text x=\"30\" y=\"22.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Alat</text><g data-tip=\"Satu tahap bets.\"><rect x=\"50\" y=\"35\" width=\"90\" height=\"22\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Satu tahap bets.\"><rect x=\"150\" y=\"65\" width=\"80\" height=\"22\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Satu tahap bets.\"><rect x=\"240\" y=\"95\" width=\"80\" height=\"22\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"145.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">berurutan</text></svg>", "tab": "Urut", "nada": "good", "butir": ["Satu bets lalu berikutnya"]}, {"judul": "Bersih", "svg": "<svg viewBox=\"0 0 360 155\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><text x=\"30\" y=\"22.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Alat</text><g data-tip=\"Satu tahap bets.\"><rect x=\"50\" y=\"35\" width=\"90\" height=\"22\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Satu tahap bets.\"><rect x=\"175\" y=\"65\" width=\"80\" height=\"22\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Satu tahap bets.\"><rect x=\"265\" y=\"95\" width=\"70\" height=\"22\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"145.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ada jeda bersih</text></svg>", "tab": "Bersih", "nada": "info", "butir": ["Jeda pembersihan"]}, {"judul": "Hambat", "svg": "<svg viewBox=\"0 0 360 155\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><text x=\"30\" y=\"22.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Alat</text><g data-tip=\"Satu tahap bets.\"><rect x=\"50\" y=\"35\" width=\"90\" height=\"22\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Satu tahap bets.\"><rect x=\"140\" y=\"65\" width=\"60\" height=\"22\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Satu tahap bets.\"><rect x=\"200\" y=\"95\" width=\"110\" height=\"22\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"145.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ada hambatan</text></svg>", "tab": "Hambat", "nada": "warn", "butir": ["Satu tahap paling lambat"]}]}
```

```visual
{"id": "kapasitas", "jenis": "kalkulator", "judul": "Kapasitas harian mesin cetak", "input": [{"k": "r", "l": "Tablet per jam", "v": 60000, "u": ""}, {"k": "j", "l": "Jam kerja", "v": 7, "u": ""}, {"k": "e", "l": "Efisiensi", "v": 0.8, "u": "x"}], "langkah": [], "hasil": {"l": "Kapasitas", "f": "r*j*e", "u": "tablet", "catatan": "Sesudah kehilangan waktu."}, "contoh": [{"nama": "lebih efisien", "nilai": {"e": 0.9}}]}
```

```visual
{"id": "bottleneck", "jenis": "banding", "judul": "Memahami hambatan", "baris": ["Akibat"], "panel": [{"judul": "Tahap lambat", "nilai": ["menentukan laju"], "nada": "bad"}, {"judul": "Tahap cepat", "nilai": ["menunggu"], "nada": "info"}, {"judul": "Perbaikan tepat", "nilai": ["di tahap lambat"], "nada": "good"}]}
```

```visual
{"id": "campaign", "jenis": "pohon", "judul": "Algoritma: urutan produk di satu alat", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Produk sama berurutan?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Pembersihan lebih ringan", "alasan": "Sesuai validasi.", "nada": "good"}, "c": {"tanya": "Residu berisiko?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Bersih penuh dan verifikasi", "alasan": "Atau alat khusus.", "nada": "bad"}, "e": {"hasil": "Bersih penuh", "alasan": "Sesuai prosedur.", "nada": "info"}}}
```

Penjadwalan menyusun urutan bets di setiap alat dan ruang. Di dalamnya dimasukkan waktu persiapan, pembersihan, pemeriksaan, dan menunggu hasil uji antarproses. Jadwal yang mengabaikan waktu tersebut tampak efisien di kertas tetapi selalu terlambat di lapangan.

Kapasitas suatu alur ditentukan oleh tahap paling lambat. Mempercepat tahap lain hanya menambah antrean di depan hambatan. Karena itu waktu henti hambatan, misalnya akibat ganti produk atau kerusakan, harus ditekan lebih dulu. Perawatan terencana dijadwalkan agar kerusakan mendadak berkurang.

Urutan produk juga soal keselamatan. Produk dengan zat poten atau mudah menimbulkan alergi memerlukan perhatian khusus, pembersihan yang tervalidasi, atau fasilitas terpisah.

Waktu pembersihan dan pergantian produk sering menjadi sumber kehilangan terbesar. Mengelompokkan kekuatan berbeda dari zat yang sama, mulai dari kadar rendah ke tinggi, dapat meringankan pergantian bila pembersihan yang lebih ringan sudah dibuktikan. Menyiapkan alat cadangan yang sudah bersih juga mengurangi waktu menunggu.

Waktu tunggu antartahap tidak boleh melebihi batas yang tervalidasi. Granul atau larutan yang dibiarkan terlalu lama dapat menyerap lembap, terurai, atau ditumbuhi mikroba. Karena itu jadwal harus memastikan tahap berikutnya siap menerima produk antara, termasuk hasil uji yang diperlukan untuk melanjutkan.

Ketika jadwal terganggu, keputusan diambil dengan memprioritaskan produk yang paling dibutuhkan pasien, sisa stok yang tersedia, dan kesiapan bahan serta alat. Perubahan jadwal dikomunikasikan ke semua bagian, sebab satu pergeseran dapat menggeser pembersihan, pengambilan sampel, dan pengujian pada bets sesudahnya.

Jadwal yang sehat menyisakan sedikit ruang cadangan. Alur yang dipakai seratus persen tidak memiliki tempat untuk menampung kerusakan atau uji ulang, sehingga satu gangguan kecil berantai menjadi keterlambatan berhari-hari.

## Perbaikan proses

```visual
{"id": "pdca", "jenis": "alur", "judul": "Siklus perbaikan", "langkah": [{"t": "Plan", "d": "rencanakan", "nada": "info"}, {"t": "Do", "d": "coba kecil", "nada": "info"}, {"t": "Check", "d": "ukur hasil", "nada": "warn"}, {"t": "Act", "d": "bakukan", "nada": "good"}]}
```

```visual
{"id": "alat", "jenis": "banding", "judul": "Alat perbaikan", "baris": ["Guna"], "panel": [{"judul": "Diagram Pareto", "nilai": ["masalah terbesar"], "nada": "bad"}, {"judul": "Tulang ikan", "nilai": ["daftar sebab"], "nada": "info"}, {"judul": "5 mengapa", "nilai": ["gali akar"], "nada": "warn"}, {"judul": "Peta proses", "nilai": ["lihat hambatan"], "nada": "good"}]}
```

```visual
{"id": "oee", "jenis": "kalkulator", "judul": "Efektivitas alat", "input": [{"k": "k", "l": "Ketersediaan", "v": 0.9, "u": ""}, {"k": "p", "l": "Kinerja", "v": 0.8, "u": ""}, {"k": "q", "l": "Mutu", "v": 0.95, "u": ""}], "langkah": [], "hasil": {"l": "OEE", "f": "k*p*q*100", "u": "%", "catatan": "Gabungan tiga faktor."}, "contoh": [{"nama": "k 0,95", "nilai": {"k": 0.95}}]}
```

```visual
{"id": "pasangan", "jenis": "banding", "judul": "Masalah dan langkah pertama", "baris": ["Langkah"], "panel": [{"judul": "Stok habis", "nilai": ["tinjau titik pesan"], "nada": "bad"}, {"judul": "Antrean alat", "nilai": ["urai hambatan"], "nada": "warn"}, {"judul": "Rendemen turun", "nilai": ["telusur per tahap"], "nada": "info"}]}
```

> [!klinis] Kembali ke kasus
> Tetapkan titik pesan ulang dan stok pengaman untuk eksipien, terapkan FEFO, selidiki turunnya rendemen dari data per tahap, dan perbaiki mesin yang menjadi hambatan lebih dahulu.

> [!warning] Rendemen di luar batas
> Jangan dibulatkan atau diabaikan. Selidiki.

> [!tip] FEFO
> Yang paling dekat kedaluwarsa keluar dulu.

Perbaikan dimulai dengan mengukur keadaan sekarang. Tanpa angka awal, tidak bisa diketahui apakah perubahan membantu. Kumpulkan data waktu henti, cacat, rendemen, dan keterlambatan, lalu kelompokkan menurut penyebab. Diagram Pareto sering menunjukkan bahwa sedikit penyebab menyumbang sebagian besar masalah.

Perubahan diuji dalam skala kecil, hasilnya dibandingkan, lalu dibakukan bila terbukti baik. Di industri farmasi, perubahan proses yang dapat memengaruhi mutu harus melalui pengendalian perubahan dan, bila perlu, validasi ulang serta pelaporan kepada otoritas. Perbaikan tidak boleh berupa jalan pintas yang menghapus pemeriksaan.

Orang yang mengerjakan proses setiap hari sering tahu letak masalahnya. Mengundang mereka mengusulkan perbaikan, dan tidak menghukum pelaporan kesalahan, membuat masalah muncul lebih awal saat masih murah diperbaiki.

Ukuran efektivitas alat menggabungkan tiga hal: berapa lama alat benar-benar berjalan dibanding waktu yang direncanakan, seberapa cepat dibanding kecepatan idealnya, dan berapa banyak hasil yang baik. Angka gabungan membantu melihat kehilangan, tetapi yang lebih berguna adalah rincian ketiganya, karena tindakan untuk mengatasi kerusakan berbeda dari tindakan untuk mengatasi cacat.

Pertanyaan mengapa yang diulang beberapa kali membantu menembus gejala. Misalnya antrean terjadi karena mesin sering berhenti; berhenti karena tablet menempel; menempel karena granul lembap; lembap karena pengeringan dihentikan lebih cepat; dihentikan lebih cepat karena jadwal terlalu padat. Perbaikan yang benar menyentuh jadwal dan batas pengeringan, bukan sekadar membersihkan mesin berkali-kali.

Keberhasilan perbaikan diperiksa lagi setelah beberapa bulan. Banyak perubahan tampak berhasil pada minggu pertama lalu kembali seperti semula karena prosedur tidak diperbarui atau petugas baru tidak dilatih. Pembakuan berarti prosedur tertulis diubah, pelatihan dilakukan, dan indikator tetap dipantau.

Pada akhirnya, ukuran keberhasilan perencanaan bukan hanya mesin yang sibuk atau gudang yang penuh, melainkan obat bermutu yang tersedia bagi pasien tepat saat dibutuhkan, dengan pemborosan sekecil mungkin. Angka rendemen, ketepatan jadwal, dan lamanya persediaan adalah alat bantu untuk menuju tujuan tersebut. Bila sebuah angka membaik tetapi mutu atau pasokan memburuk, angka itu sedang menyesatkan dan cara mengukurnya perlu ditinjau ulang bersama seluruh bagian yang terlibat dalam produksi, mulai dari gudang sampai bagian pengawasan mutu.

## Sudut Dokter

Ketersediaan obat di rumah sakit bergantung pada kelancaran produksi dan distribusi. Saat obat tertentu sulit didapat, dokter membantu dengan alternatif yang tepat dan tidak menimbun.

Dalam praktik klinik, informasi dari dokter tentang pola resep yang berubah, misalnya pedoman terapi baru, membantu apoteker rumah sakit menyesuaikan persediaan sebelum terjadi kekosongan atau penumpukan.

## Sudut Apoteker

Apoteker di industri menyusun rencana bersama gudang dan produksi, memastikan bahan lulus uji sebelum dipakai, menilai rendemen dan penyimpangan, serta memimpin perbaikan tanpa mengorbankan mutu. Di rumah sakit, prinsip yang sama dipakai untuk persediaan farmasi.

Di apotek dan instalasi farmasi, apoteker menghitung kebutuhan dari pemakaian nyata, menata rak agar yang dekat kedaluwarsa terambil dahulu, memeriksa obat yang jarang bergerak, serta melaporkan kekosongan lebih awal kepada pemasok dan tenaga kesehatan.

Keputusan persediaan di rumah sakit juga memperhatikan obat penyelamat nyawa, yang harus selalu tersedia walaupun jarang dipakai, sehingga tidak boleh dinilai hanya dari frekuensi pemakaian.

## Pola kasus high-yield {highyield}

- Stok habis: titik pesan ulang dan cadangan.
- ED dekat: FEFO.
- Rendemen di luar batas: selidiki.
- Antrean: perbaiki hambatan.
- Perubahan proses: kendalikan.
- Coba kecil dulu: PDCA.

## Flashcard {kartu}

- [perencanaan produksi] Apa dasar awal rencana produksi? :: Peramalan kebutuhan
- [perencanaan produksi] Apa isi jadwal induk produksi? :: Produk jumlah waktu
- [perencanaan produksi] Apa strategi membuat sebelum ada pesanan? :: Produksi untuk stok
- [perencanaan produksi] Apa strategi membuat setelah ada pesanan? :: Produksi untuk pesanan
- [perencanaan produksi] Apa dihitung dari jadwal induk? :: Bahan alat tenaga
- [perencanaan produksi] Apa cara ramal sederhana dari data terakhir? :: Rata-rata bergerak
- [perencanaan produksi] Apa yang diperhitungkan selain kebutuhan teoretis? :: Susut proses
- [perencanaan produksi] Siapa menyusun rencana bersama produksi? :: Apoteker dan gudang
- [persediaan bahan] Apa tanda kapan memesan kembali? :: Titik pesan ulang
- [persediaan bahan] Apa cadangan untuk ketidakpastian pasokan? :: Stok pengaman
- [persediaan bahan] Apa arti waktu tunggu pesanan? :: Jeda pesan datang
- [persediaan bahan] Apa rotasi berdasarkan tanggal kedaluwarsa? :: Prinsip FEFO
- [persediaan bahan] Apa rotasi berdasarkan tanggal datang? :: Prinsip FIFO
- [persediaan bahan] Apa status bahan belum diuji? :: Karantina
- [persediaan bahan] Apa kelompok nilai tinggi pada ABC? :: Kelompok A
- [persediaan bahan] Apa risiko kelebihan persediaan bahan? :: Kedaluwarsa modal
- [hasil dan rendemen] Apa rumus rendemen bets produksi? :: Hasil per teoretis
- [hasil dan rendemen] Apa dilakukan bila rendemen di luar batas? :: Selidiki
- [hasil dan rendemen] Apa rendemen terlalu tinggi juga masalah? :: Ya selidiki
- [hasil dan rendemen] Sebutkan satu sumber susut saat campur! :: Menempel alat
- [hasil dan rendemen] Dari mana batas rendemen ditetapkan? :: Validasi pengalaman
- [hasil dan rendemen] Apa dicatat bersama rendemen bets? :: Penjelasan susut
- [hasil dan rendemen] Apa pembanding hasil nyata bets? :: Hasil teoretis
- [hasil dan rendemen] Apa diperiksa sebelum bets diluluskan? :: Rekonsiliasi rendemen
- [penjadwalan] Apa bagan batang jadwal kerja? :: Diagram Gantt
- [penjadwalan] Apa tahap yang menentukan laju total? :: Hambatan
- [penjadwalan] Apa jeda wajib antar produk berbeda? :: Pembersihan alat
- [penjadwalan] Apa kapasitas setelah waktu hilang? :: Kapasitas efektif
- [penjadwalan] Apa strategi membuat produk sama berurutan? :: Produksi kampanye
- [penjadwalan] Apa dibutuhkan untuk residu berisiko? :: Alat khusus
- [penjadwalan] Apa dipertimbangkan sebelum urutkan produk? :: Risiko kontaminasi
- [perbaikan proses] Apa siklus rencana coba cek bertindak? :: Prinsip PDCA
- [perbaikan proses] Apa diagram memprioritaskan masalah terbesar? :: Pareto
- [perbaikan proses] Apa diagram memetakan sebab masalah? :: Tulang ikan
- [perbaikan proses] Apa cara menggali akar berulang? :: Lima mengapa
- [perbaikan proses] Apa tiga faktor OEE alat? :: Tersedia kinerja mutu
- [perbaikan proses] Apa syarat sebelum membakukan perubahan? :: Data hasil coba
- [perbaikan proses] Apa dikendalikan saat mengubah proses? :: Perubahan tercatat
- [penjadwalan] Apa akibat tahap cepat menunggu hambatan? :: Alat menganggur
- [persediaan bahan] Apa dipakai lebih dulu bila ED sama? :: Datang dulu
