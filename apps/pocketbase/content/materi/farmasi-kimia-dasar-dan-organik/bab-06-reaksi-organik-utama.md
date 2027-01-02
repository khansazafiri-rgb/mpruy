<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Mengenali nukleofil, elektrofil, dan gugus lepas.
- Membedakan SN1, SN2, E1, dan E2.
- Menjelaskan adisi pada ikatan rangkap.
- Mengikuti oksidasi dan reduksi gugus organik.
- Menjelaskan substitusi aromatik dan arahnya.

## Kasus pembuka

Seorang pasien menjalani kemoterapi dengan obat golongan pengalkil. Ia bertanya mengapa obat yang sama bisa membunuh sel kanker sekaligus membuat rambutnya rontok dan sel darahnya turun.

Reaksi kimia apa yang terjadi antara obat itu dan DNA, dan mengapa tidak hanya sel kanker yang terkena?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Reaksi organik", "d": "pasangan elektron", "anak": [{"t": "Substitusi", "d": "ganti", "anak": [{"t": "SN1, SN2"}]}, {"t": "Eliminasi", "d": "lepas", "anak": [{"t": "E1, E2"}]}, {"t": "Adisi", "d": "tambah", "anak": [{"t": "Pi"}]}, {"t": "Redoks", "d": "oksigen/H", "anak": [{"t": "Alkohol"}]}, {"t": "Aromatik", "d": "cincin", "anak": [{"t": "Elektrofil"}]}]}}
```

Hampir semua reaksi organik dapat dibaca sebagai perpindahan pasangan elektron dari tempat yang kaya ke tempat yang miskin. Dengan mengenali pelakunya, puluhan reaksi dapat diringkas menjadi beberapa pola.

```visual
{"id": "pelaku", "jenis": "pasangan", "judul": "Pelaku reaksi", "pasangan": [{"a": "Nukleofil", "b": "kaya elektron, pemberi"}, {"a": "Elektrofil", "b": "miskin elektron, penerima"}, {"a": "Gugus lepas", "b": "keluar membawa elektron"}, {"a": "Karbokation", "b": "karbon bermuatan positif"}, {"a": "Radikal", "b": "elektron tak berpasangan"}]}
```

Panah lengkung pada mekanisme selalu berangkat dari pasangan elektron menuju tempat yang menerimanya. Muatan total harus tetap sama sebelum dan sesudah tiap langkah.

Ada tiga pertanyaan yang menyelesaikan sebagian besar soal reaksi. Siapa yang kaya elektron, siapa yang miskin, dan gugus apa yang bisa pergi membawa pasangan elektron. Setelah ketiganya dikenali, barulah dipikirkan apakah hasilnya penggantian, pelepasan, atau penambahan.

Tidak semua reaksi yang mungkin di atas kertas berlangsung cukup cepat. Energi penghalang, pelarut, suhu, dan kepekatan menentukan jalan mana yang dipilih. Karena itu satu pasangan bahan dapat menghasilkan campuran, dan pekerjaan kimiawan adalah mengatur keadaan agar hasil yang diinginkan menang.

Pelarut memberi pengaruh besar. Pelarut polar berproton menstabilkan ion sehingga mendukung jalur lewat karbokation, sedangkan pelarut polar tanpa proton membiarkan nukleofil lebih bebas sehingga SN2 berlangsung cepat.

Kekuatan nukleofil dan kekuatan basa sering berjalan seiring tetapi tidak sama. Ion iodida adalah nukleofil yang baik walaupun basanya lemah, sedangkan ion besar yang sangat basa justru sulit mendekati karbon.

Bayangkan reaksi sebagai pertukaran tempat duduk. Nukleofil ingin duduk, gugus lepas harus berdiri dan pergi. Kalau keduanya terjadi bersamaan, itu jalur serentak. Kalau gugus lama berdiri dulu dan kursinya kosong sebentar sebelum penghuni baru datang, itu jalur lewat karbokation. Gambaran ini sederhana tetapi cukup untuk menebak pengaruh ukuran gugus di sekitarnya.

Energi juga menentukan arah. Reaksi cenderung berjalan menuju hasil yang lebih stabil, tetapi kecepatan ditentukan puncak energi yang harus dilewati. Katalis menurunkan puncak itu tanpa ikut terpakai, sehingga reaksi yang sangat lambat menjadi berguna. Enzim di tubuh adalah katalis yang luar biasa selektif.

Penulisan mekanisme dengan panah lengkung bukan hiasan. Ia memaksa kita menyebut dari mana setiap pasangan elektron berasal dan ke mana perginya. Bila sebuah panah berangkat dari muatan positif atau dari atom hidrogen, hampir pasti ada yang salah. Kebiasaan memeriksa muatan dan jumlah ikatan sesudah tiap langkah mencegah kesalahan berantai.

Saat menghadapi soal baru, tulis dulu struktur bahan dengan jelas, tandai pasangan bebas dan ikatan yang polar, lalu baru tentukan pelakunya. Terburu-buru memilih nama mekanisme sebelum melihat struktur adalah sumber kesalahan yang paling sering.

## Substitusi nukleofilik

```visual
{"id": "sn1", "jenis": "skema", "judul": "Mekanisme SN1: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"pergi dulu\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Gugus lepas</text></g><g data-tip=\"antara\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Karbokation</text></g><g data-tip=\"masuk\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Nukleofil</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Dua tahap"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"pergi dulu\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Gugus lepas</text></g><g data-tip=\"antara\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Karbokation</text></g><g data-tip=\"masuk\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Nukleofil</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "bad", "butir": ["Tahap lambat"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"pergi dulu\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Gugus lepas</text></g><g data-tip=\"antara\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Karbokation</text></g><g data-tip=\"masuk\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Nukleofil</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Datar"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"pergi dulu\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Gugus lepas</text></g><g data-tip=\"antara\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Karbokation</text></g><g data-tip=\"masuk\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Nukleofil</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Dua sisi"]}]}
```

```visual
{"id": "sn", "jenis": "banding", "judul": "SN1 dan SN2", "baris": ["Tahap", "Substrat"], "panel": [{"judul": "SN1", "nilai": ["dua, lewat karbokation", "tersier"], "nada": "warn"}, {"judul": "SN2", "nilai": ["satu, serentak", "metil, primer"], "nada": "good"}]}
```

Pada **substitusi nukleofilik**, nukleofil menggantikan gugus lepas pada karbon jenuh. **SN2** berlangsung serentak: nukleofil datang dari sisi belakang sehingga konfigurasi terbalik, dan lajunya bergantung pada kadar keduanya. **SN1** berlangsung dua tahap lewat karbokation yang datar, sehingga hasilnya cenderung campuran kedua bentuk dan lajunya hanya bergantung pada substrat.

```visual
{"id": "lepas", "jenis": "tahap", "judul": "Kemampuan gugus lepas", "tahap": [{"label": "1", "judul": "Baik", "nada": "good", "butir": ["I-, Br-, tosilat"]}, {"label": "2", "judul": "Sedang", "nada": "warn", "butir": ["Cl-"]}, {"label": "3", "judul": "Buruk", "nada": "bad", "butir": ["OH-, NH2-"]}]}
```

```visual
{"id": "kalk_laju", "jenis": "kalkulator", "judul": "Laju SN2 relatif", "input": [{"k": "s", "l": "Kadar substrat kali", "v": 2, "u": ""}, {"k": "n", "l": "Kadar nukleofil kali", "v": 2, "u": ""}], "langkah": [], "hasil": {"l": "Laju", "f": "s*n", "u": "kali", "catatan": "SN2 orde dua."}, "contoh": [{"nama": "substrat 3x", "nilai": {"s": 3, "n": 1}}]}
```

Kestabilan karbokation naik dari metil, primer, sekunder, ke tersier. Sebaliknya, halangan ruang membuat karbon tersier sulit diserang langsung.

Contoh sederhana: bromometana dengan ion hidroksida menghasilkan metanol lewat SN2 dalam satu tahap. Tersier-butil bromida dalam air bereaksi lewat karbokation menjadi tersier-butil alkohol. Dua reaksi dengan hasil serupa berjalan dengan cara yang sangat berbeda, dan perbedaan itu terlihat dari pengaruh kadar terhadap lajunya.

Di tubuh, substitusi terjadi ketika glutation menyerang zat elektrofil hasil metabolisme dan menggantikan gugus lepasnya. Reaksi ini mengamankan zat reaktif sebelum sempat menyerang protein atau DNA.

```visual
{"id": "tanya", "jenis": "alur", "judul": "Tiga pertanyaan", "langkah": [{"t": "Siapa kaya elektron?", "d": "nukleofil", "nada": "good"}, {"t": "Siapa miskin elektron?", "d": "elektrofil", "nada": "warn"}, {"t": "Apa yang bisa pergi?", "d": "gugus lepas", "nada": "bad"}]}
```

```visual
{"id": "pelarut", "jenis": "banding", "judul": "Pengaruh pelarut", "baris": ["Jalur didukung"], "panel": [{"judul": "Polar berproton (air, alkohol)", "nilai": ["SN1"], "nada": "warn"}, {"judul": "Polar tanpa proton (aseton, DMSO)", "nilai": ["SN2"], "nada": "good"}]}
```

Memahami pengaruh pelarut membantu menjelaskan mengapa resep percobaan sangat rinci soal medium. Mengganti pelarut dapat mengubah hasil utama walaupun bahan lain sama persis.

Konsekuensi stereokimia dari bab sebelumnya muncul di sini. Bila karbon yang bereaksi adalah pusat kiral, jalur serentak membalik susunannya, sedangkan jalur lewat karbokation cenderung menghasilkan campuran karena kation datar dapat diserang dari kedua sisi. Pengamatan putaran optik dahulu dipakai untuk membuktikan mekanisme ini.

Gugus hidroksil adalah gugus lepas yang buruk. Kimiawan mengubahnya lebih dulu menjadi bentuk yang mudah pergi, misalnya dengan memberi proton dalam suasana asam sehingga yang pergi adalah air, atau mengubahnya menjadi ester sulfonat. Sel juga melakukan hal serupa dengan menempelkan gugus fosfat.

Di kehidupan sel, penempelan gugus metil pada DNA dan protein juga merupakan substitusi nukleofilik, dengan molekul pembawa metil sebagai elektrofil. Reaksi yang sama polanya dipakai untuk mengatur gen, sekaligus dapat dirusak oleh bahan kimia pengalkil dari luar.

Sebagai latihan, bandingkan bromometana, bromoetana, dan tersier-butil bromida dengan pereaksi yang sama. Perubahan hasil dari satu ke yang lain menunjukkan bagaimana ukuran gugus menggeser jalan reaksi dari penggantian serentak menuju pelepasan atau jalur lewat kation.

## Eliminasi

```visual
{"id": "elim", "jenis": "banding", "judul": "E1 dan E2", "baris": ["Tahap", "Disukai"], "panel": [{"judul": "E1", "nilai": ["dua tahap", "tersier, basa lemah, panas"], "nada": "warn"}, {"judul": "E2", "nilai": ["satu tahap", "basa kuat"], "nada": "good"}]}
```

**Eliminasi** melepas dua gugus dari karbon bertetangga sehingga terbentuk ikatan rangkap. **E2** serentak dengan basa kuat, sedangkan **E1** lewat karbokation dan bersaing dengan SN1.

```visual
{"id": "saingan", "jenis": "alur", "judul": "Substitusi atau eliminasi", "langkah": [{"t": "Basa kecil nukleofilik", "d": "cenderung substitusi", "nada": "good"}, {"t": "Basa besar, kuat", "d": "cenderung eliminasi", "nada": "warn"}, {"t": "Suhu tinggi", "d": "mendorong eliminasi", "nada": "bad"}, {"t": "Substrat tersier", "d": "SN2 terhalang", "nada": "info"}]}
```

```visual
{"id": "zaitsev", "jenis": "pasangan", "judul": "Aturan arah reaksi", "pasangan": [{"a": "Zaitsev", "b": "alkena lebih tersubstitusi"}, {"a": "Markovnikov", "b": "H ke karbon berH lebih banyak"}, {"a": "Anti-Markovnikov", "b": "dengan peroksida pada HBr"}, {"a": "Hofmann", "b": "basa besar, alkena kurang tersubstitusi"}, {"a": "Karbokation", "b": "tersier lebih stabil"}]}
```

Umumnya terbentuk alkena yang lebih tersubstitusi karena lebih stabil (**aturan Zaitsev**), kecuali basa besar yang lebih mudah mengambil proton di tempat terbuka.

Eliminasi juga terjadi pada sebagian obat saat disimpan atau dipanaskan, misalnya pelepasan air dari alkohol tertentu dalam suasana asam. Hasil urai seperti ini dapat tidak aktif atau mengiritasi, sehingga uji stabilitas sediaan mencarinya.

Posisi proton yang diambil harus bertetangga dengan karbon pembawa gugus lepas. Pada E2, proton dan gugus lepas sebaiknya berlawanan arah dalam ruang, sehingga bentuk molekul ikut menentukan hasil.

Membedakan empat mekanisme lebih mudah bila dibuat peta dua sumbu: jumlah tahap dan jenis hasil. Satu tahap dengan penggantian adalah SN2, dua tahap dengan penggantian adalah SN1, satu tahap dengan pelepasan adalah E2, dan dua tahap dengan pelepasan adalah E1. Angka satu dan dua pada namanya merujuk pada jumlah molekul yang terlibat di tahap penentu laju, bukan jumlah tahap.

Perbedaan ini sering dikacaukan. SN1 memiliki dua tahap tetapi disebut satu karena hanya substrat yang berperan pada tahap lambat. SN2 memiliki satu tahap tetapi disebut dua karena substrat dan nukleofil bertemu pada tahap itu.

Memilih keadaan reaksi adalah soal pertukaran: suhu lebih tinggi mempercepat tetapi mendorong eliminasi dan hasil samping; basa lebih kuat mempercepat pelepasan proton tetapi juga dapat merusak gugus lain yang peka. Karena itu satu molekul besar dengan banyak gugus memerlukan pereaksi yang jauh lebih selektif daripada latihan di buku.

Secara praktis, uji laboratorium untuk memastikan reaksi selesai memakai kromatografi lapis tipis: noda bahan awal hilang dan noda produk muncul. Tanpa pemantauan, reaksi yang dihentikan terlalu cepat menyisakan bahan, dan yang dibiarkan terlalu lama menumpuk hasil samping.

Pada alkena yang tidak simetris, coba gambar kedua kemungkinan kation lalu pilih yang lebih stabil. Aturan arah tidak perlu dihafal sebagai kalimat bila alasan kestabilannya sudah dipahami.

## Adisi

```visual
{"id": "adisi", "jenis": "skema", "judul": "Adisi elektrofilik: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"kaya elektron\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ikatan pi</text></g><g data-tip=\"menyerang\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Elektrofil</text></g><g data-tip=\"melengkapi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Nukleofil</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Dua langkah"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"kaya elektron\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ikatan pi</text></g><g data-tip=\"menyerang\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Elektrofil</text></g><g data-tip=\"melengkapi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Nukleofil</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Sasaran"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"kaya elektron\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ikatan pi</text></g><g data-tip=\"menyerang\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Elektrofil</text></g><g data-tip=\"melengkapi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Nukleofil</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "bad", "butir": ["Karbokation"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"kaya elektron\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ikatan pi</text></g><g data-tip=\"menyerang\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Elektrofil</text></g><g data-tip=\"melengkapi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Nukleofil</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Produk jenuh"]}]}
```

Ikatan pi kaya elektron sehingga menyerang elektrofil. Pada adisi asam halida, proton masuk lebih dulu membentuk karbokation paling stabil, lalu halida melengkapi. Inilah penjelasan **aturan Markovnikov**.

```visual
{"id": "adisi_tbl", "jenis": "banding", "judul": "Jenis adisi", "baris": ["Hasil"], "panel": [{"judul": "Hidrogen + katalis", "nilai": ["alkana"], "nada": "good"}, {"judul": "HX", "nilai": ["alkil halida"], "nada": "warn"}, {"judul": "Air + asam", "nilai": ["alkohol"], "nada": "info"}, {"judul": "Br2", "nilai": ["dibromida; warna coklat hilang"], "nada": "bad"}]}
```

Hilangnya warna larutan brom adalah uji sederhana adanya ikatan rangkap. Hidrogenasi memerlukan katalis logam dan mengubah alkena menjadi alkana.

Pada karbonil, adisi dimulai oleh nukleofil yang menyerang karbon, kebalikan dari alkena.

Adisi hidrogen pada minyak nabati mengubah lemak tak jenuh menjadi lebih padat. Adisi oksigen pada ikatan rangkap dapat membentuk epoksida, cincin tiga anggota yang tegang dan reaktif. Sebagian zat karsinogen menjadi berbahaya setelah diubah tubuh menjadi epoksida yang menyerang DNA.

Polimerisasi juga adisi berulang, dipakai untuk membuat plastik alat kesehatan dan bahan pelapis tablet.

Penataan ulang karbokation dapat terjadi: hidrogen atau gugus alkil berpindah agar terbentuk kation yang lebih stabil. Akibatnya produk kadang tidak sesuai posisi semula, sebuah petunjuk kuat bahwa reaksi berlangsung lewat karbokation.

Adisi brom pada alkena berlangsung lewat ion bromonium, sehingga dua atom brom masuk dari sisi berlawanan. Pola seperti ini menunjukkan bahwa bentuk hasil reaksi membawa jejak jalannya.

Karbonil yang diserang nukleofil membentuk zat antara bermuatan negatif pada oksigen. Bila tidak ada gugus yang bisa pergi, hasilnya adisi; bila ada, ikatan rangkap terbentuk kembali sambil gugus itu lepas, menghasilkan substitusi pada karbonil. Inilah perbedaan mendasar antara reaksi aldehida atau keton dan reaksi turunan asam.

Adisi juga dapat berlangsung lewat radikal, terutama bila ada peroksida atau cahaya. Jalur ini membalik arah penambahan HBr dan menjadi pengingat bahwa zat pengotor kecil dapat mengubah hasil reaksi secara nyata.

## Oksidasi dan reduksi organik

```visual
{"id": "tingkat", "jenis": "alur", "judul": "Tangga oksidasi karbon", "langkah": [{"t": "Alkana", "d": "", "nada": "info"}, {"t": "Alkohol", "d": "", "nada": "good"}, {"t": "Aldehida", "d": "", "nada": "warn"}, {"t": "Asam karboksilat", "d": "", "nada": "bad"}]}
```

Dalam kimia organik, **oksidasi** berarti bertambahnya ikatan ke oksigen atau berkurangnya ikatan ke hidrogen, dan **reduksi** sebaliknya.

```visual
{"id": "redoks", "jenis": "banding", "judul": "Oksidasi dan reduksi organik", "baris": ["Pereaksi contoh", "Hasil"], "panel": [{"judul": "Oksidasi", "nilai": ["permanganat, dikromat", "aldehida, keton, asam"], "nada": "bad"}, {"judul": "Reduksi lembut", "nilai": ["NaBH4", "alkohol dari karbonil"], "nada": "good"}, {"judul": "Reduksi kuat", "nilai": ["LiAlH4", "alkohol dari ester"], "nada": "warn"}]}
```

Alkohol primer dapat dioksidasi menjadi aldehida dan terus menjadi asam, sehingga untuk berhenti di aldehida diperlukan pereaksi lembut. Alkohol sekunder berhenti di keton. Tubuh melakukan reaksi serupa dengan enzim dehidrogenase dan sitokrom P450.

```visual
{"id": "kalk_rendemen", "jenis": "kalkulator", "judul": "Rendemen bertahap", "input": [{"k": "a", "l": "Tahap 1", "v": 80, "u": "%"}, {"k": "b", "l": "Tahap 2", "v": 50, "u": "%"}], "langkah": [], "hasil": {"l": "Total", "f": "a*b/100", "u": "%", "catatan": "Rendemen total perkalian tiap tahap."}, "contoh": [{"nama": "tiga tahap 90%", "nilai": {"a": 90, "b": 81}}]}
```

Di laboratorium, pemilihan pereaksi menentukan seberapa jauh reaksi berjalan. Untuk mereduksi ester menjadi alkohol dibutuhkan pereaksi kuat yang harus ditangani tanpa air, sedangkan aldehida dapat direduksi dengan pereaksi lembut yang aman dalam alkohol. Selektivitas seperti ini penting bila molekul punya beberapa gugus dan hanya satu yang boleh berubah.

Etanol dalam tubuh dioksidasi dua tahap, menjadi asetaldehida lalu asetat. Metanol mengalami jalur sama tetapi menghasilkan format yang beracun, sehingga pengobatannya menghambat enzim pertama agar metanol dibuang utuh.

Pada bangku laboratorium, reaksi oksidasi dapat diikuti lewat perubahan warna. Kalium dikromat berubah dari jingga menjadi hijau saat mereduksi diri, dan kalium permanganat ungu memudar. Perubahan warna itu pernah dipakai pada alat uji napas alkohol generasi awal.

Reduksi gugus nitro menjadi amina adalah jalur umum membuat amina aromatik, bahan awal banyak obat, termasuk golongan sulfonamida dan anestetik lokal tertentu.

Reaksi redoks juga dipakai pada pengujian mutu: banyak penetapan kadar antioksidan dan vitamin mengukur seberapa banyak pereaksi pengoksidasi yang habis. Zat pereduksi lain di dalam sampel dapat ikut bereaksi dan membuat hasil terlalu tinggi, sehingga kekhususan metode perlu diperiksa.

Dalam tubuh, alkohol dehidrogenase dan aldehida dehidrogenase memakai molekul pembawa elektron yang sama, sehingga minum alkohol berlebih menggeser keseimbangan pembawa tersebut dan ikut menghambat jalur metabolisme lain, salah satunya pembentukan gula di hati.

Ukuran keberhasilan reaksi bukan hanya rendemen, tetapi juga kemurnian dan kemudahan memisahkan hasil. Rute yang rendemennya sedikit lebih kecil tetapi bersih sering dipilih pabrik daripada rute yang menghasilkan banyak pengotor mirip.

## Substitusi aromatik

```visual
{"id": "sear", "jenis": "alur", "judul": "Substitusi aromatik elektrofilik", "langkah": [{"t": "Elektrofil diaktifkan", "d": "", "nada": "info"}, {"t": "Menyerang cincin", "d": "aromatik hilang sementara", "nada": "bad"}, {"t": "Kation arenium", "d": "", "nada": "warn"}, {"t": "Proton lepas", "d": "aromatik pulih", "nada": "good"}]}
```

Cincin benzena kaya elektron tetapi stabil, sehingga diserang elektrofil kuat lalu mengembalikan aromatisitasnya dengan melepas proton. Hasilnya penggantian, bukan penambahan.

```visual
{"id": "arah", "jenis": "banding", "judul": "Arah substituen", "baris": ["Posisi baru"], "panel": [{"judul": "OH, NH2, alkil", "nilai": ["orto dan para"], "nada": "good"}, {"judul": "Halogen", "nilai": ["orto para, tetapi melambat"], "nada": "info"}, {"judul": "NO2, COOH, C=O", "nilai": ["meta, melambat"], "nada": "bad"}]}
```

Contohnya nitrasi, halogenasi, sulfonasi, dan reaksi Friedel-Crafts. Gugus yang sudah ada menentukan posisi dan kecepatan substitusi berikutnya.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Mekanisme mana?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Substrat tersier?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"tanya": "Basa kuat?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "E2", "alasan": "Eliminasi.", "nada": "warn"}, "e": {"hasil": "SN1 atau E1", "alasan": "Panas condong E1.", "nada": "info"}, "c": {"tanya": "Nukleofil baik dan basa lemah?", "opsi": [{"t": "Ya", "ke": "f"}, {"t": "Tidak", "ke": "g"}]}, "f": {"hasil": "SN2", "alasan": "Serentak.", "nada": "good"}, "g": {"hasil": "Lihat basa dan suhu", "alasan": "Bisa E2.", "nada": "warn"}}}
```

