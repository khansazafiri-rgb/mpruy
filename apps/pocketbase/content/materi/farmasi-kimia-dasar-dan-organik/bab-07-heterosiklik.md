<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan apa itu senyawa heterosiklik dan syarat aromatik.
- Membedakan cincin lima dan sifat basanya.
- Mengenali cincin enam dan basa nukleat.
- Mengenali sistem cincin gabungan.
- Menghubungkan inti heterosiklik dengan obat.

## Kasus pembuka

Seorang pasien sedang memakai antijamur golongan azol dan mendapat obat tidur yang dimetabolisme hati. Ia mengeluh sangat mengantuk sampai siang. Apoteker melihat keduanya dan teringat bahwa antijamur ini memiliki cincin bernitrogen yang khas.

Mengapa satu cincin kecil bernitrogen dapat membuat obat lain menumpuk?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Heterosiklik", "d": "cincin beratom lain", "anak": [{"t": "Konsep", "d": "aromatik", "anak": [{"t": "Huckel"}]}, {"t": "Lima", "d": "pirol", "anak": [{"t": "Furan"}]}, {"t": "Enam", "d": "piridina", "anak": [{"t": "Pirimidin"}]}, {"t": "Gabung", "d": "indol", "anak": [{"t": "Purin"}]}, {"t": "Obat", "d": "inti aktif", "anak": [{"t": "Imidazol"}]}]}}
```

**Heterosiklik** adalah senyawa bercincin yang di dalamnya ada atom selain karbon, umumnya nitrogen, oksigen, atau belerang. Sebagian besar obat, vitamin, dan basa penyusun DNA mengandung inti seperti ini.

```visual
{"id": "hetero", "jenis": "pasangan", "judul": "Atom hetero umum", "pasangan": [{"a": "Nitrogen", "b": "piridina, pirol"}, {"a": "Oksigen", "b": "furan, pirana"}, {"a": "Belerang", "b": "tiofena, tiazol"}, {"a": "Dua nitrogen", "b": "imidazol, pirimidin"}, {"a": "Cincin gabung", "b": "indol, purin"}]}
```

Cara berpikirnya: tentukan ukuran cincin, atom hetero apa dan di mana, apakah cincinnya aromatik, dan apakah nitrogennya bisa menerima proton. Empat jawaban itu meramalkan sifatnya.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Cincin ini apa?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Berapa anggota?", "opsi": [{"t": "Lima", "ke": "b"}, {"t": "Enam", "ke": "c"}]}, "b": {"tanya": "Berapa N?", "opsi": [{"t": "Satu atau tanpa", "ke": "d"}, {"t": "Dua", "ke": "e"}]}, "d": {"hasil": "Pirol, furan, atau tiofena", "alasan": "Lihat N, O, S.", "nada": "info"}, "e": {"hasil": "Imidazol atau pirazol", "alasan": "Posisi N.", "nada": "warn"}, "c": {"tanya": "Berapa N?", "opsi": [{"t": "Satu", "ke": "f"}, {"t": "Dua", "ke": "g"}]}, "f": {"hasil": "Piridina/piperidin", "alasan": "Aromatik atau jenuh.", "nada": "good"}, "g": {"hasil": "Pirimidin/pirazin", "alasan": "Posisi 1,3 atau 1,4.", "nada": "warn"}}}
```

Atom hetero mengubah banyak hal sekaligus. Ia membawa pasangan elektron bebas, memiliki daya tarik elektron yang berbeda dari karbon, dan dapat menjadi penerima atau pemberi ikatan hidrogen. Satu pergantian atom karbon menjadi nitrogen dapat menaikkan kelarutan air, memberi tempat ikatan pada target, dan memperlambat penguraian oleh hati. Karena itu perancang obat sangat sering memakainya.

Penamaan cincin heterosiklik banyak memakai nama umum yang sudah lazim, sehingga menghafal beberapa nama inti lebih berguna daripada aturan sistematisnya. Selusin inti saja sudah mencakup sebagian besar obat yang akan ditemui.

Latihan yang disarankan: gambar tiap inti, tandai atom heteronya, hitung elektron pinya, lalu tentukan apakah ia basa. Setelah itu cari satu obat atau molekul tubuh yang memakainya.

Bab ini adalah penutup rangkaian kimia organik dasar, dan hampir semua gagasan sebelumnya muncul kembali: pasangan elektron bebas, resonansi, keasaman, stereokimia, serta reaksi oksidasi. Bila satu bagian terasa asing, kembali ke bab terkait akan menghemat waktu.

