<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Membandingkan anestetik inhalasi, anestetik intravena, dan anestetik lokal beserta bahaya khasnya.
- Menyusun terapi nyeri sesuai jenis dan beratnya, lalu menghitung konversi dosis opioid.
- Mengelola narkotika dan psikotropika di fasilitas kefarmasian sesuai aturan.
- Memilih terapi akut dan profilaksis nyeri kepala.
- Memilih obat antibangkitan menurut tipe bangkitan dan kondisi pasien, termasuk status epileptikus.
- Menangani kejang demam pada anak.
- Menjelaskan terapi penyakit Parkinson dan masalah jangka panjang levodopa.
- Menghitung dosis obat saraf berdasarkan berat badan dan kadar sediaan.

## Peta bab

Bab ini berisi obat yang bekerja pada saraf dan otak: membuat orang tidak sadar, mematikan rasa di satu daerah, meredakan nyeri, menghentikan bangkitan, dan memperbaiki gerak. Semuanya kuat, dan hampir semuanya bisa berbahaya bila dosisnya keliru.

Cara belajarnya: untuk tiap obat, tanya tiga hal. **Sinyal saraf mana yang diubah**, **apa bahaya khasnya**, dan **pasien mana yang tidak boleh mendapatnya**.

```visual
{"jenis":"hierarki","judul":"Peta obat di bab ini","akar":{"t":"Obat saraf di bab ini","d":"Enam kelompok masalah","anak":[{"t":"Anestesi","d":"Umum dan lokal"},{"t":"Nyeri","d":"Non-opioid, opioid, adjuvan"},{"t":"Nyeri kepala","d":"Migrain, tipe tegang, klaster"},{"t":"Bangkitan","d":"Epilepsi dan kejang demam"},{"t":"Gerak","d":"Penyakit Parkinson"}]}}
```

## Anestetik inhalasi: kelarutan dan potensi

Anestesi umum mengejar lima hal: tidak sadar, lupa, tidak nyeri, refleks otonom teredam, dan otot lemas. Tidak ada satu obat yang sempurna untuk semuanya, sehingga dipakai **anestesi seimbang**: gabungan anestetik, sedatif, opioid, dan pelumpuh otot.

Dua angka menjelaskan hampir semua sifat gas anestetik.

**Koefisien partisi darah:gas** menggambarkan seberapa larut gas itu dalam darah. Gas yang **sukar larut** cepat memenuhi tekanan parsialnya di darah dan otak, sehingga induksi dan pulih sadarnya **cepat**. Gas yang mudah larut seperti ditampung dulu di darah, sehingga lambat.

**MAC** (minimum alveolar concentration) adalah kadar di alveolus yang membuat 50% pasien tidak bergerak saat kulitnya diiris. MAC menggambarkan **potensi**: makin kecil MAC, makin poten.

```visual
{"jenis":"banding","judul":"Sifat anestetik inhalasi","baris":["Partisi darah:gas","MAC (%)","Ciri penting"],"panel":[{"judul":"N2O","nilai":["0,47, sangat cepat","Lebih dari 100, lemah","Tidak cukup dipakai sendiri"],"nada":"info"},{"judul":"Desfluran","nilai":["0,42, sangat cepat","6-7","Berbau tajam, mengiritasi jalan napas"],"nada":"warn"},{"judul":"Sevofluran","nilai":["0,69, cepat","2,0","Tidak tajam, cocok untuk induksi inhalasi"],"nada":"good"},{"judul":"Isofluran","nilai":["1,40, lebih lambat","1,40","Berbau tajam"],"nada":"info"}]}
```

Faktor pasien juga berpengaruh. Ventilasi yang lebih besar **mempercepat** induksi, terutama untuk gas yang mudah larut. Curah jantung yang tinggi justru **memperlambat**, karena darah mengangkut lebih banyak gas menjauh dari alveolus sebelum tekanannya naik.

```visual
{"jenis":"kurva","judul":"Kecepatan mencapai keseimbangan alveolus","kualitatif":true,"x":{"min":0,"max":10,"label":"waktu"},"y":{"min":0,"max":10,"label":"kadar alveolus dibanding hirupan"},"seri":[{"nama":"Gas sukar larut","nada":"good","titik":[[0,0],[1,6],[2,7.6],[4,8.6],[7,9.2],[10,9.5]]},{"nama":"Gas mudah larut","nada":"bad","titik":[[0,0],[1,2],[2,3],[4,4.2],[7,5.3],[10,6]]}]}
```

Efek gas halogen pada organ: tekanan darah turun sesuai kadar, bronkus melebar, napas menjadi cepat dan dangkal, dan rahim relaksasi. Pada kadar tinggi aliran darah otak naik, sehingga hati-hati bila tekanan intrakranial meningkat. Halotan dikaitkan dengan hepatitis yang jarang tetapi berat. Paparan lama N2O menekan metionin sintase dan dapat menimbulkan anemia megaloblastik.

> [!warning] Hipertermia maligna
> Gas anestetik volatil dan suksinilkolin dapat memicu kekakuan otot, demam tinggi, takikardia, karbon dioksida naik, kalium naik, dan asidosis pada orang yang rentan secara genetik. Penawarnya **dantrolen**, disertai pendinginan dan koreksi elektrolit serta asam-basa.

## Anestetik intravena

Obat intravena dipakai terutama untuk **induksi**. Satu dosis bolus berakhir cepat bukan karena segera dimetabolisme, melainkan karena obat **berpindah** dari otak ke otot dan lemak (redistribusi). Bila diberikan berulang atau infus lama, simpanan itu penuh dan pulih sadar menjadi lama.

```visual
{"jenis":"banding","judul":"Memilih anestetik intravena","baris":["Unggul","Harus diwaspadai"],"panel":[{"judul":"Propofol","nilai":["Cepat pulih, mengurangi mual muntah","Tekanan darah turun, henti napas, nyeri saat disuntik"],"nada":"info"},{"judul":"Ketamin","nilai":["Analgesia kuat, bronkodilator, napas relatif terjaga","Tensi dan nadi naik, mimpi buruk saat bangun, air liur banyak"],"nada":"warn"},{"judul":"Etomidat","nilai":["Hemodinamik paling stabil","Menekan produksi kortisol, gerakan mioklonik"],"nada":"good"},{"judul":"Midazolam","nilai":["Cemas reda dan lupa","Napas tertekan bila digabung opioid"],"nada":"info"}]}
```

**Propofol** bekerja di reseptor GABA-A. Sediaannya emulsi putih berisi minyak kedelai dan lesitin telur. Emulsi ini mudah ditumbuhi kuman, sehingga dikerjakan aseptik dan sisa vial yang sudah dibuka 12 jam harus dibuang. Propofol **tidak** punya efek analgesik.

**Ketamin** menghambat reseptor NMDA dan menimbulkan anestesi disosiatif: mata bisa terbuka tetapi pasien tidak sadar akan sekitarnya. Reaksi tidak menyenangkan saat bangun dapat dikurangi dengan benzodiazepin.

**Midazolam** punya penawar, yaitu **flumazenil**. Kerja flumazenil singkat, sehingga pasien bisa mengantuk lagi setelah penawarnya habis.

```visual
{"jenis":"pohon","judul":"Obat induksi mana yang paling masuk akal","mulai":"a","labelHasil":"Pertimbangan","simpul":{"a":{"tanya":"Apa masalah utama pasien?","opsi":[{"t":"Jantung lemah, tekanan darah tidak boleh anjlok","ke":"eto"},{"t":"Sedang mengi atau bronkospasme","ke":"ket"},{"t":"Riwayat mual muntah berat setelah operasi","ke":"pro"},{"t":"Cemas sebelum tindakan, butuh premedikasi","ke":"mid"}]},"eto":{"hasil":"Etomidat","alasan":"Paling sedikit mengubah hemodinamik. Ingat efek penekanan adrenal.","nada":"good"},"ket":{"hasil":"Ketamin","alasan":"Melebarkan bronkus dan memberi analgesia.","nada":"warn"},"pro":{"hasil":"Propofol","alasan":"Punya sifat antiemetik.","nada":"info"},"mid":{"hasil":"Midazolam","alasan":"Meredakan cemas dan membuat lupa.","nada":"info"}}}
```

## Anestetik lokal: cara kerja

Anestetik lokal **menyumbat kanal natrium** pada serabut saraf, sehingga potensial aksi tidak bisa merambat. Tempat ikatnya ada di **sisi dalam** kanal. Jadi obat harus menembus membran dulu.

Di sinilah pKa berperan. Anestetik lokal adalah basa lemah dengan dua wajah:

- bentuk **tak bermuatan** menembus membran;
- bentuk **bermuatan** yang menempel kuat di kanal.

