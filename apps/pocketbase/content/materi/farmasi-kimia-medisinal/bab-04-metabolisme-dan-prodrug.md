<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Membedakan reaksi fase I dan fase II.
- Mengenali enzim CYP utama dan pengubahnya.
- Menjelaskan terbentuknya metabolit reaktif.
- Menjelaskan tujuan prodrug.
- Menghubungkan genetik dan interaksi dengan respons.

## Kasus pembuka

Seorang pasien pasca pemasangan stent minum klopidogrel sesuai anjuran dan juga omeprazol untuk lambung. Beberapa minggu kemudian ia mengalami trombosis stent, padahal ia tidak pernah lupa minum obat.

Bagaimana mungkin obat yang diminum teratur tidak bekerja?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Metabolisme", "d": "mengubah obat", "anak": [{"t": "Fase I", "d": "oksidasi", "anak": [{"t": "CYP"}]}, {"t": "Fase II", "d": "konjugasi", "anak": [{"t": "UGT"}]}, {"t": "CYP", "d": "enzim", "anak": [{"t": "3A4"}]}, {"t": "Reaktif", "d": "toksik", "anak": [{"t": "NAPQI"}]}, {"t": "Prodrug", "d": "aktifkan", "anak": [{"t": "Ester"}]}]}}
```

Tubuh memperlakukan obat seperti zat asing yang perlu dikeluarkan. Banyak obat cukup lipofil sehingga akan diserap kembali di ginjal bila tidak diubah. **Metabolisme** atau biotransformasi mengubahnya menjadi bentuk yang umumnya lebih polar dan mudah dibuang, terutama di hati, tetapi juga di usus, ginjal, paru, dan darah.

```visual
{"id": "alur", "jenis": "skema", "judul": "Dua fase: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sukar dibuang\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Obat lipofil</text></g><g data-tip=\"tambah gugus\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fase I</text></g><g data-tip=\"gabung, buang\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fase II</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Arah umum"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sukar dibuang\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Obat lipofil</text></g><g data-tip=\"tambah gugus\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fase I</text></g><g data-tip=\"gabung, buang\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fase II</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Tertahan di lemak"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sukar dibuang\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Obat lipofil</text></g><g data-tip=\"tambah gugus\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fase I</text></g><g data-tip=\"gabung, buang\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fase II</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Oksidasi dll"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sukar dibuang\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Obat lipofil</text></g><g data-tip=\"tambah gugus\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fase I</text></g><g data-tip=\"gabung, buang\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fase II</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Larut air"]}]}
```

Metabolisme bukan selalu pematian. Hasilnya dapat tidak aktif, sama aktif, lebih aktif, atau beracun. Karena itu mengetahui jalur metabolisme obat adalah dasar untuk memahami interaksi, perbedaan antar pasien, dan sebagian toksisitas.

```visual
{"id": "lintas", "jenis": "alur", "judul": "Metabolisme lintas pertama", "langkah": [{"t": "Diserap di usus", "d": "", "nada": "info"}, {"t": "Lewat vena porta", "d": "", "nada": "warn"}, {"t": "Hati memetabolisme", "d": "", "nada": "bad"}, {"t": "Sisa masuk peredaran", "d": "bioavailabilitas", "nada": "good"}]}
```

Obat yang diminum melewati hati sebelum beredar. Bila hati memecahnya banyak pada lintasan pertama, hanya sedikit yang sampai ke sirkulasi sehingga dosis oral jauh lebih besar dari dosis suntik, atau obat diberikan lewat rute lain.

Cara berpikir yang berguna: tanyakan untuk setiap obat apa yang terjadi padanya setelah diserap, siapa yang mengubahnya, menjadi apa, dan apa yang bisa mengganggu proses itu. Empat pertanyaan itu menjelaskan sebagian besar interaksi yang penting dan banyak perbedaan respons antar pasien.

```visual
{"id": "nasib", "jenis": "banding", "judul": "Nasib metabolit", "baris": ["Contoh"], "panel": [{"judul": "Tidak aktif", "nilai": ["sebagian besar konjugat"], "nada": "good"}, {"judul": "Aktif", "nilai": ["nordiazepam, morfin-6-glukuronida"], "nada": "warn"}, {"judul": "Beracun", "nilai": ["NAPQI"], "nada": "bad"}]}
```

Metabolit aktif dapat memperpanjang efek jauh melampaui waktu paruh obat asal. Pada pasien dengan gangguan ginjal, metabolit yang seharusnya dibuang lewat urine dapat menumpuk walaupun obat asalnya dimetabolisme normal di hati. Karena itu fungsi ginjal tetap diperhatikan bahkan untuk obat yang eliminasinya lewat metabolisme.

Sebagai gambaran, bayangkan dua orang minum obat yang sama dengan dosis yang sama. Orang pertama memiliki enzim yang bekerja cepat, orang kedua lambat. Setelah seminggu, kadar obat di darah keduanya bisa berbeda beberapa kali lipat. Bila obat itu sempit terapi, yang satu mungkin tidak merasakan manfaat sementara yang lain keracunan.

Perbedaan seperti itu tidak selalu berasal dari gen. Penyakit, usia, makanan, rokok, alkohol, dan obat lain ikut menentukan. Asap rokok, misalnya, menginduksi enzim tertentu sehingga berhenti merokok dapat menaikkan kadar obat yang dimetabolisme enzim tersebut.

Bab ini tidak meminta hafalan seluruh reaksi. Yang penting adalah pola: gugus apa yang rentan, enzim apa yang biasanya bekerja, dan apakah hasilnya lebih atau kurang aktif. Dengan pola itu, obat baru pun dapat ditebak perilakunya, lalu dikonfirmasi pada sumber resmi.

Pola berikutnya adalah arah interaksi. Sebelum menyimpulkan, tentukan dua hal: obat mana yang substrat, dan obat mana yang mengubah enzim. Menukar keduanya memberi kesimpulan terbalik.

Satu lagi yang perlu diingat sejak awal: metabolisme adalah proses dengan kapasitas. Pada dosis lazim sebagian besar obat dibersihkan sebanding dengan kadarnya, tetapi beberapa obat, seperti fenitoin atau alkohol, dapat menjenuhkan enzimnya sehingga sedikit tambahan dosis menaikkan kadar secara tidak sebanding.

## Reaksi fase satu

```visual
{"id": "fase1", "jenis": "banding", "judul": "Reaksi fase I", "baris": ["Contoh"], "panel": [{"judul": "Oksidasi", "nilai": ["hidroksilasi, dealkilasi"], "nada": "warn"}, {"judul": "Reduksi", "nilai": ["gugus nitro, keto"], "nada": "info"}, {"judul": "Hidrolisis", "nilai": ["ester, amida"], "nada": "good"}]}
```

**Fase I** menambah atau membuka gugus fungsi seperti hidroksil atau amina melalui oksidasi, reduksi, atau hidrolisis. Oksidasi oleh sitokrom P450 adalah yang paling banyak, misalnya menambah hidroksil pada cincin atau membuang gugus metil dari nitrogen.

Fase I sering membuat molekul sedikit lebih polar sekaligus menyiapkan tempat untuk konjugasi. Hasilnya tidak selalu tidak aktif. Diazepam, misalnya, menghasilkan metabolit aktif yang bekerja lama.

Hidrolisis ester oleh esterase sangat cepat di plasma dan hati. Sifat ini dimanfaatkan untuk membuat obat yang sengaja cepat hilang, atau untuk mengaktifkan prodrug berbentuk ester.

Dealkilasi membuang gugus alkil dari nitrogen atau oksigen, sehingga amina tersier menjadi sekunder. Deaminasi mengubah amina menjadi aldehida. Sulfur dapat dioksidasi menjadi sulfoksida. Semua ini menunjukkan bahwa struktur suatu obat memberi petunjuk tentang titik yang akan diserang.

Selain sitokrom, ada enzim lain yang penting, misalnya monoamin oksidase untuk amina, alkohol dan aldehida dehidrogenase untuk alkohol, serta xantin oksidase untuk sebagian purin. Penghambat xantin oksidase dapat menaikkan kadar merkaptopurin secara berbahaya, sehingga dosisnya harus disesuaikan.

Reduksi terjadi pada gugus nitro dan azo, sering oleh bakteri usus. Itulah sebabnya beberapa obat tertentu baru aktif di usus besar, dan antibiotik yang mengubah bakteri usus dapat mengubah hasilnya.

```visual
{"id": "hati", "jenis": "alur", "judul": "Saat fungsi hati turun", "langkah": [{"t": "Enzim dan aliran darah turun", "d": "", "nada": "warn"}, {"t": "Obat tertahan", "d": "kadar naik", "nada": "bad"}, {"t": "Prodrug kurang aktif", "d": "", "nada": "info"}, {"t": "Sesuaikan dosis, pantau", "d": "", "nada": "good"}]}
```

Tempat reaksi di dalam sel juga berbeda. Sitokrom P450 berada di membran retikulum endoplasma halus, sedangkan banyak enzim konjugasi ada di sitosol atau membran. Kedekatan ini membuat hasil oksidasi dapat segera disambung konjugat.

Makanan juga dapat mengubah metabolisme. Sayuran cruciferous dan daging panggang dapat menginduksi sebagian enzim, sedangkan puasa panjang mengurangi cadangan yang dibutuhkan konjugasi. Pengaruhnya biasanya lebih kecil daripada obat, tetapi bermakna pada obat tertentu.

Hidrolisis amida umumnya lebih lambat daripada ester, sehingga mengganti ester dengan amida adalah cara klasik memperpanjang kerja. Itulah salah satu alasan utama mengapa sebagian obat anestetik lokal golongan amida bertahan lebih lama daripada golongan ester, yang cepat dipecah di plasma.

## Reaksi fase dua

```visual
{"id": "fase2", "jenis": "banding", "judul": "Reaksi fase II", "baris": ["Gugus yang ditambah"], "panel": [{"judul": "Glukuronidasi", "nilai": ["asam glukuronat, paling banyak"], "nada": "good"}, {"judul": "Sulfasi", "nilai": ["sulfat"], "nada": "info"}, {"judul": "Asetilasi", "nilai": ["asetil, ada tipe lambat"], "nada": "warn"}, {"judul": "Glutation", "nilai": ["pelindung dari elektrofil"], "nada": "bad"}]}
```

**Fase II** menggabungkan molekul dengan zat tubuh yang polar atau besar. Glukuronidasi paling banyak dipakai dan hasilnya larut air sehingga keluar lewat urine atau empedu. Sebagian konjugat yang masuk empedu dipecah bakteri usus sehingga obat diserap lagi, disebut sirkulasi enterohepatik.

Bayi baru lahir memiliki kemampuan glukuronidasi yang belum matang, sehingga obat tertentu seperti kloramfenikol dapat menumpuk. Asetilasi bervariasi antar orang, sehingga isoniazid dan beberapa obat lain dibersihkan cepat oleh sebagian orang dan lambat oleh sebagian lain.

Konjugasi glutation mengikat zat elektrofil yang berbahaya. Cadangan glutation terbatas dan dapat habis bila dosis terlalu besar atau pada kondisi gizi buruk.

Kapasitas konjugasi besar tetapi tidak tanpa batas. Ketika jalur sulfasi jenuh, lebih banyak obat dialihkan ke jalur lain. Perpindahan jalur inilah yang membuat dosis berlebih menghasilkan komposisi metabolit yang berbeda dari dosis biasa.

```visual
{"id": "usia", "jenis": "pasangan", "judul": "Kelompok dan metabolisme", "pasangan": [{"a": "Neonatus", "b": "konjugasi belum matang"}, {"a": "Anak", "b": "sering lebih cepat per kg"}, {"a": "Lansia", "b": "aliran hati menurun"}, {"a": "Penyakit hati", "b": "kapasitas berkurang"}, {"a": "Gizi buruk", "b": "glutation menipis"}]}
```

Metilasi dan konjugasi asam amino juga termasuk fase II. Tidak semua konjugat menjadi tidak aktif; morfin-6-glukuronida misalnya aktif dan dapat menumpuk pada gangguan ginjal.

Sirkulasi enterohepatik memperpanjang keberadaan obat. Antibiotik yang menekan bakteri usus dapat mengurangi pemecahan konjugat sehingga sebagian obat lebih cepat terbuang, walaupun dampak klinisnya bervariasi antar obat.

Contoh hitung waktu: bila waktu paruh obat 4 jam dan setelah penghambatan menjadi 12 jam, waktu untuk mencapai kadar tunak juga memanjang kira-kira tiga kali, sehingga gejala toksik dapat baru muncul beberapa hari setelah obat penghambat dimulai.

Glukuronidasi juga dapat diinduksi dan dihambat oleh obat lain. Karena itu interaksi tidak hanya milik sitokrom, walaupun sitokrom paling sering dibahas. Contoh yang dikenal adalah perubahan kadar lamotrigin saat digabung dengan obat tertentu yang memengaruhi konjugasinya.

## Enzim sitokrom

```visual
{"id": "cyp", "jenis": "banding", "judul": "Enzim CYP utama", "baris": ["Contoh substrat"], "panel": [{"judul": "3A4", "nilai": ["banyak obat: simvastatin, midazolam"], "nada": "warn"}, {"judul": "2D6", "nilai": ["kodein, sebagian penyekat beta"], "nada": "info"}, {"judul": "2C9", "nilai": ["warfarin S, fenitoin"], "nada": "good"}, {"judul": "2C19", "nilai": ["klopidogrel, PPI"], "nada": "bad"}]}
```

**Sitokrom P450** adalah keluarga enzim yang mengandung heme. Sebagian kecil isoform menangani sebagian besar obat, terutama 3A4. Obat dapat menjadi substrat, penghambat, atau induktor.

```visual
{"id": "pengaruh", "jenis": "pasangan", "judul": "Pengubah aktivitas CYP", "pasangan": [{"a": "Rifampisin", "b": "induktor kuat"}, {"a": "Karbamazepin", "b": "induktor"}, {"a": "Ketokonazol", "b": "penghambat 3A4"}, {"a": "Klaritromisin", "b": "penghambat poten antibiotik"}, {"a": "Jus grapefruit", "b": "penghambat di dinding usus"}]}
```

Penghambat menaikkan kadar substrat dengan cepat, sering dalam hitungan dosis. Induktor menambah jumlah enzim sehingga kadar substrat turun, dan efeknya muncul serta hilang secara bertahap dalam hari hingga minggu.

```visual
{"id": "poli", "jenis": "tahap", "judul": "Kecepatan metabolisme genetik", "tahap": [{"label": "1", "judul": "Lambat", "nada": "bad", "butir": ["kadar obat tinggi"]}, {"label": "2", "judul": "Sedang", "nada": "warn", "butir": ["di antara"]}, {"label": "3", "judul": "Normal", "nada": "good", "butir": ["standar"]}, {"label": "4", "judul": "Ultracepat", "nada": "info", "butir": ["kadar rendah"]}]}
```

Variasi genetik membuat sebagian orang pemetabolisme lambat dan sebagian ultracepat. Akibatnya bisa berlawanan tergantung obat aktif atau prodrug. Untuk obat aktif, pemetabolisme lambat mendapat kadar tinggi. Untuk prodrug, ia mendapat sedikit bentuk aktif.

```visual
{"id": "kalk_t", "jenis": "kalkulator", "judul": "Kadar setelah n waktu paruh", "input": [{"k": "c", "l": "Kadar awal", "v": 100, "u": ""}, {"k": "n", "l": "Jumlah paruh", "v": 3, "u": ""}], "langkah": [], "hasil": {"l": "Sisa", "f": "c/pow(2,n)", "u": "", "catatan": "Model orde satu."}, "contoh": [{"nama": "lain", "nilai": {"c": 80, "n": 2}}]}
```

Perubahan klirens mengubah waktu paruh. Bila waktu paruh memanjang karena penghambatan, kadar tunak naik dan butuh waktu lebih lama untuk tercapai.

```visual
{"id": "induksi", "jenis": "alur", "judul": "Saat induktor dihentikan", "langkah": [{"t": "Enzim berlebih", "d": "", "nada": "info"}, {"t": "Kembali normal bertahap", "d": "", "nada": "warn"}, {"t": "Kadar substrat naik", "d": "", "nada": "bad"}, {"t": "Turunkan dosis, pantau", "d": "", "nada": "good"}]}
```

Interaksi paling berbahaya melibatkan obat sempit terapi seperti warfarin, siklosporin, dan sebagian antiepilepsi. Perubahan kecil kadar dapat berarti perdarahan, penolakan organ, atau kejang. Pada obat seperti ini setiap tambahan atau penghentian obat lain perlu disertai pemantauan.

Penghambatan dapat bersifat reversibel atau berbasis mekanisme, yaitu enzim dirusak oleh metabolit sehingga efeknya bertahan sampai enzim baru dibuat, misalnya pada sebagian makrolida. Lama interaksi jenis ini lebih panjang daripada lama obat penghambatnya berada di darah.

Untuk memperkirakan dampak, dilihat seberapa besar bagian eliminasi substrat yang lewat enzim itu. Bila hampir seluruhnya lewat satu enzim, penghambatan menaikkan kadar berkali lipat, sedangkan bila ada banyak jalur, dampaknya kecil.

Selain menghambat atau menginduksi, obat dapat bersaing sebagai substrat pada enzim yang sama. Dampaknya paling terasa bila salah satu obat diberikan dalam dosis tinggi sehingga enzim sibuk. Dokumen interaksi biasanya menilai kekuatan penghambat dari seberapa besar kenaikan paparan substrat uji.

Jamu dan suplemen tidak boleh dilupakan. Ekstrak St. John's wort adalah induktor yang dikenal dan dapat menurunkan kadar kontrasepsi hormonal, obat imunosupresan, serta antiretroviral sampai tidak efektif.

Pada obat bertindak sebagai substrat enzim yang sama, perlu dibedakan antara persaingan sesaat dan penghambatan nyata. Persaingan sesaat hanya berarti pada kadar sangat tinggi, sedangkan penghambat poten berdampak pada dosis biasa.

Transporter di membran sel hati juga turut menentukan apakah obat sampai ke enzim. Obat yang harus dibawa masuk ke sel hati oleh pengangkut dapat menumpuk di darah bila pengangkut itu dihambat, walaupun enzimnya sendiri bekerja normal.

## Metabolit reaktif

Sebagian metabolisme menghasilkan zat yang sangat reaktif, misalnya kuinon-imina atau epoksida, yang dapat menempel pada protein dan merusak sel. Perlindungan tubuh berupa glutation dan enzim detoksifikasi.

```visual
{"id": "reaktif", "jenis": "alur", "judul": "Parasetamol dosis berlebih", "langkah": [{"t": "Sebagian dioksidasi jadi NAPQI", "d": "CYP2E1", "nada": "warn"}, {"t": "Glutation menetralkan", "d": "bila cukup", "nada": "good"}, {"t": "Glutation habis", "d": "", "nada": "bad"}, {"t": "Kerusakan hati, beri N-asetilsistein", "d": "", "nada": "bad"}]}
```

Parasetamol pada dosis biasa terutama diglukuronidasi dan disulfasi. Sebagian kecil diubah menjadi NAPQI yang dinetralkan glutation. Pada dosis berlebih, jalur utama jenuh, NAPQI bertambah, dan glutation habis. N-asetilsistein memulihkan cadangan sehingga sangat bermanfaat bila diberikan cepat.

```visual
{"id": "kalk_para", "jenis": "kalkulator", "judul": "Dosis parasetamol per kg", "input": [{"k": "d", "l": "Dosis total", "v": 9000, "u": "mg"}, {"k": "b", "l": "Berat badan", "v": 60, "u": "kg"}], "langkah": [], "hasil": {"l": "mg/kg", "f": "d/b", "u": "", "catatan": "Nilai waspada perlu pedoman."}, "contoh": [{"nama": "lain", "nilai": {"d": 4000, "b": 50}}]}
```

Keracunan parasetamol sering tampak ringan pada hari pertama sebelum kerusakan hati muncul, sehingga pasien yang minum dosis berlebih perlu segera diperiksa walaupun merasa baik.

Pertimbangan reaktivitas masuk ke desain obat. Gugus yang cenderung menghasilkan metabolit reaktif diganti atau dibatasi, dan dosis obat yang rendah umumnya menurunkan risiko.

Epoksida terbentuk saat cincin aromatik dioksidasi dan biasanya cepat diubah oleh enzim epoksida hidrolase atau glutation. Bila keduanya kewalahan, epoksida dapat menempel pada protein atau DNA. Sebagian reaksi hipersensitivitas obat juga diduga berasal dari metabolit reaktif yang mengubah protein tubuh sehingga dikenali sebagai asing.

Faktor yang menambah risiko parasetamol antara lain konsumsi alkohol menahun, puasa lama, dan pemakaian obat yang menginduksi enzim. Obat bebas gabungan untuk flu sering mengandung parasetamol sehingga jumlah harian mudah terlampaui tanpa disadari.

Kerusakan hati karena parasetamol dinilai dari waktu sejak minum dan kadar obat di darah. Kadar diplot pada grafik keputusan untuk menentukan perlunya penawar. Bila waktu minum tidak diketahui atau pemakaian berulang, tata laksana mengikuti protokol yang berbeda dan lebih berhati-hati.

Pencegahan keracunan parasetamol sederhana tetapi sering gagal: baca kandungan semua obat, jumlahkan dosis dari seluruh sumber, patuhi jarak minum, dan simpan obat jauh dari jangkauan anak.

Tidak semua kerusakan akibat metabolit reaktif dapat diperkirakan dari struktur. Banyak kejadian jarang baru muncul setelah obat dipakai luas, sehingga pelaporan efek samping tetap menjadi bagian penting dari keamanan obat.

## Prodrug

```visual
{"id": "prodrug", "jenis": "skema", "judul": "Prodrug: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"belum aktif\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Prodrug</text></g><g data-tip=\"memotong\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Enzim</text></g><g data-tip=\"bekerja\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Obat aktif</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Dari tidak aktif"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"belum aktif\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Prodrug</text></g><g data-tip=\"memotong\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Enzim</text></g><g data-tip=\"bekerja\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Obat aktif</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Dirancang"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"belum aktif\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Prodrug</text></g><g data-tip=\"memotong\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Enzim</text></g><g data-tip=\"bekerja\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Obat aktif</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Esterase atau CYP"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"belum aktif\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Prodrug</text></g><g data-tip=\"memotong\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Enzim</text></g><g data-tip=\"bekerja\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Obat aktif</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Efek muncul"]}]}
```

**Prodrug** adalah bentuk yang tidak aktif atau kurang aktif yang diubah tubuh menjadi obat aktif. Tujuannya beragam, dari memperbaiki penyerapan sampai mengarahkan kerja.

```visual
{"id": "tujuan", "jenis": "pasangan", "judul": "Tujuan prodrug", "pasangan": [{"a": "Serap lebih baik", "b": "valasiklovir"}, {"a": "Kurangi iritasi", "b": "ester"}, {"a": "Tepat sasaran", "b": "aktif di sel target"}, {"a": "Lama kerja", "b": "lepas lambat"}, {"a": "Rasa dan stabil", "b": "ester tak pahit"}]}
```

```visual
{"id": "contoh", "jenis": "banding", "judul": "Contoh prodrug", "baris": ["Aktif menjadi"], "panel": [{"judul": "Enalapril", "nilai": ["enalaprilat"], "nada": "info"}, {"judul": "Kodein", "nilai": ["morfin lewat 2D6"], "nada": "warn"}, {"judul": "Klopidogrel", "nilai": ["metabolit aktif lewat 2C19"], "nada": "bad"}, {"judul": "Levodopa", "nilai": ["dopamin di otak"], "nada": "good"}]}
```

Enalapril diserap lebih baik daripada enalaprilat. Valasiklovir memberi kadar asiklovir lebih tinggi. Kodein menjadi morfin sehingga efeknya bergantung pada 2D6: pemetabolisme ultracepat dapat menerima morfin berlebih, yang berbahaya pada anak, sedangkan pemetabolisme lambat hampir tidak mendapat pereda nyeri.

```visual
{"id": "blok", "jenis": "pasangan", "judul": "Strategi desain metabolisme", "pasangan": [{"a": "Blok titik rentan", "b": "fluor, metil"}, {"a": "Ganti ester", "b": "amida lebih tahan"}, {"a": "Obat lunak", "b": "dibuat cepat tidak aktif"}, {"a": "Ganti gugus alert", "b": "kurangi reaktif"}, {"a": "Penghambat enzim", "b": "klavulanat"}]}
```

Kebalikan prodrug adalah obat lunak, yaitu obat aktif yang sengaja dibuat cepat tidak aktif setelah bekerja di tempatnya, misalnya sebagian kortikosteroid kulit atau penyekat beta kerja sangat singkat. Strategi lain melindungi obat dari enzim perusak, seperti klavulanat yang menghambat beta-laktamase.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Metabolit berbahaya?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Prodrug butuh enzim tertentu?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Cek genetik atau interaksi enzim", "alasan": "Efek bisa gagal.", "nada": "warn"}, "c": {"tanya": "Metabolit reaktif?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Pantau organ, batasi dosis", "alasan": "Perlindungan.", "nada": "bad"}, "e": {"hasil": "Pantau interaksi enzim", "alasan": "Kadar obat.", "nada": "good"}}}
```

