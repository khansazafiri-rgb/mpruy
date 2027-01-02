<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menghitung persen ionisasi obat asam dan basa lemah.
- Menafsirkan logP dan logD.
- Menjelaskan cara menaikkan kelarutan.
- Mengenali dampak stereokimia.
- Menerapkan aturan lima Lipinski.

## Kasus pembuka

Seorang pasien dengan infeksi jamur kuku minum ketokonazol tablet secara teratur. Ia juga minum penghambat pompa proton untuk nyeri ulu hati. Setelah beberapa minggu, infeksinya tidak membaik walaupun kepatuhannya baik.

Apakah mungkin masalahnya bukan pada jamurnya, melainkan pada sifat kimia obat di lambung?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Sifat fisikokimia", "d": "menentukan nasib obat", "anak": [{"t": "Ion", "d": "pKa", "anak": [{"t": "pH"}]}, {"t": "Lipofil", "d": "logP", "anak": [{"t": "Membran"}]}, {"t": "Larut", "d": "air", "anak": [{"t": "Garam"}]}, {"t": "Ruang", "d": "stereo", "anak": [{"t": "Kiral"}]}, {"t": "Oral", "d": "Lipinski", "anak": [{"t": "ADME"}]}]}}
```

Kimia medisinal mempelajari hubungan antara struktur senyawa dan apa yang terjadi padanya di dalam tubuh. Sebelum sebuah molekul menyentuh targetnya, ia harus larut, menembus membran, dan bertahan dari metabolisme. Semua itu sangat ditentukan oleh **sifat fisikokimia**: keasaman, kelarutan dalam lemak, kelarutan dalam air, ukuran, dan bentuk ruang.

Dua obat dengan target yang sama bisa berbeda jauh manfaatnya hanya karena salah satunya tidak sampai ke target. Itulah sebabnya ahli kimia obat tidak hanya mengejar kekuatan ikatan, tetapi juga sifat yang membuat molekul bisa berperjalanan.

```visual
{"id": "jalan", "jenis": "skema", "judul": "Perjalanan obat oral: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"di cairan usus\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Larut</text></g><g data-tip=\"membran lipid\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tembus</text></g><g data-tip=\"target\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sampai</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga rintangan"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"di cairan usus\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Larut</text></g><g data-tip=\"membran lipid\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tembus</text></g><g data-tip=\"target\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sampai</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Perlu kelarutan"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"di cairan usus\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Larut</text></g><g data-tip=\"membran lipid\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tembus</text></g><g data-tip=\"target\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sampai</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Perlu lipofil"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"di cairan usus\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Larut</text></g><g data-tip=\"membran lipid\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tembus</text></g><g data-tip=\"target\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sampai</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Perlu cocok"]}]}
```

```visual
{"id": "gaya", "jenis": "pasangan", "judul": "Sifat dan akibatnya", "pasangan": [{"a": "pKa", "b": "bentuk terion pada tiap pH"}, {"a": "logP", "b": "kemampuan menembus lipid"}, {"a": "Kelarutan", "b": "jumlah yang bisa diserap"}, {"a": "Ukuran", "b": "mudah tidaknya melewati membran"}, {"a": "Kiralitas", "b": "cocok tidaknya dengan protein"}]}
```

Cara berpikir yang berguna adalah membayangkan obat sebagai tamu yang harus melewati beberapa pintu. Pintu pertama adalah cairan saluran cerna, yang meminta ia larut. Pintu kedua adalah dinding sel usus yang berlemak, yang meminta ia cukup lipofil. Pintu ketiga adalah hati, yang dapat memecahnya sebelum sampai ke peredaran. Pintu keempat adalah jaringan sasaran, yang meminta ia tiba dalam jumlah cukup dan bentuk ruang yang cocok.

Tidak ada satu sifat yang dapat dimaksimalkan tanpa batas. Membuat molekul lebih lipofil membantu pintu kedua tetapi menyulitkan pintu pertama. Membuatnya lebih polar membantu larut tetapi menahan di luar membran. Perancang obat bekerja di antara kompromi itu, dan kimia medisinal adalah seni memilih kompromi yang baik untuk tujuan tertentu.

Di bab ini setiap sifat dibahas dengan tiga pertanyaan: apa artinya secara kimia, bagaimana ia mengubah perjalanan obat, dan apa akibatnya bagi pasien. Bila ketiga jawaban itu dikuasai, angka seperti pKa dan logP tidak lagi terasa sebagai hafalan, melainkan alat untuk menebak perilaku obat yang belum pernah dipelajari.

Perlu juga diingat bahwa sifat fisikokimia tidak bekerja sendiri. Transporter di usus, hati, dan ginjal dapat membawa obat masuk atau memompanya keluar, sehingga perkiraan dari pKa dan logP kadang meleset. Namun untuk sebagian besar obat molekul kecil, dua angka itu memberi tebakan awal yang sangat berguna.

## Ionisasi dan pKa

Sebagian besar obat adalah asam lemah atau basa lemah. Di dalam air, mereka hadir sebagai campuran bentuk terion dan tak terion. **pKa** adalah pH saat kedua bentuk itu sama banyak. Bentuk tak terion lebih lipofil sehingga mudah menembus membran, sedangkan bentuk terion lebih larut air tetapi sukar menembus.

```visual
{"id": "asam", "jenis": "banding", "judul": "Asam dan basa lemah", "baris": ["Tak terion pada"], "panel": [{"judul": "Asam lemah", "nilai": ["pH di bawah pKa (lambung)"], "nada": "info"}, {"judul": "Basa lemah", "nilai": ["pH di atas pKa (usus)"], "nada": "good"}, {"judul": "Terion", "nilai": ["larut air, sukar menembus"], "nada": "warn"}]}
```

Untuk asam lemah, menaikkan pH menambah bentuk terion. Untuk basa lemah, berlaku kebalikannya. Hubungan itu dirumuskan oleh persamaan Henderson-Hasselbalch. Aturan praktisnya: setiap selisih satu satuan pH terhadap pKa mengubah perbandingan sepuluh kali.

```visual
{"id": "kalk_asam", "jenis": "kalkulator", "judul": "Persen terion asam lemah", "input": [{"k": "p", "l": "pH", "v": 7, "u": ""}, {"k": "k", "l": "pKa", "v": 5, "u": ""}], "langkah": [], "hasil": {"l": "Terion", "f": "100/(1+pow(10,k-p))", "u": "%", "catatan": "Henderson-Hasselbalch."}, "contoh": [{"nama": "lambung", "nilai": {"p": 2, "k": 5}}]}
```

```visual
{"id": "kalk_basa", "jenis": "kalkulator", "judul": "Persen terion basa lemah", "input": [{"k": "p", "l": "pH", "v": 7, "u": ""}, {"k": "k", "l": "pKa", "v": 9, "u": ""}], "langkah": [], "hasil": {"l": "Terion", "f": "100/(1+pow(10,p-k))", "u": "%", "catatan": "Kebalikan asam."}, "contoh": [{"nama": "usus", "nilai": {"p": 8, "k": 9}}]}
```

Perbedaan pH antar kompartemen menyebabkan **jebakan ion**. Obat netral menembus membran, lalu di kompartemen dengan pH berbeda menjadi terion dan tidak dapat kembali dengan mudah. Basa lemah dapat menumpuk di lambung atau di urine asam, dan asam lemah lebih mudah dikeluarkan bila urine dibasakan.

```visual
{"id": "trap", "jenis": "alur", "judul": "Jebakan ion (ion trapping)", "langkah": [{"t": "Obat netral menembus membran", "d": "", "nada": "info"}, {"t": "Masuk kompartemen beda pH", "d": "", "nada": "warn"}, {"t": "Menjadi terion", "d": "", "nada": "good"}, {"t": "Terperangkap", "d": "", "nada": "bad"}]}
```

Jangan terlalu cepat menyimpulkan bahwa asam lemah pasti diserap di lambung. Usus halus memiliki luas permukaan jauh lebih besar, sehingga banyak asam lemah tetap diserap terutama di usus walaupun sebagian besar molekulnya terion di sana.

Contoh hitung: asam lemah dengan pKa 5 pada pH 7 memiliki selisih dua satuan, sehingga perbandingan bentuk terion terhadap tak terion adalah seratus banding satu, atau sekitar 99 persen terion. Di lambung dengan pH 2, obat yang sama hampir seluruhnya tak terion. Untuk basa lemah dengan pKa 9 pada pH 7, sebagian besar terion, yaitu sekitar 99 persen.

Contoh asam lemah yang sering disebut adalah aspirin dan ibuprofen, sedangkan basa lemah antara lain ketokonazol, banyak antihistamin, dan alkaloid. Ada pula zat amfoter yang memiliki gugus asam dan basa sekaligus, dan zat yang selalu bermuatan seperti garam amonium kuaterner yang hampir tidak menembus sawar darah otak.

Pengetahuan ini dipakai saat keracunan. Pada keracunan salisilat, pembasaan urine membuat salisilat terion di tubulus sehingga sulit diserap kembali dan lebih banyak dibuang. Langkah seperti itu hanya dilakukan dengan pemantauan ketat oleh tenaga kesehatan.

Sebelum menghitung, tentukan dulu apakah zatnya asam atau basa. Kesalahan paling sering bukan pada angkanya, melainkan menukar rumus sehingga kesimpulan terbalik. Cara memeriksa cepat: asam akan makin bermuatan di lingkungan basa, basa akan makin bermuatan di lingkungan asam.

Pada pH yang sama dengan pKa, kedua bentuk selalu seimbang, baik untuk asam maupun basa. Dari titik itu, setiap satu satuan pH menggeser perbandingan sepuluh kali, dua satuan seratus kali.

## Lipofilisitas

**Koefisien partisi** menggambarkan bagaimana zat membagi diri antara pelarut mirip lemak (oktanol) dan air. Logaritmanya, logP, menjadi ukuran lipofilisitas bentuk netral.

```visual
{"id": "kalk_p", "jenis": "kalkulator", "judul": "Koefisien partisi", "input": [{"k": "o", "l": "Kadar oktanol", "v": 80, "u": ""}, {"k": "a", "l": "Kadar air", "v": 8, "u": ""}], "langkah": [], "hasil": {"l": "P", "f": "o/a", "u": "", "catatan": "logP = log P."}, "contoh": [{"nama": "lain", "nilai": {"o": 500, "a": 5}}]}
```

```visual
{"id": "logp", "jenis": "banding", "judul": "Makna logP", "baris": ["Akibat"], "panel": [{"judul": "Sangat rendah", "nilai": ["sukar menembus membran"], "nada": "warn"}, {"judul": "Sedang", "nilai": ["seimbang larut dan tembus"], "nada": "good"}, {"judul": "Sangat tinggi", "nilai": ["larut buruk, menumpuk lemak"], "nada": "bad"}]}
```

Lipofilisitas yang terlalu rendah membuat obat sulit menembus membran, sedangkan yang terlalu tinggi membuat kelarutan air buruk, ikatan protein tinggi, penumpukan di jaringan lemak, dan metabolisme yang lebih cepat. Rentang sedang sering paling menguntungkan, tetapi angkanya bergantung pada target dan rute pemberian.

```visual
{"id": "logd", "jenis": "pasangan", "judul": "logP dan logD", "pasangan": [{"a": "logP", "b": "bentuk netral saja"}, {"a": "logD", "b": "semua bentuk pada pH tertentu"}, {"a": "pH 7,4", "b": "mirip plasma"}, {"a": "Terionisasi", "b": "logD turun"}]}
```

Karena pada pH fisiologis banyak obat terion, **logD** lebih mewakili keadaan nyata. logD mengukur pembagian semua bentuk obat pada pH tertentu, sehingga obat yang logP-nya tinggi bisa memiliki logD rendah pada pH 7,4 bila hampir seluruhnya terion.

Obat yang harus menembus sawar darah otak biasanya cukup lipofil, berukuran kecil, dan tidak bermuatan banyak. Sebaliknya, antihistamin generasi baru yang lebih polar lebih sedikit masuk otak sehingga kurang mengantukkan.

Setiap gugus memberi sumbangan terhadap lipofilisitas. Menambah rantai karbon, cincin aromatik, atau halogen umumnya menaikkan logP, sedangkan menambah hidroksil, amina, karboksilat, atau gula menurunkannya. Ahli kimia obat memanfaatkan ini untuk menyetel sifat molekul tanpa mengubah bagian yang berikatan dengan target.

Ada juga prodrug yang dibuat lebih lipofil, misalnya ester dari asam atau alkohol, agar lebih mudah diserap lalu dilepas menjadi bentuk aktif oleh enzim. Sebaliknya, ester fosfat dibuat agar zat sukar larut bisa disuntikkan dalam larutan air.

Lipofilisitas juga berpengaruh pada toksisitas. Molekul yang sangat lipofil dan bermuatan positif cenderung berinteraksi dengan banyak target yang tidak diinginkan, termasuk kanal ion jantung tertentu. Karena itu perancang obat tidak mengejar kekuatan ikatan dengan menambah lemak sebanyak mungkin, melainkan menimbang efisiensi ikatan terhadap lipofilisitas.

Rute pemberian juga menentukan sifat yang dibutuhkan. Obat suntik harus cukup larut dalam pembawa, obat oles harus dapat melewati lapisan kulit yang berlemak, dan obat hirup sebaiknya tertahan di paru. Zat yang kurang cocok untuk satu rute bisa sangat baik untuk rute lain.

## Kelarutan

Obat hanya dapat diserap bila berada dalam bentuk terlarut. **Kelarutan** dipengaruhi oleh polaritas, kemampuan membentuk ikatan hidrogen dengan air, kekuatan kisi kristal, dan pH. Senyawa dengan titik leleh tinggi sering sukar larut karena molekulnya terikat kuat satu sama lain.

```visual
{"id": "larut", "jenis": "alur", "judul": "Menaikkan kelarutan", "langkah": [{"t": "Bentuk garam", "d": "", "nada": "good"}, {"t": "Ukuran partikel kecil", "d": "", "nada": "info"}, {"t": "Bentuk amorf atau kompleks", "d": "", "nada": "warn"}, {"t": "Perlu cek stabilitas", "d": "", "nada": "bad"}]}
```

Pembentukan garam dari asam atau basa lemah sering menaikkan kelarutan dan laju pelarutan, misalnya natrium diklofenak atau hidroklorida dari banyak basa. Namun garam dapat mengendap kembali menjadi bentuk bebas pada pH lain, sehingga manfaatnya tidak otomatis.

```visual
{"id": "bcs", "jenis": "banding", "judul": "Sistem klasifikasi biofarmasetik", "baris": ["Ciri"], "panel": [{"judul": "Kelas I", "nilai": ["larut tinggi, tembus tinggi"], "nada": "good"}, {"judul": "Kelas II", "nilai": ["larut rendah, tembus tinggi"], "nada": "warn"}, {"judul": "Kelas III", "nilai": ["larut tinggi, tembus rendah"], "nada": "info"}, {"judul": "Kelas IV", "nilai": ["keduanya rendah"], "nada": "bad"}]}
```

Sistem klasifikasi biofarmasetik mengelompokkan obat menurut kelarutan dan permeabilitas. Untuk kelas II, masalah utamanya kelarutan sehingga formulasi sangat berpengaruh. Untuk kelas III, permeabilitas yang membatasi.

Bentuk kristal juga penting. Satu zat dapat memiliki beberapa polimorf dengan kelarutan berbeda, dan bentuk amorf biasanya lebih cepat larut tetapi kurang stabil.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Obat sukar diserap?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Sukar larut?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Garam, partikel kecil, formulasi", "alasan": "Naikkan kelarutan.", "nada": "warn"}, "c": {"tanya": "Sukar menembus?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Prodrug lipofil", "alasan": "Tambah lipofilisitas.", "nada": "info"}, "e": {"hasil": "Periksa metabolisme lintas pertama", "alasan": "Bukan fisikokimia saja.", "nada": "good"}}}
```

