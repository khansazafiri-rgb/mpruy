<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan mengapa molekul menyerap cahaya.
- Menerapkan hukum Lambert-Beer.
- Menyebut bagian spektrofotometer.
- Menghitung kadar dengan beberapa cara.
- Mengenali gangguan dan cara mengatasinya.

## Kasus pembuka

Seorang mahasiswa mengukur sirup parasetamol dan mendapat serapan 1,9, padahal kurva bakunya hanya dibuat sampai serapan 0,8. Ia memperpanjang garis dan melaporkan kadar 100 persen.

Mengapa cara itu berisiko, dan apa yang seharusnya dilakukan?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "UV-Vis", "d": "serapan cahaya", "anak": [{"t": "Dasar", "d": "elektron", "anak": [{"t": "Kromofor"}]}, {"t": "Beer", "d": "A=ebc", "anak": [{"t": "Linear"}]}, {"t": "Alat", "d": "lampu", "anak": [{"t": "Detektor"}]}, {"t": "Kadar", "d": "kurva", "anak": [{"t": "A(1%)"}]}, {"t": "Gangguan", "d": "campuran", "anak": [{"t": "Koreksi"}]}]}}
```

**Spektrofotometri UV-Vis** mengukur berapa banyak cahaya yang diserap larutan. Banyak obat punya ikatan rangkap atau cincin aromatik yang menyerap di daerah ini, sehingga metode ini murah, cepat, dan banyak dipakai pada uji mutu.

```visual
{"id": "daerah", "jenis": "banding", "judul": "Daerah panjang gelombang", "baris": ["Rentang", "Lampu", "Kuvet"], "panel": [{"judul": "UV", "nilai": ["190-400 nm", "deuterium", "kuarsa"], "nada": "info"}, {"judul": "Tampak", "nilai": ["400-800 nm", "tungsten", "kaca atau plastik"], "nada": "good"}]}
```

Cara terbaik memahami bab ini adalah membayangkan sinar yang melewati segelas larutan berwarna. Semakin pekat larutannya atau semakin tebal gelasnya, semakin sedikit sinar yang tembus. Spektrofotometer mengukur kejadian itu dengan angka, pada satu warna cahaya yang dipilih dengan cermat.

Warna yang tampak oleh mata adalah warna cahaya yang tidak diserap. Larutan yang menyerap biru tampak kuning atau jingga. Banyak obat tidak berwarna karena hanya menyerap di daerah ultraviolet, sehingga alat diperlukan untuk melihatnya.

Kelebihan metode ini adalah sederhana dan murah. Kelemahannya adalah kurang selektif, sebab banyak senyawa menyerap di daerah yang sama. Bila sampel rumit, diperlukan pemisahan lebih dulu, misalnya dengan kromatografi.

Sebelum masuk ke rumus, ada baiknya membayangkan alur pekerjaannya dari awal sampai akhir. Sampel ditimbang atau dipipet, dilarutkan, diencerkan sampai kadarnya sesuai, lalu diukur bersama blanko dan larutan baku. Serapan yang terbaca diubah menjadi kadar, lalu dikalikan semua faktor pengenceran hingga kembali menjadi jumlah zat dalam sediaan asli. Setiap langkah bisa menimbulkan kesalahan, dan sebagian besar kesalahan yang besar terjadi sebelum sampel masuk ke alat.

Karena itu keberhasilan metode bergantung pada dua hal: pemahaman tentang apa yang menyerap, dan kerapian dalam menyiapkan larutan.

Satu pertanyaan yang berguna untuk setiap sampel: apa saja yang ada di dalam larutan selain zat yang saya cari, dan apakah mereka ikut menyerap di panjang gelombang ini? Jawabannya menentukan apakah cukup memakai blanko pelarut, perlu blanko matriks, atau harus memisahkan dulu.

Bab ini berhubungan erat dengan bab statistik sebelumnya. Kurva baku adalah regresi, sebaran hasil ulangan dinyatakan dengan RSD, dan batas deteksi dihitung dari sebaran blanko dan kemiringan garis. Alatnya berbeda, tetapi cara menilai angkanya sama.

Mulailah dengan membaca spektrum sederhana: cari puncaknya, catat letaknya, lalu tanyakan bagian molekul mana yang kemungkinan menyerap di sana. Latihan ini membuat angka panjang gelombang tidak lagi terasa acak.

## Dasar serapan

```visual
{"id": "eksitasi", "jenis": "skema", "judul": "Penyerapan foton: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"elektron tenang\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Keadaan dasar</text></g><g data-tip=\"energi pas\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Serap foton</text></g><g data-tip=\"naik tingkat\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tereksitasi</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga keadaan"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"elektron tenang\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Keadaan dasar</text></g><g data-tip=\"energi pas\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Serap foton</text></g><g data-tip=\"naik tingkat\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tereksitasi</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Sebelum"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"elektron tenang\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Keadaan dasar</text></g><g data-tip=\"energi pas\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Serap foton</text></g><g data-tip=\"naik tingkat\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tereksitasi</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Cocok energi"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"elektron tenang\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Keadaan dasar</text></g><g data-tip=\"energi pas\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Serap foton</text></g><g data-tip=\"naik tingkat\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tereksitasi</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Kembali sebagai panas"]}]}
```

Molekul menyerap foton hanya bila energinya sama dengan selisih dua tingkat energi elektron. Itulah sebabnya tiap senyawa punya pola serapan yang khas, dengan puncak pada panjang gelombang tertentu yang disebut **panjang gelombang maksimum**.

```visual
{"id": "transisi", "jenis": "tahap", "judul": "Mudahnya eksitasi", "tahap": [{"label": "1", "judul": "n ke pi*", "nada": "good", "butir": ["lemah, panjang"]}, {"label": "2", "judul": "pi ke pi*", "nada": "info", "butir": ["kuat"]}, {"label": "3", "judul": "n ke sigma*", "nada": "warn", "butir": ["UV pendek"]}, {"label": "4", "judul": "sigma ke sigma*", "nada": "bad", "butir": ["energi tinggi"]}]}
```

```visual
{"id": "istilah", "jenis": "pasangan", "judul": "Istilah spektrum", "pasangan": [{"a": "Kromofor", "b": "bagian penyerap cahaya"}, {"a": "Auksokrom", "b": "gugus pengubah serapan"}, {"a": "Batokromik", "b": "geser ke panjang gelombang besar"}, {"a": "Hipsokromik", "b": "geser ke panjang gelombang kecil"}, {"a": "Hiperkromik", "b": "serapan naik"}]}
```

**Kromofor** adalah bagian molekul yang menyerap, misalnya ikatan rangkap terkonjugasi, gugus karbonil, dan cincin aromatik. **Auksokrom** seperti OH atau NH2 tidak menyerap kuat sendiri tetapi mengubah letak dan kekuatan serapan kromofor. Makin panjang konjugasinya, serapan bergeser ke panjang gelombang lebih besar.

Spektrum adalah grafik serapan terhadap panjang gelombang. Bentuknya, letak puncak, dan perbandingan serapan di dua panjang gelombang dapat dipakai sebagai petunjuk identitas, dengan membandingkannya terhadap bahan pembanding. Petunjuk ini tidak seketat spektrum inframerah, karena pita UV-Vis lebar dan banyak molekul berbeda memberi bentuk mirip.

Pelarut ikut memengaruhi letak puncak. Pelarut polar dapat menggeser serapan sebagian transisi ke panjang gelombang lebih kecil dan sebagian lain ke arah sebaliknya, sehingga identifikasi selalu memakai pelarut yang sama dengan acuan. Pelarut juga punya batas panjang gelombang terendah yang boleh dipakai karena ia sendiri mulai menyerap.

Untuk senyawa asam atau basa, bentuk bermuatan dan netral menyerap berbeda. Fenol dalam suasana basa menunjukkan pergeseran batokromik yang jelas, sehingga pH larutan harus ditetapkan sebelum membandingkan spektrum.

Energi foton berbanding terbalik dengan panjang gelombang. Cahaya dengan panjang gelombang pendek membawa energi lebih besar, sehingga mampu memindahkan elektron yang terikat lebih kuat. Itu sebabnya ikatan tunggal sederhana baru menyerap di ultraviolet yang sangat pendek, sedangkan sistem terkonjugasi panjang dapat menyerap cahaya tampak.

Molekul yang tereksitasi kembali ke keadaan dasar dengan melepas energi sebagai panas, atau pada sebagian senyawa sebagai cahaya berpanjang gelombang lebih besar yang disebut fluoresensi. Cahaya pancaran ini dapat mengganggu pembacaan serapan bila kuat, dan pada metode lain justru dimanfaatkan sebagai dasar pengukuran yang lebih peka.

Konjugasi adalah susunan ikatan rangkap dan tunggal yang berselang-seling. Elektron pi di dalamnya tersebar sehingga selisih tingkat energinya mengecil, dan penyerapan bergeser ke panjang gelombang yang lebih besar dengan kekuatan yang meningkat. Karoten yang berwarna jingga adalah contoh konjugasi panjang, sedangkan benzena hanya menyerap di ultraviolet.

Panjang gelombang maksimum dipilih karena dua alasan. Di sana perubahan kadar memberi perubahan serapan terbesar sehingga metode paling peka, dan di puncak itu serapan paling tidak berubah bila alat sedikit meleset pada panjang gelombang, sehingga hasil lebih tahan terhadap kesalahan kecil pengaturan.

Cara memeriksa linearitas sederhana: buat beberapa pengenceran dari larutan baku, ukur, lalu gambar serapan terhadap kadar. Titik yang mulai menyimpang dari garis menandai batas atas yang boleh dipakai.

## Hukum Lambert-Beer

Serapan atau **absorbansi** berbanding lurus dengan kadar dan panjang lintasan cahaya. Transmitan adalah bagian cahaya yang lolos, dan hubungannya logaritmik.

```visual
{"id": "kalk_a", "jenis": "kalkulator", "judul": "Transmitan ke serapan", "input": [{"k": "t", "l": "Transmitan", "v": 10, "u": "%"}], "langkah": [], "hasil": {"l": "A", "f": "2-log(t)/log(10)", "u": "", "catatan": "A = 2 - log %T."}, "contoh": [{"nama": "50%", "nilai": {"t": 50}}, {"nama": "1%", "nilai": {"t": 1}}]}
```

```visual
{"id": "kalk_beer", "jenis": "kalkulator", "judul": "Lambert-Beer", "input": [{"k": "e", "l": "Absorptivitas molar", "v": 10000, "u": ""}, {"k": "b", "l": "Tebal kuvet", "v": 1, "u": "cm"}, {"k": "c", "l": "Kadar", "v": 5e-05, "u": "mol/L"}], "langkah": [], "hasil": {"l": "A", "f": "e*b*c", "u": "", "catatan": "A = e b c."}, "contoh": [{"nama": "lain", "nilai": {"e": 15000, "b": 1, "c": 4e-05}}]}
```

Rumusnya A = ε b c, dengan ε absorptivitas molar, b tebal kuvet, dan c kadar molar. Dalam farmasi sering dipakai A(1%,1cm), yaitu serapan larutan satu persen dalam kuvet satu sentimeter.

```visual
{"id": "linear", "jenis": "alur", "judul": "Kapan Beer menyimpang", "langkah": [{"t": "Kadar tinggi", "d": "molekul berinteraksi", "nada": "bad"}, {"t": "Cahaya sesat", "d": "A terbaca rendah", "nada": "warn"}, {"t": "Kesetimbangan berubah", "d": "pH, pelarut", "nada": "info"}, {"t": "Kekeruhan", "d": "hamburan", "nada": "bad"}]}
```

```visual
{"id": "optimal", "jenis": "banding", "judul": "Daerah serapan", "baris": ["Arti"], "panel": [{"judul": "Di bawah 0,2", "nilai": ["derau relatif besar"], "nada": "warn"}, {"judul": "0,2 sampai 0,8", "nilai": ["paling teliti"], "nada": "good"}, {"judul": "Di atas 1,5", "nilai": ["cahaya lolos sedikit, galat besar"], "nada": "bad"}]}
```

Contoh hitungan: bila absorptivitas molar suatu zat 10000 dan kadarnya 0,00005 mol per liter dalam kuvet satu sentimeter, serapannya 0,5. Sebaliknya, serapan 0,5 dengan zat yang sama berarti kadar 0,00005 molar. Kadar massa diperoleh dengan mengalikan massa molekul relatifnya.

Lambert-Beer berlaku untuk cahaya satu warna, larutan encer, dan zat yang tidak berubah saat diukur. Ketika salah satu syarat dilanggar, grafik melengkung. Melengkungnya sering tampak di kadar tinggi, sehingga rentang linear ditentukan lewat percobaan, bukan diasumsikan.

Hubungan antara transmitan dan serapan tidak lurus. Turun dari 100 persen ke 10 persen memberi serapan satu, dan turun lagi ke 1 persen hanya menambah satu satuan lagi walaupun cahaya yang tersisa sangat sedikit.

Absorptivitas molar menggambarkan seberapa kuat zat menyerap pada panjang gelombang tertentu. Nilai besar, misalnya puluhan ribu, berarti larutan yang sangat encer pun sudah memberi serapan jelas, sehingga metodenya peka. Nilai kecil berarti dibutuhkan larutan lebih pekat atau metode lain.

Banyak obat tidak punya kromofor kuat. Untuk zat seperti itu, serapan dapat dibuat lewat reaksi yang membentuk senyawa berwarna, pendekatan yang disebut kolorimetri. Waktu reaksi, suhu, dan jumlah pereaksi harus dijaga sama antara baku dan sampel agar warnanya sebanding.

Contoh hitungan dengan A(1%,1cm): bila nilainya 500 dan serapan sampel 0,5, kadarnya 0,001 persen, atau 0,01 miligram per mililiter. Untuk mengetahui jumlah dalam satu tablet, kadar ini dikalikan volume dan faktor pengenceran.

Untuk menghindari salah satuan, tuliskan satuan di setiap bilangan saat menghitung. Persen b/v berarti gram per seratus mililiter, sehingga 0,001 persen sama dengan 10 mikrogram per mililiter. Kebiasaan menulis satuan menampakkan kesalahan sebelum menjadi laporan.

Persen transmitan lebih mudah dibayangkan, tetapi serapanlah yang lurus terhadap kadar. Karena itu semua perhitungan kadar dilakukan pada angka serapan, dan alat modern langsung menampilkannya.

## Instrumen

```visual
{"id": "alat", "jenis": "skema", "judul": "Jalur cahaya: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"D2 atau W\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sumber</text></g><g data-tip=\"pilih panjang gelombang\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Monokromator</text></g><g data-tip=\"ukur cahaya lolos\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kuvet, detektor</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga bagian"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"D2 atau W\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sumber</text></g><g data-tip=\"pilih panjang gelombang\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Monokromator</text></g><g data-tip=\"ukur cahaya lolos\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kuvet, detektor</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Sumber"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"D2 atau W\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sumber</text></g><g data-tip=\"pilih panjang gelombang\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Monokromator</text></g><g data-tip=\"ukur cahaya lolos\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kuvet, detektor</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Pita sempit"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"D2 atau W\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sumber</text></g><g data-tip=\"pilih panjang gelombang\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Monokromator</text></g><g data-tip=\"ukur cahaya lolos\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kuvet, detektor</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Sinyal listrik"]}]}
```

Sumber cahaya memancarkan berbagai panjang gelombang, **monokromator** memilih pita sempit, kuvet memegang larutan, dan **detektor** mengubah cahaya yang lolos menjadi sinyal listrik.

```visual
{"id": "berkas", "jenis": "banding", "judul": "Berkas tunggal dan ganda", "baris": ["Cara", "Kelebihan"], "panel": [{"judul": "Tunggal", "nilai": ["blanko lalu sampel", "sederhana, murah"], "nada": "info"}, {"judul": "Ganda", "nilai": ["blanko dan sampel bersamaan", "kurang terpengaruh lampu"], "nada": "good"}]}
```

Kuvet harus bersih, bebas gores, dipegang pada sisi buram, dan dipasang dengan arah yang sama. Sidik jari atau tetesan di dinding luar menambah serapan palsu.

```visual
{"id": "blanko", "jenis": "alur", "judul": "Urutan kerja", "langkah": [{"t": "Hangatkan lampu", "d": "", "nada": "info"}, {"t": "Nol dengan blanko", "d": "", "nada": "warn"}, {"t": "Ukur baku", "d": "", "nada": "good"}, {"t": "Ukur sampel", "d": "kuvet sama arah", "nada": "bad"}]}
```

Pemeriksaan alat dilakukan secara berkala: ketepatan panjang gelombang dicek dengan filter atau larutan acuan yang puncaknya diketahui, ketepatan serapan dengan larutan bahan standar, dan cahaya sesat dengan larutan yang seharusnya menahan hampir semua cahaya. Catatannya disimpan agar penyimpangan dapat ditelusuri.

Lebar celah menentukan seberapa sempit pita cahaya. Celah lebar memberi sinyal kuat tetapi mengaburkan puncak tajam, sedangkan celah terlalu sempit menambah derau. Pengaturan yang digunakan saat validasi harus dipertahankan pada pengukuran rutin.

Detektor yang lazim adalah fotomultiplier yang sangat peka, atau susunan fotodioda yang membaca seluruh panjang gelombang sekaligus. Alat berbasis susunan dioda dapat merekam spektrum penuh dalam hitungan detik, berguna untuk memeriksa identitas dan kemurnian puncak.

Sebelum dipakai, lampu dibiarkan hangat agar intensitasnya stabil. Lampu deuterium yang sudah tua memberi sinyal lemah di ujung pendek spektrum dan menyebabkan derau, sehingga jam pakainya dicatat. Ruang sampel ditutup rapat agar cahaya ruangan tidak ikut masuk.

Perawatan alat mencakup menjaga ruang sampel kering dan bebas tumpahan, menutup alat saat tidak dipakai, dan membersihkan kuvet segera setelah selesai. Kuvet tidak digosok dengan kertas kasar karena goresan akan menghamburkan cahaya.

Pada monografi, sering tersedia panjang gelombang, pelarut, kadar larutan uji, dan cara menghitung. Mengubah salah satunya tanpa alasan dan tanpa validasi membuat hasil tidak dapat dibandingkan dengan persyaratan.

Catatan kerja memuat massa yang ditimbang, volume tiap labu dan pipet, serapan mentah, dan kadar baku. Dengan catatan itu, orang lain dapat menghitung ulang hasil tanpa bertanya.

## Penetapan kadar

```visual
{"id": "cara", "jenis": "banding", "judul": "Cara penetapan", "baris": ["Cara"], "panel": [{"judul": "Kurva baku", "nilai": ["beberapa kadar, paling andal"], "nada": "good"}, {"judul": "Baku tunggal", "nilai": ["satu baku sebanding"], "nada": "info"}, {"judul": "A(1%,1cm)", "nilai": ["tanpa baku, bergantung alat"], "nada": "warn"}, {"judul": "Penambahan baku", "nilai": ["mengatasi matriks"], "nada": "good"}]}
```

Cara paling andal adalah **kurva baku**: beberapa larutan bahan pembanding diukur pada panjang gelombang maksimum, lalu garisnya dipakai untuk membaca sampel.

```visual
{"id": "kalk_std", "jenis": "kalkulator", "judul": "Baku tunggal", "input": [{"k": "au", "l": "A sampel", "v": 0.45, "u": ""}, {"k": "as_", "l": "A baku", "v": 0.5, "u": ""}, {"k": "cs", "l": "Kadar baku", "v": 10, "u": "ug/mL"}], "langkah": [], "hasil": {"l": "Kadar sampel", "f": "au*cs/as_", "u": "ug/mL", "catatan": "Perbandingan."}, "contoh": [{"nama": "lain", "nilai": {"au": 0.6, "as_": 0.5, "cs": 10}}]}
```

```visual
{"id": "kalk_a1", "jenis": "kalkulator", "judul": "Kadar dari A(1%,1cm)", "input": [{"k": "a", "l": "Serapan sampel", "v": 0.5, "u": ""}, {"k": "a1", "l": "A(1%,1cm)", "v": 500, "u": ""}], "langkah": [], "hasil": {"l": "Kadar", "f": "a*10/a1", "u": "mg/mL", "catatan": "1% = 10 mg/mL."}, "contoh": [{"nama": "lain", "nilai": {"a": 0.715, "a1": 715}}]}
```

Memilih pelarut dan pengenceran yang tepat menempatkan serapan di daerah paling teliti. Semua pengenceran dicatat agar faktornya dapat dikalikan kembali.

```visual
{"id": "kalk_fp", "jenis": "kalkulator", "judul": "Faktor pengenceran", "input": [{"k": "c", "l": "Kadar terbaca", "v": 8, "u": "ug/mL"}, {"k": "f", "l": "Faktor", "v": 125, "u": ""}], "langkah": [], "hasil": {"l": "Kadar asli", "f": "c*f", "u": "ug/mL", "catatan": "Kalikan kembali."}, "contoh": [{"nama": "50x", "nilai": {"c": 12, "f": 50}}]}
```

Bahan pembanding ditimbang teliti, dilarutkan dalam pelarut yang sama dengan sampel, dan diencerkan sampai serapannya berada dalam rentang. Untuk baku tunggal, kadar baku dibuat dekat dengan perkiraan kadar sampel agar perbandingannya akurat.

Preparasi tablet biasanya berupa penimbangan serbuk setara satu dosis, pelarutan dengan bantuan pengocokan atau ultrasonik, penyaringan, lalu pengenceran bertahap. Tetes pertama filtrat sering dibuang karena sebagian zat dapat terserap kertas saring.

Dalam membuat kurva, sebaiknya dipakai paling sedikit lima tingkat kadar yang mencakup kisaran sampel. Larutan dibuat dari satu larutan induk atau dari penimbangan terpisah; penimbangan terpisah lebih baik menunjukkan kesalahan penimbangan. Urutan pengukuran dari encer ke pekat mengurangi sisa larutan yang terbawa.

Pemeriksaan sederhana yang sering dilupakan adalah membilas kuvet dengan sedikit larutan yang akan diukur sebelum mengisinya, sehingga sisa larutan sebelumnya tidak mengencerkan sampel. Bila pelarutnya mudah menguap, kuvet ditutup agar kadar tidak naik selama pengukuran.

Pada sediaan cair berwarna, pewarna dan pemanis dapat ikut menyerap. Pilihannya meliputi mengukur pada panjang gelombang yang bebas gangguan, mengekstraksi zat aktif ke pelarut lain, atau memakai metode kromatografi. Pemisahan menjadi langkah wajib bila gangguannya besar.

Gelembung udara di dalam kuvet juga mengacaukan pembacaan. Ketuk perlahan atau tunggu sebentar sampai naik sebelum menutup ruang sampel.

## Gangguan dan campuran

```visual
{"id": "ganggu", "jenis": "pasangan", "judul": "Gangguan dan cara atasi", "pasangan": [{"a": "Eksipien menyerap", "b": "pisahkan atau blanko matriks"}, {"a": "Kekeruhan", "b": "saring atau sentrifus"}, {"a": "Dua zat tumpang tindih", "b": "persamaan simultan"}, {"a": "Garis dasar naik", "b": "turunan atau tiga panjang gelombang"}, {"a": "pH berubah", "b": "gunakan penyangga"}]}
```

Serapan bersifat **aditif**: serapan campuran adalah jumlah serapan tiap komponen bila tidak saling bereaksi. Karena itu eksipien yang menyerap dapat membuat hasil terlalu tinggi.

```visual
{"id": "iso", "jenis": "alur", "judul": "Titik isosbestik", "langkah": [{"t": "Dua bentuk zat", "d": "asam dan basa", "nada": "info"}, {"t": "Serapan sama di satu titik", "d": "", "nada": "warn"}, {"t": "Ukur di sana", "d": "bebas pengaruh pH", "nada": "good"}, {"t": "Penanda kesetimbangan", "d": "dua spesies", "nada": "info"}]}
```

```visual
{"id": "campuran", "jenis": "alur", "judul": "Campuran dua zat", "langkah": [{"t": "Ukur di dua panjang gelombang", "d": "", "nada": "info"}, {"t": "Tulis dua persamaan", "d": "serapan aditif", "nada": "warn"}, {"t": "Selesaikan bersama", "d": "", "nada": "good"}, {"t": "Cek dengan campuran baku", "d": "", "nada": "bad"}]}
```

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Serapan bermasalah?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "A di atas 1,5?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Encerkan", "alasan": "Ukur ulang.", "nada": "good"}, "c": {"tanya": "Larutan keruh?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Saring atau sentrifus", "alasan": "Hamburan hilang.", "nada": "warn"}, "e": {"hasil": "Periksa blanko dan panjang gelombang", "alasan": "Baru hitung.", "nada": "info"}}}
```

