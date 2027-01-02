<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Mengenali film radiografi.
- Memahami pengolahan film.
- Membedakan sensor padat dan pelat fosfor.
- Menilai mutu gambar.
- Mengolah dan menyimpan gambar digital.
- Mengenali artefak dan menjaga kebersihan.

## Kasus pembuka

Sebuah klinik beralih dari film ke sensor digital dan berharap dosis otomatis turun. Beberapa bulan kemudian, pemeriksaan menunjukkan dosis per gambar malah tidak berubah, dan jumlah gambar per pasien naik. Alasannya: gambar muncul seketika, sehingga mudah diulang, dan waktu eksposur tidak pernah disesuaikan.

Teknologi memberi kesempatan menurunkan dosis, tetapi kesempatan itu harus diambil.

Kejadian ini sering terjadi karena peralihan alat diperlakukan sebagai penggantian barang, bukan perubahan cara kerja. Panel sinar-X tetap menyimpan angka yang dipakai untuk film, dan tidak ada yang menguji berapa waktu eksposur terendah yang masih memberi gambar memadai pada sensor baru.

Kemudahan mengulang juga mengubah perilaku. Pada film, pengulangan berarti menunggu lagi, sehingga orang berhati-hati saat menempatkan. Pada digital, hambatan itu hilang, dan disiplin harus datang dari orangnya.

Pelajarannya adalah bahwa setiap reseptor baru harus diikuti pengaturan baru, pelatihan, dan pemantauan.

Dari sisi pasien, tidak ada yang terlihat berbeda: kursi sama, apron sama, suara alat sama. Itulah mengapa perbaikan harus datang dari orang yang bertanggung jawab, bukan dari keluhan.

Pertanyaan pertama yang layak diajukan adalah berapa waktu eksposur yang sekarang dipakai dan siapa yang menetapkannya. Bila jawabannya karena dari dulu begitu, di sanalah pekerjaan dimulai.

Bila ditarik ke tingkat yang lebih umum, kasus ini tentang perbedaan antara memiliki teknologi dan memakainya dengan benar. Brosur menjanjikan penurunan dosis, dan janji itu benar sebagai kemungkinan. Kemungkinan menjadi kenyataan hanya bila seseorang mengubah pengaturan, memeriksa hasilnya, dan mempertahankan kebiasaan itu.

Hal serupa berlaku untuk perangkat lunak. Fitur yang menampilkan gambar lebih halus tidak sama dengan gambar yang lebih benar, dan pembaca perlu tahu kapan sesuatu yang terlihat hanya hasil olahan.

## Peta bab

```visual
{"id": "peta", "jenis": "alur", "judul": "Dari foton ke layar atau film", "langkah": [{"t": "Foton", "d": "menembus gigi", "nada": "info"}, {"t": "Reseptor", "d": "menangkap", "nada": "warn"}, {"t": "Olah", "d": "kimia atau komputer", "nada": "warn"}, {"t": "Gambar", "d": "dibaca", "nada": "good"}]}
```

```visual
{"id": "jenis", "jenis": "hierarki", "judul": "Reseptor gigi", "akar": {"t": "Menurut cara", "d": "reseptor", "anak": [{"t": "Film", "d": "kimia", "anak": [{"t": "intraoral"}, {"t": "ekstraoral"}]}, {"t": "Digital langsung", "d": "sensor", "anak": [{"t": "CCD"}, {"t": "CMOS"}]}, {"t": "Digital tak langsung", "d": "pelat", "anak": [{"t": "PSP"}]}]}}
```

**Reseptor** adalah bagian yang menangkap foton dan mengubahnya menjadi informasi. Pilihannya memengaruhi dosis, alur kerja, dan mutu.

Apa pun jenisnya, reseptor melakukan hal yang sama: mencatat berapa banyak foton yang sampai di tiap titik. Daerah yang ditembus banyak foton tampak gelap, dan daerah yang tertahan jaringan padat tampak terang.

Perbedaannya ada pada cara catatan itu disimpan dan dibaca. Film menyimpannya sebagai perubahan kimia, sensor sebagai muatan listrik, dan pelat fosfor sebagai energi tertahan.

Pemahaman ini membantu menebak sumber masalah ketika gambar tidak sesuai harapan.

