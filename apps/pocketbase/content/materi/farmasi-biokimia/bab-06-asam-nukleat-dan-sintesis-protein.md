<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan susunan nukleotida, DNA, dan jenis RNA.
- Menjelaskan pembuatan, daur ulang, dan pembuangan nukleotida.
- Menjelaskan replikasi DNA dan perbaikannya.
- Menjelaskan transkripsi dan pengolahan RNA.
- Menjelaskan translasi, kode genetik, mutasi, dan obat yang menyasarnya.

## Kasus pembuka

Bu Sari, 52 tahun, terbangun tengah malam karena pangkal ibu jari kaki kirinya sangat nyeri, merah, dan bengkak sampai selimut pun terasa menyakitkan. Sehari sebelumnya ia menghadiri pesta dan makan banyak jeroan serta minum minuman manis. Ia memakai obat diuretik untuk tekanan darahnya. Ia bertanya mengapa satu sendi bisa sakit sehebat itu padahal tidak terbentur.

Apa hubungan antara bahan penyusun DNA dalam makanan dengan kristal di sendi? Dan mengapa obat darah tinggi tertentu bisa ikut memicunya?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Informasi genetik", "d": "dari DNA ke protein", "anak": [{"t": "Struktur", "d": "DNA, RNA", "anak": [{"t": "Basa"}]}, {"t": "Nukleotida", "d": "dibuat, dibuang", "anak": [{"t": "Purin"}]}, {"t": "Replikasi", "d": "menyalin", "anak": [{"t": "Polimerase"}]}, {"t": "Transkripsi", "d": "jadi RNA", "anak": [{"t": "mRNA"}]}, {"t": "Translasi", "d": "jadi protein", "anak": [{"t": "Ribosom"}]}]}}
```

Setiap sel membawa petunjuk untuk membuat protein. Petunjuk itu disimpan dalam **DNA**, disalin menjadi **RNA**, lalu diterjemahkan menjadi rantai asam amino. Sebelum sel membelah, seluruh DNA harus digandakan dengan teliti. Bahan penyusunnya, **nukleotida**, juga harus dibuat, didaur ulang, dan dibuang.

```visual
{"id": "dogma", "jenis": "alur", "judul": "Aliran informasi", "langkah": [{"t": "DNA", "d": "disalin: replikasi", "nada": "info"}, {"t": "Transkripsi", "d": "", "nada": "warn"}, {"t": "RNA", "d": "pesan", "nada": "warn"}, {"t": "Translasi", "d": "", "nada": "good"}, {"t": "Protein", "d": "pelaksana", "nada": "good"}]}
```

Kita mulai dari struktur, lalu metabolisme nukleotida, replikasi, transkripsi, dan translasi. Banyak obat kanker, antivirus, dan antibiotik bekerja tepat pada langkah-langkah ini, sehingga bab ini menjembatani biokimia dan farmakologi.

Bayangkan DNA sebagai buku resep induk yang disimpan di ruang arsip dan tidak boleh dibawa keluar. Ketika satu resep diperlukan, dibuat salinan sementara berupa RNA yang dibawa ke dapur, yaitu ribosom. Salinan itu dibaca, dipakai berkali-kali, lalu dibuang. Arsip induk hanya digandakan seluruhnya ketika sel hendak membelah, agar kedua sel anak memperoleh buku yang sama.

Hampir semua sel tubuh memiliki DNA yang sama, tetapi sel saraf dan sel hati sangat berbeda karena membaca resep yang berbeda. Perbedaan itu ditentukan oleh pengaturan gen. Sebagian kecil DNA juga berada di mitokondria; DNA ini diwariskan terutama dari ibu dan cacatnya dapat mengganggu jaringan yang rakus energi.

## Struktur asam nukleat

```visual
{"id": "nukleo", "jenis": "skema", "judul": "Nukleotida: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 110\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"gugus fosfat bermuatan negatif\"><rect x=\"20\" y=\"40\" width=\"90\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"65.0\" y=\"62.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fosfat</text></g><g data-tip=\"ribosa pada RNA, deoksiribosa pada DNA\"><rect x=\"140\" y=\"40\" width=\"90\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"185.0\" y=\"62.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Gula</text></g><g data-tip=\"adenin, guanin, sitosin, timin atau urasil\"><rect x=\"260\" y=\"40\" width=\"100\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"310.0\" y=\"62.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Basa</text></g><path d=\"M112 58 L138 58\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"138,58 131.7,61.0 131.7,55.0\" fill=\"var(--muted)\"/><path d=\"M232 58 L258 58\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"258,58 251.7,61.0 251.7,55.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga bagian"]}, {"judul": "Fosfat", "svg": "<svg viewBox=\"0 0 360 110\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"gugus fosfat bermuatan negatif\"><rect x=\"20\" y=\"40\" width=\"90\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"65.0\" y=\"62.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fosfat</text></g><g data-tip=\"ribosa pada RNA, deoksiribosa pada DNA\"><rect x=\"140\" y=\"40\" width=\"90\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"185.0\" y=\"62.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Gula</text></g><g data-tip=\"adenin, guanin, sitosin, timin atau urasil\"><rect x=\"260\" y=\"40\" width=\"100\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"310.0\" y=\"62.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Basa</text></g><path d=\"M112 58 L138 58\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"138,58 131.7,61.0 131.7,55.0\" fill=\"var(--muted)\"/><path d=\"M232 58 L258 58\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"258,58 251.7,61.0 251.7,55.0\" fill=\"var(--muted)\"/></svg>", "tab": "Fosfat", "nada": "warn", "butir": ["Negatif"]}, {"judul": "Gula", "svg": "<svg viewBox=\"0 0 360 110\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"gugus fosfat bermuatan negatif\"><rect x=\"20\" y=\"40\" width=\"90\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"65.0\" y=\"62.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fosfat</text></g><g data-tip=\"ribosa pada RNA, deoksiribosa pada DNA\"><rect x=\"140\" y=\"40\" width=\"90\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"185.0\" y=\"62.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Gula</text></g><g data-tip=\"adenin, guanin, sitosin, timin atau urasil\"><rect x=\"260\" y=\"40\" width=\"100\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"310.0\" y=\"62.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Basa</text></g><path d=\"M112 58 L138 58\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"138,58 131.7,61.0 131.7,55.0\" fill=\"var(--muted)\"/><path d=\"M232 58 L258 58\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"258,58 251.7,61.0 251.7,55.0\" fill=\"var(--muted)\"/></svg>", "tab": "Gula", "nada": "good", "butir": ["Lima karbon"]}, {"judul": "Basa", "svg": "<svg viewBox=\"0 0 360 110\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"gugus fosfat bermuatan negatif\"><rect x=\"20\" y=\"40\" width=\"90\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"65.0\" y=\"62.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fosfat</text></g><g data-tip=\"ribosa pada RNA, deoksiribosa pada DNA\"><rect x=\"140\" y=\"40\" width=\"90\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"185.0\" y=\"62.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Gula</text></g><g data-tip=\"adenin, guanin, sitosin, timin atau urasil\"><rect x=\"260\" y=\"40\" width=\"100\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"310.0\" y=\"62.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Basa</text></g><path d=\"M112 58 L138 58\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"138,58 131.7,61.0 131.7,55.0\" fill=\"var(--muted)\"/><path d=\"M232 58 L258 58\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"258,58 251.7,61.0 251.7,55.0\" fill=\"var(--muted)\"/></svg>", "tab": "Basa", "nada": "info", "butir": ["Pembawa kode"]}]}
```

Satu **nukleotida** terdiri atas basa bernitrogen, gula lima karbon, dan satu atau lebih fosfat. Tanpa fosfat disebut **nukleosida**. ATP, mata uang energi sel, juga sebuah nukleotida.

```visual
{"id": "basa", "jenis": "hierarki", "judul": "Jenis basa", "akar": {"t": "Purin dan pirimidin", "d": "pasangan komplementer", "anak": [{"t": "Purin", "d": "dua cincin", "anak": [{"t": "Adenin"}, {"t": "Guanin"}]}, {"t": "Pirimidin", "d": "satu cincin", "anak": [{"t": "Sitosin"}, {"t": "Timin"}, {"t": "Urasil"}]}]}}
```

Nukleotida disambung oleh ikatan fosfodiester antara gugus 3 aksen satu gula dan 5 aksen gula berikutnya, sehingga setiap untai memiliki arah. Tulang punggung gula-fosfat berada di luar, sedangkan basa di dalam saling berpasangan.

```visual
{"id": "pasang", "jenis": "pasangan", "judul": "Pasangan basa dan ikatan", "pasangan": [{"a": "A dengan T", "b": "dua ikatan hidrogen di DNA"}, {"a": "G dengan C", "b": "tiga ikatan hidrogen"}, {"a": "A dengan U", "b": "pasangan pada RNA"}, {"a": "Ujung 5 aksen", "b": "gugus fosfat"}, {"a": "Ujung 3 aksen", "b": "gugus hidroksil"}, {"a": "Tulang punggung", "b": "gula dan fosfat"}]}
```

Dua untai DNA berjalan berlawanan arah dan saling melengkapi: urutan satu untai menentukan urutan untai lainnya. Itulah dasar penyalinan yang teliti. Pasangan G dan C berikatan tiga sehingga daerah yang kaya keduanya lebih sukar dipisahkan oleh panas. Teknik laboratorium seperti reaksi berantai polimerase memanfaatkan pemisahan dan penempelan kembali untai ini.

```visual
{"id": "gc", "jenis": "kalkulator", "judul": "Kandungan basa dari aturan Chargaff", "input": [{"k": "g", "l": "Persen guanin", "v": 20, "u": "%"}], "langkah": [], "hasil": {"l": "Adenin", "f": "50-g", "u": "%", "catatan": "G=C dan A=T pada DNA untai ganda."}, "contoh": [{"nama": "DNA kaya GC", "nilai": {"g": 35}}]}
```

DNA sangat panjang, sehingga dililitkan pada protein **histon** membentuk nukleosom, lalu dilipat menjadi kromatin dan kromosom. Daerah yang terlilit longgar lebih mudah dibaca, sedangkan yang padat lebih sunyi. Penambahan gugus asetil pada histon dan metil pada DNA mengubah seberapa mudah suatu gen dibaca tanpa mengubah urutan basanya.

```visual
{"id": "beda", "jenis": "banding", "judul": "DNA dan RNA", "baris": ["Gula", "Basa khas", "Bentuk"], "panel": [{"judul": "DNA", "nilai": ["deoksiribosa", "timin", "heliks ganda"], "nada": "info"}, {"judul": "RNA", "nilai": ["ribosa", "urasil", "umumnya satu untai"], "nada": "warn"}]}
```

Gula ribosa pada RNA memiliki gugus hidroksil tambahan yang membuatnya lebih mudah terurai, sesuai tugasnya sebagai pesan sementara. DNA lebih stabil dan cocok sebagai arsip.

```visual
{"id": "rna", "jenis": "banding", "judul": "Jenis RNA utama", "baris": ["Tugas"], "panel": [{"judul": "mRNA", "nilai": ["membawa pesan"], "nada": "info"}, {"judul": "tRNA", "nilai": ["membawa asam amino"], "nada": "good"}, {"judul": "rRNA", "nilai": ["inti ribosom"], "nada": "warn"}, {"judul": "RNA kecil", "nilai": ["mengatur ekspresi"], "nada": "bad"}]}
```

Informasi pada DNA manusia sekitar tiga miliar pasangan basa per set kromosom, dan hanya sebagian kecil yang langsung mengode protein. Sisanya berisi urutan pengatur, RNA yang tidak diterjemahkan, dan banyak bagian yang fungsinya masih diteliti. Perbedaan antarorang sebagian besar berupa pergantian satu basa di titik tertentu, yang sebagian memengaruhi cara tubuh menanggapi obat.

Pemahaman struktur ini dipakai dalam diagnosis. Tes berbasis amplifikasi asam nukleat dapat mendeteksi bahan genetik kuman dalam jumlah sangat sedikit, dan urutan DNA dapat dibaca untuk mencari mutasi penyebab penyakit atau menentukan pilihan obat kanker.

## Metabolisme nukleotida

```visual
{"id": "sumber", "jenis": "banding", "judul": "Membuat atau mendaur ulang nukleotida", "baris": ["Cara", "Ciri"], "panel": [{"judul": "Sintesis baru", "nilai": ["dari asam amino, CO2, folat", "mahal energi"], "nada": "warn"}, {"judul": "Penyelamatan", "nilai": ["memakai basa bekas", "hemat, enzim HGPRT"], "nada": "good"}]}
```

Nukleotida dibuat dari bahan sederhana: asam amino seperti glisin, glutamin, dan aspartat, CO2, serta satuan satu karbon yang dibawa folat. Karena butuh banyak energi, sel juga **mendaur ulang** basa bekas. Enzim HGPRT menyelamatkan hipoksantin dan guanin. Bila enzim ini hampir tidak ada, purin menumpuk menjadi asam urat dan timbul gangguan saraf berat pada anak.

Deoksiribonukleotida untuk DNA dibuat dari ribonukleotida oleh **ribonukleotida reduktase**. Timidin dibuat dari uridin monofosfat dengan bantuan folat, sehingga sel yang cepat membelah peka terhadap kekurangan folat dan B12, contohnya sumsum tulang yang lalu membuat sel darah besar.

```visual
{"id": "purin", "jenis": "alur", "judul": "Purin dibuang jadi asam urat", "langkah": [{"t": "AMP dan GMP", "d": "", "nada": "info"}, {"t": "Hipoksantin", "d": "", "nada": "info"}, {"t": "Xantin", "d": "xantin oksidase", "nada": "warn"}, {"t": "Asam urat", "d": "alopurinol menghambat", "nada": "bad"}, {"t": "Urin", "d": "pirai bila mengendap", "nada": "info"}]}
```

Purin dipecah menjadi **asam urat**, yang pada manusia tidak dipecah lagi dan dibuang terutama lewat ginjal. Kadar tinggi dapat mengkristal di sendi dan ginjal. Makanan kaya purin, alkohol, minuman tinggi fruktosa, dehidrasi, dan obat tertentu seperti diuretik tiazid menaikkannya. Pirimidin dipecah menjadi zat yang larut air sehingga jarang menimbulkan masalah.

```visual
{"id": "antimet", "jenis": "pasangan", "judul": "Obat yang menyasar nukleotida", "pasangan": [{"a": "Metotreksat", "b": "menghambat folat reduktase"}, {"a": "5-fluorourasil", "b": "menghambat pembentukan timidin"}, {"a": "6-merkaptopurin", "b": "mengganggu purin"}, {"a": "Alopurinol", "b": "menghambat xantin oksidase"}, {"a": "Hidroksiurea", "b": "menghambat ribonukleotida reduktase"}, {"a": "Asiklovir", "b": "meniru nukleosida virus"}]}
```

Obat-obat ini menyasar sel yang giat menggandakan DNA: sel kanker, sel imun, parasit, atau virus. Sel normal yang cepat membelah seperti rambut, mukosa usus, dan sumsum tulang ikut terdampak, sehingga muncul kerontokan, mual, dan penurunan sel darah.

> [!klinis] Alopurinol dan ruam
> Ruam berat pada pengguna alopurinol harus segera diperiksa. Risiko lebih tinggi pada pembawa penanda genetik tertentu yang lazim di sebagian penduduk Asia.

Pengobatan yang menyasar nukleotida selalu menimbang keseimbangan antara manfaat pada sel sasaran dan kerugian pada sel normal. Karena itu banyak kemoterapi diberikan dalam siklus: jeda di antaranya memberi waktu sumsum tulang dan mukosa memulihkan diri. Pemeriksaan darah sebelum siklus berikutnya menentukan apakah pengobatan dapat dilanjutkan.

Pada virus, obat tertentu baru aktif setelah diberi fosfat oleh enzim milik virus. Asiklovir diaktifkan terutama di sel yang terinfeksi herpes, sehingga sel sehat hampir tidak terpengaruh. Obat antiretrovirus golongan penghambat reverse transcriptase meniru nukleotida dan menghentikan pemanjangan DNA virus.

Kadar asam urat dalam darah dipengaruhi oleh dua hal, yaitu berapa banyak yang dibentuk dan berapa banyak yang dibuang. Pada sebagian besar penderita, masalah utamanya pembuangan oleh ginjal yang kurang, bukan makanan semata. Faktor keturunan, fungsi ginjal, kegemukan, dan obat ikut berperan. Itulah sebabnya pantangan makanan saja sering tidak cukup menurunkan kadarnya sampai sasaran.

Penghancuran sel dalam jumlah besar, misalnya saat kemoterapi kanker darah, melepas banyak purin sekaligus. Asam urat yang melonjak dapat menyumbat tubulus ginjal secara mendadak. Untuk mencegahnya diberikan cairan yang cukup dan obat penurun urat sebelum terapi dimulai, disertai pemantauan elektrolit yang ketat.

## Replikasi

```visual
{"id": "semi", "jenis": "banding", "judul": "Replikasi semikonservatif", "baris": ["Untai"], "panel": [{"judul": "DNA induk", "nilai": ["dua untai lama"], "nada": "info"}, {"judul": "Anak 1", "nilai": ["satu lama, satu baru"], "nada": "good"}, {"judul": "Anak 2", "nilai": ["satu lama, satu baru"], "nada": "good"}]}
```

Replikasi bersifat **semikonservatif**: setiap molekul anak memiliki satu untai lama dan satu untai baru. Prosesnya berlangsung sekali sebelum sel membelah, dimulai dari banyak titik sekaligus agar cepat selesai.

```visual
{"id": "garpu", "jenis": "skema", "judul": "Garpu replikasi: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 150\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"helikase membuka dua untai\"><rect x=\"10\" y=\"55\" width=\"90\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"55.0\" y=\"76.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Helikase</text></g><g data-tip=\"disintesis terus menerus searah garpu\"><rect x=\"140\" y=\"8\" width=\"100\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Untai depan</text></g><g data-tip=\"disintesis sepotong-sepotong: fragmen Okazaki\"><rect x=\"140\" y=\"105\" width=\"100\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"125.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Untai lambat</text></g><g data-tip=\"ligase menyambung potongan\"><rect x=\"280\" y=\"105\" width=\"90\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"325.0\" y=\"126.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ligase</text></g><path d=\"M102 62 L138 30\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"138,30 135.3,36.5 131.3,31.9\" fill=\"var(--muted)\"/><path d=\"M102 82 L138 118\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"138,118 131.4,115.7 135.7,111.4\" fill=\"var(--muted)\"/><path d=\"M242 122 L278 122\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"278,122 271.7,125.0 271.7,119.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Dua untai berbeda"]}, {"judul": "Buka", "svg": "<svg viewBox=\"0 0 360 150\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"helikase membuka dua untai\"><rect x=\"10\" y=\"55\" width=\"90\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"55.0\" y=\"76.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Helikase</text></g><g data-tip=\"disintesis terus menerus searah garpu\"><rect x=\"140\" y=\"8\" width=\"100\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Untai depan</text></g><g data-tip=\"disintesis sepotong-sepotong: fragmen Okazaki\"><rect x=\"140\" y=\"105\" width=\"100\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"125.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Untai lambat</text></g><g data-tip=\"ligase menyambung potongan\"><rect x=\"280\" y=\"105\" width=\"90\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"325.0\" y=\"126.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ligase</text></g><path d=\"M102 62 L138 30\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"138,30 135.3,36.5 131.3,31.9\" fill=\"var(--muted)\"/><path d=\"M102 82 L138 118\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"138,118 131.4,115.7 135.7,111.4\" fill=\"var(--muted)\"/><path d=\"M242 122 L278 122\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"278,122 271.7,125.0 271.7,119.0\" fill=\"var(--muted)\"/></svg>", "tab": "Helikase", "nada": "good", "butir": ["Helikase"]}, {"judul": "Terus", "svg": "<svg viewBox=\"0 0 360 150\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"helikase membuka dua untai\"><rect x=\"10\" y=\"55\" width=\"90\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"55.0\" y=\"76.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Helikase</text></g><g data-tip=\"disintesis terus menerus searah garpu\"><rect x=\"140\" y=\"8\" width=\"100\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Untai depan</text></g><g data-tip=\"disintesis sepotong-sepotong: fragmen Okazaki\"><rect x=\"140\" y=\"105\" width=\"100\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"125.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Untai lambat</text></g><g data-tip=\"ligase menyambung potongan\"><rect x=\"280\" y=\"105\" width=\"90\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"325.0\" y=\"126.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ligase</text></g><path d=\"M102 62 L138 30\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"138,30 135.3,36.5 131.3,31.9\" fill=\"var(--muted)\"/><path d=\"M102 82 L138 118\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"138,118 131.4,115.7 135.7,111.4\" fill=\"var(--muted)\"/><path d=\"M242 122 L278 122\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"278,122 271.7,125.0 271.7,119.0\" fill=\"var(--muted)\"/></svg>", "tab": "Depan", "nada": "info", "butir": ["Leading"]}, {"judul": "Putus", "svg": "<svg viewBox=\"0 0 360 150\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"helikase membuka dua untai\"><rect x=\"10\" y=\"55\" width=\"90\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"55.0\" y=\"76.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Helikase</text></g><g data-tip=\"disintesis terus menerus searah garpu\"><rect x=\"140\" y=\"8\" width=\"100\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Untai depan</text></g><g data-tip=\"disintesis sepotong-sepotong: fragmen Okazaki\"><rect x=\"140\" y=\"105\" width=\"100\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"125.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Untai lambat</text></g><g data-tip=\"ligase menyambung potongan\"><rect x=\"280\" y=\"105\" width=\"90\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"325.0\" y=\"126.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ligase</text></g><path d=\"M102 62 L138 30\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"138,30 135.3,36.5 131.3,31.9\" fill=\"var(--muted)\"/><path d=\"M102 82 L138 118\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"138,118 131.4,115.7 135.7,111.4\" fill=\"var(--muted)\"/><path d=\"M242 122 L278 122\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"278,122 271.7,125.0 271.7,119.0\" fill=\"var(--muted)\"/></svg>", "tab": "Lambat", "nada": "warn", "butir": ["Lagging"]}, {"judul": "Sambung", "svg": "<svg viewBox=\"0 0 360 150\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"helikase membuka dua untai\"><rect x=\"10\" y=\"55\" width=\"90\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"55.0\" y=\"76.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Helikase</text></g><g data-tip=\"disintesis terus menerus searah garpu\"><rect x=\"140\" y=\"8\" width=\"100\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Untai depan</text></g><g data-tip=\"disintesis sepotong-sepotong: fragmen Okazaki\"><rect x=\"140\" y=\"105\" width=\"100\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"125.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Untai lambat</text></g><g data-tip=\"ligase menyambung potongan\"><rect x=\"280\" y=\"105\" width=\"90\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"325.0\" y=\"126.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ligase</text></g><path d=\"M102 62 L138 30\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"138,30 135.3,36.5 131.3,31.9\" fill=\"var(--muted)\"/><path d=\"M102 82 L138 118\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"138,118 131.4,115.7 135.7,111.4\" fill=\"var(--muted)\"/><path d=\"M242 122 L278 122\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"278,122 271.7,125.0 271.7,119.0\" fill=\"var(--muted)\"/></svg>", "tab": "Ligase", "nada": "good", "butir": ["Ligase"]}]}
```

```visual
{"id": "enzim", "jenis": "pasangan", "judul": "Enzim replikasi", "pasangan": [{"a": "Helikase", "b": "membuka heliks"}, {"a": "Primase", "b": "membuat primer RNA"}, {"a": "DNA polimerase", "b": "memanjangkan 5 ke 3"}, {"a": "Ligase", "b": "menyambung potongan"}, {"a": "Topoisomerase", "b": "melepas lilitan"}, {"a": "Telomerase", "b": "memanjangkan ujung kromosom"}]}
```

**DNA polimerase** hanya memanjangkan rantai dari arah 5 ke 3 dan memerlukan primer. Akibatnya satu untai dapat dibuat terus-menerus, sedangkan untai lain dibuat sepotong-sepotong yang disebut fragmen Okazaki, lalu disambung ligase. Antibiotik golongan kuinolon menghambat topoisomerase bakteri sehingga replikasinya macet.

Ujung kromosom, telomer, memendek setiap kali sel membelah. Telomerase dapat memanjangkannya; enzim ini giat pada sel punca, sel kelamin, dan banyak sel kanker.

```visual
{"id": "perbaikan", "jenis": "zona", "judul": "Menjaga DNA", "zona": [{"t": "Koreksi saat menyalin", "sub": "langsung", "nada": "good", "butir": ["polimerase membaca ulang"]}, {"t": "Sesudah menyalin", "sub": "mismatch", "nada": "info", "butir": ["memperbaiki pasangan salah"]}, {"t": "Kerusakan luar", "sub": "UV, kimia", "nada": "warn", "butir": ["eksisi nukleotida"]}]}
```

Kesalahan penyalinan sangat jarang berkat pembacaan ulang dan perbaikan. Sinar ultraviolet menggandengkan dua timin yang bersebelahan; sistem eksisi nukleotida memotongnya. Orang yang sistem itu cacat sangat mudah terkena kanker kulit. Kerusakan yang gagal diperbaiki menumpuk dan menjadi salah satu jalan menuju kanker.

Sel memeriksa kerusakan DNA sebelum melanjutkan pembelahan. Bila kerusakan terdeteksi, siklus sel dihentikan sementara agar perbaikan berlangsung; bila kerusakan terlalu berat, sel diarahkan untuk mati terprogram. Protein penjaga seperti p53 sering rusak pada kanker, sehingga sel dengan DNA cacat terus membelah dan menumpuk mutasi baru.

Banyak obat kemoterapi dan terapi radiasi bekerja dengan merusak DNA sel yang membelah cepat. Efektivitas dan efek sampingnya sama-sama berakar pada sifat itu, dan kemampuan sel tumor memperbaiki DNA menjadi salah satu sebab kekebalan terhadap pengobatan.

## Transkripsi

```visual
{"id": "transkripsi", "jenis": "tahap", "judul": "Transkripsi", "tahap": [{"label": "1", "judul": "Awal", "nada": "info", "butir": ["RNA polimerase mengenali promotor"]}, {"label": "2", "judul": "Pemanjangan", "nada": "good", "butir": ["RNA tumbuh 5 ke 3"]}, {"label": "3", "judul": "Akhir", "nada": "warn", "butir": ["dilepas"]}]}
```

**Transkripsi** menyalin satu gen menjadi RNA. RNA polimerase mengenali **promotor**, membuka DNA, dan menyusun rantai pelengkap dengan urasil menggantikan timin. Hanya satu untai, yaitu untai cetakan, yang dibaca. Tidak seperti DNA polimerase, ia tidak memerlukan primer.

Faktor transkripsi menentukan gen mana yang dinyalakan. Hormon steroid masuk sel, berikatan dengan reseptor, lalu bersama-sama mengatur gen. Itulah mengapa efek banyak hormon steroid muncul setelah berjam-jam.

```visual
{"id": "olah", "jenis": "alur", "judul": "Mengolah pra-mRNA", "langkah": [{"t": "Pra-mRNA", "d": "ekson dan intron", "nada": "info"}, {"t": "Topi 5 aksen", "d": "", "nada": "good"}, {"t": "Ekor poli-A", "d": "", "nada": "good"}, {"t": "Penyambungan", "d": "intron dibuang", "nada": "warn"}, {"t": "mRNA matang", "d": "keluar inti", "nada": "good"}]}
```

Pada sel berinti, salinan awal diolah: ujung 5 diberi topi, ujung 3 diberi ekor poli-A, dan **intron** dibuang sementara ekson disambung. Penyambungan yang berbeda dari gen yang sama menghasilkan protein yang berbeda, sehingga jumlah jenis protein jauh melebihi jumlah gen. Rifampisin menghambat RNA polimerase bakteri, sedangkan racun jamur amanitin menghambat RNA polimerase manusia dan merusak hati.

Kecepatan dan banyaknya pembacaan suatu gen dapat berubah dalam hitungan jam sebagai tanggapan terhadap makanan, hormon, obat, atau stres. Penginduksi enzim hati yang dibahas pada interaksi obat bekerja lewat jalan ini: ia menyalakan gen pembuat enzim sehingga jumlahnya bertambah. Sebaliknya, sebagian RNA kecil dapat menghancurkan pesan atau menahan penerjemahannya, mekanisme yang kini dipakai pada beberapa obat baru.

Vaksin mRNA menerapkan prinsip yang sama: pesan diberikan kepada sel, ribosom membuat protein sasaran, sistem imun mengenalnya, lalu pesan itu terurai. Pesan tersebut tidak masuk ke inti dan tidak mengubah DNA.

## Translasi

```visual
{"id": "kode", "jenis": "banding", "judul": "Sifat kode genetik", "baris": ["Arti"], "panel": [{"judul": "Triplet", "nilai": ["tiga basa satu asam amino"], "nada": "info"}, {"judul": "Degenerate", "nilai": ["beberapa kodon satu asam amino"], "nada": "good"}, {"judul": "Tanpa tumpang", "nilai": ["dibaca berurutan"], "nada": "warn"}, {"judul": "Hampir universal", "nilai": ["sama pada banyak makhluk"], "nada": "info"}]}
```

Urutan mRNA dibaca tiga basa sekaligus, disebut **kodon**. Ada 64 kodon untuk dua puluh asam amino dan tanda berhenti. **AUG** menjadi tanda mulai sekaligus kode metionin.

```visual
{"id": "hitung", "jenis": "kalkulator", "judul": "Panjang pesan dan protein", "input": [{"k": "n", "l": "Jumlah asam amino", "v": 100, "u": ""}], "langkah": [], "hasil": {"l": "Basa pengode + kodon stop", "f": "3*n+3", "u": "basa", "catatan": "Tiap asam amino tiga basa."}, "contoh": [{"nama": "insulin praproinsulin", "nilai": {"n": 110}}]}
```

```visual
{"id": "translasi", "jenis": "tahap", "judul": "Translasi", "tahap": [{"label": "1", "judul": "Inisiasi", "nada": "info", "butir": ["AUG, metionin"]}, {"label": "2", "judul": "Elongasi", "nada": "good", "butir": ["tRNA masuk, ikatan peptida"]}, {"label": "3", "judul": "Terminasi", "nada": "bad", "butir": ["kodon stop"]}]}
```

**Translasi** berlangsung di ribosom. Molekul tRNA membawa asam amino tertentu dan mengenali kodon lewat antikodon yang saling melengkapi. Enzim aminoasil-tRNA sintetase memasangkan asam amino yang tepat pada tRNA yang tepat; ketelitian di langkah ini sama penting dengan pembacaan kodon. Ribosom membuat ikatan peptida, bergeser satu kodon, dan mengulang sampai bertemu kodon stop.

Protein yang akan dikeluarkan sel dibuat pada ribosom yang menempel pada retikulum endoplasma, lalu dilipat, dimodifikasi di badan Golgi, dan dikirim.

```visual
{"id": "mutasi", "jenis": "pohon", "judul": "Menggolongkan mutasi titik", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Satu basa diganti, asam amino berubah?", "opsi": [{"t": "Tidak", "ke": "s"}, {"t": "Berubah", "ke": "b"}, {"t": "Menjadi stop", "ke": "n"}]}, "s": {"hasil": "Mutasi senyap", "alasan": "Protein sama.", "nada": "good"}, "b": {"hasil": "Missense", "alasan": "Satu asam amino lain.", "nada": "warn"}, "n": {"hasil": "Nonsense", "alasan": "Protein terpotong.", "nada": "bad"}}}
```

Penyisipan atau penghilangan basa yang bukan kelipatan tiga menggeser seluruh bacaan sesudahnya sehingga protein menjadi kacau.

```visual
{"id": "antibiotik", "jenis": "banding", "judul": "Antibiotik menyasar ribosom bakteri", "baris": ["Subunit", "Efek"], "panel": [{"judul": "Aminoglikosida", "nilai": ["30S", "salah baca"], "nada": "bad"}, {"judul": "Tetrasiklin", "nilai": ["30S", "hambat tRNA masuk"], "nada": "warn"}, {"judul": "Makrolida", "nilai": ["50S", "hambat pemindahan"], "nada": "info"}, {"judul": "Kloramfenikol", "nilai": ["50S", "hambat ikatan peptida"], "nada": "warn"}]}
```

Ribosom bakteri berbeda dari ribosom manusia, sehingga banyak antibiotik dapat menyasarnya. Namun ribosom mitokondria kita mirip ribosom bakteri, yang menjelaskan sebagian efek samping.

> [!warning] Antibiotik tidak membunuh virus
> Virus memakai ribosom sel inang, sehingga antibiotik tidak bekerja dan pemakaiannya yang keliru memicu resistensi.

Sesudah protein selesai dibuat, ia masih perlu dilipat, dipotong, atau diberi gugus tambahan sebelum dapat bekerja. Kesalahan pada salah satu langkah ini, atau mutasi pada gennya, dapat menimbulkan penyakit walaupun bahan baku cukup. Contoh yang terkenal adalah anemia sel sabit akibat satu pergantian basa dan fibrosis kistik yang sering disebabkan hilangnya tiga basa sehingga protein salah lipat dan dihancurkan.

Terapi gen berusaha memberi salinan gen yang benar atau memperbaiki urutan yang salah. Teknologi ini berkembang pesat, tetapi masih menghadapi tantangan pengantaran, keamanan jangka panjang, dan biaya.

Protein yang sudah tidak diperlukan atau rusak dibongkar kembali menjadi asam amino yang dapat dipakai lagi. Keseimbangan antara pembuatan dan pembongkaran menentukan jumlah setiap protein. Otot yang tidak dipakai lama menyusut karena pembongkarannya melebihi pembuatan, sedangkan latihan beban menggeser keseimbangan ke arah pembuatan.

Kekurangan satu asam amino esensial saja sudah dapat menghambat translasi, karena ribosom berhenti ketika tRNA yang diperlukan tidak bermuatan. Sel mengenali keadaan itu dan mengurangi pembuatan protein secara umum untuk menghemat bahan. Hal ini menjelaskan mengapa mutu protein makanan penting, bukan hanya jumlahnya, terutama pada masa pertumbuhan.

Toksin difteri menghentikan sintesis protein sel inang dengan menonaktifkan faktor pemanjangan. Penyakitnya dapat merusak tenggorok, jantung, dan saraf, tetapi dicegah dengan imunisasi yang membentuk antibodi terhadap toksin tersebut. Ini contoh bagaimana satu langkah translasi dapat menjadi titik lemah yang dimanfaatkan kuman.

## Penerapan: kembali ke Bu Sari

Purin dari jeroan dan dari pergantian sel diubah menjadi asam urat. Diuretik yang diminumnya mengurangi pembuangan urat oleh ginjal, sedangkan minuman manis dan pesta makan menambah beban. Kadar yang tinggi mengkristal di sendi kecil yang dingin, dan sel imun bereaksi keras terhadap kristal itu.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: Bu Sari dan jempol bengkak", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Pria-wanita dewasa: jempol kaki mendadak merah, sangat nyeri, setelah pesta makan jeroan. Zat apa yang mengkristal?", "opsi": [{"t": "Asam urat", "ke": "b"}, {"t": "Kalsium karbonat", "ke": "x1"}, {"t": "Kolesterol", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Gambaran ini khas kristal urat.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Kolesterol tak memberi serangan sendi mendadak.", "nada": "bad"}, "b": {"tanya": "Setelah serangan reda, obat pencegah jangka panjang bekerja dengan?", "opsi": [{"t": "Menghambat xantin oksidase", "ke": "c"}, {"t": "Menambah pembuatan purin", "ke": "x3"}]}, "x3": {"hasil": "Keliru", "alasan": "Itu memperburuk.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Alopurinol dimulai dan disesuaikan dokter; waspada ruam.", "nada": "good"}}}
```

Serangan akut diatasi dengan obat antiradang sesuai penilaian dokter. Obat penurun urat dimulai dan dinaikkan bertahap dengan pemeriksaan fungsi ginjal. Pilihan obat tekanan darah dibicarakan ulang, minum cukup, batasi alkohol dan minuman manis.

Bu Sari juga perlu tahu bahwa serangan yang mereda bukan berarti penyakitnya hilang. Tanpa pengendalian kadar urat, serangan cenderung makin sering, mengenai lebih banyak sendi, dan menimbun gumpalan kristal di jaringan. Batu ginjal urat juga dapat terbentuk. Sasaran kadar urat dipantau berkala sampai stabil.

Pada awal pemakaian obat penurun urat, serangan justru dapat muncul karena kristal lama mulai larut. Karena itu dokter sering memberi obat pencegah serangan selama beberapa bulan pertama, dan pasien tidak perlu menghentikan obat penurun uratnya saat hal itu terjadi.

Makanan yang perlu dikurangi antara lain jeroan, sebagian hidangan laut, kaldu daging pekat, minuman beralkohol terutama bir, dan minuman berpemanis. Sayuran yang mengandung purin umumnya tidak meningkatkan risiko sebesar daging, sehingga tidak perlu ditakuti. Menurunkan berat badan secara bertahap dan minum cukup air membantu, sedangkan puasa ekstrem justru dapat memicu serangan.

Saat serangan berlangsung, sendi diistirahatkan dan dikompres dingin, sambil segera memulai obat sesuai anjuran karena pengobatan yang diberikan dini bekerja lebih baik.

Bagi Bu Sari, rencana jangka panjang lebih penting daripada sekali sembuh. Ia mencatat kapan serangan muncul, apa yang dimakan sebelumnya, dan obat apa yang sedang dipakai. Catatan itu membantu dokter membedakan pencetus yang benar-benar berperan dari dugaan semata. Pemeriksaan darah berkala menunjukkan apakah dosis sudah cukup, karena tidak adanya nyeri belum berarti kadar urat sudah aman.

Ia juga diingatkan agar tidak meminjam obat dari tetangga atau membeli ramuan yang menjanjikan sembuh cepat, sebab sebagian ramuan seperti itu dicampur obat keras yang dapat merusak lambung dan ginjal.

## Sudut Dokter

Dokter memastikan diagnosis, bila perlu dengan cairan sendi untuk menyingkirkan infeksi, memeriksa asam urat dan ginjal, menilai obat pemicu, serta mencari penyakit penyerta seperti tekanan darah tinggi, diabetes, dan lemak darah.

Keluarga pasien sebaiknya juga tahu bahwa serangan berulang bukan kesalahan pasien semata, sehingga dukungan lebih berguna daripada teguran saat menyusun pola makan bersama.

## Sudut Apoteker

Apoteker memeriksa interaksi alopurinol dengan azatioprin dan merkaptopurin yang berbahaya, menyesuaikan dosis pada ginjal lemah bersama dokter, menjelaskan agar obat pencegah tetap diminum saat tidak nyeri, dan mengingatkan tanda reaksi kulit.

## Pola kasus high-yield {highyield}

- G-C tiga ikatan hidrogen.
- DNA polimerase 5 ke 3 dan butuh primer.
- Intron dibuang, ekson disambung.
- AUG kodon mulai.
- Purin menjadi asam urat.
- Alopurinol menghambat xantin oksidase.

## Flashcard {kartu}

- [struktur asam nukleat] Apa tiga bagian penyusun satu nukleotida? :: Basa, gula, fosfat
- [struktur asam nukleat] Apa basa khas yang hanya RNA? :: Basa urasil
- [struktur asam nukleat] Apa pasangan basa adenin pada DNA? :: Basa timin
- [struktur asam nukleat] Apa jumlah ikatan hidrogen pasangan G-C? :: Tiga ikatan
- [struktur asam nukleat] Apa protein tempat DNA dililitkan? :: Protein histon
- [struktur asam nukleat] Apa ikatan penghubung antar nukleotida berurutan? :: Ikatan fosfodiester
- [struktur asam nukleat] Apa gula penyusun rantai DNA manusia? :: Deoksiribosa (5 karbon)
- [struktur asam nukleat] Apa RNA pembawa asam amino ribosom? :: RNA transfer (tRNA)
- [metabolisme nukleotida] Apa hasil akhir pemecahan purin manusia? :: Asam urat
- [metabolisme nukleotida] Apa enzim pembentuk asam urat terakhir? :: Xantin oksidase
- [metabolisme nukleotida] Apa enzim daur ulang hipoksantin dan guanin? :: HGPRT (penyelamatan)
- [metabolisme nukleotida] Apa enzim pembuat deoksiribonukleotida dari ribosa? :: Ribonukleotida reduktase
- [metabolisme nukleotida] Apa vitamin penting pembuatan timidin DNA? :: Folat (dan B12)
- [metabolisme nukleotida] Apa obat penghambat pembentukan urat kronik? :: Alopurinol (inhibitor XO)
- [metabolisme nukleotida] Apa obat kanker penghambat folat reduktase? :: Metotreksat
- [metabolisme nukleotida] Apa golongan diuretik pemicu urat tinggi? :: Diuretik tiazid
- [replikasi] Apa sifat hasil replikasi DNA sel? :: Semikonservatif
- [replikasi] Apa enzim pembuka heliks ganda DNA? :: Enzim helikase
- [replikasi] Apa enzim pembuat primer replikasi DNA? :: Enzim primase
- [replikasi] Apa arah pemanjangan DNA oleh polimerase? :: Arah 5 ke 3
- [replikasi] Apa potongan pendek pada untai lambat? :: Fragmen Okazaki
- [replikasi] Apa enzim penyambung potongan DNA baru? :: DNA ligase
- [replikasi] Apa golongan antibiotik penghambat topoisomerase bakteri? :: Golongan kuinolon
- [replikasi] Apa enzim pemanjang ujung kromosom sel? :: Telomerase (reverse transkriptase)
- [transkripsi] Apa enzim penyalin DNA menjadi RNA? :: RNA polimerase
- [transkripsi] Apa daerah awal pengikatan RNA polimerase? :: Promotor gen
- [transkripsi] Apa bagian pra-mRNA yang dibuang? :: Intron (bukan pengode)
- [transkripsi] Apa bagian pra-mRNA yang disambung? :: Ekson (pengode)
- [transkripsi] Apa tambahan di ujung 3 mRNA? :: Ekor poli-A
- [transkripsi] Apa antibiotik penghambat RNA polimerase bakteri? :: Rifampisin
- [transkripsi] Apa racun jamur penghambat RNA polimerase? :: Amanitin (Amanita)
- [transkripsi] Apa protein pengatur gen mana dinyalakan? :: Faktor transkripsi
- [translasi] Apa tempat translasi pada sel? :: Ribosom sel
- [translasi] Apa kodon awal pembacaan pesan? :: Kodon AUG
- [translasi] Apa asam amino dikodekan kodon mulai? :: Metionin
- [translasi] Apa urutan tRNA pengenal kodon mRNA? :: Antikodon
- [translasi] Apa mutasi mengubah kodon jadi stop? :: Mutasi nonsense
- [translasi] Apa akibat penyisipan satu basa gen? :: Pergeseran bingkai baca
- [translasi] Apa subunit ribosom sasaran tetrasiklin bakteri? :: Subunit 30S
- [translasi] Apa jumlah seluruh kodon yang mungkin? :: Enam puluh empat
