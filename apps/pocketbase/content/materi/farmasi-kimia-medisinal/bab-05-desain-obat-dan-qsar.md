<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan tahap penemuan obat.
- Membedakan hit, penuntun, dan kandidat.
- Mengenali parameter fisikokimia QSAR.
- Menerapkan cara Hansch dan Free-Wilson.
- Menilai keandalan model.

## Kasus pembuka

Sebuah tim mahasiswa membuat model matematika yang menghubungkan struktur delapan senyawa dengan aktivitas antibakterinya. Modelnya memakai enam variabel dan cocok hampir sempurna dengan data, sehingga mereka ingin langsung menyintesis seratus molekul baru yang diprediksi sangat kuat.

Apa yang membuat model sebagus itu justru patut dicurigai?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Desain obat", "d": "dari ide ke kandidat", "anak": [{"t": "Tahap", "d": "alur", "anak": [{"t": "Target"}]}, {"t": "Penuntun", "d": "lead", "anak": [{"t": "Hit"}]}, {"t": "Parameter", "d": "angka", "anak": [{"t": "logP"}]}, {"t": "QSAR", "d": "model", "anak": [{"t": "Hansch"}]}, {"t": "Optimasi", "d": "ADME", "anak": [{"t": "Aman"}]}]}}
```

Mencari obat baru adalah proses panjang dan mahal dengan tingkat kegagalan tinggi. **Desain obat** berusaha menaikkan peluang dengan memakai pengetahuan tentang target, sifat molekul, dan data percobaan secara sistematis. Bab ini membahas alurnya dan cara angka membantu memilih molekul berikutnya.

```visual
{"id": "siklus", "jenis": "skema", "judul": "Siklus desain: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"ide molekul\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Rancang</text></g><g data-tip=\"sintesis\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Buat</text></g><g data-tip=\"data baru\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Uji</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Berulang"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"ide molekul\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Rancang</text></g><g data-tip=\"sintesis\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Buat</text></g><g data-tip=\"data baru\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Uji</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Hipotesis"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"ide molekul\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Rancang</text></g><g data-tip=\"sintesis\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Buat</text></g><g data-tip=\"data baru\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Uji</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Murni dan cukup"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"ide molekul\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Rancang</text></g><g data-tip=\"sintesis\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Buat</text></g><g data-tip=\"data baru\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Uji</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Umpan balik"]}]}
```

Sebelum abad komputer, banyak obat ditemukan secara kebetulan atau dari tanaman yang sudah lama dipakai. Sekarang pendekatannya lebih terencana, walaupun keberuntungan masih berperan. Perbedaannya, setiap molekul yang dibuat diharapkan menjawab sebuah pertanyaan, sehingga kegagalan pun memberi pengetahuan.

Satu siklus desain berisi merancang, membuat, menguji, dan menganalisis. Makin cepat dan jujur siklus itu berputar, makin cepat tim belajar. Bila data uji tidak bisa diulang atau senyawa tidak murni, seluruh kesimpulan sesudahnya goyah.

Di bab ini angka dipakai sebagai alat bantu berpikir. Angka menolong memilih arah, tetapi keputusan akhir tetap memakai penilaian kimia, biologi, dan klinik.

Istilah yang dipakai di bab ini sering bertukar di percakapan sehari-hari, padahal artinya berbeda. Senyawa aktif belum tentu penuntun, penuntun belum tentu kandidat, dan kandidat belum tentu obat. Setiap naik tingkat menuntut bukti baru yang lebih ketat dan lebih mahal.

Memahami perbedaan itu penting juga bagi tenaga kesehatan, sebab berita tentang senyawa yang ampuh di laboratorium sering disalahartikan sebagai obat yang siap dipakai.

Sepanjang bab, gunakan satu gambaran sederhana: mencari obat adalah seperti mencari kunci yang tidak hanya cocok pada lubangnya, tetapi juga ringan dibawa, tidak berkarat, tidak membuka pintu lain, dan bisa dibuat banyak. Kunci yang hanya pas di lubang belum berguna bila gagal pada syarat lainnya.

Gambaran ini menjelaskan mengapa kimia medisinal jarang mengejar satu angka tunggal. Setiap molekul dinilai dari beberapa sifat sekaligus, dan yang dipilih adalah yang paling seimbang, bukan yang paling unggul pada satu ukuran.

Peran farmasi ada di sepanjang jalur: kimia membuat molekul, farmakologi mengujinya, teknologi sediaan membuatnya bisa diminum, dan regulasi memastikan bukti cukup sebelum dipasarkan. Tidak ada satu disiplin yang menyelesaikannya sendiri, sehingga bahasa bersama tentang data menjadi penting.

Bagi mahasiswa, latihan yang baik ialah mengambil satu obat yang sudah dikenal lalu menelusuri balik kisahnya: apa targetnya, dari mana penuntunnya, masalah apa yang harus diperbaiki, dan uji apa yang membuktikan manfaatnya. Kisah nyata seperti itu membuat tahapan yang abstrak menjadi mudah diingat.

## Tahap penemuan obat

```visual
{"id": "tahap", "jenis": "tahap", "judul": "Tahap penemuan obat", "tahap": [{"label": "1", "judul": "Target", "nada": "info", "butir": ["validasi"]}, {"label": "2", "judul": "Hit dan penuntun", "nada": "warn", "butir": ["penapisan"]}, {"label": "3", "judul": "Optimasi", "nada": "good", "butir": ["potensi, ADME"]}, {"label": "4", "judul": "Praklinik dan klinik", "nada": "bad", "butir": ["keamanan"]}]}
```

Penemuan dimulai dari **target** yang diyakini berperan pada penyakit. Target divalidasi, misalnya dengan data genetik atau senyawa alat. Kemudian dicari senyawa yang aktif, dioptimasi, lalu diuji keamanan pada praklinik sebelum pada manusia.

Uji klinik bertahap. Fase awal menilai keamanan dan farmakokinetika pada sedikit orang, fase berikutnya menilai manfaat dan dosis, fase besar membandingkan manfaat dan risiko, dan setelah beredar dilanjutkan pemantauan.

```visual
{"id": "atrisi", "jenis": "alur", "judul": "Mengapa kandidat gugur", "langkah": [{"t": "Efikasi kurang", "d": "", "nada": "bad"}, {"t": "Keamanan", "d": "", "nada": "bad"}, {"t": "Farmakokinetika buruk", "d": "", "nada": "warn"}, {"t": "Alasan bisnis", "d": "", "nada": "info"}]}
```

Sebagian besar kandidat gugur. Penyebab yang sering ialah manfaat tidak terbukti, masalah keamanan, dan sifat farmakokinetika yang buruk. Karena itu pemeriksaan sifat ADME dan toksisitas dilakukan sedini mungkin.

Ada dua arah besar mencari senyawa. Pada pendekatan berbasis target, protein dipilih lebih dulu lalu molekul dicari untuk mengikatnya. Pada pendekatan fenotipik, senyawa diuji pada sel atau organisme utuh lalu targetnya dicari belakangan. Keduanya saling melengkapi.

Validasi target menanyakan apakah mengubah target itu benar-benar memengaruhi penyakit dan apakah mengubahnya aman. Bukti dapat berasal dari genetika manusia, hewan model, atau obat lain yang bekerja pada jalur sama. Target yang dipilih terburu-buru adalah salah satu sumber kegagalan yang mahal, karena baru ketahuan saat uji pada manusia.

Praklinik mencakup uji toksisitas pada sel dan hewan, studi farmakokinetika, dan pengembangan bentuk sediaan. Data ini menentukan dosis awal yang aman pada manusia.

Waktu dari target hingga obat beredar biasanya diukur dalam tahun, sering lebih dari satu dekade. Biayanya besar terutama karena banyak proyek berhenti di tengah jalan. Setiap proyek yang gagal tetap menyumbang pengetahuan tentang target, kelas kimia, dan cara menguji.

Karena proses panjang itu, perusahaan dan lembaga memakai titik keputusan. Pada tiap titik, data dinilai: lanjut, ubah arah, atau hentikan. Keputusan berhenti yang cepat terhadap proyek lemah membebaskan sumber daya bagi yang lebih menjanjikan.

Penelitian akademik sering berperan di hulu, misalnya menemukan target dan alat uji, sedangkan pengembangan sampai uji besar membutuhkan sumber daya yang jauh lebih besar.

Data genetika manusia memberi petunjuk kuat. Bila orang yang membawa perubahan tertentu pada gen target lebih terlindung dari penyakit tanpa masalah lain, target itu lebih menjanjikan untuk dihambat.

Produk alam sering memiliki banyak pusat kiral dan cincin sehingga sulit disintesis, tetapi bentuknya telah teruji berinteraksi dengan protein hidup. Penyederhanaan bertahap menjaga bagian penting sambil membuang yang tidak diperlukan.

Sumber penuntun tidak saling menyingkirkan. Satu proyek dapat memulai dari ligan alami, lalu menambahkan fragmen dari penapisan, dan memakai struktur protein untuk mengarahkan penggabungan. Yang penting ialah mencatat asal setiap bagian dan alasan memilihnya.

## Senyawa penuntun

```visual
{"id": "sumber", "jenis": "pasangan", "judul": "Sumber senyawa penuntun", "pasangan": [{"a": "Penapisan massal", "b": "ribuan senyawa diuji"}, {"a": "Produk alam", "b": "kerangka kaya"}, {"a": "Ligan alami", "b": "tiru substrat"}, {"a": "Obat lama", "b": "guna baru"}, {"a": "Fragmen", "b": "molekul kecil digabung"}]}
```

```visual
{"id": "kriteria", "jenis": "banding", "judul": "Hit, penuntun, kandidat", "baris": ["Ciri"], "panel": [{"judul": "Hit", "nilai": ["aktif awal, perlu konfirmasi"], "nada": "info"}, {"judul": "Penuntun", "nilai": ["bisa dioptimasi, selektif awal"], "nada": "warn"}, {"judul": "Kandidat", "nilai": ["siap uji praklinik"], "nada": "good"}]}
```

**Senyawa penuntun** adalah molekul awal yang cukup aktif dan bersifat baik untuk dikembangkan. Sumbernya beragam. Produk alam memberi kerangka yang kompleks, penapisan massal memberi banyak kandidat, dan pendekatan fragmen menggabungkan molekul kecil yang berikatan lemah menjadi molekul yang kuat.

Aktivitas awal harus dikonfirmasi, karena sebagian hit palsu, misalnya senyawa yang menggumpal atau bereaksi tidak spesifik. Penuntun yang baik punya hubungan struktur dan aktivitas yang bisa dipelajari, kelarutan yang wajar, dan jalur sintesis yang memungkinkan variasi.

Penapisan virtual dengan komputer dapat menyaring jutaan struktur sebelum pengujian, berdasarkan bentuk kantong target atau kemiripan dengan ligan yang sudah dikenal. Hasilnya tetap dugaan yang harus diuji.

Uji pada sel memberi gambaran lebih utuh daripada uji pada protein murni, karena senyawa harus masuk sel dan tidak cepat dirusak. Sebaliknya, uji protein memberi jawaban yang lebih bersih tentang ikatan. Tim yang baik memakai keduanya untuk memahami mengapa sebuah senyawa gagal.

```visual
{"id": "data", "jenis": "pasangan", "judul": "Mutu data untuk model", "pasangan": [{"a": "Cara uji sama", "b": "angka sebanding"}, {"a": "Senyawa murni", "b": "aktivitas tepat"}, {"a": "Rentang aktivitas lebar", "b": "pola terbaca"}, {"a": "Struktur beragam", "b": "model lebih umum"}, {"a": "Data tidak aktif", "b": "batas terlihat"}]}
```

Sebelum membuat model, data harus layak. Aktivitas yang diukur dengan cara berbeda, pada laboratorium berbeda, atau dengan senyawa tidak murni akan memasukkan gangguan yang tampak seperti pola. Membersihkan data sering memakan waktu lebih banyak daripada menghitung modelnya.

Pendekatan fragmen mulai dari molekul kecil yang ikatannya lemah tetapi efisien per atom. Fragmen yang menempati bagian berbeda dari kantong kemudian diperbesar atau digabungkan. Teknik struktur seperti kristalografi membantu melihat di mana tiap fragmen menempel.

Reposisi obat memanfaatkan obat yang sudah dikenal keamanannya untuk penyakit baru. Jalannya bisa lebih singkat, tetapi manfaat untuk indikasi baru tetap harus dibuktikan dengan uji yang layak.

Perlu dibedakan antara dosis yang aman pada indikasi lama dengan dosis yang diperlukan untuk indikasi baru, karena keduanya belum tentu sama.

Penapisan massal memerlukan uji yang cepat, murah, dan dapat diulang. Mutu uji dinilai sebelum dipakai, karena uji yang berisik menghasilkan banyak hit palsu dan melewatkan yang benar. Hit kemudian dikonfirmasi dengan dosis bertingkat.

Dua deskriptor yang berbeda dapat menggambarkan sifat yang sama, misalnya luas permukaan polar dan jumlah akseptor hidrogen. Memasukkan keduanya sekaligus biasanya tidak menambah informasi dan membuat koefisien tidak stabil.

Satuan dan cara perhitungan deskriptor juga harus konsisten. logP hasil hitung komputer dapat berbeda dari hasil ukur, dan mencampur keduanya dalam satu model menambah gangguan yang tidak perlu.

## Parameter fisikokimia QSAR

**QSAR** adalah hubungan kuantitatif antara struktur dan aktivitas. Struktur diwakili angka yang disebut deskriptor, lalu dihubungkan secara statistik dengan aktivitas.

```visual
{"id": "param", "jenis": "banding", "judul": "Parameter QSAR", "baris": ["Mewakili"], "panel": [{"judul": "logP atau pi", "nilai": ["lipofilisitas"], "nada": "good"}, {"judul": "Sigma Hammett", "nilai": ["efek elektronik"], "nada": "info"}, {"judul": "Es Taft", "nilai": ["efek sterik"], "nada": "warn"}, {"judul": "MR", "nilai": ["ukuran dan polarisabilitas"], "nada": "bad"}]}
```

Lipofilisitas diwakili logP seluruh molekul atau konstanta pi untuk substituen. Efek elektronik diwakili sigma Hammett: nilai positif berarti penarik elektron. Efek sterik diwakili Es Taft atau ukuran lain, sedangkan MR mewakili ukuran sekaligus kemudahan terpolarisasi.

```visual
{"id": "kalk_pi", "jenis": "kalkulator", "judul": "logP dari substituen", "input": [{"k": "a", "l": "logP induk ×100", "v": 213, "u": ""}, {"k": "p", "l": "Pi substituen ×100", "v": 71, "u": ""}], "langkah": [], "hasil": {"l": "logP baru ×100", "f": "a+p", "u": "", "catatan": "Model aditif."}, "contoh": [{"nama": "lain", "nilai": {"a": 150, "p": 56}}]}
```

Sifat substituen sering diperlakukan aditif sehingga logP turunan diperkirakan dari logP induk ditambah nilai pi. Perkiraan ini cukup berguna, tetapi interaksi antar gugus yang berdekatan bisa membuatnya meleset.

Aktivitas biasanya dinyatakan sebagai log 1/C, dengan C adalah kadar untuk efek tertentu. Makin tinggi nilainya, makin kecil kadar yang diperlukan dan makin poten senyawa itu.

Konstanta pi untuk suatu substituen dihitung dari selisih logP turunan dengan induknya. Gugus metil dan klor bernilai positif sehingga menambah lipofilisitas, sedangkan hidroksil bernilai negatif. Sigma Hammett positif, seperti pada nitro, menarik elektron, sedangkan negatif, seperti pada metoksi di posisi para, mendorong elektron.

Parameter sering saling berkorelasi, misalnya gugus besar cenderung juga lipofil. Bila dua parameter bergerak bersama, model tidak dapat membedakan pengaruh masing-masing. Pemilihan turunan yang beragam sejak awal mengurangi masalah ini.

Deskriptor tidak terbatas pada tiga sifat klasik. Komputer dapat menghitung ribuan angka dari struktur, misalnya jumlah donor hidrogen, luas permukaan polar, atau pola ikatan. Terlalu banyak deskriptor justru memperbesar peluang menemukan hubungan kebetulan, sehingga pemilihan yang bermakna secara kimia lebih penting daripada jumlahnya.

Persamaan yang baik dapat dijelaskan dengan bahasa kimia. Bila sebuah suku muncul tanpa alasan yang masuk akal, ada kemungkinan ia sekadar kebetulan data.

Untuk mengumpulkan data yang berguna, turunan dipilih agar parameternya berbeda-beda: ada yang lipofil dan penarik elektron, ada yang lipofil dan pendorong, dan seterusnya. Pemilihan seperti ini memberi informasi lebih banyak daripada seri yang hanya menambah panjang rantai.

Contoh hitung Free-Wilson sederhana: aktivitas induk 5,0, sumbangan gugus pada posisi pertama 0,7 dan posisi kedua 0,4. Prediksi turunan dengan keduanya adalah 6,1. Asumsi penjumlahan ini gagal bila kedua gugus saling memengaruhi.

Sebaran sisa selisih antara prediksi dan data juga diperiksa. Bila sisanya berpola, misalnya selalu meleset pada gugus besar, model kehilangan sebuah faktor yang perlu ditambahkan.

## Analisis Hansch dan Free-Wilson

```visual
{"id": "skema_q", "jenis": "skema", "judul": "QSAR: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"struktur, aktivitas\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Data</text></g><g data-tip=\"persamaan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Model</text></g><g data-tip=\"molekul baru\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Prediksi</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Alur model"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"struktur, aktivitas\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Data</text></g><g data-tip=\"persamaan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Model</text></g><g data-tip=\"molekul baru\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Prediksi</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Data baik dulu"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"struktur, aktivitas\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Data</text></g><g data-tip=\"persamaan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Model</text></g><g data-tip=\"molekul baru\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Prediksi</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Sederhana"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"struktur, aktivitas\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Data</text></g><g data-tip=\"persamaan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Model</text></g><g data-tip=\"molekul baru\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Prediksi</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Dalam domain"]}]}
```

```visual
{"id": "kalk_hansch", "jenis": "kalkulator", "judul": "Persamaan Hansch contoh", "input": [{"k": "p", "l": "logP", "v": 2, "u": ""}, {"k": "s", "l": "Sigma ×10", "v": 5, "u": ""}], "langkah": [], "hasil": {"l": "log 1/C ×100", "f": "60*p+12*s+200-10*p*p", "u": "", "catatan": "Parabola: ada optimum."}, "contoh": [{"nama": "lain", "nilai": {"p": 3, "s": 2}}]}
```

**Analisis Hansch** menyatakan aktivitas sebagai fungsi parameter fisik, sering dengan suku kuadrat logP karena aktivitas naik sampai titik optimum lalu turun.

```visual
{"id": "parabola", "jenis": "banding", "judul": "Aktivitas terhadap logP", "baris": ["Makna"], "panel": [{"judul": "Kenaikan awal", "nilai": ["lebih mudah tembus"], "nada": "good"}, {"judul": "Puncak (logPo)", "nilai": ["nilai optimum"], "nada": "info"}, {"judul": "Turun sesudahnya", "nilai": ["larut buruk, terperangkap lemak"], "nada": "warn"}]}
```

```visual
{"id": "kalk_fw", "jenis": "kalkulator", "judul": "Free-Wilson aditif", "input": [{"k": "m", "l": "Aktivitas induk ×10", "v": 50, "u": ""}, {"k": "a", "l": "Sumbangan R1 ×10", "v": 7, "u": ""}, {"k": "b", "l": "Sumbangan R2 ×10", "v": 4, "u": ""}], "langkah": [], "hasil": {"l": "Prediksi ×10", "f": "m+a+b", "u": "", "catatan": "Jumlah sumbangan."}, "contoh": [{"nama": "lain", "nilai": {"m": 40, "a": 3, "b": 9}}]}
```

**Analisis Free-Wilson** tidak memakai parameter fisik. Ia menganggap setiap gugus pada posisi tertentu memberi sumbangan tetap, lalu aktivitas diperkirakan dengan menjumlahkan sumbangan. Cara ini sederhana tetapi hanya berlaku untuk gugus yang sudah ada datanya.

```visual
{"id": "mode", "jenis": "banding", "judul": "Hansch atau Free-Wilson", "baris": ["Ciri"], "panel": [{"judul": "Hansch", "nilai": ["parameter fisik, bisa ekstrapolasi terbatas"], "nada": "good"}, {"judul": "Free-Wilson", "nilai": ["ada atau tidak gugus, butuh banyak turunan"], "nada": "info"}, {"judul": "3D-QSAR", "nilai": ["medan ruang di sekitar molekul"], "nada": "warn"}]}
```

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Model mana?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Punya parameter fisik bermakna?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Hansch", "alasan": "Hubungkan sifat dan aktivitas.", "nada": "good"}, "c": {"tanya": "Banyak turunan dengan gugus sama?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Free-Wilson", "alasan": "Sumbangan gugus.", "nada": "info"}, "e": {"hasil": "Kumpulkan data dulu", "alasan": "Model belum layak.", "nada": "warn"}}}
```

