<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Mendefinisikan bioavailabilitas dan mengapa penting.
- Menghitung F absolut dan relatif.
- Membaca Cmax, Tmax, dan AUC.
- Menjelaskan eliminasi lintas pertama.
- Menghitung AUC dengan metode trapesium.

## Kasus pembuka

Seorang pasien mendapat dosis oral obat yang jauh lebih besar daripada dosis suntiknya, dan keluarganya bingung. Pasien lain dengan sirosis hati mengalami efek berlebihan dari dosis oral biasa. Pasien ketiga mengeluh obatnya kurang bekerja setelah mengganti bentuk sediaan. Ketiganya berbicara tentang satu konsep yang sama.

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Isi bab", "akar": {"t": "Bioavailabilitas", "d": "seberapa banyak dan cepat", "anak": [{"t": "Ukur", "d": "F", "anak": [{"t": "Absolut"}, {"t": "Relatif"}]}, {"t": "Angka", "d": "PK", "anak": [{"t": "Cmax"}, {"t": "AUC"}]}, {"t": "Hati", "d": "lintas pertama", "anak": [{"t": "Ekstraksi"}, {"t": "Rute"}]}, {"t": "Ubah", "d": "faktor", "anak": [{"t": "Makan"}, {"t": "Interaksi"}]}]}}
```

Dosis yang ditelan bukan dosis yang tiba di darah. Bagian yang hilang di jalan, dan seberapa cepat sisanya tiba, menentukan besar dan waktu efek. Konsep itu disebut bioavailabilitas.

Bayangkan mengirim seratus paket lewat jalan yang penuh pos pemeriksaan. Sebagian tertinggal karena tidak pernah keluar dari gudang, sebagian diambil di gerbang, sebagian lagi disita di kantor pusat sebelum disalurkan. Yang sampai ke penerima mungkin hanya lima puluh. Obat oral menempuh perjalanan serupa: ada yang tak larut, ada yang dipompa balik, ada yang diubah di dinding usus dan hati. Bioavailabilitas adalah hitungan berapa paket yang benar-benar tiba dan seberapa cepat.

Konsep ini menjawab pertanyaan sehari-hari. Mengapa dosis suntik suatu obat bisa sepersekian dosis oralnya? Mengapa sebagian obat tidak tersedia sebagai tablet sama sekali? Mengapa obat yang sama dari dua pabrik harus dibuktikan setara sebelum saling menggantikan?

Dua hal harus dibedakan sejak awal. Jumlah menjawab berapa banyak yang akhirnya masuk, sedangkan kecepatan menjawab seberapa cepat. Sebuah sediaan bisa memasukkan jumlah penuh tetapi terlalu lambat untuk meredakan nyeri akut, atau sebaliknya terlalu cepat sehingga puncaknya melampaui batas aman. Keduanya masuk dalam pengertian bioavailabilitas dan keduanya dinilai saat produk dibandingkan.

## Bioavailabilitas absolut dan relatif

**Bioavailabilitas** adalah fraksi dosis yang mencapai sirkulasi sistemik dalam bentuk utuh, dan secara lebih luas mencakup laju pencapaiannya. Suntikan intravena memberi seluruh dosis langsung ke darah sehingga nilainya satu atau 100%.

```visual
{"id": "bentuk", "jenis": "skema", "judul": "Bentuk kurva kadar", "panel": [{"judul": "Intravena", "svg": "<svg viewBox=\"0 0 360 160\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Sumbu kadar.\"><rect x=\"30\" y=\"10\" width=\"4\" height=\"120\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Sumbu waktu.\"><rect x=\"30\" y=\"130\" width=\"300\" height=\"4\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kadar pada satu waktu.\"><rect x=\"50\" y=\"20\" width=\"26\" height=\"110\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kadar pada satu waktu.\"><rect x=\"96\" y=\"50\" width=\"26\" height=\"80\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kadar pada satu waktu.\"><rect x=\"142\" y=\"75\" width=\"26\" height=\"55\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kadar pada satu waktu.\"><rect x=\"188\" y=\"92\" width=\"26\" height=\"38\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kadar pada satu waktu.\"><rect x=\"234\" y=\"104\" width=\"26\" height=\"26\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kadar pada satu waktu.\"><rect x=\"280\" y=\"114\" width=\"26\" height=\"16\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"152.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">suntikan: puncak di awal</text></svg>", "tab": "Intravena", "nada": "bad", "butir": ["F = 1"]}, {"judul": "Oral cepat", "svg": "<svg viewBox=\"0 0 360 160\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Sumbu kadar.\"><rect x=\"30\" y=\"10\" width=\"4\" height=\"120\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Sumbu waktu.\"><rect x=\"30\" y=\"130\" width=\"300\" height=\"4\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kadar pada satu waktu.\"><rect x=\"50\" y=\"110\" width=\"26\" height=\"20\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kadar pada satu waktu.\"><rect x=\"96\" y=\"70\" width=\"26\" height=\"60\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kadar pada satu waktu.\"><rect x=\"142\" y=\"50\" width=\"26\" height=\"80\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kadar pada satu waktu.\"><rect x=\"188\" y=\"68\" width=\"26\" height=\"62\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kadar pada satu waktu.\"><rect x=\"234\" y=\"88\" width=\"26\" height=\"42\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kadar pada satu waktu.\"><rect x=\"280\" y=\"104\" width=\"26\" height=\"26\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"152.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">oral cepat: naik lalu turun</text></svg>", "tab": "Oral cepat", "nada": "good", "butir": ["Puncak lebih awal"]}, {"judul": "Oral lambat", "svg": "<svg viewBox=\"0 0 360 160\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Sumbu kadar.\"><rect x=\"30\" y=\"10\" width=\"4\" height=\"120\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Sumbu waktu.\"><rect x=\"30\" y=\"130\" width=\"300\" height=\"4\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kadar pada satu waktu.\"><rect x=\"50\" y=\"118\" width=\"26\" height=\"12\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kadar pada satu waktu.\"><rect x=\"96\" y=\"96\" width=\"26\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kadar pada satu waktu.\"><rect x=\"142\" y=\"80\" width=\"26\" height=\"50\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kadar pada satu waktu.\"><rect x=\"188\" y=\"82\" width=\"26\" height=\"48\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kadar pada satu waktu.\"><rect x=\"234\" y=\"94\" width=\"26\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Kadar pada satu waktu.\"><rect x=\"280\" y=\"106\" width=\"26\" height=\"24\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"152.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">oral lambat: puncak rendah, lama</text></svg>", "tab": "Oral lambat", "nada": "info", "butir": ["Puncak rendah"]}]}
```

```visual
{"id": "arti", "jenis": "banding", "judul": "Dua sisi bioavailabilitas", "baris": ["Diukur"], "panel": [{"judul": "Jumlah", "nilai": ["AUC"], "nada": "good"}, {"judul": "Kecepatan", "nilai": ["Cmax dan Tmax"], "nada": "info"}]}
```

**Bioavailabilitas absolut** membandingkan paparan suatu rute dengan intravena. **Bioavailabilitas relatif** membandingkan dua sediaan selain intravena, misalnya tablet uji dengan tablet acuan atau dengan larutan.

```visual
{"id": "beda", "jenis": "banding", "judul": "Absolut lawan relatif", "baris": ["Pembanding"], "panel": [{"judul": "Absolut", "nilai": ["intravena"], "nada": "good"}, {"judul": "Relatif", "nilai": ["sediaan lain non-iv"], "nada": "info"}]}
```

```visual
{"id": "fabs", "jenis": "kalkulator", "judul": "F absolut", "input": [{"k": "ao", "l": "AUC oral", "v": 40, "u": ""}, {"k": "av", "l": "AUC iv", "v": 50, "u": ""}, {"k": "do", "l": "Dosis oral", "v": 100, "u": "mg"}, {"k": "dv", "l": "Dosis iv", "v": 50, "u": "mg"}], "langkah": [], "hasil": {"l": "F", "f": "(ao/av)*(dv/do)*100", "u": "%", "catatan": "Koreksi dosis."}, "contoh": [{"nama": "dosis oral 50", "nilai": {"do": 50}}]}
```

```visual
{"id": "frel", "jenis": "kalkulator", "judul": "F relatif", "input": [{"k": "at", "l": "AUC uji", "v": 90, "u": ""}, {"k": "ar", "l": "AUC acuan", "v": 100, "u": ""}, {"k": "dt", "l": "Dosis uji", "v": 100, "u": "mg"}, {"k": "dr", "l": "Dosis acuan", "v": 100, "u": "mg"}], "langkah": [], "hasil": {"l": "Frel", "f": "(at/ar)*(dr/dt)*100", "u": "%", "catatan": "Terhadap acuan."}, "contoh": [{"nama": "AUC 80", "nilai": {"at": 80}}]}
```

Dalam F absolut, dosis harus diperhitungkan. Bila dosis oral dua kali dosis suntik, AUC oral yang sama dengan AUC suntik berarti F hanya setengah. Lupa mengoreksi dosis adalah kesalahan hitung yang paling sering.

F relatif berguna ketika obat tidak dapat diberikan lewat pembuluh darah, misalnya karena tidak larut atau berbahaya. Larutan oral sering dipakai sebagai pembanding karena tidak memiliki tahap pelarutan, sehingga selisihnya menunjukkan pengaruh sediaan padat.

Perlu dicatat bahwa AUC juga bergantung pada bersihan. Membandingkan dua rute pada orang yang sama menganggap bersihannya tidak berubah antara dua percobaan, sehingga rancangan silang dengan jeda cukup membantu menjaga anggapan itu.

Penting juga memahami bahwa bioavailabilitas mengukur obat utuh yang tiba di sirkulasi, bukan metabolitnya. Obat yang diubah menjadi metabolit aktif di hati bisa tetap memberi efek walaupun F obat induknya kecil. Prodrug bahkan dirancang agar diubah dahulu. Karena itu F rendah tidak otomatis berarti obat tidak bekerja; yang perlu ditanyakan adalah zat apa yang sebenarnya menimbulkan efek.

Sebaliknya, F mendekati satu tidak menjamin obat cocok untuk semua pasien, sebab paparan masih ditentukan oleh bersihan masing-masing. Dua konsep, yakni berapa yang masuk dan berapa cepat dikeluarkan, harus dibawa bersama setiap kali menyusun dosis.

Mengapa bioavailabilitas diberi perhatian sebesar ini dalam farmasi? Karena ia menjadi jembatan antara apa yang tertulis pada label dan apa yang dialami tubuh. Dosis pada label menunjukkan isi sediaan, sedangkan paparan menunjukkan apa yang benar-benar bekerja. Selisih antara keduanya berbeda untuk tiap zat, tiap sediaan, dan tiap orang.

Dalam pengembangan obat, angka F menentukan apakah jalur oral layak. Zat dengan F sangat rendah dan tidak menentu biasanya diberikan lewat rute lain atau dirancang ulang sebagai prodrug. Dalam pelayanan, angka yang sama dipakai untuk mengalihkan pasien dari suntikan ke tablet setelah kondisinya stabil, langkah yang dapat mengurangi risiko infeksi jalur infus, biaya, dan lama rawat inap, asalkan pasien dapat menelan dan menyerap dengan baik.

Satu contoh konversi memperlihatkan caranya. Pasien mendapat 100 mg suntikan sehari, dan bioavailabilitas tablet obat itu 50%. Untuk memperoleh paparan setara, dosis oral harus sekitar 200 mg sehari, karena hanya separuhnya yang akan mencapai darah. Sebaliknya, memberikan 100 mg tablet sebagai pengganti akan menurunkan paparan separuhnya dan dapat menyebabkan kegagalan terapi, khususnya pada infeksi atau kejang.

## Parameter farmakokinetik

Ada tiga angka yang paling sering dibaca dari kurva kadar plasma. **Cmax** adalah kadar tertinggi, **Tmax** waktu terjadinya, dan **AUC** luas di bawah kurva yang mewakili total paparan.

```visual
{"id": "param", "jenis": "pasangan", "judul": "Pasangkan", "pasangan": [{"a": "AUC", "b": "jumlah paparan"}, {"a": "Cmax", "b": "kadar puncak"}, {"a": "Tmax", "b": "waktu puncak"}, {"a": "t½", "b": "waktu paruh"}, {"a": "CL", "b": "bersihan"}]}
```

```visual
{"id": "baca", "jenis": "banding", "judul": "Membaca perubahan", "baris": ["Arti"], "panel": [{"judul": "AUC turun", "nilai": ["lebih sedikit masuk atau lebih cepat keluar"], "nada": "bad"}, {"judul": "Cmax turun", "nilai": ["lebih lambat atau sedikit"], "nada": "warn"}, {"judul": "Tmax mundur", "nilai": ["absorpsi lambat"], "nada": "info"}]}
```

```visual
{"id": "kvt", "jenis": "banding", "judul": "Hubungan penting", "baris": ["Rumus"], "panel": [{"judul": "AUC", "nilai": ["F x dosis / CL"], "nada": "good"}, {"judul": "k", "nilai": ["CL / Vd"], "nada": "info"}, {"judul": "t½", "nilai": ["0,693 / k"], "nada": "info"}]}
```

Ketiga parameter saling melengkapi. Dua sediaan dapat memiliki AUC yang sama, artinya total yang masuk setara, tetapi satu mencapai puncak tinggi dalam satu jam sedangkan yang lain puncak rendah dalam empat jam. Untuk obat pereda nyeri cepat, perbedaan itu terasa. Untuk obat kronis bermargin lebar, pengaruhnya mungkin kecil. Untuk obat bermargin sempit, puncak terlalu tinggi dapat toksik walaupun total paparan sama.

Cmax dan Tmax dipengaruhi laju serapan dan laju eliminasi sekaligus. AUC lebih mencerminkan jumlah yang masuk selama bersihan tetap. Bila bersihan berubah, misalnya karena gagal ginjal, AUC naik walaupun jumlah yang diserap tidak bertambah. Karena itu membaca AUC sebagai ukuran bioavailabilitas selalu disertai pertanyaan apakah eliminasinya sama.

Waktu paruh menggambarkan seberapa cepat kadar turun dan menentukan seberapa lama sampel harus diambil agar AUC dapat diperkirakan dengan baik.

Data kadar plasma diperoleh dengan mengambil darah pada banyak waktu setelah dosis, mengukurnya dengan metode analisis yang tervalidasi, lalu memplotnya. Pada skala linier kurva naik lalu turun; pada skala semilogaritma bagian eliminasi sering tampak lurus, sehingga konstanta eliminasi dapat diperkirakan dari kemiringannya.

Bila obat diberikan berulang, kadar mencapai keadaan tunak ketika jumlah yang masuk sama dengan yang dikeluarkan. Rata-rata kadar tunak sebanding dengan F dan dosis, serta berbanding terbalik dengan bersihan dan interval. Itu berarti perubahan F akan langsung mengubah kadar rata-rata jangka panjang: bila F turun menjadi setengah tanpa ada perubahan dosis, kadar rata-rata juga turun menjadi sekitar setengah.

Perhatikan perbedaan bila yang berubah adalah bersihan. Bersihan turun menaikkan kadar walaupun F tetap. Kedua penyebab menghasilkan kadar tinggi, tetapi cara menanganinya dapat berbeda, sehingga memahami bagian mana yang bermasalah membantu memilih tindakan yang tepat.

Ada pula keadaan ketika bioavailabilitas tampak melebihi satu pada perhitungan relatif, misalnya sediaan uji memberi AUC lebih tinggi daripada acuan. Itu bukan kesalahan hitung: artinya lebih banyak obat tersedia dari produk uji dibanding produk acuan, yang pada produk generik justru menjadi masalah karena paparannya tidak lagi setara.

## Eliminasi lintas pertama

```visual
{"id": "jalur", "jenis": "alur", "judul": "Perjalanan sampai sistemik", "langkah": [{"t": "Lumen", "d": "larut", "nada": "info"}, {"t": "Dinding usus", "d": "CYP3A4, P-gp", "nada": "warn"}, {"t": "Vena porta", "d": "ke hati", "nada": "info"}, {"t": "Hati", "d": "ekstraksi", "nada": "bad"}, {"t": "Sistemik", "d": "sisa obat", "nada": "good"}]}
```

Obat oral masuk ke vena porta dan melewati hati sebelum mencapai seluruh tubuh. Enzim dan pompa di dinding usus serta di hati dapat menghilangkan sebagian besar obat pada perjalanan pertama ini. Inilah **eliminasi lintas pertama**.

```visual
{"id": "eh", "jenis": "kalkulator", "judul": "Ekstraksi hati", "input": [{"k": "cl", "l": "Bersihan hati", "v": 45, "u": "L/jam"}, {"k": "q", "l": "Aliran hati", "v": 90, "u": "L/jam"}], "langkah": [], "hasil": {"l": "EH", "f": "cl/q", "u": "", "catatan": "Rasio ekstraksi."}, "contoh": [{"nama": "tinggi", "nilai": {"cl": 72}}]}
```

```visual
{"id": "foral", "jenis": "kalkulator", "judul": "F oral perkiraan", "input": [{"k": "fa", "l": "Fraksi terabsorpsi", "v": 0.9, "u": ""}, {"k": "e", "l": "Ekstraksi hati", "v": 0.5, "u": ""}], "langkah": [], "hasil": {"l": "F", "f": "fa*(1-e)*100", "u": "%", "catatan": "Abaikan dinding usus."}, "contoh": [{"nama": "EH 0,8", "nilai": {"e": 0.8}}]}
```

```visual
{"id": "kelas", "jenis": "banding", "judul": "Kelas ekstraksi", "baris": ["Arti"], "panel": [{"judul": "Tinggi", "nilai": ["F oral kecil, peka aliran"], "nada": "bad"}, {"judul": "Sedang", "nilai": ["dipengaruhi keduanya"], "nada": "warn"}, {"judul": "Rendah", "nilai": ["F oral besar, peka enzim"], "nada": "good"}]}
```

```visual
{"id": "rute", "jenis": "skema", "judul": "Rute dan lintas pertama", "panel": [{"judul": "Oral", "svg": "<svg viewBox=\"0 0 360 100\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Diserap.\"><rect x=\"40\" y=\"25\" width=\"90\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"85.0\" y=\"49.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">usus</text></g><g data-tip=\"Dilewati.\"><rect x=\"140\" y=\"25\" width=\"90\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"185.0\" y=\"49.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">hati</text></g><g data-tip=\"Sisa.\"><rect x=\"240\" y=\"25\" width=\"90\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"285.0\" y=\"49.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">sistemik</text></g><text x=\"180\" y=\"90.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">seluruhnya lewat hati dulu</text></svg>", "tab": "Oral", "nada": "bad", "butir": ["Ya"]}, {"judul": "Sublingual", "svg": "<svg viewBox=\"0 0 360 100\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Vena.\"><rect x=\"80\" y=\"25\" width=\"90\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"125.0\" y=\"49.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">mulut</text></g><g data-tip=\"Langsung.\"><rect x=\"200\" y=\"25\" width=\"90\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"245.0\" y=\"49.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">sistemik</text></g><text x=\"180\" y=\"90.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">menghindari hati</text></svg>", "tab": "Sublingual", "nada": "good", "butir": ["Tidak"]}, {"judul": "Rektal", "svg": "<svg viewBox=\"0 0 360 100\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Sebagian.\"><rect x=\"80\" y=\"25\" width=\"90\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"125.0\" y=\"49.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">rektum</text></g><g data-tip=\"Sebagian lewat hati.\"><rect x=\"200\" y=\"25\" width=\"90\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"245.0\" y=\"49.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">campuran</text></g><text x=\"180\" y=\"90.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">sebagian menghindari</text></svg>", "tab": "Rektal", "nada": "warn", "butir": ["Sebagian"]}]}
```

```visual
{"id": "hati", "jenis": "pohon", "judul": "Algoritma: dosis oral pada sirosis", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Obat ekstraksi tinggi?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "F oral bisa naik tajam", "alasan": "Mulai dosis rendah.", "nada": "bad"}, "c": {"tanya": "Ikatan protein tinggi atau metabolisme enzim?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Bersihan bisa turun", "alasan": "Pantau.", "nada": "warn"}, "e": {"hasil": "Perubahan lebih kecil", "alasan": "Tetap nilai.", "nada": "info"}}}
```

Seberapa banyak yang hilang di hati digambarkan oleh **rasio ekstraksi**, yaitu bersihan hati dibagi aliran darah hati. Angka tinggi berarti hati mengambil sebagian besar obat dalam sekali lewat, dan F oral menjadi kecil. Contoh obat dengan ekstraksi tinggi antara lain beberapa obat jantung dan pereda nyeri kuat yang dosis oralnya jauh lebih besar daripada suntikannya.

Obat ekstraksi tinggi juga peka terhadap aliran darah hati, dan perubahan kecil pada ekstraksi dapat mengubah F sangat besar. Bila ekstraksi turun dari 0,9 menjadi 0,8, fraksi yang lolos berlipat dua. Itulah sebabnya penyakit hati atau penghambat enzim dapat menimbulkan lonjakan paparan yang tidak sebanding.

Rute lain dipakai untuk menghindari jalan ini: sublingual dan bukal langsung menuju vena sistemik, suntikan dan transdermal tidak melewati usus, sedangkan rektal hanya menghindari sebagian karena sebagian vena rektum tetap menuju hati.

Dinding usus ikut mengambil bagian. Enzim CYP3A4 dan pompa P-gp di enterosit dapat mengurangi jumlah yang sampai ke porta, sehingga F oral sebenarnya adalah hasil perkalian tiga tahap: fraksi yang terserap ke sel, fraksi yang lolos dinding usus, dan fraksi yang lolos hati. Kehilangan kecil di tiap tahap menumpuk. Penghambat enzim dan pompa yang bekerja di usus dapat menaikkan paparan walaupun bersihan hati tidak berubah.

Contoh angka membantu. Obat dengan fraksi terabsorpsi 0,9, lolos dinding usus 0,8, dan lolos hati 0,5 memiliki F sekitar 0,36. Bila penghambat enzim menaikkan lolos dinding usus menjadi hampir 1 dan lolos hati menjadi 0,75, F naik menjadi sekitar 0,68, hampir dua kali lipat, tanpa perubahan dosis. Untuk obat bermargin sempit, kenaikan sebesar itu dapat berbahaya.

Persamaan yang menghubungkan F oral dengan ekstraksi hati mengasumsikan obat dikeluarkan hanya oleh hati dan diserap sempurna. Bila sebagian dikeluarkan ginjal atau sebagian tidak diserap, perhitungan harus disesuaikan. Gunakan rumus sebagai perkiraan arah, lalu bandingkan dengan data nyata.

Perhatikan bahwa usia juga memengaruhi sisi hati: pada lansia aliran darah hati menurun dan pada bayi baru lahir sebagian enzim belum matang. Karena itu dosis awal pada kedua kelompok biasanya lebih hati-hati, terutama untuk obat ekstraksi tinggi, dan dinaikkan bertahap menurut respons.

## Faktor yang memengaruhi

```visual
{"id": "faktor", "jenis": "banding", "judul": "Faktor yang menggeser F", "baris": ["Contoh"], "panel": [{"judul": "Formula", "nilai": ["disolusi"], "nada": "info"}, {"judul": "Makanan", "nilai": ["lemak, mineral"], "nada": "warn"}, {"judul": "Interaksi", "nilai": ["CYP, P-gp"], "nada": "bad"}, {"judul": "Penyakit", "nilai": ["hati, usus"], "nada": "warn"}]}
```

Bioavailabilitas bukan sifat tetap zat. Ia dipengaruhi sediaan, makanan, obat lain, penyakit, usia, dan variasi genetik enzim.

```visual
{"id": "makan", "jenis": "pohon", "judul": "Algoritma: F berubah, kenapa?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Ganti merek atau bentuk?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Cek disolusi dan BE", "alasan": "Sediaan.", "nada": "warn"}, "c": {"tanya": "Obat baru atau jus?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Interaksi enzim atau pompa", "alasan": "Sesuaikan.", "nada": "bad"}, "e": {"hasil": "Cek cara minum dan penyakit", "alasan": "Riwayat lengkap.", "nada": "info"}}}
```

Variasi antarorang juga besar. Dua pasien minum dosis sama dapat memiliki paparan berbeda beberapa kali lipat karena enzim yang lebih aktif atau kurang aktif sejak lahir, usia, atau penyakit. Variasi dalam satu orang dari hari ke hari juga ada, terutama pada obat yang penyerapannya bergantung makanan.

Pada bayi, lansia, ibu hamil, dan pasien sakit berat, anggapan dari orang dewasa sehat tidak selalu berlaku. Data bioavailabilitas dalam brosur biasanya berasal dari sukarelawan sehat dalam keadaan puasa, sehingga hasil di bangsal dapat berbeda.

Makanan memberi pengaruh yang berbeda pada tiap obat. Untuk obat lipofil yang sukar larut, makanan berlemak dapat menaikkan jumlah terserap beberapa kali lipat. Untuk obat yang membentuk kelat atau dirusak asam yang lama bertahan, makanan justru menurunkannya. Petunjuk sebelum atau sesudah makan pada label berasal dari studi semacam ini.

Kondisi puasa dan sesudah makan bukan satu-satunya variabel waktu. Irama tubuh, posisi badan, aktivitas, dan asupan cairan juga dapat mengubah laju serap, walaupun biasanya kecil. Untuk obat tertentu dengan jendela terapi sempit, pasien dianjurkan konsisten minum dengan cara yang sama setiap hari, sehingga variasi paparan berkurang dan penyesuaian dosis menjadi lebih bermakna.

Daftar yang berguna untuk disusun saat menilai kasus: sediaan apa dan mereknya, kapan diminum relatif terhadap makan, obat lain termasuk yang dibeli bebas, penyakit hati, ginjal, dan saluran cerna, serta kapan sampel darah diambil bila ada. Jawaban atas daftar ini sering sudah menjelaskan paparan yang tidak sesuai sebelum hitungan apa pun dilakukan.

## Perhitungan AUC

```visual
{"id": "trap", "jenis": "tahap", "judul": "Menghitung AUC trapesium", "tahap": [{"label": "1", "judul": "Susun", "nada": "info", "butir": ["waktu, kadar"]}, {"label": "2", "judul": "Luas tiap potong", "nada": "info", "butir": ["rata kadar x selang"]}, {"label": "3", "judul": "Jumlahkan", "nada": "good", "butir": ["AUC 0-t"]}, {"label": "4", "judul": "Ekor", "nada": "warn", "butir": ["Ct/k"]}]}
```

Cara praktis menghitung luas adalah **trapesium**: tiap selang waktu dianggap trapesium, luasnya rata-rata dua kadar dikali lama selang. Semua potongan dijumlahkan. Untuk paparan total sampai tak hingga, ditambahkan ekor yang dihitung dari kadar terakhir dibagi konstanta eliminasi.

```visual
{"id": "auc", "jenis": "kalkulator", "judul": "Satu trapesium", "input": [{"k": "c1", "l": "Kadar awal", "v": 8, "u": ""}, {"k": "c2", "l": "Kadar akhir", "v": 4, "u": ""}, {"k": "dt", "l": "Selang", "v": 2, "u": "jam"}], "langkah": [], "hasil": {"l": "Luas", "f": "(c1+c2)/2*dt", "u": "", "catatan": "Jumlahkan semua potong."}, "contoh": [{"nama": "selang 4", "nilai": {"dt": 4}}]}
```

```visual
{"id": "ekor", "jenis": "kalkulator", "judul": "Ekor AUC sampai tak hingga", "input": [{"k": "c", "l": "Kadar terakhir", "v": 2, "u": ""}, {"k": "k", "l": "Konstanta eliminasi", "v": 0.2, "u": "/jam"}], "langkah": [], "hasil": {"l": "Ekor", "f": "c/k", "u": "", "catatan": "Ditambahkan ke AUC 0-t."}, "contoh": [{"nama": "k 0,1", "nilai": {"k": 0.1}}]}
```

```visual
{"id": "pasangan", "jenis": "banding", "judul": "Keluhan dan hal yang diperiksa", "baris": ["Periksa"], "panel": [{"judul": "Kurang efek", "nilai": ["cara minum, sediaan"], "nada": "warn"}, {"judul": "Efek berlebih", "nilai": ["hati, interaksi"], "nada": "bad"}, {"judul": "Ganti rute", "nilai": ["konversi dosis"], "nada": "info"}]}
```

> [!klinis] Kembali ke kasus
> Dosis oral lebih besar karena sebagian hilang sebelum sistemik. Pada sirosis, lintas pertama berkurang sehingga kadar naik. Pergantian sediaan dapat mengubah pelepasan.

> [!warning] Jangan konversi satu banding satu
> Mengubah rute memerlukan penyesuaian dosis menurut F.

> [!tip] Koreksi dosis
> Saat membandingkan AUC, selalu masukkan perbandingan dosis.

Contoh hitungan singkat: kadar pada jam ke nol 0, jam ke satu 8, jam ke dua 6. Potongan pertama luasnya setengah dari delapan dikali satu jam, yaitu 4. Potongan kedua setengah dari delapan tambah enam dikali satu jam, yaitu 7. Totalnya 11 satuan kadar jam. Bila kadar terakhir 6 dan konstanta eliminasi 0,3 per jam, ekornya 20, sehingga total sampai tak hingga 31. Ekor yang besar seperti ini menandakan pengamatan terlalu pendek dan hasilnya kurang dapat dipercaya.

Ketepatan luas trapesium bergantung pada titik sampel. Sampel yang rapat di sekitar puncak menangkap Cmax dengan lebih baik, dan sampel yang cukup panjang di fase eliminasi membuat ekor kecil.

Saat membaca tabel farmakokinetik pada jurnal, perhatikan rancangannya: dosis tunggal atau berulang, puasa atau makan, jumlah dan jenis subjek, serta metode analisis. Angka yang sama dapat berarti berbeda bila kondisinya berbeda. Perbandingan antarpenelitian yang berbeda subjek lebih lemah daripada perbandingan dua sediaan pada subjek yang sama dalam satu penelitian.

Pada akhirnya, angka AUC yang dihitung dengan rapi tetap bergantung pada mutu data. Waktu pengambilan sampel yang dicatat salah, sampel yang rusak karena penyimpanan, atau metode yang tidak peka pada kadar rendah akan menghasilkan luas yang keliru walaupun rumusnya benar. Karena itu penanggung jawab penelitian menetapkan jadwal, cara penanganan sampel, dan batas deteksi sejak awal, lalu memastikan semuanya dipatuhi oleh setiap petugas yang terlibat sejak subjek datang sampai hasil kadar dilaporkan, diperiksa ulang, dan disimpan sebagai arsip penelitian yang sah dan lengkap.

## Sudut Dokter

Dokter menyesuaikan dosis saat mengganti rute, mewaspadai obat ekstraksi tinggi pada penyakit hati, dan menanyakan obat serta minuman yang dapat mengubah paparan.

Dokter juga perlu mengingat bahwa konversi dosis antarrute tidak selalu satu rumus. Untuk obat dengan metabolit aktif, perubahan rute mengubah perbandingan obat induk dan metabolit sehingga respons dan efek samping dapat berbeda dari sekadar hitungan F. Pemantauan klinis tetap diperlukan setelah mengubah rute.

Pada pasien dengan selang makan, obat oral mungkin dilepaskan di lokasi berbeda atau diikat nutrisi enteral. Dokter perlu mempertimbangkan hal ini dan berkoordinasi dengan apoteker tentang sediaan yang sesuai serta jeda pemberian dengan nutrisi.

## Sudut Apoteker

Apoteker menghitung konversi dosis antarrute, menilai dampak penggantian sediaan, dan menafsirkan kadar obat dalam darah bersama waktu pengambilannya.

Saat menerima pertanyaan tentang obat yang tidak bekerja, apoteker menanyakan produk yang dipakai, cara minum, makanan, obat lain, dan penyakit, lalu menilai kemungkinan perubahan paparan sebelum menyarankan perubahan dosis.

Bila dokter meminta konversi rute, apoteker menghitung dosis dari F, menulis asumsinya, dan menyarankan pemantauan klinis pada hari-hari pertama setelah perubahan.

## Pola kasus high-yield {highyield}

- Dosis oral lebih besar: lintas pertama.
- Sirosis dan obat ekstraksi tinggi: hati-hati.
- F absolut pembandingnya intravena.
- AUC: jumlah paparan.
- Trapesium plus ekor.
- Sublingual menghindari hati.

## Flashcard {kartu}

- [bioavailabilitas absolut dan relatif] Apa arti fraksi obat mencapai sistemik? :: Bioavailabilitas
- [bioavailabilitas absolut dan relatif] Berapa nilai F rute intravena? :: Seratus persen
- [bioavailabilitas absolut dan relatif] Apa pembanding pada F absolut? :: Rute intravena
- [bioavailabilitas absolut dan relatif] Apa pembanding pada F relatif? :: Sediaan lain
- [bioavailabilitas absolut dan relatif] Apa harus dikoreksi saat dosis berbeda? :: Perbandingan dosis
- [bioavailabilitas absolut dan relatif] Apa dua sisi bioavailabilitas obat? :: Jumlah dan laju
- [bioavailabilitas absolut dan relatif] Apa arti F setengah pada oral? :: Separuh tiba
- [bioavailabilitas absolut dan relatif] Apa rute dengan paparan penuh? :: Suntikan vena
- [parameter farmakokinetik] Apa kadar tertinggi pada kurva plasma? :: Cmax puncak
- [parameter farmakokinetik] Apa waktu saat kadar puncak tercapai? :: Tmax puncak
- [parameter farmakokinetik] Apa luas di bawah kurva plasma? :: AUC paparan
- [parameter farmakokinetik] Apa hubungan AUC dengan bersihan? :: Berbanding terbalik
- [parameter farmakokinetik] Apa rumus konstanta laju eliminasi? :: CL per Vd
- [parameter farmakokinetik] Apa rumus waktu paruh obat? :: 0,693 per k
- [parameter farmakokinetik] Apa tanda absorpsi lambat pada kurva? :: Tmax mundur
- [parameter farmakokinetik] Apa ukuran jumlah obat masuk? :: AUC total
- [eliminasi lintas pertama] Apa hilangnya obat sebelum ke sistemik? :: Lintas pertama
- [eliminasi lintas pertama] Apa organ utama metabolisme presistemik? :: Hati manusia
- [eliminasi lintas pertama] Apa pembuluh yang membawa obat usus? :: Vena porta
- [eliminasi lintas pertama] Apa rasio bersihan hati per aliran? :: Rasio ekstraksi
- [eliminasi lintas pertama] Apa rute yang menghindari hati sepenuhnya? :: Sublingual bukal
- [eliminasi lintas pertama] Apa akibat sirosis pada obat ekstraksi tinggi? :: Kadar naik
- [eliminasi lintas pertama] Berapa kira-kira aliran darah hati? :: Sembilan puluh liter
- [eliminasi lintas pertama] Apa enzim dinding usus yang terkenal? :: CYP3A4 usus
- [faktor yang memengaruhi] Apa makanan dapat mengubah bioavailabilitas obat? :: Ya bisa
- [faktor yang memengaruhi] Apa jus buah yang terkenal berinteraksi? :: Jus grapefruit
- [faktor yang memengaruhi] Apa sifat sediaan yang memengaruhi F? :: Pelepasan larut
- [faktor yang memengaruhi] Apa variasi bawaan yang mengubah metabolisme? :: Genetik enzim
- [faktor yang memengaruhi] Apa organ sakit yang menaikkan F? :: Hati rusak
- [faktor yang memengaruhi] Apa kondisi usus yang menurunkan F? :: Radang atau reseksi
- [faktor yang memengaruhi] Apa interaksi penghambat enzim terhadap paparan? :: Paparan naik
- [faktor yang memengaruhi] Apa interaksi penginduksi enzim pada paparan? :: Paparan turun
- [perhitungan AUC] Apa metode praktis menghitung luas kurva? :: Trapesium linear
- [perhitungan AUC] Apa rumus luas satu trapesium? :: Rata kadar kali waktu
- [perhitungan AUC] Apa ditambahkan untuk paparan total? :: Ekor ekstrapolasi
- [perhitungan AUC] Apa rumus ekor kurva eliminasi? :: Kadar per k
- [perhitungan AUC] Apa satuan umum AUC plasma? :: mg jam per liter
- [perhitungan AUC] Apa data diperlukan untuk menghitung AUC? :: Waktu dan kadar
- [perhitungan AUC] Apa akibat sampel terlalu jarang? :: Luas tak akurat
- [perhitungan AUC] Apa nama AUC dari nol sampai terakhir? :: AUC nol-t