Kelarutan intrinsik adalah kelarutan bentuk tak terion. Di luar itu, kelarutan total naik bila pH membuat obat terion. Itu sebabnya obat basa lemah jauh lebih mudah larut di lambung asam, dan obat asam lemah lebih mudah larut di usus yang lebih basa. Obat yang hampir tidak larut pada seluruh pH saluran cerna sangat bergantung pada teknologi formulasi.

Makanan dapat membantu atau menghambat. Makanan berlemak merangsang garam empedu yang membantu melarutkan zat lipofil, tetapi makanan juga dapat memperlambat pengosongan lambung atau mengikat obat. Karena itu aturan minum sebelum atau sesudah makan selalu mengikuti data obat bersangkutan.

Pengecilan ukuran partikel memperbesar luas permukaan sehingga mempercepat pelarutan, tetapi tidak mengubah kelarutan jenuh secara berarti kecuali pada ukuran sangat kecil. Siklodekstrin membentuk kompleks dengan bagian lipofil molekul, sedangkan dispersi padat menyimpan obat dalam keadaan amorf.

Contoh hitung: bila koefisien partisi suatu zat 100, logP-nya adalah 2. Artinya zat itu seratus kali lebih banyak di oktanol daripada di air pada kesetimbangan. Selisih satu satuan logP berarti perbedaan sepuluh kali dalam perbandingan tersebut.