```visual
{"id": "kalk_stat", "jenis": "kalkulator", "judul": "Jumlah data minimum", "input": [{"k": "v", "l": "Jumlah variabel", "v": 2, "u": ""}, {"k": "r", "l": "Kasus per variabel", "v": 5, "u": ""}], "langkah": [], "hasil": {"l": "Data minimal", "f": "v*r", "u": "", "catatan": "Kaidah praktis."}, "contoh": [{"nama": "lain", "nilai": {"v": 4, "r": 5}}]}
```

```visual
{"id": "validasi", "jenis": "alur", "judul": "Menguji model", "langkah": [{"t": "Model dari data latih", "d": "", "nada": "info"}, {"t": "Uji data luar", "d": "tidak dipakai melatih", "nada": "warn"}, {"t": "Cek batas berlaku", "d": "domain", "nada": "good"}, {"t": "Konfirmasi di lab", "d": "", "nada": "bad"}]}
```

Model harus diuji pada data yang tidak dipakai menyusunnya. Nilai r² tinggi pada data latih tidak menjamin prediksi baik. Model berlaku hanya pada jenis struktur yang mirip dengan data latih, yang disebut domain penerapan.

```visual
{"id": "jebak", "jenis": "pasangan", "judul": "Jebakan model", "pasangan": [{"a": "Terlalu banyak variabel", "b": "hafal data latih"}, {"a": "Data tak seragam", "b": "uji berbeda"}, {"a": "Di luar domain", "b": "prediksi menyesatkan"}, {"a": "Korelasi semu", "b": "bukan sebab"}, {"a": "Data sedikit", "b": "tak stabil"}]}
```

