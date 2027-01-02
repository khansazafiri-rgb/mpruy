<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan titrasi redoks dan indikatornya.
- Menjelaskan titrasi kompleksometri dengan EDTA.
- Membedakan metode argentometri.
- Menjelaskan titrasi bebas air.
- Menjelaskan nitrimetri dan titik akhirnya.

## Kasus pembuka

Di praktikum, kadar vitamin C sebuah tablet hisap hanya 82 persen dari label. Larutan sampel disiapkan pagi hari dan baru dititrasi menjelang sore dalam erlenmeyer terbuka. Kelompok lain yang bekerja cepat mendapat 99 persen.

Apa yang terjadi pada sampel kelompok pertama, dan bagaimana cara mencegahnya?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Titrasi khusus", "d": "jenis reaksi", "anak": [{"t": "Redoks", "d": "elektron", "anak": [{"t": "I2, KMnO4"}]}, {"t": "Kompleks", "d": "EDTA", "anak": [{"t": "Logam"}]}, {"t": "Endapan", "d": "perak", "anak": [{"t": "Halida"}]}, {"t": "Bebas air", "d": "basa lemah", "anak": [{"t": "HClO4"}]}, {"t": "Nitrit", "d": "diazotasi", "anak": [{"t": "Amina"}]}]}}
```

Asam basa bukan satu-satunya reaksi yang dapat dititrasi. Selama reaksinya cepat, sempurna, perbandingan molnya pasti, dan akhirnya dapat diamati, ia dapat dipakai. Bab ini membahas lima keluarga reaksi yang sering muncul pada monografi obat.

```visual
{"id": "jenis", "jenis": "banding", "judul": "Empat jenis selain asam basa biasa", "baris": ["Reaksi", "Sasaran"], "panel": [{"judul": "Redoks", "nilai": ["perpindahan elektron", "vitamin C, besi, peroksida"], "nada": "info"}, {"judul": "Kompleksometri", "nilai": ["pembentukan kompleks", "kalsium, magnesium, seng"], "nada": "good"}, {"judul": "Pengendapan", "nilai": ["endapan sukar larut", "klorida, bromida"], "nada": "warn"}, {"judul": "Bebas air", "nilai": ["asam basa di pelarut non-air", "basa dan asam lemah"], "nada": "bad"}]}
```

```visual
{"id": "selektif", "jenis": "alur", "judul": "Memilih metode", "langkah": [{"t": "Gugus apa pada zat?", "d": "", "nada": "info"}, {"t": "Reaksi yang cepat dan pasti?", "d": "", "nada": "warn"}, {"t": "Gangguan dari pengisi?", "d": "", "nada": "bad"}, {"t": "Cara mengamati akhir", "d": "", "nada": "good"}]}
```

Pilihan metode selalu dimulai dari gugus yang dimiliki zat. Ion logam menunjuk ke kompleksometri, halida ke argentometri, zat pereduksi ke redoks, basa sangat lemah ke bebas air, dan amina aromatik primer ke nitrimetri.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Metode mana?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Zat ion logam?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Kompleksometri", "alasan": "EDTA.", "nada": "good"}, "c": {"tanya": "Amina aromatik primer?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Nitrimetri", "alasan": "Diazotasi dingin.", "nada": "info"}, "e": {"hasil": "Cek redoks, halida, atau bebas air", "alasan": "Sesuai gugus.", "nada": "warn"}}}
```

Perlu dipahami pula bahwa selektivitas metode titrasi terbatas. Titran bereaksi dengan apa pun yang punya sifat sesuai, bukan hanya zat yang dicari. Bahan tambahan yang ikut bersifat pereduksi, misalnya, akan menambah angka iodimetri. Karena itu monografi sering meminta pemisahan atau perlakuan awal, dan hasil yang tidak masuk akal harus dicurigai berasal dari gangguan matriks.

Cara mengingat yang praktis adalah mengaitkan tiap metode dengan satu pertanyaan. Untuk redoks: berapa elektron berpindah. Untuk kompleksometri: ion logam apa dan pada pH berapa. Untuk pengendapan: endapan apa dan bagaimana tahu semua halida habis. Untuk bebas air: apakah zatnya terlalu lemah di air. Untuk nitrimetri: apakah ada amina aromatik primer yang bebas. Bila jawabannya jelas, sebagian besar rancangan percobaan sudah mengikuti.

