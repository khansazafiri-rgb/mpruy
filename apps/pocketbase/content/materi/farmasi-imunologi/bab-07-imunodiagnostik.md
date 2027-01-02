<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan prinsip uji berbasis antigen dan antibodi.
- Menjelaskan aglutinasi dan penentuan golongan darah.
- Menjelaskan bentuk ELISA dan strip cepat.
- Mengenal imunofluoresensi dan flow cytometry.
- Menghitung dan menafsirkan sensitivitas, spesifisitas, dan nilai duga.

## Kasus pembuka

Seorang ibu hamil yang sehat menjalani skrining rutin di puskesmas. Tes cepat HIV menunjukkan hasil reaktif. Ia menangis dan bertanya apakah bayinya pasti sakit. Petugas yang belum berpengalaman ingin segera memberi tahu bahwa ia positif.

Apakah satu hasil reaktif sudah cukup, mengapa, dan apa langkah yang benar?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Uji berbasis antibodi", "d": "kenali lewat ikatan", "anak": [{"t": "Aglutinasi", "d": "gumpalan", "anak": [{"t": "Golongan darah"}]}, {"t": "ELISA", "d": "enzim", "anak": [{"t": "Sumur"}]}, {"t": "Cepat", "d": "strip", "anak": [{"t": "RDT"}]}, {"t": "Fluoresen", "d": "cahaya", "anak": [{"t": "Flow"}]}, {"t": "Tafsir", "d": "angka", "anak": [{"t": "Sensitivitas"}]}]}}
```

Antibodi mengenali sasarannya dengan sangat khas. Sifat itu dipakai untuk mencari satu zat di dalam campuran yang rumit seperti darah. Kadang yang dicari **antigen**, bagian dari kuman atau zat tubuh; kadang yang dicari **antibodi**, tanda bahwa tubuh pernah merespons.

```visual
{"id": "dasar", "jenis": "banding", "judul": "Yang dicari", "baris": ["Arti"], "panel": [{"judul": "Antigen", "nilai": ["bagian kuman itu sendiri, infeksi kini"], "nada": "bad"}, {"judul": "Antibodi", "nilai": ["tanggapan tubuh, butuh waktu"], "nada": "info"}]}
```

Karena ikatan antigen dan antibodi tidak terlihat mata, tiap metode menambahkan cara membuatnya tampak: gumpalan, warna dari enzim, garis pada strip, atau cahaya. Cara membuatnya tampak menentukan kecepatan, kepekaan, dan biayanya.

Uji imunologi telah mengubah cara penyakit dikenali. Dahulu banyak infeksi hanya diduga dari gejala, lalu dipastikan dengan menumbuhkan kuman berhari-hari. Antibodi memberi jalan pintas: ia dapat menemukan jejak kuman yang sulit ditumbuhkan, mengukur hormon dalam jumlah yang sangat kecil, dan memantau kadar obat. Prinsip yang sama dipakai dari tes kehamilan di rumah sampai mesin besar di laboratorium rujukan.

Sebelum memilih uji, tanyakan dulu apa yang ingin diketahui. Pertanyaan yang berbeda memerlukan uji yang berbeda, dan jawaban yang benar terhadap pertanyaan salah tidak menolong pasien.

Kekhasan ikatan antibodi juga punya batas. Molekul yang bentuknya mirip dapat ikut terikat, dan antibodi yang sangat mirip dapat tidak dibedakan. Karena itu setiap metode diuji dahulu seberapa sering ia keliru sebelum dipakai untuk pasien, dan hasil tak terduga selalu dibandingkan dengan keadaan klinis.

Satuan hasil pun berbeda. Ada uji yang menjawab ya atau tidak, ada yang memberi titer, dan ada yang memberi kadar dengan satuan tertentu. Membandingkan angka dari dua metode yang berbeda tanpa memperhatikan satuannya dapat menyesatkan, apalagi untuk memantau perkembangan seorang pasien dari waktu ke waktu.

Di balik semua metode ada satu keseimbangan yang sama: makin cepat dan sederhana suatu uji, biasanya makin banyak kepekaan yang dikorbankan. Laboratorium besar mampu mendeteksi jumlah zat yang jauh lebih kecil, tetapi butuh alat, listrik, petugas terlatih, dan waktu. Memilih uji berarti memilih titik yang tepat di antara keduanya untuk keadaan pasien saat itu.

## Aglutinasi

```visual
{"id": "agl", "jenis": "banding", "judul": "Jenis aglutinasi", "baris": ["Cara", "Contoh"], "panel": [{"judul": "Langsung", "nilai": ["sel/kuman menggumpal", "golongan darah"], "nada": "good"}, {"judul": "Tidak langsung", "nilai": ["partikel dilapisi antigen", "lateks"], "nada": "info"}, {"judul": "Hambatan", "nilai": ["gumpalan dicegah", "tes hormon klasik"], "nada": "warn"}]}
```

**Aglutinasi** adalah penggumpalan partikel oleh antibodi. Karena tiap antibodi memiliki setidaknya dua lengan, ia dapat menyambung partikel menjadi jaringan yang terlihat mata. IgM sangat kuat menggumpalkan.

```visual
{"id": "golongan", "jenis": "pasangan", "judul": "Golongan darah ABO", "pasangan": [{"a": "A", "b": "antigen A, anti B"}, {"a": "B", "b": "antigen B, anti A"}, {"a": "AB", "b": "kedua antigen, tanpa antibodi"}, {"a": "O", "b": "tanpa antigen, anti A dan B"}, {"a": "Rhesus", "b": "antigen D"}]}
```

Penentuan golongan darah **ABO** adalah contoh paling dikenal. Sel darah diteteskan antiserum anti A dan anti B; gumpalan menandakan antigen ada. Pemeriksaan silang antara darah donor dan penerima memastikan keamanan transfusi.

```visual
{"id": "titer_a", "jenis": "kalkulator", "judul": "Titer pengenceran berlipat dua", "input": [{"k": "n", "l": "Tabung positif terakhir ke", "v": 5, "u": ""}], "langkah": [], "hasil": {"l": "Titer 1 banding", "f": "pow(2,n)", "u": "", "catatan": "Tabung 1 = 1:2, tabung 2 = 1:4 dst."}, "contoh": [{"nama": "lebih rendah", "nilai": {"n": 3}}]}
```

**Titer** adalah pengenceran tertinggi yang masih memberi hasil positif. Angka 1:160 lebih kuat daripada 1:40. Bila kadar antibodi sangat tinggi, gumpalan bisa tidak terbentuk pada tabung awal, disebut efek prozon, sehingga deret pengenceran diperlukan.

Uji aglutinasi lateks memakai butiran kecil berlapis antigen atau antibodi agar gumpalan mudah dilihat. Cepat dan murah, tetapi membacanya bergantung pada ketelitian mata dan petunjuk waktu.

Pengambilan dan penanganan sampel menentukan mutu hasil sama seperti reagennya. Darah yang pecah, serum yang terlalu lama di suhu ruang, atau label yang tertukar dapat menghasilkan angka yang tampak meyakinkan tetapi salah. Tahap sebelum pemeriksaan justru tempat banyak kesalahan terjadi, sehingga identifikasi pasien dan waktu pengambilan dicatat.

Aglutinasi juga digunakan untuk mengenali kuman yang sudah dibiakkan, misalnya menentukan serotipe, dengan antiserum khusus. Gumpalan yang jelas dalam waktu singkat menunjukkan antigen yang dicari ada pada koloni tersebut.

Penentuan golongan darah dilakukan dua arah. Sel pasien diuji dengan antiserum untuk mencari antigen, lalu serum pasien diuji dengan sel yang golongannya diketahui untuk mencari antibodi. Kedua hasil harus cocok; bila tidak, dicari penyebabnya sebelum darah diberikan. Kesalahan label sampel adalah penyebab paling berbahaya dari transfusi yang tidak cocok, sehingga identitas diperiksa pada saat pengambilan, bukan sesudahnya.

Uji Coombs memakai antibodi terhadap antibodi manusia untuk menampakkan antibodi yang menempel pada sel darah merah tetapi tidak cukup kuat menggumpalkannya sendiri. Cara ini berguna pada anemia hemolitik dan pada bayi dengan ketidakcocokan rhesus.

Selain membaca gumpalan, petugas perlu mengenali gangguan yang menyerupainya. Sel darah yang menumpuk seperti koin karena protein plasma tinggi dapat tampak sebagai gumpalan. Perbedaannya, tumpukan itu terurai bila ditambah larutan garam, sedangkan aglutinasi sejati tetap bertahan. Contoh kecil ini menunjukkan mengapa kontrol dan pengamatan teliti tetap diperlukan walau metodenya sederhana.

## ELISA

```visual
{"id": "elisa_sk", "jenis": "skema", "judul": "Langkah ELISA: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"antigen di sumur\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Lapisi</text></g><g data-tip=\"sampel lalu cuci\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ikat</text></g><g data-tip=\"konjugat enzim\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Warnai</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga inti"]}, {"judul": "Lapisi", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"antigen di sumur\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Lapisi</text></g><g data-tip=\"sampel lalu cuci\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ikat</text></g><g data-tip=\"konjugat enzim\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Warnai</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Fase padat"]}, {"judul": "Ikat", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"antigen di sumur\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Lapisi</text></g><g data-tip=\"sampel lalu cuci\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ikat</text></g><g data-tip=\"konjugat enzim\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Warnai</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Cuci bebas"]}, {"judul": "Warnai", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"antigen di sumur\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Lapisi</text></g><g data-tip=\"sampel lalu cuci\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ikat</text></g><g data-tip=\"konjugat enzim\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Warnai</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Warna = jumlah"]}]}
```

**ELISA** memakai antibodi atau antigen yang ditempelkan pada dasar sumur plastik, lalu pendeteksi berlabel enzim. Setelah sisa yang tidak terikat dicuci, substrat ditambahkan dan warna muncul sebanding dengan jumlah zat yang terikat. Pembacaan dengan alat memberi angka, sehingga hasil bisa kuantitatif dan banyak sampel dikerjakan sekaligus.

```visual
{"id": "tipe_el", "jenis": "banding", "judul": "Bentuk ELISA", "baris": ["Dicari", "Sifat"], "panel": [{"judul": "Tidak langsung", "nilai": ["antibodi pasien", "peka, umum"], "nada": "info"}, {"judul": "Sandwich", "nilai": ["antigen", "sangat khas"], "nada": "good"}, {"judul": "Kompetitif", "nilai": ["molekul kecil", "warna terbalik"], "nada": "warn"}]}
```

Pada **sandwich**, antigen diapit dua antibodi yang mengenali epitop berbeda, sehingga sangat khas. Pada **kompetitif**, zat dari sampel bersaing dengan zat berlabel; makin banyak zat di sampel, makin sedikit warna. Cara ini cocok untuk molekul kecil seperti hormon atau obat.

```visual
{"id": "kurva_el", "jenis": "kurva", "judul": "Kurva baku ELISA sandwich", "kualitatif": true, "x": {"min": 0, "max": 100, "label": "Kadar antigen"}, "y": {"min": 0, "max": 100, "label": "Serapan relatif"}, "seri": [{"nama": "Sandwich", "nada": "good", "titik": [[0, 5], [20, 30], [40, 60], [60, 80], [80, 90], [100, 93]]}]}
```

Kurva baku dari larutan yang diketahui kadarnya dipakai membaca sampel. Kurva mendatar pada kadar tinggi, sehingga sampel di luar rentang diencerkan ulang. Langkah **pencucian** yang buruk adalah penyebab tersering warna latar tinggi.

```visual
{"id": "od", "jenis": "kalkulator", "judul": "Rasio terhadap batas positif", "input": [{"k": "s", "l": "Serapan sampel", "v": 0.9, "u": ""}, {"k": "c", "l": "Nilai batas", "v": 0.3, "u": ""}], "langkah": [], "hasil": {"l": "Rasio", "f": "s/c", "u": "", "catatan": "Di atas 1 dianggap reaktif menurut kit."}, "contoh": [{"nama": "lemah", "nilai": {"s": 0.25}}]}
```

Setiap kit menentukan nilai batas sendiri. Hasil di sekitar batas, sering disebut zona abu-abu, diulang atau dikonfirmasi, bukan dipaksakan positif atau negatif.

Setiap seri pemeriksaan disertai kontrol positif dan negatif. Bila kontrol tidak memberi hasil yang diharapkan, seluruh seri dibatalkan dan diulang. Kebiasaan ini melindungi pasien dari hasil yang tidak sah tetapi tampak wajar.

Laboratorium juga mengikuti uji banding antar laboratorium. Sampel yang sama dikirim ke banyak tempat, lalu hasil dibandingkan untuk menemukan penyimpangan yang tidak terlihat dari dalam.

Desain ELISA menentukan lamanya kerja. Ada beberapa tahap inkubasi dan pencucian, sehingga hasil memakan waktu dibanding strip cepat. Sebagai imbalannya, puluhan hingga ratusan sampel dikerjakan pada satu pelat, pembacaan objektif, dan hasil tersimpan. Metode otomatis berbasis cahaya kimia memakai prinsip yang sama dengan kepekaan lebih tinggi dan banyak dipakai di rumah sakit.

Pipet yang tidak akurat, sumur yang mengering, dan waktu inkubasi yang berbeda antar sumur adalah sumber penyimpangan yang sering. Menguji sampel dan standar secara ganda memperlihatkan apakah pengerjaan konsisten.

Hasil ELISA sering dilaporkan beserta satuan internasional atau rasio terhadap nilai batas. Untuk memantau pasien, sebaiknya dipakai laboratorium dan metode yang sama, sehingga perubahan angka mencerminkan perubahan penyakit, bukan perbedaan alat. Perubahan kecil masih dapat berasal dari variasi pengerjaan biasa.

## Imunokromatografi

```visual
{"id": "rdt", "jenis": "skema", "judul": "Cara kerja strip cepat: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"diteteskan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sampel</text></g><g data-tip=\"bertemu partikel\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Mengalir</text></g><g data-tip=\"uji dan kontrol\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Garis</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Aliran kapiler"]}, {"judul": "Sampel", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"diteteskan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sampel</text></g><g data-tip=\"bertemu partikel\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Mengalir</text></g><g data-tip=\"uji dan kontrol\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Garis</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "warn", "butir": ["Volume tepat"]}, {"judul": "Alir", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"diteteskan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sampel</text></g><g data-tip=\"bertemu partikel\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Mengalir</text></g><g data-tip=\"uji dan kontrol\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Garis</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "info", "butir": ["Partikel emas"]}, {"judul": "Garis", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"diteteskan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sampel</text></g><g data-tip=\"bertemu partikel\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Mengalir</text></g><g data-tip=\"uji dan kontrol\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Garis</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Kontrol wajib"]}]}
```

**Imunokromatografi** atau uji aliran lateral adalah dasar tes kehamilan dan tes antigen cepat. Sampel mengalir menarik antibodi berlabel partikel berwarna, lalu tertangkap di garis uji. **Garis kontrol** membuktikan cairan sudah mengalir dan reagen bekerja.

```visual
{"id": "baca", "jenis": "banding", "judul": "Membaca strip", "baris": ["Garis kontrol", "Garis uji"], "panel": [{"judul": "Positif", "nilai": ["ada", "ada"], "nada": "bad"}, {"judul": "Negatif", "nilai": ["ada", "tidak ada"], "nada": "good"}, {"judul": "Tidak sah", "nilai": ["tidak ada", "apa pun"], "nada": "warn"}]}
```

Keuntungannya cepat, tanpa alat, dan dapat dikerjakan di lapangan. Kelemahannya kepekaan lebih rendah daripada uji laboratorium, serta bergantung pada volume sampel, waktu baca, dan penyimpanan kit. Membaca terlalu lambat dapat memunculkan garis palsu karena penguapan.

> [!klinis] Waktu baca
> Ikuti waktu yang tertera; garis yang muncul setelahnya tidak bermakna.

Kit cepat disimpan sesuai suhu pada kemasan dan tidak boleh dibuka terlalu lama sebelum dipakai karena kelembapan merusak strip. Kit yang kedaluwarsa tidak dipakai walaupun masih tampak baik. Jumlah tetesan pelarut mengikuti petunjuk, karena terlalu sedikit dapat menghentikan aliran dan terlalu banyak mengencerkan sampel.

Tes urine kehamilan paling baik dilakukan dengan urine pagi yang lebih pekat. Bila dilakukan terlalu dini, hasil negatif belum menyingkirkan kehamilan sehingga diulang beberapa hari kemudian.

Uji cepat juga mendekatkan layanan kepada orang yang sulit datang ke laboratorium. Pada malaria, dengue, dan sifilis, hasil dalam hitungan belas menit memungkinkan tindakan pada kunjungan yang sama sehingga pasien tidak hilang sebelum menerima hasil. Keuntungan itu baru nyata bila petugas terlatih, kit disimpan benar, dan ada jalur rujukan untuk hasil yang meragukan.

Membaca garis yang sangat tipis sering membingungkan. Selama muncul dalam waktu baca dan garis kontrol ada, garis tipis umumnya dianggap garis, tetapi petunjuk kit menjadi acuan dan konfirmasi tetap dilakukan untuk keputusan penting.

Kit yang disimpan pada suhu salah dapat tetap memunculkan garis kontrol padahal garis ujinya sudah kurang peka. Karena itu garis kontrol bukan jaminan tunggal mutu, dan riwayat penyimpanan ikut diperhatikan saat hasil tidak sesuai dugaan.

## Imunofluoresensi dan flow

```visual
{"id": "fluor", "jenis": "pasangan", "judul": "Imunofluoresensi", "pasangan": [{"a": "Langsung", "b": "antibodi berlabel pada jaringan"}, {"a": "Tidak langsung", "b": "antibodi kedua berlabel"}, {"a": "Pola ANA", "b": "homogen, bintik"}, {"a": "Mikroskop", "b": "cahaya khusus"}, {"a": "Pemakai", "b": "butuh keahlian"}]}
```

Antibodi diberi zat yang memancarkan cahaya saat disinari gelombang tertentu. Pada **imunofluoresensi**, pola cahaya pada jaringan atau sel memberi petunjuk, misalnya pola ANA pada penyakit autoimun. Pembacaan memerlukan pengalaman.

```visual
{"id": "flow", "jenis": "alur", "judul": "Flow cytometry", "langkah": [{"t": "Sel diberi antibodi berwarna", "d": "", "nada": "info"}, {"t": "Alir satu per satu", "d": "lewat laser", "nada": "warn"}, {"t": "Sinyal dihitung", "d": "ukuran dan warna", "nada": "good"}, {"t": "Jumlah CD4", "d": "misalnya", "nada": "info"}]}
```

**Flow cytometry** mengalirkan sel satu per satu melewati laser. Alat mengukur ukuran sel dan warna antibodi yang menempel, sehingga menghitung jumlah tiap jenis, misalnya CD4 pada pemantauan HIV atau penanda pada kanker darah.

Pemeriksaan berbasis antibodi juga dipakai untuk memantau kadar obat. Kadar imunosupresan dan sebagian antibiotik dipantau dengan cara ini agar dosis berada pada rentang aman. Perlu diketahui bahwa antibodi dapat mengenali metabolit yang mirip, sehingga angka dari cara berbeda tidak selalu sama persis.

Penyimpangan lain datang dari antibodi pasien sendiri, misalnya antibodi terhadap protein hewan yang dipakai dalam reagen, yang dapat memberi angka palsu. Bila hasil tidak sesuai keadaan klinis, hal ini dipertimbangkan dan sampel diperiksa dengan cara lain.

Flow cytometry membutuhkan sel yang masih utuh, sehingga sampel harus diperiksa dalam batas waktu tertentu dan tidak boleh beku. Hasilnya berupa titik-titik pada grafik yang dikelompokkan menurut penanda. Penentuan batas kelompok dilakukan oleh petugas terlatih, dan kontrol dipakai untuk membedakan sinyal nyata dari warna latar.

Pada imunofluoresensi, pola tertentu memberi arah penyakit tetapi tidak berdiri sendiri. Titer yang rendah sering ditemukan pada orang sehat, sehingga dokter menimbang gejala sebelum memberi arti.

Imunodiagnostik terus berkembang ke arah alat kecil yang dibaca otomatis dan beberapa penanda sekaligus dari setetes darah. Apa pun bentuk barunya, pertanyaan dasarnya tetap: apa yang diikat antibodi, bagaimana ikatan itu ditampakkan, dan seberapa sering hasilnya keliru pada orang yang diperiksa.

## Interpretasi hasil

```visual
{"id": "dua2", "jenis": "banding", "judul": "Tabel dua kali dua", "baris": ["Sakit", "Sehat"], "panel": [{"judul": "Tes positif", "nilai": ["benar positif", "positif palsu"], "nada": "warn"}, {"judul": "Tes negatif", "nilai": ["negatif palsu", "benar negatif"], "nada": "info"}]}
```

Tidak ada uji yang sempurna. **Sensitivitas** menyatakan kemampuan menemukan yang sakit; **spesifisitas** menyatakan kemampuan menyatakan sehat pada yang tidak sakit. Uji skrining dipilih yang peka agar sedikit yang terlewat, lalu uji konfirmasi dipilih yang khas.

```visual
{"id": "sens", "jenis": "kalkulator", "judul": "Sensitivitas dan spesifisitas", "input": [{"k": "tp", "l": "Benar positif", "v": 90, "u": ""}, {"k": "fn", "l": "Negatif palsu", "v": 10, "u": ""}, {"k": "tn", "l": "Benar negatif", "v": 180, "u": ""}, {"k": "fp", "l": "Positif palsu", "v": 20, "u": ""}], "langkah": [], "hasil": {"l": "Sensitivitas", "f": "tp*100/(tp+fn)", "u": "%", "catatan": "Spesifisitas = tn/(tn+fp)."}, "contoh": [{"nama": "tes lain", "nilai": {"tp": 99, "fn": 1}}]}
```

**Nilai duga positif** menjawab pertanyaan pasien: bila hasilku positif, seberapa besar kemungkinan aku sakit? Jawabannya bergantung pada seberapa sering penyakit itu di kelompok yang diperiksa. Pada penyakit jarang, sebagian besar positif bisa jadi palsu walaupun spesifisitas tinggi.

```visual
{"id": "ppv", "jenis": "kalkulator", "judul": "Nilai duga positif", "input": [{"k": "tp", "l": "Benar positif", "v": 9, "u": ""}, {"k": "fp", "l": "Positif palsu", "v": 99, "u": ""}], "langkah": [], "hasil": {"l": "NDP", "f": "tp*100/(tp+fp)", "u": "%", "catatan": "Rendah bila penyakit jarang, walau tes bagus."}, "contoh": [{"nama": "prevalensi tinggi", "nilai": {"tp": 90, "fp": 10}}]}
```

```visual
{"id": "jendela", "jenis": "alur", "judul": "Masa jendela", "langkah": [{"t": "Terpapar", "d": "belum terdeteksi", "nada": "warn"}, {"t": "Antigen muncul", "d": "uji antigen", "nada": "info"}, {"t": "Antibodi muncul", "d": "uji antibodi", "nada": "good"}, {"t": "Ulang bila perlu", "d": "konfirmasi", "nada": "info"}]}
```

```visual
{"id": "sumber", "jenis": "pasangan", "judul": "Sumber hasil keliru", "pasangan": [{"a": "Masa jendela", "b": "negatif palsu"}, {"a": "Reaksi silang", "b": "positif palsu"}, {"a": "Prozon", "b": "gumpalan hilang saat berlebih"}, {"a": "Sampel rusak", "b": "angka menyimpang"}, {"a": "Kit rusak", "b": "hasil tak dapat dipercaya"}]}
```

**Masa jendela** adalah jarak antara paparan dan saat uji mampu mendeteksi. Hasil negatif pada masa itu belum menyingkirkan infeksi, sehingga diulang sesuai pedoman.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Algoritma memilih uji", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Perlu hasil cepat di lapangan?", "opsi": [{"t": "Ya", "ke": "c"}, {"t": "Tidak", "ke": "b"}]}, "c": {"hasil": "Uji cepat", "alasan": "Konfirmasi bila hasil menentukan.", "nada": "warn"}, "b": {"tanya": "Perlu kadar terukur dan banyak sampel?", "opsi": [{"t": "Ya", "ke": "e"}, {"t": "Tidak", "ke": "f"}]}, "e": {"hasil": "ELISA", "alasan": "Kuantitatif.", "nada": "info"}, "f": {"hasil": "Aglutinasi atau fluoresensi", "alasan": "Sesuai tujuan.", "nada": "good"}}}
```