> [!klinis] Kadar obat dan dosis
> Kesalahan faktor pengenceran dapat mengubah hasil berkali lipat, sehingga setiap langkah dicatat.

> [!warning] Pelarut mudah terbakar
> Metanol dan etanol ditangani jauh dari api dan ditutup rapat.

Cara turunan menghitung perubahan serapan terhadap panjang gelombang. Garis dasar yang miring atau hamburan yang halus cenderung hilang, sehingga puncak sempit dari zat yang dicari lebih mudah dibaca. Cara tiga titik mengoreksi garis dasar miring dengan mengambil dua titik di kiri dan kanan puncak.

Sebelum melaporkan hasil, periksa apakah eksipien saja memberi serapan pada panjang gelombang tersebut. Uji plasebo, yaitu campuran tanpa zat aktif, menjawab pertanyaan ini secara langsung.

Cahaya sesat adalah cahaya berpanjang gelombang lain yang lolos ke detektor. Pengaruhnya terbesar pada serapan tinggi, karena cahaya yang benar sudah hampir habis terserap sedangkan cahaya sesat tetap utuh, sehingga grafik melengkung ke bawah. Ini salah satu alasan mengapa serapan tinggi tidak dapat dipercaya.

Kesetimbangan kimia juga dapat menyebabkan penyimpangan. Pada zat yang membentuk dimer di larutan pekat, spektrum dimer berbeda dari monomer, sehingga serapan per molekul berubah seiring kadar. Pengenceran dan penyangga menstabilkan keadaan ini.

