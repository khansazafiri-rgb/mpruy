<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Mengubah satuan massa dan volume tanpa salah pangkat sepuluh.
- Menentukan apakah suatu bahan boleh ditimbang langsung atau perlu alikuot.
- Memilih alat ukur volume dan membacanya dengan benar.
- Menghitung kadar persen, rasio, ppm, pengenceran, dan aligasi.
- Menyesuaikan formula standar ke jumlah yang diminta lalu memeriksanya.

## Kasus pembuka

Seorang ibu membawa resep sirup untuk anaknya: parasetamol 120 mg sekali minum. Yang tersedia di apotek adalah sirup berlabel 250 mg tiap 5 mL. Di rumah ia hanya punya sendok teh. Berapa mL yang harus diminum, dengan alat apa ditakar, dan apa yang terjadi bila petugas langsung menulis satu sendok? Simpan pertanyaan ini. Jawabannya kita susun sampai bab selesai.

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Isi bab", "akar": {"t": "Perhitungan farmasi", "d": "angka yang sampai ke pasien", "anak": [{"t": "Ukur", "d": "alat dan satuan", "anak": [{"t": "Satuan"}, {"t": "Penimbangan"}, {"t": "Volume"}]}, {"t": "Kadar", "d": "seberapa pekat", "anak": [{"t": "Persen"}, {"t": "Rasio"}, {"t": "Pengenceran"}]}, {"t": "Formula", "d": "seberapa banyak", "anak": [{"t": "Skala"}, {"t": "Aligasi"}]}]}}
```

Farmasetika adalah ilmu mengubah zat aktif menjadi sediaan yang bisa dipakai pasien. Hampir setiap langkahnya melibatkan angka. Obatnya bisa tepat, diagnosisnya bisa benar, tetapi satu koma yang bergeser membuat pasien menerima sepuluh kali dosis. Karena itu perhitungan dipelajari paling awal, sebelum teknologi sediaan apa pun.

Bab ini bergerak dari yang paling dasar ke yang paling sering dipakai. Pertama kita kenal apa yang dibuat. Lalu satuan, cara menimbang, dan cara mengukur volume. Setelah itu kadar, pengenceran, dan penskalaan formula. Urutan itu mengikuti urutan kerja di meja racik.

```visual
{"id": "rantai", "jenis": "alur", "judul": "Rantai dari resep ke sediaan", "langkah": [{"t": "Baca permintaan", "d": "zat, kekuatan, jumlah", "nada": "info"}, {"t": "Hitung", "d": "dengan satuan tertulis", "nada": "info"}, {"t": "Ukur", "d": "timbang atau ukur volume", "nada": "warn"}, {"t": "Periksa", "d": "orang kedua mengulang", "nada": "warn"}, {"t": "Serahkan", "d": "etiket sesuai hitungan", "nada": "good"}]}
```

Perhatikan bahwa berhitung hanya satu mata rantai. Permintaan harus dibaca dengan benar sebelum dihitung, dan hasil hitungan harus diwujudkan dengan alat yang mampu mengukurnya. Angka 2,4 mL yang benar di kertas tidak berguna bila diukur dengan sendok makan.

## Bentuk sediaan dan farmakope

**Sediaan** adalah wujud akhir obat yang diterima pasien: tablet, kapsul, sirup, salep, tetes mata, suntikan. Bentuk dipilih menurut rute pemberian, umur pasien, sifat zat aktif, dan kecepatan kerja yang diinginkan. Bayi tidak bisa menelan tablet, sehingga ia butuh cairan. Obat yang rusak di lambung butuh salut atau rute lain.

```visual
{"id": "sediaan", "jenis": "banding", "judul": "Tiga bentuk sediaan", "baris": ["Contoh", "Kadar biasa ditulis"], "panel": [{"judul": "Padat", "nilai": ["serbuk, kapsul, tablet", "mg per satuan"], "nada": "info"}, {"judul": "Cair", "nilai": ["larutan, suspensi, emulsi", "mg per 5 mL atau % b/v"], "nada": "good"}, {"judul": "Setengah padat", "nilai": ["salep, krim, gel", "% b/b"], "nada": "warn"}]}
```

Cara menulis kekuatan berbeda menurut bentuknya. Pada tablet, kekuatan adalah massa per satuan. Pada cairan, massa per volume. Pada salep, biasanya persen bobot. Salah membaca jenis kekuatan adalah sumber salah hitung yang umum: angka 2% pada salep berarti 2 g tiap 100 g, bukan 2 mg.

Sediaan hampir tidak pernah berisi zat aktif saja. Ada **pembawa** yang memberi volume atau bobot, dan ada **bahan pembantu** yang menjaga mutu, rasa, serta kestabilan.

```visual
{"id": "komponen", "jenis": "zona", "judul": "Isi sebuah sediaan", "zona": [{"t": "Zat aktif", "sub": "memberi efek", "nada": "good", "butir": ["parasetamol", "salisilat"]}, {"t": "Pembawa", "sub": "mengisi dan melarutkan", "nada": "info", "butir": ["air", "laktosa", "vaselin"]}, {"t": "Pembantu", "sub": "menjaga mutu", "nada": "warn", "butir": ["pengawet", "pemanis", "penstabil"]}]}
```

Mutu bahan dan sediaan diatur oleh **farmakope**, yaitu buku standar resmi yang memuat persyaratan identitas, kemurnian, kadar, dan cara ujinya. Di Indonesia acuan utamanya Farmakope Indonesia. Bila label bahan menyebut mutu farmakope, artinya bahan itu harus lolos persyaratan monografinya, bukan sekadar terlihat bersih. Bahan mutu teknis untuk industri lain tidak boleh dipakai meracik obat walaupun rumus kimianya sama.

Contoh pasien: orang dewasa dengan luka kaki meminta salep racikan. Apoteker memeriksa bahwa asam salisilat dan vaselin yang tersedia bermutu farmasi, baru menghitung jumlahnya.

## Satuan dan konversi

Sistem metrik bergerak dalam kelipatan sepuluh. Untuk farmasi, lompatan yang paling sering adalah seribu: satu gram sama dengan 1.000 miligram, satu miligram sama dengan 1.000 mikrogram. Volume mengikuti pola yang sama, satu liter sama dengan 1.000 mililiter.

```visual
{"id": "tangga", "jenis": "alur", "judul": "Tangga satuan massa", "langkah": [{"t": "gram", "d": "kali 1.000 ke bawah", "nada": "info"}, {"t": "miligram", "d": "kali 1.000 ke bawah", "nada": "info"}, {"t": "mikrogram", "d": "kali 1.000 ke bawah", "nada": "warn"}, {"t": "nanogram", "d": "satuan terkecil di sini", "nada": "bad"}]}
```

Cara paling aman adalah **analisis dimensi**: tulis satuan di setiap angka, lalu susun pecahan sehingga satuan yang tidak diinginkan saling menghilangkan. Bila hasil akhirnya bersatuan yang aneh, susunannya keliru, walaupun angkanya terlihat masuk akal.

Contoh: dosis 250 mg, sirup berisi 125 mg tiap 5 mL. Susunannya 250 mg dikali 5 mL dibagi 125 mg. Satuan mg hilang, tersisa mL, hasilnya 10 mL.

```visual
{"id": "konversi", "jenis": "kalkulator", "judul": "Konversi dosis mg ke jumlah mL", "input": [{"k": "d", "l": "Dosis diminta", "v": 250, "u": "mg"}, {"k": "k", "l": "Kandungan sediaan", "v": 125, "u": "mg"}, {"k": "v", "l": "Volume pembawa kandungan", "v": 5, "u": "mL"}], "langkah": [], "hasil": {"l": "Volume yang diambil", "f": "d*v/k", "u": "mL", "catatan": "Tulis satuan di tiap angka agar satuan yang tidak perlu saling menghilangkan."}, "contoh": [{"nama": "Sirup 250 mg/5 mL", "nilai": {"k": 250}}]}
```

Takaran rumah tangga hanya perkiraan. Satu sendok takar obat lazim dianggap 5 mL dan sendok makan 15 mL, tetapi sendok di dapur sangat beragam. Ukuran tetes juga berubah menurut bentuk penetes dan kekentalan cairan. Untuk dosis anak, sarankan spuit oral atau sendok takar bawaan produk.

> [!warning] Nol dan koma
> Tulis 0,5 mg, jangan ,5 mg. Jangan tulis 5,0 mg. Koma yang tidak terbaca mengubah dosis sepuluh kali lipat. Mikrogram sebaiknya ditulis lengkap agar tidak terbaca sebagai miligram.

```visual
{"id": "salah", "jenis": "banding", "judul": "Penulisan angka", "baris": ["Tulisan", "Risiko"], "panel": [{"judul": "Aman", "nilai": ["0,5 mg", "koma terlihat"], "nada": "good"}, {"judul": "Tanpa nol depan", "nilai": [",5 mg", "terbaca 5 mg"], "nada": "bad"}, {"judul": "Nol ekor", "nilai": ["5,0 mg", "terbaca 50 mg"], "nada": "bad"}]}
```

Satuan campuran juga harus disamakan dulu. Berapa tablet 0,25 g yang setara 500 mg? Ubah 0,25 g menjadi 250 mg, baru dibagi. Hasilnya dua tablet. Menghitung 500 dibagi 0,25 langsung akan memberi angka yang tidak masuk akal, dan itulah tanda untuk berhenti.

Satu kebiasaan yang menolong adalah memperkirakan jawaban sebelum menghitung. Dosis yang lebih kecil dari kandungan satu takaran pasti menghasilkan volume lebih kecil dari satu takaran. Bila kalkulator berkata lain, periksa susunannya.

## Penimbangan

Setiap timbangan punya **kepekaan**: perubahan massa terkecil yang masih menggerakkan pembacaan secara nyata. Pada timbangan resep klasik ini disebut sensitivity requirement (SR). Masalahnya, galat itu besarnya tetap, sehingga makin sedikit bahan yang ditimbang, makin besar porsi galatnya. Kesalahan 6 mg tidak berarti pada 6 g, tetapi sangat besar pada 20 mg.

Dari sini lahir **jumlah timbang minimum**: SR dikali 100 lalu dibagi persen galat yang masih diterima. Dengan SR 6 mg dan galat 5%, minimumnya 120 mg.

```visual
{"id": "minimum", "jenis": "kalkulator", "judul": "Jumlah timbang minimum", "input": [{"k": "s", "l": "Kepekaan timbangan", "v": 6, "u": "mg"}, {"k": "g", "l": "Galat yang diterima", "v": 5, "u": "%"}], "langkah": [], "hasil": {"l": "Timbang minimum", "f": "s*100/g", "u": "mg", "catatan": "Di bawah angka ini galat timbangan melebihi batas yang diterima."}, "contoh": [{"nama": "Galat 2 persen", "nilai": {"g": 2}}]}
```

Ketelitian bukan sama dengan ketepatan. Timbangan bisa menampilkan banyak angka di belakang koma tetapi tetap meleset bila tidak dikalibrasi. Karena itu timbangan diverifikasi berkala dan diperiksa harian dengan anak timbang yang diketahui massanya, lalu hasilnya dicatat.

```visual
{"id": "langkah_timbang", "jenis": "skema", "judul": "Urutan menimbang", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 262\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Getaran dan kemiringan mengubah pembacaan.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"26.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">meja datar dan kokoh</text></g><path d=\"M180 39 L180 44\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,44 177.0,37.7 183.0,37.7\" fill=\"var(--muted)\"/><g data-tip=\"Gelembung waterpas harus di tengah.\"><rect x=\"24\" y=\"46\" width=\"312\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"64.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">waterpas seimbang</text></g><path d=\"M180 77 L180 82\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,82 177.0,75.7 183.0,75.7\" fill=\"var(--muted)\"/><g data-tip=\"Nolkan sebelum dan sesudah wadah dipasang.\"><rect x=\"24\" y=\"84\" width=\"312\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"102.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">titik nol</text></g><path d=\"M180 115 L180 120\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,120 177.0,113.7 183.0,113.7\" fill=\"var(--muted)\"/><g data-tip=\"Wadah timbang melindungi piring dan mencegah bahan tertinggal.\"><rect x=\"24\" y=\"122\" width=\"312\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"140.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kertas timbang</text></g><path d=\"M180 153 L180 158\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,158 177.0,151.7 183.0,151.7\" fill=\"var(--muted)\"/><g data-tip=\"Tambah dengan sendok sampai mendekati, jangan menuang dari botol.\"><rect x=\"24\" y=\"160\" width=\"312\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"178.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bahan sedikit demi sedikit</text></g><path d=\"M180 191 L180 196\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,196 177.0,189.7 183.0,189.7\" fill=\"var(--muted)\"/><g data-tip=\"Cocokkan nama bahan, angka, dan satuan; minta pemeriksa kedua.\"><rect x=\"24\" y=\"198\" width=\"312\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"216.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">catat dan periksa ulang</text></g><text x=\"180\" y=\"250.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap langkah</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap langkah"]}, {"judul": "Nol", "svg": "<svg viewBox=\"0 0 360 262\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Getaran dan kemiringan mengubah pembacaan.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"26.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">meja datar dan kokoh</text></g><path d=\"M180 39 L180 44\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,44 177.0,37.7 183.0,37.7\" fill=\"var(--muted)\"/><g data-tip=\"Gelembung waterpas harus di tengah.\"><rect x=\"24\" y=\"46\" width=\"312\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"64.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">waterpas seimbang</text></g><path d=\"M180 77 L180 82\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,82 177.0,75.7 183.0,75.7\" fill=\"var(--muted)\"/><g data-tip=\"Nolkan sebelum dan sesudah wadah dipasang.\"><rect x=\"24\" y=\"84\" width=\"312\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"102.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">titik nol</text></g><path d=\"M180 115 L180 120\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,120 177.0,113.7 183.0,113.7\" fill=\"var(--muted)\"/><g data-tip=\"Wadah timbang melindungi piring dan mencegah bahan tertinggal.\"><rect x=\"24\" y=\"122\" width=\"312\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"140.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kertas timbang</text></g><path d=\"M180 153 L180 158\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,158 177.0,151.7 183.0,151.7\" fill=\"var(--muted)\"/><g data-tip=\"Tambah dengan sendok sampai mendekati, jangan menuang dari botol.\"><rect x=\"24\" y=\"160\" width=\"312\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"178.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bahan sedikit demi sedikit</text></g><path d=\"M180 191 L180 196\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,196 177.0,189.7 183.0,189.7\" fill=\"var(--muted)\"/><g data-tip=\"Cocokkan nama bahan, angka, dan satuan; minta pemeriksa kedua.\"><rect x=\"24\" y=\"198\" width=\"312\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"216.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">catat dan periksa ulang</text></g><text x=\"180\" y=\"250.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">titik nol</text></svg>", "tab": "Nol", "nada": "warn", "butir": ["Nolkan wadah"]}, {"judul": "Periksa", "svg": "<svg viewBox=\"0 0 360 262\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Getaran dan kemiringan mengubah pembacaan.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"26.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">meja datar dan kokoh</text></g><path d=\"M180 39 L180 44\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,44 177.0,37.7 183.0,37.7\" fill=\"var(--muted)\"/><g data-tip=\"Gelembung waterpas harus di tengah.\"><rect x=\"24\" y=\"46\" width=\"312\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"64.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">waterpas seimbang</text></g><path d=\"M180 77 L180 82\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,82 177.0,75.7 183.0,75.7\" fill=\"var(--muted)\"/><g data-tip=\"Nolkan sebelum dan sesudah wadah dipasang.\"><rect x=\"24\" y=\"84\" width=\"312\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"102.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">titik nol</text></g><path d=\"M180 115 L180 120\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,120 177.0,113.7 183.0,113.7\" fill=\"var(--muted)\"/><g data-tip=\"Wadah timbang melindungi piring dan mencegah bahan tertinggal.\"><rect x=\"24\" y=\"122\" width=\"312\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"140.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kertas timbang</text></g><path d=\"M180 153 L180 158\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,158 177.0,151.7 183.0,151.7\" fill=\"var(--muted)\"/><g data-tip=\"Tambah dengan sendok sampai mendekati, jangan menuang dari botol.\"><rect x=\"24\" y=\"160\" width=\"312\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"178.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bahan sedikit demi sedikit</text></g><path d=\"M180 191 L180 196\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,196 177.0,189.7 183.0,189.7\" fill=\"var(--muted)\"/><g data-tip=\"Cocokkan nama bahan, angka, dan satuan; minta pemeriksa kedua.\"><rect x=\"24\" y=\"198\" width=\"312\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"216.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">catat dan periksa ulang</text></g><text x=\"180\" y=\"250.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">catat dan periksa ulang</text></svg>", "tab": "Periksa", "nada": "good", "butir": ["Pemeriksa kedua"]}]}
```

Wadah ditaruh lebih dulu lalu dinolkan (tara). Bahan ditambahkan sedikit demi sedikit dengan sendok. Kelebihan bahan tidak dikembalikan ke botol induk karena bisa mencemari seluruh isinya.

Bagaimana bila kebutuhan hanya 5 mg padahal minimum timbang 120 mg? Jangan memaksa. Pakai **metode alikuot**: timbang kelipatan zat yang aman, campur dengan pengisi inert dalam jumlah yang dihitung, lalu ambil sebagian campuran yang berisi tepat sejumlah kebutuhan.

```visual
{"id": "alikuot", "jenis": "alur", "judul": "Metode alikuot untuk 5 mg", "langkah": [{"t": "Timbang zat", "d": "120 mg (24 kali kebutuhan)", "nada": "info"}, {"t": "Encerkan", "d": "tambah pengisi sampai 2.880 mg", "nada": "info"}, {"t": "Gerus homogen", "d": "campur bertahap", "nada": "warn"}, {"t": "Ambil alikuot", "d": "120 mg berisi 5 mg", "nada": "good"}]}
```

Logikanya sederhana. Zat ditimbang 24 kali kebutuhan, sehingga kebutuhan menjadi satu per dua puluh empat bagian campuran. Bila bagian yang diambil ingin 120 mg agar bisa ditimbang dengan aman, campuran total harus 24 kali 120 mg, yaitu 2.880 mg. Pengisinya 2.880 dikurangi 120, yaitu 2.760 mg. Pencampuran dilakukan bertahap dari jumlah kecil supaya zat tersebar rata, sebab alikuot dari campuran yang tidak homogen tidak berarti apa-apa.

```visual
{"id": "pilih_timbang", "jenis": "pohon", "judul": "Algoritma: cara menimbang", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Jumlah bahan di atas timbang minimum?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Timbang langsung", "alasan": "Galat masih di dalam batas.", "nada": "good"}, "c": {"tanya": "Ada timbangan yang lebih peka?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Pakai timbangan lebih peka", "alasan": "Hitung ulang timbang minimumnya.", "nada": "good"}, "e": {"hasil": "Metode alikuot", "alasan": "Timbang kelipatan, encerkan, ambil bagian setara kebutuhan.", "nada": "warn"}}}
```

Contoh pasien: seorang anak memerlukan kapsul racikan berisi zat poten dalam jumlah beberapa miligram. Petugas tidak menimbang jumlah itu langsung. Ia membuat pengenceran, mencatat setiap angka, dan meminta rekan menghitung ulang sebelum campuran dibagi.

Lembar penimbangan juga perlu mencatat urutan bahan. Bahan yang warnanya mirip, misalnya beberapa serbuk putih, mudah tertukar bila botolnya dibuka bersamaan. Ambil satu botol, timbang, beri label pada hasil timbangan, tutup, lalu kembalikan sebelum mengambil botol berikutnya. Label bahan dibaca tiga kali: saat diambil, saat ditimbang, dan saat dikembalikan.

## Volume dan bobot jenis

Aturan pertama: pilih alat yang kapasitasnya mendekati volume yang diukur. Mengukur 5 mL dengan gelas ukur 500 mL memberi galat besar karena satu garis skalanya saja sudah mewakili beberapa mililiter. Sebagai pegangan, gelas ukur tidak dipakai di bawah sekitar seperlima kapasitasnya.

```visual
{"id": "alat_volume", "jenis": "banding", "judul": "Memilih alat ukur volume", "baris": ["Rentang", "Ketelitian"], "panel": [{"judul": "Spuit", "nilai": ["kurang dari 5 mL", "baik"], "nada": "good"}, {"judul": "Pipet ukur", "nilai": ["0,1 sampai 10 mL", "baik"], "nada": "good"}, {"judul": "Gelas ukur", "nilai": ["puluhan sampai ratusan mL", "sedang"], "nada": "info"}, {"judul": "Gelas beker", "nilai": ["perkiraan kasar", "buruk"], "nada": "bad"}]}
```

Aturan kedua: baca dengan benar. Permukaan cairan bening di dalam kaca melengkung ke bawah, disebut **meniskus**. Yang dibaca adalah titik terendahnya, dengan mata sejajar dan alat di meja datar.

```visual
{"id": "baca", "jenis": "skema", "judul": "Membaca meniskus", "panel": [{"judul": "Sejajar", "svg": "<svg viewBox=\"0 0 360 250\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M120 20 L120 200 Q120 214 134 214 L226 214 Q240 214 240 200 L240 20\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M120 50 L138 50\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M120 80 L138 80\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M120 110 L138 110\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M120 140 L138 140\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M120 170 L138 170\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g data-tip=\"Permukaan cairan bening melengkung; baca titik terendahnya.\"><path d=\"M121 108 Q180 128 239 108\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"180\" y=\"100.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">meniskus</text></g><g data-tip=\"Mata sejajar dengan dasar lengkungan.\"><rect x=\"256\" y=\"104\" width=\"84\" height=\"28\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\"/><text x=\"298.0\" y=\"121.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">mata sejajar</text><path d=\"M255 118 L242 118\" fill=\"none\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"242,118 248.3,115.0 248.3,121.0\" fill=\"var(--green)\"/></g><g data-tip=\"Melihat dari atas membuat angka terbaca terlalu tinggi.\"><rect x=\"14\" y=\"36\" width=\"90\" height=\"28\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"59.0\" y=\"53.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">dari atas</text><path d=\"M96 66 L122 104\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polygon points=\"122,104 115.9,100.5 121.0,97.1\" fill=\"var(--muted)\"/></g><g data-tip=\"Melihat dari bawah membuat angka terbaca terlalu rendah.\"><rect x=\"14\" y=\"174\" width=\"90\" height=\"28\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"59.0\" y=\"191.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">dari bawah</text><path d=\"M96 172 L122 130\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polygon points=\"122,130 121.3,137.0 116.1,133.8\" fill=\"var(--muted)\"/></g><text x=\"180\" y=\"238.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk garis dan arah pandang</text></svg>", "tab": "Benar", "nada": "good", "butir": ["Cara benar"]}, {"judul": "Atas", "svg": "<svg viewBox=\"0 0 360 250\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M120 20 L120 200 Q120 214 134 214 L226 214 Q240 214 240 200 L240 20\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M120 50 L138 50\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M120 80 L138 80\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M120 110 L138 110\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M120 140 L138 140\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M120 170 L138 170\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g data-tip=\"Permukaan cairan bening melengkung; baca titik terendahnya.\"><path d=\"M121 108 Q180 128 239 108\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"180\" y=\"100.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">meniskus</text></g><g data-tip=\"Mata sejajar dengan dasar lengkungan.\"><rect x=\"256\" y=\"104\" width=\"84\" height=\"28\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"298.0\" y=\"121.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">mata sejajar</text><path d=\"M255 118 L242 118\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"242,118 248.3,115.0 248.3,121.0\" fill=\"var(--muted)\"/></g><g data-tip=\"Melihat dari atas membuat angka terbaca terlalu tinggi.\"><rect x=\"14\" y=\"36\" width=\"90\" height=\"28\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\"/><text x=\"59.0\" y=\"53.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">dari atas</text><path d=\"M96 66 L122 104\" fill=\"none\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polygon points=\"122,104 115.9,100.5 121.0,97.1\" fill=\"var(--red)\"/></g><g data-tip=\"Melihat dari bawah membuat angka terbaca terlalu rendah.\"><rect x=\"14\" y=\"174\" width=\"90\" height=\"28\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"59.0\" y=\"191.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">dari bawah</text><path d=\"M96 172 L122 130\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polygon points=\"122,130 121.3,137.0 116.1,133.8\" fill=\"var(--muted)\"/></g><text x=\"180\" y=\"238.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk garis dan arah pandang</text></svg>", "tab": "Atas", "nada": "bad", "butir": ["Terbaca terlalu tinggi"]}, {"judul": "Bawah", "svg": "<svg viewBox=\"0 0 360 250\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M120 20 L120 200 Q120 214 134 214 L226 214 Q240 214 240 200 L240 20\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M120 50 L138 50\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M120 80 L138 80\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M120 110 L138 110\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M120 140 L138 140\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M120 170 L138 170\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><g data-tip=\"Permukaan cairan bening melengkung; baca titik terendahnya.\"><path d=\"M121 108 Q180 128 239 108\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"180\" y=\"100.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">meniskus</text></g><g data-tip=\"Mata sejajar dengan dasar lengkungan.\"><rect x=\"256\" y=\"104\" width=\"84\" height=\"28\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"298.0\" y=\"121.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">mata sejajar</text><path d=\"M255 118 L242 118\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"242,118 248.3,115.0 248.3,121.0\" fill=\"var(--muted)\"/></g><g data-tip=\"Melihat dari atas membuat angka terbaca terlalu tinggi.\"><rect x=\"14\" y=\"36\" width=\"90\" height=\"28\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"59.0\" y=\"53.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">dari atas</text><path d=\"M96 66 L122 104\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polygon points=\"122,104 115.9,100.5 121.0,97.1\" fill=\"var(--muted)\"/></g><g data-tip=\"Melihat dari bawah membuat angka terbaca terlalu rendah.\"><rect x=\"14\" y=\"174\" width=\"90\" height=\"28\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\"/><text x=\"59.0\" y=\"191.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">dari bawah</text><path d=\"M96 172 L122 130\" fill=\"none\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polygon points=\"122,130 121.3,137.0 116.1,133.8\" fill=\"var(--red)\"/></g><text x=\"180\" y=\"238.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk garis dan arah pandang</text></svg>", "tab": "Bawah", "nada": "bad", "butir": ["Terbaca terlalu rendah"]}]}
```

Aturan ketiga: untuk cairan kental, sisa yang menempel di dinding mengurangi volume yang keluar. Gliserin atau sirup pekat lebih teliti bila ditimbang. Untuk itu dibutuhkan **bobot jenis** atau massa jenis, yaitu massa tiap satuan volume. Massa sama dengan volume dikali massa jenis, dan volume sama dengan massa dibagi massa jenis.

```visual
{"id": "bj", "jenis": "kalkulator", "judul": "Massa dari volume dan bobot jenis", "input": [{"k": "v", "l": "Volume", "v": 50, "u": "mL"}, {"k": "r", "l": "Bobot jenis", "v": 1.26, "u": "g/mL"}], "langkah": [], "hasil": {"l": "Massa", "f": "v*r", "u": "g", "catatan": "Cairan kental seperti gliserin lebih mudah ditimbang daripada diukur."}, "contoh": [{"nama": "Etanol 0,81", "nilai": {"r": 0.81}}]}
```

Contoh: diminta 50 mL gliserin dengan massa jenis 1,26 g/mL. Massanya 63 g. Menimbang 50 g karena angka di resep 50 adalah kekurangan sekitar seperlima.

Bobot jenis adalah perbandingan massa jenis zat terhadap air pada suhu tertentu, sehingga tidak bersatuan. Karena massa jenis air mendekati 1 g/mL, angkanya hampir sama dengan massa jenis dalam g/mL. Cairan lebih ringan dari air, seperti etanol, punya angka di bawah satu.

Volume juga tidak selalu bisa dijumlahkan. Campuran etanol dan air mengalami penyusutan, sehingga 50 mL ditambah 50 mL memberi kurang dari 100 mL. Itu sebabnya sediaan cair dibuat dengan menambahkan pembawa **sampai** volume akhir, sering ditulis ad, bukan sebanyak selisih hitungan.

Alat ukur volume dibedakan pula menurut tandanya. Alat bertanda untuk menampung, seperti labu takar, teliti berisi sejumlah itu. Alat bertanda untuk menuang, seperti pipet volume, teliti mengeluarkan sejumlah itu. Memakai alat di luar maksud rancangannya menambah galat yang tidak tampak dari angkanya.

## Persen dan perbandingan

Kata persen di farmasi selalu punya pasangan satuan. **% b/v** berarti gram zat dalam 100 mL sediaan. **% b/b** berarti gram zat dalam 100 g sediaan. **% v/v** berarti mililiter zat dalam 100 mL sediaan.

```visual
{"id": "jenis_persen", "jenis": "banding", "judul": "Tiga jenis persen", "baris": ["Arti", "Dipakai untuk"], "panel": [{"judul": "% b/v", "nilai": ["gram per 100 mL", "larutan dan sirup"], "nada": "info"}, {"judul": "% b/b", "nilai": ["gram per 100 g", "salep dan serbuk"], "nada": "good"}, {"judul": "% v/v", "nilai": ["mL per 100 mL", "campuran cairan"], "nada": "warn"}]}
```

Untuk menghitung massa zat, kalikan kadar dengan jumlah sediaan lalu bagi seratus. Larutan 2% b/v sebanyak 150 mL memerlukan 3 g zat. Perhatikan bahwa jumlah pembawa bukan 150 mL penuh, melainkan secukupnya sampai 150 mL.

```visual
{"id": "persen", "jenis": "kalkulator", "judul": "Massa zat untuk sediaan persen", "input": [{"k": "p", "l": "Kadar", "v": 2, "u": "%"}, {"k": "j", "l": "Jumlah sediaan", "v": 150, "u": "g atau mL"}], "langkah": [], "hasil": {"l": "Zat aktif", "f": "p*j/100", "u": "g", "catatan": "Berlaku untuk b/v dan b/b; satuan jumlah mengikuti jenis persen."}, "contoh": [{"nama": "Salep 5% 30 g", "nilai": {"p": 5, "j": 30}}]}
```

Rasio seperti 1 : 1.000 pada sediaan bobot per volume berarti 1 g dalam 1.000 mL, sama dengan 0,1% atau 1 mg tiap mL. **ppm** berarti bagian per sejuta; untuk larutan encer dalam air, 1 ppm setara 1 mg tiap liter. Ketiganya hanya cara berbeda menulis hal yang sama, dan memindahkannya cukup dengan menyamakan satuan.

```visual
{"id": "setara", "jenis": "pasangan", "judul": "Pasangkan cara tulis kadar yang setara", "pasangan": [{"a": "1 : 100", "b": "1%"}, {"a": "1 : 1.000", "b": "1 mg per mL"}, {"a": "1 ppm", "b": "1 mg per liter"}, {"a": "0,9% b/v", "b": "9 mg per mL"}, {"a": "5% b/v", "b": "50 mg per mL"}]}
```

Perubahan cara tulis paling sering dipakai untuk antiseptik dan obat suntik. Larutan NaCl 0,9% b/v berisi 9 mg tiap mL, sehingga satu botol 500 mL berisi 4,5 g. Bila terbiasa membaca persen sebagai miligram per mililiter dikali sepuluh, pemeriksaan silang bisa dilakukan di kepala.

Contoh pasien: perawat bertanya berapa miligram lidokain dalam 3 mL larutan 2%. Dua persen berarti 20 mg tiap mL, jadi 60 mg.

## Pengenceran dan aligasi

Saat larutan diencerkan, jumlah zat aktif tidak berubah, hanya tersebar dalam volume lebih besar. Itulah dasar rumus C1 dikali V1 sama dengan C2 dikali V2. Satuan kadar di kedua sisi harus sama, demikian pula satuan volume.

```visual
{"id": "encer", "jenis": "kalkulator", "judul": "Pengenceran larutan stok", "input": [{"k": "c1", "l": "Kadar stok", "v": 70, "u": "%"}, {"k": "c2", "l": "Kadar tujuan", "v": 20, "u": "%"}, {"k": "v2", "l": "Volume tujuan", "v": 350, "u": "mL"}], "langkah": [], "hasil": {"l": "Volume stok", "f": "c2*v2/c1", "u": "mL", "catatan": "Tambahkan pelarut sampai volume tujuan, bukan sebanyak selisihnya."}, "contoh": [{"nama": "Tujuan 10%", "nilai": {"c2": 10}}]}
```

Contoh: membuat 350 mL etanol 20% dari stok 70%. Volume stok yang diambil 100 mL, lalu air ditambahkan sampai 350 mL. Faktor pengencerannya 3,5 kali. Menulis tambahkan 250 mL air kurang tepat karena penyusutan volume tadi.

Bila dua bahan berkadar berbeda dicampur, pakai **aligasi**. Aligasi medial mencari kadar akhir: jumlahkan zat dari tiap bahan lalu bagi jumlah total campuran. Misalnya 30 g salep 5% ditambah 70 g salep 15% berisi 12 g zat dalam 100 g, jadi kadarnya 12%. Kadar akhir selalu berada di antara kadar terendah dan tertinggi.

Aligasi alternatif mencari perbandingan bahan untuk mencapai kadar tertentu. Selisih diambil menyilang: bagian bahan pekat sama dengan tujuan dikurangi kadar rendah, dan bagian bahan encer sama dengan kadar tinggi dikurangi tujuan. Basis tanpa zat aktif dihitung berkadar nol, zat murni berkadar seratus.

```visual
{"id": "garis", "jenis": "alur", "judul": "Silang aligasi: 95% dan 30% menjadi 70%", "langkah": [{"t": "Tulis kadar tinggi dan rendah", "d": "95 di atas, 30 di bawah", "nada": "info"}, {"t": "Letakkan tujuan di tengah", "d": "70", "nada": "info"}, {"t": "Kurangkan menyilang", "d": "70-30=40 bagian 95%; 95-70=25 bagian 30%", "nada": "warn"}, {"t": "Sederhanakan", "d": "8 bagian dan 5 bagian", "nada": "good"}]}
```

```visual
{"id": "pilih_encer", "jenis": "pohon", "judul": "Rumus mana yang dipakai?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Berapa bahan berkadar berbeda yang dicampur?", "opsi": [{"t": "Satu stok dan pelarut", "ke": "b"}, {"t": "Dua atau lebih", "ke": "c"}]}, "b": {"hasil": "C1 x V1 = C2 x V2", "alasan": "Jumlah zat aktif tidak berubah saat diencerkan.", "nada": "good"}, "c": {"tanya": "Apa yang dicari?", "opsi": [{"t": "Kadar akhir campuran", "ke": "d"}, {"t": "Perbandingan bahan", "ke": "e"}]}, "d": {"hasil": "Aligasi medial", "alasan": "Rata-rata berbobot: jumlah zat dibagi jumlah campuran.", "nada": "good"}, "e": {"hasil": "Aligasi alternatif", "alasan": "Selisih menyilang memberi bagian tiap bahan.", "nada": "good"}}}
```

Setelah mendapat bagian, ubah ke jumlah nyata. Dengan perbandingan 8 : 5 untuk 260 g campuran, ada 13 bagian, tiap bagian 20 g, sehingga dibutuhkan 160 g bahan pekat dan 100 g bahan encer. Periksa selalu dengan menghitung balik zat aktifnya.

Contoh pasien: dokter meminta 100 g salep 10% sedangkan yang tersedia salep 5% dan 20%. Apoteker menyilangkan selisihnya, mendapat bagian 10 dan 5, lalu mencampur sekitar 66,7 g salep 5% dengan 33,3 g salep 20%. Hitung balik zat aktifnya memberi 10 g, sehingga hasilnya cocok.

## Penyesuaian formula

**Formula standar** memuat komposisi untuk jumlah tertentu. Permintaan jarang persis sama, sehingga semua bahan dikalikan **faktor penskalaan**: jumlah yang akan dibuat dibagi jumlah formula asli. Satu faktor berlaku untuk seluruh bahan, sehingga perbandingan antarbahan tetap.

```visual
{"id": "skala", "jenis": "kalkulator", "judul": "Faktor penskalaan formula", "input": [{"k": "b", "l": "Jumlah yang dibuat", "v": 250, "u": "g"}, {"k": "f", "l": "Jumlah formula asli", "v": 100, "u": "g"}, {"k": "a", "l": "Bahan pada formula asli", "v": 3, "u": "g"}], "langkah": [], "hasil": {"l": "Bahan yang ditimbang", "f": "a*b/f", "u": "g", "catatan": "Faktor yang sama berlaku untuk semua bahan."}, "contoh": [{"nama": "Buat 30 g", "nilai": {"b": 30}}]}
```

Formula dalam bentuk bagian, misalnya 1 : 2 : 7, dihitung dengan menjumlahkan semua bagian lebih dulu. Untuk 50 g, satu bagian bernilai 5 g, sehingga masing-masing 5 g, 10 g, dan 35 g. Jumlahkan kembali hasilnya; bila tidak sama dengan permintaan, ada yang salah.

Sebagian sediaan menyusut selama dibuat karena menempel di mortir, lempeng, atau saringan. Untuk itu disiapkan **lebihan**. Lebihan ditetapkan sebelum menimbang, seluruh bahan dihitung dari jumlah yang sudah diperbesar, dan yang diserahkan tetap sesuai resep.

```visual
{"id": "lebih", "jenis": "tahap", "judul": "Menyiapkan lebihan bahan", "tahap": [{"label": "1", "judul": "Tentukan kebutuhan", "nada": "info", "butir": ["jumlah yang diserahkan"]}, {"label": "2", "judul": "Tambah lebihan", "nada": "warn", "butir": ["mengganti sisa di alat"]}, {"label": "3", "judul": "Hitung ulang semua bahan", "nada": "warn", "butir": ["faktor yang sama"]}, {"label": "4", "judul": "Serahkan sesuai resep", "nada": "good", "butir": ["lebihan tidak diserahkan"]}]}
```

Untuk zat poten, lebihan dan sisanya harus dicatat serta dimusnahkan sesuai prosedur, bukan disimpan untuk resep berikutnya.

Contoh pasien: resep 10 kapsul racikan. Apoteker menyiapkan bahan untuk 11 kapsul menurut prosedur setempat, mengisi 10, lalu membuang sisanya sesuai ketentuan.

> [!klinis] Kembali ke kasus sirup
> Dosis 120 mg dari sirup 250 mg tiap 5 mL sama dengan 2,4 mL. Berikan spuit oral berskala, tandai garisnya, dan minta orang tua memperagakan. Satu sendok takar berisi 250 mg, lebih dari dua kali yang diminta.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus: sirup anak di apotek", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Resep 120 mg, tersedia 250 mg per 5 mL. Langkah pertama?", "opsi": [{"t": "Hitung 120 x 5 / 250", "ke": "b"}, {"t": "Beri satu sendok takar", "ke": "x"}]}, "x": {"hasil": "Berbahaya", "alasan": "Satu sendok berisi 250 mg, lebih dari dua kali dosis yang diminta.", "nada": "bad"}, "b": {"tanya": "Hasilnya 2,4 mL. Alat takar apa?", "opsi": [{"t": "Spuit oral berskala", "ke": "c"}, {"t": "Sendok makan", "ke": "y"}]}, "y": {"hasil": "Kurang tepat", "alasan": "Sendok rumah tangga tidak dapat menakar 2,4 mL.", "nada": "bad"}, "c": {"hasil": "Serahkan spuit dan peragakan", "alasan": "Orang tua diminta mengulang cara menakar.", "nada": "good"}}}
```

