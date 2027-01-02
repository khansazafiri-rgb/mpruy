<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Membedakan galat sistematik, acak, dan kasar.
- Menghitung rata-rata, simpangan baku, dan RSD.
- Menerapkan aturan angka penting.
- Memilih uji statistik yang sesuai.
- Membuat dan membaca kurva kalibrasi.

## Kasus pembuka

Di laboratorium mutu, lima penetapan kadar satu tablet memberi hasil 98, 99, 100, 99, dan 112 persen. Spesifikasinya 90 sampai 110 persen. Rekan kerja menyarankan menghapus angka 112 lalu melaporkan rata-ratanya.

Bolehkah data itu dihapus, dan bagaimana angka-angka ini seharusnya dibaca?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Statistik analisis", "d": "percaya pada angka", "anak": [{"t": "Galat", "d": "sumber", "anak": [{"t": "Tiga jenis"}]}, {"t": "Sebaran", "d": "rata, SD", "anak": [{"t": "RSD"}]}, {"t": "Angka", "d": "penting", "anak": [{"t": "Pembulatan"}]}, {"t": "Uji", "d": "t, F, Q", "anak": [{"t": "Keputusan"}]}, {"t": "Kurva", "d": "regresi", "anak": [{"t": "LOD, LOQ"}]}]}}
```

Setiap hasil pengukuran membawa ketidakpastian. Statistik tidak membuat data menjadi benar, tetapi menunjukkan seberapa besar ketidakpastian itu dan apakah perbedaan yang terlihat lebih besar daripada kebetulan.

```visual
{"id": "tanya", "jenis": "alur", "judul": "Membaca laporan hasil", "langkah": [{"t": "Berapa ulangan?", "d": "", "nada": "info"}, {"t": "Berapa sebarannya?", "d": "", "nada": "warn"}, {"t": "Dibanding apa?", "d": "", "nada": "good"}, {"t": "Keputusan masuk akal?", "d": "", "nada": "bad"}]}
```

Empat pertanyaan di atas berguna saat membaca laporan apa pun. Angka tunggal tanpa jumlah ulangan dan sebaran hampir tidak berarti, sebab pembaca tidak tahu apakah pengulangan akan memberi nilai yang sama.

Analisis farmasi menentukan apakah satu bets obat boleh beredar, apakah kadar dalam darah pasien perlu disesuaikan, dan apakah suatu bahan tercemar. Keputusan seperti itu bertumpu pada angka, sehingga orang yang membaca angka harus tahu dari mana ketidakpastiannya berasal dan seberapa besar.

Bab ini tidak meminta menghafal banyak rumus. Yang penting adalah mengerti pertanyaan yang dijawab setiap ukuran: seberapa dekat dengan benar, seberapa rapat satu sama lain, berapa angka yang layak ditulis, apakah dua hasil sungguh berbeda, dan bagaimana sinyal alat diterjemahkan menjadi kadar.

Ketidakpastian bukan tanda kerja buruk. Semua pengukuran memilikinya. Yang buruk adalah menyembunyikannya, atau menganggap satu angka sebagai kebenaran tanpa tahu seberapa jauh ia bisa bergeser.

Ambil contoh sederhana. Seorang analis menimbang serbuk tablet, melarutkannya dalam labu ukur, memipet sebagian, mengencerkannya, lalu membaca serapannya. Setiap langkah membawa ketidakpastian sendiri, dan hasil akhirnya adalah gabungan semuanya. Mengetahui langkah mana yang paling besar sumbangannya menunjukkan di mana perbaikan paling berguna. Memperbaiki neraca tidak banyak berarti bila masalah utamanya ada pada pengenceran dengan gelas ukur.

Karena itu analis yang baik tidak hanya menghitung rata-rata, tetapi juga bertanya dari mana sebaran itu datang. Jawaban atas pertanyaan tersebut menentukan apakah perlu mengganti alat, mengubah cara kerja, melatih orang, atau sekadar menambah ulangan.

Sebagai pegangan, biasakan menulis setiap hasil dalam tiga bagian: nilainya, sebarannya, dan jumlah ulangannya, ditambah satuan. Contohnya 99,4 ± 1,2 persen dengan lima ulangan. Orang yang membaca langsung tahu seberapa besar kepercayaan yang layak diberikan, dan dapat menilai apakah selisih dengan hasil lain berarti.

Latihan yang berguna adalah mengambil satu prosedur praktikum, lalu menuliskan di samping tiap langkah galat apa yang mungkin masuk dan apakah arahnya tetap atau acak. Setelah dua atau tiga kali, kebiasaan itu terbentuk dan kesalahan lebih cepat dikenali sebelum menghasilkan angka yang menyesatkan.

## Jenis galat

```visual
{"id": "galat", "jenis": "skema", "judul": "Tiga jenis galat: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"arah tetap\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sistematik</text></g><g data-tip=\"naik turun\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Acak</text></g><g data-tip=\"kesalahan nyata\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kasar</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Beda sumber"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"arah tetap\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sistematik</text></g><g data-tip=\"naik turun\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Acak</text></g><g data-tip=\"kesalahan nyata\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kasar</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "bad", "butir": ["Memengaruhi akurasi"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"arah tetap\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sistematik</text></g><g data-tip=\"naik turun\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Acak</text></g><g data-tip=\"kesalahan nyata\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kasar</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Memengaruhi presisi"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"arah tetap\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sistematik</text></g><g data-tip=\"naik turun\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Acak</text></g><g data-tip=\"kesalahan nyata\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kasar</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "info", "butir": ["Data dibuang bila ada sebab"]}]}
```

```visual
{"id": "akurasi", "jenis": "banding", "judul": "Akurasi dan presisi", "baris": ["Arti", "Dilihat dari"], "panel": [{"judul": "Akurasi", "nilai": ["dekat nilai benar", "bias, perolehan kembali"], "nada": "good"}, {"judul": "Presisi", "nilai": ["hasil saling dekat", "SD, RSD"], "nada": "info"}]}
```

**Galat sistematik** menggeser semua hasil ke arah yang sama, misalnya neraca yang belum dikalibrasi. Ulangan tidak menghilangkannya. **Galat acak** membuat hasil naik turun di sekitar nilai tengah dan dapat diperkecil pengaruhnya dengan menambah ulangan. **Galat kasar** adalah kesalahan nyata, seperti tumpah atau salah membaca angka.

```visual
{"id": "contoh_galat", "jenis": "pasangan", "judul": "Sumber galat", "pasangan": [{"a": "Neraca belum dikalibrasi", "b": "sistematik"}, {"a": "Getaran meja", "b": "acak"}, {"a": "Salah mencatat angka", "b": "kasar"}, {"a": "Pipet rusak ujungnya", "b": "bias volume"}, {"a": "Suhu ruang berubah", "b": "fluktuasi"}]}
```

```visual
{"id": "kurangi", "jenis": "tahap", "judul": "Mengurangi galat", "tahap": [{"label": "1", "judul": "Kalibrasi alat", "nada": "good", "butir": ["melawan bias"]}, {"label": "2", "judul": "Uji blanko", "nada": "info", "butir": ["koreksi latar"]}, {"label": "3", "judul": "Ulangan", "nada": "warn", "butir": ["rata-rata"]}, {"label": "4", "judul": "Prosedur tertulis", "nada": "bad", "butir": ["cegah salah"]}]}
```

Akurasi dan presisi tidak selalu berjalan bersama. Alat yang bias dapat memberi hasil sangat rapat tetapi semuanya salah, sedangkan pengukuran yang menyebar bisa saja rata-ratanya tepat karena kebetulan saling meniadakan.

```visual
{"id": "kalk_galat", "jenis": "kalkulator", "judul": "Galat relatif", "input": [{"k": "h", "l": "Hasil", "v": 98, "u": ""}, {"k": "b", "l": "Nilai benar", "v": 100, "u": ""}], "langkah": [], "hasil": {"l": "Galat relatif", "f": "abs(h-b)*100/b", "u": "%", "catatan": "Akurasi."}, "contoh": [{"nama": "lebih", "nilai": {"h": 105, "b": 100}}]}
```

Galat sistematik bisa berasal dari alat, pereaksi, metode, atau orang. Contohnya pipet yang volumenya kurang dari tertera, pereaksi yang sudah terurai, indikator yang berubah warna sebelum titik setara, dan kebiasaan seorang analis membaca meniskus dari sudut yang sama. Karena arahnya tetap, ia sering tidak terasa bila hanya melihat kerapatan data.

Cara menemukannya adalah membandingkan dengan sesuatu yang diketahui: bahan baku pembanding bersertifikat, uji perolehan kembali dengan menambahkan jumlah diketahui ke dalam sampel, atau membandingkan dengan metode lain yang prinsipnya berbeda. Bila semua sepakat, keyakinan bertambah.

Galat acak muncul dari banyak pengaruh kecil yang tidak dapat dikendalikan sempurna: getaran, perubahan suhu, derau elektronik, atau pembacaan garis meniskus yang sedikit berbeda setiap kali. Sebarannya sering mengikuti bentuk lonceng, dengan nilai dekat tengah paling sering muncul. Pada bentuk itu sekitar dua pertiga data berada dalam satu simpangan baku dan sekitar 95 persen dalam dua simpangan baku.

Galat kasar berbeda sifatnya. Ia bukan bagian dari sebaran wajar, melainkan kejadian yang seharusnya tidak terjadi. Menambah ulangan tidak menyelesaikan akarnya; yang dibutuhkan adalah prosedur yang jelas, pencatatan saat bekerja, dan pemeriksaan ulang perhitungan oleh orang kedua.

Uji blanko adalah pengukuran yang menjalani semua langkah tetapi tanpa zat yang dicari. Sinyalnya mewakili sumbangan pereaksi, pelarut, dan wadah, lalu dikurangkan dari sampel. Blanko yang tinggi atau berubah-ubah adalah petunjuk adanya kontaminasi yang harus dibereskan sebelum hasil dipercaya.

## Ukuran pemusatan dan sebaran

```visual
{"id": "pusat", "jenis": "banding", "judul": "Ukuran pemusatan", "baris": ["Kelebihan", "Kelemahan"], "panel": [{"judul": "Rata-rata", "nilai": ["memakai semua data", "peka pencilan"], "nada": "info"}, {"judul": "Median", "nilai": ["tahan pencilan", "abaikan sebagian"], "nada": "good"}, {"judul": "Modus", "nilai": ["nilai tersering", "jarang di lab"], "nada": "warn"}]}
```

**Rata-rata** menjumlahkan semua data lalu membaginya dengan banyaknya data. **Median** adalah nilai tengah setelah diurutkan dan tidak mudah terpengaruh satu nilai ekstrem.

```visual
{"id": "sebaran", "jenis": "alur", "judul": "Menghitung SD", "langkah": [{"t": "Rata-rata", "d": "", "nada": "info"}, {"t": "Selisih tiap data", "d": "dikuadratkan", "nada": "warn"}, {"t": "Bagi n-1", "d": "variansi", "nada": "bad"}, {"t": "Akar", "d": "simpangan baku", "nada": "good"}]}
```

**Simpangan baku** menggambarkan seberapa jauh data menyebar dari rata-rata. Pembagi n-1 dipakai pada sampel karena rata-rata sudah dihitung dari data yang sama, sehingga satu derajat kebebasan hilang. **RSD** atau koefisien variasi menyatakan simpangan baku sebagai persen rata-rata sehingga dapat dibandingkan antar kadar yang berbeda.

```visual
{"id": "kalk_rsd", "jenis": "kalkulator", "judul": "RSD", "input": [{"k": "s", "l": "Simpangan baku", "v": 1, "u": ""}, {"k": "x", "l": "Rata-rata", "v": 50, "u": ""}], "langkah": [], "hasil": {"l": "RSD", "f": "s*100/x", "u": "%", "catatan": "Sebaran relatif."}, "contoh": [{"nama": "SD 2 rata 100", "nilai": {"s": 2, "x": 100}}]}
```

Contoh hitung: data 10, 11, dan 12 memiliki rata-rata 11. Selisihnya -1, 0, dan 1, kuadratnya 1, 0, dan 1. Jumlahnya 2, dibagi n-1 yaitu 2 menjadi 1, dan akarnya 1. Jadi simpangan bakunya 1 dan RSD sekitar 9 persen.

Simpangan baku rata-rata, yang sering disebut galat baku, adalah simpangan baku dibagi akar jumlah data. Ia menggambarkan seberapa teliti rata-rata, bukan seberapa menyebar data tunggalnya. Dua istilah ini sering tertukar dan membuat hasil terlihat lebih rapi daripada kenyataan.

Presisi dibedakan pula menurut kondisinya. Keterulangan diukur oleh analis, alat, dan hari yang sama. Presisi antara melibatkan hari, analis, atau alat berbeda dalam satu laboratorium. Reprodusibilitas membandingkan antarlaboratorium. Semakin banyak yang berubah, biasanya semakin lebar sebarannya, dan angka RSD harus selalu disertai keterangan kondisi ini.

Kriteria RSD yang dapat diterima bergantung pada tujuan. Penetapan kadar bahan aktif menuntut sebaran jauh lebih kecil daripada pengukuran cemaran dalam jumlah renik, karena pada kadar sangat rendah sinyalnya sendiri sudah dekat dengan derau.

Median berguna pada data yang diperkirakan mengandung nilai ekstrem. Pada data 98, 99, 99, 100, dan 112, rata-ratanya sekitar 101,6 sedangkan mediannya 99. Perbedaan sebesar itu sendiri sudah menjadi isyarat untuk melihat data satu per satu sebelum meringkasnya.

Pencilan tidak selalu berarti salah. Kadang ia menunjukkan bahwa sampelnya memang tidak seragam, misalnya tablet dengan pencampuran buruk. Membuangnya berarti membuang informasi paling penting tentang mutu bets tersebut.

## Angka penting

```visual
{"id": "angka", "jenis": "pasangan", "judul": "Angka penting", "pasangan": [{"a": "0,00250", "b": "tiga angka"}, {"a": "1,2040", "b": "lima angka"}, {"a": "3,0 x 10^4", "b": "dua angka"}, {"a": "400", "b": "ambigu, pakai notasi ilmiah"}, {"a": "2,5", "b": "dua angka, desimal satu"}]}
```

**Angka penting** menunjukkan ketelitian yang sebenarnya dimiliki suatu nilai. Nol di depan hanya penunjuk letak koma, sedangkan nol di belakang koma dihitung. Menulis terlalu banyak angka memberi kesan teliti yang tidak ada.

```visual
{"id": "aturan", "jenis": "banding", "judul": "Aturan hitung", "baris": ["Hasil mengikuti"], "panel": [{"judul": "Tambah, kurang", "nilai": ["desimal paling sedikit"], "nada": "info"}, {"judul": "Kali, bagi", "nilai": ["angka penting paling sedikit"], "nada": "good"}, {"judul": "Pembulatan", "nilai": ["sekali di akhir"], "nada": "warn"}]}
```

Pembulatan dilakukan sekali pada hasil akhir. Membulatkan di setiap langkah membuat kesalahan kecil menumpuk. Ketelitian akhir dibatasi alat paling kasar yang dipakai, misalnya gelas ukur jauh lebih kasar daripada pipet volume.

Penimbangan 0,1000 gram pada neraca analitik memiliki empat angka penting, sedangkan 0,1 gram hanya satu. Keduanya bernilai sama dalam hitungan biasa, tetapi menyatakan ketelitian yang sangat berbeda. Karena itu catatan penimbangan menuliskan semua angka yang ditampilkan alat, termasuk nol di akhir.

Saat membulatkan angka lima, sebagian laboratorium membulatkan ke angka genap terdekat agar kecenderungan selalu naik dihindari. Yang terpenting adalah konsisten dengan prosedur yang berlaku.

Aturan angka penting juga berlaku saat melaporkan ketidakpastian. Simpangan baku biasanya ditulis dengan satu atau dua angka penting, lalu rata-rata dibulatkan sampai desimal yang sama. Menulis 99,4372 ± 1,2 persen memberi kesan palsu; yang layak adalah 99,4 ± 1,2 persen.

Perhatikan satuan dan faktor pengenceran. Kesalahan yang paling merugikan di laboratorium sering bukan pada statistik rumit, melainkan lupa mengalikan faktor pengenceran atau tertukar antara miligram dan mikrogram.

Pada pembagian 25,0 dengan 3,0, hasil kalkulator 8,333 ditulis sebagai 8,3 karena kedua bilangan hanya memiliki dua atau tiga angka penting dan yang tersedikit menentukan. Pada penjumlahan 12,11 dengan 0,3, hasilnya 12,4 mengikuti satu desimal.

## Uji statistik

```visual
{"id": "hipotesis", "jenis": "alur", "judul": "Alur uji hipotesis", "langkah": [{"t": "Hipotesis nol: tak beda", "d": "", "nada": "info"}, {"t": "Hitung statistik", "d": "", "nada": "warn"}, {"t": "Bandingkan tabel", "d": "", "nada": "good"}, {"t": "Lebih besar: beda nyata", "d": "", "nada": "bad"}]}
```

```visual
{"id": "uji", "jenis": "banding", "judul": "Pilih uji", "baris": ["Membandingkan"], "panel": [{"judul": "Uji t", "nilai": ["dua rata-rata atau rata dengan nilai baku"], "nada": "good"}, {"judul": "Uji F", "nilai": ["dua variansi"], "nada": "info"}, {"judul": "Uji Q", "nilai": ["satu data mencurigakan"], "nada": "warn"}, {"judul": "ANOVA", "nilai": ["tiga rata-rata atau lebih"], "nada": "bad"}]}
```

**Uji hipotesis** dimulai dari anggapan bahwa tidak ada perbedaan. Bila statistik hitung melebihi nilai tabel pada taraf yang dipilih, umumnya 5 persen, anggapan itu ditolak. Tidak bermakna secara statistik bukan berarti terbukti sama; mungkin datanya terlalu sedikit.

```visual
{"id": "kalk_ci", "jenis": "kalkulator", "judul": "Batas kepercayaan", "input": [{"k": "x", "l": "Rata-rata", "v": 100, "u": ""}, {"k": "t", "l": "t tabel", "v": 2.776, "u": ""}, {"k": "s", "l": "SD", "v": 1, "u": ""}, {"k": "n", "l": "Jumlah ulangan", "v": 5, "u": ""}], "langkah": [], "hasil": {"l": "Lebar ±", "f": "t*s/sqrt(n)", "u": "", "catatan": "Tambah n mempersempit."}, "contoh": [{"nama": "n 10", "nilai": {"x": 100, "t": 2.262, "s": 1, "n": 10}}]}
```

**Selang kepercayaan** memberi rentang yang masuk akal untuk nilai sebenarnya. Rentang menyempit bila ulangan bertambah atau sebaran mengecil.

```visual
{"id": "kalk_q", "jenis": "kalkulator", "judul": "Uji Q Dixon", "input": [{"k": "g", "l": "Celah ke tetangga", "v": 5, "u": ""}, {"k": "r", "l": "Rentang", "v": 7, "u": ""}], "langkah": [], "hasil": {"l": "Q hitung", "f": "g/r", "u": "", "catatan": "Bandingkan Q tabel."}, "contoh": [{"nama": "celah kecil", "nilai": {"g": 1, "r": 8}}]}
```

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Data aneh, apa yang dilakukan?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Ada sebab teknis tercatat?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Buang dan ulangi", "alasan": "Catat alasannya.", "nada": "good"}, "c": {"tanya": "Uji Q melebihi tabel?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Boleh ditolak", "alasan": "Tetap dilaporkan.", "nada": "warn"}, "e": {"hasil": "Pertahankan", "alasan": "Tambah ulangan.", "nada": "info"}}}
```

Uji t berpasangan dipakai bila sampel yang sama diukur dengan dua cara, sehingga variasi antarsampel tidak mengaburkan perbedaan cara. Uji t tidak berpasangan dipakai bila kelompoknya terpisah. Sebelum uji t dua kelompok, uji F membantu memutuskan apakah variansinya boleh dianggap sama.

Ada dua jenis kekeliruan keputusan. Menyatakan ada perbedaan padahal tidak ada disebut kekeliruan jenis satu, yang peluangnya diatur taraf kemaknaan. Gagal menemukan perbedaan yang sebenarnya ada disebut kekeliruan jenis dua, yang berkurang bila jumlah data cukup.

Uji Q hanya cocok untuk data sedikit dan hanya untuk menolak satu nilai, sekali saja. Memakainya berulang sampai sisa data rapat adalah penyalahgunaan. Pada data yang lebih banyak, uji lain seperti uji Grubbs lebih sering dipakai.

Nilai p menyatakan seberapa mungkin memperoleh hasil seekstrem itu bila anggapan awal benar. Ia bukan peluang anggapan awal itu benar, dan tidak menyatakan seberapa besar perbedaannya. Perbedaan yang sangat kecil dapat bermakna secara statistik bila data sangat banyak, tetapi tidak berarti penting secara praktis.

Pemilihan uji dilakukan sebelum melihat hasil, bukan sesudahnya. Mencoba berbagai uji sampai menemukan yang memberi kemaknaan membuat angka kemaknaan tidak lagi dapat dipercaya. Rencana analisis yang ditulis lebih dulu melindungi dari godaan itu.

Untuk membandingkan tiga atau lebih kelompok, melakukan uji t berulang antar pasangan menaikkan peluang menemukan perbedaan palsu. ANOVA menguji semuanya sekaligus, dan bila hasilnya bermakna barulah uji lanjutan mencari pasangan mana yang berbeda.

## Kalibrasi dan regresi

```visual
{"id": "kurva", "jenis": "skema", "judul": "Membuat kurva baku: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"kadar diketahui\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Larutan baku</text></g><g data-tip=\"tiap kadar\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ukur sinyal</text></g><g data-tip=\"baca sampel\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Garis regresi</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga langkah"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"kadar diketahui\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Larutan baku</text></g><g data-tip=\"tiap kadar\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ukur sinyal</text></g><g data-tip=\"baca sampel\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Garis regresi</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Minimal lima kadar"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"kadar diketahui\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Larutan baku</text></g><g data-tip=\"tiap kadar\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ukur sinyal</text></g><g data-tip=\"baca sampel\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Garis regresi</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Kondisi sama"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"kadar diketahui\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Larutan baku</text></g><g data-tip=\"tiap kadar\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ukur sinyal</text></g><g data-tip=\"baca sampel\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Garis regresi</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Jangan ekstrapolasi"]}]}
```

Kurva baku menghubungkan kadar larutan baku dengan sinyal alat. Garis lurus terbaik dicari dengan **kuadrat terkecil**, yaitu yang meminimalkan jumlah kuadrat selisih antara data dan garis.

```visual
{"id": "kalk_reg", "jenis": "kalkulator", "judul": "Baca kadar dari garis", "input": [{"k": "y", "l": "Sinyal sampel", "v": 0.5, "u": ""}, {"k": "a", "l": "Intersep", "v": 0.02, "u": ""}, {"k": "b", "l": "Kemiringan", "v": 0.048, "u": ""}], "langkah": [], "hasil": {"l": "Kadar", "f": "(y-a)/b", "u": "satuan", "catatan": "x = (y-a)/b."}, "contoh": [{"nama": "sinyal tinggi", "nilai": {"y": 0.98, "a": 0.02, "b": 0.048}}]}
```

Kadar sampel dibaca dengan membalik persamaan garis. Sampel yang jatuh di luar rentang baku sebaiknya diencerkan, bukan diperkirakan dengan memperpanjang garis.

```visual
{"id": "r", "jenis": "banding", "judul": "Membaca hasil regresi", "baris": ["Arti"], "panel": [{"judul": "r mendekati 1", "nilai": ["hubungan lurus kuat"], "nada": "good"}, {"judul": "Residual berpola", "nilai": ["model tak cocok"], "nada": "bad"}, {"judul": "Intersep besar", "nilai": ["ada bias atau blanko"], "nada": "warn"}]}
```

```visual
{"id": "kalk_lod", "jenis": "kalkulator", "judul": "LOD dan LOQ", "input": [{"k": "s", "l": "SD blanko", "v": 0.002, "u": ""}, {"k": "b", "l": "Kemiringan", "v": 0.05, "u": ""}], "langkah": [], "hasil": {"l": "LOD", "f": "3.3*s/b", "u": "", "catatan": "LOQ memakai 10."}, "contoh": [{"nama": "LOQ", "nilai": {"s": 0.002, "b": 0.0165}}]}
```

**Batas deteksi** adalah kadar terkecil yang masih dapat dibedakan dari latar, sedangkan **batas kuantitasi** adalah kadar terkecil yang dapat diukur dengan ketelitian memadai.

> [!klinis] Angka yang dipakai keputusan
> Hasil kadar obat dalam darah juga punya ketidakpastian. Dua nilai yang sedikit berbeda belum tentu menunjukkan perubahan pada pasien.

> [!warning] Jangan membuang data diam-diam
> Data hanya boleh dikeluarkan dengan alasan yang tercatat dan mengikuti prosedur.

Kurva baku sebaiknya memakai sedikitnya lima tingkat kadar yang mencakup kisaran sampel, diukur pada kondisi yang sama dengan sampel. Larutan baku dibuat teliti karena semua hasil sampel bergantung padanya. Bila matriks sampel memengaruhi sinyal, baku dapat ditambahkan langsung ke dalam sampel, yang dikenal sebagai metode penambahan baku.

Standar internal adalah zat lain yang ditambahkan dalam jumlah sama ke semua larutan. Yang dibaca adalah perbandingan sinyal, sehingga variasi volume suntik atau kehilangan saat preparasi ikut terkoreksi.

Nilai koefisien korelasi yang tinggi belum cukup membuktikan garisnya tepat. Kurva yang melengkung bisa tetap memberi r mendekati satu. Grafik residual, yaitu selisih antara data dan garis terhadap kadar, lebih cepat memperlihatkan pola yang salah. Titik yang menyimpang di ujung rentang sering menandakan alat mulai jenuh.

Kepekaan metode tercermin dari kemiringan garis. Garis yang curam berarti perubahan kadar kecil menghasilkan perubahan sinyal yang jelas, sehingga batas deteksinya lebih rendah bila derau latarnya sama.

Pada analisis rutin, kurva tidak selalu dibuat ulang penuh setiap hari, tetapi satu atau dua baku pemeriksa diukur untuk memastikan garis lama masih berlaku. Bila hasil baku pemeriksa keluar dari batas, kurva dibuat ulang dan sampel terkait diukur kembali.

Angka batas deteksi dan kuantitasi dari rumus sebaiknya dibuktikan dengan benar-benar mengukur larutan pada kadar tersebut. Perhitungan memberi perkiraan, sedangkan pengukuran menunjukkan apakah sinyalnya sungguh terbaca dengan sebaran yang dapat diterima.

## Penerapan: kembali ke lima hasil

Angka 112 berada di atas spesifikasi dan jauh dari yang lain. Celahnya terhadap 100 adalah 12 dan rentangnya 14, sehingga Q sekitar 0,86, melebihi Q tabel 90 persen untuk lima data yaitu sekitar 0,64. Walaupun uji Q menandainya, hasil di luar spesifikasi harus diselidiki dulu menurut prosedur, bukan langsung dihapus.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: kadar tablet", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Lima hasil kadar tablet: 98, 99, 100, 99, 112 persen. Langkah pertama?", "opsi": [{"t": "Telusuri catatan kerja angka 112", "ke": "b"}, {"t": "Hapus 112 karena mengganggu", "ke": "x1"}, {"t": "Laporkan rata-rata saja", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Menghapus tanpa alasan adalah manipulasi data.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Sebaran dan data aneh tersembunyi.", "nada": "bad"}, "b": {"tanya": "Tidak ditemukan sebab. Berikutnya?", "opsi": [{"t": "Uji Q dan investigasi hasil di luar spesifikasi", "ke": "c"}, {"t": "Ulang sampai dapat angka bagus", "ke": "x3"}]}, "x3": {"hasil": "Keliru", "alasan": "Itu menguji sampai lolos.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Ikuti prosedur investigasi dan dokumentasikan.", "nada": "good"}}}
```

Investigasi memeriksa catatan penimbangan, pengenceran, kondisi alat, kesesuaian sistem, dan kemungkinan salah hitung. Bila sebab teknis terbukti, hasil boleh dinyatakan tidak sah dan pengujian diulang. Bila tidak terbukti, angka tersebut tetap menjadi bagian dari data bets dan keputusan mutu mempertimbangkannya.

Cara berpikir yang sama berlaku di luar laboratorium: satu pembacaan tekanan darah atau gula darah juga membawa variasi, sehingga keputusan penting sebaiknya tidak bertumpu pada satu angka saja bila keadaannya tidak mendesak.

Pelaporan ke atasan atau bagian mutu menyebutkan apa yang ditemukan, apa yang sudah diperiksa, dan apa yang belum diketahui, tanpa menutupi bagian yang tidak sesuai harapan.

## Sudut Dokter

Dokter membaca hasil laboratorium bersama gambaran pasien dan menanyakan ulang bila angka tidak cocok dengan keadaan klinis.

Pemahaman ketidakpastian juga membantu menghindari perubahan dosis yang tergesa berdasarkan selisih kecil yang masih berada dalam variasi pengukuran.

Ia juga menjaga agar catatan lama tidak dihapus: perbaikan ditulis dengan coretan tunggal, tanggal, paraf, dan alasan, atau tercatat dalam jejak audit pada sistem elektronik. Integritas data sama pentingnya dengan ketepatan hitungan, karena data yang tidak dapat ditelusuri tidak dapat dipakai untuk meluluskan bets.

Dokter juga dapat bertanya kepada laboratorium tentang rentang rujukan dan variasi metode sebelum menafsirkan perubahan kecil antara dua pemeriksaan.

Bila ragu, meminta pemeriksaan ulang dengan sampel baru sering lebih aman daripada bertindak atas satu angka yang tidak sesuai dengan keadaan pasien.

## Sudut Apoteker

Apoteker memastikan metode tervalidasi, alat terkalibrasi, data mentah utuh, dan setiap penyimpangan diselidiki sebelum bets diluluskan.

## Pola kasus high-yield {highyield}

- Bias tetap ke satu arah: galat sistematik.
- Ulangan memperbaiki pengaruh galat acak.
- RSD kecil berarti presisi baik.
- Uji F membandingkan variansi, uji t rata-rata.
- Jangan ekstrapolasi kurva baku.
- LOD 3,3 SD per kemiringan, LOQ 10.

## Flashcard {kartu}

- [jenis galat] Apa galat yang searah terus? :: Galat sistematik (bias)
- [jenis galat] Apa galat naik turun tak menentu? :: Galat acak (random)
- [jenis galat] Apa galat akibat tumpah nyata? :: Galat kasar (gross)
- [jenis galat] Apa ukuran dekat nilai benar? :: Akurasi (ketepatan)
- [jenis galat] Apa ukuran kedekatan antar hasil? :: Presisi (keterulangan)
- [jenis galat] Apa cara melawan bias alat? :: Kalibrasi dengan baku
- [jenis galat] Apa guna larutan blanko itu? :: Koreksi sinyal latar
- [jenis galat] Apa pengaruh ulangan pada bias? :: Tidak menghilangkannya
- [ukuran pemusatan dan sebaran] Apa nilai tengah data terurut? :: Median (tahan pencilan)
- [ukuran pemusatan dan sebaran] Apa nilai yang sering muncul? :: Modus (tersering)
- [ukuran pemusatan dan sebaran] Apa ukuran sebaran paling lazim? :: Simpangan baku (SD)
- [ukuran pemusatan dan sebaran] Apa pembagi simpangan baku sampel? :: n dikurangi satu
- [ukuran pemusatan dan sebaran] Apa kuadrat dari simpangan baku? :: Variansi (ragam)
- [ukuran pemusatan dan sebaran] Apa SD dibagi rata-rata persen? :: RSD (koefisien variasi)
- [ukuran pemusatan dan sebaran] Apa selisih data terbesar terkecil? :: Rentang (range)
- [ukuran pemusatan dan sebaran] Apa kelemahan rata-rata hitung itu? :: Peka terhadap pencilan
- [angka penting] Apa status nol di depan? :: Bukan angka penting
- [angka penting] Apa status nol sesudah koma? :: Dihitung angka penting
- [angka penting] Apa aturan perkalian dan pembagian? :: Ikut angka penting tersedikit
- [angka penting] Apa aturan penjumlahan dan pengurangan? :: Ikut desimal tersedikit
- [angka penting] Apa waktu pembulatan yang tepat? :: Sekali di akhir
- [angka penting] Apa cara menghindari nol ambigu? :: Tulis notasi ilmiah
- [angka penting] Apa jumlah angka penting 0,00250? :: Tiga angka penting
- [angka penting] Apa pembatas ketelitian hasil akhir? :: Alat paling kasar
- [uji statistik] Apa uji membandingkan dua rata-rata? :: Uji t (Student)
- [uji statistik] Apa uji membandingkan dua variansi? :: Uji F (Fisher)
- [uji statistik] Apa uji untuk data pencilan? :: Uji Q Dixon
- [uji statistik] Apa uji tiga kelompok sekaligus? :: ANOVA (ragam)
- [uji statistik] Apa anggapan awal uji hipotesis? :: Tidak ada perbedaan
- [uji statistik] Apa taraf kemaknaan yang umum? :: Lima persen (0,05)
- [uji statistik] Apa arti selang kepercayaan itu? :: Rentang nilai sebenarnya
- [uji statistik] Apa rumus Q hitung Dixon? :: Celah dibagi rentang
- [kalibrasi dan regresi] Apa metode mencari garis terbaik? :: Kuadrat terkecil (regresi)
- [kalibrasi dan regresi] Apa rumus kadar dari garis? :: y kurang a, bagi b
- [kalibrasi dan regresi] Apa arti kemiringan kurva baku? :: Kepekaan metode (sensitivitas)
- [kalibrasi dan regresi] Apa faktor pengali batas deteksi? :: Tiga koma tiga
- [kalibrasi dan regresi] Apa faktor pengali batas kuantitasi? :: Sepuluh kali SD
- [kalibrasi dan regresi] Apa tindakan sampel di atas rentang? :: Encerkan lalu ukur
- [kalibrasi dan regresi] Apa tanda model garis keliru? :: Residual berpola jelas
- [kalibrasi dan regresi] Apa nilai r hubungan sempurna? :: Satu (mutlak)
