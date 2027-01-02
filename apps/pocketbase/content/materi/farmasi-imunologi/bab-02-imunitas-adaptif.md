<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan penyajian antigen melalui MHC.
- Membedakan sel T pembantu, sitotoksik, dan pengatur.
- Menjelaskan aktivasi sel B dan pembentukan antibodi.
- Menjelaskan memori imun dan dasar pemberian dosis ulang.
- Menjelaskan toleransi serta obat yang menyasar limfosit.

## Kasus pembuka

Seorang perawat baru menerima tiga dosis vaksin hepatitis B sesuai jadwal. Sebulan kemudian pemeriksaan antibodi permukaan menunjukkan angka rendah, di bawah batas yang dianggap melindungi. Ia bingung: "Saya sudah disuntik tiga kali, mengapa tubuh saya tidak membuat antibodi?" Beberapa rekannya dengan jadwal sama mendapat hasil tinggi.

Apa saja mata rantai yang harus berjalan agar suntikan berubah menjadi antibodi dan memori, dan apa yang sebaiknya dilakukan?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Imunitas adaptif", "d": "khas dan mengingat", "anak": [{"t": "Penyajian", "d": "MHC", "anak": [{"t": "APC"}]}, {"t": "Sel T", "d": "seluler", "anak": [{"t": "CD4"}]}, {"t": "Sel B", "d": "antibodi", "anak": [{"t": "Plasma"}]}, {"t": "Memori", "d": "cepat", "anak": [{"t": "Booster"}]}, {"t": "Toleransi", "d": "aman", "anak": [{"t": "Treg"}]}]}}
```

Imunitas adaptif adalah lapis pertahanan yang belajar. Berbeda dari lapis bawaan yang mengenali pola umum, lapis adaptif membuat ratusan juta reseptor berbeda sehingga hampir apa pun yang datang sudah ada yang mengenalnya. Setelah dipicu, klon yang cocok diperbanyak, bekerja, lalu sebagian tinggal sebagai ingatan.

```visual
{"id": "ciri", "jenis": "banding", "judul": "Ciri khas adaptif", "baris": ["Arti", "Akibat"], "panel": [{"judul": "Kekhasan", "nilai": ["mengenal satu sasaran", "sedikit salah"], "nada": "info"}, {"judul": "Keragaman", "nilai": ["jutaan reseptor", "siap apa pun"], "nada": "good"}, {"judul": "Memori", "nilai": ["ingat pernah bertemu", "lebih cepat"], "nada": "warn"}, {"judul": "Toleransi", "nilai": ["tak serang diri", "gagal: autoimun"], "nada": "bad"}]}
```

Ia bergantung pada dua jenis limfosit. **Sel T** mengatur dan membunuh, **sel B** membuat antibodi. Keduanya berasal dari sumsum tulang; sel T mematangkan diri di **timus**, sel B di sumsum. Mereka bertemu dan bekerja di **kelenjar getah bening** dan limpa, tempat antigen dikumpulkan dan diperlihatkan.

Bayangkan sebuah pabrik yang menyiapkan jutaan kunci berbeda sebelum tahu gembok apa yang akan datang. Sebagian besar kunci tidak pernah dipakai seumur hidup. Ketika satu gembok muncul, hanya kunci yang pas yang diperbanyak secara besar-besaran, sedangkan yang lain tetap menunggu. Itulah **seleksi klonal**: antigen tidak membentuk reseptor, melainkan memilih di antara reseptor yang sudah ada.

Keragaman reseptor dibuat dengan menyusun ulang potongan gen secara acak pada tiap limfosit yang sedang berkembang. Cara ini hemat: jumlah gen terbatas, tetapi kombinasinya hampir tak terbatas. Harga yang dibayar adalah sebagian hasil acak itu mengenali tubuh sendiri, sehingga perlu disaring ketat.

Butuh waktu untuk memperbanyak klon yang tepat, dan itulah sebabnya infeksi pertama sering terasa berat selama beberapa hari sebelum membaik. Selama jeda itu, lapis bawaan menahan serangan, lalu lapis adaptif mengambil alih dengan ketepatan yang jauh lebih tinggi.

Perbedaan kedua lapis paling terasa saat bertemu kuman yang sama dua kali. Orang yang pernah terkena campak hampir tidak akan mengulanginya, padahal sawar dan fagositnya sama seperti dulu. Yang berubah adalah isi ingatan limfositnya. Vaksin meniru pengalaman itu tanpa risiko penyakit, dengan memperkenalkan bagian kuman atau kuman yang dilemahkan.

Antigen adalah apa pun yang dapat dikenali reseptor limfosit atau antibodi, sedangkan **imunogen** adalah antigen yang sanggup memancing respons. Molekul kecil seperti banyak obat tidak imunogen sendirian, tetapi dapat menempel pada protein tubuh sehingga dikenali sebagai sesuatu yang baru. Gagasan ini membantu memahami alergi obat.

## Presentasi antigen

```visual
{"id": "saji", "jenis": "skema", "judul": "Penyajian antigen: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"antigen ditelan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ambil</text></g><g data-tip=\"dipotong jadi peptida\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Olah</text></g><g data-tip=\"di atas MHC\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sajikan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga langkah"]}, {"judul": "Ambil", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"antigen ditelan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ambil</text></g><g data-tip=\"dipotong jadi peptida\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Olah</text></g><g data-tip=\"di atas MHC\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sajikan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "warn", "butir": ["Fagosit"]}, {"judul": "Olah", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"antigen ditelan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ambil</text></g><g data-tip=\"dipotong jadi peptida\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Olah</text></g><g data-tip=\"di atas MHC\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sajikan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "info", "butir": ["Peptida"]}, {"judul": "Sajikan", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"antigen ditelan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ambil</text></g><g data-tip=\"dipotong jadi peptida\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Olah</text></g><g data-tip=\"di atas MHC\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sajikan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["MHC"]}]}
```

Sel T tidak mengenali kuman utuh. Ia hanya mengenali potongan protein, yaitu peptida, yang diperlihatkan di permukaan sel dalam alur molekul **MHC**. Pada manusia molekul ini disebut **HLA**. Proses memotong protein dan menaruh potongan pada MHC disebut penyajian antigen.

```visual
{"id": "mhc", "jenis": "banding", "judul": "MHC kelas I dan II", "baris": ["Ada pada", "Dikenali"], "panel": [{"judul": "Kelas I", "nilai": ["hampir semua sel berinti", "T CD8"], "nada": "bad"}, {"judul": "Kelas II", "nilai": ["APC khusus", "T CD4"], "nada": "info"}]}
```

**MHC kelas I** ada pada hampir semua sel berinti dan memperlihatkan potongan protein yang dibuat di dalam sel itu sendiri. Bila sel terinfeksi virus, potongan virus ikut tampil, sehingga sel T CD8 dapat menemukannya. **MHC kelas II** ada pada sel penyaji khusus dan memperlihatkan potongan dari bahan yang diambil dari luar, lalu dibaca sel T CD4.

```visual
{"id": "apc", "jenis": "pasangan", "judul": "Sel penyaji antigen", "pasangan": [{"a": "Dendritik", "b": "paling kuat untuk sel naif"}, {"a": "Makrofag", "b": "bunuh isi fagosom"}, {"a": "Sel B", "b": "minta bantuan T"}, {"a": "Sel berinti lain", "b": "MHC I saja"}, {"a": "HLA", "b": "nama MHC manusia"}]}
```

**Sel dendritik** adalah penyaji paling kuat bagi sel T yang belum pernah bertemu antigen. Ia menangkap kuman di jaringan, berpindah ke kelenjar getah bening sambil menjadi matang, lalu menunjukkan hasil tangkapannya. Sinyal dari lapis bawaan yang ia terima ikut menentukan apakah ia mengajak sel T menyerang atau mendiamkannya.

Keragaman HLA antarorang menjelaskan mengapa respons terhadap vaksin dan infeksi berbeda, mengapa transplantasi memerlukan kecocokan, dan mengapa jenis HLA tertentu berkaitan dengan penyakit autoimun atau reaksi obat berat, misalnya hubungan HLA-B*58:01 dengan reaksi berat terhadap alopurinol.

> [!klinis] Skrining HLA
> Sebelum obat tertentu, tes HLA dapat mencegah reaksi kulit berat pada populasi berisiko.

Ada pula jalan silang: sel dendritik dapat menyajikan bahan dari luar pada MHC kelas I, sehingga sel T sitotoksik bisa dibangunkan terhadap virus atau tumor yang tidak menginfeksi sel dendritik itu sendiri. Jalan ini penting bagi beberapa vaksin dan terapi kanker.

Kuman dan tumor punya cara menghindar. Sebagian virus mengurangi jumlah MHC kelas I di permukaan sel yang diinfeksinya agar tidak terlihat oleh sel sitotoksik. Sel NK, anggota lapis bawaan, mengawasi celah itu dengan menyerang sel yang kehilangan penanda diri, sehingga kedua lapis saling menutupi.

> [!warning] Vaksin hidup pada penekan imun
> Pasien dengan imunosupresi berat dapat terinfeksi oleh vaksin hidup; periksa daftar obatnya lebih dulu.

Proses memotong protein berbeda menurut asalnya. Protein yang dibuat di sitoplasma dipecah oleh proteasom, potongannya diangkut masuk ke retikulum endoplasma, lalu dipasang pada MHC kelas I. Protein yang diambil dari luar dipecah di dalam endosom asam, kemudian bertemu MHC kelas II di sana. Obat atau kuman yang mengganggu salah satu jalur ini dapat mengubah apa yang dapat dilihat sel T.

## Limfosit T

```visual
{"id": "aktif", "jenis": "skema", "judul": "Aktivasi sel T: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"MHC dan TCR\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sinyal 1</text></g><g data-tip=\"B7 dan CD28\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sinyal 2</text></g><g data-tip=\"sitokin\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sinyal 3</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga sinyal"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"MHC dan TCR\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sinyal 1</text></g><g data-tip=\"B7 dan CD28\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sinyal 2</text></g><g data-tip=\"sitokin\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sinyal 3</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Kekhasan"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"MHC dan TCR\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sinyal 1</text></g><g data-tip=\"B7 dan CD28\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sinyal 2</text></g><g data-tip=\"sitokin\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sinyal 3</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Konfirmasi"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"MHC dan TCR\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sinyal 1</text></g><g data-tip=\"B7 dan CD28\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sinyal 2</text></g><g data-tip=\"sitokin\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sinyal 3</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Arah"]}]}
```

Sel T naif butuh lebih dari satu sinyal agar aktif. Sinyal pertama berasal dari reseptor T yang mengenali peptida pada MHC. Sinyal kedua berasal dari molekul pendamping, yaitu B7 pada sel penyaji yang berikatan dengan CD28. Sinyal ketiga berupa sitokin yang menentukan arah perkembangan. Bila sinyal pertama datang tanpa sinyal kedua, sel menjadi **anergi**, tidak mau bereaksi.

Setelah aktif, sel T berkembang biak dalam jumlah besar melalui sitokin **IL-2**. Jalur di dalam sel yang memicu IL-2 melibatkan enzim kalsineurin, sasaran obat siklosporin dan takrolimus.

```visual
{"id": "subset", "jenis": "banding", "judul": "Jenis sel T", "baris": ["Sinyal utama", "Tugas"], "panel": [{"judul": "Th1", "nilai": ["IFN-gamma", "aktifkan makrofag"], "nada": "info"}, {"judul": "Th2", "nilai": ["IL-4, IL-5", "antibodi, cacing, alergi"], "nada": "warn"}, {"judul": "Th17", "nilai": ["IL-17", "neutrofil, jamur"], "nada": "good"}, {"judul": "Treg", "nilai": ["IL-10, TGF-beta", "menahan"], "nada": "bad"}]}
```

**Sel T pembantu** bertanda CD4 ibarat manajer: ia memerintahkan sel B, makrofag, dan sel T lain lewat sitokin. Arahnya menentukan jenis respons. **Th1** melawan kuman yang hidup di dalam sel, **Th2** melawan cacing tetapi juga berperan pada alergi, **Th17** mengerahkan neutrofil, dan **Treg** menahan agar respons tidak berlebihan.

```visual
{"id": "ctl", "jenis": "alur", "judul": "Cara sel T sitotoksik membunuh", "langkah": [{"t": "Kenali MHC I", "d": "peptida asing", "nada": "info"}, {"t": "Melepas perforin", "d": "lubang", "nada": "warn"}, {"t": "Granzim masuk", "d": "memicu apoptosis", "nada": "bad"}, {"t": "Sel target mati", "d": "rapi", "nada": "good"}]}
```

**Sel T sitotoksik** bertanda CD8 membunuh sel terinfeksi dan sel tumor. Ia melubangi membran dengan **perforin** lalu memasukkan **granzim** yang memicu kematian terprogram, sehingga sel mati rapi tanpa menyebarkan isi. Sel yang sama dapat membunuh banyak target berurutan.

```visual
{"id": "hiv", "jenis": "pasangan", "judul": "Akibat hilangnya sel T CD4", "pasangan": [{"a": "CD4 turun", "b": "bantuan hilang"}, {"a": "Antibodi lemah", "b": "sel B tak dibantu"}, {"a": "CD8 lelah", "b": "kurang dukungan"}, {"a": "Makrofag lemah", "b": "infeksi intrasel"}, {"a": "Infeksi oportunistik", "b": "muncul"}]}
```

Pada HIV, virus menyasar sel T CD4. Ketika jumlahnya turun, bantuan untuk sel B, sel CD8, dan makrofag ikut hilang, sehingga muncul infeksi yang jarang menyerang orang sehat.

Arah respons sangat menentukan hasil. Pada penyakit lepra, pasien dengan dominasi Th1 cenderung membatasi kuman menjadi sedikit lesi, sementara dominasi Th2 membiarkan kuman berbiak luas. Contoh ini menunjukkan bahwa bukan hanya kuat atau lemah, jenis respons yang dipilih juga berperan.

Sel T pembantu juga memberi izin kepada makrofag untuk benar-benar menghancurkan kuman yang tersembunyi di dalamnya, misalnya Mycobacterium tuberculosis. Ketika izin itu hilang, kuman yang lama tenang dapat aktif kembali.

```visual
{"id": "rasio", "jenis": "kalkulator", "judul": "Rasio CD4 terhadap CD8", "input": [{"k": "a", "l": "CD4", "v": 600, "u": "sel/uL"}, {"k": "b", "l": "CD8", "v": 400, "u": "sel/uL"}], "langkah": [], "hasil": {"l": "Rasio", "f": "a/b", "u": "", "catatan": "Rasio turun pada HIV lanjut."}, "contoh": [{"nama": "CD4 rendah", "nilai": {"a": 100, "b": 800}}]}
```

Jumlah CD4 dipakai memantau perjalanan HIV dan menentukan profilaksis terhadap infeksi oportunistik. Angkanya dibaca bersama tren dan keadaan klinis, bukan satu pemeriksaan saja.

Aktivasi yang berhasil menghasilkan ribuan turunan dari satu sel. Setelah ancaman selesai, sebagian besar mati secara teratur supaya jumlah tidak membludak, dan hanya sebagian kecil tinggal sebagai sel memori. Proses penyusutan ini sama pentingnya dengan perbanyakan; bila gagal, limfosit menumpuk dan dapat menyebabkan pembesaran kelenjar serta penyakit autoimun.

Obat imunosupresan bekerja pada titik berbeda sepanjang rantai ini: menghambat produksi IL-2, menghambat pembelahan limfosit, atau menghilangkan jenis sel tertentu. Memahami titik kerjanya memudahkan menebak infeksi apa yang mengintai pasien.

## Limfosit B

```visual
{"id": "sel_b", "jenis": "tahap", "judul": "Perjalanan sel B", "tahap": [{"label": "1", "judul": "Kenal", "nada": "info", "butir": ["reseptor B menangkap antigen"]}, {"label": "2", "judul": "Bantuan", "nada": "warn", "butir": ["sel T CD4 di kelenjar"]}, {"label": "3", "judul": "Pusat germinal", "nada": "good", "butir": ["pematangan afinitas"]}, {"label": "4", "judul": "Plasma", "nada": "good", "butir": ["pabrik antibodi"]}, {"label": "5", "judul": "Memori", "nada": "info", "butir": ["menunggu"]}]}
```

**Sel B** menangkap antigen dengan reseptor berupa antibodi di permukaannya, menelannya, lalu menyajikan potongannya pada MHC II untuk meminta bantuan sel T CD4 yang sudah aktif terhadap antigen yang sama. Dengan bantuan itu, sel B masuk ke **pusat germinal**, berkembang biak, dan mengalami dua perbaikan: **ganti kelas** antibodi dari IgM menjadi IgG, IgA, atau IgE, dan **pematangan afinitas** sehingga ikatan makin kuat.

```visual
{"id": "tsifat", "jenis": "banding", "judul": "Antigen menurut kebutuhan sel T", "baris": ["Contoh", "Hasil"], "panel": [{"judul": "T dependen", "nilai": ["protein", "memori, ganti kelas"], "nada": "good"}, {"judul": "T independen", "nilai": ["polisakarida", "IgM, lemah"], "nada": "warn"}]}
```

Antigen protein memerlukan bantuan sel T sehingga menghasilkan memori yang baik. Polisakarida kapsul bakteri dapat merangsang sel B langsung tetapi lemah, terutama pada anak kecil. Karena itu vaksin **konjugat** menempelkan polisakarida pada protein pembawa agar sel T ikut membantu.

**Sel plasma** adalah sel B yang berubah menjadi pabrik antibodi, mengeluarkan ribuan molekul per detik. Sebagian menetap di sumsum tulang dan menjaga kadar antibodi bertahun-tahun.

Sel B memakai reseptor yang sama untuk menelan antigen dan, kelak, sebagai bentuk antibodi yang dikeluarkannya. Karena itu antibodi mengenali bentuk molekul secara langsung, termasuk yang utuh di permukaan kuman, berbeda dari sel T yang hanya membaca potongan peptida pada MHC.

Pematangan afinitas berlangsung seperti seleksi alam mini. Sel B mengubah sedikit gen antibodinya, lalu yang mengikat paling kuat diberi sinyal bertahan hidup. Hasilnya, antibodi beberapa minggu setelah paparan mengikat jauh lebih erat daripada yang pertama dibuat.

Antibodi ibu yang diteruskan lewat plasenta melindungi bayi pada bulan-bulan pertama, tetapi juga dapat menetralkan vaksin tertentu bila diberikan terlalu dini. Itu salah satu alasan jadwal imunisasi disusun menurut umur.

Antibodi yang dihasilkan bekerja dengan beberapa cara: menetralkan racun dan virus sebelum menempel pada sel, menandai kuman untuk dimakan, mengaktifkan komplemen, dan membantu sel NK membunuh sel terinfeksi. Kelas antibodi menentukan tempat dan cara kerjanya, dibahas lebih rinci pada bab berikutnya.

## Memori imun

```visual
{"id": "kinetika", "jenis": "kurva", "judul": "Kadar antibodi: paparan pertama dan kedua", "kualitatif": true, "x": {"min": 0, "max": 60, "label": "Hari"}, "y": {"min": 0, "max": 100, "label": "Kadar relatif"}, "seri": [{"nama": "Pertama", "nada": "warn", "titik": [[0, 0], [5, 3], [10, 15], [15, 20], [25, 12], [30, 10]]}, {"nama": "Kedua", "nada": "good", "titik": [[30, 10], [33, 40], [36, 80], [42, 95], [60, 85]]}]}
```

Pada paparan pertama, jumlah sel khas yang cocok sangat sedikit, sehingga perlu beberapa hari sampai antibodi muncul, dan sebagian besar berupa IgM. Pada paparan ulang, sel memori sudah banyak, lebih mudah diaktifkan, dan langsung menghasilkan IgG berafinitas tinggi.

```visual
{"id": "kedua", "jenis": "banding", "judul": "Respons pertama dan ulang", "baris": ["Mula", "Antibodi utama"], "panel": [{"judul": "Pertama", "nilai": ["lambat, 5-10 hari", "IgM lalu sedikit IgG"], "nada": "warn"}, {"judul": "Ulang", "nilai": ["cepat, 1-3 hari", "IgG tinggi, lekat kuat"], "nada": "good"}]}
```

Itu alasan vaksin diberikan bertahap. Dosis pertama memperkenalkan, dosis berikutnya memperbanyak dan mematangkan sel memori. Jeda yang terlalu pendek dapat membuat respons kurang baik karena pematangan belum selesai.

```visual
{"id": "jarak", "jenis": "alur", "judul": "Jarak dosis vaksin", "langkah": [{"t": "Dosis 1", "d": "membentuk memori", "nada": "info"}, {"t": "Jeda minimal", "d": "biar matang", "nada": "warn"}, {"t": "Dosis 2", "d": "naik cepat", "nada": "good"}, {"t": "Booster", "d": "bila memudar", "nada": "info"}]}
```

```visual
{"id": "booster", "jenis": "kalkulator", "judul": "Kenaikan titer setelah booster", "input": [{"k": "a", "l": "Titer sebelum", "v": 40, "u": ""}, {"k": "b", "l": "Titer sesudah", "v": 640, "u": ""}], "langkah": [], "hasil": {"l": "Kenaikan", "f": "b/a", "u": "kali", "catatan": "Kenaikan empat kali atau lebih dianggap bermakna."}, "contoh": [{"nama": "respons lemah", "nilai": {"b": 80}}]}
```

Memori tidak sama lamanya untuk semua antigen. Antibodi dapat menurun tetapi sel memori tetap ada, sehingga booster memulihkan kadar dengan cepat. Sebagian vaksin hidup memberi perlindungan panjang, sementara vaksin yang mengandung bagian kuman sering memerlukan penguatan.

Kekebalan dapat diperoleh secara aktif, ketika tubuh sendiri membuat antibodi dan memori setelah sakit atau divaksin, atau pasif, ketika antibodi jadi diberikan dari luar. Kekebalan pasif bekerja seketika tetapi hilang dalam beberapa minggu sampai bulan karena antibodi itu dipecah dan tidak ada memori yang terbentuk. Pilihan antara keduanya bergantung pada kebutuhan: pencegahan jangka panjang atau perlindungan segera setelah terpajan.

Perlindungan kelompok muncul bila cukup banyak orang kebal sehingga kuman sulit berpindah. Orang yang tidak dapat divaksin, seperti pasien penekan imun berat, ikut terlindungi. Ambang cakupan berbeda tiap penyakit, tergantung seberapa mudah penularannya.

Orang dengan penurunan fungsi limpa atau tanpa limpa berisiko infeksi berat oleh bakteri berkapsul karena limpa menyaring darah dan tempat sel B bereaksi terhadap polisakarida. Mereka dianjurkan vaksinasi pneumokokus, meningokokus, dan Haemophilus, serta segera mencari pertolongan bila demam.

## Toleransi

```visual
{"id": "tol", "jenis": "banding", "judul": "Dua tingkat toleransi", "baris": ["Tempat", "Cara"], "panel": [{"judul": "Sentral", "nilai": ["timus, sumsum", "hapus klon berbahaya"], "nada": "info"}, {"judul": "Perifer", "nilai": ["jaringan", "anergi, Treg, hapus"], "nada": "warn"}]}
```

Reseptor yang dibuat secara acak pasti menghasilkan sebagian yang mengenali tubuh sendiri. **Toleransi** adalah cara sistem imun tidak menyerang dirinya. Di timus, sel T yang terlalu kuat mengikat antigen diri dimusnahkan, disebut seleksi negatif. Sel yang lolos diawasi lagi di jaringan.

```visual
{"id": "mekanisme", "jenis": "pasangan", "judul": "Cara menjaga toleransi", "pasangan": [{"a": "Seleksi negatif", "b": "hapus yang menyerang diri"}, {"a": "Anergi", "b": "tanpa sinyal 2 jadi lumpuh"}, {"a": "Treg", "b": "menekan aktif"}, {"a": "Ignorance", "b": "antigen tersembunyi"}, {"a": "Checkpoint", "b": "CTLA-4, PD-1 sebagai rem"}]}
```

Selain itu ada **checkpoint**, molekul rem seperti CTLA-4 dan PD-1 yang meredakan respons setelah tugas selesai. Tumor memanfaatkan rem ini untuk menghindar; obat penghambat checkpoint melepaskan rem sehingga sel T menyerang tumor, tetapi dapat menimbulkan radang pada organ lain.

```visual
{"id": "obat", "jenis": "banding", "judul": "Obat yang menyasar adaptif", "baris": ["Sasaran", "Catatan"], "panel": [{"judul": "Siklosporin, takrolimus", "nilai": ["kalsineurin", "nefrotoksik"], "nada": "warn"}, {"judul": "Mikofenolat", "nilai": ["sintesis purin", "limfosit"], "nada": "info"}, {"judul": "Rituksimab", "nilai": ["CD20 sel B", "infeksi, HBV"], "nada": "bad"}, {"judul": "Anti PD-1", "nilai": ["lepas rem T", "efek imun"], "nada": "good"}]}
```

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Algoritma infeksi berulang", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Kuman yang berulang?", "opsi": [{"t": "Bakteri bernapsul", "ke": "b"}, {"t": "Virus, jamur, TB", "ke": "t"}, {"t": "Keduanya sejak bayi", "ke": "s"}]}, "b": {"hasil": "Curiga antibodi", "alasan": "Periksa imunoglobulin.", "nada": "warn"}, "t": {"hasil": "Curiga sel T", "alasan": "Periksa CD4, HIV.", "nada": "bad"}, "s": {"hasil": "Curiga gabungan", "alasan": "Rujuk cepat.", "nada": "bad"}}}
```