```visual
{"id": "lokal", "jenis": "skema", "judul": "Bagaimana anestetik lokal sampai ke kanal natrium", "panel": [{"judul": "Jaringan normal", "svg": "<svg viewBox=\"0 0 360 300\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><rect x=\"10\" y=\"8\" width=\"340\" height=\"70\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"20\" y=\"26.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"start\">Luar sel, pH 7,4</text><g data-tip=\"Anestetik lokal disuntikkan sebagai garam. Di jaringan, sebagian berubah menjadi bentuk tak bermuatan (B).\"><ellipse cx=\"90\" cy=\"52\" rx=\"44\" ry=\"17\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\"/><text x=\"90\" y=\"55.7\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bentuk B</text><text x=\"180\" y=\"56.0\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">atau</text><ellipse cx=\"272\" cy=\"52\" rx=\"44\" ry=\"17\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"272\" y=\"55.7\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bentuk BH+</text></g><g data-tip=\"Membran lemak hanya mudah ditembus bentuk tak bermuatan (B).\"><rect x=\"10\" y=\"118\" width=\"340\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"138.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">membran saraf</text></g><g data-tip=\"Makin banyak bentuk B, makin cepat obat masuk dan mula kerjanya.\"><path d=\"M90 72 L90 190\" fill=\"none\" stroke=\"var(--green)\" stroke-width=\"7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"90,190 87.0,183.7 93.0,183.7\" fill=\"var(--green)\"/><text x=\"100\" y=\"108.0\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"start\">menembus</text></g><rect x=\"10\" y=\"180\" width=\"340\" height=\"108\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"20\" y=\"280.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"start\">Dalam sel</text><g data-tip=\"Di dalam sel, sebagian obat kembali mengambil proton.\"><ellipse cx=\"90\" cy=\"212\" rx=\"40\" ry=\"17\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"90\" y=\"215.7\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">B</text></g><path d=\"M132 212 L196 212\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"196,212 189.7,215.0 189.7,209.0\" fill=\"var(--muted)\"/><g data-tip=\"Bentuk bermuatan adalah yang menempel kuat pada tempat ikatnya.\"><ellipse cx=\"234\" cy=\"212\" rx=\"36\" ry=\"17\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"234\" y=\"215.7\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">BH+</text></g><g data-tip=\"Kanal natrium tersumbat dari sisi dalam, potensial aksi tidak bisa merambat.\"><rect x=\"276\" y=\"100\" width=\"56\" height=\"76\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\"/><text x=\"304.0\" y=\"135.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kanal</text><text x=\"304.0\" y=\"148.4\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Na</text><path d=\"M250 198 L284 180\" fill=\"none\" stroke=\"var(--red)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"284,180 279.9,185.6 277.0,180.3\" fill=\"var(--red)\"/></g></svg>", "tab": "Normal", "nada": "good", "butir": ["Bentuk tak bermuatan menembus, bentuk bermuatan menempel."]}, {"judul": "Jaringan meradang", "svg": "<svg viewBox=\"0 0 360 300\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><rect x=\"10\" y=\"8\" width=\"340\" height=\"70\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"20\" y=\"26.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"start\">Luar sel, pH asam</text><g data-tip=\"Di jaringan meradang pH turun, sehingga obat lebih banyak dalam bentuk bermuatan.\"><ellipse cx=\"90\" cy=\"52\" rx=\"44\" ry=\"17\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\"/><text x=\"90\" y=\"55.7\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bentuk B</text><text x=\"180\" y=\"56.0\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">atau</text><ellipse cx=\"272\" cy=\"52\" rx=\"44\" ry=\"17\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"272\" y=\"55.7\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bentuk BH+</text></g><g data-tip=\"Membran lemak hanya mudah ditembus bentuk tak bermuatan (B).\"><rect x=\"10\" y=\"118\" width=\"340\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"138.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">membran saraf</text></g><g data-tip=\"Hanya sedikit yang menembus, sehingga anestesi lemah atau gagal.\"><path d=\"M90 72 L90 190\" fill=\"none\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"90,190 87.0,183.7 93.0,183.7\" fill=\"var(--red)\"/><text x=\"100\" y=\"108.0\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"start\">menembus</text></g><rect x=\"10\" y=\"180\" width=\"340\" height=\"108\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"20\" y=\"280.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"start\">Dalam sel</text><g data-tip=\"Di dalam sel, sebagian obat kembali mengambil proton.\"><ellipse cx=\"90\" cy=\"212\" rx=\"40\" ry=\"17\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"90\" y=\"215.7\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">B</text></g><path d=\"M132 212 L196 212\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"196,212 189.7,215.0 189.7,209.0\" fill=\"var(--muted)\"/><g data-tip=\"Bentuk bermuatan adalah yang menempel kuat pada tempat ikatnya.\"><ellipse cx=\"234\" cy=\"212\" rx=\"36\" ry=\"17\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"234\" y=\"215.7\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">BH+</text></g><g data-tip=\"Obat yang sampai ke kanal tidak cukup untuk memblok hantaran.\"><rect x=\"276\" y=\"100\" width=\"56\" height=\"76\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\"/><text x=\"304.0\" y=\"135.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kanal</text><text x=\"304.0\" y=\"148.4\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Na</text><path d=\"M250 198 L284 180\" fill=\"none\" stroke=\"var(--red)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"284,180 279.9,185.6 277.0,180.3\" fill=\"var(--red)\"/></g></svg>", "tab": "Meradang", "nada": "bad", "butir": ["Suasana asam: sedikit yang menembus."]}]}
```

Jaringan yang meradang atau terinfeksi bersifat **asam**. Di sana lebih banyak obat berada dalam bentuk bermuatan, sehingga sulit menembus dan anestesinya kurang mempan. Sebaliknya, menambahkan bikarbonat menaikkan bentuk tak bermuatan dan mempercepat mula kerja.

```visual
{"jenis":"simulasi","model":"ionisasi","judul":"Geser pH: berapa bagian lidokain yang bisa menembus membran?","nilai":{"pka":7.9,"ph":7.4,"asam":false}}
```

Ada dua golongan. **Ester** (prokain, kloroprokain, tetrakain, benzokain) dihidrolisis cepat oleh enzim di plasma. **Amida** (lidokain, bupivakain, ropivakain, mepivakain) dimetabolisme hati, sehingga lebih mudah menumpuk pada penyakit hati berat atau bila aliran darah hati berkurang.

```visual
{"jenis":"banding","judul":"Ester atau amida","baris":["Contoh","Dipecah di","Perhatian"],"panel":[{"judul":"Ester","nilai":["Prokain, tetrakain, benzokain","Plasma oleh butirilkolinesterase","Menumpuk bila enzim plasma tidak normal; benzokain dapat memicu methemoglobinemia"],"nada":"warn"},{"judul":"Amida","nilai":["Lidokain, bupivakain, ropivakain","Hati oleh sitokrom P450","Hati-hati penyakit hati; bupivakain paling perlu diwaspadai jantungnya"],"nada":"info"}]}
```

## Urutan blok dan peran epinefrin

Tidak semua serabut saraf padam bersamaan. Di klinik, urutannya umumnya: **simpatis, suhu, nyeri, sentuhan halus, lalu gerak**. Karena itu pasien spinal bisa turun tekanan darahnya sebelum mati rasa sempurna, dan masih bisa merasakan sentuhan saat nyeri sudah hilang.

```visual
{"jenis":"alur","judul":"Urutan yang biasa terjadi saat blok spinal mulai bekerja","langkah":[{"t":"Simpatis","d":"Pembuluh melebar, tekanan darah bisa turun","nada":"warn"},{"t":"Suhu","d":"Kapas alkohol tidak lagi terasa dingin","nada":"info"},{"t":"Nyeri","d":"Tusukan jarum tidak terasa","nada":"good"},{"t":"Sentuhan","d":"Rasa raba menghilang","nada":"info"},{"t":"Gerak","d":"Tungkai tidak bisa digerakkan","nada":"bad"}]}
```

**Epinefrin** sering ditambahkan sebagai vasokonstriktor. Manfaatnya tiga: blok lebih lama, kadar puncak di darah lebih rendah, dan risiko toksisitas sistemik berkurang. Pemakaiannya umumnya dihindari di daerah tanpa sirkulasi kolateral yang cukup, misalnya blok jari.

Kadar sediaan ditulis dalam persen. Lidokain 2% berarti 2 gram per 100 mL, atau **20 mg per mL**.

```visual
{"jenis":"kalkulator","judul":"Dari persen ke miligram","input":[{"k":"persen","l":"Kadar sediaan","v":2,"u":"%"},{"k":"volume","l":"Volume yang disuntikkan","v":5,"u":"mL"},{"k":"bb","l":"Berat badan","v":60,"u":"kg"}],"langkah":[{"k":"kadar","l":"Miligram per mL","f":"persen*10","u":"mg/mL"},{"k":"mg","l":"Miligram total","f":"kadar*volume","u":"mg"}],"hasil":{"l":"Dosis per kilogram","f":"mg/bb","u":"mg/kg","catatan":"Bandingkan dengan batas dosis pada protokol setempat untuk obat dan cara suntik yang dipakai."},"contoh":[{"nama":"Lidokain 2%, 10 mL","nilai":{"persen":2,"volume":10,"bb":60}},{"nama":"Bupivakain 0,5%, 20 mL","nilai":{"persen":0.5,"volume":20,"bb":50}}]}
```

## Toksisitas sistemik anestetik lokal

Toksisitas muncul bila obat masuk pembuluh darah tanpa sengaja atau diserap terlalu cepat. Otak biasanya memberi tanda lebih dulu: **baal di sekitar mulut dan lidah, rasa logam**, lalu pusing, gangguan penglihatan atau pendengaran, kedutan, kejang, dan depresi susunan saraf pusat. Jantung dapat terkena berupa gangguan hantaran, aritmia, sampai henti jantung. Tanda awal dari otak **tidak selalu ada**.

```visual
{"jenis":"alur","judul":"Menangani toksisitas sistemik","langkah":[{"t":"Hentikan suntikan, panggil bantuan","nada":"bad"},{"t":"Jamin jalan napas dan oksigen","d":"Hipoksemia dan asidosis memperberat toksisitas","nada":"warn"},{"t":"Atasi kejang","d":"Benzodiazepin pilihan pertama","nada":"warn"},{"t":"Emulsi lipid intravena","d":"Untuk toksisitas sistemik, terutama jantung","nada":"good"},{"t":"Resusitasi dan pemantauan","nada":"info"}]}
```

> [!warning] Propofol bukan pengganti emulsi lipid
> Propofol memang berbentuk emulsi, tetapi untuk mencapai jumlah lipid yang dibutuhkan dosis propofolnya akan mematikan. Gunakan emulsi lipid yang memang untuk penyelamatan.

## Menilai dan menggolongkan nyeri

Nyeri punya sisi rasa dan sisi emosi. Ukur dengan alat yang sesuai: skala angka 0-10 pada dewasa (lazim dikelompokkan ringan 1-3, sedang 4-6, berat 7-10), skala wajah atau FLACC pada anak atau pasien yang tidak bisa bicara.

Jenis nyeri menentukan obat. **Nyeri nosiseptif atau inflamasi** menjawab baik terhadap parasetamol dan OAINS. **Nyeri neuropatik** (akibat saraf yang rusak) lebih mengandalkan obat adjuvan.

