<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Membedakan teori asam basa dan mengenali pasangan konjugat.
- Menghitung pH dan memahami arti pKa.
- Menjelaskan cara kerja larutan penyangga.
- Menentukan bilangan oksidasi.
- Mengenali reaksi redoks dan peran antioksidan.

## Kasus pembuka

Seorang pasien diabetes dibawa ke unit gawat darurat dengan napas dalam dan cepat serta bau seperti buah. Hasil gas darah menunjukkan pH 7,15 dan bikarbonat delapan. Mahasiswa koas bertanya mengapa orang yang sudah kelelahan itu malah bernapas begitu kuat.

Apa yang sedang dilakukan paru, dan mengapa angka pH sekecil itu berbahaya?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Proton dan elektron", "d": "dua perpindahan", "anak": [{"t": "Asam basa", "d": "proton", "anak": [{"t": "Konjugat"}]}, {"t": "pH", "d": "ukuran", "anak": [{"t": "pKa"}]}, {"t": "Penyangga", "d": "menahan", "anak": [{"t": "Darah"}]}, {"t": "Bilangan", "d": "oksidasi", "anak": [{"t": "Aturan"}]}, {"t": "Redoks", "d": "elektron", "anak": [{"t": "Antioksidan"}]}]}}
```

Dua perpindahan menentukan banyak sifat kimia. Pada **asam basa** yang berpindah adalah proton (ion H+). Pada **redoks** yang berpindah adalah elektron. Keduanya terjadi di tubuh setiap detik dan menentukan kestabilan serta penyerapan obat.

Cara berpikirnya: tanyakan siapa memberi, siapa menerima, dan apa akibatnya bagi muatan. Muatan menentukan kelarutan dan kemampuan menembus membran, sehingga bab ini sambungan langsung dari struktur dan ikatan.

Contoh sehari-hari membantu mengikat konsep. Asam lambung membantu mencerna dan membunuh sebagian kuman; antasida menetralkannya. Jus jeruk asam karena asam sitrat, sabun terasa licin karena bersifat basa. Di luar dapur dan kamar mandi, pH yang tepat menentukan apakah suatu injeksi nyeri saat disuntikkan, apakah obat tetap stabil di botol, dan apakah enzim di sel bekerja.

Redoks pun dekat dengan keseharian: besi berkarat, apel yang dipotong menjadi cokelat, dan baterai yang menghasilkan listrik. Semuanya adalah perpindahan elektron yang sama dengan yang terjadi saat sel membakar glukosa untuk memperoleh energi.

Perlu dibedakan pula antara kekuatan dan kepekatan, sebab dua hal ini sering dicampuradukkan. Kekuatan adalah sifat zat: seberapa rela ia melepas proton. Kepekatan adalah berapa banyak zat ada dalam volume tertentu. Keduanya bersama menentukan pH akhir. Asam asetat pekat dapat lebih korosif daripada asam klorida yang sangat encer, walaupun asam klorida tergolong kuat.

Tiga teori itu tidak saling membatalkan, melainkan memperluas cakupan. Arrhenius cukup untuk larutan air sederhana. Bronsted-Lowry menjelaskan reaksi serah terima proton, termasuk tanpa air. Lewis menjelaskan ikatan koordinasi yang tidak melibatkan proton sama sekali, seperti logam yang diikat zat penawar. Pilih teori yang paling sesuai dengan pertanyaannya.

Satu latihan kecil sangat membantu: untuk setiap reaksi yang ditemui, tandai dulu mana yang kehilangan sesuatu dan mana yang menerimanya. Bila yang berpindah adalah proton, namai pasangan asam dan basa konjugatnya. Bila yang berpindah elektron, namai oksidator dan reduktornya. Kebiasaan memberi nama ini membuat soal yang panjang menjadi sederhana.

## Teori asam basa

```visual
{"id": "teori", "jenis": "banding", "judul": "Tiga cara mendefinisikan", "baris": ["Asam", "Basa"], "panel": [{"judul": "Arrhenius", "nilai": ["menghasilkan H+", "menghasilkan OH-"], "nada": "info"}, {"judul": "Bronsted-Lowry", "nilai": ["donor proton", "akseptor proton"], "nada": "good"}, {"judul": "Lewis", "nilai": ["akseptor pasangan", "donor pasangan"], "nada": "warn"}]}
```

Menurut **Bronsted-Lowry**, asam adalah donor proton dan basa adalah penerima proton. Setiap asam yang melepas proton menjadi **basa konjugat**, dan setiap basa yang menerima proton menjadi **asam konjugat**.

```visual
{"id": "konj", "jenis": "pasangan", "judul": "Pasangan asam dan basa konjugat", "pasangan": [{"a": "HCl", "b": "Cl-"}, {"a": "H2CO3", "b": "HCO3-"}, {"a": "NH4+", "b": "NH3"}, {"a": "CH3COOH", "b": "CH3COO-"}, {"a": "H2O", "b": "OH-"}]}
```

Teori **Lewis** lebih luas: asam menerima pasangan elektron, misalnya ion logam, dan basa menyumbangkannya. Air dapat bertindak sebagai asam maupun basa, sifat yang disebut **amfoter**.

```visual
{"id": "kuat", "jenis": "banding", "judul": "Kuat atau lemah", "baris": ["Contoh", "Di air"], "panel": [{"judul": "Asam kuat", "nilai": ["HCl, HNO3", "terurai hampir penuh"], "nada": "bad"}, {"judul": "Asam lemah", "nilai": ["asetat, karbonat", "terurai sebagian"], "nada": "info"}, {"judul": "Basa kuat", "nilai": ["NaOH", "terurai hampir penuh"], "nada": "bad"}, {"judul": "Basa lemah", "nilai": ["amonia, amina", "sebagian"], "nada": "good"}]}
```

Kuat dan lemah menunjukkan seberapa banyak zat terurai, bukan seberapa pekat. Asam kuat encer tetap asam kuat, sedangkan asam lemah pekat tetap asam lemah.

Saat asam kuat dan basa kuat bereaksi terbentuk garam dan air, disebut netralisasi. Garam hasil reaksi tidak selalu netral. Garam dari asam kuat dan basa lemah, misalnya amonium klorida, membuat larutan sedikit asam, sedangkan garam dari asam lemah dan basa kuat, misalnya natrium asetat, membuat larutan sedikit basa. Ini menjelaskan mengapa larutan obat dalam bentuk garam dapat memiliki pH yang tidak netral.

Ketika membandingkan kekuatan asam, lihat kestabilan basa konjugatnya. Semakin mudah muatan negatif disebarkan, misalnya lewat resonansi pada karboksilat atau tarikan atom elektronegatif di dekatnya, semakin mudah proton dilepas dan semakin kuat asamnya. Inilah sebabnya asam karboksilat jauh lebih asam daripada alkohol.

Skala pH bersifat logaritmik sehingga perubahan kecil pada angka berarti perubahan besar pada jumlah ion. Penurunan dari 7,4 ke 7,1 kelihatan sedikit, tetapi ion hidrogen menjadi sekitar dua kali lipat. Karena itu klinisi memberi perhatian serius pada selisih yang tampak kecil di lembar hasil.

Arah reaksi asam basa cenderung menuju pembentukan asam dan basa yang lebih lemah. Dengan membandingkan pKa kedua asam, kita dapat menebak apakah proton akan berpindah. Proton bergerak dari asam yang lebih kuat ke basa yang menghasilkan asam konjugat lebih lemah. Cara ini dipakai untuk menebak apakah suatu obat akan membentuk garam dengan basa atau asam tertentu.

Pada obat dengan lebih dari satu gugus yang dapat terion, setiap gugus punya pKa sendiri. Pada pH tertentu molekul dapat membawa muatan positif dan negatif sekaligus, disebut zwitterion, seperti pada asam amino. Sifat larut dan penembusan membrannya menjadi lebih rumit daripada obat dengan satu gugus.

Pengukuran pH memakai elektroda yang harus dikalibrasi dengan larutan penyangga baku sebelum digunakan. Kertas indikator hanya memberi perkiraan. Suhu memengaruhi hasil, sehingga pengukuran yang teliti mencatat suhu larutan dan memakai alat dengan koreksi suhu.

Air murni sendiri terurai sangat sedikit menjadi ion hidrogen dan hidroksida, dan hasil kali keduanya tetap pada suhu tertentu. Bila satu naik, yang lain harus turun. Inilah alasan pH dan pOH selalu berpasangan, serta alasan larutan basa tetap mengandung sedikit ion hidrogen.

## pH dan pKa

```visual
{"id": "ph", "jenis": "alur", "judul": "Skala pH", "langkah": [{"t": "pH di bawah 7", "d": "asam", "nada": "bad"}, {"t": "pH 7 (25 °C)", "d": "netral", "nada": "good"}, {"t": "pH di atas 7", "d": "basa", "nada": "info"}, {"t": "Turun 1 satuan", "d": "H+ sepuluh kali", "nada": "warn"}]}
```

**pH** adalah logaritma negatif kadar ion hidrogen, sehingga setiap satu satuan berarti perbedaan sepuluh kali. Pada suhu dua puluh lima derajat, pH netral adalah tujuh dan jumlah pH dengan pOH adalah empat belas.

```visual
{"id": "kalk_ph", "jenis": "kalkulator", "judul": "pH asam kuat", "input": [{"k": "c", "l": "Kadar HCl", "v": 10, "u": "mmol/L"}], "langkah": [], "hasil": {"l": "pH", "f": "3-log(c)/log(10)", "u": "", "catatan": "Untuk asam kuat monoprotik encer."}, "contoh": [{"nama": "100 mmol/L", "nilai": {"c": 100}}]}
```

**pKa** menyatakan kekuatan asam: makin kecil pKa, makin kuat asamnya. Bila pH sama dengan pKa, separuh molekul berada dalam bentuk asam dan separuh dalam bentuk basa konjugatnya.

```visual
{"id": "ion", "jenis": "tahap", "judul": "Ionisasi menurut pH (asam lemah)", "tahap": [{"label": "1", "judul": "pH < pKa", "nada": "good", "butir": ["dominan netral"]}, {"label": "2", "judul": "pH = pKa", "nada": "warn", "butir": ["separuh-separuh"]}, {"label": "3", "judul": "pH > pKa", "nada": "bad", "butir": ["dominan ion"]}]}
```

```visual
{"id": "kasus_asam", "jenis": "pohon", "judul": "Di mana obat asam lemah lebih mudah diserap?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Lambung pH sekitar 2, pKa 4,4?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Dominan netral", "alasan": "Lebih mudah menembus lipid.", "nada": "good"}, "c": {"tanya": "Usus pH sekitar 6,4?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Dominan ion", "alasan": "Luas permukaan tetap membantu.", "nada": "info"}, "e": {"hasil": "Hitung dulu selisih pH-pKa", "alasan": "Jangan menebak.", "nada": "warn"}}}
```

Basa lemah berperilaku sebaliknya: pada pH di bawah pKa asam konjugatnya, ia dominan terion (bermuatan). Bentuk netral lebih mudah menembus membran lipid, sedangkan bentuk ion lebih larut air.

Rumus Henderson-Hasselbalch menghubungkan pH dengan pKa dan perbandingan basa terhadap asam: pH sama dengan pKa ditambah logaritma perbandingan itu. Bila basa sepuluh kali lebih banyak, pH satu satuan di atas pKa; bila asam sepuluh kali lebih banyak, satu satuan di bawahnya. Dua satuan berarti perbandingan seratus kali, sehingga hampir seluruh molekul berada pada satu bentuk.

Fenomena penjebakan ion terjadi ketika obat menyeberang dalam bentuk netral lalu berubah menjadi ion di sisi lain dengan pH berbeda sehingga sulit kembali. Prinsip ini dipakai pada keracunan tertentu dengan mengubah pH urine agar lebih banyak zat terbuang, hanya di bawah pengawasan medis.

Di lambung yang asam, asam lemah seperti asam asetilsalisilat sebagian besar tidak terion sehingga dapat menembus dinding. Namun penyerapan total juga ditentukan luas permukaan dan lama tinggal, sehingga usus tetap menjadi tempat penyerapan utama bagi banyak obat. Jadi pKa dan pH memberi arah, bukan jawaban tunggal.

Membuat penyangga berarti memilih pasangan dengan pKa mendekati pH tujuan, lalu mengatur perbandingannya dengan rumus Henderson-Hasselbalch, kemudian memeriksa pH dengan alat ukur dan menyesuaikannya. Hitungan hanya memberi perkiraan karena kadar tinggi dan garam lain dapat menggeser hasil.

Tubuh juga memiliki banyak sumber asam setiap hari dari metabolisme. Sebagian besar berupa CO2 yang dibuang paru, sebagian kecil asam tetap dari protein yang harus dikeluarkan ginjal. Bila produksi asam melonjak, misalnya saat syok dengan penumpukan laktat, penyangga terpakai lebih cepat daripada dapat diganti.

## Larutan penyangga

```visual
{"id": "buffer", "jenis": "skema", "judul": "Cara penyangga bekerja: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"H+ datang\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tambah asam</text></g><g data-tip=\"menangkap\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Basa konjugat</text></g><g data-tip=\"nyaris tetap\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pH</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga langkah"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"H+ datang\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tambah asam</text></g><g data-tip=\"menangkap\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Basa konjugat</text></g><g data-tip=\"nyaris tetap\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pH</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "bad", "butir": ["Gangguan"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"H+ datang\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tambah asam</text></g><g data-tip=\"menangkap\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Basa konjugat</text></g><g data-tip=\"nyaris tetap\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pH</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Diubah menjadi asam lemah"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"H+ datang\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tambah asam</text></g><g data-tip=\"menangkap\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Basa konjugat</text></g><g data-tip=\"nyaris tetap\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pH</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Perubahan kecil"]}]}
```

**Penyangga** terdiri atas asam lemah dan basa konjugatnya (atau sebaliknya). Saat asam ditambahkan, basa konjugat menangkapnya; saat basa ditambahkan, asam lemah melepaskan proton. Kapasitas terbesar saat pH dekat pKa dan kadar kedua komponen tinggi.

```visual
{"id": "kalk_hh", "jenis": "kalkulator", "judul": "Henderson-Hasselbalch", "input": [{"k": "p", "l": "pKa x10", "v": 61, "u": ""}, {"k": "a", "l": "Basa (mmol/L)", "v": 24, "u": ""}, {"k": "b", "l": "Asam (mmol/L x10)", "v": 12, "u": ""}], "langkah": [], "hasil": {"l": "pH", "f": "p/10+log(a*10/b)/log(10)", "u": "", "catatan": "Contoh sistem bikarbonat."}, "contoh": [{"nama": "asidosis", "nilai": {"a": 12}}]}
```

```visual
{"id": "darah", "jenis": "pasangan", "judul": "Penyangga tubuh", "pasangan": [{"a": "Darah", "b": "bikarbonat"}, {"a": "Sel", "b": "protein dan fosfat"}, {"a": "Urine", "b": "fosfat dan amonia"}, {"a": "Paru", "b": "mengatur CO2"}, {"a": "Ginjal", "b": "mengatur bikarbonat"}]}
```

Darah dijaga pada pH sekitar 7,35 sampai 7,45 terutama oleh sistem bikarbonat bersama paru dan ginjal. Paru bekerja dalam menit dengan mengubah pembuangan CO2, ginjal dalam jam sampai hari dengan mengatur bikarbonat dan proton.

> [!klinis] pH darah sempit
> Penyimpangan kecil sudah mengganggu kerja enzim, irama jantung, dan kesadaran.

Penyangga fosfat dan asetat banyak dipakai dalam sediaan farmasi untuk menjaga pH agar obat stabil dan nyaman. Pemilihannya memperhatikan pKa yang dekat dengan pH sasaran, ketidakbereaksian dengan bahan lain, dan keamanan pada rute pemberian. Larutan injeksi yang terlalu asam atau basa dapat menimbulkan nyeri dan radang vena.

Protein juga bertindak sebagai penyangga karena memiliki gugus yang dapat menerima atau melepas proton, dan hemoglobin berperan besar dalam mengangkut sebagian asam yang dihasilkan jaringan menuju paru.

```visual
{"id": "gas", "jenis": "alur", "judul": "Membaca gas darah", "langkah": [{"t": "Lihat pH", "d": "asam atau basa", "nada": "bad"}, {"t": "Lihat CO2", "d": "sisi paru", "nada": "warn"}, {"t": "Lihat bikarbonat", "d": "sisi ginjal/metabolik", "nada": "info"}, {"t": "Nilai kompensasi", "d": "", "nada": "good"}]}
```

Urutan membaca ini melindungi dari kesimpulan terburu-buru. Seorang pasien dapat memiliki pH normal tetapi CO2 dan bikarbonat sama-sama menyimpang, yang menandakan ada dua gangguan yang saling menutupi. Angka normal pada satu parameter tidak pernah cukup untuk menyatakan semuanya baik.

Kapasitas penyangga ada batasnya. Bila asam atau basa yang ditambahkan melebihi persediaan komponen penyangga, pH akan berubah tajam. Ginjal yang gagal, misalnya, kehilangan sebagian kemampuan menambah bikarbonat, sehingga asidosis mudah muncul dan menetap pada penyakit ginjal lanjut.

Karbon dalam senyawa organik dapat memiliki bilangan oksidasi dari sangat rendah seperti pada metana sampai tinggi seperti pada karbon dioksida. Urutan alkana, alkohol, aldehida, asam karboksilat, dan karbon dioksida menggambarkan tingkat oksidasi yang meningkat, sebuah peta yang akan dipakai pada bab reaksi organik.

Sebuah penyangga yang baik juga tidak boleh mengganggu tujuan pemakaiannya. Fosfat misalnya dapat mengendapkan kalsium pada campuran tertentu, sehingga pemilihan bahan perlu melihat semua isi sediaan, bukan hanya angka pH yang ingin dicapai.

## Bilangan oksidasi

```visual
{"id": "bil", "jenis": "banding", "judul": "Aturan bilangan oksidasi", "baris": ["Nilai"], "panel": [{"judul": "Unsur bebas", "nilai": ["0"], "nada": "info"}, {"judul": "Ion tunggal", "nilai": ["sama muatan"], "nada": "good"}, {"judul": "Oksigen", "nilai": ["umumnya -2"], "nada": "warn"}, {"judul": "Hidrogen", "nilai": ["umumnya +1"], "nada": "bad"}]}
```

**Bilangan oksidasi** adalah muatan semu yang dipakai untuk menghitung perpindahan elektron. Jumlah seluruh bilangan oksidasi dalam molekul netral adalah nol, dan dalam ion sama dengan muatan ionnya.

```visual
{"id": "kalk_bo", "jenis": "kalkulator", "judul": "Bilangan oksidasi atom pusat", "input": [{"k": "o", "l": "Jumlah O", "v": 4, "u": ""}, {"k": "h", "l": "Jumlah H", "v": 2, "u": ""}, {"k": "q", "l": "Muatan ion", "v": 0, "u": ""}], "langkah": [], "hasil": {"l": "Atom pusat", "f": "q+2*o-h", "u": "", "catatan": "Contoh S pada H2SO4."}, "contoh": [{"nama": "sulfat", "nilai": {"h": 0, "q": -2}}]}
```

Kenaikan bilangan oksidasi berarti oksidasi, penurunan berarti reduksi. Besi dapat berada pada keadaan dua atau tiga, dan hanya bentuk tertentu yang mudah diserap usus.

Mengikuti urutan aturan membantu menghindari keliru. Mulailah dari unsur bebas dan ion tunggal, lalu tetapkan golongan satu dan dua, kemudian fluor, hidrogen, oksigen, dan terakhir atom yang belum diketahui dihitung dari jumlah total. Ada pengecualian, misalnya oksigen dalam peroksida bernilai minus satu dan hidrogen dalam hidrida logam bernilai minus satu.

```visual
{"id": "urut_bo", "jenis": "tahap", "judul": "Urutan menetapkan bilangan oksidasi", "tahap": [{"label": "1", "judul": "Unsur dan ion tunggal", "nada": "info", "butir": ["0 atau muatan"]}, {"label": "2", "judul": "F, H, O", "nada": "warn", "butir": ["-1, +1, -2"]}, {"label": "3", "judul": "Atom sisa", "nada": "good", "butir": ["dari jumlah total"]}]}
```

Latihlah pada senyawa yang sering dijumpai seperti air, karbon dioksida, asam sulfat, kalium permanganat, dan hidrogen peroksida. Setelah beberapa contoh, polanya terlihat dan sebagian besar dapat ditentukan di luar kepala.

Bilangan oksidasi hanya alat pembukuan, bukan muatan nyata di atom pada ikatan kovalen. Namun alat ini sangat berguna untuk menyetarakan reaksi redoks dan mengenali zat mana yang berubah. Pada reaksi antara besi dan oksigen, besi naik dari nol menjadi tiga, sedangkan oksigen turun dari nol menjadi minus dua.

Etanol adalah contoh yang dekat: hati mengoksidasinya menjadi asetaldehida lalu asam asetat. Asetaldehida inilah yang menimbulkan banyak gejala tidak enak, dan obat yang menghambat tahap kedua membuat penderita ketergantungan alkohol merasa sangat tidak nyaman bila minum.

## Reaksi redoks

```visual
{"id": "redoks", "jenis": "skema", "judul": "Redoks: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"teroksidasi\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Donor</text></g><g data-tip=\"berpindah\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Elektron</text></g><g data-tip=\"tereduksi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Penerima</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Selalu berpasangan"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"teroksidasi\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Donor</text></g><g data-tip=\"berpindah\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Elektron</text></g><g data-tip=\"tereduksi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Penerima</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "warn", "butir": ["Kehilangan elektron"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"teroksidasi\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Donor</text></g><g data-tip=\"berpindah\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Elektron</text></g><g data-tip=\"tereduksi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Penerima</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "info", "butir": ["Tak hilang begitu saja"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"teroksidasi\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Donor</text></g><g data-tip=\"berpindah\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Elektron</text></g><g data-tip=\"tereduksi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Penerima</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Mendapat elektron"]}]}
```

**Oksidasi** adalah kehilangan elektron dan **reduksi** adalah mendapat elektron. Keduanya selalu terjadi bersama. Dalam kimia organik, oksidasi sering terlihat sebagai penambahan oksigen atau pelepasan hidrogen.

```visual
{"id": "agen", "jenis": "banding", "judul": "Oksidator dan reduktor", "baris": ["Perannya", "Nasibnya"], "panel": [{"judul": "Oksidator", "nilai": ["mengambil elektron", "tereduksi"], "nada": "bad"}, {"judul": "Reduktor", "nilai": ["memberi elektron", "teroksidasi"], "nada": "good"}]}
```

```visual
{"id": "obat", "jenis": "alur", "judul": "Redoks di farmasi", "langkah": [{"t": "Vitamin C", "d": "antioksidan", "nada": "good"}, {"t": "Adrenalin teroksidasi", "d": "berubah warna", "nada": "warn"}, {"t": "Kemasan gelap", "d": "kurangi cahaya", "nada": "info"}, {"t": "Antiseptik peroksida", "d": "oksidator", "nada": "bad"}]}
```

**Antioksidan** melindungi dengan lebih dahulu teroksidasi. Vitamin C dan E adalah contoh di tubuh, sedangkan bahan antioksidan dalam sediaan menjaga obat agar tidak rusak.

> [!warning] Cahaya dan udara
> Perubahan warna sediaan dapat berarti obat telah teroksidasi; jangan dipakai bila menyimpang dari keterangan pabrik.

Dalam sel, elektron dari makanan dibawa oleh molekul pembawa menuju rantai pernapasan di mitokondria dan akhirnya diterima oksigen menjadi air, sambil membentuk energi. Sebagian kecil elektron lolos dan membentuk radikal bebas, yang dikendalikan enzim dan antioksidan. Bila pembentukannya melebihi pertahanan, terjadi stres oksidatif yang ikut berperan pada kerusakan jaringan.

Metabolisme obat di hati banyak memakai reaksi oksidasi oleh sitokrom P450. Hasilnya bisa tidak aktif, tetap aktif, atau pada beberapa obat menjadi zat beracun, misalnya sebagian kecil parasetamol yang dinetralkan glutation. Saat glutation habis akibat dosis berlebih, zat beracun itu merusak hati.

```visual
{"id": "p450", "jenis": "banding", "judul": "Nasib obat teroksidasi", "baris": ["Contoh hasil"], "panel": [{"judul": "Tak aktif", "nilai": ["mudah dibuang"], "nada": "good"}, {"judul": "Tetap aktif", "nilai": ["efek lebih lama"], "nada": "info"}, {"judul": "Beracun", "nilai": ["perlu glutation"], "nada": "bad"}]}
```

Obat lain yang menghambat atau memacu enzim tersebut dapat mengubah kadar obat secara nyata, sehingga riwayat seluruh obat dan jamu perlu ditanyakan sebelum menambah resep.

Menyetarakan reaksi redoks dilakukan dengan memisahkan setengah reaksi oksidasi dan reduksi, menyeimbangkan atom, menambahkan air dan ion hidrogen bila perlu, lalu menyamakan jumlah elektron di kedua setengah sebelum digabung. Jumlah elektron yang dilepas harus sama persis dengan yang diterima.

Titrasi redoks, seperti penetapan vitamin C dengan iodin, memakai prinsip ini untuk mengukur kadar. Perubahan warna indikator menandai titik ketika seluruh zat yang diperiksa sudah bereaksi.

Pada akhirnya, baik asam basa maupun redoks sama-sama soal keseimbangan. Tubuh tidak menghindari asam atau oksidasi, sebab keduanya bagian dari kehidupan; yang dijaga adalah agar lajunya sebanding dengan kemampuan membuang dan menetralkannya.

Reaksi redoks juga dipakai pada alat ukur gula darah: enzim mengoksidasi glukosa, elektron yang dilepas diubah menjadi arus listrik atau perubahan warna, lalu dibaca sebagai kadar. Memahami prinsipnya menjelaskan mengapa zat pereduksi kuat tertentu dapat mengganggu hasil pembacaan.

## Penerapan: kembali ke napas cepat

Tubuh menumpuk asam keton sehingga bikarbonat terpakai dan pH turun. Paru membuang CO2 lebih banyak untuk mengurangi asam karbonat, sehingga napas menjadi dalam. Kompensasi ini meredam tetapi tidak menghilangkan penyebab.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: napas cepat", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Pasien diabetes napas dalam, pH 7,15, HCO3 8. Langkah membaca?", "opsi": [{"t": "Asidosis metabolik, napas sebagai kompensasi", "ke": "b"}, {"t": "Alkalosis karena napas cepat", "ke": "x1"}, {"t": "Hanya cemas", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "pH rendah berarti asam.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Angka menunjukkan gangguan nyata.", "nada": "bad"}, "b": {"tanya": "Mengapa napas cepat membantu?", "opsi": [{"t": "CO2 dibuang sehingga asam karbonat turun", "ke": "c"}, {"t": "Menambah bikarbonat lewat paru", "ke": "x3"}]}, "x3": {"hasil": "Keliru", "alasan": "Paru mengatur CO2, ginjal bikarbonat.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Tetap obati penyebab: ketoasidosis.", "nada": "good"}}}
```