Sebagai pembanding dengan bab sebelumnya, prinsip hitungannya tetap sama: jumlah mol titran dikalikan perbandingan reaksi memberi mol zat. Yang berubah hanyalah cara menentukan perbandingan itu. Pada asam basa ia datang dari jumlah proton, pada redoks dari jumlah elektron, pada kompleksometri umumnya satu banding satu, pada pengendapan dari rumus endapan, dan pada diazotasi satu nitrit untuk satu gugus amina.

Satu hal lagi yang membedakan titrasi redoks: banyak reaksinya lambat pada awal dan baru cepat setelah produk tertentu terbentuk. Pada pembakuan permanganat dengan oksalat, misalnya, larutan dipanaskan agar reaksi berlangsung, dan tetes pertama memudar lebih lambat daripada tetes berikutnya.

## Titrasi redoks

Pada **titrasi redoks** elektron berpindah dari satu zat ke zat lain. Perbandingan mol ditentukan oleh jumlah elektron yang diberikan dan diterima, sehingga persamaan setengah reaksi perlu ditulis lebih dulu.

```visual
{"id": "redoks", "jenis": "banding", "judul": "Titran redoks", "baris": ["Sifat", "Akhir"], "panel": [{"judul": "Permanganat", "nilai": ["oksidator kuat, asam sulfat", "warna ungu sendiri"], "nada": "bad"}, {"judul": "Iodimetri", "nilai": ["I2 sebagai titran", "amilum biru muncul"], "nada": "info"}, {"judul": "Iodometri", "nilai": ["I2 dibebaskan lalu dititrasi tiosulfat", "biru hilang"], "nada": "good"}, {"judul": "Serimetri", "nilai": ["Ce4+", "indikator ferroin"], "nada": "warn"}]}
```

**Permanganometri** memakai kalium permanganat dalam suasana asam sulfat. Ion ungunya berkurang menjadi ion mangan yang hampir tidak berwarna, sehingga kelebihan satu tetes langsung memberi merah muda dan titran menjadi indikator sendiri. Asam klorida dihindari karena klorida dapat ikut teroksidasi.

```visual
{"id": "kalk_perm", "jenis": "kalkulator", "judul": "Permanganometri Fe(II)", "input": [{"k": "v", "l": "Volume KMnO4", "v": 20, "u": "mL"}, {"k": "m", "l": "Molaritas", "v": 0.02, "u": "M"}], "langkah": [], "hasil": {"l": "mmol Fe", "f": "5*v*m", "u": "mmol", "catatan": "MnO4- menerima 5 elektron."}, "contoh": [{"nama": "lain", "nilai": {"v": 10, "m": 0.02}}]}
```

**Iodimetri** memakai iodium sebagai titran untuk zat pereduksi, contohnya asam askorbat. Amilum memberi warna biru begitu ada iodium berlebih. **Iodometri** justru membebaskan iodium dari kalium iodida oleh zat pengoksidasi, lalu iodium itu dititrasi dengan natrium tiosulfat.

```visual
{"id": "iod", "jenis": "alur", "judul": "Iodometri", "langkah": [{"t": "Oksidator + KI berlebih", "d": "", "nada": "info"}, {"t": "I2 terbebas", "d": "setara oksidator", "nada": "warn"}, {"t": "Titrasi Na2S2O3", "d": "", "nada": "good"}, {"t": "Amilum mendekati akhir", "d": "biru hilang", "nada": "bad"}]}
```

Pada iodometri amilum ditambahkan menjelang akhir, ketika warna kuning iodium sudah pudar. Bila ditambahkan terlalu awal, kompleks birunya melepas iodium dengan lambat dan titik akhir menjadi kabur. Iodium mudah menguap dan iodida teroksidasi udara, sehingga labu ditutup dan titrasi dikerjakan tanpa menunda.

Contoh hitungan permanganometri: 20 mL permanganat 0,02 M berisi 0,4 milimol permanganat, yang menerima 2 milimol elektron. Besi(II) hanya memberi satu elektron, sehingga setara 2 milimol besi. Kelalaian mengalikan jumlah elektron adalah kesalahan paling sering pada hitungan redoks.

Serimetri memakai ion serium(IV) yang stabil disimpan dan dapat dipakai dalam berbagai asam. Indikatornya ferroin, kompleks besi yang berubah warna tajam saat potensial larutan melampaui nilai tertentu. Larutan serium sering dipilih ketika permanganat terlalu tidak stabil atau terlalu agresif terhadap komponen lain.

