<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menyebut bagian alat HPLC dan fungsinya.
- Menghitung parameter kromatogram.
- Menjelaskan kromatografi gas dan syarat sampelnya.
- Memilih detektor yang sesuai.
- Menghitung kadar dengan beberapa cara.

## Kasus pembuka

Laboratorium mutu menganalisis tablet yang disimpan lama. Pada kromatogram, puncak obat tampak berbahu: ternyata ada puncak kecil hasil urai yang hampir menyatu dengannya. Resolusinya hanya 0,8. Analis ingin menghitungnya sebagai satu puncak saja.

Apa akibatnya, dan bagaimana memperbaiki pemisahan?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "HPLC dan GC", "d": "kromatografi instrumen", "anak": [{"t": "HPLC", "d": "cair", "anak": [{"t": "C18"}]}, {"t": "Puncak", "d": "tR, Rs", "anak": [{"t": "Plat"}]}, {"t": "GC", "d": "gas", "anak": [{"t": "Volatil"}]}, {"t": "Detektor", "d": "sinyal", "anak": [{"t": "UV, FID"}]}, {"t": "Kadar", "d": "luas", "anak": [{"t": "Baku"}]}]}}
```

**HPLC** dan **GC** adalah dua kromatografi instrumen paling banyak dipakai di laboratorium farmasi. Keduanya memisahkan campuran lalu mengukur tiap komponen secara otomatis, sehingga identitas, kadar, dan cemaran diperoleh dalam satu kali analisis.

```visual
{"id": "banding", "jenis": "banding", "judul": "HPLC dan GC", "baris": ["Fase gerak", "Sampel"], "panel": [{"judul": "HPLC", "nilai": ["cairan", "larut, boleh tak volatil"], "nada": "info"}, {"judul": "GC", "nilai": ["gas inert", "volatil dan tahan panas"], "nada": "good"}]}
```

```visual
{"id": "pilih", "jenis": "pohon", "judul": "HPLC atau GC?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Zat volatil dan tahan panas?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "GC", "alasan": "Cepat, peka.", "nada": "good"}, "c": {"tanya": "Bisa diderivatisasi jadi volatil?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "GC dengan derivatisasi atau HPLC", "alasan": "Pilih lebih praktis.", "nada": "info"}, "e": {"hasil": "HPLC", "alasan": "Larut cair.", "nada": "warn"}}}
```

Bab ini melanjutkan gagasan dari lapis tipis: ada fase diam, fase gerak, dan zat yang terbagi di antara keduanya. Bedanya, kolom kini tertutup dan teratur, alirannya dipompa dengan tekanan stabil, dan detektor mencatat setiap zat yang keluar sebagai puncak pada sebuah grafik yang disebut kromatogram. Karena kondisinya terkendali, waktunya dapat diulang dari hari ke hari.

Sebuah kromatogram menjawab tiga pertanyaan sekaligus. Kapan puncak muncul memberi petunjuk identitas. Seberapa luas puncak memberi kadar. Berapa banyak puncak yang ada memberi gambaran cemaran. Semua jawaban itu hanya benar bila puncaknya terpisah dengan baik, itulah sebabnya pemisahan menjadi inti pekerjaan.

Cara belajar yang efektif adalah mengikuti perjalanan satu molekul. Ia disuntikkan, ikut mengalir, berulang kali singgah di fase diam lalu kembali ke fase gerak, keluar dari ujung kolom, melewati detektor, dan tercatat sebagai titik pada puncak. Molekul yang lebih sering singgah tiba lebih lambat. Semua parameter yang dipelajari di bawah hanyalah cara mengukur perjalanan itu.

Perbedaan HPLC dan GC juga paling mudah dipahami dari sisi sampel. Bila sampel bisa diuapkan tanpa rusak, GC biasanya cepat, peka, dan murah dalam pelarut. Bila tidak, HPLC memberi keleluasaan karena zatnya cukup dilarutkan.

Sebagai pegangan, ingat rantai empat mata: pelarut yang bersih dan bebas gas, sampel yang tersaring, kolom yang sesuai dan terawat, serta detektor yang dipilih untuk sifat zatnya. Masalah pada salah satu mata akan tampak sebagai gejala pada kromatogram, mulai dari garis dasar yang gelisah hingga puncak yang berubah bentuk.

Perawatan harian menentukan hasil jangka panjang: membilas sistem setelah penyangga, menyimpan kolom dalam pelarut yang dianjurkan, mencatat tekanan balik, dan mengganti filter sebelum tersumbat. Kenaikan tekanan yang tiba-tiba adalah peringatan awal adanya sumbatan.

Sebagian alat modern mencatat semua perubahan tekanan dan suhu otomatis, sehingga gangguan dapat ditelusuri sesudah analisis selesai tanpa harus menebak dari ingatan operator.

## Instrumen HPLC

```visual
{"id": "hplc", "jenis": "skema", "judul": "Bagian HPLC: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"alirkan fase gerak\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pompa</text></g><g data-tip=\"pisahkan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Injektor, kolom</text></g><g data-tip=\"sinyal puncak\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Detektor</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga bagian"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"alirkan fase gerak\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pompa</text></g><g data-tip=\"pisahkan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Injektor, kolom</text></g><g data-tip=\"sinyal puncak\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Detektor</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Tekanan tinggi"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"alirkan fase gerak\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pompa</text></g><g data-tip=\"pisahkan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Injektor, kolom</text></g><g data-tip=\"sinyal puncak\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Detektor</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Pemisahan"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"alirkan fase gerak\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pompa</text></g><g data-tip=\"pisahkan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Injektor, kolom</text></g><g data-tip=\"sinyal puncak\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Detektor</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Kromatogram"]}]}
```

Pada HPLC, pompa mendorong fase gerak melewati kolom yang berisi partikel sangat halus dengan tekanan tinggi. Sampel dimasukkan lewat injektor, dipisahkan di kolom, lalu dideteksi saat keluar.

```visual
{"id": "siapkan", "jenis": "alur", "judul": "Menyiapkan fase gerak", "langkah": [{"t": "Pelarut mutu HPLC", "d": "", "nada": "info"}, {"t": "Saring 0,45 um", "d": "", "nada": "warn"}, {"t": "Hilangkan gas", "d": "degassing", "nada": "good"}, {"t": "Kondisikan kolom", "d": "", "nada": "bad"}]}
```

```visual
{"id": "elusi", "jenis": "banding", "judul": "Cara elusi", "baris": ["Komposisi", "Cocok"], "panel": [{"judul": "Isokratik", "nilai": ["tetap", "komponen sedikit, sederhana"], "nada": "info"}, {"judul": "Gradien", "nilai": ["berubah bertahap", "campuran kompleks"], "nada": "warn"}]}
```

Kolom yang paling umum adalah **fase terbalik** C18, dengan fase gerak campuran air atau penyangga dengan metanol atau asetonitril. Kolom pelindung dipasang di depan untuk menangkap kotoran sebelum sampai ke kolom utama.

Pompa harus menghasilkan aliran yang tetap. Gelembung udara di dalamnya membuat tekanan turun naik dan garis dasar bergelombang, sehingga pelarut dihilangkan gasnya lebih dulu. Penyangga yang pekat dapat mengendap bila bertemu pelarut organik tinggi, sehingga komposisinya diperiksa dan sistem dibilas dengan air setelah dipakai.

Injektor memakai lingkaran cuplikan bervolume tetap atau suntikan otomatis. Pelarut sampel sebaiknya sama atau lebih lemah daripada fase gerak awal, karena pelarut suntik yang terlalu kuat membawa zat melewati kolom sebelum tertahan dan membuat puncak pecah atau melebar.

Umur kolom dijaga dengan menyaring sampel, memakai kolom pelindung, dan tidak keluar dari rentang pH yang diizinkan. Silika biasa rusak pada pH sangat tinggi atau sangat rendah.

Fase gerak penyangga dipilih satuan pH-nya agar zat asam atau basa berada dalam satu bentuk yang konsisten. Pada pH yang dekat pKa, perbandingan bentuk bermuatan dan netral berubah oleh pergeseran kecil, sehingga waktu retensi tidak stabil. Karena itu pH sering dipilih setidaknya dua satuan dari pKa bila memungkinkan.

Suhu kolom memengaruhi kekentalan fase gerak dan interaksi. Oven kolom menjaga suhu tetap agar waktu retensi tidak bergeser mengikuti cuaca ruangan. Perubahan suhu juga kadang mengubah selektivitas dan memisahkan pasangan yang sebelumnya menyatu.

Sebelum mengubah metode yang sudah tervalidasi, perlu dibedakan antara penyesuaian kecil yang diizinkan pedoman, misalnya sedikit mengubah laju alir, dan perubahan yang mengubah sifat metode sehingga harus divalidasi ulang. Batas penyesuaian itu dibaca pada farmakope, bukan ditentukan sendiri saat alat sedang bermasalah.

Satu kebiasaan yang berguna adalah menyimpan kromatogram acuan saat sistem bekerja baik. Membandingkan puncak hari ini dengan acuan itu lebih cepat mengungkap perubahan daripada membaca angka saja.

Terakhir, angka parameter bukan tujuan akhir. Ia alat untuk menjawab satu pertanyaan: apakah setiap zat yang dihitung benar-benar terpisah dan dapat diukur dengan teliti.

## Parameter kromatogram

```visual
{"id": "istilah", "jenis": "pasangan", "judul": "Istilah kromatogram", "pasangan": [{"a": "tR", "b": "waktu retensi puncak"}, {"a": "t0", "b": "waktu mati"}, {"a": "k", "b": "faktor retensi"}, {"a": "Rs", "b": "resolusi dua puncak"}, {"a": "N", "b": "jumlah plat teoretis"}]}
```

```visual
{"id": "kalk_k", "jenis": "kalkulator", "judul": "Faktor retensi", "input": [{"k": "tr", "l": "tR", "v": 6, "u": "menit"}, {"k": "t0", "l": "t0", "v": 1.5, "u": "menit"}], "langkah": [], "hasil": {"l": "k", "f": "(tr-t0)/t0", "u": "", "catatan": "Ideal 2 sampai 10."}, "contoh": [{"nama": "lain", "nilai": {"tr": 9, "t0": 1.5}}]}
```

```visual
{"id": "kalk_n", "jenis": "kalkulator", "judul": "Plat teoretis", "input": [{"k": "tr", "l": "tR", "v": 10, "u": "menit"}, {"k": "w", "l": "Lebar dasar", "v": 0.5, "u": "menit"}], "langkah": [], "hasil": {"l": "N", "f": "16*pow(tr/w,2)", "u": "", "catatan": "N besar, puncak ramping."}, "contoh": [{"nama": "lain", "nilai": {"tr": 8, "w": 0.4}}]}
```

```visual
{"id": "kalk_rs", "jenis": "kalkulator", "judul": "Resolusi", "input": [{"k": "a", "l": "tR puncak 1", "v": 5, "u": "menit"}, {"k": "b", "l": "tR puncak 2", "v": 6, "u": "menit"}, {"k": "w1", "l": "Lebar 1", "v": 0.5, "u": "menit"}, {"k": "w2", "l": "Lebar 2", "v": 0.5, "u": "menit"}], "langkah": [], "hasil": {"l": "Rs", "f": "2*(b-a)/(w1+w2)", "u": "", "catatan": "Minimal 1,5."}, "contoh": [{"nama": "lain", "nilai": {"a": 4, "b": 4.6, "w1": 0.6, "w2": 0.6}}]}
```

**Waktu retensi** adalah waktu dari suntikan sampai puncak muncul. Resolusi dua puncak dihitung dari selisih waktu dibagi rata-rata lebarnya; nilai 1,5 atau lebih berarti keduanya terpisah sampai garis dasar.

```visual
{"id": "puncak", "jenis": "banding", "judul": "Bentuk puncak", "baris": ["Arti"], "panel": [{"judul": "Simetris, ramping", "nilai": ["sistem baik"], "nada": "good"}, {"judul": "Berekor", "nilai": ["interaksi samping, kolom aus"], "nada": "warn"}, {"judul": "Melebar", "nilai": ["volume mati, muatan lebih"], "nada": "bad"}, {"judul": "Pecah", "nilai": ["sumbatan atau pelarut suntik terlalu kuat"], "nada": "info"}]}
```

```visual
{"id": "suitability", "jenis": "pasangan", "judul": "Kesesuaian sistem", "pasangan": [{"a": "Resolusi", "b": "pemisahan cukup"}, {"a": "Faktor ekor", "b": "umumnya tak lebih dari 2"}, {"a": "Plat teoretis", "b": "kolom efisien"}, {"a": "RSD suntikan ulang", "b": "presisi alat"}, {"a": "Waktu retensi", "b": "stabil"}]}
```

Faktor retensi yang terlalu kecil berarti zat hampir tidak tertahan dan mudah bertumpuk dengan pengotor di awal, sedangkan terlalu besar membuang waktu dan melebarkan puncak. Rentang dua sampai sepuluh sering dianggap nyaman. Selektivitas, yaitu perbandingan faktor retensi dua zat, menunjukkan seberapa berbeda sistem memperlakukan keduanya.

Resolusi dapat ditingkatkan dengan tiga cara: menaikkan jumlah plat dengan kolom lebih panjang atau partikel lebih halus, mengubah faktor retensi dengan menyetel kekuatan fase gerak, atau mengubah selektivitas dengan mengganti pelarut organik, pH, suhu, atau jenis kolom. Mengubah selektivitas biasanya paling berpengaruh.

Garis dasar yang baik rata dan tenang. Garis yang bergeser sering berasal dari suhu yang belum stabil atau gradien, sedangkan derau tajam dari lampu yang tua atau gelembung.

Jumlah plat menggambarkan seberapa sempit puncak dibanding waktu retensinya. Puncak yang keluar di menit sepuluh dengan lebar dasar 0,5 menit memberi enam belas dikali dua puluh kuadrat, yaitu 6400 plat. Bila kolom sudah aus, angka itu turun dan puncak melebar, sehingga tren plat dari waktu ke waktu berguna untuk memutuskan kapan kolom diganti.

Contoh resolusi: puncak pada 5 dan 6 menit dengan lebar 0,5 menit masing-masing memberi resolusi dua, sudah cukup. Bila jaraknya hanya 0,4 menit dengan lebar yang sama, resolusinya 0,8 dan kedua puncak masih saling menutupi.

Faktor ekor yang membesar biasanya menandakan adanya interaksi samping, misalnya basa dengan gugus silanol bebas, atau ujung kolom yang sudah rusak. Mengganti pH, menambah sedikit basa penekan, atau memilih kolom yang permukaannya lebih tertutup sering memperbaikinya.

Membaca kromatogram dimulai dari kiri: puncak awal yang muncul di sekitar waktu mati biasanya pelarut atau zat tak tertahan, lalu komponen menurut urutan retensi. Puncak yang muncul di waktu mati tidak dapat dipercaya untuk kuantifikasi karena tidak benar-benar dipisahkan. Menyadari hal ini mencegah salah menghitung pelarut sebagai zat aktif.

Liner injektor, yaitu tabung kaca di dalam ruang suntik, perlu dibersihkan atau diganti berkala karena residu sampel menumpuk di dalamnya dan dapat menyebabkan puncak hantu pada analisis berikutnya.

Urutan suntikan yang rapi, dengan blanko di antara sampel pekat, mencegah sisa dari suntikan sebelumnya terbawa dan menambah puncak palsu pada sampel berikutnya.

## Kromatografi gas

```visual
{"id": "gc", "jenis": "skema", "judul": "Alur GC: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"He, N2, H2\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Gas pembawa</text></g><g data-tip=\"uapkan sampel\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Injektor panas</text></g><g data-tip=\"pisah, detektor\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kolom dalam oven</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga bagian"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"He, N2, H2\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Gas pembawa</text></g><g data-tip=\"uapkan sampel\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Injektor panas</text></g><g data-tip=\"pisah, detektor\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kolom dalam oven</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Inert"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"He, N2, H2\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Gas pembawa</text></g><g data-tip=\"uapkan sampel\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Injektor panas</text></g><g data-tip=\"pisah, detektor\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kolom dalam oven</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Uap seketika"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"He, N2, H2\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Gas pembawa</text></g><g data-tip=\"uapkan sampel\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Injektor panas</text></g><g data-tip=\"pisah, detektor\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kolom dalam oven</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Suhu diprogram"]}]}
```

Pada **GC**, sampel diuapkan lalu dibawa oleh gas inert melalui kolom di dalam oven. Pemisahan dipengaruhi titik didih dan interaksi dengan lapisan di dalam kolom.

```visual
{"id": "gcprog", "jenis": "alur", "judul": "Program suhu", "langkah": [{"t": "Suhu awal rendah", "d": "volatil terpisah", "nada": "info"}, {"t": "Naik bertahap", "d": "", "nada": "warn"}, {"t": "Senyawa berat keluar", "d": "", "nada": "bad"}, {"t": "Dingin lagi", "d": "siap suntik berikut", "nada": "good"}]}
```

```visual
{"id": "derivat", "jenis": "alur", "judul": "Derivatisasi", "langkah": [{"t": "Zat polar atau tak volatil", "d": "", "nada": "bad"}, {"t": "Reaksikan gugus OH, COOH, NH", "d": "silil, ester", "nada": "warn"}, {"t": "Jadi volatil dan stabil", "d": "", "nada": "good"}, {"t": "Analisis GC", "d": "", "nada": "info"}]}
```

GC cocok untuk pelarut sisa, minyak atsiri, dan asam lemak. Zat yang terurai karena panas atau sangat polar lebih baik dikerjakan dengan HPLC atau diubah dulu menjadi turunan yang volatil.

Suhu injektor GC cukup tinggi agar sampel menguap seketika, tetapi tidak setinggi sampai zatnya terurai. Mode split membuang sebagian besar uap sehingga kolom tidak kelebihan muatan, cocok untuk kadar tinggi. Mode splitless memasukkan hampir seluruhnya sehingga cocok untuk analit renik.

Kolom kapiler panjang dan sempit memberi pemisahan yang jauh lebih tajam daripada kolom lama yang berisi butiran. Lapisan di dinding dalamnya menentukan kepolaran dan urutan keluar.

Pada analisis pelarut sisa, sampel sering tidak disuntik langsung. Ruang di atas larutan dipanaskan dalam vial tertutup lalu uapnya yang disuntikkan, sehingga bahan tak volatil tidak mengotori kolom.

Kemurnian gas pembawa penting karena air dan oksigen dapat merusak lapisan kolom pada suhu tinggi. Saringan gas dipasang pada jalurnya. Kebocoran pada sambungan diperiksa dengan alat pendeteksi, dan sekat injektor diganti berkala karena mudah bocor setelah banyak ditusuk.

Puncak GC yang sempit dan tinggi menunjukkan sistem yang baik. Ekor pada senyawa polar dapat berasal dari permukaan aktif di injektor atau kolom, yang diatasi dengan liner yang dilapisi atau derivatisasi.

Penggunaan program suhu pada GC sebanding dengan gradien pada HPLC: keduanya memperkuat daya dorong selama analisis berjalan sehingga komponen yang awalnya tertahan tetap keluar dalam waktu wajar dan puncaknya tidak melebar jauh.

Ketika analit tidak memiliki sifat yang mudah dideteksi, pilihan lain adalah mengubahnya secara kimia atau memilih detektor yang lebih umum, dengan menimbang kepekaan yang dikorbankan.

## Detektor

```visual
{"id": "detektor", "jenis": "banding", "judul": "Detektor", "baris": ["Peka terhadap", "Sifat"], "panel": [{"judul": "UV/PDA", "nilai": ["kromofor", "HPLC, tak merusak"], "nada": "info"}, {"judul": "FID", "nilai": ["senyawa organik", "GC, merusak"], "nada": "warn"}, {"judul": "ECD", "nilai": ["halogen", "GC, sangat peka"], "nada": "good"}, {"judul": "MS", "nilai": ["massa ion", "identifikasi"], "nada": "bad"}]}
```

```visual
{"id": "detektor2", "jenis": "pasangan", "judul": "Detektor lain", "pasangan": [{"a": "Fluoresensi", "b": "zat berpendar, sangat peka"}, {"a": "Indeks bias", "b": "universal, gula"}, {"a": "Konduktivitas", "b": "ion"}, {"a": "TCD", "b": "universal, tak merusak"}, {"a": "NPD", "b": "nitrogen dan fosfor"}]}
```

Detektor mengubah kehadiran zat menjadi sinyal listrik. Pilihannya ditentukan oleh sifat analit dan kepekaan yang dibutuhkan.

FID membakar senyawa dalam nyala hidrogen dan mengukur ion yang terbentuk. Ia peka terhadap hampir semua senyawa karbon tetapi hampir tidak menanggapi air, sifat yang menguntungkan bagi sampel berair. TCD mengukur perubahan daya hantar panas gas sehingga menanggapi semua zat, walaupun kurang peka.

Pada HPLC, detektor UV dengan susunan dioda merekam spektrum penuh di setiap titik puncak. Membandingkan spektrum di awal, tengah, dan akhir puncak membantu mengungkap adanya zat lain yang tersembunyi di bawahnya, yang disebut uji kemurnian puncak.

Detektor indeks bias hampir universal tetapi peka terhadap suhu dan tidak cocok dengan gradien, sehingga dipakai pada analisis gula atau polimer dengan elusi isokratik. Detektor fluoresensi jauh lebih peka dan selektif bagi zat yang berpendar, dan sebagian zat yang tidak berpendar dapat diberi gugus pendar lewat reaksi sebelum atau sesudah kolom.

Spektrometri massa memberi massa setiap puncak sehingga identitasnya jauh lebih kuat, tetapi membutuhkan fase gerak yang mudah menguap dan biaya lebih besar.

Pilihan detektor juga memengaruhi preparasi. Untuk detektor yang peka terhadap garam, sampel harus bebas garam; untuk detektor yang tidak tahan air, sampel dikeringkan dahulu. Membaca catatan alat sebelum menyiapkan sampel menghindari pengulangan kerja.

Faktor tanggapan menyatakan seberapa kuat detektor menanggapi satu zat dibanding zat lain. Tanpa memperhitungkannya, luas yang sama tidak berarti jumlah yang sama.

Setiap hasil yang dilaporkan sebaiknya menyertakan nomor metode, alat, kolom, baku yang dipakai, dan nilai kesesuaian sistem hari itu.

## Kuantifikasi

```visual
{"id": "kuant", "jenis": "banding", "judul": "Cara menghitung kadar", "baris": ["Cara"], "panel": [{"judul": "Baku eksternal", "nilai": ["bandingkan luas puncak"], "nada": "info"}, {"judul": "Baku internal", "nilai": ["rasio luas, koreksi volume"], "nada": "good"}, {"judul": "Normalisasi luas", "nilai": ["persen tiap puncak"], "nada": "warn"}, {"judul": "Adisi baku", "nilai": ["atasi matriks"], "nada": "bad"}]}
```

```visual
{"id": "kalk_ext", "jenis": "kalkulator", "judul": "Baku eksternal", "input": [{"k": "au", "l": "Luas sampel", "v": 4500, "u": ""}, {"k": "as_", "l": "Luas baku", "v": 5000, "u": ""}, {"k": "cs", "l": "Kadar baku", "v": 100, "u": "ug/mL"}], "langkah": [], "hasil": {"l": "Kadar", "f": "au*cs/as_", "u": "ug/mL", "catatan": "Rasio luas."}, "contoh": [{"nama": "lain", "nilai": {"au": 6000, "as_": 5000, "cs": 50}}]}
```

```visual
{"id": "kalk_is", "jenis": "kalkulator", "judul": "Baku internal", "input": [{"k": "ru", "l": "Rasio sampel", "v": 1.2, "u": ""}, {"k": "rs", "l": "Rasio baku", "v": 1.0, "u": ""}, {"k": "cs", "l": "Kadar baku", "v": 50, "u": "ug/mL"}], "langkah": [], "hasil": {"l": "Kadar", "f": "ru*cs/rs", "u": "ug/mL", "catatan": "Luas analit per IS."}, "contoh": [{"nama": "lain", "nilai": {"ru": 0.9, "rs": 1.0, "cs": 50}}]}
```

Luas puncak sebanding dengan jumlah zat dalam rentang linear. **Baku internal** ditambahkan dalam jumlah sama ke semua larutan untuk mengoreksi variasi volume suntik dan preparasi.

> [!klinis] Kadar obat dalam darah
> Pemantauan terapi obat kadang memakai HPLC atau LC-MS, dan waktu pengambilan sampel menentukan arti angkanya.

> [!warning] Gas bertekanan
> Tabung gas diikat tegak dan jalur hidrogen diperiksa dari kebocoran.

Normalisasi luas menghitung persen setiap puncak terhadap total luas. Cara ini cepat untuk memperkirakan cemaran tetapi hanya benar bila semua zat terdeteksi dengan tanggapan yang serupa, yang jarang berlaku. Karena itu cemaran penting biasanya dihitung terhadap baku sendiri atau memakai faktor koreksi.

Sebelum sampel diukur, baku disuntik beberapa kali untuk memastikan luasnya seragam. Pemeriksaan kesesuaian sistem memberi jaminan bahwa alat hari itu bekerja sesuai persyaratan. Bila syarat tidak terpenuhi, hasil sampel tidak boleh dipakai, betapapun rapi angkanya.

Rentang linear ditentukan dengan menyuntik beberapa kadar baku dan menggambar luas terhadap kadar. Di luar rentang itu, hasil tidak boleh dihitung dengan persamaan yang sama. Sampel yang terlalu pekat diencerkan, sama seperti pada spektrofotometri.

Larutan baku dan sampel memiliki batas waktu stabil. Bila urutan suntikan berlangsung sehari penuh, baku pemeriksa diselipkan agar penguraian atau pergeseran alat segera terlihat.

Perbedaan antara bahan baku eksternal dan internal dapat diringkas dengan satu pertanyaan: apa yang membuat hasil bervariasi. Bila volume suntik sangat teliti, baku eksternal cukup. Bila preparasi panjang dan banyak yang bisa hilang, baku internal lebih aman.

Dalam kasus ini, jika resolusi sudah diperbaiki, hasil urai kini terukur terpisah dan dapat dibandingkan dengan batas yang diizinkan.

Perbaikan metode tidak berhenti pada kromatogram yang bagus. Ketahanan terhadap perubahan kecil, seperti sedikit perbedaan pH atau suhu, juga diperiksa agar metode tetap bekerja di hari lain dan di tangan orang lain.

Kasus ini mengingatkan bahwa puncak yang tidak terpisah adalah masalah ilmiah sekaligus masalah keamanan pasien, bukan sekadar masalah tampilan grafik.

## Penerapan: kembali ke dua puncak

Menganggap dua puncak sebagai satu berarti hasil urai ikut dihitung sebagai obat, sehingga kadar tampak lebih tinggi dan cemaran tersembunyi. Komposisi fase gerak, gradien, pH, suhu kolom, atau jenis kolom diubah satu per satu sampai resolusi cukup.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: dua puncak menyatu", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Dua puncak obat dan hasil urai hampir menyatu (Rs 0,8). Langkah pertama?", "opsi": [{"t": "Ubah komposisi atau gradien fase gerak", "ke": "b"}, {"t": "Hitung saja sebagai satu puncak", "ke": "x1"}, {"t": "Tambah volume suntik", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Hasil urai akan ikut terhitung sebagai obat.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Puncak makin lebar.", "nada": "bad"}, "b": {"tanya": "Rs menjadi 1,7. Sebelum dipakai rutin?", "opsi": [{"t": "Uji kesesuaian sistem dan validasi spesifisitas", "ke": "c"}, {"t": "Langsung luluskan bets", "ke": "x3"}]}, "x3": {"hasil": "Keliru", "alasan": "Metode yang diubah perlu dibuktikan.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Dokumentasikan perubahan.", "nada": "good"}}}
```

