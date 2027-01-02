<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Merancang pengambilan sampel yang mewakili.
- Menyiapkan larutan uji berbagai sediaan.
- Menilai keseragaman sediaan.
- Menjalankan dan menafsirkan uji disolusi.
- Membaca spesifikasi mutu dan menangani kegagalan.

## Kasus pembuka

Sebuah bets tablet lolos penetapan kadar, yaitu 100 persen dari label. Namun uji disolusi menunjukkan hanya 55 persen zat terlarut dalam 30 menit, sedangkan spesifikasi meminta paling sedikit 80 persen.

Bila zat aktifnya lengkap, mengapa bets ini belum tentu boleh diedarkan?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Analisis sediaan", "d": "mutu produk jadi", "anak": [{"t": "Sampel", "d": "mewakili", "anak": [{"t": "Acak"}]}, {"t": "Preparasi", "d": "ekstrak", "anak": [{"t": "Saring"}]}, {"t": "Isi", "d": "seragam", "anak": [{"t": "AV"}]}, {"t": "Disolusi", "d": "larut", "anak": [{"t": "Q"}]}, {"t": "Spek", "d": "syarat", "anak": [{"t": "Rilis"}]}]}}
```

Menganalisis bahan baku murni relatif mudah. Sediaan jadi jauh lebih rumit karena zat aktif tercampur dengan pengisi, pengikat, pelicin, pewarna, atau basis. Bab ini membahas perjalanan dari bets menuju keputusan boleh atau tidak diedarkan.

```visual
{"id": "alur", "jenis": "alur", "judul": "Dari bets ke keputusan", "langkah": [{"t": "Ambil sampel", "d": "", "nada": "info"}, {"t": "Siapkan larutan uji", "d": "", "nada": "warn"}, {"t": "Ukur dengan metode sah", "d": "", "nada": "good"}, {"t": "Bandingkan spesifikasi", "d": "", "nada": "bad"}]}
```

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Uji mana?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Mengetahui isi zat aktif?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Penetapan kadar", "alasan": "Rata-rata bets.", "nada": "good"}, "c": {"tanya": "Variasi antar unit?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Keseragaman sediaan", "alasan": "Unit demi unit.", "nada": "warn"}, "e": {"hasil": "Disolusi", "alasan": "Pelepasan zat.", "nada": "info"}}}
```

Sediaan jadi adalah campuran yang dirancang. Zat aktif mungkin hanya sebagian kecil dari bobot, sehingga mencarinya seperti mencari satu jenis butiran di antara banyak butiran lain. Karena itu analisis sediaan membutuhkan dua hal sekaligus: sampel yang benar-benar mewakili dan preparasi yang mengeluarkan zat aktif dari matriksnya secara lengkap.

Keputusan yang dihasilkan berdampak nyata. Bets yang salah diluluskan sampai ke pasien, sedangkan bets yang salah ditolak membuang bahan, biaya, dan waktu. Itulah sebabnya setiap angka harus dapat ditelusuri ke sampel, alat, metode, dan orang yang mengerjakannya.

Sebelum mulai, bacalah monografi atau prosedur produk itu. Jumlah unit, pelarut, pengenceran, dan cara hitung berbeda antar produk, sehingga kebiasaan dari produk lain tidak boleh langsung diterapkan.

```visual
{"id": "rantai", "jenis": "skema", "judul": "Rantai mutu: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"mewakili\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sampel</text></g><g data-tip=\"lengkap\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Preparasi</text></g><g data-tip=\"berbukti\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Keputusan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga mata rantai"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"mewakili\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sampel</text></g><g data-tip=\"lengkap\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Preparasi</text></g><g data-tip=\"berbukti\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Keputusan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Acak, cukup"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"mewakili\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sampel</text></g><g data-tip=\"lengkap\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Preparasi</text></g><g data-tip=\"berbukti\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Keputusan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Ekstraksi penuh"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"mewakili\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sampel</text></g><g data-tip=\"lengkap\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Preparasi</text></g><g data-tip=\"berbukti\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Keputusan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Bandingkan spek"]}]}
```

Tiga mata rantai ini saling bergantung. Sampel yang tidak mewakili tidak dapat diperbaiki oleh alat paling canggih, preparasi yang tidak lengkap memberi angka yang salah dari sampel yang baik, dan keputusan tanpa perbandingan dengan persyaratan tidak ada artinya.

