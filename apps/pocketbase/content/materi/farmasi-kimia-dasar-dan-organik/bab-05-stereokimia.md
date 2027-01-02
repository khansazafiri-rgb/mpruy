<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menggolongkan jenis isomer.
- Mengenali pusat kiral dan molekul akiral.
- Menentukan konfigurasi R dan S.
- Membedakan enantiomer, diastereomer, dan senyawa meso.
- Menjelaskan pentingnya stereokimia pada obat.

## Kasus pembuka

Seorang dokter membaca bahwa sebuah obat antialergi kini tersedia dalam bentuk satu enantiomer. Ia bertanya kepada apoteker: apakah obat baru ini cukup diberikan setengah dosis, dan apakah berarti obat lama setengahnya sampah?

Apa itu enantiomer, dan mengapa jawabannya tidak sesederhana membagi dua?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Stereokimia", "d": "bentuk dalam ruang", "anak": [{"t": "Isomer", "d": "rumus sama", "anak": [{"t": "Jenis"}]}, {"t": "Kiral", "d": "tangan", "anak": [{"t": "Pusat"}]}, {"t": "R dan S", "d": "penamaan", "anak": [{"t": "Prioritas"}]}, {"t": "Diastereomer", "d": "bukan cermin", "anak": [{"t": "Meso"}]}, {"t": "Obat", "d": "aktivitas", "anak": [{"t": "Eutomer"}]}]}}
```

Dua molekul dapat tersusun dari atom yang persis sama tetapi berperilaku berbeda karena susunannya. **Stereokimia** mempelajari bentuk molekul dalam tiga dimensi, dan tubuh sangat peka terhadap bentuk itu karena enzim serta reseptornya juga berbentuk khas.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Hubungan dua molekul", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Rumus sama?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "x"}]}, "x": {"hasil": "Bukan isomer", "alasan": "Zat berbeda.", "nada": "info"}, "b": {"tanya": "Sambungan atom sama?", "opsi": [{"t": "Tidak", "ke": "c"}, {"t": "Ya", "ke": "d"}]}, "c": {"hasil": "Isomer struktur", "alasan": "Beda susunan.", "nada": "warn"}, "d": {"tanya": "Bayangan cermin tak bertumpuk?", "opsi": [{"t": "Ya", "ke": "e"}, {"t": "Tidak", "ke": "f"}]}, "e": {"hasil": "Enantiomer", "alasan": "Sifat fisik sama.", "nada": "good"}, "f": {"hasil": "Diastereomer atau identik", "alasan": "Cek lebih lanjut.", "nada": "warn"}}}
```

Cara berpikirnya bertahap: periksa rumus, periksa sambungan atom, lalu periksa susunan ruang. Jawaban di tiap tahap menentukan nama hubungan antara dua molekul.

Coba bayangkan sepasang sarung tangan. Bahan, ukuran, dan jumlah jarinya sama, tetapi sarung kiri tidak nyaman di tangan kanan. Tangan kita berperan seperti reseptor: ia hanya cocok dengan satu bentuk. Banyak molekul kehidupan juga hanya tersedia dalam satu tangan, sehingga tubuh memperlakukan dua bayangan cermin obat sebagai dua zat yang tidak sama.

Belajar stereokimia paling mudah dengan memegang model atau menggambar ulang. Garis tebal baji berarti mengarah ke depan, garis putus-putus ke belakang, dan garis biasa berada di bidang kertas. Tanpa kebiasaan membaca tanda ini, dua gambar yang sebenarnya sama bisa terlihat berbeda, atau sebaliknya.

Sejarahnya berawal dari pengamatan bahwa kristal dari suatu garam anggur terdiri atas dua bentuk yang saling bercermin, dan masing-masing larutannya memutar cahaya ke arah berlawanan. Dari pengamatan sederhana itu lahir gagasan bahwa molekul punya tangan.

Bab ini menyambung bab struktur: setelah tahu atom apa terikat dengan apa, kini ditanyakan ke mana arahnya. Pertanyaan itu kelihatan kecil, tetapi pernah menentukan apakah suatu obat menolong atau mencelakakan.

Isomer juga menunjukkan bahwa rumus molekul saja tidak cukup untuk mengenali zat. Rumus C2H6O bisa berarti minuman beralkohol atau gas yang mudah terbakar. Di laboratorium, identitas dipastikan dengan spektrum, titik leleh, kromatografi, dan untuk bentuk ruang dengan putaran optik atau kolom kiral. Label bahan baku yang hanya menyebut rumus tidak pernah memadai.

