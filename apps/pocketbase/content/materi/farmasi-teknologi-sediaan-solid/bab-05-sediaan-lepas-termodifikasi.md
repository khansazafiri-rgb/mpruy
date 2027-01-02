<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Membedakan pelepasan segera, lambat, dan tunda serta tujuannya.
- Menjelaskan sistem matriks, reservoir, dan osmotik.
- Menerangkan sediaan transdermal dan keamanannya.
- Mengenal nanopartikel dan liposom.
- Memberi konseling sediaan khusus.

## Kasus pembuka

Seorang pasien tua mendapat tablet pereda nyeri lepas lambat sekali sehari. Ia sukar menelan sehingga keluarganya menggerus tablet itu dan mencampurnya dengan bubur. Beberapa jam kemudian ia sangat mengantuk dan napasnya lambat. Pasien lain memakai tempelan pereda nyeri lalu mandi air panas lama dan memakai bantal pemanas. Keduanya mengalami efek berlebihan. Apa yang sama dari kedua kejadian ini, dan bagaimana mencegahnya?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Isi bab", "akar": {"t": "Lepas termodifikasi", "d": "mengatur kapan dan di mana", "anak": [{"t": "Waktu", "d": "jadwal lepas", "anak": [{"t": "Lambat"}, {"t": "Tunda"}]}, {"t": "Sistem", "d": "cara atur", "anak": [{"t": "Matriks"}, {"t": "Reservoir"}, {"t": "Osmotik"}]}, {"t": "Jalur baru", "d": "target", "anak": [{"t": "Kulit"}, {"t": "Nano"}]}]}}
```

**Sediaan lepas termodifikasi** dirancang agar waktu, laju, atau tempat pelepasan zat berbeda dari sediaan lepas segera. Tujuannya menjaga kadar dalam rentang yang diinginkan, mengurangi frekuensi minum, mengurangi efek samping, atau membawa obat ke tempat tertentu. Keuntungan itu hanya berlaku bila sediaan dipakai sesuai rancangannya.

## Lepas lambat dan tunda

```visual
{"id": "jenis", "jenis": "banding", "judul": "Jenis pelepasan", "baris": ["Waktu lepas", "Tujuan"], "panel": [{"judul": "Segera", "nilai": ["cepat", "efek awal"], "nada": "info"}, {"judul": "Lambat/diperpanjang", "nilai": ["berjam-jam", "jadwal jarang"], "nada": "good"}, {"judul": "Tunda", "nilai": ["setelah tempat tertentu", "lindungi atau lokal"], "nada": "warn"}]}
```

**Lepas diperpanjang** atau lambat memberi zat bertahap selama berjam-jam. **Lepas tunda** menunda keluarnya zat sampai tercapai waktu atau tempat tertentu, misalnya salut enterik yang baru larut di usus. **Lepas berulang** memberi dua atau lebih gelombang.

```visual
{"id": "kadar", "jenis": "kurva", "judul": "Kadar obat dalam darah", "kualitatif": true, "x": {"min": 0, "max": 24, "label": "Jam"}, "y": {"min": 0, "max": 100, "label": "Kadar relatif"}, "seri": [{"nama": "lepas segera", "nada": "warn", "titik": [[0, 0], [1, 90], [3, 50], [6, 20], [8, 5], [9, 80], [11, 45], [14, 18], [17, 70], [20, 35], [24, 10]]}, {"nama": "lepas lambat", "nada": "good", "titik": [[0, 0], [3, 45], [6, 58], [10, 55], [14, 52], [18, 45], [24, 32]]}]}
```

Dibandingkan sediaan segera yang diminum beberapa kali, sediaan lambat meratakan puncak dan lembah kadar. Namun ia lebih lambat mulai bekerja, sukar dihentikan bila terjadi efek buruk, dan dosis per unit lebih besar. Tidak semua zat cocok: zat berwaktu paruh sangat panjang tidak memerlukannya, zat dengan dosis sangat besar sukar dibuat, dan zat dengan jendela penyerapan sempit di usus bagian atas dapat terlewat.

```visual
{"id": "paruh", "jenis": "kalkulator", "judul": "Dosis lepas lambat pengganti", "input": [{"k": "d", "l": "Dosis segera", "v": 250, "u": "mg"}, {"k": "n", "l": "Pemberian per hari", "v": 3, "u": "kali"}], "langkah": [], "hasil": {"l": "Dosis sekali sehari", "f": "d*n", "u": "mg", "catatan": "Total harian disamakan; keputusan tetap oleh dokter."}, "contoh": [{"nama": "n 4", "nilai": {"n": 4}}]}
```

Mengganti sediaan segera ke lambat harus memperhatikan total dosis harian, ketersediaan hayati, dan jadwal, serta dilakukan atas keputusan dokter.

```visual
{"id": "cocok_zat", "jenis": "banding", "judul": "Zat yang cocok dan tidak", "baris": ["Ciri"], "panel": [{"judul": "Cocok", "nilai": ["waktu paruh pendek-sedang, dosis wajar"], "nada": "good"}, {"judul": "Kurang cocok", "nilai": ["paruh sangat panjang atau dosis sangat besar"], "nada": "warn"}, {"judul": "Berisiko", "nilai": ["jendela terapi sempit, perlu titrasi cepat"], "nada": "bad"}]}
```

Ketika merancang sediaan lambat, formulator menentukan dahulu berapa jumlah zat yang harus segera tersedia sebagai dosis muat dan berapa yang dilepas bertahap sebagai dosis pemeliharaan. Sediaan yang hanya melepas lambat bisa terlambat mencapai kadar efektif. Karena itu ada produk dua lapis: satu lapis lepas segera dan lapis lain lepas lambat. Pembagian ini menjelaskan mengapa sediaan tersebut tidak boleh dibelah sembarangan.

Makanan dapat mengubah waktu tinggal sediaan di lambung dan pelepasannya. Sebagian produk dianjurkan diminum setelah makan, yang lain sebelum makan, sesuai data pabrik. Perbedaan pH dan motilitas saluran cerna antar orang juga menambah variasi. Pasien dengan transit usus cepat atau sebagian usus yang sudah diangkat dapat menyerap lebih sedikit dari yang diharapkan.

Cara membaca kurva kadar membantu membedakan tujuan. Sediaan segera memberi puncak tinggi tak lama setelah diminum lalu turun sampai dosis berikutnya, sehingga ada saat kadar terlalu tinggi dan saat terlalu rendah. Sediaan lambat memberi kenaikan yang lebih pelan dan dataran yang panjang. Dataran itu berguna untuk penyakit yang butuh pengendalian sepanjang hari, misalnya tekanan darah atau nyeri kronis yang stabil, dan kurang berguna untuk keluhan yang datang tiba-tiba. Pada beberapa obat, kadar puncak justru dibutuhkan untuk efek, sehingga meratakannya tidak menguntungkan.

Lepas tunda berbeda dari lepas lambat. Yang ditunda adalah kapan pelepasan dimulai, lalu setelah mulai, zat dapat keluar cepat. Sebaliknya, yang lambat mulai lebih awal tetapi mengalir pelan. Sebuah produk dapat menggabungkan keduanya, misalnya menunda sampai usus besar lalu melepas bertahap. Membaca singkatan pada nama produk tidak cukup, karena penamaan antar pabrik tidak seragam, sehingga lembar informasi produk diperiksa.

## Matriks

Pada sistem **matriks**, zat tersebar di dalam bahan pembawa. **Matriks hidrofilik** memakai polimer seperti hipromelosa yang menyerap air dan membentuk lapisan gel; zat keluar dengan berdifusi lewat gel dan dengan erosi gel. **Matriks hidrofobik** memakai polimer tak larut atau lilin; zat keluar lewat pori.

```visual
{"id": "matriks_banding", "jenis": "banding", "judul": "Matriks hidrofilik dan hidrofobik", "baris": ["Perilaku", "Contoh"], "panel": [{"judul": "Hidrofilik", "nilai": ["mengembang jadi gel", "HPMC"], "nada": "good"}, {"judul": "Hidrofobik", "nilai": ["berpori, erosi lambat", "etilselulosa, lilin"], "nada": "info"}]}
```

Pada matriks, laju lepas sering menurun seiring waktu, karena zat yang tersisa berada makin dalam sehingga jalur keluarnya makin panjang. Pendekatan Higuchi menggambarkan jumlah terlepas yang sebanding dengan akar waktu pada bagian awal.

```visual
{"id": "higuchi", "jenis": "kalkulator", "judul": "Lepas matriks (sebanding akar waktu)", "input": [{"k": "k", "l": "Persen pada 1 jam", "v": 20, "u": "%"}, {"k": "t", "l": "Waktu", "v": 4, "u": "jam"}], "langkah": [], "hasil": {"l": "Terlepas", "f": "k*sqrt(t)", "u": "%", "catatan": "Pendekatan untuk matriks tak larut, sebagian awal saja."}, "contoh": [{"nama": "t 9", "nilai": {"t": 9}}]}
```

Sebagian rangka matriks tak larut dapat keluar utuh di tinja setelah zatnya lepas. Pasien perlu diberi tahu agar tidak cemas.

Matriks dibuat dengan cara yang relatif sederhana, sering melalui kempa langsung atau granulasi, dengan jumlah dan tingkat kekentalan polimer sebagai pengendali utama. Polimer berkekentalan tinggi membentuk gel yang lebih kuat sehingga pelepasan melambat. Zat yang sangat larut air cenderung keluar lebih cepat, sedangkan zat sukar larut bergantung pada erosi gel. Kadar polimer yang terlalu rendah membuat tablet pecah sebelum gel terbentuk, sehingga sebagian dosis lepas cepat.

Perubahan kekerasan tablet, ukuran partikel, atau pemasok polimer dapat menggeser profil. Karena itu setiap perubahan diuji disolusi pada beberapa titik waktu, bukan satu titik saja. Spesifikasi lazimnya membatasi jumlah yang lepas pada waktu awal agar tidak terjadi lonjakan, dan menuntut pelepasan cukup pada waktu akhir.

```visual
{"id": "uji_profil", "jenis": "alur", "judul": "Menguji profil pelepasan", "langkah": [{"t": "Tetapkan waktu contoh", "d": "awal, tengah, akhir"}, {"t": "Uji disolusi", "d": "media sesuai metode"}, {"t": "Cek titik awal", "d": "tak ada lepas mendadak"}, {"t": "Cek titik akhir", "d": "lepas hampir lengkap"}, {"t": "Bandingkan spesifikasi", "d": "lulus atau selidiki"}]}
```

Contoh berpikir dengan model akar waktu: bila matriks melepas dua puluh persen pada satu jam, maka pada empat jam diperkirakan empat puluh persen, dan pada sembilan jam enam puluh persen. Empat kali waktu hanya menghasilkan dua kali jumlah. Model ini tidak berlaku sampai habis, sehingga hasil di atas sekitar enam puluh persen tidak boleh dipercaya tanpa data. Bila data percobaan lebih cocok dengan garis lurus terhadap waktu, laju mendekati orde nol.

## Reservoir dan osmotik

Pada sistem **reservoir**, inti berisi zat dibungkus membran polimer yang mengatur laju keluar. Selama inti masih jenuh, laju relatif tetap.

```visual
{"id": "sistem_vis", "jenis": "skema", "judul": "Sistem pengatur pelepasan", "panel": [{"judul": "Matriks", "svg": "<svg viewBox=\"0 0 360 184\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Matriks: zat tersebar dalam polimer.\"><ellipse cx=\"180\" cy=\"80\" rx=\"120\" ry=\"120\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Partikel zat.\"><ellipse cx=\"150\" cy=\"60\" rx=\"10\" ry=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Partikel zat.\"><ellipse cx=\"200\" cy=\"55\" rx=\"10\" ry=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Partikel zat.\"><ellipse cx=\"170\" cy=\"95\" rx=\"10\" ry=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Partikel zat.\"><ellipse cx=\"210\" cy=\"100\" rx=\"10\" ry=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Partikel zat.\"><ellipse cx=\"150\" cy=\"105\" rx=\"10\" ry=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Partikel zat.\"><ellipse cx=\"185\" cy=\"75\" rx=\"10\" ry=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"170.0\" font-size=\"13\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">matriks</text></svg>", "tab": "Matriks", "nada": "info", "butir": ["Zat tersebar"]}, {"judul": "Reservoir", "svg": "<svg viewBox=\"0 0 360 184\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Membran pengatur laju.\"><ellipse cx=\"180\" cy=\"80\" rx=\"120\" ry=\"120\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Inti berisi zat.\"><ellipse cx=\"180\" cy=\"80\" rx=\"80\" ry=\"80\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"170.0\" font-size=\"13\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">reservoir</text></svg>", "tab": "Reservoir", "nada": "good", "butir": ["Membran"]}, {"judul": "Osmotik", "svg": "<svg viewBox=\"0 0 360 184\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Membran semipermeabel: air masuk.\"><ellipse cx=\"180\" cy=\"80\" rx=\"120\" ry=\"120\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Inti osmotik.\"><ellipse cx=\"180\" cy=\"80\" rx=\"80\" ry=\"80\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Lubang keluar kecil.\"><rect x=\"236\" y=\"75\" width=\"14\" height=\"10\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"170.0\" font-size=\"13\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pompa osmotik</text></svg>", "tab": "Osmotik", "nada": "warn", "butir": ["Dorongan air"]}]}
```

**Sistem osmotik** memakai membran semipermeabel: air masuk, menaikkan tekanan, lalu mendorong zat keluar lewat lubang kecil. Lajunya relatif kurang dipengaruhi pH dan gerak saluran cerna.

```visual
{"id": "orde_nol", "jenis": "kalkulator", "judul": "Lepas orde nol", "input": [{"k": "k", "l": "Laju lepas", "v": 8, "u": "mg/jam"}, {"k": "t", "l": "Waktu", "v": 6, "u": "jam"}], "langkah": [], "hasil": {"l": "Terlepas", "f": "k*t", "u": "mg", "catatan": "Laju tetap selama cadangan masih jenuh."}, "contoh": [{"nama": "t 10", "nilai": {"t": 10}}]}
```

Pelepasan dengan laju tetap disebut **orde nol**. Bila membran pecah atau sediaan digerus, seluruh isi keluar sekaligus, disebut **dose dumping**.

```visual
{"id": "alat_tunda", "jenis": "pohon", "judul": "Algoritma: memilih sistem", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Perlu lepas di lokasi tertentu?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Lepas tunda (salut enterik atau kolon)", "alasan": "Pelepasan ditentukan tempat.", "nada": "info"}, "c": {"tanya": "Perlu laju hampir tetap?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Osmotik atau reservoir", "alasan": "Laju kurang bergantung pH.", "nada": "good"}, "e": {"hasil": "Matriks", "alasan": "Paling sederhana dan murah.", "nada": "info"}}}
```

```visual
{"id": "dumping", "jenis": "banding", "judul": "Pelepasan mendadak", "baris": ["Pemicu", "Akibat"], "panel": [{"judul": "Digerus", "nilai": ["salut atau matriks rusak", "seluruh dosis keluar"], "nada": "bad"}, {"judul": "Alkohol pada produk tertentu", "nilai": ["polimer larut", "dosis lepas cepat"], "nada": "bad"}, {"judul": "Utuh", "nilai": ["sesuai rancangan", "kadar stabil"], "nada": "good"}]}
```

Sistem osmotik memerlukan lubang keluar yang ukurannya tepat; lubang biasanya dibuat dengan laser. Lubang terlalu besar menyebabkan zat berdifusi lebih cepat, sedangkan terlalu kecil menaikkan tekanan dan berisiko memecahkan membran. Sisa membran dan inti yang tidak larut dapat keluar bersama tinja, dan pasien perlu diberi tahu. Pada penyempitan saluran cerna yang berat, rangka yang tidak hancur berisiko tertahan, sehingga riwayat ini ditanyakan.

Sistem reservoir rentan terhadap kerusakan membran, sebab seluruh cadangan zat berada di inti. Penggerusan, pemotongan, atau cacat produksi pada membran dapat melepaskan dosis berhari-hari dalam beberapa menit.

Membandingkan ketiga sistem, matriks paling murah dan paling mudah diproduksi, tetapi lajunya cenderung menurun. Reservoir memberi laju lebih tetap, namun satu kerusakan membran dapat fatal. Osmotik paling tahan terhadap pengaruh pH dan makanan, tetapi lebih rumit dan mahal. Pilihan akhir ditentukan sifat zat, dosis, sasaran profil, dan kemampuan pabrik.

Penyalahgunaan juga dipikirkan pada obat yang berpotensi disalahgunakan. Sediaan yang dirancang agar sukar digerus atau membentuk gel kental bila dicampur cairan mengurangi penyuntikan atau penghirupan, walau tidak menghilangkan risiko minum berlebihan.

## Transdermal

**Tempelan transdermal** menghantarkan zat lewat kulit ke peredaran darah. Keuntungannya melewati lintas pertama hati, kadar stabil, dan pemakaian jarang. Syarat zatnya: dosis kecil dan poten, ukuran molekul kecil, dan cukup lipofil untuk menembus lapisan tanduk.

```visual
{"id": "td_lapis", "jenis": "banding", "judul": "Lapisan tempelan transdermal", "baris": ["Fungsi"], "panel": [{"judul": "Lapisan penutup", "nilai": ["menahan zat keluar"], "nada": "info"}, {"judul": "Wadah obat", "nilai": ["menyimpan zat"], "nada": "good"}, {"judul": "Membran", "nilai": ["mengatur laju"], "nada": "warn"}, {"judul": "Perekat", "nilai": ["menempel kulit"], "nada": "info"}]}
```

Tempelan dapat bertipe reservoir dengan membran, atau matriks dengan zat di dalam perekat. Ditempel pada kulit bersih, kering, utuh, dan lokasinya dirotasi. **Panas** meningkatkan aliran darah dan penyerapan, sehingga bantal pemanas, mandi panas, dan demam dapat menaikkan kadar. Kulit yang rusak juga menyerap lebih banyak.

```visual
{"id": "patch_dosis", "jenis": "kalkulator", "judul": "Dosis tempelan", "input": [{"k": "l", "l": "Laju lepas", "v": 25, "u": "µg/jam"}, {"k": "j", "l": "Lama pakai", "v": 72, "u": "jam"}], "langkah": [], "hasil": {"l": "Total", "f": "l*j/1000", "u": "mg", "catatan": "Sisa zat dalam tempelan bekas tetap berbahaya."}, "contoh": [{"nama": "laju 50", "nilai": {"l": 50}}]}
```

Tempelan bekas masih menyimpan zat. Lipat sisi lengket ke dalam dan buang aman, jauh dari anak dan hewan. Tempelan jenis tertentu tidak boleh dipotong.

```visual
{"id": "td_pilih", "jenis": "pohon", "judul": "Algoritma: keluhan pada tempelan", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Ada efek berlebih?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Lepas tempelan, cari pertolongan", "alasan": "Panas dan kulit rusak menaikkan serapan.", "nada": "bad"}, "c": {"tanya": "Tempelan terlepas?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Ganti sesuai petunjuk produk", "alasan": "Jangan menempel dua sekaligus.", "nada": "warn"}, "e": {"hasil": "Lanjutkan, rotasi lokasi", "alasan": "Cegah iritasi kulit.", "nada": "good"}}}
```

Laju penetrasi lewat kulit sebanding dengan selisih konsentrasi, sehingga luas tempelan dan kadar zat menentukan dosis. Kulit dari lokasi berbeda mempunyai ketebalan berbeda, sehingga petunjuk lokasi penempelan harus diikuti. Kadar obat naik perlahan setelah ditempel, sehingga pasien yang nyeri hebat tidak segera merasa lega; setelah dilepas, simpanan obat di kulit tetap dilepaskan beberapa jam ke darah.

Kegagalan tempelan sering karena kulit berminyak atau berbulu, keringat, atau penempelan ulang pada titik yang sama. Alergi perekat tampak sebagai ruam yang mengikuti bentuk tempelan. Anak yang menemukan tempelan bekas dan menempelkannya di kulit dapat keracunan berat, sehingga pembuangan yang aman bukan sekadar kerapian.

## Nanopartikel dan liposom

**Liposom** adalah gelembung dengan lapisan ganda fosfolipid yang mengelilingi inti air. Zat larut air ditampung di inti, zat larut lemak di dalam lapisan.

```visual
{"id": "lipo_vis", "jenis": "skema", "judul": "Struktur liposom", "panel": [{"judul": "Liposom", "svg": "<svg viewBox=\"0 0 360 192\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Lapisan luar fosfolipid: bagian suka air.\"><ellipse cx=\"180\" cy=\"90\" rx=\"140\" ry=\"140\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Ekor lipofilik: menampung zat larut lemak.\"><ellipse cx=\"180\" cy=\"90\" rx=\"100\" ry=\"100\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Inti air: menampung zat larut air.\"><ellipse cx=\"180\" cy=\"90\" rx=\"60\" ry=\"60\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"180.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk lapisan</text></svg>", "tab": "Struktur", "nada": "info", "butir": ["Dua sifat zat"]}, {"judul": "Membran", "svg": "<svg viewBox=\"0 0 360 192\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Lapisan luar fosfolipid: bagian suka air.\"><ellipse cx=\"180\" cy=\"90\" rx=\"140\" ry=\"140\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Ekor lipofilik: menampung zat larut lemak.\"><ellipse cx=\"180\" cy=\"90\" rx=\"100\" ry=\"100\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Inti air: menampung zat larut air.\"><ellipse cx=\"180\" cy=\"90\" rx=\"60\" ry=\"60\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"180.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk lapisan</text></svg>", "tab": "Lapisan", "nada": "good", "butir": ["Ganda fosfolipid"]}]}
```

**Nanopartikel** polimer atau lipid berukuran nanometer membawa zat, melindungi dari penguraian, dan mengatur pelepasan. Misel surfaktan melarutkan zat lipofil. Sebagian produk liposomal dirancang mengubah distribusi zat sehingga toksisitas tertentu berkurang.

```visual
{"id": "nano", "jenis": "banding", "judul": "Sistem berukuran nano", "baris": ["Bahan", "Manfaat"], "panel": [{"judul": "Liposom", "nilai": ["fosfolipid", "bawa zat air dan lemak"], "nada": "info"}, {"judul": "Nanopartikel polimer", "nilai": ["polimer", "lepas terkendali"], "nada": "good"}, {"judul": "Misel", "nilai": ["surfaktan", "larutkan zat lipofilik"], "nada": "info"}]}
```

Mutu yang diperiksa meliputi ukuran dan sebarannya, muatan permukaan, **efisiensi penjerapan**, kebocoran, sterilitas, dan stabilitas fisik. Sediaan liposomal tidak boleh dianggap setara dengan bentuk biasa dan dosisnya tidak dapat dipertukarkan.

```visual
{"id": "jebak", "jenis": "kalkulator", "judul": "Efisiensi penjerapan", "input": [{"k": "t", "l": "Zat total", "v": 100, "u": "mg"}, {"k": "b", "l": "Zat bebas", "v": 30, "u": "mg"}], "langkah": [], "hasil": {"l": "Terjerap", "f": "(t-b)*100/t", "u": "%", "catatan": "Zat bebas dipisahkan sebelum dihitung."}, "contoh": [{"nama": "bebas 10", "nilai": {"b": 10}}]}
```

Sistem nano dirancang untuk mengubah perjalanan obat di tubuh, sehingga perilaku sediaan tidak hanya ditentukan oleh zatnya tetapi oleh pembawanya. Ukuran partikel memengaruhi apakah pembawa cepat disingkirkan oleh sel pemakan, menembus jaringan tertentu, atau bertahan lama di darah. Lapisan polietilen glikol pada permukaan memperpanjang waktu edar. Itulah sebabnya dua produk dengan zat yang sama dalam pembawa berbeda dapat memerlukan dosis dan cara pemberian yang berbeda.

Sediaan nano banyak yang diberikan suntikan, sehingga persyaratan sterilitas dan bebas pirogen berlaku, sementara proses sterilisasi panas dapat merusak lapisan lipid. Penyimpanan sering pada suhu dingin tanpa dibekukan, dan pengocokan yang keras dapat memecah struktur. Instruksi pengenceran dan pemberian mengikuti label produk.

## Konseling sediaan khusus

Konseling berfokus pada cara pakai yang mempertahankan rancangan sediaan. Tanyakan apa yang pasien lakukan, jelaskan alasannya dengan bahasa sederhana, minta pasien mengulang, dan pantau.

```visual
{"id": "konsel", "jenis": "tahap", "judul": "Konseling sediaan khusus", "tahap": [{"label": "1", "judul": "Tanya cara pakai", "nada": "info", "butir": ["apakah digerus"]}, {"label": "2", "judul": "Jelaskan alasan", "nada": "info", "butir": ["kenapa utuh"]}, {"label": "3", "judul": "Minta ulangi", "nada": "good", "butir": ["cek paham"]}, {"label": "4", "judul": "Pantau", "nada": "warn", "butir": ["efek dan keluhan"]}]}
```

Sebagian besar sediaan lepas lambat ditelan utuh, tidak digerus, tidak dikunyah. Alkohol dapat mempercepat pelepasan pada produk tertentu. Bila pasien lupa minum, ikuti petunjuk produk dan jangan menggandakan dosis tanpa arahan. Pasien sulit menelan atau memakai sonde perlu sediaan alternatif yang aman.

```visual
{"id": "pasangan", "jenis": "pasangan", "judul": "Pasangkan sistem dan ciri", "pasangan": [{"a": "Matriks hidrofilik", "b": "membentuk gel"}, {"a": "Pompa osmotik", "b": "lubang laser"}, {"a": "Liposom", "b": "bilayer fosfolipid"}, {"a": "Salut enterik", "b": "lepas tunda"}, {"a": "Tempelan", "b": "melewati kulit"}]}
```

> [!klinis] Kembali ke dua pasien
> Keduanya menerima dosis lebih cepat daripada rancangan: menggerus merusak matriks, panas menaikkan penyerapan transdermal. Hentikan pemicunya, lepas tempelan, dan cari pertolongan segera bila napas lambat atau sangat mengantuk.

> [!warning] Jangan gerus
> Menggerus sediaan lepas lambat opioid dapat mengancam nyawa.

> [!tip] Orde nol
> Laju tetap: jumlah lepas sebanding lama.

Konseling tidak hanya untuk pasien baru. Setiap kali resep berganti dari sediaan segera ke lambat atau sebaliknya, jadwal dan jumlah tablet berubah, dan kebiasaan lama dapat menyebabkan salah minum. Tulis rencana jadwal yang jelas dan tanyakan apakah pasien masih menyimpan obat lama di rumah. Alat bantu seperti kotak obat mingguan membantu, asalkan tablet yang peka lembap tetap dalam kemasan asli.

Pada pasien yang menerima obat lewat pipa, apoteker memeriksa daftar obat dan menandai mana yang tidak dapat diberikan lewat pipa. Kesalahan yang sering adalah menghancurkan tablet lambat karena pipa terlihat sebagai satu-satunya jalan, padahal ada sediaan cair atau rute lain.

Salah satu cara mengenali kesalahan adalah bertanya tentang pola gejala. Pasien yang nyeri hebat beberapa jam sebelum dosis berikutnya mungkin memerlukan penyesuaian jadwal, sedangkan pasien yang sangat mengantuk beberapa jam setelah minum mungkin menggerus tablet, meminum alkohol, atau minum dua jenis sediaan sekaligus. Daftar obat lengkap, termasuk obat bebas dan jamu, diperiksa karena interaksi mengubah penyerapan dan metabolisme.

Sediaan khusus lain yang juga memerlukan penjelasan antara lain implan yang dipasang di bawah kulit, mikrosfer suntik yang melepaskan zat selama berminggu-minggu, dan sistem di dalam rahim. Prinsipnya sama: bentuk menentukan jadwal dan tindakan bila timbul keluhan, dan tidak ada yang boleh diubah tanpa mengetahui rancangannya.

Peneliti dan industri juga terus mengembangkan penghantaran yang lebih terarah, misalnya pembawa yang memiliki molekul pengenal pada permukaannya agar menempel pada sel tertentu, atau pembawa yang melepaskan isi ketika menemui pH, enzim, atau suhu khas jaringan sasaran. Gagasan ini menjanjikan, tetapi setiap sistem baru tetap harus membuktikan keamanan, mutu yang dapat diulang antar bets, dan manfaat klinis dibandingkan sediaan yang sudah ada. Bagi mahasiswa, yang penting adalah memahami prinsip di baliknya: apa yang dibawa, bagaimana pembawa bertahan di perjalanan, kapan isinya keluar, dan apa risikonya bila sesuatu tidak berjalan sesuai rencana. Pertanyaan itu juga membantu ketika menjelaskan kepada pasien mengapa sebuah produk harganya lebih tinggi dan cara pemberiannya berbeda, serta mengapa produk tersebut tidak dapat diganti begitu saja dengan versi biasa tanpa pertimbangan dokter dan apoteker yang merawatnya.

## Sudut Dokter

Sediaan lambat membantu kepatuhan tetapi tidak cocok untuk menitrasi nyeri akut, karena mulai bekerja lambat dan sulit dikurangi cepat. Tulis jelas bentuk sediaan pada resep, sebab nama zat sama dapat tersedia dalam bentuk segera dan lambat dengan jadwal berbeda. Perhatikan pasien lansia, gangguan ginjal, dan orang yang memakai pipa sonde. Untuk opioid tempelan, pahami bahwa kadar turun pelan setelah dilepas.

Untuk pasien, tujuan akhirnya sederhana: obat tersedia dalam jumlah yang tepat pada waktu yang tepat tanpa risiko lonjakan. Dokter yang meresepkan, apoteker yang menyerahkan, dan keluarga yang membantu minum berbagi tanggung jawab itu. Catat di rekam obat apakah pasien memakai sediaan khusus, agar petugas lain yang merawat tidak mengubah bentuknya tanpa sadar.

Kebiasaan bertanya sebelum mengubah bentuk obat adalah perlindungan paling murah yang tersedia bagi setiap pasien.

## Sudut Apoteker

Apoteker memeriksa resep yang meminta penggerusan, menandai sediaan yang tidak boleh diubah, menawarkan alternatif kepada dokter, mengedukasi pembuangan tempelan, dan melaporkan kejadian tak diinginkan. Di industri, apoteker merancang profil disolusi beberapa titik waktu, memantau tebal membran dan ukuran partikel, serta menilai ketahanan terhadap penyalahgunaan bila relevan.

Ringkasan konseling yang dapat dipakai: ini obat yang lepas pelan, telan utuh dengan air, jangan digerus atau dikunyah, minum pada jam yang sama, jangan menambah dosis sendiri, dan hubungi apotek bila terlewat. Untuk tempelan: tempel di kulit bersih dan kering, jangan panaskan, ganti sesuai jadwal, buang yang lama dengan dilipat, dan segera minta bantuan bila sangat mengantuk atau sesak. Pesan yang pendek lebih mudah diingat daripada penjelasan panjang, dan lembar tertulis membantu keluarga.

## Pola kasus high-yield {highyield}

- Lepas tunda: enterik atau kolon.
- Matriks hidrofilik: gel.
- Osmotik: laju tetap, lubang kecil.
- Tempelan: lewati hati, panas menaikkan serapan.
- Liposom: air di inti, lemak di lapisan.
- Digerus: dose dumping.
- Rangka matriks di tinja: wajar pada produk tertentu.

## Flashcard {kartu}

- [lepas lambat dan tunda] Apa arti lepas tunda pada sediaan? :: Keluar setelah tempat tertentu
- [lepas lambat dan tunda] Sebutkan keuntungan sediaan lepas lambat! :: Frekuensi minum berkurang
- [lepas lambat dan tunda] Sebutkan contoh sediaan lepas tunda! :: Salut enterik
- [lepas lambat dan tunda] Apa kerugian utama sediaan lepas lambat? :: Sukar dihentikan cepat
- [lepas lambat dan tunda] Zat apa tak perlu dibuat lepas lambat? :: Waktu paruh sangat panjang
- [matriks] Polimer apa membentuk gel pada matriks? :: Hipromelosa
- [matriks] Bagaimana zat keluar dari matriks hidrofobik? :: Lewat pori
- [matriks] Model apa mengaitkan lepas dengan akar waktu? :: Higuchi
- [matriks] Mengapa laju matriks sering menurun lama-lama? :: Jalur keluar makin panjang
- [matriks] Apa yang kadang keluar utuh di tinja? :: Rangka matriks
- [reservoir dan osmotik] Apa yang mengatur laju pada reservoir? :: Membran polimer
- [reservoir dan osmotik] Apa yang mendorong zat pada sistem osmotik? :: Air yang masuk
- [reservoir dan osmotik] Apa arti pelepasan orde nol itu? :: Laju tetap
- [reservoir dan osmotik] Apa istilah seluruh dosis lepas sekaligus? :: Dose dumping
- [reservoir dan osmotik] Lewat mana zat keluar pada osmotik? :: Lubang kecil
- [transdermal] Apa keuntungan rute transdermal terhadap hati? :: Lewati lintas pertama
- [transdermal] Apa syarat zat untuk tempelan kulit? :: Kecil, poten, lipofil
- [transdermal] Apa efek panas pada tempelan obat? :: Serapan meningkat
- [transdermal] Bagaimana membuang tempelan bekas yang benar? :: Lipat sisi lengket
- [transdermal] Mengapa lokasi tempelan perlu dirotasi? :: Cegah iritasi kulit
- [nanopartikel dan liposom] Apa bahan pembentuk dinding liposom? :: Fosfolipid
- [nanopartikel dan liposom] Di mana zat larut air dalam liposom? :: Inti air
- [nanopartikel dan liposom] Di mana zat larut lemak dalam liposom? :: Lapisan ganda
- [nanopartikel dan liposom] Apa arti efisiensi penjerapan pada liposom? :: Bagian zat terjerap
- [nanopartikel dan liposom] Bisakah dosis liposomal disamakan produk biasa? :: Tidak dapat dipertukarkan
- [konseling sediaan khusus] Bolehkah tablet lepas lambat digerus? :: Umumnya tidak boleh
- [konseling sediaan khusus] Apa risiko alkohol pada produk tertentu? :: Pelepasan dipercepat
- [konseling sediaan khusus] Apa yang dilakukan bila pasien lupa minum? :: Ikuti petunjuk produk
- [konseling sediaan khusus] Apa solusi pasien sonde yang butuh obat? :: Sediaan alternatif aman
- [konseling sediaan khusus] Sebutkan cara menilai pasien sudah paham! :: Minta pasien mengulang
- [lepas lambat dan tunda] Apa yang diratakan sediaan lepas lambat? :: Puncak dan lembah kadar
- [matriks] Sebutkan dua cara zat keluar gel! :: Difusi dan erosi
- [reservoir dan osmotik] Apa syarat membran sistem osmotik itu? :: Semipermeabel
- [transdermal] Apa lapisan paling luar tempelan itu? :: Lapisan penutup
- [nanopartikel dan liposom] Apa fungsi misel bagi zat lipofil? :: Melarutkan zat
- [konseling sediaan khusus] Kapan minta pertolongan segera pada opioid? :: Napas lambat, sangat mengantuk
- [lepas lambat dan tunda] Siapa memutuskan konversi ke lepas lambat? :: Dokter
- [matriks] Apa bahan matriks hidrofobik contohnya? :: Etilselulosa atau lilin
- [transdermal] Bisakah semua tempelan dipotong dua? :: Tidak semuanya
- [nanopartikel dan liposom] Sebutkan mutu nanopartikel yang diperiksa! :: Ukuran dan penjerapan
