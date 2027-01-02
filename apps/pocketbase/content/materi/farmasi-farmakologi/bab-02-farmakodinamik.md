<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan reseptor, lima cara sinyal menyeberangi membran, dan mengapa efek bisa melemah walaupun obat diteruskan.
- Membaca kurva dosis-respons: EC50, efek maksimum, potensi, dan efikasi.
- Membedakan agonis penuh, parsial, terbalik, serta berbagai jenis antagonis dari bentuk kurvanya.
- Menghitung dan menafsirkan indeks terapi.
- Mengenali pasangan gen dan obat yang mengubah pilihan terapi.
- Menyebutkan tahap pengembangan obat dan kewajiban pelaporan efek samping di Indonesia.

## Peta bab

Bab 02 menjawab pertanyaan "berapa kadar obat yang sampai?". Bab ini menjawab pertanyaan berikutnya: **apa yang terjadi setelah sampai?** Itulah **farmakodinamik**, yaitu apa yang dilakukan obat terhadap tubuh.

Alurnya sederhana. Obat menempel pada sasaran. Sasaran mengirim sinyal. Sinyal menjadi efek. Besar efeknya mengikuti kadar, tetapi tidak selalu lurus, dan tidak sama pada setiap orang.

```visual
{"jenis":"alur","judul":"Dari obat sampai efek","langkah":[{"t":"Kadar di tempat kerja","d":"Hasil farmakokinetik"},{"t":"Menempel pada sasaran","d":"Reseptor, enzim, pengangkut, atau protein struktur","nada":"info"},{"t":"Sinyal diteruskan","d":"Kanal, enzim, protein G, atau gen"},{"t":"Efek","d":"Yang diharapkan maupun yang merugikan","nada":"good"},{"t":"Respons pasien","d":"Dipengaruhi gen, penyakit, umur, dan obat lain","nada":"warn"}]}
```

## Apa itu reseptor

**Reseptor** adalah bagian sel atau organisme yang berinteraksi dengan obat lalu memulai rangkaian peristiwa yang berujung pada efek. Konsep ini punya tiga akibat praktis:

1. Reseptor menentukan hubungan dosis dan efek. **Afinitas** menentukan kadar yang dibutuhkan, dan jumlah reseptor bisa membatasi efek maksimum.
2. Reseptor menentukan **selektivitas**. Bentuk, ukuran, dan muatan molekul obat menentukan ke mana ia mau menempel.
3. Reseptor menjadi perantara kerja agonis dan antagonis.

Sasaran obat tidak hanya reseptor hormon. Enzim, pengangkut, dan protein struktur juga bisa menjadi "reseptor" obat.

```visual
{"jenis":"hierarki","judul":"Empat golongan sasaran obat","akar":{"t":"Sasaran obat","d":"Biasanya protein","anak":[{"t":"Protein pengatur","d":"Reseptor hormon dan neurotransmiter"},{"t":"Enzim","d":"Statin pada HMG-CoA reduktase; metotreksat pada dihidrofolat reduktase"},{"t":"Pengangkut","d":"Digitalis pada Na/K-ATPase; antidepresan pada pengangkut serotonin"},{"t":"Protein struktur","d":"Kolkisin pada tubulin"}]}}
```

Tidak semua tempat menempel menghasilkan efek. Albumin mengikat banyak obat tanpa mengubah fungsi apa pun. Tempat seperti itu disebut **tempat ikatan inert**, penting untuk farmakokinetik tetapi bukan reseptor.

## Lima jalan sinyal menembus membran

Sebagian besar pesan dari luar sel tidak bisa masuk sendiri. Ada lima mekanisme yang dipahami baik. Ketuk tiap tab.

```visual
{"id": "reseptor", "jenis": "skema", "judul": "Lima cara pesan menembus membran", "panel": [{"judul": "Reseptor intrasel", "svg": "<svg viewBox=\"0 0 360 240\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><rect x=\"8\" y=\"92\" width=\"344\" height=\"40\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"14\" y=\"86.0\" font-size=\"9.5\" font-weight=\"500\" fill=\"var(--muted)\" text-anchor=\"start\">luar sel</text><text x=\"14\" y=\"146.0\" font-size=\"9.5\" font-weight=\"500\" fill=\"var(--muted)\" text-anchor=\"start\">dalam sel</text><g data-tip=\"Ligan larut lemak: menembus membran sendiri. Contoh kortikosteroid, hormon seks, vitamin D, hormon tiroid.\"><circle cx=\"180\" cy=\"40\" r=\"13\" fill=\"var(--blue)\"/><text x=\"180\" y=\"44.0\" font-size=\"9.5\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">L</text><path d=\"M180 56 L180 148\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><polygon points=\"180,148 177.0,141.7 183.0,141.7\" fill=\"var(--blue)\"/></g><g data-tip=\"Reseptor intrasel: sebelum ada ligan, reseptor glukokortikoid ditahan oleh protein hsp90. Ligan melepaskan hsp90.\"><rect x=\"112\" y=\"150\" width=\"136\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\"/><text x=\"180.0\" y=\"168.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Reseptor</text></g><path d=\"M180 182 L180 200\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,200 177.0,193.7 183.0,193.7\" fill=\"var(--blue)\"/><g data-tip=\"Inti sel: kompleks menempel pada DNA dan mengubah transkripsi gen. Itu sebabnya efek tertunda dan bertahan lama.\"><rect x=\"92\" y=\"202\" width=\"176\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">DNA: transkripsi gen</text></g></svg>", "tab": "Intrasel", "nada": "info", "butir": ["Lambat datang, lama bertahan."]}, {"judul": "Enzim transmembran", "svg": "<svg viewBox=\"0 0 360 240\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><rect x=\"8\" y=\"92\" width=\"344\" height=\"40\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"14\" y=\"86.0\" font-size=\"9.5\" font-weight=\"500\" fill=\"var(--muted)\" text-anchor=\"start\">luar sel</text><text x=\"14\" y=\"146.0\" font-size=\"9.5\" font-weight=\"500\" fill=\"var(--muted)\" text-anchor=\"start\">dalam sel</text><g data-tip=\"Ligan (misalnya insulin atau EGF) menempel di bagian luar. Dua reseptor berpasangan (dimerisasi).\"><circle cx=\"180\" cy=\"56\" r=\"13\" fill=\"var(--blue)\"/><text x=\"180\" y=\"60.0\" font-size=\"9.5\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">L</text></g><g data-tip=\"Reseptor: satu rantai melintasi membran. Bagian dalamnya punya aktivitas enzim, sering tirosin kinase.\"><path d=\"M150 70 L150 160\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M210 70 L210 160\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g data-tip=\"Fosfat menempel pada tirosin, lalu protein sasaran ikut difosforilasi.\"><circle cx=\"150\" cy=\"176\" r=\"13\" fill=\"var(--amber)\"/><text x=\"150\" y=\"180.0\" font-size=\"9.5\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">P</text><circle cx=\"210\" cy=\"176\" r=\"13\" fill=\"var(--amber)\"/><text x=\"210\" y=\"180.0\" font-size=\"9.5\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">P</text><path d=\"M180 190 L180 214\" fill=\"none\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,214 177.0,207.7 183.0,207.7\" fill=\"var(--amber)\"/></g><text x=\"180\" y=\"230.0\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">protein sasaran aktif</text></svg>", "tab": "Enzim", "nada": "good", "butir": ["Contoh obat: trastuzumab menghalangi dari luar; gefitinib menghambat kinase dari dalam."]}, {"judul": "Reseptor sitokin", "svg": "<svg viewBox=\"0 0 360 240\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><rect x=\"8\" y=\"92\" width=\"344\" height=\"40\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"14\" y=\"86.0\" font-size=\"9.5\" font-weight=\"500\" fill=\"var(--muted)\" text-anchor=\"start\">luar sel</text><text x=\"14\" y=\"146.0\" font-size=\"9.5\" font-weight=\"500\" fill=\"var(--muted)\" text-anchor=\"start\">dalam sel</text><g data-tip=\"Sitokin, hormon pertumbuhan, eritropoietin, atau interferon menempel; dua reseptor berpasangan.\"><circle cx=\"180\" cy=\"56\" r=\"13\" fill=\"var(--blue)\"/><text x=\"180\" y=\"60.0\" font-size=\"9.5\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">S</text><path d=\"M150 70 L150 150\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M210 70 L210 150\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"10\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g data-tip=\"JAK: kinase yang terpisah dari reseptor, menempel di sisi dalam dan saling mengaktifkan.\"><rect x=\"96\" y=\"140\" width=\"46\" height=\"28\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/><text x=\"119.0\" y=\"157.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">JAK</text><rect x=\"218\" y=\"140\" width=\"46\" height=\"28\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/><text x=\"241.0\" y=\"157.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">JAK</text></g><path d=\"M180 156 L180 182\" fill=\"none\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,182 177.0,175.7 183.0,175.7\" fill=\"var(--green)\"/><g data-tip=\"STAT: difosforilasi JAK, berpasangan, lalu pindah ke inti untuk mengatur gen.\"><rect x=\"130\" y=\"186\" width=\"100\" height=\"28\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\"/><text x=\"180.0\" y=\"203.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">STAT STAT</text></g><text x=\"180\" y=\"232.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--muted)\" text-anchor=\"middle\">menuju inti sel</text></svg>", "tab": "Sitokin", "nada": "warn", "butir": ["Enzimnya dipinjam: JAK, lalu STAT."]}, {"judul": "Kanal berpintu ligan", "svg": "<svg viewBox=\"0 0 360 240\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><rect x=\"8\" y=\"92\" width=\"344\" height=\"40\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"14\" y=\"86.0\" font-size=\"9.5\" font-weight=\"500\" fill=\"var(--muted)\" text-anchor=\"start\">luar sel</text><text x=\"14\" y=\"146.0\" font-size=\"9.5\" font-weight=\"500\" fill=\"var(--muted)\" text-anchor=\"start\">dalam sel</text><g data-tip=\"Neurotransmiter (asetilkolin, GABA, glutamat, serotonin) menempel pada bagian luar kanal.\"><circle cx=\"136\" cy=\"62\" r=\"13\" fill=\"var(--blue)\"/><text x=\"136\" y=\"66.0\" font-size=\"9.5\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">N</text></g><g data-tip=\"Kanal: beberapa subunit membentuk lubang di tengah. Reseptor nikotinik tersusun dari lima subunit.\"><rect x=\"132\" y=\"80\" width=\"34\" height=\"64\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\"/><rect x=\"194\" y=\"80\" width=\"34\" height=\"64\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\"/></g><g data-tip=\"Ion lewat dan mengubah potensial listrik membran dalam hitungan milidetik.\"><circle cx=\"180\" cy=\"46\" r=\"13\" fill=\"var(--amber)\"/><text x=\"180\" y=\"50.0\" font-size=\"9.5\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">ion</text><path d=\"M180 62 L180 178\" fill=\"none\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,178 177.0,171.7 183.0,171.7\" fill=\"var(--amber)\"/></g><text x=\"180\" y=\"200.0\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">natrium masuk: sel terangsang</text><text x=\"180\" y=\"218.0\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--muted)\" text-anchor=\"middle\">klorida masuk: sel teredam</text></svg>", "tab": "Kanal", "nada": "warn", "butir": ["Tercepat: cocok untuk sinyal saraf."]}, {"judul": "Terkait protein G", "svg": "<svg viewBox=\"0 0 360 240\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><rect x=\"8\" y=\"92\" width=\"344\" height=\"40\" rx=\"6\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"14\" y=\"86.0\" font-size=\"9.5\" font-weight=\"500\" fill=\"var(--muted)\" text-anchor=\"start\">luar sel</text><text x=\"14\" y=\"146.0\" font-size=\"9.5\" font-weight=\"500\" fill=\"var(--muted)\" text-anchor=\"start\">dalam sel</text><g data-tip=\"Agonis (adrenalin, asetilkolin, opioid, banyak hormon peptida) menempel dari luar.\"><circle cx=\"138\" cy=\"50\" r=\"13\" fill=\"var(--blue)\"/><text x=\"138\" y=\"54.0\" font-size=\"9.5\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">A</text></g><g data-tip=\"Reseptor melintasi membran tujuh kali. Ikatan agonis mengubah bentuk sisi dalamnya.\"><path d=\"M40 66 L60 66 L60 148 L86 148 L86 76 L112 76 L112 148 L138 148 L138 76 L164 76 L164 148 L190 148 L190 76 L216 76 L216 158\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g><g data-tip=\"Protein G: mengambil GTP menggantikan GDP, lalu mendatangi efektor.\"><circle cx=\"216\" cy=\"176\" r=\"13\" fill=\"var(--amber)\"/><text x=\"216\" y=\"180.0\" font-size=\"9.5\" font-weight=\"700\" fill=\"#fff\" text-anchor=\"middle\">G</text><path d=\"M232 176 L268 176\" fill=\"none\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"268,176 261.7,179.0 261.7,173.0\" fill=\"var(--amber)\"/></g><g data-tip=\"Efektor: enzim atau kanal yang mengubah kadar pembawa pesan kedua.\"><rect x=\"270\" y=\"150\" width=\"80\" height=\"52\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\"/><text x=\"310.0\" y=\"179.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Efektor</text></g><text x=\"180\" y=\"230.0\" font-size=\"10.5\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pembawa pesan kedua: cAMP, IP3, DAG, Ca</text></svg>", "tab": "Protein G", "nada": "bad", "butir": ["Keluarga reseptor terbesar."]}]}
```

