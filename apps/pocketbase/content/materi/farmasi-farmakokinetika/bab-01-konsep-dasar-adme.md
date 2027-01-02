<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan cara obat menembus membran dan bagaimana pH mengubah kemampuan itu.
- Menelusuri nasib obat: diserap, disebarkan, diubah, lalu dibuang.
- Memakai empat angka pokok farmakokinetik: bioavailabilitas, volume distribusi, klirens, dan waktu paruh.
- Menghitung dosis muatan dan dosis rumatan, lalu menyesuaikannya untuk pasien tertentu.
- Meramalkan akibat induksi dan inhibisi enzim, serta gangguan ginjal dan hati.
- Sebagai apoteker: menentukan kapan sampel kadar obat diambil dan bagaimana membacanya.

## Peta bab

Dua pasien minum obat yang sama dengan dosis yang sama. Yang satu sembuh, yang lain keracunan. Obatnya tidak berubah. Yang berbeda adalah **apa yang dilakukan tubuh terhadap obat itu**.

Itulah **farmakokinetik**: perjalanan kadar obat dari waktu ke waktu. Pasangannya, **farmakodinamik**, membahas apa yang dilakukan obat terhadap tubuh dan dikupas di bab berikutnya. Di antara keduanya berdiri satu penghubung: **kadar**. Dosis menentukan kadar, kadar menentukan efek.

Perjalanan itu diringkas menjadi **ADME**: absorpsi, distribusi, metabolisme, dan ekskresi. Metabolisme dan ekskresi bersama-sama disebut **eliminasi**.

```visual
{"jenis":"hierarki","judul":"Peta farmakokinetik","akar":{"t":"Farmakokinetik","d":"Apa yang dilakukan tubuh terhadap obat","anak":[{"t":"Absorpsi","d":"Masuk ke darah","anak":[{"t":"Bioavailabilitas","d":"Seberapa banyak yang sampai"},{"t":"Laju absorpsi","d":"Seberapa cepat sampai"}]},{"t":"Distribusi","d":"Menyebar ke jaringan","anak":[{"t":"Volume distribusi","d":"Seberapa luas menyebar"}]},{"t":"Eliminasi","d":"Obat aktif berkurang","anak":[{"t":"Metabolisme","d":"Diubah, terutama di hati"},{"t":"Ekskresi","d":"Dibuang, terutama oleh ginjal"},{"t":"Klirens","d":"Kemampuan membuang"}]}]}}
```

## Menembus membran

Hampir setiap langkah perjalanan obat berarti melewati pembatas: dinding usus, dinding kapiler, membran sel, sawar darah-otak. Ada empat cara melewatinya. Ketuk tiap jalur pada gambar.

```visual
{"id": "membran", "jenis": "skema", "judul": "Empat jalan menembus membran", "panel": [{"judul": "Ketuk tiap jalur", "svg": "<svg viewBox=\"0 0 360 252\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><text x=\"180\" y=\"16.0\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--muted)\" text-anchor=\"middle\">Luar membran (misalnya rongga usus)</text><rect x=\"8\" y=\"104\" width=\"30\" height=\"52\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><rect x=\"58\" y=\"104\" width=\"294\" height=\"52\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><g data-tip=\"Difusi air: lewat celah dan pori berair, mengikuti beda kadar. Obat yang menempel pada albumin tidak bisa lewat. Kapiler otak tidak punya pori ini.\"><rect x=\"7\" y=\"30\" width=\"82\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\"/><text x=\"48.0\" y=\"47.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Difusi</text><text x=\"48.0\" y=\"60.5\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">air</text><path d=\"M48 76 L48 190\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"48,190 45.0,183.7 51.0,183.7\" fill=\"var(--blue)\"/></g><g data-tip=\"Difusi lipid: jalur terpenting. Obat larut lemak dan tak bermuatan menembus langsung. Tidak bisa jenuh.\"><rect x=\"95\" y=\"30\" width=\"82\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\"/><text x=\"136.0\" y=\"47.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Difusi</text><text x=\"136.0\" y=\"60.5\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lipid</text><path d=\"M136 76 L136 190\" fill=\"none\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,190 133.0,183.7 139.0,183.7\" fill=\"var(--green)\"/></g><g data-tip=\"Pengangkut khusus: selektif, bisa jenuh, bisa dihambat. P-glikoprotein memompa obat kembali keluar (garis putus merah).\"><rect x=\"183\" y=\"30\" width=\"82\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/><text x=\"224.0\" y=\"47.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pengangkut</text><text x=\"224.0\" y=\"60.5\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">khusus</text><ellipse cx=\"212\" cy=\"130\" rx=\"11\" ry=\"32\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/><ellipse cx=\"236\" cy=\"130\" rx=\"11\" ry=\"32\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/><path d=\"M224 76 L224 190\" fill=\"none\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"224,190 221.0,183.7 227.0,183.7\" fill=\"var(--amber)\"/><path d=\"M256 188 L256 80\" fill=\"none\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polygon points=\"256,80 259.0,86.3 253.0,86.3\" fill=\"var(--red)\"/><text x=\"264\" y=\"199.3\" font-size=\"9.5\" font-weight=\"500\" fill=\"var(--red)\" text-anchor=\"middle\">pompa</text><text x=\"264\" y=\"210.7\" font-size=\"9.5\" font-weight=\"500\" fill=\"var(--red)\" text-anchor=\"middle\">keluar</text></g><g data-tip=\"Endositosis: membran membungkus molekul besar menjadi gelembung. Contoh vitamin B12 dengan faktor intrinsik.\"><rect x=\"271\" y=\"30\" width=\"82\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"312.0\" y=\"47.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Endo-</text><text x=\"312.0\" y=\"60.5\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">sitosis</text><path d=\"M290 104 C292 150 332 150 334 104\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><circle cx=\"312\" cy=\"124\" r=\"10\" fill=\"var(--muted)\"/><circle cx=\"312\" cy=\"182\" r=\"18\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\"/><circle cx=\"312\" cy=\"182\" r=\"7\" fill=\"var(--muted)\"/><path d=\"M312 138 L312 160\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polygon points=\"312,160 309.0,153.7 315.0,153.7\" fill=\"var(--muted)\"/></g><text x=\"180\" y=\"240.0\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--muted)\" text-anchor=\"middle\">Dalam sel atau darah</text></svg>", "nada": "info", "butir": ["Perhatikan garis putus merah: pompa yang mengeluarkan obat lagi."]}]}
```

**Difusi lipid** paling penting, karena tubuh penuh dengan membran berlemak. Obat yang larut lemak menembus sendiri, mengikuti beda kadar. Menurut **hukum Fick**, aliran obat makin besar bila beda kadarnya besar, permukaannya luas, membrannya mudah ditembus, dan jaraknya tipis. Itu sebabnya usus halus, dengan permukaannya yang sangat luas, menjadi tempat penyerapan utama.

**Difusi air** berlangsung lewat celah dan pori berair. Obat yang menempel pada protein besar seperti albumin tidak bisa lewat. Kapiler otak dan testis tidak punya pori seperti itu, sehingga jaringan di baliknya lebih terlindung.

**Pengangkut khusus** dipakai oleh molekul yang terlalu besar atau kurang larut lemak. Ciri pembedanya: **selektif, bisa jenuh, dan bisa dihambat**. Salah satu yang penting adalah **P-glikoprotein**, pompa yang membuang obat keluar dari sel, antara lain di otak dan di dinding usus.

**Endositosis** menelan molekul besar dengan cara membungkusnya, misalnya vitamin B12 yang terikat faktor intrinsik.

```visual
{"jenis":"banding","judul":"Empat cara menembus","baris":["Butuh pengangkut?","Bisa jenuh?","Contoh"],"panel":[{"judul":"Difusi lipid","nilai":["Tidak","Tidak","Sebagian besar obat larut lemak"],"nada":"good"},{"judul":"Difusi air","nilai":["Tidak","Tidak","Molekul kecil larut air lewat celah antarsel"],"nada":"info"},{"judul":"Pengangkut khusus","nilai":["Ya","Ya","Obat yang mirip asam amino atau gula; P-glikoprotein"],"nada":"warn"},{"judul":"Endositosis","nilai":["Reseptor di membran","Terbatas","Vitamin B12 dengan faktor intrinsik"],"nada":"info"}]}
```

## Ionisasi, pH, dan penjebakan ion

Sebagian besar obat adalah **asam lemah** atau **basa lemah**. Keduanya bisa bermuatan atau tidak, tergantung pH sekitarnya. Aturannya sederhana: **bentuk bermuatan sulit menembus membran, bentuk tak bermuatan mudah**.

- Asam lemah: bentuk yang **berproton** netral. Di lingkungan asam ia netral dan mudah menembus.
- Basa lemah: bentuk yang **berproton** bermuatan. Di lingkungan asam ia bermuatan dan sulit menembus.

Persamaan **Henderson-Hasselbalch** merumuskannya: log (bentuk berproton ÷ bentuk tak berproton) = pKa − pH. **pKa** adalah pH ketika kedua bentuk sama banyak. Makin rendah pH dibanding pKa, makin banyak bentuk berproton.

Geser pKa, pH, dan jenis obat di bawah ini, lalu perhatikan kapan obat menjadi mudah menembus.

```visual
{"jenis":"simulasi","model":"ionisasi","judul":"Obat terion atau tidak pada pH tertentu","nilai":{"pka":4.5,"ph":7.4,"asam":1}}
```

Dari sini lahir **penjebakan ion**. Obat menembus membran dalam bentuk netral, lalu berubah menjadi bermuatan di sisi seberang dan tidak bisa kembali. Di urin, peristiwa ini bisa dimanfaatkan:

- **Asam lemah** (misalnya salisilat) lebih cepat dibuang bila urin **dibasakan**.
- **Basa lemah** (misalnya amfetamin) lebih cepat dibuang bila urin **diasamkan**.

Pada contoh metamfetamin di buku teks, urin yang jauh lebih asam daripada darah membuat kadar total di urin lebih dari 25 kali kadar di darah. Basa yang sama sekali bermuatan, yaitu **amina kuaterner**, selalu bermuatan pada pH berapa pun.

```visual
{"jenis":"pasangan","judul":"Jodohkan keadaan dengan akibatnya","pasangan":[{"a":"Asam lemah di urin basa","b":"Makin bermuatan, makin banyak terbuang"},{"a":"Basa lemah di urin asam","b":"Terjebak sebagai ion dan ikut kencing"},{"a":"pH sama dengan pKa","b":"Separuh bermuatan, separuh netral"},{"a":"Amina kuaterner","b":"Selalu bermuatan pada pH berapa pun"},{"a":"Asam lemah di lingkungan asam","b":"Sebagian besar netral dan mudah menembus"}]}
```

## Absorpsi

**Absorpsi** adalah perpindahan obat dari tempat pemberian ke darah. Ada dua hal yang dinilai, dan jangan dicampur: **seberapa banyak** dan **seberapa cepat**.

Obat oral bisa tidak terserap utuh karena beberapa sebab. Obat yang terlalu larut air sulit menembus membran lemak, misalnya atenolol. Obat yang terlalu larut lemak tidak cukup larut untuk melewati lapisan air di permukaan sel. Sebagian dipompa balik ke rongga usus oleh P-glikoprotein. Bakteri usus juga bisa mengubah obat; pemberian antibiotik tertentu dapat menaikkan kadar digoksin sampai dua kali karena bakteri yang biasa merusaknya berkurang.

Jus grapefruit menghambat enzim dan pompa di dinding usus, sehingga obat tertentu masuk jauh lebih banyak.

Laju absorpsi punya dua pola:

- **Orde satu**: laju sebanding dengan jumlah obat terlarut yang masih ada di saluran cerna. Ini yang lazim.
- **Orde nol**: laju tetap, tidak peduli berapa yang tersisa. Terjadi bila dikendalikan pengosongan lambung atau oleh sediaan lepas terkendali.

```visual
{"jenis":"alur","judul":"Rintangan yang dilalui satu tablet","langkah":[{"t":"Hancur dan larut","d":"Obat harus terlarut lebih dulu"},{"t":"Bertahan","d":"Tidak rusak oleh asam, enzim, atau bakteri","nada":"warn"},{"t":"Menembus dinding usus","d":"Difusi lipid atau pengangkut; sebagian dipompa balik"},{"t":"Lewat hati","d":"Vena porta membawa obat ke hati lebih dulu","nada":"warn"},{"t":"Sirkulasi sistemik","d":"Yang sampai utuh dihitung sebagai bioavailabilitas","nada":"good"}]}
```

## Bioavailabilitas dan AUC

**Bioavailabilitas (F)** adalah bagian obat utuh yang sampai ke sirkulasi sistemik lewat rute apa pun. Suntikan intravena bernilai 1 (100%) menurut definisi.

Ukurannya diambil dari **AUC**, yaitu luas di bawah kurva kadar terhadap waktu. Bila eliminasi orde satu, AUC sebanding dengan jumlah obat yang masuk. Karena itu:

F = (AUC oral ÷ AUC IV) × (dosis IV ÷ dosis oral).

```visual
{"jenis":"kurva","judul":"Banyaknya sama, kecepatannya beda","kualitatif":true,"x":{"min":0,"max":24,"label":"Waktu sesudah diminum (jam)"},"y":{"min":0,"max":100,"label":"Kadar obat di darah"},"seri":[{"nama":"A: cepat dan lengkap","nada":"good","titik":[[0,0],[1,60],[2,78],[4,62],[8,32],[12,16],[18,6],[24,2]]},{"nama":"B: separuh yang terserap","nada":"warn","titik":[[0,0],[1,30],[2,39],[4,31],[8,16],[12,8],[18,3],[24,1]]},{"nama":"C: lengkap tetapi lambat","nada":"info","titik":[[0,0],[1,20],[2,34],[4,46],[8,40],[12,28],[18,14],[24,6]]}]}
```

Bandingkan ketiganya. B punya AUC separuh A: **jumlah** yang masuk lebih sedikit. C punya puncak lebih rendah dan lebih lambat daripada A, walaupun jumlahnya sama: **lajunya** yang berbeda. Untuk obat tidur yang diminum sekali, kecepatan menentukan seberapa cepat pasien mengantuk. Untuk dosis berulang, A dan C memberi rata-rata kadar yang sama, hanya naik-turunnya yang beda.

**Lintas pertama** terjadi karena darah dari usus singgah dulu di hati. Bagian yang diambil hati sekali lewat disebut **rasio ekstraksi (ER)**, yaitu klirens hati dibagi aliran darah hati (sekitar 90 L/jam pada orang 70 kg). Lalu F = f × (1 − ER), dengan f bagian yang terserap dari usus.

```visual
{"jenis":"kalkulator","judul":"Bioavailabilitas dari AUC","input":[{"k":"ao","l":"AUC oral","v":30,"u":"mg·jam/L"},{"k":"do","l":"Dosis oral","v":200,"u":"mg"},{"k":"ai","l":"AUC intravena","v":40,"u":"mg·jam/L"},{"k":"di","l":"Dosis intravena","v":100,"u":"mg"}],"hasil":{"l":"Bioavailabilitas oral","f":"ao/ai*di/do*100","u":"%","catatan":"Selalu koreksi dengan dosis masing-masing."},"contoh":[{"nama":"Dosis berbeda","nilai":{"ao":30,"do":200,"ai":40,"di":100}},{"nama":"Dosis sama","nilai":{"ao":20,"do":100,"ai":50,"di":100}}]}
```

## Distribusi dan ikatan protein

Setelah masuk darah, obat menyebar. Seberapa jauh tergantung aliran darah ke jaringan, kelarutan dalam lemak, dan kemampuan mengikat protein di darah atau di jaringan.