Untuk memudahkan, bayangkan sebuah pohon keputusan. Di batangnya ada pertanyaan apakah rumusnya sama. Di cabang pertama ditanyakan apakah urutan sambungannya sama. Di cabang berikutnya ditanyakan apakah perbedaan hanya putaran ikatan tunggal. Baru di ujung ditanyakan soal bayangan cermin. Mengikuti urutan ini mencegah pemberian nama yang salah.

Sebelum melangkah, biasakan menghitung rumus molekul dari sebuah gambar. Hitung karbon di setiap sudut dan ujung, tambahkan hidrogen sampai tiap karbon punya empat ikatan, lalu hitung atom lain. Keterampilan ini kecil tetapi wajib, sebab menilai dua molekul sebagai isomer selalu dimulai dari memastikan rumusnya sama.

## Isomer

```visual
{"id": "pohon_isomer", "jenis": "alur", "judul": "Menggolongkan isomer", "langkah": [{"t": "Rumus molekul sama", "d": "", "nada": "info"}, {"t": "Sambungan atom berbeda", "d": "isomer struktur", "nada": "warn"}, {"t": "Sambungan sama, ruang beda", "d": "stereoisomer", "nada": "bad"}, {"t": "Bayangan cermin atau bukan", "d": "enantiomer / diastereomer", "nada": "good"}]}
```

**Isomer** adalah senyawa dengan rumus molekul sama tetapi susunan berbeda. Isomer struktur berbeda dalam urutan sambungan atom, sedangkan stereoisomer sambungannya sama tetapi arah dalam ruang berbeda.

```visual
{"id": "struktur", "jenis": "banding", "judul": "Isomer struktur", "baris": ["Contoh"], "panel": [{"judul": "Rantai", "nilai": ["butana dan isobutana"], "nada": "info"}, {"judul": "Posisi", "nilai": ["propan-1-ol dan propan-2-ol"], "nada": "warn"}, {"judul": "Gugus fungsi", "nilai": ["etanol dan dimetil eter"], "nada": "bad"}, {"judul": "Tautomer", "nilai": ["keton dan enol"], "nada": "good"}]}
```

```visual
{"id": "konfo", "jenis": "banding", "judul": "Konformasi dan konfigurasi", "baris": ["Berubah dengan", "Dapat dipisahkan"], "panel": [{"judul": "Konformasi", "nilai": ["putaran ikatan tunggal", "umumnya tidak"], "nada": "good"}, {"judul": "Konfigurasi", "nilai": ["pemutusan ikatan", "ya"], "nada": "bad"}]}
```

**Konformasi** adalah bentuk yang muncul karena ikatan tunggal berputar; perubahannya cepat dan tidak memutus ikatan. **Konfigurasi** hanya berubah bila ikatan diputus lalu dibentuk ulang.

```visual
{"id": "ez", "jenis": "banding", "judul": "Isomer ikatan rangkap", "baris": ["Ciri"], "panel": [{"judul": "Z (cis)", "nilai": ["gugus utama di sisi sama"], "nada": "info"}, {"judul": "E (trans)", "nilai": ["gugus utama berseberangan"], "nada": "warn"}]}
```

Pada cincin, ikatan tidak dapat berputar bebas sehingga dua gugus dapat berada di sisi yang sama atau berlawanan, disebut juga cis dan trans. Pada cincin sikloheksana, bentuk kursi memberi posisi aksial yang tegak dan ekuatorial yang mendatar. Gugus besar lebih nyaman di posisi ekuatorial karena tidak berdesakan.

Perbedaan bentuk ini berpengaruh nyata. Asam fumarat dan asam maleat hanya berbeda cis dan trans, tetapi titik leleh, kelarutan, dan perilaku kimianya jauh berbeda. Pada penglihatan, cahaya mengubah bentuk cis retinal menjadi trans, dan perubahan bentuk itulah yang memulai sinyal ke otak.

Saat membandingkan dua gambar, jangan langsung percaya pada kemiripan pandangan. Putar salah satu di dalam bidang kertas, atau beri nama R dan S pada tiap pusat, lalu bandingkan namanya. Cara penamaan jauh lebih dapat diandalkan daripada membayangkan putaran di kepala, terutama bagi pemula.