> [!tip] Tiga pemeriksaan sebelum menyerahkan
> Satuan sudah konsisten, besarnya masuk akal dibanding satu takaran, dan orang kedua mendapat angka yang sama tanpa melihat hasil pertama.

## Sudut Dokter

Tulis dosis dengan satuan massa, bukan hanya volume atau jumlah sendok, karena kekuatan sirup berbeda antarproduk. Untuk anak cantumkan berat badan dan dosis per kilogram agar apoteker dapat memeriksa. Hindari nol di belakang koma dan singkatan satuan yang mudah tertukar. Bila meminta racikan, pastikan jumlah dan kekuatannya memang bisa dibuat dengan teliti.

Contoh: tulisan parasetamol 3 x 1 sendok tidak memberi tahu berapa miligram yang diminta. Tulisan parasetamol 120 mg tiap kali minum membuat kesalahan mudah tertangkap.

## Sudut Apoteker

Apoteker menghitung ulang dari permintaan asli, bukan dari hitungan yang sudah ada di kertas. Sebelum meracik, periksa timbangan, pilih alat ukur, dan siapkan lembar kerja. Catat bahan, nomor bets, jumlah teoretis, jumlah yang ditimbang, penimbang, dan pemeriksa. Saat menyerahkan, ubah angka menjadi petunjuk yang bisa dilakukan: ambil sampai garis 2,4 pada spuit.

