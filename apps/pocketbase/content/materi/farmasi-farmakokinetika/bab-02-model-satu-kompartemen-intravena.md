<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan asumsi model satu kompartemen dan kinetika orde satu.
- Menghitung volume distribusi, klirens, konstanta eliminasi, dan waktu paruh dari data kadar.
- Mengolah data urin menjadi konstanta eliminasi dan klirens ginjal.
- Menghitung dosis muatan, laju rumatan, dan koreksi dosis pada ginjal yang lemah.
- Mengenali kapan model ini tidak lagi layak dipakai.

## Kasus pembuka

Pak Darto, 70 tahun, berat 60 kg, menerima 400 mg obat K secara intravena cepat. Obat K adalah obat rekaan untuk latihan. Empat jam kemudian kadar plasmanya 10 mg/L, dan pada jam ke-12 tinggal 2,5 mg/L. Dokter bertanya kepada apoteker: kapan dosis berikutnya aman diberikan, dan berapa banyak?

Pertanyaan itu tidak bisa dijawab dengan melihat dua angka saja. Kita perlu tahu seberapa luas obat menyebar, seberapa cepat tubuh membuangnya, dan bagaimana kedua hal itu membentuk kurva kadar. Bab ini membangun jawabannya sedikit demi sedikit, lalu kembali ke Pak Darto di akhir.

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Satu kompartemen IV", "d": "dari kurva ke dosis", "anak": [{"t": "Dasar", "d": "model dan orde satu", "anak": [{"t": "Asumsi"}, {"t": "k"}]}, {"t": "V", "d": "ruang semu", "anak": [{"t": "C0"}, {"t": "Loading"}]}, {"t": "CL", "d": "daya bersih", "anak": [{"t": "AUC"}, {"t": "Rumatan"}]}, {"t": "t½", "d": "kecepatan turun", "anak": [{"t": "CL dan V"}]}, {"t": "Urin", "d": "tanpa darah", "anak": [{"t": "Laju"}, {"t": "ARE"}]}, {"t": "Dosis", "d": "klinik", "anak": [{"t": "CrCl"}]}]}}
```

Farmakokinetika menjelaskan apa yang dilakukan tubuh terhadap obat, yaitu perjalanan kadar obat seiring waktu. Untuk bisa menghitung perjalanan itu, tubuh disederhanakan menjadi model. Model paling sederhana menganggap tubuh sebagai satu wadah yang langsung tercampur rata, dengan obat masuk sekaligus lewat pembuluh vena. Karena tidak ada tahap penyerapan, semua perubahan kadar setelah suntikan berasal dari pembuangan. Itu membuat model ini tempat belajar yang paling bersih.

Urutan bab mengikuti logika. Pertama asumsi modelnya, lalu dua parameter yang berdiri sendiri, yaitu volume distribusi dan klirens. Dari keduanya lahir konstanta eliminasi dan waktu paruh. Sesudah itu kita belajar membaca parameter dari sampel darah maupun urin, lalu memakainya untuk merancang dosis.

## Model satu kompartemen dan orde satu

Sebelum menghitung apa pun, sepakati dulu apa yang dianggap benar. Kompartemen bukan organ tertentu. Ia adalah kumpulan jaringan yang kadarnya naik dan turun seirama dengan kadar plasma. Pada model satu kompartemen, seluruh tubuh dianggap satu kumpulan seperti itu. Kadar di jaringan tidak harus sama besar dengan kadar di plasma, tetapi perubahannya sebanding.

```visual
{"id": "kompartemen", "jenis": "skema", "judul": "Bagian model: ketuk tiap kotak", "panel": [{"judul": "Model", "svg": "<svg viewBox=\"0 0 360 145\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"D: seluruh dosis masuk seketika, tanpa tahap absorpsi\"><rect x=\"20\" y=\"40\" width=\"80\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"60.0\" y=\"67.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dosis IV</text></g><path d=\"M102 63 L128 63\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"128,63 121.7,66.0 121.7,60.0\" fill=\"var(--muted)\"/><g data-tip=\"Satu kompartemen: distribusi dianggap seketika. V menghubungkan jumlah dengan kadar\"><ellipse cx=\"185\" cy=\"63\" rx=\"52\" ry=\"40\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"185\" y=\"60.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tubuh</text><text x=\"185\" y=\"74.4\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">V, C</text></g><path d=\"M239 63 L265 63\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"265,63 258.7,66.0 258.7,60.0\" fill=\"var(--muted)\"/><g data-tip=\"k: fraksi obat yang hilang tiap satuan waktu (orde satu)\"><rect x=\"267\" y=\"40\" width=\"76\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"305.0\" y=\"60.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Keluar</text><text x=\"305.0\" y=\"74.4\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">k</text></g><text x=\"180\" y=\"128.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">jumlah di tubuh: A = V x C</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga bagian: masuk, ruang, keluar"]}, {"judul": "Dosis", "svg": "<svg viewBox=\"0 0 360 145\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"D: seluruh dosis masuk seketika, tanpa tahap absorpsi\"><rect x=\"20\" y=\"40\" width=\"80\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"60.0\" y=\"67.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dosis IV</text></g><path d=\"M102 63 L128 63\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"128,63 121.7,66.0 121.7,60.0\" fill=\"var(--muted)\"/><g data-tip=\"Satu kompartemen: distribusi dianggap seketika. V menghubungkan jumlah dengan kadar\"><ellipse cx=\"185\" cy=\"63\" rx=\"52\" ry=\"40\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"185\" y=\"60.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tubuh</text><text x=\"185\" y=\"74.4\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">V, C</text></g><path d=\"M239 63 L265 63\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"265,63 258.7,66.0 258.7,60.0\" fill=\"var(--muted)\"/><g data-tip=\"k: fraksi obat yang hilang tiap satuan waktu (orde satu)\"><rect x=\"267\" y=\"40\" width=\"76\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"305.0\" y=\"60.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Keluar</text><text x=\"305.0\" y=\"74.4\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">k</text></g><text x=\"180\" y=\"128.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">jumlah di tubuh: A = V x C</text></svg>", "tab": "Masuk", "nada": "good", "butir": ["IV bolus: F = 1, tanpa waktu absorpsi"]}, {"judul": "Ruang", "svg": "<svg viewBox=\"0 0 360 145\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"D: seluruh dosis masuk seketika, tanpa tahap absorpsi\"><rect x=\"20\" y=\"40\" width=\"80\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"60.0\" y=\"67.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dosis IV</text></g><path d=\"M102 63 L128 63\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"128,63 121.7,66.0 121.7,60.0\" fill=\"var(--muted)\"/><g data-tip=\"Satu kompartemen: distribusi dianggap seketika. V menghubungkan jumlah dengan kadar\"><ellipse cx=\"185\" cy=\"63\" rx=\"52\" ry=\"40\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"185\" y=\"60.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tubuh</text><text x=\"185\" y=\"74.4\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">V, C</text></g><path d=\"M239 63 L265 63\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"265,63 258.7,66.0 258.7,60.0\" fill=\"var(--muted)\"/><g data-tip=\"k: fraksi obat yang hilang tiap satuan waktu (orde satu)\"><rect x=\"267\" y=\"40\" width=\"76\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"305.0\" y=\"60.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Keluar</text><text x=\"305.0\" y=\"74.4\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">k</text></g><text x=\"180\" y=\"128.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">jumlah di tubuh: A = V x C</text></svg>", "tab": "Ruang", "nada": "info", "butir": ["V = A dibagi C"]}, {"judul": "Keluar", "svg": "<svg viewBox=\"0 0 360 145\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"D: seluruh dosis masuk seketika, tanpa tahap absorpsi\"><rect x=\"20\" y=\"40\" width=\"80\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"60.0\" y=\"67.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Dosis IV</text></g><path d=\"M102 63 L128 63\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"128,63 121.7,66.0 121.7,60.0\" fill=\"var(--muted)\"/><g data-tip=\"Satu kompartemen: distribusi dianggap seketika. V menghubungkan jumlah dengan kadar\"><ellipse cx=\"185\" cy=\"63\" rx=\"52\" ry=\"40\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"185\" y=\"60.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tubuh</text><text x=\"185\" y=\"74.4\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">V, C</text></g><path d=\"M239 63 L265 63\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"265,63 258.7,66.0 258.7,60.0\" fill=\"var(--muted)\"/><g data-tip=\"k: fraksi obat yang hilang tiap satuan waktu (orde satu)\"><rect x=\"267\" y=\"40\" width=\"76\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"305.0\" y=\"60.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Keluar</text><text x=\"305.0\" y=\"74.4\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">k</text></g><text x=\"180\" y=\"128.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">jumlah di tubuh: A = V x C</text></svg>", "tab": "Keluar", "nada": "warn", "butir": ["Laju keluar = k x A"]}]}
```

Ada tiga asumsi yang perlu diingat, sebab setiap hitungan di bab ini bergantung padanya.

```visual
{"id": "asumsi", "jenis": "banding", "judul": "Tiga asumsi model", "baris": ["Artinya", "Kalau dilanggar"], "panel": [{"judul": "Satu ruang", "nilai": ["distribusi seketika", "perlu model dua kompartemen (Bab 4)"], "nada": "info"}, {"judul": "Orde satu", "nilai": ["laju sebanding dengan jumlah", "kinetika jenuh (Bab 5)"], "nada": "warn"}, {"judul": "Parameter tetap", "nilai": ["V dan CL tidak berubah selama pengamatan", "hitung ulang bila kondisi pasien berubah"], "nada": "bad"}]}
```

Asumsi kedua paling berpengaruh. Pada **kinetika orde satu**, laju pembuangan sebanding dengan jumlah obat yang ada. Bila jumlah obat di tubuh 400 mg, yang hilang per jam lebih banyak daripada ketika tinggal 100 mg, tetapi persentasenya sama. Persamaannya ditulis sebagai laju eliminasi = k x A, dengan A jumlah obat di tubuh dan k konstanta eliminasi bersatuan per jam. Nilai k 0,1 per jam berarti sekitar sepersepuluh obat hilang tiap jam, sebagai gambaran sesaat. Untuk rentang waktu panjang, hitungannya memakai pangkat eksponen karena jumlah yang menjadi dasar terus mengecil.

```visual
{"id": "orde", "jenis": "banding", "judul": "Orde satu dibanding orde nol", "baris": ["Laju eliminasi", "Yang tetap per jam"], "panel": [{"judul": "Orde satu", "nilai": ["sebanding dengan kadar", "persentase yang hilang"], "nada": "good"}, {"judul": "Orde nol", "nilai": ["tidak bergantung kadar", "jumlah yang hilang"], "nada": "bad"}]}
```

Hasilnya adalah persamaan **C = C0 x e^(-kt)**. C0 ialah kadar sesaat sesudah suntikan, t waktu sejak suntikan, dan e bilangan dasar logaritma natural. Bila kedua sisi dilogaritmakan, diperoleh ln C = ln C0 - kt, yaitu persamaan garis lurus. Inilah sebabnya grafik kadar digambar pada sumbu logaritma.

```visual
{"id": "kurva-skema", "jenis": "skema", "judul": "Kurva yang sama, dua sumbu", "panel": [{"judul": "Sumbu biasa", "svg": "<svg viewBox=\"0 0 360 186\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M45 15 L45 150 L340 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45.0 26.2 L54.1 36.5 L63.1 45.9 L72.2 54.5 L81.2 62.5 L90.3 69.7 L99.4 76.4 L108.4 82.5 L117.5 88.1 L126.6 93.2 L135.6 97.9 L144.7 102.3 L153.8 106.2 L162.8 109.9 L171.9 113.2 L180.9 116.2 L190.0 119.0 L199.1 121.6 L208.1 124.0 L217.2 126.1 L226.2 128.1 L235.3 129.9 L244.4 131.6 L253.4 133.1 L262.5 134.5 L271.6 135.8 L280.6 137.0 L289.7 138.1 L298.8 139.1 L307.8 140.0 L316.9 140.8 L325.9 141.6 L335.0 142.3\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"190\" y=\"176.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">waktu (jam)</text><text x=\"14\" y=\"12.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"start\">C</text><g data-tip=\"jam ke-0: kadar 20 mg/L\"><circle cx=\"45.0\" cy=\"26.2\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\"/></g><text x=\"45.0\" y=\"163.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">0</text><g data-tip=\"jam ke-4: kadar 10 mg/L\"><circle cx=\"117.5\" cy=\"88.1\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\"/></g><text x=\"117.5\" y=\"163.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">4</text><g data-tip=\"jam ke-8: kadar 5 mg/L\"><circle cx=\"190.0\" cy=\"119.0\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\"/></g><text x=\"190.0\" y=\"163.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">8</text><g data-tip=\"jam ke-12: kadar 2,5 mg/L\"><circle cx=\"262.5\" cy=\"134.5\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\"/></g><text x=\"262.5\" y=\"163.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">12</text></svg>", "tab": "Sumbu biasa", "nada": "info", "butir": ["Melengkung: turun cepat saat kadar tinggi", "Ketuk titik: tiap 4 jam kadar tinggal setengah"]}, {"judul": "Sumbu logaritma", "svg": "<svg viewBox=\"0 0 360 186\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M45 15 L45 150 L340 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45.0 24.7 L54.1 28.3 L63.1 32.0 L72.2 35.6 L81.2 39.2 L90.3 42.8 L99.4 46.5 L108.4 50.1 L117.5 53.7 L126.6 57.3 L135.6 61.0 L144.7 64.6 L153.8 68.2 L162.8 71.8 L171.9 75.4 L180.9 79.1 L190.0 82.7 L199.1 86.3 L208.1 89.9 L217.2 93.6 L226.2 97.2 L235.3 100.8 L244.4 104.4 L253.4 108.1 L262.5 111.7 L271.6 115.3 L280.6 118.9 L289.7 122.6 L298.8 126.2 L307.8 129.8 L316.9 133.4 L325.9 137.0 L335.0 140.7\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"190\" y=\"176.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">waktu (jam)</text><text x=\"14\" y=\"12.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"start\">ln C</text><g data-tip=\"jam ke-0: kadar 20 mg/L\"><circle cx=\"45.0\" cy=\"24.7\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\"/></g><text x=\"45.0\" y=\"163.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">0</text><g data-tip=\"jam ke-4: kadar 10 mg/L\"><circle cx=\"117.5\" cy=\"53.7\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\"/></g><text x=\"117.5\" y=\"163.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">4</text><g data-tip=\"jam ke-8: kadar 5 mg/L\"><circle cx=\"190.0\" cy=\"82.7\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\"/></g><text x=\"190.0\" y=\"163.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">8</text><g data-tip=\"jam ke-12: kadar 2,5 mg/L\"><circle cx=\"262.5\" cy=\"111.7\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\"/></g><text x=\"262.5\" y=\"163.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">12</text></svg>", "tab": "Sumbu log", "nada": "good", "butir": ["Lurus: kemiringan ln C terhadap waktu = -k", "Dari garis inilah k dan C0 dibaca"]}]}
```

Dalam logaritma dasar sepuluh, garis yang sama berbunyi log C = log C0 - kt/2,303. Kemiringannya bukan -k melainkan -k/2,303. Kesalahan paling sering pada soal hitungan adalah lupa faktor 2,303 ini, atau sebaliknya memakainya padahal sudah memakai ln.

> [!warning] Cek dulu jenis logaritmanya
> Kemiringan grafik ln C terhadap waktu = -k. Kemiringan grafik log C terhadap waktu = -k/2,303. Tulis jenisnya di lembar hitung sebelum membagi.

## Volume distribusi

Sesudah suntikan, kita tahu persis berapa miligram masuk, tetapi yang diukur hanya kadar dalam plasma. Volume distribusi menjembatani keduanya: **V = jumlah obat di tubuh dibagi kadar plasma**. Pada waktu nol jumlah obat sama dengan dosis, sehingga V = D / C0.

Nilai V disebut **volume semu** karena tidak harus cocok dengan ruang nyata di tubuh. Bila obat banyak diikat jaringan, hanya sedikit yang tertinggal di plasma. Kadar terukur menjadi kecil, dan hasil pembagian menjadi besar, bisa ratusan liter pada orang yang badannya hanya 70 kg. Sebaliknya obat yang tertahan di pembuluh darah mempunyai V mendekati volume plasma, sekitar 0,04 L/kg atau kira-kira 3 liter.

```visual
{"id": "zonav", "jenis": "zona", "judul": "Membaca besar V (orang 70 kg)", "zona": [{"t": "Sekitar 3 L", "sub": "seukuran plasma", "nada": "info", "butir": ["tertahan di pembuluh darah", "molekul besar atau sangat terikat protein plasma"]}, {"t": "Belasan L", "sub": "seukuran cairan ekstrasel", "nada": "good", "butir": ["obat polar, sulit menembus sel"]}, {"t": "Sekitar 40 L", "sub": "seukuran air tubuh total", "nada": "warn", "butir": ["tersebar ke dalam dan luar sel"]}, {"t": "Ratusan L", "sub": "jauh melebihi badan", "nada": "bad", "butir": ["terikat kuat di jaringan", "kadar plasma sangat kecil"]}]}
```

Akibat praktisnya ada dua. Pertama, V menentukan berapa banyak obat yang dibutuhkan untuk segera mencapai suatu kadar. Kedua, V berubah bila komposisi tubuh berubah. Pasien dengan edema atau asites memberi ruang tambahan bagi obat yang larut air, sehingga dosis yang sama menghasilkan kadar awal lebih rendah. Pada dehidrasi terjadi kebalikannya. Orang yang sangat gemuk memberi ruang tambahan besar bagi obat yang larut lemak, tetapi kecil bagi obat yang larut air.

Volume distribusi tidak memberi tahu di mana obat itu berada. Angka 200 liter hanya berarti obat banyak meninggalkan plasma, entah ke lemak, otot, atau protein jaringan. Untuk menentukan lokasinya diperlukan data lain.

C0 sendiri jarang bisa diukur langsung, karena pencampuran butuh beberapa menit dan sampel tidak mungkin diambil pada detik nol. C0 diperoleh dengan memperpanjang garis ln C ke belakang sampai waktu nol.

```visual
{"id": "kvd", "jenis": "kalkulator", "judul": "Kalkulator volume distribusi", "input": [{"k": "D", "l": "Dosis IV", "v": 400, "u": "mg"}, {"k": "C", "l": "C0 hasil ekstrapolasi", "v": 20, "u": "mg/L"}, {"k": "bb", "l": "Berat badan", "v": 70, "u": "kg"}], "langkah": [{"k": "v", "l": "Volume distribusi", "f": "D/C", "u": "L"}], "hasil": {"l": "V per kg", "f": "D/C/bb", "u": "L/kg", "catatan": "Bandingkan dengan 0,04 L/kg (plasma)."}, "contoh": [{"nama": "obat yang banyak ke jaringan", "nilai": {"C": 1}}]}
```

```visual
{"id": "simulasi", "jenis": "simulasi", "model": "peluruhan", "judul": "Coba ubah dosis, V, dan t½"}
```

Coba naikkan V pada simulasi sambil mempertahankan dosis dan waktu paruh. Seluruh kurva turun, padahal bentuk penurunannya tidak berubah. Itu menunjukkan bahwa V mengatur tinggi kurva, bukan kecepatannya, selama waktu paruh ditahan tetap.

Contoh pasien: perempuan 50 kg mendapat 200 mg obat IV dan garis ekstrapolasi memberi C0 8 mg/L. V-nya 25 liter atau 0,5 L/kg. Bila ia datang lagi dengan asites dan V menjadi 35 liter, dosis yang sama hanya menghasilkan C0 sekitar 5,7 mg/L.

## Klirens

**Klirens** adalah volume plasma yang dibersihkan dari obat tiap satuan waktu. Ia tidak menyatakan berapa miligram yang dibuang, melainkan seberapa kuat tubuh membuang. Rumusnya CL = laju eliminasi dibagi kadar. Karena laju eliminasi mengikuti kadar pada orde satu, CL tetap, sedangkan miligram yang hilang per jam naik turun mengikuti kadar.

Bayangkan CL 4 L/jam. Tiap jam, obat dalam 4 liter plasma seolah disaring habis. Pada kadar 10 mg/L itu berarti 40 mg per jam, dan pada kadar 5 mg/L hanya 20 mg per jam.

Klirens dapat dijumlahkan antar organ. Ginjal, hati, dan organ lain bekerja sendiri-sendiri, sehingga CL total adalah jumlah semuanya.

```visual
{"id": "jalurcl", "jenis": "alur", "judul": "Dari mana klirens total berasal", "langkah": [{"t": "Ginjal", "d": "CL ginjal: obat utuh ke urin", "nada": "info"}, {"t": "Hati", "d": "CL hati: metabolisme dan empedu", "nada": "warn"}, {"t": "Organ lain", "d": "paru, darah, otot", "nada": "info"}, {"t": "Jumlahkan", "d": "CL total = CL ginjal + CL nonginjal", "nada": "good"}]}
```

Sifat aditif ini sangat berguna. Bila ginjal melemah, hanya bagian ginjal yang berkurang, sedangkan bagian hati tetap. Obat yang 90 persen dibuang ginjal akan sangat terpengaruh, sedangkan obat yang 10 persen dibuang ginjal hampir tidak berubah.

Cara menghitung klirens total dari data IV ialah **CL = D / AUC**. AUC adalah luas di bawah kurva kadar terhadap waktu dari nol sampai tak hingga, bersatuan mg.jam/L, yang mencerminkan total paparan. Pada model satu kompartemen, AUC juga sama dengan C0 / k. Kedua jalan harus memberi jawaban serupa, dan itu cara baik untuk memeriksa hitungan sendiri.

Bila dosis digandakan pada orde satu, AUC juga berlipat dua, sedangkan CL, V, dan waktu paruh tidak berubah. Hubungan lurus antara dosis dan paparan ini disebut kinetika linear. Ketika enzim atau pengangkut jenuh, hubungan itu patah, dan klirens tidak lagi satu angka. Fenitoin adalah contoh yang dibahas pada Bab 5.

```visual
{"id": "kcl", "jenis": "kalkulator", "judul": "Kalkulator klirens dari AUC", "input": [{"k": "D", "l": "Dosis IV", "v": 400, "u": "mg"}, {"k": "A", "l": "AUC 0 sampai tak hingga", "v": 115, "u": "mg.jam/L"}, {"k": "V", "l": "Volume distribusi", "v": 20, "u": "L"}], "langkah": [{"k": "cl", "l": "Klirens", "f": "D/A", "u": "L/jam"}, {"k": "k", "l": "Konstanta eliminasi", "f": "cl/V", "u": "/jam"}], "hasil": {"l": "Waktu paruh", "f": "0.693*V/cl", "u": "jam", "catatan": "CL dari D/AUC; lalu t½ dari V dan CL."}, "contoh": [{"nama": "AUC dua kali lebih besar", "nilai": {"A": 230}}]}
```

Prinsip yang sama dipakai untuk menargetkan paparan. Bila dokter ingin AUC tertentu, dosis IV yang diperlukan = AUC target x CL. Pada karboplatin, klinisi lazim memakai rumus Calvert yang memperkirakan CL dari laju filtrasi ginjal. Rumus khusus itu tidak diujikan di bab ini, tetapi logikanya sama dengan dosis = AUC x CL.

## Waktu paruh dan konstanta eliminasi

**Waktu paruh** adalah waktu yang dibutuhkan kadar untuk turun menjadi separuh. Pada orde satu nilainya tetap, tidak peduli kadar awalnya berapa. Hubungannya dengan konstanta eliminasi adalah t½ = 0,693 / k, dengan 0,693 sebagai logaritma natural dari 2. Hubungannya dengan dua parameter primer adalah **t½ = 0,693 x V / CL**.

Perhatikan arah sebab akibatnya. Tubuh mempunyai klirens sebagai kemampuan membuang, dan volume distribusi sebagai luasnya tempat obat bersembunyi. Waktu paruh adalah hasil dari keduanya, bukan sebaliknya.

```visual
{"id": "sebab", "jenis": "alur", "judul": "Siapa menentukan siapa", "langkah": [{"t": "CL dan V", "d": "sifat fisiologis, berdiri sendiri", "nada": "good"}, {"t": "k = CL / V", "d": "hasil perbandingan", "nada": "info"}, {"t": "t½ = 0,693 / k", "d": "hasil turunan", "nada": "warn"}]}
```

Obat dengan V besar sulit dibuang karena hanya sedikit bagian yang sedang lewat di plasma menuju organ eliminasi. Akibatnya waktu paruh panjang, walaupun klirensnya normal. Sebaliknya CL besar mempercepat penurunan. Karena itu waktu paruh yang memanjang belum tentu berarti ginjal atau hati rusak.

```visual
{"id": "gabung", "jenis": "banding", "judul": "Waktu paruh memanjang: sebabnya apa?", "baris": ["CL", "V", "t½", "C0 untuk dosis sama"], "panel": [{"judul": "CL turun", "nilai": ["turun", "tetap", "naik", "tetap"], "nada": "bad"}, {"judul": "V naik", "nilai": ["tetap", "naik", "naik", "turun"], "nada": "warn"}, {"judul": "Keduanya turun sama besar", "nilai": ["turun", "turun", "tetap", "naik"], "nada": "info"}]}
```

Katzung memberi contoh digoksin pada gagal ginjal kronik: klirens turun, tetapi volume distribusi juga turun, sehingga waktu paruh tidak memanjang sebesar yang diperkirakan dari fungsi ginjal saja. Membaca hanya waktu paruh bisa menyesatkan.

```visual
{"id": "kurvak", "jenis": "kurva", "judul": "Dua pasien, dosis dan V sama", "kualitatif": true, "x": {"min": 0, "max": 12, "label": "Waktu (jam)"}, "y": {"min": 0, "max": 100, "label": "Kadar (% C0)"}, "seri": [{"nama": "CL normal (t½ 3 jam)", "nada": "good", "titik": [[0, 100], [1.5, 71], [3, 50], [6, 25], [9, 13], [12, 6]]}, {"nama": "CL separuh (t½ 6 jam)", "nada": "bad", "titik": [[0, 100], [1.5, 84], [3, 71], [6, 50], [9, 35], [12, 25]]}]}
```

Waktu paruh paling berguna untuk menjawab pertanyaan waktu. Berapa lama sampai obat habis? Kapan kadar turun ke batas aman? Pakai pola berikut.

```visual
{"id": "waktu", "jenis": "tahap", "judul": "Sisa obat setelah dosis tunggal", "tahap": [{"label": "1 t½", "judul": "50% tersisa", "nada": "info", "butir": ["hilang 50%"]}, {"label": "2 t½", "judul": "25% tersisa", "nada": "info", "butir": ["hilang 75%"]}, {"label": "3 t½", "judul": "12,5% tersisa", "nada": "warn", "butir": ["hilang 87,5%"]}, {"label": "4 t½", "judul": "6,25% tersisa", "nada": "good", "butir": ["hilang sekitar 94%"]}, {"label": "5 t½", "judul": "3,125% tersisa", "nada": "good", "butir": ["praktis habis"]}]}
```

Untuk sisa pada waktu sembarang dipakai fraksi tersisa = (1/2)^(t / t½). Bila t½ 6 jam dan waktu 15 jam, ada 2,5 waktu paruh, sehingga tersisa sekitar 17,7 persen. Untuk mencari waktu sampai kadar turun dari C1 ke C2 dipakai t = ln(C1/C2) / k.

Contoh pasien: kadar aman untuk dosis ulang ditetapkan 4 mg/L, kadar sekarang 16 mg/L, dan waktu paruh 5 jam. Turun dari 16 ke 4 adalah dua kali separuh, jadi perlu 10 jam.

## Menentukan parameter dari data kadar

Kini kita pakai sampel darah. Bila ada dua titik atau lebih pada fase penurunan, k diperoleh dari kemiringan ln C. Dengan dua titik, **k = (ln C1 - ln C2) / (t2 - t1)**. Dengan banyak titik, garis regresi linear pada ln C memberi hasil yang lebih tahan terhadap galat pengukuran.

```visual
{"id": "langkahk", "jenis": "tahap", "judul": "Dari tabel kadar ke parameter", "tahap": [{"label": "1", "judul": "Ubah ke ln C", "nada": "info", "butir": ["tiap titik"]}, {"label": "2", "judul": "Kemiringan", "nada": "info", "butir": ["k = (ln C1 - ln C2) / (t2 - t1)"]}, {"label": "3", "judul": "Ekstrapolasi", "nada": "warn", "butir": ["C0 = C1 x e^(k t1)"]}, {"label": "4", "judul": "Turunkan", "nada": "good", "butir": ["V = D/C0, CL = k V"]}]}
```

Sesudah k diperoleh, garis ditarik ke waktu nol untuk mendapat C0. Untuk titik pada waktu t1, C0 = C1 x e^(k t1). Lalu V = D / C0 dan CL = k x V. Perhatikan bahwa memakai kadar pada jam ke-4 sebagai C0 akan memberi V yang terlalu besar, karena kadar itu sudah berkurang.

```visual
{"id": "kk", "jenis": "kalkulator", "judul": "Kalkulator dua titik kadar", "input": [{"k": "c1", "l": "Kadar pertama", "v": 10, "u": "mg/L"}, {"k": "t1", "l": "Waktu pertama", "v": 4, "u": "jam"}, {"k": "c2", "l": "Kadar kedua", "v": 2.5, "u": "mg/L"}, {"k": "t2", "l": "Waktu kedua", "v": 12, "u": "jam"}, {"k": "D", "l": "Dosis IV", "v": 400, "u": "mg"}], "langkah": [{"k": "k", "l": "Konstanta eliminasi", "f": "log(c1/c2)/(t2-t1)", "u": "/jam"}, {"k": "th", "l": "Waktu paruh", "f": "0.693/k", "u": "jam"}, {"k": "c0", "l": "C0", "f": "c1*pow(2.718282, k*t1)", "u": "mg/L"}], "hasil": {"l": "Klirens", "f": "k*D/c0", "u": "L/jam", "catatan": "log adalah logaritma natural."}, "contoh": [{"nama": "turun lebih lambat", "nilai": {"c2": 5}}]}
```

Dua titik tidak bisa menguji apakah modelnya benar, sebab garis lurus selalu bisa ditarik melalui dua titik. Tiga titik atau lebih memungkinkan kita melihat apakah ln C benar-benar lurus. Bila kurva turun curam di awal lalu melandai, ada fase distribusi, dan model satu kompartemen tidak cukup.

Waktu sampel juga menentukan mutu hasil. Titik terlalu awal masih dipengaruhi pencampuran. Titik yang terlalu berdekatan membuat selisih kadar kecil, sehingga galat pengukuran membesar pengaruhnya. Titik yang jaraknya sekitar satu waktu paruh atau lebih memberi kemiringan yang lebih andal.

## Data urin

Bila sampel darah sulit diambil, urin bisa dipakai, asal obat keluar utuh dalam jumlah yang dapat diukur. Jumlah obat yang diekskresikan sebanding dengan jumlah obat di tubuh, sehingga urin menyimpan jejak penurunan yang sama.

```visual
{"id": "kumpul", "jenis": "skema", "judul": "Alur sampel urin: ketuk tiap tahap", "panel": [{"judul": "Pengumpulan", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"urin sebelum dosis dibuang agar tidak mengencerkan\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kosongkan kandung kemih</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"waktu nol dicatat tepat\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Beri dosis IV</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"tiap interval ditampung seluruhnya, tanpa bocor\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tampung per interval</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"volume x kadar = jumlah obat utuh\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ukur volume dan kadar</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"jumlah kumulatif = Du\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hitung jumlah obat</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">urin lengkap adalah syarat</text></svg>", "tab": "Alur", "nada": "info", "butir": ["Ketuk tiap kotak"]}]}
```

Konstanta ekskresi ginjal ke bernilai bagian dari k, sedangkan sisanya milik jalur nonginjal. Laju ekskresi pada waktu t adalah ke x D x e^(-kt). Bila logaritma naturalnya digambar terhadap waktu tengah tiap interval penampungan, kemiringannya -k. Perhatikan bahwa kemiringan itu memberi k total, bukan ke. Nilai ke diperoleh dari titik potong pada waktu nol, yaitu ke x D.

Cara kedua disebut **ARE** atau **sigma-minus**. Du tak hingga adalah jumlah total obat utuh yang akhirnya keluar. Selisih Du tak hingga dikurangi jumlah yang sudah keluar sampai waktu t turun secara eksponensial dengan konstanta k yang sama. Grafik ln selisih itu terhadap waktu akhir interval memberi kemiringan -k.

```visual
{"id": "urin", "jenis": "banding", "judul": "Dua cara mengolah data urin", "baris": ["Sumbu y", "Sumbu x", "Kemiringan ln", "Kekuatan dan kelemahan"], "panel": [{"judul": "Laju ekskresi", "nilai": ["ln (jumlah urin / lama interval)", "waktu tengah interval", "-k", "tak perlu sampai obat habis, tetapi titiknya berserak"], "nada": "info"}, {"judul": "Sisa yang belum diekskresi (ARE)", "nilai": ["ln (Du tak hingga - Du sampai t)", "waktu akhir interval", "-k", "lebih halus, tetapi urin harus lengkap sampai habis"], "nada": "warn"}]}
```

Bagian dosis yang keluar utuh disebut **fe** = Du tak hingga / dosis IV. Dari situ CL ginjal = fe x CL total, ke = fe x k, dan klirens nonginjal = CL total - CL ginjal. Cara lain menghitung klirens ginjal ialah CL ginjal = Du tak hingga / AUC, atau laju ekskresi pada satu interval dibagi kadar plasma pada waktu tengah interval itu.

```visual
{"id": "kre", "jenis": "kalkulator", "judul": "Kalkulator klirens ginjal", "input": [{"k": "du", "l": "Obat utuh di urin sampai habis", "v": 240, "u": "mg"}, {"k": "D", "l": "Dosis IV", "v": 400, "u": "mg"}, {"k": "cl", "l": "Klirens total", "v": 4, "u": "L/jam"}], "langkah": [{"k": "fe", "l": "Fraksi diekskresi utuh", "f": "du/D", "u": ""}], "hasil": {"l": "Klirens ginjal", "f": "fe*cl", "u": "L/jam", "catatan": "Sisanya klirens nonginjal."}, "contoh": [{"nama": "hampir semua lewat urin", "nilai": {"du": 380}}]}
```

Data urin punya jebakan yang khas. Urin yang tumpah atau lupa ditampung membuat Du tak hingga terlalu kecil, sehingga fe dan klirens ginjal terlalu rendah. Pengumpulan juga harus cukup lama, sekitar tujuh waktu paruh, agar hampir semua obat sudah keluar. Pada obat yang hampir seluruhnya dimetabolisme, jumlah dalam urin terlalu kecil untuk memberi gambaran yang andal.

Contoh: sesudah 500 mg IV, urin mengandung obat utuh 300 mg sampai habis, maka fe 0,6. Bila CL total 5 L/jam, CL ginjal 3 L/jam dan sisanya 2 L/jam.

## Perhitungan dosis

**Dosis muatan** mengisi volume distribusi sampai kadar target. Rumus IV-nya LD = V x C target. Bila sudah ada obat di tubuh, yang perlu ditambah hanya selisihnya: LD = V x (C target - C sekarang). Dosis muatan ditentukan oleh V, bukan oleh klirens. Pada pasien gagal ginjal, dosis muatan sering tidak perlu dikurangi, kecuali V-nya juga berubah.

Dosis muatan diberikan cukup pelan. Katzung mengingatkan bahwa obat yang belum selesai tersebar ke jaringan dapat menimbulkan kadar plasma jauh di atas target untuk sementara, dan pada obat tertentu seperti lidokain itu berbahaya.

**Dosis rumatan** mengganti obat yang dibuang. Pada infus, laju = CL x C target dan dalam keadaan tunak laju masuk sama dengan laju keluar. Pada pemberian berkala, dosis tiap interval = CL x C rata-rata x τ / F, dengan F = 1 untuk IV. Jadi rumatan ditentukan oleh klirens, bukan oleh volume.

```visual
{"id": "dosisalur", "jenis": "alur", "judul": "Merancang dosis satu pasien", "langkah": [{"t": "Target", "d": "kadar yang dituju", "nada": "info"}, {"t": "V", "d": "tentukan dosis muatan", "nada": "good"}, {"t": "CL", "d": "tentukan laju rumatan", "nada": "good"}, {"t": "Ginjal", "d": "koreksi CL bila turun", "nada": "warn"}, {"t": "Ukur", "d": "cek kadar, sesuaikan", "nada": "bad"}]}
```

```visual
{"id": "kload", "jenis": "kalkulator", "judul": "Kalkulator dosis muatan", "input": [{"k": "Ct", "l": "Kadar target", "v": 15, "u": "mg/L"}, {"k": "vk", "l": "V per kg", "v": 0.5, "u": "L/kg"}, {"k": "bb", "l": "Berat badan", "v": 60, "u": "kg"}, {"k": "c", "l": "Kadar saat ini", "v": 0, "u": "mg/L"}], "langkah": [{"k": "v", "l": "V total", "f": "vk*bb", "u": "L"}], "hasil": {"l": "Dosis muatan IV", "f": "v*(Ct-c)", "u": "mg", "catatan": "F = 1 untuk IV."}, "contoh": [{"nama": "sudah ada obat di tubuh", "nilai": {"c": 5}}]}
```

Untuk obat yang dibuang ginjal, klirens perlu dikoreksi. Fungsi ginjal dapat diperkirakan dengan rumus Cockcroft-Gault: CrCl = (140 - umur) x berat badan / (72 x kreatinin serum dalam mg/dL), lalu dikali 0,85 untuk wanita. Pak Darto, 70 tahun, 60 kg, kreatinin 1,5 mg/dL, mempunyai CrCl sekitar 39 mL/menit.

```visual
{"id": "kcrcl", "jenis": "kalkulator", "judul": "Kalkulator Cockcroft-Gault", "input": [{"k": "u", "l": "Umur", "v": 70, "u": "tahun"}, {"k": "bb", "l": "Berat badan", "v": 60, "u": "kg"}, {"k": "scr", "l": "Kreatinin serum", "v": 1.5, "u": "mg/dL"}, {"k": "f", "l": "Faktor (pria 1, wanita 0,85)", "v": 1, "u": ""}], "langkah": [], "hasil": {"l": "Perkiraan CrCl", "f": "(140-u)*bb/(72*scr)*f", "u": "mL/menit", "catatan": "Perkiraan populasi, bukan ukuran pasti."}, "contoh": [{"nama": "wanita", "nilai": {"f": 0.85}}]}
```

Faktor koreksi klirens dapat diperkirakan dengan Q = 1 - fe x (1 - CrCl pasien / CrCl normal). Bila fe 0,8 dan CrCl pasien 40 persen dari normal, Q = 1 - 0,8 x 0,6 = 0,52. Laju rumatan menjadi sekitar separuh. Obat dengan fe kecil hampir tidak perlu dikoreksi. Perkiraan ini menganggap jalur nonginjal tetap dan metabolit tidak aktif atau tidak toksik.

> [!klinis] Muatan dan rumatan dipisah
> Gagal ginjal biasanya mengubah rumatan (lewat CL), bukan muatan (lewat V). Edema atau dehidrasi lebih banyak mengubah muatan. Tanyakan dulu parameter mana yang berubah, baru ubah dosis.

## Penerapan: kembali ke Pak Darto

Sekarang seluruh potongan tersedia. Dua titik kadar jam ke-4 (10 mg/L) dan jam ke-12 (2,5 mg/L) berjarak 8 jam dan turun menjadi seperempat. Itu dua kali separuh, jadi t½ 4 jam dan k 0,173 per jam. Mundur satu waktu paruh dari jam ke-4 memberi C0 20 mg/L, sehingga V = 400/20 = 20 L. Klirensnya k x V, sekitar 3,5 L/jam, dan AUC sekitar 115 mg.jam/L.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: Pak Darto, obat K", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Kadar 4 jam setelah 400 mg IV adalah 10 mg/L, jam ke-12 2,5 mg/L. Apa langkah pertama?", "opsi": [{"t": "Hitung k dari dua titik", "ke": "b"}, {"t": "Langsung beri dosis lagi 400 mg", "ke": "x1"}, {"t": "Bagi 400 mg dengan 10 mg/L untuk V", "ke": "x2"}]}, "x1": {"hasil": "Belum tepat", "alasan": "Tanpa k dan V, dosis ulang bisa menumpuk pada ginjal yang lemah.", "nada": "bad"}, "x2": {"hasil": "Belum tepat", "alasan": "10 mg/L diambil 4 jam kemudian, bukan C0. V akan tampak dua kali terlalu besar.", "nada": "bad"}, "b": {"tanya": "Didapat k = 0,173 per jam (t½ 4 jam). C0 berapa?", "opsi": [{"t": "20 mg/L", "ke": "c"}, {"t": "10 mg/L", "ke": "x3"}, {"t": "5 mg/L", "ke": "x4"}]}, "x3": {"hasil": "Keliru", "alasan": "10 mg/L adalah kadar jam ke-4. Satu waktu paruh mundur berarti dua kalinya.", "nada": "bad"}, "x4": {"hasil": "Keliru", "alasan": "Itu arah maju. Mundur ke waktu nol berarti kadar lebih tinggi.", "nada": "bad"}, "c": {"tanya": "V = 400/20 = 20 L. Klirensnya?", "opsi": [{"t": "k x V = 3,5 L/jam", "ke": "d"}, {"t": "V / k = 116 L/jam", "ke": "x5"}]}, "x5": {"hasil": "Keliru", "alasan": "Satuan V/k adalah L.jam, bukan volume per waktu.", "nada": "bad"}, "d": {"hasil": "Parameter lengkap", "alasan": "V 20 L, CL sekitar 3,5 L/jam, t½ 4 jam. Dosis berikutnya kini bisa dirancang.", "nada": "good"}}}
```

Untuk dosis berikutnya, misalnya target kadar puncak 20 mg/L diberikan saat kadar turun ke 5 mg/L. Turun dari 20 ke 5 perlu 8 jam. Tambahan yang diperlukan = V x (20 - 5) = 300 mg. Jadi 300 mg tiap 8 jam menjaga kadar antara 5 dan 20 mg/L, selama kondisinya tidak berubah. Target ini contoh; batas nyata bergantung obatnya.

```visual
{"id": "algoritma", "jenis": "pohon", "judul": "Algoritma: kadar pasien menyimpang dari ramalan", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Waktu sampel dan dosis benar tercatat?", "opsi": [{"t": "Tidak", "ke": "b"}, {"t": "Ya", "ke": "c"}]}, "b": {"hasil": "Perbaiki data dulu", "alasan": "Kadar tanpa waktu yang benar tidak bisa ditafsirkan.", "nada": "warn"}, "c": {"tanya": "Kadar puncak awal (C0) menyimpang?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Periksa V dan dosis", "alasan": "C0 ditentukan dosis dan V: cek edema, dehidrasi, berat badan.", "nada": "info"}, "e": {"tanya": "Penurunan lebih lambat dari ramalan?", "opsi": [{"t": "Ya", "ke": "f"}, {"t": "Tidak", "ke": "g"}]}, "f": {"hasil": "Periksa fungsi organ eliminasi", "alasan": "CL turun atau V naik. Hitung ulang CL dan sesuaikan.", "nada": "bad"}, "g": {"hasil": "Periksa model", "alasan": "Pola dua fase atau jenuh tidak cocok dengan model ini.", "nada": "warn"}}}
```

## Sudut Dokter

Dokter menentukan target dan menimbang keadaan pasien. Kadar target hanya alat; yang dinilai adalah perbaikan klinis dan tanda toksik. Pasien lanjut usia dengan kreatinin yang tampak normal tetap dapat mempunyai klirens yang rendah, karena massa ototnya kecil. Karena itu kreatinin serum tidak dibaca sendirian.

Bila keadaan akut berubah, misalnya syok, sepsis, atau gagal ginjal mendadak, parameter kemarin tidak berlaku lagi. Dokter meminta pengukuran ulang, bukan mengulang dosis yang sama. Dokter juga memutuskan apakah dosis muatan diperlukan, sebab tanpa muatan obat dengan waktu paruh panjang baru mencapai keadaan tunak sesudah beberapa waktu paruh.

```visual
{"id": "pasang", "jenis": "pasangan", "judul": "Pasangkan parameter dan artinya", "pasangan": [{"a": "V", "b": "ruang semu yang menghubungkan jumlah dan kadar"}, {"a": "CL", "b": "volume plasma yang dibersihkan per satuan waktu"}, {"a": "k", "b": "fraksi obat yang hilang per satuan waktu"}, {"a": "t½", "b": "waktu sampai kadar tinggal separuh"}, {"a": "AUC", "b": "total paparan obat sepanjang waktu"}, {"a": "fe", "b": "bagian dosis yang keluar utuh lewat urin"}]}
```

## Sudut Apoteker

Apoteker memastikan hitungan dan data dasarnya benar. Waktu pemberian dan waktu pengambilan sampel yang tercatat salah akan menghasilkan klirens yang salah, sekalipun rumusnya tepat. Satuan juga diperiksa: mg/L sama dengan mikrogram/mL, klirens ditulis dalam L/jam atau mL/menit, dan CrCl Cockcroft-Gault memakai kreatinin dalam mg/dL.

Apoteker menyarankan kecepatan pemberian, mengecek interaksi yang menurunkan klirens, dan memantau pasien yang fungsi ginjalnya sedang berubah. Saran dosis selalu disertai alasan: parameter mana yang dipakai, dari mana angkanya, dan kapan akan diperiksa lagi.

## Pola kasus high-yield {highyield}

- Kadar turun setengah tiap selang tetap: orde satu.
- Grafik ln C lurus: model satu kompartemen dengan kemiringan -k.
- V besar berarti obat banyak di luar plasma.
- V menentukan dosis muatan; CL menentukan rumatan.
- CL = D/AUC pada IV; t½ = 0,693 V/CL.
- Data urin: kemiringan laju ekskresi dan ARE sama-sama -k.
- Urin tidak lengkap membuat fe terlalu rendah.

## Flashcard {kartu}

- [parameter dasar] Apa asumsi distribusi pada model satu kompartemen? :: Seketika dan merata
- [parameter dasar] Apa ciri laju eliminasi orde satu? :: Sebanding dengan jumlah
- [parameter dasar] Apa persamaan kadar setelah bolus IV? :: C = C0 e^(-kt)
- [parameter dasar] Berapa kemiringan grafik ln C terhadap waktu? :: Minus k
- [parameter dasar] Berapa kemiringan grafik log C terhadap waktu? :: Minus k dibagi 2,303
- [parameter dasar] Apa satuan konstanta laju eliminasi orde satu? :: Per jam
- [parameter dasar] Apa yang tetap pada eliminasi orde nol? :: Jumlah per waktu
- [parameter dasar] Apa arti AUC bagi paparan obat? :: Total paparan tubuh
- [volume distribusi] Apa rumus volume distribusi setelah bolus IV? :: Dosis dibagi C0
- [volume distribusi] Apa arti volume distribusi yang sangat besar? :: Banyak di jaringan
- [volume distribusi] Berapa volume plasma per kilogram berat badan? :: Sekitar 0,04 L/kg
- [volume distribusi] Apa dampak edema pada obat larut air? :: V naik, C0 turun
- [volume distribusi] Bagaimana C0 diperoleh dari data sampel kadar? :: Ekstrapolasi ke waktu nol
- [volume distribusi] Apa parameter yang menentukan besar dosis muatan? :: Volume distribusi
- [volume distribusi] Apa satuan volume distribusi yang lazim dipakai? :: Liter atau L/kg
- [volume distribusi] Apa yang terjadi pada V bila dosis digandakan? :: Tetap
- [klirens dan waktu paruh] Apa definisi klirens obat dalam plasma? :: Volume dibersihkan per waktu
- [klirens dan waktu paruh] Apa rumus klirens dari data bolus IV? :: Dosis dibagi AUC
- [klirens dan waktu paruh] Apa hubungan klirens dengan k dan V? :: CL = k x V
- [klirens dan waktu paruh] Apa rumus waktu paruh dari V dan CL? :: 0,693 V dibagi CL
- [klirens dan waktu paruh] Apa sifat klirens dari beberapa organ eliminasi? :: Dapat dijumlahkan
- [klirens dan waktu paruh] Berapa obat tersisa setelah tiga waktu paruh? :: 12,5 persen
- [klirens dan waktu paruh] Apa akibat V naik tanpa perubahan klirens? :: Waktu paruh memanjang
- [klirens dan waktu paruh] Berapa waktu untuk eliminasi sekitar 97 persen? :: Lima waktu paruh
- [data urin] Apa syarat obat agar data urin bermanfaat? :: Keluar utuh terukur
- [data urin] Apa sumbu x metode laju ekskresi urin? :: Waktu tengah interval
- [data urin] Apa sumbu y pada metode ARE? :: ln Du tak hingga dikurangi Du
- [data urin] Apa arti fe pada data urin? :: Fraksi dosis keluar utuh
- [data urin] Apa rumus klirens ginjal dari klirens total? :: fe kali CL total
- [data urin] Apa dampak urin tumpah pada nilai fe? :: fe terlalu rendah
- [data urin] Apa nama lain metode ARE urin? :: Metode sigma-minus
- [data urin] Berapa kemiringan grafik ln laju ekskresi urin? :: Minus k total
- [perhitungan dosis] Apa rumus dosis muatan intravena sederhana? :: V kali kadar target
- [perhitungan dosis] Apa rumus laju infus keadaan tunak? :: CL kali Css
- [perhitungan dosis] Apa parameter yang menentukan dosis rumatan? :: Klirens
- [perhitungan dosis] Berapa faktor wanita pada rumus Cockcroft-Gault? :: Dikali 0,85
- [perhitungan dosis] Apa dosis muatan bila sudah ada obat? :: V kali selisih kadar
- [perhitungan dosis] Apa rumus faktor koreksi Q ginjal? :: 1 - fe (1 - rasio CrCl)
- [perhitungan dosis] Apa rumus dosis IV untuk AUC target? :: AUC kali CL
- [perhitungan dosis] Apa bahaya muatan IV yang terlalu cepat? :: Kadar puncak toksik