Konformasi juga penting walaupun tidak dapat dipisahkan. Molekul lentur terus berubah bentuk, dan reseptor biasanya menangkap salah satu bentuk tertentu. Obat yang sudah terkunci pada bentuk itu lewat cincin sering lebih kuat karena tidak perlu menyesuaikan diri lagi.

Jumlah isomer struktur tumbuh sangat cepat seiring bertambahnya karbon. Butana punya dua, pentana tiga, dan untuk dua puluh karbon jumlahnya ratusan ribu. Keragaman ini menjelaskan mengapa penamaan sistematis diperlukan agar setiap senyawa punya satu nama yang tidak membingungkan.

Ada pula molekul kiral tanpa pusat karbon kiral, misalnya senyawa dengan sumbu kiral akibat putaran cincin yang terhalang. Kasus ini lebih jarang, tetapi mengingatkan bahwa definisi dasar kiralitas adalah ketidakmampuan bertumpuk dengan bayangannya, bukan sekadar keberadaan satu jenis atom.

Kemurnian optik dipakai pabrik sebagai salah satu syarat mutu. Bahan baku yang seharusnya satu enantiomer tetapi tercemar bayangannya dapat lulus uji kadar biasa, karena keduanya tampak sama oleh metode yang tidak kiral. Di sinilah metode khusus menjadi penting.

## Kiralitas

```visual
{"id": "kiral", "jenis": "pasangan", "judul": "Kiral atau tidak", "pasangan": [{"a": "Tangan kiri kanan", "b": "contoh benda bertangan"}, {"a": "Sendok", "b": "akiral"}, {"a": "Sekrup", "b": "punya arah ulir"}, {"a": "Karbon empat gugus beda", "b": "pusat kiral"}, {"a": "Ada bidang simetri", "b": "biasanya akiral"}]}
```

Benda **kiral** tidak dapat ditumpuk dengan bayangan cerminnya, seperti tangan kiri dan kanan. Sumber kiralitas paling umum adalah karbon yang mengikat empat gugus berbeda, disebut pusat kiral atau stereogenik.

Sepasang bayangan cermin itu disebut **enantiomer**. Titik leleh, kelarutan, dan banyak sifat fisiknya sama, tetapi arah putaran cahaya terpolarisasi dan interaksinya dengan molekul kiral lain berbeda.

```visual
{"id": "optik", "jenis": "banding", "judul": "Putaran cahaya terpolarisasi", "baris": ["Arti"], "panel": [{"judul": "(+) dekstro", "nilai": ["memutar ke kanan"], "nada": "good"}, {"judul": "(−) levo", "nilai": ["memutar ke kiri"], "nada": "info"}, {"judul": "Rasemat", "nilai": ["campuran 50:50, tak memutar"], "nada": "warn"}, {"judul": "R atau S", "nilai": ["tidak menentukan arah putar"], "nada": "bad"}]}
```

```visual
{"id": "kalk_ee", "jenis": "kalkulator", "judul": "Kelebihan enantiomer", "input": [{"k": "r", "l": "Persen R", "v": 80, "u": "%"}, {"k": "s", "l": "Persen S", "v": 20, "u": "%"}], "langkah": [], "hasil": {"l": "Kelebihan", "f": "abs(r-s)", "u": "%", "catatan": "ee 0 persen berarti rasemat."}, "contoh": [{"nama": "rasemat", "nilai": {"r": 50, "s": 50}}]}
```

**Rasemat** adalah campuran sama banyak kedua enantiomer sehingga putarannya saling meniadakan. Kemurnian optik dinyatakan sebagai kelebihan enantiomer.

Atom selain karbon juga dapat menjadi pusat kiral, misalnya belerang pada beberapa obat golongan penghambat pompa proton. Sebaliknya, nitrogen dengan tiga gugus biasanya cepat membalik bentuk sehingga kedua bayangannya tidak dapat dipisahkan pada suhu biasa.

Cara praktis mencari pusat kiral adalah memeriksa tiap karbon: karbon dengan dua hidrogen, karbon berikatan rangkap, dan karbon dengan dua gugus sama pasti bukan pusat kiral. Sisanya diperiksa dengan menelusuri tiap cabang sampai ditemukan perbedaan.

