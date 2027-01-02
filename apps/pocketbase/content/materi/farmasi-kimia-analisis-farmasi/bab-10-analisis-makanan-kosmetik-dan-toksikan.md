<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Memahami tantangan matriks makanan, kosmetik, dan spesimen.
- Menganalisis pengawet dan pewarna.
- Memilih cara penetapan logam berat.
- Mengenali bahan terlarang dalam kosmetik.
- Memahami skrining dan konfirmasi toksikologi.

## Kasus pembuka

Seorang perempuan datang dengan kaki bengkak dan urine berbusa. Selama enam bulan ia memakai krim pemutih yang dibeli daring tanpa nomor izin edar, dan wajahnya memang menjadi cerah dengan sangat cepat.

Apa yang dicurigai ada dalam krim itu, dan bagaimana membuktikannya?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Analisis khusus", "d": "makanan, kosmetik, toksik", "anak": [{"t": "Pengawet", "d": "awet", "anak": [{"t": "HPLC"}]}, {"t": "Pewarna", "d": "warna", "anak": [{"t": "KLT"}]}, {"t": "Logam", "d": "runut", "anak": [{"t": "AAS"}]}, {"t": "Terlarang", "d": "kosmetik", "anak": [{"t": "Merkuri"}]}, {"t": "Toksik", "d": "klinis", "anak": [{"t": "Skrining"}]}]}}
```

Analisis pada makanan, kosmetik, dan spesimen manusia berbeda dari analisis bahan baku obat. Analit sering hanya sedikit dan terkubur dalam **matriks** yang rumit, sehingga langkah ekstraksi dan pembersihan sama pentingnya dengan instrumennya.

```visual
{"id": "alur", "jenis": "skema", "judul": "Alur umum: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"rumit\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Matriks</text></g><g data-tip=\"pisahkan analit\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ekstraksi</text></g><g data-tip=\"instrumen\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ukur</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga langkah"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"rumit\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Matriks</text></g><g data-tip=\"pisahkan analit\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ekstraksi</text></g><g data-tip=\"instrumen\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ukur</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Banyak pengganggu"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"rumit\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Matriks</text></g><g data-tip=\"pisahkan analit\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ekstraksi</text></g><g data-tip=\"instrumen\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ukur</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Kunci ketelitian"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"rumit\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Matriks</text></g><g data-tip=\"pisahkan analit\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ekstraksi</text></g><g data-tip=\"instrumen\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ukur</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Dibanding baku"]}]}
```

```visual
{"id": "matriks", "jenis": "pasangan", "judul": "Matriks dan pengganggu", "pasangan": [{"a": "Minuman", "b": "gula dan pewarna lain"}, {"a": "Saus", "b": "padatan dan minyak"}, {"a": "Krim wajah", "b": "minyak dan lilin"}, {"a": "Darah", "b": "protein"}, {"a": "Urine", "b": "garam dan urea"}]}
```

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Instrumen apa?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Analit logam?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "AAS atau ICP-MS", "alasan": "Unsur.", "nada": "warn"}, "c": {"tanya": "Mudah menguap?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "GC-MS", "alasan": "Volatil.", "nada": "info"}, "e": {"hasil": "HPLC atau LC-MS", "alasan": "Tak menguap.", "nada": "good"}}}
```

Bayangkan mencari satu sendok garam di dalam semangkuk bubur. Garamnya ada, tetapi tersebar di antara banyak bahan lain yang jumlahnya jauh lebih besar. Begitulah analisis pada produk konsumen dan spesimen tubuh. Instrumen secanggih apa pun akan terganggu bila matriksnya tidak dibersihkan lebih dahulu.

Karena itu langkahnya selalu tiga: keluarkan analit dari matriks, bersihkan dari pengganggu, lalu ukur dengan cara yang dapat membedakannya. Cara ekstraksi yang lazim antara lain ekstraksi cair-cair, ekstraksi fase padat, pengendapan protein, dan destruksi untuk unsur. Pilihannya bergantung pada sifat analit, sifat matriks, dan instrumen yang tersedia.

Validasi pada matriks asli tetap penting. Perolehan kembali diperiksa dengan menambahkan baku ke dalam sampel sejenis, karena metode yang baik pada larutan murni belum tentu baik pada saus, krim, atau darah.