Alur yang dibahas berlaku untuk tablet, kapsul, sirup, salep, maupun injeksi, walaupun rinciannya berbeda. Prinsipnya tetap sama: tanyakan dulu apa yang ingin diketahui, lalu pilih uji, jumlah unit, dan cara preparasi yang menjawab pertanyaan itu.

Contoh pertanyaan yang berbeda menghasilkan uji yang berbeda. Berapa rata-rata isi bets dijawab oleh penetapan kadar. Apakah tiap tablet seragam dijawab oleh keseragaman sediaan. Apakah zat bisa terlepas dijawab oleh disolusi. Apakah produk masih baik setelah dua tahun dijawab oleh uji stabilitas.

Satu kebiasaan baik adalah menuliskan di awal lembar kerja: produk apa, bets berapa, uji apa, metode nomor berapa, dan syaratnya apa. Lima baris itu mencegah sebagian besar kekeliruan, karena orang yang mengerjakan dan memeriksa melihat acuan yang sama.

Sepanjang bab, ingat tiga pertanyaan penuntun. Apakah yang diperiksa benar-benar mewakili produk. Apakah seluruh zat yang dicari sudah masuk ke larutan. Apakah angka yang diperoleh dibandingkan dengan syarat yang tepat. Bila satu jawabannya meragukan, kesimpulannya ikut meragukan.

Contoh di bab ini memakai angka sederhana agar alur berpikirnya terlihat. Di laboratorium, angka, toleransi, dan jumlah unit selalu diambil dari prosedur resmi produk yang sedang diuji.

## Sampling

```visual
{"id": "sampling", "jenis": "banding", "judul": "Jenis pengambilan sampel", "baris": ["Arti"], "panel": [{"judul": "Acak sederhana", "nilai": ["tiap unit berpeluang sama"], "nada": "good"}, {"judul": "Bertingkat", "nilai": ["dari tiap lapisan atau palet"], "nada": "info"}, {"judul": "Sistematik", "nilai": ["selang tetap"], "nada": "warn"}]}
```

Sampel yang dianalisis hanya sebagian kecil dari bets, sehingga ia harus mewakili. Analisis seteliti apa pun tidak berguna bila sampelnya diambil dari satu sudut wadah yang tidak mewakili seluruh isi.

```visual
{"id": "rumus_n", "jenis": "kalkulator", "judul": "Akar n plus satu", "input": [{"k": "n", "l": "Jumlah wadah", "v": 100, "u": ""}], "langkah": [], "hasil": {"l": "Wadah diambil", "f": "ceil(sqrt(n)+1)", "u": "", "catatan": "Kaidah praktis bahan baku."}, "contoh": [{"nama": "400 wadah", "nilai": {"n": 400}}]}
```

Untuk bahan baku dalam banyak wadah, kaidah praktis mengambil akar jumlah wadah ditambah satu, sambil menyesuaikan dengan risiko dan prosedur yang berlaku. Sampel diberi label, ditangani tanpa kontaminasi, dan rantai serah terimanya dicatat.

Rencana pengambilan sampel disusun sebelum kedatangan atau produksi selesai. Ia menyebut jumlah, lokasi, alat, wadah, dan orang yang berwenang. Untuk produk di lini produksi, sampel diambil pada awal, tengah, dan akhir proses agar perubahan selama mesin berjalan dapat terlihat, misalnya pemisahan campuran serbuk.

Alat pengambil sampel harus bersih dan sesuai bentuk bahan. Bahan yang peka lembap atau cahaya ditutup segera. Kesalahan paling sering adalah mencampur sampel dari wadah berbeda sebelum diperiksa identitasnya, sehingga wadah yang salah tertutup oleh yang benar.

Jumlah sampel diambil cukup untuk pengujian, pengulangan yang diizinkan, dan arsip. Sampel pertinggal disimpan pada kondisi terkendali selama jangka tertentu, sehingga bila timbul keluhan di lapangan produk yang sama dapat diperiksa kembali.

Label sampel memuat nama, nomor bets, tanggal, lokasi pengambilan, pengambil, dan kondisi penyimpanan. Tanpa label yang benar, hasil analisis tidak dapat dikaitkan dengan produk mana pun.