Pembakuan titran redoks juga perlu diperhatikan. Permanganat bukan baku primer karena mudah mengandung mangan dioksida dan terurai, sehingga larutannya disaring, disimpan dalam botol gelap, lalu dibakukan dengan natrium oksalat. Tiosulfat dibakukan dengan kalium iodat atau kalium dikromat lewat iodium yang dibebaskan, sedangkan larutan iodium dibakukan dengan arsen(III) atau dengan tiosulfat yang sudah dibakukan.

Peroksida dapat ditetapkan dengan permanganat atau secara iodometri. Vitamin C ditetapkan dengan iodium atau dengan pereaksi warna lain. Setiap pilihan punya pengganggu sendiri, sehingga sampel dan pereaksi pengganggu harus dipikirkan bersama.

Perhatikan juga urutan penambahan pereaksi pada iodometri. Kalium iodida ditambahkan berlebih agar seluruh zat pengoksidasi habis bereaksi, lalu campuran dibiarkan sebentar dalam labu tertutup di tempat gelap sebelum dititrasi. Terlalu lama atau terkena sinar membuat iodida teroksidasi oleh udara dan hasil menjadi terlalu tinggi.

Larutan iodium disimpan bersama kalium iodida karena iodium sukar larut dalam air; iodida membantunya larut dengan membentuk ion triiodida. Botolnya gelap dan tertutup rapat.

## Titrasi kompleksometri

```visual
{"id": "edta", "jenis": "skema", "judul": "Kompleks EDTA: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"ligan 6 gigi\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">EDTA</text></g><g data-tip=\"Ca, Mg, Zn\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ion logam</text></g><g data-tip=\"stabil\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kompleks 1:1</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Satu banding satu"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"ligan 6 gigi\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">EDTA</text></g><g data-tip=\"Ca, Mg, Zn\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ion logam</text></g><g data-tip=\"stabil\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kompleks 1:1</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Pengkelat"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"ligan 6 gigi\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">EDTA</text></g><g data-tip=\"Ca, Mg, Zn\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ion logam</text></g><g data-tip=\"stabil\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kompleks 1:1</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Kation"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"ligan 6 gigi\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">EDTA</text></g><g data-tip=\"Ca, Mg, Zn\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ion logam</text></g><g data-tip=\"stabil\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kompleks 1:1</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Stabil"]}]}
```

**Kompleksometri** memakai pengkelat yang mengikat ion logam dalam satu kompleks larut. **EDTA** adalah yang paling lazim karena membentuk kompleks satu banding satu dengan hampir semua ion logam bervalensi dua ke atas, sehingga hitungannya sederhana.

```visual
{"id": "edta_info", "jenis": "pasangan", "judul": "Titrasi kompleks", "pasangan": [{"a": "EBT", "b": "indikator kesadahan"}, {"a": "Buffer pH 10", "b": "jaga kestabilan kompleks"}, {"a": "Masking agent", "b": "menutupi ion pengganggu"}, {"a": "Mureksid", "b": "indikator kalsium pH tinggi"}, {"a": "Titrasi balik", "b": "logam bereaksi lambat"}]}
```

Kekuatan kompleks bergantung pada pH. Pada suasana terlalu asam, EDTA menahan protonnya dan ikatan dengan logam melemah, sedangkan pada suasana terlalu basa beberapa logam mengendap sebagai hidroksida. Karena itu larutan penyangga dipakai, misalnya pH 10 untuk kesadahan air.

**Indikator logam** seperti eriokrom hitam T membentuk kompleks berwarna dengan ion logam yang lebih lemah daripada kompleks EDTA. Saat EDTA merebut logam, indikator bebas dan warnanya berubah dari merah anggur menjadi biru.

```visual
{"id": "kalk_edta", "jenis": "kalkulator", "judul": "Kesadahan sebagai CaCO3", "input": [{"k": "v", "l": "Volume EDTA", "v": 10, "u": "mL"}, {"k": "m", "l": "Molaritas", "v": 0.01, "u": "M"}, {"k": "s", "l": "Volume sampel", "v": 100, "u": "mL"}], "langkah": [], "hasil": {"l": "CaCO3", "f": "v*m*100*1000/s", "u": "mg/L", "catatan": "Mr CaCO3 sekitar 100."}, "contoh": [{"nama": "lain", "nilai": {"v": 25, "m": 0.01, "s": 100}}]}
```