Alat polarimeter mengukur sudut putaran. Sudutnya bergantung pada kadar, panjang tabung, suhu, dan panjang gelombang, sehingga dinyatakan sebagai rotasi jenis agar dapat dibandingkan dengan nilai baku.

```visual
{"id": "fisik", "jenis": "banding", "judul": "Sifat yang dibandingkan", "baris": ["Sepasang enantiomer"], "panel": [{"judul": "Titik leleh", "nilai": ["sama"], "nada": "good"}, {"judul": "Kelarutan di air", "nilai": ["sama"], "nada": "info"}, {"judul": "Putaran cahaya", "nilai": ["berlawanan"], "nada": "warn"}, {"judul": "Ikatan pada reseptor", "nilai": ["bisa berbeda"], "nada": "bad"}]}
```

Karena sifat fisiknya sama, enantiomer tidak dapat dipisahkan dengan penyulingan atau kristalisasi biasa. Diperlukan lingkungan kiral, baik berupa pereaksi kiral, fase diam kiral, maupun enzim, agar keduanya diperlakukan berbeda.

```visual
{"id": "cek_kiral", "jenis": "alur", "judul": "Mencari pusat kiral", "langkah": [{"t": "Coret CH2 dan CH3", "d": "ada gugus sama", "nada": "info"}, {"t": "Coret karbon rangkap", "d": "", "nada": "info"}, {"t": "Periksa empat cabang", "d": "telusuri sampai beda", "nada": "warn"}, {"t": "Empat beda: pusat kiral", "d": "", "nada": "good"}]}
```

Molekul obat yang besar dapat memiliki banyak pusat kiral sekaligus, seperti antibiotik golongan beta-laktam dan steroid. Alam membuatnya dalam satu bentuk saja, sehingga sintesis buatan harus meniru ketelitian itu agar hasilnya aktif.

Rasemat padat kadang membentuk kristal campuran dengan titik leleh yang berbeda dari enantiomer murninya, sehingga sifat fisik bentuk padat campuran tidak selalu sama dengan bentuk tunggalnya. Perbedaan ini diperhatikan ketika menentukan bentuk bahan baku untuk tablet.

Kesalahan yang paling sering adalah mengurutkan gugus berdasarkan ukuran keseluruhan. Yang dibandingkan adalah nomor atom pada titik beda pertama, sehingga satu atom oksigen mengalahkan rantai karbon panjang. Latih kebiasaan ini sampai terasa otomatis.

## Konfigurasi R dan S

```visual
{"id": "cip", "jenis": "tahap", "judul": "Aturan prioritas", "tahap": [{"label": "1", "judul": "Nomor atom", "nada": "bad", "butir": ["lebih tinggi, lebih utama"]}, {"label": "2", "judul": "Bila sama", "nada": "warn", "butir": ["lihat atom berikutnya"]}, {"label": "3", "judul": "Rangkap", "nada": "info", "butir": ["dihitung ganda"]}]}
```

```visual
{"id": "rs", "jenis": "skema", "judul": "Menentukan R atau S: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"nomor atom\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Prioritas</text></g><g data-tip=\"yang terendah jauh\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Putar</text></g><g data-tip=\"R atau S\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Arah</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga langkah"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"nomor atom\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Prioritas</text></g><g data-tip=\"yang terendah jauh\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Putar</text></g><g data-tip=\"R atau S\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Arah</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Urutkan gugus"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"nomor atom\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Prioritas</text></g><g data-tip=\"yang terendah jauh\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Putar</text></g><g data-tip=\"R atau S\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Arah</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Arahkan terendah ke belakang"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"nomor atom\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Prioritas</text></g><g data-tip=\"yang terendah jauh\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Putar</text></g><g data-tip=\"R atau S\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Arah</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Searah jarum jam: R"]}]}
```

Penamaan **R dan S** mengikuti aturan Cahn-Ingold-Prelog. Gugus diurutkan menurut nomor atom yang menempel langsung; bila sama, ditelusuri atom berikutnya sampai ada beda pertama. Ikatan rangkap dihitung seperti mengikat atom yang sama dua kali.

Setelah gugus berprioritas terendah diarahkan menjauhi pengamat, urutan satu ke dua ke tiga searah jarum jam diberi nama R, berlawanan arah diberi nama S. Huruf ini tidak menunjukkan arah putar cahaya.

