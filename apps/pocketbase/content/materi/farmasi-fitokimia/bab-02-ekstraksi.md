<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Memilih pelarut menurut polaritas senyawa target.
- Menjelaskan maserasi dan perkolasi.
- Menjelaskan refluks dan soklet.
- Mengenali metode ekstraksi modern.
- Memekatkan dan mengeringkan ekstrak dengan aman.

## Kasus pembuka

Seorang peneliti mengeringkan daun, mendidihkannya dalam etanol selama dua jam, lalu memekatkannya. Hasilnya ekstrak kental berwarna cokelat tua, sedangkan kadar senyawa penanda jauh lebih rendah daripada yang dilaporkan di pustaka.

Apa yang mungkin terjadi pada senyawa itu, dan bagaimana cara memperbaiki prosesnya?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Ekstraksi", "d": "menarik senyawa dari bahan", "anak": [{"t": "Pelarut", "d": "polaritas", "anak": [{"t": "Pemilihan"}]}, {"t": "Dingin", "d": "maserasi", "anak": [{"t": "Perkolasi"}]}, {"t": "Panas", "d": "soklet", "anak": [{"t": "Refluks"}]}, {"t": "Modern", "d": "ultrasonik", "anak": [{"t": "Superkritis"}]}, {"t": "Pekat", "d": "rotavap", "anak": [{"t": "Kering"}]}]}}
```

Ekstraksi adalah langkah pertama hampir semua pekerjaan fitokimia. Tujuannya memindahkan senyawa yang diinginkan dari bahan padat ke dalam pelarut dengan sesedikit mungkin pengotor dan kerusakan. Pelarut, cara kontak, suhu, waktu, dan keadaan bahan saling memengaruhi, sehingga tidak ada satu cara terbaik untuk semua keadaan.

Bab ini berjalan dari pemilihan pelarut, metode dingin, metode panas, metode modern, sampai pemekatan. Di setiap langkah pertanyaan yang sama dipakai: apakah cara ini menarik senyawa target, dan apakah merusaknya?

```visual
{"id": "proses", "jenis": "skema", "judul": "Tiga tahap ekstraksi: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"permukaan luas\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Serbuk</text></g><g data-tip=\"menembus sel\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pelarut</text></g><g data-tip=\"senyawa larut\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ekstrak</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga tahap"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"permukaan luas\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Serbuk</text></g><g data-tip=\"menembus sel\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pelarut</text></g><g data-tip=\"senyawa larut\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ekstrak</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Penyiapan bahan"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"permukaan luas\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Serbuk</text></g><g data-tip=\"menembus sel\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pelarut</text></g><g data-tip=\"senyawa larut\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ekstrak</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Difusi ke dalam sel"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"permukaan luas\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Serbuk</text></g><g data-tip=\"menembus sel\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pelarut</text></g><g data-tip=\"senyawa larut\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ekstrak</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Keluar bersama pelarut"]}]}
```

Ekstraksi tampak seperti pekerjaan dapur, tetapi setiap pilihan kecil memengaruhi apa yang akhirnya berada di dalam botol. Jika pelarut dipilih terlalu nonpolar, glikosida tertinggal di ampas. Jika terlalu polar, banyak gula dan protein ikut dan menyulitkan pemurnian. Jika terlalu panas, senyawa rusak. Tujuan akhir selalu menentukan pilihan: untuk skrining cukup ekstrak kasar, untuk isolasi perlu ekstrak yang lebih sederhana, dan untuk obat jadi perlu ekstrak yang dapat diproduksi ulang.

Sebelum ekstraksi, bahan diperiksa identitasnya dan dikeringkan secukupnya. Bahan segar berair dapat mengencerkan pelarut dan mengubah polaritasnya, sedangkan bahan yang dikeringkan dengan benar memudahkan penarikan dan penyimpanan. Penghalusan dilakukan dengan alat yang tidak memanas berlebihan agar senyawa atsiri tidak hilang.

Perlu juga dipikirkan apa yang akan dilakukan dengan ekstrak sesudahnya. Bila ekstrak akan diuji pada sel, pelarut sisa harus sangat kecil agar tidak mematikan sel. Bila akan diberikan pada manusia, pelarut harus memenuhi batas keamanan. Bila akan dianalisis dengan kromatografi, pelarut harus cocok dengan sistem yang dipakai. Pertimbangan hilir ini sering dilupakan pemula.

Air adalah pelarut yang tampak paling aman, tetapi ia melarutkan banyak senyawa yang tidak diinginkan, mudah ditumbuhi mikroba, dan sulit dipekatkan karena titik didihnya tinggi. Karena itu campuran etanol dan air sering menjadi kompromi terbaik. Persentase etanol diatur menurut kepolaran target: lebih tinggi untuk senyawa semipolar, lebih rendah untuk yang lebih polar.

Asam atau basa kadang ditambahkan untuk mengubah bentuk senyawa, misalnya menjadikan alkaloid garam agar larut dalam air. Penambahan ini harus dipertimbangkan karena dapat menguraikan senyawa peka seperti glikosida atau ester.

Sebagai latihan, bayangkan tiga bahan: daun yang kaya minyak atsiri, akar yang kaya glikosida, dan biji yang kaya minyak lemak. Tentukan pelarut, metode, dan suhu untuk tiap bahan, lalu beri satu alasan untuk tiap pilihan. Latihan ini mengungkap apakah prinsip polaritas dan kepekaan panas sudah benar-benar dipahami.

## Pemilihan pelarut

```visual
{"id": "polar", "jenis": "banding", "judul": "Polaritas pelarut", "baris": ["Menarik"], "panel": [{"judul": "Air", "nilai": ["glikosida, tanin, gula"], "nada": "info"}, {"judul": "Etanol", "nilai": ["sebagian besar senyawa"], "nada": "good"}, {"judul": "Etil asetat", "nilai": ["semipolar seperti flavonoid aglikon"], "nada": "warn"}, {"judul": "n-Heksana", "nilai": ["lemak, minyak atsiri"], "nada": "warn"}]}
```

Prinsip dasarnya sederhana: sejenis melarutkan sejenis. Senyawa polar larut dalam pelarut polar, dan senyawa nonpolar larut dalam pelarut nonpolar. Glikosida, tanin, dan gula cenderung polar dan larut dalam air atau alkohol. Lemak, minyak atsiri, dan banyak terpenoid bersifat nonpolar dan larut dalam heksana. Flavonoid aglikon dan banyak senyawa semipolar berada di antaranya.

```visual
{"id": "syarat", "jenis": "pasangan", "judul": "Syarat pelarut", "pasangan": [{"a": "Selektif", "b": "menarik senyawa target"}, {"a": "Aman", "b": "toksisitas rendah"}, {"a": "Mudah diuapkan", "b": "titik didih rendah"}, {"a": "Murah", "b": "tersedia"}, {"a": "Tidak bereaksi", "b": "stabil"}]}
```

Selain polaritas, pelarut ideal selektif, aman, mudah diuapkan, murah, dan tidak bereaksi dengan senyawa. Etanol sering dipilih karena relatif aman dan dapat melarutkan banyak golongan. Campuran etanol dan air memberi kekuatan yang dapat diatur. Metanol lebih kuat tetapi beracun. Pelarut terklorinasi kini dihindari karena bahaya bagi kesehatan dan lingkungan.

```visual
{"id": "urutan", "jenis": "alur", "judul": "Urutan pelarut bertingkat", "langkah": [{"t": "Heksana: nonpolar", "d": "", "nada": "info"}, {"t": "Etil asetat: semipolar", "d": "", "nada": "info"}, {"t": "Metanol atau etanol: polar", "d": "", "nada": "warn"}, {"t": "Air: sangat polar", "d": "", "nada": "good"}]}
```

Untuk pemisahan kasar, bahan dapat disari berurutan dari pelarut nonpolar ke polar. Urutan ini memisahkan lemak lebih dulu, lalu senyawa semipolar, lalu yang polar, sehingga ekstrak tiap tahap lebih sederhana. Pelarut beracun atau mudah terbakar dipakai dalam lemari asam, jauh dari api, dengan pelindung.

Derajat kehalusan serbuk memengaruhi hasil. Serbuk terlalu kasar memberi permukaan kontak kecil dan pelarut sulit menembus. Serbuk terlalu halus menggumpal, menyumbat saringan, dan sulit dipisahkan.

```visual
{"id": "serbuk", "jenis": "banding", "judul": "Derajat serbuk", "baris": ["Akibat"], "panel": [{"judul": "Terlalu kasar", "nilai": ["permukaan kecil, hasil rendah"], "nada": "warn"}, {"judul": "Sedang", "nilai": ["seimbang"], "nada": "good"}, {"judul": "Terlalu halus", "nilai": ["menggumpal, sulit disaring"], "nada": "bad"}]}
```

Nisbah bahan terhadap pelarut juga berperan. Pelarut yang terlalu sedikit cepat jenuh, sedangkan yang terlalu banyak memboroskan dan menyulitkan pemekatan.

```visual
{"id": "kalk_nisbah", "jenis": "kalkulator", "judul": "Volume pelarut bernisbah", "input": [{"k": "m", "l": "Massa bahan", "v": 50, "u": "g"}, {"k": "r", "l": "Nisbah 1 : ", "v": 10, "u": ""}], "langkah": [], "hasil": {"l": "Pelarut", "f": "m*r", "u": "mL", "catatan": "Volume per gram."}, "contoh": [{"nama": "lain", "nilai": {"m": 20, "r": 5}}]}
```

Pengadukan mempercepat tercapainya keseimbangan karena lapisan pelarut di sekitar serbuk yang sudah jenuh diganti. Tanpa pengadukan, penarikan hanya bergantung pada difusi yang lambat. Karena itu maserasi yang baik diaduk berkala, dan penyaringan dilakukan setelah endapan turun.

Ampas hasil penyaringan diperas atau dibilas sedikit dengan pelarut baru untuk mengambil sisa ekstrak yang terperangkap. Semua filtrat digabung lalu didiamkan agar endapan halus turun sebelum disaring ulang.

Pada perkolasi, laju aliran penting. Terlalu cepat membuat pelarut tidak sempat menembus bahan, terlalu lambat memperpanjang waktu. Aliran diatur dengan keran dan diamati, serta perkolat ditampung sampai tetesan terakhir hampir tak berwarna atau sampai uji khas senyawa target negatif.

Kelembapan, pemampatan bahan, dan ukuran serbuk menentukan aliran. Bahan yang terlalu padat menyumbat, sedangkan yang terlalu longgar memberi celah sehingga pelarut mengalir di jalur tertentu tanpa menyentuh seluruh bahan.

Setelah ekstraksi, ampas tidak langsung dibuang. Sisanya dapat dianalisis untuk melihat apakah senyawa target sudah tertarik tuntas. Bila masih banyak, jumlah pengulangan ditambah atau kondisi diubah. Cara ini sederhana tetapi memberi informasi penting tentang efisiensi proses.

Penanganan limbah pelarut juga bagian dari pekerjaan: pelarut bekas dikumpulkan dalam wadah berlabel dan dibuang sesuai aturan, bukan dialirkan ke saluran air. Pelarut terhalogenasi dan non halogenasi dipisahkan karena cara pengolahannya berbeda.

Penyaringan dapat memakai kain, kertas saring, atau corong Buchner dengan vakum. Corong vakum mempercepat, tetapi pada pelarut mudah menguap dapat menimbulkan kehilangan, sehingga perlu diperhatikan. Penyaring yang kotor dapat menambah pengotor ke ekstrak, sehingga alat dicuci dan dibilas dengan pelarut yang sama.

## Maserasi dan perkolasi

```visual
{"id": "dingin", "jenis": "banding", "judul": "Metode dingin", "baris": ["Ciri"], "panel": [{"judul": "Maserasi", "nilai": ["rendam, diaduk, sederhana"], "nada": "good"}, {"judul": "Remaserasi", "nilai": ["rendam berulang"], "nada": "info"}, {"judul": "Perkolasi", "nilai": ["pelarut mengalir lewat bahan"], "nada": "info"}]}
```

**Maserasi** merendam serbuk dalam pelarut pada suhu kamar dengan pengadukan berkala selama beberapa hari. Caranya sederhana, cocok untuk senyawa peka panas, dan murah. Kekurangannya adalah lama dan penarikan yang tidak tuntas karena keseimbangan tercapai. Remaserasi mengulang perendaman dengan pelarut baru untuk menarik sisanya.

```visual
{"id": "kalk_kali", "jenis": "kalkulator", "judul": "Jumlah penyarian ulang", "input": [{"k": "v", "l": "Volume total", "v": 600, "u": "mL"}, {"k": "k", "l": "Volume per kali", "v": 200, "u": "mL"}], "langkah": [], "hasil": {"l": "Kali", "f": "v/k", "u": "kali", "catatan": "Penyarian bertahap."}, "contoh": [{"nama": "lain", "nilai": {"v": 800, "k": 200}}]}
```

**Perkolasi** mengalirkan pelarut baru perlahan melalui bahan di dalam kolom. Karena selalu bertemu pelarut segar, perbedaan kadar terjaga dan penarikan lebih lengkap.

```visual
{"id": "perkolasi", "jenis": "alur", "judul": "Tahapan perkolasi", "langkah": [{"t": "Bahan dibasahi dan dibiarkan mengembang", "d": "", "nada": "info"}, {"t": "Dimasukkan ke perkolator", "d": "", "nada": "info"}, {"t": "Pelarut mengalir perlahan", "d": "", "nada": "warn"}, {"t": "Perkolat ditampung", "d": "", "nada": "good"}]}
```

Bahan dibasahi lebih dulu dan dibiarkan mengembang agar tidak menyumbat. Bahan dimasukkan merata tanpa celah, dan kecepatan aliran diatur. Perkolasi lebih efisien tetapi memerlukan alat dan pengawasan lebih.

Pada kedua metode, wadah ditutup untuk mencegah penguapan pelarut dan dilindungi dari cahaya bila senyawa peka. Catatan waktu, suhu, dan nisbah disimpan, karena hasil dapat berbeda antar percobaan bila kondisinya berbeda.

```visual
{"id": "kalk_rend", "jenis": "kalkulator", "judul": "Rendemen ekstrak", "input": [{"k": "e", "l": "Ekstrak", "v": 15, "u": "g"}, {"k": "s", "l": "Simplisia", "v": 100, "u": "g"}], "langkah": [], "hasil": {"l": "Rendemen", "f": "e*100/s", "u": "%", "catatan": "Contoh hitung."}, "contoh": [{"nama": "lain", "nilai": {"e": 24, "s": 200}}]}
```

Pendingin balik dialiri air dari bawah ke atas agar seluruh selubung terisi dan efisien. Bila air berhenti, uap pelarut lolos dan menimbulkan bahaya kebakaran serta kerugian. Batu didih atau pengaduk dipakai agar pendidihan halus dan tidak meloncat.

Lama refluks ditentukan lewat percobaan pendahuluan. Penarikan pada awal cepat lalu melambat sampai hampir tidak bertambah, sedangkan kerusakan senyawa terus bertambah seiring waktu. Titik terbaik adalah saat penambahan hasil mulai kecil sebelum kerusakan meningkat.

Selongsong soklet diisi tidak melebihi tinggi pipa sifon, dan bahan ditutup kapas atau kertas saring agar tidak terbawa. Pelarut baru mulai menyari ketika tetesan mulai turun, sehingga lama penyarian dihitung dari siklus, bukan dari lama pemanasan semata.

Dalam praktik tingkat produksi, ekstraksi dilakukan di tangki besar dengan pengaduk dan pemanas, lalu dipisahkan dengan penyaring tekan atau sentrifus. Prinsipnya sama dengan labu kecil di laboratorium, tetapi pengendalian suhu, waktu, dan kebersihan jauh lebih ketat, karena satu bets dapat bernilai mahal.

Ekstrak cair yang akan disimpan sementara perlu didinginkan dan dilindungi dari cahaya. Bila akan disimpan lebih dari beberapa hari, pengawet atau penyimpanan dingin dipertimbangkan, tergantung sifat pelarut.

Hasil sokletasi kadang diperiksa dengan meneteskan cairan di selongsong pada kertas saring. Bila tetesan tidak meninggalkan noda berwarna setelah pelarut menguap, penarikan dianggap hampir tuntas. Cara sederhana ini berguna sebagai tanda kapan siklus dapat dihentikan.

## Sokletasi dan refluks

```visual
{"id": "panas", "jenis": "banding", "judul": "Metode panas", "baris": ["Ciri"], "panel": [{"judul": "Refluks", "nilai": ["didihkan dengan pendingin balik"], "nada": "good"}, {"judul": "Soklet", "nilai": ["pelarut segar berulang"], "nada": "warn"}, {"judul": "Infus dan dekoktasi", "nilai": ["air panas, bahan kuat"], "nada": "info"}, {"judul": "Digesti", "nilai": ["hangat sekitar 40 derajat"], "nada": "info"}]}
```

**Refluks** mendidihkan bahan dengan pelarut dan mengembunkan uapnya kembali ke labu memakai pendingin balik, sehingga pelarut tidak hilang. Suhu didih mempercepat penarikan, tetapi senyawa peka panas dapat rusak.

```visual
{"id": "soklet", "jenis": "skema", "judul": "Siklus soklet: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"menguap\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pelarut panas</text></g><g data-tip=\"mengembun\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kondensor</text></g><g data-tip=\"segar\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tetes kembali</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga langkah"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"menguap\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pelarut panas</text></g><g data-tip=\"mengembun\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kondensor</text></g><g data-tip=\"segar\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tetes kembali</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Labu dipanaskan"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"menguap\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pelarut panas</text></g><g data-tip=\"mengembun\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kondensor</text></g><g data-tip=\"segar\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tetes kembali</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Uap mengembun"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"menguap\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pelarut panas</text></g><g data-tip=\"mengembun\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kondensor</text></g><g data-tip=\"segar\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tetes kembali</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Pelarut baru turun"]}]}
```

**Sokletasi** memakai pelarut yang diuapkan, dikembunkan, lalu menetes ke bahan dalam selongsong dan kembali ke labu bila volume tertentu tercapai. Pelarut yang menyari selalu segar dan sedikit, sehingga efisien untuk senyawa yang tahan panas. Setelah beberapa siklus, bahan tersari tuntas. Kelemahannya: senyawa yang terkumpul di labu terus terpanaskan, dan pelarut yang sukar diuapkan menyulitkan.

Infus dan dekoktasi memakai air panas, biasanya pada sediaan tradisional. Infus untuk bagian lunak dalam waktu pendek, dekoktasi untuk bagian keras seperti akar dan kulit kayu dengan waktu lebih lama. Hasil air mudah ditumbuhi mikroba sehingga harus segera dipakai.

Digesti adalah maserasi dengan pemanasan ringan sekitar empat puluh sampai lima puluh derajat. Suhu yang sedikit naik memperbaiki penarikan bagi senyawa yang cukup stabil.

```visual
{"id": "stabil", "jenis": "pasangan", "judul": "Kerusakan saat ekstraksi", "pasangan": [{"a": "Panas tinggi", "b": "senyawa peka terurai"}, {"a": "Cahaya", "b": "oksidasi pigmen"}, {"a": "pH ekstrem", "b": "hidrolisis glikosida"}, {"a": "Lama kontak", "b": "enzim aktif"}, {"a": "Logam", "b": "reaksi dengan fenol"}]}
```

Peringatan keselamatan berlaku untuk semua pemanasan pelarut mudah terbakar: gunakan pemanas yang sesuai, jangan api terbuka, dan pastikan aliran air pendingin stabil.

Ekstraksi ultrasonik sangat bergantung pada daya, frekuensi, suhu, dan bentuk wadah. Pemanasan lokal bisa terjadi bila waktu terlalu lama, sehingga suhu tetap dipantau walaupun disebut metode dingin. Gelombang mikro memanaskan dari dalam dan cepat, sehingga kontrol daya dan waktu menentukan keberhasilan, dan wadah harus tahan tekanan.

Penelitian sering memakai rancangan eksperimen untuk mencari kombinasi terbaik dari waktu, suhu, nisbah, dan pelarut. Dengan percobaan yang tersusun, beberapa faktor dapat dioptimalkan sekaligus dengan jumlah percobaan lebih sedikit daripada mengubah satu faktor setiap kali.

Untuk senyawa yang sangat polar atau bermuatan, cairan terionisasi dan pelarut eutektik dalam dipelajari sebagai pelarut alternatif yang lebih hijau. Keduanya masih dalam penelitian dan tidak selalu mudah dipisahkan dari ekstrak.

## Metode modern

```visual
{"id": "modern", "jenis": "banding", "judul": "Metode modern", "baris": ["Ciri"], "panel": [{"judul": "Ultrasonik", "nilai": ["gelombang memecah sel"], "nada": "good"}, {"judul": "Gelombang mikro", "nilai": ["pemanasan cepat"], "nada": "info"}, {"judul": "CO2 superkritis", "nilai": ["tanpa sisa pelarut"], "nada": "good"}, {"judul": "Enzimatik", "nilai": ["melunakkan dinding sel"], "nada": "warn"}]}
```

**Ekstraksi ultrasonik** memakai gelombang bunyi yang membentuk gelembung kecil dan memecah dinding sel sehingga isi sel keluar lebih cepat pada suhu rendah. **Gelombang mikro** memanaskan air di dalam sel sehingga sel pecah dan senyawa keluar. Waktunya singkat dan pelarut lebih sedikit.

**Karbon dioksida superkritis** adalah fluida antara gas dan cair yang dapat menarik senyawa nonpolar, dan kekuatannya diatur dengan tekanan dan suhu. Setelah tekanan dilepas gas menguap sehingga ekstrak tidak mengandung sisa pelarut, cocok untuk produk pangan dan obat. Biaya alatnya tinggi.

Metode enzimatik memakai enzim untuk melunakkan dinding sel. Metode modern cenderung lebih cepat dan hemat pelarut, tetapi memerlukan optimasi untuk tiap bahan dan tidak selalu lebih baik untuk semua senyawa.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Pilih cara ekstraksi?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Senyawa peka panas?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Maserasi atau ultrasonik dingin", "alasan": "Hindari pemanasan lama.", "nada": "good"}, "c": {"tanya": "Bahan keras dan senyawa tahan panas?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Refluks atau soklet", "alasan": "Efisien untuk bahan keras.", "nada": "good"}, "e": {"hasil": "Maserasi sederhana", "alasan": "Murah dan mudah.", "nada": "info"}}}
```

