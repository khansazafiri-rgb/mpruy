<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menyebut kebutuhan nutrisi dan oksigen mikroba.
- Menjelaskan empat fase kurva pertumbuhan dan artinya bagi obat.
- Menjelaskan pengaruh suhu, pH, garam, dan aktivitas air.
- Memilih media dasar, diperkaya, selektif, dan diferensial.
- Menghitung CFU per mL dan waktu generasi.

## Kasus pembuka

Seorang pasien membawa botol sirup racikan yang dibuat tiga minggu lalu dan disimpan di meja dapur. Di dalamnya tampak gumpalan putih keabuan seperti kapas, baunya asam, dan tutupnya sedikit menggembung. Ia bertanya apakah cukup disaring lalu diminum lagi karena obatnya masih banyak.

Mengapa kuman dapat tumbuh di dalam sirup yang manis? Dan bagaimana apoteker mencegah serta mengukur pertumbuhan seperti ini?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Pertumbuhan", "d": "memberi makan dan menghitung", "anak": [{"t": "Nutrisi", "d": "bahan", "anak": [{"t": "C"}, {"t": "N"}]}, {"t": "Fase", "d": "kurva", "anak": [{"t": "Log"}]}, {"t": "Lingkungan", "d": "suhu pH", "anak": [{"t": "O2"}]}, {"t": "Media", "d": "agar", "anak": [{"t": "Selektif"}]}, {"t": "Hitung", "d": "CFU", "anak": [{"t": "TPC"}]}]}}
```

Mikroba tumbuh bila mendapat makanan, air, suhu yang cocok, dan tidak ada penghambat. Bagi laboratorium, pengetahuan itu dipakai untuk **menumbuhkan** kuman agar dapat dikenali. Bagi industri dan apotek, pengetahuan yang sama dibalik untuk **mencegah** pertumbuhan pada sediaan.

Bakteri berkembang biak dengan membelah diri, sehingga pertumbuhan berarti bertambahnya jumlah sel, bukan bertambah besarnya satu sel. Satu sel yang membelah berulang di atas agar membentuk gundukan yang terlihat mata, disebut **koloni**.

Bayangkan memelihara tanaman dalam pot. Tanah, air, cahaya, dan suhu menentukan apakah tanaman tumbuh subur atau layu. Mikroba serupa: berikan makanan dan air, ia berkembang; cabut salah satu, ia berhenti. Bedanya, kecepatan mikroba luar biasa. Satu sel yang membelah tiap dua puluh menit, bila tidak ada batasan, dapat menjadi jutaan sel dalam waktu kurang dari tujuh jam. Di alam, batasan selalu ada, tetapi angka itu menjelaskan mengapa sedikit pencemaran dapat berubah menjadi masalah besar dalam semalam.

Pengetahuan tentang syarat hidup ini dipakai dua arah sepanjang bab. Ketika mencari penyebab penyakit, kita berusaha memberi kondisi sebaik mungkin agar kuman muncul di cawan. Ketika menjaga mutu obat, kita menghapus sebanyak mungkin syarat itu agar kuman yang masuk tidak sempat bertambah.

## Kebutuhan nutrisi

```visual
{"id": "unsur", "jenis": "banding", "judul": "Kebutuhan nutrisi", "baris": ["Untuk apa", "Contoh"], "panel": [{"judul": "Karbon", "nilai": ["rangka dan energi", "glukosa"], "nada": "good"}, {"judul": "Nitrogen", "nilai": ["protein, asam nukleat", "pepton, amonium"], "nada": "info"}, {"judul": "Mineral", "nilai": ["kofaktor", "Mg, Fe"], "nada": "warn"}, {"judul": "Faktor tumbuh", "nilai": ["tak bisa dibuat sendiri", "vitamin, hemin"], "nada": "bad"}]}
```

Setiap sel membutuhkan sumber **karbon** untuk membangun rangka molekul dan sebagai bahan bakar, sumber **nitrogen** untuk protein dan asam nukleat, sulfur, fosfor, serta mineral dalam jumlah kecil. Air adalah pelarut semua reaksi. Media laboratorium biasanya memakai pepton, yaitu protein yang sudah dipecah, ditambah ekstrak daging atau ragi yang kaya vitamin.

```visual
{"id": "tipe", "jenis": "hierarki", "judul": "Cara memperoleh energi", "akar": {"t": "Mikroba", "d": "sumber energi dan karbon", "anak": [{"t": "Autotrof", "d": "CO2", "anak": [{"t": "Fotosintesis"}]}, {"t": "Heterotrof", "d": "organik", "anak": [{"t": "Patogen"}]}, {"t": "Fastidious", "d": "manja", "anak": [{"t": "Perlu darah"}]}]}}
```

Kuman patogen umumnya **heterotrof**: energi dan karbonnya berasal dari senyawa organik. Sebagian disebut **fastidious** atau manja karena tidak sanggup membuat beberapa faktor tumbuh sendiri. Haemophilus influenzae, misalnya, memerlukan hemin dan NAD yang dilepas dari sel darah merah yang dipanaskan, sehingga ditanam pada agar coklat. Ada pula yang tidak dapat ditumbuhkan pada media buatan sama sekali, seperti bakteri penyebab sifilis, sehingga diperiksa dengan cara lain.

Besi menarik perhatian khusus. Tubuh manusia menyembunyikan besi dalam protein pengikat, dan bakteri membuat senyawa pengambil besi untuk merebutnya. Perebutan ini ikut menentukan apakah infeksi dapat berkembang.

```visual
{"id": "oksigen", "jenis": "skema", "judul": "Kebutuhan oksigen: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 70\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"tumbuh di permukaan, butuh oksigen\"><rect x=\"10\" y=\"15\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"50.0\" y=\"36.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Obligat aerob</text></g><g data-tip=\"tumbuh di dasar, mati oleh oksigen\"><rect x=\"105\" y=\"15\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"145.0\" y=\"36.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Obligat anaerob</text></g><g data-tip=\"tumbuh di seluruh tabung, lebih lebat di atas\"><rect x=\"200\" y=\"15\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"240.0\" y=\"36.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fakultatif</text></g><g data-tip=\"tumbuh sedikit di bawah permukaan\"><rect x=\"295\" y=\"15\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"335.0\" y=\"36.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Mikroaerofil</text></g></svg>", "tab": "Semua", "nada": "info", "butir": ["Empat kelompok"]}, {"judul": "Aerob", "svg": "<svg viewBox=\"0 0 360 70\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"tumbuh di permukaan, butuh oksigen\"><rect x=\"10\" y=\"15\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"50.0\" y=\"36.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Obligat aerob</text></g><g data-tip=\"tumbuh di dasar, mati oleh oksigen\"><rect x=\"105\" y=\"15\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"145.0\" y=\"36.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Obligat anaerob</text></g><g data-tip=\"tumbuh di seluruh tabung, lebih lebat di atas\"><rect x=\"200\" y=\"15\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"240.0\" y=\"36.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fakultatif</text></g><g data-tip=\"tumbuh sedikit di bawah permukaan\"><rect x=\"295\" y=\"15\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"335.0\" y=\"36.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Mikroaerofil</text></g></svg>", "tab": "Aerob", "nada": "good", "butir": ["Permukaan"]}, {"judul": "Anaerob", "svg": "<svg viewBox=\"0 0 360 70\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"tumbuh di permukaan, butuh oksigen\"><rect x=\"10\" y=\"15\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"50.0\" y=\"36.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Obligat aerob</text></g><g data-tip=\"tumbuh di dasar, mati oleh oksigen\"><rect x=\"105\" y=\"15\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"145.0\" y=\"36.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Obligat anaerob</text></g><g data-tip=\"tumbuh di seluruh tabung, lebih lebat di atas\"><rect x=\"200\" y=\"15\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"240.0\" y=\"36.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fakultatif</text></g><g data-tip=\"tumbuh sedikit di bawah permukaan\"><rect x=\"295\" y=\"15\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"335.0\" y=\"36.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Mikroaerofil</text></g></svg>", "tab": "Anaerob", "nada": "bad", "butir": ["Dasar"]}, {"judul": "Fakultatif", "svg": "<svg viewBox=\"0 0 360 70\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"tumbuh di permukaan, butuh oksigen\"><rect x=\"10\" y=\"15\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"50.0\" y=\"36.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Obligat aerob</text></g><g data-tip=\"tumbuh di dasar, mati oleh oksigen\"><rect x=\"105\" y=\"15\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"145.0\" y=\"36.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Obligat anaerob</text></g><g data-tip=\"tumbuh di seluruh tabung, lebih lebat di atas\"><rect x=\"200\" y=\"15\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"240.0\" y=\"36.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fakultatif</text></g><g data-tip=\"tumbuh sedikit di bawah permukaan\"><rect x=\"295\" y=\"15\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"335.0\" y=\"36.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Mikroaerofil</text></g></svg>", "tab": "Fakultatif", "nada": "info", "butir": ["Seluruh"]}, {"judul": "Mikro", "svg": "<svg viewBox=\"0 0 360 70\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"tumbuh di permukaan, butuh oksigen\"><rect x=\"10\" y=\"15\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"50.0\" y=\"36.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Obligat aerob</text></g><g data-tip=\"tumbuh di dasar, mati oleh oksigen\"><rect x=\"105\" y=\"15\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"145.0\" y=\"36.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Obligat anaerob</text></g><g data-tip=\"tumbuh di seluruh tabung, lebih lebat di atas\"><rect x=\"200\" y=\"15\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"240.0\" y=\"36.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fakultatif</text></g><g data-tip=\"tumbuh sedikit di bawah permukaan\"><rect x=\"295\" y=\"15\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"335.0\" y=\"36.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Mikroaerofil</text></g></svg>", "tab": "Mikro", "nada": "warn", "butir": ["Sedikit"]}]}
```

**Oksigen** bukan kebutuhan semua mikroba. Aerob obligat harus memilikinya. Anaerob obligat tidak mempunyai enzim yang cukup untuk menetralkan radikal oksigen sehingga mati bila terpapar. Fakultatif anaerob dapat memakai oksigen bila ada dan beralih ke fermentasi bila tidak. Mikroaerofil menyukai kadar oksigen rendah, dan sebagian kuman tumbuh lebih baik bila karbon dioksida dinaikkan.

Sel tumbuh juga mengubah lingkungannya sendiri. Fermentasi gula menghasilkan asam dan gas, yang menurunkan pH sehingga sediaan dapat berubah rasa, warna, atau menggembung. Sebagian bakteri menghasilkan enzim yang memecah gelatin, lemak, atau pengemulsi, membuat krim memisah atau sirup mengental. Perubahan fisik seperti itu sering menjadi petunjuk pertama bagi pasien, walau sediaan yang tampak normal belum tentu bebas kuman.

Cara mikroba mendapat energi ikut menentukan hasil sampingannya. Dengan oksigen, glukosa dipecah sempurna menjadi karbon dioksida dan air dengan energi besar. Tanpa oksigen, fermentasi menghasilkan energi jauh lebih kecil serta produk seperti asam laktat, etanol, atau gas. Produk-produk ini dipakai manusia untuk membuat yoghurt, roti, dan bahan baku industri, tetapi pada sediaan obat merupakan tanda kerusakan.

Mengenali kebutuhan oksigen membantu memilih tempat dan cara mengambil spesimen. Nanah dari abses dalam yang berbau busuk, misalnya, mengarahkan dugaan ke kuman anaerob. Sampel semacam itu diambil dengan jarum dan segera dimasukkan wadah khusus, bukan dengan kapas usap yang mengering di udara.

## Fase pertumbuhan

```visual
{"id": "fase", "jenis": "kurva", "judul": "Kurva pertumbuhan tertutup", "kualitatif": true, "x": {"min": 0, "max": 24, "label": "jam"}, "y": {"min": 0, "max": 10, "label": "log sel"}, "seri": [{"nama": "bakteri", "nada": "good", "titik": [[0, 2], [2, 2], [4, 3.5], [8, 7], [10, 8.5], [16, 8.5], [20, 7.5], [24, 6]]}]}
```

```visual
{"id": "empat", "jenis": "tahap", "judul": "Empat fase", "tahap": [{"label": "1", "judul": "Lag", "nada": "info", "butir": ["menyiapkan enzim"]}, {"label": "2", "judul": "Log", "nada": "good", "butir": ["membelah cepat, peka antibiotik"]}, {"label": "3", "judul": "Stasioner", "nada": "warn", "butir": ["nutrisi habis"]}, {"label": "4", "judul": "Kematian", "nada": "bad", "butir": ["lebih banyak mati"]}]}
```

Di dalam wadah tertutup, pertumbuhan mengikuti pola khas. Pada **fase lag**, sel baru dipindahkan dan menyiapkan enzim; jumlahnya hampir tetap meskipun sel aktif. Pada **fase log** atau eksponensial, setiap sel membelah dalam selang yang tetap sehingga jumlah berlipat dua berulang-ulang. Pada **fase stasioner**, nutrisi menipis dan limbah menumpuk sehingga jumlah yang lahir seimbang dengan yang mati. Pada **fase kematian**, yang mati lebih banyak.

```visual
{"id": "gen", "jenis": "kalkulator", "judul": "Waktu generasi", "input": [{"k": "n0", "l": "Jumlah awal", "v": 1000, "u": "sel"}, {"k": "n", "l": "Jumlah akhir", "v": 8000, "u": "sel"}, {"k": "t", "l": "Lama", "v": 60, "u": "menit"}], "langkah": [], "hasil": {"l": "Waktu generasi", "f": "t*log(2)/log(n/n0)", "u": "menit", "catatan": "Dipakai pada fase log saja."}, "contoh": [{"nama": "lambat", "nilai": {"t": 180}}]}
```

Sumbu jumlah sel biasanya digambar dalam logaritma, sehingga fase log tampak sebagai garis lurus. Kemiringannya menunjukkan kecepatan tumbuh. Escherichia coli pada kondisi baik dapat membelah sekitar dua puluh menit, sedangkan Mycobacterium tuberculosis memerlukan belasan sampai dua puluh jam lebih, sehingga kulturnya perlu berminggu-minggu dan pengobatannya lama.

Fase ini berarti bagi terapi. Antibiotik yang menyerang dinding atau pembuatan protein bekerja paling kuat pada sel yang aktif membelah. Sel yang berhenti, termasuk sel persisten dalam biofilm, bertahan lalu tumbuh lagi setelah obat dihentikan. Pada fase stasioner sebagian bakteri membentuk spora dan banyak metabolit sekunder, termasuk sejumlah antibiotik, dihasilkan.

> [!klinis] Sampel harus segera dikirim
> Urin yang dibiarkan berjam-jam di suhu ruang memungkinkan bakteri berlipat sehingga hasil hitung palsu tinggi.

Fase pertumbuhan juga menjadi alasan mengapa kultur untuk uji kepekaan memakai koloni segar pada fase aktif dengan kekeruhan yang dibakukan. Terlalu sedikit sel membuat hambatan tampak lebih besar dari yang sebenarnya, sedangkan terlalu banyak membuatnya tampak lebih kecil. Pembakuan jumlah sel awal disebut inokulum baku dan dibahas pada bab uji kepekaan.

Pada tubuh manusia kurva pertumbuhan tidak serapi di tabung. Sistem imun, ketersediaan nutrisi, tempat infeksi, dan obat mengubahnya terus-menerus. Meski begitu, gambaran empat fase membantu memahami mengapa infeksi yang besar lebih sukar diobati, mengapa pengobatan yang terlambat memerlukan waktu lebih lama, dan mengapa sebagian kuman muncul kembali setelah obat dihentikan terlalu cepat.

## Faktor lingkungan

```visual
{"id": "suhu", "jenis": "banding", "judul": "Kelompok menurut suhu", "baris": ["Rentang", "Catatan"], "panel": [{"judul": "Psikrofil", "nilai": ["dingin", "kulkas berisiko"], "nada": "info"}, {"judul": "Mesofil", "nilai": ["20-45 C", "patogen manusia"], "nada": "good"}, {"judul": "Termofil", "nilai": ["panas", "penanda uji sterilisasi"], "nada": "warn"}]}
```

**Suhu** memengaruhi kecepatan enzim. Di bawah suhu optimum, pertumbuhan lambat; jauh di atasnya, protein rusak. Kuman penyebab penyakit pada manusia umumnya mesofil. Pendinginan memperlambat tetapi tidak membunuh, dan sebagian seperti Listeria masih mampu tumbuh di lemari pendingin. Karena itu produk yang disimpan dingin tetap punya batas waktu.

```visual
{"id": "pH", "jenis": "banding", "judul": "pH dan garam", "baris": ["Disukai", "Arti bagi farmasi"], "panel": [{"judul": "Bakteri umum", "nilai": ["sekitar netral", "sediaan netral rawan"], "nada": "info"}, {"judul": "Jamur", "nilai": ["agak asam", "sirup dan krim rawan"], "nada": "warn"}, {"judul": "Halofil", "nilai": ["garam tinggi", "garam bukan jaminan"], "nada": "bad"}]}
```

Kebanyakan bakteri menyukai **pH** mendekati netral, sedangkan kapang dan khamir tahan pada suasana asam. Ini menjelaskan mengapa sirup asam lebih sering dirusak jamur daripada bakteri. Tekanan osmotik tinggi, misalnya gula pekat atau garam, menarik air keluar sel.

```visual
{"id": "air", "jenis": "pasangan", "judul": "Aktivitas air dan pertumbuhan", "pasangan": [{"a": "Aw 0,91 ke atas", "b": "sebagian besar bakteri"}, {"a": "Aw sekitar 0,86", "b": "Staphylococcus masih tumbuh"}, {"a": "Aw sekitar 0,80", "b": "banyak kapang"}, {"a": "Aw di bawah 0,60", "b": "hampir tak ada pertumbuhan"}, {"a": "Sirup gula pekat", "b": "menarik air dari sel"}, {"a": "Pengeringan", "b": "menghentikan, belum tentu membunuh"}]}
```

**Aktivitas air** atau Aw menggambarkan air bebas yang dapat dipakai mikroba, bukan sekadar kadar air. Gula dan garam mengikat air sehingga Aw turun. Sirup dengan gula sangat pekat relatif tahan, tetapi bila diencerkan atau tercemar di bagian leher botol, Aw setempat naik dan jamur dapat tumbuh. Pengawet ditambahkan pada sediaan yang tidak cukup melindungi diri, dan efektivitasnya dipengaruhi pH.

Cahaya ultraviolet, tekanan, dan bahan kimia juga menghambat. Kebersihan wadah, air, serta tangan pembuat menentukan berapa banyak kuman yang masuk sejak awal; jumlah awal yang besar mempercepat kerusakan.

Suhu tinggi membunuh lebih andal daripada suhu rendah. Pemanasan merusak protein dan membran, sedangkan pembekuan sering hanya menghentikan pertumbuhan dan banyak sel hidup kembali ketika dicairkan. Itulah sebabnya pembiakan kuman dapat disimpan beku untuk dipakai lagi, sedangkan makanan beku yang sudah dicairkan tidak boleh dibekukan berulang tanpa hati-hati.

Di sediaan farmasi, pengawet bekerja dengan merusak membran atau mengganggu enzim. Benzoat dan sorbat paling aktif dalam bentuk tak terion yang lebih banyak pada pH asam, sehingga mengubah pH rumus dapat membuat pengawet kehilangan daya. Paraben bekerja pada rentang pH lebih lebar tetapi dapat menyerap ke bagian minyak atau bahan lain. Daya pengawet harus diuji pada sediaan jadi dengan menambahkan kuman uji lalu memantau penurunannya dalam beberapa minggu.

Sediaan dosis ganda paling rentan karena dibuka berkali-kali. Ujung botol yang menyentuh mulut atau sendok kotor yang dicelupkan memasukkan kuman baru setiap kali dipakai. Petunjuk penggunaan yang jelas karena itu merupakan bagian dari pengendalian mikroba, sama pentingnya dengan resep pengawet.

## Jenis media

```visual
{"id": "wujud", "jenis": "banding", "judul": "Bentuk fisik media", "baris": ["Agar", "Kegunaan"], "panel": [{"judul": "Cair", "nilai": ["tanpa", "memperbanyak"], "nada": "info"}, {"judul": "Semisolid", "nilai": ["sedikit", "uji gerak"], "nada": "warn"}, {"judul": "Padat", "nilai": ["sekitar 1,5%", "koloni terpisah"], "nada": "good"}]}
```

**Media** adalah campuran nutrisi buatan untuk menumbuhkan mikroba. Agar adalah pemadat dari rumput laut yang tidak dicerna sebagian besar bakteri, meleleh pada suhu tinggi dan tetap padat pada suhu inkubasi. Sebelum dipakai, media disterilkan, umumnya dengan autoklaf.

```visual
{"id": "media", "jenis": "banding", "judul": "Jenis media", "baris": ["Cara kerja", "Contoh"], "panel": [{"judul": "Dasar", "nilai": ["nutrisi umum", "TSA, nutrient agar"], "nada": "info"}, {"judul": "Diperkaya", "nilai": ["tambahan darah", "agar darah, coklat"], "nada": "good"}, {"judul": "Selektif", "nilai": ["menghambat lain", "MSA, MacConkey"], "nada": "warn"}, {"judul": "Diferensial", "nilai": ["beda warna", "MacConkey, EMB"], "nada": "bad"}]}
```

Media **selektif** menambahkan penghambat agar kelompok yang dicari mendapat kesempatan. Media **diferensial** memberi penanda, biasanya indikator pH, agar kuman yang berbeda tampak berbeda. Satu media dapat bersifat keduanya.

```visual
{"id": "macc", "jenis": "alur", "judul": "Membaca MacConkey", "langkah": [{"t": "Sampel", "d": "", "nada": "info"}, {"t": "Garam empedu dan kristal violet", "d": "menghambat Gram positif", "nada": "warn"}, {"t": "Gram negatif tumbuh", "d": "", "nada": "good"}, {"t": "Fermentasi laktosa", "d": "koloni merah muda", "nada": "bad"}, {"t": "Tak fermentasi", "d": "koloni pucat", "nada": "info"}]}
```

Mannitol salt agar mengandung garam tinggi yang menahan banyak bakteri tetapi membiarkan stafilokokus; Staphylococcus aureus memfermentasi manitol sehingga mengubah warna menjadi kuning. Agar darah memperlihatkan pola hemolisis yang membantu mengelompokkan streptokokus. Sabouraud agar yang asam dipakai untuk jamur.

```visual
{"id": "gores", "jenis": "alur", "judul": "Teknik mendapat koloni tunggal", "langkah": [{"t": "Ambil ose steril", "d": "", "nada": "info"}, {"t": "Gores kuadran 1", "d": "sel padat", "nada": "warn"}, {"t": "Sterilkan, tarik ke kuadran 2", "d": "makin jarang", "nada": "warn"}, {"t": "Kuadran 3 dan 4", "d": "koloni terpisah", "nada": "good"}, {"t": "Inkubasi terbalik", "d": "uap tidak menetes", "nada": "info"}]}
```

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Algoritma: media untuk dugaan kuman", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Sampel dari tempat penuh flora campuran?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak, dari tempat steril", "ke": "c"}]}, "b": {"tanya": "Mencari Gram negatif?", "opsi": [{"t": "Ya", "ke": "m"}, {"t": "Mencari stafilokokus", "ke": "s"}]}, "m": {"hasil": "MacConkey", "alasan": "Menghambat Gram positif, membedakan laktosa.", "nada": "good"}, "s": {"hasil": "Mannitol salt agar", "alasan": "Garam tinggi, warna dari manitol.", "nada": "warn"}, "c": {"hasil": "Agar darah dan coklat", "alasan": "Media kaya untuk kuman manja.", "nada": "info"}}}
```