Kelarutan sering diukur sebagai kadar jenuh pada pH tertentu, lalu dibandingkan dengan dosis. Bila satu dosis hanya bisa larut dalam volume air yang jauh lebih besar daripada yang tersedia di usus, penyerapan akan terbatas oleh kelarutan.

## Stereokimia

Tubuh bersifat kiral: enzim dan reseptor tersusun dari asam amino kiral. Karena itu dua molekul yang hanya berbeda susunan ruang dapat diperlakukan sangat berbeda.

```visual
{"id": "stereo", "jenis": "skema", "judul": "Kiralitas: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"satu pusat\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kiral</text></g><g data-tip=\"bayangan cermin\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Enansiomer</text></g><g data-tip=\"bisa beda\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Efek</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Stereokimia"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"satu pusat\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kiral</text></g><g data-tip=\"bayangan cermin\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Enansiomer</text></g><g data-tip=\"bisa beda\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Efek</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Empat gugus beda"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"satu pusat\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kiral</text></g><g data-tip=\"bayangan cermin\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Enansiomer</text></g><g data-tip=\"bisa beda\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Efek</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Tak berimpit"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"satu pusat\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kiral</text></g><g data-tip=\"bayangan cermin\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Enansiomer</text></g><g data-tip=\"bisa beda\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Efek</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Reseptor kiral"]}]}
```