Pengeringan beku menyublimkan es dari ekstrak yang dibekukan, sehingga struktur tetap dan senyawa peka terlindungi. Hasilnya berupa serbuk ringan yang mudah larut kembali, tetapi prosesnya lama dan mahal. Pengeringan semprot meniupkan tetesan halus ke udara panas sehingga kering dalam sekejap, cocok untuk produksi besar dengan senyawa yang cukup tahan panas.

Bahan pembawa seperti maltodekstrin kadang ditambahkan agar ekstrak tidak lengket dan mudah dikeringkan. Penambahan ini harus dicatat karena mengencerkan kadar senyawa aktif per gram serbuk.

Ekstrak kering diuji kadar airnya, karena air berlebih memicu jamur dan penguraian. Setelah itu ekstrak diberi kode bets, tanggal, pelarut, nisbah, dan kondisi simpan.

Saat memekatkan, busa dan percikan dapat membawa ekstrak ke labu penampung. Tekanan diturunkan perlahan, dan labu diputar dengan kecepatan sedang. Jebakan busa atau penambahan sedikit zat antibusa dapat membantu pada ekstrak yang berbusa seperti ekstrak saponin.

Suhu penangas yang lebih rendah dengan vakum lebih kuat biasanya lebih baik bagi senyawa peka daripada suhu tinggi dengan vakum lemah. Suhu tinggi tidak selalu menghemat waktu bila menyebabkan kerusakan yang merugikan hasil.