```visual
{"jenis":"pasangan","judul":"Cocokkan masalah nyeri dengan pilihan awalnya","pasangan":[{"a":"Nyeri inflamasi setelah keseleo","b":"Parasetamol atau OAINS"},{"a":"Neuralgia pasca-herpes","b":"Gabapentinoid, antidepresan trisiklik, atau lidokain topikal"},{"a":"Neuralgia trigeminal","b":"Karbamazepin atau okskarbazepin"},{"a":"Nyeri kanker sedang sampai berat","b":"Opioid, ditambah adjuvan bila perlu"}]}
```

## Tangga nyeri dan analgesia multimodal

Kerangka yang sering dipakai, terutama untuk nyeri kanker, adalah **tangga WHO**: mulai non-opioid, naik ke opioid lemah, lalu opioid kuat. Obat adjuvan boleh ditambahkan pada setiap anak tangga.

```visual
{"jenis":"tahap","judul":"Tangga analgesik","tahap":[{"label":"Tangga 1","judul":"Non-opioid","nada":"good","butir":["Parasetamol","OAINS","Adjuvan bila perlu"]},{"label":"Tangga 2","judul":"Opioid lemah","nada":"warn","butir":["Kodein atau tramadol","Tetap dengan non-opioid","Adjuvan bila perlu"]},{"label":"Tangga 3","judul":"Opioid kuat","nada":"bad","butir":["Morfin dan sejenisnya","Tetap dengan non-opioid bila sesuai","Adjuvan bila perlu"]}]}
```

Pada **nyeri akut**, misalnya pascabedah, tujuannya menurunkan nyeri secepat mungkin dengan **multimodal**: beberapa obat atau teknik yang bekerja di titik berbeda, sehingga kebutuhan opioid dan efek sampingnya berkurang.

Pada **nyeri kronik bukan kanker**, opioid **bukan** pilihan pertama untuk jangka panjang. Yang diutamakan antidepresan trisiklik, penghambat ambilan kembali serotonin-norepinefrin, gabapentinoid, lidokain topikal, serta terapi nonobat. Plasebo tidak boleh dipakai.

```visual
{"id": "nyeri", "jenis": "skema", "judul": "Di mana obat nyeri bekerja", "panel": [{"judul": "Jalur naik", "svg": "<svg viewBox=\"0 0 360 330\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Opioid mengubah cara nyeri dirasakan. Parasetamol terutama bekerja di susunan saraf pusat.\"><rect x=\"60\" y=\"8\" width=\"240\" height=\"42\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"32.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Otak: nyeri dirasakan</text></g><path d=\"M180 98 L180 54\" fill=\"none\" stroke=\"var(--red)\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 183.0,60.3 177.0,60.3\" fill=\"var(--red)\"/><g data-tip=\"Opioid mengurangi pelepasan neurotransmiter dan meredam saraf kedua. Gabapentinoid menempel pada subunit alfa2-delta kanal kalsium.\"><rect x=\"60\" y=\"102\" width=\"240\" height=\"56\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"127.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kornu dorsalis</text><text x=\"180.0\" y=\"140.4\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">medula spinalis</text></g><g data-tip=\"Anestetik lokal menyumbat kanal natrium, sehingga sinyal tidak diteruskan.\"><path d=\"M180 214 L180 162\" fill=\"none\" stroke=\"var(--red)\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,162 183.0,168.3 177.0,168.3\" fill=\"var(--red)\"/><text x=\"192\" y=\"192.0\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"start\">serabut saraf</text></g><g data-tip=\"Prostaglandin membuat ujung saraf ini lebih peka. OAINS menurunkan pembentukan prostaglandin.\"><rect x=\"60\" y=\"218\" width=\"240\" height=\"42\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"242.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ujung saraf nyeri</text></g><path d=\"M180 290 L180 264\" fill=\"none\" stroke=\"var(--red)\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,264 183.0,270.3 177.0,270.3\" fill=\"var(--red)\"/><g data-tip=\"Kerusakan jaringan melepaskan mediator peradangan.\"><rect x=\"96\" y=\"290\" width=\"168\" height=\"32\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"309.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Cedera jaringan</text></g></svg>", "tab": "Jalur naik", "nada": "warn", "butir": ["Klik tiap bagian untuk melihat obat yang bekerja di sana."]}, {"judul": "Jalur turun", "svg": "<svg viewBox=\"0 0 360 260\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Pusat ini mengirim sinyal ke bawah untuk meredam nyeri.\"><rect x=\"70\" y=\"8\" width=\"220\" height=\"44\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"33.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Batang otak</text></g><g data-tip=\"Sinyal turun memakai serotonin dan norepinefrin. Antidepresan trisiklik dan SNRI menahan ambilan kembalinya, sehingga peredaman menguat.\"><path d=\"M180 56 L180 154\" fill=\"none\" stroke=\"var(--green)\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,154 177.0,147.7 183.0,147.7\" fill=\"var(--green)\"/><text x=\"192\" y=\"96.0\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"start\">serotonin,</text><text x=\"192\" y=\"112.0\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"start\">norepinefrin</text></g><g data-tip=\"Inilah sebabnya antidepresan bisa meredakan nyeri neuropatik walau pasien tidak depresi.\"><rect x=\"60\" y=\"158\" width=\"240\" height=\"56\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"183.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kornu dorsalis:</text><text x=\"180.0\" y=\"196.4\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">sinyal nyeri diredam</text></g><text x=\"180\" y=\"244.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">Rem alami terhadap nyeri</text></svg>", "tab": "Jalur turun", "nada": "good", "butir": ["Jalur peredam yang diperkuat antidepresan."]}]}
```

## Cara kerja opioid dan efeknya

Opioid terutama bekerja pada **reseptor mu**. Di ujung saraf pertama, ia menutup kanal kalsium sehingga neurotransmiter nyeri berkurang keluarnya. Di saraf kedua, ia membuka kanal kalium sehingga sel sukar terangsang.

Efek yang dicari adalah analgesia. Efek yang ikut datang: mengantuk, euforia atau disforia, **depresi napas**, miosis, mual muntah, **konstipasi**, retensi urin, gatal, dan spasme saluran empedu.

Toleransi tidak tumbuh sama rata. Terhadap nyeri, sedasi, depresi napas, dan mual, tubuh lama-lama beradaptasi. Terhadap **konstipasi** dan **miosis**, hampir tidak.

```visual
{"jenis":"banding","judul":"Efek mana yang mereda seiring waktu","baris":["Contoh","Sikap klinis"],"panel":[{"judul":"Toleransi tinggi","nilai":["Analgesia, sedasi, depresi napas, mual, euforia","Dosis dapat perlu disesuaikan; waspada bila pasien lama berhenti lalu mulai lagi"],"nada":"info"},{"judul":"Hampir tanpa toleransi","nilai":["Konstipasi, miosis","Berikan pencahar sejak awal; miosis membantu mengenali kelebihan opioid"],"nada":"warn"}]}
```

> [!klinis] Pencahar ditulis bersamaan dengan opioid
> Menunggu pasien mengeluh berarti menunggu konstipasi yang sudah berat. Siapkan pencahar sejak opioid rutin dimulai.

## Mengenal tiap opioid

```visual
{"jenis":"banding","judul":"Opioid dan jebakannya","baris":["Ciri","Jebakan"],"panel":[{"judul":"Morfin","nilai":["Baku pembanding","Metabolit aktif menumpuk pada gagal ginjal"],"nada":"info"},{"judul":"Fentanil","nilai":["Sangat poten dan larut lemak; ada plester","Plester lambat naik dan turun, bukan untuk nyeri akut atau pasien belum pernah opioid"],"nada":"warn"},{"judul":"Petidin","nilai":["Punya efek mirip atropin","Metabolit normeperidin memicu kejang; berbahaya dengan penghambat MAO"],"nada":"bad"},{"judul":"Metadon","nilai":["Juga menghambat NMDA","Waktu paruh panjang dan tidak terduga, QT bisa memanjang"],"nada":"warn"}]}
```

**Kodein** adalah prodrug: perlu CYP2D6 untuk menjadi morfin. Pemetabolisme lambat tidak merasakan manfaat. Pemetabolisme **ultracepat** bisa mendadak mengalami depresi napas, sehingga pemakaiannya pada anak dibatasi.

**Tramadol** bekerja lemah di reseptor mu dan juga menahan ambilan kembali serotonin serta norepinefrin. Akibatnya ada dua bahaya tambahan: **kejang** dan **sindrom serotonin**, terutama bersama antidepresan.

**Buprenorfin** adalah agonis parsial yang menempel kuat. Ia dapat memicu gejala putus obat pada orang yang sedang memakai agonis penuh, dan depresi napasnya lebih sulit dibalik dengan nalokson. Secara umum agonis parsial atau campuran tidak digabung dengan agonis penuh.

**Loperamid** juga opioid, tetapi hampir tidak masuk otak, sehingga dipakai untuk diare.

## Konversi dan rotasi opioid

Mengganti opioid atau rute memerlukan **dosis ekuianalgesik**. Angka pada PNPK Nyeri, semuanya setara secara analgesik:

```visual
{"jenis":"banding","judul":"Dosis setara menurut PNPK Nyeri","baris":["Oral atau rektal","Parenteral"],"panel":[{"judul":"Morfin","nilai":["15 mg","5 mg"],"nada":"info"},{"judul":"Oksikodon","nilai":["10 mg","-"],"nada":"info"},{"judul":"Hidromorfon","nilai":["3 mg","1 mg"],"nada":"warn"},{"judul":"Kodein atau tramadol","nilai":["150 mg","Kodein 50 mg"],"nada":"good"}]}
```

Morfin 50 mg per oral per 24 jam setara dengan fentanil transdermal 25 mcg per jam. Saat **rotasi** ke opioid lain, dosis hasil hitungan **diturunkan 25-50%**, karena toleransi silang tidak sempurna. Setelah itu pantau dan titrasi.

