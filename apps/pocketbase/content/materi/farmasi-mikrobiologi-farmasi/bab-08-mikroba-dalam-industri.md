<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan alur fermentasi dari biakan induk sampai pemurnian.
- Menjelaskan produksi antibiotik sebagai metabolit sekunder.
- Membandingkan sel inang untuk produk hayati.
- Memilih dan menguji pengawet.
- Menelusuri sumber kontaminasi dan menerapkan cara produksi yang baik.

## Kasus pembuka

Di sebuah pabrik, satu fermentor penisilin menunjukkan pola aneh pada hari ketiga. pH turun tajam, oksigen terlarut habis jauh lebih cepat daripada biasanya, cairan mulai berbau asam, dan kadar penisilin yang diharapkan tidak naik. Operator mengusulkan menambah gula agar kapang lebih bersemangat.

Apa yang sebenarnya terjadi di dalam tangki itu, dan mengapa menambah gula justru memperburuk keadaan?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Mikroba sebagai pabrik", "d": "dan sebagai ancaman", "anak": [{"t": "Fermentasi", "d": "tumbuhkan", "anak": [{"t": "Fermentor"}]}, {"t": "Antibiotik", "d": "metabolit", "anak": [{"t": "Penisilin"}]}, {"t": "Rekombinan", "d": "sel inang", "anak": [{"t": "Insulin"}]}, {"t": "Pengawet", "d": "lindungi", "anak": [{"t": "Uji tantang"}]}, {"t": "CPOB", "d": "cegah", "anak": [{"t": "Ruang bersih"}]}]}}
```

Mikroba punya dua wajah dalam farmasi. Di satu sisi mereka adalah pabrik kecil yang membuat antibiotik, vitamin, enzim, dan protein obat dalam jumlah besar. Di sisi lain mereka adalah cemaran yang dapat merusak produk dan membahayakan pasien. Pengetahuan yang sama tentang apa yang membuat mereka tumbuh dipakai untuk memacunya di tangki dan mencegahnya di botol sirup.

Bab ini mengikuti perjalanan itu: menumbuhkan mikroba dengan sengaja, mengambil hasilnya, memanfaatkan sel sebagai penghasil protein, melindungi produk jadi dengan pengawet, lalu menjaga seluruh proses agar tidak ada tamu yang tak diundang.

Manusia sudah memanfaatkan mikroba jauh sebelum mengenalnya, untuk roti, tempe, dan minuman. Lompatan besar terjadi ketika penisilin perlu dibuat dalam jumlah besar untuk mengobati tentara yang terluka. Kapang yang tadinya ditumbuhkan di permukaan botol datar dipindahkan ke tangki dalam yang diaduk dan diberi udara, dan galur yang lebih produktif dicari di banyak tempat. Sejak itu fermentasi menjadi tulang punggung industri obat.

Cara berpikir yang berguna: setiap sel adalah mesin kecil yang memilih pekerjaan menurut keadaan sekitarnya. Kalau makanan berlimpah, ia sibuk memperbanyak diri. Kalau keadaan menyempit, ia mengalihkan tenaga untuk membuat senyawa lain. Tugas perancang proses adalah mengatur keadaan sehingga sel memilih pekerjaan yang diinginkan.

Ada benang merah yang menghubungkan seluruh mata kuliah ini. Di bab-bab awal dipelajari apa yang dibutuhkan mikroba untuk tumbuh, cara mengenalinya, cara membunuhnya, dan cara memastikan ia tidak ada. Di bab ini semua pengetahuan itu dipakai sekaligus: kondisi tumbuh diatur agar satu jenis mikroba unggul, semua jenis lain disingkirkan dengan sterilisasi, dan mutu hasil diperiksa dengan uji yang sudah dibuktikan sesuai.

Hubungan antara biaya dan keselamatan juga perlu dipahami. Pencegahan cemaran tampak mahal pada awalnya, namun satu tangki gagal berarti bahan, waktu berminggu-minggu, dan tenaga hilang sekaligus, belum termasuk risiko bila cemaran tidak terdeteksi.

## Fermentasi

**Fermentasi** dalam arti industri adalah menumbuhkan sel dalam bejana terkendali untuk menghasilkan sesuatu, baik dengan oksigen maupun tanpa oksigen. Ini berbeda dari arti biokimia yang khusus untuk penguraian tanpa oksigen.

```visual
{"id": "alur_ind", "jenis": "skema", "judul": "Dari biakan ke produk: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"bank sel beku\"><rect x=\"5\" y=\"30\" width=\"85\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"47.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Biakan induk</text></g><g data-tip=\"diperbanyak bertahap\"><rect x=\"98\" y=\"30\" width=\"85\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"140.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Bibit</text></g><g data-tip=\"produksi terkendali\"><rect x=\"191\" y=\"30\" width=\"85\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"233.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fermentor</text></g><g data-tip=\"pisah dan murnikan\"><rect x=\"284\" y=\"30\" width=\"85\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"326.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hilir</text></g><path d=\"M91 48 L97 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"97,48 90.7,51.0 90.7,45.0\" fill=\"var(--muted)\"/><path d=\"M184 48 L190 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"190,48 183.7,51.0 183.7,45.0\" fill=\"var(--muted)\"/><path d=\"M277 48 L283 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"283,48 276.7,51.0 276.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Empat tahap"]}, {"judul": "Induk", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"bank sel beku\"><rect x=\"5\" y=\"30\" width=\"85\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"47.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Biakan induk</text></g><g data-tip=\"diperbanyak bertahap\"><rect x=\"98\" y=\"30\" width=\"85\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"140.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Bibit</text></g><g data-tip=\"produksi terkendali\"><rect x=\"191\" y=\"30\" width=\"85\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"233.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fermentor</text></g><g data-tip=\"pisah dan murnikan\"><rect x=\"284\" y=\"30\" width=\"85\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"326.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hilir</text></g><path d=\"M91 48 L97 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"97,48 90.7,51.0 90.7,45.0\" fill=\"var(--muted)\"/><path d=\"M184 48 L190 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"190,48 183.7,51.0 183.7,45.0\" fill=\"var(--muted)\"/><path d=\"M277 48 L283 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"283,48 276.7,51.0 276.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "warn", "butir": ["Sumber sama"]}, {"judul": "Bibit", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"bank sel beku\"><rect x=\"5\" y=\"30\" width=\"85\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"47.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Biakan induk</text></g><g data-tip=\"diperbanyak bertahap\"><rect x=\"98\" y=\"30\" width=\"85\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"140.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Bibit</text></g><g data-tip=\"produksi terkendali\"><rect x=\"191\" y=\"30\" width=\"85\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"233.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fermentor</text></g><g data-tip=\"pisah dan murnikan\"><rect x=\"284\" y=\"30\" width=\"85\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"326.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hilir</text></g><path d=\"M91 48 L97 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"97,48 90.7,51.0 90.7,45.0\" fill=\"var(--muted)\"/><path d=\"M184 48 L190 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"190,48 183.7,51.0 183.7,45.0\" fill=\"var(--muted)\"/><path d=\"M277 48 L283 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"283,48 276.7,51.0 276.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "info", "butir": ["Perbanyak"]}, {"judul": "Fermentor", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"bank sel beku\"><rect x=\"5\" y=\"30\" width=\"85\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"47.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Biakan induk</text></g><g data-tip=\"diperbanyak bertahap\"><rect x=\"98\" y=\"30\" width=\"85\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"140.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Bibit</text></g><g data-tip=\"produksi terkendali\"><rect x=\"191\" y=\"30\" width=\"85\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"233.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fermentor</text></g><g data-tip=\"pisah dan murnikan\"><rect x=\"284\" y=\"30\" width=\"85\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"326.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hilir</text></g><path d=\"M91 48 L97 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"97,48 90.7,51.0 90.7,45.0\" fill=\"var(--muted)\"/><path d=\"M184 48 L190 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"190,48 183.7,51.0 183.7,45.0\" fill=\"var(--muted)\"/><path d=\"M277 48 L283 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"283,48 276.7,51.0 276.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Kendali"]}, {"judul": "Hilir", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"bank sel beku\"><rect x=\"5\" y=\"30\" width=\"85\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"47.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Biakan induk</text></g><g data-tip=\"diperbanyak bertahap\"><rect x=\"98\" y=\"30\" width=\"85\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"140.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Bibit</text></g><g data-tip=\"produksi terkendali\"><rect x=\"191\" y=\"30\" width=\"85\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"233.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fermentor</text></g><g data-tip=\"pisah dan murnikan\"><rect x=\"284\" y=\"30\" width=\"85\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"326.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hilir</text></g><path d=\"M91 48 L97 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"97,48 90.7,51.0 90.7,45.0\" fill=\"var(--muted)\"/><path d=\"M184 48 L190 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"190,48 183.7,51.0 183.7,45.0\" fill=\"var(--muted)\"/><path d=\"M277 48 L283 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"283,48 276.7,51.0 276.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "4", "nada": "info", "butir": ["Murnikan"]}]}
```

Semuanya berawal dari **biakan induk** yang disimpan beku dalam bank sel agar sifatnya tidak bergeser. Dari satu vial dibuat bibit, diperbesar bertahap dari labu kecil ke tangki bibit, baru masuk fermentor produksi. Memasukkan sedikit sel langsung ke tangki besar membuat fase lambat sangat panjang dan memberi cemaran peluang menang.

```visual
{"id": "alat", "jenis": "skema", "judul": "Fermentor: ketuk bagiannya", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 100\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"melalui saringan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Udara steril</text></g><g data-tip=\"meratakan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pengaduk</text></g><g data-tip=\"suhu, pH, oksigen\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sensor</text></g></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga kendali"]}, {"judul": "Udara", "svg": "<svg viewBox=\"0 0 360 100\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"melalui saringan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Udara steril</text></g><g data-tip=\"meratakan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pengaduk</text></g><g data-tip=\"suhu, pH, oksigen\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sensor</text></g></svg>", "tab": "Udara", "nada": "good", "butir": ["Oksigen"]}, {"judul": "Aduk", "svg": "<svg viewBox=\"0 0 360 100\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"melalui saringan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Udara steril</text></g><g data-tip=\"meratakan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pengaduk</text></g><g data-tip=\"suhu, pH, oksigen\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sensor</text></g></svg>", "tab": "Aduk", "nada": "info", "butir": ["Merata"]}, {"judul": "Sensor", "svg": "<svg viewBox=\"0 0 360 100\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"melalui saringan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Udara steril</text></g><g data-tip=\"meratakan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pengaduk</text></g><g data-tip=\"suhu, pH, oksigen\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sensor</text></g></svg>", "tab": "Sensor", "nada": "warn", "butir": ["Pantau"]}]}
```

Media fermentasi menyediakan sumber karbon, nitrogen, mineral, dan faktor tumbuh. Seluruh media, tangki, pipa, dan udara disterilkan atau disaring lebih dulu. Udara adalah jalan masuk cemaran yang sering dilupakan.

```visual
{"id": "kontrol", "jenis": "banding", "judul": "Parameter yang dijaga", "baris": ["Mengapa", "Cara"], "panel": [{"judul": "Suhu", "nilai": ["enzim optimal", "jaket air"], "nada": "info"}, {"judul": "pH", "nilai": ["pertumbuhan", "asam basa"], "nada": "warn"}, {"judul": "Oksigen", "nilai": ["aerob", "aerasi, aduk"], "nada": "good"}, {"judul": "Busa", "nilai": ["luapan, cemaran", "antibusa"], "nada": "bad"}]}
```

```visual
{"id": "mode", "jenis": "banding", "judul": "Cara menjalankan fermentasi", "baris": ["Bahan", "Ciri"], "panel": [{"judul": "Batch", "nilai": ["sekali diisi", "sederhana, habis"], "nada": "info"}, {"judul": "Fed-batch", "nilai": ["ditambah bertahap", "hasil tinggi"], "nada": "good"}, {"judul": "Kontinu", "nilai": ["alir masuk keluar", "stabil, rawan cemar"], "nada": "warn"}]}
```

```visual
{"id": "fase", "jenis": "kurva", "judul": "Pertumbuhan dan hasil dalam fermentor", "kualitatif": true, "x": {"min": 0, "max": 100, "label": "Waktu (jam)"}, "y": {"min": 0, "max": 100, "label": "Kadar relatif"}, "seri": [{"nama": "Sel", "nada": "info", "titik": [[0, 5], [15, 20], [30, 65], [45, 85], [70, 85], [100, 75]]}, {"nama": "Metabolit sekunder", "nada": "good", "titik": [[0, 0], [30, 5], [45, 25], [70, 60], [100, 80]]}]}
```

Pada **batch**, semua bahan diisi di awal lalu proses dibiarkan sampai selesai. Pada **fed-batch**, bahan ditambahkan bertahap sehingga sel tidak kelaparan dan tidak pula kebanjiran gula yang menekan pembentukan produk. Pada **kontinu**, media mengalir masuk dan cairan keluar terus-menerus, hemat tempat tetapi cemaran atau mutasi punya waktu panjang untuk mengambil alih.

```visual
{"id": "prod", "jenis": "kalkulator", "judul": "Produktivitas fermentasi", "input": [{"k": "p", "l": "Produk akhir", "v": 40, "u": "g/L"}, {"k": "t", "l": "Lama", "v": 160, "u": "jam"}], "langkah": [], "hasil": {"l": "Produktivitas", "f": "p/t", "u": "g/L/jam", "catatan": "Berapa banyak dibuat tiap jam."}, "contoh": [{"nama": "lebih singkat", "nilai": {"t": 100}}]}
```

Oksigen larut sangat sedikit dalam air, sehingga pada kuman aerob sering menjadi pembatas. Pengadukan dan gelembung udara halus memperluas permukaan pertukaran. Panas yang dihasilkan jutaan sel harus terus dibuang, sebab tangki besar tidak mudah mendingin sendiri.

Menaikkan skala bukan sekadar memperbesar tangki. Perbandingan luas permukaan terhadap volume turun, sehingga panas lebih sulit dibuang. Pencampuran tidak lagi serentak, sehingga di satu sudut oksigen atau gula bisa habis sementara di sudut lain berlebih. Karena itu proses yang berhasil di labu kecil diuji lagi di skala antara sebelum dipakai di tangki produksi.

Sensor dibaca terus-menerus dan data dicatat. Perubahan pola, misalnya kebutuhan oksigen yang tiba-tiba melonjak, sering merupakan tanda pertama adanya masalah, jauh sebelum hasil akhir diukur. Operator yang memahami pola normal dapat bertindak cepat.

Limbah fermentasi berisi sel hidup, sisa media, dan sisa antibiotik. Semuanya diinaktivasi sebelum dibuang agar tidak mencemari lingkungan dan tidak mendorong kuman kebal di saluran air.

Vitamin, asam amino, asam organik, dan enzim industri juga dibuat dengan cara serupa. Yang membedakan adalah organisme, media, dan cara panennya. Prinsip kendali suhu, pH, oksigen, dan kebersihan tetap sama, sehingga orang yang memahami satu proses dapat belajar proses lain dengan cepat.

Pengambilan contoh selama fermentasi dilakukan lewat katup khusus yang disterilkan dengan uap sebelum dan sesudahnya. Contoh diperiksa untuk massa sel, kadar gula, kadar produk, dan adanya kuman asing di bawah mikroskop maupun biakan. Keputusan menambah umpan atau menghentikan proses didasarkan pada data tersebut.

## Produksi antibiotik

```visual
{"id": "antib", "jenis": "pasangan", "judul": "Sumber antibiotik", "pasangan": [{"a": "Penicillium", "b": "penisilin"}, {"a": "Acremonium", "b": "sefalosporin"}, {"a": "Streptomyces griseus", "b": "streptomisin"}, {"a": "Saccharopolyspora", "b": "eritromisin"}, {"a": "Amycolatopsis", "b": "vankomisin"}, {"a": "Micromonospora", "b": "gentamisin"}]}
```

Banyak antibiotik adalah **metabolit sekunder**: senyawa yang tidak diperlukan untuk tumbuh, dibuat ketika pertumbuhan melambat dan sumber makanan tertentu menipis. Karena itu produksi dirancang dua tahap, mula-mula memacu pertumbuhan sel, kemudian mengatur pemberian gula agar sel beralih ke pembentukan produk.

Galur yang ditemukan di alam biasanya menghasilkan sedikit. Seleksi berulang dan perlakuan pemicu perubahan sifat, disertai uji kestabilan, menaikkan hasil berlipat-lipat selama bertahun-tahun.

```visual
{"id": "strain", "jenis": "alur", "judul": "Perbaikan galur produksi", "langkah": [{"t": "Isolat alam", "d": "hasil rendah", "nada": "info"}, {"t": "Seleksi dan mutasi", "d": "cari unggul", "nada": "warn"}, {"t": "Uji kestabilan", "d": "sifat menetap", "nada": "info"}, {"t": "Bank sel", "d": "disimpan beku", "nada": "good"}]}
```

```visual
{"id": "hilir", "jenis": "tahap", "judul": "Pemurnian hasil", "tahap": [{"label": "1", "judul": "Pisahkan sel", "nada": "info", "butir": ["saring, sentrifus"]}, {"label": "2", "judul": "Ekstraksi", "nada": "info", "butir": ["pelarut atau adsorpsi"]}, {"label": "3", "judul": "Pemurnian", "nada": "good", "butir": ["kromatografi, kristal"]}, {"label": "4", "judul": "Pengeringan", "nada": "warn", "butir": ["serbuk murni"]}]}
```

**Proses hilir** memisahkan sel dari cairan, mengekstraksi zat aktif, memurnikannya, dan mengeringkannya. Penisilin yang bersifat asam dapat dipindahkan ke pelarut organik pada pH rendah dan dikembalikan ke air pada pH netral. Karena zatnya tidak stabil, tahap ini dikerjakan dingin dan cepat.

```visual
{"id": "hasil", "jenis": "kalkulator", "judul": "Hasil volumetrik", "input": [{"k": "c", "l": "Kadar produk", "v": 5, "u": "g/L"}, {"k": "v", "l": "Volume", "v": 1000, "u": "L"}, {"k": "r", "l": "Perolehan hilir", "v": 70, "u": "%"}], "langkah": [], "hasil": {"l": "Produk jadi", "f": "c*v*r/100", "u": "g", "catatan": "Sebagian hilang saat pemurnian."}, "contoh": [{"nama": "perolehan lebih baik", "nilai": {"r": 85}}]}
```

**Semisintesis** memakai inti alami, misalnya asam 6-aminopenisilanat, lalu mengganti rantai samping secara kimia untuk memperoleh obat dengan spektrum, ketahanan asam, atau ketahanan enzim yang lebih baik.

> [!klinis] Sisa antibiotik dan alergi
> Area produksi golongan beta-laktam dipisahkan karena jejaknya dapat memicu alergi berat pada orang lain.

Ketersediaan zat prekursor juga menentukan jenis produk yang terbentuk. Pada produksi penisilin, penambahan senyawa tertentu mengarahkan rantai samping yang dipasang sel, sehingga diperoleh penisilin G alih-alih campuran banyak jenis. Kadar zat ini dijaga karena terlalu banyak bersifat racun bagi kapang.

Antibiotik tidak selalu dibuat dengan fermentasi. Sebagian, misalnya golongan kuinolon, sepenuhnya hasil sintesis kimia. Sebagian lain diawali fermentasi lalu diubah secara kimia. Pilihan jalur ditentukan oleh kerumitan molekul, hasil, biaya, dan kemurnian yang dapat dicapai.

Perbaikan galur menghasilkan kapang atau bakteri yang sangat produktif tetapi sering rapuh. Sifat unggul dapat hilang setelah banyak pindah tanam, sehingga kerja selalu dimulai dari bank sel yang sama dan jumlah generasi dibatasi.

Resistensi mikroba terhadap antibiotik juga menjadi urusan industri. Air limbah yang mengandung sisa antibiotik memberi tekanan seleksi pada bakteri lingkungan. Karena itu pengolahan limbah dan batas buangan adalah bagian dari tanggung jawab produsen, bukan sekadar urusan kebersihan pabrik.

## Produk rekombinan

Beberapa protein obat dibuat oleh sel yang diberi informasi untuk menyusunnya. Secara garis besar, gen yang mengkode protein dimasukkan ke sel inang, sel inang itu diperbanyak, protein yang dihasilkan dipanen, lalu dimurnikan dengan sangat ketat. Keuntungannya, pasokan tidak bergantung pada jaringan hewan atau manusia dan bentuk proteinnya seragam.

```visual
{"id": "rekom", "jenis": "banding", "judul": "Sel inang produksi protein", "baris": ["Kelebihan", "Keterbatasan"], "panel": [{"judul": "E. coli", "nilai": ["cepat, murah", "tak ada glikosilasi"], "nada": "info"}, {"judul": "Ragi", "nilai": ["mudah, aman", "gula berbeda"], "nada": "warn"}, {"judul": "Sel mamalia", "nilai": ["bentuk mirip manusia", "lambat, mahal"], "nada": "good"}]}
```

```visual
{"id": "obat", "jenis": "pasangan", "judul": "Contoh produk hayati", "pasangan": [{"a": "Insulin", "b": "diabetes"}, {"a": "Hormon pertumbuhan", "b": "defisiensi"}, {"a": "Eritropoietin", "b": "anemia"}, {"a": "Antibodi monoklonal", "b": "kanker, autoimun"}, {"a": "Vaksin hepatitis B", "b": "pencegahan"}]}
```

Pemilihan inang bergantung pada kebutuhan protein. **Glikosilasi**, penambahan gula pada protein, memengaruhi lama kerja dan pengenalan oleh tubuh. Bakteri tidak melakukannya, sehingga protein yang sangat bergantung pada gula dibuat pada sel mamalia yang lebih lambat dan mahal.

```visual
{"id": "mutu", "jenis": "banding", "judul": "Cemaran khas produk hayati", "baris": ["Asal", "Dikendalikan"], "panel": [{"judul": "Endotoksin", "nilai": ["bakteri Gram negatif", "pemurnian, uji LAL"], "nada": "bad"}, {"judul": "DNA sisa", "nilai": ["sel inang", "batas ketat"], "nada": "warn"}, {"judul": "Protein inang", "nilai": ["sel inang", "kromatografi"], "nada": "warn"}, {"judul": "Virus", "nilai": ["sel mamalia", "inaktivasi, saring"], "nada": "bad"}]}
```

Produk hayati rapuh. Panas, kocokan keras, dan pembekuan yang salah dapat mengubah lipatan protein sehingga tidak aktif atau memicu antibodi pasien. Sebagian besar disimpan dalam lemari pendingin, tidak boleh beku, dan disertai rantai dingin yang tercatat.

Protein dibuat sel dalam dua bentuk yang berbeda nasibnya. Sebagian dikeluarkan ke cairan sehingga lebih mudah dipanen. Sebagian menumpuk di dalam sel sebagai gumpalan yang harus dilarutkan lalu dilipat ulang agar aktif. Lipatan yang keliru membuat protein tidak bekerja walaupun susunan asam aminonya benar.

Pemurnian memakai beberapa tahap kromatografi yang memisahkan menurut muatan, ukuran, atau daya ikat khusus. Setiap tahap mengurangi cemaran tetapi juga mengurangi hasil, sehingga urutan dirancang cermat. Pengujian akhir memeriksa identitas, kemurnian, aktivitas hayati, dan sisa cemaran.

Setelah paten obat hayati berakhir, produsen lain dapat membuat produk yang mirip, disebut biosimilar. Karena sel hidup tidak pernah menghasilkan salinan yang persis sama, kemiripan harus dibuktikan dengan data mutu, nonklinik, dan klinik, bukan sekadar kesamaan rumus seperti pada obat generik kecil.

Di apotek, produk hayati diterima dengan memeriksa suhu pengiriman, disimpan di lemari pendingin yang dipantau, dan diserahkan kepada pasien dengan petunjuk penyimpanan yang jelas. Pasien yang membawa insulin dalam perjalanan diajari menjaganya dari panas langsung dan dari membeku. Cairan yang keruh padahal seharusnya jernih, atau menggumpal, tidak dipakai.

## Pengawet

```visual
{"id": "pengawet", "jenis": "banding", "judul": "Pengawet yang lazim", "baris": ["Untuk", "Catatan"], "panel": [{"judul": "Paraben", "nilai": ["sirup, krim", "aktif pH asam-netral"], "nada": "info"}, {"judul": "Benzalkonium", "nilai": ["tetes mata", "iritatif kronik"], "nada": "warn"}, {"judul": "Benzoat", "nilai": ["sirup asam", "lemah di pH netral"], "nada": "info"}, {"judul": "Fenol, kresol", "nilai": ["vaksin, insulin", "toksik pada kadar tinggi"], "nada": "bad"}]}
```

**Pengawet** mencegah mikroba berkembang pada sediaan berair dosis ganda selama dipakai. Ia bukan pengganti kebersihan produksi, dan tidak dimaksudkan menyelamatkan bahan yang sudah sangat kotor.

```visual
{"id": "pgr", "jenis": "zona", "judul": "Kapan perlu pengawet", "zona": [{"t": "Wajib", "sub": "dosis ganda berair", "nada": "good", "butir": ["botol, pot"]}, {"t": "Tidak perlu", "sub": "sekali pakai steril", "nada": "info", "butir": ["ampul, unit dose"]}, {"t": "Hati-hati", "sub": "bayi, mata sensitif", "nada": "bad", "butir": ["pilih tanpa pengawet"]}]}
```

Daya pengawet dipengaruhi pH, kadar minyak, surfaktan, dan bahan lain yang mengikatnya. Asam benzoat bekerja terutama dalam bentuk tak terion di suasana asam. Sebagian pengawet terserap ke plastik atau karet sehingga kadar bebas turun. Karena itu kesesuaian harus dibuktikan pada sediaan lengkap, bukan pada larutan pengawet saja.

```visual
{"id": "tantang", "jenis": "alur", "judul": "Uji tantang pengawet", "langkah": [{"t": "Tambahkan kuman", "d": "jumlah tinggi", "nada": "info"}, {"t": "Simpan pada suhu kamar", "d": "", "nada": "info"}, {"t": "Hitung berkala", "d": "hari ke-7, 14, 28", "nada": "warn"}, {"t": "Nilai penurunan", "d": "memenuhi kriteria?", "nada": "good"}]}
```

**Uji tantang pengawet** menambahkan kuman dalam jumlah besar ke sediaan lalu memantau penurunannya pada waktu tertentu. Kriteria lulus bergantung pada jenis sediaan, paling ketat untuk parenteral dan mata.

> [!warning] Lebih banyak tidak selalu lebih baik
> Kadar pengawet yang berlebihan dapat melukai mata, kulit, atau bayi. Dipakai kadar terendah yang terbukti cukup.

Tanda sediaan yang kalah oleh mikroba dapat berupa bau asam, gas yang mengembungkan botol, lapisan lendir, perubahan warna, atau emulsi yang pecah. Namun banyak sediaan tercemar tampak normal, sehingga tampilan bersih bukan jaminan. Pasien diminta membuang tetes mata sesudah batas waktu pemakaian yang ditetapkan walaupun cairannya masih jernih.

Pengawet juga dapat menurun selama pemakaian. Setiap kali botol dibuka, sebagian kuman masuk dan sebagian pengawet terpakai. Wadah yang dirancang agar isi tidak tersentuh, misalnya pompa tanpa udara atau unit dosis tunggal, memberi pilihan bagi pasien yang tidak tahan pengawet.

Kuman yang berulang kali terpapar kadar rendah dapat menyesuaikan diri, sebagian membentuk lapisan pelindung di permukaan alat. Itulah sebabnya pembersihan alat dan pengawet adalah dua hal yang saling melengkapi, bukan saling menggantikan.

Memilih pengawet adalah menimbang tiga hal sekaligus: mampu melawan bakteri dan jamur, aman bagi pasien pada kadar yang dipakai, dan cocok dengan sediaan. Tidak ada pengawet yang unggul pada ketiganya untuk semua keperluan, sehingga kadang dipakai gabungan untuk memperluas jangkauan sambil menurunkan kadar masing-masing. Kombinasi pun harus diuji, sebab sebagian bahan saling melemahkan.

## Kontaminasi dan cara produksi

```visual
{"id": "sumber", "jenis": "pasangan", "judul": "Sumber cemaran dan pencegahan", "pasangan": [{"a": "Orang", "b": "pakaian, cuci tangan"}, {"a": "Air", "b": "sistem bersirkulasi"}, {"a": "Udara", "b": "HEPA, tekanan"}, {"a": "Bahan baku", "b": "uji dan karantina"}, {"a": "Alat", "b": "bersihkan, keringkan"}]}
```

Kontaminasi berasal dari orang, air, udara, bahan baku, wadah, dan alat. Setiap sumber memiliki penangkal tersendiri. **CPOB**, cara pembuatan obat yang baik, mengatur bangunan, alur orang dan barang, pakaian, pembersihan, pemantauan, dokumentasi, serta pelatihan.

```visual
{"id": "kelas", "jenis": "banding", "judul": "Kelas ruang bersih", "baris": ["Dipakai", "Partikel"], "panel": [{"judul": "A", "nilai": ["titik kritis aseptik", "paling bersih"], "nada": "good"}, {"judul": "B", "nilai": ["latar kelas A", "sangat bersih"], "nada": "good"}, {"judul": "C", "nilai": ["penyiapan", "sedang"], "nada": "info"}, {"judul": "D", "nilai": ["awal proses", "dasar"], "nada": "warn"}]}
```

Ruang bersih diatur dengan kelas, tekanan udara bertingkat, dan jumlah pergantian udara. Udara mengalir dari area terbersih ke area yang kurang bersih agar kotoran tidak terbawa masuk. Data pemantauan dibandingkan dengan batas siaga dan batas tindakan.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Menyikapi bets keruh", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Sediaan cair berubah keruh?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "s"}]}, "s": {"hasil": "Pantau stabilitas", "alasan": "Keruh tak ada.", "nada": "good"}, "b": {"tanya": "Sudah dipastikan penyebabnya?", "opsi": [{"t": "Belum", "ke": "c"}, {"t": "Kristal/kimia", "ke": "k"}]}, "k": {"hasil": "Selidiki fisika-kimia", "alasan": "Bukan kuman, tetap dinilai.", "nada": "info"}, "c": {"hasil": "Karantina bets, uji mikroba", "alasan": "Telusuri air, alat, pengawet.", "nada": "bad"}}}
```

