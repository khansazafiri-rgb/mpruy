<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Membedakan larutan obat minum, sirup, dan eliksir.
- Menyusun urutan pembuatan yang benar dan menepatkan volume akhir.
- Memilih pemanis, perasa, pewarna, dan pengawet dengan alasan.
- Menghitung dosis dan kebutuhan volume.
- Mengisi, melabel, dan memeriksa sediaan cair.

## Kasus pembuka

Seorang apoteker diminta membuat 300 mililiter larutan obat minum untuk bayi dari zat yang sukar larut air. Tim memakai etanol sebagai pelarut bantu dan sirup gula sebagai pemanis, lalu menambah air sampai botol penuh tanpa mengukur. Beberapa hari kemudian muncul endapan dan sebagian botol berbau asam. Orang tua bayi juga menakar dosis memakai sendok makan. Apa saja yang keliru pada formula, proses, dan pemakaian?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Isi bab", "akar": {"t": "Sediaan cair oral", "d": "larutan dan kerabatnya", "anak": [{"t": "Bentuk", "d": "pembawa", "anak": [{"t": "Larutan"}, {"t": "Sirup"}, {"t": "Eliksir"}]}, {"t": "Tambahan", "d": "rasa dan awet", "anak": [{"t": "Pemanis"}, {"t": "Pengawet"}]}, {"t": "Proses", "d": "akhir", "anak": [{"t": "Volume"}, {"t": "Saring"}, {"t": "Isi"}]}]}}
```

**Sediaan cair oral** adalah obat berbentuk cair yang diminum. Keunggulannya mudah ditelan, dosis mudah disesuaikan untuk anak dan lansia, serta zat sudah terlarut sehingga siap diserap. Kelemahannya kurang stabil dibanding padat, mudah tercemar mikroba, rasa obat lebih terasa, dan botolnya berat serta rawan tumpah. Penakaran juga bergantung pada alat yang dipakai pasien.

Pada **larutan**, zat terdispersi dalam tingkat molekul atau ion sehingga campuran jernih dan seragam, tidak perlu dikocok untuk menyamakan dosis. Bila zat tidak larut dan hanya tersebar sebagai partikel, sediaan itu suspensi dan dibahas pada bab berikutnya.

```visual
{"id": "larut_vis", "jenis": "skema", "judul": "Larutan dan suspensi", "panel": [{"judul": "Larutan", "svg": "<svg viewBox=\"0 0 360 130\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Zat terdispersi molekuler.\"><rect x=\"120\" y=\"20\" width=\"120\" height=\"80\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"64.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">jernih</text></g><text x=\"180\" y=\"120.0\" font-size=\"13\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">satu fase</text></svg>", "tab": "Larutan", "nada": "good", "butir": ["Jernih, seragam"]}, {"judul": "Suspensi", "svg": "<svg viewBox=\"0 0 360 130\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Partikel padat tersebar.\"><rect x=\"120\" y=\"20\" width=\"120\" height=\"80\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Partikel.\"><ellipse cx=\"150\" cy=\"50\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Partikel.\"><ellipse cx=\"190\" cy=\"75\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Partikel.\"><ellipse cx=\"215\" cy=\"45\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"120.0\" font-size=\"13\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">perlu dikocok</text></svg>", "tab": "Suspensi", "nada": "warn", "butir": ["Partikel padat"]}]}
```

Membedakan keduanya penting karena cara pakainya berbeda. Larutan jernih memberi dosis yang sama di setiap tetes, sedangkan suspensi harus dikocok sebelum dituang supaya partikel tersebar merata. Perubahan dari jernih menjadi keruh pada larutan adalah tanda peringatan: zat mungkin mengendap, mikroba mungkin tumbuh, atau terjadi reaksi kimia. Pasien sebaiknya diajari memeriksa kejernihan sebelum minum dan membawa botol yang berubah ke apotek.

## Larutan obat minum

**Larutan oral** memakai pembawa air sebagai dasar. Air yang dipakai harus memenuhi mutu air untuk sediaan, bukan sembarang air keran, karena mineral dan mikroba di dalamnya dapat memengaruhi stabilitas dan keamanan.

```visual
{"id": "buat_alur", "jenis": "alur", "judul": "Membuat larutan oral", "langkah": [{"t": "Timbang dan ukur", "d": "bahan diverifikasi", "nada": "info"}, {"t": "Larutkan", "d": "sebagian pembawa", "nada": "info"}, {"t": "Tambah bahan", "d": "urut sesuai sifat", "nada": "info"}, {"t": "Saring", "d": "bila perlu", "nada": "warn"}, {"t": "Cukupkan volume", "d": "lalu homogenkan", "nada": "good"}, {"t": "Isi dan label", "d": "wadah sesuai", "nada": "good"}]}
```

Zat padat dilarutkan lebih dulu dalam sebagian pembawa sambil diaduk. Bahan yang mudah terurai ditambahkan saat suhu dingin, dan bahan yang meningkatkan viskositas dimasukkan setelah pelarutan selesai agar tidak menghambatnya. Bila pH memengaruhi kelarutan atau kestabilan, dapar ditambahkan pada urutan yang tepat. Larutan lalu disaring bila masih mengandung partikel asing, dan terakhir dicukupkan hingga volume.

```visual
{"id": "urutan", "jenis": "pohon", "judul": "Algoritma: urutan melarutkan", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Zat mudah larut air?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Larutkan dalam air sebagian", "alasan": "Aduk sampai jernih.", "nada": "good"}, "c": {"tanya": "Larut dalam etanol atau kosolven?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Larutkan dalam kosolven lalu tambah air perlahan", "alasan": "Cegah pengendapan.", "nada": "warn"}, "e": {"hasil": "Atur pH, garam, atau solubilisasi", "alasan": "Bila tak berhasil, buat suspensi.", "nada": "info"}}}
```

Kelarutan yang rendah diatasi dengan mengubah pH agar zat terionisasi, memakai bentuk garam, menambahkan **kosolven** seperti gliserin, propilen glikol, atau etanol, atau memakai surfaktan sebagai pelarut misel. Setiap cara membawa risiko: perubahan pH dapat mempercepat penguraian, kosolven berlebih mengubah rasa dan toksisitas, dan surfaktan dapat mengiritasi saluran cerna.

Bila zat tetap tidak larut pada batas yang aman, pilihan jujurnya adalah suspensi, bukan memaksa larut lalu membiarkan endapan terbentuk diam-diam di botol. Dosis dari botol beraliran endapan menjadi tidak pasti: awal pemakaian bisa terlalu rendah dan akhir pemakaian terlalu tinggi.

```visual
{"id": "kelarutan_cara", "jenis": "banding", "judul": "Cara menaikkan kelarutan", "baris": ["Risiko"], "panel": [{"judul": "Ubah pH atau garam", "nilai": ["urai dipercepat"], "nada": "warn"}, {"judul": "Kosolven", "nilai": ["rasa dan toksisitas"], "nada": "warn"}, {"judul": "Surfaktan", "nilai": ["iritasi saluran cerna"], "nada": "warn"}]}
```

Urutan pencampuran juga menghindari endapan. Menambahkan larutan zat dalam kosolven ke air sebaiknya pelan-pelan sambil diaduk kuat, sebab perubahan pelarut yang mendadak dapat membuat zat keluar dari larutan secara lokal. Pengatur pH ditambahkan setelah zat larut, kecuali zat hanya larut pada pH tertentu. Bahan yang berbau menguap, seperti sebagian perasa, dimasukkan belakangan agar tidak hilang.

Catatan pembuatan menuliskan urutan, suhu, lama aduk, penampilan, pH bila diperlukan, dan volume akhir. Data itu dipakai untuk mengulang dengan hasil sama dan menelusuri bila timbul keluhan.

Contoh perhitungan membantu. Seorang anak membutuhkan seratus dua puluh miligram tiap minum, sedangkan sediaan mengandung seratus dua puluh miligram dalam lima mililiter. Volume yang diminum lima mililiter. Bila sediaan lain berkadar dua ratus lima puluh miligram per lima mililiter, volume yang diminum hanya dua koma empat mililiter. Perbedaan kadar antar produk adalah sumber salah dosis yang sering, sehingga orang tua perlu diingatkan bahwa volume tidak boleh dipakai sebagai patokan bila produk berganti.

Jumlah yang dibutuhkan selama terapi juga dihitung agar pasien tidak kehabisan di tengah jalan. Bila satu botol tidak cukup, dua botol lebih baik daripada menambah air ke botol lama. Antibiotik serbuk yang dilarutkan mempunyai batas pakai setelah direkonstitusi, dan sisa sirup tidak disimpan untuk sakit berikutnya.

## Sirup

**Sirup** adalah larutan gula pekat dalam air, dengan atau tanpa zat aktif. **Sirup simpleks** mengandung sukrosa sekitar enam puluh lima persen bobot per bobot menurut rumusan yang umum, sehingga kental, manis, dan cukup pekat untuk menahan pertumbuhan banyak mikroba karena air bebasnya sedikit.

Sukrosa dapat dilarutkan dengan panas atau tanpa panas. Pemanasan mempercepat, tetapi panas berlebihan menyebabkan **inversi** sukrosa menjadi glukosa dan fruktosa, warnanya menguning lalu kecokelatan, dan rasanya berubah. Pendinginan sirup pekat dapat membentuk kristal pada bibir botol sehingga tutup lengket.

```visual
{"id": "sirup_bbv", "jenis": "kalkulator", "judul": "Sukrosa untuk sirup", "input": [{"k": "v", "l": "Volume sirup", "v": 1000, "u": "mL"}, {"k": "k", "l": "Sukrosa per 100 mL", "v": 85, "u": "g"}], "langkah": [], "hasil": {"l": "Sukrosa", "f": "v*k/100", "u": "g", "catatan": "Cek konsentrasi pada acuan resmi."}, "contoh": [{"nama": "500 mL", "nilai": {"v": 500}}]}
```

Sirup yang diencerkan kehilangan sifat pengawetnya. Karena itu sirup yang dicampur air dan zat aktif sering memerlukan pengawet tambahan. Sirup bebas gula memakai pemanis buatan dengan pengental seperti turunan selulosa, dan berguna bagi penderita diabetes atau untuk mengurangi karies, tetapi tidak membawa daya awet gula.

Dalam perhitungan sirup, kadang dibutuhkan sukrosa dalam gram per volume. Sirup dengan sukrosa delapan puluh lima gram per seratus mililiter setara dengan sirup pekat yang umum dipakai sebagai acuan latihan. Angka resmi yang dipakai dalam produksi harus mengikuti farmakope yang berlaku, sebab rumusan dan satuannya, bobot per bobot atau bobot per volume, tidak sama.

Sirup pekat mudah menyerap zat lain tetapi kental sehingga lambat dituang dan sulit ditakar dalam volume kecil. Botol yang dibuka berulang dapat mengumpulkan kristal gula di leher. Menyeka leher botol sebelum menutupnya mencegah tutup menempel dan mengurangi tempat tumbuh kapang.

## Eliksir

**Eliksir** adalah larutan jernih beraroma yang mengandung etanol dan air, biasanya dengan pemanis dan kosolven lain. Etanol melarutkan zat yang sukar larut air dan membantu pengawetan pada kadar tertentu, tetapi menimbulkan efek pusat, mengiritasi, dan berinteraksi dengan obat lain.

```visual
{"id": "bentuk", "jenis": "banding", "judul": "Larutan, sirup, eliksir", "baris": ["Pembawa", "Ciri"], "panel": [{"judul": "Larutan", "nilai": ["air", "encer, jernih"], "nada": "info"}, {"judul": "Sirup", "nilai": ["gula pekat", "manis, kental"], "nada": "good"}, {"judul": "Eliksir", "nilai": ["air dan etanol", "larutkan zat sukar"], "nada": "warn"}]}
```

Kadar etanol dipilih serendah yang masih menjaga zat tetap larut. Penambahan air ke eliksir dapat mengendapkan zat karena kekuatan pelarut turun. Eliksir umumnya dihindari pada anak, ibu hamil, dan pasien yang tidak boleh terpapar alkohol.

```visual
{"id": "kosolven", "jenis": "kalkulator", "judul": "Kadar etanol campuran", "input": [{"k": "v1", "l": "Volume etanol 95%", "v": 100, "u": "mL"}, {"k": "vt", "l": "Volume akhir", "v": 500, "u": "mL"}], "langkah": [], "hasil": {"l": "Etanol akhir", "f": "v1*95/vt", "u": "% v/v", "catatan": "Perhitungan pendekatan, mengabaikan kontraksi."}, "contoh": [{"nama": "200 mL", "nilai": {"v1": 200}}]}
```

Sebagian cairan mengalami **penyusutan volume** ketika dicampur, misalnya etanol dengan air, sehingga volume akhir lebih kecil daripada jumlah volumenya. Itulah alasan lain mengapa volume dicukupkan sampai tanda, bukan dihitung dari penjumlahan.

```visual
{"id": "kontrak", "jenis": "kalkulator", "judul": "Penyesuaian volume pelarut", "input": [{"k": "vt", "l": "Volume akhir", "v": 100, "u": "mL"}, {"k": "vz", "l": "Volume zat padat terlarut", "v": 8, "u": "mL"}], "langkah": [], "hasil": {"l": "Pelarut kira-kira", "f": "vt-vz", "u": "mL", "catatan": "Praktiknya tetap cukupkan sampai tanda."}, "contoh": [{"nama": "vz 15", "nilai": {"vz": 15}}]}
```

Eliksir harus diperhatikan pula karena etanol mudah menguap. Botol yang tidak tertutup rapat kehilangan alkohol, sehingga zat yang tadinya larut dapat mengendap dan konsentrasi berubah. Etanol juga mudah terbakar sehingga tidak dipanaskan di atas api terbuka. Sediaan yang memakai kosolven lain perlu dinilai pada usia pasien, sebab bayi belum mampu membuang beberapa kosolven secepat orang dewasa.

Kosolven dipilih berdasarkan kelarutan zat dan keamanannya. Campuran air, etanol, dan gliserin sering memberikan kelarutan lebih baik daripada satu pelarut saja. Penentuan campuran dilakukan lewat percobaan kelarutan: zat ditambahkan pada berbagai perbandingan pelarut, diaduk sampai jenuh, lalu jumlah yang larut diukur. Hasilnya menunjukkan kadar kosolven terendah yang masih melarutkan dosis dengan cadangan, supaya zat tidak mengendap ketika suhu turun.

## Pemanis, perasa, pewarna

Rasa menentukan apakah anak mau minum obat. **Pemanis** dapat berupa gula seperti sukrosa, gula alkohol seperti sorbitol, atau pemanis intensitas tinggi seperti sakarin dan sukralosa. **Perasa** dipilih sesuai rasa dasar obat, sedangkan **pewarna** memberi identitas dan menyamakan tampilan dengan aroma.

```visual
{"id": "rasa", "jenis": "banding", "judul": "Penutup rasa", "baris": ["Rasa dasar", "Contoh perasa"], "panel": [{"judul": "Pahit", "nilai": ["sukar ditutupi", "cokelat, mint"], "nada": "warn"}, {"judul": "Asin", "nilai": ["ditahan", "jeruk, sirup buah"], "nada": "info"}, {"judul": "Asam", "nilai": ["selaraskan", "lemon"], "nada": "good"}]}
```

Pewarna dipilih dari yang diizinkan untuk obat dan dipakai serendah mungkin, karena sebagian orang alergi. Warna yang terlalu mirip minuman manis dapat membuat anak mengira obat sebagai minuman, sehingga penyimpanan jauh dari jangkauan tetap penting.

Pemanis juga memengaruhi kestabilan: sebagian gula alkohol menyebabkan diare bila banyak, gula pereduksi dapat bereaksi dengan zat beramina, dan sakarin memberi rasa pahit belakang pada sebagian orang.

```visual
{"id": "bahan_anak", "jenis": "banding", "judul": "Hati-hati pada anak", "baris": ["Perhatian"], "panel": [{"judul": "Etanol", "nilai": ["efek pusat, hindari bila bisa"], "nada": "bad"}, {"judul": "Propilen glikol", "nilai": ["akumulasi pada bayi"], "nada": "warn"}, {"judul": "Sorbitol banyak", "nilai": ["diare"], "nada": "warn"}, {"judul": "Sukrosa", "nilai": ["karies, diabetes"], "nada": "info"}]}
```

Rasa dan warna diuji secara sederhana oleh orang yang membuat, tetapi penilaian anak berbeda dari orang dewasa. Penambahan perasa sebaiknya tidak membuat obat terasa seperti permen. Bahan tambahan dicantumkan agar pasien dengan alergi, fenilketonuria, atau pantangan tertentu dapat memilih dengan benar. Pemanis aspartam, misalnya, mengandung fenilalanin yang harus diketahui penderita fenilketonuria.

Gliserin, sorbitol, dan sukrosa juga mengubah viskositas, sehingga aliran saat dituang dan rasa di mulut berbeda. Sediaan yang terlalu kental sulit ditakar dengan spuit, sedangkan yang terlalu encer memberi rasa pahit lebih cepat.

## Pengawet

Air mendukung pertumbuhan bakteri, kapang, dan khamir. **Pengawet** membunuh atau menghambat mikroba yang masuk selama pemakaian, tetapi bukan pengganti pembuatan yang bersih.

```visual
{"id": "mikroba", "jenis": "kurva", "judul": "Jumlah mikroba tanpa dan dengan pengawet", "kualitatif": true, "x": {"min": 0, "max": 28, "label": "Hari"}, "y": {"min": 0, "max": 100, "label": "Jumlah relatif"}, "seri": [{"nama": "tanpa pengawet", "nada": "bad", "titik": [[0, 10], [3, 30], [7, 60], [14, 85], [28, 98]]}, {"nama": "dengan pengawet", "nada": "good", "titik": [[0, 10], [3, 6], [7, 3], [14, 2], [28, 2]]}]}
```

Efektivitas pengawet bergantung pH. Asam lemah seperti natrium benzoat dan kalium sorbat bekerja terutama dalam bentuk tak terion, sehingga lebih kuat pada pH asam. Paraben bekerja pada rentang pH lebih luas, tetapi dapat terikat pada surfaktan dan polimer sehingga jumlah bebasnya berkurang.

```visual
{"id": "pengawet_pilih", "jenis": "pohon", "judul": "Algoritma: memilih pengawet", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "pH sediaan asam?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Benzoat atau sorbat lebih efektif", "alasan": "Bentuk tak terion lebih banyak.", "nada": "good"}, "c": {"tanya": "pH netral?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Paraben dapat dipertimbangkan", "alasan": "Perhatikan distribusi.", "nada": "info"}, "e": {"hasil": "Cek rentang aktif pengawet", "alasan": "Sesuaikan dengan pH.", "nada": "warn"}}}
```

Pengawet harus larut, tersatukan dengan zat aktif dan wadah, serta aman pada usia pasien. Uji **efektivitas pengawet** dengan memasukkan mikroba tertentu lalu menghitung sisanya membuktikan bahwa formula benar-benar melindungi. Ada sediaan yang tidak membutuhkan pengawet tambahan karena memang tidak mendukung pertumbuhan, misalnya sirup pekat, tetapi ini perlu dibuktikan, bukan diasumsikan.

Pemilihan pengawet mempertimbangkan spektrum terhadap bakteri, kapang, dan khamir. Satu pengawet jarang menutup semuanya sehingga kadang dikombinasikan. Kadar pengawet dijaga pada rentang yang efektif dan aman; menambah jauh di atasnya menimbulkan iritasi atau toksisitas. Bila pengawet menyerap ke wadah plastik atau terserap oleh partikel, kadar bebas berkurang.

Sediaan racikan tanpa pengawet memiliki batas pakai pendek dan disimpan dingin bila sesuai, dengan penanganan yang bersih setiap kali membuka botol. Alat takar dicuci setelah dipakai dan tidak dicelupkan ke dalam botol.

Ada interaksi antarbahan yang perlu dikenali sejak awal. Zat bermuatan positif dapat berikatan dengan polimer bermuatan negatif dan mengendap. Logam dari air atau alat mempercepat oksidasi. Pewarna tertentu berubah warna pada pH tertentu, sehingga perubahan warna tidak selalu berarti zat rusak tetapi tetap harus diselidiki. Karena itu setiap formula baru dicoba dalam jumlah kecil lalu diamati pada suhu kamar dan suhu lebih tinggi sebelum dibuat banyak.

Antioksidan seperti asam askorbat atau natrium metabisulfit dipakai untuk zat mudah teroksidasi, dengan memperhatikan bahwa sebagian orang peka terhadap sulfit.

## Volume akhir dan pengisian

Sediaan cair dibuat **sampai volume**, bukan dengan menambah pelarut sebanyak volume akhir. Zat padat yang larut menempati ruang, sehingga menambahkan seratus mililiter air pada zat akan menghasilkan lebih dari seratus mililiter larutan. Cairkan bahan dalam sebagian air, pindahkan ke alat ukur, bilas wadah, lalu cukupkan hingga tanda dan homogenkan.

```visual
{"id": "va_vis", "jenis": "skema", "judul": "Menuju volume akhir", "panel": [{"judul": "Larutkan", "svg": "<svg viewBox=\"0 0 360 195\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Wadah ukur.\"><rect x=\"130\" y=\"30\" width=\"100\" height=\"130\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Zat dilarutkan dalam sebagian pembawa.\"><rect x=\"135\" y=\"125\" width=\"90\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"180.0\" font-size=\"13\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">larutkan dahulu</text></svg>", "tab": "Awal", "nada": "info", "butir": ["Sebagian"]}, {"judul": "Tambah", "svg": "<svg viewBox=\"0 0 360 195\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Wadah ukur.\"><rect x=\"130\" y=\"30\" width=\"100\" height=\"130\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Bahan tambahan masuk.\"><rect x=\"135\" y=\"85\" width=\"90\" height=\"70\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"180.0\" font-size=\"13\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tambah bahan lain</text></svg>", "tab": "Tengah", "nada": "info", "butir": ["Bahan lain"]}, {"judul": "Cukupkan", "svg": "<svg viewBox=\"0 0 360 195\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Wadah ukur.\"><rect x=\"130\" y=\"30\" width=\"100\" height=\"130\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Cairan ditambahkan sampai volume akhir.\"><rect x=\"135\" y=\"45\" width=\"90\" height=\"110\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"180.0\" font-size=\"13\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tepatkan volume</text></svg>", "tab": "Akhir", "nada": "good", "butir": ["Tepat tanda"]}]}
```

Meniskus dibaca sejajar mata pada alat ukur yang tegak. Volume besar ditimbang berdasarkan bobot jenis bila peralatan lebih akurat. Pengisian ke botol diperiksa agar tidak kurang dari yang tertulis, dan ruang udara kecil disisakan untuk pemuaian serta pengocokan.

```visual
{"id": "isi_cek", "jenis": "tahap", "judul": "Pengisian dan pemeriksaan", "tahap": [{"label": "1", "judul": "Bilas dan keringkan botol", "nada": "info", "butir": ["bersih"]}, {"label": "2", "judul": "Isi sampai volume", "nada": "info", "butir": ["timbang atau ukur"]}, {"label": "3", "judul": "Tutup dan label", "nada": "warn", "butir": ["batas pakai"]}, {"label": "4", "judul": "Periksa", "nada": "good", "butir": ["jernih, volume tepat"]}]}
```

Label memuat nama, kadar per volume, cara pakai, tanggal pembuatan, batas pakai, cara simpan, dan peringatan. Untuk sediaan yang diberikan kepada pasien, alat takar disertakan.

```visual
{"id": "dosis", "jenis": "kalkulator", "judul": "Volume per dosis", "input": [{"k": "d", "l": "Dosis", "v": 250, "u": "mg"}, {"k": "c", "l": "Kadar", "v": 125, "u": "mg/5mL"}], "langkah": [], "hasil": {"l": "Volume", "f": "d/c*5", "u": "mL", "catatan": "Gunakan alat takar, bukan sendok rumah."}, "contoh": [{"nama": "dosis 375", "nilai": {"d": 375}}]}
```

```visual
{"id": "kebutuhan", "jenis": "kalkulator", "judul": "Volume selama terapi", "input": [{"k": "v", "l": "Volume per dosis", "v": 5, "u": "mL"}, {"k": "f", "l": "Kali sehari", "v": 3, "u": "kali"}, {"k": "h", "l": "Lama", "v": 7, "u": "hari"}], "langkah": [], "hasil": {"l": "Total", "f": "v*f*h", "u": "mL", "catatan": "Tambahkan sedikit cadangan untuk yang menempel."}, "contoh": [{"nama": "10 hari", "nilai": {"h": 10}}]}
```

```visual
{"id": "ukur", "jenis": "banding", "judul": "Alat ukur volume", "baris": ["Ketelitian"], "panel": [{"judul": "Spuit oral", "nilai": ["baik untuk dosis kecil"], "nada": "good"}, {"judul": "Gelas takar berskala", "nilai": ["cukup untuk volume besar"], "nada": "info"}, {"judul": "Sendok rumah", "nilai": ["tidak andal"], "nada": "bad"}]}
```

```visual
{"id": "pasangan", "jenis": "pasangan", "judul": "Pasangkan bahan dan fungsinya", "pasangan": [{"a": "Sukrosa", "b": "pemanis dan pengental"}, {"a": "Gliserin", "b": "kosolven dan pelembut"}, {"a": "Natrium benzoat", "b": "pengawet"}, {"a": "Asam sitrat", "b": "pengatur pH"}, {"a": "Tartrazin", "b": "pewarna"}]}
```

> [!klinis] Kembali ke larutan bayi
> Etanol sebaiknya tidak dipakai pada bayi bila ada cara lain, volume harus dicukupkan sampai tanda, sirup yang diencerkan membutuhkan pengawet, endapan berarti zat tak benar-benar larut, dan sendok makan diganti spuit oral.

> [!warning] Anak dan bahan tambahan
> Periksa etanol, propilen glikol, pengawet, dan gula sebelum memberi pada bayi.

> [!tip] Ingat
> Cukupkan sampai, bukan tambahkan sebanyak.

```visual
{"id": "kemas", "jenis": "banding", "judul": "Wadah sediaan cair", "baris": ["Fungsi"], "panel": [{"judul": "Kaca amber", "nilai": ["lindungi cahaya"], "nada": "good"}, {"judul": "Plastik", "nilai": ["ringan, cek serapan"], "nada": "info"}, {"judul": "Tutup pengaman", "nilai": ["cegah anak"], "nada": "good"}]}
```

Saringan dipakai bila larutan masih mengandung serat atau partikel, tetapi saringan yang menyerap zat aktif dapat menurunkan kadar, sehingga bahan saringan dipilih dengan hati-hati dan bagian awal filtrat kadang dibuang. Sesudah penyaringan, volume dicek kembali.

Contoh pemeriksaan akhir meliputi kejernihan di depan latar hitam dan putih, warna, bau, pH, volume isi, keutuhan tutup, dan kesesuaian label. Untuk racikan yang diberikan pada anak, seorang rekan sebaiknya memeriksa hitungan dosis secara independen.

Stabilitas larutan sangat dipengaruhi oleh hidrolisis dan oksidasi karena zat dalam keadaan terlarut. Pengaturan pH, antioksidan, bahan pengkhelat untuk mengikat ion logam, wadah yang melindungi cahaya, serta suhu simpan membantu memperpanjang umur sediaan. Batas pakai ditetapkan berdasarkan data kestabilan atau aturan yang berlaku untuk sediaan racikan, bukan berdasarkan perkiraan. Sediaan yang disimpan lebih lama dari batas pakai dibuang walau masih tampak baik.

Dengan cara itu, setiap keputusan dapat dijelaskan kepada pasien dan sejawat bila kelak ditanyakan.

Hal terakhir yang perlu diingat: ketepatan pada sediaan cair sangat bergantung pada kebiasaan kecil.

## Sudut Dokter

Resep sediaan cair sebaiknya menyebut dosis dalam miligram dan volume, bukan sendok. Perhatikan berat badan anak, kandungan alkohol dan gula pada pasien tertentu, serta lama pemakaian dibanding batas pakai sediaan racikan. Pada pasien sonde, sediaan cair memudahkan pemberian, tetapi kekentalan dan osmolaritas tinggi dapat memicu diare.

Ketika pasien meminta saran, dokter dapat mempertimbangkan bahwa pengobatan jangka panjang dengan sirup manis menambah risiko karies pada anak. Membilas mulut atau menyikat gigi setelah minum membantu. Sediaan bebas gula menjadi pilihan bila tersedia. Perhatikan juga pasien yang menjalani diet ketogenik atau menderita diabetes.

## Sudut Apoteker

Apoteker memilih pembawa, memastikan kelarutan dan kestabilan, menetapkan batas pakai berdasarkan data, memilih wadah gelap bila zat peka cahaya, menyertakan alat takar, dan memberi penjelasan cara menakar serta menyimpan. Di industri, apoteker memastikan air yang dipakai memenuhi mutu, tangki bersih, pengawet terbukti, serta volume isi terkendali.

Cara menjelaskan kepada keluarga: tunjukkan angka mililiter pada spuit, minta mereka menarik sendiri cairan sampai garis itu, koreksi bila keliru, lalu tuliskan jam minum. Ingatkan untuk menutup botol rapat, menyimpan sesuai label, memeriksa apakah cairan berubah, dan tidak menambahkan apa pun ke dalam botol. Praktik langsung jauh lebih kuat daripada petunjuk lisan yang cepat.

Untuk sediaan industri, pengisian otomatis memakai pompa atau pengisi berdasarkan bobot, lalu botol ditutup, diberi etiket, dan diperiksa. Contoh diambil berkala untuk memastikan volume, kadar, pH, dan pengawet. Penyimpangan volume yang konsisten menandakan setelan pompa atau bobot jenis yang berubah.

Semua keputusan mengenai batas pakai, bahan tambahan, dan cara penyimpanan dicatat dengan alasannya sehingga dapat ditinjau kembali bila ada data baru.

## Pola kasus high-yield {highyield}

- Sukar larut: kosolven, garam, pH, atau suspensi.
- Sirup pekat: daya awet, diencerkan hilang.
- Eliksir: etanol, hindari anak.
- Benzoat: efektif pH asam.
- Volume: cukupkan sampai tanda.
- Sendok rumah: tidak akurat.
- Inversi: sukrosa dipanaskan berlebih.

## Flashcard {kartu}

- [larutan obat minum] Apa ciri utama suatu larutan sejati? :: Jernih dan seragam
- [larutan obat minum] Apakah larutan perlu dikocok agar seragam? :: Tidak perlu
- [larutan obat minum] Sebutkan contoh kosolven yang umum dipakai! :: Gliserin, propilen glikol
- [larutan obat minum] Apa pilihan bila zat tetap sukar larut? :: Dibuat suspensi
- [larutan obat minum] Mengapa zat peka panas ditambahkan terakhir? :: Agar tidak terurai
- [sirup] Berapa kadar sukrosa sirup simpleks yang lazim? :: Sekitar 65% b/b
- [sirup] Mengapa sirup pekat tahan terhadap mikroba? :: Air bebasnya sedikit
- [sirup] Apa akibat memanaskan sirup secara berlebihan? :: Sukrosa mengalami inversi
- [sirup] Apa yang terjadi pada daya awet bila diencerkan? :: Daya awet menurun
- [sirup] Untuk siapa sirup bebas gula berguna? :: Penderita diabetes
- [eliksir] Pelarut apa yang khas pada eliksir obat? :: Air dan etanol
- [eliksir] Apa risiko etanol pada eliksir anak? :: Efek pada saraf pusat
- [eliksir] Apa akibat menambah air pada eliksir itu? :: Zat dapat mengendap
- [eliksir] Mengapa kadar etanol dibuat serendah mungkin? :: Mengurangi toksisitas
- [eliksir] Apa yang terjadi pada volume etanol dan air? :: Menyusut saat dicampur
- [pemanis, perasa, pewarna] Sebutkan contoh pemanis gula alkohol! :: Sorbitol
- [pemanis, perasa, pewarna] Apa efek sorbitol dalam jumlah banyak? :: Diare
- [pemanis, perasa, pewarna] Perasa apa sering untuk menutupi pahit? :: Cokelat atau mint
- [pemanis, perasa, pewarna] Mengapa pewarna dipakai serendah mungkin? :: Sebagian orang alergi
- [pemanis, perasa, pewarna] Gula pereduksi dapat bereaksi dengan apa? :: Zat beramina
- [pengawet] Bentuk apa pada asam benzoat paling aktif? :: Bentuk tak terion
- [pengawet] Pada pH apa natrium benzoat efektif? :: Suasana asam
- [pengawet] Apa yang dapat mengikat paraben bebas? :: Surfaktan atau polimer
- [pengawet] Uji apa membuktikan daya pengawet formula? :: Uji efektivitas pengawet
- [pengawet] Apakah pengawet menggantikan kebersihan pembuatan? :: Tidak
- [volume akhir dan pengisian] Bagaimana volume akhir larutan seharusnya dibuat? :: Cukupkan sampai tanda
- [volume akhir dan pengisian] Di mana meniskus harus dibaca saat mengukur? :: Sejajar mata
- [volume akhir dan pengisian] Apa alat takar terbaik dosis kecil anak? :: Spuit oral
- [volume akhir dan pengisian] Mengapa ruang udara kecil disisakan di botol? :: Untuk pemuaian dan kocokan
- [volume akhir dan pengisian] Apa isi label wajib sediaan racikan? :: Batas pakai dan cara simpan
- [larutan obat minum] Air jenis apa dipakai untuk sediaan? :: Air bermutu sediaan
- [sirup] Apa yang terbentuk di bibir botol sirup? :: Kristal gula
- [eliksir] Siapa sebaiknya menghindari sediaan beralkohol? :: Anak dan ibu hamil
- [pemanis, perasa, pewarna] Sebutkan contoh pemanis intensitas tinggi! :: Sukralosa atau sakarin
- [pengawet] Sebutkan pengawet asam lemah yang umum! :: Benzoat atau sorbat
- [volume akhir dan pengisian] Mengapa menambah 100 mL air tidak sama 100 mL? :: Zat terlarut menempati ruang
- [larutan obat minum] Apa keunggulan cair bagi anak dan lansia? :: Mudah ditelan
- [volume akhir dan pengisian] Alat ukur apa paling tepat untuk volume tetap? :: Labu ukur
- [pengawet] Mengapa air mendukung pencemaran sediaan? :: Mikroba dapat tumbuh
- [larutan obat minum] Apa akibat endapan terhadap dosis botol? :: Dosis tidak pasti