```visual
{"id": "pasang", "jenis": "pasangan", "judul": "Pasangkan media dan tujuan", "pasangan": [{"a": "MacConkey", "b": "Gram negatif, fermentasi laktosa"}, {"a": "Mannitol salt", "b": "stafilokokus"}, {"a": "Agar darah", "b": "hemolisis"}, {"a": "Agar coklat", "b": "Haemophilus dan Neisseria"}, {"a": "Sabouraud", "b": "jamur"}, {"a": "Tioglikolat", "b": "kebutuhan oksigen"}]}
```

Sebelum dipakai untuk uji mutu, media diperiksa: apakah steril dan apakah masih mampu menumbuhkan kuman uji. Media yang kedaluwarsa atau salah simpan dapat memberi hasil negatif palsu.

Media juga dibedakan menurut asal bahannya. Media kimiawi terdefinisi disusun dari zat murni dengan jumlah diketahui, berguna untuk penelitian dan uji kebutuhan nutrisi. Media kompleks memakai ekstrak alami yang komposisinya tidak persis diketahui, lebih murah dan lebih serbaguna, sehingga paling banyak dipakai di laboratorium klinik dan industri.

Di industri farmasi, farmakope menyebut media tertentu untuk uji jumlah mikroba dan uji mikroba tertentu, misalnya agar kasein kedelai untuk hitungan bakteri aerob dan agar Sabouraud untuk kapang dan khamir. Setiap bets media diuji pertumbuhannya dengan kuman baku agar hasil uji dapat dipercaya. Media disimpan terlindung cahaya, tidak dibiarkan kering, dan diberi tanggal.