Kecepatannya berbeda jauh. Kanal ion bekerja dalam **milidetik**. Reseptor di dalam sel yang mengatur gen butuh **30 menit sampai beberapa jam** karena protein baru harus dibuat, tetapi efeknya bertahan berjam-jam hingga berhari-hari setelah obat hilang.

```visual
{"jenis":"banding","judul":"Lima keluarga reseptor","baris":["Kecepatan kira-kira","Contoh sinyal","Contoh obat"],"panel":[{"judul":"Reseptor intrasel","nilai":["30 menit sampai jam","Steroid, hormon tiroid, vitamin D","Glukokortikoid"],"nada":"info"},{"judul":"Enzim transmembran","nilai":["Menit sampai jam","Insulin, EGF, PDGF","Trastuzumab, gefitinib"],"nada":"good"},{"judul":"Kanal berpintu ligan","nilai":["Milidetik","Asetilkolin nikotinik, GABA","Benzodiazepin"],"nada":"warn"},{"judul":"Terkait protein G","nilai":["Detik","Adrenalin, asetilkolin muskarinik, opioid","Penyekat beta, morfin"],"nada":"bad"}]}
```

Jalur kelima, **reseptor sitokin**, mirip enzim transmembran tetapi enzimnya terpisah: keluarga **JAK** yang menempel pada reseptor, lalu memfosforilasi **STAT** yang berjalan ke inti sel. Dipakai oleh hormon pertumbuhan, eritropoietin, dan interferon.

> [!klinis] Jangan menunggu efek steroid dalam hitungan menit
> Pada serangan asma berat, glukokortikoid tetap diberikan, tetapi gejalanya tidak hilang dalam beberapa menit. Yang membuka saluran napas segera adalah bronkodilator.

Selain kanal yang dibuka ligan, ada kanal yang dibuka oleh **perubahan tegangan** membran. Obat bisa bekerja padanya tanpa meniru neurotransmiter apa pun: **verapamil** menghambat kanal kalsium berpintu tegangan di jantung dan pembuluh. Obat juga bisa memperbaiki kanal yang rusak sejak lahir. Pada fibrosis kistik, **ivakaftor** dan **lumakaftor** bekerja pada kanal klorida CFTR.

Satu molekul tubuh tidak harus memakai satu jalur saja. Asetilkolin membuka kanal pada reseptor **nikotinik** dan memberi respons sangat cepat, tetapi pada reseptor **muskarinik** ia memakai protein G. Itu sebabnya nama ligan saja tidak cukup untuk menebak efek. Yang menentukan adalah **reseptor di jaringan itu** beserta rangkaian di belakangnya.

## Protein G dan pembawa pesan kedua

Keluarga terbesar adalah **reseptor terkait protein G**, yang rantainya melintasi membran **tujuh kali**. Saat agonis menempel, protein G melepas GDP dan mengikat GTP. Ia tetap aktif sampai GTP dipecah sendiri.

```visual
{"id": "gprotein", "jenis": "skema", "judul": "Siklus hidup-mati protein G", "panel": [{"judul": "Istirahat", "svg": "<svg viewBox=\"0 0 360 230\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Istirahat: protein G memegang GDP dan tidak berbuat apa-apa.\"><rect x=\"16\" y=\"20\" width=\"130\" height=\"48\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\"/><text x=\"81.0\" y=\"41.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">G + GDP</text><text x=\"81.0\" y=\"54.5\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">(istirahat)</text></g><g data-tip=\"Aktif: reseptor berisi agonis membuat GDP lepas dan GTP masuk.\"><rect x=\"214\" y=\"20\" width=\"130\" height=\"48\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"279.0\" y=\"41.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">G + GTP</text><text x=\"279.0\" y=\"54.5\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">(aktif)</text></g><g data-tip=\"Efektor: enzim atau kanal diatur selama GTP belum dipecah.\"><rect x=\"214\" y=\"160\" width=\"130\" height=\"48\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"279.0\" y=\"181.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Efektor</text><text x=\"279.0\" y=\"194.4\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bekerja</text></g><g data-tip=\"Mati: GTP dipecah menjadi GDP dan fosfat, sinyal berhenti.\"><rect x=\"16\" y=\"160\" width=\"130\" height=\"48\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"81.0\" y=\"181.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">GTP dipecah</text><text x=\"81.0\" y=\"194.4\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">jadi GDP</text></g><path d=\"M148 44 L212 44\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"212,44 205.7,47.0 205.7,41.0\" fill=\"var(--muted)\"/><text x=\"180\" y=\"36.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">agonis</text><path d=\"M279 70 L279 158\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"279,158 276.0,151.7 282.0,151.7\" fill=\"var(--muted)\"/><path d=\"M212 184 L148 184\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"148,184 154.3,181.0 154.3,187.0\" fill=\"var(--muted)\"/><path d=\"M81 158 L81 70\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"81,70 84.0,76.3 78.0,76.3\" fill=\"var(--blue)\"/><text x=\"180\" y=\"105.4\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--muted)\" text-anchor=\"middle\">satu protein G aktif</text><text x=\"180\" y=\"118.0\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--muted)\" text-anchor=\"middle\">bisa bertahan jauh lebih</text><text x=\"180\" y=\"130.6\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--muted)\" text-anchor=\"middle\">lama daripada ikatan obat</text></svg>", "tab": "Diam", "nada": "info", "butir": ["Protein G memegang GDP."]}, {"judul": "Aktif", "svg": "<svg viewBox=\"0 0 360 230\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Istirahat: protein G memegang GDP dan tidak berbuat apa-apa.\"><rect x=\"16\" y=\"20\" width=\"130\" height=\"48\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"81.0\" y=\"41.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">G + GDP</text><text x=\"81.0\" y=\"54.5\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">(istirahat)</text></g><g data-tip=\"Aktif: reseptor berisi agonis membuat GDP lepas dan GTP masuk.\"><rect x=\"214\" y=\"20\" width=\"130\" height=\"48\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/><text x=\"279.0\" y=\"41.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">G + GTP</text><text x=\"279.0\" y=\"54.5\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">(aktif)</text></g><g data-tip=\"Efektor: enzim atau kanal diatur selama GTP belum dipecah.\"><rect x=\"214\" y=\"160\" width=\"130\" height=\"48\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\"/><text x=\"279.0\" y=\"181.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Efektor</text><text x=\"279.0\" y=\"194.4\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bekerja</text></g><g data-tip=\"Mati: GTP dipecah menjadi GDP dan fosfat, sinyal berhenti.\"><rect x=\"16\" y=\"160\" width=\"130\" height=\"48\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"81.0\" y=\"181.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">GTP dipecah</text><text x=\"81.0\" y=\"194.4\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">jadi GDP</text></g><path d=\"M148 44 L212 44\" fill=\"none\" stroke=\"var(--amber)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"212,44 205.7,47.0 205.7,41.0\" fill=\"var(--amber)\"/><text x=\"180\" y=\"36.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">agonis</text><path d=\"M279 70 L279 158\" fill=\"none\" stroke=\"var(--green)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"279,158 276.0,151.7 282.0,151.7\" fill=\"var(--green)\"/><path d=\"M212 184 L148 184\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"148,184 154.3,181.0 154.3,187.0\" fill=\"var(--muted)\"/><path d=\"M81 158 L81 70\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"81,70 84.0,76.3 78.0,76.3\" fill=\"var(--muted)\"/><text x=\"180\" y=\"105.4\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--muted)\" text-anchor=\"middle\">satu protein G aktif</text><text x=\"180\" y=\"118.0\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--muted)\" text-anchor=\"middle\">bisa bertahan jauh lebih</text><text x=\"180\" y=\"130.6\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--muted)\" text-anchor=\"middle\">lama daripada ikatan obat</text></svg>", "tab": "Aktif", "nada": "warn", "butir": ["Agonis mendorong pertukaran GDP dengan GTP."]}, {"judul": "Selesai", "svg": "<svg viewBox=\"0 0 360 230\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Istirahat: protein G memegang GDP dan tidak berbuat apa-apa.\"><rect x=\"16\" y=\"20\" width=\"130\" height=\"48\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"81.0\" y=\"41.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">G + GDP</text><text x=\"81.0\" y=\"54.5\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">(istirahat)</text></g><g data-tip=\"Aktif: reseptor berisi agonis membuat GDP lepas dan GTP masuk.\"><rect x=\"214\" y=\"20\" width=\"130\" height=\"48\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"279.0\" y=\"41.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">G + GTP</text><text x=\"279.0\" y=\"54.5\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">(aktif)</text></g><g data-tip=\"Efektor: enzim atau kanal diatur selama GTP belum dipecah.\"><rect x=\"214\" y=\"160\" width=\"130\" height=\"48\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"279.0\" y=\"181.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Efektor</text><text x=\"279.0\" y=\"194.4\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bekerja</text></g><g data-tip=\"Mati: GTP dipecah menjadi GDP dan fosfat, sinyal berhenti.\"><rect x=\"16\" y=\"160\" width=\"130\" height=\"48\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\"/><text x=\"81.0\" y=\"181.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">GTP dipecah</text><text x=\"81.0\" y=\"194.4\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">jadi GDP</text></g><path d=\"M148 44 L212 44\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"212,44 205.7,47.0 205.7,41.0\" fill=\"var(--muted)\"/><text x=\"180\" y=\"36.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">agonis</text><path d=\"M279 70 L279 158\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"279,158 276.0,151.7 282.0,151.7\" fill=\"var(--muted)\"/><path d=\"M212 184 L148 184\" fill=\"none\" stroke=\"var(--red)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"148,184 154.3,181.0 154.3,187.0\" fill=\"var(--red)\"/><path d=\"M81 158 L81 70\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"81,70 84.0,76.3 78.0,76.3\" fill=\"var(--blue)\"/><text x=\"180\" y=\"105.4\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--muted)\" text-anchor=\"middle\">satu protein G aktif</text><text x=\"180\" y=\"118.0\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--muted)\" text-anchor=\"middle\">bisa bertahan jauh lebih</text><text x=\"180\" y=\"130.6\" font-size=\"10.5\" font-weight=\"500\" fill=\"var(--muted)\" text-anchor=\"middle\">lama daripada ikatan obat</text></svg>", "tab": "Mati", "nada": "bad", "butir": ["GTP dipecah, sistem kembali diam."]}]}
```