Hasil urai yang tersembunyi juga penting bagi pasien, sebab sebagian cemaran dapat lebih berbahaya daripada obatnya sendiri dan batasnya ditetapkan sangat ketat.

Hasil analisis cemaran yang akurat menentukan apakah satu bets boleh diteruskan, ditahan, atau ditarik, sehingga kesalahan kecil di laboratorium dapat berdampak pada banyak orang.

Karena itu penyelidikan hasil di luar spesifikasi tidak berhenti pada satu angka, tetapi menelusuri rantai dari sampel hingga pengolahan data.

## Sudut Dokter

Dokter yang menerima hasil kadar obat memastikan waktu sampel dan metode yang dipakai sebelum mengubah dosis.

Ketika hasil pemantauan kadar obat tidak cocok dengan klinis, laboratorium dan dokter meninjau bersama waktu pengambilan, dosis terakhir, dan kemungkinan gangguan sebelum mengubah terapi.

Dokter dapat bertanya metode apa yang dipakai karena hasil antar metode tidak selalu setara, terutama untuk metode imunologi dibandingkan kromatografi.

Bila dosis hendak diubah berdasar angka itu, dokter juga menilai gejala, fungsi ginjal dan hati, serta obat lain yang diminum bersamaan.

Perubahan angka yang tidak disertai perubahan klinis patut ditanyakan ulang sebelum ditindaklanjuti.