Pada gula dan asam amino sering dipakai notasi D dan L yang mengacu pada gliseraldehida. Asam amino protein manusia berbentuk L, sedangkan gula utama berbentuk D.

Latihan yang baik adalah mengambil satu pusat kiral, menuliskan keempat gugusnya, memberi nomor satu sampai empat, lalu memutar gambar sampai gugus nomor empat berada di belakang. Bila gugus terendah kebetulan menghadap depan, tentukan arah seperti biasa lalu balikkan hasilnya.

Menukar posisi dua gugus mana pun pada pusat kiral mengubah R menjadi S. Menukar dua kali mengembalikan konfigurasi semula. Trik ini berguna untuk memeriksa gambar proyeksi Fischer yang sering dipakai pada gula.

Notasi D dan L hanya menunjuk susunan relatif terhadap gliseraldehida dan tidak menyatakan arah putar cahaya. Fruktosa bentuk D misalnya memutar ke kiri. Kekeliruan menyamakan D dengan dekstro adalah jebakan klasik dalam ujian maupun dalam membaca label bahan.

Pada asam amino, hampir semua berkonfigurasi S, kecuali sistein yang menjadi R karena belerang mengubah urutan prioritas walaupun susunan ruangnya tetap sejenis dengan yang lain. Contoh ini memperlihatkan bahwa huruf R dan S adalah hasil aturan penamaan, bukan sifat fisik.

Penamaan R dan S dilakukan per pusat, sehingga molekul dengan dua pusat dinamai misalnya dua R tiga S. Enantiomernya adalah dua S tiga R, yaitu semua pusat dibalik. Bila hanya sebagian yang dibalik, hasilnya diastereomer. Aturan sederhana ini cukup untuk menyelesaikan kebanyakan soal hubungan antarisomer.

Gula memberi latihan yang kaya. Glukosa punya empat pusat kiral pada bentuk terbukanya, sehingga ada enam belas stereoisomer aldoheksosa, dan hanya sedikit yang lazim di alam. Saat membentuk cincin muncul satu pusat baru yang menghasilkan bentuk alfa dan beta, disebut anomer.

Perbedaan sifat diastereomer juga berarti perbedaan kestabilan dan reaksi. Dalam larutan, sebagian senyawa dapat berubah antara dua diastereomer sampai tercapai perbandingan tetap, seperti anomer glukosa yang putaran optiknya berubah perlahan setelah dilarutkan.

## Diastereomer

```visual
{"id": "dia", "jenis": "banding", "judul": "Enantiomer dan diastereomer", "baris": ["Cermin", "Sifat fisik"], "panel": [{"judul": "Enantiomer", "nilai": ["ya, tak bertumpuk", "sama kecuali arah putar"], "nada": "warn"}, {"judul": "Diastereomer", "nilai": ["tidak", "berbeda"], "nada": "bad"}]}
```

```visual
{"id": "kalk_iso", "jenis": "kalkulator", "judul": "Jumlah stereoisomer maksimum", "input": [{"k": "n", "l": "Pusat kiral", "v": 2, "u": ""}], "langkah": [], "hasil": {"l": "Maksimum", "f": "pow(2,n)", "u": "", "catatan": "Berkurang bila ada bentuk meso."}, "contoh": [{"nama": "3 pusat", "nilai": {"n": 3}}]}
```

Molekul dengan dua pusat kiral atau lebih dapat memiliki banyak stereoisomer. Yang merupakan bayangan cermin disebut enantiomer, sisanya disebut **diastereomer**. Karena sifat fisik diastereomer berbeda, mereka dapat dipisahkan dengan cara biasa seperti kristalisasi atau kromatografi.

```visual
{"id": "meso", "jenis": "alur", "judul": "Senyawa meso", "langkah": [{"t": "Ada pusat kiral", "d": "", "nada": "info"}, {"t": "Ada bidang simetri dalam", "d": "", "nada": "warn"}, {"t": "Bayangan cermin bertumpuk", "d": "", "nada": "bad"}, {"t": "Keseluruhan akiral", "d": "tak memutar", "nada": "good"}]}
```

**Epimer** adalah diastereomer yang berbeda hanya pada satu pusat kiral, misalnya glukosa dan galaktosa.

Dua pusat kiral paling banyak menghasilkan empat stereoisomer yang membentuk dua pasang enantiomer. Antara anggota pasangan berbeda, hubungannya diastereomer. Efedrin dan pseudoefedrin adalah contoh nyata diastereomer dengan sifat dan penggunaan yang tidak persis sama.