```visual
{"id": "adme", "jenis": "skema", "judul": "Perjalanan obat di dalam tubuh", "panel": [{"judul": "Absorpsi", "svg": "<svg viewBox=\"0 0 360 306\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M70 128 L134 72\" fill=\"none\" stroke=\"var(--amber)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"134,72 131.3,78.4 127.3,73.9\" fill=\"var(--amber)\"/><text x=\"62\" y=\"92.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">vena porta</text><path d=\"M180 84 L180 128\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,128 177.0,121.7 183.0,121.7\" fill=\"var(--blue)\"/><path d=\"M132 46 L36 128\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polygon points=\"36,128 38.8,121.6 42.8,126.2\" fill=\"var(--muted)\"/><text x=\"52\" y=\"44.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">empedu</text><path d=\"M238 148 L258 148\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"258,148 251.7,151.0 251.7,145.0\" fill=\"var(--muted)\"/><path d=\"M258 170 L238 170\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"238,170 244.3,167.0 244.3,173.0\" fill=\"var(--muted)\"/><path d=\"M180 188 L180 234\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,234 177.0,227.7 183.0,227.7\" fill=\"var(--muted)\"/><path d=\"M228 264 L258 264\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"258,264 251.7,267.0 251.7,261.0\" fill=\"var(--muted)\"/><path d=\"M54 188 L54 234\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"54,234 51.0,227.7 57.0,227.7\" fill=\"var(--muted)\"/><g data-tip=\"Usus: tempat utama absorpsi obat oral. Permukaannya sangat luas. P-glikoprotein memompa sebagian obat kembali.\"><rect x=\"8\" y=\"130\" width=\"92\" height=\"56\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"54.0\" y=\"162.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Usus</text></g><g data-tip=\"Hati: organ utama metabolisme (fase I oleh CYP, fase II konjugasi). Juga tempat lintas pertama dan pembuatan empedu.\"><rect x=\"134\" y=\"26\" width=\"92\" height=\"56\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"58.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hati</text></g><g data-tip=\"Darah: obat terikat protein dan obat bebas. Hanya yang bebas bisa keluar pembuluh, bekerja, dan disaring.\"><rect x=\"124\" y=\"130\" width=\"112\" height=\"56\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"162.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Darah</text></g><g data-tip=\"Jaringan: otot, lemak, organ sasaran. Makin banyak ditimbun di sini, makin besar volume distribusi.\"><rect x=\"260\" y=\"130\" width=\"92\" height=\"56\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"306.0\" y=\"162.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Jaringan</text></g><g data-tip=\"Ginjal: filtrasi, sekresi, dan reabsorpsi. Jalur utama pembuangan obat yang larut air.\"><rect x=\"134\" y=\"236\" width=\"92\" height=\"56\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"268.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ginjal</text></g><g data-tip=\"Urin: tempat keluarnya obat utuh atau metabolit yang larut air.\"><rect x=\"260\" y=\"236\" width=\"92\" height=\"56\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"306.0\" y=\"268.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Urin</text></g><g data-tip=\"Feses: obat yang tidak terserap, atau yang dibuang lewat empedu dan tidak diserap lagi.\"><rect x=\"8\" y=\"236\" width=\"92\" height=\"56\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"54.0\" y=\"268.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Feses</text></g></svg>", "tab": "A", "nada": "warn", "butir": ["Dari usus, lewat vena porta, singgah di hati, baru beredar."]}, {"judul": "Distribusi", "svg": "<svg viewBox=\"0 0 360 306\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M70 128 L134 72\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"134,72 131.3,78.4 127.3,73.9\" fill=\"var(--muted)\"/><text x=\"62\" y=\"92.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">vena porta</text><path d=\"M180 84 L180 128\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,128 177.0,121.7 183.0,121.7\" fill=\"var(--muted)\"/><path d=\"M132 46 L36 128\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polygon points=\"36,128 38.8,121.6 42.8,126.2\" fill=\"var(--muted)\"/><text x=\"52\" y=\"44.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">empedu</text><path d=\"M238 148 L258 148\" fill=\"none\" stroke=\"var(--green)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"258,148 251.7,151.0 251.7,145.0\" fill=\"var(--green)\"/><path d=\"M258 170 L238 170\" fill=\"none\" stroke=\"var(--green)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"238,170 244.3,167.0 244.3,173.0\" fill=\"var(--green)\"/><path d=\"M180 188 L180 234\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,234 177.0,227.7 183.0,227.7\" fill=\"var(--muted)\"/><path d=\"M228 264 L258 264\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"258,264 251.7,267.0 251.7,261.0\" fill=\"var(--muted)\"/><path d=\"M54 188 L54 234\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"54,234 51.0,227.7 57.0,227.7\" fill=\"var(--muted)\"/><g data-tip=\"Usus: tempat utama absorpsi obat oral. Permukaannya sangat luas. P-glikoprotein memompa sebagian obat kembali.\"><rect x=\"8\" y=\"130\" width=\"92\" height=\"56\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"54.0\" y=\"162.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Usus</text></g><g data-tip=\"Hati: organ utama metabolisme (fase I oleh CYP, fase II konjugasi). Juga tempat lintas pertama dan pembuatan empedu.\"><rect x=\"134\" y=\"26\" width=\"92\" height=\"56\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"58.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hati</text></g><g data-tip=\"Darah: obat terikat protein dan obat bebas. Hanya yang bebas bisa keluar pembuluh, bekerja, dan disaring.\"><rect x=\"124\" y=\"130\" width=\"112\" height=\"56\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"162.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Darah</text></g><g data-tip=\"Jaringan: otot, lemak, organ sasaran. Makin banyak ditimbun di sini, makin besar volume distribusi.\"><rect x=\"260\" y=\"130\" width=\"92\" height=\"56\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"306.0\" y=\"162.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Jaringan</text></g><g data-tip=\"Ginjal: filtrasi, sekresi, dan reabsorpsi. Jalur utama pembuangan obat yang larut air.\"><rect x=\"134\" y=\"236\" width=\"92\" height=\"56\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"268.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ginjal</text></g><g data-tip=\"Urin: tempat keluarnya obat utuh atau metabolit yang larut air.\"><rect x=\"260\" y=\"236\" width=\"92\" height=\"56\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"306.0\" y=\"268.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Urin</text></g><g data-tip=\"Feses: obat yang tidak terserap, atau yang dibuang lewat empedu dan tidak diserap lagi.\"><rect x=\"8\" y=\"236\" width=\"92\" height=\"56\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"54.0\" y=\"268.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Feses</text></g></svg>", "tab": "D", "nada": "info", "butir": ["Bolak-balik antara darah dan jaringan."]}, {"judul": "Metabolisme", "svg": "<svg viewBox=\"0 0 360 306\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M70 128 L134 72\" fill=\"none\" stroke=\"var(--amber)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"134,72 131.3,78.4 127.3,73.9\" fill=\"var(--amber)\"/><text x=\"62\" y=\"92.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">vena porta</text><path d=\"M180 84 L180 128\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,128 177.0,121.7 183.0,121.7\" fill=\"var(--blue)\"/><path d=\"M132 46 L36 128\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polygon points=\"36,128 38.8,121.6 42.8,126.2\" fill=\"var(--muted)\"/><text x=\"52\" y=\"44.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">empedu</text><path d=\"M238 148 L258 148\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"258,148 251.7,151.0 251.7,145.0\" fill=\"var(--muted)\"/><path d=\"M258 170 L238 170\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"238,170 244.3,167.0 244.3,173.0\" fill=\"var(--muted)\"/><path d=\"M180 188 L180 234\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,234 177.0,227.7 183.0,227.7\" fill=\"var(--muted)\"/><path d=\"M228 264 L258 264\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"258,264 251.7,267.0 251.7,261.0\" fill=\"var(--muted)\"/><path d=\"M54 188 L54 234\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"54,234 51.0,227.7 57.0,227.7\" fill=\"var(--muted)\"/><g data-tip=\"Usus: tempat utama absorpsi obat oral. Permukaannya sangat luas. P-glikoprotein memompa sebagian obat kembali.\"><rect x=\"8\" y=\"130\" width=\"92\" height=\"56\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"54.0\" y=\"162.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Usus</text></g><g data-tip=\"Hati: organ utama metabolisme (fase I oleh CYP, fase II konjugasi). Juga tempat lintas pertama dan pembuatan empedu.\"><rect x=\"134\" y=\"26\" width=\"92\" height=\"56\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"58.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hati</text></g><g data-tip=\"Darah: obat terikat protein dan obat bebas. Hanya yang bebas bisa keluar pembuluh, bekerja, dan disaring.\"><rect x=\"124\" y=\"130\" width=\"112\" height=\"56\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"162.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Darah</text></g><g data-tip=\"Jaringan: otot, lemak, organ sasaran. Makin banyak ditimbun di sini, makin besar volume distribusi.\"><rect x=\"260\" y=\"130\" width=\"92\" height=\"56\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"306.0\" y=\"162.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Jaringan</text></g><g data-tip=\"Ginjal: filtrasi, sekresi, dan reabsorpsi. Jalur utama pembuangan obat yang larut air.\"><rect x=\"134\" y=\"236\" width=\"92\" height=\"56\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"268.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ginjal</text></g><g data-tip=\"Urin: tempat keluarnya obat utuh atau metabolit yang larut air.\"><rect x=\"260\" y=\"236\" width=\"92\" height=\"56\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"306.0\" y=\"268.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Urin</text></g><g data-tip=\"Feses: obat yang tidak terserap, atau yang dibuang lewat empedu dan tidak diserap lagi.\"><rect x=\"8\" y=\"236\" width=\"92\" height=\"56\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"54.0\" y=\"268.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Feses</text></g></svg>", "tab": "M", "nada": "bad", "butir": ["Hati mengubah obat menjadi lebih larut air."]}, {"judul": "Ekskresi", "svg": "<svg viewBox=\"0 0 360 306\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M70 128 L134 72\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"134,72 131.3,78.4 127.3,73.9\" fill=\"var(--muted)\"/><text x=\"62\" y=\"92.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">vena porta</text><path d=\"M180 84 L180 128\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,128 177.0,121.7 183.0,121.7\" fill=\"var(--muted)\"/><path d=\"M132 46 L36 128\" fill=\"none\" stroke=\"var(--red)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polygon points=\"36,128 38.8,121.6 42.8,126.2\" fill=\"var(--red)\"/><text x=\"52\" y=\"44.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">empedu</text><path d=\"M238 148 L258 148\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"258,148 251.7,151.0 251.7,145.0\" fill=\"var(--muted)\"/><path d=\"M258 170 L238 170\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"238,170 244.3,167.0 244.3,173.0\" fill=\"var(--muted)\"/><path d=\"M180 188 L180 234\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,234 177.0,227.7 183.0,227.7\" fill=\"var(--blue)\"/><path d=\"M228 264 L258 264\" fill=\"none\" stroke=\"var(--green)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"258,264 251.7,267.0 251.7,261.0\" fill=\"var(--green)\"/><path d=\"M54 188 L54 234\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"54,234 51.0,227.7 57.0,227.7\" fill=\"var(--muted)\"/><g data-tip=\"Usus: tempat utama absorpsi obat oral. Permukaannya sangat luas. P-glikoprotein memompa sebagian obat kembali.\"><rect x=\"8\" y=\"130\" width=\"92\" height=\"56\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"54.0\" y=\"162.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Usus</text></g><g data-tip=\"Hati: organ utama metabolisme (fase I oleh CYP, fase II konjugasi). Juga tempat lintas pertama dan pembuatan empedu.\"><rect x=\"134\" y=\"26\" width=\"92\" height=\"56\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"58.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hati</text></g><g data-tip=\"Darah: obat terikat protein dan obat bebas. Hanya yang bebas bisa keluar pembuluh, bekerja, dan disaring.\"><rect x=\"124\" y=\"130\" width=\"112\" height=\"56\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"162.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Darah</text></g><g data-tip=\"Jaringan: otot, lemak, organ sasaran. Makin banyak ditimbun di sini, makin besar volume distribusi.\"><rect x=\"260\" y=\"130\" width=\"92\" height=\"56\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"306.0\" y=\"162.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Jaringan</text></g><g data-tip=\"Ginjal: filtrasi, sekresi, dan reabsorpsi. Jalur utama pembuangan obat yang larut air.\"><rect x=\"134\" y=\"236\" width=\"92\" height=\"56\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"268.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ginjal</text></g><g data-tip=\"Urin: tempat keluarnya obat utuh atau metabolit yang larut air.\"><rect x=\"260\" y=\"236\" width=\"92\" height=\"56\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"306.0\" y=\"268.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Urin</text></g><g data-tip=\"Feses: obat yang tidak terserap, atau yang dibuang lewat empedu dan tidak diserap lagi.\"><rect x=\"8\" y=\"236\" width=\"92\" height=\"56\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"54.0\" y=\"268.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Feses</text></g></svg>", "tab": "E", "nada": "good", "butir": ["Lewat urin, atau lewat empedu ke feses.", "Sebagian obat empedu diserap lagi: siklus enterohepatik."]}]}
```

Dalam darah, obat ada dalam dua bentuk: **terikat protein** dan **bebas**. Hanya bentuk bebas yang menembus pembuluh, bekerja, disaring ginjal, dan dimetabolisme. Protein utama pengikatnya:

