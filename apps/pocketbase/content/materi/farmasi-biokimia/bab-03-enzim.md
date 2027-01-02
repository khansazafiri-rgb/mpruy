<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan cara enzim mempercepat reaksi dan sifat kekhasannya.
- Membedakan apoenzim, kofaktor, koenzim, dan holoenzim.
- Memakai persamaan Michaelis-Menten serta memahami Km, Vmax, dan kcat.
- Membedakan jenis penghambatan dan contoh obatnya.
- Menjelaskan cara tubuh mengatur aktivitas enzim.

## Kasus pembuka

Pak Darto, 45 tahun, menyemprot tanaman dengan racun serangga tanpa masker, sarung tangan, atau baju pelindung. Beberapa jam kemudian ia pusing, mual, muntah, berkeringat banyak, air liurnya terus keluar, pupilnya mengecil, dan napasnya berbunyi. Keluarganya mengira ia masuk angin.

Mengapa satu bahan kimia yang menempel pada satu enzim bisa mengacaukan banyak organ sekaligus? Dan mengapa pakaiannya harus segera dilepas?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Enzim", "d": "mempercepat reaksi hidup", "anak": [{"t": "Sifat", "d": "katalis", "anak": [{"t": "Khas"}]}, {"t": "Kofaktor", "d": "pembantu", "anak": [{"t": "Koenzim"}]}, {"t": "Kinetika", "d": "kecepatan", "anak": [{"t": "Km"}, {"t": "Vmax"}]}, {"t": "Hambatan", "d": "obat, racun", "anak": [{"t": "Jenis"}]}, {"t": "Pengaturan", "d": "sakelar", "anak": [{"t": "Alosterik"}]}]}}
```

Ribuan reaksi berlangsung di dalam sel pada suhu tubuh dengan kecepatan yang tidak mungkin dicapai tanpa bantuan. Bantuan itu adalah **enzim**, sebagian besar berupa protein. Enzim menentukan reaksi mana yang berjalan, kapan, dan seberapa cepat.

Kita mulai dari **sifat** enzim, lalu **pembantunya**, **kinetika** atau ukuran kecepatannya, **penghambatan** yang menjadi dasar banyak obat dan racun, dan **pengaturan** yang membuat metabolisme sesuai kebutuhan. Bagi farmasi, bab ini pintu menuju farmakologi: sebagian besar obat dimetabolisme enzim dan banyak yang bekerja dengan menghambatnya.

Cara paling mudah membayangkan enzim adalah petugas loket yang sangat cepat. Ia hanya melayani jenis berkas tertentu, menyelesaikannya, lalu segera menerima berkas berikutnya. Menambah jumlah berkas membuat ia lebih sibuk sampai batas kemampuannya; setelah itu antrean tidak lagi mempercepat apa pun. Menambah petugas, atau membuat petugas bekerja lebih sigap, barulah menambah hasil. Gambaran sederhana ini sudah memuat inti kinetika, penghambatan, dan pengaturan.

Tidak semua katalis biologis berupa protein. Sebagian molekul RNA, disebut ribozim, juga mampu mempercepat reaksi; bagian ribosom yang membentuk ikatan peptida termasuk di antaranya. Namun hampir semua enzim yang diperiksa di klinik dan menjadi sasaran obat adalah protein, sehingga semua sifat protein berlaku: bentuknya menentukan kerja, dan perubahan suhu atau pH dapat merusaknya.

## Sifat enzim

```visual
{"id": "siklus", "jenis": "skema", "judul": "Siklus kerja enzim: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 120\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"substrat cocok dengan pusat aktif\"><rect x=\"10\" y=\"50\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"50.0\" y=\"71.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Substrat</text></g><g data-tip=\"kompleks enzim-substrat, keadaan transisi distabilkan\"><rect x=\"110\" y=\"50\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"150.0\" y=\"72.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">E-S</text></g><g data-tip=\"produk masih menempel\"><rect x=\"210\" y=\"50\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"250.0\" y=\"72.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">E-P</text></g><g data-tip=\"produk lepas, enzim dipakai lagi\"><rect x=\"305\" y=\"50\" width=\"70\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"340.0\" y=\"72.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">E + P</text></g><path d=\"M92 68 L108 68\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"108,68 101.7,71.0 101.7,65.0\" fill=\"var(--muted)\"/><path d=\"M192 68 L208 68\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"208,68 201.7,71.0 201.7,65.0\" fill=\"var(--muted)\"/><path d=\"M292 68 L303 68\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"303,68 296.7,71.0 296.7,65.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Enzim tidak habis"]}, {"judul": "Masuk", "svg": "<svg viewBox=\"0 0 360 120\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"substrat cocok dengan pusat aktif\"><rect x=\"10\" y=\"50\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"50.0\" y=\"71.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Substrat</text></g><g data-tip=\"kompleks enzim-substrat, keadaan transisi distabilkan\"><rect x=\"110\" y=\"50\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"150.0\" y=\"72.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">E-S</text></g><g data-tip=\"produk masih menempel\"><rect x=\"210\" y=\"50\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"250.0\" y=\"72.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">E-P</text></g><g data-tip=\"produk lepas, enzim dipakai lagi\"><rect x=\"305\" y=\"50\" width=\"70\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"340.0\" y=\"72.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">E + P</text></g><path d=\"M92 68 L108 68\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"108,68 101.7,71.0 101.7,65.0\" fill=\"var(--muted)\"/><path d=\"M192 68 L208 68\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"208,68 201.7,71.0 201.7,65.0\" fill=\"var(--muted)\"/><path d=\"M292 68 L303 68\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"303,68 296.7,71.0 296.7,65.0\" fill=\"var(--muted)\"/></svg>", "tab": "S", "nada": "good", "butir": ["Substrat"]}, {"judul": "Kompleks", "svg": "<svg viewBox=\"0 0 360 120\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"substrat cocok dengan pusat aktif\"><rect x=\"10\" y=\"50\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"50.0\" y=\"71.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Substrat</text></g><g data-tip=\"kompleks enzim-substrat, keadaan transisi distabilkan\"><rect x=\"110\" y=\"50\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"150.0\" y=\"72.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">E-S</text></g><g data-tip=\"produk masih menempel\"><rect x=\"210\" y=\"50\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"250.0\" y=\"72.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">E-P</text></g><g data-tip=\"produk lepas, enzim dipakai lagi\"><rect x=\"305\" y=\"50\" width=\"70\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"340.0\" y=\"72.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">E + P</text></g><path d=\"M92 68 L108 68\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"108,68 101.7,71.0 101.7,65.0\" fill=\"var(--muted)\"/><path d=\"M192 68 L208 68\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"208,68 201.7,71.0 201.7,65.0\" fill=\"var(--muted)\"/><path d=\"M292 68 L303 68\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"303,68 296.7,71.0 296.7,65.0\" fill=\"var(--muted)\"/></svg>", "tab": "ES", "nada": "warn", "butir": ["Transisi"]}, {"judul": "Keluar", "svg": "<svg viewBox=\"0 0 360 120\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"substrat cocok dengan pusat aktif\"><rect x=\"10\" y=\"50\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"50.0\" y=\"71.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Substrat</text></g><g data-tip=\"kompleks enzim-substrat, keadaan transisi distabilkan\"><rect x=\"110\" y=\"50\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"150.0\" y=\"72.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">E-S</text></g><g data-tip=\"produk masih menempel\"><rect x=\"210\" y=\"50\" width=\"80\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"250.0\" y=\"72.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">E-P</text></g><g data-tip=\"produk lepas, enzim dipakai lagi\"><rect x=\"305\" y=\"50\" width=\"70\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"340.0\" y=\"72.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">E + P</text></g><path d=\"M92 68 L108 68\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"108,68 101.7,71.0 101.7,65.0\" fill=\"var(--muted)\"/><path d=\"M192 68 L208 68\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"208,68 201.7,71.0 201.7,65.0\" fill=\"var(--muted)\"/><path d=\"M292 68 L303 68\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"303,68 296.7,71.0 296.7,65.0\" fill=\"var(--muted)\"/></svg>", "tab": "P", "nada": "info", "butir": ["Dipakai lagi"]}]}
```

Enzim mengikat substrat pada **pusat aktif**, sebuah celah yang dibentuk lipatan protein. Model kunci dan anak kunci menggambarkan kecocokan bentuk, sedangkan model kecocokan terimbas menggambarkan pusat aktif yang menyesuaikan diri saat substrat datang. Setelah produk lepas, enzim kembali seperti semula dan dapat dipakai berulang kali, sehingga jumlah sedikit sudah cukup.

```visual
{"id": "energi", "jenis": "kurva", "judul": "Energi reaksi dengan dan tanpa enzim", "kualitatif": true, "x": {"min": 0, "max": 10, "label": "Jalannya reaksi"}, "y": {"min": 0, "max": 100, "label": "Energi"}, "seri": [{"nama": "Tanpa enzim", "nada": "bad", "titik": [[0, 40], [2, 55], [4, 90], [5, 95], [6, 85], [8, 35], [10, 20]]}, {"nama": "Dengan enzim", "nada": "good", "titik": [[0, 40], [2, 48], [4, 62], [5, 65], [6, 55], [8, 30], [10, 20]]}]}
```

Setiap reaksi harus melewati keadaan transisi berenergi tinggi. Selisih energi dari bahan awal ke puncak disebut **energi aktivasi**. Enzim menstabilkan keadaan transisi sehingga puncak itu lebih rendah dan lebih banyak molekul sanggup melewatinya tiap detik.

```visual
{"id": "sifat", "jenis": "banding", "judul": "Yang diubah dan tidak oleh enzim", "baris": ["Contoh"], "panel": [{"judul": "Diubah", "nilai": ["laju dan energi aktivasi"], "nada": "good"}, {"judul": "Tidak diubah", "nilai": ["arah kesetimbangan dan energi bebas"], "nada": "warn"}]}
```

Enzim mempercepat reaksi maju dan balik sama besar. Ia membantu reaksi mencapai kesetimbangan lebih cepat, tetapi tidak membuat reaksi yang tidak menguntungkan secara energi menjadi berjalan sendiri. Reaksi seperti itu di dalam sel digabungkan dengan reaksi lain yang melepas energi, sering berupa pemecahan ATP.

Kekhasan enzim tinggi. Sebagian hanya mengenali satu substrat, bahkan hanya satu dari dua bentuk cermin. Sebagian lain menerima sekelompok zat yang mirip; enzim hati pemetabolisme obat termasuk yang longgar sehingga satu enzim menangani banyak obat dan menjadi tempat interaksi.

```visual
{"id": "kelas", "jenis": "hierarki", "judul": "Enam kelas utama enzim", "akar": {"t": "Menurut reaksi", "d": "nama berakhiran -ase", "anak": [{"t": "Redoks", "d": "oksidoreduktase", "anak": [{"t": "Dehidrogenase"}]}, {"t": "Pindah", "d": "transferase", "anak": [{"t": "Kinase"}]}, {"t": "Air", "d": "hidrolase", "anak": [{"t": "Protease"}]}, {"t": "Lain", "d": "liase, isomerase, ligase", "anak": [{"t": "Ikat, ubah bentuk"}]}]}}
```

Banyak reaksi serupa dikerjakan oleh **isoenzim**, yaitu bentuk berbeda dari enzim yang sama fungsinya, tersebar di jaringan berbeda. Sifat ini dimanfaatkan sebagai penanda: bila sel rusak, enzimnya bocor ke darah. Peningkatan transaminase mengarah ke kerusakan sel hati, amilase dan lipase ke pankreas, sedangkan kreatin kinase ke otot.

```visual
{"id": "suhu", "jenis": "kurva", "judul": "Pengaruh suhu terhadap aktivitas", "kualitatif": true, "x": {"min": 0, "max": 70, "label": "Suhu (°C)"}, "y": {"min": 0, "max": 110, "label": "Aktivitas relatif (%)"}, "seri": [{"nama": "Enzim manusia", "nada": "warn", "titik": [[0, 8], [10, 18], [20, 35], [30, 65], [37, 100], [45, 70], [55, 15], [65, 2]]}]}
```

Kecepatan naik dengan suhu karena tumbukan bertambah, sampai protein mulai terdenaturasi dan aktivitas jatuh. Itulah sebabnya suhu rendah mengawetkan makanan dan sampel, sedangkan panas tinggi mematikan enzim.

```visual
{"id": "ph", "jenis": "banding", "judul": "pH optimum khas", "baris": ["pH", "Tempat"], "panel": [{"judul": "Pepsin", "nilai": ["sekitar 2", "lambung"], "nada": "bad"}, {"judul": "Amilase ludah", "nilai": ["sekitar 7", "mulut"], "nada": "info"}, {"judul": "Tripsin", "nilai": ["sekitar 8", "usus halus"], "nada": "good"}]}
```

pH mengubah muatan gugus pada pusat aktif dan substrat. Tiap enzim memiliki pH terbaik sesuai tempat kerjanya.

Nama enzim biasanya menyebut substrat atau jenis reaksinya, diakhiri huruf -ase: laktase memecah laktosa, urease memecah urea, dan DNA polimerase menyusun DNA. Beberapa nama lama tidak mengikuti aturan itu, misalnya pepsin dan tripsin.

Sebagian enzim berkumpul dalam satu kompleks sehingga produk dari satu langkah langsung diserahkan ke langkah berikutnya tanpa hanyut ke tempat lain. Susunan seperti ini mempercepat jalur dan mencegah zat antara yang reaktif berkeliaran. Kompleks yang mengubah piruvat menjadi asetil-KoA adalah contohnya, dan ia memerlukan lima koenzim sekaligus, sebagian besar turunan vitamin B.

Satuan aktivitas enzim menyatakan jumlah substrat yang diubah per menit pada kondisi baku. Di laboratorium klinik hasil ditulis sebagai satuan per liter. Angka rujukan berbeda antar alat dan metode, sehingga hasil selalu dibandingkan dengan rentang laboratorium yang memeriksanya.

## Kofaktor

Banyak enzim memerlukan pembantu bukan protein.

```visual
{"id": "kofaktor", "jenis": "banding", "judul": "Istilah pembantu enzim", "baris": ["Arti", "Contoh"], "panel": [{"judul": "Apoenzim", "nilai": ["protein belum aktif", "tanpa pembantu"], "nada": "warn"}, {"judul": "Kofaktor logam", "nilai": ["ion", "Mg, Zn, Fe"], "nada": "info"}, {"judul": "Koenzim", "nilai": ["organik", "NAD+, FAD"], "nada": "good"}, {"judul": "Holoenzim", "nilai": ["lengkap dan aktif", "protein + kofaktor"], "nada": "good"}]}
```

**Kofaktor** adalah komponen nonprotein yang diperlukan untuk aktivitas. Yang berupa molekul organik disebut **koenzim**, dan yang terikat sangat erat disebut gugus prostetik. Ion logam membantu menstabilkan muatan atau ikut memindahkan elektron; magnesium menemani hampir semua reaksi yang memakai ATP.

```visual
{"id": "vit", "jenis": "pasangan", "judul": "Vitamin dan koenzimnya", "pasangan": [{"a": "B1 tiamin", "b": "TPP"}, {"a": "B2 riboflavin", "b": "FAD"}, {"a": "B3 niasin", "b": "NAD+"}, {"a": "B6 piridoksin", "b": "PLP"}, {"a": "B9 folat", "b": "tetrahidrofolat"}, {"a": "B7 biotin", "b": "karboksilasi"}]}
```

Sebagian besar koenzim berasal dari vitamin, terutama kelompok B. Karena itu kekurangan vitamin memperlihatkan gejala pada jaringan yang banyak memakai jalur terkait. Kekurangan tiamin menghambat pembakaran glukosa sehingga saraf dan jantung terganggu; pada orang dengan kekurangan berat, tiamin diberikan sebelum glukosa.

Koenzim bekerja sebagai pengangkut. NAD+ dan FAD membawa elektron, koenzim A membawa gugus asil, tetrahidrofolat membawa satuan satu karbon, dan PLP membantu reaksi asam amino. Setelah mengantar muatannya, koenzim harus didaur ulang agar jalur terus berjalan.

```visual
{"id": "metanol", "jenis": "pohon", "judul": "Keracunan metanol", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Metanol diubah alkohol dehidrogenase menjadi?", "opsi": [{"t": "Format yang beracun bagi saraf mata", "ke": "b"}, {"t": "Gula", "ke": "x"}]}, "x": {"hasil": "Keliru", "alasan": "Hasilnya formaldehida lalu asam format.", "nada": "bad"}, "b": {"tanya": "Mengapa etanol atau fomepizol menolong?", "opsi": [{"t": "Menghambat jalur pembentukan racun", "ke": "c"}, {"t": "Mempercepat pembentukan format", "ke": "y"}]}, "y": {"hasil": "Keliru", "alasan": "Itu akan memperberat keracunan.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Hanya dilakukan di rumah sakit.", "nada": "good"}}}
```

Kekurangan mineral juga memengaruhi enzim. Seng diperlukan ratusan enzim sehingga kekurangannya mengganggu penyembuhan luka dan pengecapan. Zat besi berada dalam enzim rantai pernapasan, tembaga dalam enzim pengolah besi dan pembentuk jaringan ikat, dan selenium dalam enzim antioksidan. Kelebihan mineral pun berbahaya, sehingga suplemen tidak diberikan sembarangan.

Obat tertentu dapat menimbulkan kekurangan koenzim. Obat tuberkulosis isoniazid mengganggu vitamin B6 sehingga muncul kesemutan, dan karena itu B6 sering diberikan bersamanya pada kelompok berisiko. Metotreksat menghabiskan folat aktif, sehingga pada pemakaian tertentu diberikan asam folat atau leukovorin sesuai anjuran dokter.

## Kinetika enzim

```visual
{"id": "mm", "jenis": "kurva", "judul": "Kurva Michaelis-Menten", "kualitatif": true, "x": {"min": 0, "max": 20, "label": "[S] (mmol/L)"}, "y": {"min": 0, "max": 110, "label": "Laju (% Vmax)"}, "seri": [{"nama": "Enzim", "nada": "info", "titik": [[0, 0], [1, 33], [2, 50], [4, 67], [8, 80], [12, 86], [20, 91]]}]}
```

Pada kadar substrat rendah, laju hampir sebanding dengan kadar substrat. Makin banyak substrat, makin sering pusat aktif terisi, sampai hampir semua enzim sibuk dan laju mendatar di **Vmax**. Persamaan Michaelis-Menten: v = Vmax [S] / (Km + [S]).

```visual
{"id": "laju", "jenis": "kalkulator", "judul": "Kalkulator Michaelis-Menten", "input": [{"k": "v", "l": "Vmax", "v": 100, "u": "µmol/menit"}, {"k": "k", "l": "Km", "v": 2, "u": "mmol/L"}, {"k": "s", "l": "Substrat", "v": 2, "u": "mmol/L"}], "langkah": [], "hasil": {"l": "Laju", "f": "v*s/(k+s)", "u": "µmol/menit", "catatan": "Saat [S] = Km, laju separuh Vmax."}, "contoh": [{"nama": "substrat berlebih", "nilai": {"s": 38}}]}
```

**Km** adalah kadar substrat saat laju mencapai separuh Vmax. Km kecil berarti enzim sudah bekerja baik pada kadar substrat rendah, sering diartikan afinitas tinggi. Heksokinase, yang Km-nya kecil, menangkap glukosa walau kadarnya rendah, sedangkan glukokinase hati dengan Km besar baru giat ketika glukosa melimpah sesudah makan.

```visual
{"id": "jenuh", "jenis": "tahap", "judul": "Tiga daerah kurva", "tahap": [{"label": "S << Km", "judul": "Hampir lurus", "nada": "info", "butir": ["laju sebanding substrat"]}, {"label": "S = Km", "judul": "Separuh", "nada": "warn", "butir": ["setengah Vmax"]}, {"label": "S >> Km", "judul": "Jenuh", "nada": "good", "butir": ["mendekati Vmax, orde nol"]}]}
```

Vmax sebanding dengan jumlah enzim; menambah enzim menaikkan Vmax tanpa mengubah Km. **Bilangan pergantian** atau kcat menyatakan berapa molekul substrat diubah satu molekul enzim tiap detik. Perbandingan kcat/Km menggambarkan efisiensi enzim pada kadar substrat rendah.

```visual
{"id": "kcat", "jenis": "kalkulator", "judul": "Bilangan pergantian", "input": [{"k": "v", "l": "Vmax", "v": 600, "u": "µmol/detik"}, {"k": "e", "l": "Jumlah enzim", "v": 2, "u": "µmol"}], "langkah": [], "hasil": {"l": "kcat", "f": "v/e", "u": "per detik", "catatan": "Molekul substrat per molekul enzim per detik."}, "contoh": [{"nama": "enzim lebih banyak", "nilai": {"e": 6}}]}
```

Grafik kebalikan ganda, atau Lineweaver-Burk, memplot 1/v terhadap 1/[S] sehingga menjadi garis lurus. Titik potong sumbu tegak adalah 1/Vmax dan titik potong sumbu datar adalah minus 1/Km.

Konsep ini menjelaskan farmakokinetika. Bila kadar obat jauh di bawah Km enzim pemetabolismenya, pengeluaran sebanding dengan kadar. Bila kadarnya mendekati atau melampaui Km, enzim jenuh dan sedikit kenaikan dosis dapat menaikkan kadar secara tidak sebanding, seperti pada fenitoin dan etanol.

Untuk mengukur Km dan Vmax, peneliti mengambil laju awal, yaitu saat produk masih sedikit sehingga reaksi balik belum berarti. Beberapa campuran dengan kadar substrat berbeda diukur pada jumlah enzim yang sama, lalu lajunya diplot. Bila kadar substrat yang dipakai terlalu sempit, perkiraan kedua angka itu menjadi tidak pasti.

Sejumlah enzim tidak mengikuti bentuk hiperbola sederhana. Enzim dengan beberapa subunit yang saling memengaruhi menghasilkan kurva berbentuk S, sehingga perubahan kadar substrat di daerah tengah menimbulkan perubahan laju yang tajam. Sifat ini membuat enzim peka sebagai sakelar.

Reaksi dengan dua substrat, yang sangat umum, dapat berlangsung berurutan, keduanya menempel dahulu, atau bergantian seperti pingpong: substrat pertama meninggalkan sebagian gugusnya pada enzim lalu pergi sebelum substrat kedua datang. Transaminasi yang memakai PLP mengikuti pola bergantian itu.

## Inhibisi

```visual
{"id": "jenis", "jenis": "skema", "judul": "Jenis hambatan: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 158\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"enzim dengan pusat aktif\"><rect x=\"130\" y=\"50\" width=\"120\" height=\"44\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"76.5\" font-size=\"13\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Enzim</text></g><g data-tip=\"mirip substrat, berebut pusat aktif\"><rect x=\"10\" y=\"10\" width=\"90\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"55.0\" y=\"30.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kompetitif</text></g><g data-tip=\"menempel di tempat lain\"><rect x=\"280\" y=\"10\" width=\"90\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"325.0\" y=\"30.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Nonkompetitif</text></g><g data-tip=\"ikatan kovalen, enzim mati\"><rect x=\"145\" y=\"120\" width=\"90\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"138.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ireversibel</text></g><path d=\"M102 30 L132 55\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"132,55 125.2,53.3 129.1,48.6\" fill=\"var(--muted)\"/><path d=\"M278 30 L248 55\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"248,55 250.9,48.6 254.8,53.3\" fill=\"var(--muted)\"/><path d=\"M190 118 L190 96\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"190,96 193.0,102.3 187.0,102.3\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga cara"]}, {"judul": "Berebut", "svg": "<svg viewBox=\"0 0 360 158\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"enzim dengan pusat aktif\"><rect x=\"130\" y=\"50\" width=\"120\" height=\"44\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"76.5\" font-size=\"13\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Enzim</text></g><g data-tip=\"mirip substrat, berebut pusat aktif\"><rect x=\"10\" y=\"10\" width=\"90\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"55.0\" y=\"30.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kompetitif</text></g><g data-tip=\"menempel di tempat lain\"><rect x=\"280\" y=\"10\" width=\"90\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"325.0\" y=\"30.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Nonkompetitif</text></g><g data-tip=\"ikatan kovalen, enzim mati\"><rect x=\"145\" y=\"120\" width=\"90\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"138.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ireversibel</text></g><path d=\"M102 30 L132 55\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"132,55 125.2,53.3 129.1,48.6\" fill=\"var(--muted)\"/><path d=\"M278 30 L248 55\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"248,55 250.9,48.6 254.8,53.3\" fill=\"var(--muted)\"/><path d=\"M190 118 L190 96\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"190,96 193.0,102.3 187.0,102.3\" fill=\"var(--muted)\"/></svg>", "tab": "Komp", "nada": "good", "butir": ["Km naik"]}, {"judul": "Tempat lain", "svg": "<svg viewBox=\"0 0 360 158\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"enzim dengan pusat aktif\"><rect x=\"130\" y=\"50\" width=\"120\" height=\"44\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"76.5\" font-size=\"13\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Enzim</text></g><g data-tip=\"mirip substrat, berebut pusat aktif\"><rect x=\"10\" y=\"10\" width=\"90\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"55.0\" y=\"30.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kompetitif</text></g><g data-tip=\"menempel di tempat lain\"><rect x=\"280\" y=\"10\" width=\"90\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"325.0\" y=\"30.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Nonkompetitif</text></g><g data-tip=\"ikatan kovalen, enzim mati\"><rect x=\"145\" y=\"120\" width=\"90\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"138.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ireversibel</text></g><path d=\"M102 30 L132 55\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"132,55 125.2,53.3 129.1,48.6\" fill=\"var(--muted)\"/><path d=\"M278 30 L248 55\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"248,55 250.9,48.6 254.8,53.3\" fill=\"var(--muted)\"/><path d=\"M190 118 L190 96\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"190,96 193.0,102.3 187.0,102.3\" fill=\"var(--muted)\"/></svg>", "tab": "Nonkomp", "nada": "warn", "butir": ["Vmax turun"]}, {"judul": "Kovalen", "svg": "<svg viewBox=\"0 0 360 158\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"enzim dengan pusat aktif\"><rect x=\"130\" y=\"50\" width=\"120\" height=\"44\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"76.5\" font-size=\"13\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Enzim</text></g><g data-tip=\"mirip substrat, berebut pusat aktif\"><rect x=\"10\" y=\"10\" width=\"90\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"55.0\" y=\"30.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kompetitif</text></g><g data-tip=\"menempel di tempat lain\"><rect x=\"280\" y=\"10\" width=\"90\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"325.0\" y=\"30.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Nonkompetitif</text></g><g data-tip=\"ikatan kovalen, enzim mati\"><rect x=\"145\" y=\"120\" width=\"90\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"138.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ireversibel</text></g><path d=\"M102 30 L132 55\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"132,55 125.2,53.3 129.1,48.6\" fill=\"var(--muted)\"/><path d=\"M278 30 L248 55\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"248,55 250.9,48.6 254.8,53.3\" fill=\"var(--muted)\"/><path d=\"M190 118 L190 96\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"190,96 193.0,102.3 187.0,102.3\" fill=\"var(--muted)\"/></svg>", "tab": "Irrev", "nada": "bad", "butir": ["Permanen"]}]}
```

Penghambat dapat balik menempel secara lemah dan dapat lepas. **Penghambat kompetitif** mirip substrat dan berebut pusat aktif; menambah substrat cukup banyak dapat mengalahkannya, sehingga Vmax tetap tetapi Km tampak naik. **Penghambat nonkompetitif** menempel di tempat lain dan menurunkan kemampuan katalisis, sehingga Vmax turun dan Km pada bentuk murninya tetap. **Penghambat unkompetitif** hanya menempel pada kompleks enzim-substrat.

```visual
{"id": "efek", "jenis": "banding", "judul": "Efek terhadap Km dan Vmax", "baris": ["Km", "Vmax"], "panel": [{"judul": "Kompetitif", "nilai": ["naik", "tetap"], "nada": "info"}, {"judul": "Nonkompetitif", "nilai": ["tetap", "turun"], "nada": "warn"}, {"judul": "Unkompetitif", "nilai": ["turun", "turun"], "nada": "bad"}]}
```

**Penghambat ireversibel** membentuk ikatan kovalen atau ikatan sangat kuat sehingga enzim tidak pulih; aktivitas baru kembali setelah sel membuat enzim baru. Aspirin mengasetilasi siklooksigenase; karena trombosit tidak berinti dan tidak dapat membuat protein baru, efeknya bertahan selama umur trombosit.

```visual
{"id": "obat", "jenis": "pasangan", "judul": "Obat dan enzim sasarannya", "pasangan": [{"a": "Statin", "b": "HMG-KoA reduktase"}, {"a": "Metotreksat", "b": "dihidrofolat reduktase"}, {"a": "Aspirin", "b": "siklooksigenase"}, {"a": "Penghambat ACE", "b": "enzim pengubah angiotensin"}, {"a": "Organofosfat", "b": "asetilkolinesterase"}, {"a": "Alopurinol", "b": "xantin oksidase"}]}
```

> [!klinis] Interaksi obat lewat enzim hati
> Obat penghambat enzim sitokrom menaikkan kadar obat lain, sedangkan penginduksi menurunkannya sehingga terapi bisa gagal.

Jus jeruk bali, obat herbal tertentu, dan rokok juga dapat mengubah aktivitas enzim pemetabolisme. Karena itu riwayat makanan, jamu, dan suplemen perlu ditanyakan, bukan hanya obat resep.

Banyak penghambat obat dirancang menyerupai keadaan transisi karena enzim mengikat bentuk itu paling erat. Obat penghambat protease pada infeksi HIV dan beberapa obat antihipertensi dikembangkan dengan mempelajari bentuk pusat aktif. Makin khas suatu penghambat terhadap enzim sasaran, makin kecil peluang efek samping dari enzim lain yang mirip.

Sebaliknya, menghambat enzim milik kuman yang tidak dimiliki manusia memberi kekhasan yang baik. Penisilin mengikat secara kovalen enzim penyusun dinding bakteri, sedangkan sulfonamid meniru bahan pembuat folat yang disintesis bakteri. Manusia memperoleh folat dari makanan sehingga jalur itu tidak terganggu.

Bakteri dapat melawan dengan membuat enzim perusak obat, misalnya beta-laktamase yang memutus cincin penisilin. Karena itu sebagian antibiotik dipasangkan dengan penghambat enzim tersebut.

## Regulasi enzim

```visual
{"id": "atur", "jenis": "hierarki", "judul": "Cara mengatur enzim", "akar": {"t": "Cepat atau lambat", "d": "sesuai kebutuhan", "anak": [{"t": "Cepat", "d": "detik-menit", "anak": [{"t": "Alosterik"}, {"t": "Fosforilasi"}]}, {"t": "Lambat", "d": "jam-hari", "anak": [{"t": "Jumlah enzim"}]}, {"t": "Sekali jalan", "d": "pemotongan", "anak": [{"t": "Zimogen"}]}]}}
```

Sel tidak menjalankan semua jalur sekaligus. **Pengaturan alosterik** terjadi saat molekul menempel di tempat lain dan mengubah bentuk enzim; kurvanya sering berbentuk S. **Modifikasi kovalen**, terutama penambahan fosfat oleh kinase dan pelepasannya oleh fosfatase, menyalakan atau mematikan enzim sebagai tanggapan terhadap hormon.

```visual
{"id": "umpan", "jenis": "alur", "judul": "Umpan balik negatif", "langkah": [{"t": "Bahan A", "d": "", "nada": "info"}, {"t": "Enzim pertama", "d": "kunci", "nada": "warn"}, {"t": "Zat antara", "d": "", "nada": "info"}, {"t": "Produk akhir", "d": "menumpuk", "nada": "good"}, {"t": "Menghambat enzim pertama", "d": "jalur melambat", "nada": "bad"}]}
```

Pada umpan balik negatif, produk akhir menghambat enzim awal jalurnya sehingga bahan tidak terbuang. Enzim yang dikendalikan seperti ini biasanya yang mengerjakan langkah penentu laju.

Jumlah enzim juga diatur: gen dinyalakan atau dimatikan, dan enzim dihancurkan. Perubahan ini memakan waktu berjam-jam sampai berhari-hari. Sebagian enzim dibuat sebagai zimogen yang baru aktif setelah dipotong di tempat yang tepat, seperti enzim pencernaan dan faktor pembekuan. Pemisahan ruang di dalam sel pun membantu: jalur pembuatan dan pembongkaran lemak berada di tempat berbeda sehingga tidak saling meniadakan.

> [!warning] Aktivitas enzim dalam darah bukan diagnosis tunggal
> Nilai yang naik harus dibaca bersama gejala, waktu pengambilan, dan pemeriksaan lain.

```visual
{"id": "pasang", "jenis": "pasangan", "judul": "Pasangkan istilah dan arti", "pasangan": [{"a": "Km", "b": "substrat saat separuh laju maksimum"}, {"a": "Vmax", "b": "laju saat jenuh"}, {"a": "kcat", "b": "pergantian per enzim per detik"}, {"a": "Alosterik", "b": "diatur dari tempat lain"}, {"a": "Zimogen", "b": "belum aktif"}, {"a": "Isoenzim", "b": "bentuk lain di jaringan lain"}]}
```

Cacat bawaan pada satu enzim memperlihatkan betapa pentingnya tiap langkah. Bahan sebelum langkah yang macet menumpuk dan produk sesudahnya berkurang. Pada fenilketonuria, fenilalanin menumpuk dan merusak otak yang sedang berkembang; skrining bayi baru lahir dan pengaturan makanan sejak dini mencegah sebagian besar kerusakan. Pada kekurangan enzim glukosa-6-fosfat dehidrogenase, sel darah merah mudah pecah bila terkena obat atau makanan pemicu tertentu, sehingga riwayatnya harus diketahui sebelum obat diberikan.

Perbedaan genetik juga membuat orang memetabolisme obat dengan kecepatan berbeda. Pemetabolisme lambat dapat menumpuk obat sehingga keracunan pada dosis biasa, sedangkan pemetabolisme sangat cepat dapat tidak memperoleh manfaat atau justru terlalu banyak membentuk zat aktif dari obat awal.

Enzim dipakai pula di laboratorium. Pemeriksaan gula darah memakai enzim yang khusus terhadap glukosa, sehingga zat lain tidak banyak mengganggu. Pemeriksaan imunologi memakai enzim sebagai penanda yang menghasilkan warna, dan pengukuran dilakukan pada suhu, pH, serta waktu yang dibakukan agar hasilnya dapat dibandingkan.

Hormon mengatur banyak enzim sekaligus. Sesudah makan, insulin mendorong penyimpanan bahan bakar, sebagian dengan melepas fosfat dari enzim tertentu. Saat puasa, glukagon menaikkan sinyal yang memasang fosfat sehingga glikogen dipecah dan glukosa dilepas. Satu sinyal dapat melewati beberapa kinase berantai, sehingga sedikit hormon menghasilkan perubahan besar.

Sel juga menandai enzim yang rusak atau tidak lagi diperlukan dengan protein kecil bernama ubikuitin, lalu menghancurkannya di proteasom. Keseimbangan antara pembuatan dan penghancuran menentukan banyaknya enzim pada suatu waktu.

## Penerapan: kembali ke Pak Darto

Racun serangga golongan organofosfat mengikat asetilkolinesterase. Enzim itu biasanya memecah asetilkolin dalam sekejap. Ketika ia lumpuh, asetilkolin menumpuk di sambungan saraf: kelenjar terus mengeluarkan cairan, pupil mengecil, saluran napas menyempit dan penuh lendir, usus bergejolak, dan otot berkedut lalu lemah. Bahan itu dapat terus meresap lewat kulit dari pakaian basah.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: Pak Darto, keracunan semprotan", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Petani menyemprot tanpa pelindung, lalu banyak air liur, muntah, pupil kecil, sesak. Enzim apa terganggu?", "opsi": [{"t": "Asetilkolinesterase", "ke": "b"}, {"t": "Amilase", "ke": "x1"}, {"t": "Pepsin", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Amilase tidak memberi tanda ini.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Pepsin tidak terkait saraf.", "nada": "bad"}, "b": {"tanya": "Akibatnya?", "opsi": [{"t": "Asetilkolin menumpuk", "ke": "c"}, {"t": "Asetilkolin habis", "ke": "x3"}, {"t": "Adrenalin hilang", "ke": "x4"}]}, "x3": {"hasil": "Keliru", "alasan": "Penguraiannya yang terhenti.", "nada": "bad"}, "x4": {"hasil": "Keliru", "alasan": "Sasarannya kolinesterase.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Gawat darurat: lepas pakaian terpapar, cuci, bawa ke rumah sakit.", "nada": "good"}}}
```