Istilah intraoral berarti reseptor diletakkan di dalam mulut, misalnya periapikal dan bitewing. Ekstraoral berarti reseptor di luar, seperti panoramik dan sefalometri, yang dulu memakai film dalam kaset berlayar pendar.

Layar pendar mengubah sinar menjadi cahaya sehingga film terpapar lebih cepat dengan dosis lebih rendah, dengan sedikit pengorbanan detail.

Ukuran reseptor dipilih sesuai pasien dan tujuan. Ukuran kecil untuk anak atau gigi depan, ukuran lebih besar untuk dewasa, dan bentuk khusus untuk oklusal.

Penempatan yang baik lebih penting daripada jenis reseptor, karena gigi yang tidak masuk bingkai tidak dapat diperbaiki oleh teknologi apa pun.

## Film radiografi

```visual
{"id": "film", "jenis": "pasangan", "judul": "Bagian film intraoral", "pasangan": [{"a": "Emulsi", "b": "kristal perak halida"}, {"a": "Dasar", "b": "lembaran plastik"}, {"a": "Kertas hitam", "b": "cegah cahaya"}, {"a": "Lembar timbal", "b": "tahan hamburan balik"}, {"a": "Titik timbul", "b": "penanda orientasi"}, {"a": "Pembungkus", "b": "tahan air ludah"}]}
```

```visual
{"id": "cepat", "jenis": "banding", "judul": "Kecepatan film", "baris": ["Dosis"], "panel": [{"judul": "Kecepatan D", "nilai": ["lebih tinggi"], "nada": "warn"}, {"judul": "Kecepatan E", "nilai": ["sedang"], "nada": "info"}, {"judul": "Kecepatan F", "nilai": ["lebih rendah"], "nada": "good"}]}
```

**Film** memakai emulsi perak halida. Film yang lebih cepat memerlukan dosis lebih rendah.

Film intraoral tersusun dari dasar plastik yang dilapisi emulsi pada kedua sisi, dibungkus kertas hitam dan lembar timbal tipis dalam amplop kedap ludah.

Lembar timbal berada di belakang film, menyerap hamburan balik dan mengurangi paparan jaringan di belakangnya. Bila film terbalik sehingga lembar menghadap sumber, muncul corak khas dan gambar lebih terang.

Titik timbul pada sudut film menandai orientasi agar kanan dan kiri tidak tertukar saat dipasang.

Kecepatan film menyatakan seberapa peka. Menggunakan film yang lebih cepat termasuk cara paling mudah menurunkan dosis pada klinik yang masih memakai film.

Film disimpan di tempat sejuk, kering, terlindung dari radiasi, dan dipakai sebelum tanggal kedaluwarsa.

Bayangan laten adalah perubahan kecil pada kristal yang terkena foton, belum terlihat tetapi sudah menyimpan informasi. Pengembang memperbesar perubahan itu menjadi butiran perak yang tampak.

Pengolahan karena itu dapat memperbaiki atau merusak informasi yang sudah terekam, dan tidak dapat menciptakan informasi yang tidak pernah ada.

Sisi depan film, yang menghadap sumber, dapat dikenali dari pembungkusnya. Memasang terbalik adalah kesalahan yang mudah dihindari bila kebiasaan memeriksa bungkus dilakukan setiap kali.

Setelah dipaparkan, film dijaga dari kelembapan dan ludah pada bungkusnya sebelum dibuka di kamar gelap, agar emulsi tidak ternoda.

## Pengolahan film

```visual
{"id": "olah", "jenis": "skema", "judul": "Pengolahan film", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Perak terbentuk.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pengembang</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Hentikan.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bilas</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Buang kristal tak terpapar.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">penetap</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Hilangkan kimia.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">cuci</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Bebas debu.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">keringkan</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Perak terbentuk.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pengembang</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Hentikan.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bilas</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Buang kristal tak terpapar.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">penetap</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Hilangkan kimia.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">cuci</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Bebas debu.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">keringkan</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">penetap</text></svg>", "tab": "Ingat", "nada": "info", "butir": ["Penetap lengkap mencegah film menguning."]}]}
```