Persamaan Hansch contoh berbentuk aktivitas sama dengan konstanta dikali logP, dikurangi konstanta dikali logP kuadrat, ditambah suku elektronik. Koefisien yang positif pada sigma berarti gugus penarik elektron meningkatkan aktivitas, sedangkan koefisien negatif berarti sebaliknya. Tanda koefisien inilah yang sering memberi petunjuk desain.

Model 3D-QSAR menyusun molekul-molekul secara berimpit lalu memetakan daerah di sekitarnya, apakah gugus besar atau bermuatan di situ menguntungkan. Hasilnya bergantung pada cara penyusunan, sehingga penafsirannya perlu hati-hati.

Pembagian data menjadi latih dan uji dilakukan sebelum pemodelan, agar data uji benar-benar tidak pernah dilihat. Cara lain seperti validasi silang meninggalkan sebagian data secara bergiliran untuk memperkirakan kestabilan model, tetapi tidak menggantikan uji pada senyawa baru.

Contoh penafsiran: bila model menunjukkan aktivitas naik dengan sigma positif tetapi logP berpuncak sekitar 3, seri berikutnya mencoba gugus penarik elektron dengan lipofilisitas yang membawa logP mendekati 3. Model memberi arah, lalu percobaan memastikan.

Catatan desain yang menyebut alasan setiap molekul dibuat akan memudahkan anggota tim lain memahami dan melanjutkan pekerjaan.