Tujuan pemeriksaannya juga perlu jelas. Pemeriksaan pengawasan menanyakan apakah suatu produk memenuhi peraturan, sedangkan pemeriksaan klinis menanyakan apakah seseorang terpapar dan apa artinya bagi kesehatannya. Jawaban pertama cukup dengan membandingkan batas, jawaban kedua membutuhkan konteks gejala dan waktu paparan.

```visual
{"id": "ekstraksi", "jenis": "pasangan", "judul": "Cara memisahkan analit", "pasangan": [{"a": "Ekstraksi cair-cair", "b": "kelarutan dua pelarut"}, {"a": "Fase padat (SPE)", "b": "penjerap menahan lalu melepas"}, {"a": "Pengendapan protein", "b": "spesimen darah"}, {"a": "Destruksi", "b": "unsur logam"}, {"a": "Saring dan encerkan", "b": "matriks sederhana"}]}
```

```visual
{"id": "tujuan", "jenis": "banding", "judul": "Pengawasan atau klinis", "baris": ["Pertanyaan"], "panel": [{"judul": "Pengawasan", "nilai": ["memenuhi peraturan atau tidak"], "nada": "info"}, {"judul": "Klinis", "nilai": ["terpapar atau tidak, apa artinya"], "nada": "warn"}, {"judul": "Forensik", "nilai": ["bukti sah dengan rantai pembuktian"], "nada": "bad"}]}
```

Sampel diambil dengan cara yang menjaga keasliannya. Makanan dan minuman disimpan dingin bila mudah rusak, kosmetik ditutup rapat agar tidak tercemar, dan spesimen tubuh diberi pengawet serta suhu yang sesuai. Kesalahan penyimpanan dapat menguraikan analit sehingga hasil menjadi terlalu rendah, atau menambah kontaminasi sehingga hasil terlalu tinggi.

Sebelum memilih alat, tuliskan dulu analitnya, matriksnya, kadar yang diperkirakan, dan batas yang harus dibuktikan. Empat keterangan itu biasanya sudah menyempitkan pilihan. Zat organik tak menguap mengarah ke kromatografi cair, zat menguap ke kromatografi gas, dan unsur ke spektrometri atom.

Kadar yang sangat rendah menuntut instrumen peka dan lingkungan bersih, sedangkan uji penapisan di lapangan dapat memakai cara sederhana asal keterbatasannya disebutkan. Tidak ada satu alat yang cocok untuk semua pertanyaan.

Seluruh angka yang dilaporkan sebaiknya disertai satuan dan basisnya, misalnya per kilogram produk basah, per gram produk kering, atau per liter cairan. Perbedaan basis ini dapat mengubah angka beberapa kali lipat dan menimbulkan salah tafsir bila dibandingkan dengan batas.

Satu hal yang sering terlupa adalah kestabilan analit dalam perjalanan. Sampel yang dikirim tanpa pendingin pada cuaca panas dapat berubah, sehingga waktu pengiriman, suhu, dan keadaan kemasan dicatat saat diterima laboratorium. Catatan itu membantu menjelaskan hasil yang tidak terduga.

Laboratorium juga menolak sampel yang tidak layak, misalnya wadah bocor atau tanpa identitas, daripada memberi angka yang tidak dapat dipertanggungjawabkan.

Sepanjang bab ini, bedakan tiga tingkat pernyataan: dugaan dari tampilan, petunjuk dari uji cepat, dan bukti dari analisis terkonfirmasi. Ketiganya berbeda bobot, dan komunikasi kepada masyarakat harus jujur tentang tingkat mana yang sedang disampaikan.

Di bagian berikut, lima kelompok analit dibahas satu per satu dengan pertanyaan yang sama: apa zatnya, bagaimana memisahkannya dari matriks, alat apa yang mengukurnya, dan apa arti angkanya bagi orang yang memakai produk atau terpapar zat tersebut.

## Pengawet

```visual
{"id": "pengawet", "jenis": "banding", "judul": "Pengawet lazim", "baris": ["Analisis"], "panel": [{"judul": "Benzoat", "nilai": ["HPLC UV; lebih aktif di pH asam"], "nada": "info"}, {"judul": "Sorbat", "nilai": ["HPLC UV; kapang dan khamir"], "nada": "good"}, {"judul": "Paraben", "nilai": ["HPLC, kosmetik"], "nada": "warn"}]}
```