Memahami penyebab juga menentukan urutan tindakan: pada ketoasidosis, cairan, insulin, dan pemantauan kalium jauh lebih penting daripada memberikan bikarbonat secara rutin.

Pada pasien ini napas dalam justru tanda tubuh sedang berusaha, sehingga menekannya dengan obat penenang akan berbahaya.

Dari sisi pasien, penjelasan yang sederhana sering cukup: tubuhnya sedang membuang kelebihan asam lewat napas, dan pengobatan akan menghentikan produksi asam tersebut sehingga napasnya kembali tenang.

## Sudut Dokter

Dokter membaca gas darah secara berurutan: pH, lalu CO2 dan bikarbonat, lalu kompensasi dan celah anion, sambil mengobati penyebabnya, bukan hanya angkanya.

Ketercampuran obat injeksi sering ditentukan pH: dua larutan yang masing-masing jernih dapat mengendap bila dicampur dalam satu selang karena perubahan bentuk terion menjadi netral yang sukar larut.

Ia juga menjelaskan pada pasien mengapa beberapa obat tidak boleh diminum bersamaan dengan antasida, karena perubahan pH lambung mengubah bentuk obat dan jumlah yang diserap.

## Sudut Apoteker

Apoteker memperhatikan pH sediaan, ketercampuran obat injeksi, pembentukan garam, antioksidan, dan cara simpan yang mencegah penguraian.