Mengapa begitu banyak molekul kehidupan memakai cincin beratom lain? Cincin memberi bentuk yang tetap, sehingga dapat dikenali dengan tepat. Atom hetero memberi titik pegangan berupa ikatan hidrogen dan muatan. Aromatisitas memberi kestabilan sekaligus permukaan datar yang dapat bertumpuk dengan molekul lain, seperti tumpukan basa di dalam heliks DNA. Tiga keuntungan itu hadir sekaligus dalam ukuran yang kecil.

Sifat datar dan bertumpuk juga menjelaskan mengapa beberapa zat beracun menyelip di antara pasangan basa DNA dan menimbulkan mutasi, serta mengapa sebagian obat kanker bekerja dengan cara yang mirip.

Istilah aromatik di sini tidak berhubungan dengan bau harum. Nama itu berasal dari sejarah, ketika beberapa senyawa berbau wangi ternyata punya struktur cincin serupa. Dalam kimia modern artinya adalah kestabilan khusus akibat elektron pi yang tersebar di seluruh cincin. Banyak senyawa aromatik tidak berbau sama sekali.

Satu cara melihat bab ini adalah sebagai katalog kecil bentuk yang berulang di alam. Sekali bentuk itu dikenali, obat baru yang namanya asing pun memberi petunjuk tentang sifatnya, karena inti yang sama cenderung membawa perilaku yang serupa, walaupun gugus di sekelilingnya tetap dapat mengubah hasil akhir.

Jangan cemas bila jumlah nama terasa banyak. Mulailah dari enam inti saja, yaitu pirol, imidazol, piridina, pirimidin, indol, dan purin. Setelah keenamnya akrab, inti lain tinggal dipahami sebagai variasi dengan satu atom yang diganti atau satu cincin yang ditambahkan.

## Konsep heterosiklik

```visual
{"id": "huckel", "jenis": "skema", "judul": "Syarat aromatik: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"terkonjugasi\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Cincin datar</text></g><g data-tip=\"4n+2\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Elektron pi</text></g><g data-tip=\"stabil\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Aromatik</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga syarat"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"terkonjugasi\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Cincin datar</text></g><g data-tip=\"4n+2\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Elektron pi</text></g><g data-tip=\"stabil\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Aromatik</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Orbital p sejajar"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"terkonjugasi\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Cincin datar</text></g><g data-tip=\"4n+2\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Elektron pi</text></g><g data-tip=\"stabil\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Aromatik</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["2, 6, 10, ..."]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"terkonjugasi\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Cincin datar</text></g><g data-tip=\"4n+2\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Elektron pi</text></g><g data-tip=\"stabil\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Aromatik</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Elektron tersebar"]}]}
```

Cincin disebut **aromatik** bila datar, tiap atomnya punya orbital p yang bisa bersambung, dan jumlah elektron pi mengikuti **aturan Huckel** 4n+2. Elektron yang tersebar membuat cincin jauh lebih stabil.

```visual
{"id": "kalk_huckel", "jenis": "kalkulator", "judul": "Aturan 4n+2", "input": [{"k": "n", "l": "Bilangan n", "v": 1, "u": ""}], "langkah": [], "hasil": {"l": "Jumlah elektron pi", "f": "4*n+2", "u": "", "catatan": "Benzena: n = 1."}, "contoh": [{"nama": "n = 2", "nilai": {"n": 2}}]}
```

Pada heterosiklik, pasangan elektron bebas atom hetero dapat ikut menyumbang elektron pi atau tetap di luar. Pilihan itu menentukan sifat basa dan reaktivitas.

```visual
{"id": "kemas", "jenis": "alur", "judul": "Nasib inti di tubuh", "langkah": [{"t": "Cincin miskin elektron", "d": "lebih tahan oksidasi", "nada": "good"}, {"t": "Cincin kaya elektron", "d": "mudah teroksidasi", "nada": "warn"}, {"t": "N basa", "d": "bisa dibuat garam", "nada": "info"}, {"t": "Metabolit reaktif", "d": "perlu diwaspadai", "nada": "bad"}]}
```

Tidak semua heterosiklik aromatik. Cincin jenuh seperti pirolidin, piperidin, dan tetrahidrofuran berperilaku seperti amina atau eter biasa. Membedakan bentuk aromatik dan jenuh penting karena sifat basanya sangat berbeda walaupun jenis atomnya sama.