Pada akhirnya kandidat dipilih melalui diskusi tim yang menimbang semua data, bukan oleh satu persamaan.

## Optimasi penuntun

```visual
{"id": "optimasi", "jenis": "alur", "judul": "Optimasi penuntun", "langkah": [{"t": "Tingkatkan potensi", "d": "", "nada": "good"}, {"t": "Perbaiki sifat dan ADME", "d": "", "nada": "info"}, {"t": "Kurangi toksisitas", "d": "antisasaran", "nada": "warn"}, {"t": "Pertimbangkan sintesis", "d": "", "nada": "bad"}]}
```

**Optimasi penuntun** memperbaiki banyak hal sekaligus: potensi, selektivitas, kelarutan, permeabilitas, metabolisme, dan toksisitas. Memperbaiki satu sifat dapat merusak yang lain, sehingga keputusan memakai gabungan kriteria, bukan satu angka.

Strategi yang lazim meliputi mengubah substituen secara sistematis, mengganti bioisoster, mengunci konformasi, mengurangi pusat kiral yang tidak perlu, dan mengatur lipofilisitas. Efisiensi ligan dan efisiensi lipofilisitas membantu menjaga agar molekul tidak membengkak demi potensi.

> [!klinis] Angka bukan jaminan
> Molekul yang diprediksi terbaik tetap bisa gagal pada manusia karena biologi lebih rumit daripada model.