```visual
{"id": "kimia", "jenis": "banding", "judul": "Masalah pengolahan", "baris": ["Penyebab"], "panel": [{"judul": "Terlalu gelap", "nilai": ["waktu atau suhu berlebih"], "nada": "warn"}, {"judul": "Terlalu terang", "nilai": ["larutan lemah atau dingin"], "nada": "warn"}, {"judul": "Berkabut", "nilai": ["bocor cahaya"], "nada": "bad"}, {"judul": "Noda cokelat", "nilai": ["cucian kurang"], "nada": "info"}]}
```

Pengolahan mengubah bayangan laten menjadi gambar yang terlihat dan menetap. Waktu, suhu, dan kesegaran larutan menentukan hasil.

Pengembang mengubah kristal yang terpapar menjadi perak logam hitam. Bilasan menghentikan proses. Penetap melarutkan kristal yang tidak terpapar sehingga gambar menjadi permanen dan jernih. Pencucian akhir menghilangkan sisa kimia, lalu film dikeringkan.

Pengolahan manual memakai cara waktu dan suhu: suhu larutan diukur, lalu waktu disesuaikan dengan tabel pabrik. Melihat film sekilas untuk menentukan lamanya bukan cara yang andal.

Kamar gelap harus kedap cahaya dengan lampu pengaman yang sesuai dan berjarak cukup. Lampu yang terlalu dekat atau terlalu terang menimbulkan kabut.

Larutan menurun kekuatannya karena dipakai dan teroksidasi, sehingga diganti menurut jadwal, bukan menunggu gambar memburuk.

Mesin otomatis mempercepat dan menyeragamkan hasil, tetapi rolnya perlu dibersihkan agar tidak meninggalkan garis.

Kesalahan pengolahan sering terulang karena sumbernya tidak dicari. Mencatat hasil beserta suhu, waktu, dan tanggal ganti larutan memudahkan menemukan pola.

Film yang belum ditetapkan sempurna akan berubah warna berbulan-bulan kemudian, sehingga arsip yang tampak baik hari ini bisa tak terbaca nanti.

Keselamatan di kamar pengolahan juga perlu diperhatikan. Larutan kimia dapat mengiritasi kulit dan mata, sehingga dipakai sarung, ventilasi, dan pengelolaan limbah sesuai aturan. Sisa penetap mengandung perak yang tidak boleh dibuang sembarangan.

Peralihan ke digital menghilangkan limbah kimia ini, tetapi menambah limbah barier dan kebutuhan mengelola perangkat elektronik.

## Sensor padat

```visual
{"id": "sensor", "jenis": "zona", "judul": "Sensor langsung", "zona": [{"t": "CCD", "sub": "muatan dibaca berurutan", "nada": "info", "butir": ["kabel"]}, {"t": "CMOS", "sub": "tiap piksel punya rangkaian", "nada": "good", "butir": ["hemat daya"]}, {"t": "Nirkabel", "sub": "kirim radio", "nada": "warn", "butir": ["baterai"]}]}
```

```visual
{"id": "banding", "jenis": "banding", "judul": "Sensor vs pelat", "baris": ["Keunggulan", "Kelemahan"], "panel": [{"judul": "Sensor padat", "nilai": ["gambar segera", "tebal dan kaku"], "nada": "info"}, {"judul": "Pelat fosfor", "nilai": ["tipis lentur", "perlu dipindai"], "nada": "good"}]}
```

**Sensor padat** mengubah sinar menjadi sinyal listrik dan menampilkan gambar segera.

Sensor langsung berisi lapisan pengubah sinar menjadi cahaya dan larik elemen peka yang mengubah cahaya menjadi muatan. Pada CCD muatan dipindahkan berurutan untuk dibaca, sedangkan pada CMOS tiap piksel memiliki rangkaian baca sendiri.

Bagi pemakai, perbedaan itu kurang terasa dibanding ketebalan sensor, kabel, dan luas daerah aktifnya. Daerah aktif sensor sering lebih kecil daripada film ukuran sebanding, sehingga penempatan perlu lebih cermat.

Sensor yang kaku dapat sulit ditempatkan di daerah posterior atau pada pasien dengan refleks muntah. Pemegang reseptor yang tepat sangat membantu.

Karena mahal dan rapuh, sensor dijauhkan dari gigitan langsung, jatuh, dan tarikan kabel.

## Pelat fosfor