Syarat datar sering terlupa. Cincin yang cukup elektron tetapi terpaksa berlipat tidak mendapat kestabilan aromatik, sedangkan cincin yang jumlah elektronnya empat n justru cenderung tidak stabil bila datar.

```visual
{"id": "kenali", "jenis": "pasangan", "judul": "Inti dan petunjuk", "pasangan": [{"a": "Imidazol", "b": "histidin"}, {"a": "Indol", "b": "triptofan"}, {"a": "Purin", "b": "kafein"}, {"a": "Pirimidin", "b": "urasil"}, {"a": "Kuinolin", "b": "klorokuin"}]}
```

Pasangan inti dan contoh ini berguna sebagai jangkar ingatan. Ketika bertemu struktur baru, cari dahulu apakah ada bagian yang mirip salah satu jangkar tersebut, lalu pinjam perkiraan sifatnya sambil tetap memeriksa gugus lain yang menempel.

Sebagai pemeriksaan, hitung elektron pi pada piridina: tiga ikatan rangkap memberi enam, dan pasangan bebas nitrogen tidak dihitung karena berada di bidang cincin. Pada pirol hanya ada dua ikatan rangkap, sehingga pasangan bebas harus ikut agar jumlahnya enam. Dua hitungan kecil ini menjelaskan perbedaan sifat basa yang besar.

Pirazol, isomer imidazol, menempatkan dua nitrogen bersebelahan dan dipakai pada beberapa antiradang. Tiazol, dengan belerang dan nitrogen, terdapat pada vitamin B1. Triazol, dengan tiga nitrogen, menjadi inti antijamur generasi lebih baru. Variasi kecil jumlah dan posisi atom hetero mengubah sifat basa, kelarutan, dan kecepatan metabolisme.

Saat sebuah cincin lima memuat dua atom hetero, tanyakan posisi keduanya. Bersebelahan atau terpisah satu karbon memberi nama berbeda dan sifat berbeda. Imidazol dengan nitrogen terpisah satu karbon jauh lebih basa daripada pirazol yang nitrogennya bersebelahan, karena muatan positif setelah menerima proton dapat disebar lebih baik pada imidazol.

Histidin menarik karena pKa cincin imidazolnya berada dekat pH sel. Sebagian molekulnya bermuatan dan sebagian netral pada waktu yang sama, sehingga enzim dapat memakainya untuk mengambil proton dari satu substrat lalu menyerahkannya ke tempat lain dalam hitungan sangat singkat.

Perlu pula dibedakan nitrogen mana yang dapat menerima proton dalam satu molekul besar. Obat sering punya beberapa nitrogen, tetapi hanya yang pasangan bebasnya tidak terpakai resonansi yang benar-benar basa. Menandai nitrogen itu memberi tahu muatan obat di lambung dan darah.

## Cincin lima

```visual
{"id": "lima", "jenis": "banding", "judul": "Cincin lima", "baris": ["Atom", "Sifat"], "panel": [{"judul": "Pirol", "nilai": ["N", "sangat lemah basa"], "nada": "info"}, {"judul": "Furan", "nilai": ["O", "reaktif, kurang stabil"], "nada": "warn"}, {"judul": "Tiofena", "nilai": ["S", "mirip benzena"], "nada": "good"}, {"judul": "Imidazol", "nilai": ["2 N", "basa, amfoter"], "nada": "bad"}]}
```

**Pirol**, **furan**, dan **tiofena** adalah cincin lima aromatik dengan satu atom hetero. Atom hetero menyumbang dua elektron sehingga total enam.

```visual
{"id": "elektron", "jenis": "alur", "judul": "Elektron pi pada pirol", "langkah": [{"t": "Dua ikatan rangkap: 4", "d": "", "nada": "info"}, {"t": "Pasangan bebas N: 2", "d": "ikut serta", "nada": "warn"}, {"t": "Total 6", "d": "aromatik", "nada": "good"}, {"t": "Terima proton: aromatik hilang", "d": "maka lemah basa", "nada": "bad"}]}
```

Cincin ini kaya elektron sehingga mudah diserang elektrofil, lebih reaktif daripada benzena. **Imidazol** punya dua nitrogen: satu seperti pirol dan satu seperti piridina, sehingga ia dapat melepas maupun menerima proton di sekitar pH tubuh. Sifat inilah yang membuat histidin penting di pusat aktif enzim.