Karena protein G bisa tetap aktif jauh lebih lama daripada ikatan obat pada reseptor, sinyalnya **diperkuat** berkali-kali.

```visual
{"jenis":"banding","judul":"Tiga protein G yang sering diuji","baris":["Kerja utama","Pembawa pesan","Contoh reseptor"],"panel":[{"judul":"Gs","nilai":["Mengaktifkan adenilil siklase","cAMP naik","Beta adrenergik, glukagon"],"nada":"good"},{"judul":"Gi","nilai":["Menghambat adenilil siklase; membuka kanal kalium jantung","cAMP turun","Alfa-2, muskarinik jantung, opioid"],"nada":"warn"},{"judul":"Gq","nilai":["Mengaktifkan fosfolipase C","IP3, DAG, kalsium","Alfa-1, muskarinik tertentu, 5-HT2"],"nada":"info"}]}
```

Pembawa pesan kedua yang perlu dikenal:

- **cAMP** mengaktifkan protein kinase A. Ia dipecah oleh **fosfodiesterase**. Milrinon menghambat fosfodiesterase tipe 3 di jantung; kafein dan teofilin juga menghambat pemecahannya.
- **IP3** melepas kalsium dari gudang di dalam sel, sedangkan **DAG** mengaktifkan protein kinase C.
- **cGMP** melemaskan otot polos pembuluh. Pembuatannya dirangsang oleh peptida natriuretik atrium dan oleh nitrit oksida (nitrogliserin). Sildenafil menghambat pemecahannya.

```visual
{"jenis":"pasangan","judul":"Jodohkan obat dengan jalurnya","pasangan":[{"a":"Nitrogliserin","b":"Menghasilkan nitrit oksida, cGMP naik"},{"a":"Sildenafil","b":"Menghambat pemecahan cGMP"},{"a":"Milrinon","b":"Menghambat fosfodiesterase tipe 3, cAMP bertahan"},{"a":"Metotreksat","b":"Menghambat dihidrofolat reduktase"},{"a":"Verapamil","b":"Menghambat kanal kalsium berpintu tegangan"}]}
```

Obat yang menempel pada reseptor yang sama juga tidak selalu berbuat sama di semua jaringan. **Tamoksifen** berlaku sebagai antagonis di payudara, tetapi sebagai agonis di tulang dan rahim. Manfaat dan risikonya lahir dari sifat yang sama.

```visual
{"jenis":"banding","judul":"Satu obat, hasil berbeda menurut jaringan: tamoksifen","baris":["Perannya","Akibat praktis"],"panel":[{"judul":"Payudara","nilai":["Antagonis","Menahan rangsang estrogen pada tumor yang peka"],"nada":"good"},{"judul":"Tulang","nilai":["Agonis","Cenderung melindungi kepadatan tulang"],"nada":"info"},{"judul":"Rahim","nilai":["Agonis","Endometrium ikut terangsang sehingga perlu diwaspadai"],"nada":"warn"}]}
```

## Saat reseptor lelah atau bertambah

Respons terhadap agonis bisa melemah dalam hitungan detik sampai menit walaupun obat masih ada. Ini **desensitisasi**. Salah satu mekanismenya: enzim **GRK** memfosforilasi reseptor, lalu **beta-arestin** menempel dan memutus hubungan dengan protein G.