- **Albumin**, antara lain untuk fenitoin, salisilat, dan disopiramid. Kadarnya turun pada banyak penyakit.
- **Alfa-1 asam glikoprotein**, antara lain untuk lidokain, propranolol, dan kuinidin. Kadarnya naik pada peradangan akut.

Banyak orang mengira obat yang tergusur dari albumin akan menjadi racun. Kenyataannya tubuh sistem terbuka: bagian bebas yang bertambah juga lebih cepat dibuang, sehingga kadar bebas kembali seperti semula. Interaksi yang benar-benar berbahaya biasanya terjadi karena obat penggusurnya **sekaligus menghambat klirens**.

Yang penting secara praktis ada pada **membaca hasil laboratorium**. Pada albumin rendah, kadar **total** obat tampak rendah padahal kadar bebasnya tidak berubah.

> [!warning] Fenitoin pada albumin rendah
> Kadar total yang tampak di bawah target belum tentu berarti dosisnya kurang. Menaikkan dosis hanya berdasarkan angka total bisa membawa pasien ke toksisitas.

Beberapa jaringan punya penjaga sendiri. Otak dan testis terlindung karena kapilernya tidak berpori dan banyak pompa pengeluar, sehingga disebut tempat terlindung.

## Volume distribusi

**Volume distribusi (V)** menjawab pertanyaan: seandainya obat tersebar merata dengan kadar seperti di plasma, butuh volume berapa untuk menampung semuanya?

V = jumlah obat di tubuh ÷ kadar di plasma.

Angkanya **semu**, bukan volume nyata. Obat yang banyak diikat jaringan meninggalkan sedikit saja di plasma, sehingga V bisa jauh melebihi volume tubuh. Sebaliknya, obat yang terikat kuat pada protein plasma tertahan di pembuluh dan V-nya kecil.

```visual
{"jenis":"zona","judul":"Membaca besar kecilnya V (orang dewasa)","zona":[{"t":"Sekitar 0,04 L/kg","sub":"setara plasma, ±2,8 L","nada":"info","butir":["Tertahan di pembuluh","Contoh: antibodi"]},{"t":"Sekitar 0,2 L/kg","sub":"air di luar sel","nada":"info","butir":["Molekul larut air","Contoh: gentamisin"]},{"t":"Sekitar 0,6 L/kg","sub":"air tubuh total","nada":"good","butir":["Masuk ke dalam sel juga","Contoh: etanol"]},{"t":"Jauh di atas 1 L/kg","sub":"ditimbun jaringan","nada":"warn","butir":["Kadar plasma kecil","Contoh: digoksin, klorokuin"]}]}
```

Keadaan pasien mengubah V. Edema, asites, dan efusi pleura memperbesar V obat larut air seperti aminoglikosida. Lansia dengan otot menyusut punya V digoksin lebih kecil. Pada obesitas, V obat yang tidak masuk lemak akan terlalu besar bila dihitung dari berat badan total.

V dipakai untuk **dosis muatan**, dan bersama klirens menentukan waktu paruh.

```visual
{"jenis":"kalkulator","judul":"Volume distribusi dan kadar awal sesudah suntikan","input":[{"k":"d","l":"Dosis intravena","v":500,"u":"mg"},{"k":"c","l":"Kadar awal terukur","v":20,"u":"mg/L"},{"k":"b","l":"Berat badan","v":70,"u":"kg"}],"langkah":[{"k":"v","l":"Volume distribusi","f":"d/c","u":"L"}],"hasil":{"l":"Volume distribusi per kg","f":"v/b","u":"L/kg","catatan":"Kadar awal dihitung dengan menarik garis eliminasi ke waktu nol."},"contoh":[{"nama":"V sedang","nilai":{"d":500,"c":20,"b":70}},{"nama":"V sangat besar","nilai":{"d":0.5,"c":0.001,"b":70}}]}
```

## Metabolisme fase I dan fase II

Obat yang larut lemak mudah masuk, tetapi juga mudah diserap kembali di ginjal. Kalau hanya mengandalkan ginjal, ia akan bertahan sangat lama. Tubuh mengakalinya dengan **mengubahnya menjadi lebih larut air**. Hati adalah organ utamanya; usus, paru, kulit, ginjal, dan otak juga ikut.

- **Fase I** (oksidasi, reduksi, hidrolisis) memunculkan atau membuka gugus seperti −OH, −NH₂, atau −SH. Hasilnya sering tidak aktif, tetapi bisa juga tetap aktif atau malah lebih aktif.
- **Fase II** (konjugasi) menempelkan molekul tubuh: asam glukuronat, sulfat, asetil, asam amino, atau glutation. Hasilnya sangat polar, umumnya tidak aktif, dan mudah dibuang. Enzim glukuroniltransferase (UGT) paling banyak berperan.

Urutannya tidak selalu I lalu II. Isoniazid, misalnya, dikonjugasi dulu baru dihidrolisis.

```visual
{"jenis":"banding","judul":"Fase I dan fase II","baris":["Jenis reaksi","Enzim utama","Hasil"],"panel":[{"judul":"Fase I","nilai":["Oksidasi, reduksi, hidrolisis","Sitokrom P450","Lebih polar; bisa aktif, tidak aktif, atau toksik"],"nada":"warn"},{"judul":"Fase II","nilai":["Konjugasi","UGT dan transferase lain","Sangat polar, umumnya tidak aktif"],"nada":"good"}]}
```

Sebagian obat sengaja diberikan dalam bentuk belum aktif, disebut **prodrug**. Kodein harus diubah menjadi morfin oleh CYP2D6 agar meredakan nyeri. Klopidogrel diaktifkan terutama oleh CYP2C19. Pada prodrug, **hambatan enzim berarti efeknya hilang**, bukan bertambah.

Metabolisme juga bisa melahirkan racun. **Parasetamol** pada dosis biasa dibuang lewat glukuronidasi dan sulfasi. Pada overdosis, jalur itu jenuh, sehingga lebih banyak yang diubah menjadi metabolit reaktif **NAPQI**. Glutation menetralkannya sampai habis, lalu hati rusak. **N-asetilsistein** melindungi bila diberikan dalam 8 sampai 16 jam sesudah overdosis.

```visual
{"jenis":"alur","judul":"Mengapa parasetamol bisa merusak hati","langkah":[{"t":"Dosis biasa","d":"Glukuronidasi dan sulfasi, lalu dibuang","nada":"good"},{"t":"Overdosis","d":"Kedua jalur jenuh","nada":"warn"},{"t":"NAPQI menumpuk","d":"Metabolit reaktif dari jalur sitokrom P450","nada":"warn"},{"t":"Glutation habis","d":"NAPQI menyerang sel hati","nada":"warn"},{"t":"N-asetilsistein","d":"Penawar; efektif bila diberikan dini","nada":"good"}]}
```

## Enzim CYP: induksi dan inhibisi

**Sitokrom P450 (CYP)** adalah keluarga enzim utama fase I. Yang terpenting antara lain CYP1A2, 2C9, 2C19, 2D6, 2E1, dan 3A4. **CYP3A4** sendirian menangani lebih dari separuh obat resep yang dimetabolisme hati.

Dua peristiwa mengubah kerja enzim ini, dan arahnya berlawanan.

- **Induksi**: pembuatan enzim bertambah atau perusakannya berkurang. Obat lain dibuang lebih cepat, efeknya **turun**. Butuh waktu beberapa hari karena enzim harus dibuat dulu. Bila penginduksi dihentikan, kadar obat lain **naik kembali**.
- **Inhibisi**: enzim terhambat. Obat lain dibuang lebih lambat, kadarnya **naik**. Bisa terjadi segera.

Kekecualian penting pada induksi: bila obatnya prodrug atau metabolitnya reaktif, induksi justru **menambah** efek atau toksisitas.

```visual
{"jenis":"banding","judul":"Penginduksi dan penghambat yang sering diuji","baris":["Contoh","Akibat pada obat substrat"],"panel":[{"judul":"Penginduksi","nilai":["Rifampisin, fenitoin, karbamazepin, fenobarbital, St. John's wort","Kadar turun, terapi bisa gagal"],"nada":"warn"},{"judul":"Penghambat","nilai":["Ketokonazol, itrakonazol, eritromisin, klaritromisin, ritonavir, simetidin, jus grapefruit","Kadar naik, toksisitas bisa muncul"],"nada":"bad"}]}
```

```visual
{"jenis":"tahap","judul":"Kronologi interaksi dengan penginduksi","tahap":[{"label":"Hari 0","judul":"Penginduksi ditambahkan","nada":"info","butir":["Kadar obat lama masih sama"]},{"label":"Hari-hari berikut","judul":"Enzim bertambah","nada":"warn","butir":["Kadar obat lama turun perlahan","Efek melemah"]},{"label":"Dosis disesuaikan","judul":"Dipantau ketat","nada":"good","butir":["Dosis obat lama mungkin dinaikkan"]},{"label":"Dihentikan","judul":"Penginduksi distop","nada":"bad","butir":["Enzim kembali normal pelan-pelan","Dosis yang sudah dinaikkan menjadi berlebihan"]}]}
```

## Perbedaan antar pasien

Kemampuan memetabolisme tidak sama antar orang.

**Genetik.** Sebagian orang adalah pemetabolisme lambat CYP2D6 (sekitar 5 sampai 10% orang Eropa, sekitar 1% orang Asia). Bagi mereka kodein hampir tidak meredakan nyeri. Asetilator lambat lebih rentan terkena neuritis perifer akibat isoniazid. Varian CYP2C9 tertentu memperlambat pembuangan warfarin sehingga dosis lazim bisa berlebihan.