Furan mudah teroksidasi oleh enzim hati menjadi zat reaktif yang dapat merusak sel, sehingga perancang obat berhati-hati dengan inti ini. Tiofena lebih stabil, tetapi pada sebagian obat juga bisa diaktifkan menjadi metabolit reaktif. Kehadiran inti tertentu tidak otomatis berbahaya; dosis dan jalur metabolisme ikut menentukan.

Proline, asam amino bercincin pirolidin, membuat rantai protein membelok, sebuah contoh bentuk cincin memengaruhi struktur molekul besar. Cincin pirol pada hem dan klorofil tersusun empat buah mengelilingi ion logam.

Furan dan tiofena juga menyumbang satu pasangan dari atom heteronya, sedangkan pasangan bebas yang lain tetap di luar. Oksigen menahan elektronnya lebih kuat daripada nitrogen, sehingga furan kurang stabil secara aromatik dan lebih mudah membuka cincin dalam suasana asam.

Morfolin adalah cincin jenuh enam anggota dengan oksigen dan nitrogen yang saling berseberangan. Ia sering dipakai untuk menambah kelarutan tanpa membuat molekul terlalu basa. Piperazin membawa dua nitrogen jenuh sehingga menawarkan dua tempat menerima proton dan banyak muncul pada obat saraf serta antibiotik golongan tertentu.

Karena miskin elektron, piridina lebih sulit mengalami substitusi elektrofilik tetapi lebih mudah diserang nukleofil, terutama di posisi dua dan empat. Perilaku ini kebalikan dari pirol dan penting dalam sintesis maupun dalam memperkirakan tempat enzim menyerang.

Urasil hanya terdapat pada RNA, sedangkan DNA memakai timin, yaitu urasil dengan tambahan gugus metil. Tambahan kecil itu membantu sel mengenali urasil yang muncul di DNA akibat kerusakan sitosin, lalu memperbaikinya sebelum menjadi mutasi tetap.

## Cincin enam

```visual
{"id": "enam", "jenis": "banding", "judul": "Cincin enam", "baris": ["Atom", "Contoh"], "panel": [{"judul": "Piridina", "nilai": ["1 N", "vitamin B6, niasin"], "nada": "info"}, {"judul": "Pirimidin", "nilai": ["2 N posisi 1,3", "sitosin, timin, urasil"], "nada": "warn"}, {"judul": "Pirazin", "nilai": ["2 N posisi 1,4", "pirazinamid"], "nada": "good"}, {"judul": "Piperidin", "nilai": ["1 N, jenuh", "basa kuat"], "nada": "bad"}]}
```

```visual
{"id": "basa", "jenis": "skema", "judul": "Basa atau tidak: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"pasangan bebas luar\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Piridina N</text></g><g data-tip=\"basa\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Bisa terima H+</text></g><g data-tip=\"pasangan ikut aromatik\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pirol N</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Beda letak pasangan"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"pasangan bebas luar\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Piridina N</text></g><g data-tip=\"basa\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Bisa terima H+</text></g><g data-tip=\"pasangan ikut aromatik\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pirol N</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "good", "butir": ["Di bidang cincin"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"pasangan bebas luar\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Piridina N</text></g><g data-tip=\"basa\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Bisa terima H+</text></g><g data-tip=\"pasangan ikut aromatik\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pirol N</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Jadi kation"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"pasangan bebas luar\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Piridina N</text></g><g data-tip=\"basa\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Bisa terima H+</text></g><g data-tip=\"pasangan ikut aromatik\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pirol N</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "bad", "butir": ["Tak tersedia"]}]}
```

**Piridina** mirip benzena dengan satu CH diganti nitrogen. Pasangan bebas nitrogennya berada di luar sistem pi sehingga tetap bisa menerima proton. Cincinnya miskin elektron karena nitrogen menarik elektron, sehingga substitusi elektrofilik lebih sulit.

```visual
{"id": "pkb", "jenis": "tahap", "judul": "Kekuatan basa (kasar)", "tahap": [{"label": "1", "judul": "Piperidin", "nada": "good", "butir": ["jenuh, kuat"]}, {"label": "2", "judul": "Imidazol", "nada": "info", "butir": ["sedang, penting di pH tubuh"]}, {"label": "3", "judul": "Piridina", "nada": "warn", "butir": ["lemah"]}, {"label": "4", "judul": "Pirol", "nada": "bad", "butir": ["sangat lemah"]}]}
```