Di rumah sakit, atropin melawan kerja asetilkolin pada reseptor muskarinik, dan pralidoksim dapat mengaktifkan kembali enzim bila diberikan sebelum ikatannya menjadi permanen. Penolong harus melindungi diri agar tidak ikut terpapar.

Sesudah pulih, penyebab paparan perlu dibicarakan: apakah ia tahu cara mencampur dengan aman, adakah alat pelindung yang terjangkau, dan bagaimana pakaian kerja dicuci terpisah. Pencegahan di lapangan menyelamatkan lebih banyak orang daripada antidot, dan keluarga perlu tahu tanda awal agar tidak lagi mengira keluhan seperti itu sekadar masuk angin.

## Sudut Dokter

Dokter mengutamakan jalan napas dan pernapasan, menanyakan nama bahan dan waktu paparan, menilai pupil, lendir, denyut, serta kekuatan otot, dan memantau beberapa hari karena kelemahan dapat muncul belakangan.

Dokter juga memeriksa aktivitas kolinesterase darah bila tersedia, sebagai petunjuk beratnya paparan dan pemulihan. Hasilnya dibaca bersama keadaan klinis, karena pengobatan tidak boleh ditunda hanya untuk menunggu angka laboratorium. Pasien dengan sesak, lemah otot, atau kesadaran menurun dirawat di ruang yang dapat membantu pernapasan kapan saja.