**Pengawet** mencegah pertumbuhan mikroba. Ia diizinkan sampai batas tertentu menurut kategori produk, sehingga analisis bertujuan memastikan kadarnya tidak melebihi batas dan sesuai label.

```visual
{"id": "kalk_kadar", "jenis": "kalkulator", "judul": "Kadar dalam bahan", "input": [{"k": "c", "l": "Kadar ekstrak", "v": 8, "u": "mg/L"}, {"k": "v", "l": "Volume akhir", "v": 50, "u": "mL"}, {"k": "f", "l": "Pengenceran", "v": 5, "u": ""}, {"k": "w", "l": "Sampel", "v": 10, "u": "g"}], "langkah": [], "hasil": {"l": "mg/kg", "f": "c*v*f/w", "u": "mg/kg", "catatan": "mg per kg sama dengan µg per g."}, "contoh": [{"nama": "lain", "nilai": {"c": 4, "v": 100, "f": 1, "w": 2}}]}
```

```visual
{"id": "batas", "jenis": "kalkulator", "judul": "Persen terhadap batas", "input": [{"k": "k", "l": "Kadar terukur", "v": 450, "u": "mg/kg"}, {"k": "b", "l": "Batas", "v": 600, "u": "mg/kg"}], "langkah": [], "hasil": {"l": "% batas", "f": "k*100/b", "u": "%", "catatan": "Bandingkan peraturan kategori."}, "contoh": [{"nama": "lain", "nilai": {"k": 900, "b": 600}}]}
```

Asam benzoat dan asam sorbat adalah asam lemah. Bentuk yang tidak terionisasi lebih mudah menembus sel mikroba, sehingga keduanya bekerja baik pada produk asam seperti minuman buah dan kurang berguna pada produk netral. Sifat ini juga dipakai saat ekstraksi: diasamkan agar berpindah ke pelarut organik, atau dibasakan agar kembali ke air.

Penetapan dilakukan terutama dengan HPLC detektor UV, memakai larutan baku sebagai pembanding. Sampel minuman cukup disaring dan diencerkan, sedangkan saus atau kue perlu diekstrak dan dibersihkan dari lemak serta protein. Paraben pada kosmetik juga dipisahkan dengan HPLC karena beberapa jenis paraben sering dipakai bersama.

Kadar yang dilaporkan dalam miligram per kilogram dibandingkan dengan batas untuk kategori produk tersebut. Batas berbeda antar kategori, sehingga angka yang aman pada satu produk bisa melampaui batas pada produk lain.

Pelaporan pengawet menyebutkan jenis, kadar, metode, dan batas yang dipakai. Bila dua pengawet hadir bersamaan, peraturan dapat meminta penilaian gabungan, sehingga masing-masing tidak cukup dinilai sendiri.

Contoh hitung: ekstrak 50 mililiter dari 10 gram sampel dengan pengenceran lima kali terukur 8 miligram per liter. Kadar dalam sampel adalah 8 kali 50 kali 5 dibagi 10, yaitu 200 miligram per kilogram. Menuliskan setiap faktor membuat kesalahan mudah ditemukan saat diperiksa ulang.

Sorbat dan benzoat juga dapat terbentuk secara alami dalam sebagian bahan pangan dalam jumlah kecil, sehingga temuan kadar sangat rendah perlu ditafsirkan sebelum disimpulkan sebagai penambahan.

Jika dua metode memberi hasil berbeda, periksa dulu homogenitas sampel, kecukupan ekstraksi, dan kemurnian baku. Ketiganya adalah penyebab yang jauh lebih sering daripada kerusakan alat.

Pengawet yang berlebihan atau tidak tercantum di label merupakan pelanggaran, walaupun jenisnya diizinkan. Konsumen yang peka terhadap zat tertentu bergantung pada label yang benar untuk menghindarinya.

## Pewarna

```visual
{"id": "pewarna", "jenis": "banding", "judul": "Pewarna: boleh dan dilarang", "baris": ["Sikap"], "panel": [{"judul": "Pewarna makanan diizinkan", "nilai": ["ada batas kadar"], "nada": "good"}, {"judul": "Rhodamin B", "nilai": ["pewarna tekstil, dilarang di pangan dan kosmetik"], "nada": "bad"}, {"judul": "Metanil yellow", "nilai": ["pewarna tekstil, dilarang di pangan"], "nada": "bad"}]}
```