**Usia.** Pada lansia, reaksi fase I menurun jauh lebih nyata daripada konjugasi. Aliran darah hati juga berkurang.

**Penyakit hati.** Pada sirosis dengan pirau portosistemik, darah usus memintas hati. Obat berekstraksi tinggi jadi masuk jauh lebih banyak. Gagal jantung menurunkan aliran darah hati, sehingga klirens obat seperti itu turun.

**Lingkungan.** Asap rokok dan makanan panggang arang menginduksi CYP1A. Jus grapefruit menghambat CYP3A.

```visual
{"jenis":"banding","judul":"Obat berekstraksi hati tinggi dan rendah","baris":["Klirens terutama dipengaruhi","Lintas pertama","Contoh"],"panel":[{"judul":"Ekstraksi tinggi","nilai":["Aliran darah hati","Besar, F oral rendah dan bervariasi","Lidokain, verapamil, propranolol, morfin, isoniazid"],"nada":"warn"},{"judul":"Ekstraksi rendah","nilai":["Kemampuan enzim dan ikatan protein","Kecil","Warfarin, diazepam, fenitoin, teofilin"],"nada":"info"}]}
```

## Ekskresi

Ginjal membuang obat lewat tiga proses yang berjalan sekaligus. Ketuk tiap bagian nefron.

```visual
{"id": "ginjal", "jenis": "skema", "judul": "Nasib obat di nefron", "panel": [{"judul": "Filtrasi", "svg": "<svg viewBox=\"0 0 360 252\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Glomerulus: menyaring plasma. Obat bebas lolos; obat yang terikat protein tertahan.\"><circle cx=\"62\" cy=\"76\" r=\"34\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"3\" stroke-dasharray=\"5 3\"/><text x=\"62\" y=\"73.4\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Glome-</text><text x=\"62\" y=\"86.6\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">rulus</text></g><g data-tip=\"Tubulus: cairan saringan mengalir menuju urin. Di sepanjang jalan, obat bisa ditambah (sekresi) atau diambil kembali (reabsorpsi).\"><path d=\"M96 76 L300 76 C330 76 330 116 300 116 L130 116 C100 116 100 156 130 156 L330 156\" fill=\"none\" stroke=\"var(--amber)\" stroke-width=\"14\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\"0.45\"/><text x=\"318\" y=\"180.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ke urin</text></g><g data-tip=\"Kapiler di sekitar tubulus: sumber obat yang disekresi dan tempat kembalinya obat yang direabsorpsi.\"><path d=\"M96 214 L330 214\" fill=\"none\" stroke=\"var(--red)\" stroke-width=\"12\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"62\" y=\"218.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Darah</text></g><path d=\"M96 56 L148 56\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"148,56 141.7,59.0 141.7,53.0\" fill=\"var(--blue)\"/><text x=\"122\" y=\"44.0\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">filtrasi</text><path d=\"M170 204 L170 166\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"170,166 173.0,172.3 167.0,172.3\" fill=\"var(--muted)\"/><text x=\"170\" y=\"236.0\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">sekresi</text><path d=\"M268 166 L268 204\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"268,204 265.0,197.7 271.0,197.7\" fill=\"var(--muted)\"/><text x=\"268\" y=\"236.0\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">reabsorpsi</text></svg>", "tab": "Filtrasi", "nada": "info", "butir": ["Hanya obat bebas yang tersaring."]}, {"judul": "Sekresi", "svg": "<svg viewBox=\"0 0 360 252\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Glomerulus: menyaring plasma. Obat bebas lolos; obat yang terikat protein tertahan.\"><circle cx=\"62\" cy=\"76\" r=\"34\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"3\" stroke-dasharray=\"5 3\"/><text x=\"62\" y=\"73.4\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Glome-</text><text x=\"62\" y=\"86.6\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">rulus</text></g><g data-tip=\"Tubulus: cairan saringan mengalir menuju urin. Di sepanjang jalan, obat bisa ditambah (sekresi) atau diambil kembali (reabsorpsi).\"><path d=\"M96 76 L300 76 C330 76 330 116 300 116 L130 116 C100 116 100 156 130 156 L330 156\" fill=\"none\" stroke=\"var(--amber)\" stroke-width=\"14\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\"0.45\"/><text x=\"318\" y=\"180.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ke urin</text></g><g data-tip=\"Kapiler di sekitar tubulus: sumber obat yang disekresi dan tempat kembalinya obat yang direabsorpsi.\"><path d=\"M96 214 L330 214\" fill=\"none\" stroke=\"var(--red)\" stroke-width=\"12\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"62\" y=\"218.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Darah</text></g><path d=\"M96 56 L148 56\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"148,56 141.7,59.0 141.7,53.0\" fill=\"var(--muted)\"/><text x=\"122\" y=\"44.0\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">filtrasi</text><path d=\"M170 204 L170 166\" fill=\"none\" stroke=\"var(--amber)\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"170,166 173.0,172.3 167.0,172.3\" fill=\"var(--amber)\"/><text x=\"170\" y=\"236.0\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">sekresi</text><path d=\"M268 166 L268 204\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"268,204 265.0,197.7 271.0,197.7\" fill=\"var(--muted)\"/><text x=\"268\" y=\"236.0\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">reabsorpsi</text></svg>", "tab": "Sekresi", "nada": "warn", "butir": ["Memakai pengangkut: bisa jenuh dan bisa direbut obat lain.", "Probenesid menahan penisilin lewat cara ini."]}, {"judul": "Reabsorpsi", "svg": "<svg viewBox=\"0 0 360 252\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Glomerulus: menyaring plasma. Obat bebas lolos; obat yang terikat protein tertahan.\"><circle cx=\"62\" cy=\"76\" r=\"34\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"3\" stroke-dasharray=\"5 3\"/><text x=\"62\" y=\"73.4\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Glome-</text><text x=\"62\" y=\"86.6\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">rulus</text></g><g data-tip=\"Tubulus: cairan saringan mengalir menuju urin. Di sepanjang jalan, obat bisa ditambah (sekresi) atau diambil kembali (reabsorpsi).\"><path d=\"M96 76 L300 76 C330 76 330 116 300 116 L130 116 C100 116 100 156 130 156 L330 156\" fill=\"none\" stroke=\"var(--amber)\" stroke-width=\"14\" stroke-linecap=\"round\" stroke-linejoin=\"round\" opacity=\"0.45\"/><text x=\"318\" y=\"180.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ke urin</text></g><g data-tip=\"Kapiler di sekitar tubulus: sumber obat yang disekresi dan tempat kembalinya obat yang direabsorpsi.\"><path d=\"M96 214 L330 214\" fill=\"none\" stroke=\"var(--red)\" stroke-width=\"12\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"62\" y=\"218.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Darah</text></g><path d=\"M96 56 L148 56\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"148,56 141.7,59.0 141.7,53.0\" fill=\"var(--muted)\"/><text x=\"122\" y=\"44.0\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">filtrasi</text><path d=\"M170 204 L170 166\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"170,166 173.0,172.3 167.0,172.3\" fill=\"var(--muted)\"/><text x=\"170\" y=\"236.0\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">sekresi</text><path d=\"M268 166 L268 204\" fill=\"none\" stroke=\"var(--green)\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"268,204 265.0,197.7 271.0,197.7\" fill=\"var(--green)\"/><text x=\"268\" y=\"236.0\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">reabsorpsi</text></svg>", "tab": "Reabsorpsi", "nada": "good", "butir": ["Bentuk larut lemak dan tak bermuatan kembali ke darah.", "Ubah pH urin, ubah jumlah yang kembali."]}]}
```

1. **Filtrasi glomerulus.** Hanya obat bebas yang tersaring. Yang terikat protein tertahan.
2. **Sekresi tubulus.** Pengangkut memompa obat dari darah ke tubulus. Ini bisa jenuh dan bisa direbut. **Probenesid** menghambat sekresi asam lemah seperti penisilin sehingga kadar penisilin naik.
3. **Reabsorpsi.** Obat larut lemak dan tak bermuatan terserap kembali ke darah. Di sinilah pH urin berperan.

Jalan keluar lain: **empedu** ke feses, dan **paru** untuk obat yang mudah menguap. Obat yang dikonjugasi dengan glukuronat lalu keluar lewat empedu dapat dilepas lagi oleh bakteri usus dan diserap kembali. Ini disebut **siklus enterohepatik**, yang memperpanjang kerja obat.

```visual
{"jenis":"banding","judul":"Tiga proses di nefron","baris":["Arah","Yang memengaruhi"],"panel":[{"judul":"Filtrasi","nilai":["Darah ke tubulus","Laju filtrasi dan ikatan protein"],"nada":"info"},{"judul":"Sekresi","nilai":["Darah ke tubulus, memakai pengangkut","Kejenuhan dan persaingan antar obat"],"nada":"warn"},{"judul":"Reabsorpsi","nilai":["Tubulus kembali ke darah","Kelarutan lemak dan pH urin"],"nada":"good"}]}
```

## Klirens

**Klirens (CL)** adalah kemampuan tubuh membersihkan obat: volume darah atau plasma yang seolah-olah dibersihkan dari obat per satuan waktu.

CL = laju eliminasi ÷ kadar.

Klirens bersifat **dijumlahkan**: CL total = CL ginjal + CL hati + CL organ lain. Untuk sebagian besar obat, klirens tetap pada rentang kadar klinis, sehingga laju eliminasi naik sebanding dengan kadar.

Bila orde satu, klirens bisa dihitung dari AUC: CL = dosis ÷ AUC (untuk oral, CL = F × dosis ÷ AUC). Untuk mengubah L/jam menjadi mL/menit, kalikan dengan 1.000 lalu bagi 60.