Pada gula, perbedaan satu pusat saja sudah membuat enzim memperlakukannya lain: glukosa, galaktosa, dan manosa adalah epimer satu sama lain dan masing-masing punya jalur penanganannya sendiri di tubuh.

Memisahkan diastereomer relatif mudah, sehingga kimiawan sering memanfaatkannya: enantiomer yang sulit dipisahkan diubah sementara menjadi pasangan diastereomer, dipisahkan, lalu dikembalikan. Gagasan sederhana ini menjadi dasar banyak proses pemurnian di industri.

Senyawa meso asam tartrat menjadi contoh yang sering dipakai. Molekulnya punya dua pusat kiral dengan gugus yang sama di kedua ujung, sehingga satu bagian merupakan cermin bagian lain di dalam molekul itu sendiri. Akibatnya total stereoisomernya hanya tiga, bukan empat.

Bentuk ruang juga menentukan rasa dan bau. Satu enantiomer karvon berbau seperti daun mint, sedangkan bayangan cerminnya berbau seperti biji jintan. Reseptor penciuman kita kiral, sama seperti reseptor obat.

## Stereokimia obat

```visual
{"id": "obat", "jenis": "skema", "judul": "Mengapa bentuk penting: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"dua bentuk\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Obat kiral</text></g><g data-tip=\"kantong kiral\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Reseptor</text></g><g data-tip=\"bisa berbeda\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Efek</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga tahap"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"dua bentuk\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Obat kiral</text></g><g data-tip=\"kantong kiral\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Reseptor</text></g><g data-tip=\"bisa berbeda\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Efek</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Dua enantiomer"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"dua bentuk\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Obat kiral</text></g><g data-tip=\"kantong kiral\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Reseptor</text></g><g data-tip=\"bisa berbeda\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Efek</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Pas seperti sarung tangan"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"dua bentuk\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Obat kiral</text></g><g data-tip=\"kantong kiral\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Reseptor</text></g><g data-tip=\"bisa berbeda\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Efek</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "bad", "butir": ["Beda kuat atau toksik"]}]}
```

Reseptor dan enzim bersifat kiral sehingga dua enantiomer obat dapat berbeda kekuatan, efek samping, penyerapan, dan metabolisme. Yang lebih aktif disebut **eutomer**, yang kurang aktif **distomer**.

```visual
{"id": "contoh", "jenis": "pasangan", "judul": "Contoh obat", "pasangan": [{"a": "Ibuprofen", "b": "bentuk S lebih aktif"}, {"a": "Talidomid", "b": "bentuk berubah di tubuh"}, {"a": "Levodopa", "b": "bentuk L yang dipakai"}, {"a": "Levosetirizin", "b": "satu enantiomer"}, {"a": "Dekstrometorfan", "b": "isomer pereda batuk"}]}
```

```visual
{"id": "pisah", "jenis": "alur", "judul": "Memisahkan enantiomer", "langkah": [{"t": "Campuran rasemat", "d": "", "nada": "info"}, {"t": "Tambah pasangan kiral", "d": "terbentuk diastereomer", "nada": "warn"}, {"t": "Pisahkan lewat beda sifat", "d": "", "nada": "good"}, {"t": "Lepaskan pasangan", "d": "", "nada": "info"}]}
```

> [!klinis] Bentuk yang berubah
> Sebagian obat dapat berubah dari satu enantiomer ke yang lain di dalam tubuh.

> [!warning] Nama mirip, isi berbeda
> Awalan levo atau es pada nama obat menandai satu bentuk; dosisnya tidak boleh disamakan begitu saja.

Regulator menuntut data tiap enantiomer: aktivitas, keamanan, dan kemungkinan saling berubah. Mengalihkan dari campuran ke satu bentuk kadang memberi manfaat berupa dosis lebih kecil, efek samping berkurang, atau variasi antarorang lebih sedikit, tetapi manfaat itu harus dibuktikan, bukan diasumsikan.

Dalam produksi, enantiomer tunggal dapat diperoleh lewat pemisahan, sintesis dari bahan alam yang sudah berbentuk satu tangan, atau katalis kiral. Kemurniannya lalu dipantau dengan kromatografi berfase diam kiral.