Hasil ekstrak juga dinilai dari rendemen, warna, aroma, dan kadar penanda. Satu angka saja jarang cukup; gabungannya memberi gambaran apakah proses berjalan wajar dan seragam antar bets.

## Pemekatan dan pengeringan ekstrak

```visual
{"id": "rotavap", "jenis": "alur", "judul": "Memekatkan ekstrak", "langkah": [{"t": "Saring ekstrak", "d": "", "nada": "info"}, {"t": "Uapkan pelarut vakum, suhu rendah", "d": "", "nada": "warn"}, {"t": "Ekstrak kental", "d": "", "nada": "info"}, {"t": "Keringkan dan simpan", "d": "", "nada": "good"}]}
```

Ekstrak cair dipekatkan dengan penguap putar pada tekanan rendah. Titik didih turun sehingga pelarut menguap pada suhu rendah dan senyawa peka terlindungi. Labu tidak diisi lebih dari separuh dan suhu penangas dijaga.

Pelarut air yang tersisa dikeringkan dengan pengering beku atau oven vakum. Ekstrak kental bersifat higroskopis dan mudah berjamur, sehingga disimpan dalam wadah tertutup rapat, terlindung cahaya, dan sejuk.

Sisa pelarut dalam ekstrak akhir harus sangat rendah karena beberapa pelarut beracun. Batasnya tercantum dalam pedoman mutu, dan ekstrak untuk manusia harus memenuhinya.

