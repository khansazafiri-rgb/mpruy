<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Membaca spektrum UV dan IR untuk gugus fungsi.
- Menggunakan spektrometri massa untuk rumus molekul.
- Menafsirkan NMR satu dimensi.
- Memakai NMR dua dimensi untuk menyusun kerangka.
- Menggabungkan semua data menjadi satu struktur.

## Kasus pembuka

Seorang peneliti menerima data massa dan spektrum 1H NMR untuk isolatnya. Data itu cocok dengan dua isomer posisi, yang hanya berbeda pada letak satu gugus di cincin aromatik. Ia ingin memilih yang lebih dikenal dan langsung melaporkannya.

Mengapa itu berisiko, dan apa yang sebaiknya dilakukan?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Elusidasi struktur", "d": "menentukan struktur isolat", "anak": [{"t": "UV dan IR", "d": "kromofor, gugus", "anak": [{"t": "Cepat"}]}, {"t": "Massa", "d": "rumus molekul", "anak": [{"t": "Pola pecahan"}]}, {"t": "NMR 1D", "d": "proton, karbon", "anak": [{"t": "Lingkungan"}]}, {"t": "NMR 2D", "d": "hubungan atom", "anak": [{"t": "COSY, HMBC"}]}, {"t": "Gabung", "d": "satu struktur", "anak": [{"t": "Pembuktian"}]}]}}
```

Elusidasi struktur adalah puncak pekerjaan fitokimia: menjawab pertanyaan apa senyawa yang berhasil diisolasi. Tidak ada satu alat yang cukup. Tiap teknik memberi potongan teka-teki, dan kesimpulan diperoleh dengan menyusun semuanya secara konsisten.

```visual
{"id": "urut", "jenis": "skema", "judul": "Urutan elusidasi: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"rumus molekul\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Massa</text></g><g data-tip=\"dari IR dan UV\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Gugus</text></g><g data-tip=\"dari NMR\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kerangka</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga langkah"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"rumus molekul\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Massa</text></g><g data-tip=\"dari IR dan UV\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Gugus</text></g><g data-tip=\"dari NMR\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kerangka</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Rumus molekul"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"rumus molekul\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Massa</text></g><g data-tip=\"dari IR dan UV\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Gugus</text></g><g data-tip=\"dari NMR\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kerangka</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Gugus fungsi"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"rumus molekul\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Massa</text></g><g data-tip=\"dari IR dan UV\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Gugus</text></g><g data-tip=\"dari NMR\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kerangka</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Kerangka dan posisi"]}]}
```

Urutan kerja umum: mulai dari rumus molekul melalui spektrometri massa, lanjut ke gugus fungsi dengan IR dan UV, lalu menyusun kerangka dan posisi atom dengan NMR satu dan dua dimensi. Bab ini mengikuti urutan itu.

Sebelum menyentuh spektrum apa pun, peneliti mengumpulkan informasi dasar tentang isolat: wujud, warna, kelarutan, titik leleh, dan reaksi warna yang dikenal. Informasi sederhana ini sering menyempitkan kemungkinan dengan sangat cepat. Senyawa kuning yang larut dalam basa dan memberi warna dengan besi(III) klorida, misalnya, mengarah pada fenol atau flavonoid, sedangkan minyak tak berwarna berbau harum lebih mungkin terpenoid atsiri.

Asal tanaman juga petunjuk. Tanaman dari suku tertentu dikenal menghasilkan golongan senyawa tertentu, sehingga literatur kemotaksonomi membantu menyusun hipotesis awal. Hipotesis awal itu bukan kesimpulan, tetapi arah untuk memilih eksperimen paling informatif.

Sampel yang akan diukur harus murni dan kering. Sisa pelarut, air, atau pengotor menimbulkan sinyal yang membingungkan dan dapat menyesatkan tafsir. Karena itu bagian persiapan sampel dikerjakan dengan teliti, dan kemurnian diperiksa sebelum spektrum mahal diukur.

Dalam praktik modern, UV dan IR lebih sering menjadi pemeriksaan penunjang daripada penentu utama. Meski begitu keduanya tetap murah dan cepat, dan keduanya dapat mencegah kesalahan besar. Spektrum IR yang tidak memperlihatkan O-H menolak struktur berhidroksil, dan spektrum UV tanpa serapan di atas dua ratus lima puluh nanometer menolak sistem terkonjugasi panjang.

## Spektroskopi UV dan IR

```visual
{"id": "uv", "jenis": "pasangan", "judul": "Serapan UV khas", "pasangan": [{"a": "Flavon", "b": "dua pita 250 dan 350 nm"}, {"a": "Antrakuinon", "b": "sekitar 430 nm"}, {"a": "Senyawa jenuh", "b": "hampir tak menyerap"}, {"a": "Benzena tersubstitusi", "b": "sekitar 260 nm"}, {"a": "Konjugasi panjang", "b": "panjang gelombang naik"}]}
```

**Spektroskopi UV** mengukur serapan sinar oleh sistem elektron terkonjugasi. Makin panjang konjugasi, makin besar panjang gelombang serapan. Flavon memperlihatkan dua pita khas, sedangkan senyawa jenuh hampir tidak menyerap. Pergeseran serapan setelah penambahan pereaksi geser, misalnya natrium hidroksida atau aluminium klorida, membantu menebak posisi gugus hidroksil pada flavonoid.

**Spektroskopi IR** menunjukkan getaran ikatan dan karena itu memperlihatkan gugus fungsi.

```visual
{"id": "ir", "jenis": "banding", "judul": "Pita IR utama", "baris": ["Bilangan gelombang"], "panel": [{"judul": "O-H", "nilai": ["3200 sampai 3600 lebar"], "nada": "info"}, {"judul": "C=O", "nilai": ["1650 sampai 1750 tajam"], "nada": "good"}, {"judul": "C=C aromatik", "nilai": ["1450 sampai 1600"], "nada": "warn"}, {"judul": "C-H alifatik", "nilai": ["2850 sampai 3000"], "nada": "info"}]}
```

Pita lebar sekitar 3200 sampai 3600 menunjukkan O-H, pita tajam kuat sekitar 1650 sampai 1750 menunjukkan karbonil, dan pita 1450 sampai 1600 menunjukkan cincin aromatik. Alat ini cepat dan memerlukan sampel sedikit, tetapi hanya menunjukkan gugus, bukan susunan atom.

UV dan IR berguna sebagai pemeriksaan awal dan penguat. Bila IR tidak memperlihatkan pita karbonil, hipotesis struktur yang mengandung karbonil perlu ditinjau ulang.

Teknik pengionan menentukan jenis informasi yang diperoleh. Pengionan lunak seperti elektrospray menjaga molekul tetap utuh dan menghasilkan ion molekul yang jelas, cocok untuk senyawa polar dan glikosida. Pengionan keras seperti tumbukan elektron memecah molekul menjadi banyak serpihan dan menghasilkan pola pecahan yang kaya informasi, cocok untuk senyawa atsiri yang dianalisis dengan kromatografi gas.

Pada elektrospray, ion dapat muncul sebagai molekul yang mengikat proton atau natrium. Peneliti perlu mengenali bahwa puncak yang tampak mungkin adalah massa molekul ditambah satu proton atau ditambah natrium, bukan massa molekul itu sendiri. Kekeliruan mengenali bentuk ion menyebabkan rumus molekul yang salah.

Spektrometri massa tandem memecah ion terpilih lagi dan mengamati serpihannya. Cara ini memungkinkan menelusuri susunan senyawa, misalnya urutan unit gula pada glikosida atau posisi substituen pada flavonoid. Data itu berguna untuk dereplikasi cepat tanpa perlu memurnikan semua senyawa.

Ketelitian massa biasanya dinyatakan dalam bagian per juta. Selisih beberapa bagian per juta masih memberi beberapa kandidat rumus, sehingga dipilih yang cocok dengan pola isotop, aturan nitrogen, dan data lain.

Rumus molekul dipilih dengan mempertimbangkan unsur yang masuk akal. Untuk senyawa bahan alam, unsur umumnya karbon, hidrogen, oksigen, nitrogen, dan kadang belerang atau halogen. Membatasi unsur mengurangi jumlah rumus kandidat secara drastis. Selisih massa antara puncak isotop juga dapat dipakai: kehadiran belerang menaikkan puncak isotop kedua secara khas.

Untuk kuantifikasi dan dereplikasi, spektrometri massa digabung dengan kromatografi cair sehingga tiap puncak kromatogram langsung memberi massa. Jika satu puncak memiliki massa yang dikenal dalam basis data, senyawa itu dapat dieliminasi sebelum isolasi, menghemat berminggu-minggu kerja.

## Spektrometri massa

```visual
{"id": "ms", "jenis": "pasangan", "judul": "Spektrometri massa", "pasangan": [{"a": "Ion molekul", "b": "massa molekul"}, {"a": "Pola pecahan", "b": "petunjuk gugus"}, {"a": "HRMS", "b": "rumus molekul tepat"}, {"a": "Isotop", "b": "klor dan brom khas"}, {"a": "Aturan nitrogen", "b": "massa ganjil berarti N ganjil"}]}
```

**Spektrometri massa** mengionkan molekul dan mengukur rasio massa terhadap muatan. Puncak ion molekul memberi massa molekul. Spektrometri massa resolusi tinggi memberi massa yang sangat teliti sehingga rumus molekul dapat ditentukan, misalnya membedakan dua rumus dengan massa nominal sama.

```visual
{"id": "ms_alur", "jenis": "alur", "judul": "Dari massa ke rumus", "langkah": [{"t": "Ukur massa teliti", "d": "", "nada": "info"}, {"t": "Cari rumus yang cocok", "d": "", "nada": "info"}, {"t": "Hitung derajat ketidakjenuhan", "d": "", "nada": "warn"}, {"t": "Tentukan cincin dan ikatan rangkap", "d": "", "nada": "good"}]}
```

Dari rumus molekul dihitung derajat ketidakjenuhan, yaitu jumlah cincin ditambah ikatan rangkap. Angka ini menentukan batas jumlah cincin dan ikatan rangkap dalam struktur dan sangat berguna menyaring hipotesis.

```visual
{"id": "dbe", "jenis": "kalkulator", "judul": "Derajat ketidakjenuhan", "input": [{"k": "c", "l": "Atom C", "v": 15, "u": ""}, {"k": "h", "l": "Atom H", "v": 10, "u": ""}, {"k": "n", "l": "Atom N", "v": 0, "u": ""}], "langkah": [], "hasil": {"l": "DBE", "f": "c - h/2 + n/2 + 1", "u": "", "catatan": "Cincin dan ikatan rangkap."}, "contoh": [{"nama": "lain", "nilai": {"c": 6, "h": 6, "n": 0}}]}
```

Pola pecahan memberi petunjuk gugus yang mudah lepas, misalnya kehilangan air, gugus metil, atau gugus gula. Pada glikosida, lepasnya unit gula memperlihatkan massa aglikon. Atom klor dan brom memiliki pola isotop khas yang langsung mengungkap kehadirannya. Aturan nitrogen menyatakan bahwa massa molekul ganjil menunjukkan jumlah nitrogen ganjil.

Persiapan sampel NMR menentukan kualitas spektrum. Sampel dilarutkan dalam pelarut deutero yang sesuai, kloroform, metanol, dimetil sulfoksida, atau air berat, dengan jumlah yang cukup, dan larutan disaring agar tidak ada partikel yang merusak homogenitas medan. Pelarut dipilih bukan hanya karena kelarutan, tetapi juga karena sinyal sisanya tidak menutup daerah penting.

Sinyal standar dalam dipakai sebagai acuan nol, atau sinyal sisa pelarut dipakai sebagai acuan. Pergeseran kimia dilaporkan dalam bagian per juta sehingga tidak tergantung kekuatan magnet alat.

Proton bertukar seperti O-H dan N-H dapat dikenali dengan menambahkan setetes air berat; sinyalnya menghilang karena pertukaran dengan deuterium. Percobaan sederhana ini membantu menetapkan berapa banyak proton yang mudah bertukar.

Kopling dengan konstanta besar, sekitar enam belas hertz, menandakan proton alkena trans, sedangkan sekitar sepuluh hertz menunjukkan cis. Pada cincin aromatik, pola kopling meta dan orto membedakan posisi substituen: kopling orto sekitar delapan hertz dan meta hanya sekitar dua hertz. Pola ini sangat berguna untuk menentukan pola substitusi cincin benzena.

Untuk glikosida, proton anomer gula muncul pada daerah sekitar empat sampai lima ppm dengan konstanta kopling yang menunjukkan konfigurasi alfa atau beta. Jumlah sinyal anomer memberi jumlah unit gula, dan karbon anomer pada 13C muncul sekitar seratus ppm. Pengenalan pola ini mempercepat penentuan bagian gula dari suatu glikosida.

## NMR satu dimensi

```visual
{"id": "nmr1", "jenis": "banding", "judul": "Sinyal 1H", "baris": ["Pergeseran (ppm)"], "panel": [{"judul": "Alifatik", "nilai": ["0,5 sampai 2,5"], "nada": "info"}, {"judul": "Dekat oksigen", "nilai": ["3 sampai 4,5"], "nada": "info"}, {"judul": "Alkena", "nilai": ["4,5 sampai 6,5"], "nada": "warn"}, {"judul": "Aromatik", "nilai": ["6,5 sampai 8,5"], "nada": "good"}]}
```

**NMR proton** memberi empat informasi. Pergeseran kimia menunjukkan lingkungan elektronik proton. Integrasi menunjukkan jumlah proton. Pemecahan sinyal menunjukkan jumlah proton tetangga. Konstanta kopling menunjukkan hubungan geometri antar proton.

```visual
{"id": "nmr1_info", "jenis": "pasangan", "judul": "Informasi 1H NMR", "pasangan": [{"a": "Pergeseran kimia", "b": "lingkungan proton"}, {"a": "Integrasi", "b": "jumlah proton"}, {"a": "Pemecahan", "b": "tetangga proton"}, {"a": "Konstanta kopling", "b": "geometri ikatan"}, {"a": "Pelarut", "b": "tetap diperhatikan"}]}
```

```visual
{"id": "kalk_int", "jenis": "kalkulator", "judul": "Integrasi proton", "input": [{"k": "i", "l": "Luas sinyal", "v": 6, "u": ""}, {"k": "t", "l": "Luas satu proton", "v": 2, "u": ""}], "langkah": [], "hasil": {"l": "Proton", "f": "i/t", "u": "H", "catatan": "Jumlah proton."}, "contoh": [{"nama": "lain", "nilai": {"i": 9, "t": 3}}]}
```

Aturan pemecahan n tambah satu: sinyal dengan n tetangga terpecah menjadi n tambah satu puncak. Singlet tidak punya tetangga, doublet satu, triplet dua, kuartet tiga.

```visual
{"id": "pecah", "jenis": "banding", "judul": "Pemecahan sinyal", "baris": ["Tetangga"], "panel": [{"judul": "Singlet", "nilai": ["tanpa tetangga"], "nada": "info"}, {"judul": "Doublet", "nilai": ["satu tetangga"], "nada": "info"}, {"judul": "Triplet", "nilai": ["dua tetangga"], "nada": "good"}, {"judul": "Kuartet", "nilai": ["tiga tetangga"], "nada": "good"}]}
```

**NMR karbon** memberi jumlah dan jenis atom karbon. Karbonil muncul di daerah paling jauh, karbon aromatik dan alkena di tengah, dan karbon alifatik di daerah rendah.

```visual
{"id": "nmr13", "jenis": "banding", "judul": "Sinyal 13C", "baris": ["Pergeseran (ppm)"], "panel": [{"judul": "Alifatik", "nilai": ["10 sampai 50"], "nada": "info"}, {"judul": "C-O", "nilai": ["50 sampai 90"], "nada": "info"}, {"judul": "Aromatik dan alkena", "nilai": ["100 sampai 150"], "nada": "warn"}, {"judul": "Karbonil", "nilai": ["170 sampai 220"], "nada": "good"}]}
```

Eksperimen DEPT membedakan karbon metil, metilen, metin, dan karbon kuaterner. Jumlah sinyal karbon dibandingkan dengan rumus molekul membantu mengetahui adanya simetri dalam molekul.

Pelarut deutero yang dipakai menghasilkan sinyal sisa dan dapat menggeser sinyal sampel, sehingga pelarut selalu dicatat. Sinyal proton yang mudah bertukar, misalnya O-H, dapat melebar atau hilang bila ada air.

Spektrum dua dimensi dibaca sebagai peta. Sumbu horizontal dan vertikal adalah pergeseran kimia, dan bintik di dalam peta menunjukkan korelasi. Pada COSY, bintik di luar diagonal menghubungkan dua proton yang berkopling. Pada HSQC, satu bintik mempertemukan pergeseran proton dan pergeseran karbon yang terikat langsung.

Penyusunan struktur dengan data dua dimensi mirip menyusun mozaik. Mula-mula setiap proton dipasangkan dengan karbonnya. Kemudian COSY menyambung proton bertetangga menjadi rantai kecil. Lalu HMBC menyambung rantai-rantai itu melalui karbon kuaterner yang tidak punya proton. Setiap sambungan dicatat sebagai bukti, dan struktur yang tersusun diuji apakah semua korelasi dapat dijelaskan.

Sinyal yang hilang dapat memberi informasi sama pentingnya. Bila korelasi yang seharusnya ada pada struktur kandidat tidak tampak, kandidat itu dipertanyakan, meski ketiadaan korelasi kadang karena konstanta kopling yang kecil dan bukan karena struktur salah.

Waktu pengukuran dua dimensi dapat beberapa jam, dan jumlah sampel yang dibutuhkan lebih besar untuk eksperimen jarak jauh. Karena itu sampel yang sangat sedikit sering diukur dengan probe sensitif atau dengan tabung berukuran kecil.

Untuk senyawa yang sangat kecil jumlahnya, peneliti memilih eksperimen paling informatif terlebih dahulu. HSQC dan HMBC sering diutamakan karena memberi informasi paling banyak tentang kerangka. COSY dan NOESY menyusul bila diperlukan. Pilihan ini menghemat waktu alat yang mahal dan sampel yang berharga.

Kesalahan umum pemula adalah menafsirkan korelasi HMBC sebagai hanya tiga ikatan. Korelasi dapat muncul pada dua, tiga, bahkan empat ikatan pada sistem tertentu, misalnya melalui ikatan rangkap atau cincin aromatik. Karena itu satu korelasi diperiksa dengan korelasi lain sebelum dijadikan dasar.

## NMR dua dimensi

```visual
{"id": "nmr2", "jenis": "pasangan", "judul": "NMR dua dimensi", "pasangan": [{"a": "COSY", "b": "proton bertetangga"}, {"a": "HSQC", "b": "proton dan karbon langsung"}, {"a": "HMBC", "b": "proton dan karbon dua atau tiga ikatan"}, {"a": "NOESY", "b": "ruang dekat"}, {"a": "DEPT", "b": "jenis karbon"}]}
```

NMR satu dimensi sering terlalu padat untuk senyawa kompleks. Eksperimen dua dimensi menyebarkan sinyal menjadi peta sehingga hubungan antar atom terlihat.

**COSY** memperlihatkan proton yang berkopling, yaitu bertetangga pada ikatan dekat. **HSQC** menghubungkan setiap proton dengan karbon yang terikat langsung padanya. **HMBC** memperlihatkan korelasi jarak jauh antara proton dan karbon dua sampai tiga ikatan, dan menyambungkan fragmen yang berpisah oleh karbon kuaterner atau heteroatom. **NOESY** memperlihatkan atom yang dekat dalam ruang, berguna untuk stereokimia.

```visual
{"id": "nmr2_alur", "jenis": "alur", "judul": "Membangun kerangka", "langkah": [{"t": "Pasangkan proton dengan karbon", "d": "", "nada": "info"}, {"t": "Susun fragmen dari COSY", "d": "", "nada": "info"}, {"t": "Sambung fragmen dengan HMBC", "d": "", "nada": "warn"}, {"t": "Susun struktur", "d": "", "nada": "good"}]}
```

Strategi umum: pasangkan proton dan karbon dengan HSQC, susun fragmen dengan COSY, lalu sambungkan fragmen dengan HMBC. Hasil akhirnya kandidat struktur yang dicek terhadap semua korelasi.

```visual
{"id": "stereo", "jenis": "banding", "judul": "Stereokimia", "baris": ["Petunjuk"], "panel": [{"judul": "Konstanta kopling", "nilai": ["hubungan cis atau trans"], "nada": "info"}, {"judul": "NOESY", "nilai": ["kedekatan dalam ruang"], "nada": "good"}, {"judul": "Putaran optik", "nilai": ["kiralitas"], "nada": "warn"}, {"judul": "Sinar-X", "nilai": ["struktur pasti"], "nada": "good"}]}
```

Stereokimia ditentukan dengan kombinasi konstanta kopling, NOESY, putaran optik, dan bila mungkin difraksi sinar-X kristal tunggal yang memberikan struktur tiga dimensi pasti.

```visual
{"id": "hmbc", "jenis": "skema", "judul": "Korelasi HMBC: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sinyal 1H\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Proton</text></g><g data-tip=\"sinyal 13C\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Karbon</text></g><g data-tip=\"HMBC dan HSQC\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hubungan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga data"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sinyal 1H\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Proton</text></g><g data-tip=\"sinyal 13C\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Karbon</text></g><g data-tip=\"HMBC dan HSQC\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hubungan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Proton terlihat"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sinyal 1H\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Proton</text></g><g data-tip=\"sinyal 13C\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Karbon</text></g><g data-tip=\"HMBC dan HSQC\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hubungan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Karbon terlihat"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sinyal 1H\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Proton</text></g><g data-tip=\"sinyal 13C\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Karbon</text></g><g data-tip=\"HMBC dan HSQC\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hubungan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Korelasi menyambung"]}]}
```

Dalam praktik, ada tabel yang mencatat setiap posisi karbon dengan pergeseran karbon, pergeseran proton, integrasi, pemecahan, dan korelasi HMBC serta COSY. Tabel ini adalah jantung laporan elusidasi, dan tiap sinyal diberi nomor posisi. Membuatnya memaksa peneliti memastikan tidak ada sinyal yang tertinggal atau terhitung ganda.

Perbandingan dengan senyawa sejenis yang strukturnya sudah diketahui mempercepat pekerjaan. Bila pergeseran sebagian besar atom sama dengan senyawa pustaka dan hanya beberapa berbeda, perbedaan itu menunjuk pada tempat perubahan struktur, misalnya tambahan gugus gula atau gugus asetil.

Perangkat lunak prediksi spektrum dan basis data dapat membantu, tetapi hasilnya tetap diperiksa oleh peneliti. Prediksi dapat meleset untuk struktur yang tidak lazim, dan data eksperimen selalu menjadi dasar terakhir.

Proses berpikir yang baik dalam elusidasi adalah proses eliminasi. Setiap data menolak sebagian kemungkinan, dan yang tersisa setelah semua data dipakai adalah struktur yang bertahan. Karena itu peneliti terbiasa menuliskan hipotesis dan menguji satu per satu, bukan langsung melompat ke satu jawaban.

Laporan struktur akhir disertai gambar dengan penomoran atom yang konsisten, tabel data, dan spektrum pada lampiran. Hal ini memudahkan peninjau memeriksa tiap langkah dan memperkecil peluang kesalahan yang tidak terdeteksi.

Bila senyawa bersifat kiral, konfigurasi mutlak ditetapkan dengan cara tambahan, misalnya membandingkan dikroisme sirkular dengan perhitungan teori atau dengan senyawa acuan. Data ini penting karena dua enansiomer dapat berbeda jauh dalam kerja biologisnya.

## Menggabungkan data

```visual
{"id": "gabung", "jenis": "alur", "judul": "Menggabungkan data", "langkah": [{"t": "Rumus dan DBE", "d": "", "nada": "info"}, {"t": "Gugus fungsi", "d": "", "nada": "info"}, {"t": "Fragmen dari NMR", "d": "", "nada": "warn"}, {"t": "Struktur kandidat lalu dicek semua data", "d": "", "nada": "good"}]}
```

Struktur yang benar harus menjelaskan semua data sekaligus: massa, rumus, DBE, gugus IR, serapan UV, semua sinyal 1H dan 13C, serta semua korelasi dua dimensi. Bila satu data tidak cocok, struktur itu ditolak atau data diperiksa ulang.

Perbandingan dengan pustaka sangat membantu. Data spektrum senyawa yang diketahui dibandingkan dengan isolat pada pelarut yang sama, dan kecocokan mendekati sempurna menyimpulkan kesamaan senyawa. Senyawa baru dilaporkan dengan data lengkap agar orang lain dapat memverifikasi.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Spektrum menunjukkan serapan C=O tajam dan sinyal 13C sekitar 175 ppm. Perkiraan?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Ada sinyal proton sekitar 10 ppm?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Kemungkinan aldehida atau asam", "alasan": "Cek pelarut dan integrasi.", "nada": "info"}, "c": {"tanya": "Ada sinyal oksigenasi 3 sampai 4 ppm?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Kemungkinan ester atau asam dengan gugus oksi", "alasan": "Periksa HMBC.", "nada": "good"}, "e": {"hasil": "Keton atau amida", "alasan": "Cek spektrum lain.", "nada": "info"}}}
```

