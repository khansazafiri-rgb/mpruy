<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan mengapa organ tertentu menjadi sasaran.
- Mengenali pola cedera hati dan ginjal.
- Menghubungkan gas dan debu dengan cedera paru.
- Mengenali tanda keracunan saraf.
- Mengenali gangguan darah dan jantung akibat zat.

## Kasus pembuka

Seorang petani dibawa ke puskesmas setelah menyemprot sawah tanpa alat pelindung. Bajunya basah oleh cairan semprot. Ia berkeringat, air liurnya banyak, pupilnya kecil, dan mulai sesak. Keluarga mengira ia kepanasan.

Petunjuk apa yang menunjuk ke keracunan, dan mengapa napasnya terancam?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Toksisitas organ", "d": "sasaran berbeda", "anak": [{"t": "Hati", "d": "pengolah", "anak": [{"t": "Enzim"}]}, {"t": "Ginjal", "d": "penyaring", "anak": [{"t": "Kreatinin"}]}, {"t": "Paru", "d": "pintu napas", "anak": [{"t": "Iritan"}]}, {"t": "Saraf", "d": "sinyal", "anak": [{"t": "Kejang"}]}, {"t": "Darah, jantung", "d": "pengangkut", "anak": [{"t": "Irama"}]}]}}
```

Zat toksik tidak merusak semua organ secara merata. Organ menjadi sasaran karena banyak menerima zat, mengubahnya menjadi bentuk reaktif, mengumpulkannya, atau sangat bergantung pada proses yang diganggu zat tersebut. Bab ini menelusuri lima sasaran penting.

Bagi farmasi, pengetahuan ini dipakai setiap hari: memilih pemeriksaan pemantauan, mengenali efek samping obat sejak dini, dan menyarankan kapan pasien harus segera kembali. Banyak cedera organ dapat dipulihkan bila penyebabnya dihentikan cepat.

Cara belajar yang membantu ialah menanyakan empat hal pada setiap organ: mengapa ia sering terkena, apa tanda awalnya, pemeriksaan apa yang mendeteksinya, dan apa yang dilakukan bila terjadi. Dengan pola itu, daftar zat yang panjang menjadi lebih mudah diingat karena setiap zat punya tempat.

Organ juga saling memengaruhi. Gagal hati dapat diikuti gangguan ginjal dan otak. Gagal ginjal menumpuk zat yang lalu mengganggu jantung dan saraf. Karena itu pasien keracunan dinilai sebagai satu tubuh utuh, bukan kumpulan organ yang terpisah.

Sebagian besar organ mempunyai cadangan besar, sehingga gejala baru muncul setelah kerusakan cukup luas. Itulah alasan pemantauan laboratorium dilakukan sebelum ada keluhan pada obat yang diketahui berisiko.

Bab ini disusun per organ, tetapi penanganan nyata dimulai dari keadaan pasien. Napas, sirkulasi, dan kesadaran dinilai lebih dahulu, baru kemudian dicari organ mana yang paling terancam dan pemeriksaan apa yang diperlukan untuk mengikutinya dari waktu ke waktu.

Satu kebiasaan yang menyelamatkan ialah mencatat keadaan awal. Sebelum terapi berisiko dimulai, ketahui nilai enzim hati, kreatinin, hitung darah, dan bila perlu rekam jantung. Tanpa titik awal, sulit membedakan kelainan lama dari kerusakan baru.

Perlu diingat pula bahwa tidak semua kelainan pemeriksaan berarti kerusakan organ oleh zat. Infeksi, penyakit yang sudah ada, olahraga berat, atau sampel darah yang rusak dapat memberi gambaran serupa, sehingga hasil selalu ditimbang bersama cerita pasien.

## Hati

```visual
{"id": "hati_agen", "jenis": "pasangan", "judul": "Zat dan cedera hati", "pasangan": [{"a": "Parasetamol berlebih", "b": "nekrosis sentrilobular"}, {"a": "Alkohol lama", "b": "perlemakan dan sirosis"}, {"a": "Jamur amanita", "b": "gagal hati akut"}, {"a": "Obat tuberkulosis", "b": "hepatitis obat"}, {"a": "Aflatoksin", "b": "kanker hati"}]}
```

Hati menerima darah dari usus lebih dahulu dan penuh enzim pengubah, sehingga sering terkena. Zat dapat merusak sel hati langsung atau lewat metabolit reaktif, dan sebagian orang mengalami reaksi yang tidak bergantung dosis.

```visual
{"id": "hati_pola", "jenis": "banding", "judul": "Pola cedera hati", "baris": ["Petunjuk"], "panel": [{"judul": "Hepatoseluler", "nilai": ["ALT dan AST naik menonjol"], "nada": "bad"}, {"judul": "Kolestatik", "nilai": ["ALP dan bilirubin naik"], "nada": "warn"}, {"judul": "Campuran", "nilai": ["keduanya naik"], "nada": "info"}]}
```

Cedera **hepatoseluler** menaikkan ALT dan AST dengan menonjol. Cedera **kolestatik** mengganggu aliran empedu sehingga ALP dan bilirubin naik dan pasien gatal. Fungsi sintesis, seperti albumin dan waktu protrombin, menunjukkan seberapa berat gangguan.

```visual
{"id": "kalk_rasio", "jenis": "kalkulator", "judul": "Rasio enzim hati", "input": [{"k": "a", "l": "ALT", "v": 400, "u": "U/L"}, {"k": "n", "l": "Batas atas", "v": 40, "u": "U/L"}], "langkah": [], "hasil": {"l": "Kali batas", "f": "a/n", "u": "x", "catatan": "ALT dibagi batas atas."}, "contoh": [{"nama": "lain", "nilai": {"a": 200, "n": 40}}]}
```

Bila kenaikan enzim disertai kuning, prognosis lebih buruk sehingga obat yang dicurigai dihentikan segera. Alkohol lama menyebabkan perlemakan, peradangan, lalu parut yang dapat berakhir sirosis.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Pasien memakai obat baru dan enzim hati naik. Langkah?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Apakah ada gejala atau bilirubin naik?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Hentikan obat dan rujuk", "alasan": "Risiko gagal hati.", "nada": "bad"}, "c": {"tanya": "Seberapa tinggi kenaikan?", "opsi": [{"t": "Sangat tinggi", "ke": "d"}, {"t": "Ringan", "ke": "e"}]}, "d": {"hasil": "Hentikan, cari sebab lain", "alasan": "Periksa ulang segera.", "nada": "warn"}, "e": {"hasil": "Pantau ulang dengan jadwal", "alasan": "Beri tahu tanda bahaya.", "nada": "info"}}}
```