## Sudut Apoteker

Apoteker memeriksa kesesuaian sistem sebelum analisis, memantau tren waktu retensi, mengelola baku pembanding, dan menjaga jejak audit data kromatografi.

## Pola kasus high-yield {highyield}

- Rs minimal 1,5.
- k ideal 2 sampai 10.
- Zat volatil: GC.
- FID untuk organik, ECD untuk halogen.
- Baku internal mengoreksi volume.
- Puncak berbahu: perbaiki pemisahan.

## Flashcard {kartu}

- [instrumen HPLC] Apa pendorong fase gerak HPLC? :: Pompa tekanan tinggi
- [instrumen HPLC] Apa alat memasukkan sampel cair? :: Injektor (loop suntik)
- [instrumen HPLC] Apa kolom paling umum HPLC? :: C18 fase terbalik
- [instrumen HPLC] Apa pelindung di depan kolom? :: Kolom pelindung (guard)
- [instrumen HPLC] Apa elusi komposisi tetap terus? :: Isokratik (tetap)
- [instrumen HPLC] Apa elusi komposisi berubah bertahap? :: Gradien (bertahap)
- [instrumen HPLC] Apa proses buang gas pelarut? :: Degassing (bebas gas)
- [instrumen HPLC] Apa fungsi saring fase gerak? :: Buang partikel penyumbat
- [parameter kromatogram] Apa waktu puncak sejak suntikan? :: Waktu retensi (tR)
- [parameter kromatogram] Apa waktu zat tak tertahan? :: Waktu mati (t0)
- [parameter kromatogram] Apa rumus faktor retensi k? :: tR kurang t0, bagi t0
- [parameter kromatogram] Apa batas resolusi terpisah penuh? :: Minimal satu koma lima
- [parameter kromatogram] Apa ukuran efisiensi kolom itu? :: Jumlah plat teoretis
- [parameter kromatogram] Apa rumus plat dengan lebar? :: Enam belas tR per w
- [parameter kromatogram] Apa nama puncak tidak simetris? :: Berekor (tailing)
- [parameter kromatogram] Apa uji sebelum analisis rutin? :: Kesesuaian sistem alat
- [kromatografi gas] Apa fase gerak pada GC? :: Gas pembawa inert
- [kromatografi gas] Apa syarat analit untuk GC? :: Volatil tahan panas
- [kromatografi gas] Apa wadah kolom berpemanas GC? :: Oven (suhu terprogram)
- [kromatografi gas] Apa gas pembawa yang umum? :: Helium atau nitrogen
- [kromatografi gas] Apa cara zat jadi volatil? :: Derivatisasi (silil ester)
- [kromatografi gas] Apa kegunaan program suhu naik? :: Memisahkan rentang titik didih
- [kromatografi gas] Apa contoh analisis khas GC? :: Sisa pelarut produk
- [kromatografi gas] Apa mode injeksi hemat analit? :: Splitless (tanpa bagi)
- [detektor] Apa detektor zat berkromofor cair? :: UV atau PDA
- [detektor] Apa detektor umum organik GC? :: FID (ionisasi nyala)
- [detektor] Apa detektor peka halogen GC? :: ECD (tangkap elektron)
- [detektor] Apa detektor universal gula cair? :: Indeks bias (RI)
- [detektor] Apa detektor zat berpendar peka? :: Fluoresensi (sangat peka)
- [detektor] Apa detektor memberi massa ion? :: Spektrometri massa (MS)
- [detektor] Apa detektor nitrogen dan fosfor? :: NPD (nitrogen fosfor)
- [detektor] Apa detektor GC tak merusak? :: TCD (daya hantar panas)
- [kuantifikasi] Apa ukuran puncak pembawa kadar? :: Luas puncak (area)
- [kuantifikasi] Apa cara bandingkan luas baku? :: Baku eksternal (luar)
- [kuantifikasi] Apa zat tambahan pengoreksi volume? :: Baku internal (IS)
- [kuantifikasi] Apa cara persen tiap puncak? :: Normalisasi luas puncak
- [kuantifikasi] Apa cara atasi efek matriks? :: Penambahan baku (adisi)
- [kuantifikasi] Apa syarat rentang luas puncak? :: Harus dalam linear
- [kuantifikasi] Apa rasio dipakai baku internal? :: Luas analit per IS
- [kuantifikasi] Apa catatan data kromatografi elektronik? :: Jejak audit utuh
