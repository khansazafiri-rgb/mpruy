<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan mengapa sifat zat diperiksa sebelum formula dibuat.
- Membedakan kristal, polimorf, amorf, dan hidrat beserta akibatnya.
- Menghitung koefisien partisi dan derajat ionisasi.
- Menilai higroskopisitas dan aliran serbuk.
- Merancang uji kompatibilitas zat dengan eksipien.

## Kasus pembuka

Sebuah tim membuat tablet dari zat berkhasiat yang mempunyai gugus amina. Formulanya memakai laktosa sebagai pengisi karena murah dan mudah dikempa. Pada hari pertama tablet putih bersih dan lolos uji. Sebulan di lemari bersuhu tinggi dan lembap, warnanya menjadi kekuningan dan kadarnya turun. Alatnya tidak rusak dan penimbangannya benar. Lalu apa yang terlewat, dan pemeriksaan apa yang seharusnya dilakukan sebelum satu tablet pun dibuat?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Isi bab", "akar": {"t": "Preformulasi", "d": "kenali zat sebelum meramu", "anak": [{"t": "Wujud", "d": "apa bentuk padatnya", "anak": [{"t": "Organoleptis"}, {"t": "Polimorf"}, {"t": "Hidrat"}]}, {"t": "Larut", "d": "air dan lemak", "anak": [{"t": "Kelarutan"}, {"t": "Log P"}, {"t": "pKa"}]}, {"t": "Tahan", "d": "terhadap lingkungan", "anak": [{"t": "Higroskopis"}, {"t": "Eksipien"}]}]}}
```

**Preformulasi** adalah tahap mempelajari sifat fisik dan kimia zat aktif, sendiri maupun bersama eksipien, sebelum bentuk sediaan dan formulanya ditetapkan. Tujuannya sederhana: mengetahui lebih awal apa yang akan merepotkan. Masalah yang ditemukan pada beberapa miligram bahan di awal jauh lebih murah daripada masalah yang muncul setelah ribuan tablet dibuat.

```visual
{"id": "alur", "jenis": "alur", "judul": "Urutan kerja preformulasi", "langkah": [{"t": "Kenali zat", "d": "identitas dan rupa", "nada": "info"}, {"t": "Ukur sifat", "d": "larut, pKa, log P", "nada": "info"}, {"t": "Uji ketahanan", "d": "panas, lembap, cahaya", "nada": "warn"}, {"t": "Uji eksipien", "d": "campuran biner", "nada": "warn"}, {"t": "Pilih bentuk", "d": "sediaan dan formula awal", "nada": "good"}]}
```

Pertanyaan preformulasi selalu berujung pada tiga hal. Apakah zat bisa melarut di tempat ia harus diserap? Apakah ia tahan terhadap panas, air, cahaya, dan oksigen selama dibuat dan disimpan? Dan apakah ia bisa diolah dengan alat yang tersedia, misalnya mengalir lancar ke cetakan tablet? Setiap sifat yang dibahas di bab ini menjawab salah satu dari tiga pertanyaan itu.

Preformulasi juga menentukan arah kerja tim. Zat yang peka air tidak akan dirancang sebagai sirup siap minum, melainkan sebagai serbuk kering yang dilarutkan saat akan dipakai. Zat yang rusak oleh cahaya sejak awal disiapkan dengan kemasan gelap. Zat dengan dosis sangat kecil memerlukan strategi pencampuran khusus agar setiap tablet memuat jumlah yang sama, sedangkan zat berdosis besar menyisakan sedikit ruang bagi eksipien sehingga sifat alirnya sangat menentukan. Keputusan seperti ini lebih mudah dibuat bila datanya sudah ada di meja sebelum percobaan formula dimulai.

Jumlah bahan yang tersedia pada tahap awal biasanya sedikit dan mahal. Karena itu urutan pemeriksaan dipilih dengan cermat: yang tidak merusak sampel dan paling banyak memberi informasi didahulukan. Mikroskop dan difraksi dapat dilakukan pada jumlah kecil dan sampelnya bisa dipakai lagi, sedangkan uji ketahanan sengaja merusak bahan untuk mengetahui jalur penguraiannya.

## Rupa dan bentuk padat

Pemeriksaan paling awal adalah **organoleptis**: warna, bau, rasa, dan rupa. Kelihatannya sederhana, tetapi inilah patokan untuk mengenali perubahan di kemudian hari. Zat yang semula putih lalu menjadi cokelat, atau yang semula tidak berbau lalu berbau cuka, memberi petunjuk bahwa sesuatu terurai. Rasa yang sangat pahit sejak awal memberi tahu bahwa sediaan cair akan memerlukan penutup rasa.

```visual
{"id": "organo", "jenis": "banding", "judul": "Pemeriksaan awal", "baris": ["Dilihat", "Guna"], "panel": [{"judul": "Warna dan rupa", "nilai": ["putih, kristal, serbuk", "mendeteksi perubahan"], "nada": "info"}, {"judul": "Bau", "nilai": ["khas atau tidak", "tanda penguraian"], "nada": "warn"}, {"judul": "Rasa", "nilai": ["pahit, sepat", "perlu penutup rasa"], "nada": "good"}]}
```

Banyak zat dapat memadat dalam lebih dari satu susunan. **Polimorf** adalah bentuk kristal berbeda dari molekul yang sama. **Amorf** tidak mempunyai keteraturan jarak jauh. **Hidrat** memuat molekul air dalam kisi kristalnya, sedangkan **anhidrat** tidak.

```visual
{"id": "kisi", "jenis": "skema", "judul": "Susunan padatan", "panel": [{"judul": "Kristal", "svg": "<svg viewBox=\"0 0 360 238\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Susunan teratur, energi rendah.\"><ellipse cx=\"60\" cy=\"40\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Susunan teratur, energi rendah.\"><ellipse cx=\"120\" cy=\"40\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Susunan teratur, energi rendah.\"><ellipse cx=\"180\" cy=\"40\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Susunan teratur, energi rendah.\"><ellipse cx=\"240\" cy=\"40\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Susunan teratur, energi rendah.\"><ellipse cx=\"300\" cy=\"40\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Susunan teratur, energi rendah.\"><ellipse cx=\"60\" cy=\"84\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Susunan teratur, energi rendah.\"><ellipse cx=\"120\" cy=\"84\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Susunan teratur, energi rendah.\"><ellipse cx=\"180\" cy=\"84\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Susunan teratur, energi rendah.\"><ellipse cx=\"240\" cy=\"84\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Susunan teratur, energi rendah.\"><ellipse cx=\"300\" cy=\"84\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Susunan teratur, energi rendah.\"><ellipse cx=\"60\" cy=\"128\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Susunan teratur, energi rendah.\"><ellipse cx=\"120\" cy=\"128\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Susunan teratur, energi rendah.\"><ellipse cx=\"180\" cy=\"128\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Susunan teratur, energi rendah.\"><ellipse cx=\"240\" cy=\"128\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Susunan teratur, energi rendah.\"><ellipse cx=\"300\" cy=\"128\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Susunan teratur, energi rendah.\"><ellipse cx=\"60\" cy=\"172\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Susunan teratur, energi rendah.\"><ellipse cx=\"120\" cy=\"172\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Susunan teratur, energi rendah.\"><ellipse cx=\"180\" cy=\"172\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Susunan teratur, energi rendah.\"><ellipse cx=\"240\" cy=\"172\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Susunan teratur, energi rendah.\"><ellipse cx=\"300\" cy=\"172\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"226.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk molekulnya</text></svg>", "tab": "Kristal", "nada": "info", "butir": ["Bentuk stabil"]}, {"judul": "Polimorf", "svg": "<svg viewBox=\"0 0 360 238\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Molekul sama, susunan kisi berbeda.\"><ellipse cx=\"60\" cy=\"40\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Molekul sama, susunan kisi berbeda.\"><ellipse cx=\"120\" cy=\"40\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Molekul sama, susunan kisi berbeda.\"><ellipse cx=\"180\" cy=\"40\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Molekul sama, susunan kisi berbeda.\"><ellipse cx=\"240\" cy=\"40\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Molekul sama, susunan kisi berbeda.\"><ellipse cx=\"300\" cy=\"40\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Molekul sama, susunan kisi berbeda.\"><ellipse cx=\"88\" cy=\"84\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Molekul sama, susunan kisi berbeda.\"><ellipse cx=\"148\" cy=\"84\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Molekul sama, susunan kisi berbeda.\"><ellipse cx=\"208\" cy=\"84\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Molekul sama, susunan kisi berbeda.\"><ellipse cx=\"268\" cy=\"84\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Molekul sama, susunan kisi berbeda.\"><ellipse cx=\"328\" cy=\"84\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Molekul sama, susunan kisi berbeda.\"><ellipse cx=\"60\" cy=\"128\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Molekul sama, susunan kisi berbeda.\"><ellipse cx=\"120\" cy=\"128\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Molekul sama, susunan kisi berbeda.\"><ellipse cx=\"180\" cy=\"128\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Molekul sama, susunan kisi berbeda.\"><ellipse cx=\"240\" cy=\"128\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Molekul sama, susunan kisi berbeda.\"><ellipse cx=\"300\" cy=\"128\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Molekul sama, susunan kisi berbeda.\"><ellipse cx=\"88\" cy=\"172\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Molekul sama, susunan kisi berbeda.\"><ellipse cx=\"148\" cy=\"172\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Molekul sama, susunan kisi berbeda.\"><ellipse cx=\"208\" cy=\"172\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Molekul sama, susunan kisi berbeda.\"><ellipse cx=\"268\" cy=\"172\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Molekul sama, susunan kisi berbeda.\"><ellipse cx=\"328\" cy=\"172\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"226.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk molekulnya</text></svg>", "tab": "Polimorf", "nada": "good", "butir": ["Susunan lain"]}, {"judul": "Amorf", "svg": "<svg viewBox=\"0 0 360 238\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Tanpa keteraturan jarak jauh, energi tinggi.\"><ellipse cx=\"45\" cy=\"27\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tanpa keteraturan jarak jauh, energi tinggi.\"><ellipse cx=\"134\" cy=\"40\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tanpa keteraturan jarak jauh, energi tinggi.\"><ellipse cx=\"192\" cy=\"53\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tanpa keteraturan jarak jauh, energi tinggi.\"><ellipse cx=\"250\" cy=\"39\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tanpa keteraturan jarak jauh, energi tinggi.\"><ellipse cx=\"308\" cy=\"52\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tanpa keteraturan jarak jauh, energi tinggi.\"><ellipse cx=\"62\" cy=\"94\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tanpa keteraturan jarak jauh, energi tinggi.\"><ellipse cx=\"120\" cy=\"80\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tanpa keteraturan jarak jauh, energi tinggi.\"><ellipse cx=\"178\" cy=\"93\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tanpa keteraturan jarak jauh, energi tinggi.\"><ellipse cx=\"236\" cy=\"79\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tanpa keteraturan jarak jauh, energi tinggi.\"><ellipse cx=\"294\" cy=\"92\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tanpa keteraturan jarak jauh, energi tinggi.\"><ellipse cx=\"48\" cy=\"134\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tanpa keteraturan jarak jauh, energi tinggi.\"><ellipse cx=\"106\" cy=\"120\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tanpa keteraturan jarak jauh, energi tinggi.\"><ellipse cx=\"195\" cy=\"133\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tanpa keteraturan jarak jauh, energi tinggi.\"><ellipse cx=\"253\" cy=\"119\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tanpa keteraturan jarak jauh, energi tinggi.\"><ellipse cx=\"311\" cy=\"132\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tanpa keteraturan jarak jauh, energi tinggi.\"><ellipse cx=\"65\" cy=\"174\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tanpa keteraturan jarak jauh, energi tinggi.\"><ellipse cx=\"123\" cy=\"160\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tanpa keteraturan jarak jauh, energi tinggi.\"><ellipse cx=\"181\" cy=\"173\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tanpa keteraturan jarak jauh, energi tinggi.\"><ellipse cx=\"239\" cy=\"159\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tanpa keteraturan jarak jauh, energi tinggi.\"><ellipse cx=\"297\" cy=\"172\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"226.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk molekulnya</text></svg>", "tab": "Amorf", "nada": "warn", "butir": ["Tanpa keteraturan"]}]}
```

Perbedaan susunan mengubah energi. Bentuk yang energinya lebih tinggi lebih mudah dilepas molekulnya, sehingga lebih cepat dan lebih banyak melarut, tetapi juga cenderung berubah kembali ke bentuk yang lebih stabil. Bentuk kristal yang stabil kurang larut namun paling dapat diandalkan selama penyimpanan. Bentuk **metastabil** berada di antaranya.

```visual
{"id": "padat", "jenis": "banding", "judul": "Bentuk padat dan sifatnya", "baris": ["Kelarutan", "Kestabilan"], "panel": [{"judul": "Kristal stabil", "nilai": ["lebih rendah", "paling stabil"], "nada": "good"}, {"judul": "Metastabil", "nilai": ["lebih tinggi", "bisa berubah"], "nada": "warn"}, {"judul": "Amorf", "nilai": ["paling tinggi", "paling mudah berubah"], "nada": "bad"}, {"judul": "Hidrat", "nilai": ["sering lebih rendah dalam air", "tergantung lembap"], "nada": "info"}]}
```

Akibatnya nyata bagi pasien. Dua tablet dengan jumlah zat sama tetapi bentuk kristal berbeda dapat melarut dengan kecepatan berbeda, sehingga kadar dalam darah berbeda. Proses pembuatan sendiri bisa memicu perubahan: penggerusan kuat, pemanasan, granulasi basah, dan pengeringan dapat mengubah satu bentuk menjadi bentuk lain.

```visual
{"id": "kurva_larut", "jenis": "kurva", "judul": "Amorf lalu mengkristal", "kualitatif": true, "x": {"min": 0, "max": 8, "label": "Waktu"}, "y": {"min": 0, "max": 100, "label": "Kadar terlarut"}, "seri": [{"nama": "amorf", "nada": "warn", "titik": [[0, 0], [1, 85], [2, 90], [4, 60], [8, 42]]}, {"nama": "kristal stabil", "nada": "good", "titik": [[0, 0], [1, 22], [2, 32], [4, 39], [8, 40]]}]}
```

Kurva di atas bersifat gambaran. Bentuk amorf mula-mula memberi kadar tinggi, lalu sebagian mengendap sebagai kristal sehingga kadarnya turun mendekati kadar kristal stabil. Formulator yang ingin memanfaatkan bentuk amorf harus menahannya agar tidak mengkristal, misalnya dengan polimer dalam dispersi padat.

Bentuk padat dikenali dengan difraksi sinar-X serbuk, analisis termal seperti DSC, spektroskopi inframerah, dan mikroskop. Masing-masing melihat sisi yang berbeda, sehingga biasanya digabungkan.

Contoh: dua bets bahan baku dari pemasok berbeda lolos uji kadar, tetapi tablet dari bets kedua disolusinya lambat. Pemeriksaan difraksi menunjukkan bentuk kristal yang berbeda.

Pelarut yang terperangkap dalam kisi membentuk **solvat**, dan bila pelarutnya air disebut hidrat. Hidrat dan anhidrat dari zat yang sama mempunyai bobot molekul berbeda, sehingga penimbangan harus memperhitungkan bentuk yang dipakai. Zat yang tercantum sebagai monohidrat pada label bahan baku mengandung sebagian bobot berupa air. Bila formula meminta jumlah zat anhidrat, bahan monohidrat yang ditimbang harus lebih banyak, sebanding dengan perbandingan bobot molekul keduanya. Kekeliruan ini tidak terlihat dari rupa serbuk, hanya dari sertifikat analisis.

Bentuk kristal juga berpengaruh pada pengolahan. Kristal berbentuk jarum cenderung saling mengait dan sukar mengalir, sedangkan butiran yang mendekati bulat mengalir lancar. Sebagian bentuk lebih mudah dikempa daripada yang lain, sehingga dua bets dengan kadar sama bisa menghasilkan kekerasan tablet yang berbeda pada tekanan mesin yang sama.

## Kelarutan dan koefisien partisi

Obat oral yang padat harus melarut dulu sebelum diserap. **Kelarutan** adalah jumlah zat terbanyak yang dapat larut dalam sejumlah pelarut pada suhu tertentu, saat larutan jenuh. Ia diukur dengan mengocok zat berlebih sampai tercapai keseimbangan, menyaring, lalu menetapkan kadar filtratnya.

```visual
{"id": "kelarutan", "jenis": "kalkulator", "judul": "Kelarutan dari jumlah terlarut", "input": [{"k": "m", "l": "Zat terlarut", "v": 50, "u": "mg"}, {"k": "v", "l": "Volume pelarut", "v": 20, "u": "mL"}], "langkah": [], "hasil": {"l": "Kelarutan", "f": "m/v", "u": "mg/mL", "catatan": "Diukur saat jenuh, pada suhu yang dicatat."}, "contoh": [{"nama": "100 mg", "nilai": {"m": 100}}]}
```

```visual
{"id": "larut_istilah", "jenis": "zona", "judul": "Membaca kelarutan", "zona": [{"t": "Mudah larut", "sub": "sedikit pelarut", "nada": "good", "butir": ["pelarutan bukan hambatan"]}, {"t": "Agak sukar", "sub": "pelarut lebih banyak", "nada": "warn", "butir": ["perlu bantuan"]}, {"t": "Praktis tidak larut", "sub": "pelarut sangat banyak", "nada": "bad", "butir": ["disolusi membatasi"]}]}
```

Kelarutan berbeda dari **laju disolusi**. Kelarutan menyatakan seberapa banyak, disolusi menyatakan seberapa cepat. Memperkecil partikel mempercepat disolusi karena luas permukaan bertambah, tetapi hampir tidak mengubah kelarutan keseimbangan pada ukuran yang lazim dipakai.

**Koefisien partisi** (P) menggambarkan kesukaan zat antara fase minyak dan fase air. Zat dikocok dengan dua pelarut yang tidak bercampur, lalu P dihitung sebagai kadar di fase minyak dibagi kadar di fase air. Pasangan yang lazim adalah oktanol dan air, dan nilainya sering dinyatakan sebagai **log P**.

```visual
{"id": "logp", "jenis": "kalkulator", "judul": "Koefisien partisi", "input": [{"k": "o", "l": "Kadar di fase minyak", "v": 40, "u": "mg/L"}, {"k": "a", "l": "Kadar di fase air", "v": 4, "u": "mg/L"}], "langkah": [], "hasil": {"l": "P", "f": "o/a", "u": "kali", "catatan": "Log P adalah logaritma basis 10 dari P; P 10 berarti log P 1."}, "contoh": [{"nama": "Minyak 400", "nilai": {"o": 400}}]}
```

```visual
{"id": "logp_arti", "jenis": "banding", "judul": "Arti log P", "baris": ["Sifat", "Akibat"], "panel": [{"judul": "Rendah", "nilai": ["suka air", "larut baik, tembus membran sukar"], "nada": "info"}, {"judul": "Sedang", "nilai": ["seimbang", "sering cocok untuk oral"], "nada": "good"}, {"judul": "Tinggi", "nilai": ["suka lemak", "sukar larut dalam air"], "nada": "warn"}]}
```

Membran sel tersusun dari lipid, sehingga zat yang terlalu suka air sukar menembusnya. Zat yang terlalu suka lemak sukar melarut dalam cairan saluran cerna dan cenderung tertahan di jaringan lemak. Karena itu penyerapan oral yang baik umumnya memerlukan keseimbangan keduanya.

Log P juga memandu formulasi. Zat bernilai tinggi dapat dilarutkan dalam minyak atau dibuat sistem berbasis lipid, sedangkan zat yang larut air mudah dibuat larutan tetapi mungkin lambat menembus kulit.

Suhu perlu selalu dicatat karena kelarutan berubah bersamanya. Kebanyakan padatan lebih larut pada suhu tinggi, tetapi tidak semuanya, dan larutan yang dibuat jenuh saat hangat dapat mengkristal ketika didinginkan di lemari. Di laboratorium kelarutan biasanya diperiksa di air, pada beberapa dapar yang mewakili pH saluran cerna, serta dalam pelarut campur seperti etanol, propilen glikol, dan gliserin. Hasilnya langsung memberi tahu apakah sediaan cair mungkin dibuat pada kekuatan yang dikehendaki. Bila satu takaran 5 mL harus memuat 250 mg, zat setidaknya harus larut 50 mg tiap mL; bila tidak, pilihannya kosolven, pengubahan pH, bentuk garam, atau suspensi.

## pKa, pH, dan ionisasi

Banyak obat adalah asam lemah atau basa lemah, sehingga berada dalam dua bentuk: terion dan tak terion. Perbandingannya ditentukan pH lingkungan dan **pKa** zat. Saat pH sama dengan pKa, keduanya seimbang, masing-masing setengah. Hubungan ini dirumuskan oleh persamaan **Henderson-Hasselbalch**: untuk asam, pH sama dengan pKa ditambah logaritma perbandingan bentuk terion terhadap bentuk tak terion. Untuk basa, perbandingannya adalah bentuk basa bebas terhadap bentuk terprotonasi.

```visual
{"id": "ion_asam", "jenis": "kalkulator", "judul": "Persen terion asam lemah", "input": [{"k": "ph", "l": "pH lingkungan", "v": 4.5, "u": ""}, {"k": "pk", "l": "pKa zat", "v": 3.5, "u": ""}], "langkah": [], "hasil": {"l": "Terion", "f": "100/(1+pow(10,pk-ph))", "u": "%", "catatan": "Asam lemah makin terion bila pH naik di atas pKa."}, "contoh": [{"nama": "pH 2,5", "nilai": {"ph": 2.5}}]}
```

```visual
{"id": "ion_basa", "jenis": "kalkulator", "judul": "Persen terion basa lemah", "input": [{"k": "ph", "l": "pH lingkungan", "v": 7, "u": ""}, {"k": "pk", "l": "pKa asam konjugat", "v": 9, "u": ""}], "langkah": [], "hasil": {"l": "Terion", "f": "100/(1+pow(10,ph-pk))", "u": "%", "catatan": "Basa lemah makin terion bila pH turun di bawah pKa."}, "contoh": [{"nama": "pH 10", "nilai": {"ph": 10}}]}
```

Cara mengingatnya: asam lemah suka terion di lingkungan basa, basa lemah suka terion di lingkungan asam. Tiap selisih satu satuan pH dari pKa menggeser perbandingan sepuluh kali. Selisih satu satuan memberi sekitar 91 banding 9, selisih dua satuan sekitar 99 banding 1.

Ionisasi punya dua sisi. Bentuk terion lebih larut air, sedangkan bentuk tak terion lebih mudah menembus membran. **Teori pH-partisi** memakai gagasan ini untuk memperkirakan tempat penyerapan.

```visual
{"id": "partisi", "jenis": "skema", "judul": "Teori pH-partisi", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 226\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Lebih larut lemak.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bentuk tak terion (netral)</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Difusi pasif terutama untuk bentuk netral.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">melintasi membran lipid</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Tergantung pH di sisi itu.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">di sisi lain bisa terion lagi</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Terion lebih larut air dan sukar menembus lipid.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bentuk terion tertahan</text></g><text x=\"180\" y=\"214.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap tahap</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap tahap"]}, {"judul": "Netral", "svg": "<svg viewBox=\"0 0 360 226\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Lebih larut lemak.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bentuk tak terion (netral)</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Difusi pasif terutama untuk bentuk netral.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">melintasi membran lipid</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Tergantung pH di sisi itu.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">di sisi lain bisa terion lagi</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Terion lebih larut air dan sukar menembus lipid.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bentuk terion tertahan</text></g><text x=\"180\" y=\"214.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">melintasi membran lipid</text></svg>", "tab": "Netral", "nada": "good", "butir": ["Menembus membran"]}, {"judul": "Terion", "svg": "<svg viewBox=\"0 0 360 226\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Lebih larut lemak.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bentuk tak terion (netral)</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Difusi pasif terutama untuk bentuk netral.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">melintasi membran lipid</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Tergantung pH di sisi itu.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">di sisi lain bisa terion lagi</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Terion lebih larut air dan sukar menembus lipid.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bentuk terion tertahan</text></g><text x=\"180\" y=\"214.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bentuk terion tertahan</text></svg>", "tab": "Terion", "nada": "bad", "butir": ["Tertahan"]}]}
```

Perkiraan itu tidak selalu cocok dengan kenyataan. Asam lemah memang banyak tak terion di lambung, tetapi usus halus punya permukaan serap yang jauh lebih luas sehingga tetap menjadi tempat serap utama bagi banyak obat.

Untuk formulasi, pKa membantu memilih pH larutan dan bentuk garam. Bentuk garam dari asam atau basa lemah sering lebih cepat melarut. Namun pH yang membuat zat paling larut belum tentu pH yang membuatnya paling stabil, sehingga formulator mencari titik yang memenuhi keduanya.

```visual
{"id": "ph_pohon", "jenis": "pohon", "judul": "Algoritma: menaikkan kelarutan", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Zat punya gugus yang dapat terion?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"tanya": "Stabil pada pH yang membuatnya terion?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "c"}]}, "d": {"hasil": "Atur pH atau pilih bentuk garam", "alasan": "Bentuk terion lebih larut air.", "nada": "good"}, "c": {"tanya": "Cukup larut dengan kosolven atau surfaktan?", "opsi": [{"t": "Ya", "ke": "e"}, {"t": "Tidak", "ke": "f"}]}, "e": {"hasil": "Pakai kosolven atau surfaktan", "alasan": "Perhatikan batas aman bagi pasien.", "nada": "warn"}, "f": {"hasil": "Buat suspensi atau dispersi padat", "alasan": "Zat tidak perlu larut seluruhnya.", "nada": "info"}}}
```

Contoh: sirup berisi garam dari basa lemah tiba-tiba keruh setelah dicampur sirup lain yang bersifat basa. pH naik, basa bebas yang kurang larut terbentuk, lalu mengendap. Dosis yang terambil dari botol menjadi tidak merata.

Pertimbangan pH juga menyentuh kenyamanan dan keamanan. Larutan suntik, tetes mata, dan tetes hidung sebaiknya tidak terlalu jauh dari pH jaringan agar tidak perih. Bila zat hanya larut atau stabil pada pH yang jauh, dapar dengan kapasitas rendah dipilih supaya cairan tubuh dapat segera menetralkannya. Pada sediaan cair, pH juga memengaruhi kerja pengawet: pengawet berbentuk asam lemah bekerja terutama dalam bentuk tak terion, sehingga kurang berguna pada larutan yang basa. Satu angka pH karena itu harus menjawab empat hal sekaligus, yaitu kelarutan, kestabilan, kenyamanan, dan keawetan.

## Higroskopisitas dan aliran serbuk

**Higroskopisitas** adalah kecenderungan menyerap uap air. Ia diuji dengan menyimpan sampel pada kelembapan tertentu, lalu mengukur pertambahan bobotnya pada waktu yang ditetapkan.

```visual
{"id": "higro", "jenis": "kalkulator", "judul": "Pertambahan bobot karena lembap", "input": [{"k": "a", "l": "Bobot awal", "v": 500, "u": "mg"}, {"k": "b", "l": "Bobot sesudah paparan", "v": 530, "u": "mg"}], "langkah": [], "hasil": {"l": "Pertambahan", "f": "(b-a)*100/a", "u": "%", "catatan": "Dibandingkan pada kelembapan dan waktu yang sama."}, "contoh": [{"nama": "Akhir 505", "nilai": {"b": 505}}]}
```

Air yang diserap membawa rangkaian masalah: serbuk lengket dan sukar mengalir, menggumpal, zat terhidrolisis, atau bentuk anhidrat berubah menjadi hidrat. Zat yang sangat higroskopis memerlukan ruang berkelembapan rendah, granulasi tanpa air, dan kemasan penahan uap.

```visual
{"id": "lembap", "jenis": "tahap", "judul": "Akibat menyerap air", "tahap": [{"label": "1", "judul": "Serbuk lengket", "nada": "warn", "butir": ["aliran buruk"]}, {"label": "2", "judul": "Menggumpal", "nada": "warn", "butir": ["dosis tidak rata"]}, {"label": "3", "judul": "Mengurai", "nada": "bad", "butir": ["hidrolisis"]}, {"label": "4", "judul": "Ditolak", "nada": "bad", "butir": ["mutu gagal"]}]}
```

Kemampuan mengalir menentukan keseragaman pengisian die tablet dan cangkang kapsul. Cara sederhana menilainya adalah membandingkan **bobot jenis curah** dengan **bobot jenis mampat**, yaitu sesudah gelas ukur diketuk berulang. Dari keduanya dihitung **indeks Carr** dan **rasio Hausner**.

```visual
{"id": "carr", "jenis": "kalkulator", "judul": "Indeks kompresibilitas (Carr)", "input": [{"k": "r", "l": "Bobot jenis curah", "v": 0.4, "u": "g/mL"}, {"k": "t", "l": "Bobot jenis mampat", "v": 0.5, "u": "g/mL"}], "langkah": [{"k": "h", "l": "Rasio Hausner", "f": "t/r", "u": ""}], "hasil": {"l": "Indeks Carr", "f": "(t-r)*100/t", "u": "%", "catatan": "Makin kecil, umumnya makin baik alirannya."}, "contoh": [{"nama": "Curah 0,47", "nilai": {"r": 0.47}}]}
```

Serbuk yang mengalir baik tidak banyak memadat saat diketuk, sehingga indeks Carr kecil dan rasio Hausner mendekati satu. Partikel halus, pipih, atau berbentuk jarum cenderung mengalir buruk. Perbaikannya bisa dengan granulasi atau menambah pelincir aliran.

Selain higroskopisitas dan aliran, preformulasi mencatat **ukuran dan bentuk partikel**, bobot jenis, serta kecenderungan membentuk muatan listrik statis. Partikel halus melarut lebih cepat tetapi lebih mudah menggumpal dan menempel pada alat. Partikel yang ukurannya sangat berbeda cenderung memisah saat wadah bergetar, sehingga campuran yang semula seragam menjadi tidak rata di corong mesin. Karena itu ukuran zat aktif dan pengisi diusahakan tidak terpaut jauh, terutama untuk obat berdosis kecil.

Sudut diam memberi gambaran cepat tentang aliran. Serbuk dialirkan lewat corong hingga membentuk kerucut, lalu kemiringan sisinya diukur. Kerucut yang landai menandakan partikel mudah meluncur, kerucut yang curam menandakan gesekan dan daya lekat antarpartikel yang besar.

## Kompatibilitas dengan eksipien

Eksipien dianggap tidak berkhasiat, tetapi bukan berarti tidak bereaksi. Uji kompatibilitas dilakukan dengan mencampur zat aktif dengan satu eksipien, memberi tekanan berupa panas dan lembap, lalu membandingkannya dengan zat aktif sendiri yang diperlakukan sama.

```visual
{"id": "uji_eksipien", "jenis": "alur", "judul": "Uji kompatibilitas", "langkah": [{"t": "Campur biner", "d": "zat dengan satu eksipien", "nada": "info"}, {"t": "Beri tekanan", "d": "panas dan lembap", "nada": "warn"}, {"t": "Bandingkan", "d": "dengan zat tunggal", "nada": "warn"}, {"t": "Analisis", "d": "DSC, KLT, KCKT", "nada": "info"}, {"t": "Putuskan", "d": "pakai atau ganti", "nada": "good"}]}
```

Perubahan rupa dilihat mata, pergeseran atau hilangnya puncak pada DSC memberi petunjuk interaksi, dan penetapan kadar dengan KCKT atau KLT memastikan ada tidaknya hasil urai. DSC cepat tetapi suhu tingginya bisa menimbulkan interaksi yang tidak terjadi pada penyimpanan biasa, sehingga hasilnya dikonfirmasi dengan cara lain.

```visual
{"id": "eksipien", "jenis": "banding", "judul": "Eksipien dan hal yang diawasi", "baris": ["Guna", "Waspada"], "panel": [{"judul": "Laktosa", "nilai": ["pengisi", "amina primer dan sekunder"], "nada": "warn"}, {"judul": "Magnesium stearat", "nilai": ["lubrikan", "zat peka basa; disolusi"], "nada": "warn"}, {"judul": "Pati", "nilai": ["pengisi, penghancur", "membawa air"], "nada": "info"}, {"judul": "Selulosa mikrokristal", "nilai": ["pengisi", "menyerap lembap"], "nada": "good"}]}
```

Contoh paling terkenal adalah **reaksi Maillard**: gula pereduksi seperti laktosa bereaksi dengan gugus amina, menghasilkan warna kuning sampai cokelat. Air dan panas mempercepatnya. Magnesium stearat bersifat agak basa sehingga dapat mengganggu zat yang peka basa, dan sebagai bahan hidrofobik dapat memperlambat disolusi bila terlalu banyak atau terlalu lama dicampur.

```visual
{"id": "pasangan", "jenis": "pasangan", "judul": "Pasangkan masalah dan penyebabnya", "pasangan": [{"a": "Tablet amina menjadi cokelat", "b": "reaksi Maillard dengan laktosa"}, {"a": "Kristal berubah bentuk", "b": "transisi polimorf"}, {"a": "Zat ester terurai", "b": "hidrolisis oleh air"}, {"a": "Serbuk menggumpal", "b": "higroskopisitas"}, {"a": "Zat asam rusak oleh lubrikan", "b": "sifat basa stearat"}]}
```

Hasil preformulasi dirangkum dalam satu lembar profil zat: bentuk padat, kelarutan pada berbagai pH, pKa, log P, higroskopisitas, aliran, kondisi yang merusak, serta eksipien yang boleh dan yang dihindari. Lembar itu menjadi dasar keputusan formula dan dirujuk kembali bila kelak muncul masalah.

> [!klinis] Kembali ke tablet yang menguning
> Gugus amina bertemu laktosa dalam keadaan panas dan lembap. Uji campuran biner di awal akan menunjukkannya. Ganti dengan pengisi bukan gula pereduksi, lalu uji ulang stabilitasnya.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus: tablet menguning", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Uji dipercepat: tablet zat amina menguning. Dicurigai?", "opsi": [{"t": "Interaksi dengan laktosa", "ke": "b"}, {"t": "Hanya perubahan warna biasa", "ke": "x"}]}, "x": {"hasil": "Berbahaya", "alasan": "Perubahan warna dapat menandakan penguraian.", "nada": "bad"}, "b": {"tanya": "Cara membuktikan?", "opsi": [{"t": "Uji campuran biner dan analisis kadar", "ke": "c"}, {"t": "Tambah pewarna kuning", "ke": "y"}]}, "y": {"hasil": "Menyembunyikan masalah", "alasan": "Penguraian tetap berlangsung.", "nada": "bad"}, "c": {"hasil": "Ganti pengisi, uji ulang", "alasan": "Misalnya selulosa mikrokristal atau manitol.", "nada": "good"}}}
```

> [!warning] Sama kadar belum tentu sama kerja
> Bentuk kristal, ukuran partikel, dan eksipien dapat mengubah disolusi walaupun jumlah zat aktifnya identik.

> [!tip] Arah ionisasi
> Asam di basa terion, basa di asam terion. Bentuk terion larut, bentuk netral menembus.

Ketahanan terhadap lingkungan diuji lewat **degradasi paksa**: zat sengaja dipapar asam, basa, oksidator, panas, dan cahaya. Tujuannya bukan menentukan masa simpan, melainkan mengetahui jalur rusaknya dan memastikan metode analisis mampu memisahkan hasil urai dari zat utuh. Zat ester dan amida rawan hidrolisis sehingga dijauhkan dari air. Zat dengan gugus fenol mudah teroksidasi sehingga memerlukan antioksidan atau perlindungan dari oksigen. Zat peka cahaya dikemas dalam wadah gelap atau disalut.

Temuan preformulasi bukan keputusan sekali jadi. Bila pemasok bahan baku diganti, proses dipindahkan ke mesin lain, atau eksipien berubah mutunya, sebagian pemeriksaan perlu diulang. Data awal menjadi pembanding sehingga penyimpangan cepat dikenali.

Laporan preformulasi yang baik menuliskan juga apa yang belum diketahui. Bila uji baru dilakukan pada satu bets, satu suhu, atau satu eksipien dalam waktu pendek, keterbatasan itu dicatat agar tim tidak menganggap zat sudah terbukti aman pada semua keadaan. Angka hasil ukur disertai metode, kondisi, dan tanggalnya, sehingga orang lain dapat mengulang pemeriksaan dan membandingkan hasilnya secara adil. Catatan yang rapi seperti itu menghemat waktu ketika beberapa tahun kemudian muncul keluhan dan seseorang perlu menelusuri alasan di balik pilihan formula.

## Sudut Dokter

Dua produk dengan zat sama dapat berbeda cara melepas obatnya. Bila respons pasien berubah setelah ganti produk, terutama pada obat berindeks terapi sempit, tanyakan produk yang dipakai dan bicarakan dengan apoteker. Keadaan lambung, misalnya pemakaian penekan asam, juga dapat mengubah pelarutan obat yang bergantung pH.

Bagi pasien, hasil kerja ini hampir tidak terlihat: yang mereka rasakan hanyalah obat yang tetap berwarna sama, mudah diminum, dan bekerja seperti yang diharapkan dari kemasan pertama sampai terakhir.

## Sudut Apoteker

Apoteker memakai sifat fisikokimia setiap hari: memperkirakan apakah dua larutan akan mengendap bila dicampur, apakah tablet boleh digerus, mengapa serbuk menggumpal, dan bagaimana menyimpannya. Di industri, data preformulasi menjadi dasar pemilihan bentuk garam, eksipien, proses, dan kemasan.

## Pola kasus high-yield {highyield}

- pH sama dengan pKa: setengah terion.
- Asam lemah terion di pH di atas pKa.
- Amorf lebih larut, kurang stabil.
- Tablet amina menjadi cokelat dengan laktosa: Maillard.
- Log P tinggi: sukar larut air.
- Indeks Carr kecil: aliran baik.
- Ukuran partikel kecil mempercepat disolusi.

## Flashcard {kartu}

- [organoleptis dan bentuk kristal] Apa arti polimorf pada suatu zat padat? :: Kristal berbeda dari molekul sama
- [organoleptis dan bentuk kristal] Apa ciri utama susunan padatan amorf? :: Tanpa keteraturan jarak jauh
- [organoleptis dan bentuk kristal] Apa arti hidrat pada bahan baku obat? :: Kristal yang memuat molekul air
- [organoleptis dan bentuk kristal] Bentuk padat mana yang paling stabil disimpan? :: Kristal stabil
- [organoleptis dan bentuk kristal] Bentuk padat mana yang umumnya paling cepat larut? :: Amorf
- [organoleptis dan bentuk kristal] Sebutkan alat untuk membedakan bentuk kristal! :: Difraksi sinar-X dan DSC
- [organoleptis dan bentuk kristal] Apa guna pemeriksaan organoleptis pada awal? :: Patokan mengenali perubahan
- [organoleptis dan bentuk kristal] Proses apa yang dapat mengubah bentuk kristal? :: Giling, panas, granulasi basah
- [kelarutan dan koefisien partisi] Apa arti kelarutan suatu zat padat? :: Jumlah terlarut saat jenuh
- [kelarutan dan koefisien partisi] Apa beda kelarutan dan laju disolusi? :: Seberapa banyak versus seberapa cepat
- [kelarutan dan koefisien partisi] Bagaimana menghitung koefisien partisi suatu zat? :: Kadar minyak dibagi kadar air
- [kelarutan dan koefisien partisi] Berapa nilai log P bila P = 100? :: Nilainya 2
- [kelarutan dan koefisien partisi] Pasangan pelarut apa yang lazim untuk log P? :: Oktanol dan air
- [kelarutan dan koefisien partisi] Apa akibat memperkecil ukuran partikel zat? :: Disolusi menjadi lebih cepat
- [kelarutan dan koefisien partisi] Apa masalah zat dengan log P tinggi? :: Sukar larut dalam air
- [pKa dan pH] Berapa persen terion saat pH sama dengan pKa? :: Sekitar 50 persen
- [pKa dan pH] Di pH mana asam lemah banyak terion? :: Di atas pKa
- [pKa dan pH] Di pH mana basa lemah banyak terion? :: Di bawah pKa
- [pKa dan pH] Bentuk mana yang lebih mudah menembus membran? :: Bentuk tak terion
- [pKa dan pH] Bentuk mana yang lebih larut dalam air? :: Bentuk terion
- [pKa dan pH] Apa nama persamaan penghubung pH dan pKa? :: Henderson-Hasselbalch
- [pKa dan pH] Mengapa usus tetap tempat serap asam lemah? :: Permukaan serapnya sangat luas
- [pKa dan pH] Mengapa bentuk garam obat sering dipilih? :: Sering lebih cepat melarut
- [higroskopisitas] Apa arti higroskopisitas suatu bahan padat? :: Kecenderungan menyerap uap air
- [higroskopisitas] Bagaimana higroskopisitas biasanya diukur di laboratorium? :: Pertambahan bobot pada RH tertentu
- [higroskopisitas] Reaksi urai apa yang dipicu air serapan? :: Hidrolisis
- [higroskopisitas] Proses granulasi apa untuk zat peka air? :: Granulasi kering
- [higroskopisitas] Bagaimana rumus indeks kompresibilitas Carr itu? :: (mampat-curah)/mampat x 100
- [higroskopisitas] Bagaimana menghitung rasio Hausner suatu serbuk? :: Mampat dibagi curah
- [higroskopisitas] Apa arti indeks Carr yang kecil? :: Aliran serbuk baik
- [kompatibilitas eksipien] Apa nama reaksi amina dengan gula pereduksi? :: Reaksi Maillard
- [kompatibilitas eksipien] Eksipien apa yang memicu warna cokelat amina? :: Laktosa
- [kompatibilitas eksipien] Apa sifat magnesium stearat yang perlu diwaspadai? :: Agak basa dan hidrofobik
- [kompatibilitas eksipien] Bagaimana campuran uji kompatibilitas biasanya disusun? :: Zat aktif dengan satu eksipien
- [kompatibilitas eksipien] Apa pembanding dalam uji kompatibilitas eksipien? :: Zat aktif tunggal diperlakukan sama
- [kompatibilitas eksipien] Mengapa hasil DSC perlu dikonfirmasi lagi? :: Suhu tinggi bisa menimbulkan artefak
- [kompatibilitas eksipien] Sebutkan contoh pengisi pengganti gula pereduksi! :: Manitol atau selulosa mikrokristal
- [organoleptis dan bentuk kristal] Apa yang dimaksud preformulasi sediaan obat? :: Kajian sifat zat sebelum formula
- [higroskopisitas] Mengapa partikel jarum cenderung sukar mengalir? :: Saling mengait dan bergesekan
- [kompatibilitas eksipien] Apa isi lembar profil hasil preformulasi? :: Sifat zat dan eksipien aman
- [pKa dan pH] Mengapa larutan garam basa bisa mengendap? :: pH naik membentuk basa bebas