**Pewarna** dibagi antara yang diizinkan untuk pangan atau kosmetik dan pewarna industri yang dilarang. Rhodamin B dan metanil yellow adalah pewarna tekstil yang pernah disalahgunakan.

```visual
{"id": "klt_warna", "jenis": "alur", "judul": "Uji pewarna dengan KLT", "langkah": [{"t": "Ekstrak pewarna", "d": "serat wol atau pelarut", "nada": "info"}, {"t": "Totol sampel dan baku", "d": "", "nada": "warn"}, {"t": "Elusi", "d": "", "nada": "good"}, {"t": "Banding Rf dan warna", "d": "konfirmasi lanjut", "nada": "bad"}]}
```

Pewarna terlarang menarik karena murah, terang, dan tahan lama. Rhodamin B pernah ditemukan pada kerupuk, terasi, minuman, dan lipstik, sedangkan metanil yellow pada tahu dan makanan berwarna kuning. Warna yang terlalu mencolok, tidak merata, dan menempel pada tangan patut diperhatikan, tetapi tidak membuktikan apa pun.

Pada uji sederhana, pewarna diekstrak dengan pelarut atau diserap serat wol dalam suasana asam, lalu dilepaskan dan ditotolkan pada lempeng KLT bersama baku. Bercak dengan Rf dan warna yang sama dengan baku memberi dugaan, dan rhodamin tampak berpendar di bawah lampu UV. Konfirmasi dan penetapan kadar memakai HPLC atau LC-MS.

Hasil KLT dibaca dengan hati-hati, sebab dua pewarna berbeda bisa memiliki Rf berdekatan pada satu sistem pelarut. Mencoba sistem pelarut kedua atau memakai spektrum pada metode instrumen memperkecil kemungkinan salah kenal.

Selain pewarna terlarang, pewarna yang diizinkan juga punya batas. Campuran beberapa pewarna dipisahkan dengan HPLC memakai detektor yang merekam spektrum, sehingga tiap puncak dapat dicocokkan dengan bakunya. Pewarna alami seperti kurkumin atau antosianin berperilaku berbeda dan dapat rusak oleh cahaya serta pH.

Pewarna juga dapat tercampur dalam bumbu atau makanan olahan yang dibeli tanpa label, sehingga pengawasan lapangan biasanya memakai uji cepat lebih dulu lalu mengirim temuan mencurigakan ke laboratorium rujukan.

Nama dagang yang meyakinkan, kemasan bagus, atau harga mahal tidak menjamin suatu produk bebas pewarna terlarang, sehingga pemeriksaan tetap didasarkan pada pengujian.

Bila uji cepat menunjukkan dugaan positif, sampel yang sama disimpan tersegel untuk konfirmasi, bukan dibuang atau diuji berulang sampai habis. Menyisakan sebagian sampel memberi kesempatan pemeriksaan ulang oleh pihak lain.

## Logam berat

```visual
{"id": "logam", "jenis": "banding", "judul": "Logam berat dan instrumen", "baris": ["Cara"], "panel": [{"judul": "Timbal, kadmium", "nilai": ["AAS tungku atau ICP-MS"], "nada": "bad"}, {"judul": "Raksa", "nilai": ["uap dingin AAS"], "nada": "warn"}, {"judul": "Arsen", "nilai": ["hidrida AAS atau ICP-MS"], "nada": "info"}]}
```

**Logam berat** seperti timbal, kadmium, raksa, dan arsen beracun pada jumlah kecil dan menumpuk dalam tubuh, sehingga batasnya sangat rendah dan instrumennya harus peka.

```visual
{"id": "destruksi", "jenis": "alur", "judul": "Persiapan logam", "langkah": [{"t": "Timbang sampel", "d": "", "nada": "info"}, {"t": "Destruksi asam", "d": "basah atau gelombang mikro", "nada": "warn"}, {"t": "Encerkan, pakai blanko", "d": "", "nada": "good"}, {"t": "Ukur", "d": "", "nada": "bad"}]}
```

