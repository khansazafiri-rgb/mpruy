<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Membedakan jenis biaya dan sudut pandang analisis.
- Menjelaskan kapan minimisasi biaya sah dipakai.
- Menghitung rasio efektivitas biaya rata-rata dan tambahan.
- Memahami utilitas biaya dan QALY secara dasar.
- Menghitung manfaat bersih pada analisis manfaat biaya.

## Kasus pembuka

Komite farmasi diminta memilih antara obat lama yang murah dan obat baru yang lebih mahal tetapi menyembuhkan lebih banyak pasien. Seorang anggota berkata obat baru jelas lebih baik, yang lain berkata terlalu mahal.

Data apa yang diperlukan agar perdebatan ini bisa diselesaikan?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Evaluasi ekonomi", "d": "biaya dan hasil", "anak": [{"t": "Biaya", "d": "jenis", "anak": [{"t": "Langsung"}]}, {"t": "AMB", "d": "hasil sama", "anak": [{"t": "CMA"}]}, {"t": "AEB", "d": "unit alam", "anak": [{"t": "CEA"}]}, {"t": "AUB", "d": "QALY", "anak": [{"t": "CUA"}]}, {"t": "ABM", "d": "rupiah", "anak": [{"t": "CBA"}]}]}}
```

Sumber daya kesehatan selalu terbatas. Uang yang dipakai untuk satu obat tidak bisa dipakai lagi untuk hal lain, dan nilai yang hilang itu disebut **biaya peluang**. Evaluasi ekonomi membandingkan biaya dengan hasil dari dua pilihan atau lebih agar keputusan dapat dipertanggungjawabkan.

```visual
{"id": "alur_s", "jenis": "skema", "judul": "Rangka evaluasi: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sudut pandang\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tentukan</text></g><g data-tip=\"biaya dan hasil\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kumpulkan</text></g><g data-tip=\"tambahan\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Bandingkan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga tahap"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sudut pandang\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tentukan</text></g><g data-tip=\"biaya dan hasil\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kumpulkan</text></g><g data-tip=\"tambahan\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Bandingkan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Perspektif"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sudut pandang\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tentukan</text></g><g data-tip=\"biaya dan hasil\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kumpulkan</text></g><g data-tip=\"tambahan\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Bandingkan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Data"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sudut pandang\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tentukan</text></g><g data-tip=\"biaya dan hasil\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kumpulkan</text></g><g data-tip=\"tambahan\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Bandingkan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Banding"]}]}
```

Evaluasi tidak menjawab apakah sesuatu murah, melainkan apakah tambahan hasilnya sepadan dengan tambahan biayanya. Karena itu selalu ada pembanding.

Cara belajar bab ini ialah memisahkan dua pertanyaan. Pertama, berapa yang dikeluarkan? Kedua, apa yang didapat? Jenis analisis pada dasarnya hanya berbeda dalam cara menjawab pertanyaan kedua. Begitu itu dipahami, nama-nama yang tampak rumit menjadi mudah dibedakan.

Bayangkan membeli dua jenis alas kaki. Yang satu lebih murah tetapi cepat rusak, yang lain lebih mahal tetapi tahan lama. Harga di rak tidak menjawab mana yang lebih hemat; yang menjawab adalah biaya per bulan pemakaian. Evaluasi obat melakukan hal serupa dengan hasil kesehatan.

Perlu diingat pula bahwa evaluasi ekonomi bukan alat untuk menolak obat mahal. Ia alat untuk melihat dengan jujur apa yang diperoleh dari pengeluaran, sehingga uang yang terbatas memberi manfaat sebanyak mungkin.

Seorang apoteker tidak perlu menjadi ekonom untuk memakai bab ini. Yang diperlukan ialah kebiasaan bertanya: biaya siapa yang dihitung, terhadap pilihan apa dibandingkan, selama berapa lama, dan seberapa yakin angkanya. Empat pertanyaan itu menyaring sebagian besar klaim yang terdengar meyakinkan tetapi rapuh.

Ada satu kesalahpahaman yang sering muncul, yaitu mengira "efektif biaya" berarti "hemat". Suatu pilihan bisa menambah pengeluaran dan tetap dinilai layak karena hasil tambahannya besar. Sebaliknya, pilihan yang menghemat uang bisa tidak layak bila hasilnya jauh lebih buruk. Kata yang tepat adalah sepadan, bukan murah.

Keputusan di dunia nyata juga memuat hal di luar angka, seperti keadilan bagi kelompok yang rentan, keparahan penyakit, dan tersedianya alternatif. Evaluasi ekonomi memberi bahan pertimbangan, sementara keputusan tetap tanggung jawab orang yang memutuskan.

Lima bagian berikut dimulai dari dasar biaya, lalu bergerak dari analisis yang paling sederhana menuju yang paling luas cakupannya. Setiap bagian menambah satu cara mengukur hasil, sedangkan cara menghitung biayanya pada dasarnya tetap.

Selama membaca, coba terapkan tiap istilah pada satu contoh yang sama, misalnya pengobatan tekanan darah selama setahun, agar perbedaan antarjenis biaya dan hasil terasa nyata dan tidak sekadar hafalan.

Dengan begitu, ketika nanti membaca laporan evaluasi, Anda dapat memeriksa apakah setiap angka punya asal yang jelas dan apakah kesimpulannya benar-benar mengikuti dari angka tersebut.

## Jenis biaya

```visual
{"id": "perspektif", "jenis": "banding", "judul": "Sudut pandang", "baris": ["Biaya yang dihitung"], "panel": [{"judul": "Pasien", "nilai": ["bayar sendiri dan waktu"], "nada": "info"}, {"judul": "Penjamin", "nilai": ["klaim yang dibayar"], "nada": "warn"}, {"judul": "Masyarakat", "nilai": ["seluruh biaya termasuk produktivitas"], "nada": "good"}]}
```

**Perspektif** atau sudut pandang menentukan biaya mana yang dihitung. Penjamin peduli pada klaim yang dibayar, pasien pada pengeluaran sendiri dan waktu, masyarakat pada semua biaya termasuk produktivitas yang hilang.

```visual
{"id": "jenis_biaya", "jenis": "pasangan", "judul": "Jenis biaya", "pasangan": [{"a": "Langsung medis", "b": "obat, lab, rawat"}, {"a": "Langsung nonmedis", "b": "transport, makan"}, {"a": "Tidak langsung", "b": "produktivitas hilang"}, {"a": "Tak teraba", "b": "nyeri, cemas"}, {"a": "Tambahan", "b": "selisih antarpilihan"}]}
```

Biaya langsung medis mencakup obat, pemeriksaan, rawat, dan tenaga. Biaya langsung nonmedis mencakup transportasi dan pendamping. Biaya tidak langsung berasal dari hilangnya kemampuan bekerja. Biaya tak teraba seperti nyeri sulit dihargai dalam uang.

```visual
{"id": "tetap", "jenis": "banding", "judul": "Biaya tetap dan variabel", "baris": ["Contoh"], "panel": [{"judul": "Tetap", "nilai": ["sewa, gaji tetap"], "nada": "info"}, {"judul": "Variabel", "nilai": ["obat, spuit per pasien"], "nada": "warn"}, {"judul": "Semivariabel", "nilai": ["naik bertingkat"], "nada": "good"}]}
```

```visual
{"id": "biaya_s", "jenis": "skema", "judul": "Menghitung biaya: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sumber daya\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Identifikasi</text></g><g data-tip=\"jumlahnya\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ukur</text></g><g data-tip=\"harganya\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Nilai</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga langkah"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sumber daya\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Identifikasi</text></g><g data-tip=\"jumlahnya\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ukur</text></g><g data-tip=\"harganya\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Nilai</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Kenali"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sumber daya\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Identifikasi</text></g><g data-tip=\"jumlahnya\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ukur</text></g><g data-tip=\"harganya\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Nilai</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Hitung"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sumber daya\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Identifikasi</text></g><g data-tip=\"jumlahnya\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ukur</text></g><g data-tip=\"harganya\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Nilai</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Hargai"]}]}
```

Biaya dihitung dengan mengenali sumber daya, mengukur jumlahnya, lalu memberi harga. Harga obat saja jarang cukup, karena obat murah yang butuh pemantauan ketat bisa berakhir mahal.

```visual
{"id": "kalk_total", "jenis": "kalkulator", "judul": "Biaya langsung", "input": [{"k": "o", "l": "Obat", "v": 200000, "u": "Rp"}, {"k": "l", "l": "Lab", "v": 100000, "u": "Rp"}, {"k": "r", "l": "Rawat", "v": 500000, "u": "Rp"}], "langkah": [], "hasil": {"l": "Total", "f": "o+l+r", "u": "Rp", "catatan": "Dijumlah."}, "contoh": [{"nama": "lain", "nilai": {"o": 150000, "l": 50000, "r": 300000}}]}
```

Waktu pengamatan juga memengaruhi biaya. Obat pencegah penyakit jantung tampak mahal dalam satu tahun tetapi mungkin menghemat rawat inap sesudah bertahun-tahun. Rentang waktu yang dipilih disebut horizon, dan harus cukup panjang untuk menangkap akibat penting.

Biaya yang terjadi di masa depan biasanya disesuaikan karena uang yang diterima nanti bernilai lebih kecil daripada uang yang sama sekarang. Penyesuaian itu disebut diskonto dan dibahas lebih rinci pada bab berikutnya.

Dalam praktik, sumber data biaya dapat berupa tagihan rumah sakit, tarif penjamin, harga beli apotek, atau wawancara pasien. Tagihan mencerminkan apa yang diminta, belum tentu biaya sebenarnya, sehingga asal data perlu disebut.

Biaya bersama seperti listrik ruangan dapat dibagi menurut aturan tertentu. Bila sama besar di kedua pilihan, biaya itu boleh diabaikan karena tidak mengubah selisih.

```visual
{"id": "horizon", "jenis": "banding", "judul": "Horizon waktu", "baris": ["Terlihat"], "panel": [{"judul": "Pendek", "nilai": ["biaya awal, manfaat belum"], "nada": "warn"}, {"judul": "Panjang", "nilai": ["komplikasi yang dicegah"], "nada": "good"}, {"judul": "Seumur hidup", "nilai": ["untuk penyakit kronik"], "nada": "info"}]}
```

Dalam menghitung, pastikan tidak ada biaya yang dihitung dua kali, misalnya memasukkan harga obat sekaligus tagihan rawat yang sudah mencakup obat tersebut. Sebaliknya, pastikan biaya akibat efek samping tidak terlupa.

Perspektif harus dinyatakan sejak awal, bukan setelah hasil keluar. Memilih sudut pandang sesudah melihat angka membuka peluang memilih yang paling menguntungkan pendapat sendiri.

Biaya rata-rata per pasien juga dapat berubah bila jumlah pasien sangat sedikit, karena biaya tetap terbagi pada sedikit orang. Itu sebabnya hasil di rumah sakit kecil tidak selalu sama dengan di rumah sakit besar.

Catat pula satuan mata uang dan tahun harga. Biaya dari tahun berbeda perlu disesuaikan dengan inflasi sebelum dibandingkan, karena tiga juta rupiah lima tahun lalu tidak sama nilainya dengan tiga juta rupiah hari ini.

Waktu pasien dan pendamping juga sumber daya. Perjalanan panjang ke rumah sakit untuk infus harian dapat membuat pilihan yang murah di apotek menjadi mahal bagi keluarga, dan hal itu terlihat hanya bila sudut pandangnya mencakup mereka.

Bila ragu apakah suatu biaya relevan, tanyakan apakah besarnya berbeda antara pilihan yang dibandingkan. Bila berbeda, ia masuk hitungan.

## Minimisasi biaya

**Analisis minimisasi biaya** dipakai bila hasil pilihan terbukti setara. Maka yang dibandingkan cukup biayanya. Kuncinya ada pada kata terbukti: kesetaraan harus didukung bukti, bukan diasumsikan.

Contoh yang lazim ialah membandingkan dua sediaan zat sama dengan khasiat setara, atau pemberian di rumah dan di rumah sakit bila hasil klinis serupa.

Biaya tetap dihitung lengkap, bukan hanya harga obat. Sediaan suntik mungkin membutuhkan alat, tenaga, dan waktu yang tidak dibutuhkan tablet.

Misalnya dua antibiotik memberi angka sembuh yang sama dari uji yang baik. Antibiotik pertama lebih murah per dosis tetapi diberikan empat kali sehari lewat suntikan, yang kedua lebih mahal per dosis tetapi sekali sehari. Setelah dihitung alat suntik dan waktu perawat, yang kedua bisa saja lebih hemat.

Bila bukti menunjukkan satu pilihan memberi efek samping lebih sering, hasil tidak lagi setara. Pada saat itu minimisasi biaya tidak tepat, karena perbedaan keamanan juga merupakan hasil.

Jangan memakai tidak adanya perbedaan yang bermakna pada studi kecil sebagai bukti kesetaraan. Studi kecil sering tidak mampu mendeteksi perbedaan yang sebenarnya ada.

Penyajian minimisasi biaya sebaiknya jelas: sebutkan bukti kesetaraan, daftar biaya yang dimasukkan, dan asumsi yang bila berubah dapat membalik pilihan. Pembaca yang tahu asumsinya dapat menilai apakah kesimpulan berlaku di tempatnya.

Bila dua pilihan ternyata berbeda dalam satu hal penting, misalnya kepatuhan, perbedaan itu sering mengubah biaya dan hasil sekaligus. Sediaan yang lebih mudah dipakai dapat menaikkan kepatuhan sehingga kesetaraan dalam uji tidak terjadi di lapangan.

Dengan demikian minimisasi biaya adalah analisis yang paling mudah dihitung tetapi paling ketat syaratnya. Sebagian besar perbandingan obat baru dan lama tidak memenuhinya, sehingga analisis berikutnya lebih sering diperlukan.

Rencana analisis yang ditulis sebelum data dikumpulkan membantu mencegah pemilihan asumsi yang mengarahkan hasil ke kesimpulan yang diinginkan.

Setelah memahami itu, kita beralih ke keadaan yang jauh lebih sering, yaitu ketika hasil kedua pilihan tidak sama besar.

## Efektivitas biaya

```visual
{"id": "rata", "jenis": "banding", "judul": "Rata-rata dan tambahan", "baris": ["Arti"], "panel": [{"judul": "Rasio rata-rata", "nilai": ["biaya dibagi efek satu pilihan"], "nada": "info"}, {"judul": "Rasio tambahan", "nilai": ["selisih biaya dibagi selisih efek"], "nada": "good"}, {"judul": "Keputusan", "nilai": ["pakai rasio tambahan"], "nada": "warn"}]}
```

**Analisis efektivitas biaya** membandingkan biaya dengan hasil dalam unit alam, misalnya pasien sembuh, penurunan tekanan darah, atau tahun hidup diperoleh.

```visual
{"id": "kalk_rata", "jenis": "kalkulator", "judul": "Rasio rata-rata", "input": [{"k": "b", "l": "Biaya", "v": 600000, "u": "Rp"}, {"k": "e", "l": "Efek", "v": 30, "u": "pasien"}], "langkah": [], "hasil": {"l": "Rp per pasien", "f": "b/e", "u": "Rp", "catatan": "Biaya dibagi efek."}, "contoh": [{"nama": "lain", "nilai": {"b": 800000, "e": 40}}]}
```

Rasio rata-rata membagi biaya dengan efek satu pilihan, sedangkan **rasio efektivitas biaya tambahan** membagi selisih biaya dengan selisih efek antara dua pilihan. Keputusan mengganti obat lama memakai rasio tambahan.

```visual
{"id": "kalk_icer", "jenis": "kalkulator", "judul": "Rasio tambahan", "input": [{"k": "bb", "l": "Biaya B", "v": 500000, "u": "Rp"}, {"k": "ba", "l": "Biaya A", "v": 300000, "u": "Rp"}, {"k": "eb", "l": "Efek B", "v": 80, "u": "persen"}, {"k": "ea", "l": "Efek A", "v": 60, "u": "persen"}], "langkah": [], "hasil": {"l": "Rp per 1 persen", "f": "(bb-ba)/(eb-ea)", "u": "Rp", "catatan": "Selisih biaya dibagi selisih efek."}, "contoh": [{"nama": "lain", "nilai": {"bb": 900000, "ba": 400000, "eb": 90, "ea": 70}}]}
```

```visual
{"id": "kuadran", "jenis": "pasangan", "judul": "Bidang biaya dan efek", "pasangan": [{"a": "Lebih efektif, lebih murah", "b": "dominan"}, {"a": "Lebih efektif, lebih mahal", "b": "hitung rasio tambahan"}, {"a": "Kurang efektif, lebih mahal", "b": "didominasi"}, {"a": "Kurang efektif, lebih murah", "b": "perlu pertimbangan"}, {"a": "Sama efektif", "b": "bandingkan biaya"}]}
```

Bila obat baru lebih efektif dan lebih murah, ia dominan dan tidak perlu menghitung rasio. Bila kurang efektif dan lebih mahal, ia didominasi. Yang perlu pertimbangan ialah lebih efektif tetapi lebih mahal.

```visual
{"id": "ambang", "jenis": "alur", "judul": "Memutuskan dengan ambang", "langkah": [{"t": "Hitung rasio tambahan", "d": "", "nada": "info"}, {"t": "Bandingkan ambang kesediaan bayar", "d": "", "nada": "warn"}, {"t": "Di bawah: layak", "d": "", "nada": "good"}, {"t": "Di atas: tinjau ulang", "d": "", "nada": "bad"}]}
```

Contoh hitung: obat A menelan biaya tiga ratus ribu dan menyembuhkan enam puluh dari seratus pasien, obat B menelan lima ratus ribu dan menyembuhkan delapan puluh. Tambahan biaya dua ratus ribu membeli tambahan dua puluh persen kesembuhan, sehingga tiap satu persen tambahan berharga sepuluh ribu per pasien.

Perhatikan bahwa rasio rata-rata keduanya sendiri-sendiri bisa terlihat dekat, padahal keputusan mengganti bergantung pada tambahan. Inilah sebab rasio tambahan disebut pusat analisis efektivitas biaya.

Hasil antara seperti penurunan angka laboratorium lebih mudah diukur, tetapi belum tentu sejalan dengan manfaat yang dirasakan pasien. Bila mungkin, pilih hasil yang bermakna bagi pasien, misalnya serangan yang dicegah.

Rasio yang negatif perlu dibaca hati-hati karena bisa berarti dominan atau didominasi. Periksa arah selisih biaya dan efek, bukan hanya angka akhirnya.

Hasil efektivitas biaya hanya dapat dibandingkan antar pilihan yang memakai satuan efek yang sama. Rasio per pasien sembuh dari infeksi tidak dapat dijajarkan langsung dengan rasio per milimeter air raksa penurunan tekanan.

Bila ada lebih dari dua pilihan, urutkan dari yang termurah, buang yang didominasi, lalu hitung rasio tambahan antara pilihan yang tersisa berurutan. Membandingkan semua dengan yang termurah saja dapat menyesatkan.

Di laporan, sajikan biaya, efek, selisih, dan rasio tambahan berdampingan, supaya pembaca dapat memeriksa hitungannya sendiri. Angka rasio tanpa bahan pembentuknya sulit dipercaya.

## Utilitas biaya

**Analisis utilitas biaya** memakai ukuran hasil yang menggabungkan lama hidup dan kualitas hidup, umumnya **QALY**, yaitu tahun hidup yang disesuaikan mutu. Satu tahun dalam sehat penuh bernilai satu, sedangkan tahun dengan keterbatasan bernilai kurang dari satu.

Keunggulannya ialah memungkinkan perbandingan antarpenyakit yang hasil alamnya berbeda, misalnya obat diabetes dengan program kanker. Kelemahannya, nilai mutu hidup bergantung pada cara mengukur dan siapa yang menilai.

Dua tahun pada utilitas 0,5 sama nilainya dengan satu tahun sehat penuh menurut ukuran ini, walaupun pengalaman nyatanya tentu berbeda.

Utilitas diperoleh dengan kuesioner mutu hidup atau cara pilihan, misalnya menanyakan berapa tahun hidup yang rela ditukar demi sehat penuh. Pendekatan berbeda dapat memberi angka berbeda, sehingga sumber utilitas harus disebut.

Ukuran ini menuai kritik karena dapat memberi nilai lebih rendah pada tambahan umur bagi orang yang sudah hidup dengan disabilitas. Karena itu angka QALY dipakai bersama pertimbangan etis dan keadilan, bukan satu-satunya penentu.

Rentang nilai antara nol untuk meninggal dan satu untuk sehat penuh dipakai sebagai acuan, dan dalam beberapa sistem ada keadaan yang dinilai lebih buruk dari meninggal.

Perhitungan QALY total untuk satu pasien adalah lama waktu dikalikan utilitas, lalu dijumlahkan bila utilitasnya berubah. Empat tahun pada 0,75, misalnya, memberi tiga QALY. Selisih QALY antara dua pilihan dipakai seperti selisih efek biasa pada rasio tambahan.

Utilitas dapat berbeda antara pasien yang mengalami penyakit dan masyarakat umum yang hanya membayangkannya. Pilihan sumber penilai memengaruhi hasil dan biasanya mengikuti pedoman yang dipakai di wilayah tersebut.

## Manfaat biaya

**Analisis manfaat biaya** menyatakan biaya dan hasil dalam uang. Dengan itu dapat dihitung manfaat bersih, yaitu manfaat dikurangi biaya, atau rasio manfaat terhadap biaya.

Program dengan manfaat bersih positif memberi lebih dari yang dikeluarkan. Kelemahannya ialah menilai hidup dan kesehatan dengan uang itu sulit serta diperdebatkan.

```visual
{"id": "pilih_jenis", "jenis": "alur", "judul": "Memilih jenis analisis", "langkah": [{"t": "Apakah hasil sama?", "d": "", "nada": "info"}, {"t": "Apa satuan hasilnya?", "d": "", "nada": "info"}, {"t": "Perlu lintas penyakit?", "d": "", "nada": "warn"}, {"t": "Pilih AMB, AEB, AUB, atau ABM", "d": "", "nada": "good"}]}
```

```visual
{"id": "jenis_eval", "jenis": "banding", "judul": "Empat jenis analisis", "baris": ["Ukuran hasil"], "panel": [{"judul": "Minimisasi biaya", "nilai": ["hasil dianggap sama"], "nada": "info"}, {"judul": "Efektivitas biaya", "nilai": ["unit alam"], "nada": "warn"}, {"judul": "Utilitas biaya", "nilai": ["QALY"], "nada": "good"}, {"judul": "Manfaat biaya", "nilai": ["rupiah"], "nada": "info"}]}
```

```visual
{"id": "sensitif", "jenis": "pasangan", "judul": "Yang diuji ulang", "pasangan": [{"a": "Harga obat", "b": "naik turun"}, {"a": "Efektivitas", "b": "rentang studi"}, {"a": "Lama rawat", "b": "variasi"}, {"a": "Diskonto", "b": "nilai waktu"}, {"a": "Perspektif", "b": "ubah sudut"}]}
```

Angka dalam evaluasi mengandung ketidakpastian. **Analisis sensitivitas** mengubah asumsi penting untuk melihat apakah kesimpulan tetap sama.

```visual
{"id": "jebakan", "jenis": "banding", "judul": "Kesalahan sering", "baris": ["Akibat"], "panel": [{"judul": "Membandingkan rasio rata-rata", "nilai": ["keputusan keliru"], "nada": "bad"}, {"judul": "Perspektif tak disebut", "nilai": ["biaya tak jelas"], "nada": "warn"}, {"judul": "Anggap hasil sama tanpa bukti", "nilai": ["AMB tidak sah"], "nada": "bad"}]}
```

```visual
{"id": "lapor", "jenis": "pasangan", "judul": "Yang wajib dilaporkan", "pasangan": [{"a": "Perspektif", "b": "siapa"}, {"a": "Pembanding", "b": "terhadap apa"}, {"a": "Horizon", "b": "berapa lama"}, {"a": "Sumber data", "b": "dari mana"}, {"a": "Ketidakpastian", "b": "seberapa yakin"}]}
```

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Dua antibiotik, angka kesembuhan setara terbukti. Analisis?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Apakah kesetaraan terbukti dari studi baik?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Minimisasi biaya", "alasan": "Bandingkan semua biaya relevan.", "nada": "good"}, "c": {"tanya": "Hasil terukur dalam unit alam?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Efektivitas biaya", "alasan": "Rasio tambahan.", "nada": "info"}, "e": {"hasil": "Pertimbangkan utilitas atau manfaat biaya", "alasan": "Sesuai pertanyaan.", "nada": "warn"}}}
```