Bagian sel hati di sekitar pembuluh pusat memiliki enzim pengubah paling banyak dan oksigen paling sedikit, sehingga daerah itu sering rusak lebih dulu oleh zat yang diaktifkan. Pola semacam ini terlihat pada overdosis parasetamol.

Pemakaian suplemen dan jamu perlu ditanyakan. Sebagian produk mengandung bahan yang dapat merusak hati atau dicampur obat tanpa dicantumkan. Pasien sering tidak menganggapnya sebagai obat sehingga tidak menyebutkannya.

Setelah obat dihentikan, enzim umumnya turun bertahap. Bila tetap naik atau muncul kuning, mengantuk berlebihan, atau mudah berdarah, pasien harus segera dirujuk karena itu tanda fungsi hati yang terancam.

Nilai laboratorium dibaca sebagai kecenderungan. Satu angka yang sedikit di atas batas dapat berarti kecil, sedangkan angka yang terus naik dari hari ke hari menuntut tindakan walaupun belum terlalu tinggi. Catat nilai awal, nilai sekarang, dan tanggalnya.

Reaksi hati akibat obat tuberkulosis merupakan contoh yang sering ditemui. Pasien diajari mengenali mual berat, nafsu makan hilang, dan mata kuning, lalu segera melapor tanpa menghentikan seluruh pengobatan sendiri di rumah tanpa arahan.

Hati juga membuat banyak protein penting. Ketika fungsinya turun berat, faktor pembekuan berkurang sehingga mudah berdarah, albumin turun sehingga timbul bengkak, dan zat yang biasanya dibersihkan dapat mengganggu kesadaran.

Perlemakan hati karena alkohol sering dapat membaik bila minum dihentikan, sedangkan sirosis yang sudah terbentuk umumnya tidak kembali. Perbedaan ini memberi alasan kuat untuk bertindak lebih awal.

