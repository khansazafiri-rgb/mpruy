<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menyebutkan jalur utama penguraian obat dan pemicunya.
- Menghitung sisa kadar, waktu paruh, dan t90 untuk orde nol dan satu.
- Menjelaskan pengaruh suhu memakai Arrhenius dan Q10.
- Merangkum uji stabilitas dan peran penstabil.
- Menetapkan batas pakai dan penyimpanan yang tepat.

## Kasus pembuka

Seorang ibu menyimpan sirup antibiotik yang sudah dilarutkan di rak dapur dekat kompor. Tiga minggu kemudian warnanya menguning dan baunya berubah, sedangkan demam anaknya kambuh. Ia bertanya apakah sirup itu masih boleh diberikan karena botolnya masih setengah. Sifat apa yang menentukan jawabannya, dan apa yang seharusnya sudah disampaikan saat obat diserahkan?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Isi bab", "akar": {"t": "Obat yang bertahan", "d": "mutu sampai dosis terakhir", "anak": [{"t": "Mengapa rusak", "d": "jalur kimia", "anak": [{"t": "Hidrolisis"}, {"t": "Oksidasi"}, {"t": "Cahaya"}]}, {"t": "Seberapa cepat", "d": "kinetika", "anak": [{"t": "Orde"}, {"t": "Waktu paruh"}, {"t": "Arrhenius"}]}, {"t": "Menjaganya", "d": "praktik", "anak": [{"t": "Penstabil"}, {"t": "Uji"}, {"t": "BUD"}]}]}}
```

Obat adalah senyawa kimia yang dapat berubah. **Stabilitas** berarti kemampuan suatu sediaan mempertahankan sifat dan mutunya dalam batas yang ditetapkan, selama masa simpan dan pemakaian, pada kondisi yang dianjurkan. Ketidakstabilan bisa mengurangi khasiat, menimbulkan hasil urai berbahaya, mengubah rupa sehingga pasien ragu, atau membiarkan mikroba tumbuh.

```visual
{"id": "jenis", "jenis": "banding", "judul": "Jenis stabilitas", "baris": ["Yang dijaga", "Contoh gagal"], "panel": [{"judul": "Kimia", "nilai": ["kadar dan kemurnian", "hidrolisis"], "nada": "warn"}, {"judul": "Fisika", "nilai": ["rupa dan keseragaman", "emulsi pecah"], "nada": "info"}, {"judul": "Mikrobiologi", "nilai": ["bebas cemaran", "jamur di sirup"], "nada": "bad"}, {"judul": "Terapeutik", "nilai": ["efek tidak berubah", "potensi turun"], "nada": "good"}]}
```

Lima pertanyaan memandu pembahasan: lewat jalur apa zat rusak, seberapa cepat, bagaimana suhu mengubah kecepatannya, bagaimana menahannya, dan sampai kapan sediaan masih boleh dipakai.

Stabilitas dinilai terhadap batas yang ditetapkan, bukan terhadap kesempurnaan. Banyak spesifikasi mensyaratkan kadar zat aktif berada dalam rentang tertentu di sekitar angka pada label sepanjang masa simpan, dan hasil urai tidak melewati batas keamanannya. Satu sediaan bisa masih memenuhi kadar tetapi gagal karena satu hasil urai yang berbahaya melebihi ambang, atau karena rupanya berubah sehingga tidak layak diterima pasien. Karena itu penilaian selalu melihat beberapa parameter sekaligus.

Faktor yang memengaruhi kestabilan dapat dibagi dua. Dari dalam: struktur kimia zat, bentuk padatnya, pH, pelarut, dan eksipien. Dari luar: suhu, kelembapan, cahaya, oksigen, dan cara penanganan. Perancang sediaan mengatur yang dari dalam, sedangkan yang dari luar dikendalikan lewat kemasan, label, dan edukasi.

## Jalur degradasi

**Hidrolisis** adalah pemutusan ikatan oleh air. Ester dan amida, termasuk cincin beta-laktam pada penisilin, rawan mengalaminya. Ion hidrogen dan hidroksida dapat mempercepatnya, sehingga pH berpengaruh besar.

**Oksidasi** adalah hilangnya elektron, sering dipicu oksigen, cahaya, dan ion logam runutan seperti besi dan tembaga. Gugus fenol, katekol, dan lemak tak jenuh mudah teroksidasi. Warna yang menjadi merah atau cokelat sering menjadi tandanya.

**Fotolisis** terjadi ketika energi cahaya, terutama ultraviolet, memutus ikatan atau memulai reaksi berantai. **Rasemisasi** mengubah susunan ruang molekul optis aktif sehingga aktivitasnya dapat berubah. Ada pula reaksi dengan eksipien, misalnya reaksi Maillard antara amina dan gula pereduksi.

```visual
{"id": "urai", "jenis": "skema", "judul": "Alur penguraian", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 226\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Bahan yang diinginkan.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">zat utuh</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Kendalikan pemicunya untuk memperlambat.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pemicu: air, oksigen, cahaya, panas</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Senyawa baru yang harus dipantau.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">hasil urai</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Inilah yang dirasakan pasien.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">akibat: kadar turun atau racun</text></g><text x=\"180\" y=\"214.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap tahap</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap tahap"]}, {"judul": "Pemicu", "svg": "<svg viewBox=\"0 0 360 226\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Bahan yang diinginkan.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">zat utuh</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Kendalikan pemicunya untuk memperlambat.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pemicu: air, oksigen, cahaya, panas</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Senyawa baru yang harus dipantau.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">hasil urai</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Inilah yang dirasakan pasien.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">akibat: kadar turun atau racun</text></g><text x=\"180\" y=\"214.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pemicu: air, oksigen, cahaya, panas</text></svg>", "tab": "Pemicu", "nada": "good", "butir": ["Bisa dikendalikan"]}]}
```

```visual
{"id": "jalur", "jenis": "pasangan", "judul": "Pasangkan jalur dan contoh zat", "pasangan": [{"a": "Hidrolisis", "b": "ester dan amida dalam air"}, {"a": "Oksidasi", "b": "fenol dan katekol"}, {"a": "Fotolisis", "b": "zat peka cahaya"}, {"a": "Rasemisasi", "b": "berubahnya bentuk optis"}, {"a": "Maillard", "b": "amina dengan gula pereduksi"}]}
```

Sediaan juga dapat tidak stabil secara fisik tanpa reaksi kimia: kristal tumbuh, emulsi memisah, suspensi mengendap keras, tablet mengeras atau rapuh, dan kemasan kehilangan kemampuan melindungi. Cemaran mikroba menambah masalah pada sediaan berair.

Pemicu sering bekerja bersama. Cahaya dapat memulai oksidasi, lalu panas mempercepat rantai reaksinya. Ion logam yang hanya sedikit dari alat atau bahan baku sudah cukup menjadi katalis. Kelembapan membuat zat padat melarut sebagian di permukaannya sehingga hidrolisis yang lambat dalam keadaan kering berlangsung jauh lebih cepat. Itu sebabnya tablet yang tampak kering tetap bisa terurai bila disimpan terbuka di ruang lembap.

Pengenalan jalur dilakukan sejak preformulasi melalui degradasi paksa, lalu diikuti selama uji stabilitas. Gugus kimia memberi petunjuk awal: ester, amida, dan laktam mengarah ke hidrolisis; fenol, aldehida, dan ikatan rangkap terkonjugasi mengarah ke oksidasi; sistem aromatik yang menyerap ultraviolet mengarah ke fotolisis. Petunjuk itu tetap perlu dibuktikan dengan percobaan.

```visual
{"id": "lindung", "jenis": "skema", "judul": "Wadah dan cahaya", "panel": [{"judul": "Bening", "svg": "<svg viewBox=\"0 0 360 232\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Kaca bening meneruskan sinar ke isi.\"><rect x=\"150\" y=\"60\" width=\"60\" height=\"130\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tutup rapat menahan lembap dan oksigen.\"><rect x=\"165\" y=\"40\" width=\"30\" height=\"20\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Sumber cahaya: energi pemicu fotolisis.\"><ellipse cx=\"50\" cy=\"50\" rx=\"24\" ry=\"24\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"220.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk bagian botol</text></svg>", "tab": "Bening", "nada": "warn", "butir": ["Sinar masuk"]}, {"judul": "Gelap", "svg": "<svg viewBox=\"0 0 360 232\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Kaca gelap menahan sebagian besar sinar.\"><rect x=\"150\" y=\"60\" width=\"60\" height=\"130\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tutup rapat menahan lembap dan oksigen.\"><rect x=\"165\" y=\"40\" width=\"30\" height=\"20\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Sumber cahaya: energi pemicu fotolisis.\"><ellipse cx=\"50\" cy=\"50\" rx=\"24\" ry=\"24\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"220.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk bagian botol</text></svg>", "tab": "Gelap", "nada": "good", "butir": ["Sinar tertahan"]}]}
```

## Orde reaksi

Kecepatan penguraian diterjemahkan ke angka lewat **orde reaksi**. Pada **orde nol**, jumlah zat yang terurai tiap satuan waktu tetap, tidak bergantung pada sisa zat. Contoh yang mendekati adalah suspensi yang sebagian zatnya masih padat: bagian terlarut terurai, lalu segera diganti dari padatan sehingga laju tampak konstan.

```visual
{"id": "nol", "jenis": "kalkulator", "judul": "Sisa kadar orde nol", "input": [{"k": "c", "l": "Kadar awal", "v": 100, "u": "%"}, {"k": "k", "l": "Laju", "v": 0.5, "u": "% per bulan"}, {"k": "t", "l": "Waktu", "v": 12, "u": "bulan"}], "langkah": [], "hasil": {"l": "Sisa", "f": "c-k*t", "u": "%", "catatan": "Penurunan tetap tiap satuan waktu."}, "contoh": [{"nama": "24 bulan", "nilai": {"t": 24}}]}
```

Pada **orde satu**, laju sebanding dengan sisa zat. Grafik logaritma kadar terhadap waktu berupa garis lurus. Penguraian banyak obat dalam larutan mendekati pola ini. Bila air sebagai pereaksi ada dalam jumlah sangat besar, reaksi yang sebenarnya orde dua berperilaku seperti orde satu, disebut orde satu semu.

```visual
{"id": "satu", "jenis": "kalkulator", "judul": "Sisa kadar orde satu", "input": [{"k": "c", "l": "Kadar awal", "v": 100, "u": "%"}, {"k": "k", "l": "Tetapan laju", "v": 0.01, "u": "per bulan"}, {"k": "t", "l": "Waktu", "v": 12, "u": "bulan"}], "langkah": [], "hasil": {"l": "Sisa", "f": "c*pow(2.718281828,-k*t)", "u": "%", "catatan": "Penurunan sebanding sisa zat."}, "contoh": [{"nama": "24 bulan", "nilai": {"t": 24}}]}
```

```visual
{"id": "kurva_orde", "jenis": "kurva", "judul": "Orde nol dan orde satu", "kualitatif": true, "x": {"min": 0, "max": 24, "label": "Waktu"}, "y": {"min": 0, "max": 100, "label": "Kadar tersisa"}, "seri": [{"nama": "orde nol", "nada": "warn", "titik": [[0, 100], [6, 76], [12, 52], [18, 28], [24, 4]]}, {"nama": "orde satu", "nada": "info", "titik": [[0, 100], [6, 74], [12, 55], [18, 41], [24, 30]]}]}
```

Dua angka penting adalah **waktu paruh** (waktu sampai sisa setengah) dan **t90** (waktu sampai sisa 90 persen), yang sering dipakai sebagai patokan masa simpan. Untuk orde satu, waktu paruh sama dengan 0,693 dibagi tetapan laju dan tidak bergantung pada kadar awal. t90 sama dengan 0,105 dibagi tetapan laju. Untuk orde nol, t90 sama dengan sepersepuluh kadar awal dibagi laju.

```visual
{"id": "t12", "jenis": "kalkulator", "judul": "Waktu paruh orde satu", "input": [{"k": "k", "l": "Tetapan laju", "v": 0.05, "u": "per hari"}], "langkah": [], "hasil": {"l": "t½", "f": "0.693/k", "u": "hari", "catatan": "Tidak bergantung pada kadar awal."}, "contoh": [{"nama": "k = 0,1", "nilai": {"k": 0.1}}]}
```

```visual
{"id": "t90", "jenis": "kalkulator", "judul": "Umur simpan t90 orde satu", "input": [{"k": "k", "l": "Tetapan laju", "v": 0.005, "u": "per bulan"}], "langkah": [], "hasil": {"l": "t90", "f": "0.10536/k", "u": "bulan", "catatan": "Waktu sampai tersisa 90 persen."}, "contoh": [{"nama": "k = 0,01", "nilai": {"k": 0.01}}]}
```

Cara menentukan orde dari data: hitung penurunan per satuan waktu. Bila tetap, orde nol. Bila penurunan berupa persentase yang tetap dari sisa, orde satu. Cara yang lebih teliti adalah menggambar kadar dan logaritmanya, lalu memilih grafik yang paling lurus.

Contoh: larutan berkadar 100 persen turun menjadi 80 persen setelah 10 bulan dan 64 persen setelah 20 bulan. Tiap periode sisa dikalikan 0,8, jadi mengikuti orde satu.

Tetapan laju diperoleh dari kemiringan grafik. Untuk orde satu, grafik logaritma natural kadar terhadap waktu mempunyai kemiringan sebesar minus k. Bila memakai logaritma basis sepuluh, kemiringannya minus k dibagi 2,303. Satuan k untuk orde satu adalah satu per waktu, sedangkan untuk orde nol adalah kadar per waktu, sehingga satuan saja sudah memberi petunjuk orde yang dipakai.

Satu kekeliruan yang sering terjadi adalah menghitung t90 orde satu sebagai sepersepuluh waktu paruh. Padahal keduanya berbeda: t90 sekitar 0,152 kali waktu paruh. Contoh: waktu paruh 200 hari berarti t90 sekitar 30 hari, bukan 20 hari. Kekeliruan lain adalah memakai rumus orde satu untuk suspensi yang berperilaku orde nol. Selalu tentukan orde dahulu dari data, baru pilih rumusnya.

## Suhu dan Arrhenius

Panas menambah energi gerak molekul sehingga lebih banyak tumbukan yang melampaui **energi aktivasi**, yaitu energi minimum agar reaksi terjadi. Persamaan **Arrhenius** menyatakan tetapan laju bergantung secara eksponensial pada minus energi aktivasi dibagi hasil kali tetapan gas dan suhu mutlak. Grafik logaritma tetapan laju terhadap satu per suhu (kelvin) berupa garis lurus, kemiringannya memberi energi aktivasi.

```visual
{"id": "arr", "jenis": "banding", "judul": "Arrhenius dalam kalimat", "baris": ["Jika", "Maka"], "panel": [{"judul": "Suhu naik", "nilai": ["energi molekul bertambah", "laju naik"], "nada": "warn"}, {"judul": "Energi aktivasi besar", "nilai": ["hambatan reaksi tinggi", "lebih peka terhadap suhu"], "nada": "info"}, {"judul": "Katalis", "nilai": ["hambatan turun", "laju naik tanpa suhu"], "nada": "bad"}]}
```

Perkiraan cepat dipakai lewat **Q10**, yaitu faktor kenaikan laju untuk kenaikan suhu 10 derajat Celsius. Nilainya sering berkisar 2 sampai 4. Bila Q10 bernilai 3, pemanasan 20 derajat membuat laju sembilan kali lebih cepat.

```visual
{"id": "q10", "jenis": "kalkulator", "judul": "Perkiraan laju dengan Q10", "input": [{"k": "k", "l": "Laju pada suhu awal", "v": 1, "u": "satuan"}, {"k": "q", "l": "Q10", "v": 3, "u": ""}, {"k": "d", "l": "Kenaikan suhu", "v": 20, "u": "°C"}], "langkah": [], "hasil": {"l": "Laju baru", "f": "k*pow(q,d/10)", "u": "satuan", "catatan": "Perkiraan kasar; Q10 berbeda antarreaksi."}, "contoh": [{"nama": "Turun 20 °C", "nilai": {"d": -20}}]}
```

Kebalikannya, pendinginan memperlambat reaksi. Itu sebabnya banyak sediaan berair disimpan di lemari es. Namun pendinginan bukan obat segala masalah: sebagian zat mengendap, emulsi dapat rusak bila membeku, dan sediaan tertentu justru tidak boleh disimpan dingin.

Arrhenius berlaku selama mekanisme penguraian tidak berubah. Pada suhu sangat tinggi, reaksi lain bisa muncul sehingga ekstrapolasi ke suhu ruang menyesatkan. Protein dan vaksin yang terdenaturasi tidak mengikuti pola sederhana ini.

Contoh hitungan Arrhenius kualitatif: dua zat diuji pada 40 dan 60 derajat. Zat pertama lajunya naik dua kali, zat kedua naik enam belas kali. Zat kedua mempunyai energi aktivasi lebih besar dan jauh lebih peka terhadap suhu, sehingga mendapat manfaat paling besar dari penyimpanan dingin tetapi juga paling rugi bila rantai dingin terputus. Zat pertama relatif tahan terhadap perubahan suhu, sehingga pendinginan tidak banyak menambah umurnya.

Ada pula **suhu kinetik rata-rata**, yaitu satu suhu tunggal yang memberi penguraian setara dengan suhu yang berubah-ubah selama periode tertentu. Konsep ini dipakai untuk menilai penyimpangan suhu di gudang: paparan panas singkat diberi bobot lebih besar daripada yang tampak dari rata-rata biasa karena hubungan laju dengan suhu tidak lurus.

## Uji stabilitas

Uji stabilitas dilakukan untuk menetapkan **masa simpan**, kondisi penyimpanan, dan kemasan. Ada uji jangka panjang pada kondisi mendekati pemakaian nyata, uji dipercepat pada suhu dan kelembapan lebih tinggi, serta uji stres untuk mengenali hasil urai.

```visual
{"id": "uji", "jenis": "banding", "judul": "Uji stabilitas (pedoman ICH, diajarkan umum)", "baris": ["Kondisi", "Guna"], "panel": [{"judul": "Dipercepat", "nilai": ["40 °C, RH 75%, 6 bulan", "dugaan awal"], "nada": "warn"}, {"judul": "Jangka panjang", "nilai": ["25 °C/60% atau 30 °C", "dasar masa edar"], "nada": "good"}, {"judul": "Stres", "nilai": ["panas, asam, basa, cahaya", "mengetahui jalur urai"], "nada": "bad"}]}
```

```visual
{"id": "alur_uji", "jenis": "alur", "judul": "Alur studi stabilitas", "langkah": [{"t": "Susun protokol", "d": "bets, kemasan, waktu", "nada": "info"}, {"t": "Simpan di ruang terkendali", "d": "suhu dan lembap", "nada": "info"}, {"t": "Ambil di titik waktu", "d": "misalnya 0, 3, 6 bulan", "nada": "warn"}, {"t": "Uji mutu", "d": "kadar, urai, rupa, disolusi", "nada": "warn"}, {"t": "Tetapkan masa simpan", "d": "dari data", "nada": "good"}]}
```

Pedoman internasional ICH membagi dunia menurut zona iklim. Negara panas dan lembap memerlukan kondisi jangka panjang yang lebih berat daripada negara bersuhu sedang. Untuk produk yang didaftarkan di Indonesia, ikuti ketentuan badan pengawas yang berlaku.

Parameter yang diuji bergantung sediaan: kadar zat aktif, hasil urai, rupa, pH, disolusi untuk tablet, viskositas untuk cairan kental, dan uji mikroba untuk sediaan berair atau steril. Metode penetapan kadar harus mampu memisahkan zat utuh dari hasil urainya. Metode yang tidak selektif akan melaporkan kadar tampak tinggi walaupun zat telah rusak.

Masa simpan ditarik dari data. Perkiraan dari uji dipercepat hanya sementara dan harus dibuktikan dengan data jangka panjang. Kemasan yang diganti berarti stabilitas perlu dinilai ulang.

Protokol uji ditulis sebelum studi dimulai: berapa bets, kemasan yang dipakai, kondisi, titik waktu, parameter, dan batas penerimaan. Bets yang diuji harus mewakili proses produksi. Hasil yang keluar batas tidak dihapus, melainkan diselidiki. Setelah produk beredar, stabilitas tetap dipantau pada bets tertentu setiap tahun sehingga perubahan bahan atau proses yang halus dapat tertangkap.

Untuk produk yang harus dilarutkan atau dibuka berkali-kali, ada pula uji stabilitas dalam pemakaian: wadah dibuka dan diambil isinya berulang seperti oleh pasien, lalu diperiksa mutu dan cemarannya. Hasilnya menjadi dasar kalimat "gunakan dalam sekian hari setelah dibuka".

## Penstabil

Penstabil dipilih menurut jalur penguraian yang ditemukan. Untuk oksidasi, **antioksidan** bekerja dengan teroksidasi lebih dulu atau memutus reaksi berantai. **Pengkelat** mengikat ion logam. Menghilangkan oksigen dengan mengalirkan nitrogen dan memakai wadah penuh juga membantu.

```visual
{"id": "penstabil", "jenis": "banding", "judul": "Contoh penstabil", "baris": ["Kerja", "Contoh"], "panel": [{"judul": "Antioksidan larut air", "nilai": ["teroksidasi lebih dulu", "natrium metabisulfit, asam askorbat"], "nada": "good"}, {"judul": "Antioksidan larut minyak", "nilai": ["memutus rantai", "BHT, tokoferol"], "nada": "good"}, {"judul": "Pengkelat", "nilai": ["mengikat logam", "dinatrium EDTA"], "nada": "info"}, {"judul": "Dapar", "nilai": ["menjaga pH stabil", "sitrat, fosfat"], "nada": "info"}]}
```

Untuk hidrolisis, cara yang kuat adalah mengurangi air: bentuk serbuk kering yang dilarutkan sesaat sebelum dipakai, pelarut bukan air, atau pH dapar di daerah paling stabil. Untuk fotolisis, pakai kemasan gelap, salut tablet, atau wadah buram. Untuk mikroba, pakai pengawet yang sesuai dengan pH formula.

```visual
{"id": "stabil", "jenis": "pohon", "judul": "Algoritma: memilih penstabil", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Jalur utama penguraian?", "opsi": [{"t": "Oksidasi", "ke": "b"}, {"t": "Hidrolisis", "ke": "c"}, {"t": "Cahaya", "ke": "d"}]}, "b": {"hasil": "Antioksidan, pengkelat, kurangi oksigen", "alasan": "Logam runutan memicu oksidasi.", "nada": "warn"}, "c": {"hasil": "Kurangi air, atur pH, atau bentuk kering", "alasan": "Racik menjadi serbuk untuk dilarutkan bila perlu.", "nada": "info"}, "d": {"hasil": "Kemasan gelap dan salut", "alasan": "Lindungi selama proses juga.", "nada": "good"}}}
```

Penstabil bukan bebas risiko. Sulfit dapat memicu reaksi pada orang yang peka, dan pengawet tertentu berbahaya bagi neonatus. Karena itu jenis dan kadarnya dipilih seperlunya, lalu dicantumkan pada label.

Penstabil tidak memperbaiki zat yang sudah rusak. Ia hanya memperlambat kerusakan yang belum terjadi, sehingga bahan baku yang baik, proses yang terkendali, dan penyimpanan yang benar tetap menjadi fondasi.

Kombinasi penstabil sering lebih baik daripada satu bahan dalam kadar tinggi: antioksidan bersama pengkelat dan kemasan kedap oksigen menutup beberapa jalur sekaligus. Namun setiap tambahan harus diperiksa kecocokannya dengan zat aktif dan dengan pengawet, sebab ada yang saling mengurangi kerja.

pH yang paling stabil ditentukan dari profil laju terhadap pH. Bila profil itu berbentuk huruf V, titik terendah adalah pH dengan penguraian paling lambat. Bila titik tersebut tidak nyaman bagi jaringan atau membuat zat mengendap, formulator mencari jalan tengah dengan dapar berkapasitas rendah, atau mengganti bentuk sediaan menjadi serbuk untuk dilarutkan.

## Beyond use date dan penyimpanan

**Tanggal kedaluwarsa** pabrik ditetapkan dari studi stabilitas pada kemasan asli yang tertutup. **Beyond use date** (BUD) adalah tanggal setelah mana sediaan yang sudah diracik, dibuka, atau diolah tidak boleh dipakai. Setelah kemasan dibuka atau zat dicampur, jaminan pabrik tidak berlaku penuh.

```visual
{"id": "bud_tabel", "jenis": "banding", "judul": "Batas USP <795> revisi (acuan AS)", "baris": ["Batas terlama"], "panel": [{"judul": "Berair tanpa pengawet", "nilai": ["14 hari"], "nada": "bad"}, {"judul": "Berair berpengawet", "nilai": ["35 hari"], "nada": "warn"}, {"judul": "Cairan oral non-air", "nilai": ["90 hari"], "nada": "info"}, {"judul": "Non-air lain", "nilai": ["180 hari"], "nada": "good"}]}
```

Batas di atas berasal dari ketentuan Amerika Serikat untuk racikan nonsteril, dan menjadi plafon, bukan jaminan. Selain itu BUD tidak boleh melewati kedaluwarsa bahan yang paling awal.

```visual
{"id": "bud", "jenis": "kalkulator", "judul": "BUD paling pendek yang berlaku", "input": [{"k": "j", "l": "Batas jenis sediaan", "v": 35, "u": "hari"}, {"k": "b", "l": "Sisa masa bahan", "v": 90, "u": "hari"}], "langkah": [], "hasil": {"l": "BUD", "f": "min(j,b)", "u": "hari", "catatan": "Ambil yang paling pendek; data stabilitas bisa memendekkan lagi."}, "contoh": [{"nama": "Sisa 20", "nilai": {"b": 20}}]}
```

Produk jadi yang dilarutkan sebelum dipakai, misalnya sirup kering antibiotik, mengikuti batas pada kemasannya. Tetes mata dalam botol umumnya punya batas pakai singkat setelah dibuka, ikuti petunjuk produk. Insulin, vaksin, dan sediaan biologis mempunyai aturan penyimpanan tersendiri.

```visual
{"id": "simpan", "jenis": "zona", "judul": "Istilah suhu penyimpanan", "zona": [{"t": "Dingin", "sub": "2 sampai 8 °C", "nada": "info", "butir": ["lemari es, jangan beku"]}, {"t": "Sejuk", "sub": "8 sampai 15 °C", "nada": "good", "butir": ["ruang sejuk"]}, {"t": "Suhu kamar", "sub": "sekitar 15 sampai 30 °C", "nada": "warn", "butir": ["terlindung panas"]}, {"t": "Panas", "sub": "di atas 40 °C", "nada": "bad", "butir": ["hindari"]}]}
```

Penyimpanan yang baik berarti mengikuti suhu yang tertulis, melindungi dari cahaya dan lembap, menjauhkan dari panas seperti kompor atau dasbor mobil, serta tidak membekukan sediaan yang dilarang beku. Di apotek, suhu lemari dan ruang dipantau dan dicatat. Bila terjadi penyimpangan suhu, produk ditahan dan dinilai sebelum dipakai.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus: sirup berubah warna", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Sirup kering sudah dilarutkan 3 minggu lalu, warnanya berubah. Langkah?", "opsi": [{"t": "Jangan dipakai, periksa", "ke": "b"}, {"t": "Pakai sampai habis", "ke": "x"}]}, "x": {"hasil": "Berbahaya", "alasan": "Potensi dan keamanan tidak terjamin.", "nada": "bad"}, "b": {"tanya": "Sudah lewat batas pakai setelah dilarutkan?", "opsi": [{"t": "Ya", "ke": "c"}, {"t": "Belum", "ke": "d"}]}, "c": {"hasil": "Buang dan sediakan yang baru", "alasan": "Ikuti petunjuk kemasan.", "nada": "good"}, "d": {"hasil": "Cek cara simpan dan laporkan", "alasan": "Suhu atau cahaya mungkin penyebabnya.", "nada": "info"}}}
```

> [!klinis] Kembali ke sirup di dapur
> Sirup disimpan panas, warna dan bau berubah, dan kemungkinan sudah melampaui batas pakai setelah dilarutkan. Jangan dipakai. Sampaikan sejak penyerahan: di mana disimpan, sampai kapan, dan tanda rusak. Demam yang kambuh juga perlu dinilai dokter.

> [!warning] Rupa normal tidak menjamin mutu
> Kadar bisa turun jauh sebelum warna atau bau berubah.

> [!tip] Cepat hitung
> t90 orde satu kira-kira 0,105 dibagi k.

Pasien juga perlu diberi tahu bagaimana mengenali sediaan yang tidak layak: warna atau bau berubah, gumpalan yang tidak hilang setelah dikocok, kekeruhan pada larutan yang seharusnya jernih, tablet yang lembek atau pecah, serta kemasan yang bocor atau menggembung. Obat yang rusak atau kedaluwarsa dikembalikan ke apotek atau dibuang sesuai anjuran setempat, bukan disimpan untuk dipakai lagi oleh anggota keluarga lain.

Pesan penyimpanan sebaiknya konkret. Kalimat simpan di tempat sejuk sering ditafsirkan berbeda-beda, sedangkan petunjuk seperti di rak lemari es bagian tengah, jangan di pintu dan jangan di freezer, atau di lemari tertutup jauh dari kompor, lebih mudah diikuti.

Terakhir, stabilitas selalu dinyatakan untuk kombinasi yang spesifik, yaitu formula tertentu dalam kemasan tertentu pada kondisi tertentu. Data sebuah tablet tidak otomatis berlaku untuk tablet yang sama setelah dipindah ke wadah lain, digerus menjadi puyer, atau dicampur dalam sirup. Setiap perubahan itu membuka permukaan baru, menambah air, atau menghilangkan pelindung, sehingga batas pakai yang baru harus ditetapkan dengan hati-hati dan umumnya lebih pendek daripada aslinya.

## Sudut Dokter

Kegagalan terapi kadang berasal dari obat yang rusak karena disimpan salah, bukan dari kuman atau dosis. Tanyakan cara pasien menyimpan insulin, nitrat sublingual, sirup antibiotik, atau obat tetes. Saat meresepkan untuk perjalanan panjang atau rumah tanpa lemari es, pertimbangkan sediaan yang tahan.

Pertanyaan pasien tentang obat lama sebaiknya dijawab dengan memeriksa tiga hal berurutan: apakah tanggalnya masih berlaku menurut cara sediaan itu diperlakukan, apakah penyimpanannya sesuai petunjuk, dan apakah rupanya masih normal. Bila salah satu meragukan, sediaan diganti. Menghemat setengah botol tidak sebanding dengan risiko terapi gagal, terutama pada anak, pada infeksi, dan pada obat yang dosisnya harus tepat seperti antiepilepsi atau hormon tiroid. Catatan sederhana di botol berisi tanggal dibuka membantu keluarga mengambil keputusan yang benar tanpa harus mengingat-ingat.

## Sudut Apoteker

Apoteker menetapkan BUD racikan, mengatur rantai dingin, memantau suhu, menarik bahan yang lewat masa, dan mengedukasi pasien. Di industri, apoteker menyusun protokol stabilitas, menilai data, dan menetapkan masa simpan serta kondisi penyimpanan yang tercetak di kemasan.

## Pola kasus high-yield {highyield}

- Ester dan beta-laktam: hidrolisis.
- Warna berubah pada fenol: oksidasi.
- Orde satu: waktu paruh 0,693 / k.
- t90 orde satu: 0,105 / k.
- Q10 = 3 dan naik 20 derajat: laju sembilan kali.
- Sirup kering dilarutkan: ikuti batas kemasan.
- BUD tak boleh melewati kedaluwarsa bahan.

## Flashcard {kartu}

- [jalur degradasi] Apa nama pemutusan ikatan zat oleh air? :: Hidrolisis
- [jalur degradasi] Gugus apa yang rawan hidrolisis pada obat? :: Ester dan amida
- [jalur degradasi] Ion apa yang sering memicu reaksi oksidasi? :: Besi dan tembaga
- [jalur degradasi] Apa nama penguraian yang dipicu energi cahaya? :: Fotolisis
- [jalur degradasi] Apa arti rasemisasi pada molekul obat aktif? :: Susunan ruang optisnya berubah
- [jalur degradasi] Sebutkan contoh ketidakstabilan fisik pada suatu emulsi! :: Pemisahan fase
- [orde reaksi] Apa ciri laju penguraian orde nol? :: Jumlah terurai tetap per waktu
- [orde reaksi] Apa ciri laju penguraian orde satu? :: Sebanding dengan sisa zat
- [orde reaksi] Bagaimana rumus waktu paruh untuk orde satu? :: 0,693 dibagi k
- [orde reaksi] Bagaimana rumus t90 untuk orde satu? :: 0,105 dibagi k
- [orde reaksi] Grafik apa yang lurus pada reaksi orde satu? :: Logaritma kadar terhadap waktu
- [orde reaksi] Apa arti t90 pada masa simpan obat? :: Waktu sisa 90 persen
- [orde reaksi] Apa penyebab orde nol tampak pada suspensi? :: Padatan mengisi ulang larutan
- [suhu dan Arrhenius] Apa nama energi minimum agar reaksi berlangsung? :: Energi aktivasi
- [suhu dan Arrhenius] Apa arti Q10 pada suatu reaksi penguraian? :: Faktor laju tiap 10 derajat
- [suhu dan Arrhenius] Berapa kisaran Q10 yang sering dipakai? :: Sekitar 2 sampai 4
- [suhu dan Arrhenius] Grafik apa yang lurus pada persamaan Arrhenius? :: ln k terhadap 1/T
- [suhu dan Arrhenius] Satuan suhu apa dipakai pada persamaan Arrhenius? :: Kelvin
- [suhu dan Arrhenius] Mengapa ekstrapolasi suhu sangat tinggi dapat menyesatkan? :: Mekanisme urai bisa berubah
- [uji stabilitas] Berapa kondisi uji dipercepat yang lazim diajarkan? :: 40 °C, RH 75%, 6 bulan
- [uji stabilitas] Apa tujuan uji stres pada zat obat? :: Mengenali jalur dan hasil urai
- [uji stabilitas] Apa syarat penting metode penetapan kadar stabilitas? :: Selektif terhadap hasil urai
- [uji stabilitas] Data apa yang menjadi dasar masa simpan? :: Data uji jangka panjang
- [uji stabilitas] Sebutkan parameter uji khas untuk sediaan tablet! :: Kadar dan disolusi
- [uji stabilitas] Apa yang perlu dilakukan saat kemasan diganti? :: Stabilitas dinilai ulang
- [penstabil] Apa fungsi antioksidan dalam suatu sediaan obat? :: Menghambat oksidasi zat
- [penstabil] Apa fungsi pengkelat seperti dinatrium EDTA itu? :: Mengikat ion logam
- [penstabil] Gas apa yang lazim mengusir oksigen dari vial? :: Nitrogen
- [penstabil] Apa cara kuat mencegah hidrolisis zat peka air? :: Sediaan kering atau kurangi air
- [penstabil] Kemasan apa yang melindungi zat peka cahaya? :: Wadah gelap atau buram
- [penstabil] Zat penstabil apa yang bisa memicu reaksi peka? :: Sulfit
- [beyond use date dan penyimpanan] Apa arti beyond use date pada racikan? :: Batas pakai setelah diolah
- [beyond use date dan penyimpanan] Berapa batas USP untuk sediaan air berpengawet? :: 35 hari
- [beyond use date dan penyimpanan] Berapa batas USP untuk sediaan air tanpa pengawet? :: 14 hari
- [beyond use date dan penyimpanan] Berapa rentang suhu dingin untuk penyimpanan obat? :: 2 sampai 8 derajat Celsius
- [beyond use date dan penyimpanan] Apa tindakan saat terjadi penyimpangan suhu lemari obat? :: Tahan produk dan nilai dulu
- [beyond use date dan penyimpanan] Apa batas BUD terhadap kedaluwarsa bahan bakunya? :: Tidak boleh melewatinya
- [uji stabilitas] Mengapa negara panas lembap perlu uji berbeda? :: Kondisi simpannya lebih berat
- [jalur degradasi] Apa tanda yang sering muncul pada oksidasi? :: Warna merah atau cokelat
- [suhu dan Arrhenius] Apa akibat pembekuan pada sebagian emulsi obat? :: Emulsi bisa rusak