Sampel cairan seperti sirup dikocok dulu agar merata, terutama bila berbentuk suspensi yang endapannya menumpuk di dasar. Suspensi yang tidak dikocok memberi kadar rendah di bagian atas dan tinggi di bagian bawah botol, sehingga pengambilan sampel yang keliru menghasilkan kesimpulan yang keliru.

Untuk sediaan steril, pembukaan wadah dan pengambilan sampel dilakukan dengan cara yang menjaga sterilitas bila uji mikrobiologi juga direncanakan, sehingga urutan pengujian perlu dipikirkan lebih dulu.

Bila produk dalam wadah banyak dosis, sampel dapat diambil dari beberapa wadah lalu dinilai sendiri atau digabung sesuai prosedur. Menggabungkan memberi gambaran rata-rata, tetapi menghilangkan informasi tentang perbedaan antar wadah.

Jumlah sampel yang terlalu sedikit membuat pengulangan tidak mungkin, sedangkan yang terlalu banyak membuang produk. Karena itu jumlahnya ditetapkan dari kebutuhan uji ditambah cadangan sesuai prosedur.

Pengambil sampel tidak sebaiknya orang yang berkepentingan agar hasil tertentu muncul, sehingga kewenangan dan pencatatannya diatur.

## Preparasi sediaan

```visual
{"id": "prep", "jenis": "alur", "judul": "Preparasi tablet", "langkah": [{"t": "Timbang 20 tablet, rata-rata", "d": "", "nada": "info"}, {"t": "Gerus halus", "d": "", "nada": "warn"}, {"t": "Timbang setara satu dosis", "d": "", "nada": "good"}, {"t": "Larutkan, saring, encerkan", "d": "", "nada": "bad"}]}
```

```visual
{"id": "bentuk", "jenis": "pasangan", "judul": "Sediaan dan tantangan", "pasangan": [{"a": "Tablet salut", "b": "salut harus dipecah"}, {"a": "Kapsul", "b": "isi dikeluarkan dan dibilas"}, {"a": "Sirup", "b": "gula dan pewarna mengganggu"}, {"a": "Salep", "b": "basis berlemak"}, {"a": "Injeksi", "b": "kadar sangat encer"}]}
```

Tujuan preparasi ialah memindahkan seluruh zat aktif ke dalam larutan tanpa merusaknya dan membuang bagian yang mengganggu. Pengocokan, ultrasonik, pemanasan ringan, dan pemilihan pelarut yang tepat menentukan keberhasilan.

```visual
{"id": "kalk_kadar", "jenis": "kalkulator", "judul": "Mg per tablet", "input": [{"k": "c", "l": "Kadar terukur", "v": 0.01, "u": "mg/mL"}, {"k": "v", "l": "Volume akhir", "v": 100, "u": "mL"}, {"k": "f", "l": "Faktor", "v": 100, "u": ""}, {"k": "w", "l": "Bobot rata-rata", "v": 600, "u": "mg"}, {"k": "s", "l": "Serbuk ditimbang", "v": 120, "u": "mg"}], "langkah": [], "hasil": {"l": "mg/tablet", "f": "c*v*f*w/s", "u": "mg", "catatan": "Kembalikan ke satu tablet."}, "contoh": [{"nama": "lain", "nilai": {"c": 0.005, "v": 100, "f": 100, "w": 250, "s": 125}}]}
```

```visual
{"id": "kalk_persen", "jenis": "kalkulator", "judul": "Persen terhadap label", "input": [{"k": "a", "l": "Ditemukan", "v": 495, "u": "mg"}, {"k": "l", "l": "Label", "v": 500, "u": "mg"}], "langkah": [], "hasil": {"l": "% label", "f": "a*100/l", "u": "%", "catatan": "Bandingkan spesifikasi."}, "contoh": [{"nama": "lain", "nilai": {"a": 525, "l": 500}}]}
```

Faktor pengenceran dan bobot rata-rata tablet dipakai untuk mengembalikan hasil larutan menjadi miligram per tablet.

Untuk tablet salut, lapisan salutnya perlu dipecah atau digerus seluruhnya agar tidak menahan zat aktif. Untuk kapsul, isi dikeluarkan dan cangkang dibilas, lalu hasil bilasan digabung. Untuk krim dan salep, basis berlemak sering dipisahkan dengan pelarut, pemanasan ringan, atau ekstraksi sebelum pengukuran.