```visual
{"id": "psp", "jenis": "alur", "judul": "Siklus pelat fosfor", "langkah": [{"t": "Papar", "d": "simpan energi", "nada": "info"}, {"t": "Pindai", "d": "laser membaca", "nada": "warn"}, {"t": "Hapus", "d": "cahaya terang", "nada": "info"}, {"t": "Pakai ulang", "d": "dengan barier", "nada": "good"}]}
```

**Pelat fosfor** menyimpan energi lalu dibaca laser. Ia tipis dan lentur seperti film.

Pada pelat fosfor, energi sinar tersimpan dalam kristal. Pemindai laser melepaskan energi itu sebagai cahaya yang diukur lalu diubah menjadi gambar. Setelah dibaca, sisa energi dihapus dengan cahaya terang agar pelat bisa dipakai lagi.

Pelat yang terpapar cahaya ruang sebelum dipindai kehilangan sebagian informasi, sehingga dijaga dalam pembungkus dan dipindai segera.

Rentang dinamisnya lebar, sehingga toleransi terhadap kesalahan eksposur lebih besar, yang sekaligus membuat dosis berlebih tidak terlihat.

Pelat mudah tergores dan tertekuk. Goresan menetap pada semua gambar berikutnya.

Pemilihan antara sensor dan pelat sering bergantung pada pasien. Pada anak kecil atau pasien dengan mulut sempit, pelat yang tipis lebih mudah diterima. Pada pekerjaan yang membutuhkan hasil cepat, misalnya selama perawatan saluran akar, sensor memberi keuntungan.

Banyak klinik memakai keduanya sesuai kebutuhan.

Sensor nirkabel menghilangkan kabel tetapi membawa baterai yang harus diisi dan jangkauan yang terbatas. Gangguan sinyal dapat membuat gambar tidak terkirim, sehingga perlu diperiksa sebelum pasien pergi.

Pemindai pelat memerlukan perawatan, karena debu dan goresan di jalur pelat meninggalkan garis pada gambar.

## Kualitas gambar

```visual
{"id": "kualitas", "jenis": "pasangan", "judul": "Ukuran mutu", "pasangan": [{"a": "Resolusi spasial", "b": "detail terkecil"}, {"a": "Resolusi kontras", "b": "tingkat abu"}, {"a": "Derau", "b": "bintik acak"}, {"a": "Rentang dinamis", "b": "toleransi eksposur"}, {"a": "Sensitivitas", "b": "dosis diperlukan"}, {"a": "Piksel", "b": "titik penyusun"}]}
```

```visual
{"id": "bit", "jenis": "zona", "judul": "Kedalaman bit", "zona": [{"t": "8 bit", "sub": "256 tingkat abu", "nada": "info", "butir": ["cukup dilihat"]}, {"t": "Lebih tinggi", "sub": "lebih banyak tingkat", "nada": "good", "butir": ["jendela diatur"]}, {"t": "Layar", "sub": "terbatas", "nada": "warn", "butir": ["kalibrasi"]}]}
```

Mutu dinilai dari detail, tingkat abu, derau, dan rentang eksposur yang masih memberi gambar baik.

Resolusi spasial menyatakan garis terkecil yang masih dapat dibedakan, dan dipengaruhi ukuran piksel, lapisan pengubah, serta gerakan.

Resolusi kontras menyatakan kemampuan membedakan perbedaan kepadatan yang halus, terkait kedalaman bit. Layar dan mata manusia membatasi berapa banyak tingkat yang benar-benar terlihat.

Derau muncul terutama saat foton terlalu sedikit. Gambar dengan derau tinggi dapat menyembunyikan karies awal atau garis fraktur.

Mutu terbaik bukan gambar yang paling halus dengan dosis tinggi, melainkan gambar yang cukup untuk menjawab pertanyaan klinis dengan dosis wajar.

Dua klinik dengan alat yang sama dapat menghasilkan mutu berbeda karena penempatan, pengaturan, dan cara membaca. Membandingkan gambar dengan gambar acuan yang disepakati membantu menjaga konsistensi.

Cara sederhana menilai mutu secara berkala adalah memotret benda uji dengan pola garis dan tangga kepadatan pada pengaturan tetap, lalu membandingkannya dengan gambar acuan. Perubahan menandakan masalah reseptor, pemindai, atau alat sinar.

## Pengolahan dan penyimpanan digital