Bukti yang paling meyakinkan berasal dari beberapa teknik independen yang saling menguatkan. Satu spektrum saja, betapapun indah, jarang cukup.

> [!klinis] Struktur dan keamanan
> Struktur yang benar menentukan sifat obat; kesalahan struktur dapat menyesatkan seluruh pengembangan.

> [!warning] Bias konfirmasi
> Jangan memilih struktur yang lebih dikenal hanya karena familier; pilih yang cocok dengan semua data.

```visual
{"id": "aturan", "jenis": "pasangan", "judul": "Aturan menyaring hipotesis", "pasangan": [{"a": "Rumus", "b": "harus cocok dengan massa teliti"}, {"a": "DBE", "b": "membatasi cincin dan ikatan"}, {"a": "IR", "b": "tanpa karbonil berarti tak ada C=O"}, {"a": "Jumlah C", "b": "cocok dengan sinyal 13C"}, {"a": "Simetri", "b": "sinyal lebih sedikit dari atom"}]}
```

Kebiasaan menyusun tabel data dan memeriksa setiap korelasi mengurangi risiko kesalahan, termasuk bias karena ingin mendapat struktur yang dikenal.

Dalam banyak kasus sejarah, struktur yang dilaporkan kemudian direvisi setelah sintesis total atau data tambahan menunjukkan kesalahan. Fakta ini mengingatkan bahwa elusidasi adalah hipotesis yang terus diuji, dan keterbukaan terhadap koreksi adalah sikap ilmiah yang sehat.

