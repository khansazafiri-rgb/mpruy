<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan tujuan evaluasi penggunaan obat dan pemakaian rasional.
- Menghitung DDD dan DDD per 100 hari rawat.
- Menghitung indikator peresepan sederhana.
- Menyusun kriteria penggunaan dan menilai kepatuhan.
- Merancang intervensi lalu mengukur hasilnya.

## Kasus pembuka

Laporan tahunan menunjukkan pembelian satu antibiotik mahal naik hampir dua kali, padahal jumlah pasien rawat hampir sama. Direktur bertanya apakah ini pemborosan.

Bagaimana menjawabnya dengan data, bukan dugaan?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Evaluasi obat", "d": "siklus mutu", "anak": [{"t": "Tujuan", "d": "alasan", "anak": [{"t": "Rasional"}]}, {"t": "ATC/DDD", "d": "kuantitas", "anak": [{"t": "DDD"}]}, {"t": "Indikator", "d": "peresepan", "anak": [{"t": "Lima"}]}, {"t": "Kriteria", "d": "kualitas", "anak": [{"t": "Audit"}]}, {"t": "Intervensi", "d": "ubah", "anak": [{"t": "Umpan balik"}]}]}}
```

**Evaluasi penggunaan obat** adalah kegiatan terencana dan berulang untuk menilai apakah obat dipakai dengan tepat, aman, dan efisien, lalu memperbaikinya. Kata kuncinya ialah berulang: sekali mengukur tanpa tindakan hanya menghasilkan laporan.

```visual
{"id": "siklus_s", "jenis": "skema", "judul": "Siklus evaluasi: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"data pemakaian\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ukur</text></g><g data-tip=\"dengan kriteria\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Bandingkan</text></g><g data-tip=\"intervensi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Perbaiki</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga langkah"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"data pemakaian\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ukur</text></g><g data-tip=\"dengan kriteria\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Bandingkan</text></g><g data-tip=\"intervensi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Perbaiki</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Ukur"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"data pemakaian\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ukur</text></g><g data-tip=\"dengan kriteria\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Bandingkan</text></g><g data-tip=\"intervensi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Perbaiki</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Banding"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"data pemakaian\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ukur</text></g><g data-tip=\"dengan kriteria\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Bandingkan</text></g><g data-tip=\"intervensi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Perbaiki</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Perbaiki"]}]}
```

Ada dua sisi yang diukur. Sisi kuantitas menjawab seberapa banyak obat dipakai. Sisi kualitas menjawab apakah pemakaian itu sesuai. Angka pemakaian yang tinggi belum tentu salah, dan angka yang rendah belum tentu baik.

Bab ini berjalan dari alasan melakukan evaluasi, cara menghitung jumlah, indikator sederhana, kriteria mutu, sampai cara mengubah kebiasaan.

Cara belajar bab ini ialah membayangkan diri sebagai apoteker yang diberi tumpukan resep dan laporan gudang, lalu diminta menjawab satu pertanyaan sederhana dari pimpinan. Data mentah tidak menjawab apa pun sampai diberi penyebut, pembanding, dan standar. Tiga hal itu berulang di seluruh bab.

**Penyebut** menempatkan jumlah pada skala yang adil, misalnya per seratus hari rawat. **Pembanding** memberi arah, misalnya bulan yang sama tahun lalu atau rumah sakit setara. **Standar** menyatakan apa yang dianggap baik, misalnya pedoman terapi yang disepakati.

Tanpa ketiganya, angka besar mudah ditafsirkan sebagai boros dan angka kecil sebagai hemat, padahal keduanya bisa keliru.

Bab ini juga menjadi penutup mata kuliah. Biaya, model, desain studi, dan ukuran risiko yang sudah dipelajari bertemu di sini: evaluasi penggunaan obat memakai semuanya untuk memperbaiki keputusan sehari-hari di rumah sakit, apotek, dan puskesmas.

Evaluasi yang baik tidak harus besar. Satu pertanyaan sempit yang dijawab dengan data bersih, ditindaklanjuti, lalu diukur ulang jauh lebih bernilai daripada laporan tebal yang hanya disimpan.

Sebagai pegangan, ajukan empat pertanyaan pada setiap topik: apa yang ingin diketahui, data apa yang menjawabnya, dibandingkan dengan apa, dan apa yang akan dilakukan bila hasilnya buruk. Bila pertanyaan keempat tidak punya jawaban, pertimbangkan lagi apakah topik itu layak dikerjakan sekarang.

Libatkan sejak awal orang yang kebiasaannya akan dinilai. Temuan yang disusun bersama jauh lebih mudah diterima daripada yang datang sebagai kejutan.

## Tujuan EPO

```visual
{"id": "rasional", "jenis": "pasangan", "judul": "Pemakaian rasional", "pasangan": [{"a": "Tepat indikasi", "b": "ada alasan klinis"}, {"a": "Tepat obat", "b": "pilihan sesuai"}, {"a": "Tepat dosis", "b": "besar dan lama"}, {"a": "Tepat pasien", "b": "tanpa kontraindikasi"}, {"a": "Tepat biaya", "b": "terjangkau"}]}
```

Pemakaian obat yang **rasional** berarti pasien menerima obat sesuai kebutuhan klinis, dengan dosis yang sesuai, dalam jangka waktu cukup, dan dengan biaya yang terjangkau bagi pasien dan masyarakat.

```visual
{"id": "masalah", "jenis": "banding", "judul": "Bentuk masalah pemakaian", "baris": ["Contoh"], "panel": [{"judul": "Berlebih", "nilai": ["antibiotik untuk pilek"], "nada": "bad"}, {"judul": "Kurang", "nilai": ["obat kronik terputus"], "nada": "warn"}, {"judul": "Keliru", "nilai": ["dosis tak sesuai ginjal"], "nada": "bad"}]}
```

Masalahnya bisa berupa obat berlebih, kurang, atau keliru. Obat berlebih menambah efek samping dan biaya. Obat kurang membuat penyakit tidak terkendali. Obat keliru, misalnya dosis tidak disesuaikan dengan fungsi ginjal, membahayakan langsung.

Tujuan evaluasi antara lain meningkatkan mutu terapi, menurunkan kejadian efek samping, mengendalikan biaya, mendukung formularium, dan memberi dasar pendidikan.

```visual
{"id": "jenis_evaluasi", "jenis": "banding", "judul": "Waktu evaluasi", "baris": ["Kapan"], "panel": [{"judul": "Prospektif", "nilai": ["sebelum obat diberikan"], "nada": "good"}, {"judul": "Konkuren", "nilai": ["selama terapi berjalan"], "nada": "info"}, {"judul": "Retrospektif", "nilai": ["sesudah terapi selesai"], "nada": "warn"}]}
```

Evaluasi prospektif dilakukan sebelum obat diberikan, misalnya tinjauan resep. Konkuren dilakukan selama terapi berjalan sehingga masih bisa diubah untuk pasien itu. Retrospektif memakai catatan sesudah terapi, murah tetapi hanya berguna bagi pasien berikutnya.

Contoh sehari-hari: resep berisi tujuh jenis obat untuk keluhan ringan, antibiotik diberikan untuk infeksi virus, atau obat tekanan darah dihentikan pasien karena merasa sehat. Ketiganya berbeda bentuk tetapi sama-sama menunjukkan celah antara kebutuhan dan pemakaian.

Penyebabnya juga beragam: kebiasaan lama, permintaan pasien, keterbatasan waktu konsultasi, promosi produk, ketersediaan obat, atau kurangnya informasi. Intervensi yang tepat bergantung pada penyebab yang sebenarnya, sehingga evaluasi tidak berhenti pada menghitung.

Evaluasi juga sebaiknya dirancang dengan tujuan jelas. Pertanyaan yang kabur seperti apakah pemakaian obat sudah baik sulit dijawab, sedangkan pertanyaan apakah antibiotik profilaksis bedah diberikan dalam waktu yang ditetapkan dapat diukur.

Organisasi evaluasi biasanya berada di bawah komite farmasi dan terapi. Komite menyetujui topik, kriteria, dan ambang, kemudian menerima hasil dan memutuskan tindak lanjut. Dukungan pimpinan membuat rekomendasi lebih mungkin dijalankan.

Rencana kerja memuat siapa mengumpulkan data, dari mana, berapa sampel, kapan dianalisis, dan kepada siapa dilaporkan. Tanpa pembagian tugas, kegiatan sering berhenti setelah pengumpulan data.

Perlu pula disepakati jadwal pengukuran ulang sejak awal agar siklus tidak terputus ketika perhatian beralih ke masalah lain.

Pemakaian kurang sering luput karena tidak terlihat pada data pembelian. Pasien yang seharusnya menerima obat pencegahan tetapi tidak diresepkan hanya akan tampak bila evaluasi berangkat dari daftar pasien menurut diagnosis, bukan dari daftar obat. Karena itu beberapa evaluasi dimulai dari penyakit: semua pasien dengan kondisi tertentu ditelusuri, lalu diperiksa apakah terapi yang dianjurkan diberikan.

Pendekatan dari obat dan pendekatan dari penyakit saling melengkapi, yang pertama menemukan pemakaian berlebih dan keliru, yang kedua menemukan kekurangan.

## Metode ATC DDD

```visual
{"id": "atc_s", "jenis": "skema", "judul": "Unsur ATC DDD: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"golongan obat\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ATC</text></g><g data-tip=\"dosis baku harian\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">DDD</text></g><g data-tip=\"hari rawat\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Penyebut</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga unsur"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"golongan obat\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ATC</text></g><g data-tip=\"dosis baku harian\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">DDD</text></g><g data-tip=\"hari rawat\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Penyebut</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Golongan"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"golongan obat\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ATC</text></g><g data-tip=\"dosis baku harian\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">DDD</text></g><g data-tip=\"hari rawat\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Penyebut</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Dosis"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"golongan obat\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ATC</text></g><g data-tip=\"dosis baku harian\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">DDD</text></g><g data-tip=\"hari rawat\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Penyebut</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Penyebut"]}]}
```

Membandingkan pemakaian dalam tablet atau rupiah menyesatkan karena kekuatan sediaan dan harga berbeda. Sistem **ATC** mengelompokkan obat, dan **DDD** memberi satuan baku jumlah.

```visual
{"id": "atc_level", "jenis": "alur", "judul": "Lima tingkat ATC", "langkah": [{"t": "Kelompok anatomi", "d": "", "nada": "info"}, {"t": "Kelompok terapi", "d": "", "nada": "info"}, {"t": "Subkelompok farmakologi", "d": "", "nada": "warn"}, {"t": "Subkelompok kimia", "d": "", "nada": "warn"}, {"t": "Zat kimia", "d": "", "nada": "good"}]}
```

Kode ATC memiliki lima tingkat: kelompok anatomi utama, kelompok terapi, subkelompok farmakologi, subkelompok kimia, dan zat kimia. Satu zat dapat memiliki lebih dari satu kode bila dipakai untuk tujuan berbeda.

**DDD** atau dosis harian terdefinisi ialah perkiraan rata-rata dosis pemeliharaan per hari untuk indikasi utama pada orang dewasa. Nilainya ditetapkan oleh pusat kolaborasi WHO dan dapat direvisi.

```visual
{"id": "hitung_ddd", "jenis": "alur", "judul": "Menghitung DDD", "langkah": [{"t": "Jumlahkan total obat keluar", "d": "", "nada": "info"}, {"t": "Ubah ke gram", "d": "", "nada": "info"}, {"t": "Bagi dengan DDD baku", "d": "", "nada": "warn"}, {"t": "Bagi hari rawat kali 100", "d": "", "nada": "good"}]}
```

Jumlah DDD diperoleh dari total obat yang keluar dibagi nilai DDD. Untuk rumah sakit lalu dinyatakan per seratus hari rawat, dan untuk masyarakat per seribu penduduk per hari.

```visual
{"id": "kalk_ddd", "jenis": "kalkulator", "judul": "DDD per 100 hari rawat", "input": [{"k": "g", "l": "Total obat", "v": 300, "u": "gram"}, {"k": "d", "l": "DDD baku", "v": 3, "u": "gram"}, {"k": "h", "l": "Hari rawat", "v": 500, "u": "hari"}], "langkah": [], "hasil": {"l": "DDD/100", "f": "g*100/(d*h)", "u": "DDD/100", "catatan": "Jumlah DDD dibagi hari rawat."}, "contoh": [{"nama": "lain", "nilai": {"g": 600, "d": 2, "h": 1000}}]}
```

Contoh: tiga ratus gram obat dengan DDD tiga gram berarti seratus DDD. Pada lima ratus hari rawat, nilainya dua puluh DDD per seratus hari rawat, yang kira-kira berarti dua puluh dari seratus hari rawat mendapat satu dosis harian baku.

```visual
{"id": "batas_ddd", "jenis": "pasangan", "judul": "Batas ukuran DDD", "pasangan": [{"a": "Bukan", "b": "dosis anjuran"}, {"a": "Anak", "b": "kurang cocok"}, {"a": "Ginjal", "b": "dosis turun tak tercermin"}, {"a": "Revisi", "b": "nilai dapat berubah"}, {"a": "Berguna", "b": "melihat tren"}]}
```

DDD bukan dosis yang dianjurkan dan bukan dosis yang benar-benar diberikan. Pada anak dan pasien gangguan ginjal, angkanya dapat jauh meleset. Kekuatannya ada pada perbandingan antarwaktu dan antartempat.

```visual
{"id": "du90", "jenis": "alur", "judul": "Daftar obat penyusun 90 persen", "langkah": [{"t": "Urutkan pemakaian", "d": "", "nada": "info"}, {"t": "Kumulatif sampai 90 persen", "d": "", "nada": "warn"}, {"t": "Cek yang masuk daftar", "d": "", "nada": "info"}, {"t": "Bandingkan formularium", "d": "", "nada": "good"}]}
```

**DU90** adalah daftar obat yang bersama-sama menyusun sembilan puluh persen pemakaian. Daftar itu memudahkan melihat apakah obat yang paling banyak dipakai sesuai dengan formularium dan pedoman.

Sebelum menghitung, periksa data dasarnya. Apakah obat yang keluar dari gudang benar dipakai pasien, atau sebagian kembali dan kedaluwarsa. Apakah hari rawat dihitung dengan cara yang sama tiap bulan. Kesalahan pada satuan, misalnya miligram terbaca gram, mengubah hasil seribu kali.

Untuk sediaan kombinasi, nilai DDD memiliki aturan tersendiri sehingga tidak boleh dijumlah seperti zat tunggal tanpa memeriksa indeks.

Hasil DDD disajikan sebagai tren, misalnya grafik bulanan, karena satu angka tunggal sulit ditafsirkan. Lonjakan pada satu bulan dapat berasal dari wabah, pergantian obat karena stok kosong, atau perubahan pencatatan.

Analisis lain yang sering dipakai ialah ABC dan VEN. Analisis ABC mengurutkan obat menurut nilai pembelian sehingga terlihat sedikit jenis yang menyerap sebagian besar anggaran. Analisis VEN mengelompokkan menurut kepentingan: vital, esensial, dan kurang penting. Gabungan keduanya membantu memutuskan obat mana yang perlu ditinjau lebih dulu.

Nilai uang dan jumlah DDD menjawab hal berbeda. Obat murah dapat sangat banyak dipakai tetapi tidak menonjol pada analisis nilai, sehingga keduanya dibaca berdampingan.

Biaya per DDD juga dapat dihitung untuk membandingkan obat dalam satu golongan, dengan mengingat bahwa DDD bukan dosis yang setara secara klinis untuk semua pasien.

Contoh hitungan lain: dua puluh ribu tablet berkekuatan lima ratus miligram sama dengan sepuluh ribu gram. Bila DDD obat itu dua gram, jumlahnya lima ribu DDD. Pada dua puluh lima ribu hari rawat, hasilnya dua puluh DDD per seratus hari rawat. Urutan kerja selalu sama: satuan disamakan dulu, dibagi nilai baku, baru dibagi penyebut.

Untuk masyarakat, penyebutnya jumlah penduduk dikalikan jumlah hari periode, lalu dikalikan seribu, sehingga hasilnya dapat dibaca sebagai perkiraan berapa dari seribu orang yang memakai satu dosis baku setiap hari.

## Indikator peresepan

```visual
{"id": "indikator", "jenis": "pasangan", "judul": "Indikator peresepan", "pasangan": [{"a": "Jumlah obat", "b": "rata per lembar"}, {"a": "Generik", "b": "persen diresepkan"}, {"a": "Antibiotik", "b": "persen kunjungan"}, {"a": "Suntikan", "b": "persen yang disuntik"}, {"a": "Esensial", "b": "persen dari daftar"}]}
```

WHO mengusulkan indikator inti peresepan yang mudah dikumpulkan di fasilitas kesehatan: rata-rata jumlah obat per lembar resep, persen obat diresepkan dengan nama generik, persen kunjungan dengan antibiotik, persen kunjungan dengan suntikan, dan persen obat dari daftar obat esensial.

```visual
{"id": "kalk_generik", "jenis": "kalkulator", "judul": "Persen generik", "input": [{"k": "g", "l": "Generik", "v": 150, "u": "obat"}, {"k": "t", "l": "Semua obat", "v": 200, "u": "obat"}], "langkah": [], "hasil": {"l": "Persen", "f": "g*100/t", "u": "persen", "catatan": "Generik dibagi semua."}, "contoh": [{"nama": "lain", "nilai": {"g": 90, "t": 120}}]}
```

Selain peresepan, ada indikator pelayanan pasien dan indikator fasilitas, misalnya ketersediaan obat kunci dan pedoman.

```visual
{"id": "pasien_ind", "jenis": "banding", "judul": "Indikator layanan pasien", "baris": ["Ukur"], "panel": [{"judul": "Waktu", "nilai": ["lama konsultasi dan serah"], "nada": "info"}, {"judul": "Obat diberi", "nilai": ["persen benar diserahkan"], "nada": "good"}, {"judul": "Label", "nilai": ["persen diberi label cukup"], "nada": "warn"}]}
```

Indikator memberi tanda, bukan diagnosis. Persen antibiotik yang tinggi mengarahkan pemeriksaan lebih lanjut tentang indikasi, bukan langsung membuktikan kesalahan.

Pengambilan sampel resep dilakukan acak dan mencakup berbagai waktu agar hasil mewakili.

Rata-rata jumlah obat per resep yang tinggi dapat menandakan polifarmasi, tetapi pada klinik lansia dengan banyak penyakit angka itu wajar lebih besar. Perbandingan dilakukan antar fasilitas dengan jenis pasien serupa.

Persen generik yang rendah dapat berasal dari kebiasaan menulis nama dagang atau dari ketersediaan. Persen suntikan yang tinggi menambah biaya dan risiko penularan, terutama bila alat tidak steril.

Pengumpulan indikator tidak memerlukan sistem canggih. Lembar resep acak dalam jumlah cukup, dicatat dengan formulir sederhana, sudah memberi gambaran awal.

Indikator fasilitas dapat berupa ketersediaan daftar obat esensial atau pedoman terapi di ruang praktik, serta persen obat kunci yang tersedia saat diperiksa. Tanpa ketersediaan, peresepan yang baik pun sulit dijalankan.

Indikator layanan pasien juga menanyakan apakah pasien tahu cara memakai obatnya saat meninggalkan apotek. Waktu penyerahan yang sangat singkat sering berkaitan dengan pemahaman yang rendah.

Hasil indikator sebaiknya ditampilkan bersama jumlah sampel dan periode pengambilan.

Cara mengambil sampel memengaruhi hasil. Bila hanya resep pagi hari atau satu dokter yang diambil, indikator tidak menggambarkan fasilitas. Pengambilan acak dari seluruh periode, termasuk musim dengan banyak infeksi, memberi gambaran yang lebih adil.

## Kriteria penggunaan

```visual
{"id": "prioritas", "jenis": "banding", "judul": "Memilih obat yang dievaluasi", "baris": ["Alasan"], "panel": [{"judul": "Mahal", "nilai": ["beban anggaran"], "nada": "warn"}, {"judul": "Berisiko", "nilai": ["indeks terapi sempit"], "nada": "bad"}, {"judul": "Banyak", "nilai": ["dipakai luas"], "nada": "info"}]}
```

Tidak mungkin mengevaluasi semua obat sekaligus. Prioritas diberikan pada obat yang mahal, berisiko tinggi, banyak dipakai, sering bermasalah, atau baru masuk formularium.

```visual
{"id": "kriteria_s", "jenis": "alur", "judul": "Membuat kriteria", "langkah": [{"t": "Pilih obat prioritas", "d": "", "nada": "info"}, {"t": "Susun dari pedoman", "d": "", "nada": "info"}, {"t": "Sepakati dengan klinisi", "d": "", "nada": "warn"}, {"t": "Tentukan ambang kepatuhan", "d": "", "nada": "good"}]}
```

**Kriteria penggunaan** adalah standar tertulis yang dipakai menilai tiap pemakaian, misalnya indikasi yang diterima, pemeriksaan yang diperlukan, dosis, lama, dan pemantauan. Kriteria bersumber pada pedoman dan disepakati klinisi sebelum data diambil.

Tiap rekam medis lalu dinilai memenuhi atau tidak, dan kepatuhan dinyatakan sebagai persen. Ambang ditetapkan lebih dulu, misalnya sembilan puluh persen.

Pengecualian yang sah dicatat agar pemakaian yang beralasan tidak dihitung sebagai pelanggaran.

Contoh kriteria untuk antibiotik golongan tertentu: indikasi infeksi yang disebut dalam pedoman, kultur diambil sebelum dosis pertama bila memungkinkan, dosis disesuaikan fungsi ginjal, evaluasi ulang setelah dua sampai tiga hari, dan lama total sesuai jenis infeksi.

Penilai sebaiknya memakai formulir yang sama dan dilatih agar keputusan memenuhi atau tidak tidak berbeda antarorang. Beberapa rekam medis dinilai oleh dua orang untuk memeriksa kesepakatan.

Kerahasiaan pasien dan nama dokter dijaga. Tujuannya memperbaiki sistem, bukan mencari orang yang bersalah.

Kriteria yang terlalu ketat akan menandai hampir semua pemakaian sebagai tidak sesuai dan ditolak klinisi, sedangkan yang terlalu longgar tidak menemukan apa pun. Uji coba pada beberapa rekam medis membantu menajamkan rumusan sebelum dipakai penuh.

Setiap butir kriteria harus dapat diperiksa dari catatan. Butir seperti pasien tampak cocok tidak dapat dinilai secara konsisten.

Kriteria dapat dibedakan menjadi kriteria proses, seperti apakah kultur diambil, dan kriteria luaran, seperti apakah demam turun. Proses lebih mudah diperbaiki dan dinilai, sedangkan luaran dipengaruhi banyak hal di luar obat. Keduanya berguna bila dibaca bersama.

Untuk obat dengan indeks terapi sempit, kriteria biasanya memuat pemantauan kadar, jadwal pemeriksaan, dan tindakan bila hasilnya di luar rentang.

## Intervensi

```visual
{"id": "interven", "jenis": "banding", "judul": "Jenis intervensi", "baris": ["Contoh"], "panel": [{"judul": "Edukasi", "nilai": ["umpan balik dan diskusi"], "nada": "good"}, {"judul": "Manajerial", "nilai": ["formularium dan batas"], "nada": "info"}, {"judul": "Regulasi", "nilai": ["kewajiban otorisasi"], "nada": "warn"}]}
```

Temuan tanpa tindakan tidak mengubah apa pun. Intervensi edukasi berupa diskusi tatap muka, bahan ringkas, dan umpan balik. Intervensi manajerial berupa formularium, pembatasan, dan format resep. Intervensi regulasi mewajibkan persetujuan untuk obat tertentu.

```visual
{"id": "umpan", "jenis": "alur", "judul": "Umpan balik yang efektif", "langkah": [{"t": "Data sendiri dan rekan", "d": "", "nada": "info"}, {"t": "Tepat waktu", "d": "", "nada": "warn"}, {"t": "Saran yang bisa dilakukan", "d": "", "nada": "good"}, {"t": "Ukur ulang", "d": "", "nada": "good"}]}
```

Umpan balik lebih efektif bila memuat data milik sendiri dibandingkan rekan, diberikan segera, berisi saran yang jelas, dan disampaikan oleh orang yang dihormati.

Gabungan beberapa cara biasanya lebih berhasil daripada surat edaran saja.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Temuan: antibiotik banyak. Langkah?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Apakah ada indikasi infeksi bakteri pada sebagian besar?", "opsi": [{"t": "Tidak", "ke": "b"}, {"t": "Ya", "ke": "c"}]}, "b": {"hasil": "Edukasi dan pedoman diagnosis", "alasan": "Beri umpan balik rutin.", "nada": "good"}, "c": {"tanya": "Apakah pilihan dan lama sesuai pedoman?", "opsi": [{"t": "Tidak", "ke": "d"}, {"t": "Ya", "ke": "e"}]}, "d": {"hasil": "Audit dan pendampingan", "alasan": "Perbaiki pilihan.", "nada": "warn"}, "e": {"hasil": "Pantau tren", "alasan": "Pemakaian sesuai.", "nada": "info"}}}
```