```visual
{"id": "kalk_pt", "jenis": "kalkulator", "judul": "Fraksi terion basa (perkiraan)", "input": [{"k": "p", "l": "pKa - pH (satuan penuh)", "v": 1, "u": ""}], "langkah": [], "hasil": {"l": "Perbandingan ion:netral", "f": "pow(10,p)", "u": ":1", "catatan": "Tiap satuan selisih, sepuluh kali."}, "contoh": [{"nama": "2 satuan", "nilai": {"p": 2}}]}
```

**Piperidin** adalah bentuk jenuhnya, tidak aromatik, dan jauh lebih basa. **Pirimidin** punya dua nitrogen dan menjadi inti sitosin, timin, serta urasil.

Nikotinamida pada molekul pembawa elektron memiliki cincin piridina bermuatan positif yang dapat menerima pasangan elektron saat reaksi redoks. Jadi inti heterosiklik tidak hanya menjadi rangka, melainkan pelaku kimia di metabolisme.

Obat antiradang tertentu, antihistamin, dan banyak obat saraf memakai piperidin atau piperazin karena nitrogennya mudah terion sehingga larut dan dapat berikatan ionik dengan reseptor.

Turunan piridina yang penting bagi tubuh adalah piridoksin atau vitamin B6, yang bentuk aktifnya membantu banyak reaksi asam amino. Obat isoniazid dapat mengganggu vitamin ini sehingga sering diberikan suplemen untuk mencegah kesemutan akibat gangguan saraf tepi.

Kafein, teofilin, dan teobromin adalah turunan xantin, anggota keluarga purin. Perbedaan jumlah dan letak gugus metil pada intinya mengubah kekuatan efek pada saraf dan paru. Teofilin dipakai pada penyakit saluran napas dengan rentang aman sempit sehingga kadarnya perlu dipantau.

Tubuh membentuk purin dan pirimidin dari bahan kecil, serta mendaur ulang basa bekas. Obat yang menghambat jalur ini dipakai untuk menekan sel yang membelah cepat. Karena itu pemantauan darah lengkap diperlukan selama pemakaiannya.

Gagal ginjal mengurangi pembuangan asam urat sehingga kadarnya naik, dan beberapa obat peluruh air juga menaikkannya. Riwayat obat karena itu ditanyakan pada penderita nyeri sendi mendadak sebelum menyimpulkan penyebab makanan saja.

Ikatan hidrogen antara pasangan basa adalah contoh sempurna bagaimana letak atom hetero menentukan pengenalan. Geser satu atom saja, dan pasangan yang seharusnya cocok tidak lagi terbentuk dengan rapi.

## Cincin gabungan

```visual
{"id": "gabung", "jenis": "pasangan", "judul": "Cincin gabungan", "pasangan": [{"a": "Indol", "b": "benzena + pirol"}, {"a": "Kuinolin", "b": "benzena + piridina"}, {"a": "Purin", "b": "pirimidin + imidazol"}, {"a": "Benzimidazol", "b": "benzena + imidazol"}, {"a": "Pteridin", "b": "dua cincin bernitrogen"}]}
```

Dua cincin yang berbagi satu sisi membentuk sistem gabungan. **Indol** adalah inti triptofan dan serotonin. **Purin** adalah inti adenin, guanin, kafein, dan asam urat.

```visual
{"id": "dna", "jenis": "banding", "judul": "Basa nukleat", "baris": ["Golongan", "Pasangan"], "panel": [{"judul": "Adenin", "nilai": ["purin", "timin/urasil"], "nada": "info"}, {"judul": "Guanin", "nilai": ["purin", "sitosin"], "nada": "warn"}, {"judul": "Sitosin", "nilai": ["pirimidin", "guanin"], "nada": "good"}, {"judul": "Timin", "nilai": ["pirimidin", "adenin"], "nada": "bad"}]}
```

```visual
{"id": "alami", "jenis": "pasangan", "judul": "Heterosiklik alami", "pasangan": [{"a": "Histidin", "b": "imidazol"}, {"a": "Triptofan", "b": "indol"}, {"a": "Serotonin", "b": "turunan triptofan"}, {"a": "Kafein", "b": "purin"}, {"a": "Hem", "b": "empat cincin pirol"}]}
```