```visual
{"id": "kalk_logam", "jenis": "kalkulator", "judul": "Kadar logam dalam sampel", "input": [{"k": "c", "l": "Larutan", "v": 20, "u": "µg/L"}, {"k": "v", "l": "Volume", "v": 25, "u": "mL"}, {"k": "w", "l": "Sampel", "v": 0.5, "u": "g"}], "langkah": [], "hasil": {"l": "µg/g", "f": "c*v/1000/w", "u": "µg/g", "catatan": "Kurangi blanko dahulu."}, "contoh": [{"nama": "lain", "nilai": {"c": 40, "v": 50, "w": 1}}]}
```

Logam berat masuk produk dari bahan baku yang tercemar, pigmen, air, atau ditambahkan dengan sengaja. Karena matriks organik mengganggu pembakaran dan pengatoman, sampel umumnya didestruksi dengan asam pekat hingga tersisa larutan jernih. Destruksi dalam wadah tertutup dengan gelombang mikro mengurangi kehilangan unsur yang mudah menguap, seperti raksa dan arsen.

Ketelitian pada kadar renik ditentukan oleh kebersihan. Wadah dicuci asam, pereaksi berkemurnian tinggi dipakai, dan blanko pereaksi diproses bersama sampel. Tanpa blanko, logam dari pereaksi dapat dianggap berasal dari sampel.

Contoh hitung: larutan hasil destruksi 25 mililiter dari 0,5 gram sampel mengandung 20 mikrogram per liter. Jumlah logam dalam larutan 0,5 mikrogram, sehingga kadar dalam sampel 1 mikrogram per gram. Angka ini lalu dibandingkan dengan batas untuk produk tersebut.

Arsen perlu perhatian khusus karena bentuk kimianya memengaruhi racunnya. Arsen anorganik jauh lebih berbahaya daripada sebagian bentuk organik yang ada pada hasil laut, sehingga penetapan total saja kadang menyesatkan.

Pada teknik atomisasi, gangguan matriks dapat menekan atau menaikkan sinyal. Cara mengatasinya antara lain penambahan baku, pengubah matriks pada tungku, atau pengenceran. Perolehan kembali pada sampel sejenis membuktikan bahwa gangguan sudah terkendali.

Pada spektrometri massa berplasma, puncak dari ion gabungan dapat menyamar sebagai unsur yang dicari. Penggunaan isotop lain, sel tumbukan, atau baku internal membantu mengurangi salah baca.

Batas cemaran logam dalam kosmetik ditetapkan karena sedikit cemaran sulit dihindari sepenuhnya, sedangkan penambahan dengan sengaja tidak pernah diizinkan.

## Bahan terlarang kosmetik

```visual
{"id": "terlarang", "jenis": "pasangan", "judul": "Bahan terlarang di kosmetik", "pasangan": [{"a": "Merkuri", "b": "pemutih, merusak ginjal"}, {"a": "Hidrokuinon", "b": "pemutih, iritasi dan bercak"}, {"a": "Tretinoin", "b": "obat keras, teratogenik"}, {"a": "Deksametason", "b": "kortikosteroid, kulit menipis"}, {"a": "Rhodamin B", "b": "pewarna lipstik"}]}
```

Kosmetik ilegal sering diberi obat keras atau bahan beracun agar hasilnya tampak cepat. **Merkuri** menghambat pembentukan pigmen tetapi dapat merusak ginjal dan saraf.

```visual
{"id": "lapor", "jenis": "alur", "judul": "Bila temuan berbahaya", "langkah": [{"t": "Verifikasi hasil", "d": "", "nada": "warn"}, {"t": "Konfirmasi dengan metode lain", "d": "", "nada": "info"}, {"t": "Laporkan ke pihak berwenang", "d": "", "nada": "bad"}, {"t": "Edukasi masyarakat", "d": "", "nada": "good"}]}
```

Ciri yang patut dicurigai antara lain tanpa izin edar, tanpa daftar bahan atau nama produsen, warna atau bau logam yang tidak lazim, dan janji hasil dalam beberapa hari. Krim racikan tidak berlabel dan penjualan lewat jalur tidak resmi menambah risiko.

Hidrokuinon, tretinoin, dan kortikosteroid adalah zat yang punya tempat dalam pengobatan di bawah pengawasan dokter, tetapi tidak boleh dicampur diam-diam dalam kosmetik bebas. Pemakaian tanpa pengawasan dapat menyebabkan iritasi, bercak yang menetap, kulit menipis, jerawat, atau risiko pada kehamilan.

Penetapannya memakai HPLC untuk zat organik dan teknik uap dingin untuk raksa. Uji warna sederhana hanya berguna sebagai penapisan awal.