Karena itu laporan yang baik menyebut data mana yang dipakai membedakan isomer dan mengapa kandidat lain ditolak.

## Penerapan: kembali ke dua isomer

Dua isomer posisi dengan data massa dan 1H NMR serupa perlu dibedakan dengan korelasi jarak jauh HMBC dan kedekatan ruang NOESY. Bila keraguan masih ada, kristal untuk sinar-X memberi jawaban pasti. Memilih struktur yang lebih dikenal tanpa data adalah bias, dan laporan yang salah dapat menyesatkan peneliti lain.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: dua struktur cocok", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Data massa dan 1H NMR cocok dengan dua isomer posisi. Langkah?", "opsi": [{"t": "Gunakan HMBC dan NOESY untuk membedakan", "ke": "b"}, {"t": "Pilih yang lebih dikenal", "ke": "x1"}]}, "x1": {"hasil": "Bias", "alasan": "Tidak berdasar data.", "nada": "bad"}, "b": {"tanya": "Bila masih ragu?", "opsi": [{"t": "Cari kristal untuk sinar-X", "ke": "c"}, {"t": "Abaikan keraguan", "ke": "x2"}]}, "x2": {"hasil": "Tidak ilmiah", "alasan": "Struktur harus pasti.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Kristal memberi bukti pasti.", "nada": "good"}}}
```

Ketika berita menyebut senyawa baru ditemukan dari tanaman, dokter dapat membaca dengan bijak bahwa penetapan struktur hanyalah awal, dan jalan menuju obat masih memerlukan banyak tahapan yang panjang.

## Sudut Dokter

Dokter tidak menentukan struktur, tetapi perlu menyadari bahwa identitas senyawa yang tepat adalah dasar klaim obat. Nama senyawa yang salah pada publikasi dapat berakibat pada salah tafsir aktivitas dan keamanan.

Bila sebuah produk menyatakan mengandung senyawa tertentu, apoteker dapat menanyakan data identitas yang mendukungnya, seperti spektrum IR atau massa dibanding baku.

Dalam kontrol mutu, sidik jari IR sering dipakai untuk identifikasi cepat bahan baku. Spektrum sampel dibandingkan dengan spektrum baku, dan bahan yang tidak cocok ditolak sebelum dipakai dalam produksi.

## Sudut Apoteker

Apoteker memakai data spektrum untuk identifikasi bahan baku, seperti IR pada farmakope, dan memahami bahwa kecocokan spektrum dengan baku mendukung identitas.

Urutan berpikir yang dapat diingat: rumus, derajat ketidakjenuhan, gugus fungsi, fragmen, sambungan, lalu pembuktian.

## Pola kasus high-yield {highyield}

- Massa teliti memberi rumus molekul.
- DBE menghitung cincin dan ikatan rangkap.
- IR menunjukkan gugus fungsi.
- n tambah satu untuk pemecahan.
- HMBC menyambung fragmen.
- NOESY untuk kedekatan ruang.

## Flashcard {kartu}

- [spektroskopi UV dan IR] Apa yang diukur oleh spektroskopi UV? :: Serapan sistem terkonjugasi
- [spektroskopi UV dan IR] Apa efek konjugasi lebih panjang? :: Panjang gelombang naik
- [spektroskopi UV dan IR] Apa fungsi pereaksi geser pada flavonoid? :: Menebak posisi hidroksil
- [spektroskopi UV dan IR] Apa yang ditunjukkan spektrum IR? :: Gugus fungsi dalam molekul
- [spektroskopi UV dan IR] Apa rentang pita O-H pada IR? :: Sekitar 3200 sampai 3600
- [spektroskopi UV dan IR] Apa rentang pita karbonil pada IR? :: Sekitar 1650 sampai 1750
- [spektroskopi UV dan IR] Apa rentang pita aromatik pada IR? :: Sekitar 1450 sampai 1600
- [spektroskopi UV dan IR] Apa batas kemampuan spektrum IR? :: Tidak menunjukkan susunan atom
- [spektrometri massa] Apa yang diukur spektrometri massa? :: Rasio massa terhadap muatan
- [spektrometri massa] Apa arti puncak ion molekul? :: Massa molekul senyawa
- [spektrometri massa] Apa kegunaan massa resolusi tinggi? :: Menentukan rumus molekul
- [spektrometri massa] Apa rumus menghitung DBE sederhana? :: C dikurangi H per dua tambah satu
- [spektrometri massa] Apa arti DBE bernilai empat? :: Cincin dan ikatan rangkap
- [spektrometri massa] Apa petunjuk dari pola pecahan massa? :: Gugus yang mudah lepas
- [spektrometri massa] Apa tanda klor atau brom? :: Pola isotop khas
- [spektrometri massa] Apa isi dari aturan nitrogen ini? :: Massa ganjil, nitrogen ganjil
- [NMR satu dimensi] Apa empat informasi dari 1H NMR? :: Geser, integrasi, pecah, kopling
- [NMR satu dimensi] Apa arti integrasi sinyal proton? :: Jumlah proton relatif
- [NMR satu dimensi] Apa aturan pemecahan sinyal proton? :: n tambah satu
- [NMR satu dimensi] Apa nama sinyal proton tanpa tetangga? :: Singlet
- [NMR satu dimensi] Apa daerah pergeseran proton aromatik ini? :: Sekitar 6,5 sampai 8,5
- [NMR satu dimensi] Apa daerah pergeseran karbon karbonil ini? :: Sekitar 170 sampai 220
- [NMR satu dimensi] Apa kegunaan dari eksperimen DEPT ini? :: Membedakan jenis karbon
- [NMR satu dimensi] Apa sebab proton O-H melebar? :: Pertukaran dengan air
- [NMR dua dimensi] Apa kegunaan dari eksperimen COSY ini? :: Proton yang saling berkopling
- [NMR dua dimensi] Apa kegunaan dari eksperimen HSQC ini? :: Proton dan karbon langsung
- [NMR dua dimensi] Apa kegunaan dari eksperimen HMBC ini? :: Menyambung fragmen jarak jauh
- [NMR dua dimensi] Apa kegunaan dari eksperimen NOESY ini? :: Atom dekat dalam ruang
- [NMR dua dimensi] Apa urutan strategi menyusun kerangka molekul? :: HSQC, COSY, lalu HMBC
- [NMR dua dimensi] Apa cara bukti stereokimia pasti? :: Sinar-X kristal tunggal
- [NMR dua dimensi] Apa sebab NMR dua dimensi dipakai? :: Sinyal satu dimensi terlalu padat
- [NMR dua dimensi] Apa yang dilihat HMBC pada karbon kuaterner? :: Korelasi dari proton tetangga
- [menggabungkan data] Apa syarat struktur yang benar? :: Menjelaskan semua data
- [menggabungkan data] Apa tindakan bila satu data tak cocok? :: Tolak struktur atau periksa data
- [menggabungkan data] Apa manfaat membandingkan dengan pustaka? :: Memastikan kesamaan senyawa
- [menggabungkan data] Apa kelebihan beberapa teknik independen? :: Saling menguatkan kesimpulan
- [menggabungkan data] Apa bahaya memilih struktur yang dikenal? :: Bias konfirmasi
- [menggabungkan data] Apa isi laporan senyawa baru? :: Data spektrum lengkap
- [menggabungkan data] Apa langkah awal elusidasi struktur? :: Menentukan rumus molekul
- [menggabungkan data] Apa akibat struktur yang salah? :: Menyesatkan pengembangan obat