Pelarut dan peralatan penghitungan pun harus steril. Kontaminan dari ose, pipet, atau udara ruangan dapat muncul sebagai koloni dan membuat hasil menipu. Cawan kontrol tanpa sampel selalu dibuat untuk membuktikan bahwa bahan yang dipakai memang bersih.

## Menghitung mikroba

```visual
{"id": "metode", "jenis": "banding", "judul": "Cara menghitung", "baris": ["Menghitung", "Catatan"], "panel": [{"judul": "Cawan tuang/sebar", "nilai": ["sel hidup", "butuh inkubasi"], "nada": "good"}, {"judul": "Mikroskop", "nilai": ["semua sel", "hidup mati sama"], "nada": "warn"}, {"judul": "Turbidimetri", "nilai": ["kekeruhan", "cepat, perlu kurva"], "nada": "info"}, {"judul": "Filtrasi membran", "nilai": ["sel tersaring", "sampel besar encer"], "nada": "good"}]}
```

Jumlah mikroba dapat dihitung langsung di bawah mikroskop, diperkirakan dari kekeruhan, atau dihitung sebagai **koloni** yang tumbuh. Metode koloni hanya menghitung sel yang hidup dan sanggup tumbuh pada kondisi tersebut, sehingga hasilnya dinyatakan sebagai **CFU**, satuan pembentuk koloni. Satu koloni belum tentu berasal dari satu sel, sebab sel yang menggerombol hanya membentuk satu koloni.