Dokumentasi adalah ingatan pabrik. Apa yang tidak ditulis dianggap tidak dikerjakan. Penyimpangan dicatat, diselidiki akar masalahnya, dan diperbaiki agar tidak terulang, bukan sekadar dibereskan gejalanya.

Ruang dirancang dengan alur satu arah: bahan masuk dari satu sisi, produk keluar dari sisi lain, dan barang bersih tidak berpapasan dengan barang kotor. Orang masuk melalui ruang ganti bertahap. Jumlah orang dibatasi, gerak dibuat tenang, dan berbicara di dekat produk terbuka dihindari.

Validasi membuktikan bahwa pembersihan benar-benar menghilangkan sisa produk sebelumnya, terutama obat poten dan antibiotik. Alat yang tidak kering menjadi tempat bakteri air berkembang biak, sehingga pengeringan bagian dari prosedur.

Pelatihan diulang berkala. Banyak kegagalan berasal dari kebiasaan kecil yang dianggap sepele, seperti menyentuh wajah, menunda pencatatan, atau membuka pintu dua ruang sekaligus.

Audit internal dan inspeksi dari badan pengawas memeriksa apakah praktik sesuai dengan yang tertulis. Temuan ditindaklanjuti dengan rencana perbaikan bertenggat. Budaya yang membolehkan petugas melaporkan kesalahan sendiri tanpa takut justru membuat masalah ditemukan lebih awal.