Paparan pada anak sering terjadi karena racun disimpan dalam botol bekas minuman. Menanyakan cara penyimpanan di rumah menjadi bagian penting dari pemeriksaan, begitu pula apakah ada anggota keluarga lain yang ikut menyemprot dan mengalami keluhan serupa.

Kunjungan tindak lanjut memastikan kekuatan otot sudah pulih penuh sebelum ia kembali bekerja di ladang atau menyemprot lagi. Bila keluhan lemah, sulit menelan, atau sesak muncul kembali beberapa hari kemudian, keluarga harus segera membawanya ke rumah sakit tanpa menunggu jadwal kontrol berikutnya.

## Sudut Apoteker

Apoteker menyiapkan dan memastikan penghitungan antidot, menilai interaksi obat lain yang dimetabolisme, serta memberi edukasi pemakaian pestisida: baca label, pakai pelindung, jangan makan sambil menyemprot, dan simpan jauh dari anak.

## Pola kasus high-yield {highyield}

- Enzim menurunkan energi aktivasi, tidak mengubah kesetimbangan.
- Saat [S] = Km, laju separuh Vmax.
- Kompetitif: Km naik, Vmax tetap.
- Nonkompetitif: Vmax turun.
- Aspirin ireversibel pada trombosit.
- Organofosfat: kolinesterase lumpuh.