```visual
{"jenis":"kalkulator","judul":"Klirens dari AUC","input":[{"k":"d","l":"Dosis","v":500,"u":"mg"},{"k":"f","l":"Bioavailabilitas (1 bila intravena)","v":1,"u":"(0 sampai 1)"},{"k":"a","l":"AUC","v":100,"u":"mg·jam/L"}],"langkah":[{"k":"cl","l":"Klirens","f":"f*d/a","u":"L/jam"}],"hasil":{"l":"Klirens","f":"cl*1000/60","u":"mL/menit","catatan":"Tidak berlaku untuk obat yang eliminasinya jenuh."},"contoh":[{"nama":"Intravena","nilai":{"d":500,"f":1,"a":100}},{"nama":"Oral, F 0,5","nilai":{"d":400,"f":0.5,"a":25}}]}
```

## Orde satu dan orde nol

Pada **orde satu**, yang dibuang per jam sebanding dengan kadar. Separuhnya hilang dalam waktu yang selalu sama. Sebagian besar obat begitu.

Pada **orde nol**, yang dibuang per jam **tetap**, karena enzimnya sudah jenuh. Kadar turun lurus, dan waktu paruhnya tidak tetap. Contoh klasik: **etanol**, serta **fenitoin** dan **aspirin** pada kadar tinggi.

```visual
{"jenis":"simulasi","model":"ordenol","judul":"Kurva orde satu dan orde nol","nilai":{"c0":80}}
```

Eliminasi jenuh mengikuti pola **Michaelis-Menten**: laju = Vmax × C ÷ (Km + C). Vmax adalah kemampuan maksimum, Km adalah kadar ketika laju mencapai separuh Vmax. Bila dosis per hari melampaui Vmax, **steady state tidak pernah tercapai**: kadar terus naik selama obat diberikan.

```visual
{"jenis":"kalkulator","judul":"Laju eliminasi obat yang bisa jenuh","input":[{"k":"vm","l":"Vmax","v":400,"u":"mg/hari"},{"k":"km","l":"Km","v":4,"u":"mg/L"},{"k":"c","l":"Kadar obat","v":4,"u":"mg/L"}],"hasil":{"l":"Laju eliminasi","f":"vm*c/(km+c)","u":"mg/hari","catatan":"Naikkan kadar berkali-kali: laju hanya mendekati Vmax, tidak pernah melampauinya."},"contoh":[{"nama":"Kadar sama dengan Km","nilai":{"vm":400,"km":4,"c":4}},{"nama":"Kadar tinggi","nilai":{"vm":400,"km":4,"c":36}}]}
```

> [!warning] Kenaikan kecil, lonjakan besar
> Pada fenitoin, menambah dosis sedikit saja di dekat kapasitas maksimum bisa melipatgandakan kadar. Naikkan pelan-pelan dan pantau.

## Waktu paruh

**Waktu paruh (t½)** adalah waktu untuk mengurangi jumlah obat di tubuh menjadi separuhnya.

t½ = 0,693 × V ÷ CL.

Rumus ini menyimpan pelajaran penting. Waktu paruh bisa memanjang karena **klirens turun** atau karena **V membesar**. Pada lansia, waktu paruh diazepam memanjang terutama karena V membesar, sementara klirensnya relatif tetap. Jadi waktu paruh yang panjang tidak otomatis berarti organ pembuangnya rusak.

```visual
{"jenis":"simulasi","model":"peluruhan","judul":"Satu suntikan: kadar berkurang separuh tiap waktu paruh","nilai":{"D":200,"Vd":50,"th":6,"t":12}}
```

```visual
{"jenis":"kalkulator","judul":"Waktu paruh dan sisa obat","input":[{"k":"v","l":"Volume distribusi","v":35,"u":"L"},{"k":"cl","l":"Klirens","v":2.8,"u":"L/jam"},{"k":"t","l":"Waktu yang berlalu","v":24,"u":"jam"}],"langkah":[{"k":"th","l":"Waktu paruh","f":"0.693*v/cl","u":"jam"}],"hasil":{"l":"Obat yang tersisa","f":"pow(0.5,t/th)*100","u":"%","catatan":"Berlaku untuk eliminasi orde satu."},"contoh":[{"nama":"Teofilin, orang 70 kg","nilai":{"v":35,"cl":2.8,"t":24}},{"nama":"Klirens turun separuh","nilai":{"v":35,"cl":1.4,"t":24}}]}
```

## Steady state dan akumulasi

Bila obat diberikan terus-menerus, kadarnya naik sampai yang masuk sama dengan yang keluar. Itulah **steady state**.

Waktu menuju ke sana **hanya ditentukan waktu paruh**, bukan besar dosis:

- 1 t½: 50% dari steady state
- 2 t½: 75%
- 3 t½: 87,5%
- 4 t½: lebih dari 90%

```visual
{"jenis":"simulasi","model":"infus","judul":"Infus tetap: menuju steady state, lalu dihentikan","nilai":{"t":4,"th":8,"stop":0}}
```

Saat obat dihentikan atau dosis diubah, pola yang sama berlaku ke arah baru. Dokter yang menilai efek terlalu dini akan menaikkan dosis, padahal kadarnya masih dalam perjalanan naik.

Pada pemberian berulang, obat menumpuk bila dosis berikutnya datang sebelum dosis lama habis. Besarnya tumpukan diukur dengan **faktor akumulasi** = 1 ÷ (bagian yang hilang dalam satu interval). Bila obat diberikan tiap satu waktu paruh, separuhnya hilang, sehingga faktornya 2. Akumulasi mulai terasa bila interval lebih pendek daripada empat waktu paruh.

```visual
{"jenis":"simulasi","model":"multidosis","judul":"Ubah interval dan waktu paruh","nilai":{"th":12,"tau":8}}
```

```visual
{"jenis":"kalkulator","judul":"Faktor akumulasi","input":[{"k":"th","l":"Waktu paruh","v":12,"u":"jam"},{"k":"tau","l":"Interval pemberian","v":12,"u":"jam"}],"langkah":[{"k":"s","l":"Sisa sebelum dosis berikut","f":"pow(0.5,tau/th)","u":""}],"hasil":{"l":"Faktor akumulasi","f":"1/(1-s)","u":"kali","catatan":"Perbandingan kadar steady state dengan kadar sesudah dosis pertama."},"contoh":[{"nama":"Interval = t½","nilai":{"th":12,"tau":12}},{"nama":"Interval setengah t½","nilai":{"th":24,"tau":12}}]}
```

## Dosis rumatan dan dosis muatan

Rancangan dosis yang masuk akal dimulai dari **kadar target**. Pilih targetnya, lalu hitung dosisnya.

**Dosis rumatan** mengganti obat yang hilang. Penentunya **klirens**:

Laju pemberian = CL × kadar target ÷ F.

Dosis per kali = laju pemberian × interval.

Contoh dari buku teks: teofilin, target 10 mg/L, klirens 2,8 L/jam. Laju infus = 28 mg/jam. Bila diminum tiap 12 jam dengan F 0,96, dosisnya sekitar 350 mg. Kalau tiap 8 jam sekitar 233 mg, dan sehari sekali sekitar 700 mg. Kadar rata-ratanya sama, hanya naik-turunnya yang berbeda.

**Dosis muatan** mengisi tubuh sekaligus agar target segera tercapai, berguna untuk obat berwaktu paruh panjang. Penentunya **volume distribusi**:

Dosis muatan = V × kadar target ÷ F.

```visual
{"jenis":"kalkulator","judul":"Dosis muatan","input":[{"k":"v","l":"Volume distribusi","v":35,"u":"L"},{"k":"c","l":"Kadar target","v":10,"u":"mg/L"},{"k":"f","l":"Bioavailabilitas (1 bila intravena)","v":1,"u":"(0 sampai 1)"}],"hasil":{"l":"Dosis muatan","f":"v*c/f","u":"mg","catatan":"Intravena sebaiknya diberikan perlahan, dalam hitungan menit."},"contoh":[{"nama":"Teofilin intravena","nilai":{"v":35,"c":10,"f":1}},{"nama":"Lewat mulut, F 0,7","nilai":{"v":500,"c":0.001,"f":0.7}}]}
```

```visual
{"jenis":"kalkulator","judul":"Dosis rumatan","input":[{"k":"cl","l":"Klirens","v":2.8,"u":"L/jam"},{"k":"c","l":"Kadar target","v":10,"u":"mg/L"},{"k":"f","l":"Bioavailabilitas","v":0.96,"u":"(0 sampai 1)"},{"k":"t","l":"Interval","v":12,"u":"jam"}],"langkah":[{"k":"r","l":"Laju pemberian","f":"cl*c/f","u":"mg/jam"}],"hasil":{"l":"Dosis per pemberian","f":"r*t","u":"mg","catatan":"Sesuaikan ke kekuatan sediaan yang tersedia."},"contoh":[{"nama":"Teofilin tiap 12 jam","nilai":{"cl":2.8,"c":10,"f":0.96,"t":12}},{"nama":"Tiap 8 jam","nilai":{"cl":2.8,"c":10,"f":0.96,"t":8}}]}
```

```visual
{"jenis":"banding","judul":"Muatan dan rumatan","baris":["Tujuan","Parameter penentu","Diubah bila"],"panel":[{"judul":"Dosis muatan","nilai":["Cepat mencapai target","Volume distribusi","V pasien berbeda, misalnya edema"],"nada":"warn"},{"judul":"Dosis rumatan","nilai":["Mempertahankan target","Klirens","Fungsi ginjal atau hati berubah, ada interaksi"],"nada":"good"}]}
```

> [!klinis] Muatan benar, kecepatan salah
> Saat obat disuntikkan cepat, ia belum sempat menyebar, sehingga kadar plasma sesaat jauh di atas target. Obat seperti lidokain bisa langsung toksik. Berikan perlahan.