```visual
{"id": "seri", "jenis": "alur", "judul": "Pengenceran bertingkat", "langkah": [{"t": "Sampel 1 mL", "d": "", "nada": "info"}, {"t": "+ 9 mL pengencer", "d": "1:10", "nada": "good"}, {"t": "Ulang", "d": "1:100, 1:1000", "nada": "good"}, {"t": "Tanam volume tertentu", "d": "cawan", "nada": "warn"}, {"t": "Hitung 30-300", "d": "", "nada": "info"}]}
```

```visual
{"id": "cfu", "jenis": "kalkulator", "judul": "Menghitung CFU per mL", "input": [{"k": "k", "l": "Jumlah koloni", "v": 150, "u": ""}, {"k": "p", "l": "Faktor pengenceran", "v": 1000, "u": "kali"}, {"k": "v", "l": "Volume ditanam", "v": 0.1, "u": "mL"}], "langkah": [], "hasil": {"l": "CFU/mL", "f": "k*p/v", "u": "CFU/mL", "catatan": "Cawan 30-300 koloni paling dapat dipercaya."}, "contoh": [{"nama": "pengenceran 10^5", "nilai": {"p": 100000}}]}
```

Cawan dengan koloni terlalu sedikit memberi angka tidak stabil, sedangkan terlalu banyak membuat koloni saling tumpang. Rentang sekitar tiga puluh sampai tiga ratus sering dipakai untuk bakteri. Teknik cawan tuang mencampur sampel dengan agar cair hangat, sedangkan cawan sebar meratakan sampel di permukaan agar padat.

