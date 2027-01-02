<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Membaca istilah kelarutan dan mengubahnya menjadi kebutuhan pelarut.
- Memilih kosolven, surfaktan, atau pengompleks untuk zat sukar larut.
- Menjelaskan faktor yang mempercepat disolusi.
- Memakai hukum Fick untuk menalar perpindahan zat.
- Menghitung pH dapar dan menjelaskan kapasitasnya.

## Kasus pembuka

Seorang peracik diminta membuat sirup berisi zat yang menurut pustaka "sukar larut dalam air, mudah larut dalam etanol". Ia mencoba melarutkannya dalam sirup gula biasa dan mengaduk lama. Sebagian besar serbuk tetap mengendap di dasar botol. Ia lalu memanaskannya, serbuk hilang, dan sirup diserahkan dalam keadaan jernih. Dua hari kemudian keluarga pasien datang membawa botol yang penuh kristal di dasarnya. Mengapa hal itu terjadi, dan apa seharusnya yang dilakukan?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Isi bab", "akar": {"t": "Melarutkan obat", "d": "seberapa banyak dan seberapa cepat", "anak": [{"t": "Jumlah", "d": "kelarutan", "anak": [{"t": "Istilah"}, {"t": "Kosolven"}, {"t": "Surfaktan"}]}, {"t": "Kecepatan", "d": "disolusi", "anak": [{"t": "Noyes-Whitney"}, {"t": "Difusi"}, {"t": "Fick"}]}, {"t": "pH", "d": "dapar", "anak": [{"t": "Henderson"}, {"t": "Kapasitas"}]}]}}
```

Ada dua pertanyaan berbeda ketika obat harus melarut. Yang pertama, **seberapa banyak** yang bisa larut: itu soal kelarutan, sebuah keadaan seimbang. Yang kedua, **seberapa cepat** ia larut: itu soal disolusi, sebuah proses. Obat yang kelarutannya kecil bisa dibantu dengan mengubah pelarut atau bentuk zatnya, sedangkan obat yang lambat larut bisa dibantu dengan memperbesar permukaan yang bersentuhan dengan cairan.

Kedua pertanyaan itu tersambung oleh perpindahan molekul, yaitu difusi, dan sering dikendalikan oleh pH. Karena itu bab ini berjalan dari kelarutan, ke cara menaikkannya, ke kecepatan melarut, ke difusi, lalu ke dapar yang menjaga pH tetap di tempatnya.

## Ungkapan kelarutan

Farmakope menyatakan kelarutan dengan istilah yang merujuk pada **jumlah bagian pelarut yang diperlukan untuk melarutkan satu bagian zat**. Untuk zat padat, satu bagian berarti 1 gram dan satu bagian pelarut berarti 1 mL. Jadi ungkapan "1 dalam 30" berarti 1 gram zat memerlukan sekurangnya 30 mL pelarut.

```visual
{"id": "istilah", "jenis": "banding", "judul": "Istilah kelarutan (bagian pelarut untuk 1 bagian zat)", "baris": ["Pelarut", "Arti praktis"], "panel": [{"judul": "Sangat mudah larut", "nilai": ["kurang dari 1", "segera larut"], "nada": "good"}, {"judul": "Mudah larut", "nilai": ["1 sampai 10", "mudah dibuat larutan"], "nada": "good"}, {"judul": "Larut", "nilai": ["10 sampai 30", "masih nyaman"], "nada": "info"}, {"judul": "Agak sukar larut", "nilai": ["30 sampai 100", "perlu perhitungan"], "nada": "warn"}]}
```

```visual
{"id": "sukar", "jenis": "zona", "judul": "Ujung yang sukar", "zona": [{"t": "Sukar larut", "sub": "100 sampai 1.000", "nada": "warn", "butir": ["kosolven atau pH"]}, {"t": "Sangat sukar", "sub": "1.000 sampai 10.000", "nada": "bad", "butir": ["disolusi membatasi"]}, {"t": "Praktis tak larut", "sub": "lebih dari 10.000", "nada": "bad", "butir": ["suspensi atau sistem khusus"]}]}
```

Perhatikan arah angkanya: makin besar jumlah pelarut yang diperlukan, makin sukar zat itu larut. Istilah tersebut hanya memberi rentang, bukan angka pasti, sehingga formulator yang membutuhkan ketelitian tetap mengukur sendiri atau mencari data kuantitatif pada suhu yang sesuai.

```visual
{"id": "bagian", "jenis": "kalkulator", "judul": "Kebutuhan pelarut dari istilah \"1 dalam N\"", "input": [{"k": "m", "l": "Zat", "v": 5, "u": "g"}, {"k": "n", "l": "Bagian pelarut per bagian zat", "v": 30, "u": "bagian"}], "langkah": [], "hasil": {"l": "Pelarut", "f": "m*n", "u": "mL", "catatan": "Batas minimum pada suhu acuan."}, "contoh": [{"nama": "N = 100", "nilai": {"n": 100}}]}
```

Selain istilah, kelarutan juga dinyatakan sebagai mg/mL, persen b/v, atau molaritas. Larutan 5% b/v memuat 5 gram zat dalam 100 mL larutan, bukan dalam 100 mL pelarut. Perbedaan itu penting karena zat yang dilarutkan ikut menempati volume. Cara yang benar adalah melarutkan zat dalam sebagian pelarut, lalu mencukupkan sampai volume akhir.

```visual
{"id": "persen", "jenis": "kalkulator", "judul": "Kadar b/v dari zat dan volume", "input": [{"k": "m", "l": "Zat", "v": 2, "u": "g"}, {"k": "v", "l": "Volume larutan", "v": 50, "u": "mL"}], "langkah": [], "hasil": {"l": "Kadar", "f": "m*100/v", "u": "% b/v", "catatan": "Gram zat per 100 mL larutan."}, "contoh": [{"nama": "Volume 200", "nilai": {"v": 200}}]}
```

Kelarutan ditentukan oleh tarik-menarik antarmolekul. Untuk melarut, ikatan antar molekul zat padat dan antar molekul pelarut harus sebagian diputus, lalu diganti ikatan baru antara zat dan pelarut. Zat padat dengan titik leleh tinggi umumnya lebih sukar larut karena kisi kristalnya kuat. Pedoman kasarnya adalah **like dissolves like**: zat polar larut dalam pelarut polar, zat nonpolar dalam pelarut nonpolar.

```visual
{"id": "gaya", "jenis": "pasangan", "judul": "Pasangkan zat dan pelarut yang serasi", "pasangan": [{"a": "Garam anorganik", "b": "air"}, {"a": "Minyak atsiri", "b": "etanol pekat"}, {"a": "Lilin dan lemak", "b": "pelarut nonpolar"}, {"a": "Gula", "b": "air dan gliserin"}, {"a": "Zat lipofilik untuk injeksi", "b": "minyak nabati steril"}]}
```

Suhu juga berperan. Bila proses melarut menyerap panas, kelarutan naik saat dipanaskan. Larutan yang dibuat melampaui kelarutan suhu kamar dengan bantuan panas berada dalam keadaan lewat jenuh, dan akan mengkristal kembali cepat atau lambat.

Data kelarutan dipakai untuk memperkirakan masalah sejak awal. Caranya membandingkan kekuatan sediaan yang diinginkan dengan kemampuan larut. Sirup 120 mg tiap 5 mL memerlukan 24 mg tiap mL. Zat yang larut "1 dalam 70" hanya sanggup sekitar 14 mg tiap mL, sehingga larutan air saja tidak cukup walaupun diaduk seharian. Zat yang larut "1 dalam 10" sanggup 100 mg tiap mL dan punya ruang lebar, sehingga kekuatan itu aman bahkan bila suhu turun.

Ruang lebar itu penting. Sediaan sebaiknya tidak dirancang tepat di batas jenuh, karena sedikit penurunan suhu, penguapan pelarut, atau perubahan pH akan memunculkan kristal. Kristal yang sekali terbentuk dapat tumbuh, membuat dosis tidak seragam, dan pada sediaan mata atau suntik menjadi bahaya tersendiri.

Ion juga memengaruhi kelarutan. Garam yang sukar larut akan makin sukar larut bila larutan sudah mengandung salah satu ionnya, yang dikenal sebagai **efek ion senama**. Sebaliknya, sejumlah garam lain dapat sedikit menaikkan atau menurunkan kelarutan zat nonelektrolit.

## Kosolven dan pelarut campuran

**Kosolven** adalah pelarut bercampur air yang ditambahkan untuk menurunkan kepolaran campuran, sehingga zat yang cenderung nonpolar lebih mudah larut. Yang lazim dipakai adalah etanol, propilen glikol, gliserin, dan polietilen glikol cair.

```visual
{"id": "kurva_kos", "jenis": "kurva", "judul": "Kelarutan naik bersama kosolven", "kualitatif": true, "x": {"min": 0, "max": 60, "label": "Kosolven (%)"}, "y": {"min": 0, "max": 100, "label": "Kelarutan relatif"}, "seri": [{"nama": "zat lipofilik", "nada": "info", "titik": [[0, 5], [10, 9], [20, 17], [30, 30], [40, 52], [60, 95]]}]}
```

Hubungannya sering tidak lurus: tambahan kosolven yang sama dapat memberi kenaikan yang jauh lebih besar pada kadar tinggi. Akibatnya, mengencerkan larutan berkosolven dengan air dapat membuat zat mendadak mengendap.

```visual
{"id": "kosolven", "jenis": "kalkulator", "judul": "Volume kosolven", "input": [{"k": "p", "l": "Persen kosolven dalam campuran", "v": 20, "u": "% v/v"}, {"k": "v", "l": "Volume akhir", "v": 250, "u": "mL"}], "langkah": [], "hasil": {"l": "Kosolven", "f": "p*v/100", "u": "mL", "catatan": "Sisanya dicukupkan dengan air sampai volume akhir."}, "contoh": [{"nama": "15%", "nilai": {"p": 15}}]}
```

Kosolven dibatasi oleh keamanan. Etanol dapat berbahaya bagi anak, propilen glikol dalam jumlah besar dapat menumpuk terutama pada bayi dan pada gangguan ginjal atau hati, dan kadar tinggi pada suntikan bisa mengiritasi. Karena itu dipilih kadar terkecil yang masih melarutkan zat dengan aman sepanjang masa simpan, termasuk saat suhu turun.

Pengubahan pH sering lebih hemat daripada kosolven bila zat dapat terion. Basa lemah dilarutkan dengan menurunkan pH, asam lemah dengan menaikkannya. Kedua cara dapat digabungkan, dan hasilnya diperiksa dengan menyimpan larutan pada suhu rendah untuk melihat apakah muncul kristal.

Contoh: sirup berisi 20% propilen glikol sebanyak 300 mL memerlukan 60 mL propilen glikol. Zat dilarutkan dulu dalam kosolven, baru bahan lain ditambahkan sedikit demi sedikit sambil diaduk, agar tidak ada daerah yang tiba-tiba kaya air.

Urutan pencampuran menentukan hasil. Zat dilarutkan dalam kosolven sampai jernih, lalu fase air yang sudah memuat gula, dapar, dan pengawet ditambahkan perlahan sambil diaduk. Bila urutannya dibalik, serbuk bertemu campuran yang kaya air dan sukar melarut. Perlu diingat pula bahwa sirup dengan kadar gula tinggi menyisakan sedikit air bebas, sehingga zat yang larut dalam air pun dapat melarut lebih lambat di dalamnya.

Persentase kosolven campuran dihitung terhadap volume akhir. Bila dua sumber etanol berbeda kadar dipakai, kadar etanol sebenarnya harus dihitung: 50 mL etanol 96% dalam sediaan 200 mL memberi 48 mL etanol murni, atau sekitar 24% v/v, bukan 25%.

## Surfaktan dan kompleksasi

**Surfaktan** memiliki bagian yang menyukai air dan bagian yang menyukai minyak. Pada kadar rendah molekulnya berkumpul di permukaan. Bila kadarnya melewati **konsentrasi misel kritis** (KMK), molekul-molekul membentuk **misel** dengan ekor hidrofobik di dalam dan kepala polar di luar. Zat sukar larut dapat terperangkap di inti, dan larutan tetap tampak jernih. Peristiwa ini disebut **solubilisasi**.

```visual
{"id": "misel_pn", "jenis": "skema", "judul": "Di bawah dan di atas KMK", "panel": [{"judul": "Monomer", "svg": "<svg viewBox=\"0 0 360 236\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Inti hidrofobik: tempat zat sukar larut ditampung.\"><ellipse cx=\"180\" cy=\"110\" rx=\"44\" ry=\"44\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kepala polar menghadap air.\"><ellipse cx=\"180\" cy=\"30\" rx=\"13\" ry=\"13\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kepala polar menghadap air.\"><ellipse cx=\"236\" cy=\"52\" rx=\"13\" ry=\"13\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"224.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk inti dan kepala</text></svg>", "tab": "Di bawah KMK", "nada": "warn", "butir": ["Belum membentuk misel"]}, {"judul": "Misel", "svg": "<svg viewBox=\"0 0 360 236\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Inti hidrofobik: tempat zat sukar larut ditampung.\"><ellipse cx=\"180\" cy=\"110\" rx=\"44\" ry=\"44\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kepala polar menghadap air.\"><ellipse cx=\"180\" cy=\"30\" rx=\"13\" ry=\"13\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kepala polar menghadap air.\"><ellipse cx=\"236\" cy=\"52\" rx=\"13\" ry=\"13\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kepala polar menghadap air.\"><ellipse cx=\"262\" cy=\"110\" rx=\"13\" ry=\"13\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kepala polar menghadap air.\"><ellipse cx=\"236\" cy=\"168\" rx=\"13\" ry=\"13\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kepala polar menghadap air.\"><ellipse cx=\"180\" cy=\"190\" rx=\"13\" ry=\"13\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kepala polar menghadap air.\"><ellipse cx=\"124\" cy=\"168\" rx=\"13\" ry=\"13\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kepala polar menghadap air.\"><ellipse cx=\"98\" cy=\"110\" rx=\"13\" ry=\"13\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kepala polar menghadap air.\"><ellipse cx=\"124\" cy=\"52\" rx=\"13\" ry=\"13\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"224.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk inti dan kepala</text></svg>", "tab": "Di atas KMK", "nada": "good", "butir": ["Inti menampung zat"]}]}
```

```visual
{"id": "surf", "jenis": "banding", "judul": "Jenis surfaktan", "baris": ["Contoh", "Catatan"], "panel": [{"judul": "Anionik", "nilai": ["natrium lauril sulfat", "iritatif pada kadar tinggi"], "nada": "warn"}, {"judul": "Kationik", "nilai": ["benzalkonium klorida", "juga antimikroba"], "nada": "info"}, {"judul": "Nonionik", "nilai": ["polisorbat 80", "umum untuk oral dan suntik"], "nada": "good"}, {"judul": "Amfoterik", "nilai": ["lesitin", "muatan tergantung pH"], "nada": "info"}]}
```

Surfaktan untuk sediaan oral dan suntik umumnya nonionik karena relatif kurang mengiritasi. Jumlahnya tetap dibatasi, sebab kadar berlebih dapat memberi rasa tidak enak, mengiritasi, atau bahkan menahan zat di dalam misel sehingga bagian bebas yang dapat diserap berkurang. Surfaktan juga dapat mengurangi kerja sebagian pengawet dengan cara yang sama.

**Kompleksasi** menaikkan kelarutan tampak lewat ikatan bolak-balik antara zat dan molekul pengompleks. Contoh penting adalah **siklodekstrin**, cincin yang tersusun dari unit glukosa dengan permukaan luar hidrofilik dan rongga yang lebih lipofilik.

```visual
{"id": "kompleks", "jenis": "alur", "judul": "Kompleksasi siklodekstrin", "langkah": [{"t": "Cincin glukosa", "d": "luar hidrofilik, rongga lebih lipofilik", "nada": "info"}, {"t": "Zat masuk rongga", "d": "ikatan bolak-balik", "nada": "info"}, {"t": "Kompleks larut air", "d": "kelarutan tampak naik", "nada": "good"}, {"t": "Lepas saat diencerkan", "d": "zat kembali bebas", "nada": "good"}]}
```

Ikatan yang terlalu kuat justru merugikan, karena zat sukar lepas untuk diserap. Kompleksasi juga bisa terjadi tanpa diinginkan, misalnya antara antibiotik tertentu dengan ion kalsium atau besi, yang menghasilkan kompleks sukar diserap. Itulah dasar anjuran memberi jarak minum antara obat semacam itu dengan susu, antasida, atau suplemen mineral.

Pilihan antara surfaktan dan pengompleks bergantung pada zat dan rute. Solubilisasi memerlukan kadar surfaktan di atas KMK, dan daya tampungnya naik bersama jumlah misel. Kompleksasi bergantung pada kecocokan ukuran tamu dengan rongga: molekul terlalu besar tidak masuk, yang terlalu kecil mudah lepas. Kedua cara menaikkan kelarutan **tampak**, yaitu jumlah total dalam cairan, sedangkan bagian yang benar-benar bebas bisa lebih kecil. Karena itu larutan yang jernih belum menjamin penyerapan yang lebih baik, dan hal ini diperiksa dengan uji.

Ketika larutan yang mengandung misel atau kompleks diencerkan di saluran cerna atau dalam darah, sebagian zat dilepaskan. Bila pelepasan itu cepat dan kadarnya melampaui kelarutan dalam air, pengendapan dapat terjadi.

## Disolusi

Sebelum diserap, obat dari sediaan padat harus melepas molekulnya ke cairan. Di permukaan partikel terbentuk lapisan tipis larutan jenuh, dan molekul berpindah dari sana melalui **lapisan difusi** ke cairan ruah yang lebih encer.

```visual
{"id": "lapisan", "jenis": "skema", "judul": "Proses disolusi", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 226\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Sumber molekul.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">partikel padat</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Kadar di sini sebesar kelarutan.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">larutan jenuh di permukaan</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Molekul berpindah karena beda kadar.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lapisan difusi</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Kadarnya lebih rendah; pengadukan menjaganya.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">cairan ruah</text></g><text x=\"180\" y=\"214.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap lapisan</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap lapisan"]}, {"judul": "Difusi", "svg": "<svg viewBox=\"0 0 360 226\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Sumber molekul.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">partikel padat</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Kadar di sini sebesar kelarutan.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">larutan jenuh di permukaan</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Molekul berpindah karena beda kadar.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lapisan difusi</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Kadarnya lebih rendah; pengadukan menjaganya.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">cairan ruah</text></g><text x=\"180\" y=\"214.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lapisan difusi</text></svg>", "tab": "Difusi", "nada": "good", "butir": ["Sering menjadi penentu kecepatan"]}]}
```

Persamaan **Noyes-Whitney** merangkum faktor yang mengatur kecepatannya: laju sebanding dengan koefisien difusi, luas permukaan, dan selisih antara kelarutan dengan kadar saat ini, serta berbanding terbalik dengan tebal lapisan difusi dan volume cairan.

```visual
{"id": "noyes", "jenis": "kalkulator", "judul": "Noyes-Whitney (bentuk sederhana)", "input": [{"k": "k", "l": "Tetapan (D/Vh), per cm2", "v": 0.01, "u": ""}, {"k": "a", "l": "Luas permukaan", "v": 100, "u": "cm2"}, {"k": "cs", "l": "Kelarutan", "v": 2, "u": "mg/mL"}, {"k": "c", "l": "Kadar saat ini", "v": 0.5, "u": "mg/mL"}], "langkah": [], "hasil": {"l": "Laju kenaikan kadar", "f": "k*a*(cs-c)", "u": "mg/mL/menit", "catatan": "Makin dekat ke jenuh, makin lambat."}, "contoh": [{"nama": "Luas 200", "nilai": {"a": 200}}]}
```

Dari persamaan itu terbaca cara mempercepatnya. Perkecil partikel untuk menambah luas. Pakai bentuk yang lebih larut di permukaan, misalnya garam. Aduk lebih kuat agar lapisan difusi menipis. Perbesar volume atau serap terus zat yang sudah terlarut agar cairan tidak mendekati jenuh.

```visual
{"id": "percepat", "jenis": "banding", "judul": "Cara mempercepat disolusi", "baris": ["Mekanisme", "Contoh"], "panel": [{"judul": "Partikel diperkecil", "nilai": ["luas permukaan naik", "mikronisasi"], "nada": "good"}, {"judul": "Bentuk garam", "nilai": ["larutan di permukaan lebih pekat", "garam natrium"], "nada": "good"}, {"judul": "Bentuk amorf", "nilai": ["energi lebih tinggi", "dispersi padat"], "nada": "warn"}, {"judul": "Pembasah", "nilai": ["cairan menyentuh partikel", "polisorbat"], "nada": "info"}]}
```

Partikel yang sangat halus kadang menggumpal atau mengapung karena sukar dibasahi, sehingga luas efektifnya justru kecil. Pembasah membantu cairan menyentuh permukaan.

```visual
{"id": "kurva_dis", "jenis": "kurva", "judul": "Profil disolusi", "kualitatif": true, "x": {"min": 0, "max": 60, "label": "Waktu (menit)"}, "y": {"min": 0, "max": 100, "label": "% terlarut"}, "seri": [{"nama": "partikel halus", "nada": "good", "titik": [[0, 0], [5, 45], [10, 65], [20, 82], [30, 90], [60, 97]]}, {"nama": "partikel kasar", "nada": "warn", "titik": [[0, 0], [5, 15], [10, 27], [20, 45], [30, 60], [60, 82]]}]}
```

**Uji disolusi** dilakukan dengan alat keranjang atau dayung pada suhu sekitar 37 derajat Celsius, dengan media dan putaran yang ditetapkan. Cuplikan diambil pada waktu tertentu lalu kadarnya diukur. Uji ini dipakai untuk menjamin keseragaman antarbets dan mendeteksi perubahan formula atau proses. Kondisi ketika cairan ruah jauh di bawah jenuh, sehingga laju tidak terhambat oleh zat yang sudah larut, disebut **kondisi sink**.

Hasil uji disolusi digambar sebagai profil persen terlarut terhadap waktu. Dua produk dapat mencapai angka akhir yang sama tetapi berbeda jalannya, sehingga profil lengkap memberi lebih banyak informasi daripada satu titik. Persyaratan lazimnya berbunyi bahwa sekian persen zat harus terlarut dalam waktu tertentu. Tablet yang lolos uji waktu hancur belum tentu lolos disolusi, sebab hancur menjadi butiran belum berarti molekulnya sudah terlepas ke dalam cairan.

Faktor formula ikut berperan. Penghancur membantu tablet pecah dan memperluas permukaan. Pelicin hidrofobik yang berlebihan menghambat pembasahan. Tekanan kempa yang terlalu tinggi membuat pori sedikit sehingga cairan lambat masuk. Penyimpanan lembap dapat mengeraskan tablet atau mengubah bentuk zat. Semua itu terbaca sebagai pergeseran profil disolusi.

## Difusi

**Difusi** adalah perpindahan molekul dari daerah berkadar tinggi ke daerah berkadar rendah akibat gerak acak. Hukum **Fick** pertama menyatakan fluks, yaitu jumlah zat yang melewati satu satuan luas tiap satuan waktu, sebanding dengan koefisien difusi dan gradien kadar.

```visual
{"id": "fick", "jenis": "kalkulator", "judul": "Fluks menurut hukum Fick", "input": [{"k": "d", "l": "Koefisien difusi", "v": 2, "u": "satuan"}, {"k": "dc", "l": "Beda kadar", "v": 10, "u": "mg/cm3"}, {"k": "h", "l": "Tebal membran", "v": 0.5, "u": "cm"}], "langkah": [], "hasil": {"l": "Fluks relatif", "f": "d*dc/h", "u": "satuan", "catatan": "Membran lebih tebal, fluks lebih kecil."}, "contoh": [{"nama": "h = 1", "nilai": {"h": 1}}]}
```

Untuk membran, gradien itu kira-kira sama dengan beda kadar kedua sisi dibagi tebal membran, dengan memperhitungkan seberapa mudah zat berpindah ke dalam bahan membran (koefisien partisi). Jumlah total yang berpindah juga sebanding dengan luas kontak dan lamanya.

Molekul kecil berdifusi lebih cepat daripada molekul besar. Cairan yang kental memperlambat difusi. Suhu yang lebih tinggi mempercepatnya. Inilah dasar berbagai sediaan lepas lambat: zat dipaksa melewati lapisan polimer atau matriks sehingga keluar sedikit demi sedikit.

```visual
{"id": "difusi_pohon", "jenis": "pohon", "judul": "Algoritma: menaikkan perpindahan lintas membran", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Zat sudah cukup larut di sisi donor?", "opsi": [{"t": "Tidak", "ke": "x"}, {"t": "Ya", "ke": "b"}]}, "x": {"hasil": "Tingkatkan kelarutan dulu", "alasan": "Beda kadar kecil membuat fluks kecil.", "nada": "warn"}, "b": {"tanya": "Zat cukup lipofilik untuk melintas?", "opsi": [{"t": "Ya", "ke": "y"}, {"t": "Tidak", "ke": "z"}]}, "y": {"hasil": "Atur dosis dan luas kontak", "alasan": "Fluks sebanding luas dan beda kadar.", "nada": "good"}, "z": {"hasil": "Ubah bentuk zat atau pakai peningkat penetrasi", "alasan": "Keamanan peningkat harus diperhatikan.", "nada": "info"}}}
```

Contoh pada kulit: plester obat melepaskan zat dengan laju yang dikendalikan luas plester dan sifat membrannya. Memotong plester jenis reservoir merusak pengendali itu dan bisa melepas dosis terlalu cepat.

Di laboratorium, perpindahan lintas membran dipelajari dengan sel difusi: satu ruang berisi sediaan, ruang lain berisi cairan penerima, dan di antaranya membran sintetis atau kulit. Cuplikan dari ruang penerima diambil berkala, lalu jumlah kumulatif digambar terhadap waktu. Bagian lurus kurva memberi fluks dalam keadaan tunak.

Difusi pasif tidak memerlukan energi dan tidak mengenal kejenuhan seperti pembawa: menggandakan beda kadar menggandakan fluks. Perpindahan yang dibantu protein pengangkut berperilaku lain, karena pengangkutnya dapat penuh. Untuk sediaan, hal yang dapat diatur perancang adalah kadar zat terlarut di sisi donor, luas permukaan, tebal dan jenis membran pengendali, serta kekentalan matriks.

Pada kulit, lapisan tanduk adalah penghalang utama. Zat kecil dengan kelarutan seimbang dalam lemak dan air paling mudah melewatinya. Menutup area oleskan meningkatkan hidrasi lapisan tanduk sehingga penetrasi bisa bertambah, yang perlu diingat saat obat kulit kuat dipakai di bawah popok atau perban rapat.

## Larutan dapar

**Dapar** adalah larutan yang menahan perubahan pH saat ditambah sedikit asam atau basa, atau saat diencerkan sedang. Isinya pasangan asam lemah dengan basa konjugatnya, atau basa lemah dengan asam konjugatnya, misalnya asam asetat dengan natrium asetat, atau pasangan fosfat.

```visual
{"id": "dapar_h", "jenis": "kalkulator", "judul": "pH dapar asam lemah", "input": [{"k": "pk", "l": "pKa", "v": 4.76, "u": ""}, {"k": "g", "l": "Kadar garam", "v": 0.1, "u": "M"}, {"k": "a", "l": "Kadar asam", "v": 0.1, "u": "M"}], "langkah": [], "hasil": {"l": "pH", "f": "pk+log(g/a)/log(10)", "u": "", "catatan": "log di sini basis 10."}, "contoh": [{"nama": "Garam 1 M", "nilai": {"g": 1}}]}
```

Persamaan **Henderson-Hasselbalch** memberi pH dapar asam: pKa ditambah logaritma perbandingan kadar garam terhadap asam. Bila keduanya sama, pH sama dengan pKa. Rasio 10 banding 1 memberi pH satu satuan di atas pKa, rasio 1 banding 10 satu satuan di bawahnya.

**Kapasitas dapar** menyatakan seberapa banyak asam atau basa yang dapat ditahan sebelum pH berubah nyata. Kapasitas tertinggi saat pH sama dengan pKa dan naik bila kadar total diperbesar.

```visual
{"id": "kapasitas", "jenis": "tahap", "judul": "Saat asam ditambahkan ke dapar", "tahap": [{"label": "1", "judul": "Basa konjugat menangkap H+", "nada": "info", "butir": ["terbentuk asam lemah"]}, {"label": "2", "judul": "Rasio bergeser sedikit", "nada": "good", "butir": ["pH berubah kecil"]}, {"label": "3", "judul": "Basa konjugat menipis", "nada": "warn", "butir": ["kapasitas menurun"]}, {"label": "4", "judul": "Dapar habis", "nada": "bad", "butir": ["pH jatuh tajam"]}]}
```

Dalam formulasi, dapar menjaga zat tetap larut dan stabil. Pada sediaan mata dan suntikan, kapasitasnya dibuat secukupnya: cukup untuk mempertahankan pH selama disimpan, tetapi tidak terlalu kuat sehingga cairan tubuh masih bisa menetralkannya setelah diberikan. Dapar yang terlalu pekat terasa perih.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Algoritma: memilih dapar", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "pH sasaran ditetapkan?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Belum", "ke": "x0"}]}, "b": {"tanya": "Ada pasangan dengan pKa dalam satu satuan dari sasaran?", "opsi": [{"t": "Ya", "ke": "c"}, {"t": "Tidak", "ke": "x"}]}, "x": {"hasil": "Cari pasangan lain", "alasan": "Di luar rentang itu kapasitas sangat rendah.", "nada": "bad"}, "c": {"tanya": "Aman untuk rute pemakaian dan serasi dengan zat?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "x2"}]}, "x2": {"hasil": "Ganti dapar", "alasan": "Ion tertentu bisa mengendapkan zat.", "nada": "warn"}, "d": {"hasil": "Tentukan kadar total", "alasan": "Cukup untuk menahan pH, tidak sampai mengiritasi.", "nada": "good"}, "x0": {"hasil": "Tetapkan dulu", "alasan": "Pilih pH dari data kelarutan, kestabilan, dan kenyamanan.", "nada": "bad"}}}
```

Pemilihan dapar juga memperhatikan keserasian. Ion fosfat dapat mengendap bersama kalsium, sehingga campuran keduanya dalam sediaan suntik perlu dikaji. Sebagian dapar dapat mempercepat penguraian zat tertentu.

Darah mempunyai sistem dapar sendiri, yang utama bikarbonat dan asam karbonat, dibantu protein dan fosfat. Karena kapasitas tubuh besar dibanding volume kecil yang diteteskan atau disuntikkan pelan, pH sediaan yang berdapar lemah segera menyesuaikan diri. Sebaliknya, volume besar yang diberikan cepat memerlukan perhatian lebih terhadap pH dan kepekatannya.

> [!klinis] Kembali ke sirup berkristal
> Panas hanya melarutkan sementara. Larutan menjadi lewat jenuh, lalu mengkristal saat dingin sehingga dosis di bagian atas botol kurang dan di dasar berlebih. Seharusnya dipakai kosolven atau pelarut yang sesuai dengan kadar aman, atau dibuat suspensi berlabel kocok dahulu.

> [!warning] Jernih saat panas bukan bukti larut
> Periksa kejernihan setelah larutan kembali ke suhu kamar dan setelah disimpan dingin.

> [!tip] Dua pertanyaan
> Kelarutan menjawab berapa banyak, disolusi menjawab berapa cepat.

Kekuatan ion juga diperhatikan saat menyiapkan dapar. Garam tambahan mengubah perilaku ion sehingga pH terukur dapat sedikit berbeda dari hitungan. Karena itu hasil perhitungan selalu dikonfirmasi dengan pH meter yang sudah dikalibrasi, lalu disesuaikan sedikit demi sedikit. Pengenceran dengan air umumnya hanya sedikit mengubah pH dapar, tetapi menurunkan kapasitasnya sebanding dengan kadar yang berkurang. Suhu juga menggeser pKa sebagian dapar, sehingga pengukuran dilakukan pada suhu yang dicatat.

## Sudut Dokter

Sediaan cair tidak selalu dapat diencerkan atau dicampur bebas. Mengencerkan obat suntik yang berkosolven, atau mencampur dua obat dengan pH berjauhan, dapat menimbulkan endapan. Saat meresepkan campuran atau jalur infus bersama, tanyakan data kompatibilitas kepada apoteker. Jarak minum obat yang membentuk kompleks dengan mineral juga perlu disampaikan kepada pasien.

## Sudut Apoteker

Apoteker memilih pelarut, menghitung kadar, dan memastikan sediaan tetap jernih sampai dosis terakhir. Saat meracik, ia membaca istilah kelarutan untuk memutuskan apakah suatu zat bisa dibuat larutan atau harus disuspensikan. Di industri, uji disolusi menjadi alat jaga mutu dan dapar menjadi bagian rancangan stabilitas.

## Pola kasus high-yield {highyield}

- "1 dalam N": N mL pelarut untuk 1 g zat.
- Kosolven menurunkan kepolaran campuran.
- Misel terbentuk di atas KMK.
- Partikel kecil: disolusi cepat.
- Fluks sebanding beda kadar, terbalik terhadap tebal.
- Dapar terkuat saat pH sama dengan pKa.
- Larutan panas yang mengkristal saat dingin: lewat jenuh.

## Flashcard {kartu}

- [ungkapan kelarutan] Apa arti ungkapan kelarutan 1 dalam 30? :: 1 g zat butuh 30 mL pelarut
- [ungkapan kelarutan] Berapa bagian pelarut untuk istilah mudah larut? :: 1 sampai 10 bagian
- [ungkapan kelarutan] Berapa bagian pelarut untuk istilah sukar larut? :: 100 sampai 1.000 bagian
- [ungkapan kelarutan] Apa istilah untuk lebih dari 10.000 bagian? :: Praktis tidak larut
- [ungkapan kelarutan] Berapa gram zat dalam larutan 5% b/v 200 mL? :: 10 gram
- [ungkapan kelarutan] Apa arti prinsip like dissolves like itu? :: Kepolaran yang mirip saling melarutkan
- [kosolven dan pelarut campuran] Apa fungsi kosolven dalam larutan obat? :: Menurunkan kepolaran campuran pelarut
- [kosolven dan pelarut campuran] Sebutkan tiga kosolven yang lazim dipakai farmasi! :: Etanol, propilen glikol, gliserin
- [kosolven dan pelarut campuran] Apa risiko mengencerkan larutan berkosolven dengan air? :: Zat dapat mengendap
- [kosolven dan pelarut campuran] Mengapa etanol dibatasi pada sediaan untuk anak? :: Dapat berbahaya bagi anak
- [kosolven dan pelarut campuran] Berapa mL kosolven 15% dalam 200 mL sirup? :: 30 mL
- [surfaktan dan kompleksasi] Apa kepanjangan dari singkatan KMK pada surfaktan? :: Konsentrasi misel kritis
- [surfaktan dan kompleksasi] Di bagian misel mana zat lipofilik tersimpan? :: Inti hidrofobik
- [surfaktan dan kompleksasi] Golongan surfaktan apa yang lazim untuk suntikan? :: Nonionik
- [surfaktan dan kompleksasi] Apa sifat rongga bagian dalam siklodekstrin itu? :: Lebih lipofilik daripada luarnya
- [surfaktan dan kompleksasi] Apa akibat surfaktan berlebih pada bagian bebas? :: Zat tertahan dalam misel
- [surfaktan dan kompleksasi] Sebutkan contoh kompleksasi yang mengganggu penyerapan obat! :: Antibiotik tertentu dengan kalsium
- [disolusi] Apa nama persamaan yang menggambarkan laju disolusi? :: Noyes-Whitney
- [disolusi] Apa beda arti kelarutan dan disolusi obat? :: Banyaknya versus kecepatannya
- [disolusi] Apa pengaruh memperkecil partikel terhadap laju disolusi? :: Lebih cepat
- [disolusi] Apa dua tipe alat uji disolusi yang umum? :: Keranjang dan dayung
- [disolusi] Pada suhu berapa uji disolusi umumnya dilakukan? :: Sekitar 37 derajat Celsius
- [disolusi] Apa arti kondisi sink pada uji disolusi? :: Kadar ruah jauh dari jenuh
- [disolusi] Mengapa pengadukan kuat dapat mempercepat proses melarut? :: Lapisan difusi menipis
- [difusi] Apa arah perpindahan zat pada peristiwa difusi? :: Dari kadar tinggi ke rendah
- [difusi] Apa yang dinyatakan oleh fluks menurut Fick? :: Zat per luas per waktu
- [difusi] Bagaimana pengaruh tebal membran terhadap fluks zat? :: Makin tebal makin kecil
- [difusi] Bagaimana pengaruh ukuran molekul terhadap kecepatan difusi? :: Molekul besar lebih lambat
- [difusi] Bagaimana pengaruh viskositas terhadap difusi suatu zat? :: Memperlambat difusi
- [difusi] Mengapa plester reservoir tidak boleh dipotong sembarangan? :: Pengendali lepasnya menjadi rusak
- [larutan dapar] Apa komponen penyusun suatu larutan dapar asam? :: Asam lemah dan basa konjugatnya
- [larutan dapar] Apa rumus pH dapar asam lemah itu? :: pKa + log garam/asam
- [larutan dapar] Berapa pH dapar bila garam sama dengan asam? :: Sama dengan pKa
- [larutan dapar] Kapan kapasitas dapar mencapai nilai paling tinggi? :: Saat pH sama dengan pKa
- [larutan dapar] Apa yang menaikkan kapasitas dapar selain pKa tepat? :: Kadar total lebih besar
- [larutan dapar] Mengapa dapar tetes mata dibuat berkapasitas sedang? :: Agar air mata dapat menetralkan
- [larutan dapar] Sebutkan sistem dapar utama di dalam darah! :: Bikarbonat dan asam karbonat
- [larutan dapar] Apa risiko dapar fosfat bertemu ion kalsium? :: Dapat terbentuk endapan
- [kosolven dan pelarut campuran] Apa arti larutan lewat jenuh pada suhu kamar? :: Melampaui kelarutan, rawan mengkristal
- [difusi] Apa fungsi sel difusi di laboratorium formulasi? :: Mengukur perpindahan lintas membran