Verifikasi kelengkapan ekstraksi dilakukan saat metode dikembangkan, misalnya dengan menambahkan bahan baku dalam jumlah diketahui atau membandingkan lama ultrasonik. Bila zat belum keluar semuanya, hasil akan rendah dan sering disalahartikan sebagai kekurangan isi pada produk.

Penimbangan setara satu dosis dari serbuk gerusan dilakukan cepat agar serbuk tidak menyerap lembap. Setelah dilarutkan, larutan dipisahkan dari endapan dengan penyaringan atau sentrifugasi, dan bagian awal filtrat dibuang. Pengenceran bertahap dicatat setiap langkahnya.

Contoh hitung: serbuk setara 120 miligram ditimbang dari gerusan 20 tablet berbobot rata-rata 600 miligram, kemudian dilarutkan dalam 100 mililiter dan diencerkan seratus kali. Kadar larutan akhir 0,01 miligram per mililiter berarti serbuk berisi 100 miligram zat, sehingga per tablet 500 miligram. Menulis satuan di setiap langkah mencegah salah faktor sepuluh yang sering terjadi.

Ketika hasil terasa aneh, periksa dulu urutan preparasi: apakah semua tablet tergerus, apakah labu diisi sampai tanda, apakah filter tidak menyerap zat, dan apakah baku disiapkan pada hari yang sama. Menelusuri urutan itu lebih cepat daripada mengulang semuanya tanpa dugaan.

Untuk injeksi, volume yang dapat ditarik dari wadah juga diperiksa, karena dosis yang benar hanya tercapai bila isi yang dapat dikeluarkan memenuhi label.

Setelah larutan jadi, stabilitasnya selama waktu tunggu juga diperhatikan, terutama untuk zat yang peka cahaya atau mudah terhidrolisis.

## Keseragaman kandungan

```visual
{"id": "keseragaman", "jenis": "banding", "judul": "Keseragaman sediaan", "baris": ["Cara"], "panel": [{"judul": "Keseragaman kandungan", "nilai": ["ukur zat tiap unit"], "nada": "good"}, {"judul": "Keseragaman bobot", "nilai": ["timbang, bila zat dominan"], "nada": "info"}, {"judul": "Keduanya", "nilai": ["nilai penerimaan AV"], "nada": "warn"}]}
```

Kadar rata-rata yang baik belum menjamin tiap unit berisi dosis yang benar. **Keseragaman sediaan** menilai variasi antar unit, sehingga seorang pasien tidak mendapat tablet yang terlalu sedikit atau terlalu banyak.

```visual
{"id": "av", "jenis": "pasangan", "judul": "Nilai penerimaan (AV)", "pasangan": [{"a": "Rata-rata", "b": "kedekatan ke target"}, {"a": "Simpangan", "b": "sebaran antar unit"}, {"a": "k", "b": "faktor jumlah unit"}, {"a": "AV kecil", "b": "lebih baik"}, {"a": "Batas L1", "b": "umumnya 15"}]}
```

Uji keseragaman kandungan mengukur tiap unit secara terpisah. Bila zat aktif merupakan bagian besar dan proporsional dengan bobot, farmakope mengizinkan penilaian berdasarkan keseragaman bobot.

Nilai penerimaan menggabungkan dua hal, yaitu jarak rata-rata dari target dan seberapa menyebar nilai antar unit. Rata-rata yang pas dengan sebaran besar tetap dapat gagal, demikian pula sebaran kecil yang rata-ratanya jauh dari label. Uji awal memakai sepuluh unit, dan bila belum memenuhi dapat diperluas menurut aturan farmakope.

Ketidakseragaman sering berasal dari pencampuran serbuk yang tidak merata, terutama bila zat aktif dosis kecil, atau segregasi ketika serbuk bergetar saat mengalir ke mesin cetak. Itulah sebabnya sampel diambil di berbagai titik proses.

Obat dosis sangat kecil paling rawan tidak seragam karena satu butiran serbuk bernilai besar terhadap dosis. Karena itu obat seperti ini hampir selalu diuji keseragaman kandungan, bukan hanya bobot.

Keseragaman sediaan dan penetapan kadar tidak sama. Penetapan kadar menggunakan serbuk gabungan sehingga variasi antar tablet tersamarkan, sedangkan keseragaman sengaja membiarkan variasi itu terlihat. Karena itu sebuah bets dapat lolos kadar tetapi gagal keseragaman.