Beberapa obat herbal dan produk penurun berat badan pernah dikaitkan dengan gagal hati. Karena komposisinya sering tidak jelas, simpan kemasan produk yang dicurigai agar dapat diperiksa.

## Ginjal

```visual
{"id": "nefron_s", "jenis": "skema", "judul": "Bagian nefron yang bisa cedera: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"penyaring\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Glomerulus</text></g><g data-tip=\"serap dan buang\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tubulus</text></g><g data-tip=\"pemekatan\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Duktus</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga bagian"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"penyaring\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Glomerulus</text></g><g data-tip=\"serap dan buang\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tubulus</text></g><g data-tip=\"pemekatan\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Duktus</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Saring"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"penyaring\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Glomerulus</text></g><g data-tip=\"serap dan buang\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tubulus</text></g><g data-tip=\"pemekatan\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Duktus</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "bad", "butir": ["Rentan"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"penyaring\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Glomerulus</text></g><g data-tip=\"serap dan buang\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tubulus</text></g><g data-tip=\"pemekatan\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Duktus</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "warn", "butir": ["Pekatkan"]}]}
```

Ginjal menerima aliran darah besar dan memekatkan zat saat air diserap kembali, sehingga kadar di tubulus bisa tinggi. **Tubulus proksimal** aktif mengangkut dan mengubah zat sehingga paling sering cedera.

```visual
{"id": "ginjal_agen", "jenis": "pasangan", "judul": "Zat dan ginjal", "pasangan": [{"a": "Aminoglikosida", "b": "cedera tubulus"}, {"a": "Obat antiinflamasi", "b": "aliran darah ginjal turun"}, {"a": "Zat kontras", "b": "cedera setelah pemindaian"}, {"a": "Etilen glikol", "b": "kristal oksalat"}, {"a": "Logam berat", "b": "tubulus proksimal"}]}
```

Obat antiinflamasi nonsteroid mengurangi aliran darah ginjal, terutama pada lansia, pasien dehidrasi, atau yang memakai obat tekanan darah tertentu dan diuretik. Gabungan semacam itu perlu dihindari atau dipantau ketat.

```visual
{"id": "pantau_g", "jenis": "banding", "judul": "Memantau ginjal", "baris": ["Arti"], "panel": [{"judul": "Kreatinin", "nilai": ["naik bila fungsi turun"], "nada": "warn"}, {"judul": "Volume urin", "nilai": ["berkurang tanda bahaya"], "nada": "bad"}, {"judul": "Urinalisis", "nilai": ["protein, sel, kristal"], "nada": "info"}]}
```

Kreatinin yang naik dibanding nilai awal dan urin yang berkurang adalah tanda utama cedera akut. Karena itu nilai awal sebaiknya diperiksa sebelum memulai obat berisiko.

```visual
{"id": "kalk_kreat", "jenis": "kalkulator", "judul": "Kenaikan kreatinin", "input": [{"k": "b", "l": "Awal", "v": 10, "u": "per sepuluh mg/dL"}, {"k": "s", "l": "Sekarang", "v": 25, "u": "per sepuluh mg/dL"}], "langkah": [], "hasil": {"l": "Kenaikan", "f": "(s-b)*100/b", "u": "%", "catatan": "Dibandingkan nilai awal."}, "contoh": [{"nama": "lain", "nilai": {"b": 10, "s": 15}}]}
```

```visual
{"id": "kalk_uo", "jenis": "kalkulator", "judul": "Produksi urin", "input": [{"k": "v", "l": "Volume", "v": 360, "u": "mL"}, {"k": "b", "l": "Berat", "v": 60, "u": "kg"}, {"k": "j", "l": "Jam", "v": 12, "u": "jam"}], "langkah": [], "hasil": {"l": "Laju", "f": "v/b/j", "u": "mL/kg/jam", "catatan": "Volume per berat per jam."}, "contoh": [{"nama": "lain", "nilai": {"v": 720, "b": 60, "j": 24}}]}
```

Cedera ginjal akut dapat dipicu dari tiga arah. Aliran darah yang kurang membuat ginjal kekurangan pasokan. Zat dapat merusak langsung sel tubulus atau memicu peradangan di jaringan sela. Sumbatan aliran urin, misalnya oleh kristal, menghambat dari hilir.