Bila angka di resep terasa janggal, misalnya sediaan anak yang membutuhkan setengah botol sekali minum, hubungi penulis resep. Perasaan janggal itu sering muncul karena salah satuan, dan menanyakannya jauh lebih murah daripada memperbaiki kejadiannya.

## Pola kasus high-yield {highyield}

- Sirup dosis anak: dosis dikali volume kandungan, dibagi kandungan.
- Bahan jauh di bawah minimum timbang: alikuot.
- Cairan kental diminta dalam mL tetapi ditimbang: kalikan massa jenis.
- Mengencerkan stok: C1V1 sama dengan C2V2.
- Dua kadar menuju satu kadar tujuan: aligasi alternatif, selisih menyilang.
- Formula diperbesar: satu faktor untuk semua bahan.
- Rasio 1 : 1.000 berarti 1 mg tiap mL.

## Flashcard {kartu}

- [satuan dan konversi] Berapa mikrogram dalam satu miligram zat? :: 1.000 mikrogram
- [satuan dan konversi] Berapa miligram dalam satu gram zat? :: 1.000 miligram
- [satuan dan konversi] Berapa volume satu sendok takar obat lazim? :: Sekitar 5 mL
- [satuan dan konversi] Mengapa nol di belakang koma harus dihindari? :: Dosis bisa terbaca sepuluh kali
- [satuan dan konversi] Apa nama cara hitung dengan menuliskan satuan? :: Analisis dimensi
- [satuan dan konversi] Mengapa tetes bukan satuan volume yang teliti? :: Bergantung penetes dan kekentalan
- [penimbangan] Apa rumus jumlah timbang minimum suatu timbangan? :: SR x 100 / persen galat
- [penimbangan] Berapa minimum timbang bila SR 6 mg, galat 5%? :: 120 mg
- [penimbangan] Kapan metode alikuot harus dipakai saat menimbang? :: Kebutuhan di bawah timbang minimum
- [penimbangan] Apa arti menara timbangan sebelum menimbang bahan? :: Menolkan bobot wadah
- [penimbangan] Mengapa sisa bahan tidak dikembalikan ke botol induk? :: Mencegah pencemaran seluruh isi
- [penimbangan] Mengapa campuran alikuot harus homogen sebelum diambil? :: Agar tiap bagian berkadar sama
- [volume dan bobot jenis] Bagian meniskus mana yang dibaca pada cairan bening? :: Titik terendahnya
- [volume dan bobot jenis] Alat apa yang cocok untuk mengukur 2 mL? :: Spuit atau pipet ukur
- [volume dan bobot jenis] Bagaimana menghitung massa dari volume suatu cairan? :: Volume dikali massa jenis
- [volume dan bobot jenis] Mengapa gliserin lebih teliti ditimbang daripada diukur? :: Kental dan tertinggal di dinding
- [volume dan bobot jenis] Apa arti singkatan ad pada resep cairan? :: Tambahkan sampai jumlah tersebut
- [volume dan bobot jenis] Mengapa volume etanol dan air tidak dijumlahkan? :: Terjadi penyusutan volume campuran
- [persen dan perbandingan] Apa arti kadar 1% b/v pada larutan? :: 1 gram per 100 mL
- [persen dan perbandingan] Apa arti kadar 1% b/b pada salep? :: 1 gram per 100 gram
- [persen dan perbandingan] Berapa mg per mL pada larutan 2%? :: 20 mg per mL
- [persen dan perbandingan] Berapa persen kadar larutan rasio 1 : 1.000? :: Sama dengan 0,1%
- [persen dan perbandingan] Apa padanan 1 ppm pada larutan air encer? :: 1 mg per liter
- [persen dan perbandingan] Berapa mg natrium klorida tiap mL NaCl 0,9%? :: Sebanyak 9 mg
- [pengenceran dan aligasi] Apa yang tetap saat larutan diencerkan dengan pelarut? :: Jumlah zat terlarut
- [pengenceran dan aligasi] Apa rumus dasar pengenceran satu larutan stok? :: C1 x V1 = C2 x V2
- [pengenceran dan aligasi] Apa kegunaan metode aligasi medial pada campuran? :: Mencari kadar akhir campuran
- [pengenceran dan aligasi] Apa kegunaan metode aligasi alternatif dalam peracikan? :: Mencari perbandingan bahan
- [pengenceran dan aligasi] Berapa kadar basis salep tanpa zat aktif? :: Nol persen
- [pengenceran dan aligasi] Di mana letak kadar akhir campuran dua bahan? :: Di antara kedua kadar
- [penyesuaian formula] Bagaimana cara menghitung faktor penskalaan sebuah formula? :: Jumlah dibuat dibagi formula asli
- [penyesuaian formula] Bagaimana menghitung formula yang ditulis dalam bagian? :: Jumlahkan bagian lalu bagi total
- [penyesuaian formula] Mengapa lebihan bahan disiapkan saat meracik sediaan? :: Mengganti sisa di alat
- [penyesuaian formula] Berapa yang diserahkan bila bahan dibuat berlebih? :: Tetap sesuai resep
- [penyesuaian formula] Apa pemeriksaan termudah setelah menskalakan seluruh bahan? :: Jumlah bahan sama dengan target
- [penyesuaian formula] Siapa yang memeriksa ulang hitungan sebelum meracik? :: Orang kedua secara mandiri
- [bentuk sediaan dan farmakope] Apa fungsi farmakope bagi bahan baku obat? :: Menetapkan persyaratan mutu resmi
- [bentuk sediaan dan farmakope] Apa peran pembawa dalam suatu sediaan obat? :: Memberi volume atau melarutkan
- [bentuk sediaan dan farmakope] Bagaimana kekuatan salep biasanya dinyatakan di label? :: Persen bobot per bobot
- [bentuk sediaan dan farmakope] Mengapa bahan mutu teknis tidak boleh dipakai? :: Kemurniannya tidak dijamin farmakope
- [bentuk sediaan dan farmakope] Sediaan apa yang cocok untuk bayi minum obat? :: Cairan dengan alat takar
- [penimbangan] Apa beda ketelitian tampilan dan ketepatan timbangan? :: Ketepatan dijamin lewat kalibrasi