Pendekatan penapisan yang baik bersifat berjenjang: periksa kemasan dan izin edar, lakukan uji cepat bila ada, lalu kirim ke laboratorium untuk penetapan. Temuan uji cepat tidak dipakai sebagai satu-satunya dasar tuduhan.

Kosmetik dengan bahan terlarang sering tidak homogen, sehingga pengambilan sampel dari beberapa bagian wadah dan pengadukan sebelum penimbangan diperlukan agar hasil mewakili isi.

Sebagian penjual menyembunyikan bahan berbahaya dengan memberi label bahan alami. Label bukan bukti isi, dan hanya pengujian yang dapat memastikannya.

Setelah produk dipastikan berbahaya, pelaporan cepat membantu mencegah korban baru.

Krim dan lipstik yang dipakai setiap hari memberi paparan kecil tetapi berulang, sehingga bahaya tidak diukur dari satu kali pemakaian saja melainkan dari lamanya pemakaian.

## Analisis toksikologi

```visual
{"id": "skrining", "jenis": "skema", "judul": "Toksikologi bertahap: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"cepat, peka\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Skrining</text></g><g data-tip=\"spesifik\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Konfirmasi</text></g><g data-tip=\"konteks klinis\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tafsir</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga tahap"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"cepat, peka\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Skrining</text></g><g data-tip=\"spesifik\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Konfirmasi</text></g><g data-tip=\"konteks klinis\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tafsir</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Imunoasai"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"cepat, peka\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Skrining</text></g><g data-tip=\"spesifik\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Konfirmasi</text></g><g data-tip=\"konteks klinis\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tafsir</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["LC-MS atau GC-MS"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"cepat, peka\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Skrining</text></g><g data-tip=\"spesifik\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Konfirmasi</text></g><g data-tip=\"konteks klinis\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tafsir</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Jangan sendiri"]}]}
```

```visual
{"id": "spesimen", "jenis": "banding", "judul": "Spesimen toksikologi", "baris": ["Kegunaan"], "panel": [{"judul": "Darah", "nilai": ["kadar terkini"], "nada": "good"}, {"judul": "Urine", "nilai": ["jendela deteksi lebih panjang"], "nada": "info"}, {"judul": "Rambut", "nilai": ["paparan jangka lama"], "nada": "warn"}]}
```

```visual
{"id": "rantai", "jenis": "alur", "judul": "Rantai pembuktian", "langkah": [{"t": "Ambil dan segel", "d": "", "nada": "info"}, {"t": "Catat tiap serah terima", "d": "", "nada": "warn"}, {"t": "Analisis dengan kontrol", "d": "", "nada": "good"}, {"t": "Laporkan dengan batasan", "d": "", "nada": "bad"}]}
```

Analisis toksikologi menjawab apakah suatu zat ada dalam tubuh dan berapa banyak. Skrining dilakukan dulu karena cepat, lalu hasil positif dikonfirmasi dengan metode yang spesifik.

> [!klinis] Tanya produk yang dipakai
> Riwayat kosmetik, jamu, dan makanan jajanan sering menjadi petunjuk yang terlewat.

> [!warning] Hasil skrining
> Skrining positif belum membuktikan paparan; perlu konfirmasi.

Imunoasai skrining mengenali golongan zat, bukan satu molekul tertentu. Obat yang strukturnya mirip dapat bereaksi silang dan memberi positif palsu, sedangkan zat baru atau kadar rendah dapat terlewat. Konfirmasi dengan spektrometri massa mengidentifikasi zatnya secara spesifik dan mengukur kadarnya.

Waktu pengambilan spesimen sangat menentukan. Sebagian zat cepat hilang dari darah tetapi masih terdeteksi di urine, sehingga hasil negatif harus ditafsirkan bersama waktu paparan. Pada kasus yang mungkin berkaitan dengan hukum, setiap perpindahan spesimen dicatat, wadah disegel, dan sebagian disisihkan untuk pemeriksaan ulang.

Hasil kadar tidak berdiri sendiri. Kondisi pasien, toleransi, waktu sejak paparan, dan zat lain yang dikonsumsi menentukan artinya, sehingga penanganan pasien tidak menunggu hasil laboratorium bila gejalanya sudah mengancam.

