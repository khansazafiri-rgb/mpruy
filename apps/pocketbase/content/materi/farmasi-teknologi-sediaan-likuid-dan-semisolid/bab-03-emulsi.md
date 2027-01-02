<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Membedakan tipe emulsi dan cara mengenalinya.
- Memilih emulgator menurut golongan dan tujuan.
- Menghitung HLB campuran surfaktan.
- Menjelaskan metode pembuatan emulsi.
- Mengenali ketidakstabilan dan mengevaluasi emulsi.

## Kasus pembuka

Seorang apoteker membuat emulsi minyak ikan untuk anak. Setelah dua hari muncul lapisan putih pekat di atas, yang hilang saat dikocok. Pada bets lain, terbentuk lapisan minyak bening di atas yang tidak mau bercampur lagi walau dikocok kuat. Mengapa keduanya berbeda, dan bagaimana memperbaiki formula serta cara pembuatannya?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Isi bab", "akar": {"t": "Emulsi", "d": "dua cairan tak bercampur", "anak": [{"t": "Dasar", "d": "tipe", "anak": [{"t": "M/A"}, {"t": "A/M"}]}, {"t": "Formulasi", "d": "emulgator", "anak": [{"t": "HLB"}, {"t": "Metode"}]}, {"t": "Mutu", "d": "stabilitas", "anak": [{"t": "Kerusakan"}, {"t": "Evaluasi"}]}]}}
```

**Emulsi** adalah sistem dua cairan yang tidak saling bercampur, satu terdispersi sebagai tetes di dalam yang lain, dan distabilkan oleh **emulgator**. Tetes disebut fase dalam atau terdispersi, sedangkan cairan yang menyelimutinya disebut fase luar atau kontinu. Emulsi dipakai oral, pada kulit, dan sebagai nutrisi parenteral.

Secara alami minyak dan air ingin kembali terpisah karena memperbesar luas antarmuka membutuhkan energi. Pengocokan memberi energi itu, tetapi tanpa emulgator tetes segera menyatu. Emulsi yang baik karenanya bukan sekadar hasil kocokan kuat.

Mengapa orang membuat emulsi? Alasan pertama adalah menyembunyikan rasa dan tekstur minyak yang tidak enak: minyak ikan atau minyak jarak lebih mudah diminum bila terbungkus air. Alasan kedua adalah menghantarkan zat yang larut minyak dalam bentuk cair dengan dosis terbagi. Alasan ketiga adalah sifat pada kulit: emulsi memadukan minyak yang melunakkan dengan air yang menyejukkan. Alasan keempat adalah gizi, karena lemak dapat diberikan lewat pembuluh darah dalam tetes sangat halus.

Ada pula kerugian yang harus dikelola. Emulsi secara termodinamika tidak stabil, mudah dirusak suhu ekstrem, rentan mikroba karena kaya air, dan lebih sulit dibuat daripada larutan. Karena itu formulator tidak hanya memikirkan rupa pada hari pembuatan, tetapi juga perilaku selama penyimpanan dan pemakaian.

Untuk memahami mengapa emulsi cenderung pecah, bayangkan satu tetes besar minyak yang dipecah menjadi jutaan tetes kecil. Luas permukaan kontak minyak dan air bertambah luar biasa, dan setiap bagian permukaan menyimpan energi. Sistem akan berusaha mengurangi energi itu dengan menyatukan tetes. Emulgator tidak menghapus kecenderungan tersebut, tetapi membuat prosesnya sangat lambat sehingga produk dapat dipakai selama masa simpannya.

## Tipe emulsi

Pada emulsi **minyak dalam air** atau M/A, minyak menjadi tetes dan air menjadi fase luar. Pada emulsi **air dalam minyak** atau A/M, sebaliknya. Ada juga emulsi ganda, misalnya A/M/A, untuk tujuan khusus.

```visual
{"id": "tipe_vis", "jenis": "skema", "judul": "Dua tipe emulsi", "panel": [{"judul": "M/A", "svg": "<svg viewBox=\"0 0 360 182\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Fase luar (kontinu).\"><rect x=\"80\" y=\"10\" width=\"200\" height=\"140\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tetes fase dalam (terdispersi).\"><ellipse cx=\"120\" cy=\"40\" rx=\"34\" ry=\"34\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tetes fase dalam (terdispersi).\"><ellipse cx=\"180\" cy=\"55\" rx=\"34\" ry=\"34\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tetes fase dalam (terdispersi).\"><ellipse cx=\"240\" cy=\"45\" rx=\"34\" ry=\"34\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tetes fase dalam (terdispersi).\"><ellipse cx=\"140\" cy=\"100\" rx=\"34\" ry=\"34\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tetes fase dalam (terdispersi).\"><ellipse cx=\"210\" cy=\"105\" rx=\"34\" ry=\"34\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tetes fase dalam (terdispersi).\"><ellipse cx=\"250\" cy=\"120\" rx=\"34\" ry=\"34\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"170.0\" font-size=\"13\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">minyak dalam air</text></svg>", "tab": "M/A", "nada": "info", "butir": ["Fase luar air"]}, {"judul": "A/M", "svg": "<svg viewBox=\"0 0 360 182\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Fase luar (kontinu).\"><rect x=\"80\" y=\"10\" width=\"200\" height=\"140\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tetes fase dalam (terdispersi).\"><ellipse cx=\"120\" cy=\"40\" rx=\"34\" ry=\"34\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tetes fase dalam (terdispersi).\"><ellipse cx=\"180\" cy=\"55\" rx=\"34\" ry=\"34\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tetes fase dalam (terdispersi).\"><ellipse cx=\"240\" cy=\"45\" rx=\"34\" ry=\"34\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tetes fase dalam (terdispersi).\"><ellipse cx=\"140\" cy=\"100\" rx=\"34\" ry=\"34\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tetes fase dalam (terdispersi).\"><ellipse cx=\"210\" cy=\"105\" rx=\"34\" ry=\"34\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tetes fase dalam (terdispersi).\"><ellipse cx=\"250\" cy=\"120\" rx=\"34\" ry=\"34\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"170.0\" font-size=\"13\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">air dalam minyak</text></svg>", "tab": "A/M", "nada": "warn", "butir": ["Fase luar minyak"]}]}
```

Fase luar menentukan sifat: M/A mudah dicuci dan terasa ringan, A/M terasa berminyak, menutup kulit, dan menahan penguapan. Tipe ditentukan terutama oleh sifat emulgator, bukan sekadar jumlah cairan. Kaidah Bancroft menyatakan fase tempat emulgator lebih larut cenderung menjadi fase luar.

```visual
{"id": "uji_tipe", "jenis": "banding", "judul": "Cara mengenali tipe", "baris": ["Jika M/A", "Jika A/M"], "panel": [{"judul": "Pengenceran air", "nilai": ["bercampur", "memisah"], "nada": "info"}, {"judul": "Pewarna larut air", "nilai": ["warna rata di fase luar", "bintik"], "nada": "info"}, {"judul": "Daya hantar", "nilai": ["menghantar", "hampir tidak"], "nada": "warn"}]}
```

Uji sederhana dapat mengenali tipe: emulsi M/A dapat diencerkan air dan menghantar listrik, A/M tidak. Pewarna yang larut air akan mewarnai fase luar pada M/A.

```visual
{"id": "rute", "jenis": "banding", "judul": "Pemakaian", "baris": ["Contoh tujuan"], "panel": [{"judul": "M/A oral", "nilai": ["rasa minyak tertutup"], "nada": "good"}, {"judul": "M/A kulit", "nilai": ["mudah dicuci"], "nada": "info"}, {"judul": "A/M kulit", "nilai": ["oklusif, lembap"], "nada": "warn"}]}
```

Tipe emulsi tidak ditentukan hanya oleh fase yang jumlahnya lebih banyak. Emulsi M/A dapat mengandung minyak cukup tinggi asalkan emulgatornya hidrofil, dan emulsi A/M dapat menampung banyak air bila emulgatornya lipofil. Namun volume fase dalam yang sangat besar membuat tetes berdesakan dan lebih mudah berbalik tipe. Pada praktik, perubahan komposisi, penambahan elektrolit, atau pemanasan dapat menggeser keseimbangan itu.

Ketika tidak yakin, gunakan lebih dari satu uji pengenalan. Pewarna dan pengenceran memberi petunjuk cepat di meja peracikan, sedangkan daya hantar mudah dilakukan dengan alat sederhana. Hasil yang saling bertentangan menandakan sistem campuran atau emulsi ganda, sehingga pemeriksaan mikroskop membantu.

Pengetahuan tipe juga dipakai saat memilih bahan tambahan. Pengawet harus berada di fase air, tempat mikroba tumbuh, sehingga pengawet yang mudah berpindah ke minyak menjadi kurang berguna. Antioksidan untuk minyak dipilih yang larut minyak. Pemanis dan perasa pada sediaan M/A dilarutkan di fase luar agar langsung terasa di lidah. Pewarna yang larut air akan terlihat merata hanya bila air menjadi fase luar.

## Emulgator

Emulgator bekerja dengan menurunkan tegangan antarmuka, membentuk lapisan pelindung di sekitar tetes, dan menimbulkan tolakan atau penghalang fisik. Emulgator yang baik juga aman, tersatukan, dan sesuai rute.

```visual
{"id": "golongan", "jenis": "banding", "judul": "Golongan emulgator", "baris": ["Cara kerja"], "panel": [{"judul": "Surfaktan", "nilai": ["turunkan tegangan antarmuka"], "nada": "good"}, {"judul": "Hidrokoloid", "nilai": ["lapisan tebal multimolekul"], "nada": "info"}, {"judul": "Padatan halus", "nilai": ["lapisan partikel"], "nada": "warn"}, {"judul": "Alami lain", "nilai": ["lesitin, kuning telur"], "nada": "info"}]}
```

```visual
{"id": "film", "jenis": "skema", "judul": "Lapisan antarmuka", "panel": [{"judul": "Surfaktan", "svg": "<svg viewBox=\"0 0 360 140\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Tetes minyak dengan satu lapis surfaktan.\"><ellipse cx=\"180\" cy=\"70\" rx=\"90\" ry=\"90\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Lapisan monomolekul di permukaan.\"><ellipse cx=\"180\" cy=\"70\" rx=\"106\" ry=\"106\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"135.0\" font-size=\"12\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">monomolekul</text></svg>", "tab": "Surfaktan", "nada": "good", "butir": ["Tipis"]}, {"judul": "Hidrokoloid", "svg": "<svg viewBox=\"0 0 360 140\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Lapisan tebal hidrokoloid.\"><ellipse cx=\"180\" cy=\"70\" rx=\"130\" ry=\"130\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tetes minyak.\"><ellipse cx=\"180\" cy=\"70\" rx=\"70\" ry=\"70\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"138.0\" font-size=\"12\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">multimolekul</text></svg>", "tab": "Polimer", "nada": "info", "butir": ["Tebal"]}]}
```

**Surfaktan** seperti sorbitan ester dan polisorbat membentuk lapisan satu molekul tebal. **Hidrokoloid** seperti gom arab membentuk lapisan tebal dan menaikkan kekentalan. **Padatan halus** seperti bentonit menempel di antarmuka sebagai lapisan partikel. Bahan alami mudah ditumbuhi mikroba sehingga perlu pengawet. Emulsi parenteral memakai emulgator yang sangat terbatas, lazimnya fosfolipid.

Memilih emulgator berarti memikirkan rute dan pengguna. Untuk oral dipakai bahan yang aman ditelan dan tidak pahit, misalnya gom arab atau ester sorbitan teretoksilasi dalam jumlah terbatas. Untuk kulit boleh lebih luas, namun iritasi tetap dinilai. Untuk suntikan sangat sedikit pilihan karena tuntutan keamanan dan bebas pirogen. Muatan juga penting: surfaktan anionik tidak tersatukan dengan bahan kationik seperti sebagian antiseptik, sehingga surfaktan nonionik sering dipilih karena lebih toleran terhadap pH dan elektrolit.

Jumlah emulgator harus cukup untuk menutup seluruh permukaan tetes. Makin halus tetes, makin luas permukaan, sehingga emulgator yang tadinya cukup menjadi kurang. Kelebihan juga tidak menguntungkan karena menimbulkan busa, rasa, atau iritasi.

Lapisan antarmuka yang kuat membuat dua tetes yang bertabrakan tidak langsung menyatu. Pada emulsi dengan surfaktan, campuran molekul hidrofil dan lipofil dapat tersusun rapat saling melengkapi sehingga lapisannya lebih kokoh daripada satu surfaktan saja. Itulah salah satu alasan campuran surfaktan sering memberi hasil lebih baik. Pada emulsi dengan hidrokoloid, lapisan tebal dan kekentalan fase luar bersama-sama menghambat tumbukan dan penggabungan.

## HLB campuran

**HLB** atau keseimbangan hidrofil lipofil adalah angka yang menggambarkan kecenderungan surfaktan. Angka rendah lipofil, cocok untuk A/M; angka tinggi hidrofil, cocok untuk M/A. Tiap fase minyak memiliki HLB yang dibutuhkan untuk teremulsi baik.

```visual
{"id": "hlb_skala", "jenis": "banding", "judul": "Skala HLB", "baris": ["Sifat", "Kegunaan"], "panel": [{"judul": "3-6", "nilai": ["lipofil", "emulgator A/M"], "nada": "warn"}, {"judul": "7-9", "nilai": ["menengah", "pembasah"], "nada": "info"}, {"judul": "8-18", "nilai": ["hidrofil", "emulgator M/A"], "nada": "good"}]}
```

Campuran dua surfaktan sering lebih stabil daripada satu. HLB campuran adalah rata-rata tertimbang: HLB masing-masing dikalikan fraksi massanya lalu dijumlahkan.

```visual
{"id": "hlb_campur", "jenis": "kalkulator", "judul": "HLB campuran", "input": [{"k": "a", "l": "HLB A", "v": 15, "u": ""}, {"k": "x", "l": "Bagian A", "v": 60, "u": "%"}, {"k": "b", "l": "HLB B", "v": 4.3, "u": ""}], "langkah": [], "hasil": {"l": "HLB", "f": "(a*x+b*(100-x))/100", "u": "", "catatan": "Rata-rata tertimbang."}, "contoh": [{"nama": "A 40%", "nilai": {"x": 40}}]}
```

Untuk mencapai HLB sasaran dari surfaktan A yang tinggi dan B yang rendah, fraksi A adalah selisih sasaran dengan B dibagi selisih A dengan B.

```visual
{"id": "hlb_bagian", "jenis": "kalkulator", "judul": "Bagian surfaktan A untuk HLB sasaran", "input": [{"k": "t", "l": "HLB sasaran", "v": 12, "u": ""}, {"k": "a", "l": "HLB A", "v": 15, "u": ""}, {"k": "b", "l": "HLB B", "v": 4.3, "u": ""}], "langkah": [], "hasil": {"l": "Persen A", "f": "(t-b)/(a-b)*100", "u": "%", "catatan": "Sisanya B."}, "contoh": [{"nama": "sasaran 9", "nilai": {"t": 9}}]}
```

```visual
{"id": "massa_em", "jenis": "kalkulator", "judul": "Massa emulgator", "input": [{"k": "m", "l": "Total emulgator", "v": 5, "u": "g"}, {"k": "x", "l": "Bagian A", "v": 60, "u": "%"}], "langkah": [], "hasil": {"l": "Massa A", "f": "m*x/100", "u": "g", "catatan": "B = total dikurangi A."}, "contoh": [{"nama": "total 10", "nilai": {"m": 10}}]}
```

Contoh perhitungan memperjelas. Diminta campuran dengan HLB dua belas dari polisorbat berHLB lima belas dan ester sorbitan berHLB empat koma tiga. Fraksi polisorbat sama dengan selisih sasaran dengan nilai rendah, yaitu tujuh koma tujuh, dibagi selisih kedua nilai, yaitu sepuluh koma tujuh, sehingga sekitar tujuh puluh dua persen. Sisanya ester sorbitan. Untuk lima gram emulgator total, polisorbat sekitar tiga koma enam gram dan sisanya satu koma empat gram.

Angka HLB adalah alat bantu, bukan jaminan. Dua campuran dengan HLB sama belum tentu memberi kestabilan sama karena struktur kimia dan sifat minyaknya berbeda. Karena itu HLB dipakai untuk mempersempit pilihan, lalu dibuktikan dengan percobaan.

Perlu diingat bahwa minyak yang berbeda memiliki HLB butuh yang berbeda, dan campuran beberapa minyak memiliki HLB butuh hasil rata-rata tertimbang dari minyak-minyaknya. Menghitung dengan cara itu memberi titik awal yang masuk akal, lalu beberapa emulsi percobaan dengan nilai sedikit di atas dan di bawahnya dibandingkan. Yang dipilih adalah formula dengan tetes paling halus dan paling sedikit berubah setelah penyimpanan.

## Metode pembuatan

Skala kecil mengenal **gom kering**, **gom basah**, dan **metode botol**. Pada gom kering dipakai perbandingan minyak, air, dan gom sekitar empat, dua, dan satu untuk minyak tetap. Gom digerus dengan minyak lalu air ditambahkan sekaligus, digerus kuat sampai terbentuk massa putih yang berbunyi khas, disebut korpus emulsi, baru diencerkan.

```visual
{"id": "gom_alur", "jenis": "alur", "judul": "Metode gom kering 4:2:1", "langkah": [{"t": "Gom + minyak", "d": "gerus", "nada": "info"}, {"t": "Tambah air sekaligus", "d": "2 bagian", "nada": "warn"}, {"t": "Korpus emulsi", "d": "krim putih", "nada": "good"}, {"t": "Encerkan", "d": "sampai volume", "nada": "info"}]}
```

```visual
{"id": "gom_hit", "jenis": "kalkulator", "judul": "Perbandingan 4:2:1", "input": [{"k": "m", "l": "Minyak", "v": 20, "u": "g"}], "langkah": [], "hasil": {"l": "Air (g)", "f": "m/2", "u": "g", "catatan": "Gom = minyak/4."}, "contoh": [{"nama": "minyak 40", "nilai": {"m": 40}}]}
```

```visual
{"id": "metode", "jenis": "banding", "judul": "Metode pembuatan", "baris": ["Ciri"], "panel": [{"judul": "Gom kering", "nilai": ["gom ke minyak dulu"], "nada": "good"}, {"judul": "Gom basah", "nilai": ["gom ke air dulu"], "nada": "info"}, {"judul": "Botol", "nilai": ["minyak atsiri encer"], "nada": "warn"}, {"judul": "Sabun in situ", "nilai": ["asam lemak + basa saat dicampur"], "nada": "info"}]}
```

```visual
{"id": "pilih_metode", "jenis": "pohon", "judul": "Algoritma: memilih metode", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Minyak mudah menguap dan encer?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Metode botol", "alasan": "Gom kering di botol lalu dikocok.", "nada": "warn"}, "c": {"tanya": "Gom dilarutkan lebih dulu?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Gom basah", "alasan": "Minyak ditambahkan sedikit demi sedikit.", "nada": "info"}, "e": {"hasil": "Gom kering", "alasan": "Gom digerus dengan minyak.", "nada": "good"}}}
```

Pada emulsi krim dengan lilin, **fase minyak** dilelehkan dan **fase air** dipanaskan hampir sama suhunya agar tidak membeku saat dicampur, lalu diaduk sampai dingin. Pemakaian homogenizer mengecilkan dan menyeragamkan tetes.

```visual
{"id": "proses", "jenis": "tahap", "judul": "Membuat emulsi panas", "tahap": [{"label": "1", "judul": "Fase minyak", "nada": "info", "butir": ["lelehkan 70 C"]}, {"label": "2", "judul": "Fase air", "nada": "info", "butir": ["panaskan setara"]}, {"label": "3", "judul": "Campur", "nada": "warn", "butir": ["aduk kuat"]}, {"label": "4", "judul": "Dinginkan", "nada": "good", "butir": ["aduk sampai dingin"]}]}
```

Kegagalan membentuk korpus emulsi biasanya terlihat sejak awal sebagai campuran yang encer, berminyak, dan tidak berbunyi khas. Penyebab umum adalah perbandingan tidak tepat, mortir basah padahal minyak harus lebih dulu menyatu dengan gom, air ditambahkan sedikit demi sedikit, atau pengadukan kurang kuat. Memperbaikinya lebih sulit daripada memulai ulang dengan teknik yang benar.

Setelah korpus terbentuk, pengenceran dilakukan perlahan sambil terus diaduk, lalu bahan lain seperti pemanis, perasa, dan pengawet ditambahkan. Bahan yang dapat merusak gom, misalnya alkohol pekat atau elektrolit banyak, ditambahkan hati-hati atau dihindari. Akhirnya volume dicukupkan dan sediaan dipindahkan ke wadah yang menyisakan ruang untuk dikocok.

Pada krim, suhu kedua fase sekitar tujuh puluh derajat menjaga lilin tetap cair. Bila air dingin ditambahkan ke minyak panas, lilin membeku mendadak menjadi butiran dan krim terasa berpasir. Pengadukan dilanjutkan sampai dingin agar struktur terbentuk merata.

## Ketidakstabilan emulsi

```visual
{"id": "rusak", "jenis": "banding", "judul": "Ketidakstabilan", "baris": ["Bisa balik?", "Ciri"], "panel": [{"judul": "Krimming", "nilai": ["ya", "lapisan krim"], "nada": "info"}, {"judul": "Flokulasi", "nilai": ["ya", "tetes bergerombol"], "nada": "info"}, {"judul": "Koalesensi", "nilai": ["tidak", "tetes membesar"], "nada": "warn"}, {"judul": "Pecah", "nilai": ["tidak", "dua lapisan"], "nada": "bad"}]}
```

**Krimming** adalah naik atau turunnya tetes membentuk lapisan pekat karena beda kerapatan; bersifat dapat dibalik. **Flokulasi** adalah tetes yang bergerombol namun tetap terpisah. **Koalesensi** adalah penyatuan tetes menjadi besar, berujung pada **pemecahan** dua lapisan yang tidak dapat dipulihkan. **Inversi fase** adalah berbaliknya tipe emulsi, misalnya M/A menjadi A/M akibat perubahan komposisi, suhu, atau elektrolit.

Laju krimming mengikuti hukum Stokes: kecilkan tetes, naikkan viskositas fase luar, dan samakan kerapatan. Koalesensi dicegah dengan lapisan antarmuka yang kuat dan jumlah emulgator cukup. Pertumbuhan mikroba, oksidasi minyak, dan suhu ekstrem juga merusak.

```visual
{"id": "inversi", "jenis": "pohon", "judul": "Algoritma: emulsi rusak", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Kocok, kembali merata?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Krimming atau flokulasi", "alasan": "Masih bisa diperbaiki; tinjau viskositas.", "nada": "info"}, "c": {"tanya": "Ada dua lapisan jelas?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Pemisahan total", "alasan": "Jangan dipakai.", "nada": "bad"}, "e": {"hasil": "Curiga inversi fase", "alasan": "Periksa tipe dengan uji.", "nada": "warn"}}}
```

Membedakan ketidakstabilan yang dapat dan tidak dapat dipulihkan penting untuk mengambil keputusan. Krimming dan flokulasi masih menyisakan tetes yang utuh, sehingga pengocokan mengembalikan keseragaman, meskipun keduanya menandakan sistem perlu diperbaiki karena dapat berlanjut. Koalesensi mengubah ukuran tetes secara permanen, dan pemecahan merupakan ujung dari proses itu.

```visual
{"id": "kurva_krim", "jenis": "kurva", "judul": "Tinggi lapisan krim terhadap waktu", "kualitatif": true, "x": {"min": 0, "max": 30, "label": "Hari"}, "y": {"min": 0, "max": 40, "label": "Lapisan krim (%)"}, "seri": [{"nama": "encer", "nada": "warn", "titik": [[0, 0], [2, 15], [7, 28], [30, 35]]}, {"nama": "kental, tetes kecil", "nada": "good", "titik": [[0, 0], [2, 1], [7, 4], [30, 10]]}]}
```

Suhu tinggi mempercepat gerak tetes dan dapat merusak lapisan emulgator. Pembekuan membentuk kristal es yang menembus lapisan antarmuka, sehingga emulsi pecah saat mencair. Elektrolit dalam jumlah besar menekan muatan permukaan. Mikroba dapat mencerna emulgator alami atau mengubah pH. Karena banyak penyebab, penyelidikan memeriksa formula, proses, wadah, dan riwayat penyimpanan secara bersamaan.

Dalam menghadapi emulsi yang bermasalah, kerjakan urutan pertanyaan yang tetap. Apakah perubahan dapat dipulihkan dengan kocokan? Apakah sudah berbau atau berubah warna? Apakah pernah membeku atau kepanasan? Apakah ada bahan baru yang dicampurkan? Jawaban itu mempersempit penyebab. Krimming mengarah ke kerapatan, ukuran, dan kekentalan. Koalesensi mengarah ke emulgator dan cara pembuatan. Inversi mengarah ke komposisi, suhu, atau elektrolit. Perubahan bau mengarah ke oksidasi atau mikroba.

Perbaikan formula dilakukan satu perubahan pada satu waktu agar pengaruhnya jelas. Mengubah emulgator, kadar, dan proses sekaligus membuat penyebab keberhasilan atau kegagalan tidak dapat diketahui. Catat setiap percobaan beserta hasil pengamatan pada waktu yang sama.

## Evaluasi emulsi

```visual
{"id": "uji", "jenis": "banding", "judul": "Evaluasi emulsi", "baris": ["Menilai"], "panel": [{"judul": "Organoleptik", "nilai": ["rupa, bau, lapisan"], "nada": "info"}, {"judul": "Ukuran tetes", "nilai": ["pertumbuhan"], "nada": "warn"}, {"judul": "Sentrifugasi", "nilai": ["percepatan"], "nada": "info"}, {"judul": "Viskositas dan pH", "nilai": ["perubahan"], "nada": "good"}]}
```

Mutu diperiksa lewat penampilan dan lapisan, ukuran serta distribusi tetes, viskositas, pH, tipe emulsi, kadar zat, dan uji mikroba. Uji percepatan seperti sentrifugasi serta siklus beku cair membantu memperkirakan perilaku. Hasilnya dibandingkan antarwaktu untuk mendeteksi kecenderungan.

```visual
{"id": "pasangan", "jenis": "pasangan", "judul": "Pasangkan istilah", "pasangan": [{"a": "Lapisan atas pekat", "b": "krimming"}, {"a": "Tetes menyatu", "b": "koalesensi"}, {"a": "Tipe berbalik", "b": "inversi fase"}, {"a": "HLB tinggi", "b": "emulgator M/A"}, {"a": "Gom arab", "b": "lapisan multimolekul"}]}
```

> [!klinis] Kembali ke kasus minyak ikan
> Lapisan putih yang hilang saat dikocok adalah krimming; kurangi dengan menaikkan viskositas dan mengecilkan tetes. Lapisan minyak bening yang menetap adalah pemecahan; periksa jumlah emulgator, korpus emulsi, dan suhu.

> [!warning] Emulsi pecah
> Emulsi yang sudah memisah tidak boleh dipakai.

> [!tip] HLB
> Rata-rata tertimbang: kalikan masing-masing dengan fraksinya lalu jumlahkan.

Uji stabilitas memeriksa sediaan pada beberapa waktu dan suhu. Emulsi yang tampak baik pada hari pertama bisa menunjukkan pertumbuhan tetes setelah beberapa minggu, yang hanya terlihat lewat pengukuran ukuran. Siklus beku cair dan penyimpanan pada suhu tinggi memperkirakan ketahanan terhadap perjalanan dan penyimpanan yang tidak ideal. Sentrifugasi mempercepat pemisahan secara buatan, tetapi hasilnya dibaca sebagai petunjuk, bukan pengganti uji waktu nyata.

Untuk nutrisi parenteral, batas ukuran tetes jauh lebih ketat karena tetes besar dapat menyumbat pembuluh kecil. Kantong diperiksa sebelum diberikan, dan yang menunjukkan lapisan minyak atau perubahan rupa tidak digunakan. Pencampuran ion bermuatan banyak dapat merusak emulsi sehingga urutan pencampuran diatur dengan hati-hati.

Sebuah cara praktis memahami evaluasi adalah mengingat apa yang dapat berubah: rupa, ukuran, kekentalan, keasaman, kadar, dan kebersihan mikroba. Setiap perubahan memberi petunjuk tentang sumber masalah. Kekentalan turun bisa berarti hidrokoloid terurai; pH turun bisa berarti minyak teroksidasi atau mikroba tumbuh; tetes membesar menunjukkan lapisan antarmuka tidak cukup. Catatan stabilitas yang rapi membuat keputusan batas pakai dapat dipertanggungjawabkan.

## Sudut Dokter

Pemilihan basis emulsi pada kulit memengaruhi hasil terapi. Kulit kering dan bersisik lebih terbantu oleh A/M yang oklusif, sedangkan area luas, berambut, atau basah lebih nyaman dengan M/A yang mudah dicuci. Emulsi lipid intravena dipantau karena risiko infeksi dan gangguan metabolik lemak. Saat meresepkan, sebut bentuk sediaan yang sesuai keluhan.

Saat menerima resep emulsi racikan, periksa lebih dulu apakah bahan yang diminta tersatukan, apakah jumlah minyak memerlukan emulgator tambahan, dan berapa lama produk harus bertahan. Permintaan batas pakai panjang tanpa data kestabilan sebaiknya dijawab dengan batas yang pendek dan jelas, disertai cara simpan yang sesuai. Penjelasan singkat kepada dokter dan pasien mencegah harapan yang tidak realistis terhadap sediaan racikan.

Dengan memahami mekanisme kerusakan, apoteker dapat memperbaiki formula secara terarah, bukan sekadar mencoba-coba tanpa arah.

## Sudut Apoteker

Apoteker menghitung HLB, memilih emulgator dan pengawet yang tersatukan, membuat korpus emulsi dengan teknik yang benar, dan menetapkan batas pakai. Pasien diberi tahu mengocok sebelum memakai dan tidak memakai produk yang sudah memisah. Di industri, apoteker mengendalikan suhu, pengadukan, urutan penambahan, dan homogenisasi.

Dalam konseling, jelaskan bahwa lapisan krim pada botol boleh dikocok kembali bila produknya memang begitu, tetapi lapisan minyak yang tidak bercampur berarti obat harus dikembalikan. Ajarkan menyimpan pada suhu yang tertulis, menutup rapat, dan memakai alat takar yang bersih. Untuk sediaan kulit, anjurkan tidak mencampur dua krim di telapak tangan tanpa arahan, karena dapat merusak kestabilan salah satunya.

Peran apoteker di rumah sakit juga termasuk memeriksa campuran nutrisi parenteral sebelum dikirim ke ruang rawat. Label mencantumkan komposisi, kecepatan pemberian yang dianjurkan, batas waktu pakai, dan suhu simpan. Perubahan rupa dilaporkan dan kantong tidak digunakan. Pada pelayanan komunitas, apoteker menjawab pertanyaan sederhana tentang lapisan pada botol dan menuntun pasien membedakan hal yang wajar dari yang berbahaya.

Jika ragu, simpan sampel dan catat nomor bets agar keluhan dapat ditelusuri. Penelusuran yang baik membantu produsen memperbaiki formula atau proses.

## Pola kasus high-yield {highyield}

- Fase luar air: M/A, dapat diencerkan air.
- HLB rendah: A/M; tinggi: M/A.
- Gom kering: 4:2:1.
- Lapisan krim pulih saat dikocok: krimming.
- Dua lapisan menetap: pecah.
- Tipe berbalik: inversi fase.

## Flashcard {kartu}

- [tipe emulsi] Apa fase luar pada emulsi M/A? :: Air (cair luar)
- [tipe emulsi] Apa fase dalam pada emulsi A/M? :: Tetes air
- [tipe emulsi] Kaidah apa mengaitkan kelarutan emulgator dan tipe? :: Bancroft
- [tipe emulsi] Emulsi mana yang mudah dicuci air? :: Minyak dalam air
- [tipe emulsi] Uji apa membedakan tipe dengan listrik? :: Konduktivitas
- [emulgator] Apa fungsi utama emulgator dalam emulsi? :: Menstabilkan tetes
- [emulgator] Sebutkan contoh emulgator hidrokoloid yang klasik! :: Gom arab
- [emulgator] Lapisan seperti apa dibentuk surfaktan? :: Monomolekul
- [emulgator] Sebutkan contoh emulgator padatan halus! :: Bentonit
- [emulgator] Mengapa emulgator alami butuh pengawet? :: Rentan mikroba
- [HLB campuran] Apa arti HLB rendah suatu surfaktan? :: Lipofil, tipe A/M
- [HLB campuran] Apa arti HLB tinggi suatu surfaktan? :: Hidrofil, tipe M/A
- [HLB campuran] Bagaimana menghitung HLB dua surfaktan? :: Rata-rata tertimbang
- [HLB campuran] Berapa HLB campuran 50:50 nilai 4 dan 14? :: Sembilan
- [HLB campuran] Apa nama HLB yang diperlukan minyak? :: HLB butuh
- [metode pembuatan] Berapa perbandingan minyak air gom kering? :: 4 banding 2 banding 1
- [metode pembuatan] Apa nama massa awal emulsi gom? :: Korpus emulsi
- [metode pembuatan] Metode apa cocok untuk minyak atsiri? :: Metode botol
- [metode pembuatan] Pada gom basah gom dicampur dulu dengan apa? :: Air bersih
- [metode pembuatan] Mengapa kedua fase disamakan suhunya? :: Cegah membeku
- [ketidakstabilan emulsi] Apa lapisan pekat yang hilang saat dikocok? :: Krimming
- [ketidakstabilan emulsi] Apa penyatuan tetes yang tak dapat balik? :: Koalesensi
- [ketidakstabilan emulsi] Apa istilah pembalikan tipe emulsi? :: Inversi fase
- [ketidakstabilan emulsi] Hukum apa menjelaskan laju krimming? :: Stokes
- [ketidakstabilan emulsi] Apa istilah tetes bergerombol tanpa menyatu? :: Flokulasi
- [evaluasi emulsi] Sebutkan uji percepatan yang lazim untuk emulsi! :: Sentrifugasi
- [evaluasi emulsi] Apa yang dinilai lewat mikroskop emulsi? :: Ukuran tetes
- [evaluasi emulsi] Apa dilakukan pada siklus beku cair? :: Uji ketahanan suhu
- [evaluasi emulsi] Emulsi pecah boleh dipakai atau tidak? :: Tidak boleh
- [evaluasi emulsi] Apa yang dibandingkan antarwaktu stabilitas? :: Perubahan sifat
- [tipe emulsi] Sebutkan contoh emulsi ganda yang dikenal! :: A/M/A
- [emulgator] Emulgator apa lazim pada emulsi parenteral? :: Fosfolipid
- [HLB campuran] Kisaran HLB mana untuk pembasah? :: Tujuh sampai sembilan
- [metode pembuatan] Alat apa menyeragamkan ukuran tetes? :: Homogenizer
- [ketidakstabilan emulsi] Apa penyebab krimming secara fisik? :: Beda kerapatan
- [evaluasi emulsi] Sebutkan sifat emulsi yang diukur elektroda! :: Nilai pH
- [metode pembuatan] Apa dilakukan sesudah korpus terbentuk? :: Diencerkan
- [tipe emulsi] Emulsi mana yang bersifat oklusif di kulit? :: Air dalam minyak
- [emulgator] Apa yang diturunkan surfaktan di antarmuka? :: Tegangan antarmuka
- [ketidakstabilan emulsi] Apa yang dilakukan pada krimming ringan? :: Kocok kembali