Bila ada ion lain yang ikut terikat, **zat penutup** ditambahkan untuk mengikatnya lebih dulu. Logam yang bereaksi lambat ditangani dengan titrasi balik.

Untuk menetapkan kalsium dan magnesium bersama, eriokrom hitam T pada pH 10 memberi jumlah keduanya. Kalsium saja dapat ditetapkan pada pH lebih tinggi dengan indikator lain, karena magnesium mengendap sebagai hidroksida dan tidak ikut bereaksi. Selisih keduanya memberi kadar magnesium.

Perbandingan satu banding satu membuat hitungannya langsung: milimol EDTA yang terpakai sama dengan milimol logam. Massa logam diperoleh dengan mengalikan massa atomnya, dan bila sampelnya garam atau tablet, hasilnya diubah lagi ke bentuk yang dinyatakan pada label.

Tablet kalsium, antasida yang mengandung magnesium, dan zat seng pada salep sering ditetapkan dengan cara ini. Sampel padat lebih dulu dilarutkan atau didestruksi agar logamnya bebas dalam larutan, karena logam yang masih terikat dalam matriks tidak dapat direbut oleh EDTA dengan sempurna.

Sebelum menitrasi logam, pH disesuaikan dulu dan baru indikator ditambahkan. Menambahkan indikator pada pH yang salah memberi warna yang tidak sesuai dan membingungkan penentuan akhir.

## Titrasi pengendapan

```visual
{"id": "argento", "jenis": "banding", "judul": "Metode argentometri", "baris": ["Indikator", "Suasana"], "panel": [{"judul": "Mohr", "nilai": ["kromat, endapan merah bata", "netral"], "nada": "bad"}, {"judul": "Volhard", "nilai": ["Fe3+ dengan tiosianat, merah", "asam, titrasi balik"], "nada": "warn"}, {"judul": "Fajans", "nilai": ["indikator adsorpsi fluoresein", "endapan berubah warna"], "nada": "good"}]}
```

Titrasi pengendapan yang paling umum disebut **argentometri** karena memakai perak nitrat. Ion perak dan klorida membentuk endapan putih perak klorida dengan perbandingan satu banding satu.

**Metode Mohr** memakai kalium kromat. Setelah klorida habis, kelebihan perak membentuk perak kromat merah bata. Suasananya netral: dalam asam kromat berubah menjadi dikromat, dalam basa kuat perak mengendap sebagai oksida.

```visual
{"id": "volhard", "jenis": "alur", "judul": "Volhard", "langkah": [{"t": "AgNO3 berlebih", "d": "", "nada": "info"}, {"t": "Halida mengendap", "d": "", "nada": "warn"}, {"t": "Sisa Ag+ dititrasi KSCN", "d": "", "nada": "good"}, {"t": "Fe3+ memberi merah", "d": "titik akhir", "nada": "bad"}]}
```

**Metode Volhard** adalah titrasi balik dalam suasana asam. Perak berlebih ditambahkan, sisanya dititrasi tiosianat, dan besi(III) menjadi merah saat tiosianat berlebih. Untuk klorida, endapan perak klorida perlu dipisahkan atau dilapisi dengan pelarut organik agar tidak bereaksi balik dengan tiosianat.

**Metode Fajans** memakai indikator adsorpsi seperti fluoresein. Warna berubah pada permukaan endapan ketika muatan permukaannya berbalik setelah titik setara. Endapan perak peka cahaya, sehingga titrasi dikerjakan tidak di bawah sinar terang.

```visual
{"id": "kalk_ag", "jenis": "kalkulator", "judul": "Klorida secara argentometri", "input": [{"k": "v", "l": "Volume AgNO3", "v": 15, "u": "mL"}, {"k": "m", "l": "Molaritas", "v": 0.1, "u": "M"}], "langkah": [], "hasil": {"l": "NaCl", "f": "v*m*58.5", "u": "mg", "catatan": "Ag+ : Cl- = 1 : 1."}, "contoh": [{"nama": "lain", "nilai": {"v": 20, "m": 0.1}}]}
```

Pemilihan metode argentometri bergantung pada keadaan sampel. Sampel netral yang hanya mengandung klorida cocok untuk Mohr. Sampel yang harus diasamkan, misalnya untuk mencegah gangguan ion lain yang mengendap dalam suasana netral, lebih cocok untuk Volhard. Fajans berguna bila perubahan warna pada permukaan endapan lebih mudah diamati.