> [!klinis] Pelarut sisa
> Ekstrak obat tidak boleh mengandung sisa pelarut beracun di atas batas.

> [!warning] Api dan uap
> Pelarut organik mudah terbakar; jangan dipanaskan dengan api terbuka.

Pada akhirnya, catatan lengkap tentang bahan, pelarut, suhu, waktu, dan alat memungkinkan orang lain mengulang ekstraksi dan memperoleh hasil yang sebanding.

```visual
{"id": "catatan", "jenis": "pasangan", "judul": "Catatan percobaan ekstraksi", "pasangan": [{"a": "Bahan", "b": "nama dan bagian tanaman"}, {"a": "Pelarut", "b": "jenis dan nisbah"}, {"a": "Suhu dan waktu", "b": "kondisi proses"}, {"a": "Alat", "b": "tipe dan ukuran"}, {"a": "Hasil", "b": "rendemen dan warna"}]}
```

```visual
{"id": "optimasi", "jenis": "alur", "judul": "Mengoptimalkan ekstraksi", "langkah": [{"t": "Tentukan senyawa penanda", "d": "", "nada": "info"}, {"t": "Uji beberapa kondisi", "d": "", "nada": "info"}, {"t": "Ukur kadar dan rendemen", "d": "", "nada": "warn"}, {"t": "Pilih kondisi terbaik", "d": "", "nada": "good"}]}
```