Purin berpasangan dengan pirimidin lewat ikatan hidrogen, sehingga lebar pasangan basa tetap seragam di sepanjang heliks DNA. Kelebihan asam urat, hasil akhir pemecahan purin, dapat mengkristal di sendi dan menimbulkan gout.

Analog purin dan pirimidin dipakai sebagai obat antivirus dan antikanker: mereka meniru basa asli sehingga enzim salah memasukkannya, lalu penyalinan DNA atau RNA terhenti. Prinsip menyamar ini adalah contoh kemiripan bentuk dipakai untuk mengelabui sistem biologis.

Alopurinol meniru purin dan menghambat enzim yang membentuk asam urat, sehingga kadarnya turun. Dosis obat tertentu yang dipecah enzim yang sama perlu dikurangi jauh bila diberikan bersama.

```visual
{"id": "tiru", "jenis": "alur", "judul": "Obat penyamar basa", "langkah": [{"t": "Mirip purin atau pirimidin", "d": "", "nada": "info"}, {"t": "Enzim tertipu", "d": "", "nada": "warn"}, {"t": "Masuk rantai DNA/RNA", "d": "", "nada": "bad"}, {"t": "Penyalinan terhenti", "d": "virus atau sel kanker", "nada": "good"}]}
```

Karena sel yang memperbanyak diri paling banyak membutuhkan bahan penyusun DNA, obat penyamar cenderung mengenai sel kanker, virus, dan juga sel normal yang cepat membelah seperti sumsum tulang.

Antibiotik golongan fluorokuinolon memiliki inti kuinolon yang dapat mengikat ion logam. Akibatnya antasida yang mengandung magnesium atau aluminium serta suplemen besi dapat menurunkan penyerapannya secara nyata, sehingga diberi jarak waktu. Ini contoh struktur menentukan nasihat minum obat.

Penghambat pompa proton adalah contoh cantik: ia tidak aktif saat diminum, lalu di lingkungan sangat asam pada sel lambung berubah menjadi bentuk reaktif yang menempel pada pompa. Karena itu tabletnya disalut agar tidak rusak di lambung sebelum diserap di usus, dan sebaiknya diminum sebelum makan.

## Heterosiklik dalam obat

```visual
{"id": "obat", "jenis": "banding", "judul": "Inti heterosiklik pada obat", "baris": ["Contoh"], "panel": [{"judul": "Beta-laktam", "nilai": ["penisilin"], "nada": "bad"}, {"judul": "Imidazol", "nilai": ["ketokonazol"], "nada": "info"}, {"judul": "Piridina", "nilai": ["isoniazid"], "nada": "good"}, {"judul": "Kuinolin", "nilai": ["klorokuin"], "nada": "warn"}]}
```

Inti heterosiklik memberi bentuk, muatan, dan titik ikatan hidrogen yang dibutuhkan target. Cincin **beta-laktam** yang tegang membentuk ikatan kovalen dengan enzim pembuat dinding bakteri. Cincin **benzimidazol** ada pada penghambat pompa proton dan obat cacing.

```visual
{"id": "kalk_dosis", "jenis": "kalkulator", "judul": "Dosis per berat", "input": [{"k": "b", "l": "Berat badan", "v": 60, "u": "kg"}, {"k": "d", "l": "Dosis", "v": 5, "u": "mg/kg"}], "langkah": [], "hasil": {"l": "Total", "f": "b*d", "u": "mg/hari", "catatan": "Contoh isoniazid sekitar 5 mg/kg."}, "contoh": [{"nama": "anak 20 kg", "nilai": {"b": 20, "d": 10}}]}
```

> [!klinis] Azol dan enzim hati
> Nitrogen cincin azol dapat mengikat besi pada sitokrom P450 sehingga banyak obat lain terhambat pemecahannya.

> [!warning] Jangan asal campur
> Sebelum menambah antijamur azol, periksa daftar seluruh obat pasien.

Cincin yang mengikat logam juga dimanfaatkan sebaliknya, misalnya pada obat yang mengikat ion logam di enzim virus. Kemampuan nitrogen menyumbang pasangan elektron adalah dasar kedua kegunaan tersebut.

Menggabungkan beberapa inti dalam satu molekul menghasilkan bentuk yang rumit tetapi terarah. Satu bagian menempel pada kantong target, bagian lain mengatur kelarutan, dan bagian lain menentukan seberapa cepat tubuh menyingkirkannya.