Konsentrasi indikator kromat penting. Terlalu banyak kromat membuat endapan merah muncul sebelum waktunya, terlalu sedikit membuatnya terlambat. Blanko indikator dapat dipakai untuk mengoreksi sedikit perak yang dibutuhkan agar warna terlihat.

Endapan yang terbentuk kadang menyerap ion atau indikator, sehingga titik akhir bergeser. Pengadukan kuat terutama dekat titik akhir membantu ion yang terperangkap ikut bereaksi. Penambahan sedikit dekstrin atau koloid pelindung pada metode Fajans menjaga endapan tetap terdispersi dan permukaannya luas, sehingga perubahan warnanya lebih jelas.

Semua endapan perak dan larutan sisa sebaiknya dikumpulkan terpisah karena perak mahal dan mencemari lingkungan. Banyak laboratorium memulihkan peraknya kembali.

Sebagai pengingat, penambahan zat penutup, pengaturan pH, dan pengadukan bukan detail kecil. Semuanya menentukan apakah titik akhir yang diamati benar-benar mewakili zat yang dicari atau justru pengganggunya.

## Titrasi bebas air

```visual
{"id": "air", "jenis": "pasangan", "judul": "Mengapa bebas air", "pasangan": [{"a": "Basa terlalu lemah", "b": "lonjakan tak terlihat di air"}, {"a": "Zat sukar larut air", "b": "perlu pelarut organik"}, {"a": "Air di sistem", "b": "melemahkan ketajaman"}, {"a": "Asetat glasial", "b": "membantu basa lebih tampak"}, {"a": "Perlindungan lembap", "b": "wadah tertutup"}]}
```

Banyak obat berupa basa lemah yang dalam air tidak memberi lonjakan pH jelas. Pada pelarut **asam asetat glasial**, basa tersebut tampak lebih kuat sehingga dapat dititrasi dengan **asam perklorat**. Garam klorida basa biasanya memerlukan penambahan raksa(II) asetat atau cara pengganti yang lebih aman agar kloridanya tidak mengganggu.

```visual
{"id": "na", "jenis": "banding", "judul": "Bebas air", "baris": ["Titran", "Pelarut"], "panel": [{"judul": "Basa lemah", "nilai": ["asam perklorat", "asam asetat glasial"], "nada": "info"}, {"judul": "Asam lemah", "nilai": ["natrium metoksida", "dimetilformamida"], "nada": "warn"}]}
```

```visual
{"id": "na_alur", "jenis": "alur", "judul": "Titrasi basa lemah", "langkah": [{"t": "Larutkan dalam asetat glasial", "d": "", "nada": "info"}, {"t": "Kristal violet", "d": "", "nada": "warn"}, {"t": "Titran HClO4", "d": "", "nada": "bad"}, {"t": "Akhir: warna berubah", "d": "catat volume", "nada": "good"}]}
```

Air adalah pengganggu utama karena ia sendiri dapat menerima proton. Peralatan harus kering, titran disimpan tertutup, dan koreksi suhu perlu diperhatikan karena pelarut organik memuai jauh lebih besar daripada air.

Sebaliknya, asam lemah seperti fenol tertentu dapat dititrasi dengan natrium metoksida dalam pelarut yang tidak memberi proton. Larutan basa ini menyerap karbon dioksida dengan cepat.

Pelarut bebas air memiliki dua pengaruh yang saling melengkapi. Pelarut yang bersifat asam menarik proton sehingga basa lemah tampak lebih kuat, sedangkan pelarut yang bersifat basa membuat asam lemah lebih mudah melepas proton. Pelarut netral seperti asetonitril kadang dipakai agar dua zat dengan kekuatan berbeda dapat dibedakan dalam satu titrasi.

Garam hidroklorida obat basa sering ditemui pada sediaan. Cara lama memakai raksa asetat untuk mengikat klorida, tetapi karena raksa beracun, banyak monografi beralih ke cara potensiometri atau anhidrida asetat bersama pelarut lain.

Contoh hitungan bebas air: 20 mL asam perklorat 0,1 M berarti 2 milimol proton. Bila basa hanya punya satu atom nitrogen yang dapat diprotonasi, jumlah zatnya 2 milimol, lalu massa diperoleh dengan mengalikan massa molekul relatifnya. Zat dengan dua nitrogen basa memakai titran dua kali lebih banyak, sehingga perbandingannya harus dibaca pada monografi.