> [!klinis] Tanyakan obat lain
> Obat bebas, jamu, dan jus tertentu dapat mengubah enzim dan kadar obat resep.

> [!warning] Parasetamol berlebih
> Sering tanpa gejala awal; jangan tunggu kuning untuk memeriksakan diri.

Ester adalah pilihan klasik prodrug karena mudah dipecah esterase yang ada di mana-mana. Prodrug juga dapat memakai transporter, seperti valasiklovir yang memanfaatkan pembawa peptida di usus. Ada pula prodrug yang hanya aktif di sel terinfeksi karena dibutuhkan enzim virus, contohnya asiklovir yang difosforilasi pertama kali oleh timidin kinase virus.

Kekurangan prodrug adalah bergantung pada enzim aktivator. Bila enzim itu lemah karena genetik, penyakit, atau interaksi, obat bisa gagal. Laju konversi juga menentukan kadar puncak, sehingga konversi yang terlalu lambat membuat kerja tertunda.

Prodrug juga dipakai untuk menutupi rasa pahit, memperbaiki stabilitas, atau membuat sediaan suntik yang tahan lama. Ester asam lemak pada antipsikotik suntik melepas obat perlahan selama berminggu-minggu dari jaringan.

Pemilihan prodrug mengikuti masalah yang ingin diselesaikan. Bila masalahnya penyerapan, dipilih gugus yang menambah lipofilisitas. Bila masalahnya iritasi lambung atau rasa, dipilih gugus yang menutup bagian penyebabnya.