```visual
{"id": "alat", "jenis": "skema", "judul": "Mengatur tampilan", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Mentah.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pilih gambar asli</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Wajar.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">atur kecerahan dan kontras</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Tanpa berlebihan.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">perbesar daerah</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Kalibrasi.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">gunakan ukur bila perlu</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Rekam.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">simpan tanpa mengubah asli</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Mentah.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pilih gambar asli</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Wajar.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">atur kecerahan dan kontras</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Tanpa berlebihan.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">perbesar daerah</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Kalibrasi.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">gunakan ukur bila perlu</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Rekam.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">simpan tanpa mengubah asli</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">perbesar daerah</text></svg>", "tab": "Ingat", "nada": "warn", "butir": ["Olah tampilan tidak menambah informasi."]}]}
```

```visual
{"id": "simpan", "jenis": "pasangan", "judul": "Sistem penyimpanan", "pasangan": [{"a": "DICOM", "b": "format standar medis"}, {"a": "PACS", "b": "sistem arsip gambar"}, {"a": "Identitas", "b": "melekat pada berkas"}, {"a": "Cadangan", "b": "terpisah"}, {"a": "Akses", "b": "terbatas"}, {"a": "Audit", "b": "jejak perubahan"}]}
```

Format **DICOM** menyimpan gambar bersama identitas dan pengaturan, sementara sistem arsip menjaganya.

Pengubahan kecerahan, kontras, pembesaran, dan penajaman membantu melihat informasi yang sudah ada. Penajaman berlebihan dapat menciptakan tepi semu yang mirip garis fraktur atau karies.

Pengukuran panjang pada layar memerlukan kalibrasi dan tetap terpengaruh distorsi geometri saat pengambilan.

Berkas asli disimpan tanpa diubah, dan versi olahan ditandai. Standar format membuat gambar bisa dibuka di perangkat berbeda beserta informasi pasien dan pengambilan.

Akses dibatasi, cadangan dibuat, dan uji pemulihan dilakukan agar arsip benar-benar dapat dipakai saat dibutuhkan.

Identitas pasien, tanggal, dan sisi harus melekat pada berkas sejak awal. Memberi nama belakangan dari ingatan adalah jalan menuju tertukar.

Saat berkas dikirim ke dokter lain, sertakan dalam format yang mempertahankan informasi, bukan tangkapan layar.

Sistem yang baik mencatat siapa membuka dan mengubah berkas. Jejak itu penting bila suatu hari timbul perselisihan tentang apa yang terlihat pada saat keputusan dibuat.

Data gambar termasuk informasi kesehatan yang sensitif, sehingga pengiriman lewat jaringan memerlukan pengamanan.

## Artefak dan kebersihan

```visual
{"id": "artefak", "jenis": "banding", "judul": "Artefak", "baris": ["Sebab"], "panel": [{"judul": "Goresan pelat", "nilai": ["penanganan kasar"], "nada": "warn"}, {"judul": "Bayangan ganda", "nilai": ["dua kali paparan"], "nada": "bad"}, {"judul": "Garis atau titik", "nilai": ["kotoran atau rusak"], "nada": "info"}, {"judul": "Terbalik bercorak", "nilai": ["sisi salah"], "nada": "warn"}]}
```

```visual
{"id": "steril", "jenis": "skema", "judul": "Kebersihan reseptor", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Baru.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pasang barier</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Bersih.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pakai sarung</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Hati-hati.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lepas barier tanpa sentuh dalam</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Sesuai pabrik.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">disinfeksi permukaan</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Terlindung.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">simpan bersih</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Baru.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pasang barier</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Bersih.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pakai sarung</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Hati-hati.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lepas barier tanpa sentuh dalam</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Sesuai pabrik.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">disinfeksi permukaan</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Terlindung.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">simpan bersih</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pakai sarung</text></svg>", "tab": "Ingat", "nada": "warn", "butir": ["Sensor umumnya tidak boleh diautoklaf."]}]}
```

```visual
{"id": "jaga", "jenis": "pasangan", "judul": "Merawat reseptor", "pasangan": [{"a": "Kabel sensor", "b": "jangan ditarik"}, {"a": "Pelat", "b": "jangan ditekuk"}, {"a": "Gigitan", "b": "gunakan pemegang"}, {"a": "Simpan", "b": "kotak pelindung"}, {"a": "Periksa", "b": "gambar uji"}, {"a": "Ganti", "b": "bila rusak"}]}
```