> [!klinis] Selalu ada pembanding
> Pernyataan "obat ini cost-effective" tidak bermakna tanpa menyebut dibandingkan dengan apa.

> [!warning] Bukan hanya harga
> Obat termurah belum tentu berbiaya total terendah.

Analisis dampak anggaran menjawab pertanyaan lain: bila obat baru dipakai, berapa tambahan pengeluaran rumah sakit dalam setahun. Obat yang efektif secara biaya tetap bisa tidak terjangkau bila pasiennya sangat banyak.

Keterbukaan tentang pendanaan studi juga penting. Analisis yang dibiayai produsen tidak otomatis salah, tetapi asumsinya perlu diperiksa lebih teliti.

Sebelum menerapkan angka dari luar negeri, periksa apakah harga, pola perawatan, dan angka kejadian di sana serupa dengan di sini.

Manfaat uang dalam analisis manfaat biaya dapat dinilai dengan produktivitas yang diselamatkan atau dengan menanyakan berapa orang bersedia membayar untuk mengurangi risiko. Kedua cara memberi angka berbeda, dan cara pertama cenderung menilai rendah orang yang tidak bekerja, sehingga perlu dipakai dengan kesadaran akan keadilan.

Contoh sederhana: program vaksinasi menelan seratus juta dan menghindarkan kerugian senilai dua ratus lima puluh juta, sehingga manfaat bersihnya seratus lima puluh juta.