```visual
{"jenis":"kalkulator","judul":"Rotasi opioid oral","input":[{"k":"lama","l":"Dosis obat lama per 24 jam","v":60,"u":"mg"},{"k":"eqlama","l":"Dosis setara obat lama (tabel)","v":15,"u":"mg"},{"k":"eqbaru","l":"Dosis setara obat baru (tabel)","v":10,"u":"mg"},{"k":"kurang","l":"Pengurangan untuk toleransi silang","v":25,"u":"%"}],"langkah":[{"k":"setara","l":"Dosis setara penuh obat baru","f":"lama/eqlama*eqbaru","u":"mg/24 jam"}],"hasil":{"l":"Dosis awal obat baru","f":"setara*(100-kurang)/100","u":"mg/24 jam","catatan":"Titik awal saja. Sesuaikan menurut nyeri, sedasi, napas, dan fungsi organ."},"contoh":[{"nama":"Morfin 60 mg ke oksikodon","nilai":{"lama":60,"eqlama":15,"eqbaru":10,"kurang":25}},{"nama":"Morfin 90 mg ke hidromorfon","nilai":{"lama":90,"eqlama":15,"eqbaru":3,"kurang":50}}]}
```

## Kelebihan dosis, toleransi, dan putus obat

Kelebihan opioid dikenali dari tiga serangkai: **kesadaran turun, pupil sangat kecil, napas lambat**. Prioritasnya napas, lalu **nalokson**.

```visual
{"jenis":"alur","judul":"Menangani kelebihan opioid","langkah":[{"t":"Bebaskan jalan napas, bantu napas, oksigen","nada":"bad"},{"t":"Nalokson intravena bertahap","d":"PNPK: 1-4 mcg per kg, bolus pelan","nada":"warn"},{"t":"Pantau ulang","d":"Kerja nalokson pendek, depresi napas bisa kambuh","nada":"warn"},{"t":"Ulang atau infus bila perlu","d":"Terutama opioid kerja panjang","nada":"info"}]}
```

Nalokson dapat memunculkan **putus obat** mendadak pada pengguna lama, dan nyeri kembali terasa. Gejala putus opioid: pilek, air mata, menguap, merinding, pupil lebar, nyeri otot, muntah, diare, dan gelisah. Menyiksa, tetapi berbeda dengan putus alkohol, umumnya tidak mengancam nyawa pada dewasa sehat.

Bedakan tiga istilah. **Toleransi** berarti efek berkurang pada dosis sama. **Ketergantungan fisik** berarti muncul gejala bila dihentikan, dan ini wajar pada pemakaian lama. **Adiksi** adalah gangguan perilaku: ingin terus memakai, kehilangan kendali, dan tetap memakai walau merugikan. Rasa takut adiksi tidak boleh menjadi alasan membiarkan nyeri berat tanpa obat.

Gabungan opioid dengan benzodiazepin, alkohol, atau sedatif lain memperberat depresi napas.

## Narkotika: pengadaan dan penyimpanan

Obat bab ini banyak yang berstatus narkotika atau psikotropika, sehingga apoteker wajib menguasai pengelolaannya menurut **PerBPOM 5/2026**.

```visual
{"jenis":"alur","judul":"Jalur narkotika di fasilitas kefarmasian","langkah":[{"t":"Surat pesanan khusus","d":"Terpisah dari obat lain; manual: rangkap tiga, jumlah ditulis angka dan huruf","nada":"info"},{"t":"Penerimaan oleh apoteker penanggung jawab","d":"Periksa kemasan, nama, kekuatan, jumlah, bets, kedaluwarsa","nada":"info"},{"t":"Simpan di lemari khusus","d":"Dua kunci berbeda","nada":"warn"},{"t":"Catat di kartu stok","d":"Setiap penerimaan dan penyerahan","nada":"warn"},{"t":"Stok opname","d":"Minimal sebulan sekali","nada":"good"}]}
```

Lemari narkotika dan lemari psikotropika masing-masing memiliki **dua kunci berbeda**: satu dipegang apoteker penanggung jawab, satu lagi oleh tenaga kefarmasian yang diberi kuasa, dengan surat kuasa tertulis. Prekursor farmasi disimpan di tempat aman berdasarkan analisis risiko.

Selisih antara stok catatan dan fisik harus **diselidiki** dan dibuatkan berita acara. Narkotika yang rusak atau kedaluwarsa dipisahkan dan ditandai jelas, tetapi tetap di dalam lemari khusus. Stok opname prekursor minimal sekali dalam enam bulan.

## Resep narkotika dan penyerahan

Setiap resep disaring: **keaslian, kewajaran, dan kelengkapan**. Resep narkotika dan psikotropika harus asli, jelas, dan lengkap; faksimile dan fotokopi tidak boleh. Resep memuat identitas dan SIP dokter, tanggal, nama obat beserta kekuatan, dosis dan jumlah, aturan pakai, identitas pasien termasuk umur, jenis kelamin, dan berat badan, serta tanda tangan atau paraf.

```visual
{"jenis":"pohon","judul":"Bolehkah resep ini dilayani","mulai":"a","labelHasil":"Sikap","simpul":{"a":{"tanya":"Apakah resepnya asli, bukan fotokopi atau faksimile?","opsi":[{"t":"Tidak","ke":"tolak"},{"t":"Ya","ke":"b"}]},"b":{"tanya":"Apakah lengkap dan wajar?","opsi":[{"t":"Ada yang kurang atau janggal","ke":"konfirmasi"},{"t":"Lengkap dan wajar","ke":"c"}]},"c":{"tanya":"Apakah ada permintaan pengulangan (iter)?","opsi":[{"t":"Ada, dan resep berisi narkotika","ke":"iter"},{"t":"Tidak ada","ke":"layani"}]},"tolak":{"hasil":"Jangan dilayani","alasan":"Narkotika dan psikotropika hanya atas resep asli.","nada":"bad"},"konfirmasi":{"hasil":"Konfirmasi ke dokter penulis dulu","alasan":"Skrining harus didokumentasikan.","nada":"warn"},"iter":{"hasil":"Pengulangan narkotika dilarang","alasan":"Resep baru diperlukan.","nada":"bad"},"layani":{"hasil":"Layani dan dokumentasikan","alasan":"Catat identitas pengambil, beri informasi obat, arsipkan terpisah.","nada":"good"}}}
```

Saat menyerahkan, catat **nama, alamat, dan nomor telepon pengambil** pada resep atau salinannya, dan sertai dengan informasi obat. Narkotika tidak boleh diserahkan atas salinan resep bila resep aslinya tidak disimpan di sarana itu. Resep psikotropika dengan iter tidak boleh diserahkan sekaligus.

Resep narkotika disimpan **terpisah**, sekurang-kurangnya **5 tahun**. Pemusnahannya disaksikan, dibuatkan berita acara, dan dilaporkan ke dinas kesehatan kabupaten/kota dengan tembusan ke UPT Badan POM.

## Etiket, edukasi, dan tanda penyalahgunaan

Racikan yang mengandung narkotika, psikotropika, atau prekursor wajib diberi etiket yang memuat **batas waktu aman pemakaian (BUD)**, cara menyimpan, dan informasi lain yang diwajibkan. Selain itu etiket yang baik selalu memuat nama pasien, tanggal, nama obat, dan aturan pakai.

```visual
{"jenis":"zona","judul":"Isi edukasi saat menyerahkan opioid","zona":[{"t":"Cara pakai","sub":"Tepat dosis","nada":"info","butir":["Ikuti jadwal; jangan menambah dosis sendiri","Tablet lepas lambat ditelan utuh"]},{"t":"Bahaya","sub":"Kenali segera","nada":"bad","butir":["Sulit dibangunkan atau napas lambat","Jangan digabung alkohol atau obat tidur tanpa sepengetahuan dokter"]},{"t":"Simpan","sub":"Jauh dari orang lain","nada":"warn","butir":["Terkunci dan jauh dari anak","Obat tidak dibagi ke orang lain"]},{"t":"Sehari-hari","sub":"Efek yang diperkirakan","nada":"good","butir":["Pencahar untuk konstipasi","Jangan mengemudi bila mengantuk"]}]}
```

Tanda yang perlu dicurigai sebagai penyalahgunaan: resep tampak diubah, jumlah tidak wajar, pasien minta ditambah sebelum waktunya, berulang kehilangan obat, atau mendatangi banyak dokter. Sikap apoteker: tahan penyerahan yang meragukan, konfirmasi ke dokter, dokumentasikan, dan tindak lanjuti sesuai ketentuan. Jangan menghakimi pasien yang nyerinya memang belum terkendali.

## Migrain

Migrain adalah nyeri kepala primer berulang selama **4-72 jam**: sebelah kepala, berdenyut, sedang sampai berat, memberat dengan aktivitas, disertai mual atau takut cahaya dan suara. Sebagian pasien mengalami **aura**, gejala saraf yang bertahap dan berlangsung 5-60 menit per gejala.

```visual
{"jenis":"banding","judul":"Tiga nyeri kepala primer","baris":["Lokasi dan rasa","Lama","Petunjuk khas"],"panel":[{"judul":"Migrain","nilai":["Sebelah, berdenyut","4-72 jam","Mual, takut cahaya dan suara"],"nada":"warn"},{"judul":"Tipe tegang","nilai":["Dua sisi, seperti diikat","30 menit sampai 7 hari","Tidak mual, tidak memberat saat beraktivitas"],"nada":"info"},{"judul":"Klaster","nilai":["Sekitar satu mata, sangat hebat","15-180 menit","Mata berair dan hidung tersumbat sesisi, pasien gelisah"],"nada":"bad"}]}
```

Curigai penyebab sekunder dan lakukan pencitraan bila nyeri kepala **pertama atau terhebat seumur hidup**, polanya berubah, progresif, pemeriksaan saraf tidak normal, atau tidak menjawab terapi biasa.

Terapi serangan dimulai dari **analgesik atau OAINS** (aspirin, ibuprofen, parasetamol, diklofenak), ditambah **antiemetik** seperti metoklopramid atau domperidon. Bila gagal atau serangan berat, dipakai **triptan**.