Hidrasi yang cukup, dosis yang disesuaikan dengan fungsi ginjal, dan menghindari gabungan obat yang berisiko adalah tiga langkah pencegahan paling praktis. Pada pemakaian aminoglikosida, kadar obat dan fungsi ginjal dipantau berkala.

Tubuh yang kehilangan cairan karena muntah atau diare perlu mendapat perhatian khusus, dan sebagian obat kadang diminta ditahan sementara oleh dokter sampai pasien pulih.

Zat kontras untuk pemindaian juga perlu diperhatikan pada pasien dengan fungsi ginjal menurun. Tim menimbang manfaat pemeriksaan, memastikan cairan cukup, dan memeriksa ulang fungsi ginjal sesudahnya.

Ginjal memiliki kemampuan pulih yang cukup baik setelah cedera akut, asalkan penyebabnya dihilangkan dan aliran darah dijaga. Namun episode berulang meninggalkan jejak yang dapat berujung penyakit ginjal menahun, sehingga satu kejadian perlu diikuti pemeriksaan lanjutan.

Pasien yang sedang memakai obat berisiko sebaiknya diberi tahu untuk menanyakan lebih dulu sebelum membeli obat nyeri bebas, karena sebagian besar termasuk golongan yang mengurangi aliran darah ginjal.

Kristal yang terbentuk di tubulus dapat dilihat pada pemeriksaan urin dan menjadi petunjuk berharga pada keracunan etilen glikol, terutama bila disertai asidosis dan penurunan kesadaran.

## Paru

```visual
{"id": "napas_s", "jenis": "skema", "judul": "Tempat cedera gas: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"gas larut air\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Saluran atas</text></g><g data-tip=\"iritasi dan sempit\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Bronkus</text></g><g data-tip=\"gas kurang larut\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Alveolus</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga daerah"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"gas larut air\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Saluran atas</text></g><g data-tip=\"iritasi dan sempit\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Bronkus</text></g><g data-tip=\"gas kurang larut\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Alveolus</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Atas"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"gas larut air\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Saluran atas</text></g><g data-tip=\"iritasi dan sempit\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Bronkus</text></g><g data-tip=\"gas kurang larut\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Alveolus</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Tengah"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"gas larut air\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Saluran atas</text></g><g data-tip=\"iritasi dan sempit\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Bronkus</text></g><g data-tip=\"gas kurang larut\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Alveolus</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "bad", "butir": ["Dalam"]}]}
```

Nasib gas ditentukan kelarutannya. Gas yang sangat larut air seperti amonia mengiritasi mata, hidung, dan tenggorokan sehingga orang segera menjauh. Gas yang kurang larut dapat masuk dalam ke alveolus tanpa terasa mengganggu di awal, lalu menimbulkan **edema paru** beberapa jam kemudian.

```visual
{"id": "paru_agen", "jenis": "pasangan", "judul": "Zat dan paru", "pasangan": [{"a": "Amonia", "b": "iritasi saluran atas"}, {"a": "Fosgen", "b": "edema paru tertunda"}, {"a": "Asbes", "b": "fibrosis dan mesotelioma"}, {"a": "Silika", "b": "silikosis"}, {"a": "Asap rokok", "b": "penyakit paru menahun"}]}
```

Debu mineral seperti silika dan asbes mengendap dan memicu peradangan menahun sehingga terbentuk jaringan parut. Penyakitnya baru tampak bertahun kemudian, sehingga pencegahan di tempat kerja sangat menentukan.

Sebagian obat juga merusak paru, sehingga batuk kering dan sesak yang baru pada pemakai obat tertentu perlu dipertimbangkan sebagai efek samping. Campuran bahan pembersih rumah tangga tertentu dapat melepaskan gas beracun, sehingga bahan pembersih tidak boleh dicampur.

Ukuran partikel menentukan tempat debu mengendap. Partikel besar tersaring di hidung, yang lebih kecil sampai ke bronkus, dan yang paling halus mencapai alveolus. Masker yang dipilih harus sesuai dengan jenis bahaya; masker kain biasa tidak melindungi dari uap pelarut.

