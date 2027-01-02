<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan sifat suspensi yang baik dan kapan dipilih.
- Menerapkan hukum Stokes untuk mengendalikan sedimentasi.
- Menerangkan pembasahan, flokulasi, dan deflokulasi.
- Memilih bahan pensuspensi.
- Mengevaluasi suspensi dan melakukan rekonstitusi.

## Kasus pembuka

Seorang apoteker membuat suspensi antasida dan antibiotik racikan. Zat antibiotik yang hidrofob mengapung dan menggumpal ketika diberi air. Setelah seminggu disimpan, dasar botol membentuk kue padat yang tidak mau lepas walau dikocok kuat, sehingga dosis dari sisa botol tidak pasti. Pasien mengeluh obat pada akhir botol terasa jauh lebih pahit. Apa yang salah pada pembasahan, pengaturan flokulasi, dan cara pakainya?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Isi bab", "akar": {"t": "Suspensi", "d": "padatan tak larut dalam cairan", "anak": [{"t": "Fisika", "d": "endap", "anak": [{"t": "Stokes"}, {"t": "Ukuran"}]}, {"t": "Permukaan", "d": "basah", "anak": [{"t": "Pembasah"}, {"t": "Flokulasi"}]}, {"t": "Praktik", "d": "bahan dan uji", "anak": [{"t": "Pensuspensi"}, {"t": "Evaluasi"}]}]}}
```

**Suspensi** adalah sistem dispersi kasar yang mengandung partikel padat tidak larut di dalam cairan. Ukurannya umumnya lebih besar dari sekitar setengah mikrometer, sehingga cenderung mengendap oleh gravitasi. Suspensi dipakai untuk minum, tetes mata, pemakaian luar, dan suntikan intramuskular.

```visual
{"id": "kapan", "jenis": "banding", "judul": "Kapan suspensi dipilih", "baris": ["Alasan"], "panel": [{"judul": "Zat tak larut", "nilai": ["tetap bisa cair"], "nada": "good"}, {"judul": "Rasa pahit", "nilai": ["partikel tak larut kurang terasa"], "nada": "info"}, {"judul": "Kerja lambat suntik", "nilai": ["depot"], "nada": "info"}]}
```

Suspensi bukan larutan yang gagal. Ia sering sengaja dipilih karena zat tidak larut pada kadar yang dibutuhkan, karena partikel yang tidak larut terasa kurang pahit, atau karena zat lebih stabil sebagai padatan daripada terlarut.

## Sifat suspensi

Suspensi yang baik tidak harus bebas endapan, karena hampir semua partikel akhirnya turun. Syaratnya: mengendap lambat, sedimen mudah terdispersi kembali dengan kocokan ringan, partikel tidak membesar selama simpan, cairan mudah dituang, dan rasa serta warna diterima. Endapan yang membentuk massa keras, disebut **caking** atau pengerakan, adalah kegagalan serius.

Bedanya dengan emulsi: pada emulsi fase terdispersinya cair, sedangkan pada suspensi padat. Itu sebabnya penanganan ketidakstabilannya berbeda. Pada suspensi, partikel padat tidak bisa menyatu seperti tetes, tetapi bisa mengendap rapat, menempel, atau tumbuh menjadi kristal yang lebih besar.

Dosis suspensi hanya tepat bila sebelum diambil zatnya tersebar merata. Karena itu label **kocok dahulu** bukan sekadar anjuran, melainkan syarat ketepatan dosis. Sisa endapan yang tidak dikocok membuat takaran awal terlalu rendah dan takaran akhir terlalu tinggi.

```visual
{"id": "endap_vis", "jenis": "skema", "judul": "Perilaku endapan", "panel": [{"judul": "Awal", "svg": "<svg viewBox=\"0 0 360 202\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Botol suspensi.\"><rect x=\"130\" y=\"20\" width=\"100\" height=\"150\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Partikel tersebar merata.\"><ellipse cx=\"150\" cy=\"40\" rx=\"10\" ry=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Partikel tersebar merata.\"><ellipse cx=\"190\" cy=\"60\" rx=\"10\" ry=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Partikel tersebar merata.\"><ellipse cx=\"170\" cy=\"90\" rx=\"10\" ry=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Partikel tersebar merata.\"><ellipse cx=\"200\" cy=\"120\" rx=\"10\" ry=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Partikel tersebar merata.\"><ellipse cx=\"150\" cy=\"140\" rx=\"10\" ry=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Partikel tersebar merata.\"><ellipse cx=\"210\" cy=\"45\" rx=\"10\" ry=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Partikel tersebar merata.\"><ellipse cx=\"160\" cy=\"110\" rx=\"10\" ry=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"190.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tersebar merata</text></svg>", "tab": "Kocok", "nada": "info", "butir": ["Seragam"]}, {"judul": "Flokulasi", "svg": "<svg viewBox=\"0 0 360 202\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Botol suspensi.\"><rect x=\"130\" y=\"20\" width=\"100\" height=\"150\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Sedimen longgar yang mudah dikocok.\"><rect x=\"132\" y=\"120\" width=\"96\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"190.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">flokulasi: sedimen tinggi longgar</text></svg>", "tab": "Flok", "nada": "good", "butir": ["Longgar"]}, {"judul": "Deflokulasi", "svg": "<svg viewBox=\"0 0 360 202\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Botol suspensi.\"><rect x=\"130\" y=\"20\" width=\"100\" height=\"150\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Sedimen padat dan sukar didispersikan.\"><rect x=\"132\" y=\"148\" width=\"96\" height=\"18\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"190.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">deflokulasi: kue padat</text></svg>", "tab": "Deflok", "nada": "bad", "butir": ["Kue"]}]}
```

Ada beberapa pertimbangan ketika menilai apakah sebuah suspensi layak. Pertama, apakah zat tetap utuh secara kimia selama simpan dalam bentuk padat terdispersi. Kedua, apakah perubahan ukuran partikel kecil sekali sehingga penyerapan tidak berubah. Ketiga, apakah pasien dapat menuang dan menakarnya dengan mudah. Keempat, apakah rasanya cukup diterima sehingga pasien mau menyelesaikan terapi.

Dalam praktik, apoteker sering menerima permintaan membuat suspensi dari tablet yang digerus untuk anak atau pasien sonde. Tidak semua tablet boleh digerus, dan pensuspensi yang dipakai harus sesuai. Data kestabilan untuk campuran semacam itu sering terbatas, sehingga batas pakai dibuat pendek dan penyimpanan dingin dipertimbangkan bila sesuai.

Ada juga suspensi yang sengaja dibuat agar zat dilepaskan perlahan, misalnya suspensi suntik kerja panjang. Partikel zat menjadi depot di otot dan larut sedikit demi sedikit. Ukuran partikel di sini bukan hanya urusan tampilan, melainkan penentu lama kerja. Mengganti produk dengan ukuran berbeda dapat mengubah kadar obat dalam darah, sehingga penggantian tidak dilakukan sembarangan. Suspensi mata harus steril dan partikelnya sangat halus agar tidak menggores kornea, sedangkan suspensi kulit dapat mengandung partikel lebih kasar dengan sasaran perlindungan atau pendinginan.

Keuntungan lain suspensi adalah penutupan rasa yang cukup baik tanpa bahan penutup rumit. Namun rasa berpasir di mulut mengganggu, sehingga partikel dibuat halus dan kekentalan disesuaikan agar terasa lembut.

## Hukum Stokes

**Hukum Stokes** menggambarkan laju endap partikel bola kecil dalam cairan encer: sebanding dengan kuadrat diameter, selisih kerapatan partikel dan cairan, serta percepatan gravitasi, dan berbanding terbalik dengan viskositas cairan.

```visual
{"id": "stokes", "jenis": "kalkulator", "judul": "Laju endap relatif", "input": [{"k": "d", "l": "Faktor diameter", "v": 2, "u": "x"}, {"k": "k", "l": "Faktor viskositas", "v": 1, "u": "x"}], "langkah": [], "hasil": {"l": "Laju relatif", "f": "d*d/k", "u": "x", "catatan": "Sebanding d² dan terbalik viskositas."}, "contoh": [{"nama": "k 2", "nilai": {"k": 2}}]}
```

Dari persamaan itu tampak cara memperlambat endapan. **Memperkecil partikel** paling kuat pengaruhnya karena diameter dipangkatkan dua: diameter separuh membuat laju tinggal seperempat. **Menaikkan viskositas** dengan pensuspensi memperlambat secara berbanding terbalik. **Menyamakan kerapatan** cairan dengan partikel, misalnya menambah gula atau gliserin, memperkecil selisih.

```visual
{"id": "stokes_tahan", "jenis": "kalkulator", "judul": "Kecepatan Stokes (CGS)", "input": [{"k": "d", "l": "Diameter", "v": 0.001, "u": "cm"}, {"k": "p", "l": "Selisih bj", "v": 0.5, "u": "g/cm3"}, {"k": "n", "l": "Viskositas", "v": 0.01, "u": "g/cm.s"}], "langkah": [], "hasil": {"l": "v", "f": "d*d*p*981/(18*n)", "u": "cm/s", "catatan": "Berlaku untuk bola kecil, encer, aliran laminar."}, "contoh": [{"nama": "d 2x", "nilai": {"d": 0.002}}]}
```

Hukum ini memiliki batasan: partikel dianggap bola, tidak saling mengganggu, dan aliran laminar. Suspensi farmasi yang pekat tidak memenuhi semuanya, sehingga hasil hitung dipakai sebagai arah perbaikan, bukan angka mutlak. Partikel yang terlalu halus juga dapat melekat membentuk kue dan mengalami gerak acak.

Perubahan suhu memengaruhi viskositas dan kelarutan. Fluktuasi suhu dapat melarutkan partikel kecil lalu mengendapkannya pada partikel besar, disebut **pertumbuhan Ostwald**, sehingga kristal membesar dan suspensi terasa kasar.

```visual
{"id": "kurva_endap", "jenis": "kurva", "judul": "Volume sedimen terhadap waktu", "kualitatif": true, "x": {"min": 0, "max": 30, "label": "Hari"}, "y": {"min": 0, "max": 100, "label": "Volume sedimen (%)"}, "seri": [{"nama": "flokulasi", "nada": "good", "titik": [[0, 100], [1, 70], [3, 55], [7, 50], [30, 48]]}, {"nama": "deflokulasi", "nada": "warn", "titik": [[0, 100], [1, 90], [3, 70], [7, 35], [30, 15]]}]}
```

```visual
{"id": "ostwald", "jenis": "banding", "judul": "Penyebab kristal membesar", "baris": ["Pemicu", "Pencegah"], "panel": [{"judul": "Suhu naik turun", "nilai": ["larut lalu mengendap", "suhu stabil"], "nada": "warn"}, {"judul": "Ukuran tak seragam", "nilai": ["kecil larut, besar tumbuh", "sebaran sempit"], "nada": "info"}]}
```

Contoh memperlihatkan kekuatan pengaruh ukuran. Bila partikel diperkecil dari sepuluh menjadi lima mikrometer, laju endap turun menjadi seperempat tanpa mengubah bahan lain. Bila sebaliknya partikel membesar menjadi dua puluh mikrometer karena pertumbuhan kristal, lajunya menjadi empat kali. Karena itu menjaga ukuran sepanjang masa simpan sama pentingnya dengan memperolehnya saat pembuatan. Homogenizer, mil koloid, dan penggilingan sebelum pencampuran membantu memperoleh ukuran yang sempit.

Mengubah viskositas juga punya batas. Cairan yang sangat kental memperlambat endapan, tetapi membuat botol sulit dikocok ulang, sulit dituang, dan tertinggal di dinding spuit sehingga dosis kurang. Keseimbangan dicari lewat percobaan dengan beberapa kadar pensuspensi.

Mari lihat angka. Misalkan suspensi awal memiliki laju endap satu sentimeter per jam. Mengecilkan diameter separuh menurunkannya menjadi seperempat sentimeter per jam. Menggandakan viskositas sesudah itu membaginya lagi menjadi seperdelapan. Hasil berlipat ganda dari dua perbaikan sederhana ini menunjukkan mengapa formulator memadukan beberapa cara daripada memaksakan satu cara sampai berlebihan. Menyamakan kerapatan cairan jarang tercapai sempurna karena partikel obat lazimnya jauh lebih rapat daripada air.

Ketika memilih titik kerja, pertimbangkan juga apa yang terjadi saat produk diangkut dan digoyang. Getaran berulang dapat memadatkan sedimen, terutama bila sistem terdeflokulasi.

## Pembasahan

Sebelum tersebar, serbuk harus **dibasahi**. Zat hidrofob cenderung ditolak air, sehingga mengapung, menggumpal, atau menyerap udara di sekitarnya. Kemampuan dibasahi digambarkan oleh **sudut kontak**: sudut besar berarti cairan sukar menyebar.

**Pembasah** menurunkan tegangan antarmuka. Surfaktan dengan HLB cukup tinggi, seperti polisorbat, atau cairan hidrofil seperti gliserin dan propilen glikol, membantu cairan menyelimuti partikel. Pembasah dipakai secukupnya, sebab terlalu banyak menimbulkan busa dan rasa tidak enak serta dapat memicu deflokulasi.

```visual
{"id": "basah_alur", "jenis": "alur", "judul": "Membuat suspensi", "langkah": [{"t": "Haluskan zat", "d": "ukuran seragam", "nada": "info"}, {"t": "Basahi", "d": "dengan pembasah", "nada": "warn"}, {"t": "Buat pasta", "d": "gerus merata", "nada": "info"}, {"t": "Tambah pensuspensi", "d": "sedikit demi sedikit", "nada": "info"}, {"t": "Cukupkan", "d": "homogenkan", "nada": "good"}]}
```

Cara praktis: serbuk digerus dengan pembasah menjadi pasta halus, lalu pensuspensi ditambahkan sedikit demi sedikit sambil diaduk, akhirnya volume dicukupkan. Menuang serbuk langsung ke banyak air menghasilkan gumpalan yang sulit pecah.

```visual
{"id": "basah_pilih", "jenis": "pohon", "judul": "Algoritma: serbuk mengambang", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Serbuk sukar basah?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Tambah pembasah", "alasan": "Surfaktan atau cairan hidrofil menurunkan sudut kontak.", "nada": "warn"}, "c": {"tanya": "Partikel menggumpal?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Gerus jadi pasta lebih dulu", "alasan": "Pecah gumpalan sebelum diencerkan.", "nada": "info"}, "e": {"hasil": "Tambah pensuspensi dan homogenkan", "alasan": "Perlambat endapan.", "nada": "good"}}}
```

```visual
{"id": "sudut", "jenis": "skema", "judul": "Sudut kontak", "panel": [{"judul": "Mudah basah", "svg": "<svg viewBox=\"0 0 360 120\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Permukaan padatan.\"><rect x=\"60\" y=\"90\" width=\"240\" height=\"16\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tetes menyebar: sudut kontak kecil.\"><ellipse cx=\"180\" cy=\"84\" rx=\"130\" ry=\"22\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"115.0\" font-size=\"13\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">sudut kecil</text></svg>", "tab": "Kecil", "nada": "good", "butir": ["Menyebar"]}, {"judul": "Sukar basah", "svg": "<svg viewBox=\"0 0 360 120\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Permukaan padatan.\"><rect x=\"60\" y=\"90\" width=\"240\" height=\"16\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tetes membulat: sudut kontak besar.\"><ellipse cx=\"180\" cy=\"66\" rx=\"50\" ry=\"48\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"115.0\" font-size=\"13\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">sudut besar</text></svg>", "tab": "Besar", "nada": "bad", "butir": ["Membulat"]}]}
```

Sudut kontak dapat diperkirakan dengan menetesi serbuk yang dipadatkan. Bila tetes langsung meresap dan menyebar, serbuk mudah dibasahi. Bila tetes bertahan bulat di permukaan, pembasah diperlukan. Udara yang terperangkap pada serbuk halus juga membuatnya mengapung, sehingga penggerusan bersama cairan membantu mengusirnya. Busa yang terbentuk saat pengadukan keras memerangkap partikel dan sulit hilang, sehingga pengadukan dilakukan cukup kuat tanpa memasukkan banyak udara.

Pembasah juga dipilih menurut rute. Untuk suspensi minum dipakai yang aman dan tidak terlalu pahit. Untuk suspensi suntik persyaratannya jauh lebih ketat, termasuk bebas pirogen dan toksisitas rendah. Untuk suspensi mata, pembasah tidak boleh mengiritasi.

## Flokulasi

Partikel dalam cairan saling tarik oleh gaya van der Waals dan saling tolak oleh muatan permukaan yang sama. Secara kualitatif, teori **DLVO** menjelaskan bagaimana jumlah kedua gaya menentukan apakah partikel tetap terpisah atau membentuk kelompok.

Pada **deflokulasi** partikel berdiri sendiri-sendiri, mengendap lambat, tetapi sedimennya rapat dan akhirnya sukar dipecah. Pada **flokulasi** partikel membentuk kelompok longgar, mengendap cepat, sedimennya tinggi dan mudah dikocok ulang.

```visual
{"id": "flok_banding", "jenis": "banding", "judul": "Flokulasi dan deflokulasi", "baris": ["Sedimen", "Cairan atas", "Kocok ulang"], "panel": [{"judul": "Flokulasi", "nilai": ["cepat, tinggi, longgar", "jernih", "mudah"], "nada": "good"}, {"judul": "Deflokulasi", "nilai": ["lambat, rapat", "keruh lama", "sukar (kue)"], "nada": "bad"}]}
```

Flokulasi terkendali dicapai dengan menambah elektrolit, surfaktan, atau polimer pada jumlah yang tepat. Elektrolit mengurangi potensial zeta sampai partikel dapat membentuk kelompok, tetapi terlalu banyak dapat membalik muatan dan mengembalikan ke keadaan buruk. Polimer dapat menjembatani partikel.

**Volume sedimentasi**, yaitu perbandingan tinggi sedimen terhadap volume seluruhnya, menunjukkan kelonggaran endapan: makin besar, makin longgar. Nilai satu berarti suspensi tidak membentuk lapisan jernih sama sekali.

```visual
{"id": "indeks_f", "jenis": "kalkulator", "judul": "Volume sedimentasi", "input": [{"k": "a", "l": "Tinggi sedimen", "v": 30, "u": "mL"}, {"k": "b", "l": "Volume total", "v": 100, "u": "mL"}], "langkah": [], "hasil": {"l": "F", "f": "a/b", "u": "", "catatan": "Makin besar F, makin longgar sedimen."}, "contoh": [{"nama": "a 60", "nilai": {"a": 60}}]}
```

```visual
{"id": "redis", "jenis": "pohon", "judul": "Algoritma: sedimen sukar dikocok", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Sedimen berupa kue?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Buat terflokulasi terkendali", "alasan": "Elektrolit atau polimer pada kadar tepat.", "nada": "warn"}, "c": {"tanya": "Endap terlalu cepat?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Naikkan viskositas atau kecilkan partikel", "alasan": "Sesuai hukum Stokes.", "nada": "info"}, "e": {"hasil": "Sediaan memadai", "alasan": "Tetap beri instruksi kocok.", "nada": "good"}}}
```

```visual
{"id": "gaya", "jenis": "banding", "judul": "Gaya antarpartikel", "baris": ["Arah", "Pengaruh"], "panel": [{"judul": "van der Waals", "nilai": ["menarik", "mendorong flokulasi"], "nada": "info"}, {"judul": "Muatan sejenis", "nilai": ["menolak", "mendorong terpisah"], "nada": "warn"}]}
```

Gagasan dasarnya, partikel yang jauh saling tidak terasa, pada jarak sedang dapat saling tolak bila muatannya cukup, dan bila didorong melewati hambatan itu akan saling menempel sangat erat. Flokulasi yang diinginkan adalah keadaan di jarak sedang yang longgar, bukan lekatan erat yang tidak bisa dipisahkan. Potensial zeta memberi ukuran tidak langsung tentang muatan permukaan.

Pengaturan flokulasi dilakukan dengan percobaan bertahap: tambahkan elektrolit dalam beberapa kadar, ukur volume sedimentasi, dan pilih titik yang memberi sedimen longgar tanpa pengerakan. Sesudah itu pensuspensi ditambahkan untuk menahan gumpalan longgar agar lambat turun. Urutan ini penting, sebab menambahkan polimer yang tidak cocok dapat mengendapkan seluruh sistem.

Pertanyaan praktis yang sering muncul adalah mengapa suspensi yang tampak bagus pada minggu pertama menjadi keras pada bulan ketiga. Penyebabnya bisa kombinasi: kadar elektrolit berubah karena penguapan, pensuspensi terurai oleh mikroba sehingga viskositas turun, pH bergeser lalu muatan permukaan berubah, atau kristal tumbuh. Itu sebabnya uji stabilitas memeriksa beberapa sifat bersamaan pada beberapa waktu, bukan satu sifat pada hari pembuatan saja.

Flokulasi yang terlalu kuat juga tidak baik, karena kelompok besar yang kaku membuat cairan tidak seragam saat dituang dan terasa kasar di mulut. Yang dicari adalah kelompok longgar yang mudah dipecah dengan beberapa kocokan.

## Bahan pensuspensi

**Pensuspensi** menaikkan viskositas dan sering memberi sifat **pseudoplastis** atau tiksotropi, yaitu kental saat diam sehingga menahan partikel, namun encer saat dikocok sehingga mudah dituang.

```visual
{"id": "pensuspensi", "jenis": "banding", "judul": "Golongan pensuspensi", "baris": ["Contoh", "Catatan"], "panel": [{"judul": "Alami", "nilai": ["gom, tragakan", "rentan mikroba"], "nada": "warn"}, {"judul": "Semisintetis", "nilai": ["CMC, HPMC", "lebih konsisten"], "nada": "good"}, {"judul": "Anorganik", "nilai": ["bentonit", "bisa berubah oleh ion"], "nada": "info"}]}
```

Contoh golongan alami adalah gom arab dan tragakan, semisintetis adalah natrium karboksimetilselulosa dan turunan selulosa lain, serta anorganik seperti bentonit. Pilihan mempertimbangkan pH, muatan, kompatibilitas dengan zat dan pengawet, serta rasa. Polimer anionik tidak cocok dicampur dengan bahan bermuatan positif karena membentuk endapan.

Suspensi alami mudah ditumbuhi mikroba sehingga pengawet dan batas pakai dipertimbangkan. Kadar pensuspensi terlalu tinggi membuat cairan sukar dituang dan sukar ditakar, sedangkan terlalu rendah membuat endapan cepat.

Pensuspensi memerlukan waktu untuk mengembang sempurna. Sebagian turunan selulosa didispersikan dahulu pada air panas lalu didinginkan, sedangkan gom membutuhkan pengadukan bertahap supaya tidak membentuk gumpalan yang bagian luarnya basah tetapi dalamnya kering. Waktu pengembangan dimasukkan ke dalam catatan pembuatan.

```visual
{"id": "kocok", "jenis": "tahap", "judul": "Menakar suspensi", "tahap": [{"label": "1", "judul": "Kocok kuat", "nada": "warn", "butir": ["sampai seragam"]}, {"label": "2", "judul": "Lihat dasar botol", "nada": "info", "butir": ["tak ada endapan"]}, {"label": "3", "judul": "Takar segera", "nada": "info", "butir": ["dengan spuit"]}, {"label": "4", "judul": "Tutup rapat", "nada": "good", "butir": ["simpan sesuai label"]}]}
```

Pensuspensi juga memengaruhi aliran dengan cara yang berbeda. Ada polimer yang memberi kekentalan tetap, ada yang memberi sifat tiksotropi, yaitu mengencer saat diaduk lalu kembali kental secara perlahan saat diam. Sifat kembali yang lambat memberi waktu untuk menuang sebelum cairan kental lagi. Campuran bentonit dan turunan selulosa kadang dipakai untuk memperoleh struktur yang menahan partikel tetapi tetap mudah dituang.

## Evaluasi dan rekonstitusi

```visual
{"id": "uji", "jenis": "banding", "judul": "Evaluasi suspensi", "baris": ["Menilai"], "panel": [{"judul": "Volume sedimen", "nilai": ["kelonggaran endap"], "nada": "info"}, {"judul": "Redispersi", "nilai": ["mudah dikocok"], "nada": "good"}, {"judul": "Ukuran partikel", "nilai": ["pertumbuhan kristal"], "nada": "warn"}, {"judul": "pH dan viskositas", "nilai": ["stabilitas"], "nada": "info"}]}
```

Mutu diperiksa lewat volume sedimentasi, kemudahan redispersi, ukuran partikel dan bentuk kristal, viskositas, pH, penampilan, kadar, serta keseragaman dosis. Uji percepatan seperti penyimpanan pada suhu berbeda atau sentrifugasi membantu memperkirakan perilaku, tetapi tidak menggantikan uji waktu nyata.

**Serbuk untuk suspensi** dipakai untuk zat yang tidak stabil dalam air, misalnya sebagian antibiotik. Disimpan kering dan ditambah air saat akan digunakan.

```visual
{"id": "rekon", "jenis": "tahap", "judul": "Rekonstitusi serbuk", "tahap": [{"label": "1", "judul": "Ketuk botol", "nada": "info", "butir": ["lepaskan serbuk"]}, {"label": "2", "judul": "Tambah air sebagian", "nada": "info", "butir": ["sesuai label"]}, {"label": "3", "judul": "Kocok kuat", "nada": "warn", "butir": ["sampai rata"]}, {"label": "4", "judul": "Tambah sampai garis", "nada": "good", "butir": ["catat tanggal"]}]}
```

Setelah direkonstitusi, tulis tanggal dan batas pakai menurut label, simpan sesuai petunjuk, dan kocok sebelum setiap pemakaian. Air yang ditambahkan terlalu banyak atau sedikit mengubah kadar tiap takaran.

```visual
{"id": "rek_dosis", "jenis": "kalkulator", "judul": "Dosis suspensi", "input": [{"k": "d", "l": "Dosis", "v": 200, "u": "mg"}, {"k": "c", "l": "Kadar", "v": 100, "u": "mg/5mL"}], "langkah": [], "hasil": {"l": "Volume", "f": "d/c*5", "u": "mL", "catatan": "Kocok dahulu setiap kali."}, "contoh": [{"nama": "dosis 300", "nilai": {"d": 300}}]}
```

```visual
{"id": "pasangan", "jenis": "pasangan", "judul": "Pasangkan istilah", "pasangan": [{"a": "Sudut kontak besar", "b": "sukar dibasahi"}, {"a": "Kue padat", "b": "deflokulasi"}, {"a": "Sedimen longgar", "b": "flokulasi"}, {"a": "Kristal membesar", "b": "pertumbuhan Ostwald"}, {"a": "Kosongkan endap", "b": "redispersi"}]}
```

> [!klinis] Kembali ke kasus racikan
> Zat hidrofob memerlukan pembasah dan pasta lebih dulu. Kue padat menunjukkan deflokulasi; flokulasi terkendali dan pensuspensi yang tepat memberi sedimen longgar. Rasa pahit di akhir botol berarti dosis makin pekat karena botol tidak dikocok.

> [!warning] Kocok dahulu
> Suspensi tanpa dikocok memberi dosis tidak seragam.

> [!tip] Stokes
> Kecilkan partikel, naikkan viskositas, samakan kerapatan.

Keseragaman dosis selama pengisian industri dijaga dengan pengaduk di tangki yang tidak boleh berhenti, sebab partikel langsung mulai turun. Contoh diambil dari awal, tengah, dan akhir pengisian lalu ditetapkan kadarnya. Penyimpangan kadar pada salah satu ujung menandakan pengadukan tidak cukup atau pipa yang membiarkan endapan.

Pada uji pemakaian, apoteker menilai apakah pasien dapat menarik dosis yang benar. Kegagalan menarik karena busa atau kekentalan dapat diselesaikan dengan spuit bermulut lebih besar atau waktu tunggu singkat setelah dikocok. Keluarga diberi tahu bahwa perubahan bau, warna, atau bentuk menandakan obat tidak boleh dipakai. Dengan pendekatan ini, keberhasilan terapi tidak hanya bergantung pada resep, tetapi juga pada kemampuan pasien menyiapkan dosis dengan benar setiap kali.

Serbuk rekonstitusi memberi banyak peluang salah. Botol perlu diketuk lebih dulu agar serbuk yang memadat lepas. Air ditambahkan dua tahap, kocok kuat di antara keduanya, lalu volume akhir disesuaikan sampai garis setelah busa turun. Botol dibiarkan sebentar, diperiksa, dan bila perlu ditambah sedikit air sampai garis. Air yang dipakai mengikuti petunjuk produk. Tulis tanggal pembuatan agar batas pakai tidak terlupakan, simpan di lemari pendingin bila diminta, dan jangan membekukan.

Pada pelayanan rumah sakit, rekonstitusi antibiotik suntik mengikuti aturan yang lebih ketat, dengan teknik aseptis, label lengkap, dan waktu pakai singkat. Prinsip dasarnya sama: kadar harus sesuai, partikel harus merata bila berbentuk suspensi, dan tidak boleh ada benda asing.

## Sudut Dokter

Pasien anak sering mendapat antibiotik dalam bentuk suspensi serbuk. Saat meresepkan, sebut kadar per lima mililiter dan dosis miligram, serta ingatkan lama terapi dan cara simpan. Kegagalan terapi kadang disebabkan botol tidak dikocok atau takaran salah, bukan resistensi. Suspensi intramuskular tidak boleh disuntikkan ke pembuluh darah, karena partikel dapat menyumbat.

Semua hal tersebut memperlihatkan bahwa mutu suspensi ditentukan oleh formula, proses, dan cara pemakaian sekaligus. Kelemahan pada salah satunya cukup untuk membuat dosis tidak tepat, sehingga tanggung jawab tidak berhenti ketika botol meninggalkan apotek, melainkan sampai obat diminum dengan benar.

Kebiasaan sederhana seperti mengocok dan membaca label dengan teliti sering menentukan hasil terapi pasien.

## Sudut Apoteker

Apoteker memilih pensuspensi dan pembasah yang tersatukan, memastikan instruksi kocok, mengajarkan rekonstitusi, dan menetapkan batas pakai. Di industri, apoteker mengendalikan distribusi ukuran partikel, homogenisasi, viskositas, serta keseragaman saat pengisian dengan pengadukan tangki yang terus-menerus.

Untuk peracikan anak, tulis label yang mudah dibaca, sertakan volume setiap dosis, cara menyimpan, batas pakai, dan tulisan kocok dahulu berukuran besar. Sertakan spuit yang skalanya sesuai volume. Minta keluarga memperagakan pengocokan dan penarikan, lalu koreksi bila keliru. Catatan ini melengkapi resep dan mengurangi kesalahan yang paling umum di rumah.

Jika pasien datang dengan keluhan obat tidak bekerja, tanyakan cara menyiapkan sebelum menyimpulkan obatnya gagal. Jawaban sederhana seperti tidak pernah dikocok, atau hanya diisi setengah air saat rekonstitusi, menjelaskan banyak kejadian dan cukup diperbaiki dengan penjelasan ulang.

## Pola kasus high-yield {highyield}

- Kue padat: deflokulasi.
- Sedimen longgar mudah dikocok: flokulasi.
- Diameter separuh: laju seperempat.
- Serbuk mengapung: pembasah.
- Kristal membesar: pertumbuhan Ostwald.
- Antibiotik tak stabil: serbuk rekonstitusi.
- Selalu kocok dahulu.

## Flashcard {kartu}

- [sifat suspensi] Apa fase terdispersi pada sediaan suspensi? :: Padatan tidak larut
- [sifat suspensi] Sebutkan ciri sedimen suspensi yang baik! :: Mudah dikocok ulang
- [sifat suspensi] Apa nama endapan padat keras di dasar? :: Caking atau kue
- [sifat suspensi] Mengapa suspensi wajib dikocok sebelum diminum? :: Agar dosis seragam
- [sifat suspensi] Sebutkan salah satu alasan memilih suspensi! :: Zat tidak larut
- [hukum Stokes] Laju endap sebanding dengan apa pada diameter? :: Kuadrat diameter
- [hukum Stokes] Apa pengaruh viskositas terhadap laju endap? :: Berbanding terbalik
- [hukum Stokes] Diameter diperkecil separuh, laju menjadi berapa? :: Seperempat
- [hukum Stokes] Apa selisih yang memengaruhi laju endap? :: Selisih kerapatan
- [hukum Stokes] Apa istilah kristal membesar saat penyimpanan? :: Pertumbuhan Ostwald
- [pembasahan] Apa arti sudut kontak yang besar sekali? :: Sukar dibasahi
- [pembasahan] Sebutkan contoh pembasah dalam suspensi obat! :: Polisorbat atau gliserin
- [pembasahan] Apa yang dibuat sebelum mengencerkan serbuk? :: Pasta pembasah
- [pembasahan] Apa risiko pembasah yang terlalu banyak? :: Busa dan rasa buruk
- [pembasahan] Zat hidrofob cenderung bagaimana di air? :: Mengapung dan menggumpal
- [flokulasi] Bagaimana sedimen pada suspensi terflokulasi? :: Longgar dan tinggi
- [flokulasi] Apa akibat sedimen suspensi terdeflokulasi? :: Membentuk kue
- [flokulasi] Teori apa menjelaskan tarik tolak partikel? :: Teori DLVO
- [flokulasi] Bahan apa sering dipakai mengatur flokulasi? :: Elektrolit atau polimer
- [flokulasi] Apa nama rasio tinggi sedimen dengan total? :: Volume sedimentasi
- [bahan pensuspensi] Sifat alir apa yang diinginkan pensuspensi? :: Pseudoplastis
- [bahan pensuspensi] Sebutkan pensuspensi semisintetis yang umum! :: CMC natrium
- [bahan pensuspensi] Apa kelemahan pensuspensi bahan alami? :: Rentan mikroba
- [bahan pensuspensi] Sebutkan contoh pensuspensi golongan anorganik! :: Bentonit
- [bahan pensuspensi] Apa akibat kadar pensuspensi terlalu tinggi? :: Sukar dituang
- [evaluasi dan rekonstitusi] Kapan serbuk suspensi antibiotik diberi air? :: Saat akan digunakan
- [evaluasi dan rekonstitusi] Apa yang ditulis setelah rekonstitusi selesai? :: Tanggal dan batas pakai
- [evaluasi dan rekonstitusi] Apa dampak air rekonstitusi berlebihan? :: Kadar turun
- [evaluasi dan rekonstitusi] Sebutkan contoh uji mutu suspensi! :: Redispersi dan sedimentasi
- [evaluasi dan rekonstitusi] Apa dilakukan tangki saat pengisian suspensi? :: Diaduk terus
- [sifat suspensi] Sebutkan rute lain selain minum bagi suspensi! :: Mata dan suntik
- [hukum Stokes] Apa syarat aliran pada hukum Stokes? :: Laminar
- [pembasahan] Apa yang diturunkan oleh zat pembasah? :: Tegangan antarmuka
- [flokulasi] Apa arti volume sedimentasi sama satu? :: Tanpa lapisan jernih
- [bahan pensuspensi] Mengapa polimer anionik tidak cocok kation? :: Membentuk endapan
- [evaluasi dan rekonstitusi] Apa kegunaan sentrifugasi pada uji? :: Memperkirakan perilaku
- [sifat suspensi] Apa bedanya fase suspensi dengan emulsi? :: Padat, bukan cair
- [hukum Stokes] Bagaimana menyamakan kerapatan cairan dan partikel? :: Tambah gula atau gliserin
- [evaluasi dan rekonstitusi] Apa dilakukan sebelum menambah air serbuk? :: Ketuk botol
- [flokulasi] Apa akibat elektrolit dipakai terlalu banyak? :: Muatan bisa terbalik