> [!warning] Hasil nol tidak selalu berarti steril
> Penghambat dalam sampel, seperti pengawet, dapat menyembunyikan kuman; diperlukan netralisasi sebelum penghitungan.

Hitungan koloni juga dipakai untuk menilai keberhasilan sterilisasi dan pengawetan. Penurunan jumlah sering dinyatakan dalam logaritma: satu log berarti tersisa sepersepuluh, tiga log berarti tersisa seperseribu. Cara ini memudahkan membandingkan proses yang membunuh kuman dalam jumlah sangat besar, dan akan dipakai lagi pada bab sterilisasi.

Kekeruhan cairan sebanding dengan jumlah sel sampai batas tertentu. Spektrofotometer mengukurnya dalam hitungan detik, sehingga berguna untuk memantau fermentasi dan membuat inokulum. Kelemahannya, sel mati ikut membuat keruh dan hasil harus dibandingkan dengan kurva baku hasil hitung koloni.

```visual
{"id": "cawan", "jenis": "skema", "judul": "Cara menanam: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 100\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"pengenceran bertingkat\"><rect x=\"20\" y=\"30\" width=\"90\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"65.0\" y=\"52.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Encerkan</text></g><g data-tip=\"cawan tuang atau sebar\"><rect x=\"145\" y=\"30\" width=\"90\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"52.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tanam</text></g><g data-tip=\"koloni setelah inkubasi\"><rect x=\"270\" y=\"30\" width=\"90\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"315.0\" y=\"52.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hitung</text></g><path d=\"M112 48 L143 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"143,48 136.7,51.0 136.7,45.0\" fill=\"var(--muted)\"/><path d=\"M237 48 L268 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"268,48 261.7,51.0 261.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga langkah"]}, {"judul": "Tuang", "svg": "<svg viewBox=\"0 0 360 100\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"koloni tumbuh di dalam dan di permukaan agar\"><rect x=\"95\" y=\"30\" width=\"190\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"52.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sampel lalu agar hangat</text></g></svg>", "tab": "Tuang", "nada": "good", "butir": ["Di dalam agar"]}, {"judul": "Sebar", "svg": "<svg viewBox=\"0 0 360 100\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"koloni hanya di permukaan, cocok untuk aerob\"><rect x=\"95\" y=\"30\" width=\"190\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"52.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ratakan di agar padat</text></g></svg>", "tab": "Sebar", "nada": "warn", "butir": ["Di permukaan"]}]}
```