## Penyesuaian dosis untuk ginjal dan hati

Untuk obat yang dibuang ginjal, fungsi ginjal yang turun berarti klirens turun. Dosis rumatan dikurangi: **dosisnya diperkecil** atau **intervalnya diperpanjang**.

Fungsi ginjal diperkirakan dengan **rumus Cockcroft-Gault**, yang berlaku untuk usia 40 sampai 80 tahun:

Klirens kreatinin (mL/menit) = (140 − usia) × berat badan (kg) ÷ (72 × kreatinin serum mg/dL). Untuk perempuan, kalikan 0,85.

```visual
{"jenis":"kalkulator","judul":"Klirens kreatinin Cockcroft-Gault","input":[{"k":"u","l":"Usia","v":70,"u":"tahun"},{"k":"b","l":"Berat badan","v":60,"u":"kg"},{"k":"s","l":"Kreatinin serum","v":1.5,"u":"mg/dL"},{"k":"jk","l":"Jenis kelamin (1 laki-laki, 0 perempuan)","v":0,"u":""}],"hasil":{"l":"Perkiraan klirens kreatinin","f":"(140-u)*b/(72*s)*(jk==1?1:0.85)","u":"mL/menit","catatan":"Perkiraan populasi, bukan pengukuran pasti."},"contoh":[{"nama":"Perempuan 70 tahun","nilai":{"u":70,"b":60,"s":1.5,"jk":0}},{"nama":"Laki-laki 45 tahun","nilai":{"u":45,"b":70,"s":1,"jk":1}}]}
```

Pada lansia, **kreatinin serum yang normal bisa menipu**. Otot menyusut, produksi kreatinin ikut turun, sehingga angka serumnya tidak naik walaupun ginjalnya sudah melemah.

Untuk hati belum ada penanda sebaik klirens kreatinin. Perlakukan dengan hati-hati: pilih obat yang hanya butuh konjugasi bila bisa, mulai rendah, dan pantau efeknya.

```visual
{"jenis":"pohon","judul":"Algoritma menyesuaikan dosis rumatan","labelHasil":"Arah keputusan","mulai":"jalur","simpul":{"jalur":{"tanya":"Obat ini terutama dibuang lewat apa?","opsi":[{"t":"Ginjal, dalam bentuk utuh","ke":"ginjal"},{"t":"Hati","ke":"hati"}]},"ginjal":{"tanya":"Apakah klirens kreatinin pasien turun bermakna?","opsi":[{"t":"Ya","ke":"sempit"},{"t":"Tidak","ke":"biasa"}]},"hati":{"tanya":"Ada penyakit hati atau obat lain yang mengubah enzim?","opsi":[{"t":"Ya","ke":"hatimas"},{"t":"Tidak","ke":"biasa"}]},"biasa":{"hasil":"Dosis lazim, tetap dievaluasi","alasan":"Nilai efek dan efek samping setelah kira-kira empat sampai lima waktu paruh.","nada":"good"},"sempit":{"tanya":"Apakah jarak antara kadar terapi dan kadar toksik sempit?","opsi":[{"t":"Ya, sempit","ke":"tdm"},{"t":"Tidak","ke":"kurangi"}]},"kurangi":{"hasil":"Turunkan dosis atau jarangkan interval","alasan":"Sesuai besar penurunan klirens dan anjuran monografi obat.","nada":"warn"},"tdm":{"hasil":"Sesuaikan dan ukur kadar obat","alasan":"Perkiraan rumus saja tidak cukup untuk obat seperti digoksin atau aminoglikosida.","nada":"bad"},"hatimas":{"hasil":"Mulai rendah, naikkan pelan, pantau","alasan":"Tidak ada penanda tunggal fungsi metabolisme hati; respons pasien yang menjadi pemandu.","nada":"warn"}}}
```

## Memantau kadar obat

Kadar obat diukur bila jarak terapi dan toksik sempit, hubungannya dengan efek jelas, dan antar pasien sangat bervariasi. Angkanya hanya berguna bila **waktu ambil sampelnya benar**.

```visual
{"jenis":"banding","judul":"Kapan sampel diambil","baris":["Waktu","Alasan"],"panel":[{"judul":"Digoksin","nilai":["Paling cepat 6 jam sesudah dosis","Butuh waktu menyebar ke jaringan"],"nada":"warn"},{"judul":"Litium","nilai":["Tepat sebelum dosis berikut","Sesudah fase distribusi selesai"],"nada":"info"},{"judul":"Aminoglikosida","nilai":["Sekitar 1 jam sesudah dosis (puncak)","Distribusinya cukup cepat"],"nada":"info"},{"judul":"Umum, obat oral","nilai":["Jangan sebelum sekitar 2 jam","Penyerapan belum selesai"],"nada":"good"}]}
```

Selain waktu, catat **riwayat dosis** yang akurat: kapan dan berapa obat benar-benar diminum. Untuk memperkirakan kadar rata-rata, sampel di tengah interval sesudah steady state biasanya mewakili.

```visual
{"jenis":"pohon","judul":"Kasus berjalan: Pak Darto, warfarin, dan obat baru","labelHasil":"Yang terjadi","mulai":"a","simpul":{"a":{"tanya":"Pak Darto, 60 tahun, stabil dengan warfarin. Kini ia terdiagnosis tuberkulosis dan akan mendapat rifampisin. Apa yang kamu perkirakan?","opsi":[{"t":"Kadar warfarin turun sehingga pengencer darahnya melemah","ke":"b"},{"t":"Kadar warfarin naik sehingga langsung berdarah","ke":"x1"},{"t":"Tidak ada interaksi karena indikasinya berbeda","ke":"x2"}]},"x1":{"hasil":"Arahnya terbalik","alasan":"Rifampisin penginduksi enzim, bukan penghambat. Ketuk Kembali.","nada":"bad"},"x2":{"hasil":"Interaksi terlewat","alasan":"Interaksi ditentukan jalur metabolisme, bukan indikasi. Ketuk Kembali.","nada":"bad"},"b":{"tanya":"Apa rencana yang tepat?","opsi":[{"t":"Pantau INR lebih sering dan sesuaikan dosis warfarin bersama dokter","ke":"c"},{"t":"Gandakan dosis warfarin sekarang juga","ke":"x3"},{"t":"Hentikan rifampisin tanpa pengganti","ke":"x4"}]},"x3":{"hasil":"Terlalu dini","alasan":"Induksi butuh beberapa hari. Menggandakan sekarang berisiko perdarahan. Ketuk Kembali.","nada":"bad"},"x4":{"hasil":"Tuberkulosis tidak terobati","alasan":"Rifampisin obat pokok; yang disesuaikan adalah warfarinnya. Ketuk Kembali.","nada":"bad"},"c":{"tanya":"Dosis warfarin sudah dinaikkan dan INR stabil. Enam bulan kemudian rifampisin selesai. Lalu?","opsi":[{"t":"Turunkan bertahap sambil memantau INR dengan ketat","ke":"d"},{"t":"Pertahankan dosis tinggi karena sudah terbukti cocok","ke":"x5"}]},"x5":{"hasil":"Perdarahan mengintai","alasan":"Enzim kembali normal, dosis tinggi menjadi berlebihan. Ketuk Kembali.","nada":"bad"},"d":{"hasil":"Aman","alasan":"Dosis mengikuti keadaan enzim: naik saat diinduksi, turun saat induksi hilang.","nada":"good"}}}
```

```visual
{"jenis":"pohon","judul":"Kadar obat tidak sesuai perkiraan: apa yang diperiksa?","labelHasil":"Langkah","mulai":"waktu","simpul":{"waktu":{"tanya":"Apakah sampel diambil pada waktu yang benar dan sesudah steady state?","opsi":[{"t":"Tidak atau tidak tahu","ke":"ulang"},{"t":"Ya","ke":"patuh"}]},"ulang":{"hasil":"Ulangi dengan waktu yang tepat","alasan":"Angka dari sampel yang salah waktu tidak bisa dipakai mengubah dosis.","nada":"warn"},"patuh":{"tanya":"Apakah riwayat minum obatnya sesuai resep?","opsi":[{"t":"Tidak","ke":"adhe"},{"t":"Ya","ke":"arah"}]},"adhe":{"hasil":"Benahi kepatuhan dulu","alasan":"Mengubah dosis tidak menyelesaikan obat yang tidak diminum.","nada":"warn"},"arah":{"tanya":"Kadarnya lebih rendah atau lebih tinggi dari perkiraan?","opsi":[{"t":"Lebih rendah","ke":"rendah"},{"t":"Lebih tinggi","ke":"tinggi"}]},"rendah":{"hasil":"Pikirkan penyerapan buruk, penginduksi, atau V lebih besar","alasan":"Misalnya gangguan usus halus, obat baru, atau edema.","nada":"info"},"tinggi":{"hasil":"Pikirkan klirens turun atau penghambat enzim","alasan":"Periksa fungsi ginjal, hati, jantung, dan obat yang baru ditambahkan.","nada":"bad"}}}
```

## Sudut Dokter

Sebelum meresepkan, tanyakan empat hal: bagaimana obat ini dibuang, bagaimana fungsi organ pasien, obat apa lagi yang diminum, dan kapan efeknya pantas dinilai. Jangan menaikkan dosis sebelum steady state tercapai.

Waktu paruh pendek tidak selalu berarti harus sering diberikan. Enalapril diberikan sekali sehari karena kadar awalnya jauh di atas yang dibutuhkan untuk menghambat enzim sasarannya. Sebaliknya, efek warfarin datang lambat walaupun kerjanya pada enzim cepat, karena faktor pembekuan yang sudah ada harus habis dulu.