```visual
{"id": "desens", "jenis": "skema", "judul": "Bagaimana reseptor lelah", "panel": [{"judul": "Aktif", "svg": "<svg viewBox=\"0 0 360 236\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Aktif: agonis pada reseptor, protein G bekerja.\"><rect x=\"20\" y=\"16\" width=\"120\" height=\"44\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\"/><text x=\"80.0\" y=\"41.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">1. Reseptor aktif</text></g><g data-tip=\"GRK memfosforilasi ekor reseptor; beta-arestin menempel sehingga protein G tidak bisa lagi dirangsang.\"><rect x=\"220\" y=\"16\" width=\"120\" height=\"44\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"280.0\" y=\"41.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">2. GRK + arestin</text></g><g data-tip=\"Reseptor ditarik ke dalam sel. Di sana fosfat bisa dilepas.\"><rect x=\"220\" y=\"104\" width=\"120\" height=\"44\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"280.0\" y=\"123.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">3. Ditarik ke</text><text x=\"280.0\" y=\"136.4\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">dalam (endosom)</text></g><g data-tip=\"Daur ulang: fosfatase membersihkan reseptor lalu ia kembali ke membran. Terjadi pada paparan singkat.\"><rect x=\"20\" y=\"104\" width=\"120\" height=\"44\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"80.0\" y=\"123.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">4a. Kembali ke</text><text x=\"80.0\" y=\"136.4\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">membran</text></g><g data-tip=\"Down-regulation: pada paparan lama atau berulang, reseptor masuk lisosom dan dirusak.\"><rect x=\"220\" y=\"188\" width=\"120\" height=\"40\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"280.0\" y=\"211.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">4b. Lisosom</text></g><path d=\"M142 38 L218 38\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"218,38 211.7,41.0 211.7,35.0\" fill=\"var(--muted)\"/><path d=\"M280 62 L280 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"280,102 277.0,95.7 283.0,95.7\" fill=\"var(--muted)\"/><path d=\"M218 126 L142 126\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"142,126 148.3,123.0 148.3,129.0\" fill=\"var(--muted)\"/><path d=\"M80 102 L80 62\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"80,62 83.0,68.3 77.0,68.3\" fill=\"var(--muted)\"/><path d=\"M280 150 L280 186\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"280,186 277.0,179.7 283.0,179.7\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "good", "butir": ["Sinyal penuh."]}, {"judul": "Diputus", "svg": "<svg viewBox=\"0 0 360 236\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Aktif: agonis pada reseptor, protein G bekerja.\"><rect x=\"20\" y=\"16\" width=\"120\" height=\"44\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"80.0\" y=\"41.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">1. Reseptor aktif</text></g><g data-tip=\"GRK memfosforilasi ekor reseptor; beta-arestin menempel sehingga protein G tidak bisa lagi dirangsang.\"><rect x=\"220\" y=\"16\" width=\"120\" height=\"44\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\"/><text x=\"280.0\" y=\"41.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">2. GRK + arestin</text></g><g data-tip=\"Reseptor ditarik ke dalam sel. Di sana fosfat bisa dilepas.\"><rect x=\"220\" y=\"104\" width=\"120\" height=\"44\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"280.0\" y=\"123.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">3. Ditarik ke</text><text x=\"280.0\" y=\"136.4\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">dalam (endosom)</text></g><g data-tip=\"Daur ulang: fosfatase membersihkan reseptor lalu ia kembali ke membran. Terjadi pada paparan singkat.\"><rect x=\"20\" y=\"104\" width=\"120\" height=\"44\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"80.0\" y=\"123.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">4a. Kembali ke</text><text x=\"80.0\" y=\"136.4\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">membran</text></g><g data-tip=\"Down-regulation: pada paparan lama atau berulang, reseptor masuk lisosom dan dirusak.\"><rect x=\"220\" y=\"188\" width=\"120\" height=\"40\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"280.0\" y=\"211.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">4b. Lisosom</text></g><path d=\"M142 38 L218 38\" fill=\"none\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"218,38 211.7,41.0 211.7,35.0\" fill=\"var(--amber)\"/><path d=\"M280 62 L280 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"280,102 277.0,95.7 283.0,95.7\" fill=\"var(--muted)\"/><path d=\"M218 126 L142 126\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"142,126 148.3,123.0 148.3,129.0\" fill=\"var(--muted)\"/><path d=\"M80 102 L80 62\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"80,62 83.0,68.3 77.0,68.3\" fill=\"var(--muted)\"/><path d=\"M280 150 L280 186\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"280,186 277.0,179.7 283.0,179.7\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Desensitisasi terjadi dalam menit."]}, {"judul": "Ditarik", "svg": "<svg viewBox=\"0 0 360 236\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Aktif: agonis pada reseptor, protein G bekerja.\"><rect x=\"20\" y=\"16\" width=\"120\" height=\"44\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"80.0\" y=\"41.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">1. Reseptor aktif</text></g><g data-tip=\"GRK memfosforilasi ekor reseptor; beta-arestin menempel sehingga protein G tidak bisa lagi dirangsang.\"><rect x=\"220\" y=\"16\" width=\"120\" height=\"44\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"280.0\" y=\"41.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">2. GRK + arestin</text></g><g data-tip=\"Reseptor ditarik ke dalam sel. Di sana fosfat bisa dilepas.\"><rect x=\"220\" y=\"104\" width=\"120\" height=\"44\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\"/><text x=\"280.0\" y=\"123.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">3. Ditarik ke</text><text x=\"280.0\" y=\"136.4\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">dalam (endosom)</text></g><g data-tip=\"Daur ulang: fosfatase membersihkan reseptor lalu ia kembali ke membran. Terjadi pada paparan singkat.\"><rect x=\"20\" y=\"104\" width=\"120\" height=\"44\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"80.0\" y=\"123.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">4a. Kembali ke</text><text x=\"80.0\" y=\"136.4\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">membran</text></g><g data-tip=\"Down-regulation: pada paparan lama atau berulang, reseptor masuk lisosom dan dirusak.\"><rect x=\"220\" y=\"188\" width=\"120\" height=\"40\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"280.0\" y=\"211.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">4b. Lisosom</text></g><path d=\"M142 38 L218 38\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"218,38 211.7,41.0 211.7,35.0\" fill=\"var(--muted)\"/><path d=\"M280 62 L280 102\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"280,102 277.0,95.7 283.0,95.7\" fill=\"var(--blue)\"/><path d=\"M218 126 L142 126\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"142,126 148.3,123.0 148.3,129.0\" fill=\"var(--muted)\"/><path d=\"M80 102 L80 62\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"80,62 83.0,68.3 77.0,68.3\" fill=\"var(--muted)\"/><path d=\"M280 150 L280 186\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"280,186 277.0,179.7 283.0,179.7\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "info", "butir": ["Reseptor hilang sementara dari permukaan."]}, {"judul": "Didaur ulang", "svg": "<svg viewBox=\"0 0 360 236\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Aktif: agonis pada reseptor, protein G bekerja.\"><rect x=\"20\" y=\"16\" width=\"120\" height=\"44\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"80.0\" y=\"41.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">1. Reseptor aktif</text></g><g data-tip=\"GRK memfosforilasi ekor reseptor; beta-arestin menempel sehingga protein G tidak bisa lagi dirangsang.\"><rect x=\"220\" y=\"16\" width=\"120\" height=\"44\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"280.0\" y=\"41.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">2. GRK + arestin</text></g><g data-tip=\"Reseptor ditarik ke dalam sel. Di sana fosfat bisa dilepas.\"><rect x=\"220\" y=\"104\" width=\"120\" height=\"44\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"280.0\" y=\"123.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">3. Ditarik ke</text><text x=\"280.0\" y=\"136.4\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">dalam (endosom)</text></g><g data-tip=\"Daur ulang: fosfatase membersihkan reseptor lalu ia kembali ke membran. Terjadi pada paparan singkat.\"><rect x=\"20\" y=\"104\" width=\"120\" height=\"44\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\"/><text x=\"80.0\" y=\"123.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">4a. Kembali ke</text><text x=\"80.0\" y=\"136.4\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">membran</text></g><g data-tip=\"Down-regulation: pada paparan lama atau berulang, reseptor masuk lisosom dan dirusak.\"><rect x=\"220\" y=\"188\" width=\"120\" height=\"40\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"280.0\" y=\"211.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">4b. Lisosom</text></g><path d=\"M142 38 L218 38\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"218,38 211.7,41.0 211.7,35.0\" fill=\"var(--muted)\"/><path d=\"M280 62 L280 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"280,102 277.0,95.7 283.0,95.7\" fill=\"var(--muted)\"/><path d=\"M218 126 L142 126\" fill=\"none\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"142,126 148.3,123.0 148.3,129.0\" fill=\"var(--green)\"/><path d=\"M80 102 L80 62\" fill=\"none\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"80,62 83.0,68.3 77.0,68.3\" fill=\"var(--green)\"/><path d=\"M280 150 L280 186\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"280,186 277.0,179.7 283.0,179.7\" fill=\"var(--muted)\"/></svg>", "tab": "4a", "nada": "good", "butir": ["Kepekaan pulih."]}, {"judul": "Dirusak", "svg": "<svg viewBox=\"0 0 360 236\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Aktif: agonis pada reseptor, protein G bekerja.\"><rect x=\"20\" y=\"16\" width=\"120\" height=\"44\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"80.0\" y=\"41.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">1. Reseptor aktif</text></g><g data-tip=\"GRK memfosforilasi ekor reseptor; beta-arestin menempel sehingga protein G tidak bisa lagi dirangsang.\"><rect x=\"220\" y=\"16\" width=\"120\" height=\"44\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"280.0\" y=\"41.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">2. GRK + arestin</text></g><g data-tip=\"Reseptor ditarik ke dalam sel. Di sana fosfat bisa dilepas.\"><rect x=\"220\" y=\"104\" width=\"120\" height=\"44\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"280.0\" y=\"123.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">3. Ditarik ke</text><text x=\"280.0\" y=\"136.4\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">dalam (endosom)</text></g><g data-tip=\"Daur ulang: fosfatase membersihkan reseptor lalu ia kembali ke membran. Terjadi pada paparan singkat.\"><rect x=\"20\" y=\"104\" width=\"120\" height=\"44\" rx=\"10\" fill=\"var(--surface2)\" stroke=\"var(--line)\" stroke-width=\"2\"/><text x=\"80.0\" y=\"123.2\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">4a. Kembali ke</text><text x=\"80.0\" y=\"136.4\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">membran</text></g><g data-tip=\"Down-regulation: pada paparan lama atau berulang, reseptor masuk lisosom dan dirusak.\"><rect x=\"220\" y=\"188\" width=\"120\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\"/><text x=\"280.0\" y=\"211.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">4b. Lisosom</text></g><path d=\"M142 38 L218 38\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"218,38 211.7,41.0 211.7,35.0\" fill=\"var(--muted)\"/><path d=\"M280 62 L280 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"280,102 277.0,95.7 283.0,95.7\" fill=\"var(--muted)\"/><path d=\"M218 126 L142 126\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"142,126 148.3,123.0 148.3,129.0\" fill=\"var(--muted)\"/><path d=\"M80 102 L80 62\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"80,62 83.0,68.3 77.0,68.3\" fill=\"var(--muted)\"/><path d=\"M280 150 L280 186\" fill=\"none\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"280,186 277.0,179.7 283.0,179.7\" fill=\"var(--red)\"/></svg>", "tab": "4b", "nada": "bad", "butir": ["Jumlah reseptor turun; pulih butuh pembuatan baru."]}]}
```

Bila paparannya lama, reseptor dibawa ke lisosom dan dirusak. Jumlahnya berkurang: **down-regulation**. Sebaliknya, antagonis yang dipakai lama bisa membuat reseptor **bertambah**.

```visual
{"jenis":"kurva","judul":"Respons saat agonis diberikan terus","kualitatif":true,"x":{"min":0,"max":20,"label":"Waktu"},"y":{"min":0,"max":100,"label":"Respons sel"},"seri":[{"nama":"Paparan pertama","nada":"info","titik":[[0,0],[1,95],[2,80],[4,48],[6,30],[8,22]]},{"nama":"Diberi lagi setelah jeda singkat","nada":"good","titik":[[12,0],[13,85],[14,72],[16,44],[18,28],[20,21]]}]}
```

> [!warning] Jangan hentikan mendadak
> Menghentikan klonidin secara tiba-tiba dapat menimbulkan krisis hipertensi, dan menghentikan penyekat beta secara mendadak dapat memicu respons berlebihan. Jumlah reseptor sudah menyesuaikan diri dengan adanya obat.

Kehilangan respons yang cepat setelah pemberian disebut **takifilaksis**. Yang berkembang perlahan disebut **toleransi**.

## Kurva dosis-respons bertingkat

Pada dosis kecil, efek naik sebanding dengan dosis. Makin tinggi dosisnya, tambahan efeknya makin kecil, sampai mentok. Bentuknya **hiperbola**:

E = Emax × C ÷ (C + EC50).

**Emax** adalah efek maksimum, **EC50** kadar yang menghasilkan separuh Emax. Bila sumbu kadar dibuat logaritmik, kurvanya menjadi **sigmoid** dengan bagian tengah yang lurus, sehingga lebih mudah dibandingkan.

```visual
{"jenis":"kalkulator","judul":"Efek menurut model Emax","input":[{"k":"em","l":"Efek maksimum","v":100,"u":"%"},{"k":"ec","l":"EC50","v":10,"u":"mg/L"},{"k":"c","l":"Kadar obat","v":30,"u":"mg/L"}],"hasil":{"l":"Efek","f":"em*c/(c+ec)","u":"%","catatan":"Gandakan kadar berkali-kali: efek mendekati Emax tetapi tidak melampauinya."},"contoh":[{"nama":"Kadar sama dengan EC50","nilai":{"em":100,"ec":10,"c":10}},{"nama":"Sembilan kali EC50","nilai":{"em":100,"ec":10,"c":90}}]}
```

Sebagian kurva sangat **curam**. Selisih dosis yang kecil membawa dari efek ringan ke efek berbahaya, misalnya sedatif yang berujung koma.

## Pendudukan reseptor dan reseptor cadangan

Ikatan obat pada reseptor punya kurva serupa. **Kd** adalah kadar bebas saat separuh reseptor terisi. **Kd kecil berarti afinitas tinggi.**

Bagian reseptor terisi = C ÷ (C + Kd).