```visual
{"id": "azol", "jenis": "alur", "judul": "Azol dan obat lain", "langkah": [{"t": "Nitrogen cincin azol", "d": "", "nada": "info"}, {"t": "Mengikat besi CYP", "d": "", "nada": "warn"}, {"t": "Obat lain lambat dipecah", "d": "", "nada": "bad"}, {"t": "Kadar naik, efek berlebih", "d": "", "nada": "bad"}]}
```

Besar pengaruhnya berbeda antaranggota azol. Sebagian menghambat sangat kuat, sebagian ringan, sehingga satu golongan tidak berarti satu risiko yang sama. Daftar interaksi resmi tiap obat tetap menjadi rujukan.

Selain menghambat, sebagian senyawa bercincin juga memacu pembentukan enzim sehingga obat lain lebih cepat habis, misalnya rifampisin. Memahami dua arah interaksi ini mencegah salah duga bahwa obat tidak bekerja karena pasien tidak patuh.

Keluarga pasien diberi tahu bahwa kantuk berlebihan pada orang lanjut usia meningkatkan risiko jatuh, sehingga perubahan obat tidak boleh ditunda sampai kontrol bulan depan.

Akhirnya kasus pembuka menunjukkan bahwa mengenal struktur bukan urusan ruang kuliah saja. Cincin kecil bernitrogen di satu obat dapat terasa oleh pasien sebagai kantuk seharian akibat obat lain, dan orang yang paham hubungannya bisa mencegah kejadian itu sejak resep ditulis.

Dengan pemahaman tersebut, percakapan antara apoteker dan dokter menjadi konkret: obat mana yang diganti, apa alternatifnya, dan bagaimana menilai apakah keluhan sudah hilang.

## Penerapan: kembali ke kantuk berkepanjangan