## Flashcard {kartu}

- [sifat enzim] Apa yang diturunkan enzim pada reaksi? :: Energi aktivasi
- [sifat enzim] Apa tempat substrat terikat pada enzim? :: Pusat aktif
- [sifat enzim] Apa sebutan bentuk lain enzim sefungsi? :: Isoenzim jaringan
- [sifat enzim] Apa yang tidak diubah oleh enzim? :: Arah kesetimbangan reaksi
- [sifat enzim] Apa model pusat aktif menyesuaikan bentuk? :: Kecocokan terimbas
- [sifat enzim] Apa kelas enzim pemindah gugus fosfat? :: Transferase (kinase)
- [sifat enzim] Apa enzim penanda kerusakan sel hati? :: Transaminase (ALT, AST)
- [sifat enzim] Apa akibat suhu sangat tinggi pada enzim? :: Denaturasi protein
- [kofaktor] Apa enzim lengkap beserta kofaktornya disebut? :: Holoenzim aktif
- [kofaktor] Apa bagian protein enzim tanpa kofaktor? :: Apoenzim nonaktif
- [kofaktor] Apa ion logam pendamping reaksi ATP? :: Ion magnesium
- [kofaktor] Apa koenzim turunan dari vitamin niasin? :: NAD dan NADP
- [kofaktor] Apa koenzim turunan dari vitamin riboflavin? :: FAD dan FMN
- [kofaktor] Apa koenzim turunan dari vitamin tiamin? :: Tiamin pirofosfat (TPP)
- [kofaktor] Apa koenzim pembawa gugus asil sel? :: Koenzim A
- [kofaktor] Apa koenzim pembantu reaksi asam amino? :: Piridoksal fosfat (PLP)
- [kinetika enzim] Apa arti Km pada kinetika enzim? :: Substrat pada separuh Vmax
- [kinetika enzim] Apa laju saat semua enzim jenuh? :: Vmax (laju maksimum)
- [kinetika enzim] Apa arti nilai Km yang kecil? :: Afinitas terhadap substrat tinggi
- [kinetika enzim] Apa ukuran molekul diubah tiap detik? :: Bilangan pergantian kcat
- [kinetika enzim] Apa grafik kebalikan ganda enzim disebut? :: Lineweaver-Burk
- [kinetika enzim] Apa yang dinaikkan bila enzim ditambah? :: Nilai Vmax
- [kinetika enzim] Apa enzim glukosa hati ber-Km besar? :: Glukokinase hati
- [kinetika enzim] Apa orde reaksi saat enzim jenuh? :: Orde nol
- [inhibisi] Apa penghambat yang berebut pusat aktif? :: Penghambat kompetitif
- [inhibisi] Apa perubahan Km pada hambatan kompetitif? :: Km tampak naik
- [inhibisi] Apa perubahan Vmax pada hambatan nonkompetitif? :: Vmax turun
- [inhibisi] Apa sifat hambatan aspirin pada siklooksigenase? :: Ireversibel (asetilasi)
- [inhibisi] Apa enzim sasaran obat golongan statin? :: HMG-KoA reduktase
- [inhibisi] Apa enzim sasaran obat alopurinol asam urat? :: Xantin oksidase
- [inhibisi] Apa enzim yang dilumpuhkan racun organofosfat? :: Asetilkolinesterase
- [inhibisi] Apa enzim sasaran obat kanker metotreksat? :: Dihidrofolat reduktase
- [regulasi enzim] Apa pengaturan lewat tempat ikat lain? :: Pengaturan alosterik
- [regulasi enzim] Apa enzim penambah fosfat pada protein? :: Protein kinase
- [regulasi enzim] Apa enzim pelepas fosfat dari protein? :: Protein fosfatase
- [regulasi enzim] Apa bentuk enzim belum aktif disebut? :: Zimogen (proenzim)
- [regulasi enzim] Apa penghambatan oleh produk akhir jalur? :: Umpan balik negatif
- [regulasi enzim] Apa langkah yang paling sering diatur? :: Langkah penentu laju
- [regulasi enzim] Apa cara lambat mengatur aktivitas enzim? :: Mengubah jumlah enzim
- [regulasi enzim] Apa bentuk kurva enzim alosterik khas? :: Sigmoid (huruf S)