Warna gelap pada ekstrak sering berasal dari oksidasi fenol dan reaksi antara gula dan asam amino saat dipanaskan. Warna itu bukan pasti tanda kerusakan senyawa target, tetapi merupakan peringatan yang patut ditindaklanjuti dengan analisis kadar.

Kebiasaan mengulang percobaan minimal tiga kali dan melaporkan rata-rata beserta sebarannya membuat hasil lebih dipercaya daripada satu percobaan yang kebetulan baik.

## Penerapan: kembali ke ekstrak cokelat tua

Mendidihkan daun dalam etanol selama dua jam kemungkinan menguraikan senyawa yang peka panas atau teroksidasi, sehingga warna menjadi gelap dan kadar penanda turun. Perbaikannya: gunakan maserasi atau ultrasonik pada suhu rendah, lindungi dari cahaya, pekatkan pada suhu rendah, lalu bandingkan profil dengan KLT.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: ekstrak cokelat pekat", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Daun dikeringkan lalu direfluks etanol dua jam; ekstrak gelap dan kadar penanda rendah. Dugaan?", "opsi": [{"t": "Senyawa peka panas rusak", "ke": "b"}, {"t": "Pelarut terlalu bersih", "ke": "x1"}]}, "x1": {"hasil": "Tidak masuk akal", "alasan": "Bukan penyebab.", "nada": "bad"}, "b": {"tanya": "Perbaikan?", "opsi": [{"t": "Coba maserasi atau ultrasonik suhu rendah", "ke": "c"}, {"t": "Perpanjang pemanasan", "ke": "x2"}]}, "x2": {"hasil": "Memperburuk", "alasan": "Penguraian bertambah.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Bandingkan kadar penanda dengan KLT.", "nada": "good"}}}
```

Karena itu laporan uji klinik yang baik mencantumkan cara pembuatan ekstrak dan kadar penandanya, sehingga pembaca dapat menilai apakah hasilnya relevan untuk produk yang dipakai.

## Sudut Dokter

Dokter perlu mengetahui bahwa ekstrak dari cara berbeda dapat memiliki komposisi berbeda walaupun berasal dari tanaman yang sama, sehingga hasil uji klinik belum tentu berlaku untuk produk lain.

Informasi cara ekstraksi pada label membantu membedakan produk yang tampak sama namun berbeda kekuatan.

Bila ragu tentang pelarut yang dipakai pada produk, menghubungi produsen untuk mendapat keterangan mutu adalah langkah yang wajar dan dianjurkan.

## Sudut Apoteker

Apoteker menilai apakah produk ekstrak menyebutkan pelarut, nisbah ekstrak terhadap bahan, dan penanda, serta mengingatkan agar sediaan air disimpan dingin dan segera dipakai.

## Pola kasus high-yield {highyield}

- Sejenis melarutkan sejenis.
- Maserasi untuk senyawa peka panas.
- Soklet efisien tetapi memanaskan.
- Ultrasonik memecah sel.
- Rotavap pada suhu rendah.
- Periksa sisa pelarut.

## Flashcard {kartu}

- [pemilihan pelarut] Apa prinsip dasar pemilihan pelarut? :: Sejenis melarutkan sejenis
- [pemilihan pelarut] Apa pelarut untuk lemak dan minyak? :: n-Heksana (nonpolar)
- [pemilihan pelarut] Apa pelarut semipolar yang umum? :: Etil asetat
- [pemilihan pelarut] Apa pelarut polar aman yang umum? :: Etanol
- [pemilihan pelarut] Apa pelarut polar yang beracun? :: Metanol
- [pemilihan pelarut] Apa akibat serbuk terlalu halus? :: Menggumpal dan sulit saring
- [pemilihan pelarut] Apa akibat serbuk terlalu kasar? :: Hasil penarikan rendah
- [pemilihan pelarut] Apa urutan pemakaian pelarut bertingkat? :: Nonpolar ke polar
- [maserasi dan perkolasi] Apa ciri utama cara maserasi? :: Rendam suhu kamar
- [maserasi dan perkolasi] Apa keunggulan maserasi untuk senyawa? :: Senyawa peka panas aman
- [maserasi dan perkolasi] Apa arti remaserasi secara singkat? :: Rendam berulang pelarut baru
- [maserasi dan perkolasi] Apa ciri utama cara perkolasi? :: Pelarut mengalir melalui bahan
- [maserasi dan perkolasi] Apa nama hasil cairan perkolasi? :: Perkolat
- [maserasi dan perkolasi] Apa langkah awal bahan perkolasi? :: Dibasahi dan mengembang
- [maserasi dan perkolasi] Apa kelemahan utama cara maserasi? :: Lama dan kurang tuntas
- [maserasi dan perkolasi] Apa keunggulan perkolasi dibanding maserasi? :: Penarikan lebih lengkap
- [sokletasi dan refluks] Apa fungsi pendingin balik pada refluks? :: Mengembunkan uap pelarut
- [sokletasi dan refluks] Apa keunggulan utama cara sokletasi? :: Pelarut segar berulang
- [sokletasi dan refluks] Apa kelemahan utama cara sokletasi? :: Senyawa terpanaskan lama
- [sokletasi dan refluks] Apa perbedaan infus dan dekoktasi? :: Waktu dan kerasnya bahan
- [sokletasi dan refluks] Apa suhu umum untuk digesti? :: Sekitar empat puluh derajat
- [sokletasi dan refluks] Apa risiko sediaan air panas? :: Mudah ditumbuhi mikroba
- [sokletasi dan refluks] Apa alat pemanas yang aman? :: Bukan api terbuka
- [sokletasi dan refluks] Apa selongsong pada soklet berisi? :: Serbuk bahan yang disari
- [metode modern] Apa cara kerja ekstraksi ultrasonik? :: Gelembung memecah dinding sel
- [metode modern] Apa cara kerja gelombang mikro? :: Memanaskan air dalam sel
- [metode modern] Apa kelebihan karbon dioksida superkritis? :: Tanpa sisa pelarut
- [metode modern] Apa kekurangan karbon dioksida superkritis? :: Biaya alat tinggi
- [metode modern] Apa kegunaan enzim pada ekstraksi? :: Melunakkan dinding sel
- [metode modern] Apa kecenderungan metode modern umumnya? :: Lebih cepat hemat pelarut
- [metode modern] Apa pengatur kekuatan fluida superkritis? :: Tekanan dan suhu
- [metode modern] Apa syarat memakai metode modern? :: Optimasi tiap bahan
- [pemekatan dan pengeringan ekstrak] Apa alat memekatkan ekstrak cair? :: Penguap putar (rotavap)
- [pemekatan dan pengeringan ekstrak] Apa alasan tekanan rendah saat menguap? :: Titik didih turun
- [pemekatan dan pengeringan ekstrak] Apa cara mengeringkan ekstrak air? :: Pengering beku
- [pemekatan dan pengeringan ekstrak] Apa sifat ekstrak kental terhadap air? :: Higroskopis
- [pemekatan dan pengeringan ekstrak] Apa batas isi labu penguap? :: Tidak lebih separuh
- [pemekatan dan pengeringan ekstrak] Apa uji mutu akhir yang penting? :: Sisa pelarut
- [pemekatan dan pengeringan ekstrak] Apa cara menyimpan ekstrak kental? :: Wadah rapat, sejuk, gelap
- [pemekatan dan pengeringan ekstrak] Apa akibat pemekatan suhu tinggi? :: Senyawa peka rusak