```visual
{"jenis":"kalkulator","judul":"Berapa persen reseptor terisi","input":[{"k":"c","l":"Kadar obat bebas","v":2,"u":"nmol/L"},{"k":"kd","l":"Kd","v":2,"u":"nmol/L"}],"hasil":{"l":"Reseptor terisi","f":"c/(c+kd)*100","u":"%","catatan":"Kadar 9 kali Kd mengisi 90% reseptor."},"contoh":[{"nama":"Sama dengan Kd","nilai":{"c":2,"kd":2}},{"nama":"Sembilan kali Kd","nilai":{"c":18,"kd":2}}]}
```

EC50 tidak harus sama dengan Kd. Sering efek maksimum sudah tercapai saat hanya sebagian kecil reseptor terisi. Sisanya disebut **reseptor cadangan**. Pada otot jantung, efek inotropik maksimum masih bisa dicapai walaupun 90% reseptor beta sudah diduduki antagonis yang hampir tak terlepas.

Gambarkan begini: empat reseptor dan empat efektor. Separuh efek butuh separuh reseptor. Sekarang jadikan 40 reseptor dengan efektor tetap empat. Separuh efek cukup dengan dua reseptor terisi, yaitu 5%. **Menambah reseptor membuat jaringan lebih peka.**

```visual
{"jenis":"kurva","judul":"Reseptor cadangan menggeser kurva efek ke kiri","kualitatif":true,"x":{"min":0,"max":100,"label":"Kadar agonis"},"y":{"min":0,"max":100,"label":"Persen"},"seri":[{"nama":"Reseptor terisi","nada":"warn","titik":[[0,0],[5,11],[10,20],[20,33],[40,50],[60,60],[80,67],[100,71]]},{"nama":"Efek yang muncul","nada":"good","titik":[[0,0],[5,50],[10,66],[20,80],[40,89],[60,92],[80,94],[100,95]]}]}
```

## Potensi dan efikasi

Dua istilah ini paling sering tertukar.

- **Potensi**: berapa banyak obat yang dibutuhkan untuk mencapai 50% efek maksimumnya sendiri (EC50 atau ED50). Terlihat dari posisi kurva **kiri-kanan**.
- **Efikasi maksimum**: seberapa tinggi efek yang bisa dicapai. Terlihat dari **tinggi** kurva.

Obat yang kurang poten tetapi efikasinya lebih tinggi bisa memberi efek yang tidak pernah dicapai obat lain dengan dosis berapa pun. Diuretik yang bekerja di satu bagian nefron bisa membuang cairan jauh lebih banyak daripada yang bekerja di bagian lain.

Geser angka di bawah dan lihat mana yang berubah. Garis biru obat A, garis hijau obat B.

```visual
{"jenis":"simulasi","model":"dosisrespons","judul":"Potensi dan efikasi: obat A melawan obat B","nilai":{"ec":0.3,"em":60,"ecb":1.3,"ant":0,"nk":0}}
```

```visual
{"jenis":"banding","judul":"Potensi atau efikasi?","baris":["Sumbu pada kurva","Ukuran","Kapan menentukan pilihan"],"panel":[{"judul":"Potensi","nilai":["Mendatar","EC50 atau ED50","Menentukan besar dosis dalam miligram"],"nada":"info"},{"judul":"Efikasi","nilai":["Tegak","Emax","Menentukan apakah efek besar bisa dicapai"],"nada":"good"}]}
```

## Agonis: penuh, parsial, terbalik

Reseptor bisa dibayangkan berada dalam dua bentuk yang bergantian: **tidak aktif** dan **aktif**. Tanpa obat pun sebagian kecil berada dalam bentuk aktif. Ini disebut aktivitas bawaan.

```visual
{"jenis":"zona","judul":"Spektrum kerja pada satu reseptor","zona":[{"t":"Agonis penuh","sub":"efek maksimum","nada":"good","butir":["Sangat menyukai bentuk aktif"]},{"t":"Agonis parsial","sub":"efek lebih rendah","nada":"info","butir":["Tidak maksimum walau semua reseptor terisi","Contoh: buprenorfin, pindolol"]},{"t":"Antagonis netral","sub":"tanpa efek sendiri","nada":"warn","butir":["Sama suka kedua bentuk","Menghalangi obat lain"]},{"t":"Agonis terbalik","sub":"efek berlawanan","nada":"bad","butir":["Lebih menyukai bentuk tak aktif","Menurunkan aktivitas bawaan"]}]}
```

**Agonis parsial** tidak gagal karena afinitasnya rendah. Ia menempel dengan baik tetapi hanya mampu mengaktifkan sebagian. Akibatnya, bila agonis penuh juga ada, agonis parsial **merebut tempat** dan menurunkan efek total. Pindolol bisa berlaku sebagai agonis saat tidak ada adrenalin, dan sebagai antagonis saat adrenalin tinggi.

**Buprenorfin**, agonis parsial reseptor opioid mu, umumnya lebih aman daripada morfin pada overdosis karena depresi napasnya lebih kecil. Namun ia bisa melemahkan opioid yang lebih kuat dan memicu gejala putus obat pada orang yang ketergantungan.

```visual
{"jenis":"simulasi","model":"dosisrespons","judul":"Agonis parsial: kurva tidak pernah mencapai puncak","nilai":{"ec":0.3,"em":45,"ecb":0.3,"ant":0,"nk":0}}
```

## Antagonis

**Antagonis** menempel tanpa mengaktifkan, sehingga mengurangi efek agonis.

**Antagonis kompetitif** berebut tempat yang sama dan ikatannya bisa lepas. Menambah agonis mengalahkannya: kurva **bergeser ke kanan**, Emax **tetap**.

Kadar agonis yang baru = kadar lama × (1 + [antagonis] ÷ Ki). Ini dikenal sebagai persamaan Schild.

Pada dua simulasi antagonis, garis hijau adalah agonis **tanpa** penghambat (menutupi garis biru), dan garis merah putus-putus adalah agonis **dengan** penghambat.

```visual
{"jenis":"simulasi","model":"dosisrespons","judul":"Antagonis kompetitif: geser ke kanan","nilai":{"ec":0.3,"em":100,"ecb":0.3,"ant":1,"nk":0}}
```

```visual
{"jenis":"kalkulator","judul":"Kadar agonis yang dibutuhkan bila ada antagonis kompetitif","input":[{"k":"c","l":"Kadar agonis semula","v":5,"u":"nmol/L"},{"k":"i","l":"Kadar antagonis","v":20,"u":"nmol/L"},{"k":"ki","l":"Ki antagonis","v":10,"u":"nmol/L"}],"langkah":[{"k":"r","l":"Rasio dosis","f":"1+i/ki","u":"kali"}],"hasil":{"l":"Kadar agonis yang baru","f":"c*r","u":"nmol/L","catatan":"Bila kadar antagonis sama dengan Ki, agonis harus digandakan."},"contoh":[{"nama":"Antagonis = Ki","nilai":{"c":5,"i":10,"ki":10}},{"nama":"Antagonis 9 kali Ki","nilai":{"c":5,"i":90,"ki":10}}]}
```

Ada dua pelajaran klinis. Besar hambatan bergantung pada **kadar antagonis**: pasien dengan klirens propranolol berbeda akan mendapat efek berbeda pada dosis sama. Hambatan juga bergantung pada **kadar agonis**: olahraga atau stres melepaskan katekolamin yang bisa melampaui penyekat beta.

**Antagonis ireversibel** menempel hampir permanen. Emax **turun**, dan lama kerjanya ditentukan pergantian reseptor, bukan eliminasi obat. **Fenoksibenzamin** dipakai pada feokromositoma karena lonjakan katekolamin sebesar apa pun tidak bisa melampauinya. Kalau overdosis, hambatannya tidak bisa dilawan di reseptor yang sama.

```visual
{"jenis":"simulasi","model":"dosisrespons","judul":"Antagonis non-kompetitif: puncaknya turun","nilai":{"ec":0.3,"em":100,"ecb":0.3,"ant":0,"nk":50}}
```

Ada pula **modulator alosterik** yang menempel di tempat lain. Benzodiazepin memperkuat kerja GABA tetapi hampir tidak bekerja tanpa GABA, sehingga relatif aman pada overdosis bila diminum sendirian. **Flumazenil** adalah antagonis netral yang membalik sedasinya.

```visual
{"jenis":"banding","judul":"Empat cara melawan efek obat","baris":["Cara kerja","Contoh"],"panel":[{"judul":"Farmakologis","nilai":["Menempati reseptor yang sama","Atropin melawan asetilkolin"],"nada":"info"},{"judul":"Kimiawi","nilai":["Mengikat obatnya langsung","Protamin mengikat heparin"],"nada":"good"},{"judul":"Fisiologis","nilai":["Jalur lain yang efeknya berlawanan","Insulin melawan hiperglikemia akibat glukokortikoid"],"nada":"warn"},{"judul":"Alosterik negatif","nilai":["Menempel di tempat lain pada reseptor","Tidak teratasi dengan menambah agonis"],"nada":"bad"}]}
```

Antagonis fisiologis biasanya kurang tepat sasaran. Bradikardia akibat saraf vagus lebih rasional dilawan dengan atropin daripada dengan isoproterenol.

```visual
{"jenis":"pohon","judul":"Mengenali jenis antagonis dari data","labelHasil":"Jenisnya","mulai":"a","simpul":{"a":{"tanya":"Apakah obat penghambat bekerja pada reseptor yang sama dengan agonis?","opsi":[{"t":"Ya, atau pada protein reseptor yang sama","ke":"b"},{"t":"Tidak","ke":"c"}]},"b":{"tanya":"Saat agonis dinaikkan sangat tinggi, apakah efek maksimum kembali penuh?","opsi":[{"t":"Ya, kurva hanya bergeser ke kanan","ke":"komp"},{"t":"Tidak, puncaknya tetap rendah","ke":"nonkomp"}]},"c":{"tanya":"Apakah ia menempel langsung pada molekul obat yang dilawan?","opsi":[{"t":"Ya","ke":"kimia"},{"t":"Tidak, ia memakai jalur lain","ke":"fisio"}]},"komp":{"hasil":"Antagonis kompetitif","alasan":"Persaingan bisa dimenangkan dengan menambah agonis.","nada":"good"},"nonkomp":{"hasil":"Ireversibel atau alosterik negatif","alasan":"Menambah agonis tidak cukup. Cadangan reseptor bisa menyamarkan ini pada kadar antagonis rendah.","nada":"warn"},"kimia":{"hasil":"Antagonis kimiawi","alasan":"Contohnya protamin yang bermuatan positif mengikat heparin yang negatif.","nada":"info"},"fisio":{"hasil":"Antagonis fisiologis","alasan":"Efeknya lebih sulit dikendalikan karena tidak menyasar reseptor yang sama.","nada":"bad"}}}
```