Persamaan simultan untuk dua zat memakai serapan yang diukur pada dua panjang gelombang. Di setiap titik, serapan campuran adalah jumlah dari absorptivitas masing-masing zat dikalikan kadarnya. Dua persamaan dengan dua hal yang tidak diketahui dapat diselesaikan, dan hasilnya paling andal bila kedua panjang gelombang dipilih di tempat perbedaan absorptivitas keduanya besar.

Intinya, kurva baku hanya berlaku di daerah yang sudah diperiksa. Di luar itu, kita tidak tahu apakah garisnya masih lurus.

Bila kadar sampel diperkirakan sangat tinggi, pengenceran dirancang sejak awal sehingga serapan jatuh di tengah rentang, dan tidak perlu mengulang dari awal.

## Penerapan: kembali ke serapan 1,9

Pada serapan 1,9 hanya sekitar satu persen cahaya yang lolos, sehingga derau dan cahaya sesat besar pengaruhnya, dan linearitas di atas 0,8 belum dibuktikan. Sampel diencerkan, misalnya lima kali lagi, diukur ulang, lalu hasil dikalikan faktor tambahan itu.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: kadar tinggi", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Sirup parasetamol: serapan sampel 1,9 (di luar rentang kurva). Langkah?", "opsi": [{"t": "Encerkan dengan faktor tercatat lalu ukur ulang", "ke": "b"}, {"t": "Ekstrapolasi garis kurva", "ke": "x1"}, {"t": "Catat saja 1,9", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Di luar rentang tidak terbukti linear.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Angka itu tak dapat diubah ke kadar andal.", "nada": "bad"}, "b": {"tanya": "Setelah diencerkan 0,45. Berikutnya?", "opsi": [{"t": "Hitung dari kurva lalu kalikan faktor", "ke": "c"}, {"t": "Lupakan faktor", "ke": "x3"}]}, "x3": {"hasil": "Keliru", "alasan": "Kadar akan terlalu rendah.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Periksa satuan dan laporkan.", "nada": "good"}}}
```

Laporan yang jujur menyebut pengenceran tambahan, serapan terukur, dan perhitungannya, sehingga siapa pun dapat mengulang jalan berpikir yang sama dari data mentah.

Pelajaran dari kasus ini juga berlaku luas: angka yang keluar dari alat tidak otomatis benar. Ia benar hanya sejauh asumsi di belakangnya terpenuhi, yaitu linearitas, blanko yang sesuai, sampel jernih, dan hitungan pengenceran yang lengkap.

Dengan begitu, keputusan tentang obat berangkat dari data yang dapat diperiksa, bukan dari angka yang dipaksakan agar terlihat sesuai harapan.

## Sudut Dokter

Dokter mengenal bahwa pemeriksaan laboratorium berbasis warna juga memakai prinsip serapan, dan sampel yang keruh atau hemolisis dapat mengganggu hasilnya.

Karena itu dokter kadang diminta mengulang pengambilan sampel bila laboratorium menandai kekeruhan atau hemolisis yang mengganggu pembacaan.

Ketika pasien menanyakan mengapa hasil pemeriksaan diulang, penjelasan sederhana bahwa sampel awal mengandung gangguan sudah cukup untuk menenangkan.

Semua itu adalah bagian dari memastikan bahwa angka yang sampai ke pengambil keputusan memang menggambarkan isi sediaan.

## Sudut Apoteker

Apoteker memvalidasi panjang gelombang dan linearitas, memeriksa kesesuaian alat dengan bahan acuan, dan meninjau perhitungan pengenceran sebelum meluluskan hasil.

## Pola kasus high-yield {highyield}

- A = 2 dikurangi log %T.
- Ukur pada panjang gelombang maksimum.
- Serapan 0,2 sampai 0,8 paling teliti.
- UV memakai kuvet kuarsa.
- Di luar rentang: encerkan.
- Campuran: persamaan simultan.

## Flashcard {kartu}

- [dasar serapan] Apa bagian molekul penyerap cahaya? :: Kromofor (rangkap konjugasi)
- [dasar serapan] Apa gugus pengubah serapan kromofor? :: Auksokrom (OH, NH2)
- [dasar serapan] Apa nama geser panjang gelombang besar? :: Batokromik (merah)
- [dasar serapan] Apa nama geser panjang gelombang kecil? :: Hipsokromik (biru)
- [dasar serapan] Apa nama kenaikan intensitas serapan? :: Hiperkromik (naik)
- [dasar serapan] Apa transisi berenergi paling tinggi? :: Sigma ke sigma bintang
- [dasar serapan] Apa rentang panjang gelombang UV? :: Sekitar 190-400 nm
- [dasar serapan] Apa rentang panjang gelombang tampak? :: Sekitar 400-800 nm
- [hukum Lambert-Beer] Apa rumus hukum Lambert Beer? :: A sama ebc
- [hukum Lambert-Beer] Apa hubungan serapan dan transmitan? :: A = 2 - log T
- [hukum Lambert-Beer] Apa satuan tebal kuvet lazim? :: Sentimeter (umumnya satu)
- [hukum Lambert-Beer] Apa arti A(1%,1cm) pada obat? :: Serapan larutan 1%
- [hukum Lambert-Beer] Apa serapan transmitan sepuluh persen? :: Sama dengan satu
- [hukum Lambert-Beer] Apa serapan paling teliti umumnya? :: 0,2 sampai 0,8
- [hukum Lambert-Beer] Apa pengaruh cahaya sesat pada A? :: Terbaca lebih rendah
- [hukum Lambert-Beer] Apa sebab menyimpang kadar tinggi? :: Antarmolekul saling memengaruhi
- [instrumen] Apa lampu sumber daerah UV? :: Deuterium (D2)
- [instrumen] Apa lampu sumber daerah tampak? :: Tungsten halogen (W)
- [instrumen] Apa bahan kuvet untuk UV? :: Kuarsa (silika)
- [instrumen] Apa alat pemilih panjang gelombang? :: Monokromator (kisi prisma)
- [instrumen] Apa pengubah cahaya jadi listrik? :: Detektor (fotodioda)
- [instrumen] Apa guna larutan blanko pengukuran? :: Mengatur titik nol
- [instrumen] Apa keuntungan spektro berkas ganda? :: Kurang terpengaruh lampu
- [instrumen] Apa yang dipegang pada kuvet? :: Sisi buram saja
- [penetapan kadar] Apa cara penetapan paling andal? :: Kurva baku bertingkat
- [penetapan kadar] Apa rumus kadar baku tunggal? :: A sampel kali Cs/As
- [penetapan kadar] Apa panjang gelombang ukur utama? :: Lambda maksimum (puncak)
- [penetapan kadar] Apa tindakan serapan terlalu tinggi? :: Encerkan lalu ukur
- [penetapan kadar] Apa langkah setelah membaca pengenceran? :: Kalikan faktor pengenceran
- [penetapan kadar] Apa cara mengatasi efek matriks? :: Penambahan baku (adisi)
- [penetapan kadar] Apa bahan acuan kurva baku? :: Bahan pembanding bersertifikat
- [penetapan kadar] Apa satu persen dalam mg/mL? :: Sepuluh mg per mL
- [gangguan dan campuran] Apa sifat serapan antarkomponen campuran? :: Aditif (dijumlahkan)
- [gangguan dan campuran] Apa titik serapan dua bentuk sama? :: Titik isosbestik
- [gangguan dan campuran] Apa cara hitung dua zat tumpang? :: Persamaan simultan
- [gangguan dan campuran] Apa masalah larutan keruh ukur? :: Hamburan menambah serapan
- [gangguan dan campuran] Apa cara hilangkan garis dasar? :: Spektroskopi turunan
- [gangguan dan campuran] Apa pengaruh pH pada spektrum? :: Menggeser letak serapan
- [gangguan dan campuran] Apa pencegah pergeseran akibat pH? :: Larutan penyangga
- [gangguan dan campuran] Apa pengganggu dari bahan pengisi? :: Eksipien ikut menyerap