> [!warning] Jangan sampaikan skrining sebagai diagnosis
> Hasil reaktif awal harus dikonfirmasi dengan cara berbeda sebelum dinyatakan terinfeksi.

Menyampaikan angka juga perlu bahasa yang dipahami. Mengatakan spesifisitas sembilan puluh sembilan persen tidak membantu pasien. Lebih berguna mengatakan: dari seratus orang dengan hasil seperti ini di kelompok Anda, hanya sebagian yang benar terinfeksi, sehingga kita perlu pemeriksaan kedua sebelum menyimpulkan.

Perhitungan sensitivitas dan spesifisitas berasal dari penelitian yang membandingkan uji dengan baku emas. Bila populasi penelitian berbeda jauh dari pasien yang dihadapi, misalnya hanya pasien dengan penyakit berat, angka kepekaan dapat tampak lebih baik daripada kenyataan di puskesmas. Membaca sisipan kit dan mengetahui dari mana angka berasal membantu menilai seberapa jauh ia bisa dipercaya.

Menurunkan nilai batas membuat uji lebih peka tetapi lebih banyak positif palsu; menaikkannya berbalik. Pilihan batas ditentukan oleh akibat masing-masing kekeliruan. Pada skrining darah donor, terlewat satu infeksi sangat berbahaya sehingga batas dibuat peka.