Dalam tubuh, hati dapat memetabolisme kedua enantiomer dengan kecepatan berbeda, sehingga perbandingan keduanya di darah tidak lagi lima puluh banding lima puluh walaupun tablet yang ditelan rasemat. Pada orang dengan variasi enzim atau gangguan hati, pergeseran itu bisa lebih besar dan memengaruhi efek samping.

Pengikatan pada protein plasma dan pembuangan ginjal juga dapat membedakan keduanya. Itulah sebabnya kadar total yang diukur laboratorium kadang tidak sejalan dengan efek yang tampak bila tidak membedakan bentuknya.

Contoh lain adalah omeprazol dan bentuk tunggalnya, serta salbutamol dan levosalbutamol. Pada sebagian pasangan, keuntungan klinisnya jelas, pada sebagian lain perbedaannya tipis. Membaca hasil uji banding dengan kritis, bukan hanya iklan, adalah bagian dari tanggung jawab tenaga kesehatan.

Stereokimia juga relevan bagi penilaian keamanan jangka panjang. Sebuah distomer yang tidak menyumbang efek masih harus dimetabolisme dan dibuang, sehingga tetap dapat menambah beban atau berinteraksi dengan obat lain.

Jadi jawaban bagi dokter itu memuat tiga hal: apa isi sediaan lama, apa yang dihilangkan pada sediaan baru, dan apa kata penelitian tentang dosis serta manfaatnya. Menjawab hanya dengan aritmetika setengah dapat menyesatkan.

Ringkasnya, stereokimia mengajarkan kehati-hatian terhadap anggapan bahwa rumus yang sama berarti obat yang sama. Dua molekul kembar di atas kertas dapat menjadi dua hal berbeda begitu bertemu dengan tubuh yang juga bertangan.

## Penerapan: kembali ke obat antialergi