Pemilihan cara menanam bergantung pada sampel dan tujuan. Cawan tuang dapat menampung volume lebih besar, tetapi kuman yang peka panas dapat terganggu oleh agar yang masih hangat. Cawan sebar lebih ramah bagi kuman seperti itu, namun volumenya terbatas karena cairan harus sempat meresap. Untuk air yang sangat bersih, seperti air untuk produksi, jumlah kuman begitu sedikit sehingga sejumlah besar air disaring lalu saringannya diletakkan di atas agar.

Setelah inkubasi, cawan diperiksa bukan hanya jumlahnya, tetapi juga rupa koloni. Warna, tepi, tinggi, dan bau memberi petunjuk awal, sementara identifikasi pasti dibahas pada bab berikutnya. Hasil dicatat bersama suhu dan lama inkubasi agar dapat diulang dan dibandingkan.

## Penerapan: kembali ke botol sirup

Sirup racikan menyediakan gula, air, dan suhu ruang yang nyaman. Gumpalan seperti kapas menunjukkan kapang, sedangkan bau asam dan tutup menggembung menandakan fermentasi yang menghasilkan gas. Penyaringan hanya membuang gumpalan, sementara sel, spora, dan racun tetap tertinggal.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: sirup tumbuh bulu", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Botol sirup racikan 3 minggu di suhu ruang tampak gumpalan berbulu. Kemungkinan penyebab?", "opsi": [{"t": "Kapang", "ke": "b"}, {"t": "Virus", "ke": "x1"}, {"t": "Endotoksin", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Virus tak tumbuh di sirup.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Endotoksin tak membentuk gumpalan.", "nada": "bad"}, "b": {"tanya": "Langkah yang benar?", "opsi": [{"t": "Tarik, jangan dipakai, telusuri sumber", "ke": "c"}, {"t": "Saring lalu pakai lagi", "ke": "x3"}]}, "x3": {"hasil": "Keliru", "alasan": "Toksin dan sel tetap ada.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Periksa air, wadah, pengawet, aktivitas air, dan catatan produksi.", "nada": "good"}}}
```

Pasien diminta berhenti memakai botol itu dan diberi sediaan pengganti. Apotek menelusuri mutu air, kebersihan wadah, rumus pengawet, batas waktu pakai, serta catatan pembuatan, lalu menempelkan tanggal kedaluwarsa setelah dibuat pada setiap racikan.

Bila pasien sudah meminum isi botol itu, ia ditanyai mual, muntah, diare, demam, atau ruam, dan diminta segera kembali bila keluhan muncul. Pada bayi, lansia, dan penderita dengan daya tahan lemah, ambang untuk memeriksa lebih lanjut lebih rendah karena pencemaran yang ringan bagi orang sehat dapat menjadi serius bagi mereka. Penjelasan disampaikan tanpa menyalahkan pasien, sebab menyimpan sisa obat di dapur adalah kebiasaan yang sangat umum.

## Sudut Dokter

Dokter menilai apakah pasien mengalami keluhan setelah meminum sediaan tercemar, terutama bila daya tahan tubuhnya lemah, lalu menentukan apakah diperlukan pemeriksaan atau pengobatan, dan menulis ulang resep bila obat masih dibutuhkan.

Konseling yang baik menyebutkan tempat menyimpan, batas waktu setelah dibuka, cara mengambil dosis dengan alat bersih, dan tanda kerusakan seperti perubahan warna, bau, gumpalan, atau tutup menggembung.

Kejadian ini juga menjadi kesempatan memperbaiki cara kerja. Dokter dan apoteker dapat menyepakati jumlah sirup yang diresepkan sesuai lama pengobatan, sehingga tidak ada sisa banyak yang disimpan di rumah. Bila pengobatan memang panjang, sediaan dibuat bertahap dengan jumlah yang habis sebelum batas waktunya. Catatan kejadian membantu melihat apakah masalah serupa berulang pada bets, bahan, atau petugas tertentu, lalu memperbaiki sumbernya.

Pasien pulang dengan sediaan baru, label yang jelas, dan penjelasan singkat mengapa botol lama tidak boleh diselamatkan.

## Sudut Apoteker

Apoteker menetapkan batas waktu pakai, memberi petunjuk simpan yang jelas, menjaga kebersihan peracikan, mencatat nomor bets, menarik sediaan bermasalah, dan melaporkan kejadian agar penyebabnya diperbaiki.

## Pola kasus high-yield {highyield}

- Antibiotik paling efektif pada fase log.
- Agar coklat untuk kuman manja.
- MacConkey selektif dan diferensial.
- CFU hanya menghitung sel hidup yang tumbuh.
- Sirup asam lebih rawan jamur.
- Pendinginan menghambat, bukan membunuh.

## Flashcard {kartu}

- [kebutuhan nutrisi] Apa fungsi utama sumber nitrogen mikroba? :: Protein dan asam nukleat
- [kebutuhan nutrisi] Apa bahan media berupa protein terpecah? :: Pepton (hidrolisat protein)
- [kebutuhan nutrisi] Apa sebutan kuman dengan kebutuhan rumit? :: Fastidious (manja)
- [kebutuhan nutrisi] Apa faktor tumbuh yang dibutuhkan Haemophilus? :: Hemin dan NAD
- [kebutuhan nutrisi] Apa kelompok kuman pengambil karbon organik? :: Heterotrof
- [kebutuhan nutrisi] Apa kelompok mati jika terpapar oksigen? :: Anaerob obligat
- [kebutuhan nutrisi] Apa kelompok hidup dengan atau tanpa oksigen? :: Fakultatif anaerob
- [kebutuhan nutrisi] Apa mineral yang direbut bakteri dari inang? :: Zat besi (Fe)
- [fase pertumbuhan] Apa fase persiapan enzim sebelum membelah? :: Fase lag
- [fase pertumbuhan] Apa fase pembelahan paling cepat tetap? :: Fase log (eksponensial)
- [fase pertumbuhan] Apa fase saat lahir sama dengan mati? :: Fase stasioner
- [fase pertumbuhan] Apa fase saat sel lebih banyak mati? :: Fase kematian
- [fase pertumbuhan] Apa waktu yang dibutuhkan sel membelah? :: Waktu generasi
- [fase pertumbuhan] Apa bakteri pembelah sangat lambat klinis? :: Mycobacterium tuberculosis
- [fase pertumbuhan] Apa fase paling peka antibiotik dinding? :: Fase log
- [fase pertumbuhan] Apa bentuk grafik fase log semilog? :: Garis lurus naik
- [faktor lingkungan] Apa kelompok suhu kuman patogen manusia? :: Mesofil (suhu sedang)
- [faktor lingkungan] Apa bakteri yang tumbuh di lemari pendingin? :: Listeria monocytogenes
- [faktor lingkungan] Apa organisme yang lebih tahan asam? :: Kapang dan khamir
- [faktor lingkungan] Apa ukuran air bebas bagi mikroba? :: Aktivitas air (Aw)
- [faktor lingkungan] Apa efek gula pekat pada sel? :: Menarik air keluar
- [faktor lingkungan] Apa akibat pendinginan pada kebanyakan kuman? :: Pertumbuhan melambat
- [faktor lingkungan] Apa zat tambahan pelindung sediaan cair? :: Pengawet antimikroba
- [faktor lingkungan] Apa kuman menyukai kadar garam tinggi? :: Halofil
- [jenis media] Apa pemadat media dari rumput laut? :: Agar-agar
- [jenis media] Apa media berisi penghambat kelompok lain? :: Media selektif
- [jenis media] Apa media yang membedakan lewat warna? :: Media diferensial
- [jenis media] Apa media selektif untuk Gram negatif? :: MacConkey agar
- [jenis media] Apa media garam tinggi untuk stafilokokus? :: Mannitol salt agar
- [jenis media] Apa media yang umum untuk jamur? :: Sabouraud dextrose agar
- [jenis media] Apa media untuk melihat pola hemolisis? :: Agar darah
- [jenis media] Apa alat sterilisasi media yang lazim? :: Autoklaf (uap bertekanan)
- [menghitung mikroba] Apa singkatan satuan pembentuk koloni? :: CFU (colony forming unit)
- [menghitung mikroba] Apa cara mengurangi kepadatan sampel pekat? :: Pengenceran bertingkat
- [menghitung mikroba] Apa rentang koloni yang baik dihitung? :: Sekitar 30 sampai 300
- [menghitung mikroba] Apa teknik meratakan sampel di permukaan? :: Cawan sebar (spread plate)
- [menghitung mikroba] Apa teknik mencampur sampel agar cair? :: Cawan tuang (pour plate)
- [menghitung mikroba] Apa metode cepat memakai kekeruhan? :: Turbidimetri
- [menghitung mikroba] Apa metode untuk sampel encer besar? :: Filtrasi membran
- [menghitung mikroba] Apa tindakan menghilangkan efek pengawet sampel? :: Netralisasi