**Artefak** adalah bagian gambar yang tidak berasal dari anatomi pasien.

Artefak dapat berasal dari reseptor, penanganan, pengolahan, pemindai, atau pasien. Mengenali polanya mencegah salah diagnosis.

Paparan ganda menumpuk dua anatomi. Gambar kosong dapat berarti tidak ada paparan atau reseptor terbalik, sedangkan gambar seluruhnya hitam menandakan paparan cahaya pada film.

Reseptor dibungkus barier yang diganti tiap pasien, dipegang dengan sarung bersih, dan permukaannya didisinfeksi sesuai petunjuk. Panas autoklaf merusak sebagian besar sensor.

Barier yang robek dianggap kontaminasi dan reseptor dibersihkan sebelum dipakai lagi.

Pelat yang rusak tidak boleh dipaksakan demi berhemat, karena artefaknya dapat menyamarkan atau menyerupai kelainan.

Alur kebersihan yang tertib: siapkan barier sebelum pasien datang, pasang dengan sarung bersih, masukkan ke pemegang, ambil gambar, lepas barier tanpa menyentuh reseptor dengan permukaan luar yang kotor, lalu disinfeksi dan simpan.

Pemegang reseptor yang tahan panas disterilkan, dan yang sekali pakai dibuang.

## Penerapan klinis