```visual
{"jenis":"banding","judul":"Mengapa efek tidak selalu mengikuti kadar","baris":["Sebab","Contoh"],"panel":[{"judul":"Efek bertahan lama","nilai":["Kadar awal jauh di atas yang dibutuhkan","Enalapril sekali sehari"],"nada":"good"},{"judul":"Efek tertunda oleh distribusi","nilai":["Obat perlu waktu sampai ke tempat kerja","Obat saraf pusat sesudah suntikan"],"nada":"info"},{"judul":"Efek tertunda oleh pergantian zat tubuh","nilai":["Zat lama harus habis dulu","Warfarin dan faktor pembekuan"],"nada":"warn"}]}
```

## Sudut Apoteker

Kajian farmakokinetik dalam pelayanan berarti: periksa dosis terhadap fungsi ginjal dan hati, cari penginduksi dan penghambat di daftar obat pasien, serta atur jadwal obat yang saling mengganggu penyerapannya.

Saat menerima hasil kadar obat, jangan langsung membaca angkanya. Baca dulu **jam dosis terakhir**, **jam pengambilan sampel**, **sejak kapan dosis itu dipakai**, dan **albuminnya**.

> [!tip] Tanya satu kalimat ini
> Sejak terakhir obatnya pas, ada obat, jamu, atau kebiasaan baru apa? Pertanyaan itu sering menemukan St. John's wort, antibiotik, atau jus yang tidak tercatat di resep.

## Ringkasan {highyield}

- Bentuk tak bermuatan menembus membran; pH menentukan berapa banyak yang tak bermuatan.
- Asam lemah dibuang cepat di urin basa, basa lemah di urin asam.
- F intravena 100%; F oral = f × (1 − ER).
- V = jumlah obat ÷ kadar plasma. CL = laju eliminasi ÷ kadar.
- t½ = 0,693 × V ÷ CL.
- Steady state tercapai sekitar 4 sampai 5 t½, tidak bergantung dosis.
- Dosis muatan ditentukan V; dosis rumatan ditentukan CL.
- Induksi menurunkan kadar (pada prodrug menaikkan efek); inhibisi menaikkan kadar.
- Orde nol: etanol, fenitoin dan aspirin kadar tinggi.
- Cockcroft-Gault: (140 − usia) × BB ÷ (72 × SCr), perempuan × 0,85.

## Flashcard {kartu}

- [absorpsi] Sebutkan empat cara obat menembus membran sel. :: Difusi air, difusi lipid, pengangkut khusus, endositosis.
- [absorpsi] Apa bedanya laju absorpsi orde satu dan orde nol? :: Orde satu sebanding dengan sisa obat; orde nol lajunya tetap.
- [absorpsi] Apa bentuk obat yang paling mudah menembus membran lemak? :: Bentuk tak bermuatan atau tidak terion.
- [absorpsi] Mengapa jus grapefruit bisa menaikkan kadar obat tertentu? :: Menghambat enzim dan pompa P-glikoprotein di dinding usus.
- [absorpsi] Ke arah mana urin diubah untuk mempercepat pembuangan asam lemah? :: Urin dibasakan.
- [distribusi] Bentuk obat mana di darah yang bisa bekerja dan disaring? :: Bentuk bebas, tidak terikat protein.
- [distribusi] Apa protein pengikat utama untuk obat seperti lidokain dan propranolol? :: Alfa-1 asam glikoprotein.
- [distribusi] Mengapa kadar total fenitoin menipu pada albumin rendah? :: Total tampak rendah padahal kadar bebas tidak berubah.
- [distribusi] Mengapa otak relatif terlindung dari banyak jenis obat? :: Kapiler tanpa pori air dan punya pompa pengeluar.
- [metabolisme dan enzim CYP] Apa tujuan utama metabolisme obat bagi tubuh manusia? :: Membuatnya lebih polar sehingga mudah dibuang.
- [metabolisme dan enzim CYP] Sebutkan tiga reaksi yang termasuk metabolisme fase satu. :: Oksidasi, reduksi, dan hidrolisis.
- [metabolisme dan enzim CYP] Apa enzim CYP yang memetabolisme paling banyak obat resep? :: CYP3A4.
- [metabolisme dan enzim CYP] Sebutkan tiga penginduksi enzim yang sering diresepkan. :: Rifampisin, fenitoin, dan karbamazepin.
- [metabolisme dan enzim CYP] Apa akibat penghambat CYP pada obat berbentuk prodrug? :: Bentuk aktif berkurang sehingga efek melemah.
- [metabolisme dan enzim CYP] Apa metabolit parasetamol yang merusak hati saat overdosis? :: NAPQI.
- [ekskresi] Sebutkan tiga proses ginjal dalam menangani obat. :: Filtrasi, sekresi, dan reabsorpsi.
- [ekskresi] Mengapa probenesid menaikkan kadar penisilin di dalam darah? :: Menghambat sekresi penisilin di tubulus ginjal.
- [ekskresi] Apa yang dimaksud dengan siklus enterohepatik suatu obat? :: Obat keluar lewat empedu lalu diserap lagi dari usus.
- [ekskresi] Mengapa obat larut lemak sulit dibuang langsung lewat urin? :: Mudah diserap kembali dari tubulus ke darah.
- [bioavailabilitas] Apa arti bioavailabilitas sebuah sediaan obat bagi pasien? :: Fraksi obat utuh yang mencapai sirkulasi sistemik.
- [bioavailabilitas] Apa rumus bioavailabilitas oral dari data luas bawah kurva? :: AUC oral dibagi AUC IV, dikali dosis IV dibagi dosis oral.
- [bioavailabilitas] Apa arti rasio ekstraksi hati suatu obat tertentu? :: Bagian obat yang diambil hati dalam sekali lewat.
- [bioavailabilitas] Apa rute pemberian yang bioavailabilitasnya seratus persen? :: Intravena.
- [volume distribusi] Jelaskan rumus volume distribusi suatu obat di tubuh. :: Jumlah obat di tubuh dibagi kadar plasma.
- [volume distribusi] Mengapa volume distribusi bisa melebihi volume tubuh manusia? :: Obat banyak ditimbun jaringan sehingga kadar plasma kecil.
- [volume distribusi] Apa pengaruh edema pada volume distribusi obat larut air? :: Volume distribusi membesar.
- [volume distribusi] Berapa kira-kira volume plasma orang dewasa per kilogram? :: Sekitar 0,04 L/kg.
- [klirens] Jelaskan pengertian klirens obat dalam farmakokinetik. :: Volume darah yang seolah dibersihkan dari obat per waktu.
- [klirens] Bagaimana menghitung klirens dari dosis intravena dan AUC? :: Dosis dibagi AUC.
- [klirens] Apakah klirens dari beberapa organ boleh dijumlahkan menjadi total? :: Ya, klirens bersifat aditif.
- [klirens] Apa rumus Cockcroft-Gault untuk klirens kreatinin laki-laki? :: (140 − usia) × BB ÷ (72 × kreatinin serum).
- [waktu paruh dan steady state] Apa rumus waktu paruh dari volume distribusi dan klirens? :: 0,693 × V ÷ CL.
- [waktu paruh dan steady state] Berapa lama steady state tercapai pada pemberian berulang? :: Sekitar empat sampai lima waktu paruh.
- [waktu paruh dan steady state] Berapa persen steady state tercapai sesudah dua waktu paruh? :: Sekitar 75%.
- [waktu paruh dan steady state] Sebutkan tiga obat klasik dengan eliminasi orde nol. :: Etanol, fenitoin, dan aspirin kadar tinggi.
- [waktu paruh dan steady state] Apa faktor akumulasi bila interval sama dengan waktu paruh? :: Dua kali.
- [dosis muatan dan rumatan] Apa parameter penentu besar dosis muatan suatu obat? :: Volume distribusi.
- [dosis muatan dan rumatan] Apa parameter penentu besar dosis rumatan suatu obat? :: Klirens.
- [dosis muatan dan rumatan] Bagaimana rumus dosis muatan untuk mencapai kadar target? :: V × kadar target ÷ F.
- [dosis muatan dan rumatan] Mengapa dosis muatan intravena sebaiknya diberikan secara perlahan? :: Kadar sesaat bisa jauh di atas target sebelum menyebar.
- [dosis muatan dan rumatan] Apa dua cara mengurangi dosis rumatan pada gangguan ginjal? :: Memperkecil dosis atau memperpanjang interval.
- [absorpsi] Apa dua sifat absorpsi yang harus dinilai terpisah? :: Seberapa banyak dan seberapa cepat obat masuk.
- [distribusi] Apa dua faktor protein yang menentukan kadar obat bebas? :: Albumin dan alfa-1 asam glikoprotein.
- [metabolisme dan enzim CYP] Mengapa dosis warfarin harus diturunkan sesudah rifampisin dihentikan? :: Enzim kembali normal sehingga kadar warfarin naik.
- [ekskresi] Ke arah pH mana urin diubah untuk basa lemah? :: Urin diasamkan agar basa lemah terjebak.
- [bioavailabilitas] Apa beda puncak dua sediaan ber-AUC sama tetapi laju lambat? :: Puncaknya lebih rendah dan lebih lambat.
- [volume distribusi] Apa pengaruh ikatan protein plasma yang kuat pada volume distribusi? :: Volume distribusi menjadi lebih kecil.
- [klirens] Bagaimana mengubah klirens dari L/jam menjadi mL/menit? :: Dikali 1.000 lalu dibagi 60.
- [waktu paruh dan steady state] Apa dua sebab waktu paruh sebuah obat memanjang? :: Klirens turun atau volume distribusi membesar.
- [dosis muatan dan rumatan] Mengapa dosis muatan berguna pada obat berwaktu paruh panjang? :: Target tercapai tanpa menunggu beberapa waktu paruh.