Gagalnya toleransi menjadi dasar penyakit autoimun. Sebaliknya, toleransi yang berlebihan terhadap tumor atau kuman memungkinkan keduanya bertahan.

Toleransi juga dipelajari terhadap sesuatu yang datang dari luar. Makanan dan bakteri usus terus masuk, tetapi tidak memicu serangan karena sel pengatur dan lingkungan usus mendorong ketenangan. Bila keseimbangan ini terganggu, dapat timbul penyakit radang usus atau alergi makanan. Imunoterapi alergen memanfaatkan gagasan yang sama: paparan bertahap dalam dosis terkendali mengarahkan respons dari alergi menuju toleransi.

Penghambat checkpoint membawa sisi lain. Ketika rem dilepas untuk menyerang tumor, sel T dapat pula menyerang kulit, usus, kelenjar tiroid, atau paru. Gejala baru pada pasien yang mendapat obat ini ditanggapi serius walaupun muncul berminggu-minggu setelah dosis terakhir.

## Penerapan: kembali ke perawat yang tidak membentuk antibodi

Rantai dari suntikan ke antibodi panjang: vaksin harus tersimpan baik dan disuntikkan dengan benar, antigen harus diambil sel penyaji, sel T CD4 harus mengenal potongannya pada HLA orang tersebut, lalu sel B mendapat bantuan. Sebagian orang secara genetik kurang cocok menyajikan antigen itu; faktor usia lanjut, obesitas, merokok, dan penekan imun juga mengurangi respons.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: vaksin hepatitis B gagal", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Perawat sudah 3 dosis vaksin hepatitis B, anti-HBs rendah. Langkah berikut?", "opsi": [{"t": "Periksa HBsAg lalu ulang seri", "ke": "b"}, {"t": "Anggap aman", "ke": "x1"}, {"t": "Ganti dengan antibiotik", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Tanpa antibodi cukup, belum terbukti terlindung.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Antibiotik tak bekerja pada virus.", "nada": "bad"}, "b": {"tanya": "Setelah seri ulang tetap rendah?", "opsi": [{"t": "Catat non responder, rencana profilaksis pascapajanan", "ke": "c"}, {"t": "Suntik tanpa henti", "ke": "x3"}]}, "x3": {"hasil": "Keliru", "alasan": "Tidak ada gunanya berulang tanpa batas.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Non responder diberi imunoglobulin bila terpajan.", "nada": "good"}}}
```

Langkah praktisnya memeriksa apakah ia sedang terinfeksi, mengulang seri vaksin, memeriksa antibodi lagi, dan bila tetap tidak responsif mencatatnya serta menyiapkan rencana bila terpajan, termasuk imunoglobulin.

Penting juga menjelaskan kepada pasien bahwa hasil antibodi rendah bukan berarti vaksinnya palsu atau tubuhnya rusak. Sebagian orang memang memerlukan lebih banyak dosis, sebagian kecil tidak pernah merespons. Yang menentukan adalah langkah pencegahan setelahnya, termasuk kehati-hatian kerja dan akses cepat ke profilaksis bila tertusuk jarum.

Rantai panjang itu juga menjelaskan mengapa satu penyebab jarang cukup untuk menjelaskan kegagalan respons. Bisa jadi vaksin tersimpan salah, suntikan diberikan di tempat yang kurang tepat, atau tubuh penerima memang sulit mengenali antigennya. Menelusuri satu per satu lebih berguna daripada langsung menyimpulkan bahwa vaksinnya buruk. Catatan suhu lemari pendingin, lot vaksin, teknik penyuntikan, dan riwayat kesehatan penerima diperiksa bersama.

Dengan cara berpikir itu, angka antibodi diperlakukan sebagai satu petunjuk di antara banyak, dan keputusan berikutnya disesuaikan dengan risiko pekerjaan orang yang bersangkutan.

## Sudut Dokter

Dokter yang menemukan infeksi berulang menanyakan jenis kuman dan sejak kapan. Bakteri berkapsul mengarah pada masalah antibodi, virus dan jamur oportunis mengarah pada sel T. Pada pasien penekan imun, vaksin hidup dihindari dan jadwal vaksin dinilai sebelum terapi dimulai.

## Sudut Apoteker

Apoteker memantau obat imunosupresan, kadarnya bila diperlukan, dan interaksi yang mengubahnya, memastikan rantai dingin vaksin, mencatat dosis dan tanggal, serta mengingatkan pasien menunda vaksin hidup selama terapi penekan imun.

## Pola kasus high-yield {highyield}

- MHC I untuk CD8, MHC II untuk CD4.
- Sinyal kedua mencegah anergi salah sasaran.
- HIV menyasar CD4.
- Vaksin konjugat untuk polisakarida.
- Respons ulang cepat dan IgG tinggi.
- Vaksin hidup dihindari pada imunosupresi.

## Flashcard {kartu}

- [presentasi antigen] Apa nama MHC pada manusia? :: HLA (human leukocyte antigen)
- [presentasi antigen] Apa sel T pembaca MHC kelas I? :: Sel T CD8 sitotoksik
- [presentasi antigen] Apa sel T pembaca MHC kelas II? :: Sel T CD4 pembantu
- [presentasi antigen] Apa penyaji terkuat untuk sel naif? :: Sel dendritik (profesional)
- [presentasi antigen] Apa yang dibaca reseptor sel T? :: Peptida pada molekul MHC
- [presentasi antigen] Apa MHC yang ada di sel berinti? :: MHC kelas I
- [presentasi antigen] Apa tes sebelum obat alopurinol berisiko? :: HLA-B*58:01 (skrining)
- [presentasi antigen] Apa tempat pertemuan antigen dan limfosit? :: Kelenjar getah bening
- [limfosit T] Apa molekul pendamping sinyal kedua? :: B7 dengan CD28
- [limfosit T] Apa sel yang tak merespons tanpa sinyal kedua? :: Sel anergi (lumpuh)
- [limfosit T] Apa sitokin pertumbuhan sel T? :: IL-2 (interleukin 2)
- [limfosit T] Apa protein pelubang dari sel sitotoksik? :: Perforin (lubang membran)
- [limfosit T] Apa enzim pemicu apoptosis target? :: Granzim (protease)
- [limfosit T] Apa subset pelawan kuman intrasel? :: Sel Th1 (IFN-gamma)
- [limfosit T] Apa subset berperan pada alergi? :: Sel Th2 (IL-4)
- [limfosit T] Apa sasaran utama virus HIV? :: Sel T CD4
- [limfosit B] Apa sel B pabrik antibodi? :: Sel plasma (pabrik)
- [limfosit B] Apa tempat pematangan afinitas sel B? :: Pusat germinal (germinal center)
- [limfosit B] Apa perubahan antibodi IgM menjadi IgG? :: Ganti kelas (class switching)
- [limfosit B] Apa antigen yang butuh bantuan T? :: Antigen protein (T dependen)
- [limfosit B] Apa vaksin polisakarida berprotein pembawa? :: Vaksin konjugat (terikat protein)
- [limfosit B] Apa antibodi pertama pada paparan baru? :: IgM (imunoglobulin M)
- [limfosit B] Apa organ tempat sel B matang? :: Sumsum tulang (bone marrow)
- [limfosit B] Apa organ tempat sel T matang? :: Timus (thymus)
- [memori imun] Apa sifat respons paparan kedua? :: Lebih cepat dan kuat
- [memori imun] Apa antibodi utama respons ulang? :: IgG berafinitas tinggi
- [memori imun] Apa tujuan dosis penguat vaksin? :: Memulihkan kadar antibodi
- [memori imun] Apa kenaikan titer bermakna umumnya? :: Empat kali atau lebih
- [memori imun] Apa jenis vaksin berlindung lama? :: Vaksin hidup (dilemahkan)
- [memori imun] Apa sel yang bertahan menunggu antigen? :: Sel memori (T dan B)
- [memori imun] Apa risiko jarak dosis terlalu pendek? :: Pematangan belum selesai
- [memori imun] Apa rencana bagi non responder terpajan? :: Imunoglobulin (antibodi jadi)
- [toleransi] Apa tempat seleksi negatif sel T? :: Timus (toleransi sentral)
- [toleransi] Apa proses hapus klon penyerang diri? :: Seleksi negatif (klon dihapus)
- [toleransi] Apa sel penekan respons imun? :: Sel T regulator (Treg)
- [toleransi] Apa molekul rem sasaran obat kanker? :: PD-1 dan CTLA-4
- [toleransi] Apa akibat gagalnya toleransi diri? :: Penyakit autoimun (menyerang diri)
- [toleransi] Apa sasaran obat siklosporin dan takrolimus? :: Kalsineurin (enzim sel T)
- [toleransi] Apa sel sasaran rituksimab (anti CD20)? :: Limfosit B (CD20)
- [toleransi] Apa risiko vaksin pada imunosupresi? :: Vaksin hidup dapat menginfeksi
