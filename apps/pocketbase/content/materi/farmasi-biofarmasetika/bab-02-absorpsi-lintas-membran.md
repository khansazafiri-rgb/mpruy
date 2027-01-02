<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan cara obat menembus membran biologis.
- Membedakan difusi pasif, transport pembawa, dan endositosis.
- Memperkirakan ionisasi dari pKa dan pH.
- Mengenali faktor saluran cerna yang mengubah absorpsi.
- Menjelaskan peran transporter efluks dan akibat interaksinya.

## Kasus pembuka

Seorang pasien minum antibiotik golongan tetrasiklin bersama susu, lalu infeksinya tidak membaik. Pasien lain yang memakai digoksin mengalami gejala keracunan setelah diberi obat baru yang menghambat pompa di usus. Ketiga hal ini terjadi di tempat yang sama: dinding saluran cerna. Mengapa obat yang sama dapat masuk ke darah dalam jumlah yang sangat berbeda?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Isi bab", "akar": {"t": "Absorpsi", "d": "masuk ke darah", "anak": [{"t": "Sawar", "d": "membran", "anak": [{"t": "Lipid"}, {"t": "Protein"}]}, {"t": "Cara", "d": "transport", "anak": [{"t": "Pasif"}, {"t": "Aktif"}]}, {"t": "Kimia", "d": "pH", "anak": [{"t": "pKa"}, {"t": "Ionisasi"}]}, {"t": "Tubuh", "d": "saluran cerna", "anak": [{"t": "Lambung"}, {"t": "Usus"}]}]}}
```

Sebelum obat oral bekerja, ia harus larut, bertahan dari lingkungan saluran cerna, menembus lapisan sel, lalu lolos dari metabolisme pertama. Bab ini membahas tahap menembus: apa sawarnya, bagaimana caranya, dan apa yang mengubahnya.

Bayangkan perjalanan sebutir tablet. Ia hancur, zat aktifnya larut, lalu molekul-molekul itu berenang di cairan usus yang encer, penuh enzim, empedu, dan sisa makanan. Di depan mereka berdiri lapisan sel yang tugas alaminya justru memilih: nutrien diambil, racun ditolak. Obat diperlakukan seperti tamu yang harus diperiksa. Jumlah yang akhirnya sampai di darah bisa hampir seluruhnya, bisa hanya sebagian kecil, dan bisa berubah dari hari ke hari.

Pemahaman absorpsi membantu menjawab pertanyaan praktis: mengapa obat tertentu harus diminum saat perut kosong, mengapa sebagian tidak tersedia dalam bentuk tablet sama sekali, mengapa dosis oral bisa jauh lebih besar daripada dosis suntik, dan mengapa interaksi yang tampak sepele, seperti minum susu, dapat menggagalkan terapi.

## Struktur membran

Membran sel adalah **lapisan ganda fosfolipid**: kepala yang suka air menghadap ke luar, ekor yang suka lemak bersembunyi di tengah. Protein tertanam di dalamnya sebagai saluran, pembawa, pompa, dan reseptor. Bagi molekul obat, bagian tengah berlemak itu adalah penghalang utama.

Untuk masuk dari lumen usus ke darah, obat umumnya harus melewati satu lapis sel epitel: menembus membran di sisi lumen, melintasi isi sel, lalu keluar melalui membran di sisi darah. Di antara sel terdapat sambungan erat yang membatasi lewatnya molekul.

```visual
{"id": "membran", "jenis": "skema", "judul": "Tiga jalan lewat membran", "panel": [{"judul": "Lipid", "svg": "<svg viewBox=\"0 0 360 130\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Kepala polar fosfolipid.\"><rect x=\"20\" y=\"35\" width=\"320\" height=\"14\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Ekor lipid.\"><rect x=\"20\" y=\"49\" width=\"320\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kepala polar.\"><rect x=\"20\" y=\"79\" width=\"320\" height=\"14\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Molekul larut lemak menembus lipid.\"><ellipse cx=\"180\" cy=\"64\" rx=\"22\" ry=\"22\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180\" y=\"68.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">L</text></g><text x=\"180\" y=\"120.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">menembus lipid</text></svg>", "tab": "Lipid", "nada": "good", "butir": ["Difusi pasif"]}, {"judul": "Kanal", "svg": "<svg viewBox=\"0 0 360 130\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Kepala polar fosfolipid.\"><rect x=\"20\" y=\"35\" width=\"320\" height=\"14\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Ekor lipid.\"><rect x=\"20\" y=\"49\" width=\"320\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kepala polar.\"><rect x=\"20\" y=\"79\" width=\"320\" height=\"14\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Saluran air.\"><rect x=\"155\" y=\"30\" width=\"50\" height=\"68\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"68.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kanal</text></g><text x=\"180\" y=\"120.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lewat kanal</text></svg>", "tab": "Kanal", "nada": "info", "butir": ["Molekul kecil air"]}, {"judul": "Pembawa", "svg": "<svg viewBox=\"0 0 360 130\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Kepala polar fosfolipid.\"><rect x=\"20\" y=\"35\" width=\"320\" height=\"14\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Ekor lipid.\"><rect x=\"20\" y=\"49\" width=\"320\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kepala polar.\"><rect x=\"20\" y=\"79\" width=\"320\" height=\"14\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Protein pembawa.\"><rect x=\"150\" y=\"30\" width=\"60\" height=\"68\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"68.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pembawa</text></g><text x=\"180\" y=\"120.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">diantar pembawa</text></svg>", "tab": "Pembawa", "nada": "warn", "butir": ["Jenuh, selektif"]}]}
```

```visual
{"id": "sifat", "jenis": "banding", "judul": "Sifat yang membantu menembus", "baris": ["Arah"], "panel": [{"judul": "Lipofil", "nilai": ["mudah menembus"], "nada": "good"}, {"judul": "Kecil", "nilai": ["lebih mudah"], "nada": "good"}, {"judul": "Terionisasi", "nilai": ["sulit"], "nada": "bad"}, {"judul": "Banyak ikatan H", "nilai": ["sulit"], "nada": "warn"}]}
```

Tiga sifat molekul paling menentukan. Makin lipofil, makin mudah masuk ke bagian berlemak, tetapi lipofilisitas yang berlebihan membuat obat sukar larut dalam cairan usus dan tertahan di membran. Makin besar molekul, makin lambat bergerak. Muatan listrik dan banyaknya gugus yang membentuk ikatan hidrogen membuat molekul lebih nyaman tinggal di air daripada menyeberang lemak.

Karena itu ahli formulasi mengenal gambaran sederhana: obat yang baik diserap oral biasanya cukup larut dalam air dan cukup larut dalam lemak sekaligus. Terlalu condong ke satu sisi membawa masalah masing-masing.

Selain membran sel itu sendiri, ada lapisan lendir dan lapisan air yang hampir diam di permukaan usus. Untuk obat yang sangat lipofil, justru melintasi lapisan air itu yang menjadi tahap lambat. Misel dari garam empedu membantu mengangkut molekul lipofil melewati air menuju permukaan sel.

Mikrovili memperluas permukaan penyerapan berkali lipat dibanding tabung polos. Penyakit yang meratakan vili atau operasi yang memendekkan usus karena itu dapat mengurangi penyerapan secara nyata, terutama untuk obat yang lambat menembus.

Perlu dibedakan antara permeabilitas, yaitu kemudahan molekul menembus membran, dan kelarutan, yaitu seberapa banyak ia dapat larut di cairan. Keduanya diperlukan. Obat yang sangat permeabel tetapi tidak larut akan menunggu di lumen sebagai partikel padat, sedangkan obat yang sangat larut tetapi tidak permeabel akan lewat begitu saja.

Struktur membran tidak sama di semua tempat. Pembuluh darah di kebanyakan jaringan cukup bocor sehingga obat bebas keluar masuk, sedangkan pembuluh di otak tersambung rapat dan dilengkapi pompa efluks. Lapisan kulit luar tersusun dari sel mati yang padat, sehingga hanya sebagian kecil obat dapat menembusnya. Jadi kata membran mencakup banyak jenis sawar dengan tingkat kesulitan berbeda, dan strategi pemberian obat mengikuti sawar yang harus dilewati.

```visual
{"id": "luas", "jenis": "banding", "judul": "Perbesaran permukaan usus", "baris": ["Peran"], "panel": [{"judul": "Lipatan", "nilai": ["menambah luas"], "nada": "info"}, {"judul": "Vili", "nilai": ["memperbanyak"], "nada": "good"}, {"judul": "Mikrovili", "nilai": ["paling besar tambahannya"], "nada": "good"}]}
```

## Mekanisme transport

```visual
{"id": "mek", "jenis": "banding", "judul": "Mekanisme transport", "baris": ["Ciri"], "panel": [{"judul": "Difusi pasif", "nilai": ["ikut gradien, tak jenuh"], "nada": "good"}, {"judul": "Difusi terfasilitasi", "nilai": ["pembawa, tanpa energi"], "nada": "info"}, {"judul": "Transport aktif", "nilai": ["butuh energi, bisa lawan gradien"], "nada": "warn"}, {"judul": "Endositosis", "nilai": ["molekul besar"], "nada": "info"}]}
```

**Difusi pasif** adalah jalan terbanyak. Molekul bergerak dari kadar tinggi ke rendah tanpa energi dan tanpa pembawa. Lajunya sebanding dengan beda kadar, luas permukaan, dan permeabilitas, serta berbanding terbalik dengan tebal membran. Ini dirangkum dalam hukum Fick.

```visual
{"id": "fick", "jenis": "kalkulator", "judul": "Hukum Fick disederhanakan", "input": [{"k": "p", "l": "Permeabilitas", "v": 0.02, "u": ""}, {"k": "a", "l": "Luas", "v": 100, "u": ""}, {"k": "c", "l": "Beda kadar", "v": 5, "u": ""}], "langkah": [], "hasil": {"l": "Laju", "f": "p*a*c", "u": "mg/jam", "catatan": "Satuan model."}, "contoh": [{"nama": "luas 200", "nilai": {"a": 200}}]}
```

Karena usus halus memiliki luas permukaan sangat besar dan darah terus membawa obat pergi, beda kadar tetap terjaga sehingga difusi berjalan terus.

**Difusi terfasilitasi** memakai protein pembawa tetapi tetap searah gradien dan tanpa energi. **Transport aktif** memakai energi, dapat melawan gradien, bersifat selektif, dapat jenuh, dan dapat diperebutkan oleh zat yang mirip. **Endositosis** membungkus molekul besar dengan membran, sedangkan **difusi lewat pori** atau sela antarsel hanya untuk molekul kecil yang larut air.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Algoritma: menebak mekanisme", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Laju naik sebanding dosis tanpa batas?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak, ada jenuh", "ke": "c"}]}, "b": {"hasil": "Kemungkinan difusi pasif", "alasan": "Orde pertama.", "nada": "good"}, "c": {"tanya": "Bisa melawan gradien?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Transport aktif", "alasan": "Butuh energi.", "nada": "warn"}, "e": {"hasil": "Difusi terfasilitasi", "alasan": "Pembawa tanpa energi.", "nada": "info"}}}
```

Ciri jenuh penting secara klinis. Pada obat yang diangkut pembawa, menaikkan dosis tidak selalu menaikkan jumlah yang diserap secara sebanding. Contoh yang sering dipakai adalah obat yang absorpsinya berkurang persentasenya ketika dosis tunggal diperbesar, sehingga dibagi beberapa kali.

```visual
{"id": "jalur", "jenis": "banding", "judul": "Jalur melewati epitel", "baris": ["Untuk"], "panel": [{"judul": "Transseluler", "nilai": ["lipofil"], "nada": "good"}, {"judul": "Paraseluler", "nilai": ["kecil, hidrofil"], "nada": "info"}, {"judul": "Pembawa", "nilai": ["nutrien mirip"], "nada": "warn"}, {"judul": "Transsitosis", "nilai": ["besar"], "nada": "info"}]}
```

Membedakan mekanisme dari data berguna di pengembangan obat. Bila laju absorpsi naik lurus dengan kadar, tidak ada tanda jenuh dan tidak dipengaruhi penghambat metabolisme sel, difusi pasif paling mungkin. Bila laju mendatar pada kadar tinggi dan turun saat ada zat serupa, pembawa terlibat. Bila penghambat pembentukan energi menghentikan pengangkutan, itu transport aktif.

Obat yang menumpang pada pembawa nutrien memberikan contoh menarik. Beberapa obat dibuat menyerupai asam amino atau peptida agar diangkut pembawa di usus. Kelemahannya, makanan berprotein dapat bersaing, dan penyerapan mendatar pada dosis besar.

Molekul besar seperti protein dan peptida terapeutik hampir tidak menembus usus dan sebagian besar dicerna enzim. Itulah sebabnya insulin umumnya disuntikkan. Upaya memberikannya lewat mulut masih menghadapi kedua sawar tersebut sekaligus.

Ada pula perbedaan antara orde reaksi absorpsi. Pada difusi pasif, jumlah yang diserap per waktu sebanding dengan jumlah yang tersisa di lumen, disebut orde pertama, sehingga persentase yang diserap per satuan waktu tetap. Pada pembawa yang sudah jenuh, jumlah yang diserap per waktu mendekati tetap, disebut orde nol, sehingga persentasenya menurun ketika dosis dinaikkan.

Akibat praktisnya, obat yang penyerapannya jenuh sering diberikan dalam dosis kecil berulang agar total yang masuk lebih besar. Memberikan seluruhnya sekaligus membuang sebagian ke feses dan dapat menimbulkan keluhan saluran cerna akibat obat yang tertinggal.

## pH-partisi

Banyak obat adalah asam atau basa lemah, sehingga hadir dalam dua bentuk: terionisasi dan tidak terionisasi. Bentuk **tidak terionisasi** lebih lipofil dan lebih mudah menembus membran. Perbandingan keduanya ditentukan oleh pKa obat dan pH lingkungan lewat persamaan Henderson-Hasselbalch.

```visual
{"id": "ph", "jenis": "skema", "judul": "pH dan ionisasi asam lemah", "panel": [{"judul": "Lambung", "svg": "<svg viewBox=\"0 0 360 120\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Tak terion, mudah menembus.\"><ellipse cx=\"100\" cy=\"60\" rx=\"60\" ry=\"60\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"100\" y=\"64.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">HA</text></g><g data-tip=\"Terion, sedikit.\"><ellipse cx=\"260\" cy=\"60\" rx=\"30\" ry=\"30\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"260\" y=\"64.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">A-</text></g><text x=\"180\" y=\"108.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pH asam: banyak HA</text></svg>", "tab": "pH rendah", "nada": "good", "butir": ["Menembus"]}, {"judul": "Usus", "svg": "<svg viewBox=\"0 0 360 120\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Tak terion, sedikit.\"><ellipse cx=\"100\" cy=\"60\" rx=\"30\" ry=\"30\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"100\" y=\"64.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">HA</text></g><g data-tip=\"Terion, banyak.\"><ellipse cx=\"260\" cy=\"60\" rx=\"60\" ry=\"60\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"260\" y=\"64.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">A-</text></g><text x=\"180\" y=\"108.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pH tinggi: banyak A-</text></svg>", "tab": "pH tinggi", "nada": "warn", "butir": ["Lebih terion"]}]}
```

Untuk asam lemah, pH jauh di bawah pKa membuat bentuk tak terionisasi dominan. Untuk basa lemah, keadaannya terbalik: di lingkungan asam ia menerima proton dan menjadi bermuatan.

```visual
{"id": "hh", "jenis": "kalkulator", "judul": "Fraksi tak terion asam lemah", "input": [{"k": "p", "l": "pKa", "v": 4.4, "u": ""}, {"k": "h", "l": "pH", "v": 1.4, "u": ""}], "langkah": [], "hasil": {"l": "Persen HA", "f": "100/(1+pow(10,h-p))", "u": "%", "catatan": "Henderson-Hasselbalch."}, "contoh": [{"nama": "pH 6,4", "nilai": {"h": 6.4}}]}
```

```visual
{"id": "hhb", "jenis": "kalkulator", "judul": "Fraksi tak terion basa lemah", "input": [{"k": "p", "l": "pKa asam konjugat", "v": 8.4, "u": ""}, {"k": "h", "l": "pH", "v": 1.4, "u": ""}], "langkah": [], "hasil": {"l": "Persen B", "f": "100/(1+pow(10,p-h))", "u": "%", "catatan": "Basa terion di asam."}, "contoh": [{"nama": "pH 7,4", "nilai": {"h": 7.4}}]}
```

Aturan praktisnya: selisih pH dengan pKa sebesar satu satuan membuat perbandingan sepuluh banding satu; selisih dua satuan menjadi seratus banding satu. Bila pH sama dengan pKa, keduanya seimbang.

Namun hipotesis pH-partisi bukan satu-satunya penentu. Walaupun asam lemah lebih banyak tak terionisasi di lambung, sebagian besar tetap diserap di usus halus karena luas permukaannya jauh lebih besar dan waktu kontaknya cukup. Teori yang benar tidak boleh mengabaikan anatomi.

Prinsip yang sama menjelaskan **jebakan ion**: molekul yang tak terionisasi menyeberang, lalu menjadi bermuatan di kompartemen lain sehingga tertahan di sana. Ini dipakai untuk memahami penumpukan basa lemah di lambung atau di air susu, serta pengaturan pH urine pada keracunan tertentu.

```visual
{"id": "trap", "jenis": "pasangan", "judul": "Pasangkan", "pasangan": [{"a": "Asam lemah di lambung", "b": "tak terion"}, {"a": "Basa lemah di lambung", "b": "terion"}, {"a": "Jebakan ion", "b": "terion tertahan"}, {"a": "Lipofil", "b": "menembus membran"}, {"a": "P-gp", "b": "memompa keluar"}]}
```

Perhatikan bahwa perhitungan fraksi tak terionisasi memakai pH setempat, dan pH saluran cerna berubah sepanjang perjalanan serta dipengaruhi makanan dan obat. Obat penekan asam menaikkan pH lambung sehingga basa lemah yang butuh asam untuk larut diserap lebih sedikit. Sebaliknya, obat yang rusak oleh asam dilindungi salut enterik yang baru larut pada pH lebih tinggi.

pH di permukaan sel juga sedikit berbeda dari pH di tengah lumen. Karena itu persamaan hanya memberi arah, bukan angka pasti. Gunakan untuk menjawab pertanyaan lebih banyak atau lebih sedikit tak terionisasi, bukan untuk memastikan jumlah yang diserap.

Obat yang selalu bermuatan pada semua pH, misalnya senyawa amonium kuarterner, menembus membran sangat buruk. Sifat itu kadang sengaja dipakai agar obat bekerja setempat di saluran cerna atau tidak masuk ke otak.

Contoh hitungan membantu. Asam lemah dengan pKa 4,4 di lambung berpH 1,4 memiliki selisih tiga satuan, sehingga hanya satu dari seribu molekul yang terionisasi. Di usus berpH 6,4 selisihnya dua satuan ke arah sebaliknya, sehingga sekitar satu dari seratus molekul saja yang tidak terionisasi. Meski begitu, penyerapan di usus tetap besar karena molekul tak terionisasi yang menyeberang segera digantikan oleh pergeseran keseimbangan.

Prinsip pergeseran keseimbangan ini sering terlupa. Ionisasi bukan keadaan tetap; molekul bermuatan dapat kembali netral dalam sekejap. Selama sisi seberang terus membawa obat pergi, cadangan bentuk terion di lumen terus memasok bentuk netral.

## Faktor fisiologi saluran cerna

```visual
{"id": "gi", "jenis": "tahap", "judul": "Perjalanan di saluran cerna", "tahap": [{"label": "1", "judul": "Lambung", "nada": "warn", "butir": ["asam, kosongkan"]}, {"label": "2", "judul": "Duodenum", "nada": "good", "butir": ["empedu masuk"]}, {"label": "3", "judul": "Jejunum-ileum", "nada": "good", "butir": ["luas terbesar"]}, {"label": "4", "judul": "Kolon", "nada": "info", "butir": ["lambat, sedikit cairan"]}]}
```

```visual
{"id": "ciri", "jenis": "banding", "judul": "Lambung vs usus halus", "baris": ["Ciri"], "panel": [{"judul": "Lambung", "nilai": ["pH 1-3, luas kecil"], "nada": "warn"}, {"judul": "Usus halus", "nilai": ["pH 5-7, luas besar"], "nada": "good"}, {"judul": "Kolon", "nilai": ["cairan sedikit"], "nada": "info"}]}
```

Kecepatan **pengosongan lambung** sering menentukan seberapa cepat obat mulai diserap, karena tempat absorpsi utama ada di usus halus. Makanan, terutama yang berlemak dan berkalori tinggi, nyeri, serta obat tertentu dapat memperlambatnya. Obat yang mempercepat gerak usus dapat memperpendek waktu kontak.

Aliran darah, adanya empedu, jumlah cairan, dan bakteri usus juga berperan. Penyakit seperti radang usus, operasi pemotongan lambung atau usus, diare berat, dan gagal jantung dapat mengubah absorpsi.

```visual
{"id": "makan", "jenis": "pohon", "judul": "Algoritma: pengaruh makanan", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Obat sangat lipofil?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Makanan lemak bisa menaikkan", "alasan": "Empedu membantu melarutkan.", "nada": "warn"}, "c": {"tanya": "Mengikat ion atau tertunda?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Bisa turun", "alasan": "Beri jarak.", "nada": "bad"}, "e": {"hasil": "Sering tak bermakna", "alasan": "Cek informasi obat.", "nada": "info"}}}
```

Interaksi fisik juga terjadi di lumen. Ion kalsium, magnesium, aluminium, dan besi dapat mengikat sebagian antibiotik membentuk kompleks yang tak dapat diserap. Obat yang menurunkan asam lambung dapat mengurangi pelarutan basa lemah. Arang aktif mengikat banyak obat.

Volume air yang diminum bersama obat juga penting. Segelas air membantu tablet turun, mempercepat pengosongan lambung, dan menyediakan cairan untuk melarutkan. Tablet yang diminum tanpa air dapat tersangkut di kerongkongan dan melukai lapisannya, terutama bila pasien berbaring.

Waktu transit usus halus kira-kira beberapa jam dan relatif tetap, sedangkan waktu di lambung sangat berubah, dari hitungan menit sampai berjam-jam setelah makan besar. Variasi inilah yang sering menyebabkan waktu mencapai kadar puncak berbeda antarorang dan antarhari.

Usus besar memiliki cairan sedikit, permukaan lebih kecil, dan banyak bakteri. Obat lepas lambat yang masih melepaskan zat di sana hanya diserap bila cukup larut dan permeabel. Bakteri juga dapat memecah sebagian obat, atau mengaktifkan prodrug yang dirancang untuk bekerja di kolon.

## Transporter dan efluks

Sel usus memiliki pengangkut masuk yang membantu nutrien dan obat mirip nutrien, serta pengangkut keluar. Yang paling dikenal adalah **P-glikoprotein (P-gp)**, pompa berenergi di sisi lumen yang mengembalikan obat ke dalam usus. Bersama enzim CYP3A4 di dinding usus, ia menjadi penjaga yang mengurangi jumlah obat yang masuk.

```visual
{"id": "trans", "jenis": "alur", "judul": "Lintas sel usus", "langkah": [{"t": "Lumen", "d": "obat larut", "nada": "info"}, {"t": "Membran apikal", "d": "masuk", "nada": "info"}, {"t": "Sel", "d": "enzim CYP3A4", "nada": "warn"}, {"t": "P-gp", "d": "bisa memompa balik", "nada": "bad"}, {"t": "Darah portal", "d": "menuju hati", "nada": "good"}]}
```

```visual
{"id": "efluks", "jenis": "banding", "judul": "Pengaruh pada P-gp", "baris": ["Akibat"], "panel": [{"judul": "Penghambat", "nilai": ["kadar obat naik"], "nada": "bad"}, {"judul": "Penginduksi", "nilai": ["kadar turun"], "nada": "warn"}, {"judul": "Jenuh", "nilai": ["dosis tinggi lolos"], "nada": "info"}]}
```

Penghambat P-gp menaikkan kadar obat yang menjadi substratnya, sedangkan penginduksi menurunkannya. Untuk obat bermargin sempit, perubahan itu dapat berarti keracunan atau kegagalan terapi.

```visual
{"id": "auc", "jenis": "kalkulator", "judul": "Fraksi mencapai sistemik", "input": [{"k": "a", "l": "Fraksi terabsorpsi", "v": 0.8, "u": ""}, {"k": "g", "l": "Lolos dinding usus", "v": 0.9, "u": ""}, {"k": "h", "l": "Lolos hati", "v": 0.7, "u": ""}], "langkah": [], "hasil": {"l": "F", "f": "a*g*h*100", "u": "%", "catatan": "Perkalian tahap."}, "contoh": [{"nama": "hati 0,3", "nilai": {"h": 0.3}}]}
```

```visual
{"id": "bcs", "jenis": "banding", "judul": "Kelarutan dan permeabilitas (BCS)", "baris": ["Pembatas"], "panel": [{"judul": "I tinggi-tinggi", "nilai": ["biasanya lancar"], "nada": "good"}, {"judul": "II rendah-tinggi", "nilai": ["disolusi"], "nada": "warn"}, {"judul": "III tinggi-rendah", "nilai": ["permeabilitas"], "nada": "warn"}, {"judul": "IV rendah-rendah", "nilai": ["keduanya"], "nada": "bad"}]}
```

```visual
{"id": "pasangan", "jenis": "banding", "judul": "Masalah absorpsi dan langkah", "baris": ["Langkah"], "panel": [{"judul": "Khelasi mineral", "nilai": ["beri jarak"], "nada": "warn"}, {"judul": "Penekan asam", "nilai": ["cek basa lemah"], "nada": "info"}, {"judul": "Obat penghambat P-gp", "nilai": ["pantau kadar"], "nada": "bad"}]}
```

> [!klinis] Kembali ke kasus
> Kalsium dalam susu mengikat tetrasiklin sehingga tidak diserap; beri jarak beberapa jam. Penghambat P-gp menaikkan kadar digoksin; pantau dan sesuaikan.

> [!warning] Jangan digerus sembarangan
> Salut enterik dan sistem lepas lambat dirancang mengatur tempat dan laju pelepasan. Merusaknya mengubah absorpsi.

> [!tip] Cepat menebak
> Asam di asam dan basa di basa: lebih banyak tak terionisasi.

Faktor-faktor tadi jarang bekerja sendirian. Satu pasien lanjut usia dapat sekaligus minum penekan asam, mineral, dan obat yang memperlambat gerak usus. Karena itu evaluasi absorpsi dimulai dari daftar lengkap semua yang ditelan, termasuk jamu dan suplemen, serta jadwal minumnya sehari-hari, lalu baru menilai mana yang paling mungkin bermasalah.

Contoh pengaruh transporter juga datang dari makanan: jus buah tertentu menghambat enzim dan sebagian pengangkut di usus, sehingga kadar obat tertentu berubah. Pertanyaan tentang minuman harian karena itu layak diajukan saat konseling obat yang dikenal peka terhadap interaksi tersebut.

Transporter juga bekerja di hati, ginjal, dan otak, bukan hanya di usus. Karena itu satu obat penghambat dapat sekaligus menaikkan jumlah yang diserap dan mengurangi pengeluaran, sehingga dampaknya lebih besar daripada yang diperkirakan dari satu lokasi saja.

Tidak semua interaksi transporter bermakna klinis. Kepentingannya bergantung pada seberapa besar bagian eliminasi atau absorpsi yang diatur transporter itu, dan seberapa sempit margin obat. Daftar interaksi yang panjang perlu disaring dengan dua pertanyaan tersebut sebelum mengubah terapi pasien.

Sebagai penutup bagian inti, ada baiknya melihat absorpsi sebagai rangkaian saringan. Obat harus lolos dari pelarutan, dari kerusakan di lumen, dari lapisan air, dari membran, dari pompa efluks dan enzim dinding usus, lalu dari hati. Setiap saringan mengambil bagiannya. Ketika kadar obat di darah lebih rendah dari harapan, pertanyaannya bukan sekadar apakah obat diserap, melainkan di saringan mana ia paling banyak hilang. Jawaban itulah yang menentukan apakah masalah diatasi dengan mengubah waktu minum, mengganti bentuk sediaan, menghindari interaksi, atau memilih rute lain. Cara berpikir berurutan seperti ini akan terus dipakai pada bab disolusi, bioavailabilitas, dan bioekivalensi sesudahnya, sehingga layak dikuasai sejak awal.

## Sudut Dokter

Dokter memikirkan absorpsi ketika respons tidak sesuai harapan: apakah obat diminum bersama makanan atau antasida, apakah pasien diare atau pernah operasi saluran cerna, dan apakah ada obat penghambat atau penginduksi. Rute lain dipertimbangkan bila oral tak dapat diandalkan.

Perlu pula diingat bahwa kadar darah yang rendah tidak selalu berarti absorpsi buruk. Pasien mungkin lupa minum, dosis mungkin tertukar, waktu pengambilan darah mungkin tidak tepat, atau eliminasi sedang dipercepat. Sebelum menyimpulkan ada masalah penyerapan, riwayat pemakaian sebenarnya perlu ditanyakan dengan teliti dan tanpa menghakimi.

## Sudut Apoteker

Apoteker memberi aturan waktu minum, jarak dengan makanan atau mineral, serta memeriksa interaksi yang melibatkan transporter dan enzim usus. Saat diminta menggerus tablet, apoteker menilai apakah bentuk sediaan boleh diubah.

Konseling yang baik mengubah pengetahuan ini menjadi instruksi sederhana: minum dengan segelas air sambil duduk atau berdiri, beri jarak beberapa jam dari susu, antasida, dan zat besi bila diperlukan, jangan membelah atau menggerus tanpa bertanya, dan laporkan diare berat atau obat baru.

Apoteker juga membantu dokter menafsirkan hasil pemantauan kadar dengan menyertakan jadwal minum, makanan, dan obat lain yang diminum berdekatan, sehingga penyesuaian dosis tidak dilakukan untuk masalah yang sebenarnya cukup diselesaikan dengan mengatur jarak waktu.

## Pola kasus high-yield {highyield}

- Tetrasiklin dan susu: khelasi.
- Asam lemah di pH rendah: tak terionisasi.
- Usus halus: tempat serap utama.
- Jenuh: ada pembawa.
- P-gp dihambat: kadar naik.
- Makanan lemak: pengosongan lambat.

## Flashcard {kartu}

- [struktur membran] Apa penyusun utama membran sel tubuh? :: Lapisan ganda fosfolipid
- [struktur membran] Apa penghalang utama molekul larut air? :: Bagian tengah berlemak
- [struktur membran] Apa fungsi protein tertanam dalam membran? :: Kanal dan pembawa
- [struktur membran] Apa sifat yang memudahkan menembus lemak? :: Lipofil dan kecil
- [struktur membran] Apa akibat lipofil yang terlalu berlebihan? :: Sukar larut air
- [struktur membran] Apa membatasi lewatnya molekul antarsel? :: Sambungan erat
- [struktur membran] Apa efek banyak ikatan hidrogen pada molekul? :: Sulit menembus
- [struktur membran] Apa lapisan sel yang dilalui obat usus? :: Epitel usus
- [mekanisme transport] Apa jalan absorpsi obat paling banyak? :: Difusi pasif
- [mekanisme transport] Apa hukum yang menggambarkan laju difusi? :: Hukum Fick
- [mekanisme transport] Apa transport yang butuh energi sel? :: Transport aktif
- [mekanisme transport] Apa transport pembawa tanpa memakai energi? :: Difusi terfasilitasi
- [mekanisme transport] Apa ciri transport pembawa saat dosis besar? :: Dapat jenuh
- [mekanisme transport] Apa jalan masuk molekul sangat besar? :: Endositosis membran
- [mekanisme transport] Apa jalur antarsel untuk molekul kecil? :: Jalur paraseluler
- [mekanisme transport] Apa penyebab gradien difusi tetap terjaga? :: Aliran darah
- [pH-partisi] Apa bentuk obat yang lebih mudah menembus? :: Tak terionisasi
- [pH-partisi] Apa persamaan menghitung rasio ionisasi obat? :: Henderson-Hasselbalch
- [pH-partisi] Apa keadaan asam lemah di pH rendah? :: Banyak tak terion
- [pH-partisi] Apa keadaan basa lemah di pH asam? :: Banyak bermuatan
- [pH-partisi] Apa perbandingan bila pH sama pKa? :: Seimbang satu banding satu
- [pH-partisi] Apa arti selisih satu satuan pH? :: Sepuluh banding satu
- [pH-partisi] Apa fenomena obat terion tertahan kompartemen? :: Jebakan ion
- [pH-partisi] Mengapa asam lemah tetap terserap di usus? :: Luas permukaan besar
- [faktor fisiologi saluran cerna] Apa tempat absorpsi utama obat oral? :: Usus halus
- [faktor fisiologi saluran cerna] Apa sering menentukan mulai cepatnya absorpsi? :: Pengosongan lambung
- [faktor fisiologi saluran cerna] Apa efek makanan berlemak pada lambung? :: Pengosongan melambat
- [faktor fisiologi saluran cerna] Apa mineral yang mengikat tetrasiklin? :: Kalsium magnesium besi
- [faktor fisiologi saluran cerna] Apa zat yang mengikat banyak obat lumen? :: Arang aktif
- [faktor fisiologi saluran cerna] Apa membantu melarutkan obat lipofil usus? :: Garam empedu
- [faktor fisiologi saluran cerna] Apa efek antasida pada basa lemah? :: Pelarutan berkurang
- [faktor fisiologi saluran cerna] Apa bagian usus yang sedikit cairannya? :: Kolon bagian akhir
- [transporter dan efluks] Apa pompa efluks usus yang terkenal? :: P-glikoprotein
- [transporter dan efluks] Apa enzim metabolisme di dinding usus? :: CYP3A4 usus
- [transporter dan efluks] Apa akibat penghambat P-gp pada substrat? :: Kadar naik
- [transporter dan efluks] Apa akibat penginduksi P-gp pada substrat? :: Kadar turun
- [transporter dan efluks] Apa contoh substrat P-gp bermargin sempit? :: Digoksin oral
- [transporter dan efluks] Apa arah pompa P-gp pada enterosit? :: Kembali lumen
- [transporter dan efluks] Apa risiko interaksi pada obat margin sempit? :: Toksik atau gagal
- [transporter dan efluks] Apa fungsi transporter masuk di usus? :: Membantu penyerapan