**Triptan** adalah agonis 5-HT1B/1D: menghambat pelepasan peptida dari ujung saraf trigeminal dan menyempitkan pembuluh yang melebar. Karena menyempitkan pembuluh, triptan **dilarang pada penyakit jantung koroner dan angina**. PPK PERDOSSI tidak merekomendasikan ergotamin untuk migrain akut.

> [!warning] Sakit kepala karena obat sakit kepala
> Analgesik atau triptan yang dipakai terlalu sering dapat menimbulkan **medication overuse headache**. Jelaskan risiko ini sejak awal terapi, dan catat frekuensi pemakaian.

## Profilaksis migrain dan nyeri kepala lain

Profilaksis dipertimbangkan bila serangan sering atau mengganggu. Dosis dinaikkan pelan, dinilai setelah 6-8 minggu pada dosis sasaran, dan bila berhasil diturunkan bertahap setelah 6-12 bulan.

```visual
{"jenis":"pohon","judul":"Memilih profilaksis migrain menurut penyerta","mulai":"a","labelHasil":"Pilihan","simpul":{"a":{"tanya":"Apa kondisi penyertanya?","opsi":[{"t":"Tidak ada penyulit","ke":"pro"},{"t":"Asma","ke":"asma"},{"t":"Sulit tidur dan cemas","ke":"ami"},{"t":"Perempuan yang mungkin hamil","ke":"hamil"}]},"pro":{"hasil":"Propranolol","alasan":"Lini pertama menurut PPK PERDOSSI.","nada":"good"},"asma":{"hasil":"Hindari propranolol; pertimbangkan topiramat","alasan":"Penyekat beta nonselektif dapat memicu bronkospasme.","nada":"warn"},"ami":{"hasil":"Amitriptilin dosis rendah","alasan":"Efek sedasinya bisa membantu tidur; waspada efek antikolinergik.","nada":"info"},"hamil":{"hasil":"Hindari valproat","alasan":"Valproat teratogenik.","nada":"bad"}}}
```

**Nyeri kepala tipe tegang** akut diobati analgesik, tetapi tidak lebih dari **2 hari per minggu**. Bentuk kronik ditangani dengan amitriptilin dan terapi nonobat.

**Nyeri kepala klaster** akut: **oksigen 100%** lewat sungkup dan **sumatriptan subkutan**. Sumatriptan tidak diberikan pada penyakit jantung iskemik atau hipertensi tidak terkontrol. Untuk pencegahan, pilihan pertama adalah **verapamil**, sering dijembatani steroid jangka pendek.

## Epilepsi: kapan dan bagaimana mengobati

Obat antibangkitan (OAB) dimulai bila **diagnosis epilepsi sudah pasti** dan pasien atau keluarga sudah menerima penjelasan tentang tujuan, efek samping, interaksi, kepatuhan, dan risiko pada kehamilan.

Prinsipnya: **satu obat** yang sesuai tipe bangkitan, dosis mulai kecil, naik bertahap sampai bangkitan terkendali atau muncul efek yang tidak bisa diterima. Obat dipilih menurut tipe bangkitan, sindrom, efek samping, interaksi, dan biaya.

```visual
{"jenis":"alur","judul":"Jalan terapi epilepsi","langkah":[{"t":"Pastikan diagnosis dan tipe bangkitan","d":"Anamnesis saksi, EEG, pencitraan sesuai indikasi","nada":"info"},{"t":"Monoterapi sesuai tipe","d":"Mulai rendah, naik bertahap","nada":"good"},{"t":"Nilai bangkitan, efek samping, kepatuhan","nada":"warn"},{"t":"Belum terkendali","d":"Periksa ulang diagnosis dan kepatuhan, ganti atau tambah obat","nada":"warn"},{"t":"Dua obat tepat gagal","d":"Epilepsi resisten obat: rujuk, pertimbangkan bedah","nada":"bad"}]}
```

```visual
{"id": "sinaps", "jenis": "skema", "judul": "Target obat antibangkitan", "panel": [{"judul": "Sinaps eksitasi", "svg": "<svg viewBox=\"0 0 360 340\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><rect x=\"40\" y=\"8\" width=\"280\" height=\"112\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"52\" y=\"28.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"start\">Ujung saraf pengirim</text><g data-tip=\"Karbamazepin, fenitoin, lamotrigin, dan lakosamid menahan kanal natrium pada keadaan inaktif, terutama saat saraf menembak cepat.\"><ellipse cx=\"92\" cy=\"58\" rx=\"44\" ry=\"18\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"92\" y=\"61.7\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kanal Na</text></g><g data-tip=\"Gabapentin dan pregabalin menempel pada subunit alfa2-delta kanal kalsium, mengurangi pelepasan neurotransmiter.\"><ellipse cx=\"268\" cy=\"58\" rx=\"44\" ry=\"18\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"268\" y=\"61.7\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kanal Ca</text></g><g data-tip=\"Levetirasetam dan brivarasetam menempel pada protein vesikel SV2A.\"><ellipse cx=\"180\" cy=\"94\" rx=\"40\" ry=\"18\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180\" y=\"97.7\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">SV2A</text></g><path d=\"M180 122 L180 186\" fill=\"none\" stroke=\"var(--red)\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,186 177.0,179.7 183.0,179.7\" fill=\"var(--red)\"/><text x=\"192\" y=\"158.0\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"start\">glutamat</text><rect x=\"40\" y=\"190\" width=\"280\" height=\"140\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"52\" y=\"210.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"start\">Saraf penerima</text><g data-tip=\"Perampanel menghambat reseptor AMPA.\"><ellipse cx=\"110\" cy=\"244\" rx=\"54\" ry=\"20\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"110\" y=\"247.7\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">reseptor AMPA</text></g><g data-tip=\"Etosuksimid menghambat kanal kalsium tipe T, yang berperan pada bangkitan absans.\"><ellipse cx=\"254\" cy=\"244\" rx=\"54\" ry=\"20\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"254\" y=\"247.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kanal Ca tipe T</text></g><text x=\"180\" y=\"306.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">Tujuan: kurangi rangsang berlebih</text></svg>", "tab": "Eksitasi", "nada": "bad", "butir": ["Obat menurunkan rangsang berlebih."]}, {"judul": "Sinaps inhibisi", "svg": "<svg viewBox=\"0 0 360 340\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><rect x=\"40\" y=\"8\" width=\"280\" height=\"112\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"52\" y=\"28.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"start\">Ujung saraf GABA</text><g data-tip=\"Enzim pemecah GABA. Vigabatrin menghambatnya secara ireversibel.\"><ellipse cx=\"110\" cy=\"62\" rx=\"52\" ry=\"19\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"110\" y=\"65.7\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">GABA-T</text></g><g data-tip=\"Pengangkut yang mengambil kembali GABA. Tiagabin menghambatnya.\"><ellipse cx=\"252\" cy=\"62\" rx=\"52\" ry=\"19\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"252\" y=\"65.7\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">GAT-1</text></g><path d=\"M180 122 L180 186\" fill=\"none\" stroke=\"var(--green)\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,186 177.0,179.7 183.0,179.7\" fill=\"var(--green)\"/><text x=\"192\" y=\"158.0\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"start\">GABA</text><rect x=\"40\" y=\"190\" width=\"280\" height=\"140\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"52\" y=\"210.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"start\">Saraf penerima</text><g data-tip=\"Benzodiazepin membuat kanal lebih sering terbuka; barbiturat membuatnya terbuka lebih lama.\"><rect x=\"88\" y=\"224\" width=\"184\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"244.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">reseptor GABA-A</text><text x=\"180.0\" y=\"257.4\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">(kanal klorida)</text></g><text x=\"180\" y=\"306.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">Tujuan: perkuat rem</text></svg>", "tab": "Inhibisi", "nada": "good", "butir": ["Obat memperkuat GABA."]}]}
```

## Memilih obat menurut tipe bangkitan

Salah pilih obat bisa **memperberat** bangkitan. Karbamazepin, fenitoin, okskarbazepin, gabapentin, pregabalin, vigabatrin, dan tiagabin dapat memperburuk bangkitan absans atau mioklonik.

```visual
{"jenis":"pohon","judul":"Tipe bangkitan menentukan pilihan","mulai":"a","labelHasil":"Arah pilihan","simpul":{"a":{"tanya":"Bangkitan apa yang dialami?","opsi":[{"t":"Fokal","ke":"fokal"},{"t":"Absans (tatapan kosong singkat)","ke":"absans"},{"t":"Mioklonik atau tonik-klonik umum pada sindrom JME","ke":"jme"}]},"fokal":{"hasil":"Karbamazepin, levetirasetam, fenitoin, atau zonisamid","alasan":"Bukti terkuat untuk fokal pada dewasa; pertimbangkan kondisi pasien.","nada":"good"},"absans":{"hasil":"Etosuksimid, valproat, atau lamotrigin","alasan":"Hindari karbamazepin, fenitoin, dan gabapentin.","nada":"warn"},"jme":{"hasil":"Valproat, levetirasetam, lamotrigin, atau topiramat","alasan":"Valproat dihindari pada perempuan yang dapat hamil.","nada":"info"}}}
```

Sifat farmakokinetik yang wajib diingat:

- **Fenitoin**: di rentang terapi, enzimnya mendekati jenuh, sehingga sedikit kenaikan dosis dapat melonjakkan kadar. Naikkan bertahap kecil. Sangat terikat albumin, sehingga kadar bebas naik bila albumin rendah atau bersama valproat.
- **Karbamazepin**: menginduksi enzim untuk dirinya sendiri, sehingga kadarnya turun setelah beberapa minggu.
- **Fenitoin, karbamazepin, fenobarbital**: penginduksi enzim yang menurunkan kadar banyak obat, termasuk kontrasepsi hormonal.
- **Levetirasetam, gabapentin, pregabalin**: interaksi obatnya sangat sedikit.
- **Valproat**: menghambat pembuangan lamotrigin.