Perlu juga diingat bahwa hasil uji keseragaman dilaporkan per unit, bukan hanya rata-ratanya, sehingga pembaca dapat melihat apakah ada satu unit yang menyimpang jauh dari yang lain.

Jika satu unit gagal jauh, jangan langsung diabaikan sebagai kebetulan. Periksa apakah ada kesalahan penanganan yang terbukti, dan bila tidak ada, unit itu adalah bagian dari data.

Keputusan akhir atas keseragaman selalu mengikuti aturan bertahap yang tertulis, bukan perasaan bahwa hasilnya sudah cukup baik.

## Disolusi

```visual
{"id": "disolusi", "jenis": "skema", "judul": "Uji disolusi: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"media 37 derajat\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tablet masuk</text></g><g data-tip=\"keranjang atau dayung\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Diaduk</text></g><g data-tip=\"ukur kadar terlarut\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ambil cuplikan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga langkah"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"media 37 derajat\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tablet masuk</text></g><g data-tip=\"keranjang atau dayung\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Diaduk</text></g><g data-tip=\"ukur kadar terlarut\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ambil cuplikan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Suhu tubuh"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"media 37 derajat\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tablet masuk</text></g><g data-tip=\"keranjang atau dayung\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Diaduk</text></g><g data-tip=\"ukur kadar terlarut\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ambil cuplikan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Kecepatan tetap"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"media 37 derajat\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tablet masuk</text></g><g data-tip=\"keranjang atau dayung\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Diaduk</text></g><g data-tip=\"ukur kadar terlarut\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ambil cuplikan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Waktu tertentu"]}]}
```

```visual
{"id": "alat", "jenis": "banding", "judul": "Alat disolusi", "baris": ["Nama"], "panel": [{"judul": "Alat 1", "nilai": ["keranjang: tablet mengapung, kapsul"], "nada": "info"}, {"judul": "Alat 2", "nilai": ["dayung: tablet umum"], "nada": "good"}, {"judul": "Media", "nilai": ["asam, penyangga, sesuai obat"], "nada": "warn"}]}
```

**Disolusi** mengukur berapa banyak zat aktif yang terlepas dan larut dalam media tiruan pada waktu tertentu. Zat yang tidak larut tidak dapat diserap, sehingga uji ini menghubungkan mutu fisik sediaan dengan peluang kerja obat.

```visual
{"id": "q", "jenis": "tahap", "judul": "Tahap penerimaan Q", "tahap": [{"label": "S1", "judul": "6 unit", "nada": "good", "butir": ["tiap unit minimal Q+5"]}, {"label": "S2", "judul": "12 unit", "nada": "warn", "butir": ["rata minimal Q"]}, {"label": "S3", "judul": "24 unit", "nada": "bad", "butir": ["lebih longgar, ada batas"]}]}
```

```visual
{"id": "kalk_dis", "jenis": "kalkulator", "judul": "Persen terlarut", "input": [{"k": "c", "l": "Kadar cuplikan", "v": 0.4, "u": "mg/mL"}, {"k": "v", "l": "Volume media", "v": 900, "u": "mL"}, {"k": "l", "l": "Label", "v": 500, "u": "mg"}], "langkah": [], "hasil": {"l": "Terlarut", "f": "c*v*100/l", "u": "%", "catatan": "Tanpa koreksi cuplikan."}, "contoh": [{"nama": "lain", "nilai": {"c": 0.0222, "v": 900, "l": 20}}]}
```

Penerimaan disolusi bertahap. Bila tahap pertama tidak memenuhi, diperluas dengan lebih banyak unit sesuai aturan, bukan diulang sesuka hati.

Kondisi disolusi, seperti jenis media, volume, kecepatan putar, dan waktu cuplik, ditetapkan per produk. Media yang lazim antara lain asam encer yang menirukan lambung atau penyangga fosfat yang menirukan usus. Gelembung udara pada permukaan tablet dan posisi dayung yang tidak tepat dapat mengubah hasil, sehingga media dihilangkan gasnya dan alat dikualifikasi.

Bila cuplikan diambil pada beberapa waktu dan volume media berkurang, hitungan perlu mengoreksi zat yang ikut terambil pada cuplikan sebelumnya. Untuk sediaan lepas lambat, beberapa waktu cuplik diperiksa untuk menggambarkan profil pelepasan.