Manfaat dan biaya yang terjadi pada tahun berbeda disesuaikan dengan diskonto yang sama, sehingga keduanya dapat dijumlahkan dengan adil.

Keputusan dapat disertai syarat, misalnya obat baru dipakai hanya pada pasien yang gagal dengan obat lama, sehingga manfaat terbesar diperoleh dengan biaya tambahan yang terkendali.

## Penerapan: kembali ke dua obat komite

Dibutuhkan biaya total tiap pilihan dari sudut pandang yang disepakati, angka kesembuhan dari bukti yang sama kuat, dan lamanya pengamatan. Lalu hitung selisih biaya dibagi selisih efek, bandingkan dengan ambang yang berlaku, uji kepekaan, dan nilai dampaknya pada anggaran.

Dengan itu perdebatan berpindah dari "mahal" lawan "bagus" menjadi "berapa tambahan biaya untuk tiap tambahan pasien sembuh, dan apakah itu layak".

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: obat baru lebih mahal", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Obat baru menyembuhkan lebih banyak tetapi lebih mahal dari obat lama. Apa yang dihitung?", "opsi": [{"t": "Selisih biaya dibagi selisih efek", "ke": "b"}, {"t": "Rasio rata-rata obat baru saja", "ke": "x1"}]}, "x1": {"hasil": "Keliru", "alasan": "Rata-rata tidak menjawab tambahan.", "nada": "bad"}, "b": {"tanya": "Hasilnya di bawah ambang. Lalu?", "opsi": [{"t": "Uji kepekaan dan dampak anggaran", "ke": "c"}, {"t": "Langsung dibeli tanpa cek", "ke": "x2"}]}, "x2": {"hasil": "Terburu-buru", "alasan": "Kepastian dan anggaran belum diperiksa.", "nada": "warn"}, "c": {"hasil": "Tepat", "alasan": "Keputusan berdasar bukti dan anggaran.", "nada": "good"}}}
```

Bila data kesembuhan lokal belum ada, komite dapat memulai dengan perkiraan dari studi, lalu memantau hasil nyata di rumah sakit selama beberapa bulan. Keputusan ditinjau kembali ketika data sendiri terkumpul.

## Sudut Dokter

Dokter membantu memilih hasil klinis yang bermakna dan menilai apakah data studi cocok dengan pasien setempat.

Dokter juga dapat mengingatkan bila kelompok pasien dalam studi sangat berbeda dari pasien yang akan dilayani.

Dokter dan apoteker dapat sepakat tentang daftar hasil klinis yang akan dipantau setelah obat dipakai.

Dengan data bersama, komite dapat meninjau ulang keputusan secara berkala tanpa memulai perdebatan dari awal.

## Sudut Apoteker

Apoteker menyusun data biaya, menghitung rasio, dan menyajikan hasil beserta ketidakpastiannya kepada komite.

Keduanya perlu menyampaikan hasil dengan bahasa yang dipahami anggota komite yang bukan ahli ekonomi, karena analisis yang tidak dipahami jarang memengaruhi keputusan.

## Pola kasus high-yield {highyield}

- Perspektif menentukan biaya yang dihitung.
- Minimisasi hanya bila hasil setara terbukti.
- Rasio tambahan, bukan rata-rata.
- Dominan: lebih efektif dan murah.
- QALY menggabungkan lama dan mutu hidup.
- Manfaat biaya: semua dalam uang.

## Flashcard {kartu}

- [jenis biaya] Apa nilai hilang akibat pilihan? :: Biaya peluang ekonomi
- [jenis biaya] Apa penentu biaya yang dihitung? :: Perspektif atau sudut
- [jenis biaya] Apa contoh biaya langsung medis? :: Obat dan pemeriksaan
- [jenis biaya] Apa contoh biaya langsung nonmedis? :: Transportasi dan pendamping
- [jenis biaya] Apa biaya produktivitas yang hilang? :: Biaya tidak langsung
- [jenis biaya] Apa biaya nyeri dan cemas? :: Biaya tak teraba
- [jenis biaya] Apa contoh biaya tetap apotek? :: Sewa dan gaji
- [jenis biaya] Apa sudut pandang paling luas? :: Perspektif masyarakat luas
- [minimisasi biaya] Apa syarat memakai minimisasi biaya? :: Hasil terbukti setara
- [minimisasi biaya] Apa yang dibandingkan minimisasi biaya? :: Hanya total biaya
- [minimisasi biaya] Apa contoh penerapan minimisasi biaya? :: Dua sediaan setara
- [minimisasi biaya] Apa risiko kesetaraan hanya diasumsikan? :: Kesimpulan tidak sah
- [minimisasi biaya] Apa biaya selain harga obat? :: Alat dan tenaga
- [minimisasi biaya] Apa tujuan minimisasi biaya akhir? :: Pilih yang termurah
- [minimisasi biaya] Apa bukti kesetaraan yang diperlukan? :: Studi klinis baik
- [minimisasi biaya] Apa singkatan minimisasi biaya Inggris? :: CMA atau AMB
- [efektivitas biaya] Apa satuan hasil efektivitas biaya? :: Unit alam klinis
- [efektivitas biaya] Apa rumus menghitung rasio rata-rata? :: Biaya dibagi efek
- [efektivitas biaya] Apa rumus menghitung rasio tambahan? :: Selisih biaya selisih efek
- [efektivitas biaya] Apa disebut lebih murah efektif? :: Pilihan yang dominan
- [efektivitas biaya] Apa disebut mahal kurang efektif? :: Pilihan yang didominasi
- [efektivitas biaya] Apa rasio untuk keputusan ganti? :: Rasio biaya tambahan
- [efektivitas biaya] Apa pembanding terhadap ambang bayar? :: Rasio tambahan itu
- [efektivitas biaya] Apa syarat pernyataan cost effective? :: Harus ada pembanding
- [utilitas biaya] Apa satuan hasil utilitas biaya? :: QALY atau mutu
- [utilitas biaya] Apa nilai setahun sehat penuh? :: Satu QALY utuh
- [utilitas biaya] Apa nilai tahun dengan keterbatasan? :: Kurang dari satu
- [utilitas biaya] Apa keunggulan utilitas biaya ini? :: Banding lintas penyakit
- [utilitas biaya] Apa kelemahan nilai mutu hidup? :: Tergantung cara ukur
- [utilitas biaya] Apa dua hal digabung QALY? :: Lama dan mutu
- [utilitas biaya] Apa hasil dua tahun setengah? :: Satu QALY total
- [utilitas biaya] Apa singkatan tahun disesuaikan mutu? :: QALY dalam Inggris
- [manfaat biaya] Apa satuan hasil manfaat biaya? :: Dalam bentuk uang
- [manfaat biaya] Apa rumus manfaat bersih program? :: Manfaat dikurangi biaya
- [manfaat biaya] Apa arti manfaat bersih positif? :: Hasil melebihi biaya
- [manfaat biaya] Apa kesulitan utama analisis ini? :: Menilai hidup uang
- [manfaat biaya] Apa uji bila asumsi tak pasti? :: Analisis sensitivitas ulang
- [manfaat biaya] Apa dinilai selain hasil ekonomi? :: Dampak pada anggaran
- [manfaat biaya] Apa rasio pembagi pada analisis? :: Manfaat dibagi biaya
- [manfaat biaya] Apa wajib dilaporkan dalam evaluasi? :: Perspektif dan pembanding