> [!klinis] Bicarakan, jangan menuduh
> Di balik pola yang tampak aneh sering ada alasan klinis yang belum tercatat.

> [!warning] Angka bisa menipu
> Perubahan DDD dapat berasal dari perubahan pencatatan atau nilai baku.

Intervensi perlu diuji keberhasilannya dengan membandingkan sebelum dan sesudah, idealnya beberapa titik waktu di tiap periode agar tren yang sudah ada tidak disalahartikan sebagai akibat intervensi.

Perhatikan pula akibat samping kebijakan. Pembatasan satu antibiotik dapat menaikkan pemakaian antibiotik lain, sehingga yang dipantau ialah seluruh golongan, bukan satu obat.

Pantau juga luaran pasien, seperti lama rawat dan kegagalan terapi, agar penghematan tidak dibayar dengan mutu yang turun.

Sasaran intervensi ditulis jelas, misalnya menurunkan pemakaian tanpa indikasi menjadi di bawah sepuluh persen dalam enam bulan. Sasaran yang terukur memudahkan semua pihak melihat kemajuan.

Bila hasil pengukuran ulang belum berubah, jangan berhenti: cari penyebab hambatan, sesuaikan cara, lalu ukur lagi. Itu inti siklus mutu.

Peringatan otomatis pada sistem resep elektronik dapat membantu, tetapi terlalu banyak peringatan membuat pengguna mengabaikan semuanya. Pilih sedikit yang paling penting dan tinjau secara berkala.