Karbon monoksida dan sianida sering menyertai asap kebakaran. Keduanya tidak mengiritasi sehingga korban tidak menyadarinya, dan gejala awalnya mirip kelelahan: sakit kepala, pusing, dan mual.

Riwayat pekerjaan penting pada keluhan napas menahun. Pekerja tambang, pemotong batu, pengecat, dan petugas pembongkaran bangunan lama memiliki paparan yang berbeda, dan jawaban tentang pekerjaan masa lalu sering lebih informatif daripada pekerjaan sekarang.

Orang dengan asma atau penyakit paru sebelumnya bereaksi lebih berat terhadap iritan pada kadar yang bagi orang lain hanya terasa mengganggu. Memindahkan korban ke udara segar adalah langkah pertama, asalkan penolong tidak masuk ke ruang berbahaya tanpa perlindungan.

## Sistem saraf

```visual
{"id": "saraf_agen", "jenis": "pasangan", "judul": "Zat dan saraf", "pasangan": [{"a": "Organofosfat", "b": "kelebihan asetilkolin"}, {"a": "Timbal", "b": "gangguan kognitif anak"}, {"a": "Alkohol", "b": "penekan saraf"}, {"a": "Merkuri organik", "b": "tremor dan ataksia"}, {"a": "Pelarut organik", "b": "pusing dan neuropati"}]}
```

Saraf bergantung pada sinyal kimia dan listrik yang halus. Zat dapat menekan, merangsang berlebihan, atau merusak selubung dan akson. Anak yang sedang berkembang sangat rentan terhadap timbal, bahkan pada kadar yang tampak rendah.

```visual
{"id": "kolinergik", "jenis": "alur", "judul": "Tanda kelebihan asetilkolin", "langkah": [{"t": "Air liur dan air mata", "d": "", "nada": "warn"}, {"t": "Pupil kecil, muntah", "d": "", "nada": "warn"}, {"t": "Sesak, lendir banyak", "d": "", "nada": "bad"}, {"t": "Otot lemah, napas gagal", "d": "", "nada": "bad"}]}
```

Organofosfat dan karbamat menghambat asetilkolinesterase sehingga asetilkolin menumpuk. Tanda muskarinik berupa air liur, air mata, keringat, pupil kecil, muntah, dan lendir paru; tanda nikotinik berupa kedutan dan kelemahan otot, termasuk otot napas.

Atropin melawan tanda muskarinik, sedangkan obat golongan oksim membantu mengaktifkan kembali enzim bila diberikan cukup dini. Keduanya diberikan tenaga medis sesuai pedoman.

Kerusakan saraf yang sudah terjadi pada akson pulih lambat atau tidak pulih, sehingga menghentikan paparan sedini mungkin adalah langkah terpenting.

Penekan saraf pusat seperti opioid, benzodiazepin, dan alkohol menurunkan kesadaran dan menekan napas. Perangsang berlebihan dapat menimbulkan gelisah, hipertermia, dan kejang. Membedakan kedua arah ini menuntun penanganan awal, sebelum nama zatnya diketahui.

Tanda yang konsisten muncul bersama disebut sindrom keracunan, misalnya pupil kecil dengan napas lambat pada opioid, atau pupil lebar dengan kulit kering dan bingung pada zat antikolinergik. Mengenali pola itu lebih berguna daripada menebak satu nama zat.

Pada paparan timbal, sumber yang perlu dicari meliputi cat lama, daur ulang aki, debu tempat kerja orang tua, dan sebagian produk tradisional atau kosmetik yang tidak jelas asalnya.

Sebagian gangguan saraf baru muncul beberapa hari atau minggu setelah paparan, berupa kelemahan pada tangan dan kaki. Pasien yang tampak pulih tetap perlu diberi tahu tanda yang harus dilaporkan dan dijadwalkan kontrol.

Penyalahgunaan pelarut dengan cara dihirup dapat merusak otak dan saraf tepi, dan kadang memicu gangguan irama jantung mendadak. Remaja merupakan kelompok yang perlu diperhatikan.

Gejala putus obat juga dapat menyerupai keracunan perangsang. Gemetar, berkeringat, dan kejang setelah menghentikan alkohol atau obat penenang jangka panjang memerlukan penanganan medis.

Catatan waktu mulai gejala membantu membedakan efek langsung yang muncul dalam menit dari efek tertunda yang muncul setelah berhari-hari.