```visual
{"jenis":"kurva","judul":"Mengapa dosis fenitoin dinaikkan sedikit-sedikit","kualitatif":true,"x":{"min":0,"max":10,"label":"dosis harian"},"y":{"min":0,"max":10,"label":"kadar dalam darah"},"seri":[{"nama":"Kebanyakan obat","nada":"good","titik":[[0,0],[2,1.4],[4,2.8],[6,4.2],[8,5.6],[10,7]]},{"nama":"Fenitoin","nada":"bad","titik":[[0,0],[2,0.8],[4,2],[6,4],[7,5.6],[8,8],[8.8,10]]}]}
```

## Efek samping obat antibangkitan

```visual
{"jenis":"pasangan","judul":"Kenali obat dari efek khasnya","pasangan":[{"a":"Pembengkakan gusi dan rambut berlebih","b":"Fenitoin"},{"a":"Hiponatremia dan penglihatan ganda","b":"Karbamazepin"},{"a":"Tremor, berat badan naik, rambut rontok","b":"Valproat"},{"a":"Mudah marah dan perubahan perilaku","b":"Levetirasetam"},{"a":"Batu ginjal dan lambat berpikir","b":"Topiramat"},{"a":"Ruam berat bila dosis dinaikkan terlalu cepat","b":"Lamotrigin"}]}
```

Ruam pada awal terapi **tidak boleh diabaikan**, karena bisa menjadi sindrom Stevens-Johnson. Pada orang Asia, risikonya dengan karbamazepin jauh lebih tinggi bila membawa **HLA-B*1502**, sehingga buku ajar menganjurkan pemeriksaan sebelum memulai. Lamotrigin dinaikkan sangat pelan, dan dosisnya dibuat lebih rendah bila bersama valproat.

Kondisi pasien juga mengarahkan pilihan:

- **Lanjut usia**: levetirasetam, lamotrigin, atau valproat; fenitoin tidak disarankan karena gangguan kognitif.
- **Obesitas**: hindari valproat, karbamazepin, dan gabapentinoid.
- **Riwayat batu ginjal**: hindari topiramat dan zonisamid.
- **Gangguan jantung berat atau blok AV derajat 2-3**: fenitoin intravena dikontraindikasikan.
- **Gangguan hati**: benzodiazepin hati-hati; fraksi bebas fenitoin meningkat.

## Epilepsi pada perempuan

Perencanaan dilakukan **sebelum** hamil. Bangkitan tonik-klonik saat hamil membahayakan janin, sehingga obat **tidak boleh dihentikan sendiri**.

```visual
{"jenis":"tahap","judul":"Sebelum, selama, dan sesudah hamil","tahap":[{"label":"Rencana","judul":"Sebelum konsepsi","nada":"info","butir":["Bila mungkin ganti ke obat kurang teratogenik","Hindari valproat dan politerapi","Mulai asam folat"]},{"label":"Hamil","judul":"Selama kehamilan","nada":"warn","butir":["Pantau bangkitan dan kadar obat","Jangan mengganti obat hanya demi mengurangi risiko yang sudah lewat","Skrining kelainan janin"]},{"label":"Lahir","judul":"Persalinan","nada":"info","butir":["Di fasilitas dengan perawatan intensif","Vitamin K pada bayi bila ibu memakai penginduksi enzim"]},{"label":"Menyusui","judul":"Sesudah lahir","nada":"good","butir":["Semua obat ada di ASI dengan kadar berbeda","Nilai manfaat dan pantau bayi"]}]}
```

Obat yang dianjurkan dalam kehamilan menurut PNPK: **lamotrigin, levetirasetam, karbamazepin**. Yang dihindari: **valproat, fenobarbital, fenitoin**. Penginduksi enzim juga mengurangi keandalan kontrasepsi hormonal, jadi bahas metode kontrasepsi sejak awal.

## Status epileptikus

Bangkitan konvulsif yang melewati **5 menit** diperlakukan sebagai status epileptikus. Melewati sekitar 30 menit, risiko kerusakan menetap meningkat.

```visual
{"jenis":"alur","judul":"Menit-menit pertama status epileptikus","langkah":[{"t":"Jalan napas, posisi miring, cegah cedera","d":"Jangan memasukkan benda ke mulut","nada":"info"},{"t":"Periksa gula darah dan tanda vital","nada":"info"},{"t":"Benzodiazepin segera","d":"Diazepam IV atau midazolam IM","nada":"warn"},{"t":"Masih bangkitan","d":"Obat antibangkitan intravena lini kedua sesuai algoritma","nada":"warn"},{"t":"Refrakter","d":"Perawatan intensif dan anestetik","nada":"bad"}]}
```

Dosis awal dewasa menurut PNPK: **diazepam IV 0,1 mg/kg** (5-10 mg per dosis, maksimal 20 mg, kecepatan tidak lebih dari 5 mg per menit, boleh diulang sekali), atau **midazolam IM 10 mg** bila berat di atas 40 kg dan 5 mg bila 13-40 kg. Pada **eklampsia**, obat pilihannya magnesium sulfat.

```visual
{"jenis":"kalkulator","judul":"Diazepam IV untuk status epileptikus dewasa","input":[{"k":"bb","l":"Berat badan","v":60,"u":"kg"}],"langkah":[{"k":"hit","l":"Hitungan 0,1 mg/kg","f":"bb*0.1","u":"mg"},{"k":"dosis","l":"Dosis, dibatasi 10 mg per kali","f":"min(hit,10)","u":"mg"}],"hasil":{"l":"Waktu suntik paling cepat","f":"dosis/5","u":"menit","catatan":"Kecepatan maksimal 5 mg per menit. Siapkan bantuan napas."},"contoh":[{"nama":"Berat 50 kg","nilai":{"bb":50}},{"nama":"Berat 120 kg","nilai":{"bb":120}}]}
```

## Kejang demam

Kejang demam adalah kejang saat suhu naik (suhu rektal di atas 38 °C) karena penyebab **di luar otak**, umumnya pada usia **6 bulan sampai 5 tahun**. Di luar rentang umur itu, pikirkan infeksi susunan saraf pusat atau epilepsi.

```visual
{"jenis":"banding","judul":"Sederhana atau kompleks","baris":["Lama","Bentuk","Dalam 24 jam"],"panel":[{"judul":"Sederhana","nilai":["Kurang dari 15 menit","Umum","Tidak berulang"],"nada":"good"},{"judul":"Kompleks","nilai":["Lebih dari 15 menit","Fokal, atau fokal lalu umum","Berulang"],"nada":"warn"}]}
```

Cukup **satu** ciri kompleks untuk menyebutnya kompleks. Pemeriksaan laboratorium tidak rutin, EEG tidak dianjurkan untuk memprediksi kekambuhan, dan pencitraan hanya bila ada kelainan saraf menetap atau tanda tekanan intrakranial. Pungsi lumbal dipertimbangkan bila meningitis belum dapat disingkirkan, terutama pada bayi.

```visual
{"jenis":"alur","judul":"Anak datang atau masih kejang","langkah":[{"t":"Amankan napas, miringkan, jangan masukkan apa pun ke mulut","nada":"info"},{"t":"Diazepam rektal","d":"Bisa diberikan orang tua di rumah","nada":"warn"},{"t":"Belum berhenti: ulangi setelah 5 menit","nada":"warn"},{"t":"Setelah dua kali masih kejang: ke rumah sakit","d":"Diazepam IV 0,3-0,5 mg/kg pelan","nada":"bad"},{"t":"Lanjut fenitoin IV bila belum berhenti","d":"Gagal juga: perawatan intensif","nada":"bad"}]}
```

Diazepam rektal: **5 mg** untuk anak berberat di bawah 10 kg dan **10 mg** di atas 10 kg, menurut konsensus IDAI 2006.

## Kejang demam: pencegahan dan edukasi

Antipiretik **tidak terbukti mencegah** kejang demam, tetapi tetap boleh diberikan agar anak nyaman: parasetamol 10-15 mg/kg per kali, atau ibuprofen 5-10 mg/kg per kali. **Asam asetilsalisilat tidak dianjurkan** karena risiko sindrom Reye.

Diazepam oral 0,3 mg/kg tiap 8 jam selama demam menurunkan risiko berulang, tetapi sering menimbulkan ataksia, rewel, dan mengantuk. Fenobarbital, karbamazepin, atau fenitoin yang diberikan hanya saat demam tidak berguna.

Obat rumat harian **tidak** untuk semua anak. Dipertimbangkan pada kejang lebih dari 15 menit, kelainan saraf yang nyata, atau kejang fokal. Pilihannya **asam valproat**; fenobarbital sering mengganggu perilaku dan belajar. Valproat perlu diwaspadai hatinya, terutama di bawah 2 tahun. Lama pemberian 1 tahun bebas kejang, lalu dihentikan bertahap.

```visual
{"jenis":"kalkulator","judul":"Parasetamol untuk anak demam","input":[{"k":"bb","l":"Berat badan","v":12,"u":"kg"},{"k":"mgkg","l":"Dosis per kali","v":15,"u":"mg/kg"},{"k":"kadar","l":"Kadar sirup","v":120,"u":"mg per 5 mL"}],"langkah":[{"k":"mg","l":"Dosis per kali","f":"bb*mgkg","u":"mg"}],"hasil":{"l":"Volume sirup per kali","f":"mg*5/kadar","u":"mL","catatan":"Periksa kadar pada botol; sediaan tetes jauh lebih pekat daripada sirup."},"contoh":[{"nama":"Anak 10 kg","nilai":{"bb":10,"mgkg":12,"kadar":120}},{"nama":"Anak 16 kg, sirup 160 mg/5 mL","nilai":{"bb":16,"mgkg":10,"kadar":160}}]}
```

> [!klinis] Pesan untuk orang tua
> Kejang demam umumnya berprognosis baik. Ajari cara memosisikan anak, cara memberi diazepam rektal, mencatat lama kejang, dan kapan ke rumah sakit.

## Penyakit Parkinson

Penyakit Parkinson terjadi karena neuron **dopamin di substansia nigra** berkurang. Gejala geraknya: **bradikinesia** (wajib ada), rigiditas, tremor saat istirahat, dan gangguan keseimbangan. Ada juga gejala nonmotorik: depresi, gangguan tidur, konstipasi, tekanan darah turun saat berdiri, dan penurunan kognitif.