```visual
{"id": "isomer", "jenis": "pasangan", "judul": "Istilah stereokimia", "pasangan": [{"a": "Enansiomer", "b": "bayangan cermin"}, {"a": "Diastereomer", "b": "bukan cermin"}, {"a": "Rasemat", "b": "campuran 1:1"}, {"a": "Eutomer", "b": "enansiomer aktif"}, {"a": "Distomer", "b": "enansiomer kurang aktif"}]}
```

**Enansiomer** adalah sepasang molekul yang saling bayangan cermin dan tidak dapat diimpitkan. Campuran keduanya dalam jumlah sama disebut rasemat. Enansiomer yang lebih aktif disebut eutomer, pasangannya distomer. Distomer dapat tidak aktif, memiliki efek lain, atau menimbulkan efek samping.

```visual
{"id": "kalk_eud", "jenis": "kalkulator", "judul": "Rasio eudismik", "input": [{"k": "a", "l": "IC50 distomer", "v": 200, "u": "nM"}, {"k": "b", "l": "IC50 eutomer", "v": 10, "u": "nM"}], "langkah": [], "hasil": {"l": "Rasio", "f": "a/b", "u": "x", "catatan": "Makin besar makin selektif."}, "contoh": [{"nama": "lain", "nilai": {"a": 500, "b": 5}}]}
```

