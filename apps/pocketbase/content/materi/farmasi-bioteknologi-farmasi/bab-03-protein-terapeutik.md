<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan empat tingkat struktur protein dan gaya penjaganya.
- Menjelaskan pengaruh modifikasi pascatranslasi.
- Mengenali jalur kerusakan protein dan cara mencegahnya.
- Menjelaskan nasib protein dalam tubuh dan cara memperpanjang kerjanya.
- Mengenali contoh produk protein dan hal yang dipantau.

## Kasus pembuka

Seorang pasien gagal ginjal kronik rutin menyuntik eritropoietin di rumah. Tiga bulan terakhir hemoglobinnya tidak naik. Saat ditanya, ia mengaku vialnya sering disimpan di pintu kulkas, pernah tertinggal di mobil, dan ia mengocoknya kuat sebelum menyuntik agar tercampur.

Apa saja yang mungkin membuat terapi gagal, dan apa yang perlu diperbaiki?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Protein terapeutik", "d": "bentuk menentukan fungsi", "anak": [{"t": "Struktur", "d": "empat tingkat", "anak": [{"t": "Lipatan"}]}, {"t": "PTM", "d": "glikosilasi", "anak": [{"t": "PEG"}]}, {"t": "Stabilitas", "d": "fisik, kimia", "anak": [{"t": "Agregat"}]}, {"t": "Farmakokinetik", "d": "suntik", "anak": [{"t": "FcRn"}]}, {"t": "Produk", "d": "insulin", "anak": [{"t": "EPO"}]}]}}
```

Obat protein adalah molekul besar yang fungsinya bergantung pada bentuk. Berbeda dengan tablet biasa, protein dapat rusak oleh hal yang tampak sepele seperti guncangan atau beku, dan kerusakannya sering tidak terlihat mata.

Karena itu dalam bab ini alur berpikirnya: kenali **bentuknya**, pahami apa yang ditambahkan sel setelah dibuat, jaga kestabilannya, ketahui perjalanannya di tubuh, lalu kenali produk yang nyata dipakai.

Bandingkan dengan obat molekul kecil seperti parasetamol. Molekul itu kecil, bentuknya tunggal, dan tahan terhadap kondisi penyimpanan biasa. Protein terapeutik bisa berisi ratusan sampai lebih dari seribu asam amino, memiliki banyak cabang gula, dan bekerja hanya bila lipatannya tepat. Dua botol dengan nama sama dapat tampak serupa tetapi berbeda mutunya bila salah satunya pernah kepanasan.

Itu sebabnya tenaga kefarmasian memegang peran yang besar pada produk ini. Banyak kegagalan terapi bukan karena obatnya salah, tetapi karena perjalanan dari pabrik sampai ke jarum suntik pasien tidak dijaga. Pertanyaan tentang kulkas rumah, perjalanan jauh, dan cara menyuntik sering lebih berguna daripada menambah dosis.

Protein obat dapat berasal dari darah atau jaringan, tetapi kini banyak dibuat dengan teknik rekombinan pada sel produsen. Cara ini mengurangi risiko penularan penyakit dari bahan manusia atau hewan dan memungkinkan pasokan yang lebih konsisten.

Bab ini juga menjadi jembatan antara ilmu dasar dan praktik. Sifat kimia asam amino yang dipelajari di biokimia ternyata menentukan mengapa satu produk tahan sebulan di suhu kamar sementara produk lain harus selalu dingin, dan mengapa satu obat disuntik tiap hari sedangkan yang lain cukup sebulan sekali.

## Struktur protein

```visual
{"id": "struktur", "jenis": "pasangan", "judul": "Empat tingkat struktur", "pasangan": [{"a": "Primer", "b": "urutan asam amino"}, {"a": "Sekunder", "b": "heliks dan lembaran"}, {"a": "Tersier", "b": "lipatan tiga dimensi"}, {"a": "Kuartener", "b": "gabungan subunit"}, {"a": "Disulfida", "b": "jembatan sistein"}]}
```

Struktur **primer** adalah urutan asam amino yang disambung ikatan peptida. Urutan ini ditentukan gen. Struktur **sekunder** adalah pola lokal seperti heliks alfa dan lembaran beta yang dijaga ikatan hidrogen pada tulang punggung. Struktur **tersier** adalah lipatan keseluruhan satu rantai, dan struktur **kuartener** adalah susunan beberapa rantai.

Perubahan satu asam amino dapat mengubah sifat protein. Pada insulin analog, penggantian beberapa asam amino sengaja dibuat untuk mengatur kecepatan penyerapan tanpa menghilangkan kemampuan mengikat reseptor.

```visual
{"id": "ikatan", "jenis": "banding", "judul": "Gaya penjaga lipatan", "baris": ["Sifat"], "panel": [{"judul": "Ikatan hidrogen", "nilai": ["banyak, lemah satuan"], "nada": "info"}, {"judul": "Hidrofobik", "nilai": ["inti menjauhi air"], "nada": "good"}, {"judul": "Ionik", "nilai": ["peka pH dan garam"], "nada": "warn"}, {"judul": "Disulfida", "nilai": ["kovalen, kuat"], "nada": "good"}]}
```

Bagian yang tidak suka air cenderung bersembunyi di inti, sedangkan bagian yang suka air berada di permukaan. Bila lipatan terbuka, bagian tak suka air terpapar lalu saling menempel dengan molekul lain sehingga terbentuk gumpalan.

```visual
{"id": "lipat_s", "jenis": "skema", "judul": "Dari terlipat ke menggumpal: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"bentuk aktif\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Terlipat</text></g><g data-tip=\"kena panas\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Terbuka</text></g><g data-tip=\"tak aktif\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Menggumpal</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga keadaan"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"bentuk aktif\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Terlipat</text></g><g data-tip=\"kena panas\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Terbuka</text></g><g data-tip=\"tak aktif\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Menggumpal</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "good", "butir": ["Aktif"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"bentuk aktif\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Terlipat</text></g><g data-tip=\"kena panas\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Terbuka</text></g><g data-tip=\"tak aktif\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Menggumpal</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Lipatan terbuka"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"bentuk aktif\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Terlipat</text></g><g data-tip=\"kena panas\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Terbuka</text></g><g data-tip=\"tak aktif\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Menggumpal</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "bad", "butir": ["Gumpalan"]}]}
```

**Denaturasi** adalah hilangnya struktur tiga dimensi tanpa memutus urutan asam amino. Sebagian denaturasi dapat pulih, tetapi setelah menggumpal umumnya tidak dapat kembali.

Fungsi protein muncul karena permukaannya cocok dengan sasaran, mirip kunci dan anak kunci. Itu sebabnya kerusakan bentuk kecil pun dapat menurunkan khasiat, dan bentuk asing dapat dikenali sistem imun.

Urutan asam amino bertindak seperti resep yang mengarahkan lipatan. Pada sel hidup, protein pembantu membantu rantai baru melipat dengan benar dan mencegahnya menempel sembarangan. Ketika protein dibuat berlebihan pada bakteri, lipatan dapat gagal sehingga terbentuk badan inklusi, gumpalan di dalam sel yang harus dilarutkan lalu dilipat ulang secara hati-hati.

Struktur juga menentukan apa yang dapat diperiksa. Urutan diperiksa dengan pemetaan peptida dan spektrometri massa, bentuk diperiksa antara lain dengan sirkular dikroisme, gumpalan dengan kromatografi eksklusi ukuran, dan aktivitas dengan uji hayati. Tidak satu uji pun cukup sendirian.

Daerah tertentu pada protein membentuk tempat ikatan dengan reseptor atau antigen. Perubahan di daerah ini dapat menghapus khasiat, sedangkan perubahan jauh darinya kadang hanya memengaruhi kestabilan.

```visual
{"id": "uji", "jenis": "pasangan", "judul": "Uji mutu protein", "pasangan": [{"a": "Urutan", "b": "pemetaan peptida"}, {"a": "Bentuk", "b": "sirkular dikroisme"}, {"a": "Gumpalan", "b": "eksklusi ukuran"}, {"a": "Aktivitas", "b": "uji hayati"}, {"a": "Gula", "b": "analisis glikan"}]}
```

Muatan listrik juga penting. Pada pH di sekitar titik isoelektrik, muatan bersih protein mendekati nol sehingga molekul kurang saling menolak dan lebih mudah mengendap. Karena itu dapar formulasi biasanya dipilih menjauhi titik tersebut. Sifat ini sekaligus dimanfaatkan pada insulin kerja panjang tertentu, yang sengaja mengendap di bawah kulit lalu melarut perlahan.

## Modifikasi pascatranslasi

```visual
{"id": "ptm", "jenis": "pasangan", "judul": "Modifikasi dan pengaruhnya", "pasangan": [{"a": "Glikosilasi", "b": "waktu paruh dan pengenalan"}, {"a": "Disulfida", "b": "kestabilan bentuk"}, {"a": "Fosforilasi", "b": "pengaturan aktivitas"}, {"a": "Pemotongan", "b": "aktivasi prekursor"}, {"a": "PEG", "b": "memperpanjang di darah"}]}
```

Setelah rantai dirangkai, sel dapat memodifikasinya. **Glikosilasi**, penambahan gugus gula, memengaruhi lipatan, kelarutan, waktu paruh, dan cara sel imun mengenali protein. Pembentukan jembatan **disulfida** mengunci bentuk. Pemotongan bagian tertentu mengubah prekursor menjadi bentuk aktif, misalnya proinsulin menjadi insulin dan C-peptida.

```visual
{"id": "ptm_sel", "jenis": "banding", "judul": "Glikosilasi menurut sel produsen", "baris": ["Glikan"], "panel": [{"judul": "Bakteri", "nilai": ["umumnya tidak ada"], "nada": "info"}, {"judul": "Ragi", "nilai": ["kaya manosa"], "nada": "warn"}, {"judul": "Mamalia", "nilai": ["mirip manusia"], "nada": "good"}]}
```

Pilihan sel produsen menentukan pola gula. Bakteri umumnya tidak menambahkan gula seperti sel mamalia, sehingga cocok untuk protein yang tidak memerlukannya. Ragi menambahkan gula kaya manosa yang dapat mempercepat pembersihan dari darah. Sel mamalia paling mendekati manusia.

Perbedaan pola gula antarbets diawasi karena dapat mengubah aktivitas dan keamanan. Inilah alasan mutu obat biologi tidak cukup dinilai dari urutan asam amino saja.

**Pegilasi**, penempelan polietilen glikol, bukan modifikasi alami oleh sel, melainkan dilakukan saat pembuatan. Ukuran yang membesar memperlambat penyaringan ginjal dan menutupi sebagian tempat yang dikenali enzim serta imun, tetapi dapat sedikit menurunkan kekuatan ikatan.

Modifikasi juga berlangsung di dalam tubuh sesudah obat diberikan. Gugus gula tertentu dikenali reseptor hati sehingga protein diambil dan dipecah. Gula dengan asam sialat di ujung cenderung memperlambat pembersihan, sedangkan gula yang terbuka pada manosa atau galaktosa mempercepatnya. Itulah sebabnya ada eritropoietin dengan tambahan rantai gula agar suntikan dapat lebih jarang.

Pada antibodi, pola gula pada bagian Fc memengaruhi kemampuan memanggil sel imun. Perubahan kecil, seperti berkurangnya gula fukosa, dapat memperkuat efek pembunuhan sel sasaran. Sifat ini dimanfaatkan pada sebagian produk terapi kanker.

Pemantauan mutu glikan merupakan bagian dari uji pembanding produk biosimilar, karena pola gula tidak mungkin sama persis tetapi harus berada dalam rentang yang dapat diterima.

Selain itu, sebagian protein dibuat sebagai prekursor yang belum aktif. Enzim memotong bagian tertentu agar menjadi aktif pada waktu dan tempat yang tepat, sebagaimana pada beberapa faktor pembekuan. Mekanisme ini mencegah aktivitas yang tidak diinginkan.

Bila ragu apakah suatu sifat produk berasal dari urutan atau dari modifikasi, ingat bahwa urutan berasal dari gen, sedangkan sebagian besar modifikasi berasal dari sel dan kondisi pembuatan. Itu pula yang membuat proses produksi begitu diperhatikan.

## Kestabilan protein

```visual
{"id": "rusak", "jenis": "banding", "judul": "Dua jalur kerusakan", "baris": ["Contoh"], "panel": [{"judul": "Fisik", "nilai": ["agregasi, adsorpsi, denaturasi"], "nada": "warn"}, {"judul": "Kimia", "nilai": ["deamidasi, oksidasi, hidrolisis"], "nada": "bad"}]}
```

Kerusakan **fisik** meliputi denaturasi, agregasi, pengendapan, dan penempelan pada permukaan wadah. Kerusakan **kimia** meliputi deamidasi pada asparagin, oksidasi pada metionin, pemutusan peptida, dan pertukaran jembatan disulfida.

```visual
{"id": "pemicu", "jenis": "pasangan", "judul": "Pemicu dan pencegahannya", "pasangan": [{"a": "Panas", "b": "simpan dingin"}, {"a": "Beku ulang", "b": "jangan dibekukan"}, {"a": "Kocok keras", "b": "putar perlahan"}, {"a": "Cahaya", "b": "kemasan pelindung"}, {"a": "Permukaan kaca", "b": "tambah surfaktan"}]}
```

Panas mempercepat hampir semua reaksi. Pembekuan dapat merusak karena pembentukan es mengubah kadar garam dan pH serta menimbulkan antarmuka tempat protein menggumpal. Kocokan keras membentuk banyak permukaan udara dan cairan tempat protein terbuka.

Karena itu sebagian besar produk protein disimpan di lemari pendingin dua sampai delapan derajat, tidak dibekukan, dan tidak diletakkan di pintu kulkas yang suhunya sering berubah atau menempel dinding pembeku.

```visual
{"id": "tangani", "jenis": "alur", "judul": "Menangani produk protein", "langkah": [{"t": "Periksa tampilan dan tanggal", "d": "", "nada": "info"}, {"t": "Larutkan perlahan", "d": "", "nada": "good"}, {"t": "Jangan dikocok", "d": "", "nada": "warn"}, {"t": "Catat waktu pakai", "d": "", "nada": "info"}]}
```

Formulasi membantu kestabilan: dapar menjaga pH, gula seperti trehalosa atau sukrosa melindungi saat dikeringkan beku, surfaktan seperti polisorbat mengurangi penempelan dan agregasi, serta antioksidan bila perlu. Serbuk beku kering lebih stabil daripada larutan dan dilarutkan perlahan sebelum dipakai.

Gumpalan bukan hanya soal khasiat berkurang. Agregat dapat memicu pembentukan antibodi terhadap obat, yang kemudian menetralkan obat atau bahkan protein tubuh yang serupa.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Vial protein tampak keruh berserat. Langkah?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Apakah keruh memang ciri produk itu?", "opsi": [{"t": "Ya, suspensi resmi", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Gulingkan perlahan sampai rata", "alasan": "Contoh insulin NPH.", "nada": "good"}, "c": {"tanya": "Ada riwayat beku atau panas?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak tahu", "ke": "e"}]}, "d": {"hasil": "Jangan pakai, laporkan", "alasan": "Protein mungkin rusak.", "nada": "bad"}, "e": {"hasil": "Tetap jangan pakai, tanyakan pabrik", "alasan": "Keselamatan lebih dulu.", "nada": "warn"}}}
```

Perlu dibedakan antara produk yang memang berbentuk suspensi, seperti insulin NPH yang harus digulingkan sampai rata, dengan larutan jernih yang tidak boleh keruh.

Cahaya, terutama sinar ultraviolet, dapat merusak asam amino aromatik dan memicu oksidasi. Logam dalam jumlah renik dapat mempercepat reaksi tersebut. Perubahan pH yang jauh dari rentang stabil mempercepat deamidasi dan pemutusan.

Di bangsal, larutan protein yang sudah diencerkan punya batas waktu pakai yang jauh lebih pendek daripada vial utuh. Kantong infus dan selang dapat menyerap sebagian protein, terutama pada kadar sangat rendah, sehingga petunjuk pengenceran dan bahan selang perlu diikuti.

Tabung pneumatik di rumah sakit yang mengirim obat dengan kecepatan tinggi juga dapat mengguncang produk peka. Sebagian protein karena itu dikirim secara manual.

Bila rantai dingin terputus, jangan menebak sendiri apakah produk masih baik. Catat lama dan suhu paparan, pisahkan, lalu tanyakan pada produsen atau ikuti kebijakan tempat kerja. Tampilan jernih tidak membuktikan produk utuh.

Uji stabilitas dilakukan pada beberapa suhu selama waktu tertentu untuk menetapkan masa kedaluwarsa dan kondisi simpan. Uji dipercepat pada suhu tinggi memberi petunjuk awal, tetapi tidak dapat sepenuhnya menggantikan data waktu nyata karena jalur kerusakan protein dapat berubah pada suhu tinggi.

Kemasan ikut menentukan. Minyak silikon pada spuit terisi dan butiran halus dari karet penutup dapat memicu gumpalan pada sebagian formula, sehingga kecocokan wadah diuji selama pengembangan.

## Farmakokinetik protein

```visual
{"id": "rute", "jenis": "banding", "judul": "Rute pemberian", "baris": ["Catatan"], "panel": [{"judul": "Intravena", "nilai": ["cepat, langsung"], "nada": "info"}, {"judul": "Subkutan", "nilai": ["penyerapan lambat"], "nada": "good"}, {"judul": "Oral", "nilai": ["dicerna, sulit"], "nada": "bad"}]}
```

Protein umumnya tidak diberikan melalui mulut karena dicerna enzim lambung dan usus serta sulit menembus dinding usus. Suntikan **subkutan** memungkinkan pasien memakai sendiri, dengan penyerapan lambat dan sebagian melewati saluran limfe.

```visual
{"id": "serap_s", "jenis": "skema", "judul": "Perjalanan protein dari bawah kulit: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"subkutan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Suntikan</text></g><g data-tip=\"penyerapan lambat\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Limfe</text></g><g data-tip=\"beredar\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Darah</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga tahap"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"subkutan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Suntikan</text></g><g data-tip=\"penyerapan lambat\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Limfe</text></g><g data-tip=\"beredar\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Darah</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Depot"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"subkutan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Suntikan</text></g><g data-tip=\"penyerapan lambat\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Limfe</text></g><g data-tip=\"beredar\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Darah</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Lewat limfe"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"subkutan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Suntikan</text></g><g data-tip=\"penyerapan lambat\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Limfe</text></g><g data-tip=\"beredar\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Darah</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Sirkulasi"]}]}
```

Bioavailabilitas subkutan sering tidak seratus persen karena sebagian protein dipecah di tempat suntikan. Lokasi, pijatan, suhu, dan olahraga dapat mengubah kecepatan penyerapan, misalnya pada insulin.

Protein besar menyebar terutama di dalam pembuluh dan cairan antarsel, sehingga volume distribusinya kecil. Protein kecil dapat disaring ginjal, sedangkan protein besar dibersihkan dengan diambil sel lalu dipecah menjadi asam amino. Karena tidak terutama dimetabolisme enzim CYP, interaksi obat jenis klasik lebih jarang.

```visual
{"id": "eliminasi", "jenis": "alur", "judul": "Nasib protein", "langkah": [{"t": "Diikat target", "d": "", "nada": "info"}, {"t": "Diambil sel", "d": "", "nada": "info"}, {"t": "Dicerna jadi asam amino", "d": "", "nada": "warn"}, {"t": "Dipakai ulang", "d": "", "nada": "good"}]}
```

Sebagian protein dibersihkan setelah terikat pada targetnya, sehingga pada dosis rendah pembersihannya lebih cepat dibanding dosis tinggi. Pola ini disebut disposisi yang diperantarai target dan menyebabkan farmakokinetik tidak linear.

```visual
{"id": "perpanjang", "jenis": "pasangan", "judul": "Cara memperpanjang kerja", "pasangan": [{"a": "PEG", "b": "memperbesar ukuran"}, {"a": "Fusi Fc", "b": "daur ulang FcRn"}, {"a": "Ikat albumin", "b": "menumpang protein darah"}, {"a": "Tambah glikan", "b": "lambat dibersihkan"}, {"a": "Ubah asam amino", "b": "absorpsi diatur"}]}
```

Reseptor **FcRn** menyelamatkan antibodi IgG dan albumin dari pemecahan lalu mengembalikannya ke darah, sehingga waktu paruhnya sekitar tiga minggu. Menggabungkan protein obat dengan bagian Fc atau albumin memanfaatkan jalur ini agar suntikan lebih jarang.

```visual
{"id": "kalk_paruh", "jenis": "kalkulator", "judul": "Sisa obat setelah waktu paruh", "input": [{"k": "d", "l": "Dosis awal", "v": 100, "u": "mg"}, {"k": "n", "l": "Jumlah waktu paruh", "v": 2, "u": ""}], "langkah": [], "hasil": {"l": "Sisa", "f": "d/pow(2,n)", "u": "mg", "catatan": "Model sederhana."}, "contoh": [{"nama": "lain", "nilai": {"d": 200, "n": 3}}]}
```

Dosis protein sering dihitung menurut berat badan atau luas permukaan tubuh. Untuk antibodi, beban awal yang lebih besar kadang diperlukan agar kadar efektif cepat tercapai, lalu diikuti dosis pemeliharaan.

Respons imun terhadap obat dapat mempercepat pembersihan dan mengurangi efek. Risiko ini dipengaruhi oleh agregat, perbedaan dari protein manusia, rute pemberian, lama pengobatan, dan kondisi imun pasien. Pemberian obat penekan imun bersamaan kadang mengurangi pembentukan antibodi.

Fungsi ginjal memengaruhi protein kecil, misalnya insulin: pada gagal ginjal berat, insulin bertahan lebih lama sehingga risiko hipoglikemia naik. Karena itu kebutuhan dosis perlu dinilai ulang saat fungsi ginjal menurun.

Waktu paruh menentukan jadwal. Protein kecil tanpa perlindungan dapat hilang dalam hitungan menit sampai jam, sehingga perlu diberikan lewat infus atau berkali-kali. Antibodi bertahan berminggu-minggu sehingga cukup diberikan jarang, tetapi efek sampingnya pun dapat berlangsung lama setelah suntikan terakhir.

Keadaan tetap dicapai setelah beberapa waktu paruh. Untuk obat dengan waktu paruh tiga minggu, perlu beberapa bulan sampai kadar stabil, sehingga penilaian manfaat tidak boleh terlalu dini.

## Contoh produk

```visual
{"id": "produk", "jenis": "banding", "judul": "Contoh produk", "baris": ["Dipakai untuk"], "panel": [{"judul": "Insulin", "nilai": ["diabetes"], "nada": "good"}, {"judul": "Eritropoietin", "nilai": ["anemia ginjal"], "nada": "good"}, {"judul": "Filgrastim", "nilai": ["neutropenia"], "nada": "good"}, {"judul": "Alteplase", "nilai": ["sumbatan akut"], "nada": "warn"}]}
```

**Insulin** rekombinan dan analognya mengatur gula darah. Analog kerja cepat dipakai saat makan, dan kerja panjang menjadi dasar sepanjang hari. **Eritropoietin** merangsang pembentukan sel darah merah pada anemia penyakit ginjal, dengan syarat cadangan besi cukup, dan Hb tidak boleh dinaikkan berlebihan karena risiko tekanan darah tinggi dan pembekuan.

**Filgrastim** merangsang neutrofil pada pasien kemoterapi dan dapat menimbulkan nyeri tulang. **Alteplase** melarutkan bekuan pada sumbatan akut dan berisiko perdarahan sehingga diberikan sesuai protokol ketat. **Interferon** dan faktor pembekuan juga merupakan contoh penting.

```visual
{"id": "kalk_dosis", "jenis": "kalkulator", "judul": "Dosis per berat badan", "input": [{"k": "u", "l": "Dosis per kg", "v": 50, "u": "unit"}, {"k": "b", "l": "Berat", "v": 60, "u": "kg"}], "langkah": [], "hasil": {"l": "Total", "f": "u*b", "u": "unit", "catatan": "Sekali pemberian."}, "contoh": [{"nama": "lain", "nilai": {"u": 100, "b": 70}}]}
```

Satuan protein sering berupa unit aktivitas, bukan miligram, sehingga salah membaca satuan dapat berakibat fatal. Insulin harus diambil dengan spuit atau pena yang satuannya sesuai.

```visual
{"id": "kalk_volume", "jenis": "kalkulator", "judul": "Volume suntik", "input": [{"k": "d", "l": "Dosis", "v": 300, "u": "mcg"}, {"k": "k", "l": "Kadar", "v": 600, "u": "mcg per mL"}], "langkah": [], "hasil": {"l": "Volume", "f": "d/k", "u": "mL", "catatan": "Periksa satuan."}, "contoh": [{"nama": "lain", "nilai": {"d": 480, "k": 600}}]}
```

> [!klinis] Hb tak naik
> Sebelum menaikkan dosis eritropoietin, periksa penyimpanan, cara suntik, kepatuhan, besi, infeksi, dan perdarahan.

> [!warning] Satuan
> Jangan menyamakan unit insulin dengan mililiter.

Reaksi akibat pemberian protein dapat berupa nyeri di tempat suntikan, demam, atau reaksi alergi berat. Pasien yang menerima infus tertentu perlu dipantau pada pemberian pertama, dan fasilitas penanganan anafilaksis harus tersedia.

Penyuntikan berulang di tempat sama dapat menyebabkan penebalan lemak yang mengganggu penyerapan insulin, sehingga lokasi suntik perlu diputar secara teratur.

Alat suntik juga bagian dari terapi. Pena, spuit terisi, dan autoinjektor memudahkan, tetapi pasien perlu diperagakan cara memakainya dan diminta mengulang peragaan itu sampai benar. Jarum bekas dibuang dalam wadah tahan tusuk.

Biosimilar adalah produk yang terbukti sangat mirip dengan produk acuan dalam mutu, keamanan, dan khasiat. Penggantian antarproduk dilakukan sesuai kebijakan dan dicatat, agar bila muncul kejadian dapat diketahui produk mana yang dipakai.

## Penerapan: kembali ke eritropoietin

Pada kasus ini ada tiga masalah penyimpanan dan penanganan: suhu di pintu kulkas tidak stabil, vial pernah terpapar panas di mobil, dan pengocokan kuat memicu agregasi. Tindakan: ganti persediaan yang meragukan, simpan di rak tengah kulkas, bawa dengan tas pendingin, dan cukup putar perlahan bila perlu.

Jangan langsung menambah dosis. Periksa juga cadangan besi, infeksi atau radang, perdarahan, serta cara dan jadwal suntik. Bila Hb turun tajam tanpa sebab jelas, pikirkan antibodi terhadap obat dan rujuk.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: Hb tak naik", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Pasien gagal ginjal memakai eritropoietin tetapi Hb tidak naik. Langkah awal?", "opsi": [{"t": "Periksa penyimpanan, teknik, dan cadangan besi", "ke": "b"}, {"t": "Gandakan dosis terus", "ke": "x1"}]}, "x1": {"hasil": "Berbahaya", "alasan": "Hb berlebihan dan tekanan naik.", "nada": "bad"}, "b": {"tanya": "Semua baik tetapi Hb anjlok mendadak?", "opsi": [{"t": "Curigai antibodi dan rujuk", "ke": "c"}, {"t": "Abaikan", "ke": "x2"}]}, "x2": {"hasil": "Berbahaya", "alasan": "Anemia berat bisa terjadi.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Catat nomor bets dan laporkan.", "nada": "good"}}}
```

Buku catatan sederhana berisi tanggal suntik, dosis, nomor bets, hasil Hb, dan tekanan darah membantu melihat kapan masalah mulai dan apakah perbaikan penanganan berdampak. Evaluasi ulang biasanya dilakukan setelah beberapa minggu karena sel darah merah terbentuk perlahan.

Pada akhirnya, keberhasilan terapi protein bergantung pada rantai yang utuh dari pabrik, gudang, apotek, rumah pasien, sampai cara jarum dimasukkan. Satu mata rantai yang lemah saja sudah cukup untuk menggagalkan semua upaya yang sudah dilakukan sebelumnya.

## Sudut Dokter

Dokter menetapkan target Hb yang wajar, memantau tekanan darah, dan mencari penyebab tidak responsif sebelum meningkatkan dosis.

## Sudut Apoteker

Apoteker menjaga rantai dingin, mengajarkan cara menyimpan dan menyuntik, mencatat nama serta nomor bets, dan melaporkan kejadian tidak diinginkan.

Saat menjelaskan kepada pasien, gunakan bahasa sehari-hari: obat ini seperti telur, mudah berubah bila kena panas, beku, atau diguncang, dan tidak bisa dikembalikan seperti semula. Perumpamaan sederhana sering lebih diingat daripada daftar larangan.

## Pola kasus high-yield {highyield}

- Urutan asam amino: struktur primer.
- Kocok dan beku: agregasi.
- Agregat dapat memicu antibodi.
- FcRn memperpanjang waktu paruh.
- Oral tidak efektif untuk kebanyakan protein.
- Eritropoietin perlu besi cukup.

## Flashcard {kartu}

- [struktur protein] Apa arti struktur primer pada protein? :: Urutan asam amino
- [struktur protein] Apa contoh struktur sekunder protein? :: Heliks dan lembaran beta
- [struktur protein] Apa arti struktur tersier protein? :: Lipatan tiga dimensi rantai
- [struktur protein] Apa arti struktur kuartener protein? :: Susunan beberapa rantai
- [struktur protein] Apa ikatan kovalen pengunci bentuk? :: Jembatan disulfida
- [struktur protein] Apa arti denaturasi suatu protein? :: Hilang bentuk tiga dimensi
- [struktur protein] Apa letak bagian hidrofobik umumnya? :: Di inti protein
- [struktur protein] Apa akibat bagian hidrofobik terpapar? :: Molekul saling menggumpal
- [modifikasi pascatranslasi] Apa modifikasi penambahan gugus gula? :: Glikosilasi
- [modifikasi pascatranslasi] Apa prekursor yang dipotong jadi insulin? :: Proinsulin
- [modifikasi pascatranslasi] Apa pola gula ragi yang khas? :: Kaya manosa
- [modifikasi pascatranslasi] Apa sel dengan glikan mirip manusia? :: Sel mamalia
- [modifikasi pascatranslasi] Apa nama penempelan polietilen glikol? :: Pegilasi
- [modifikasi pascatranslasi] Apa efek pegilasi pada ginjal? :: Penyaringan melambat
- [modifikasi pascatranslasi] Apa fungsi C-peptida sebagai hasil? :: Penanda produksi insulin sendiri
- [modifikasi pascatranslasi] Apa pengaruh glikan pada waktu paruh? :: Dapat memperpanjang atau memendekkan
- [kestabilan protein] Apa contoh kerusakan fisik protein? :: Agregasi dan denaturasi
- [kestabilan protein] Apa contoh kerusakan kimia protein? :: Deamidasi dan oksidasi
- [kestabilan protein] Apa asam amino yang mudah teroksidasi? :: Metionin
- [kestabilan protein] Apa residu yang mudah deamidasi? :: Asparagin
- [kestabilan protein] Apa suhu simpan umum produk protein? :: Dua sampai delapan derajat
- [kestabilan protein] Apa fungsi surfaktan polisorbat dalam formula? :: Kurangi tempel dan gumpal
- [kestabilan protein] Apa gula pelindung saat liofilisasi? :: Trehalosa atau sukrosa
- [kestabilan protein] Apa risiko imun dari agregat? :: Terbentuk antibodi anti-obat
- [farmakokinetik protein] Apa alasan protein tak diminum? :: Dicerna dan sulit diserap
- [farmakokinetik protein] Apa jalur sebagian serapan subkutan? :: Saluran limfe
- [farmakokinetik protein] Apa reseptor penyelamat IgG dari degradasi? :: Reseptor FcRn neonatal
- [farmakokinetik protein] Apa waktu paruh IgG kira-kira? :: Sekitar tiga minggu
- [farmakokinetik protein] Apa jenis pembersihan lewat target? :: Disposisi diperantarai target
- [farmakokinetik protein] Apa pemecahan akhir protein dalam sel? :: Menjadi asam amino
- [farmakokinetik protein] Apa mengapa interaksi CYP jarang? :: Tidak dimetabolisme enzim CYP
- [farmakokinetik protein] Apa cara memperpanjang dengan protein darah? :: Fusi Fc atau albumin
- [contoh produk] Apa hormon rekombinan untuk diabetes? :: Insulin
- [contoh produk] Apa obat anemia penyakit ginjal? :: Eritropoietin
- [contoh produk] Apa syarat agar eritropoietin bekerja? :: Cadangan besi cukup
- [contoh produk] Apa obat yang merangsang neutrofil? :: Filgrastim
- [contoh produk] Apa efek nyeri khas filgrastim? :: Nyeri tulang
- [contoh produk] Apa risiko utama alteplase pada pasien? :: Perdarahan
- [contoh produk] Apa satuan dosis banyak protein? :: Unit aktivitas
- [contoh produk] Apa yang dicatat saat memberi obat? :: Nama produk dan bets