Azol menduduki enzim pemecah obat tidur, sehingga kadar obat tidur bertahan lebih lama. Pilihannya antara lain mengganti salah satu obat, menurunkan dosis, atau memantau ketat, sesuai keputusan dokter.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: antijamur", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Pasien memakai antijamur azol dan obat lain yang dimetabolisme hati. Risiko?", "opsi": [{"t": "Azol menghambat enzim, kadar obat lain bisa naik", "ke": "b"}, {"t": "Tak mungkin berinteraksi", "ke": "x1"}, {"t": "Azol menghancurkan obat lain di lambung", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Nitrogen azol mengikat besi enzim.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Bukan itu mekanismenya.", "nada": "bad"}, "b": {"tanya": "Langkah apoteker?", "opsi": [{"t": "Cek daftar interaksi, usul penyesuaian atau pantau", "ke": "c"}, {"t": "Hentikan semua obat sendiri", "ke": "x3"}]}, "x3": {"hasil": "Keliru", "alasan": "Perlu koordinasi dengan dokter.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Pantau efek dan kadar.", "nada": "good"}}}
```

Menanyakan sejak kapan kantuk muncul dan obat apa yang baru ditambahkan adalah langkah sederhana yang sering langsung menunjuk penyebabnya, sebelum pemeriksaan lain dilakukan.

Ia juga mencatat interaksi tersebut di rekam obat agar resep berikutnya tidak mengulang kombinasi yang sama tanpa pertimbangan.

Rencana pemantauan ditulis jelas: siapa yang menghubungi pasien, kapan ditanya lagi, dan tanda apa yang berarti harus datang segera.

## Sudut Dokter

Dokter menilai manfaat dan risiko interaksi sebelum meresepkan, terutama pada lansia dan pasien dengan banyak obat.

Ia juga bertanya mengenai obat bebas, jamu, dan suplemen, karena banyak di antaranya mengandung senyawa heterosiklik yang ikut memengaruhi enzim yang sama.

Semua ini dicatat singkat agar petugas jaga berikutnya memahami alasan perubahan obat tanpa harus menebak.

Dokter juga dapat meminta pemeriksaan fungsi hati, karena organ inilah yang memecah sebagian besar senyawa bercincin, dan hati yang sakit membuat kadar obat bertahan lebih lama walaupun tidak ada obat penghambat.

## Sudut Apoteker

Apoteker membaca struktur untuk meramalkan basa, garam, kelarutan, dan interaksi, serta memberi tahu pasien tanda efek berlebih yang harus dilaporkan.

## Pola kasus high-yield {highyield}

- Aromatik: datar, terkonjugasi, 4n+2.
- Pirol sangat lemah basa karena pasangan bebas dipakai.
- Piridina tetap basa.
- Imidazol: donor dan akseptor proton.
- Purin dan pirimidin adalah basa DNA.
- Azol: waspadai interaksi.

## Flashcard {kartu}

- [konsep heterosiklik] Apa arti senyawa heterosiklik itu? :: Cincin beratom lain
- [konsep heterosiklik] Apa atom hetero paling umum? :: Nitrogen oksigen belerang
- [konsep heterosiklik] Apa rumus aturan aromatik Huckel? :: Empat n tambah dua
- [konsep heterosiklik] Apa syarat bentuk cincin aromatik? :: Datar dan terkonjugasi
- [konsep heterosiklik] Apa jumlah pi pada benzena? :: Enam elektron pi
- [konsep heterosiklik] Apa sifat elektron aromatik itu? :: Tersebar (delokalisasi)
- [konsep heterosiklik] Apa efek aromatik pada kestabilan? :: Jauh lebih stabil
- [konsep heterosiklik] Apa nasib cincin miskin elektron? :: Lebih tahan oksidasi
- [cincin lima] Apa cincin lima beratom nitrogen? :: Pirol (satu N)
- [cincin lima] Apa cincin lima beratom oksigen? :: Furan (satu O)
- [cincin lima] Apa cincin lima beratom belerang? :: Tiofena (satu S)
- [cincin lima] Apa cincin lima dua nitrogen? :: Imidazol atau pirazol
- [cincin lima] Apa sifat basa cincin pirol? :: Sangat lemah (terpakai)
- [cincin lima] Apa asam amino berinti imidazol? :: Histidin (pusat enzim)
- [cincin lima] Apa reaktivitas cincin lima aromatik? :: Lebih reaktif benzena
- [cincin lima] Apa sifat imidazol pada pH? :: Amfoter (donor akseptor)
- [cincin enam] Apa benzena dengan satu nitrogen? :: Piridina (aromatik)
- [cincin enam] Apa bentuk jenuh piridina ini? :: Piperidin (basa kuat)
- [cincin enam] Apa cincin enam dua nitrogen? :: Pirimidin (posisi 1,3)
- [cincin enam] Apa basa nukleat cincin tunggal? :: Sitosin timin urasil
- [cincin enam] Apa obat TB berinti pirazin? :: Pirazinamid (antituberkulosis)
- [cincin enam] Apa sifat elektron cincin piridina? :: Miskin elektron (ditarik)
- [cincin enam] Apa vitamin berinti cincin piridina? :: Niasin dan B6
- [cincin enam] Apa letak pasangan bebas piridina? :: Di luar sistem
- [cincin gabungan] Apa gabungan benzena dan pirol? :: Indol (triptofan)
- [cincin gabungan] Apa gabungan benzena dan piridina? :: Kuinolin (klorokuin)
- [cincin gabungan] Apa gabungan pirimidin dan imidazol? :: Purin (adenin)
- [cincin gabungan] Apa basa nukleat cincin ganda? :: Adenin dan guanin
- [cincin gabungan] Apa hasil akhir pemecahan purin? :: Asam urat (gout)
- [cincin gabungan] Apa pasangan adenin dalam DNA? :: Timin (dua ikatan)
- [cincin gabungan] Apa pasangan guanin dalam DNA? :: Sitosin (tiga ikatan)
- [cincin gabungan] Apa stimulan berinti purin ini? :: Kafein (xantin)
- [heterosiklik dalam obat] Apa inti cincin antibiotik penisilin? :: Beta laktam (tegang)
- [heterosiklik dalam obat] Apa golongan antijamur beratom nitrogen? :: Azol (imidazol triazol)
- [heterosiklik dalam obat] Apa enzim yang dihambat azol? :: Sitokrom P450 hati
- [heterosiklik dalam obat] Apa obat TB berinti piridina? :: Isoniazid (antituberkulosis)
- [heterosiklik dalam obat] Apa inti penghambat pompa proton? :: Benzimidazol (omeprazol)
- [heterosiklik dalam obat] Apa obat malaria berinti kuinolin? :: Klorokuin (antimalaria)
- [heterosiklik dalam obat] Apa sasaran kerja antibiotik penisilin? :: Dinding sel bakteri
- [heterosiklik dalam obat] Apa langkah interaksi obat berbahaya? :: Periksa daftar obat