Pembakuan asam perklorat dalam asetat glasial umumnya memakai kalium hidrogen ftalat dengan indikator yang sama, sehingga kondisi pembakuan menyerupai kondisi penetapan. Suhu titran dan suhu saat pembakuan dibandingkan, lalu molaritas dikoreksi bila berbeda cukup jauh.

## Titrasi nitrimetri

```visual
{"id": "nitrit", "jenis": "skema", "judul": "Nitrimetri: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"primer\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Amina aromatik</text></g><g data-tip=\"dingin\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">NaNO2 + asam</text></g><g data-tip=\"terbentuk\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Garam diazonium</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Diazotasi"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"primer\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Amina aromatik</text></g><g data-tip=\"dingin\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">NaNO2 + asam</text></g><g data-tip=\"terbentuk\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Garam diazonium</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Gugus NH2 pada cincin"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"primer\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Amina aromatik</text></g><g data-tip=\"dingin\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">NaNO2 + asam</text></g><g data-tip=\"terbentuk\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Garam diazonium</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Di bawah 15 derajat"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"primer\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Amina aromatik</text></g><g data-tip=\"dingin\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">NaNO2 + asam</text></g><g data-tip=\"terbentuk\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Garam diazonium</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Satu banding satu"]}]}
```

**Nitrimetri** menetapkan **amina aromatik primer**. Natrium nitrit dalam asam klorida membentuk asam nitrit yang mengubah amina menjadi garam diazonium dengan perbandingan satu banding satu.

```visual
{"id": "kalk_nit", "jenis": "kalkulator", "judul": "Nitrimetri", "input": [{"k": "v", "l": "Volume NaNO2", "v": 20, "u": "mL"}, {"k": "m", "l": "Molaritas", "v": 0.1, "u": "M"}, {"k": "mr", "l": "Mr sampel", "v": 253, "u": ""}], "langkah": [], "hasil": {"l": "Zat", "f": "v*m*mr", "u": "mg", "catatan": "Satu nitrit per amina."}, "contoh": [{"nama": "lain", "nilai": {"v": 10, "m": 0.1, "mr": 172}}]}
```

Suhu dijaga dingin, umumnya di bawah 15 derajat, karena garam diazonium terurai dan asam nitrit menguap pada suhu tinggi. Kalium bromida sering ditambahkan sebagai katalis yang mempercepat reaksi.

```visual
{"id": "nit_akhir", "jenis": "banding", "judul": "Titik akhir nitrimetri", "baris": ["Cara"], "panel": [{"judul": "Kertas kanji iodida", "nilai": ["uji luar: biru segera"], "nada": "warn"}, {"judul": "Potensiometri atau dead-stop", "nilai": ["elektrode"], "nada": "good"}, {"judul": "KBr", "nilai": ["mempercepat reaksi"], "nada": "info"}]}
```

Titik akhir ditandai oleh adanya kelebihan asam nitrit. Pada uji luar, setetes larutan pada kertas kanji iodida segera berwarna biru. Cara elektrometri lebih disukai karena tidak mengambil sampel berkali-kali. Amida yang dapat dihidrolisis menjadi amina aromatik, seperti parasetamol, ditetapkan setelah dihidrolisis dulu.

```visual
{"id": "contoh", "jenis": "pasangan", "judul": "Obat dan metode", "pasangan": [{"a": "Sulfametoksazol", "b": "nitrimetri"}, {"a": "Asam askorbat", "b": "iodimetri"}, {"a": "Kalsium glukonat", "b": "kompleksometri"}, {"a": "Natrium klorida", "b": "argentometri"}, {"a": "Efedrin HCl", "b": "bebas air"}]}
```

> [!klinis] Vitamin C mudah teroksidasi
> Sediaan yang disimpan buruk dapat kehilangan kadar; analisisnya harus cepat agar angka mencerminkan isi asli.

> [!warning] Pereaksi keras
> Asam perklorat, raksa asetat, dan oksidator pekat ditangani di lemari asam dengan pelindung.

Pada kerja rutin, nitrimetri dilakukan dengan sampel didinginkan dalam penangas es dan ujung buret dicelupkan di bawah permukaan larutan agar asam nitrit tidak lepas ke udara sebelum bereaksi. Titran ditambahkan perlahan sambil diaduk, terutama menjelang akhir karena reaksinya tidak seketika. Titik akhir dipastikan dengan mengulang uji setelah satu menit; bila masih positif, reaksi sudah selesai.