Obat lama adalah campuran dua enantiomer, dan sebagian besar efeknya berasal dari salah satunya. Bentuk tunggal mengurangi molekul yang tidak perlu, tetapi dosis baru ditentukan dari penelitian, bukan hanya membagi dua.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: obat rasemat", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Dokter bertanya apakah mengganti obat rasemat ke satu enantiomer selalu setengah dosis lebih baik. Jawaban?", "opsi": [{"t": "Tidak selalu; lihat data klinis dan konversi di tubuh", "ke": "b"}, {"t": "Selalu setengah dosis", "ke": "x1"}, {"t": "Sama persis, tak ada beda", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Perbedaan kinetik bisa mengubah hitungan.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Enantiomer bisa berbeda efek.", "nada": "bad"}, "b": {"tanya": "Apa yang diperiksa?", "opsi": [{"t": "Aktivitas, keamanan, inversi, dosis uji klinis", "ke": "c"}, {"t": "Warna tablet", "ke": "x3"}]}, "x3": {"hasil": "Keliru", "alasan": "Warna tak menentukan.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Keputusan berdasarkan bukti.", "nada": "good"}}}
```

Apoteker kemudian menjelaskan bahwa angka miligram pada kemasan bentuk baru tidak boleh dibandingkan begitu saja dengan yang lama.

Bila pasien sudah stabil dan tanpa keluhan pada sediaan lama, penggantian ke bentuk tunggal perlu alasan yang jelas, mengingat biaya sering lebih tinggi sementara tambahan manfaatnya bisa kecil. Keputusan dibicarakan bersama pasien.

Penjelasan ini membuat dokter dapat menjawab pasien dengan jujur bahwa obat baru bukan otomatis lebih baik, melainkan pilihan dengan bukti tertentu untuk keadaan tertentu.

Pertanyaan dokter tadi justru baik, karena membuka percakapan tentang bukti sebelum resep diubah, bukan sesudah keluhan muncul.

## Sudut Dokter

Dokter tidak menganggap dua bentuk obat identik, dan memeriksa bukti bahwa bentuk tunggal memberi keuntungan nyata bagi pasien sebelum menggantinya.

Ia juga mencatat penggantian sediaan di rekam obat agar petugas lain tidak keliru menyamakan kekuatannya.

## Sudut Apoteker

Apoteker memeriksa nama dan kekuatan dengan teliti, menjelaskan perbedaan sediaan, serta memahami uji kemurnian enantiomer dalam pengendalian mutu.

## Pola kasus high-yield {highyield}

- Empat gugus beda pada karbon: pusat kiral.
- Rasemat tidak memutar cahaya.
- R dan S bukan arah putar.
- n pusat kiral: paling banyak 2 pangkat n.
- Meso punya pusat kiral tetapi akiral.
- Eutomer lebih aktif.

## Flashcard {kartu}

- [isomer] Apa arti senyawa isomer itu? :: Rumus sama susunan
- [isomer] Apa isomer beda urutan sambungan? :: Isomer struktur (konstitusi)
- [isomer] Apa isomer sambungan sama ruang? :: Stereoisomer (ruang beda)
- [isomer] Apa bentuk karena putaran ikatan? :: Konformasi (rotasi tunggal)
- [isomer] Apa perubahan butuh putus ikatan? :: Konfigurasi (bukan rotasi)
- [isomer] Apa contoh isomer gugus fungsi? :: Etanol dimetil eter
- [isomer] Apa isomer gugus utama sesisi? :: Bentuk Z (cis)
- [isomer] Apa isomer gugus utama berseberangan? :: Bentuk E (trans)
- [kiralitas] Apa sifat benda tak bertumpuk? :: Kiral (seperti tangan)
- [kiralitas] Apa karbon empat gugus berbeda? :: Pusat kiral (stereogenik)
- [kiralitas] Apa pasangan bayangan cermin itu? :: Enantiomer (dua bentuk)
- [kiralitas] Apa campuran enantiomer sama banyak? :: Rasemat (50:50)
- [kiralitas] Apa sifat rasemat terhadap cahaya? :: Tidak memutar (nol)
- [kiralitas] Apa tanda memutar ke kanan? :: Positif (dekstro)
- [kiralitas] Apa ukuran kemurnian optik campuran? :: Kelebihan enantiomer (ee)
- [kiralitas] Apa sifat molekul bersimetri bidang? :: Akiral (biasanya)
- [konfigurasi R dan S] Apa dasar utama urutan prioritas? :: Nomor atom lebih tinggi
- [konfigurasi R dan S] Apa arah gugus prioritas terendah? :: Menjauhi pengamat (belakang)
- [konfigurasi R dan S] Apa nama arah searah jarum? :: Konfigurasi R (rectus)
- [konfigurasi R dan S] Apa nama arah berlawanan jarum? :: Konfigurasi S (sinister)
- [konfigurasi R dan S] Apa aturan penamaan R S? :: Cahn Ingold Prelog
- [konfigurasi R dan S] Apa cara hitung ikatan rangkap? :: Atom dihitung dua
- [konfigurasi R dan S] Apa bentuk asam amino protein? :: Bentuk L (manusia)
- [konfigurasi R dan S] Apa bentuk gula utama tubuh? :: Bentuk D (glukosa)
- [diastereomer] Apa stereoisomer bukan bayangan cermin? :: Diastereomer (beda sifat)
- [diastereomer] Apa rumus stereoisomer paling banyak? :: Dua pangkat n
- [diastereomer] Apa senyawa berpusat kiral akiral? :: Senyawa meso (simetri)
- [diastereomer] Apa beda satu pusat kiral? :: Epimer (satu posisi)
- [diastereomer] Apa contoh epimer glukosa ini? :: Galaktosa (posisi empat)
- [diastereomer] Apa sifat fisik diastereomer itu? :: Berbeda (bisa dipisah)
- [diastereomer] Apa cara pisah diastereomer lazim? :: Kristalisasi kromatografi (biasa)
- [diastereomer] Apa sifat fisik enantiomer itu? :: Sama kecuali putaran
- [stereokimia obat] Apa enantiomer yang lebih aktif? :: Eutomer (kuat)
- [stereokimia obat] Apa enantiomer yang kurang aktif? :: Distomer (lemah)
- [stereokimia obat] Apa bentuk aktif ibuprofen utama? :: Bentuk S (aktif)
- [stereokimia obat] Apa obat tragis bentuk berubah? :: Talidomid (inversi)
- [stereokimia obat] Apa bentuk dopa yang dipakai? :: Levodopa (bentuk L)
- [stereokimia obat] Apa cara pisah rasemat kimia? :: Bentuk garam diastereomer
- [stereokimia obat] Apa arti awalan levo obat? :: Satu enantiomer (kiri)
- [stereokimia obat] Apa sebab reseptor pilih bentuk? :: Reseptor juga kiral