## Kurva kuantal dan indeks terapi

Sebagian efek bersifat **ya atau tidak**: kejang dicegah atau tidak, sakit kepala hilang atau tidak. Untuk itu dibuat **kurva kuantal**: berapa persen orang yang menunjukkan efek pada tiap dosis.

- **ED50**: dosis yang memberi efek pada 50% individu.
- **TD50**: dosis toksik pada 50%.
- **LD50**: dosis mematikan pada 50% hewan uji.

**Indeks terapi = TD50 ÷ ED50.** Pada manusia angkanya hampir tidak pernah diketahui pasti. Yang lebih berguna di klinik adalah **jendela terapi**, rentang antara kadar terapi terendah dan kadar toksik terendah.

```visual
{"jenis":"simulasi","model":"indeksterapi","judul":"Jarak dua kurva menentukan keamanan","nilai":{"ed":0.5,"td":1.0,"d":0.8}}
```

```visual
{"jenis":"kalkulator","judul":"Indeks terapi","input":[{"k":"td","l":"TD50","v":400,"u":"mg"},{"k":"ed","l":"ED50","v":20,"u":"mg"}],"hasil":{"l":"Indeks terapi","f":"td/ed","u":"","catatan":"Makin kecil angkanya, makin sempit ruang salahnya."},"contoh":[{"nama":"Lebar","nilai":{"td":400,"ed":20}},{"nama":"Sempit","nilai":{"td":40,"ed":20}}]}
```

Risiko yang bisa diterima bergantung pada beratnya penyakit. Untuk sakit kepala, dosis terapi harus jauh di bawah dosis toksik. Untuk limfoma yang mematikan, jarak yang sempit masih bisa diterima.

Kurva bertingkat memberi tahu **efikasi maksimum**. Kurva kuantal memberi tahu **seberapa berbeda respons antar orang**.

## Selektivitas, efek samping, dan variasi respons

Tidak ada obat yang hanya punya satu efek. Obat itu **selektif**, bukan spesifik. Efek merugikan muncul lewat tiga pola:

```visual
{"jenis":"banding","judul":"Tiga asal efek merugikan","baris":["Contoh","Cara mengatasinya"],"panel":[{"judul":"Reseptor dan jaringan sama","nilai":["Antikoagulan menyebabkan perdarahan; insulin menyebabkan hipoglikemia","Atur dosis dan pantau efeknya"],"nada":"warn"},{"judul":"Reseptor sama, jaringan lain","nilai":["Digitalis, metotreksat, glukokortikoid","Dosis terendah, obat pendamping, atau pemberian lokal"],"nada":"info"},{"judul":"Reseptor berbeda","nilai":["Obat menempel pada keluarga reseptor lain","Pilih obat yang lebih selektif"],"nada":"good"}]}
```

Respons juga berbeda antar pasien karena empat hal: **kadar yang sampai** ke reseptor, **kadar zat tubuh** yang menyaingi, **jumlah atau fungsi reseptor**, serta **proses sesudah reseptor**. Yang terakhir paling besar pengaruhnya. Penyebab kegagalan terapi yang paling penting adalah **diagnosis yang salah atau belum lengkap**.

Contoh yang rapi: propranolol sangat memperlambat jantung orang dengan katekolamin tinggi, tetapi hampir tidak mengubah denyut istirahat pelari maraton.

Contoh lain untuk **jumlah reseptor**: hormon tiroid menambah reseptor beta di jantung, sehingga jantung penderita hipertiroid lebih peka terhadap katekolamin. Contoh untuk **proses sesudah reseptor**: vasodilator menurunkan tekanan darah, lalu tubuh melawan dengan menaikkan aktivitas simpatis dan menahan cairan. Obatnya bekerja, tetapi hasil akhirnya tertutup oleh kompensasi.

Ada istilah untuk respons yang menyimpang dari kebanyakan orang:

```visual
{"jenis":"banding","judul":"Nama-nama respons yang tidak biasa","baris":["Artinya","Sifat khasnya"],"panel":[{"judul":"Idiosinkratik","nilai":["Respons aneh yang jarang","Sering berakar pada gen atau imun"],"nada":"warn"},{"judul":"Hipo atau hiperreaktif","nilai":["Efek lebih lemah atau lebih kuat dari lazimnya","Jenis efeknya sama, takarannya yang berbeda"],"nada":"info"},{"judul":"Hipersensitivitas","nilai":["Reaksi yang diperantarai sistem imun","Bukan kelanjutan kerja farmakologis"],"nada":"bad"},{"judul":"Toleransi","nilai":["Respons menurun setelah dipakai berulang","Takifilaksis bila penurunannya cepat"],"nada":"good"}]}
```

```visual
{"jenis":"pohon","judul":"Obat tidak mempan: apa yang diperiksa?","labelHasil":"Arah tindakan","mulai":"a","simpul":{"a":{"tanya":"Apakah diagnosisnya tepat dan lengkap?","opsi":[{"t":"Ragu","ke":"dx"},{"t":"Ya","ke":"b"}]},"dx":{"hasil":"Tinjau ulang diagnosis","alasan":"Terapi paling berhasil bila menyasar mekanisme penyakit yang benar.","nada":"bad"},"b":{"tanya":"Apakah obat diminum dan kadarnya cukup sampai ke tempat kerja?","opsi":[{"t":"Tidak","ke":"pk"},{"t":"Ya","ke":"c"}]},"pk":{"hasil":"Benahi kepatuhan dan farmakokinetik","alasan":"Lihat penyerapan, interaksi enzim, dan fungsi organ.","nada":"warn"},"c":{"tanya":"Apakah obatnya prodrug atau sasarannya punya varian genetik yang dikenal?","opsi":[{"t":"Ya","ke":"gen"},{"t":"Tidak","ke":"d"}]},"gen":{"hasil":"Pertimbangkan uji genetik atau obat lain","alasan":"Misalnya kodein pada pemetabolisme lambat CYP2D6.","nada":"info"},"d":{"hasil":"Pikirkan toleransi atau kompensasi tubuh","alasan":"Contoh: retensi cairan melawan vasodilator, sehingga perlu obat tambahan.","nada":"good"}}}
```

```visual
{"jenis":"pohon","judul":"Kasus berjalan: Pak Hendra sesak napas","labelHasil":"Hasil","mulai":"a","simpul":{"a":{"tanya":"Pak Hendra, 51 tahun, hipertensi dan minum propranolol. Ia datang sesak dengan mengi di kedua paru. Apa yang terjadi?","opsi":[{"t":"Penyekatan reseptor beta-2 di bronkus","ke":"b"},{"t":"Propranolol terlalu selektif pada jantung","ke":"x1"},{"t":"Reaksi alergi yang tidak terkait cara kerja obat","ke":"x2"}]},"x1":{"hasil":"Terbalik","alasan":"Propranolol tidak selektif: ia menghambat beta-1 dan beta-2. Ketuk Kembali.","nada":"bad"},"x2":{"hasil":"Mekanisme terlewat","alasan":"Ini kelanjutan langsung kerja obat pada reseptor beta di jaringan lain. Ketuk Kembali.","nada":"bad"},"b":{"tanya":"Sesaknya perlu diatasi segera. Mengapa adrenalin bisa membantu?","opsi":[{"t":"Ia agonis beta yang membuka bronkus","ke":"c"},{"t":"Ia menginduksi enzim pemecah propranolol","ke":"x3"}]},"x3":{"hasil":"Bukan itu","alasan":"Efek segera datang dari reseptor, bukan dari enzim. Ketuk Kembali.","nada":"bad"},"c":{"tanya":"Sesudah stabil, bagaimana mengganti terapi hipertensinya?","opsi":[{"t":"Ganti dengan obat yang sasarannya lain, misalnya verapamil","ke":"d"},{"t":"Teruskan propranolol dengan dosis dibagi","ke":"x4"}]},"x4":{"hasil":"Berisiko kambuh","alasan":"Reseptor beta-2 tetap dihambat. Ketuk Kembali.","nada":"bad"},"d":{"hasil":"Tepat","alasan":"Verapamil jarang menyebabkan bronkokonstriksi. Penyekat beta-1 selektif seperti metoprolol adalah pilihan lain bila memang diperlukan.","nada":"good"}}}
```

## Farmakogenomik: enzim

**Farmakogenetik** mempelajari faktor gen yang menentukan respons obat. Berdasarkan aktivitas enzim, orang digolongkan menjadi pemetabolisme **lambat (PM)**, **sedang (IM)**, **ekstensif atau normal (EM)**, dan **ultracepat (UM)**.

Untuk CYP2D6, tiap alel diberi skor: 0 untuk tidak berfungsi, 0,5 untuk berkurang, 1 untuk normal. Skor dijumlahkan.

```visual
{"jenis":"kalkulator","judul":"Skor aktivitas CYP2D6","input":[{"k":"a","l":"Skor alel pertama (0, 0.5, atau 1)","v":1,"u":""},{"k":"b","l":"Skor alel kedua (0, 0.5, atau 1)","v":0,"u":""},{"k":"n","l":"Jumlah salinan alel pertama","v":1,"u":""}],"langkah":[{"k":"s","l":"Skor total","f":"a*n+b","u":""}],"hasil":{"l":"Fenotipe","f":"s==0?'PM, pemetabolisme lambat':s<1?'IM, sedang':s<=2?'EM, normal':'UM, ultracepat'","u":"","catatan":"Gen ini bisa hilang utuh atau berlipat ganda."},"contoh":[{"nama":"Dua alel mati","nilai":{"a":0,"b":0,"n":1}},{"nama":"Alel normal berlipat","nilai":{"a":1,"b":1,"n":2}}]}
```

```visual
{"jenis":"banding","judul":"Kodein pada tiga jenis pemetabolisme CYP2D6","baris":["Morfin yang terbentuk","Akibat","Anjuran"],"panel":[{"judul":"PM","nilai":["Sangat sedikit","Nyeri tidak reda","Pilih analgesik lain"],"nada":"warn"},{"judul":"EM","nilai":["Sesuai harapan","Nyeri reda","Dosis lazim"],"nada":"good"},{"judul":"UM","nilai":["Berlebihan","Kantuk dan depresi napas","Pilih analgesik lain"],"nada":"bad"}]}
```

Pasangan gen dan enzim lain yang penting:

- **CYP2C19 dan klopidogrel.** Pembawa alel tak berfungsi mengaktifkan lebih sedikit obat. Pemetabolisme lambat lebih sering pada orang Asia. Pada sindrom koroner akut dengan intervensi koroner, dianjurkan memakai prasugrel atau tikagrelor untuk PM dan IM.
- **TPMT dan tiopurin** (azatioprin, merkaptopurin). Aktivitas rendah berarti toksisitas sumsum tulang.
- **UGT1A1 dan irinotekan.** Varian *28 ganda meningkatkan risiko neutropenia dan diare.
- **DPYD dan fluorourasil atau kapesitabin.** Kekurangan enzim membuat toksisitas berat.
- **CYP2C9 dan VKORC1 pada warfarin.** CYP2C9 menentukan pembuangan, VKORC1 adalah sasarannya. Varian VKORC1 yang membuat orang lebih peka paling sering pada populasi Asia.

```visual
{"jenis":"pasangan","judul":"Jodohkan gen dengan obatnya","pasangan":[{"a":"CYP2D6","b":"Kodein"},{"a":"CYP2C19","b":"Klopidogrel"},{"a":"TPMT","b":"Azatioprin"},{"a":"UGT1A1","b":"Irinotekan"},{"a":"DPYD","b":"Kapesitabin"},{"a":"VKORC1","b":"Warfarin, sebagai sasaran"}]}
```

## Farmakogenomik: pengangkut, HLA, dan G6PD

Tidak semua pengaruh gen lewat enzim hati.

- **SLCO1B1** menyandi pengangkut yang membawa statin masuk ke hati. Varian berfungsi rendah menaikkan paparan simvastatin dan risiko miopati. Pertimbangkan dosis lebih rendah atau statin lain.
- **HLA** terkait reaksi hipersensitivitas berat pada kulit atau hati.
- **G6PD** yang kurang membuat sel darah merah mudah pecah saat terpapar obat atau keadaan yang menimbulkan stres oksidatif, termasuk infeksi dan kacang fava. Rasburikase dikontraindikasikan.

```visual
{"jenis":"banding","judul":"Alel HLA yang perlu diingat","baris":["Obat","Reaksi"],"panel":[{"judul":"HLA-B*57:01","nilai":["Abakavir","Hipersensitivitas; obat dikontraindikasikan"],"nada":"bad"},{"judul":"HLA-B*58:01","nilai":["Alopurinol","Reaksi kulit berat"],"nada":"warn"},{"judul":"HLA-B*15:02","nilai":["Karbamazepin","Sindrom Stevens-Johnson; lebih sering di Asia Timur"],"nada":"warn"}]}
```

```visual
{"jenis":"kalkulator","judul":"Frekuensi genotipe dari frekuensi alel","input":[{"k":"q","l":"Frekuensi alel varian (0 sampai 1)","v":0.2,"u":""}],"langkah":[{"k":"het","l":"Pembawa satu alel (2pq)","f":"2*q*(1-q)*100","u":"%"}],"hasil":{"l":"Pembawa dua alel (q kuadrat)","f":"q*q*100","u":"%","catatan":"Prinsip Hardy-Weinberg; contoh buku: alel 20% memberi 4% homozigot dan 32% heterozigot."},"contoh":[{"nama":"CYP2D6*4 pada orang Eropa","nilai":{"q":0.2}},{"nama":"Alel 30%","nilai":{"q":0.3}}]}
```

## Penemuan obat dan uji praklinik

Obat baru ditemukan lewat penapisan banyak senyawa, modifikasi obat yang sudah ada, pencarian sasaran baru, atau rancangan rasional. Penapisan berjalan bertahap: molekul, sel, organ, lalu hewan utuh. Kandidat terdepan disebut **senyawa penuntun**.

Sebelum dicoba pada manusia, keamanannya diuji: toksisitas akut, subkronik dan kronik, pengaruh pada reproduksi, serta kemampuan menimbulkan kanker dan mutasi (misalnya uji Ames). Dosis pertama pada manusia biasanya diambil sebesar **seperseratus sampai sepersepuluh dosis tanpa efek** pada hewan.

```visual
{"jenis":"kalkulator","judul":"Kisaran dosis awal pada manusia","input":[{"k":"n","l":"Dosis tanpa efek pada hewan","v":50,"u":"mg/kg"}],"langkah":[{"k":"lo","l":"Batas bawah (seperseratus)","f":"n/100","u":"mg/kg"}],"hasil":{"l":"Batas atas (sepersepuluh)","f":"n/10","u":"mg/kg","catatan":"Gambaran dari buku teks; protokol nyata memakai pertimbangan lebih rinci."},"contoh":[{"nama":"50 mg/kg","nilai":{"n":50}},{"nama":"200 mg/kg","nilai":{"n":200}}]}
```

Uji praklinik punya batas: mahal dan lama, hasil hewan tidak selalu berlaku pada manusia, dan **efek samping yang jarang hampir pasti tidak terdeteksi**.

Sejarah mengajarkan harganya. **Talidomid**, dipasarkan sebagai obat tidur yang dianggap aman saat hamil, menyebabkan cacat anggota gerak pada ribuan bayi. Sejak itu uji teratogenik diwajibkan jauh lebih ketat.

Perlindungan bagi penemu dan harga bagi pasien juga bagian dari cerita. Paten berlaku sekitar **20 tahun** sejak didaftarkan, padahal sebagian waktunya habis untuk penelitian. Sesudah paten habis, **obat generik** boleh beredar dengan membuktikan kesetaraannya, tanpa mengulang seluruh uji klinik. Obat untuk penyakit yang penderitanya sedikit disebut **obat yatim** (orphan drug); di Amerika Serikat batasnya di bawah 200.000 penderita, dan pengembangannya diberi insentif karena pasarnya kecil.

Perjalanannya panjang dan banyak yang gugur. Menurut buku teks, kurang dari sepertiga obat yang diuji pada manusia akhirnya dipasarkan.

## Uji klinik

Di Indonesia, uji klinik wajib mendapat **Persetujuan Pelaksanaan Uji Klinik (PPUK)** dari BPOM, yang baru terbit setelah ada persetujuan **Komite Etik**. Pelaksanaannya mengikuti **Cara Uji Klinik yang Baik (CUKB)**.

```visual
{"jenis":"tahap","judul":"Empat fase uji klinik","tahap":[{"label":"Fase I","judul":"Aman pada dosis berapa?","nada":"info","butir":["Umumnya subjek sehat, sekitar 20 sampai 100","Keamanan, farmakokinetik, farmakodinamik","Pasien langsung bila obatnya toksik, misalnya antikanker"]},{"label":"Fase II","judul":"Apakah bekerja?","nada":"warn","butir":["Pasien, sekitar 100 sampai 200","Menentukan rentang dan rejimen dosis","Fase dengan kegagalan terbanyak"]},{"label":"Fase III","judul":"Terbukti pada banyak orang?","nada":"good","butir":["Ribuan pasien","Sebaiknya acak tersamar ganda","Pola efek samping yang sering"]},{"label":"Fase IV","judul":"Sesudah izin edar","nada":"bad","butir":["Pengawasan pascapemasaran","Menangkap efek yang jarang"]}]}
```

Tiga pengganggu selalu mengintai: penyakit yang naik-turun sendiri, penyakit atau faktor lain pada subjek, dan **bias**. Penangkalnya kelompok kontrol, **pengacakan**, penyamaran (**blinding**), dan desain silang. Pada sebagian keadaan, **30 sampai 40%** peserta membaik dengan plasebo.

```visual
{"jenis":"banding","judul":"Penyamaran dalam uji klinik","baris":["Siapa yang tidak tahu","Yang dikendalikan"],"panel":[{"judul":"Terbuka","nilai":["Tidak ada","Tidak ada"],"nada":"warn"},{"judul":"Tersamar tunggal","nilai":["Subjek","Bias subjek"],"nada":"info"},{"judul":"Tersamar ganda","nilai":["Subjek dan penilai","Bias subjek dan pengamat"],"nada":"good"}]}
```

Selama uji, peneliti utama wajib melaporkan **kejadian tidak diinginkan serius** kepada sponsor paling lambat **24 jam** dan kepada Komite Etik paling lambat **3 hari kalender** sejak pertama kali diketahui.

Efek samping dengan kejadian 1 per 10.000 atau lebih jarang umumnya baru tampak pada **fase IV**, setelah ratusan ribu orang memakainya.

Sesudah obat beredar, informasi baru datang dari berbagai jenis penelitian, dan kekuatannya tidak sama.

```visual
{"jenis":"banding","judul":"Seberapa kuat sebuah bukti","baris":["Isinya","Batasnya"],"panel":[{"judul":"Laporan kasus","nilai":["Cerita satu atau beberapa pasien","Memberi sinyal, belum membuktikan sebab"],"nada":"warn"},{"judul":"Kohort dan kasus-kontrol","nilai":["Mengamati kelompok tanpa memberi perlakuan","Faktor perancu bisa menyesatkan"],"nada":"info"},{"judul":"Uji acak terkendali","nilai":["Perlakuan dibagi secara acak","Standar emas, tetapi pesertanya terbatas"],"nada":"good"},{"judul":"Meta-analisis","nilai":["Menggabungkan banyak penelitian","Ikut bias bila hasil negatif tidak terbit"],"nada":"info"}]}
```

## Farmakovigilans dan pelaporan efek samping

**Farmakovigilans** adalah seluruh kegiatan mendeteksi, menilai, memahami, mengomunikasikan, mengendalikan, dan mencegah efek samping atau masalah lain dalam pemakaian obat dan produk sejenis.

Dua istilah wajib dibedakan:

- **KTD** (kejadian tidak diinginkan): kejadian medis selama terapi, **belum tentu** disebabkan obat.
- **ESO** (efek samping obat): respons merugikan **terhadap obat** pada dosis yang biasa dipakai.

```visual
{"jenis":"banding","judul":"Serius atau tidak?","baris":["Kriteria","Contoh"],"panel":[{"judul":"Serius","nilai":["Kematian, mengancam jiwa, rawat inap atau perpanjangannya, cacat permanen, kelainan kongenital, atau kejadian medis penting","Ruam yang berujung rawat inap"],"nada":"bad"},{"judul":"Nonserius","nilai":["Di luar kriteria serius","Mual ringan yang hilang sendiri"],"nada":"info"}]}
```