Uji disolusi juga dipakai membandingkan produk generik dengan produk pembanding pada kondisi yang sama. Kemiripan profil pelepasan menjadi salah satu pertimbangan, walaupun tidak selalu menggantikan pembuktian pada manusia.

Hitungan persen terlarut memakai kadar cuplikan dikali volume media lalu dibandingkan dengan label. Bila faktor pengenceran dipakai sebelum pengukuran, faktor itu disertakan. Persen di atas seratus sedikit dapat terjadi karena tablet memang berisi sedikit lebih dan ada sebaran pengukuran, tetapi nilai yang jauh di atas seratus menunjukkan kesalahan hitung atau kontaminasi.

Alat disolusi diperiksa kelurusan poros, ketinggian dayung, suhu tiap bejana, dan kecepatan putar. Pemeriksaan ini sederhana tetapi sering menjadi penyebab hasil yang tidak dapat diulang antar laboratorium.

Sediaan lepas lambat diuji pada beberapa waktu dengan rentang persen di tiap waktu, sehingga pelepasan yang terlalu cepat maupun terlalu lambat sama-sama terdeteksi.

Media yang sudah dibuat dicek pH dan suhunya sebelum tablet dimasukkan, lalu hasil pemeriksaan itu ikut dicatat.

## Spesifikasi mutu

```visual
{"id": "spek", "jenis": "pasangan", "judul": "Isi spesifikasi", "pasangan": [{"a": "Pemerian", "b": "warna dan bentuk"}, {"a": "Identitas", "b": "memastikan zatnya"}, {"a": "Kadar", "b": "rentang persen label"}, {"a": "Cemaran", "b": "batas tiap dan total"}, {"a": "Disolusi", "b": "nilai Q"}]}
```

```visual
{"id": "lain", "jenis": "banding", "judul": "Uji fisik tablet", "baris": ["Memeriksa"], "panel": [{"judul": "Kekerasan", "nilai": ["tahan patah"], "nada": "info"}, {"judul": "Kerapuhan", "nilai": ["hilang bobot saat diguncang"], "nada": "warn"}, {"judul": "Waktu hancur", "nilai": ["terurai dalam cairan"], "nada": "good"}, {"judul": "Bobot", "nilai": ["keseragaman"], "nada": "bad"}]}
```

**Spesifikasi** adalah daftar uji, metode, dan kriteria yang harus dipenuhi. Bets diluluskan bila seluruh uji memenuhi persyaratan. Uji stabilitas menunjukkan berapa lama mutu dipertahankan pada kondisi penyimpanan.

```visual
{"id": "stabilitas", "jenis": "alur", "judul": "Uji stabilitas", "langkah": [{"t": "Simpan kondisi terkendali", "d": "", "nada": "info"}, {"t": "Ambil pada waktu terjadwal", "d": "", "nada": "warn"}, {"t": "Analisis kadar dan cemaran", "d": "", "nada": "good"}, {"t": "Tentukan masa simpan", "d": "", "nada": "bad"}]}
```

```visual
{"id": "oos", "jenis": "alur", "judul": "Hasil di luar spesifikasi", "langkah": [{"t": "Jangan buang data", "d": "", "nada": "bad"}, {"t": "Selidiki laboratorium", "d": "", "nada": "warn"}, {"t": "Selidiki produksi", "d": "", "nada": "info"}, {"t": "Putuskan dan dokumentasikan", "d": "", "nada": "good"}]}
```

> [!klinis] Disolusi dan efek
> Tablet yang berisi dosis penuh tetapi lambat larut dapat memberi kadar darah rendah, terutama pada obat yang sukar larut.

> [!warning] Jangan menguji sampai lolos
> Mengulang uji tanpa alasan sampai hasil baik adalah pelanggaran.

Spesifikasi rilis, yaitu saat produk keluar pabrik, kadang lebih ketat daripada spesifikasi sepanjang masa simpan agar masih ada ruang untuk penurunan wajar selama penyimpanan. Cemaran dibatasi satu per satu dan totalnya, dan batasnya ditentukan dengan mempertimbangkan keamanan.

Kemasan juga bagian dari mutu. Wadah yang tidak melindungi dari lembap atau cahaya dapat membuat kadar turun dan hasil urai naik walaupun formulanya baik.