## Penerapan: kembali ke fermentor yang asam

Penurunan pH tajam, oksigen habis cepat, dan bau asam mengarah ke bakteri liar yang tumbuh jauh lebih cepat daripada kapang. Ia memakan gula, menghasilkan asam, menghabiskan oksigen, dan sebagian menghasilkan enzim yang merusak penisilin.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: fermentor berbau asam", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Fermentor penisilin: pH turun tajam, oksigen habis lebih cepat, hasil anjlok. Apa dugaan?", "opsi": [{"t": "Cemaran bakteri", "ke": "b"}, {"t": "Sukses luar biasa", "ke": "x1"}, {"t": "Pompa terlalu lambat saja", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Hasil turun, bukan naik.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Perlu bukti; pola mengarah ke cemaran.", "nada": "bad"}, "b": {"tanya": "Tindakan?", "opsi": [{"t": "Ambil contoh, periksa, hentikan bila terbukti, telusuri", "ke": "c"}, {"t": "Tambah gula saja", "ke": "x3"}]}, "x3": {"hasil": "Keliru", "alasan": "Cemaran ikut makan gula.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Buang aman, bersihkan, sterilkan, cari titik masuk.", "nada": "good"}}}
```

Menambah gula memberi makan penyusup. Yang perlu dilakukan adalah mengambil contoh untuk pemeriksaan mikroskop dan biakan, menghentikan bila terbukti, mengamankan limbah, membersihkan dan mensterilkan ulang, lalu menelusuri jalan masuk: saringan udara, segel pengaduk, katup, atau cara pengambilan contoh.

Sesudah proses ulang, beberapa bets pertama dipantau lebih ketat. Bila penyebabnya saringan udara, jadwal penggantian dan uji keutuhannya diperbaiki. Bila penyebabnya cara pengambilan contoh, rancangan katup contoh diubah agar dapat disterilkan sebelum dan sesudah dipakai. Kesimpulan penyelidikan dibagikan kepada tim agar pelajaran tidak hilang bersama pergantian petugas.

Pelajaran dari tangki yang asam itu berlaku juga di skala kecil: gejala yang tampak seperti kekurangan sesuatu bisa jadi justru tanda ada yang berlebih, yaitu penghuni tambahan yang tidak diharapkan. Sebelum menambah bahan, pastikan dulu siapa saja yang ada di dalam bejana.

## Sudut Dokter

Dokter menyadari bahwa produk hayati tidak selalu dapat saling diganti begitu saja, mencatat nama dagang dan nomor bets pada pemberian produk hayati, dan melaporkan reaksi yang tak diharapkan agar dapat ditelusuri ke bets tertentu.

Bagi pasien, keterlacakan ini tampak sepele tetapi sangat berguna ketika ada penarikan produk: hanya mereka yang memakai bets bermasalah yang perlu dihubungi.

## Sudut Apoteker

Apoteker menjaga bank sel dan bahan baku tetap tertelusur, menyetujui atau menolak bets berdasarkan data, menjaga rantai dingin produk hayati, serta memastikan pengawet dan uji tantang sesuai sediaan.

## Pola kasus high-yield {highyield}

- Antibiotik adalah metabolit sekunder.
- Fed-batch mencegah penekanan oleh gula.
- Bakteri tak melakukan glikosilasi.
- Sel mamalia untuk protein kompleks.
- Pengawet wajib pada dosis ganda berair.
- Uji tantang menilai efektivitas pengawet.

## Flashcard {kartu}

- [fermentasi] Apa tempat menyimpan biakan asal? :: Bank sel beku
- [fermentasi] Apa nama bejana fermentasi industri? :: Fermentor (bioreaktor)
- [fermentasi] Apa mode bahan ditambah bertahap? :: Fed-batch (umpan bertahap)
- [fermentasi] Apa mode aliran masuk keluar? :: Fermentasi kontinu
- [fermentasi] Apa gas yang sering membatasi aerob? :: Oksigen terlarut rendah
- [fermentasi] Apa bahan pencegah luapan busa? :: Zat antibusa
- [fermentasi] Apa urutan setelah biakan induk? :: Bibit lalu fermentor
- [fermentasi] Apa jalan masuk cemaran pada aerasi? :: Udara tanpa saringan
- [produksi antibiotik] Apa jenis metabolit antibiotik umumnya? :: Metabolit sekunder
- [produksi antibiotik] Apa kapang penghasil penisilin industri? :: Penicillium chrysogenum
- [produksi antibiotik] Apa genus penghasil streptomisin tersebut? :: Streptomyces (aktinomisetes)
- [produksi antibiotik] Apa jamur penghasil sefalosporin tersebut? :: Acremonium chrysogenum
- [produksi antibiotik] Apa inti untuk penisilin semisintetik? :: 6-APA (asam penisilanat)
- [produksi antibiotik] Apa proses memisahkan dan memurnikan? :: Proses hilir
- [produksi antibiotik] Apa cara menaikkan hasil galur? :: Seleksi dan mutasi
- [produksi antibiotik] Apa alasan area beta-laktam dipisah? :: Cegah alergi silang
- [produk rekombinan] Apa inang cepat tanpa glikosilasi? :: Escherichia coli
- [produk rekombinan] Apa inang untuk protein kompleks? :: Sel mamalia (CHO)
- [produk rekombinan] Apa proses penambahan gula protein? :: Glikosilasi (modifikasi)
- [produk rekombinan] Apa obat rekombinan untuk diabetes? :: Insulin manusia
- [produk rekombinan] Apa obat rekombinan untuk anemia? :: Eritropoietin (EPO)
- [produk rekombinan] Apa cemaran dinding bakteri Gram negatif? :: Endotoksin (LPS)
- [produk rekombinan] Apa risiko sel mamalia yang ditapis? :: Cemaran virus
- [produk rekombinan] Apa syarat simpan produk protein? :: Dingin, jangan beku
- [pengawet] Apa sediaan yang memerlukan pengawet? :: Berair dosis ganda
- [pengawet] Apa pengawet umum tetes mata? :: Benzalkonium klorida
- [pengawet] Apa pengawet sirup golongan ester? :: Metil dan propil paraben
- [pengawet] Apa pH bentuk aktif benzoat? :: Suasana asam
- [pengawet] Apa uji efektivitas daya pengawet? :: Uji tantang mikroba
- [pengawet] Apa sebab kadar bebas pengawet turun? :: Diserap plastik, terikat bahan
- [pengawet] Apa sediaan yang tak perlu pengawet? :: Sekali pakai steril
- [pengawet] Apa pertimbangan pada bayi baru lahir? :: Hindari pengawet berisiko
- [kontaminasi dan cara produksi] Apa singkatan cara produksi baik? :: CPOB (GMP)
- [kontaminasi dan cara produksi] Apa filter udara ruang bersih? :: Filter HEPA
- [kontaminasi dan cara produksi] Apa sumber cemaran paling besar? :: Manusia (personel)
- [kontaminasi dan cara produksi] Apa kelas titik kritis aseptik? :: Kelas A (terbersih)
- [kontaminasi dan cara produksi] Apa arah aliran udara bersih? :: Dari bersih ke kotor
- [kontaminasi dan cara produksi] Apa batas sebelum batas tindakan? :: Batas siaga (alert)
- [kontaminasi dan cara produksi] Apa prinsip pencatatan di pabrik? :: Tak tercatat tak dikerjakan
- [kontaminasi dan cara produksi] Apa telusur penyebab penyimpangan tersebut? :: Analisis akar masalah
