<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menghitung risiko relatif dan odds ratio dari tabel dua kali dua.
- Menghitung risiko atribut dan jumlah yang perlu dipapar agar satu celaka.
- Membedakan bias seleksi dan bias informasi.
- Mengenali perancu dan cara menanganinya.
- Menimbang apakah suatu hubungan layak disebut sebab akibat.

## Kasus pembuka

Sebuah laporan menyebut pemakai obat penekan asam lambung dua kali lebih sering terkena radang paru. Keluarga pasien lansia bertanya apakah obat ibunya harus dihentikan.

Sebelum menjawab, apa saja yang harus diperiksa dari angka "dua kali" itu?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Risiko dan bias", "d": "membaca hasil", "anak": [{"t": "RR dan OR", "d": "rasio", "anak": [{"t": "Kekuatan"}]}, {"t": "Atribut", "d": "selisih", "anak": [{"t": "NNH"}]}, {"t": "Bias", "d": "galat", "anak": [{"t": "Seleksi"}]}, {"t": "Perancu", "d": "faktor lain", "anak": [{"t": "Acak"}]}, {"t": "Kausal", "d": "sebab", "anak": [{"t": "Kriteria"}]}]}}
```

Angka hasil penelitian tidak berbicara sendiri. Rasio yang besar bisa menyesatkan bila kejadiannya sangat jarang, dan hubungan yang tampak nyata bisa berasal dari cara orang dipilih, cara data dikumpulkan, atau faktor ketiga yang tidak diperhatikan.

Bab ini mengajarkan tiga hal berurutan: menghitung ukurannya, mencurigai sumber kesalahannya, lalu menilai apakah hubungan itu pantas disebut sebab.

Anggap tiap hasil penelitian sebagai klaim yang perlu diperiksa, bukan vonis. Pemeriksaan yang sama berlaku untuk hasil yang menyenangkan maupun yang menakutkan.

Cara terbaik mempelajari bab ini ialah membawa satu contoh angka dan mengolahnya dengan semua cara. Ambil seribu pemakai dan seribu bukan pemakai, tentukan berapa yang sakit di tiap kelompok, lalu hitung risiko, rasio, selisih, dan kebalikan selisihnya. Setelah itu ubah risiko dasarnya menjadi sangat kecil dan perhatikan mana yang berubah banyak dan mana yang tetap.

Latihan semacam itu memperlihatkan bahwa satu kumpulan data dapat diceritakan dengan cara yang terdengar menakutkan atau menenangkan. Tugas tenaga kesehatan ialah memilih cara yang jujur dan menyebutkan keduanya, terutama saat berbicara dengan pasien dan keluarganya.

Perlu diingat juga bahwa semua ukuran ini berlaku untuk jangka waktu tertentu. Risiko sepuluh per seribu dalam satu bulan sangat berbeda dengan sepuluh per seribu dalam sepuluh tahun, sehingga lama pengamatan selalu ikut disebut.

Lima bagian bab ini saling bersambung. Dua bagian pertama menjawab seberapa besar, dua bagian berikutnya menjawab seberapa bisa dipercaya, dan bagian terakhir menjawab apa artinya bagi tindakan. Bila Anda tersesat di tengah jalan, kembalilah ke tiga pertanyaan itu.

## Risiko relatif dan odds

```visual
{"id": "tabel", "jenis": "pasangan", "judul": "Sel tabel dua kali dua", "pasangan": [{"a": "Sel a", "b": "terpapar sakit"}, {"a": "Sel b", "b": "terpapar sehat"}, {"a": "Sel c", "b": "tak terpapar sakit"}, {"a": "Sel d", "b": "tak terpapar sehat"}, {"a": "Odds ratio", "b": "ad dibagi bc"}]}
```

Data paparan dan luaran paling mudah disusun dalam tabel dua kali dua. Sel a berisi orang terpapar yang sakit, sel b terpapar yang sehat, sel c tak terpapar yang sakit, dan sel d tak terpapar yang sehat.

```visual
{"id": "hitung_rr", "jenis": "alur", "judul": "Menghitung risiko relatif", "langkah": [{"t": "Risiko kelompok terpapar", "d": "", "nada": "info"}, {"t": "Risiko kelompok pembanding", "d": "", "nada": "info"}, {"t": "Bagi keduanya", "d": "", "nada": "warn"}, {"t": "Baca bersama rentang", "d": "", "nada": "good"}]}
```

**Risiko** adalah proporsi orang yang mengalami kejadian dalam waktu tertentu. **Risiko relatif** adalah risiko kelompok terpapar dibagi risiko kelompok pembanding. Bila risiko pemakai dua puluh per seribu dan bukan pemakai sepuluh per seribu, risiko relatifnya dua.

```visual
{"id": "kalk_rr", "jenis": "kalkulator", "judul": "Risiko relatif dikali sepuluh", "input": [{"k": "a", "l": "Risiko terpapar", "v": 20, "u": "per 1000"}, {"k": "b", "l": "Risiko pembanding", "v": 10, "u": "per 1000"}], "langkah": [], "hasil": {"l": "RR x10", "f": "a*10/b", "u": "x10", "catatan": "Rasio dua risiko."}, "contoh": [{"nama": "lain", "nilai": {"a": 15, "b": 5}}]}
```

**Odds** adalah peluang terjadi dibagi peluang tidak terjadi. **Odds ratio** membandingkan odds dua kelompok, dan dari tabel dihitung sebagai a dikali d dibagi b dikali c. Ia dipakai pada kasus kontrol karena risiko tidak dapat dihitung di sana.

Bila kejadian jarang, odds ratio mendekati risiko relatif. Bila kejadian sering, odds ratio menjauh dari satu lebih jauh daripada risiko relatif, sehingga jangan dibaca sebagai "sekian kali lebih berisiko".

```visual
{"id": "arti_rr", "jenis": "banding", "judul": "Membaca nilai rasio", "baris": ["Arti"], "panel": [{"judul": "Sama satu", "nilai": ["tidak ada hubungan"], "nada": "info"}, {"judul": "Lebih dari satu", "nilai": ["risiko lebih tinggi"], "nada": "bad"}, {"judul": "Kurang dari satu", "nilai": ["tampak melindungi"], "nada": "good"}]}
```

```visual
{"id": "rentang", "jenis": "banding", "judul": "Rentang kepercayaan rasio", "baris": ["Baca"], "panel": [{"judul": "Tak memuat satu", "nilai": ["hubungan bermakna statistik"], "nada": "good"}, {"judul": "Memuat satu", "nilai": ["belum meyakinkan"], "nada": "warn"}, {"judul": "Sangat lebar", "nilai": ["data sedikit"], "nada": "bad"}]}
```

Angka titik perlu ditemani **rentang kepercayaan**. Bila rentang memuat angka satu, data belum cukup untuk menyatakan ada hubungan. Rentang yang sempit menandakan ketelitian, bukan bebas bias.

Contoh lengkap: dari dua ratus pemakai, dua puluh sakit dan seratus delapan puluh tidak. Dari dua ratus bukan pemakai, sepuluh sakit dan seratus sembilan puluh tidak. Risiko pemakai sepuluh persen, risiko bukan pemakai lima persen, sehingga risiko relatifnya dua.

Odds pemakai ialah dua puluh dibagi seratus delapan puluh, sedangkan odds bukan pemakai sepuluh dibagi seratus sembilan puluh. Odds rationya sekitar dua koma satu, sedikit lebih jauh dari satu daripada risiko relatif karena kejadiannya tidak sangat jarang.

Pada kasus kontrol, baris dan kolom dibaca dari arah berbeda: peneliti mengambil orang sakit dan tidak sakit lalu melihat siapa yang terpapar. Untungnya hasil perkalian silang ad dibagi bc memberi angka yang sama dari arah mana pun, itulah sebabnya odds ratio dapat dipakai di sana.

Ada juga rasio hazard dari analisis waktu sampai kejadian. Ia membandingkan laju kejadian sepanjang pengamatan dan memperhitungkan peserta yang keluar sebelum mengalami kejadian. Cara membacanya terhadap angka satu sama seperti rasio lain.

Rasio di bawah satu, misalnya nol koma tujuh, berarti risiko kelompok terpapar tujuh puluh persen dari pembanding, atau berkurang tiga puluh persen secara relatif.

Saat membaca laporan, periksa apa yang dipakai sebagai pembanding. Rasio terhadap orang yang tidak memakai obat apa pun menjawab pertanyaan berbeda dari rasio terhadap pemakai obat lain untuk keluhan yang sama. Yang kedua biasanya lebih dekat dengan pilihan yang benar-benar dihadapi di klinik.

Periksa pula apakah luaran yang dilaporkan penting bagi pasien. Rasio besar untuk perubahan angka laboratorium yang tidak menimbulkan keluhan tidak sama beratnya dengan rasio kecil untuk perawatan di rumah sakit.

## Risiko atribut

```visual
{"id": "dua", "jenis": "banding", "judul": "Rasio dan selisih", "baris": ["Pertanyaan"], "panel": [{"judul": "Rasio", "nilai": ["berapa kali lipat"], "nada": "info"}, {"judul": "Selisih", "nilai": ["berapa tambahan kasus"], "nada": "warn"}, {"judul": "NNH", "nilai": ["berapa dipapar agar satu celaka"], "nada": "bad"}]}
```

**Risiko atribut** atau selisih risiko adalah risiko terpapar dikurangi risiko pembanding. Ia menjawab berapa tambahan kasus yang mungkin disebabkan paparan, bila hubungan itu memang sebab akibat.

```visual
{"id": "kalk_ar", "jenis": "kalkulator", "judul": "Risiko atribut dan NNH", "input": [{"k": "a", "l": "Risiko terpapar", "v": 30, "u": "per 1000"}, {"k": "b", "l": "Risiko pembanding", "v": 10, "u": "per 1000"}], "langkah": [], "hasil": {"l": "Tambahan per 1000", "f": "a-b", "u": "per 1000", "catatan": "Selisih risiko."}, "contoh": [{"nama": "lain", "nilai": {"a": 25, "b": 5}}]}
```

Kebalikan selisih risiko menghasilkan **jumlah yang perlu dipapar agar satu celaka** atau NNH. Bila selisih dua puluh per seribu, satu kasus tambahan muncul untuk tiap lima puluh pemakai.

```visual
{"id": "kalk_nnh", "jenis": "kalkulator", "judul": "Jumlah perlu dicelakai", "input": [{"k": "s", "l": "Selisih risiko", "v": 20, "u": "per 1000"}], "langkah": [], "hasil": {"l": "NNH", "f": "1000/s", "u": "orang", "catatan": "Seribu dibagi selisih."}, "contoh": [{"nama": "lain", "nilai": {"s": 5}}]}
```

Perbedaan cara pandang ini penting. Risiko relatif dua terdengar menakutkan, tetapi bila risiko dasarnya satu per sejuta, tambahan kasusnya hanya satu per sejuta. Sebaliknya rasio kecil pada kejadian umum dapat berarti ribuan kasus tambahan.

Keputusan klinis menimbang NNH bersama jumlah yang perlu diobati agar satu mendapat manfaat. Obat layak bila manfaat jauh lebih sering daripada bahaya serius.

Selain itu ada risiko atribut populasi, yaitu bagian kejadian di seluruh masyarakat yang berkaitan dengan paparan. Ia bergantung pada seberapa banyak orang memakai obat itu, sehingga obat dengan risiko kecil tetapi dipakai luas bisa berdampak besar.

Misalkan dua obat masing-masing mempunyai risiko relatif dua untuk perdarahan. Pada pasien muda risiko dasarnya satu per seribu, sehingga tambahannya satu per seribu dan NNH seribu. Pada lansia risiko dasarnya dua puluh per seribu, sehingga tambahannya dua puluh per seribu dan NNH hanya lima puluh. Rasio sama, dampaknya jauh berbeda.

Karena itu keputusan untuk pasien tertentu memerlukan perkiraan risiko dasar pasien tersebut, dari usia, penyakit penyerta, dan riwayatnya. Rasio dari studi lalu diterapkan pada angka dasar itu.

Untuk manfaat, padanannya ialah jumlah yang perlu diobati atau NNT, dihitung sebagai satu dibagi penurunan risiko. Bila NNT dua puluh dan NNH dua ribu, dari setiap dua ribu pemakai kira-kira seratus terbantu dan satu dirugikan. Beratnya bahaya dan manfaat tetap perlu ditimbang, karena satu kematian tidak setara dengan satu keluhan ringan.

Selisih risiko hanya bermakna sebagai tambahan akibat obat bila hubungan itu memang sebab akibat. Pada hubungan yang dirancukan, angkanya tidak menggambarkan apa yang terjadi bila obat dihentikan.

NNH juga bergantung pada lama pemakaian. Angka dari studi satu tahun tidak boleh disamakan dengan angka untuk pemakaian satu minggu, apalagi bila bahayanya baru muncul setelah lama.

Saat membandingkan dua obat, pastikan angka NNT dan NNH dihitung dari pembanding, lama, dan kelompok pasien yang serupa. Tanpa itu, deretan angka tampak rapi tetapi tidak bisa dibandingkan.

## Bias seleksi dan informasi

```visual
{"id": "bias_s", "jenis": "skema", "judul": "Tiga sumber galat: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"siapa masuk\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Seleksi</text></g><g data-tip=\"bagaimana diukur\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Informasi</text></g><g data-tip=\"faktor lain\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Perancu</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga sumber"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"siapa masuk\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Seleksi</text></g><g data-tip=\"bagaimana diukur\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Informasi</text></g><g data-tip=\"faktor lain\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Perancu</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "warn", "butir": ["Seleksi"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"siapa masuk\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Seleksi</text></g><g data-tip=\"bagaimana diukur\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Informasi</text></g><g data-tip=\"faktor lain\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Perancu</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Informasi"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"siapa masuk\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Seleksi</text></g><g data-tip=\"bagaimana diukur\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Informasi</text></g><g data-tip=\"faktor lain\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Perancu</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "bad", "butir": ["Perancu"]}]}
```

**Bias** adalah kesalahan sistematik yang membuat hasil condong ke satu arah. Berbeda dengan kebetulan, bias tidak hilang walaupun jumlah pasien diperbesar.

```visual
{"id": "kesan", "jenis": "banding", "judul": "Galat acak dan sistematik", "baris": ["Sifat"], "panel": [{"judul": "Acak", "nilai": ["berkurang bila sampel besar"], "nada": "info"}, {"judul": "Bias", "nilai": ["tidak hilang walau sampel besar"], "nada": "bad"}, {"judul": "Perancu", "nilai": ["perlu rancangan atau analisis"], "nada": "warn"}]}
```

**Bias seleksi** muncul bila cara orang masuk atau bertahan dalam studi berkaitan dengan paparan dan luaran sekaligus. Contohnya kontrol diambil dari poli yang pasiennya jarang memakai obat yang diteliti.

**Bias informasi** muncul dari cara mengukur yang berbeda atau keliru. Ingatan orang sakit lebih tajam, pewawancara yang tahu status pasien bertanya lebih dalam, dan pemakai obat yang diperiksa lebih sering lebih mudah ditemukan sakitnya.

```visual
{"id": "jenis_bias", "jenis": "pasangan", "judul": "Jenis bias", "pasangan": [{"a": "Seleksi", "b": "kelompok tak sebanding"}, {"a": "Ingatan", "b": "kasus mengingat lebih"}, {"a": "Pewawancara", "b": "cara bertanya beda"}, {"a": "Deteksi", "b": "diperiksa lebih sering"}, {"a": "Hilang pantau", "b": "yang pergi berbeda"}]}
```

```visual
{"id": "kontrol_bias", "jenis": "alur", "judul": "Mencegah bias", "langkah": [{"t": "Definisi seragam", "d": "", "nada": "info"}, {"t": "Pemilihan dari populasi sama", "d": "", "nada": "info"}, {"t": "Pembutaan penilai", "d": "", "nada": "warn"}, {"t": "Pantau kelengkapan", "d": "", "nada": "good"}]}
```

Kesalahan klasifikasi yang terjadi sama besar di kedua kelompok cenderung mengaburkan hubungan menuju satu. Kesalahan yang berbeda antarkelompok bisa menaikkan atau menurunkan hasil secara tidak terduga.

Bayangkan studi tentang obat nyeri dan gangguan lambung. Bila peserta direkrut dari poli lambung, orang dengan keluhan lambung akan berlimpah di kedua kelompok dan hubungan menjadi kabur. Bila yang direkrut hanya karyawan yang masih bekerja, orang yang sudah sakit berat tidak ikut, sehingga risikonya tampak lebih kecil daripada di masyarakat.

Bias juga dapat muncul karena orang yang tidak tahan obat berhenti lebih awal. Yang tersisa ialah mereka yang cocok, sehingga obat tampak lebih aman pada pemakai lama. Memulai pengamatan dari pemakai baru mengurangi masalah ini.

Pada sisi pengukuran, definisi yang seragam, alat yang sama, dan penilai yang tidak tahu kelompok peserta adalah pencegah utama. Bila mengandalkan ingatan, bantuan berupa daftar obat bergambar atau catatan apotek meningkatkan ketepatan.

Bias sulit diperbaiki setelah data terkumpul. Karena itu pertanyaan tentang bias diajukan saat studi dirancang, dan saat membaca laporan kita mencari apakah penulis sudah melakukannya.

Satu cara memeriksa bias ialah memakai luaran pembanding yang secara masuk akal tidak mungkin disebabkan obat, misalnya patah tulang jari pada studi tentang obat batuk. Bila luaran itu juga tampak meningkat, ada sesuatu dalam cara pemilihan atau pengukuran yang perlu dicurigai.

## Perancu

```visual
{"id": "perancu_s", "jenis": "skema", "judul": "Segitiga perancu: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"obat\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Paparan</text></g><g data-tip=\"faktor ketiga\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Perancu</text></g><g data-tip=\"penyakit\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Luaran</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Hubungan tiga arah"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"obat\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Paparan</text></g><g data-tip=\"faktor ketiga\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Perancu</text></g><g data-tip=\"penyakit\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Luaran</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Paparan"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"obat\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Paparan</text></g><g data-tip=\"faktor ketiga\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Perancu</text></g><g data-tip=\"penyakit\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Luaran</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "bad", "butir": ["Faktor ketiga"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"obat\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Paparan</text></g><g data-tip=\"faktor ketiga\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Perancu</text></g><g data-tip=\"penyakit\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Luaran</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "warn", "butir": ["Luaran"]}]}
```

**Perancu** adalah faktor yang berhubungan dengan paparan dan juga memengaruhi luaran, serta bukan bagian dari jalur sebab antara keduanya. Merokok misalnya dapat memengaruhi penyakit paru dan berkaitan dengan kebiasaan memakai obat tertentu.

```visual
{"id": "indikasi", "jenis": "alur", "judul": "Perancu karena indikasi", "langkah": [{"t": "Pasien lebih sakit", "d": "", "nada": "bad"}, {"t": "Lebih sering diberi obat", "d": "", "nada": "warn"}, {"t": "Lebih sering mengalami luaran", "d": "", "nada": "bad"}, {"t": "Obat tampak bersalah", "d": "", "nada": "info"}]}
```

Dalam penelitian obat, bentuk terpenting ialah **perancu karena indikasi**: alasan obat diberikan ikut menentukan hasil. Pasien yang lebih sakit lebih mungkin menerima obat dan lebih mungkin mengalami kejadian buruk.

```visual
{"id": "atasi", "jenis": "banding", "judul": "Mengatasi perancu", "baris": ["Tahap"], "panel": [{"judul": "Rancangan", "nilai": ["acak, batasi, cocokkan"], "nada": "good"}, {"judul": "Analisis", "nilai": ["stratifikasi, regresi"], "nada": "info"}, {"judul": "Sisa", "nilai": ["perancu tak terukur"], "nada": "bad"}]}
```

Penanganannya dimulai saat merancang: pengacakan, pembatasan peserta, atau pencocokan. Saat menganalisis dipakai stratifikasi atau regresi. Perancu yang tidak diukur tidak bisa disesuaikan, sehingga selalu mungkin tersisa.

Cara mengenalinya sederhana: bandingkan hasil kasar dengan hasil setelah disesuaikan. Bila keduanya jauh berbeda, faktor yang disesuaikan kemungkinan merancukan.

Contoh klasik perancu: pembawa korek api tampak lebih sering terkena kanker paru. Korek api tidak menyebabkan apa pun; merokok berkaitan dengan membawa korek dan menyebabkan kanker. Bila data dipisah antara perokok dan bukan perokok, hubungan korek api dengan kanker menghilang. Pemisahan itulah stratifikasi.

Faktor yang berada di jalur sebab bukan perancu. Bila obat menurunkan tekanan darah dan penurunan tekanan darah mengurangi stroke, menyesuaikan tekanan darah akan menghapus sebagian efek obat yang justru ingin diukur.

Kadang perancu bekerja ke arah sebaliknya dan menyembunyikan hubungan. Obat yang lebih sering diberikan kepada orang sehat dapat tampak melindungi walaupun sebenarnya tidak, sebagian karena pemakainya lebih rajin menjaga kesehatan.

Perancu berbeda dengan pengubah efek. Bila pengaruh obat benar-benar berbeda pada lansia dan dewasa muda, perbedaan itu bukan galat yang harus dibuang, melainkan temuan yang perlu dilaporkan terpisah.

Penyesuaian statistik tidak boleh dilakukan sembarangan. Memasukkan semua variabel yang tersedia dapat memunculkan masalah baru. Pilihan variabel sebaiknya didasarkan pada pengetahuan tentang hubungan sebab, dan ditentukan sebelum melihat hasil.

Skor kecenderungan adalah cara lain: dihitung peluang tiap pasien menerima obat berdasarkan cirinya, lalu pasien dengan skor serupa dibandingkan. Cara ini menyeimbangkan faktor yang tercatat, tetapi tetap tidak menjangkau yang tidak tercatat.

## Kausalitas

```visual
{"id": "kriteria", "jenis": "pasangan", "judul": "Pertimbangan sebab akibat", "pasangan": [{"a": "Waktu", "b": "paparan mendahului"}, {"a": "Kekuatan", "b": "hubungan besar"}, {"a": "Dosis respons", "b": "makin banyak makin sering"}, {"a": "Konsistensi", "b": "berulang di studi lain"}, {"a": "Masuk akal", "b": "ada mekanisme"}]}
```

Hubungan statistik bukan bukti sebab. Untuk menimbangnya dipakai beberapa pertimbangan yang dikenal dari Bradford Hill: urutan waktu, kekuatan hubungan, hubungan dosis dengan respons, konsistensi antarstudi, dan masuk akal secara biologis.

Urutan waktu adalah syarat yang tidak bisa ditawar: penyebab harus mendahului akibat. Pertimbangan lain memperkuat keyakinan tetapi tidak satu pun wajib.

```visual
{"id": "naranjo", "jenis": "alur", "judul": "Menilai satu kasus efek samping", "langkah": [{"t": "Waktu kejadian sesuai", "d": "", "nada": "info"}, {"t": "Membaik saat dihentikan", "d": "", "nada": "info"}, {"t": "Kambuh bila diberi lagi", "d": "", "nada": "warn"}, {"t": "Singkirkan sebab lain", "d": "", "nada": "good"}]}
```

Untuk satu pasien, dipakai penilaian kemungkinan efek samping, misalnya skala Naranjo yang menanyakan waktu kejadian, perbaikan setelah obat dihentikan, kekambuhan bila diberikan lagi, dan adanya sebab lain.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Hubungan obat dan penyakit tampak. Periksa apa dulu?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Mungkinkah kebetulan (rentang memuat satu)?", "opsi": [{"t": "Ya", "ke": "x"}, {"t": "Tidak", "ke": "b"}]}, "x": {"hasil": "Data belum cukup", "alasan": "Perbesar studi.", "nada": "warn"}, "b": {"tanya": "Adakah bias pemilihan atau pengukuran?", "opsi": [{"t": "Ya", "ke": "y"}, {"t": "Tidak", "ke": "c"}]}, "y": {"hasil": "Perbaiki rancangan", "alasan": "Hasil tak dapat dipercaya.", "nada": "bad"}, "c": {"tanya": "Sudahkah perancu diperhitungkan?", "opsi": [{"t": "Belum", "ke": "z"}, {"t": "Sudah", "ke": "d"}]}, "z": {"hasil": "Sesuaikan dulu", "alasan": "Stratifikasi atau regresi.", "nada": "warn"}, "d": {"hasil": "Timbang kriteria kausal", "alasan": "Waktu, dosis, konsistensi.", "nada": "good"}}}
```

> [!klinis] Tanyakan angka dasar
> Sebelum takut pada "dua kali lipat", tanyakan dua kali dari berapa.

> [!warning] Disesuaikan bukan berarti bersih
> Analisis hanya dapat menyesuaikan faktor yang tercatat.

Pertimbangan kausal tidak dipakai seperti daftar centang dengan nilai lulus. Hubungan yang lemah tetap bisa sebab akibat, dan hubungan yang kuat tetap bisa berasal dari perancu. Yang dicari ialah gambaran utuh: apakah berbagai bukti saling mendukung dan apakah penjelasan lain sudah disingkirkan.

Bukti dari percobaan, misalnya uji acak atau hilangnya kejadian setelah paparan dihentikan secara luas, memberi dorongan kuat bagi kesimpulan sebab akibat.

Bagi otoritas, keputusan tidak selalu menunggu kepastian. Bila bahayanya berat dan ada alternatif, peringatan dapat dikeluarkan berdasarkan bukti yang masih berkembang, lalu diperbarui saat data bertambah.

Pada laporan satu pasien, beberapa pertanyaan sering tidak dapat dijawab, misalnya pemberian ulang yang tidak etis untuk reaksi berat. Nilai kemungkinan lalu turun bukan karena obat dinyatakan bersih, melainkan karena informasinya terbatas. Karena itu laporan dari banyak pasien tetap berharga sebagai sinyal.

## Penerapan: kembali ke obat lambung

Periksa dulu rentang kepercayaan, lalu risiko dasarnya. Tanyakan apakah pemakai obat itu lebih tua dan lebih sakit, karena keduanya sendiri menaikkan risiko radang paru. Perhatikan pula kemungkinan gejala awal radang paru sudah membuat pasien diberi obat lambung sehingga urutan waktunya terbalik.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: obat lambung dan radang paru", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Pemakai obat penekan asam lebih sering radang paru. Langkah pertama?", "opsi": [{"t": "Periksa perancu seperti sakit berat dan lansia", "ke": "b"}, {"t": "Hentikan semua obat penekan asam", "ke": "x1"}]}, "x1": {"hasil": "Terburu-buru", "alasan": "Hubungan belum tentu sebab.", "nada": "bad"}, "b": {"tanya": "Setelah disesuaikan, rasio turun tetapi tetap di atas satu. Lalu?", "opsi": [{"t": "Cek dosis respons dan studi lain", "ke": "c"}, {"t": "Nyatakan pasti aman", "ke": "x2"}]}, "x2": {"hasil": "Keliru", "alasan": "Sinyal masih ada.", "nada": "warn"}, "c": {"hasil": "Tepat", "alasan": "Keputusan menimbang manfaat dan risiko.", "nada": "good"}}}
```

Jawaban untuk keluarga: jangan hentikan sendiri. Dokter meninjau apakah obat itu masih punya alasan yang jelas. Bila tidak ada, penghentian bertahap masuk akal karena obat tanpa indikasi hanya menyisakan risiko.

Catat pula apa yang belum diketahui. Menyampaikan ketidakpastian dengan tenang membuat keluarga percaya dan tetap melapor bila ada gejala baru, lebih baik daripada jaminan berlebihan yang runtuh ketika sesuatu terjadi.

## Sudut Dokter

Dokter menimbang risiko tambahan terhadap manfaat bagi pasien yang ada di depannya, bukan pada rata-rata studi saja, serta meninjau ulang indikasi tiap obat.

Bila pasien sudah terlanjur cemas, jadwalkan pembicaraan ulang setelah beberapa hari, sehingga pertanyaan susulan dapat dijawab dan keputusan tidak diambil dalam keadaan panik.

## Sudut Apoteker

Apoteker menjelaskan angka dengan bahasa sehari-hari, misalnya "dari seribu pemakai, sekitar sekian tambahan kejadian", dan melaporkan kejadian yang dicurigai.

Apoteker juga dapat menyiapkan ringkasan satu halaman untuk dokter berisi besar hubungan, risiko dasar pada kelompok pasien rumah sakit, dan alternatif yang tersedia.

## Pola kasus high-yield {highyield}

- Rasio satu berarti tidak ada hubungan.
- Odds ratio: ad dibagi bc.
- NNH: seribu dibagi selisih per seribu.
- Bias tidak hilang dengan sampel besar.
- Perancu karena indikasi paling sering pada obat.
- Waktu harus mendahului akibat.

## Flashcard {kartu}

- [risiko relatif dan odds] Apa rumus menghitung risiko relatif? :: Risiko terpapar dibagi pembanding
- [risiko relatif dan odds] Apa rumus menghitung odds ratio? :: ad dibagi bc
- [risiko relatif dan odds] Apa arti rasio tepat satu? :: Tidak ada hubungan
- [risiko relatif dan odds] Apa arti rasio kurang satu? :: Tampak bersifat melindungi
- [risiko relatif dan odds] Apa pengertian odds suatu kejadian? :: Terjadi dibagi tidak terjadi
- [risiko relatif dan odds] Apa kapan OR mendekati RR? :: Saat kejadian jarang
- [risiko relatif dan odds] Apa arti rentang memuat satu? :: Belum meyakinkan secara statistik
- [risiko relatif dan odds] Apa desain memakai odds ratio? :: Studi kasus kontrol
- [risiko atribut] Apa rumus menghitung selisih risiko? :: Terpapar dikurangi pembanding
- [risiko atribut] Apa kepanjangan dari singkatan NNH? :: Jumlah perlu dipapar celaka
- [risiko atribut] Apa rumus NNH dari selisih? :: Satu dibagi selisih
- [risiko atribut] Apa dijawab oleh risiko atribut? :: Tambahan kasus akibat paparan
- [risiko atribut] Apa risiko dasar kecil berarti? :: Tambahan kasus sedikit
- [risiko atribut] Apa dibandingkan NNH saat memutuskan? :: Jumlah perlu diobati
- [risiko atribut] Apa memengaruhi risiko atribut populasi? :: Banyaknya pengguna paparan
- [risiko atribut] Apa syarat memakai selisih risiko? :: Hubungan bersifat sebab
- [bias seleksi dan informasi] Apa pengertian sederhana dari bias? :: Galat sistematik searah
- [bias seleksi dan informasi] Apa sumber bias seleksi studi? :: Cara memilih peserta
- [bias seleksi dan informasi] Apa sumber bias informasi studi? :: Cara mengukur data
- [bias seleksi dan informasi] Apa bias pada ingatan kasus? :: Bias ingatan peserta
- [bias seleksi dan informasi] Apa bias karena diperiksa sering? :: Bias deteksi penyakit
- [bias seleksi dan informasi] Apa sampel besar hilangkan bias? :: Tidak menghilangkannya
- [bias seleksi dan informasi] Apa cara kurangi bias pewawancara? :: Pembutaan terhadap status
- [bias seleksi dan informasi] Apa efek salah klasifikasi seimbang? :: Hubungan mendekati satu
- [perancu] Apa syarat pertama suatu perancu? :: Berkaitan dengan paparan
- [perancu] Apa syarat kedua suatu perancu? :: Memengaruhi luaran penyakit
- [perancu] Apa perancu khas penelitian obat? :: Perancu karena indikasi
- [perancu] Apa cara rancangan melawan perancu? :: Acak atau cocokkan
- [perancu] Apa cara analisis melawan perancu? :: Stratifikasi atau regresi
- [perancu] Apa yang tak bisa disesuaikan? :: Perancu tak terukur
- [perancu] Apa tanda adanya perancu kuat? :: Hasil berubah setelah disesuaikan
- [perancu] Apa bukan perancu pada jalur? :: Faktor perantara sebab
- [kausalitas] Apa syarat waktu sebab akibat? :: Sebab harus mendahului
- [kausalitas] Apa nama pertimbangan kausal terkenal? :: Kriteria Bradford Hill
- [kausalitas] Apa hubungan dosis dengan respons? :: Dosis naik kejadian naik
- [kausalitas] Apa arti konsisten antar studi? :: Temuan berulang muncul
- [kausalitas] Apa skala nilai efek samping? :: Skala Naranjo kasus
- [kausalitas] Apa ditanya setelah obat dihentikan? :: Apakah gejala membaik
- [kausalitas] Apa arti masuk akal biologis? :: Ada mekanisme mungkin
- [kausalitas] Apa harus disingkirkan pada kasus? :: Penyebab lain kejadian