Dopamin tidak menembus sawar darah-otak, sehingga yang diberikan adalah pendahulunya, **levodopa**. Sebagian besar levodopa bisa diubah menjadi dopamin di luar otak dan menimbulkan mual. **Karbidopa** atau benserazid menahan perubahan itu di luar otak, sehingga dosis levodopa yang dibutuhkan jauh berkurang.

```visual
{"id": "levodopa", "jenis": "skema", "judul": "Perjalanan levodopa dan obat pendampingnya", "panel": [{"judul": "Di luar otak", "svg": "<svg viewBox=\"0 0 360 330\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Diserap di usus halus lewat pengangkut asam amino, bersaing dengan protein makanan.\"><rect x=\"96\" y=\"8\" width=\"168\" height=\"32\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"27.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Levodopa diminum</text></g><path d=\"M180 44 L180 92\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,92 177.0,85.7 183.0,85.7\" fill=\"var(--blue)\"/><g data-tip=\"Tanpa penghambat, hanya sebagian sangat kecil yang mencapai otak utuh.\"><rect x=\"96\" y=\"96\" width=\"168\" height=\"32\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"115.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Darah</text></g><g data-tip=\"Dekarboksilase di luar otak mengubah levodopa menjadi dopamin, penyebab mual dan gangguan tekanan darah. Karbidopa atau benserazid menghambatnya.\"><path d=\"M266 112 L310 112\" fill=\"none\" stroke=\"var(--red)\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"310,112 303.7,115.0 303.7,109.0\" fill=\"var(--red)\"/><text x=\"318\" y=\"92.0\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">dopamin</text><text x=\"318\" y=\"144.0\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">karbidopa</text><circle cx=\"288\" cy=\"112\" r=\"9\" fill=\"var(--red)\"/><path d=\"M284 108 L292 116 M292 108 L284 116\" fill=\"none\" stroke=\"var(--surface)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g data-tip=\"COMT juga memecah levodopa di luar otak. Entakapon menghambatnya dan memperpanjang efek levodopa.\"><path d=\"M94 112 L50 112\" fill=\"none\" stroke=\"var(--red)\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"50,112 56.3,109.0 56.3,115.0\" fill=\"var(--red)\"/><text x=\"42\" y=\"92.0\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">pecah</text><text x=\"46\" y=\"144.0\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">entakapon</text><circle cx=\"72\" cy=\"112\" r=\"9\" fill=\"var(--red)\"/><path d=\"M68 108 L76 116 M76 108 L68 116\" fill=\"none\" stroke=\"var(--surface)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><path d=\"M180 132 L180 218\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,218 177.0,211.7 183.0,211.7\" fill=\"var(--blue)\"/><g data-tip=\"Dopamin tidak bisa lewat, levodopa bisa.\"><rect x=\"10\" y=\"162\" width=\"340\" height=\"22\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"176.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">sawar darah-otak</text></g><g data-tip=\"Di otak levodopa diubah menjadi dopamin.\"><rect x=\"96\" y=\"222\" width=\"168\" height=\"32\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"241.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Levodopa di otak</text></g><path d=\"M180 258 L180 290\" fill=\"none\" stroke=\"var(--green)\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,290 177.0,283.7 183.0,283.7\" fill=\"var(--green)\"/><g data-tip=\"Mengisi kekurangan dopamin di jalur nigrostriatal.\"><rect x=\"96\" y=\"294\" width=\"168\" height=\"32\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"313.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dopamin</text></g></svg>", "tab": "Luar otak", "nada": "info", "butir": ["Penghambat di luar otak menjaga levodopa tetap utuh."]}, {"judul": "Di dalam otak", "svg": "<svg viewBox=\"0 0 360 300\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Jumlah saraf ini berkurang pada penyakit Parkinson.\"><rect x=\"90\" y=\"8\" width=\"180\" height=\"44\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"27.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Saraf dopamin</text><text x=\"180.0\" y=\"40.5\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">(substansia nigra)</text></g><path d=\"M180 56 L180 132\" fill=\"none\" stroke=\"var(--green)\" stroke-width=\"5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,132 177.0,125.7 183.0,125.7\" fill=\"var(--green)\"/><text x=\"192\" y=\"96.0\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"start\">dopamin</text><g data-tip=\"MAO-B memecah dopamin di otak. Selegilin dan rasagilin menghambatnya.\"><ellipse cx=\"78\" cy=\"96\" rx=\"52\" ry=\"19\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\"/><text x=\"78\" y=\"99.7\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">MAO-B</text><path d=\"M178 96 L134 96\" fill=\"none\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polygon points=\"134,96 140.3,93.0 140.3,99.0\" fill=\"var(--red)\"/></g><g data-tip=\"Agonis dopamin seperti pramipeksol dan ropinirol merangsang reseptor ini langsung, tanpa perlu diubah.\"><rect x=\"70\" y=\"136\" width=\"220\" height=\"56\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"161.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Reseptor dopamin</text><text x=\"180.0\" y=\"174.4\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">di striatum</text></g><g data-tip=\"Antipsikotik dan metoklopramid menyekat reseptor dopamin, sehingga menimbulkan parkinsonisme.\"><circle cx=\"310\" cy=\"164\" r=\"9\" fill=\"var(--red)\"/><path d=\"M306 160 L314 168 M314 160 L306 168\" fill=\"none\" stroke=\"var(--surface)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"314\" y=\"196.0\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">penyekat</text></g><g data-tip=\"Antimuskarinik seperti triheksifenidil menyeimbangkan kelebihan ini, terutama membantu tremor.\"><rect x=\"70\" y=\"236\" width=\"220\" height=\"50\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"258.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Asetilkolin relatif</text><text x=\"180.0\" y=\"271.4\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">berlebih</text></g></svg>", "tab": "Dalam otak", "nada": "good", "butir": ["Obat lain bekerja di sinaps dopamin."]}]}
```

## Levodopa: cara pakai dan masalahnya

Levodopa adalah obat motorik paling kuat, terutama untuk bradikinesia. Diminum **30-60 menit sebelum makan**, karena makanan memperlambat penyerapan dan asam amino dari protein bersaing masuk usus dan otak.

Setelah beberapa tahun muncul masalah:

```visual
{"jenis":"banding","judul":"Fluktuasi pada terapi jangka panjang","baris":["Yang dirasakan","Arah penanganan"],"panel":[{"judul":"Wearing-off","nilai":["Efek habis sebelum jadwal berikutnya","Atur jarak dosis atau tambah penghambat COMT, MAO-B, atau agonis dopamin"],"nada":"warn"},{"judul":"On-off","nilai":["Berubah mendadak tanpa hubungan dengan jam minum","Sulit; apomorfin sebagai penyelamat, stimulasi otak dalam"],"nada":"bad"},{"judul":"Diskinesia","nilai":["Gerakan berlebih yang tidak disengaja","Kurangi dosis levodopa per kali; amantadin"],"nada":"info"}]}
```

Interaksi dan kontraindikasi: jangan bersama **penghambat MAO nonselektif** (krisis hipertensi); piridoksin dosis besar melemahkan levodopa yang diberikan tanpa karbidopa; hindari pada **glaukoma sudut tertutup** dan psikosis; waspada pada riwayat melanoma. Obat tidak dihentikan mendadak, dan libur obat tidak dianjurkan.

## Obat Parkinson lain

```visual
{"jenis":"banding","judul":"Kelompok obat selain levodopa","baris":["Contoh","Ciri dan bahaya"],"panel":[{"judul":"Agonis dopamin","nilai":["Pramipeksol, ropinirol, rotigotin","Kantuk mendadak, halusinasi, edema, judi atau belanja kompulsif"],"nada":"warn"},{"judul":"Penghambat MAO-B","nilai":["Selegilin, rasagilin","Hindari petidin, tramadol, metadon, dekstrometorfan"],"nada":"info"},{"judul":"Penghambat COMT","nilai":["Entakapon, tolkapon","Urin jingga, diare; tolkapon merusak hati"],"nada":"info"},{"judul":"Antimuskarinik","nilai":["Triheksifenidil, biperiden","Membantu tremor dan kaku; buruk pada lansia"],"nada":"bad"}]}
```

Pada pasien muda, terapi sering dimulai dengan agonis dopamin atau penghambat MAO-B untuk menunda masalah levodopa. Pada lansia, langsung levodopa lebih aman daripada agonis. **Amantadin** membantu mengurangi diskinesia; efek khasnya bercak kulit seperti jala (livedo retikularis) dan edema.

**Parkinsonisme akibat obat** muncul pada pemakaian antipsikotik, metoklopramid, atau penguras monoamin. Langkah utamanya mengurangi atau mengganti obat penyebab; bila perlu diberi antimuskarinik. Levodopa tidak menolong selama penyekat dopamin masih dipakai. Untuk mual pada pasien Parkinson, domperidon lebih dipilih daripada metoklopramid.

## Sudut Dokter

Sebelum menulis resep obat saraf, tanyakan lima hal: diagnosis dan **tipenya**, fungsi **ginjal dan hati**, obat lain yang menekan susunan saraf atau berinteraksi, kemungkinan **hamil**, dan risiko penyalahgunaan.

```visual
{"jenis":"zona","judul":"Empat jebakan yang sering terjadi","zona":[{"t":"Napas","sub":"Opioid dan sedatif","nada":"bad","butir":["Gabungan menambah risiko henti napas","Sedasi biasanya mendahului depresi napas"]},{"t":"Tipe bangkitan","sub":"Salah obat","nada":"warn","butir":["Karbamazepin dapat memperberat absans"]},{"t":"Jantung","sub":"Triptan dan fenitoin","nada":"warn","butir":["Triptan dilarang pada penyakit koroner","Fenitoin IV hati-hati pada blok jantung"]},{"t":"Lansia","sub":"Antikolinergik","nada":"info","butir":["Bingung, retensi urin, konstipasi"]}]}
```

