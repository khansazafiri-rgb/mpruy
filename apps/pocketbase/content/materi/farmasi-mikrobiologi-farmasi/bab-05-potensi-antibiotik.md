<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan mengapa potensi antibiotik diuji secara hayati.
- Menjalankan prinsip metode difusi agar dan rancangan dua dosis.
- Menjelaskan metode turbidimetri dan perbedaannya.
- Menangani baku pembanding dengan benar.
- Menghitung potensi dari zona atau serapan dan menilai kesahihannya.

## Kasus pembuka

Bagian mutu sebuah pabrik menerima hasil untuk satu bets salep gentamisin. Uji kimia menyatakan kadar 101 persen dari label, tetapi uji mikrobiologi hanya 74 persen. Manajer produksi ingin segera meluluskan bets karena "kadarnya pas". Apoteker penanggung jawab menahan bets tersebut.

Mengapa dua angka itu bisa berbeda sejauh itu? Dan mana yang lebih menggambarkan manfaat salep bagi pasien?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Uji potensi", "d": "mengukur daya, bukan hanya kadar", "anak": [{"t": "Prinsip", "d": "hayati", "anak": [{"t": "Respons"}]}, {"t": "Difusi", "d": "zona", "anak": [{"t": "Silinder"}]}, {"t": "Turbidi", "d": "kekeruhan", "anak": [{"t": "Serapan"}]}, {"t": "Baku", "d": "pembanding", "anak": [{"t": "BPFI"}]}, {"t": "Hitung", "d": "persen", "anak": [{"t": "Kurva"}]}]}}
```

Sebuah antibiotik diberikan untuk menahan atau membunuh kuman. **Potensi** adalah daya itu, diukur dengan membandingkan respons kuman terhadap sampel dengan respons terhadap **baku pembanding** yang dayanya sudah diketahui. Bab ini membahas dasar, dua metode utama, cara menghitung, dan cara memutuskan hasil.

Bayangkan membeli lampu yang di kotaknya tertulis sepuluh watt. Menimbang lampu tidak akan memberi tahu seberapa terang ia menyala; satu-satunya cara adalah menyalakannya dan membandingkannya dengan lampu acuan. Uji potensi bekerja serupa: antibiotik "dinyalakan" terhadap kuman uji lalu dibandingkan dengan baku.

Cara ini sudah lama dipakai sejak antibiotik pertama dihasilkan dari kapang, ketika struktur kimianya belum diketahui. Kini banyak antibiotik ditetapkan secara kimia karena lebih cepat dan teliti, tetapi uji hayati tetap diperlukan untuk bahan yang komposisinya rumit dan untuk memastikan daya nyata sediaan.

Ada satu kebiasaan berpikir yang berguna sepanjang bab ini: setiap angka potensi adalah hasil perbandingan, bukan hasil pengukuran mutlak. Kalau pembandingnya salah, kumannya berubah, atau perlakuannya tidak seimbang, angka yang keluar tetap tampak meyakinkan tetapi keliru. Karena itu sebagian besar aturan uji sebenarnya adalah cara menjaga agar perbandingan tetap adil.

Uji potensi dipakai pada bahan baku yang datang dari pemasok, pada produk jadi sebelum diluluskan, dan pada contoh stabilitas yang disimpan berbulan-bulan. Ketiganya menjawab pertanyaan berbeda: apakah bahan yang dibeli layak dipakai, apakah bets yang dibuat sesuai, dan apakah produk bertahan sampai tanggal kedaluwarsa.

## Prinsip uji potensi

```visual
{"id": "kimia", "jenis": "banding", "judul": "Uji kimia dan uji hayati", "baris": ["Mengukur", "Lemah"], "panel": [{"judul": "KCKT / kimia", "nilai": ["jumlah molekul", "tak melihat daya"], "nada": "info"}, {"judul": "Mikrobiologi", "nilai": ["aktivitas terhadap kuman", "lambat, variasi besar"], "nada": "warn"}]}
```

Uji kimia seperti kromatografi mengukur banyaknya molekul tertentu. Uji mikrobiologi mengukur apa yang sebenarnya dilakukan sediaan terhadap kuman. Keduanya dapat berbeda bila sebagian bahan terurai menjadi bentuk yang masih terbaca secara kimia tetapi kehilangan daya, atau bila zat aktif terdiri dari beberapa komponen dengan daya berbeda.

```visual
{"id": "hasil", "jenis": "banding", "judul": "Kapan uji hayati dipakai", "baris": ["Alasan"], "panel": [{"judul": "Campuran komponen", "nilai": ["gentamisin: beberapa isomer"], "nada": "good"}, {"judul": "Bahan alami rumit", "nilai": ["struktur tak seragam"], "nada": "info"}, {"judul": "Cek aktivitas", "nilai": ["setelah penyimpanan"], "nada": "warn"}, {"judul": "Uji kimia tak mewakili", "nilai": ["bentuk tak aktif ikut terukur"], "nada": "bad"}]}
```

Gentamisin adalah campuran beberapa komponen. Komposisi yang bergeser dapat mengubah daya walau jumlah totalnya sama. Oleh sebab itu sejumlah antibiotik masih ditetapkan potensinya secara mikrobiologi menurut farmakope.

```visual
{"id": "syarat", "jenis": "pasangan", "judul": "Unsur uji potensi", "pasangan": [{"a": "Kuman uji", "b": "peka dan konsisten"}, {"a": "Media", "b": "komposisi baku"}, {"a": "Baku pembanding", "b": "potensi diketahui"}, {"a": "Dapar", "b": "pH tetap"}, {"a": "Inokulum", "b": "jumlah sel tetap"}, {"a": "Kontrol", "b": "memastikan sistem berjalan"}]}
```

Prinsipnya perbandingan. Sampel dan baku diperlakukan sama: media sama, kuman sama, waktu sama. Variasi yang tak terhindarkan, misalnya kuman yang sedikit lebih aktif hari ini, mengenai keduanya sehingga saling meniadakan.

Kuman uji dipilih karena peka, tumbuh cepat dan konsisten, serta responsnya sebanding dengan kadar. Biakan dipelihara dari sumber baku dengan jumlah pindah tanam dibatasi agar sifatnya tidak berubah.

> [!klinis] Potensi bukan khasiat klinis
> Potensi mengukur daya pada kondisi uji. Khasiat pada pasien juga bergantung pada dosis, penetrasi, dan kuman penyebab.

Uji potensi berbeda dari uji kepekaan pasien. Pada uji kepekaan, kuman pasien yang belum diketahui diuji terhadap obat yang mutunya dianggap baik. Pada uji potensi, kumannya sudah diketahui dan peka, sedangkan yang belum diketahui adalah mutu obat. Alatnya mirip, tetapi pertanyaannya terbalik.

Variasi biologis membuat satu cawan tidak cukup. Jumlah ulangan, cawan, dan hari pengujian ditentukan agar galat baku hasil berada dalam batas yang ditetapkan. Makin besar variasi, makin banyak ulangan diperlukan. Perencanaan ini bagian dari validasi metode, bersama kekhususan, ketelitian, ketepatan, rentang linear, dan ketahanan terhadap perubahan kecil.

Media yang dipakai harus memiliki komposisi dan pH sesuai monografi, sebab daya sebagian antibiotik berubah besar oleh pH. Aminoglikosida, misalnya, lebih aktif pada suasana agak basa, sehingga dapar dan media yang tidak tepat dapat menggeser zona walaupun kadarnya sama. Ion logam tertentu dalam media juga dapat mengubah kerja obat.

Inokulum disiapkan dari biakan segar dan diencerkan sampai memberi kekeruhan baku. Terlalu padat mengecilkan zona sampai sulit dibedakan, terlalu encer membuat zona melebar dan tepinya kabur. Jumlah yang tepat dicari lewat percobaan pendahuluan dan dicatat agar sama dari hari ke hari.

## Metode difusi agar

```visual
{"id": "silinder", "jenis": "alur", "judul": "Difusi agar silinder-lempeng", "langkah": [{"t": "Lapis dasar agar", "d": "", "nada": "info"}, {"t": "Lapis inokulum", "d": "kuman uji", "nada": "good"}, {"t": "Pasang silinder", "d": "jarak sama", "nada": "warn"}, {"t": "Isi larutan", "d": "S dan U", "nada": "good"}, {"t": "Inkubasi dan ukur", "d": "zona mm", "nada": "bad"}]}
```

Pada cara silinder-lempeng, lapisan agar dasar dituang, lalu lapisan agar yang sudah dicampur kuman uji. Silinder kecil diletakkan di atasnya pada posisi yang sama jaraknya, diisi larutan, dan cawan diinkubasi. Antibiotik meresap dan membentuk **zona hambat**. Cara lain memakai sumur yang dilubangi atau cakram.

```visual
{"id": "zona", "jenis": "kurva", "judul": "Zona terhadap log kadar", "kualitatif": true, "x": {"min": 0, "max": 3, "label": "log kadar"}, "y": {"min": 10, "max": 30, "label": "zona mm"}, "seri": [{"nama": "baku", "nada": "good", "titik": [[0.3, 13], [0.9, 17], [1.5, 21], [2.1, 25]]}]}
```

Dalam rentang tertentu, diameter zona kira-kira linear terhadap **logaritma** kadar. Itulah sebabnya kadar baku dibuat bertingkat dengan kelipatan tetap, misalnya dua atau empat kali.

```visual
{"id": "rancang", "jenis": "skema", "judul": "Rancangan 2x2: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 95\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"baku dosis tinggi\"><rect x=\"10\" y=\"10\" width=\"80\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"50.0\" y=\"29.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">S tinggi</text></g><g data-tip=\"baku dosis rendah\"><rect x=\"100\" y=\"10\" width=\"80\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"140.0\" y=\"29.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">S rendah</text></g><g data-tip=\"sampel dosis tinggi\"><rect x=\"10\" y=\"55\" width=\"80\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"50.0\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">U tinggi</text></g><g data-tip=\"sampel dosis rendah\"><rect x=\"100\" y=\"55\" width=\"80\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"140.0\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">U rendah</text></g></svg>", "tab": "Semua", "nada": "info", "butir": ["Empat larutan"]}, {"judul": "SH", "svg": "<svg viewBox=\"0 0 360 95\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"baku dosis tinggi\"><rect x=\"10\" y=\"10\" width=\"80\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"50.0\" y=\"29.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">S tinggi</text></g><g data-tip=\"baku dosis rendah\"><rect x=\"100\" y=\"10\" width=\"80\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"140.0\" y=\"29.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">S rendah</text></g><g data-tip=\"sampel dosis tinggi\"><rect x=\"10\" y=\"55\" width=\"80\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"50.0\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">U tinggi</text></g><g data-tip=\"sampel dosis rendah\"><rect x=\"100\" y=\"55\" width=\"80\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"140.0\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">U rendah</text></g></svg>", "tab": "SH", "nada": "good", "butir": ["Baku tinggi"]}, {"judul": "SL", "svg": "<svg viewBox=\"0 0 360 95\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"baku dosis tinggi\"><rect x=\"10\" y=\"10\" width=\"80\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"50.0\" y=\"29.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">S tinggi</text></g><g data-tip=\"baku dosis rendah\"><rect x=\"100\" y=\"10\" width=\"80\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"140.0\" y=\"29.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">S rendah</text></g><g data-tip=\"sampel dosis tinggi\"><rect x=\"10\" y=\"55\" width=\"80\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"50.0\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">U tinggi</text></g><g data-tip=\"sampel dosis rendah\"><rect x=\"100\" y=\"55\" width=\"80\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"140.0\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">U rendah</text></g></svg>", "tab": "SL", "nada": "info", "butir": ["Baku rendah"]}, {"judul": "UH", "svg": "<svg viewBox=\"0 0 360 95\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"baku dosis tinggi\"><rect x=\"10\" y=\"10\" width=\"80\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"50.0\" y=\"29.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">S tinggi</text></g><g data-tip=\"baku dosis rendah\"><rect x=\"100\" y=\"10\" width=\"80\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"140.0\" y=\"29.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">S rendah</text></g><g data-tip=\"sampel dosis tinggi\"><rect x=\"10\" y=\"55\" width=\"80\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"50.0\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">U tinggi</text></g><g data-tip=\"sampel dosis rendah\"><rect x=\"100\" y=\"55\" width=\"80\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"140.0\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">U rendah</text></g></svg>", "tab": "UH", "nada": "warn", "butir": ["Uji tinggi"]}, {"judul": "UL", "svg": "<svg viewBox=\"0 0 360 95\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"baku dosis tinggi\"><rect x=\"10\" y=\"10\" width=\"80\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"50.0\" y=\"29.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">S tinggi</text></g><g data-tip=\"baku dosis rendah\"><rect x=\"100\" y=\"10\" width=\"80\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"140.0\" y=\"29.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">S rendah</text></g><g data-tip=\"sampel dosis tinggi\"><rect x=\"10\" y=\"55\" width=\"80\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"50.0\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">U tinggi</text></g><g data-tip=\"sampel dosis rendah\"><rect x=\"100\" y=\"55\" width=\"80\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"140.0\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">U rendah</text></g></svg>", "tab": "UL", "nada": "bad", "butir": ["Uji rendah"]}]}
```

Rancangan sederhana memakai dua kadar baku dan dua kadar sampel dalam satu cawan, sehingga variasi antar cawan teredam. Posisi silinder diatur berselang-seling agar pengaruh letak merata. Beberapa cawan diulang lalu dirata-rata.

Ketebalan agar, jumlah kuman, suhu, dan waktu dari pengisian sampai inkubasi memengaruhi ukuran zona. Penundaan inkubasi pada sebagian cawan membuat difusi mendahului pertumbuhan dan zona melebar.

```visual
{"id": "sumber", "jenis": "banding", "judul": "Sumber variasi", "baris": ["Akibat"], "panel": [{"judul": "Ketebalan agar", "nilai": ["zona berubah"], "nada": "warn"}, {"judul": "Suhu inkubasi", "nilai": ["pertumbuhan beda"], "nada": "bad"}, {"judul": "Waktu pasang silinder", "nilai": ["difusi awal beda"], "nada": "info"}, {"judul": "Pipet", "nilai": ["kadar salah"], "nada": "bad"}]}
```

Pengisian silinder memakai pipet yang sama teliti dengan penimbangan. Gelembung udara, tumpahan pada permukaan agar, atau silinder yang tidak menempel rapat memberi zona tidak bulat. Zona yang tidak bulat tidak diukur asal saja; cawan itu dicatat dan bila perlu diganti sesuai prosedur.

Pembacaan zona dapat memakai jangka sorong atau alat pembaca optik yang memperbesar bayangan. Dua pembaca sebaiknya memberi angka yang dekat. Tepi zona yang kabur sering menandakan kuman uji sudah tidak seragam atau inokulum tidak tercampur rata.

```visual
{"id": "cawan", "jenis": "skema", "judul": "Membaca satu cawan: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 100\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"diameter tiap zona\"><rect x=\"20\" y=\"30\" width=\"90\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"65.0\" y=\"52.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ukur zona</text></g><g data-tip=\"gabungkan cawan\"><rect x=\"145\" y=\"30\" width=\"90\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"52.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Rata-rata</text></g><g data-tip=\"uji terhadap baku\"><rect x=\"270\" y=\"30\" width=\"90\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"315.0\" y=\"52.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Bandingkan</text></g><path d=\"M112 48 L143 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"143,48 136.7,51.0 136.7,45.0\" fill=\"var(--muted)\"/><path d=\"M237 48 L268 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"268,48 261.7,51.0 261.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga langkah"]}, {"judul": "Sah", "svg": "<svg viewBox=\"0 0 360 100\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"cawan dapat dipakai\"><rect x=\"95\" y=\"30\" width=\"190\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"52.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Zona bulat, tepi jelas</text></g></svg>", "tab": "Sah", "nada": "good", "butir": ["Dipakai"]}, {"judul": "Cacat", "svg": "<svg viewBox=\"0 0 360 100\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"dicatat, diganti sesuai prosedur\"><rect x=\"95\" y=\"30\" width=\"190\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"52.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Zona tak bulat atau kabur</text></g></svg>", "tab": "Cacat", "nada": "bad", "butir": ["Dicatat"]}]}
```

Angka dari satu cawan hanyalah satu potongan informasi. Rata-rata dari beberapa cawan, disertai ukuran penyebarannya, baru menggambarkan hasil. Bila satu cawan jauh menyimpang dari yang lain, aturan penanganan data pencilan harus sudah ditetapkan sebelum pengujian, bukan dipilih sesudah melihat hasil, sebab membuang angka yang tidak disukai sama dengan memalsukan data.

## Metode turbidimetri

```visual
{"id": "turbi", "jenis": "alur", "judul": "Metode turbidimetri", "langkah": [{"t": "Deret tabung", "d": "kadar baku dan uji", "nada": "info"}, {"t": "Inokulum cair", "d": "", "nada": "good"}, {"t": "Inkubasi singkat", "d": "3-4 jam, dikocok", "nada": "warn"}, {"t": "Hentikan", "d": "formaldehida", "nada": "bad"}, {"t": "Ukur serapan", "d": "530 nm lazim", "nada": "info"}]}
```

Pada **turbidimetri**, antibiotik dilarutkan dalam kaldu yang sudah diberi kuman. Semakin tinggi daya antibiotik, semakin sedikit kuman tumbuh, semakin jernih cairan. Setelah inkubasi singkat dengan suhu seragam, pertumbuhan dihentikan dan **serapan** diukur dengan spektrofotometer.

```visual
{"id": "banding", "jenis": "banding", "judul": "Difusi vs turbidimetri", "baris": ["Waktu", "Kepekaan gangguan"], "panel": [{"judul": "Difusi agar", "nilai": ["semalam", "kekeruhan sampel tak mengganggu"], "nada": "info"}, {"judul": "Turbidimetri", "nilai": ["beberapa jam", "warna/keruh sampel mengganggu"], "nada": "warn"}]}
```

Turbidimetri memberi hasil dalam hitungan jam, tetapi sampel yang berwarna atau keruh, misalnya emulsi, mengganggu pembacaan. Difusi agar lebih lambat namun tahan terhadap kekeruhan sampel. Pemilihan metode mengikuti monografi.

Suhu tabung harus seragam. Perbedaan kecil di dalam penangas air sudah mengubah kecepatan tumbuh sehingga tabung diletakkan acak dan penangas diaduk. Blangko, tabung tanpa antibiotik, dan tabung dengan kuman yang langsung dimatikan dipakai sebagai pembanding.

Hubungan serapan terhadap log kadar pada turbidimetri berbentuk menurun: makin banyak antibiotik, makin rendah serapan. Rentang linearnya sempit, sehingga kadar dipilih di tengah rentang agar perubahan kecil daya terlihat. Kadar yang terlalu tinggi membuat semua tabung jernih, kadar terlalu rendah membuat semuanya keruh, dan keduanya tidak memberi informasi.

Metode ini peka terhadap sisa pembersih pada tabung. Jejak deterjen dapat menghambat kuman dan memberi kesan antibiotik lebih kuat. Kebersihan alat dan pembilasan yang baik menjadi bagian mutu uji.

Waktu inkubasi turbidimetri singkat sehingga kuman masih berada pada fase pertumbuhan aktif. Jika terlalu lama, kuman yang tertahan sebagian bisa mengejar dan perbedaan antar kadar mengecil. Jika terlalu pendek, semua tabung masih jernih dan tidak ada yang dapat dibedakan. Lama dan suhu yang tepat karena itu menjadi bagian resep uji yang tidak boleh diubah sembarangan.

Setelah dihentikan, tabung dikocok agar sel tersebar merata sebelum dibaca. Endapan di dasar akan membuat serapan terlalu rendah dan antibiotik tampak lebih kuat daripada kenyataannya. Urutan pembacaan dicatat agar tabung tidak tertukar.

## Baku pembanding

```visual
{"id": "baku", "jenis": "hierarki", "judul": "Jenjang baku pembanding", "akar": {"t": "Baku", "d": "mata rantai ketertelusuran", "anak": [{"t": "Internasional", "d": "WHO", "anak": [{"t": "IU"}]}, {"t": "Farmakope", "d": "BPFI", "anak": [{"t": "Potensi"}]}, {"t": "Kerja", "d": "harian", "anak": [{"t": "Dibandingkan"}]}]}}
```

**Baku pembanding** adalah bahan yang potensinya ditetapkan dan menjadi patokan. Farmakope menyediakan baku resmi; laboratorium sering memakai baku kerja yang sudah dibandingkan dengan baku resmi agar hemat. Potensi dinyatakan sebagai µg aktivitas per mg bahan atau satuan internasional.

```visual
{"id": "simpan", "jenis": "pasangan", "judul": "Menangani baku", "pasangan": [{"a": "Simpan", "b": "dingin, kering, terlindung"}, {"a": "Buka", "b": "setelah suhu ruang"}, {"a": "Timbang", "b": "sesuai koreksi susut"}, {"a": "Larutan", "b": "dibuat segar atau batas waktu"}, {"a": "Catat", "b": "nomor bets dan potensi"}, {"a": "Kedaluwarsa", "b": "jangan dipakai"}]}
```

Baku disimpan sesuai petunjuk, dibiarkan mencapai suhu ruang sebelum dibuka agar tidak mengembun, dan ditimbang dengan koreksi kadar air bila diperlukan. Larutan baku yang lama kehilangan daya sehingga potensi sampel tampak lebih tinggi dari sebenarnya.

> [!warning] Baku rusak membuat hasil menipu
> Baku yang terurai membuat sampel tampak lebih poten karena pembandingnya melemah.

Ketertelusuran berarti hasil hari ini dapat dihubungkan kembali ke baku resmi lewat rantai perbandingan yang terdokumentasi. Setiap botol baku kerja memiliki nomor, potensi yang ditetapkan, tanggal, dan cara simpan. Bila baku kerja diganti, ia dibandingkan lebih dulu dengan baku resmi agar tidak muncul loncatan hasil yang tak bisa dijelaskan.

Penimbangan baku yang higroskopis dilakukan cepat dengan koreksi kadar air yang diketahui. Salah satu sumber galat yang sering terlewat adalah pelarut pertama: banyak antibiotik harus dilarutkan dulu dalam sedikit pelarut tertentu sebelum diencerkan dengan dapar, agar tidak terurai.

Larutan baku induk dibuat dengan penimbangan teliti, lalu diencerkan bertahap dengan labu dan pipet volumetrik. Setiap pengenceran dihitung dan ditulis pada lembar kerja. Larutan kerja dipakai pada hari yang sama bila stabilitasnya belum dibuktikan untuk penyimpanan lebih lama, dan sisanya tidak dikembalikan ke botol asal.

Baku internasional disediakan agar laboratorium di berbagai negara berbicara dengan satuan yang sama. Tanpa patokan bersama, seribu unit di satu tempat dapat berarti daya yang berbeda di tempat lain, dan dosis pada resep tidak lagi bermakna.

## Perhitungan potensi

```visual
{"id": "loglin", "jenis": "alur", "judul": "Membaca kurva baku", "langkah": [{"t": "Zona baku", "d": "beberapa kadar", "nada": "info"}, {"t": "Regresi", "d": "zona vs log kadar", "nada": "good"}, {"t": "Zona uji", "d": "interpolasi", "nada": "warn"}, {"t": "Antilog", "d": "kadar uji", "nada": "good"}, {"t": "Koreksi pengenceran", "d": "% label", "nada": "info"}]}
```

Dari deret baku dibuat garis zona terhadap log kadar. Zona sampel diplot ke garis itu untuk mendapat log kadar, lalu diantilogkan. Kadar itu dikalikan faktor pengenceran dan dibandingkan dengan label.

```visual
{"id": "potensi", "jenis": "kalkulator", "judul": "Potensi sampel dengan satu titik", "input": [{"k": "zu", "l": "Kadar terukur uji", "v": 9.5, "u": "µg/mL"}, {"k": "zk", "l": "Kadar seharusnya", "v": 10, "u": "µg/mL"}], "langkah": [], "hasil": {"l": "Potensi", "f": "zu/zk*100", "u": "%", "catatan": "Persen terhadap label."}, "contoh": [{"nama": "rendah", "nilai": {"zu": 8}}]}
```

```visual
{"id": "iu", "jenis": "kalkulator", "judul": "Aktivitas total", "input": [{"k": "p", "l": "Potensi", "v": 900, "u": "µg/mg"}, {"k": "m", "l": "Massa bahan", "v": 100, "u": "mg"}], "langkah": [], "hasil": {"l": "Aktivitas", "f": "p*m", "u": "µg aktivitas", "catatan": "Potensi µg/mg mengukur daya."}, "contoh": [{"nama": "potensi lebih rendah", "nilai": {"p": 700}}]}
```

Sebelum percaya pada angkanya, periksa **kesahihan**: zona dosis tinggi harus lebih besar daripada dosis rendah, kemiringan garis baku dan sampel harus sejajar, dan variasi antar cawan tidak melebihi batas. Garis yang tidak sejajar menandakan sampel mengandung zat pengganggu atau komposisi yang berbeda.

```visual
{"id": "valid", "jenis": "zona", "judul": "Syarat hasil diterima", "zona": [{"t": "Linear", "sub": "tinggi > rendah", "nada": "good", "butir": ["ada respons dosis"]}, {"t": "Sejajar", "sub": "baku dan uji", "nada": "info", "butir": ["kemiringan serupa"]}, {"t": "Variasi", "sub": "batas cawan", "nada": "warn", "butir": ["ulang bila besar"]}]}
```

```visual
{"id": "pasang", "jenis": "pasangan", "judul": "Pasangkan istilah", "pasangan": [{"a": "Potensi", "b": "daya relatif terhadap baku"}, {"a": "BPFI", "b": "baku pembanding farmakope"}, {"a": "Silinder", "b": "wadah larutan di atas agar"}, {"a": "Serapan", "b": "ukuran kekeruhan"}, {"a": "Antilog", "b": "kembali dari log"}, {"a": "Desain 2x2", "b": "dua kadar baku dan dua uji"}]}
```

Sediaan setengah padat menambah langkah pengeluaran obat dari basis. Ekstraksi yang tidak lengkap membuat daya tampak rendah walaupun obatnya utuh. Karena itu efisiensi ekstraksi divalidasi dengan menambahkan jumlah diketahui ke dalam basis tanpa obat dan menghitung berapa yang kembali. Bila perolehan kembali rendah, hasil potensi tidak boleh dipakai untuk menilai mutu produk.

Uji stabilitas mengikuti potensi dari waktu ke waktu pada suhu penyimpanan yang ditetapkan. Data itu menentukan tanggal kedaluwarsa, sehingga turunnya daya di akhir masa simpan sudah diperhitungkan sejak awal.

```visual
{"id": "validasi", "jenis": "banding", "judul": "Parameter validasi metode", "baris": ["Arti"], "panel": [{"judul": "Ketelitian", "nilai": ["seberapa dekat ulangan"], "nada": "info"}, {"judul": "Ketepatan", "nilai": ["seberapa dekat nilai benar"], "nada": "good"}, {"judul": "Linearitas", "nilai": ["respons sebanding"], "nada": "warn"}, {"judul": "Ketahanan", "nilai": ["tahan perubahan kecil"], "nada": "info"}]}
```

Validasi membuktikan bahwa metode benar-benar mengukur yang dimaksud pada sediaan ini. Metode yang tervalidasi untuk larutan murni belum tentu berlaku untuk salep, krim, atau sirup yang mengandung bahan tambahan penghambat. Setiap perubahan besar pada rumus, alat, atau media memerlukan penilaian apakah validasi perlu diulang.

Contoh hitung sederhana membantu memahami pentingnya pengenceran. Bila sampel diencerkan seribu kali dan kadar yang terbaca dari kurva sepuluh mikrogram per mililiter, kadar larutan asal adalah sepuluh ribu mikrogram per mililiter. Kesalahan menulis faktor pengenceran sepuluh kali akan membuat hasil meleset sepuluh kali, sehingga setiap langkah dicatat saat dikerjakan, bukan dari ingatan.

Persen potensi dibandingkan dengan rentang penerimaan yang ditulis pada spesifikasi produk. Rentang ini berbeda antar antibiotik dan antar sediaan, sehingga selalu dibaca dari monografi yang berlaku. Hasil di luar rentang, baik terlalu rendah maupun terlalu tinggi, sama-sama ditangani: terlalu rendah berarti pasien mungkin kurang obat, terlalu tinggi berarti risiko toksisitas, terutama pada golongan seperti aminoglikosida.

Selang kepercayaan juga dilaporkan bila diminta. Angka tunggal tanpa gambaran penyebaran tidak menunjukkan seberapa yakin kita, terutama pada uji hayati yang variasinya lebih besar daripada uji kimia.

## Penerapan: kembali ke salep gentamisin

Angka kimia 101 persen hanya menyatakan bahwa jumlah bahan yang terukur memadai. Angka 74 persen menyatakan bahwa daya terhadap kuman jauh di bawah label. Selisih sebesar itu dapat berasal dari penguraian, pergeseran komponen, pelepasan dari basis salep yang buruk, atau kesalahan uji. Semua harus ditelusuri sebelum ada keputusan.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: bets salep gentamisin", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Uji kimia 101%, uji mikrobiologi 74% dari label. Apa arti awalnya?", "opsi": [{"t": "Aktivitas turun, selidiki", "ke": "b"}, {"t": "Lulus karena kimia baik", "ke": "x1"}, {"t": "Sampel pasti salah", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Daya hayati tidak terwakili angka kimia.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Belum ada bukti; selidiki dulu.", "nada": "bad"}, "b": {"tanya": "Langkah pertama penyelidikan?", "opsi": [{"t": "Periksa uji: baku, media, pipet, kuman", "ke": "c"}, {"t": "Ulang sampai lulus", "ke": "x3"}]}, "x3": {"hasil": "Keliru", "alasan": "Mengulang sampai lulus tidak sah.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Investigasi tercatat, lalu keputusan bets.", "nada": "good"}}}
```

```visual
{"id": "keputusan", "jenis": "pohon", "judul": "Algoritma hasil di luar spesifikasi", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Ada kesalahan laboratorium terbukti?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Batalkan, ulangi terkendali", "alasan": "Dengan bukti dan catatan.", "nada": "warn"}, "c": {"tanya": "Uji lanjutan sesuai prosedur gagal?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Bets ditolak", "alasan": "Cari akar masalah.", "nada": "bad"}, "e": {"hasil": "Keputusan mutu", "alasan": "Sesuai prosedur tertulis.", "nada": "info"}}}
```

Mengulang uji sampai hasilnya memuaskan tidak sah. Bets ditahan, hasil asli disimpan, dan penyelidikan dicatat.

Dalam penyelidikan, urutan yang ditanyakan adalah: apakah alat terkalibrasi, apakah baku dan media dalam masa pakai, apakah pengenceran dicatat benar, apakah kuman uji tumbuh sebagaimana biasa, dan apakah kontrol sesuai. Bila tak ditemukan kesalahan, angka rendah diterima sebagai gambaran produk dan bets ditolak atau diolah sesuai prosedur. Akar masalah dicari pada bahan baku, proses pencampuran, suhu penyimpanan, dan kemasan, lalu tindakan perbaikan diterapkan pada bets berikutnya.

Keputusan menahan bets sering terasa merugikan dalam jangka pendek: jadwal pengiriman mundur, biaya penyelidikan bertambah, dan bahan mungkin harus dibuang. Namun satu bets lemah yang lolos dapat membuat pengobatan gagal pada banyak pasien, mendorong kuman kebal, dan merusak kepercayaan terhadap seluruh produk. Apoteker penanggung jawab diberi wewenang menolak justru untuk saat seperti ini, ketika tekanan paling besar dan pasien tidak hadir untuk membela diri.

Setelah penyelidikan selesai, kesimpulan ditulis jelas: penyebab yang ditemukan atau yang paling mungkin, bets lain yang berpotensi terdampak, tindakan perbaikan, penanggung jawabnya, dan cara membuktikan bahwa tindakan itu berhasil.

## Sudut Dokter

Dokter jarang melihat angka potensi, tetapi dapat mendeteksi kegagalan yang tidak biasa: infeksi tidak membaik dengan obat yang seharusnya peka. Laporan seperti itu ke bagian farmasi membantu menemukan sediaan bermasalah.

Informasi dari keluhan pasien atau dokter diteruskan ke bagian mutu bersama nomor bets, agar contoh pertinggal dapat diuji ulang. Contoh pertinggal disimpan persis untuk kebutuhan seperti ini.

Laporan dokter yang tampak sepele, yaitu satu pasien yang tidak membaik, kadang menjadi petunjuk pertama adanya masalah mutu yang jauh lebih luas. Karena itu keluhan semacam ini dicatat lengkap dengan nama produk dan nomor betsnya.

Komunikasi dua arah seperti itu menutup lingkaran mutu: laboratorium menjaga angka, klinisi menjaga pengamatan di samping tempat tidur, dan pasien terlindungi oleh keduanya.

## Sudut Apoteker

Apoteker penanggung jawab mutu memastikan metode tervalidasi, baku terkendali, data mentah utuh, serta menolak meluluskan bets yang tidak memenuhi syarat, sekalipun ada tekanan jadwal.

## Pola kasus high-yield {highyield}

- Potensi adalah daya relatif terhadap baku.
- Zona linear terhadap log kadar.
- Turbidimetri terganggu sampel keruh.
- Baku rusak menaikkan potensi semu.
- Garis baku dan sampel harus sejajar.
- Hasil gagal diselidiki, bukan diulang sampai lulus.

## Flashcard {kartu}

- [prinsip uji potensi] Apa yang diukur uji potensi mikrobiologi? :: Daya terhadap kuman
- [prinsip uji potensi] Apa pembanding wajib pada uji potensi? :: Baku pembanding resmi
- [prinsip uji potensi] Apa antibiotik berupa campuran beberapa komponen? :: Gentamisin (isomer C)
- [prinsip uji potensi] Apa sifat kuman uji yang diinginkan? :: Peka dan konsisten
- [prinsip uji potensi] Apa alasan pindah tanam kuman dibatasi? :: Sifat tidak berubah
- [prinsip uji potensi] Apa dasar metode membandingkan perlakuan? :: Kondisi sama persis
- [prinsip uji potensi] Apa uji kimia yang mengukur molekul? :: KCKT (kromatografi)
- [prinsip uji potensi] Apa pemakaian dapar pada uji? :: Menjaga pH tetap
- [metode difusi agar] Apa wadah larutan di atas agar? :: Silinder kecil (lempeng)
- [metode difusi agar] Apa daerah jernih pada uji difusi? :: Zona hambat
- [metode difusi agar] Apa hubungan zona dengan log kadar? :: Kira-kira linear
- [metode difusi agar] Apa rancangan dua kadar baku-uji? :: Desain dua dosis (2x2)
- [metode difusi agar] Apa pengatur posisi agar adil? :: Berselang-seling
- [metode difusi agar] Apa faktor agar pengubah zona? :: Ketebalan lapisan
- [metode difusi agar] Apa akibat menunda inkubasi cawan? :: Zona cenderung melebar
- [metode difusi agar] Apa lapisan kedua berisi kuman? :: Lapis inokulum (seeded)
- [metode turbidimetri] Apa yang diukur pada turbidimetri? :: Kekeruhan atau serapan
- [metode turbidimetri] Apa alat pengukur serapan kuman? :: Spektrofotometer
- [metode turbidimetri] Apa zat penghenti pertumbuhan lazim? :: Formaldehida
- [metode turbidimetri] Apa keunggulan utama turbidimetri dibanding difusi? :: Hasil dalam jam
- [metode turbidimetri] Apa kelemahan sampel berwarna pada uji? :: Mengganggu pembacaan serapan
- [metode turbidimetri] Apa arti cairan lebih jernih? :: Daya hambat lebih besar
- [metode turbidimetri] Apa yang dijaga seragam di penangas? :: Suhu tiap tabung
- [metode turbidimetri] Apa tabung tanpa antibiotik disebut? :: Kontrol pertumbuhan
- [baku pembanding] Apa singkatan baku farmakope Indonesia? :: BPFI (baku pembanding)
- [baku pembanding] Apa baku harian hasil pembandingan? :: Baku kerja (sekunder)
- [baku pembanding] Apa satuan daya per massa bahan? :: µg per mg
- [baku pembanding] Apa satuan aktivitas biologis internasional? :: IU (satuan internasional)
- [baku pembanding] Apa persiapan membuka botol baku dingin? :: Tunggu suhu ruang
- [baku pembanding] Apa akibat baku terurai pada hasil? :: Potensi sampel semu tinggi
- [baku pembanding] Apa koreksi saat menimbang baku? :: Kadar air (susut)
- [baku pembanding] Apa sifat baku setelah kedaluwarsa? :: Tidak boleh dipakai
- [perhitungan potensi] Apa nama operasi kebalikan dari logaritma? :: Antilog (10 pangkat)
- [perhitungan potensi] Apa syarat kemiringan baku dan uji? :: Sejajar (paralel)
- [perhitungan potensi] Apa syarat zona dosis tinggi? :: Lebih besar dari rendah
- [perhitungan potensi] Apa tanda zat pengganggu pada garis? :: Garis tak sejajar
- [perhitungan potensi] Apa satuan hasil akhir terhadap label? :: Persen dari label
- [perhitungan potensi] Apa singkatan hasil luar spesifikasi? :: OOS (out of specification)
- [perhitungan potensi] Apa tindakan hasil OOS pertama? :: Investigasi tercatat
- [perhitungan potensi] Apa data yang tidak boleh dihapus? :: Data mentah asli