## Darah dan jantung

```visual
{"id": "darah", "jenis": "banding", "judul": "Gangguan darah", "baris": ["Contoh"], "panel": [{"judul": "Methemoglobin", "nilai": ["nitrit, dapson"], "nada": "warn"}, {"judul": "Hemolisis", "nilai": ["oksidan pada G6PD"], "nada": "bad"}, {"judul": "Sumsum tertekan", "nilai": ["benzena, sitostatik"], "nada": "bad"}, {"judul": "Gangguan beku", "nilai": ["antikoagulan rodentisida"], "nada": "warn"}]}
```

Sel darah terus diperbarui sehingga zat yang merusak sumsum tulang menurunkan semua jenis sel. **Methemoglobin** terbentuk bila besi pada hemoglobin teroksidasi sehingga tidak bisa membawa oksigen; kulit tampak kebiruan walaupun pasien diberi oksigen.

Rodentisida antikoagulan menghambat pembentukan faktor pembekuan yang bergantung vitamin K sehingga perdarahan muncul beberapa hari setelah tertelan.

```visual
{"id": "jantung", "jenis": "pasangan", "judul": "Zat dan jantung", "pasangan": [{"a": "Digoksin berlebih", "b": "gangguan irama"}, {"a": "Obat perpanjang QT", "b": "torsade de pointes"}, {"a": "Antrasiklin", "b": "gagal jantung"}, {"a": "Kokain", "b": "nyeri dada iskemik"}, {"a": "Karbon monoksida", "b": "jantung kurang oksigen"}]}
```

Jantung mudah terganggu irama oleh zat yang mengubah saluran ion atau keseimbangan kalium dan magnesium. Perpanjangan interval **QT** dapat berujung irama berbahaya, terutama bila dua obat yang sama-sama memperpanjang QT digabung atau elektrolit rendah.

```visual
{"id": "tanda", "jenis": "banding", "judul": "Tanda awal yang diperhatikan", "baris": ["Organ"], "panel": [{"judul": "Kuning, mual", "nilai": ["hati"], "nada": "warn"}, {"judul": "Urin berkurang", "nilai": ["ginjal"], "nada": "bad"}, {"judul": "Batuk, sesak", "nilai": ["paru"], "nada": "bad"}, {"judul": "Bingung, kejang", "nilai": ["saraf"], "nada": "bad"}]}
```

```visual
{"id": "lapor", "jenis": "alur", "judul": "Menelusuri dugaan obat penyebab", "langkah": [{"t": "Catat waktu mulai obat", "d": "", "nada": "info"}, {"t": "Singkirkan sebab lain", "d": "", "nada": "warn"}, {"t": "Hentikan yang dicurigai", "d": "", "nada": "bad"}, {"t": "Laporkan efek samping", "d": "", "nada": "good"}]}
```

Menyimpulkan bahwa suatu obat menyebabkan cedera organ memerlukan urutan waktu yang cocok dan menyingkirkan penyebab lain. Pelaporan efek samping membantu menemukan pola yang tidak terlihat dari satu pasien.

> [!klinis] Efek tertunda
> Beberapa gas dan zat tampak ringan pada awalnya lalu memburuk beberapa jam kemudian sehingga perlu diamati.

> [!warning] Penolong ikut terpapar
> Pada keracunan pestisida, penolong harus memakai pelindung dan membuka pakaian yang terkontaminasi.

Pemantauan rekam jantung diperlukan bila pasien memakai obat yang memperpanjang QT, terutama bila ada muntah atau diare yang mengurangi kalium dan magnesium, penyakit jantung sebelumnya, atau usia lanjut.

Bila hemoglobin tidak dapat membawa oksigen, angka dari alat pengukur di jari bisa menyesatkan. Pemeriksaan gas darah khusus diperlukan untuk menilai keadaan sebenarnya, sehingga gambaran klinis tidak boleh diabaikan hanya karena satu angka tampak baik.

Sumsum tulang yang tertekan membuat pasien mudah infeksi, anemia, dan berdarah. Demam pada pasien dengan sel darah putih sangat rendah diperlakukan sebagai keadaan gawat.