> [!tip] Tulis target sejak awal
> Untuk nyeri kronik, sepakati sasaran fungsi (misalnya bisa berjalan ke pasar), bukan hanya angka nyeri nol. Target yang jelas memudahkan memutuskan kapan obat diteruskan atau dikurangi.

## Sudut Apoteker

Di apotek dan bangsal, apoteker memegang tiga pintu: **keabsahan resep**, **keamanan dosis dan interaksi**, serta **pemahaman pasien**.

```visual
{"jenis":"alur","judul":"Lima langkah saat melayani resep opioid","langkah":[{"t":"Skrining keaslian dan kelengkapan","nada":"info"},{"t":"Hitung dosis total harian dan konversi","d":"Bandingkan dengan terapi sebelumnya","nada":"warn"},{"t":"Cari interaksi","d":"Sedatif, serotonergik, penghambat CYP","nada":"warn"},{"t":"Serahkan dengan informasi","d":"Catat identitas pengambil","nada":"good"},{"t":"Dokumentasi dan pemantauan","d":"Kartu stok, arsip resep, efek samping","nada":"info"}]}
```

Kalimat edukasi yang membantu: jelaskan **apa gunanya obat ini**, **bagaimana meminumnya**, **apa yang harus membuat pasien segera mencari pertolongan**, dan **mengapa tidak boleh berhenti mendadak**. Lalu minta pasien mengulanginya dengan kata sendiri.

## Ringkasan yang wajib nempel {highyield}

- Gas yang sukar larut dalam darah membuat induksi dan pulih cepat; MAC kecil berarti poten.
- Hipertermia maligna diobati dantrolen.
- Propofol menurunkan tensi, etomidat menekan adrenal, ketamin menaikkan tensi dan memberi analgesia.
- Anestetik lokal menyumbat kanal natrium; kurang mempan di jaringan asam; toksisitas ditangani dengan jalan napas, benzodiazepin, dan emulsi lipid.
- Opioid: siapkan pencahar, kenali kelebihan dosis dari pupil kecil dan napas lambat, nalokson bisa kambuh efeknya.
- Rotasi opioid: hitung setara lalu turunkan 25-50%.
- Narkotika: surat pesanan terpisah, lemari dua kunci, resep asli, tanpa iter, arsip 5 tahun.
- Triptan dilarang pada penyakit jantung koroner; waspada nyeri kepala akibat obat.
- Absans jangan diberi karbamazepin atau fenitoin; valproat dihindari bila mungkin hamil.
- Status epileptikus: benzodiazepin segera.
- Kejang demam: diazepam rektal; antipiretik tidak mencegah kekambuhan.
- Levodopa plus karbidopa; waspada wearing-off, diskinesia, dan interaksi penghambat MAO.

## Flashcard {kartu}

- [anestetik umum dan lokal] Jelaskan arti nilai MAC pada anestetik inhalasi. :: Kadar alveolus yang membuat 50% pasien tidak bergerak saat diiris; makin kecil makin poten.
- [anestetik umum dan lokal] Jelaskan mengapa gas yang sukar larut dalam darah bekerja cepat. :: Tekanan parsial di darah dan otak segera naik karena sedikit yang harus dilarutkan dulu.
- [anestetik umum dan lokal] Jelaskan apa obat khusus untuk hipertermia maligna. :: Dantrolen, disertai pendinginan dan koreksi elektrolit.
- [anestetik umum dan lokal] Anestetik intravena manakah yang memberi analgesia kuat dan bronkodilatasi? :: Ketamin, lewat hambatan reseptor NMDA.
- [anestetik umum dan lokal] Mengapa satu bolus obat induksi intravena berakhir begitu cepat? :: Karena redistribusi dari otak ke otot dan lemak.
- [anestetik umum dan lokal] Mengapa anestetik lokal kurang mempan di jaringan yang bernanah? :: Jaringan asam membuat obat lebih banyak bermuatan sehingga sulit menembus membran saraf.
- [anestetik umum dan lokal] Apa gejala awal khas toksisitas sistemik anestetik lokal? :: Baal di sekitar mulut dan lidah serta rasa logam.
- [anestetik umum dan lokal] Jelaskan berapa miligram per mL dalam larutan lidokain 2%. :: 20 mg per mL.
- [opioid dan nyeri kronik] Efek opioid apa yang hampir tidak mengalami toleransi? :: Konstipasi dan miosis.
- [opioid dan nyeri kronik] Apa tiga serangkai tanda kelebihan dosis opioid? :: Kesadaran turun, pupil sangat kecil, dan napas lambat.
- [opioid dan nyeri kronik] Mengapa pasien harus tetap dipantau setelah membaik dengan nalokson? :: Kerja nalokson singkat sehingga depresi napas bisa kambuh.
- [opioid dan nyeri kronik] Jelaskan mengapa kodein bisa berbahaya pada pemetabolisme CYP2D6 ultracepat. :: Kodein cepat menjadi morfin sehingga dapat timbul depresi napas.
- [opioid dan nyeri kronik] Metabolit petidin manakah yang dapat memicu kejang? :: Normeperidin, terutama bila ginjal terganggu.
- [opioid dan nyeri kronik] Berapa pengurangan dosis ekuianalgesik saat rotasi opioid? :: Sekitar 25 sampai 50 persen karena toleransi silang tidak sempurna.
- [opioid dan nyeri kronik] Jelaskan aturan kunci lemari penyimpanan narkotika. :: Dua kunci berbeda, dipegang apoteker penanggung jawab dan tenaga kefarmasian yang dikuasakan.
- [opioid dan nyeri kronik] Berapa lama resep narkotika sekurang-kurangnya disimpan? :: Lima tahun, terpisah dari resep lain.
- [opioid dan nyeri kronik] Apa obat lini pertama untuk neuralgia trigeminal? :: Karbamazepin atau okskarbazepin.
- [nyeri kepala dan migrain] Apa kontraindikasi utama pemakaian triptan? :: Penyakit jantung koroner atau angina, karena dapat menyempitkan pembuluh koroner.
- [nyeri kepala dan migrain] Obat apa yang menjadi profilaksis migrain lini pertama? :: Propranolol, bila tidak ada kontraindikasi seperti asma.
- [nyeri kepala dan migrain] Jelaskan apa yang dimaksud medication overuse headache. :: Nyeri kepala yang menetap atau memburuk akibat obat serangan dipakai terlalu sering.
- [nyeri kepala dan migrain] Bagaimana terapi akut utama nyeri kepala klaster? :: Oksigen 100 persen dan sumatriptan subkutan.
- [nyeri kepala dan migrain] Berapa lama serangan migrain tanpa aura bila tidak diobati? :: Antara 4 sampai 72 jam.
- [nyeri kepala dan migrain] Kapan nyeri kepala perlu pencitraan otak? :: Bila pertama atau terhebat, pola berubah, progresif, atau ada kelainan saraf.
- [nyeri kepala dan migrain] Apa obat pencegah pilihan pertama untuk nyeri kepala klaster? :: Verapamil.
- [epilepsi] Obat apa yang dapat memperberat bangkitan absans? :: Karbamazepin, fenitoin, okskarbazepin, dan gabapentinoid.
- [epilepsi] Mengapa dosis fenitoin dinaikkan sedikit demi sedikit? :: Metabolismenya jenuh sehingga kadar bisa melonjak tidak sebanding.
- [epilepsi] Obat antibangkitan manakah yang perlu dihindari pada perempuan yang dapat hamil? :: Asam valproat karena risiko cacat lahir dan gangguan perkembangan.
- [epilepsi] Apa terapi pertama untuk status epileptikus konvulsif? :: Benzodiazepin, yaitu diazepam intravena atau midazolam intramuskular.
- [epilepsi] Jelaskan hubungan valproat dengan lamotrigin. :: Valproat menghambat pembuangan lamotrigin sehingga dosis lamotrigin harus diturunkan.
- [epilepsi] Efek samping khas apa yang dimiliki fenitoin pada gusi dan rambut? :: Hiperplasia gusi dan hirsutisme.
- [epilepsi] Kapan epilepsi disebut resisten obat? :: Bila dua obat yang tepat dan ditoleransi gagal membuat bebas bangkitan.
- [kejang demam] Berapa rentang usia yang lazim untuk kejang demam? :: Enam bulan sampai lima tahun.
- [kejang demam] Jelaskan tiga ciri kejang demam kompleks. :: Lebih dari 15 menit, fokal, atau berulang dalam 24 jam.
- [kejang demam] Obat apa yang bisa diberikan orang tua di rumah saat anak kejang? :: Diazepam rektal.
- [kejang demam] Apakah antipiretik terbukti mencegah kejang demam berulang? :: Tidak; antipiretik hanya untuk kenyamanan anak.
- [kejang demam] Mengapa asam asetilsalisilat tidak dianjurkan pada anak demam? :: Karena risiko sindrom Reye.
- [kejang demam] Apa obat pilihan bila anak memerlukan terapi rumat? :: Asam valproat, dengan pemantauan fungsi hati.
- [kejang demam] Jelaskan lama pemberian obat rumat kejang demam. :: Sampai satu tahun bebas kejang, lalu diturunkan bertahap.
- [Parkinson] Mengapa levodopa dikombinasikan dengan karbidopa? :: Karbidopa menahan perubahan levodopa menjadi dopamin di luar otak.
- [Parkinson] Kapan levodopa sebaiknya diminum terhadap waktu makan? :: Tiga puluh sampai enam puluh menit sebelum makan.
- [Parkinson] Jelaskan fenomena akhir dosis atau wearing-off pada levodopa. :: Gejala kembali sebelum jadwal dosis berikutnya.
- [Parkinson] Efek samping perilaku apa yang khas pada agonis dopamin? :: Gangguan kendali impuls seperti judi dan belanja kompulsif.
- [Parkinson] Obat Parkinson manakah yang membuat urin berwarna jingga? :: Entakapon.
- [Parkinson] Mengapa metoklopramid dihindari pada pasien Parkinson? :: Ia menyekat reseptor dopamin sehingga memperburuk gejala gerak.
- [Parkinson] Apa gejala motorik yang wajib ada pada Parkinson? :: Bradikinesia.