Ia juga memberi tahu pasien cara menyimpan obat: botol tertutup rapat, terlindung dari cahaya bila diminta, dan tidak di kamar mandi yang lembap.

## Pola kasus high-yield {highyield}

- pH turun satu: ion hidrogen sepuluh kali.
- pH sama pKa: separuh terion.
- Asidosis metabolik: napas dalam.
- Oksidator menjadi tereduksi.
- Perubahan warna: curiga oksidasi.

## Flashcard {kartu}

- [teori asam basa] Apa asam menurut Bronsted Lowry? :: Donor proton (H+)
- [teori asam basa] Apa basa menurut Bronsted Lowry? :: Akseptor proton (penerima)
- [teori asam basa] Apa asam menurut teori Lewis? :: Akseptor pasangan elektron
- [teori asam basa] Apa basa konjugat dari HCl? :: Ion klorida Cl
- [teori asam basa] Apa sifat air ganda ini? :: Amfoter (asam basa)
- [teori asam basa] Apa arti asam kuat sebenarnya? :: Terurai hampir penuh
- [teori asam basa] Apa contoh asam lemah umum? :: Asam asetat (cuka)
- [teori asam basa] Apa asam konjugat dari amonia? :: Ion amonium NH4
- [pH dan pKa] Apa definisi pH larutan asam? :: Minus log ion H
- [pH dan pKa] Apa arti pKa makin kecil? :: Asam makin kuat
- [pH dan pKa] Apa jumlah pH dan pOH? :: Empat belas (25C)
- [pH dan pKa] Apa arti pH sama pKa? :: Separuh terion (sama)
- [pH dan pKa] Apa beda satu satuan pH? :: Sepuluh kali H
- [pH dan pKa] Apa bentuk mudah menembus membran? :: Bentuk netral (tanpa muatan)
- [pH dan pKa] Apa kondisi asam lemah netral? :: pH di bawah pKa
- [pH dan pKa] Apa pH lambung kosong kira? :: Sekitar satu dua
- [larutan penyangga] Apa komponen sebuah larutan penyangga? :: Asam lemah konjugatnya
- [larutan penyangga] Apa penyangga utama darah manusia? :: Sistem bikarbonat (HCO3)
- [larutan penyangga] Apa rentang normal pH darah? :: 7,35 sampai 7,45
- [larutan penyangga] Apa organ pengatur karbon dioksida? :: Paru (ventilasi)
- [larutan penyangga] Apa organ pengatur bikarbonat tubuh? :: Ginjal (lambat)
- [larutan penyangga] Apa saat kapasitas penyangga maksimal? :: pH dekat pKa
- [larutan penyangga] Apa rumus hubungan pH pKa? :: Henderson Hasselbalch
- [larutan penyangga] Apa kompensasi asidosis metabolik tubuh? :: Napas cepat dalam
- [bilangan oksidasi] Apa bilangan oksidasi unsur bebas? :: Nol (0)
- [bilangan oksidasi] Apa bilangan oksidasi oksigen umum? :: Minus dua
- [bilangan oksidasi] Apa bilangan oksidasi hidrogen umum? :: Plus satu
- [bilangan oksidasi] Apa jumlah bilangan molekul netral? :: Nol (seimbang)
- [bilangan oksidasi] Apa bilangan belerang asam sulfat? :: Plus enam
- [bilangan oksidasi] Apa jumlah bilangan suatu ion? :: Sama muatan ion
- [bilangan oksidasi] Apa bilangan ion natrium tunggal? :: Plus satu
- [bilangan oksidasi] Apa arti bilangan oksidasi naik? :: Terjadi oksidasi
- [reaksi redoks] Apa proses kehilangan elektron disebut? :: Oksidasi (lepas)
- [reaksi redoks] Apa proses menerima elektron disebut? :: Reduksi (terima)
- [reaksi redoks] Apa peran zat oksidator itu? :: Mengambil elektron lain
- [reaksi redoks] Apa nasib akhir sebuah oksidator? :: Tereduksi (menerima)
- [reaksi redoks] Apa cara kerja antioksidan sebenarnya? :: Teroksidasi lebih dahulu
- [reaksi redoks] Apa vitamin antioksidan larut air? :: Vitamin C (askorbat)
- [reaksi redoks] Apa vitamin antioksidan larut lemak? :: Vitamin E (tokoferol)
- [reaksi redoks] Apa tanda sediaan mungkin teroksidasi? :: Perubahan warna obat
