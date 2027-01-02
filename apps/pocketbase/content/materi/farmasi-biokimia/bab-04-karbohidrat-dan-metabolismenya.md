<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menggolongkan karbohidrat dan menjelaskan ikatan penyusunnya.
- Menjelaskan pencernaan dan masuknya glukosa ke sel.
- Menjelaskan glikolisis, nasib piruvat, dan siklus Krebs.
- Menjelaskan pembuatan dan pembongkaran glikogen.
- Menjelaskan glukoneogenesis serta penjagaan gula darah saat puasa.

## Kasus pembuka

Rini, 21 tahun, beberapa bulan ini selalu kembung, mulas, sering buang angin, dan diare beberapa jam setelah minum segelas susu atau makan es krim. Waktu kecil ia minum susu tanpa keluhan. Berat badannya tetap, tidak ada demam, dan tinjanya tidak berdarah. Ia khawatir mempunyai penyakit usus yang berat.

Mengapa gula dalam susu yang sama bisa aman bagi satu orang dan menimbulkan diare pada orang lain? Dan mengapa kemampuan itu bisa berkurang setelah dewasa?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Karbohidrat", "d": "struktur dan jalur", "anak": [{"t": "Struktur", "d": "gula", "anak": [{"t": "Mono, di, poli"}]}, {"t": "Glikolisis", "d": "pecah", "anak": [{"t": "ATP"}]}, {"t": "Krebs", "d": "bakar", "anak": [{"t": "NADH"}]}, {"t": "Glikogen", "d": "simpan", "anak": [{"t": "Hati, otot"}]}, {"t": "Glukoneogenesis", "d": "buat baru", "anak": [{"t": "Puasa"}]}]}}
```

Karbohidrat adalah sumber energi utama sebagian besar makanan. Di ujungnya, hampir semuanya menjadi **glukosa**, fruktosa, atau galaktosa yang masuk darah. Glukosa dipakai seketika, disimpan sebagai glikogen, atau diubah menjadi lemak. Saat tidak ada makanan, tubuh membongkar simpanan dan membuat glukosa baru agar otak dan sel darah merah tetap mendapat pasokan.

Bab ini mengikuti perjalanan itu: **struktur**, pencernaan, **glikolisis**, **siklus Krebs**, **glikogen**, dan **glukoneogenesis**. Jalur-jalur ini saling tersambung; memahami arah alirannya jauh lebih berguna daripada menghafal setiap nama.

Ada dua pertanyaan yang membantu membaca seluruh bab ini. Pertama, apakah tubuh sedang kenyang atau lapar. Sesudah makan arah alirannya menuju pemakaian dan penyimpanan, sedangkan saat lapar menuju pembongkaran dan pembuatan glukosa. Kedua, apakah sel yang dibicarakan memiliki mitokondria dan cukup oksigen. Jawabannya menentukan apakah piruvat akan dibakar tuntas atau berhenti sebagai laktat.

Kebutuhan glukosa otak orang dewasa besar dan hampir tidak berhenti, siang maupun malam. Otak tidak menyimpan cadangan berarti, sehingga gangguan pasokan beberapa menit saja sudah menimbulkan gejala. Inilah alasan hormon penjaga gula darah lebih banyak yang menaikkan daripada yang menurunkan: glukagon, adrenalin, kortisol, dan hormon pertumbuhan berhadapan dengan satu penurun utama, insulin.

## Struktur karbohidrat

```visual
{"id": "gula", "jenis": "hierarki", "judul": "Golongan karbohidrat", "akar": {"t": "Menurut jumlah satuan", "d": "satu sampai ribuan", "anak": [{"t": "Monosakarida", "d": "satu", "anak": [{"t": "Glukosa"}, {"t": "Fruktosa"}, {"t": "Galaktosa"}]}, {"t": "Disakarida", "d": "dua", "anak": [{"t": "Sukrosa"}, {"t": "Laktosa"}, {"t": "Maltosa"}]}, {"t": "Polisakarida", "d": "banyak", "anak": [{"t": "Pati"}, {"t": "Glikogen"}, {"t": "Selulosa"}]}]}}
```

Karbohidrat paling sederhana adalah **monosakarida**. Glukosa, fruktosa, dan galaktosa sama-sama berumus enam karbon tetapi susunan atomnya berbeda, sehingga disebut isomer. Glukosa memiliki gugus aldehida, sedangkan fruktosa memiliki gugus keton. Di dalam air, rantainya lebih sering menutup menjadi cincin.

Perbedaan kecil pada arah satu gugus hidroksil sudah membuat gula yang berbeda dengan enzim yang berbeda pula. Galaktosa hanya berbeda dari glukosa pada satu karbon, namun memerlukan jalur tersendiri di hati untuk diubah. Bayi yang cacat pada enzim jalur itu dapat sakit berat ketika minum susu, sehingga dikenali lewat skrining.

Gula disambung dengan **ikatan glikosida**. Arah ikatan, alfa atau beta, menentukan apakah enzim manusia dapat memutusnya.

```visual
{"id": "disak", "jenis": "banding", "judul": "Tiga disakarida", "baris": ["Penyusun", "Catatan"], "panel": [{"judul": "Sukrosa", "nilai": ["glukosa + fruktosa", "gula meja"], "nada": "info"}, {"judul": "Laktosa", "nilai": ["galaktosa + glukosa", "gula susu"], "nada": "warn"}, {"judul": "Maltosa", "nilai": ["glukosa + glukosa", "hasil pecahan pati"], "nada": "good"}]}
```

```visual
{"id": "poli", "jenis": "banding", "judul": "Polisakarida", "baris": ["Ikatan utama", "Peran"], "panel": [{"judul": "Pati", "nilai": ["alfa 1-4, cabang sedikit", "cadangan tumbuhan"], "nada": "good"}, {"judul": "Glikogen", "nilai": ["alfa 1-4 dan 1-6, sangat bercabang", "cadangan hewan"], "nada": "info"}, {"judul": "Selulosa", "nilai": ["beta 1-4", "serat, tak tercerna"], "nada": "warn"}]}
```

Pati dan selulosa sama-sama tersusun dari glukosa, tetapi pati memakai ikatan alfa yang dapat dipotong enzim kita, sedangkan selulosa memakai ikatan beta yang tidak. Selulosa menjadi serat yang memperbesar isi usus, memperlambat penyerapan gula, dan sebagian menjadi makanan bakteri usus.

Glikogen bercabang banyak sehingga memiliki banyak ujung. Karena pemecahan terjadi dari ujung, banyaknya cabang membuat glukosa dapat dilepas dengan cepat dalam jumlah besar.

Karbohidrat juga menempel pada protein dan lemak di permukaan sel. Gula pada permukaan sel darah merah, misalnya, menentukan golongan darah ABO.

```visual
{"id": "serap", "jenis": "alur", "judul": "Dari nasi sampai darah", "langkah": [{"t": "Pati", "d": "amilase ludah", "nada": "info"}, {"t": "Usus halus", "d": "amilase pankreas", "nada": "info"}, {"t": "Disakarida", "d": "enzim tepi usus", "nada": "warn"}, {"t": "Monosakarida", "d": "diserap", "nada": "good"}, {"t": "Vena porta", "d": "ke hati", "nada": "good"}]}
```

Mengunyah nasi agak lama menimbulkan rasa manis karena amilase ludah mulai memotong pati. Asam lambung menghentikannya sementara, lalu amilase pankreas melanjutkan di usus. Enzim yang menempel pada tepi usus, yaitu laktase, sukrase, dan maltase, menyelesaikan pemotongan menjadi monosakarida. Hanya bentuk tunggal yang dapat diserap.

Bila enzim kurang, gula tetap berada di lumen usus. Ia menarik air secara osmotik, lalu di usus besar difermentasi bakteri menjadi gas dan asam. Hasilnya kembung, mulas, dan diare. Produksi laktase pada banyak orang dewasa memang menurun seiring usia; radang usus juga dapat menguranginya untuk sementara.

```visual
{"id": "transpor", "jenis": "pasangan", "judul": "Pintu gula", "pasangan": [{"a": "SGLT1", "b": "glukosa bersama natrium di usus"}, {"a": "GLUT2", "b": "hati, pankreas, ginjal"}, {"a": "GLUT4", "b": "otot dan lemak, peka insulin"}, {"a": "GLUT1", "b": "eritrosit dan sawar otak"}, {"a": "GLUT3", "b": "neuron"}, {"a": "GLUT5", "b": "fruktosa"}]}
```

Glukosa tidak menembus membran lemak sendiri; ia memerlukan pengangkut. Di usus, ia naik melawan kadar dengan menumpang natrium. Prinsip itu dipakai pada oralit: gula dan garam diberikan bersama agar keduanya dan air terserap. Di otot dan jaringan lemak, insulin memindahkan pengangkut GLUT4 ke permukaan sel.

Indeks glikemik menggambarkan seberapa cepat suatu makanan menaikkan gula darah dibanding pembanding. Makanan berserat, berprotein, atau berlemak cenderung menaikkan lebih pelan. Angka itu hanya sebagian cerita; jumlah karbohidrat yang dimakan tetap menentukan besarnya beban.

Fruktosa dan galaktosa sebagian besar diolah hati setelah dibawa vena porta. Fruktosa masuk jalur di bawah langkah pengatur utama glikolisis, sehingga dalam jumlah besar lebih mudah diarahkan menjadi lemak. Konsumsi minuman manis berlebihan berkaitan dengan kegemukan, lemak hati, dan diabetes.

Gigi berlubang juga bagian dari cerita karbohidrat. Bakteri mulut memfermentasi gula menjadi asam yang melarutkan email. Makin sering gigi terpapar, makin besar risikonya, sehingga frekuensi mengemil sama pentingnya dengan jumlah gula.

## Glikolisis

```visual
{"id": "glik", "jenis": "skema", "judul": "Glikolisis: ketuk tahap", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 100\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"masuk sel lalu difosforilasi heksokinase\"><rect x=\"5\" y=\"40\" width=\"66\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"38.0\" y=\"60.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Glukosa</text></g><g data-tip=\"dua ATP dipakai; fosfofruktokinase langkah penentu\"><rect x=\"81\" y=\"40\" width=\"66\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"114.0\" y=\"60.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Investasi</text></g><path d=\"M72 57 L80 57\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"80,57 73.7,60.0 73.7,54.0\" fill=\"var(--muted)\"/><g data-tip=\"satu gula enam karbon menjadi dua tiga karbon\"><rect x=\"157\" y=\"40\" width=\"66\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"60.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Belah</text></g><path d=\"M148 57 L156 57\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"156,57 149.7,60.0 149.7,54.0\" fill=\"var(--muted)\"/><g data-tip=\"empat ATP dan dua NADH\"><rect x=\"233\" y=\"40\" width=\"66\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"266.0\" y=\"60.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Panen</text></g><path d=\"M224 57 L232 57\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"232,57 225.7,60.0 225.7,54.0\" fill=\"var(--muted)\"/><g data-tip=\"dua molekul piruvat\"><rect x=\"309\" y=\"40\" width=\"66\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"342.0\" y=\"60.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Piruvat</text></g><path d=\"M300 57 L308 57\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"308,57 301.7,60.0 301.7,54.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Di sitosol"]}, {"judul": "Modal", "svg": "<svg viewBox=\"0 0 360 100\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"masuk sel lalu difosforilasi heksokinase\"><rect x=\"5\" y=\"40\" width=\"66\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"38.0\" y=\"60.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Glukosa</text></g><g data-tip=\"dua ATP dipakai; fosfofruktokinase langkah penentu\"><rect x=\"81\" y=\"40\" width=\"66\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"114.0\" y=\"60.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Investasi</text></g><path d=\"M72 57 L80 57\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"80,57 73.7,60.0 73.7,54.0\" fill=\"var(--muted)\"/><g data-tip=\"satu gula enam karbon menjadi dua tiga karbon\"><rect x=\"157\" y=\"40\" width=\"66\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"60.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Belah</text></g><path d=\"M148 57 L156 57\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"156,57 149.7,60.0 149.7,54.0\" fill=\"var(--muted)\"/><g data-tip=\"empat ATP dan dua NADH\"><rect x=\"233\" y=\"40\" width=\"66\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"266.0\" y=\"60.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Panen</text></g><path d=\"M224 57 L232 57\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"232,57 225.7,60.0 225.7,54.0\" fill=\"var(--muted)\"/><g data-tip=\"dua molekul piruvat\"><rect x=\"309\" y=\"40\" width=\"66\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"342.0\" y=\"60.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Piruvat</text></g><path d=\"M300 57 L308 57\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"308,57 301.7,60.0 301.7,54.0\" fill=\"var(--muted)\"/></svg>", "tab": "Investasi", "nada": "warn", "butir": ["Pakai 2 ATP"]}, {"judul": "Belah", "svg": "<svg viewBox=\"0 0 360 100\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"masuk sel lalu difosforilasi heksokinase\"><rect x=\"5\" y=\"40\" width=\"66\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"38.0\" y=\"60.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Glukosa</text></g><g data-tip=\"dua ATP dipakai; fosfofruktokinase langkah penentu\"><rect x=\"81\" y=\"40\" width=\"66\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"114.0\" y=\"60.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Investasi</text></g><path d=\"M72 57 L80 57\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"80,57 73.7,60.0 73.7,54.0\" fill=\"var(--muted)\"/><g data-tip=\"satu gula enam karbon menjadi dua tiga karbon\"><rect x=\"157\" y=\"40\" width=\"66\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"60.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Belah</text></g><path d=\"M148 57 L156 57\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"156,57 149.7,60.0 149.7,54.0\" fill=\"var(--muted)\"/><g data-tip=\"empat ATP dan dua NADH\"><rect x=\"233\" y=\"40\" width=\"66\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"266.0\" y=\"60.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Panen</text></g><path d=\"M224 57 L232 57\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"232,57 225.7,60.0 225.7,54.0\" fill=\"var(--muted)\"/><g data-tip=\"dua molekul piruvat\"><rect x=\"309\" y=\"40\" width=\"66\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"342.0\" y=\"60.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Piruvat</text></g><path d=\"M300 57 L308 57\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"308,57 301.7,60.0 301.7,54.0\" fill=\"var(--muted)\"/></svg>", "tab": "Belah", "nada": "info", "butir": ["Dua triosa"]}, {"judul": "Hasil", "svg": "<svg viewBox=\"0 0 360 100\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"masuk sel lalu difosforilasi heksokinase\"><rect x=\"5\" y=\"40\" width=\"66\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"38.0\" y=\"60.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Glukosa</text></g><g data-tip=\"dua ATP dipakai; fosfofruktokinase langkah penentu\"><rect x=\"81\" y=\"40\" width=\"66\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"114.0\" y=\"60.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Investasi</text></g><path d=\"M72 57 L80 57\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"80,57 73.7,60.0 73.7,54.0\" fill=\"var(--muted)\"/><g data-tip=\"satu gula enam karbon menjadi dua tiga karbon\"><rect x=\"157\" y=\"40\" width=\"66\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"60.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Belah</text></g><path d=\"M148 57 L156 57\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"156,57 149.7,60.0 149.7,54.0\" fill=\"var(--muted)\"/><g data-tip=\"empat ATP dan dua NADH\"><rect x=\"233\" y=\"40\" width=\"66\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"266.0\" y=\"60.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Panen</text></g><path d=\"M224 57 L232 57\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"232,57 225.7,60.0 225.7,54.0\" fill=\"var(--muted)\"/><g data-tip=\"dua molekul piruvat\"><rect x=\"309\" y=\"40\" width=\"66\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"342.0\" y=\"60.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Piruvat</text></g><path d=\"M300 57 L308 57\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"308,57 301.7,60.0 301.7,54.0\" fill=\"var(--muted)\"/></svg>", "tab": "Panen", "nada": "good", "butir": ["4 ATP, 2 NADH"]}]}
```

**Glikolisis** memecah satu glukosa menjadi dua piruvat di sitosol dan tidak memerlukan oksigen. Pada tahap awal dipakai dua ATP sebagai modal. Gula enam karbon kemudian dibelah menjadi dua gula tiga karbon, dan pada tahap panen terbentuk empat ATP serta dua NADH. Hasil bersih ATP adalah dua.

```visual
{"id": "atp", "jenis": "kalkulator", "judul": "ATP bersih glikolisis", "input": [{"k": "g", "l": "Jumlah glukosa", "v": 1, "u": "molekul"}, {"k": "b", "l": "ATP dibuat per glukosa", "v": 4, "u": ""}, {"k": "p", "l": "ATP dipakai per glukosa", "v": 2, "u": ""}], "langkah": [], "hasil": {"l": "ATP bersih", "f": "g*(b-p)", "u": "ATP", "catatan": "Tanpa memperhitungkan NADH."}, "contoh": [{"nama": "sepuluh glukosa", "nilai": {"g": 10}}]}
```

Heksokinase menjebak glukosa di dalam sel dengan menambahkan fosfat. Langkah yang paling diatur ialah **fosfofruktokinase**: ia dihambat saat ATP dan sitrat berlimpah, dan dipacu saat sel kekurangan energi. Dengan begitu glukosa hanya dibakar bila diperlukan.

Sel darah merah tidak mempunyai mitokondria, sehingga seluruh energinya berasal dari glikolisis. Kekurangan enzim jalur ini, seperti piruvat kinase, membuat sel darah merah mudah rusak.

```visual
{"id": "nasib", "jenis": "skema", "judul": "Nasib piruvat: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 140\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"hasil glikolisis\"><rect x=\"135\" y=\"10\" width=\"110\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"31.6\" font-size=\"13\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Piruvat</text></g><g data-tip=\"tanpa oksigen cukup: NAD+ dipulihkan\"><rect x=\"10\" y=\"95\" width=\"100\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"60.0\" y=\"116.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Laktat</text></g><g data-tip=\"di mitokondria menuju siklus Krebs\"><rect x=\"140\" y=\"95\" width=\"100\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"116.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Asetil-KoA</text></g><g data-tip=\"awal glukoneogenesis\"><rect x=\"270\" y=\"95\" width=\"100\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"320.0\" y=\"115.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Oksaloasetat</text></g><path d=\"M150 46 L70 93\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"70,93 73.9,87.2 77.0,92.4\" fill=\"var(--muted)\"/><path d=\"M190 46 L190 93\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"190,93 187.0,86.7 193.0,86.7\" fill=\"var(--muted)\"/><path d=\"M230 46 L310 93\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"310,93 303.0,92.4 306.1,87.2\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Bergantung keadaan"]}, {"judul": "Anaerob", "svg": "<svg viewBox=\"0 0 360 140\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"hasil glikolisis\"><rect x=\"135\" y=\"10\" width=\"110\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"31.6\" font-size=\"13\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Piruvat</text></g><g data-tip=\"tanpa oksigen cukup: NAD+ dipulihkan\"><rect x=\"10\" y=\"95\" width=\"100\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"60.0\" y=\"116.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Laktat</text></g><g data-tip=\"di mitokondria menuju siklus Krebs\"><rect x=\"140\" y=\"95\" width=\"100\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"116.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Asetil-KoA</text></g><g data-tip=\"awal glukoneogenesis\"><rect x=\"270\" y=\"95\" width=\"100\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"320.0\" y=\"115.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Oksaloasetat</text></g><path d=\"M150 46 L70 93\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"70,93 73.9,87.2 77.0,92.4\" fill=\"var(--muted)\"/><path d=\"M190 46 L190 93\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"190,93 187.0,86.7 193.0,86.7\" fill=\"var(--muted)\"/><path d=\"M230 46 L310 93\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"310,93 303.0,92.4 306.1,87.2\" fill=\"var(--muted)\"/></svg>", "tab": "Laktat", "nada": "warn", "butir": ["Laktat"]}, {"judul": "Aerob", "svg": "<svg viewBox=\"0 0 360 140\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"hasil glikolisis\"><rect x=\"135\" y=\"10\" width=\"110\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"31.6\" font-size=\"13\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Piruvat</text></g><g data-tip=\"tanpa oksigen cukup: NAD+ dipulihkan\"><rect x=\"10\" y=\"95\" width=\"100\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"60.0\" y=\"116.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Laktat</text></g><g data-tip=\"di mitokondria menuju siklus Krebs\"><rect x=\"140\" y=\"95\" width=\"100\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"116.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Asetil-KoA</text></g><g data-tip=\"awal glukoneogenesis\"><rect x=\"270\" y=\"95\" width=\"100\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"320.0\" y=\"115.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Oksaloasetat</text></g><path d=\"M150 46 L70 93\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"70,93 73.9,87.2 77.0,92.4\" fill=\"var(--muted)\"/><path d=\"M190 46 L190 93\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"190,93 187.0,86.7 193.0,86.7\" fill=\"var(--muted)\"/><path d=\"M230 46 L310 93\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"310,93 303.0,92.4 306.1,87.2\" fill=\"var(--muted)\"/></svg>", "tab": "Asetil", "nada": "good", "butir": ["Krebs"]}, {"judul": "Puasa", "svg": "<svg viewBox=\"0 0 360 140\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"hasil glikolisis\"><rect x=\"135\" y=\"10\" width=\"110\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"31.6\" font-size=\"13\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Piruvat</text></g><g data-tip=\"tanpa oksigen cukup: NAD+ dipulihkan\"><rect x=\"10\" y=\"95\" width=\"100\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"60.0\" y=\"116.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Laktat</text></g><g data-tip=\"di mitokondria menuju siklus Krebs\"><rect x=\"140\" y=\"95\" width=\"100\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"116.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Asetil-KoA</text></g><g data-tip=\"awal glukoneogenesis\"><rect x=\"270\" y=\"95\" width=\"100\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"320.0\" y=\"115.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Oksaloasetat</text></g><path d=\"M150 46 L70 93\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"70,93 73.9,87.2 77.0,92.4\" fill=\"var(--muted)\"/><path d=\"M190 46 L190 93\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"190,93 187.0,86.7 193.0,86.7\" fill=\"var(--muted)\"/><path d=\"M230 46 L310 93\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"310,93 303.0,92.4 306.1,87.2\" fill=\"var(--muted)\"/></svg>", "tab": "OAA", "nada": "info", "butir": ["Buat glukosa"]}]}
```

Bila oksigen cukup dan sel memiliki mitokondria, piruvat masuk mitokondria dan menjadi asetil-KoA sambil melepas CO2. Bila oksigen kurang, misalnya saat lari sekencang-kencangnya atau saat sirkulasi terganggu, piruvat diubah menjadi laktat. Tujuannya memulihkan NAD+ agar glikolisis dapat terus berjalan. Penumpukan laktat berat menurunkan pH darah dan menjadi tanda jaringan kekurangan oksigen.

> [!klinis] Sel kanker dan glukosa
> Banyak sel tumor memakai glukosa sangat banyak, sifat yang dimanfaatkan pada pemindaian dengan glukosa bertanda.

Glikolisis juga memberi bahan untuk jalur lain. Glukosa-6-fosfat dapat masuk jalur pentosa fosfat yang menghasilkan NADPH untuk melindungi sel dari oksidasi dan untuk membuat lemak, serta gula lima karbon untuk asam nukleat. Sel darah merah sangat bergantung pada NADPH; itulah sebabnya kekurangan enzim glukosa-6-fosfat dehidrogenase membuatnya mudah pecah ketika terpapar obat atau makanan pemicu.

Di sel darah merah, sebagian zat antara glikolisis diubah menjadi 2,3-bisfosfogliserat yang membantu hemoglobin melepaskan oksigen. Kadarnya naik pada orang yang lama tinggal di dataran tinggi atau mengalami anemia, sehingga jaringan tetap mendapat oksigen.

## Siklus Krebs

```visual
{"id": "krebs", "jenis": "alur", "judul": "Siklus Krebs, urutan pokok", "langkah": [{"t": "Asetil-KoA + oksaloasetat", "d": "sitrat", "nada": "info"}, {"t": "Isositrat", "d": "lepas CO2, NADH", "nada": "warn"}, {"t": "Alfa-ketoglutarat", "d": "lepas CO2, NADH", "nada": "warn"}, {"t": "Suksinat", "d": "GTP", "nada": "good"}, {"t": "Fumarat dan malat", "d": "FADH2, NADH", "nada": "good"}]}
```

**Siklus Krebs** atau siklus asam sitrat berlangsung di matriks mitokondria. Asetil-KoA dua karbon bergabung dengan oksaloasetat empat karbon menjadi sitrat enam karbon. Dalam satu putaran, dua karbon keluar sebagai CO2 dan oksaloasetat terbentuk kembali.

```visual
{"id": "panen", "jenis": "kalkulator", "judul": "Hasil siklus Krebs", "input": [{"k": "a", "l": "Jumlah asetil-KoA", "v": 2, "u": ""}], "langkah": [], "hasil": {"l": "NADH", "f": "3*a", "u": "molekul", "catatan": "Tiap putaran: 3 NADH, 1 FADH2, 1 GTP, 2 CO2."}, "contoh": [{"nama": "satu putaran", "nilai": {"a": 1}}]}
```

Siklus ini sendiri menghasilkan sedikit energi langsung. Nilai utamanya ialah elektron yang ditampung pada NADH dan FADH2. Elektron itu mengalir di **rantai pernapasan** pada membran dalam mitokondria, memompa proton, dan aliran balik proton memutar ATP sintase. Oksigen menjadi penerima terakhir elektron dan berubah menjadi air. Karena itulah kita memerlukan oksigen.

Racun seperti sianida menghambat rantai pernapasan sehingga sel tidak dapat memakai oksigen walaupun darah penuh oksigen.

Siklus Krebs juga menjadi persimpangan. Lemak dan banyak asam amino masuk ke sini, dan zat antaranya dipakai untuk membuat asam amino, hem, serta lemak. Karena zat antara terus diambil, sel menambahnya kembali, terutama dengan mengubah piruvat menjadi oksaloasetat. Beberapa enzimnya memerlukan vitamin B, sehingga kekurangan tiamin mengganggu jaringan yang rakus energi.

Perpindahan NADH dari sitosol ke mitokondria memerlukan sistem antar-jemput karena membran dalam tidak dapat ditembus NADH. Perbedaan sistem yang dipakai tiap jaringan membuat jumlah ATP per glukosa sedikit berbeda, umumnya disebut sekitar tiga puluh. Angka itu jauh lebih besar daripada dua ATP yang diperoleh tanpa oksigen.

Itulah sebabnya jaringan yang kehilangan aliran darah cepat rusak. Sel terpaksa memakai glikolisis saja, ATP habis, pompa ion berhenti, sel membengkak, dan laktat menumpuk. Otak dan jantung paling rentan karena kebutuhan energinya besar.

## Glikogen

```visual
{"id": "glikogen", "jenis": "banding", "judul": "Membuat dan membongkar glikogen", "baris": ["Enzim utama", "Pemicu"], "panel": [{"judul": "Sintesis", "nilai": ["glikogen sintase", "insulin, sesudah makan"], "nada": "good"}, {"judul": "Pemecahan", "nilai": ["glikogen fosforilase", "glukagon, adrenalin"], "nada": "bad"}]}
```

**Glikogen** disimpan terutama di hati dan otot. Sesudah makan, insulin mendorong penyambungan glukosa menjadi rantai oleh glikogen sintase, sementara enzim pembuat cabang menambah percabangan. Saat dibutuhkan, glikogen fosforilase melepas satuan glukosa dari ujung, dan enzim pelepas cabang mengurus titik percabangan.

```visual
{"id": "hatiotot", "jenis": "banding", "judul": "Glikogen hati dan otot", "baris": ["Tujuan", "Glukosa-6-fosfatase"], "panel": [{"judul": "Hati", "nilai": ["menjaga gula darah", "ada"], "nada": "good"}, {"judul": "Otot", "nilai": ["bahan bakar sendiri", "tidak ada"], "nada": "warn"}]}
```

Perbedaan hati dan otot penting. Hati memiliki glukosa-6-fosfatase sehingga dapat melepas glukosa bebas ke darah untuk organ lain. Otot tidak memiliki enzim itu, sehingga glikogennya hanya untuk keperluannya sendiri.

Glukagon memicu pemecahan di hati saat gula darah turun, sedangkan adrenalin memicunya di hati dan otot saat keadaan genting. Keduanya bekerja lewat pemasangan fosfat pada enzim, yang sekaligus mematikan sintesis agar tidak terjadi putaran sia-sia.

Cacat bawaan enzim glikogen menimbulkan penyakit simpanan: sebagian membuat gula darah mudah jatuh dan hati membesar, sebagian membuat otot nyeri saat berolahraga.

Cadangan glikogen hati terbatas, cukup untuk sekitar semalam sampai satu hari puasa, bergantung pada kegiatan dan cadangan awal. Otot menyimpan lebih banyak secara keseluruhan, dan pelari jarak jauh yang cadangannya habis merasakan lelah mendadak. Latihan dan susunan makanan memengaruhi besarnya simpanan ini.

Bayi baru lahir, terutama yang prematur atau kecil, mempunyai cadangan sedikit sementara otaknya relatif besar. Karena itu pemberian ASI dini dan pemantauan gula darah pada kelompok berisiko sangat penting.

## Glukoneogenesis

```visual
{"id": "gng", "jenis": "alur", "judul": "Glukoneogenesis", "langkah": [{"t": "Laktat, gliserol, asam amino", "d": "", "nada": "info"}, {"t": "Oksaloasetat", "d": "di mitokondria", "nada": "warn"}, {"t": "Fosfoenolpiruvat", "d": "", "nada": "info"}, {"t": "Glukosa-6-fosfat", "d": "", "nada": "info"}, {"t": "Glukosa", "d": "di hati, ginjal", "nada": "good"}]}
```

**Glukoneogenesis** adalah pembuatan glukosa dari bahan bukan karbohidrat: laktat, gliserol, dan sebagian besar asam amino. Tempat utamanya hati, dengan bantuan ginjal. Asam lemak rantai genap tidak dapat menjadi glukosa bersih pada manusia.

Jalur ini bukan sekadar glikolisis dibalik. Tiga langkah glikolisis yang searah dilewati enzim lain, sehingga kedua jalur dapat diatur terpisah. Pembuatannya memakan energi yang diperoleh dari pembakaran lemak.

```visual
{"id": "cori", "jenis": "alur", "judul": "Siklus Cori", "langkah": [{"t": "Otot", "d": "glukosa jadi laktat", "nada": "warn"}, {"t": "Darah", "d": "laktat diangkut", "nada": "info"}, {"t": "Hati", "d": "laktat jadi glukosa", "nada": "good"}, {"t": "Darah", "d": "glukosa kembali", "nada": "info"}]}
```

Laktat dari otot dan sel darah merah dibawa ke hati, diubah kembali menjadi glukosa, lalu dikirim lagi: siklus Cori.

```visual
{"id": "puasa", "jenis": "tahap", "judul": "Sumber gula saat puasa", "tahap": [{"label": "0-4 jam", "judul": "Makanan", "nada": "good", "butir": ["serapan usus"]}, {"label": "4-24 jam", "judul": "Glikogen hati", "nada": "info", "butir": ["dibongkar"]}, {"label": "Lebih dari sehari", "judul": "Glukoneogenesis", "nada": "warn", "butir": ["asam amino, gliserol, laktat"]}, {"label": "Berhari-hari", "judul": "Keton ikut", "nada": "bad", "butir": ["otak memakai keton"]}]}
```

Alkohol banyak dalam keadaan perut kosong dapat menyebabkan gula darah jatuh karena pengolahannya di hati menghambat glukoneogenesis. Obat metformin antara lain menurunkan gula dengan mengurangi produksi glukosa hati.

```visual
{"id": "gula_darah", "jenis": "kurva", "judul": "Gula darah sesudah makan (ilustrasi)", "kualitatif": true, "x": {"min": 0, "max": 4, "label": "Jam"}, "y": {"min": 50, "max": 220, "label": "mg/dL"}, "seri": [{"nama": "Tanpa diabetes", "nada": "good", "titik": [[0, 85], [0.5, 130], [1, 125], [2, 100], [3, 88], [4, 85]]}, {"nama": "Diabetes", "nada": "bad", "titik": [[0, 150], [0.5, 190], [1, 210], [2, 200], [3, 180], [4, 165]]}]}
```

Pada diabetes, glukosa tidak masuk ke sel dengan baik dan hati terus memproduksinya, sehingga kadarnya tinggi. Protein yang lama terpapar glukosa mengalami glikasi; HbA1c memberi gambaran rata-rata gula beberapa bulan.

> [!warning] Gula rendah lebih mendesak daripada gula tinggi
> Orang yang gemetar, berkeringat, bingung, atau tak sadar akibat gula rendah harus segera ditangani. Jangan memasukkan makanan ke mulut orang tak sadar.

```visual
{"id": "pasang", "jenis": "pasangan", "judul": "Pasangkan jalur dan tempat", "pasangan": [{"a": "Glikolisis", "b": "sitosol"}, {"a": "Siklus Krebs", "b": "matriks mitokondria"}, {"a": "Rantai pernapasan", "b": "membran dalam mitokondria"}, {"a": "Glikogen cadangan darah", "b": "hati"}, {"a": "Glukoneogenesis", "b": "hati dan ginjal"}, {"a": "Pencernaan laktosa", "b": "tepi usus halus"}]}
```

```visual
{"id": "hipo", "jenis": "pohon", "judul": "Algoritma: dugaan gula darah rendah", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Sadar dan bisa menelan?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Beri gula cepat serap", "alasan": "Minuman manis atau tablet glukosa, periksa ulang, lalu makan.", "nada": "good"}, "c": {"hasil": "Gawat darurat", "alasan": "Jangan beri apa pun lewat mulut; posisikan miring dan cari pertolongan.", "nada": "bad"}}}
```

Ada dua keadaan gula tinggi yang gawat pada diabetes. Kekurangan insulin berat menimbulkan ketoasidosis dengan napas dalam dan bau keton. Gula yang sangat tinggi dengan dehidrasi berat, terutama pada lansia, dapat menurunkan kesadaran tanpa banyak keton. Keduanya memerlukan perawatan rumah sakit.

Sebaliknya, gula rendah pada pengguna insulin atau obat tertentu sering dipicu melewatkan makan, olahraga lebih berat dari biasanya, dosis keliru, atau minum alkohol. Mengenali pencetus membantu mencegah kejadian berikutnya, dan keluarga sebaiknya tahu cara menolong.

Gula darah dijaga dalam rentang yang sempit sepanjang hari walaupun makan hanya beberapa kali. Sel beta pankreas mengenali kenaikan glukosa karena glukosa yang masuk dibakar menghasilkan ATP, ATP menutup kanal kalium, membran berubah muatan, kalsium masuk, dan insulin dilepas. Obat golongan sulfonilurea memanfaatkan jalur itu dengan menutup kanal kalium secara langsung, sehingga insulin keluar walaupun gula rendah dan karenanya berisiko hipoglikemia.

Ginjal turut mengatur. Glukosa disaring lalu diserap kembali hampir seluruhnya di tubulus. Bila kadarnya melampaui kemampuan serap, glukosa muncul di urin dan menarik air, sehingga penderita diabetes sering kencing dan haus. Sebagian obat diabetes yang lebih baru sengaja menghambat penyerapan itu agar glukosa terbuang.

Aktivitas fisik membantu otot mengambil glukosa bahkan tanpa banyak insulin, karena kontraksi memindahkan pengangkut ke permukaan sel. Itu sebabnya berjalan teratur memperbaiki gula darah, dan pengguna insulin perlu menyesuaikan makan atau dosis saat berolahraga berat.

## Penerapan: kembali ke Rini

Keluhan Rini muncul setelah makanan berlaktosa dan tanpa tanda bahaya. Laktase di tepi ususnya kemungkinan sudah menurun sejak dewasa. Laktosa yang tak dipecah menahan air di usus dan difermentasi bakteri.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: Rini dan susu", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Rini kembung, mulas, diare beberapa jam setelah minum susu. Kemungkinan?", "opsi": [{"t": "Laktase kurang", "ke": "b"}, {"t": "Alergi debu", "ke": "x1"}, {"t": "Insulin berlebih", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Keluhannya mengikuti susu.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Insulin tidak memberi gambaran itu.", "nada": "bad"}, "b": {"tanya": "Mengapa diare?", "opsi": [{"t": "Laktosa menarik air dan difermentasi bakteri", "ke": "c"}, {"t": "Susu beracun", "ke": "x3"}, {"t": "Lemak tak ada", "ke": "x4"}]}, "x3": {"hasil": "Keliru", "alasan": "Orang lain minum susu yang sama tanpa keluhan.", "nada": "bad"}, "x4": {"hasil": "Keliru", "alasan": "Masalahnya gula susu.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Coba porsi kecil, produk rendah laktosa, atau enzim laktase.", "nada": "good"}}}
```

Ia tidak harus membuang susu seluruhnya. Porsi kecil bersama makanan, yogurt dan keju yang laktosanya lebih sedikit, susu rendah laktosa, atau tablet laktase dapat dicoba. Kecukupan kalsium dan vitamin D tetap dijaga. Bila ada penurunan berat, darah pada tinja, atau diare menetap, ia perlu diperiksa lebih lanjut.

Ia juga belajar membaca label. Laktosa dapat tersembunyi dalam roti, biskuit, sosis, atau bumbu instan. Jumlah kecil biasanya masih tertahankan, sehingga yang dicari adalah batas pribadinya, bukan penghindaran mutlak. Mencatat makanan dan keluhan selama beberapa minggu membantu menemukan batas itu tanpa membuat menu menjadi terlalu sempit.

## Sudut Dokter

Dokter menanyakan hubungan keluhan dengan jenis makanan, lama gejala, obat, riwayat infeksi usus, dan tanda bahaya. Uji napas hidrogen atau percobaan menghindari lalu memberi kembali laktosa dapat membantu memastikan.

Dokter juga menanyakan riwayat keluarga dan pola makan, lalu menilai apakah gejala dapat berasal dari keadaan lain seperti penyakit seliak, radang usus, gangguan tiroid, atau sindrom usus iritabel. Intoleransi laktosa yang muncul mendadak sesudah infeksi usus sering membaik dalam beberapa minggu, sehingga pembatasan tidak perlu seumur hidup.

Bila keluhan tetap ada meskipun laktosa sudah dihindari sepenuhnya selama beberapa minggu, penyebab lain perlu dicari. Penyakit seliak, misalnya, merusak tepi usus tempat laktase berada, sehingga intoleransi laktosa hanya merupakan akibatnya. Infeksi parasit dan pemakaian antibiotik juga dapat menimbulkan gambaran serupa. Pemeriksaan lanjutan dipilih menurut temuan dan usia pasien.

Anak yang tumbuh perlu perhatian khusus agar pembatasan susu tidak mengurangi asupan energi, protein, dan kalsium. Konsultasi gizi membantu keluarga memilih pengganti yang setara, dan pertumbuhan anak dipantau secara berkala.

Dengan penjelasan itu Rini memahami bahwa keluhannya dapat dikendalikan dan kapan ia perlu kembali untuk diperiksa lagi oleh dokter.

## Sudut Apoteker

Apoteker memeriksa kandungan laktosa sebagai bahan tambahan tablet, menjelaskan cara memakai enzim laktase bersama suapan pertama, membedakan intoleransi dari alergi protein susu, dan merujuk bila ada tanda bahaya.

## Pola kasus high-yield {highyield}

- Ikatan beta pada selulosa tak tercerna.
- Glikolisis bersih 2 ATP.
- Fosfofruktokinase langkah penentu.
- Otot tidak punya glukosa-6-fosfatase.
- Laktat ke hati: siklus Cori.
- Alkohol saat puasa dapat menjatuhkan gula.

## Flashcard {kartu}

- [struktur karbohidrat] Apa dua monosakarida penyusun gula susu? :: Galaktosa dan glukosa
- [struktur karbohidrat] Apa dua monosakarida penyusun gula meja? :: Glukosa dan fruktosa
- [struktur karbohidrat] Apa ikatan penghubung antar satuan gula? :: Ikatan glikosida
- [struktur karbohidrat] Apa polisakarida cadangan pada hewan dan manusia? :: Glikogen bercabang
- [struktur karbohidrat] Apa polisakarida tumbuhan yang jadi serat? :: Selulosa (beta 1-4)
- [struktur karbohidrat] Apa enzim pemecah pati di ludah? :: Amilase ludah
- [struktur karbohidrat] Apa pengangkut glukosa otot peka insulin? :: GLUT4 (otot, lemak)
- [struktur karbohidrat] Apa ion pendamping glukosa masuk sel usus? :: Ion natrium
- [glikolisis] Apa tempat berlangsungnya glikolisis di sel? :: Sitosol sel
- [glikolisis] Apa hasil akhir glikolisis per glukosa? :: Dua piruvat
- [glikolisis] Apa ATP bersih glikolisis tiap glukosa? :: Dua ATP
- [glikolisis] Apa enzim penentu laju utama glikolisis? :: Fosfofruktokinase-1
- [glikolisis] Apa enzim penjebak glukosa dalam sel? :: Heksokinase (glukokinase)
- [glikolisis] Apa hasil piruvat saat oksigen kurang? :: Asam laktat
- [glikolisis] Apa sel yang hanya mengandalkan glikolisis? :: Sel darah merah
- [glikolisis] Apa molekul yang dipulihkan pembentukan laktat? :: NAD+ (teroksidasi)
- [siklus krebs] Apa tempat siklus Krebs berlangsung dalam sel? :: Matriks mitokondria
- [siklus krebs] Apa molekul penerima asetil pada siklus Krebs? :: Oksaloasetat empat karbon
- [siklus krebs] Apa produk pertama siklus asam sitrat? :: Sitrat enam karbon
- [siklus krebs] Apa gas yang dilepas siklus Krebs? :: Karbon dioksida
- [siklus krebs] Apa jumlah NADH tiap putaran Krebs? :: Tiga NADH
- [siklus krebs] Apa penerima elektron terakhir rantai pernapasan? :: Oksigen menjadi air
- [siklus krebs] Apa enzim pembuat ATP digerakkan proton? :: ATP sintase
- [siklus krebs] Apa racun penghambat rantai pernapasan terkenal? :: Sianida (juga CO)
- [glikogen] Apa dua organ penyimpan glikogen utama? :: Hati dan otot
- [glikogen] Apa enzim pembuat rantai glikogen tubuh? :: Glikogen sintase
- [glikogen] Apa enzim pembongkar rantai glikogen tubuh? :: Glikogen fosforilase
- [glikogen] Apa enzim hati pelepas glukosa bebas? :: Glukosa-6-fosfatase
- [glikogen] Apa hormon pemecah glikogen hati saat puasa? :: Glukagon pankreas
- [glikogen] Apa hormon pendorong penyimpanan glikogen tubuh? :: Insulin pankreas
- [glikogen] Apa hormon darurat pemecah glikogen otot? :: Adrenalin (epinefrin)
- [glikogen] Apa ikatan pada titik cabang glikogen? :: Alfa 1-6
- [glukoneogenesis] Apa organ utama tempat glukoneogenesis berjalan? :: Hati (dibantu ginjal)
- [glukoneogenesis] Apa tiga bahan utama glukoneogenesis tubuh? :: Laktat, gliserol, asam amino
- [glukoneogenesis] Apa nama daur laktat otot ke hati? :: Siklus Cori
- [glukoneogenesis] Apa sumber energi utama pembuatan glukosa hati? :: Pembakaran asam lemak
- [glukoneogenesis] Apa zat diminum penghambat glukoneogenesis saat puasa? :: Alkohol (etanol)
- [glukoneogenesis] Apa obat diabetes penekan produksi glukosa hati? :: Metformin oral
- [glukoneogenesis] Apa sumber gula utama setelah sehari puasa? :: Glukoneogenesis hati
- [glukoneogenesis] Apa pemeriksaan rata-rata gula beberapa bulan? :: HbA1c darah