Uji fisik tidak kalah penting. Tablet yang terlalu rapuh pecah saat pengiriman, yang terlalu keras sukar hancur, dan yang waktu hancurnya lama sering sejalan dengan disolusi yang buruk. Semua itu dibaca bersama, bukan sendiri-sendiri.

Dokumen hasil uji dirangkum dalam sertifikat analisis yang mencantumkan nomor bets, metode, hasil, batas, dan kesimpulan. Sertifikat ini ditandatangani pihak yang berwenang, dan datanya harus cocok dengan catatan mentah di laboratorium.

Tren antar bets juga dipantau. Nilai yang masih lolos tetapi perlahan mendekati batas adalah tanda dini yang patut diselidiki sebelum benar-benar gagal.

Bila produk sudah beredar dan ternyata bermasalah, penarikan dilakukan menurut tingkat risikonya, disertai pemberitahuan kepada pihak yang menangani produk tersebut.

Pada kasus ini, menahan bets adalah langkah paling aman sambil penyelidikan berjalan dan bukti dikumpulkan.

## Penerapan: kembali ke disolusi gagal

Kadar 100 persen hanya menunjukkan jumlah zat yang ada di dalam tablet. Disolusi 55 persen menunjukkan sebagian besar tidak terlepas tepat waktu, misalnya karena granul terlalu keras, penghancur kurang, atau ukuran partikel berubah. Bets ditahan dan diselidiki.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: disolusi gagal", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Kadar tablet 100% tetapi disolusi hanya 55% (Q 80). Langkah?", "opsi": [{"t": "Selidiki formulasi/proses dan metode disolusi", "ke": "b"}, {"t": "Luluskan karena kadar pas", "ke": "x1"}, {"t": "Ulang sampai lolos", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Zat ada belum tentu terlepas.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Itu menguji sampai lolos.", "nada": "bad"}, "b": {"tanya": "Ditemukan granul terlalu keras. Berikutnya?", "opsi": [{"t": "Perbaiki proses dan validasi, tahan bets", "ke": "c"}, {"t": "Ubah nilai Q diam-diam", "ke": "x3"}]}, "x3": {"hasil": "Keliru", "alasan": "Manipulasi spesifikasi.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Dokumentasikan penyelidikan.", "nada": "good"}}}
```

Penyelidikan memeriksa dulu kemungkinan kesalahan laboratorium, misalnya media salah atau alat tidak terkalibrasi. Bila laboratorium tidak bersalah, penyelidikan beralih ke produksi: bahan baku, pencampuran, granulasi, tekanan cetak, dan penyalutan. Keputusan akhir mengacu pada bukti, bukan pada keinginan agar bets segera dipasarkan.

Penelusuran juga menanyakan apakah pernah ada perubahan pemasok bahan, ukuran bets, atau mesin, sebab perubahan seperti itu sering menjadi penyebab yang baru terlihat lewat hasil uji.

Penyelidikan yang baik berakhir dengan akar masalah, tindakan perbaikan, dan tindakan pencegahan, lalu dicek kembali apakah tindakan itu benar-benar bekerja pada bets berikutnya.

Keluhan yang berulang pada bets yang sama adalah petunjuk kuat bahwa sesuatu perlu diperiksa pada produknya.

## Sudut Dokter

Dokter yang melihat obat biasanya efektif lalu tiba-tiba tidak bekerja perlu memikirkan kemungkinan masalah mutu, sambil juga menilai kepatuhan dan interaksi.

Keluhan pasien tentang efek yang berbeda dari biasanya perlu dicatat bersama nama produk dan nomor bets agar penyelidikan dapat dimulai.

Dengan memahami uji mutu, dokter dapat bertanya secara tepat ketika menduga produk bermasalah, tanpa langsung menyalahkan pasien atau pabrik.

Dengan begitu laporan dari klinik menjadi masukan bagi pengawasan mutu, bukan sekadar keluhan yang hilang.

Kerja sama ini membuat masalah mutu lebih cepat terlihat.

Nomor bets yang tercatat di rekam medis atau catatan pemberian obat sangat membantu penelusuran semacam ini.

## Sudut Apoteker

Apoteker memastikan sampel mewakili, preparasi benar, hasil dibandingkan dengan spesifikasi, penyimpangan diselidiki, dan produk hanya diluluskan bila bukti lengkap.

## Pola kasus high-yield {highyield}

- Sampel harus mewakili.
- Dua puluh tablet untuk rata-rata.
- Kadar baik belum tentu seragam.
- Disolusi Q bertahap S1, S2, S3.
- Hasil di luar spesifikasi: selidiki.
- Stabilitas menentukan masa simpan.

## Flashcard {kartu}

- [sampling] Apa syarat utama sampel baik? :: Mewakili seluruh bets
- [sampling] Apa kaidah wadah bahan baku? :: Akar n tambah satu
- [sampling] Apa cara tiap unit sama? :: Acak sederhana (random)
- [sampling] Apa cara ambil dari lapisan? :: Sampling bertingkat (stratified)
- [sampling] Apa cara ambil selang tetap? :: Sampling sistematik (selang)
- [sampling] Apa yang dicatat saat serah? :: Rantai serah terima
- [sampling] Apa akibat sampel tak mewakili? :: Kesimpulan bisa salah
- [sampling] Apa yang dicegah saat mengambil? :: Kontaminasi dan campur
- [preparasi sediaan] Apa jumlah tablet rata-rata lazim? :: Dua puluh tablet
- [preparasi sediaan] Apa cara homogenkan tablet sampel? :: Gerus menjadi serbuk
- [preparasi sediaan] Apa alat bantu melarutkan zat? :: Ultrasonik atau pengocok
- [preparasi sediaan] Apa bahan sirup pengganggu analisis? :: Gula dan pewarna
- [preparasi sediaan] Apa basis menyulitkan analisis salep? :: Basis berlemak (minyak)
- [preparasi sediaan] Apa dasar kembali ke tablet? :: Bobot rata-rata tablet
- [preparasi sediaan] Apa nasib tetes awal filtrat? :: Dibuang karena adsorpsi
- [preparasi sediaan] Apa tujuan inti preparasi sampel? :: Zat masuk larutan utuh
- [keseragaman kandungan] Apa yang dinilai uji keseragaman? :: Variasi antar unit
- [keseragaman kandungan] Apa nilai penerimaan disingkat apa? :: AV (acceptance value)
- [keseragaman kandungan] Apa batas L1 nilai penerimaan? :: Umumnya lima belas
- [keseragaman kandungan] Apa cara bila zat dominan? :: Keseragaman bobot (timbang)
- [keseragaman kandungan] Apa unit diuji tahap pertama? :: Sepuluh unit pertama
- [keseragaman kandungan] Apa arti AV makin kecil? :: Makin seragam baik
- [keseragaman kandungan] Apa risiko unit tak seragam? :: Dosis pasien bervariasi
- [keseragaman kandungan] Apa arti rata-rata baik saja? :: Belum jamin seragam
- [disolusi] Apa suhu media uji disolusi? :: Tiga puluh tujuh derajat
- [disolusi] Apa alat satu uji disolusi? :: Keranjang (basket) putar
- [disolusi] Apa alat dua uji disolusi? :: Dayung (paddle) pengaduk
- [disolusi] Apa arti nilai Q disolusi? :: Persen terlarut minimal
- [disolusi] Apa jumlah unit tahap S1? :: Enam unit sediaan
- [disolusi] Apa syarat tiap unit S1? :: Minimal Q tambah lima
- [disolusi] Apa pengaruh zat tak larut? :: Tak dapat diserap
- [disolusi] Apa tindakan S1 tak memenuhi? :: Lanjut tahap berikutnya
- [spesifikasi mutu] Apa isi daftar mutu produk? :: Uji metode dan kriteria
- [spesifikasi mutu] Apa uji warna dan bentuk? :: Pemerian (organoleptik)
- [spesifikasi mutu] Apa uji tablet tahan patah? :: Kekerasan tablet (hardness)
- [spesifikasi mutu] Apa uji hilang bobot guncang? :: Kerapuhan (friabilitas)
- [spesifikasi mutu] Apa uji terurai dalam cairan? :: Waktu hancur tablet
- [spesifikasi mutu] Apa penentu lama mutu bertahan? :: Uji stabilitas (penyimpanan)
- [spesifikasi mutu] Apa singkatan hasil menyimpang batas? :: OOS (di luar spesifikasi)
- [spesifikasi mutu] Apa tindakan pertama hasil menyimpang? :: Selidiki jangan buang
