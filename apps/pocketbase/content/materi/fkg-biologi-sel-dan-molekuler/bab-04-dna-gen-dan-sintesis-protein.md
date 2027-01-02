<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan struktur DNA dan cara ia dikemas di inti.
- Mengurutkan langkah replikasi serta menyebut tugas tiap enzim.
- Mengenali jenis mutasi dan cara sel memperbaiki DNA.
- Mengikuti perjalanan dari gen ke protein: transkripsi, pemrosesan, dan translasi.
- Menghubungkannya dengan kelainan email dan dentin, antibiotik, dan pemeriksaan molekuler.

## Kasus pembuka

Seorang anak laki-laki berusia 7 tahun dibawa ibunya karena semua giginya tampak cokelat kebiruan dan cepat aus, padahal jarang makan manis. Ayahnya memiliki gigi serupa dan sudah memakai banyak mahkota sejak muda. Pada foto rontgen, mahkota gigi tampak membulat dan ruang pulpanya menyempit. Bagaimana satu kesalahan kecil dalam DNA bisa mengubah seluruh gigi seorang anak, dan mengapa ayahnya mengalami hal yang sama?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Isi bab", "akar": {"t": "Informasi", "d": "dari gen ke protein", "anak": [{"t": "Disimpan", "d": "DNA", "anak": [{"t": "Heliks ganda"}, {"t": "Kromatin"}]}, {"t": "Disalin", "d": "inti", "anak": [{"t": "Replikasi"}, {"t": "Transkripsi"}]}, {"t": "Diterjemahkan", "d": "ribosom", "anak": [{"t": "Kodon"}, {"t": "Protein"}]}]}}
```

Setiap sel tubuh membawa instruksi lengkap untuk membangun dan merawat dirinya. Instruksi itu disimpan sebagai **DNA**, disalin utuh sebelum sel membelah, dan sebagian disalin menjadi **RNA** setiap kali protein dibutuhkan. RNA kemudian diterjemahkan menjadi rantai asam amino. Kesalahan bisa muncul di setiap langkah, dan sel punya sistem untuk memperbaikinya.

```visual
{"id": "dogma", "jenis": "skema", "judul": "Alur informasi genetik", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Menyimpan informasi.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">DNA</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Menyalin DNA sebelum sel membelah.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">replikasi</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Menyalin satu gen menjadi RNA.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">transkripsi</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Membawa pesan dari inti ke sitoplasma.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">mRNA matang</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Menyusun asam amino menjadi protein.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">translasi</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Di inti", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Menyimpan informasi.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">DNA</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Menyalin DNA sebelum sel membelah.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">replikasi</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Menyalin satu gen menjadi RNA.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">transkripsi</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Membawa pesan dari inti ke sitoplasma.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">mRNA matang</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Menyusun asam amino menjadi protein.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">translasi</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">replikasi</text></svg>", "tab": "Di inti", "nada": "info", "butir": ["Replikasi dan transkripsi terjadi di inti."]}, {"judul": "Di sitoplasma", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Menyimpan informasi.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">DNA</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Menyalin DNA sebelum sel membelah.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">replikasi</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Menyalin satu gen menjadi RNA.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">transkripsi</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Membawa pesan dari inti ke sitoplasma.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">mRNA matang</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Menyusun asam amino menjadi protein.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">translasi</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">translasi</text></svg>", "tab": "Di sitoplasma", "nada": "good", "butir": ["Translasi terjadi di ribosom."]}]}
```

## Struktur DNA dan kromatin

DNA adalah rantai panjang **nukleotida**. Tiap nukleotida terdiri atas basa nitrogen, gula deoksiribosa, dan fosfat. Ada empat basa: adenin dan guanin (purin), serta sitosin dan timin (pirimidin). Nukleotida disambung oleh ikatan **fosfodiester** dari karbon 3 satu gula ke karbon 5 gula berikutnya, sehingga setiap untai punya arah.

Dua untai berpilin menjadi **heliks ganda** dan berjalan **antiparalel**: satu dari 5 ke 3, pasangannya terbalik. Adenin berpasangan dengan timin, guanin berpasangan dengan sitosin, lewat ikatan hidrogen. Karena pasangannya pasti, satu untai sudah cukup untuk mengetahui isi untai lainnya. Itulah dasar penyalinan dan perbaikan. Gugus fosfat berada di luar dan bermuatan negatif.

Panas atau basa dapat memisahkan kedua untai tanpa memutus rantainya, disebut **denaturasi**. Bila suhu diturunkan perlahan, untai yang cocok berpasangan kembali. Kemampuan untai tunggal mencari pasangannya ini disebut **hibridisasi** dan menjadi dasar banyak pemeriksaan molekuler.

RNA mirip DNA, tetapi gulanya ribosa, memakai **urasil** sebagai pengganti timin, dan umumnya berupa untai tunggal.

```visual
{"id": "pasang_basa", "jenis": "banding", "judul": "DNA dan RNA", "baris": ["Gula", "Basa khas", "Untai"], "panel": [{"judul": "DNA", "nilai": ["deoksiribosa", "timin", "ganda"], "nada": "info"}, {"judul": "RNA", "nilai": ["ribosa", "urasil", "umumnya tunggal"], "nada": "warn"}]}
```

DNA satu kromosom manusia bisa sepanjang beberapa sentimeter, padahal inti hanya beberapa mikrometer. Caranya muat ialah dengan digulung. DNA yang bermuatan negatif melilit protein **histon** yang bermuatan positif karena kaya arginin dan lisin. Delapan histon dengan sekitar 140 pasang basa membentuk satu **nukleosom**, seperti manik pada seutas benang, lalu dilipat lagi berulang kali.

```visual
{"id": "kemas", "jenis": "alur", "judul": "Pengemasan DNA", "langkah": [{"t": "Heliks ganda", "d": "sekitar 140 pasang basa", "nada": "info"}, {"t": "Nukleosom", "d": "melilit delapan histon", "nada": "warn"}, {"t": "Serat terpilin", "d": "solenoid", "nada": "warn"}, {"t": "Kromosom", "d": "saat membelah", "nada": "good"}]}
```

Seberapa rapat gulungan itu menentukan apakah sebuah gen bisa dibaca. Daerah yang longgar mudah dijangkau mesin transkripsi, daerah yang rapat tidak. Penambahan gugus kimia pada histon atau DNA mengubah kerapatan tanpa mengubah urutan basanya, disebut perubahan **epigenetik**.

Mitokondria punya DNA sendiri yang berbentuk lingkaran, mengode beberapa protein rantai pernapasan, rRNA, dan tRNA. DNA ini diwariskan dari ibu karena mitokondria zigot berasal dari sel telur.

```visual
{"id": "mito", "jenis": "banding", "judul": "DNA inti dan DNA mitokondria", "baris": ["Bentuk", "Warisan", "Laju mutasi"], "panel": [{"judul": "Inti", "nilai": ["linear", "ayah dan ibu", "lebih rendah"], "nada": "info"}, {"judul": "Mitokondria", "nilai": ["sirkular", "dari ibu", "lebih tinggi"], "nada": "bad"}]}
```

Ada beberapa istilah yang sering tertukar. **Genom** adalah seluruh DNA dalam satu perangkat. **Kromosom** adalah satu molekul DNA panjang beserta proteinnya. **Gen** adalah potongan DNA yang menyimpan petunjuk untuk satu produk, baik protein maupun RNA. **Alel** adalah versi berbeda dari gen yang sama. Sebagian besar DNA manusia tidak mengode protein; sebagiannya mengatur kapan gen dipakai, sebagian lagi belum dipahami sepenuhnya. Jadi mutasi di luar daerah pengode pun bisa berpengaruh bila mengenai tombol pengaturnya.

Struktur ini juga menjelaskan mengapa DNA cocok menjadi arsip. Basanya tersembunyi di dalam heliks sehingga relatif terlindung, sedangkan rangka gula fosfatnya kuat. RNA memiliki satu gugus hidroksil tambahan pada gulanya sehingga lebih mudah putus. Sifat rapuh itu justru berguna untuk pesan yang memang tidak boleh berumur panjang.

## Replikasi DNA

Replikasi terjadi pada fase S. Sifatnya **semikonservatif**, karena tiap molekul hasil memuat satu untai lama dan satu untai baru, dan **dua arah** dari titik awal. Kromosom eukariot yang panjang punya banyak titik awal sehingga pekerjaan selesai tepat waktu.

Tempat DNA sedang dibuka disebut **garpu replikasi**. **Helikase** membuka pilinan, protein pengikat untai tunggal menjaga keduanya tetap terpisah, dan **topoisomerase** memotong lalu menyambung kembali DNA agar tidak terlalu terpuntir. Obat kanker etoposid menyasar topoisomerase, sedangkan antibiotik golongan kuinolon menghambat DNA girase, topoisomerase milik bakteri.

```visual
{"id": "garpu", "jenis": "skema", "judul": "Pemain di garpu replikasi", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Membuka pilinan.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">helikase</text></g><g data-tip=\"Menahan untai agar tetap terpisah.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">protein pengikat untai tunggal</text></g><g data-tip=\"Memberi ujung awal bagi polimerase.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">primer RNA</text></g><g data-tip=\"Menambah nukleotida dari 5 ke 3.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">DNA polimerase</text></g><g data-tip=\"Menyambung potongan.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ligase</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Pembuka", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Membuka pilinan.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">helikase</text></g><g data-tip=\"Menahan untai agar tetap terpisah.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">protein pengikat untai tunggal</text></g><g data-tip=\"Memberi ujung awal bagi polimerase.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">primer RNA</text></g><g data-tip=\"Menambah nukleotida dari 5 ke 3.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">DNA polimerase</text></g><g data-tip=\"Menyambung potongan.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ligase</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">helikase</text></svg>", "tab": "Pembuka", "nada": "warn", "butir": ["Topoisomerase mengurangi ketegangan di depan garpu."]}, {"judul": "Penyambung", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Membuka pilinan.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">helikase</text></g><g data-tip=\"Menahan untai agar tetap terpisah.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">protein pengikat untai tunggal</text></g><g data-tip=\"Memberi ujung awal bagi polimerase.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">primer RNA</text></g><g data-tip=\"Menambah nukleotida dari 5 ke 3.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">DNA polimerase</text></g><g data-tip=\"Menyambung potongan.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ligase</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ligase</text></svg>", "tab": "Penyambung", "nada": "good", "butir": ["Ligase membentuk ikatan fosfodiester terakhir."]}]}
```

**DNA polimerase** punya dua keterbatasan. Pertama, ia tidak bisa memulai rantai dari nol, sehingga perlu **primer** pendek berupa RNA. Kedua, ia hanya menambah nukleotida ke ujung 3, jadi rantai baru selalu tumbuh dari 5 ke 3. Karena dua untai cetakan berlawanan arah, satu untai baru dibuat bersambung mengikuti garpu, disebut **untai pemimpin**, sedangkan yang lain dibuat sepotong-sepotong menjauhi garpu, disebut **untai tertinggal**. Potongannya dinamai **fragmen Okazaki**. Primer RNA kemudian dibuang, celahnya diisi DNA, dan **DNA ligase** menyambungnya.

```visual
{"id": "untai", "jenis": "banding", "judul": "Untai pemimpin dan untai tertinggal", "baris": ["Cara dibuat", "Primer"], "panel": [{"judul": "Pemimpin", "nilai": ["bersambung", "cukup satu"], "nada": "good"}, {"judul": "Tertinggal", "nilai": ["potongan Okazaki", "berulang-ulang"], "nada": "warn"}]}
```

Replikasi sangat teliti. Polimerase memeriksa ulang basa yang baru dipasang dan memotong yang salah, disebut **proofreading**. Sesudahnya masih ada perbaikan salah pasang. Obat antivirus seperti zidovudin memanfaatkan kebutuhan akan ujung 3: ia analog nukleotida tanpa gugus hidroksil di posisi itu, sehingga rantai berhenti memanjang.

Ujung kromosom disebut **telomer**. Pada sebagian besar sel tubuh telomer memendek sedikit setiap pembelahan, sehingga jumlah pembelahan terbatas. Sel germinal, sebagian sel punca, dan banyak sel kanker memiliki enzim **telomerase** yang memanjangkannya kembali.

Bayangkan skala pekerjaannya. Satu sel harus menyalin miliaran pasang basa dalam beberapa jam. Kesalahan sekecil satu per sejuta saja sudah berarti ribuan perubahan baru tiap pembelahan. Karena itu ketelitian dibangun bertingkat: pemilihan basa yang tepat oleh polimerase, pemeriksaan ulang saat itu juga, lalu perbaikan sesudahnya. Laju akhirnya turun menjadi sekitar satu kesalahan per satu sampai sepuluh miliar basa.

## Mutasi dan perbaikan DNA

**Mutasi** adalah perubahan urutan basa yang menetap. Penyebabnya kesalahan salin yang lolos, atau kerusakan akibat radiasi, sinar ultraviolet, zat kimia, dan oksidasi. Pada mutasi titik satu basa diganti. Bila artinya tetap, disebut mutasi diam. Bila satu asam amino berubah, disebut **missense**. Bila kodon berubah menjadi kodon henti, disebut **nonsense**. Penambahan atau kehilangan basa yang bukan kelipatan tiga menggeser bingkai baca sehingga semua asam amino sesudahnya berubah, disebut **frameshift**.

```visual
{"id": "mutasi", "jenis": "banding", "judul": "Jenis mutasi titik dan pergeseran", "baris": ["Yang berubah", "Akibat pada protein"], "panel": [{"judul": "Diam", "nilai": ["satu basa", "asam amino sama"], "nada": "good"}, {"judul": "Missense", "nilai": ["satu basa", "asam amino lain"], "nada": "warn"}, {"judul": "Nonsense", "nilai": ["satu basa", "berhenti dini"], "nada": "bad"}, {"judul": "Geser bingkai", "nilai": ["sisipan atau hilang", "urutan sesudahnya kacau"], "nada": "bad"}]}
```

Sel tidak membiarkan kerusakan begitu saja. Pola umumnya sama: temukan bagian rusak, potong, isi dengan memakai untai pasangannya sebagai contoh, lalu sambung.

```visual
{"id": "perbaikan", "jenis": "tahap", "judul": "Perbaikan DNA pada umumnya", "tahap": [{"label": "1", "judul": "Temukan", "nada": "info", "butir": ["basa rusak atau salah pasang"]}, {"label": "2", "judul": "Buang", "nada": "warn", "butir": ["nuklease memotong"]}, {"label": "3", "judul": "Isi", "nada": "good", "butir": ["polimerase memakai untai utuh"]}, {"label": "4", "judul": "Sambung", "nada": "info", "butir": ["ligase"]}]}
```

```visual
{"id": "jenis_perbaikan", "jenis": "zona", "judul": "Tiga cara perbaikan", "zona": [{"t": "Eksisi basa", "sub": "satu basa rusak", "nada": "info", "butir": ["glikosilase"]}, {"t": "Eksisi nukleotida", "sub": "potongan rusak", "nada": "warn", "butir": ["misalnya akibat UV"]}, {"t": "Salah pasang", "sub": "kesalahan salin", "nada": "good", "butir": ["untai baru diperbaiki"]}]}
```

Orang dengan cacat perbaikan eksisi nukleotida, misalnya xeroderma pigmentosum, sangat peka terhadap sinar matahari dan mudah terkena kanker kulit serta bibir. Contoh pasien: foto rontgen gigi memakai radiasi pengion. Dosisnya kecil, tetapi prinsip kehati-hatian tetap berlaku: foto dibuat bila ada alasan klinis, memakai pengaturan serendah mungkin yang masih terbaca, dengan kolimasi yang baik.

Letak mutasi menentukan siapa yang terdampak. Mutasi pada sel germinal masuk ke gamet dan bisa diwariskan, lalu ada di seluruh sel anak. Mutasi somatik hanya ada pada keturunan sel tempat ia muncul, seperti pada kanker mulut akibat paparan menahun. Besar akibatnya pun bergantung pada tempat. Penggantian asam amino di bagian yang tidak penting mungkin tidak terasa, sedangkan penggantian satu asam amino di tempat lipatan kunci bisa merusak seluruh protein. Pada kolagen, penggantian satu glisin saja sudah cukup mengganggu pembentukan heliks tiganya.

Sel juga punya pilihan bila kerusakan tidak dapat diperbaiki: menahan siklus atau menjalani apoptosis, seperti dibahas pada bab siklus sel. Kegagalan sistem perbaikan sekaligus kegagalan pengawasan itulah yang membuat mutasi menumpuk.

## Transkripsi dan pemrosesan RNA

**Transkripsi** menyalin satu gen menjadi RNA. Enzimnya **RNA polimerase**, yang tidak memerlukan primer. Ia membaca untai cetakan dari 3 ke 5 dan membuat RNA dari 5 ke 3. Titik mulainya ditentukan oleh **promotor**, antara lain urutan **TATA box**, tempat faktor transkripsi berkumpul. Urutan **enhancer** yang bisa berada jauh dari gen menaikkan laju transkripsi, sedangkan **silencer** menurunkannya.

```visual
{"id": "polimerase", "jenis": "banding", "judul": "RNA polimerase eukariot", "baris": ["Hasil"], "panel": [{"judul": "Polimerase I", "nilai": ["rRNA besar"], "nada": "info"}, {"judul": "Polimerase II", "nilai": ["mRNA"], "nada": "good"}, {"judul": "Polimerase III", "nilai": ["tRNA dan 5S"], "nada": "warn"}]}
```

Pada eukariot, hasil awal mRNA belum siap pakai. Ujung 5 diberi **tudung** berupa guanin bermetil, ujung 3 diberi **ekor poli-A**, dan bagian yang tidak diperlukan, **intron**, dibuang lalu **ekson** disambung. Proses terakhir disebut **splicing**, dikerjakan kompleks RNA kecil dan protein. Intron umumnya diawali GU dan diakhiri AG.

```visual
{"id": "transkripsi", "jenis": "alur", "judul": "Membuat mRNA di inti", "langkah": [{"t": "Faktor transkripsi", "d": "menempel di promotor", "nada": "info"}, {"t": "RNA polimerase II", "d": "menyalin untai cetakan", "nada": "warn"}, {"t": "Transkrip awal", "d": "berisi ekson dan intron", "nada": "warn"}, {"t": "Diproses", "d": "tudung, ekor, splicing", "nada": "good"}, {"t": "Keluar inti", "d": "lewat pori", "nada": "good"}]}
```

```visual
{"id": "olah", "jenis": "hierarki", "judul": "Pemrosesan pra-mRNA", "akar": {"t": "mRNA", "d": "matang", "anak": [{"t": "Ujung 5", "d": "awal", "anak": [{"t": "Tudung metil GTP"}]}, {"t": "Tengah", "d": "splicing", "anak": [{"t": "Intron dibuang"}, {"t": "Ekson disambung"}]}, {"t": "Ujung 3", "d": "akhir", "anak": [{"t": "Ekor poli-A"}]}]}}
```

Dengan memilih ekson yang berbeda, satu gen dapat menghasilkan lebih dari satu protein. Sebaliknya, mutasi di tempat splicing bisa merusak protein walaupun ekson lainnya utuh, seperti pada sebagian talasemia beta. Racun jamur alfa-amanitin menghambat RNA polimerase II sehingga pembuatan mRNA berhenti. Antibiotik rifampisin menghambat RNA polimerase bakteri dan dipakai pada tuberkulosis; ia mewarnai air liur dan urine menjadi jingga, sehingga pasien perlu diberi tahu.

Contoh pasien: seorang perempuan yang sedang menjalani pengobatan tuberkulosis dengan rifampisin mengira gusinya berdarah karena air liurnya berwarna jingga kemerahan. Setelah diperiksa, tidak ada perdarahan. Menjelaskan bahwa warna itu berasal dari obat akan mencegah pasien menghentikan pengobatan atas kemauan sendiri, yang berisiko menimbulkan kuman kebal. Kasus ini juga mengingatkan bahwa daftar obat perlu ditanyakan sebelum menafsirkan temuan di mulut.

## Translasi

**Translasi** berlangsung di ribosom. mRNA dibaca tiga basa sekaligus. Tiap triplet, disebut **kodon**, berarti satu asam amino atau tanda berhenti. Kodon awal **AUG** membawa metionin dan sekaligus menetapkan bingkai baca. Kodon henti adalah UAA, UAG, dan UGA.

```visual
{"id": "kode", "jenis": "banding", "judul": "Sifat kode genetik", "baris": ["Artinya"], "panel": [{"judul": "Triplet", "nilai": ["tiga basa satu kodon"], "nada": "info"}, {"judul": "Degenerat", "nilai": ["satu asam amino, banyak kodon"], "nada": "warn"}, {"judul": "Tanpa tumpang tindih", "nilai": ["tiap basa dibaca sekali"], "nada": "info"}, {"judul": "Hampir universal", "nilai": ["sama di hampir semua makhluk"], "nada": "good"}]}
```

Penerjemahnya adalah **tRNA**. Satu ujungnya membawa asam amino, dan di lengkung lain terdapat **antikodon** yang berpasangan dengan kodon mRNA. Ketepatan dijamin lebih dulu oleh enzim **aminoasil-tRNA sintetase** yang memasangkan asam amino dengan tRNA yang benar, memakai ATP.

Ribosom eukariot tersusun dari subunit 40S dan 60S menjadi 80S, sedangkan ribosom bakteri dari 30S dan 50S menjadi 70S. Di dalamnya tRNA masuk di **situs A**, ikatan peptida dibentuk oleh **rRNA** yang bertindak sebagai enzim, lalu ribosom bergeser sehingga rantai berpindah ke **situs P**. Siklus berulang sampai kodon henti masuk, faktor pelepas datang, dan protein dibebaskan. Banyak ribosom dapat membaca satu mRNA bersamaan.

```visual
{"id": "translasi", "jenis": "alur", "judul": "Siklus di ribosom", "langkah": [{"t": "Inisiasi", "d": "AUG membawa metionin", "nada": "info"}, {"t": "tRNA masuk situs A", "d": "antikodon cocok", "nada": "warn"}, {"t": "Ikatan peptida", "d": "dibentuk rRNA", "nada": "warn"}, {"t": "Translokasi", "d": "geser ke situs P", "nada": "good"}, {"t": "Kodon stop", "d": "protein dilepas", "nada": "bad"}]}
```

Setelah jadi, protein sering diubah lagi: diberi gugus gula atau fosfat, dipotong, atau dihidroksilasi. Protein yang akan dikeluarkan sel, misalnya kolagen dan protein matriks email, membawa urutan sinyal yang mengarahkan ribosom ke retikulum endoplasma kasar.

Kode yang degenerat memberi perlindungan. Banyak perubahan pada basa ketiga sebuah kodon tidak mengubah asam aminonya, sehingga sebagian mutasi titik tidak menimbulkan akibat. Sebaliknya, satu basa yang hilang di awal gen dapat menggagalkan seluruh protein karena bingkai baca bergeser sejak awal dan biasanya segera menemui kodon henti.

Perbedaan antara ribosom bakteri dan manusia adalah celah yang dimanfaatkan antibiotik: obat menempel pada 30S atau 50S tanpa banyak mengganggu 80S. Tetapi ribosom mitokondria manusia mirip ribosom bakteri, sehingga sebagian efek samping antibiotik tertentu berasal dari sana. Bakteri sendiri dapat kebal dengan mengubah tempat ikatan obat pada ribosomnya, memompa obat keluar, atau membuat enzim yang merusaknya. Gen kekebalan itu bisa berpindah antarbakteri lewat plasmid dan unsur yang dapat melompat, termasuk di dalam plak gigi. Karena itulah antibiotik diberikan hanya bila ada indikasi, bukan sebagai pengganti drainase atau perawatan sumber infeksi.

## Pengaturan gen dan teknik molekuler

Semua sel tubuh membawa gen yang hampir sama, tetapi ameloblas membuat protein email sedangkan fibroblas tidak. Bedanya terletak pada gen mana yang dinyalakan. Pengaturan terjadi pada kerapatan kromatin, faktor transkripsi, pemrosesan RNA, umur mRNA, sampai perubahan protein. Pada bakteri, contoh klasiknya **operon lac**: sekumpulan gen yang dinyalakan bersama hanya bila laktosa tersedia.

```visual
{"id": "atur", "jenis": "pohon", "judul": "Algoritma: operon lac", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Ada laktosa di sekitar bakteri?", "opsi": [{"t": "Tidak", "ke": "b"}, {"t": "Ada", "ke": "c"}]}, "b": {"hasil": "Gen dimatikan", "alasan": "Represor menempel operator sehingga RNA polimerase terhalang.", "nada": "bad"}, "c": {"tanya": "Glukosa masih tersedia?", "opsi": [{"t": "Masih", "ke": "d"}, {"t": "Habis", "ke": "e"}]}, "d": {"hasil": "Transkripsi rendah", "alasan": "Bakteri mendahulukan glukosa.", "nada": "warn"}, "e": {"hasil": "Gen dinyalakan penuh", "alasan": "Represor lepas dan kompleks cAMP-CAP membantu polimerase.", "nada": "good"}}}
```

**PCR** memperbanyak potongan DNA tertentu dari sampel yang sangat sedikit. Tiap siklus memanaskan DNA agar terpisah, menurunkan suhu agar primer menempel, lalu memanjangkannya dengan polimerase tahan panas. Jumlah salinan berlipat ganda tiap siklus.

```visual
{"id": "pcr", "jenis": "alur", "judul": "Satu siklus PCR", "langkah": [{"t": "Panaskan", "d": "untai terpisah", "nada": "bad"}, {"t": "Dinginkan", "d": "primer menempel", "nada": "info"}, {"t": "Perpanjang", "d": "polimerase tahan panas", "nada": "good"}, {"t": "Ulangi", "d": "jumlah berlipat dua", "nada": "warn"}]}
```

Teknik pemotongan dengan enzim restriksi, pemisahan dengan elektroforesis, hibridisasi dengan pelacak, dan pengurutan DNA melengkapi perangkat ini. Kloning gen ke dalam bakteri memungkinkan pembuatan protein manusia untuk obat.

## Penerapan di kedokteran gigi

Gigi dibentuk oleh sel yang mengeluarkan protein dalam jumlah besar. Mutasi pada gen protein email seperti **AMELX** dan **ENAM** menimbulkan **amelogenesis imperfekta**. Mutasi pada **DSPP**, gen protein dentin, menimbulkan **dentinogenesis imperfekta**. Gangguan kolagen tipe I pada osteogenesis imperfekta juga dapat mengenai dentin.

```visual
{"id": "gen_gigi", "jenis": "banding", "judul": "Gen dan jaringan gigi", "baris": ["Protein", "Bila bermutasi"], "panel": [{"judul": "AMELX, ENAM", "nilai": ["amelogenin, enamelin", "amelogenesis imperfekta"], "nada": "warn"}, {"judul": "DSPP", "nilai": ["protein dentin", "dentinogenesis imperfekta"], "nada": "bad"}, {"judul": "COL1A1", "nilai": ["kolagen tipe I", "tulang rapuh, dentin terganggu"], "nada": "bad"}]}
```

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus: gigi cokelat dan cepat aus", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Anak dengan semua gigi kecokelatan, cepat aus; ayahnya serupa. Apa yang dilakukan dulu?", "opsi": [{"t": "Anamnesis keluarga dan foto rontgen", "ke": "b"}, {"t": "Langsung putihkan gigi", "ke": "x"}]}, "x": {"hasil": "Keliru", "alasan": "Pemutihan tidak memperbaiki jaringan yang terbentuk salah.", "nada": "bad"}, "b": {"tanya": "Rontgen: mahkota bulat, ruang pulpa menyempit atau hilang. Kemungkinan?", "opsi": [{"t": "Kelainan dentin yang diwariskan", "ke": "c"}, {"t": "Karies rampan", "ke": "y"}]}, "y": {"hasil": "Kurang cocok", "alasan": "Karies tidak menyempitkan pulpa pada seluruh gigi sejak erupsi.", "nada": "bad"}, "c": {"hasil": "Lindungi mahkota sedini mungkin", "alasan": "Rencana jangka panjang, rujuk dokter gigi anak, konseling keluarga.", "nada": "good"}}}
```

Di laboratorium, PCR dipakai untuk mendeteksi kuman penyebab periodontitis yang sulit dibiakkan, virus seperti herpes dan papiloma, serta spesies jamur. Di bidang forensik, pulpa dan dentin terlindung di dalam gigi sehingga sering masih menyimpan DNA ketika jaringan lain rusak. Bila DNA inti terlalu sedikit, DNA mitokondria yang jumlah salinannya banyak dapat menelusuri garis ibu.

```visual
{"id": "antibiotik", "jenis": "banding", "judul": "Antibiotik dan ribosom bakteri", "baris": ["Subunit", "Yang diganggu"], "panel": [{"judul": "Tetrasiklin", "nilai": ["30S", "masuknya tRNA"], "nada": "info"}, {"judul": "Aminoglikosida", "nilai": ["30S", "perakitan yang benar"], "nada": "warn"}, {"judul": "Eritromisin", "nilai": ["50S", "translokasi"], "nada": "good"}, {"judul": "Klindamisin", "nilai": ["50S", "translokasi"], "nada": "good"}]}
```

> [!klinis] Kembali ke anak dengan gigi cokelat
> Gambaran dan riwayat ayahnya mengarah pada dentinogenesis imperfekta, yang diwariskan secara dominan, sehingga satu salinan gen rusak sudah cukup. Protein dentin yang salah membuat dentin lunak, email mudah terlepas, dan pulpa terisi jaringan keras. Yang penting adalah melindungi gigi sedini mungkin dengan mahkota, memantau, dan menjelaskan peluang pewarisan kepada keluarga.

> [!warning] Jangan tertukar
> Replikasi menyalin seluruh DNA satu kali per siklus sel. Transkripsi menyalin satu gen berkali-kali sesuai kebutuhan. Translasi tidak menyalin, melainkan menerjemahkan bahasa basa ke bahasa asam amino.

> [!tip] Cara mengingat
> Purin adalah A dan G. Dalam DNA, A berpasangan dengan T; dalam RNA, A berpasangan dengan U. G selalu dengan C.

Menghubungkan gen dengan gigi juga membantu menerangkan waktu kejadian. Email terbentuk sekali saja dan ameloblas hilang setelah erupsi, sehingga gangguan selama pembentukannya meninggalkan jejak permanen. Dentin masih bisa ditambah sepanjang hidup oleh odontoblas. Sebab gangguan tidak selalu genetik: demam tinggi, kekurangan gizi, trauma gigi susu, atau fluor berlebih saat pembentukan juga mengubah email. Bedanya, sebab lingkungan biasanya hanya mengenai gigi yang sedang dibentuk pada waktu itu, sedangkan sebab genetik mengenai hampir semua gigi pada kedua geligi.

Contoh pasien: remaja dengan garis putih dan cekungan hanya pada gigi seri dan molar pertama tetap, sementara gigi lain normal. Pola yang mengikuti waktu pembentukan seperti ini lebih mengarah pada gangguan lingkungan pada tahun pertama kehidupan daripada kelainan gen.

## Sudut Dokter Gigi

Ada tiga hal yang langsung terpakai. Pertama, pada kelainan warna atau bentuk yang mengenai hampir semua gigi, tanyakan keluarga dan pikirkan sebab genetik sebelum menyalahkan kebersihan. Kedua, ketika meresepkan antibiotik, ketahui sasaran molekulnya: itu menjelaskan mengapa obat tertentu tidak perlu digabung dan mengapa bakteri bisa kebal. Ketiga, catatan gigi yang lengkap dan rapi adalah bahan identifikasi yang berharga, di samping DNA yang tersimpan di dalam gigi.

```visual
{"id": "pasangan", "jenis": "pasangan", "judul": "Pasangkan enzim dan tugasnya", "pasangan": [{"a": "Helikase", "b": "membuka pilinan"}, {"a": "Ligase", "b": "menyambung potongan"}, {"a": "Primase", "b": "membuat primer RNA"}, {"a": "RNA polimerase II", "b": "membuat mRNA"}, {"a": "Aminoasil-tRNA sintetase", "b": "memasang asam amino pada tRNA"}, {"a": "Transkriptase balik", "b": "membuat DNA dari RNA"}]}
```

## Pola kasus high-yield {highyield}

- A dengan T (atau U), G dengan C; dua untai antiparalel.
- Nukleosom: DNA melilit delapan histon.
- Replikasi semikonservatif; polimerase perlu primer dan hanya menambah ke ujung 3.
- Untai tertinggal dibuat sebagai fragmen Okazaki lalu disambung ligase.
- Nonsense memunculkan kodon henti dini; frameshift menggeser bingkai.
- Pemrosesan mRNA: tudung 5, ekor poli-A, splicing intron.
- AUG kodon awal; UAA, UAG, UGA kodon henti.
- Tetrasiklin pada 30S; klindamisin dan eritromisin pada 50S.
- DSPP: dentinogenesis imperfekta; AMELX: amelogenesis imperfekta.

## Flashcard {kartu}

- [struktur dna dan kromatin] Basa apa saja yang tergolong purin? :: Adenin dan guanin
- [struktur dna dan kromatin] Basa apa yang berpasangan dengan guanin? :: Sitosin
- [struktur dna dan kromatin] Ikatan apa yang menyambung nukleotida dalam satu untai? :: Ikatan fosfodiester
- [struktur dna dan kromatin] Basa apa pada RNA yang menggantikan timin? :: Urasil
- [struktur dna dan kromatin] Protein apa yang dililit DNA membentuk nukleosom? :: Protein histon
- [struktur dna dan kromatin] Dari siapa DNA mitokondria diwariskan kepada anak? :: Dari ibu
- [replikasi dna] Enzim apa yang membuka pilinan heliks ganda? :: Helikase
- [replikasi dna] Apa yang dibutuhkan DNA polimerase untuk memulai rantai? :: Primer RNA
- [replikasi dna] Ke arah mana rantai DNA baru tumbuh? :: Dari 5 ke 3
- [replikasi dna] Apa nama potongan pendek pada untai tertinggal? :: Fragmen Okazaki
- [replikasi dna] Enzim apa yang menyambung fragmen DNA? :: DNA ligase
- [replikasi dna] Enzim apa yang memanjangkan ujung kromosom? :: Telomerase
- [mutasi dan perbaikan dna] Mutasi apa yang mengubah kodon menjadi kodon henti? :: Mutasi nonsense
- [mutasi dan perbaikan dna] Mutasi apa yang mengganti satu asam amino? :: Mutasi missense
- [mutasi dan perbaikan dna] Apa sebutan pergeseran bingkai baca akibat sisipan? :: Mutasi frameshift
- [mutasi dan perbaikan dna] Perbaikan apa yang cacat pada xeroderma pigmentosum? :: Eksisi nukleotida
- [mutasi dan perbaikan dna] Apa nama pemeriksaan ulang basa oleh polimerase? :: Proofreading
- [mutasi dan perbaikan dna] Perbaikan apa yang memakai glikosilase pada awalnya? :: Eksisi basa
- [transkripsi dan pemrosesan rna] Enzim apa yang membuat mRNA pada eukariot? :: RNA polimerase II
- [transkripsi dan pemrosesan rna] Bagian apa yang dibuang saat splicing? :: Intron
- [transkripsi dan pemrosesan rna] Apa yang ditambahkan pada ujung 3 mRNA? :: Ekor poli-A
- [transkripsi dan pemrosesan rna] Apa yang ditambahkan pada ujung 5 mRNA? :: Tudung guanin
- [transkripsi dan pemrosesan rna] Urutan promotor apa yang terkenal dekat awal gen? :: TATA box
- [transkripsi dan pemrosesan rna] Obat tuberkulosis mana yang menghambat RNA polimerase bakteri? :: Rifampisin
- [translasi] Kodon apa yang menjadi tanda awal translasi? :: Kodon AUG
- [translasi] Sebutkan tiga kodon yang menghentikan translasi. :: UAA, UAG, dan UGA
- [translasi] Apa nama urutan tiga basa pada tRNA? :: Antikodon
- [translasi] Komponen apa yang membentuk ikatan peptida di ribosom? :: rRNA ribosom
- [translasi] Berapa ukuran subunit ribosom pada bakteri? :: 30S dan 50S
- [translasi] Enzim apa yang memasang asam amino pada tRNA? :: Aminoasil-tRNA sintetase
- [pengaturan gen dan teknik] Teknik apa yang memperbanyak potongan DNA tertentu? :: Teknik PCR
- [pengaturan gen dan teknik] Sistem gen bakteri apa yang dinyalakan oleh laktosa? :: Operon lac
- [pengaturan gen dan teknik] Protein apa yang menempel operator dan menghalangi transkripsi? :: Represor
- [pengaturan gen dan teknik] Apa sebutan perubahan ekspresi tanpa mengubah urutan basa? :: Epigenetik
- [pengaturan gen dan teknik] Tahap PCR apa yang memisahkan kedua untai? :: Pemanasan atau denaturasi
- [pengaturan gen dan teknik] Enzim apa yang memotong DNA pada urutan khusus? :: Enzim restriksi
- [penerapan di kedokteran gigi] Mutasi gen DSPP menimbulkan kelainan apa? :: Dentinogenesis imperfekta
- [penerapan di kedokteran gigi] Gen AMELX mengode protein jaringan gigi yang mana? :: Protein email
- [penerapan di kedokteran gigi] Antibiotik klindamisin bekerja pada subunit ribosom mana? :: Subunit 50S
- [penerapan di kedokteran gigi] Antibiotik tetrasiklin bekerja pada subunit ribosom mana? :: Subunit 30S
- [penerapan di kedokteran gigi] Mengapa gigi berharga untuk identifikasi DNA forensik? :: Isinya terlindung jaringan keras
- [penerapan di kedokteran gigi] Pemeriksaan apa mendeteksi kuman periodontal yang sulit dibiakkan? :: Pemeriksaan PCR