Kontrol positif dan negatif diproses bersama sampel agar kegagalan reagen atau kontaminasi segera tampak. Pada obat yang mudah menguap seperti alkohol, wadah diisi penuh dan ditutup rapat agar tidak hilang sebelum diukur.

Laporan toksikologi yang baik menyebut spesimen, waktu pengambilan, metode skrining dan konfirmasi, batas lapor, serta keterbatasannya. Hasil negatif berarti tidak terdeteksi pada batas tersebut, bukan berarti mustahil terpapar.

Jika seluruh pemeriksaan negatif tetapi gejala menetap, penyebab lain tetap dicari, misalnya penyakit ginjal yang tidak berkaitan dengan produk, obat bebas, atau jamu yang belum disebutkan.

Hasil analisis yang baik selalu dapat diulang oleh laboratorium lain dari sampel yang disisihkan.

## Penerapan: kembali ke krim pemutih

Bengkak dan urine berbusa mengarah pada gangguan ginjal, dan krim pemutih tanpa izin dengan hasil cepat patut dicurigai mengandung merkuri. Krim dihentikan, fungsi ginjal diperiksa, produk diamankan sebagai barang bukti, dan kadar merkuri diperiksa pada produk serta spesimen pasien.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: krim pemutih", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Pasien dengan bengkak dan urine berbusa memakai krim pemutih tanpa izin edar. Langkah?", "opsi": [{"t": "Hentikan krim, periksa ginjal, amankan produk untuk uji merkuri", "ke": "b"}, {"t": "Lanjutkan krim dan beri diuretik", "ke": "x1"}, {"t": "Buang krimnya", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Paparan terus berlanjut.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Bukti hilang.", "nada": "bad"}, "b": {"tanya": "Skrining merkuri positif. Berikutnya?", "opsi": [{"t": "Konfirmasi kuantitatif, tata laksana, lapor", "ke": "c"}, {"t": "Cukup skrining", "ke": "x3"}]}, "x3": {"hasil": "Keliru", "alasan": "Perlu konfirmasi.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Laporkan produk ke pengawas.", "nada": "good"}}}
```

Temuan pada satu pasien dapat mewakili banyak pengguna lain. Setelah dikonfirmasi, produk dilaporkan ke pengawas agar dapat ditarik, dan keluarga yang ikut memakai atau terpapar disarankan diperiksa. Pendekatan yang tidak menyalahkan membuat pasien lebih terbuka menyebutkan produk yang dipakai.

Pemeriksaan raksa dapat dilakukan pada urine untuk paparan anorganik, sedangkan darah lebih mencerminkan paparan yang baru. Menafsirkannya memerlukan nilai rujukan laboratorium dan riwayat konsumsi ikan atau pekerjaan.

Pada pasien ini, gejala ginjal dipantau bersama kadar raksa, dan perbaikan diharapkan setelah paparan dihentikan walaupun bisa memakan waktu lama.

Pasien juga dijelaskan mengapa pemeriksaan ulang diperlukan, sehingga tidak menyimpulkan sendiri bahwa satu hasil sudah cukup.

Semua informasi itu dicatat dalam rekam medis bersama nama produk, lama pemakaian, dan cara memperoleh, karena data tersebut berguna untuk penelusuran dan pemantauan selanjutnya.

## Sudut Dokter

Dokter menanyakan produk yang dipakai, mengenali pola keracunan kronis, memesan pemeriksaan yang tepat, dan tidak menafsirkan satu hasil skrining sebagai kesimpulan.

Hasil yang tampak menakutkan pada angka mutlak belum tentu berbahaya, sehingga selalu dibandingkan dengan batas, asupan yang wajar, dan kelompok yang rentan seperti anak dan ibu hamil.

Apoteker dapat menunjukkan cara memeriksa nomor izin edar pada laman resmi pengawas sebelum membeli, dan menyarankan kemasan serta struk disimpan bila timbul keluhan.

Di apotek, pertanyaan sederhana tentang produk pemutih atau pelangsing yang dipakai dapat membuka petunjuk penting tanpa membuat pelanggan merasa diadili.

## Sudut Apoteker

Apoteker mengedukasi masyarakat memeriksa izin edar, membantu pelaporan produk berbahaya, dan memahami cara pengambilan sampel yang menjaga bukti.

## Pola kasus high-yield {highyield}

- Matriks rumit: ekstraksi penting.
- Benzoat aktif pada pH asam.
- Rhodamin B dilarang.
- Logam berat: destruksi lalu AAS.
- Krim pemutih cepat: curiga merkuri.
- Skrining lalu konfirmasi.

## Flashcard {kartu}

- [pengawet] Apa fungsi utama suatu pengawet? :: Cegah pertumbuhan mikroba
- [pengawet] Apa pengawet minuman pH asam? :: Natrium benzoat (benzoat)
- [pengawet] Apa pengawet anti kapang khamir? :: Asam sorbat (sorbat)
- [pengawet] Apa pengawet sering dalam kosmetik? :: Paraben (metil, propil)
- [pengawet] Apa instrumen lazim penetapan pengawet? :: HPLC detektor UV
- [pengawet] Apa dasar izin kadar pengawet? :: Batas peraturan kategori
- [pengawet] Apa bentuk benzoat paling aktif? :: Bentuk asam takterion
- [pengawet] Apa satuan setara mg/kg lain? :: Mikrogram per gram
- [pewarna] Apa pewarna tekstil merah terlarang? :: Rhodamin B (merah)
- [pewarna] Apa pewarna tekstil kuning terlarang? :: Metanil yellow (kuning)
- [pewarna] Apa cara ekstrak pewarna klasik? :: Serat benang wol
- [pewarna] Apa teknik saring pewarna sederhana? :: Kromatografi lapis tipis
- [pewarna] Apa pembanding dalam KLT pewarna? :: Baku pewarna standar
- [pewarna] Apa konfirmasi lanjut pewarna terlarang? :: HPLC atau LC-MS
- [pewarna] Apa ciri pendar rhodamin lampu? :: Berfluoresensi di UV
- [pewarna] Apa syarat pewarna pangan diizinkan? :: Sesuai daftar batas
- [logam berat] Apa instrumen logam runut lazim? :: AAS atau ICP-MS
- [logam berat] Apa teknik khusus untuk raksa? :: Uap dingin AAS
- [logam berat] Apa teknik khusus untuk arsen? :: Generasi hidrida AAS
- [logam berat] Apa langkah hancurkan matriks organik? :: Destruksi asam (digesti)
- [logam berat] Apa kontrol kontaminasi pereaksi logam? :: Larutan blanko pereaksi
- [logam berat] Apa alat destruksi cepat tertutup? :: Gelombang mikro tertutup
- [logam berat] Apa sifat logam berat tubuh? :: Menumpuk (akumulasi)
- [logam berat] Apa contoh empat logam berbahaya? :: Pb, Cd, Hg, As
- [bahan terlarang kosmetik] Apa zat pemutih rusak ginjal? :: Merkuri (air raksa)
- [bahan terlarang kosmetik] Apa zat pemutih picu bercak? :: Hidrokuinon tanpa pengawasan
- [bahan terlarang kosmetik] Apa retinoid keras teratogenik kosmetik? :: Tretinoin (asam retinoat)
- [bahan terlarang kosmetik] Apa steroid penipis kulit krim? :: Deksametason (kortikosteroid)
- [bahan terlarang kosmetik] Apa pewarna terlarang pada lipstik? :: Rhodamin B (merah)
- [bahan terlarang kosmetik] Apa dicek sebelum beli kosmetik? :: Nomor izin edar
- [bahan terlarang kosmetik] Apa tanda krim patut dicurigai? :: Hasil terlalu cepat
- [bahan terlarang kosmetik] Apa instansi pengawas kosmetik Indonesia? :: BPOM (badan pengawas)
- [analisis toksikologi] Apa tahap pertama uji toksikologi? :: Skrining cepat peka
- [analisis toksikologi] Apa tahap setelah skrining positif? :: Konfirmasi metode spesifik
- [analisis toksikologi] Apa metode skrining cepat lazim? :: Imunoasai (antibodi)
- [analisis toksikologi] Apa metode konfirmasi rujukan baku? :: LC-MS atau GC-MS
- [analisis toksikologi] Apa spesimen paparan jangka lama? :: Rambut (keratin)
- [analisis toksikologi] Apa spesimen jendela deteksi panjang? :: Urine dibanding darah
- [analisis toksikologi] Apa catatan serah terima spesimen? :: Rantai pembuktian (custody)
- [analisis toksikologi] Apa sebab positif palsu skrining? :: Reaksi silang antibodi