```visual
{"id": "algo", "jenis": "pohon", "judul": "Algoritma: gambar berbintik", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Eksposur terlalu rendah?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Naikkan sesuai indikasi", "alasan": "Hindari berlebih.", "nada": "warn"}, "c": {"tanya": "Reseptor atau pemindai bermasalah?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Bersihkan, kalibrasi, atau ganti", "alasan": "Uji gambar.", "nada": "info"}, "e": {"hasil": "Tinjau pengaturan tampilan", "alasan": "Bandingkan dengan acuan.", "nada": "info"}}}
```

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus: pelat memberi bayangan samar", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Pelat dihapus sempurna sebelum dipakai?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"tanya": "Pelat tergores atau tertekuk?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "c": {"hasil": "Hapus lengkap sebelum pakai", "alasan": "Cek alat penghapus.", "nada": "warn"}, "d": {"hasil": "Ganti pelat", "alasan": "Rawat dengan benar.", "nada": "warn"}, "e": {"hasil": "Periksa pemindai", "alasan": "Panggil teknisi.", "nada": "info"}}}
```

Pada kasus pembuka, klinik perlu menetapkan waktu eksposur digital sesuai reseptor, memakai pengaturan terendah yang masih diagnostik, dan mencatat serta meninjau pengulangan.

> [!warning] Gambar digital mudah menipu
> Eksposur berlebih tetap tampak baik.

> [!klinis] Barier baru tiap pasien
> Sensor tidak boleh menjadi jalan penularan.

> [!tip] Cara ingat
> Film: kimia. Sensor: langsung. Pelat: dipindai.

Pada pengaturan klinik yang baru beralih, uji beberapa waktu eksposur pada benda uji, pilih yang terendah dengan mutu memadai, lalu tempel sebagai acuan di dekat panel. Tinjau ulang setiap beberapa bulan.

Urutan peralihan yang tertib dapat diringkas sebagai berikut.

```visual
{"id": "ganti", "jenis": "skema", "judul": "Beralih ke reseptor baru", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Benda uji.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">uji beberapa waktu eksposur</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Bukan paling halus.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pilih terendah yang diagnostik</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Di panel.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tempel sebagai acuan</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Penempatan.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">latih semua pemakai</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Catat pengulangan.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tinjau berkala</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Benda uji.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">uji beberapa waktu eksposur</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Bukan paling halus.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pilih terendah yang diagnostik</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Di panel.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tempel sebagai acuan</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Penempatan.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">latih semua pemakai</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Catat pengulangan.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tinjau berkala</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pilih terendah yang diagnostik</text></svg>", "tab": "Ingat", "nada": "warn", "butir": ["Pengaturan lama film tidak berlaku."]}]}
```

Bila gambar mencurigakan tetapi tidak pasti, pertimbangkan asal artefak lebih dulu dengan memeriksa apakah tanda yang sama muncul pada gambar pasien lain.

## Sudut Dokter Gigi

Periksa gambar asli sebelum mengubah tampilan, dan jangan menyimpulkan lesi dari tampilan yang terlalu diolah.

Catat reseptor dan pengaturan yang dipakai.

## Pola kasus high-yield {highyield}

- Film F: dosis lebih rendah.
- Fixer tak lengkap: film menguning.
- Bocor cahaya: berkabut.
- Pelat: hapus sebelum pakai.
- Olah digital tak menambah informasi.

Latihan pertama: gambar susunan film intraoral dan jelaskan fungsi setiap lapisan.

Latihan kedua: urutkan tahap pengolahan dan sebutkan kesalahan yang terjadi bila satu tahap dilewati.

Latihan ketiga: bandingkan gambar sensor dan pelat pada benda uji yang sama.

Latihan keempat: ubah kontras dan ketajaman satu gambar, lalu catat kapan tampilan mulai menipu.

Latihan kelima: susun prosedur pembersihan reseptor satu halaman.

Latihan keenam: diskusikan apa yang harus diubah ketika klinik berpindah dari film ke digital.

Pegangan akhirnya, reseptor yang lebih canggih hanya menguntungkan pasien bila pengaturan, penanganan, dan pembacaannya ikut diperbaiki.

Dokter gigi tidak harus memahami elektronika di balik sensor, tetapi perlu memahami apa yang dapat dan tidak dapat dilakukannya. Sensor tidak membuat gambar buruk menjadi baik, tidak menggantikan penempatan yang benar, dan tidak membebaskan dari kewajiban membenarkan setiap paparan.

Dengan cara pandang itu, pembelian alat dinilai dari manfaat bagi pasien dan alur kerja, bukan dari angka di brosur. Tanyakan pula biaya perawatan, ketersediaan suku cadang, dukungan teknis, dan bagaimana data lama dipindahkan.

Keputusan yang baik lahir dari pertanyaan semacam itu, dan dari kesediaan mengukur hasil setelah alat dipakai beberapa bulan.

Ketika memilih, beberapa pertimbangan dibandingkan sekaligus.

```visual
{"id": "pilihan", "jenis": "pasangan", "judul": "Memilih reseptor", "pasangan": [{"a": "Biaya awal", "b": "beli dan pasang"}, {"a": "Perawatan", "b": "barier, penggantian"}, {"a": "Kenyamanan", "b": "tebal atau lentur"}, {"a": "Kecepatan", "b": "segera atau dipindai"}, {"a": "Arsip", "b": "penyimpanan data"}, {"a": "Dukungan", "b": "teknisi tersedia"}]}
```

Latihan ketujuh: rancang daftar periksa harian untuk pemindai atau sensor, berisi lima hal yang harus dicek sebelum pasien pertama.

Latihan kedelapan: tulis penjelasan singkat untuk pasien tentang mengapa gambar digital tidak berarti boleh diambil sesering mungkin.

Catatan terakhir tentang kejujuran data: gambar diagnostik adalah bagian dari rekam medis. Mempercantik tampilan untuk keperluan presentasi boleh, asalkan versi asli tetap ada dan perubahan diberi keterangan. Menghapus atau menutupi bagian gambar untuk menyembunyikan kesalahan bukan sekadar masalah teknis, melainkan pelanggaran etika.

Kebiasaan menyimpan apa adanya melindungi pasien, dan juga melindungi dokter gigi bila keputusan klinis dipertanyakan di kemudian hari. Itu alasan cukup untuk menatanya sejak hari pertama memakai sistem digital, bukan setelah muncul masalah.

Sederhananya, reseptor menentukan cara gambar dibuat, tetapi orang menentukan apakah gambar itu berguna.

Ketika ragu, kembalilah ke tiga pertanyaan sederhana: apakah paparan ini dibenarkan, apakah reseptor dan pengaturannya tepat untuk pasien ini, dan apakah gambar yang dihasilkan benar-benar dibaca serta disimpan dengan baik. Tiga jawaban yang jujur cukup untuk mencegah sebagian besar kesalahan yang dibahas pada bab ini.

Bab berikutnya membahas teknik periapikal, tempat reseptor dipakai paling sering dan ketelitian penempatan paling diuji.

## Flashcard {kartu}

- [film radiografi] Kristal peka pada emulsi film? :: Perak halida
- [film radiografi] Pada reseptor radiografi, film tercepat dosis terendah? :: Kecepatan F
- [film radiografi] Lembar di belakang film menahan? :: Hamburan balik
- [film radiografi] Pada reseptor radiografi, penanda orientasi film? :: Titik timbul
- [film radiografi] Gambar tak tampak sebelum diolah? :: Bayangan laten
- [pengolahan film] Pada reseptor radiografi, larutan pertama pengolahan? :: Larutan pengembang
- [pengolahan film] Larutan pembuang kristal tak terpapar? :: Larutan penetap
- [pengolahan film] Pada reseptor radiografi, film terlalu gelap karena? :: Waktu berlebih
- [pengolahan film] Pada reseptor radiografi, film berkabut karena? :: Bocor cahaya
- [pengolahan film] Pada reseptor radiografi, noda cokelat karena? :: Pencucian kurang
- [sensor padat] Pada reseptor radiografi, dua jenis sensor padat? :: CCD CMOS
- [sensor padat] Pada reseptor radiografi, kelebihan utama sensor padat? :: Gambar segera
- [sensor padat] Pada reseptor radiografi, kekurangan sensor padat? :: Tebal kaku
- [sensor padat] Pada reseptor radiografi, sensor nirkabel memakai? :: Daya baterai
- [sensor padat] Pada reseptor radiografi, yang dipasang pada sensor? :: Pelindung barier
- [pelat fosfor] Pada reseptor radiografi, pelat dibaca dengan? :: Sinar laser
- [pelat fosfor] Pada reseptor radiografi, pelat dihapus dengan? :: Cahaya terang
- [pelat fosfor] Pada reseptor radiografi, sifat pelat dibanding sensor? :: Tipis lentur
- [pelat fosfor] Pada reseptor radiografi, singkatan pelat fosfor? :: Disebut PSP
- [pelat fosfor] Pada reseptor radiografi, pelat tergores menghasilkan? :: Artefak garis
- [kualitas gambar] Pada reseptor radiografi, detail terkecil yang terlihat? :: Resolusi spasial
- [kualitas gambar] Pada reseptor radiografi, jumlah tingkat abu terkait? :: Kedalaman bit
- [kualitas gambar] Pada reseptor radiografi, bintik acak pada gambar? :: Disebut derau
- [kualitas gambar] Pada reseptor radiografi, rentang toleransi eksposur? :: Rentang dinamis
- [kualitas gambar] Pada reseptor radiografi, titik penyusun gambar? :: Disebut piksel
- [pengolahan dan penyimpanan digital] Pada reseptor radiografi, format gambar medis standar? :: Format DICOM
- [pengolahan dan penyimpanan digital] Pada reseptor radiografi, sistem arsip gambar medis? :: Sistem PACS
- [pengolahan dan penyimpanan digital] Pada reseptor radiografi, olah tampilan menambah informasi? :: Tidak menambah
- [pengolahan dan penyimpanan digital] Pada reseptor radiografi, yang harus tetap utuh? :: Gambar asli
- [pengolahan dan penyimpanan digital] Pada reseptor radiografi, data arsip perlu? :: Cadangan terpisah
- [artefak dan kebersihan] Pada reseptor radiografi, dua kali paparan menimbulkan? :: Bayangan ganda
- [artefak dan kebersihan] Pada reseptor radiografi, pelindung reseptor tiap pasien? :: Barier baru
- [artefak dan kebersihan] Pada reseptor radiografi, sensor umumnya tak boleh? :: Disterilkan autoklaf
- [artefak dan kebersihan] Pada reseptor radiografi, pelat jangan? :: Dibengkokkan keras
- [artefak dan kebersihan] Pada reseptor radiografi, kabel sensor jangan? :: Ditarik kasar
- [film radiografi] Pada reseptor radiografi, film cepat menurunkan? :: Dosis pasien
- [pengolahan film] Pada reseptor radiografi, ruang pengolahan manual disebut? :: Kamar gelap
- [sensor padat] Pada reseptor radiografi, sinyal dikirim ke? :: Komputer pembaca
- [kualitas gambar] Pada reseptor radiografi, eksposur rendah digital menimbulkan? :: Derau tinggi
- [artefak dan kebersihan] Pada reseptor radiografi, gambar uji berkala untuk? :: Pantau mutu