Tenaga kesehatan di fasilitas pelayanan melaporkan KTD atau ESO, serius maupun tidak, ke **Pusat Farmakovigilans/MESO Nasional** di BPOM **segera** setelah diketahui. Masyarakat juga boleh melapor. Laporan minimal memuat **identitas pelapor, identitas pasien, kejadiannya, dan obat yang dicurigai**.

Kewajiban pemilik izin edar lebih terperinci: kejadian serius paling lambat **15 hari kalender**, dan kejadian nonserius yang tak terduga paling lambat **90 hari kalender**.

Reaksi obat yang merugikan secara garis besar bisa berupa **intoleransi** (efek yang dikenal muncul pada dosis rendah), **idiosinkrasi** (reaksi tak lazim), atau **alergi** (diperantarai imun). Membedakannya penting untuk keputusan berikutnya: intoleransi mungkin selesai dengan menurunkan dosis, sedangkan alergi berat berarti obat itu tidak diberikan lagi.

Laporan spontan punya kelemahan: banyak kejadian tidak pernah dilaporkan. Karena itu ada juga **surveilans aktif**, yaitu pencarian data keamanan secara terencana, di samping **surveilans pasif** yang menunggu laporan sukarela.

```visual
{"jenis":"alur","judul":"Dari keluhan menjadi perlindungan","langkah":[{"t":"Keluhan pasien","d":"Muncul selama memakai obat","nada":"warn"},{"t":"Kenali dan nilai","d":"Waktu, obat lain, penyakit, dugaan sebab"},{"t":"Tangani","d":"Hentikan atau sesuaikan bila perlu"},{"t":"Laporkan","d":"Ke Pusat Farmakovigilans/MESO, lewat fasilitas","nada":"info"},{"t":"Analisis nasional","d":"Sinyal risiko bisa mengubah label atau izin","nada":"good"}]}
```

## Sudut Dokter

Saat memilih obat, tanyakan lebih dulu apakah kamu butuh **efek yang lebih besar** (cari efikasi lebih tinggi) atau hanya **dosis yang lebih kecil** (potensi, yang jarang penting). Ketika menghentikan obat yang dipakai lama, pikirkan reseptor yang sudah menyesuaikan diri.

Pada pasien tidak membaik, tinjau diagnosis sebelum menaikkan dosis. Dan bila ada ruam baru sesudah obat baru, anggap obat itu tersangka sampai terbukti bukan.

## Sudut Apoteker

Kajian resep yang baik memeriksa **pasangan agonis dan antagonis** yang saling meniadakan, misalnya penyekat beta nonselektif pada pasien asma. Obat berjendela sempit diberi konseling khusus dan dipantau.

Saat menerima keluhan yang diduga efek samping, kumpulkan empat data minimal, catat urutan waktunya, lalu laporkan. Kamu tidak perlu membuktikan sebab-akibat lebih dulu.

> [!tip] Tanya saat menyerahkan obat lanjutan
> "Sejak minum obat ini, ada keluhan baru?" Satu kalimat itu pintu masuk sebagian besar laporan efek samping.

## Ringkasan {highyield}

- Reseptor menentukan hubungan dosis-efek, selektivitas, serta kerja agonis dan antagonis.
- Gs menaikkan cAMP, Gi menurunkannya, Gq bekerja lewat IP3, DAG, dan kalsium.
- Potensi adalah posisi kurva; efikasi adalah tinggi kurva.
- Antagonis kompetitif menggeser kurva ke kanan; ireversibel menurunkan puncaknya.
- Agonis parsial menurunkan efek agonis penuh.
- Indeks terapi = TD50 ÷ ED50; di klinik dipakai jendela terapi.
- Kodein, klopidogrel, tiopurin, abakavir, karbamazepin, dan warfarin punya penanda gen penting.
- Fase I keamanan, II dosis dan bukti awal, III konfirmasi, IV pascapemasaran.
- KTD belum tentu disebabkan obat; ESO adalah respons terhadap obat.

## Flashcard {kartu}

- [reseptor dan transduksi sinyal] Apa pengertian reseptor dalam ilmu farmakologi dasar? :: Bagian sel yang berinteraksi dengan obat dan memulai efek.
- [reseptor dan transduksi sinyal] Sebutkan lima mekanisme sinyal transmembran yang dikenal. :: Intrasel, enzim transmembran, sitokin, kanal ion, protein G.
- [reseptor dan transduksi sinyal] Mengapa efek glukokortikoid baru muncul setelah beberapa jam? :: Karena harus mengubah transkripsi gen dan membuat protein baru.
- [reseptor dan transduksi sinyal] Apa akibat aktivasi protein Gs pada adenilil siklase? :: Enzim aktif sehingga cAMP naik.
- [reseptor dan transduksi sinyal] Apa dua pembawa pesan dari pemecahan PIP2 oleh fosfolipase C? :: IP3 dan diasilgliserol.
- [reseptor dan transduksi sinyal] Protein apa yang menghentikan sinyal reseptor protein G yang terfosforilasi? :: Beta-arestin.
- [reseptor dan transduksi sinyal] Apa yang dimaksud dengan down-regulation sebuah reseptor? :: Jumlah reseptor berkurang akibat paparan agonis yang lama.
- [kurva dosis-respons] Apa arti EC50 pada kurva dosis-respons bertingkat? :: Kadar yang memberi separuh efek maksimum.
- [kurva dosis-respons] Apa bentuk kurva efek bila sumbu kadar dibuat logaritmik? :: Sigmoid.
- [kurva dosis-respons] Apa arti Kd yang kecil pada ikatan obat dan reseptor? :: Afinitas obat terhadap reseptor tinggi.
- [kurva dosis-respons] Apa yang dimaksud dengan reseptor cadangan pada jaringan? :: Efek maksimum tercapai tanpa semua reseptor terisi.
- [kurva dosis-respons] Berapa persen reseptor terisi bila kadar obat sama dengan Kd? :: Sekitar 50%.
- [kurva dosis-respons] Apa beda informasi kurva bertingkat dan kurva kuantal? :: Bertingkat memberi Emax; kuantal memberi variasi antar individu.
- [potensi dan efikasi] Apa beda potensi dan efikasi sebuah obat? :: Potensi soal dosis; efikasi soal efek tertinggi.
- [potensi dan efikasi] Dari mana potensi dibaca pada kurva dosis-respons? :: Posisi kurva pada sumbu dosis, yaitu EC50.
- [potensi dan efikasi] Dari mana efikasi dibaca pada kurva dosis-respons? :: Tinggi plateau kurva.
- [potensi dan efikasi] Apakah obat yang lebih poten selalu lebih efektif secara klinis? :: Tidak; efikasi maksimum yang menentukan besar efek.
- [potensi dan efikasi] Apa arti potensi relatif antara dua obat? :: Perbandingan dosis yang memberi efek setara.
- [agonis dan antagonis] Apa yang dilakukan agonis terbalik terhadap aktivitas bawaan? :: Menurunkannya sehingga efeknya berlawanan.
- [agonis dan antagonis] Mengapa agonis parsial bisa melemahkan efek agonis penuh? :: Menempati reseptor tetapi aktivasinya lebih lemah.
- [agonis dan antagonis] Apa pengaruh antagonis kompetitif pada kurva agonis? :: Bergeser ke kanan dengan Emax tetap.
- [agonis dan antagonis] Apa pengaruh antagonis ireversibel pada kurva agonis? :: Efek maksimum turun.
- [agonis dan antagonis] Sebutkan contoh antagonis kimiawi yang dipakai di klinik. :: Protamin terhadap heparin.
- [agonis dan antagonis] Apa yang dimaksud dengan antagonisme fisiologis antar obat? :: Dua jalur berbeda dengan efek berlawanan.
- [agonis dan antagonis] Mengapa benzodiazepin sendirian relatif aman pada overdosis? :: Efeknya dibatasi oleh GABA yang dilepas tubuh.
- [indeks terapi] Apa rumus indeks terapi sebuah obat pada uji hewan? :: TD50 dibagi ED50.
- [indeks terapi] Apa yang dimaksud dengan jendela terapi suatu obat? :: Rentang antara dosis terapi dan dosis toksik minimum.
- [indeks terapi] Apa arti indeks terapi yang kecil bagi pasien? :: Jarak aman sempit sehingga perlu pemantauan.
- [indeks terapi] Apa arti ED50 pada kurva dosis kuantal? :: Dosis yang memberi efek pada separuh individu.
- [indeks terapi] Mengapa risiko toksisitas lebih besar bisa diterima pada kanker? :: Penyakitnya mematikan sehingga manfaatnya sebanding.
- [farmakogenomik] Apa akibat pemetabolisme ultracepat CYP2D6 pada pemakaian kodein? :: Morfin berlebih sehingga berisiko depresi napas.
- [farmakogenomik] Apa alel HLA yang harus diperiksa sebelum memberi abakavir? :: HLA-B*57:01.
- [farmakogenomik] Apa enzim yang menentukan aktivasi klopidogrel menjadi bentuk aktif? :: CYP2C19.
- [farmakogenomik] Apa risiko aktivitas TPMT rendah pada pemakaian azatioprin? :: Toksisitas sumsum tulang yang berat.
- [farmakogenomik] Apa risiko obat oksidatif pada defisiensi G6PD? :: Hemolisis sel darah merah.
- [farmakogenomik] Apa pengaruh varian SLCO1B1 pada terapi simvastatin? :: Paparan naik dan risiko miopati bertambah.
- [pengembangan obat, uji praklinik dan klinik] Apa tujuan utama uji klinik fase satu? :: Data awal keamanan, farmakokinetik, dan farmakodinamik.
- [pengembangan obat, uji praklinik dan klinik] Apa tujuan uji klinik fase empat sesudah izin edar? :: Pengawasan keamanan dan efektivitas pascapemasaran.
- [pengembangan obat, uji praklinik dan klinik] Apa yang harus diperoleh sebelum BPOM menerbitkan PPUK? :: Persetujuan Komite Etik.
- [pengembangan obat, uji praklinik dan klinik] Apa beda KTD dan ESO dalam farmakovigilans? :: KTD belum tentu akibat obat; ESO respons terhadap obat.
- [pengembangan obat, uji praklinik dan klinik] Sebutkan empat data minimal laporan efek samping dari masyarakat. :: Pelapor, pasien, kejadian, dan obat yang dicurigai.
- [pengembangan obat, uji praklinik dan klinik] Mengapa efek samping jarang baru terlihat setelah obat beredar? :: Jumlah subjek praedar terlalu kecil untuk menangkapnya.