> [!warning] Hati-hati overfitting
> Banyak variabel dengan sedikit data menghasilkan model yang menghafal, bukan menjelaskan.

Keamanan diperiksa sejak optimasi, misalnya hambatan pada kanal kalium jantung, kerusakan DNA, dan pembentukan metabolit reaktif. Menemukan masalah saat molekul masih bisa diubah jauh lebih murah daripada setelah banyak uang dikeluarkan.

Selain sifat obat, tim memikirkan apakah molekul dapat diproduksi dalam jumlah besar dengan mutu konsisten dan apakah dapat dibuat menjadi sediaan yang stabil.

Dalam praktik, optimasi sering mengikuti urutan: pastikan dulu penuntun dapat dibuat dalam banyak variasi, lalu jawab satu pertanyaan per seri, misalnya posisi mana yang toleran terhadap gugus besar. Jawaban itu menjadi dasar seri berikutnya.

Sifat fisikokimia pada seri dijaga dengan batas yang disepakati sejak awal, misalnya bobot molekul dan logP maksimum, agar tim tidak terus menambah gugus demi potensi lalu mendapatkan molekul yang sukar diserap.

Ketika prediksi ternyata salah, itu bukan akhir. Data baru dimasukkan, model diperbarui, dan batas berlakunya menjadi lebih jelas.