Contohnya, sebagian obat dikembangkan sebagai satu enansiomer murni setelah rasemat lebih dulu dipasarkan. Peralihan seperti itu tidak selalu memberi manfaat klinis besar, sehingga perlu dinilai dari bukti, bukan hanya dari nama baru. Ada pula enansiomer yang dapat saling berubah di dalam tubuh, sehingga memberikan satu bentuk tidak menjamin hanya bentuk itu yang beredar.

Selain kiralitas, isomer geometri cis dan trans juga mengubah jarak antar gugus sehingga memengaruhi kecocokan dengan target.

Contoh yang baik adalah obat rasemat yang salah satu enansiomernya berefek dan lainnya tidak, atau bahkan menimbulkan efek yang tidak diinginkan. Sejarah talidomida mengajarkan bahwa stereokimia dan keamanan tidak bisa dipisahkan, walaupun pada talidomida kedua bentuk dapat saling berubah di dalam tubuh sehingga memberikan satu enansiomer tidak menghilangkan risikonya.

Pemisahan enansiomer pada analisis memakai kromatografi dengan fase diam kiral. Dalam pelayanan, apoteker perlu memperhatikan nama yang mirip antara rasemat dan enansiomer tunggalnya, karena dosisnya bisa berbeda dan tidak boleh ditukar begitu saja.