Apa pun organ yang terkena, urutan pertolongan tetap sama dan tidak boleh dibalik oleh rasa penasaran mencari nama zatnya.

```visual
{"id": "urut", "jenis": "alur", "judul": "Urutan menolong korban keracunan", "langkah": [{"t": "Amankan penolong", "d": "", "nada": "warn"}, {"t": "Jalan napas dan sirkulasi", "d": "", "nada": "bad"}, {"t": "Hentikan paparan", "d": "", "nada": "warn"}, {"t": "Antidot dan pemantauan", "d": "", "nada": "good"}]}
```

Gambaran yang mirip dapat muncul pada beberapa penyebab sekaligus. Seorang petani yang bekerja di bawah terik bisa mengalami kelelahan panas dan keracunan bersamaan, sehingga temuan khas seperti pupil kecil dan lendir banyak menjadi penuntun penting.

## Penerapan: kembali ke petani yang sesak

Air liur banyak, keringat, pupil kecil, dan sesak setelah menyemprot pestisida menunjukkan kelebihan asetilkolin akibat penghambat kolinesterase. Lendir di paru dan kelemahan otot napas membuat napasnya terancam.

Tindakan: penolong memakai pelindung, lepaskan pakaian dan cuci kulit, jaga jalan napas dan oksigen, berikan atropin dan obat pendukung sesuai pedoman, rujuk, dan pantau ketat karena gejala bisa muncul lagi. Setelah pulih, edukasi tentang alat pelindung dan penyimpanan pestisida.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: petani berkeringat dan sesak", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Petani datang setelah menyemprot pestisida tanpa pelindung: air liur banyak, pupil kecil, sesak. Dugaan?", "opsi": [{"t": "Kelebihan asetilkolin akibat organofosfat", "ke": "b"}, {"t": "Serangan panas biasa", "ke": "x1"}]}, "x1": {"hasil": "Keliru", "alasan": "Pupil kecil dan air liur mengarah kolinergik.", "nada": "bad"}, "b": {"tanya": "Tindakan?", "opsi": [{"t": "Lepas pakaian, cuci kulit, jaga napas, atropin sesuai pedoman", "ke": "c"}, {"t": "Beri minum dan pulangkan", "ke": "x2"}]}, "x2": {"hasil": "Berbahaya", "alasan": "Napas dapat gagal.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Penolong memakai pelindung.", "nada": "good"}}}
```

Keluarga juga perlu diberi tahu untuk tidak menyimpan pestisida dalam botol minuman, mencuci pakaian semprot terpisah, dan tidak makan atau merokok saat menyemprot. Perubahan kebiasaan itu mencegah kejadian berulang.

Pemeriksaan kadar kolinesterase dalam darah membantu mendukung dugaan dan mengikuti pemulihan, tetapi pengobatan tidak menunggu hasilnya bila gejala sudah jelas.

## Sudut Dokter

Dokter mengenali pola sindrom keracunan, menstabilkan napas dan sirkulasi lebih dulu, lalu memberi antidot dan memantau organ sasaran.

Bila penyebab belum jelas, dokter menyimpan sampel darah dan urin sejak awal, sebab kadar sebagian zat turun cepat dan kesempatan membuktikannya bisa hilang.

Dokter juga mencatat pekerjaan, produk yang dipakai, dan waktu paparan, karena informasi itu dibutuhkan untuk pelaporan kejadian dan perbaikan di tempat kerja.

Tindak lanjut setelah pulang dijadwalkan dengan jelas, disertai pemeriksaan organ yang sempat terganggu, agar pemulihan benar-benar dipastikan oleh tenaga kesehatan melalui pemeriksaan ulang, bukan hanya diasumsikan dari keadaan pasien yang sudah tampak segar kembali di rumah bersama keluarganya sendiri setelah beberapa hari.

## Sudut Apoteker

Apoteker menilai daftar obat terhadap organ yang berisiko, menyarankan pemantauan laboratorium, menyiapkan antidot, dan melaporkan efek samping.

Saat menyerahkan obat yang berisiko terhadap organ, sebutkan satu atau dua tanda bahaya dengan bahasa sehari-hari, karena daftar yang terlalu panjang jarang diingat pasien.

Bila ada keraguan apakah suatu keluhan berasal dari obat, apoteker dapat membantu menyusun garis waktu yang memuat kapan tiap obat dimulai dan dihentikan.

Keluarga yang merawat pasien lansia perlu dilibatkan, karena mereka sering kali jauh lebih dulu melihat perubahan kebiasaan minum, buang air kecil, atau kesadaran.

## Pola kasus high-yield {highyield}

- ALT naik: hepatoseluler; ALP naik: kolestatik.
- Tubulus proksimal paling rentan.
- Gas kurang larut: edema paru tertunda.
- Organofosfat: kelebihan asetilkolin.
- Methemoglobin: sianosis tak membaik dengan oksigen.
- QT panjang: hati-hati kombinasi obat.

## Flashcard {kartu}

- [hati] Apa organ pertama menerima darah usus? :: Organ hati
- [hati] Apa enzim naik cedera hepatoseluler? :: ALT dan AST
- [hati] Apa enzim naik pada kolestasis? :: ALP dan bilirubin
- [hati] Apa akibat alkohol lama hati? :: Perlemakan dan sirosis
- [hati] Apa jamur penyebab gagal hati? :: Jamur amanita
- [hati] Apa zat pangan pemicu kanker hati? :: Aflatoksin
- [hati] Apa penanda fungsi sintesis hati? :: Albumin dan protrombin
- [hati] Apa tindakan bila ikterik muncul? :: Hentikan obat dicurigai
- [ginjal] Apa bagian nefron paling rentan? :: Tubulus proksimal
- [ginjal] Apa obat cedera tubulus khas? :: Aminoglikosida
- [ginjal] Apa obat pengurang aliran ginjal? :: Antiinflamasi nonsteroid
- [ginjal] Apa zat pembentuk kristal oksalat? :: Etilen glikol
- [ginjal] Apa tanda laboratorium cedera ginjal? :: Kreatinin naik
- [ginjal] Apa tanda urin cedera ginjal? :: Volume berkurang
- [ginjal] Apa yang diperiksa sebelum obat? :: Fungsi ginjal awal
- [ginjal] Apa keadaan menambah risiko ginjal? :: Dehidrasi dan lansia
- [paru] Apa gas yang iritasi atas? :: Gas amonia
- [paru] Apa akibat gas kurang larut? :: Edema paru tertunda
- [paru] Apa penyakit dari debu silika? :: Silikosis paru
- [paru] Apa kanker terkait serat asbes? :: Mesotelioma
- [paru] Apa penentu tempat cedera gas? :: Kelarutan dalam air
- [paru] Apa bahaya campuran pembersih rumah? :: Gas beracun lepas
- [paru] Apa akibat debu menahun paru? :: Jaringan parut
- [paru] Apa gejala paru karena obat? :: Batuk dan sesak
- [sistem saraf] Apa enzim yang dihambat oleh organofosfat? :: Asetilkolinesterase
- [sistem saraf] Apa zat perusak kognitif anak? :: Logam timbal
- [sistem saraf] Apa obat lawan tanda muskarinik? :: Atropin
- [sistem saraf] Apa obat pemulih kolinesterase terhambat? :: Golongan oksim
- [sistem saraf] Apa tanda nikotinik kelebihan asetilkolin? :: Kedutan dan lemah
- [sistem saraf] Apa tanda mata keracunan organofosfat? :: Pupil mengecil
- [sistem saraf] Apa gejala khas merkuri organik? :: Tremor dan ataksia
- [sistem saraf] Apa langkah penting kerusakan saraf? :: Hentikan paparan dini
- [darah dan jantung] Apa hemoglobin teroksidasi tak berfungsi? :: Methemoglobin
- [darah dan jantung] Apa zat penekan sumsum tulang? :: Benzena dan sitostatik
- [darah dan jantung] Apa akibat menelan rodentisida jenis antikoagulan? :: Perdarahan tertunda
- [darah dan jantung] Apa vitamin faktor beku terganggu? :: Vitamin K
- [darah dan jantung] Apa interval jantung yang memanjang? :: Interval QT
- [darah dan jantung] Apa irama bahaya akibat QT? :: Torsade de pointes
- [darah dan jantung] Apa obat kemo perusak jantung? :: Antrasiklin
- [darah dan jantung] Apa elektrolit rendah menambah aritmia? :: Kalium dan magnesium