> [!klinis] Obat pengalkil
> Reaksi yang membentuk ikatan kovalen dengan DNA tidak pilih-pilih sempurna, sehingga jaringan cepat membelah ikut terdampak.

> [!warning] Pereaksi berbahaya
> Banyak pereaksi organik beracun atau reaktif terhadap air; penanganannya mengikuti lembar keselamatan.

Banyak obat dibuat lewat substitusi aromatik bertahap, sehingga urutan memasukkan gugus menentukan hasil. Bila gugus pengarah meta dipasang dulu, gugus berikutnya masuk ke meta; bila urutannya dibalik, isomer lain yang terbentuk. Perencanaan sintesis pada dasarnya adalah merancang urutan ini.

Gugus yang menyumbang elektron membuat cincin lebih reaktif, gugus yang menarik elektron membuatnya lambat. Sifat ini juga memengaruhi bagaimana enzim hati menghidroksilasi cincin obat, biasanya di posisi yang paling kaya elektron dan terbuka.

Friedel-Crafts memerlukan katalis asam Lewis untuk membuat elektrofil yang cukup kuat, dan cincin yang sudah membawa gugus penarik elektron kuat biasanya tidak bereaksi. Pengetahuan batasan seperti ini menghemat waktu dan bahan di laboratorium.