Stereokimia juga memengaruhi farmakokinetika. Enzim metabolisme dapat memetabolisme satu enansiomer lebih cepat, sehingga kadar kedua bentuk di darah tidak sama walaupun diberikan dalam jumlah yang sama.

Karena itu pertanyaan klinis yang baik adalah bentuk mana yang sedang diberikan, berapa dosisnya untuk bentuk itu, dan apa bukti bahwa bentuk tersebut memberi manfaat yang berbeda.

## Distribusi dan aturan obat oral

Aturan lima Lipinski adalah panduan cepat untuk memperkirakan apakah molekul cenderung bermasalah dalam penyerapan oral.

```visual
{"id": "ikatan_h", "jenis": "tahap", "judul": "Aturan lima Lipinski", "tahap": [{"label": "1", "judul": "Bobot ≤500", "nada": "good", "butir": ["ukuran"]}, {"label": "2", "judul": "logP ≤5", "nada": "info", "butir": ["lipofilisitas"]}, {"label": "3", "judul": "Donor H ≤5", "nada": "warn", "butir": ["OH dan NH"]}, {"label": "4", "judul": "Akseptor H ≤10", "nada": "bad", "butir": ["O dan N"]}]}
```

```visual
{"id": "kalk_lip", "jenis": "kalkulator", "judul": "Jumlah pelanggaran", "input": [{"k": "m", "l": "Bobot molekul", "v": 600, "u": ""}, {"k": "p", "l": "logP", "v": 6, "u": ""}, {"k": "d", "l": "Donor", "v": 3, "u": ""}, {"k": "a", "l": "Akseptor", "v": 8, "u": ""}], "langkah": [], "hasil": {"l": "Pelanggaran", "f": "min(1,max(0,ceil((m-500)/1000)))+min(1,max(0,ceil((p-5)/100)))+min(1,max(0,ceil((d-5)/100)))+min(1,max(0,ceil((a-10)/100)))", "u": "", "catatan": "Lebih dari satu patut waspada."}, "contoh": [{"nama": "lain", "nilai": {"m": 300, "p": 2, "d": 2, "a": 4}}]}
```

Lebih dari satu pelanggaran menandakan kemungkinan penyerapan atau kelarutan yang buruk. Aturan ini hanya panduan: antibiotik tertentu, produk alam, dan obat yang memakai transporter dapat melanggarnya namun tetap bermanfaat secara oral.

Setelah diserap, distribusi dipengaruhi oleh ikatan protein plasma, lipofilisitas, dan ukuran. Obat asam banyak terikat albumin, sedangkan banyak basa terikat alfa-1-asam glikoprotein. Hanya fraksi bebas yang dapat menembus jaringan dan bekerja. Obat yang sangat lipofil dapat tertimbun di lemak, sehingga kerjanya panjang dan eliminasinya lambat.

> [!klinis] pH lambung dan penyerapan
> Penekan asam dapat mengurangi pelarutan basa lemah seperti ketokonazol atau itrakonazol kapsul.

> [!warning] Aturan bukan hukum
> Lipinski, logP, dan pKa memberi perkiraan. Keputusan klinis tetap memakai data obat yang sebenarnya.

```visual
{"id": "protein", "jenis": "alur", "judul": "Ikatan protein plasma", "langkah": [{"t": "Obat masuk plasma", "d": "", "nada": "info"}, {"t": "Sebagian terikat protein", "d": "cadangan", "nada": "warn"}, {"t": "Fraksi bebas menembus", "d": "", "nada": "good"}, {"t": "Bekerja dan dieliminasi", "d": "", "nada": "bad"}]}
```

Obat yang terikat protein dalam jumlah besar dapat terdesak oleh obat lain, tetapi dampak klinisnya sering kecil karena fraksi bebas tambahan juga dieliminasi. Dampak menjadi lebih nyata bila obat sempit terapi dan eliminasinya juga terganggu, sehingga interaksi dinilai dari keseluruhan sifatnya.