Program pengendalian antibiotik adalah contoh intervensi terpadu: persetujuan untuk obat tertentu, peninjauan setelah beberapa hari, penyempitan sesuai hasil kultur, serta laporan berkala kepada tiap bagian.

## Penerapan: kembali ke lonjakan antibiotik

Hitung DDD per seratus hari rawat tiap bulan agar perubahan jumlah pasien tidak mengecoh. Periksa ruangan mana yang naik, lalu tinjau sampel rekam medis terhadap kriteria: indikasi, kultur, dosis, dan lama. Bandingkan dengan pola kuman setempat, karena kenaikan resistansi bisa membuat pemakaian itu beralasan.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: lonjakan antibiotik mahal", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "DDD antibiotik mahal naik dua kali dalam setahun. Langkah pertama?", "opsi": [{"t": "Telusuri indikasi dan data sebelum menyimpulkan", "ke": "b"}, {"t": "Langsung hapus dari formularium", "ke": "x1"}]}, "x1": {"hasil": "Berisiko", "alasan": "Pasien yang butuh bisa terdampak.", "nada": "bad"}, "b": {"tanya": "Banyak pemakaian tanpa kultur. Intervensi?", "opsi": [{"t": "Syarat persetujuan dan edukasi disertai pengukuran ulang", "ke": "c"}, {"t": "Kirim surat teguran saja", "ke": "x2"}]}, "x2": {"hasil": "Lemah", "alasan": "Tanpa umpan balik sulit berubah.", "nada": "warn"}, "c": {"hasil": "Tepat", "alasan": "Siklus mutu berjalan.", "nada": "good"}}}
```

Bila banyak pemakaian tidak memenuhi kriteria, terapkan persetujuan untuk obat itu, sertai diskusi, lalu ukur ulang setelah beberapa bulan.

Komunikasikan hasil kepada semua ruangan yang terlibat, termasuk perawat, karena waktu pemberian dan pencatatan sering bergantung pada mereka.

## Sudut Dokter

Dokter ikut menyusun kriteria, memberi alasan klinis atas pengecualian, dan menjadi teladan dalam menghentikan atau menyempitkan antibiotik.

Saat temuan menyangkut kebiasaan satu bagian, dokter senior dapat membuka pembicaraan lebih dulu sehingga diskusi berlangsung sebagai perbaikan bersama.

## Sudut Apoteker

Apoteker mengumpulkan data pemakaian, menghitung DDD, menilai resep, menyampaikan umpan balik, dan menjaga siklus pengukuran berjalan.

Catatan kegiatan disimpan rapi agar pengukuran berikutnya memakai cara dan definisi yang sama persis.

## Pola kasus high-yield {highyield}

- EPO: siklus, bukan sekali ukur.
- DDD bukan dosis anjuran.
- DDD per 100 hari rawat untuk rumah sakit.
- Lima indikator inti peresepan.
- Kriteria disepakati sebelum data.
- Umpan balik disertai ukur ulang.

## Flashcard {kartu}

- [tujuan EPO] Apa kata kunci siklus evaluasi? :: Berulang dan diperbaiki
- [tujuan EPO] Apa arti pemakaian obat rasional? :: Sesuai kebutuhan klinis pasien
- [tujuan EPO] Apa waktu evaluasi sebelum diberikan? :: Evaluasi prospektif
- [tujuan EPO] Apa evaluasi saat terapi berjalan? :: Evaluasi konkuren
- [tujuan EPO] Apa evaluasi dari catatan lampau? :: Evaluasi retrospektif
- [tujuan EPO] Apa contoh masalah obat berlebih? :: Antibiotik untuk pilek
- [tujuan EPO] Apa dua sisi yang diukur? :: Kuantitas dan kualitas
- [tujuan EPO] Apa manfaat evaluasi bagi formularium? :: Memberi dasar keputusan
- [metode ATC DDD] Apa kepanjangan singkatan DDD itu? :: Defined daily dose
- [metode ATC DDD] Apa jumlah tingkat kode ATC? :: Lima tingkat kode
- [metode ATC DDD] Apa tingkat pertama kode ATC? :: Kelompok anatomi utama
- [metode ATC DDD] Apa penyebut untuk rumah sakit? :: Seratus hari rawat
- [metode ATC DDD] Apa penyebut untuk masyarakat luas? :: Seribu penduduk sehari
- [metode ATC DDD] Apa DDD bukan berarti dosis? :: Bukan dosis anjuran
- [metode ATC DDD] Apa kelompok DDD kurang cocok? :: Anak dan ginjal
- [metode ATC DDD] Apa arti daftar DU90 itu? :: Penyusun sembilan puluh persen
- [indikator peresepan] Apa indikator jumlah per resep? :: Rata obat per lembar
- [indikator peresepan] Apa indikator nama obat resep? :: Persen obat generik
- [indikator peresepan] Apa indikator antibiotik dalam kunjungan? :: Persen kunjungan antibiotik
- [indikator peresepan] Apa indikator cara suntik diberikan? :: Persen kunjungan suntikan
- [indikator peresepan] Apa indikator daftar obat pokok? :: Persen dari esensial
- [indikator peresepan] Apa arti indikator sebenarnya bagi tim? :: Tanda bukan diagnosis
- [indikator peresepan] Apa cara memilih sampel resep? :: Acak berbagai waktu
- [indikator peresepan] Apa contoh indikator pelayanan pasien? :: Lama waktu konsultasi
- [kriteria penggunaan] Apa pengertian kriteria penggunaan obat? :: Standar tertulis penilaian
- [kriteria penggunaan] Apa sumber utama menyusun kriteria? :: Pedoman dan kesepakatan
- [kriteria penggunaan] Apa kapan kriteria harus disepakati? :: Sebelum data diambil
- [kriteria penggunaan] Apa cara menyatakan hasil kepatuhan? :: Persen memenuhi kriteria
- [kriteria penggunaan] Apa obat prioritas karena mahal? :: Membebani anggaran besar
- [kriteria penggunaan] Apa obat prioritas karena berisiko? :: Indeks terapi sempit
- [kriteria penggunaan] Apa dicatat untuk pemakaian beralasan? :: Pengecualian yang sah
- [kriteria penggunaan] Apa ambang ditentukan sejak awal? :: Batas kepatuhan minimal
- [intervensi] Apa contoh intervensi bersifat edukasi? :: Diskusi dan umpan balik
- [intervensi] Apa contoh intervensi bersifat manajerial? :: Formularium dan pembatasan
- [intervensi] Apa contoh intervensi bersifat regulasi? :: Wajib persetujuan khusus
- [intervensi] Apa ciri umpan balik efektif? :: Segera dan jelas
- [intervensi] Apa setelah intervensi harus dilakukan? :: Mengukur hasil ulang
- [intervensi] Apa cara biasanya paling berhasil? :: Gabungan beberapa cara
- [intervensi] Apa risiko surat edaran saja? :: Sedikit mengubah kebiasaan
- [intervensi] Apa sikap saat menyampaikan temuan? :: Membicarakan tanpa menuduh