Sebuah contoh menarik adalah obat yang menjadi aktif hanya setelah melewati hati. Bila penyakit hati berat, pasien dapat menerima efek yang lebih kecil dari yang diharapkan, sekaligus menumpuk bentuk asal yang belum diubah.

## Penerapan: kembali ke klopidogrel

Klopidogrel adalah prodrug yang perlu diaktifkan terutama oleh CYP2C19. Omeprazol dapat menghambat enzim ini, dan sebagian orang secara genetik pemetabolisme lambat, sehingga metabolit aktif berkurang dan trombosit tidak cukup dihambat. Dokter dapat mempertimbangkan antiplatelet lain atau pelindung lambung yang interaksinya lebih kecil.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: klopidogrel tak bekerja", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Pasien pasca stent memakai klopidogrel dan omeprazol, terjadi trombosis. Kemungkinan penyebab paling relevan?", "opsi": [{"t": "Aktivasi 2C19 terhambat atau pasien pemetabolisme lambat", "ke": "b"}, {"t": "Klopidogrel sudah aktif sejak diminum", "ke": "x1"}, {"t": "Omeprazol menambah efek", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Klopidogrel prodrug.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Justru dapat menghambat 2C19.", "nada": "bad"}, "b": {"tanya": "Langkah yang tepat?", "opsi": [{"t": "Dokter menilai ganti antiplatelet atau pelindung lambung lain", "ke": "c"}, {"t": "Gandakan klopidogrel sendiri", "ke": "x3"}]}, "x3": {"hasil": "Keliru", "alasan": "Berbahaya.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Evaluasi terapi bersama.", "nada": "good"}}}
```

Penting pula memeriksa kepatuhan, waktu minum, dan penyebab lain trombosis seperti masalah teknis stent. Uji fungsi trombosit atau genetik dapat membantu pada situasi tertentu, tetapi keputusan tetap klinis dan menyeluruh.

Pemberian informasi yang baik kepada pasien mencakup alasan mengapa obat ini tidak boleh digabung sembarangan.

Dengan memahami jalur ini, penyesuaian dosis menjadi keputusan yang beralasan, bukan sekadar mengurangi setengah secara otomatis.

## Sudut Dokter

Dokter memikirkan enzim saat obat gagal atau beracun, mengenali obat sempit terapi, menimbang pemeriksaan genetik pada situasi tertentu, serta menyesuaikan dosis pada gangguan hati.

Obat yang berpotensi berinteraksi tidak selalu harus dihentikan. Sering cukup menyesuaikan dosis, memberi jarak pemantauan lebih rapat, atau memilih obat lain dalam golongan yang jalur metabolismenya berbeda.

Daftar obat lengkap pasien menjadi alat paling sederhana untuk mencegah interaksi.

## Sudut Apoteker

Apoteker memeriksa interaksi enzim pada setiap resep, menyarankan pengganti bila perlu, mengingatkan dosis maksimum parasetamol termasuk dari obat gabungan, dan mencatat obat bebas pasien.

## Pola kasus high-yield {highyield}

- Fase I menambah gugus, fase II menggabung.
- 3A4 paling banyak.
- Induktor lambat, penghambat cepat.
- NAPQI dan glutation.
- Prodrug butuh enzim.
- Kodein dan 2D6.

## Flashcard {kartu}

- [reaksi fase satu] Apa reaksi fase satu utama? :: Oksidasi, reduksi, hidrolisis
- [reaksi fase satu] Apa enzim oksidasi fase satu? :: Sitokrom P450 (CYP)
- [reaksi fase satu] Apa tempat metabolisme obat utama? :: Hati (organ hepar)
- [reaksi fase satu] Apa enzim pemecah ester obat? :: Esterase plasma hati
- [reaksi fase satu] Apa contoh metabolit aktif lama? :: Metabolit aktif diazepam
- [reaksi fase satu] Apa tujuan umum metabolisme obat? :: Lebih polar dibuang
- [reaksi fase satu] Apa nama metabolisme sebelum sirkulasi? :: Metabolisme lintas pertama
- [reaksi fase satu] Apa hasil metabolisme selalu mati? :: Tidak, bisa aktif
- [reaksi fase dua] Apa reaksi fase dua terbanyak? :: Glukuronidasi (asam glukuronat)
- [reaksi fase dua] Apa arah keluar konjugat larut? :: Urine atau empedu
- [reaksi fase dua] Apa daur obat lewat empedu? :: Sirkulasi enterohepatik (daur)
- [reaksi fase dua] Apa obat bahaya bayi baru? :: Kloramfenikol (bayi abu)
- [reaksi fase dua] Apa obat asetilasi bervariasi genetik? :: Isoniazid (obat TBC)
- [reaksi fase dua] Apa pelindung dari zat elektrofil? :: Glutation (tripeptida pelindung)
- [reaksi fase dua] Apa sifat hasil konjugasi umumnya? :: Lebih larut air
- [reaksi fase dua] Apa sulfasi menambah gugus apa? :: Gugus sulfat polar
- [enzim sitokrom] Apa isoform CYP paling banyak? :: CYP3A4 (tiga A empat)
- [enzim sitokrom] Apa induktor kuat klasik enzim? :: Rifampisin (antibiotik TB)
- [enzim sitokrom] Apa jus penghambat enzim usus? :: Jus grapefruit (jeruk)
- [enzim sitokrom] Apa enzim aktivasi klopidogrel utama? :: CYP2C19 (dua C)
- [enzim sitokrom] Apa enzim aktivasi kodein morfin? :: CYP2D6 (dua D)
- [enzim sitokrom] Apa enzim utama warfarin S? :: CYP2C9 (dua C)
- [enzim sitokrom] Apa kecepatan efek induktor enzim? :: Bertahap hari minggu
- [enzim sitokrom] Apa inti logam enzim CYP? :: Heme (besi)
- [metabolit reaktif] Apa metabolit beracun dari parasetamol? :: NAPQI (kuinon imina)
- [metabolit reaktif] Apa penawar keracunan parasetamol utama? :: N-asetilsistein (NAC)
- [metabolit reaktif] Apa cadangan yang habis overdosis? :: Glutation hati habis
- [metabolit reaktif] Apa gejala awal keracunan parasetamol? :: Sering ringan minimal
- [metabolit reaktif] Apa organ korban overdosis parasetamol? :: Hati (nekrosis hepatik)
- [metabolit reaktif] Apa contoh metabolit reaktif lain? :: Epoksida (cincin reaktif)
- [metabolit reaktif] Apa cara desain turunkan risiko? :: Ganti gugus pemicu
- [metabolit reaktif] Apa pengaruh dosis rendah obat? :: Risiko reaktif turun
- [prodrug] Apa arti prodrug secara sederhana? :: Bentuk belum aktif
- [prodrug] Apa bentuk aktif dari enalapril? :: Enalaprilat (asam aktif)
- [prodrug] Apa bentuk aktif dari valasiklovir? :: Asiklovir (antivirus herpes)
- [prodrug] Apa bahan diubah jadi dopamin? :: Levodopa (masuk otak)
- [prodrug] Apa obat lawan konsep prodrug? :: Obat lunak (soft)
- [prodrug] Apa penghambat pelindung penisilin umum? :: Klavulanat (beta-laktamase)
- [prodrug] Apa risiko kodein pemetabolisme cepat? :: Kelebihan morfin berbahaya
- [prodrug] Apa keuntungan ester pada obat? :: Serap membran lebih