Kondisi pasien turut mengubah fraksi bebas. Albumin rendah pada penyakit hati, gangguan gizi, atau sindrom nefrotik dapat menaikkan fraksi bebas obat asam, sehingga kadar total yang tampak normal bisa menyesatkan untuk obat tertentu.

Luas permukaan polar juga dipakai sebagai perkiraan. Molekul dengan permukaan polar sangat besar cenderung sukar menembus membran secara pasif. Jumlah ikatan yang dapat berputar juga berpengaruh, karena molekul yang sangat lentur kehilangan lebih banyak kebebasan saat menempel atau menembus.

Untuk bayi, lansia, dan pasien dengan gangguan organ, komposisi tubuh yang berbeda mengubah volume distribusi obat lipofil dan hidrofil. Hal ini diperhitungkan saat menentukan dosis muatan dan interval.

## Penerapan: kembali ke ketokonazol

Ketokonazol adalah basa lemah yang larut dalam suasana asam. Penghambat pompa proton menaikkan pH lambung sehingga tablet sukar larut dan kadar darah turun. Ini masalah penyerapan, bukan kekebalan jamur yang pasti. Dokter dan apoteker perlu menilai penekan asam, pilihan antijamur, serta risiko hati ketokonazol oral, yang di banyak negara sudah dibatasi.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: antasida dan ketokonazol", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Pasien minum ketokonazol bersama penghambat pompa proton, infeksi jamur tak membaik. Penyebab paling mungkin?", "opsi": [{"t": "Lambung kurang asam sehingga basa lemah sukar larut", "ke": "b"}, {"t": "Ketokonazol menjadi asam kuat", "ke": "x1"}, {"t": "Obat menguap", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "pKa obat tidak berubah.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Tidak relevan.", "nada": "bad"}, "b": {"tanya": "Apa yang disarankan?", "opsi": [{"t": "Evaluasi pilihan antijamur atau waktu dan kebutuhan penekan asam bersama dokter", "ke": "c"}, {"t": "Gandakan dosis sendiri", "ke": "x3"}]}, "x3": {"hasil": "Keliru", "alasan": "Risiko toksisitas.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Pertimbangkan interaksi pH.", "nada": "good"}}}
```

Itrakonazol kapsul serupa dalam hal kebutuhan asam, sedangkan bentuk larutan dan triazol lain seperti flukonazol jauh kurang bergantung pada pH. Karena itu pilihan sediaan dapat menjadi jalan keluar tanpa mengorbankan penekan asam yang memang dibutuhkan pasien.

Pelajaran umumnya: saat terapi gagal pada pasien yang patuh, pikirkan apakah obat benar-benar sampai, dan tanyakan seluruh obat yang diminum termasuk yang dibeli bebas.

## Sudut Dokter

Dokter memikirkan sifat fisikokimia saat respons obat tidak sesuai harapan, menanyakan obat penekan asam, antasida, dan suplemen, serta memilih rute atau obat lain bila penyerapan terganggu.

Ia juga memikirkan kemungkinan lain sebelum menyalahkan pH, seperti dosis lupa, sediaan yang tidak sesuai, diagnosis jamur yang belum terbukti, atau jamur yang memang tidak peka.

Informasi tentang pH, makanan, dan bentuk sediaan lebih mudah diingat pasien bila disertai alasan sederhana, misalnya bahwa tablet tertentu butuh lambung yang asam agar bisa larut.

Bila keluhan menetap setelah penyebab interaksi diperbaiki, diagnosis dan kepekaan jamur perlu ditinjau ulang bersama pemeriksaan penunjang.

Catatan pengobatan yang lengkap membuat penelusuran seperti ini jauh lebih cepat.

## Sudut Apoteker

Apoteker menilai interaksi berbasis pH, memberi saran waktu minum, mengingatkan bahwa garam atau bentuk sediaan berbeda tidak selalu dapat ditukar, serta menjelaskan alasan kimianya.

## Pola kasus high-yield {highyield}

- Tak terion mudah menembus.
- Selisih satu pH: sepuluh kali.
- logP terlalu tinggi: larut buruk.
- Garam menaikkan kelarutan.
- Enansiomer bisa beda efek.
- Lipinski: 500, 5, 5, 10.

## Flashcard {kartu}

- [ionisasi dan pKa] Apa arti pKa suatu obat? :: pH saat setengah terion
- [ionisasi dan pKa] Apa bentuk obat mudah menembus? :: Bentuk tak terion
- [ionisasi dan pKa] Apa pH membuat asam terion? :: pH di atas pKa
- [ionisasi dan pKa] Apa pH membuat basa terion? :: pH di bawah pKa
- [ionisasi dan pKa] Apa persamaan hitung rasio ionisasi? :: Henderson-Hasselbalch (persamaan)
- [ionisasi dan pKa] Apa efek satu satuan pH? :: Rasio berubah sepuluh kali
- [ionisasi dan pKa] Apa fenomena obat terperangkap pH? :: Jebakan ion (trapping)
- [ionisasi dan pKa] Apa cara percepat buang asam? :: Basakan urine (alkalinisasi)
- [lipofilisitas] Apa pelarut baku ukur logP? :: Oktanol dan air
- [lipofilisitas] Apa ukuran semua bentuk obat? :: logD pada pH tertentu
- [lipofilisitas] Apa akibat logP sangat tinggi? :: Larut air buruk
- [lipofilisitas] Apa akibat logP sangat rendah? :: Sukar menembus membran
- [lipofilisitas] Apa sifat obat masuk otak? :: Lipofil, kecil, netral
- [lipofilisitas] Apa arti P lebih besar? :: Lebih suka lemak
- [lipofilisitas] Apa hubungan logD terion banyak? :: logD menjadi turun
- [lipofilisitas] Apa tempat timbun obat lipofil? :: Jaringan lemak tubuh
- [kelarutan] Apa syarat obat bisa diserap? :: Harus terlarut dahulu
- [kelarutan] Apa cara kimia naikkan larut? :: Bentuk garam obat
- [kelarutan] Apa arti BCS kelas II? :: Larut rendah tembus tinggi
- [kelarutan] Apa arti BCS kelas III? :: Larut tinggi tembus rendah
- [kelarutan] Apa bentuk padat lebih larut? :: Amorf (tak berkristal)
- [kelarutan] Apa beda bentuk kristal zat? :: Polimorf (bentuk kristal)
- [kelarutan] Apa tanda kisi kristal kuat? :: Titik leleh tinggi
- [kelarutan] Apa risiko garam pindah pH? :: Mengendap bentuk bebas
- [stereokimia] Apa pasangan bayangan cermin molekul? :: Enansiomer (pasangan cermin)
- [stereokimia] Apa campuran enansiomer sama banyak? :: Rasemat (campuran 1:1)
- [stereokimia] Apa nama enansiomer lebih aktif? :: Eutomer (lebih aktif)
- [stereokimia] Apa nama enansiomer kurang aktif? :: Distomer (kurang aktif)
- [stereokimia] Apa rasio potensi dua enansiomer? :: Rasio eudismik (angka)
- [stereokimia] Apa sebab reseptor pilih enansiomer? :: Protein bersifat kiral
- [stereokimia] Apa isomer cis dan trans? :: Isomer geometri (ruang)
- [stereokimia] Apa isomer bukan saling cermin? :: Diastereomer (bukan cermin)
- [distribusi dan aturan obat oral] Apa batas bobot aturan Lipinski? :: Tidak lebih lima ratus
- [distribusi dan aturan obat oral] Apa batas logP aturan Lipinski? :: Tidak lebih lima
- [distribusi dan aturan obat oral] Apa batas donor ikatan hidrogen? :: Tidak lebih lima
- [distribusi dan aturan obat oral] Apa batas akseptor ikatan hidrogen? :: Tidak lebih sepuluh
- [distribusi dan aturan obat oral] Apa protein pengikat obat asam? :: Albumin plasma darah
- [distribusi dan aturan obat oral] Apa protein pengikat obat basa? :: Alfa-1-asam glikoprotein
- [distribusi dan aturan obat oral] Apa fraksi obat yang bekerja? :: Fraksi bebas saja
- [distribusi dan aturan obat oral] Apa pengecualian umum aturan Lipinski? :: Produk alam, transporter