Sulfonamida memberi contoh yang baik: gugus amina aromatik bebasnya langsung bereaksi, sedangkan turunannya yang sudah diasetilasi tidak bereaksi sebelum dihidrolisis. Sifat ini dapat dimanfaatkan untuk membedakan zat utama dari sebagian hasil urainya.

Parasetamol tidak memiliki amina bebas; gugusnya terikat sebagai amida. Pemanasan dalam asam memutus ikatan itu menjadi p-aminofenol, yang kemudian bereaksi dengan nitrit. Langkah hidrolisis harus sempurna, sebab sisa yang belum terhidrolisis tidak akan terhitung dan hasil menjadi lebih rendah dari sebenarnya.

Keberhasilan nitrimetri juga bergantung pada kecukupan asam. Tanpa asam yang cukup, garam diazonium dapat bereaksi dengan amina yang belum berubah dan membentuk senyawa berwarna, sehingga kebutuhan nitrit menjadi tidak pasti.

Dengan mengenali gugus, memilih reaksi, dan menjaga kondisinya, titrasi klasik masih memberi angka yang dapat dipertanggungjawabkan tanpa alat mahal.

## Penerapan: kembali ke vitamin C

Asam askorbat adalah pereduksi kuat yang bereaksi dengan oksigen udara, dipercepat cahaya, ion logam, dan suasana basa. Larutan yang dibiarkan berjam-jam kehilangan sebagian zatnya sehingga iodium yang dipakai lebih sedikit.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: vitamin C", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Kadar vitamin C tablet hisap rendah. Penyebab yang perlu dicek?", "opsi": [{"t": "Oksidasi oleh udara sebelum dan selama titrasi", "ke": "b"}, {"t": "Iodium membuat vitamin C bertambah", "ke": "x1"}, {"t": "Amilum mengubah Mr", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Titran tidak menambah sampel.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Indikator tidak mengubah Mr.", "nada": "bad"}, "b": {"tanya": "Perbaikan?", "opsi": [{"t": "Titrasi segera, suasana asam, lindungi dari udara dan logam", "ke": "c"}, {"t": "Panaskan lama", "ke": "x3"}]}, "x3": {"hasil": "Keliru", "alasan": "Panas mempercepat oksidasi.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Kerjakan cepat dan bandingkan dengan baku.", "nada": "good"}}}
```

Pelajaran yang lebih luas: untuk zat yang tidak stabil, waktu dan kondisi preparasi adalah bagian dari metode, bukan urusan sampingan. Prosedur yang baik mencantumkan batas waktu antara melarutkan dan menitrasi, suhu larutan, perlindungan dari cahaya, serta penambahan asam untuk memperlambat oksidasi. Tanpa itu, dua analis dapat mendapat angka berbeda dari tablet yang sama.

## Sudut Dokter

Dokter mengingatkan pasien menyimpan obat dan vitamin sesuai petunjuk, sebab wadah yang terbuka atau panas dapat menurunkan isinya sehingga manfaat berkurang.

Mereka juga dapat mengingatkan bahwa tablet hisap yang sudah berubah warna kecokelatan menandakan oksidasi dan sebaiknya tidak dikonsumsi.

Dokter juga dapat menanyakan bagaimana pasien menyimpan obatnya ketika efek yang diharapkan tidak muncul, sebelum menambah dosis atau mengganti terapi.

Dokter yang memahami hal ini lebih waspada ketika laporan menyebut kadar di bawah standar, dan meneruskannya untuk ditelusuri daripada mengabaikan keluhan pasien.

Pertanyaan sederhana tentang tempat menyimpan, sejak kapan wadah dibuka, dan apakah warna atau baunya berubah sering sudah cukup untuk mengarahkan dugaan sebelum sampel dikirim ke laboratorium untuk diperiksa.

Bila sampelnya sediaan yang baru dibuka dan kadarnya tetap rendah, dugaan bergeser ke mutu pembuatan atau penyimpanan di jalur distribusi, dan hal itu layak dilaporkan.

## Sudut Apoteker

Apoteker memilih metode sesuai monografi, memastikan titran dibakukan, menyiapkan sampel peka oksidasi sesaat sebelum dititrasi, dan menangani limbah perak serta raksa secara terpisah.

## Pola kasus high-yield {highyield}

- Vitamin C: iodimetri, dikerjakan cepat.
- EDTA mengikat logam satu banding satu.
- Mohr netral, Volhard asam dan titrasi balik.
- Basa lemah: asam perklorat dalam asetat glasial.
- Nitrimetri: amina aromatik primer, dingin.
- Permanganat menjadi indikator sendiri.

## Flashcard {kartu}

- [titrasi redoks] Apa dasar hitung titrasi redoks? :: Jumlah elektron berpindah
- [titrasi redoks] Apa titran yang berindikator sendiri? :: Kalium permanganat (ungu)
- [titrasi redoks] Apa asam dipakai pada permanganometri? :: Asam sulfat encer
- [titrasi redoks] Apa titran pada metode iodimetri? :: Larutan iodium (I2)
- [titrasi redoks] Apa titran pada metode iodometri? :: Natrium tiosulfat (Na2S2O3)
- [titrasi redoks] Apa indikator titrasi berbasis iodium? :: Amilum (kanji)
- [titrasi redoks] Apa waktu menambah amilum iodometri? :: Menjelang titik akhir
- [titrasi redoks] Apa elektron diterima permanganat asam? :: Lima elektron (Mn2+)
- [titrasi kompleksometri] Apa pengkelat lazim titrasi logam? :: EDTA (etilendiamin tetraasetat)
- [titrasi kompleksometri] Apa perbandingan EDTA dengan logam? :: Satu banding satu
- [titrasi kompleksometri] Apa indikator kesadahan air total? :: Eriokrom hitam T
- [titrasi kompleksometri] Apa perubahan warna EBT akhir? :: Merah anggur ke biru
- [titrasi kompleksometri] Apa pH umum kesadahan air? :: Sekitar pH sepuluh
- [titrasi kompleksometri] Apa zat menutupi ion pengganggu? :: Zat penutup (masking)
- [titrasi kompleksometri] Apa nasib logam basa kuat? :: Mengendap sebagai hidroksida
- [titrasi kompleksometri] Apa indikator kalsium pH tinggi? :: Mureksid (kalsium)
- [titrasi pengendapan] Apa titran pada metode argentometri? :: Perak nitrat (AgNO3)
- [titrasi pengendapan] Apa indikator metode Mohr klorida? :: Kalium kromat (merah)
- [titrasi pengendapan] Apa suasana tepat metode Mohr? :: Netral (tidak asam)
- [titrasi pengendapan] Apa indikator pada metode Volhard? :: Ion besi (III)
- [titrasi pengendapan] Apa titran balik metode Volhard? :: Kalium tiosianat (KSCN)
- [titrasi pengendapan] Apa indikator adsorpsi metode Fajans? :: Fluoresein (adsorpsi)
- [titrasi pengendapan] Apa warna endapan perak klorida? :: Putih (dadih)
- [titrasi pengendapan] Apa pengaruh cahaya endapan perak? :: Terurai menjadi gelap
- [titrasi bebas air] Apa titran basa lemah nonair? :: Asam perklorat (HClO4)
- [titrasi bebas air] Apa pelarut basa lemah nonair? :: Asam asetat glasial
- [titrasi bebas air] Apa indikator umum bebas air? :: Kristal violet (ungu)
- [titrasi bebas air] Apa pengganggu utama sistem nonair? :: Air (lembap)
- [titrasi bebas air] Apa titran asam lemah nonair? :: Natrium metoksida (metanol)
- [titrasi bebas air] Apa pelarut asam lemah nonair? :: Dimetilformamida (DMF)
- [titrasi bebas air] Apa gas diserap basa nonair? :: Karbon dioksida udara
- [titrasi bebas air] Apa sifat pelarut organik suhu? :: Memuai lebih besar
- [titrasi nitrimetri] Apa gugus ditetapkan cara nitrimetri? :: Amina aromatik primer
- [titrasi nitrimetri] Apa titran pada titrasi nitrimetri? :: Natrium nitrit (NaNO2)
- [titrasi nitrimetri] Apa produk reaksi diazotasi ini? :: Garam diazonium (dingin)
- [titrasi nitrimetri] Apa suhu aman titrasi nitrimetri? :: Di bawah 15 derajat
- [titrasi nitrimetri] Apa katalis mempercepat reaksi nitrit? :: Kalium bromida (KBr)
- [titrasi nitrimetri] Apa uji luar titik akhir? :: Kertas kanji iodida
- [titrasi nitrimetri] Apa contoh golongan ditetapkan nitrit? :: Sulfonamida (sulfa)
- [titrasi nitrimetri] Apa langkah sebelum parasetamol dititrasi? :: Hidrolisis lebih dulu