Langkah kecil yang jujur lebih bernilai daripada seratus molekul yang dibuat dari dugaan rapuh.

## Penerapan: kembali ke model sempurna

Delapan senyawa dengan enam variabel memberi ruang sangat besar bagi model untuk menyesuaikan diri dengan kebetulan. Kecocokan hampir sempurna justru menunjukkan kemungkinan hafalan. Tim perlu mengurangi variabel, menambah senyawa yang beragam, menyisihkan data uji, dan menguji beberapa prediksi kecil sebelum menyintesis banyak.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: model terlalu bagus", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Tim melaporkan model dengan r² 0,99 dari 8 senyawa memakai 6 variabel. Tanggapan?", "opsi": [{"t": "Curigai overfitting; minta data uji luar dan sederhanakan", "ke": "b"}, {"t": "Langsung sintesis besar-besaran", "ke": "x1"}, {"t": "Model sempurna, tak perlu uji", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Dasar belum teruji.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "r² tinggi menipu.", "nada": "bad"}, "b": {"tanya": "Prediksi molekul jauh di luar data?", "opsi": [{"t": "Anggap tak andal, uji dulu kecil", "ke": "c"}, {"t": "Percaya penuh", "ke": "x3"}]}, "x3": {"hasil": "Keliru", "alasan": "Di luar domain.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Validasi bertahap.", "nada": "good"}}}
```

Keputusan membuat molekul baru sebaiknya didasarkan pada dugaan yang bisa diuji dan hasil yang bisa dipakai, apa pun arahnya.

Dengan cara itu, setiap seri molekul meninggalkan jejak belajar yang bermanfaat bagi proyek berikutnya.

## Sudut Dokter

Dokter memahami bahwa bukti manfaat dan keamanan datang dari uji klinik, bukan dari model, sehingga klaim obat baru yang hanya bertumpu pada simulasi perlu ditahan.

Kemampuan membaca klaim dengan kritis melindungi masyarakat dari harapan yang terlalu dini terhadap penelitian yang baru berjalan.

Itu pula sebabnya data yang belum lengkap disampaikan apa adanya.

## Sudut Apoteker

Apoteker ikut membaca mutu data, stabilitas, dan sifat sediaan sejak tahap awal, serta menjelaskan kepada masyarakat perbedaan antara senyawa yang menjanjikan dan obat yang sudah terbukti.

## Pola kasus high-yield {highyield}

- Target, hit, penuntun, kandidat.
- pi lipofil, sigma elektronik.
- Parabola logP: ada optimum.
- Free-Wilson: sumbangan gugus.
- Validasi data luar.
- Optimasi banyak sifat.

## Flashcard {kartu}

- [tahap penemuan obat] Apa langkah pertama penemuan obat? :: Memilih serta memvalidasi target
- [tahap penemuan obat] Apa tahap uji sebelum manusia? :: Praklinik (hewan, sel)
- [tahap penemuan obat] Apa yang dinilai fase awal? :: Keamanan dan farmakokinetika
- [tahap penemuan obat] Apa penyebab gugur kandidat utama? :: Efikasi serta keamanan
- [tahap penemuan obat] Apa pendekatan berbasis uji sel? :: Penapisan fenotipik (utuh)
- [tahap penemuan obat] Apa pendekatan berbasis protein target? :: Pendekatan berbasis target
- [tahap penemuan obat] Apa pemantauan setelah obat beredar? :: Farmakovigilans (pasca pasar)
- [tahap penemuan obat] Apa kapan ADMET diperiksa idealnya? :: Sedini mungkin tahapnya
- [senyawa penuntun] Apa nama molekul aktif awal? :: Hit (temuan aktif)
- [senyawa penuntun] Apa nama molekul dikembangkan lanjut? :: Senyawa penuntun (lead)
- [senyawa penuntun] Apa sumber kerangka alami kompleks? :: Produk alam (tumbuhan)
- [senyawa penuntun] Apa cara gabung molekul kecil? :: Desain berbasis fragmen
- [senyawa penuntun] Apa cara saring jutaan komputer? :: Penapisan virtual (silico)
- [senyawa penuntun] Apa sebab sebagian hit palsu? :: Menggumpal, reaksi nonspesifik
- [senyawa penuntun] Apa syarat penuntun yang baik? :: Bisa dipelajari variasinya
- [senyawa penuntun] Apa mencari guna obat lama? :: Reposisi obat (repurposing)
- [parameter fisikokimia QSAR] Apa kepanjangan singkat istilah QSAR? :: Hubungan kuantitatif struktur
- [parameter fisikokimia QSAR] Apa konstanta lipofilisitas sebuah substituen? :: Konstanta pi (Hansch)
- [parameter fisikokimia QSAR] Apa konstanta efek elektronik gugus? :: Sigma Hammett (elektronik)
- [parameter fisikokimia QSAR] Apa parameter efek sterik gugus? :: Es Taft (sterik)
- [parameter fisikokimia QSAR] Apa arti sigma nilai positif? :: Penarik elektron (withdrawing)
- [parameter fisikokimia QSAR] Apa singkatan refraktivitas molar gugus? :: MR (ukuran polarisabilitas)
- [parameter fisikokimia QSAR] Apa ukuran potensi dalam QSAR? :: log satu per C
- [parameter fisikokimia QSAR] Apa angka wakil suatu struktur? :: Deskriptor molekul (angka)
- [analisis Hansch dan Free-Wilson] Apa model memakai parameter fisik? :: Analisis Hansch (fisik)
- [analisis Hansch dan Free-Wilson] Apa model memakai sumbangan gugus? :: Analisis Free-Wilson (gugus)
- [analisis Hansch dan Free-Wilson] Apa suku penanda optimum lipofil? :: Suku kuadrat logP
- [analisis Hansch dan Free-Wilson] Apa sebutan logP paling aktif? :: logPo (nilai optimum)
- [analisis Hansch dan Free-Wilson] Apa pendekatan medan ruang molekul? :: QSAR tiga dimensi
- [analisis Hansch dan Free-Wilson] Apa uji model data luar? :: Validasi eksternal (independen)
- [analisis Hansch dan Free-Wilson] Apa batas berlaku sebuah model? :: Domain penerapan model
- [analisis Hansch dan Free-Wilson] Apa model hafal data latih? :: Overfitting (terlalu pas)
- [optimasi penuntun] Apa tujuan utama optimasi penuntun? :: Banyak sifat membaik
- [optimasi penuntun] Apa ukuran potensi per atom? :: Efisiensi ligan (LE)
- [optimasi penuntun] Apa ukuran potensi kurang lipofil? :: Efisiensi lipofilisitas (LipE)
- [optimasi penuntun] Apa cara kunci bentuk molekul? :: Penutupan cincin (rigidifikasi)
- [optimasi penuntun] Apa pengganti gugus efek mirip? :: Bioisoster (pengganti setara)
- [optimasi penuntun] Apa risiko memperbaiki satu sifat? :: Sifat lain memburuk
- [optimasi penuntun] Apa pertimbangan praktis selain aktivitas? :: Kemudahan sintesis molekul
- [optimasi penuntun] Apa tahap setelah optimasi selesai? :: Kandidat praklinik (terpilih)