Dua uji yang dikerjakan berurutan dan keduanya harus positif menaikkan kekhasan. Dua uji yang dikerjakan bersamaan dan cukup salah satu positif menaikkan kepekaan. Algoritme resmi memilih susunan sesuai tujuan.

## Penerapan: kembali ke skrining ibu hamil

Ibu hamil tanpa faktor risiko termasuk kelompok dengan kemungkinan rendah, sehingga satu hasil reaktif lebih mungkin keliru dibanding pada kelompok berisiko tinggi. Karena itu algoritme mewajibkan beberapa uji berurutan dengan prinsip berbeda.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: skrining HIV reaktif", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Tes cepat skrining HIV reaktif pada ibu hamil tanpa gejala. Langkah?", "opsi": [{"t": "Konfirmasi dengan uji berbeda sesuai algoritme", "ke": "b"}, {"t": "Sampaikan pasti terinfeksi", "ke": "x1"}, {"t": "Abaikan, mungkin salah", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Skrining dapat positif palsu.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Bisa benar; perlu konfirmasi.", "nada": "bad"}, "b": {"tanya": "Uji konfirmasi kedua dan ketiga juga reaktif. Lalu?", "opsi": [{"t": "Konseling, mulai ARV, pantau, lindungi bayi", "ke": "c"}, {"t": "Tunda sampai lahir", "ke": "x3"}]}, "x3": {"hasil": "Keliru", "alasan": "Menunda menambah risiko penularan.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Terapi segera menurunkan penularan pada bayi.", "nada": "good"}}}
```

Petugas menjelaskan dengan tenang bahwa hasil pertama belum memastikan, mengambil sampel untuk konfirmasi, menjaga kerahasiaan, dan menyiapkan konseling. Bila terbukti, pengobatan antiretroviral dimulai segera sehingga risiko penularan ke bayi turun sangat jauh.

Sambil menunggu konfirmasi, pasien diberi informasi bahwa bantuan tersedia apa pun hasilnya, sehingga ia tidak menjauh dari layanan. Rahasia dijaga ketat dan hanya disampaikan kepada orang yang pasien izinkan.

Cerita ini juga menunjukkan bahwa kata reaktif tidak sama dengan kata positif. Reaktif berarti uji bereaksi; artinya bagi orang itu baru jelas setelah rangkaian pemeriksaan selesai. Memilih kata yang tepat di ruang konseling mencegah kepanikan, keputusan tergesa, dan stigma yang sulit dihapus.

Setelah hasil akhir ada, pasien dibantu memahami langkah berikutnya, jadwal kontrol, cara melindungi pasangan, dan rencana persalinan yang aman. Satu percakapan yang baik sering menentukan apakah seorang ibu tetap datang atau menghilang dari layanan sampai keadaannya memburuk.

Bila hasil konfirmasi tidak sejalan dengan hasil awal, misalnya satu reaktif dan satu tidak, pasien tidak langsung dinyatakan negatif atau positif. Sampel diulang setelah jangka waktu yang ditentukan pedoman, karena bisa jadi infeksi masih dalam masa jendela. Selama menunggu, pasien diberi penjelasan jujur dan saran mencegah penularan.

Semua itu dimulai dari satu hasil yang belum lengkap dan petugas yang mau menunggu jawabannya.

## Sudut Dokter

Dokter memilih uji sesuai pertanyaan: apakah mencari infeksi sekarang, paparan lampau, atau memantau penyakit. Ia menafsirkan hasil bersama gejala dan risiko, bukan hanya angka, serta memikirkan ulangan bila masih dalam masa jendela.

## Sudut Apoteker

Apoteker yang menjual atau mengelola alat uji mengajari cara pakai, waktu baca, penyimpanan, dan tindak lanjut hasil. Ia mengingatkan bahwa hasil di rumah bukan diagnosis dan membantu pasien mencari pemeriksaan konfirmasi.

## Pola kasus high-yield {highyield}

- Skrining reaktif harus dikonfirmasi.
- Garis kontrol hilang berarti tidak sah.
- Sandwich untuk antigen, kompetitif untuk molekul kecil.
- Penyakit jarang menurunkan nilai duga positif.
- Masa jendela memberi negatif palsu.
- Titer adalah pengenceran positif tertinggi.

## Flashcard {kartu}

- [aglutinasi] Apa nama gumpalan oleh antibodi? :: Aglutinasi (penggumpalan)
- [aglutinasi] Apa antibodi paling kuat menggumpalkan? :: IgM (pentamer)
- [aglutinasi] Apa uji penentu golongan darah? :: Aglutinasi ABO (antiserum)
- [aglutinasi] Apa pengenceran positif tertinggi disebut? :: Titer (angka kekuatan)
- [aglutinasi] Apa golongan tanpa antigen A B? :: Golongan O
- [aglutinasi] Apa golongan tanpa anti A B? :: Golongan AB (resipien)
- [aglutinasi] Apa partikel pembantu pada uji lateks? :: Butiran lateks berlapis
- [aglutinasi] Apa sebab negatif palsu antibodi tinggi? :: Efek prozon (berlebih)
- [ELISA] Apa singkatan uji enzim ini? :: ELISA (enzyme linked)
- [ELISA] Apa bentuk ELISA mencari antigen khas? :: Sandwich (dua antibodi)
- [ELISA] Apa bentuk ELISA molekul kecil? :: Kompetitif (warna terbalik)
- [ELISA] Apa langkah membuang zat tak terikat? :: Pencucian (washing)
- [ELISA] Apa penanda pembentuk warna pada ELISA? :: Enzim pada konjugat
- [ELISA] Apa acuan membaca kadar sampel? :: Kurva baku (standar)
- [ELISA] Apa daerah hasil dekat batas? :: Zona abu abu (ulang)
- [ELISA] Apa fase penempel pada sumur? :: Fase padat (antigen antibodi)
- [imunokromatografi] Apa nama lain uji strip cepat? :: Aliran lateral (lateral flow)
- [imunokromatografi] Apa garis wajib agar hasil sah? :: Garis kontrol (C)
- [imunokromatografi] Apa partikel warna lazim strip? :: Partikel emas koloid
- [imunokromatografi] Apa contoh uji strip rumah? :: Tes kehamilan (hCG)
- [imunokromatografi] Apa arti tanpa garis kontrol? :: Hasil tidak sah
- [imunokromatografi] Apa kelemahan strip dibanding lab? :: Kurang peka (sensitivitas)
- [imunokromatografi] Apa dorongan cairan dalam strip? :: Kapilaritas (aliran serap)
- [imunokromatografi] Apa bahaya baca terlalu lambat? :: Garis palsu (menguap)
- [imunofluoresensi dan flow] Apa label yang memancarkan cahaya? :: Fluorokrom (fluoresen)
- [imunofluoresensi dan flow] Apa alat hitung sel satu per satu? :: Flow cytometer (laser)
- [imunofluoresensi dan flow] Apa sel dihitung pada HIV? :: Sel T CD4
- [imunofluoresensi dan flow] Apa pola yang dinilai uji autoimun? :: Pola ANA (fluoresen)
- [imunofluoresensi dan flow] Apa cara dengan antibodi kedua? :: Imunofluoresensi tidak langsung
- [imunofluoresensi dan flow] Apa cara antibodi langsung berlabel? :: Imunofluoresensi langsung
- [imunofluoresensi dan flow] Apa sinyal ukuran sel pada flow? :: Hamburan cahaya (scatter)
- [imunofluoresensi dan flow] Apa kegunaan flow pada kanker? :: Mengenali penanda sel
- [interpretasi hasil] Apa kemampuan menemukan yang sakit? :: Sensitivitas (peka)
- [interpretasi hasil] Apa kemampuan menyatakan yang sehat? :: Spesifisitas (khas)
- [interpretasi hasil] Apa peluang benar bila positif? :: Nilai duga positif
- [interpretasi hasil] Apa waktu belum terdeteksi setelah paparan? :: Masa jendela (window)
- [interpretasi hasil] Apa uji untuk menyaring awal? :: Uji peka (skrining)
- [interpretasi hasil] Apa uji untuk memastikan hasil? :: Uji khas (konfirmasi)
- [interpretasi hasil] Apa pengaruh prevalensi yang rendah? :: Positif palsu lebih banyak
- [interpretasi hasil] Apa hasil negatif pada masa jendela? :: Negatif palsu (ulang)