Substitusi nukleofilik pada cincin aromatik juga ada, tetapi memerlukan gugus penarik elektron kuat di posisi yang tepat, sehingga lebih jarang daripada substitusi elektrofilik.

Sintesis parasetamol dapat dipakai sebagai rangkuman: fenol dinitrasi, gugus nitro direduksi menjadi amina, lalu amina diasetilasi menjadi amida. Tiga reaksi dari bab ini dan bab sebelumnya bertemu dalam satu jalur, dan urutan serta kemurnian tiap tahap menentukan mutu produk akhir.

Ringkasnya, mengenali pola reaksi memberi kemampuan menebak: apa yang akan diserang, apa yang akan lepas, dan apa yang tersisa. Kemampuan itu dipakai lagi saat mempelajari metabolisme obat, penguraian sediaan, dan cara kerja obat yang berikatan kovalen.

Dengan begitu, reaksi di buku berhubungan langsung dengan peristiwa di bangsal: ikatan yang terbentuk di tingkat molekul menjadi gejala yang dirasakan pasien beberapa hari kemudian, dan menjadi angka pada hasil pemeriksaan darah.

## Penerapan: kembali ke obat pengalkil

Obat pengalkil membentuk pusat elektrofil yang diserang atom nitrogen pada basa DNA. Gugus lepas keluar dan terbentuk ikatan kovalen; bila obat memiliki dua tangan, dua untai dapat tersambung sehingga tidak bisa dipisahkan saat replikasi.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: obat pengalkil", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Obat kemoterapi pengalkil bereaksi dengan DNA. Jenis reaksinya?", "opsi": [{"t": "Substitusi: DNA (nukleofil) menyerang karbon", "ke": "b"}, {"t": "Adisi hidrogen pada DNA", "ke": "x1"}, {"t": "Eliminasi air dari obat saja", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Tak ada hidrogenasi.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Tak menjelaskan ikatan baru.", "nada": "bad"}, "b": {"tanya": "Mengapa sel cepat membelah lebih terkena?", "opsi": [{"t": "DNA terbuka saat replikasi dan perbaikan terbatas", "ke": "c"}, {"t": "DNA-nya berbeda unsur", "ke": "x3"}]}, "x3": {"hasil": "Keliru", "alasan": "Unsurnya sama.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Itu juga sebab efek samping pada sumsum dan rambut.", "nada": "good"}}}
```

Setiap jenis obat pengalkil punya sasaran dan metabolit sendiri, sehingga efek samping khasnya berbeda walaupun prinsip reaksinya sama.

Penjelasan sederhana bagi pasien adalah bahwa obat tersebut mengait bahan genetik sel, terutama sel yang sedang memperbanyak diri, sehingga rambut, mulut, dan sumsum ikut terasa.

Karena mekanismenya luas, dosis kemoterapi dihitung sangat teliti dan siklus diberi jeda agar jaringan normal sempat pulih sebelum paparan berikutnya.

Pemantauan darah sebelum siklus berikutnya adalah cara melihat apakah sumsum sudah pulih dari reaksi tersebut, dan menjadi dasar menunda atau menyesuaikan dosis.

## Sudut Dokter

Dokter mengenali efek samping yang berasal dari sifat reaksi ini, memantau sel darah, dan memberi pelindung bila tersedia untuk metabolit tertentu.

Ia juga mengingatkan keluarga tentang penanganan urine dan muntahan pasien pada hari pemberian sesuai petunjuk rumah sakit.

Urutan pencampuran, pelarut, dan lama stabil sesudah disiapkan juga dicatat karena reaksi penguraian tidak berhenti begitu obat berada dalam kantong infus.

Dokter juga menanyakan kehamilan dan rencana memiliki anak sebelum pengobatan dimulai, sebab reaksi yang menyasar bahan genetik dapat memengaruhi sel telur, sperma, maupun janin, sehingga pencegahan kehamilan dan pilihan penyimpanan sel reproduksi perlu dibicarakan lebih dulu.

## Sudut Apoteker

Apoteker menyiapkan obat sitotoksik dengan perlindungan khusus, memastikan urutan dan waktu pemberian, serta menangani tumpahan sesuai prosedur.

## Pola kasus high-yield {highyield}

- Metil atau primer dengan nukleofil baik: SN2.
- Tersier dengan basa kuat: E2.
- SN2 membalik konfigurasi.
- HX pada alkena: Markovnikov.
- Benzena: substitusi, bukan adisi.
- Gugus nitro mengarahkan meta.

## Flashcard {kartu}

- [substitusi nukleofilik] Apa pihak kaya elektron menyerang? :: Nukleofil (pemberi)
- [substitusi nukleofilik] Apa pihak penerima pasangan elektron? :: Elektrofil (penerima)
- [substitusi nukleofilik] Apa gugus keluar membawa elektron? :: Gugus lepas (leaving)
- [substitusi nukleofilik] Apa mekanisme serentak satu tahap? :: SN2 (balik konfigurasi)
- [substitusi nukleofilik] Apa mekanisme lewat karbokation dulu? :: SN1 (dua tahap)
- [substitusi nukleofilik] Apa substrat cocok untuk SN2? :: Metil atau primer
- [substitusi nukleofilik] Apa karbokation paling stabil urutannya? :: Tersier (paling stabil)
- [substitusi nukleofilik] Apa gugus lepas yang baik? :: Iodida bromida tosilat
- [eliminasi] Apa hasil reaksi eliminasi organik? :: Ikatan rangkap (alkena)
- [eliminasi] Apa eliminasi serentak basa kuat? :: Mekanisme E2 (serentak)
- [eliminasi] Apa eliminasi lewat karbokation dulu? :: Mekanisme E1 (bertahap)
- [eliminasi] Apa aturan alkena tersubstitusi banyak? :: Aturan Zaitsev (stabil)
- [eliminasi] Apa pengaruh suhu tinggi reaksi? :: Condong eliminasi (panas)
- [eliminasi] Apa basa besar lebih menyukai? :: Eliminasi (alkena sederhana)
- [eliminasi] Apa nama aturan basa besar? :: Aturan Hofmann (kurang)
- [eliminasi] Apa hasil air keluar alkohol? :: Alkena (dehidrasi)
- [adisi] Apa sasaran utama reaksi adisi? :: Ikatan pi (rangkap)
- [adisi] Apa aturan arah adisi HX? :: Aturan Markovnikov (H)
- [adisi] Apa uji sederhana ikatan rangkap? :: Larutan brom memudar
- [adisi] Apa hasil hidrogenasi senyawa alkena? :: Alkana (jenuh)
- [adisi] Apa hasil adisi air alkena? :: Alkohol (hidrasi)
- [adisi] Apa katalis umum hidrogenasi alkena? :: Logam (Pd Ni)
- [adisi] Apa pembalik arah adisi HBr? :: Peroksida (radikal)
- [adisi] Apa penyerang karbonil pada adisi? :: Nukleofil (ke karbon)
- [oksidasi dan reduksi organik] Apa arti oksidasi senyawa organik? :: Tambah oksigen (kurang H)
- [oksidasi dan reduksi organik] Apa arti reduksi senyawa organik? :: Tambah hidrogen (kurang O)
- [oksidasi dan reduksi organik] Apa pereaksi reduksi karbonil lembut? :: NaBH4 (borohidrida)
- [oksidasi dan reduksi organik] Apa pereaksi reduksi sangat kuat? :: LiAlH4 (aluminium hidrida)
- [oksidasi dan reduksi organik] Apa ujung oksidasi alkohol primer? :: Asam karboksilat (kuat)
- [oksidasi dan reduksi organik] Apa hasil oksidasi alkohol sekunder? :: Keton (berhenti)
- [oksidasi dan reduksi organik] Apa enzim hati oksidasi obat? :: Sitokrom P450 (CYP)
- [oksidasi dan reduksi organik] Apa rumus rendemen dua tahap? :: Dikalikan tiap tahap
- [substitusi aromatik] Apa jenis reaksi khas benzena? :: Substitusi elektrofilik (aromatik)
- [substitusi aromatik] Apa antara pada serangan cincin? :: Kation arenium (sigma)
- [substitusi aromatik] Apa arah gugus hidroksil cincin? :: Orto dan para
- [substitusi aromatik] Apa arah gugus nitro cincin? :: Meta (melambat)
- [substitusi aromatik] Apa contoh pemasukan gugus nitro? :: Nitrasi (HNO3 H2SO4)
- [substitusi aromatik] Apa reaksi alkilasi cincin aromatik? :: Friedel Crafts (katalis)
- [substitusi aromatik] Apa sifat halogen pada cincin? :: Orto para lambat
- [substitusi aromatik] Apa dipulihkan setelah proton lepas? :: Aromatisitas (kestabilan)
