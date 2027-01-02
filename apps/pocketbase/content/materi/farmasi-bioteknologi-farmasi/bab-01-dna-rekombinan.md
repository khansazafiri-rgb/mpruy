<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan aliran informasi dari DNA ke protein.
- Membedakan enzim yang dipakai dalam rekayasa DNA.
- Memilih vektor dan cara memasukkan DNA ke inang.
- Menjelaskan siklus dan komponen PCR.
- Memilih sistem ekspresi sesuai kebutuhan protein.

## Kasus pembuka

Sebuah tim ingin memproduksi hormon peptida manusia dalam jumlah besar. Sumber dari organ hewan terbatas dan berbeda sedikit susunannya. Mereka mempertimbangkan menyisipkan gen manusia ke dalam bakteri. Pertanyaannya: bagaimana gen dipotong dan disambung, bagaimana memastikan bakteri benar menerimanya, dan apakah bakteri mampu menghasilkan protein yang bentuknya tepat.

Pertanyaan yang terdengar sederhana itu merangkum seluruh teknologi DNA rekombinan. Menjawabnya membutuhkan pemahaman tentang gen, alat molekuler, sel inang, dan cara memeriksa hasil.

Ada tiga pertanyaan penuntun yang akan dipakai sepanjang bab. Pertama, informasi apa yang hendak dipindahkan dan dalam bentuk apa. Kedua, alat dan pembawa apa yang dipakai agar informasi itu sampai ke dalam sel dengan utuh. Ketiga, bagaimana membuktikan bahwa yang dihasilkan memang yang diinginkan. Setiap teknik yang dibahas menjawab salah satu dari ketiganya, sehingga urutannya mengikuti alur kerja nyata di laboratorium.

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Isi bab", "akar": {"t": "DNA rekombinan", "d": "dari gen ke protein", "anak": [{"t": "DNA", "d": "dasar", "anak": [{"t": "Transkripsi"}, {"t": "Translasi"}]}, {"t": "Alat", "d": "potong", "anak": [{"t": "Restriksi"}, {"t": "Ligase"}]}, {"t": "Masuk", "d": "sel", "anak": [{"t": "Transformasi"}, {"t": "Seleksi"}]}, {"t": "Salin", "d": "PCR", "anak": [{"t": "Siklus"}, {"t": "Primer"}]}, {"t": "Buat", "d": "protein", "anak": [{"t": "Bakteri"}, {"t": "Mamalia"}]}]}}
```

**DNA rekombinan** adalah DNA yang disusun dengan menggabungkan potongan dari sumber berbeda, lalu diperbanyak atau diekspresikan dalam sel inang. Teknologi ini melahirkan banyak obat biologis, mulai dari insulin sampai faktor pembekuan dan sebagian vaksin.

Bagi apoteker, mengenal dasarnya penting karena produk biologis berbeda dari obat kimia kecil. Molekulnya besar, dibuat oleh sel hidup, peka terhadap panas dan guncangan, serta setiap perubahan proses dapat memengaruhi mutu. Karena itu kalimat yang sering terdengar di industri adalah bahwa proses menentukan produk.

Produk rekombinan juga mengubah cara berpikir tentang pasokan obat. Hormon yang dahulu diambil dari organ hewan kini dibuat dalam tangki dengan susunan sama persis dengan milik manusia, pasokannya tidak bergantung pada ketersediaan hewan, dan risiko cemaran dari jaringan berkurang. Sebagai gantinya muncul tuntutan baru: mengendalikan sel yang hidup, membersihkan produk dari sisa sel dan DNA inang, serta memastikan lipatan protein benar.

Sebelum masuk ke alat, ada baiknya membayangkan skala pekerjaan ini. Genom manusia terdiri atas miliaran pasangan basa, sedangkan gen yang dicari mungkin hanya beberapa ribu di antaranya. Mencari, memotong, dan memindahkan potongan sekecil itu dengan tepat adalah inti dari seluruh teknik, dan setiap alat yang dibahas berikutnya dibuat untuk menyelesaikan satu bagian dari tantangan tersebut.

## DNA dan ekspresi gen

```visual
{"id": "dogma", "jenis": "alur", "judul": "Aliran informasi genetik", "langkah": [{"t": "DNA", "d": "gen tersimpan", "nada": "info"}, {"t": "mRNA", "d": "transkripsi", "nada": "warn"}, {"t": "Protein", "d": "translasi di ribosom", "nada": "good"}]}
```

DNA menyimpan informasi dalam urutan empat basa. Sel menyalinnya menjadi mRNA pada proses transkripsi, lalu ribosom menerjemahkan urutan mRNA menjadi rantai asam amino pada translasi. Tiga basa berurutan disebut kodon dan mengkode satu asam amino.

```visual
{"id": "untai", "jenis": "skema", "judul": "DNA dan RNA", "panel": [{"judul": "DNA", "svg": "<svg viewBox=\"0 0 360 137\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"gula deoksiribosa\"><rect x=\"40\" y=\"15\" width=\"280\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"34.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">gula deoksiribosa</text></g><g data-tip=\"basa A T G C\"><rect x=\"40\" y=\"49\" width=\"280\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"68.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">basa A T G C</text></g><g data-tip=\"dua untai komplementer\"><rect x=\"40\" y=\"83\" width=\"280\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"102.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">dua untai komplementer</text></g><text x=\"180\" y=\"127.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">penyimpan informasi</text></svg>", "tab": "DNA", "nada": "good", "butir": ["Stabil"]}, {"judul": "RNA", "svg": "<svg viewBox=\"0 0 360 137\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"gula ribosa\"><rect x=\"40\" y=\"15\" width=\"280\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"34.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">gula ribosa</text></g><g data-tip=\"basa A U G C\"><rect x=\"40\" y=\"49\" width=\"280\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"68.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">basa A U G C</text></g><g data-tip=\"umumnya untai tunggal\"><rect x=\"40\" y=\"83\" width=\"280\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"102.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">umumnya untai tunggal</text></g><text x=\"180\" y=\"127.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pembawa dan pelaksana</text></svg>", "tab": "RNA", "nada": "warn", "butir": ["Mudah terurai"]}]}
```

```visual
{"id": "pasangbasa", "jenis": "banding", "judul": "Pasangan basa", "baris": ["Ikatan"], "panel": [{"judul": "A dengan T", "nilai": ["dua ikatan hidrogen"], "nada": "info"}, {"judul": "G dengan C", "nilai": ["tiga ikatan hidrogen"], "nada": "good"}, {"judul": "A dengan U", "nilai": ["pada RNA"], "nada": "warn"}, {"judul": "GC tinggi", "nilai": ["titik leleh naik"], "nada": "info"}]}
```

Basa berpasangan khas: adenin dengan timin, guanin dengan sitosin. Pada RNA timin digantikan urasil. Pasangan guanin-sitosin memiliki tiga ikatan hidrogen sehingga untai yang kaya keduanya lebih sukar dipisahkan.

Gen eukariot sering tersusun atas ekson yang mengkode dan intron yang disisipkan di antaranya. Intron dibuang pada proses penyambungan RNA. Bakteri tidak memiliki mesin ini, sehingga bila gen manusia hendak diekspresikan di bakteri, biasanya dipakai cDNA, yaitu salinan DNA dari mRNA matang yang sudah tanpa intron. cDNA dibuat memakai enzim transkriptase balik.

Ekspresi gen diatur oleh promotor, urutan yang menandai tempat transkripsi dimulai. Promotor yang bisa dinyalakan dan dimatikan sangat berguna: sel dibiarkan tumbuh dulu, baru diinduksi membuat protein. Dengan demikian beban produksi protein tidak menghambat pertumbuhan di awal.

Kode genetik bersifat degeneratif, artinya satu asam amino dapat dikode beberapa kodon. Tiap organisme memiliki kecenderungan memakai kodon tertentu. Gen manusia yang banyak memakai kodon jarang pada bakteri dapat diterjemahkan lambat, sehingga urutan sering dioptimalkan tanpa mengubah susunan asam amino.

Kesalahan kecil pada urutan DNA dapat berakibat besar. Penggantian satu basa dapat mengubah satu asam amino, membuat tanda berhenti terlalu dini, atau tidak berpengaruh sama sekali. Penyisipan atau penghapusan yang bukan kelipatan tiga menggeser kerangka baca sehingga semua asam amino sesudahnya berubah. Karena itulah gen sisipan diperiksa dengan teliti, termasuk apakah ia berada dalam kerangka baca yang benar terhadap penanda yang ditempelkan.

Informasi yang sama dapat dibaca dengan hasil berbeda pada jenis sel yang berbeda. Sel menambahkan gugus gula, fosfat, atau memotong sebagian rantai setelah translasi, dan modifikasi ini memengaruhi bentuk, kestabilan, dan lama protein bertahan di tubuh. Gen saja tidak cukup menentukan produk akhir; sel inang ikut menentukan.

## Enzim restriksi dan vektor

```visual
{"id": "restriksi", "jenis": "banding", "judul": "Enzim dan fungsinya", "baris": ["Kerja"], "panel": [{"judul": "Restriksi", "nilai": ["memotong urutan tertentu"], "nada": "bad"}, {"judul": "Ligase", "nilai": ["menyambung fragmen"], "nada": "good"}, {"judul": "Polimerase", "nilai": ["menyalin untai"], "nada": "info"}, {"judul": "Fosfatase", "nilai": ["cegah vektor menutup"], "nada": "warn"}]}
```

Enzim restriksi mengenali urutan pendek tertentu, sering berupa palindrom, lalu memotong DNA di sana. Ia awalnya pertahanan bakteri terhadap virus, dan kini menjadi gunting yang presisi di laboratorium.

```visual
{"id": "ujung", "jenis": "skema", "judul": "Ujung potongan", "panel": [{"judul": "Lengket", "svg": "<svg viewBox=\"0 0 360 103\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"untai menjorok\"><rect x=\"40\" y=\"15\" width=\"280\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"34.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">untai menjorok</text></g><g data-tip=\"mudah berpasangan\"><rect x=\"40\" y=\"49\" width=\"280\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"68.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">mudah berpasangan</text></g><text x=\"180\" y=\"93.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ligasi efisien</text></svg>", "tab": "Lengket", "nada": "good", "butir": ["Arah bisa diatur"]}, {"judul": "Tumpul", "svg": "<svg viewBox=\"0 0 360 103\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"rata kedua untai\"><rect x=\"40\" y=\"15\" width=\"280\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"34.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">rata kedua untai</text></g><g data-tip=\"ligasi lebih sulit\"><rect x=\"40\" y=\"49\" width=\"280\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"68.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ligasi lebih sulit</text></g><text x=\"180\" y=\"93.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tanpa overhang</text></svg>", "tab": "Tumpul", "nada": "warn", "butir": ["Arah acak"]}]}
```

Sebagian enzim menghasilkan ujung lengket, yaitu untai menjorok yang mudah berpasangan dengan potongan yang dipotong enzim sama. Sebagian lain menghasilkan ujung tumpul. Ligase menyambung ikatan tulang punggung DNA sehingga fragmen menyatu permanen.

Memotong gen dan vektor dengan dua enzim berbeda membuat sisipan hanya dapat masuk dengan satu arah, dan vektor sulit menutup sendiri. Fosfatase dapat menghilangkan gugus fosfat ujung vektor untuk mencegah penutupan kembali tanpa sisipan.

```visual
{"id": "vektor", "jenis": "banding", "judul": "Vektor", "baris": ["Kapasitas sisipan"], "panel": [{"judul": "Plasmid", "nilai": ["kecil, beberapa kb"], "nada": "good"}, {"judul": "Bakteriofag", "nilai": ["sedang"], "nada": "info"}, {"judul": "Kosmid", "nilai": ["lebih besar"], "nada": "warn"}, {"judul": "BAC", "nilai": ["sangat besar"], "nada": "bad"}]}
```

Vektor adalah pembawa DNA ke dalam sel. Plasmid, lingkaran DNA kecil pada bakteri, adalah yang paling umum. Vektor lain dipakai bila sisipan lebih besar.

```visual
{"id": "bagian", "jenis": "banding", "judul": "Bagian plasmid ekspresi", "baris": ["Fungsi"], "panel": [{"judul": "Ori", "nilai": ["replikasi"], "nada": "info"}, {"judul": "Penanda seleksi", "nilai": ["resistensi antibiotik"], "nada": "warn"}, {"judul": "Promotor", "nilai": ["memulai transkripsi"], "nada": "good"}, {"judul": "MCS", "nilai": ["tempat sisip"], "nada": "info"}]}
```

Plasmid ekspresi yang baik memiliki asal replikasi, penanda seleksi, promotor, daerah tempat pemotongan untuk menyisipkan gen, dan terminator. Sering ditambahkan urutan penanda pada protein, misalnya deretan histidin, agar mudah dimurnikan, yang kemudian dapat dipotong bila diperlukan.

```visual
{"id": "klon", "jenis": "tahap", "judul": "Langkah kloning", "tahap": [{"label": "1", "judul": "Potong", "nada": "bad", "butir": ["gen dan vektor"]}, {"label": "2", "judul": "Sambung", "nada": "good", "butir": ["ligase"]}, {"label": "3", "judul": "Masukkan", "nada": "info", "butir": ["ke inang"]}, {"label": "4", "judul": "Pilih", "nada": "warn", "butir": ["seleksi dan uji"]}]}
```

Pemilihan vektor mengikuti ukuran sisipan dan tujuan. Untuk gen pendek yang hendak diekspresikan, plasmid sudah cukup dan paling mudah dimanipulasi. Untuk pustaka genom yang menuntut potongan panjang, diperlukan vektor berkapasitas besar. Vektor virus dipakai bila DNA harus masuk efisien ke sel hewan, termasuk pada terapi gen yang dibahas di bab lain.

Banyaknya salinan plasmid di dalam satu sel juga penting. Plasmid salinan tinggi menghasilkan lebih banyak DNA dan sering lebih banyak protein, tetapi membebani sel. Untuk protein beracun bagi inang, promotor yang sangat ketat dan salinan rendah membantu sel bertahan sampai induksi dilakukan.

Perancangan juga mencakup pemeriksaan bahwa enzim yang dipakai tidak memotong di dalam gen sisipan itu sendiri. Bila situs pemotongan ada di tengah gen, gen akan terbelah dan produk tidak utuh. Perangkat lunak pemeta restriksi membantu memilih pasangan enzim yang hanya memotong di ujung yang diinginkan.

## Transformasi dan seleksi

```visual
{"id": "masuk", "jenis": "banding", "judul": "Cara memasukkan DNA", "baris": ["Inang"], "panel": [{"judul": "Transformasi kimia", "nilai": ["bakteri, CaCl2 dan panas"], "nada": "good"}, {"judul": "Elektroporasi", "nilai": ["pulsa listrik"], "nada": "warn"}, {"judul": "Transfeksi", "nilai": ["sel hewan"], "nada": "info"}, {"judul": "Transduksi", "nilai": ["lewat virus"], "nada": "bad"}]}
```

Transformasi adalah masuknya DNA ke bakteri. Cara kimia memakai larutan kalsium dingin dan kejutan panas singkat untuk membuat membran lebih mudah ditembus. Elektroporasi memakai pulsa listrik yang membuat pori sementara. Pada sel hewan istilahnya transfeksi, dan bila perantaranya virus disebut transduksi.

Efisiensi proses ini rendah: hanya sebagian kecil sel menerima plasmid. Karena itu dipakai seleksi. Plasmid membawa gen resistensi antibiotik, dan sel ditumbuhkan pada media berisi antibiotik itu sehingga hanya sel pembawa plasmid yang hidup.

```visual
{"id": "seleksi", "jenis": "pohon", "judul": "Algoritma: skrining biru putih", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Koloni tumbuh pada antibiotik?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"tanya": "Koloni berwarna putih?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "c": {"hasil": "Tanpa plasmid", "alasan": "Tidak dipakai.", "nada": "bad"}, "d": {"hasil": "Kandidat berisipan", "alasan": "Konfirmasi urutan.", "nada": "good"}, "e": {"hasil": "Plasmid tanpa sisipan", "alasan": "lacZ utuh.", "nada": "warn"}}}
```

Seleksi belum memastikan plasmid berisi gen sasaran. Pada skrining biru putih, gen sisipan memutus gen lacZ sehingga koloni yang membawa sisipan tampak putih, sedangkan yang tanpa sisipan biru pada media dengan substrat khusus. Kandidat kemudian diperiksa dengan PCR koloni, pemotongan restriksi, dan yang paling pasti dengan pembacaan urutan DNA.

Perlu dibedakan antara mengklon dan mengekspresikan. Sel dapat menyimpan gen sisipan tanpa menghasilkan proteinnya bila promotor tidak cocok atau gen terbalik arah. Pemeriksaan protein dengan elektroforesis, antibodi, atau uji aktivitas memastikan hasil akhirnya.

Keseluruhan alur sering berulang. Bila tidak ada koloni, penyebabnya dapat berupa sel kompeten yang lemah, ligasi gagal, atau antibiotik yang salah. Bila semua koloni biru, vektor mungkin menutup kembali sendiri. Menyertakan kontrol positif dan negatif membuat sumber masalah dapat ditemukan tanpa menebak, misalnya kontrol tanpa DNA yang seharusnya tidak menumbuhkan apa pun pada media antibiotik.

Setelah klon terpilih, biakannya disimpan sebagai bank sel. Produksi berikutnya selalu dimulai dari bank yang sama agar sifat sel konsisten, dan bank diperiksa identitas, kemurnian, serta stabilitas plasmidnya.

Seleksi antibiotik hanya menahan sel tanpa plasmid selama antibiotik tersedia. Pada fermentasi besar antibiotik sering dihindari atau diminimalkan, sehingga kestabilan plasmid menjadi perhatian: sel yang kehilangan plasmid dapat tumbuh lebih cepat dan mengalahkan sel produsen. Pemantauan persentase sel yang masih membawa plasmid menjadi salah satu parameter proses.

## Reaksi berantai polimerase

```visual
{"id": "pcr", "jenis": "tahap", "judul": "Satu siklus PCR", "tahap": [{"label": "1", "judul": "Denaturasi", "nada": "bad", "butir": ["sekitar 95 C"]}, {"label": "2", "judul": "Penempelan", "nada": "warn", "butir": ["50-65 C"]}, {"label": "3", "judul": "Pemanjangan", "nada": "good", "butir": ["sekitar 72 C"]}]}
```

PCR memperbanyak potongan DNA tertentu di luar sel. Tiap siklus terdiri atas pemanasan untuk memisahkan untai, penurunan suhu agar primer menempel, dan pemanjangan oleh polimerase tahan panas.

```visual
{"id": "komp", "jenis": "banding", "judul": "Komponen PCR", "baris": ["Peran"], "panel": [{"judul": "Cetakan DNA", "nilai": ["sasaran"], "nada": "info"}, {"judul": "Primer", "nilai": ["batas sasaran"], "nada": "warn"}, {"judul": "Taq polimerase", "nilai": ["tahan panas"], "nada": "good"}, {"judul": "dNTP", "nilai": ["bahan bangun"], "nada": "info"}]}
```

Primer adalah untai pendek yang menandai awal dan akhir daerah yang disalin. Keduanya harus spesifik, tidak saling berpasangan, dan memiliki suhu leleh yang berdekatan. Suhu penempelan terlalu rendah membuat primer menempel di tempat keliru, sedangkan terlalu tinggi membuat hasil sedikit.

```visual
{"id": "salin", "jenis": "kalkulator", "judul": "Jumlah salinan PCR ideal", "input": [{"k": "n0", "l": "Salinan awal", "v": 10, "u": "molekul"}, {"k": "n", "l": "Jumlah siklus", "v": 10, "u": "siklus"}], "langkah": [], "hasil": {"l": "Salinan", "f": "n0*pow(2,n)", "u": "molekul", "catatan": "Efisiensi 100%."}, "contoh": [{"nama": "20 siklus", "nilai": {"n": 20}}]}
```

```visual
{"id": "tm", "jenis": "kalkulator", "judul": "Perkiraan Tm primer pendek", "input": [{"k": "at", "l": "Jumlah A+T", "v": 10, "u": "basa"}, {"k": "gc", "l": "Jumlah G+C", "v": 10, "u": "basa"}], "langkah": [], "hasil": {"l": "Tm", "f": "2*at+4*gc", "u": "C", "catatan": "Aturan Wallace, kasar."}, "contoh": [{"nama": "GC tinggi", "nilai": {"gc": 14, "at": 6}}]}
```

Secara ideal jumlah salinan berlipat dua tiap siklus, sehingga tiga puluh siklus dapat menghasilkan sekitar satu miliar salinan dari satu cetakan. Pada kenyataannya efisiensi menurun di akhir karena bahan habis dan hasil bersaing dengan primer. Kontaminasi sedikit saja dapat ikut diperbanyak, sehingga ruang persiapan dipisahkan, dipakai tip bersaring, dan selalu disertakan kontrol tanpa cetakan.

Varian PCR antara lain PCR dengan transkripsi balik untuk mendeteksi RNA, serta PCR kuantitatif yang memantau sinyal tiap siklus untuk menghitung jumlah awal. Hasil PCR biasa dilihat pada gel: DNA bermuatan negatif bergerak menuju kutub positif, dan fragmen kecil bergerak lebih jauh.

Dalam diagnostik, PCR dipakai untuk mendeteksi agen infeksi, mutasi penyakit, dan identifikasi organisme. Dalam produksi obat biologi, ia dipakai memeriksa sisa DNA inang, mendeteksi cemaran mikroplasma atau virus, serta memastikan identitas bank sel. Sensitivitas tinggi adalah kekuatannya sekaligus sumber kesalahan, sehingga penafsiran hasil selalu memperhatikan kontrol.

Jumlah siklus biasanya dibatasi sekitar dua puluh lima sampai tiga puluh lima. Menambah siklus tidak otomatis menambah hasil yang berguna, karena produk tidak spesifik ikut membesar dan enzim kehilangan aktivitas.

Primer yang baik umumnya berukuran sekitar delapan belas sampai dua puluh lima basa, dengan proporsi guanin-sitosin sedang, tidak membentuk jepit rambut, dan tidak saling melengkapi pada ujungnya. Primer yang saling menempel akan menghasilkan produk kecil yang disebut dimer primer, yang menghabiskan bahan tanpa memberi informasi apa pun tentang sasaran.

## Sistem ekspresi

```visual
{"id": "inang", "jenis": "banding", "judul": "Sistem ekspresi", "baris": ["Catatan"], "panel": [{"judul": "E. coli", "nilai": ["cepat, tanpa glikosilasi kompleks"], "nada": "good"}, {"judul": "Ragi", "nilai": ["glikosilasi berbeda"], "nada": "info"}, {"judul": "Sel serangga", "nilai": ["menengah"], "nada": "warn"}, {"judul": "Sel mamalia", "nilai": ["glikosilasi mirip manusia, mahal"], "nada": "good"}]}
```

Memilih sel inang berarti menimbang kecepatan, biaya, kemampuan melipat protein, dan jenis modifikasi setelah translasi. Bakteri tumbuh cepat dan murah, tetapi tidak membuat glikosilasi kompleks. Protein yang diproduksi berlebihan dapat menggumpal menjadi badan inklusi yang harus dilarutkan dan dilipat ulang.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Algoritma: memilih inang", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Protein perlu glikosilasi mirip manusia?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Sel mamalia, mis. CHO", "alasan": "Mahal dan lambat.", "nada": "good"}, "c": {"tanya": "Protein kecil dan sederhana?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "E. coli", "alasan": "Cepat, murah.", "nada": "good"}, "e": {"hasil": "Ragi", "alasan": "Sekresi dan lipatan.", "nada": "info"}}}
```

Ragi mampu menyekresikan protein dan melakukan glikosilasi, tetapi pola gulanya berbeda dari manusia sehingga dapat memengaruhi lama beredar atau kekebalan. Sel mamalia, misalnya sel ovarium hamster Cina atau CHO, membuat glikosilasi yang mirip manusia dan dipakai untuk banyak antibodi, dengan konsekuensi biaya tinggi dan pertumbuhan lambat serta risiko cemaran virus yang harus dikendalikan.

```visual
{"id": "insulin", "jenis": "alur", "judul": "Insulin rekombinan (ringkas)", "langkah": [{"t": "Gen insulin", "d": "dibuat sebagai cDNA", "nada": "info"}, {"t": "Vektor", "d": "sisip di promotor", "nada": "warn"}, {"t": "Fermentasi", "d": "sel inang", "nada": "good"}, {"t": "Murnikan", "d": "lipat dan potong", "nada": "good"}]}
```

Insulin rekombinan adalah contoh klasik. Salah satu cara lazim ialah memproduksi prekursornya lalu melipat dan memotongnya menjadi insulin aktif. Perubahan kecil pada urutan asam amino menghasilkan analog dengan kerja cepat atau panjang.

```visual
{"id": "aman", "jenis": "banding", "judul": "Keamanan hayati", "baris": ["Tujuan"], "panel": [{"judul": "Galur dilemahkan", "nilai": ["tak hidup di luar lab"], "nada": "good"}, {"judul": "Penahanan fisik", "nilai": ["cegah lepas"], "nada": "warn"}, {"judul": "Inaktivasi limbah", "nilai": ["bunuh organisme"], "nada": "bad"}, {"judul": "Kajian etik", "nilai": ["lindungi manusia"], "nada": "info"}]}
```

```visual
{"id": "pasang", "jenis": "pasangan", "judul": "Pasangkan", "pasangan": [{"a": "Restriksi", "b": "memotong DNA"}, {"a": "Ligase", "b": "menyambung"}, {"a": "Primer", "b": "membatasi sasaran"}, {"a": "Ori", "b": "replikasi plasmid"}, {"a": "CHO", "b": "glikoprotein kompleks"}]}
```

Kerja dengan organisme rekayasa diatur oleh prinsip keamanan hayati. Galur yang dipakai umumnya dilemahkan sehingga sulit bertahan di luar laboratorium, limbahnya diinaktivasi, dan kegiatan tertentu memerlukan persetujuan komite. Penggunaan penanda resistensi antibiotik dibatasi dan dipertimbangkan pula agar tidak menambah penyebaran resistensi.

> [!klinis] Kembali ke kasus
> Gen hormon dibuat sebagai cDNA, disisipkan ke plasmid ekspresi dengan dua enzim berbeda, dimasukkan ke bakteri, diseleksi dengan antibiotik, lalu urutannya dipastikan. Bila protein butuh lipatan atau gula khusus, inang lain dipertimbangkan.

> [!warning] Kontaminasi PCR
> Sedikit DNA asing cukup untuk memberi hasil positif palsu.

> [!tip] Urutan kerja
> Potong, sambung, masukkan, seleksi, lalu pastikan urutan.

Setelah protein dihasilkan, pekerjaan belum selesai. Pemurnian memisahkan produk dari ribuan protein inang, DNA, endotoksin bakteri, dan bahan media. Kromatografi afinitas, pertukaran ion, dan ukuran biasa dipakai berurutan. Penanda histidin mempermudah penangkapan pada kolom berisi ion logam. Kemurnian, identitas, dan aktivitas diuji sebelum produk diformulasikan.

Lipatan protein menentukan fungsi. Protein dengan urutan benar tetapi lipatan keliru dapat tidak aktif, menggumpal, atau memancing reaksi imun. Inilah salah satu alasan mengapa perbandingan produk biologi tidak cukup dengan memeriksa urutan asam amino saja.

Skala produksi membawa persoalan sendiri. Kondisi oksigen, suhu, pH, dan pemberian makanan di tangki harus dikendalikan agar sel tumbuh dan memproduksi secara konsisten, dan hal ini dibahas pada bab tentang kultur sel dan fermentasi. Perubahan skala dari labu ke tangki ribuan liter tidak selalu memberi hasil yang sebanding.

## Sudut Dokter

Dokter memakai produk biologi rekombinan seperti insulin dan faktor pembekuan, memahami bahwa analog memiliki profil kerja berbeda, serta melaporkan reaksi imun atau penurunan respons yang bisa timbul akibat antibodi terhadap obat.

Dokter juga menghadapi pertanyaan pasien tentang kata rekayasa genetik. Penjelasan yang sederhana membantu: sel hewan atau bakteri dibuat menghasilkan protein yang sama dengan milik tubuh, lalu proteinnya dimurnikan. Obatnya sendiri bukan organisme hidup dan tidak mengubah gen pemakainya.

## Sudut Apoteker

Apoteker menjaga rantai dingin, tidak mengocok produk protein dengan keras, memeriksa kekeruhan dan tanggal kedaluwarsa, serta memahami bahwa pergantian produk biologi memerlukan pertimbangan yang hati-hati.

Saat menerima produk biologi, apoteker memeriksa suhu pengiriman, keutuhan kemasan, serta penampilan larutan sesuai keterangan produk. Pencatatan nomor bets penting agar kejadian yang tidak diinginkan dapat ditelusuri, dan informasi pemakaian disampaikan dalam bahasa yang dipahami pasien.

Sebagai latihan, ambil satu obat rekombinan yang ada di apotek, cari sel inang yang dipakai membuatnya, lalu jelaskan mengapa inang itu masuk akal berdasarkan ukuran protein dan kebutuhan modifikasinya. Jawaban yang baik menghubungkan sifat molekul dengan pilihan teknologi, bukan sekadar menghafal nama. Kebiasaan bertanya mengapa membuat konsep ini lebih mudah diingat, sekaligus membantu menjelaskan kepada pasien mengapa sebagian obat harus disuntikkan dan disimpan dingin, tidak diminum seperti tablet biasa, karena protein akan dicerna di saluran cerna sebelum sempat bekerja sebagaimana mestinya di tempat tujuan dalam tubuh pasien. Penjelasan seperti ini sering cukup untuk membuat pasien memahami alasan cara pemakaiannya dan lebih patuh menjalaninya dari hari ke hari.

## Pola kasus high-yield {highyield}

- DNA ke mRNA ke protein.
- cDNA dipakai agar tanpa intron.
- Restriksi memotong, ligase menyambung.
- Antibiotik menyeleksi pembawa plasmid.
- PCR: denaturasi, penempelan, pemanjangan.
- Glikosilasi mirip manusia: sel mamalia.

## Flashcard {kartu}

- [DNA dan ekspresi gen] Apa proses DNA menjadi mRNA? :: Disebut transkripsi
- [DNA dan ekspresi gen] Apa proses mRNA menjadi protein? :: Disebut translasi
- [DNA dan ekspresi gen] Apa tiga basa penentu satu asam amino? :: Satu kodon
- [DNA dan ekspresi gen] Apa basa RNA pengganti timin? :: Basa urasil
- [DNA dan ekspresi gen] Apa salinan DNA dari mRNA matang? :: Disebut cDNA
- [DNA dan ekspresi gen] Apa bagian gen yang dibuang saat penyambungan? :: Bagian intron
- [DNA dan ekspresi gen] Apa urutan penanda awal transkripsi gen? :: Urutan promotor
- [DNA dan ekspresi gen] Apa enzim pembuat cDNA dari RNA? :: Transkriptase balik
- [enzim restriksi dan vektor] Apa enzim pemotong urutan DNA khas? :: Enzim restriksi
- [enzim restriksi dan vektor] Apa enzim penyambung fragmen DNA? :: DNA ligase
- [enzim restriksi dan vektor] Apa ujung potongan yang menjorok? :: Ujung lengket
- [enzim restriksi dan vektor] Apa pembawa DNA bulat pada bakteri? :: Disebut plasmid
- [enzim restriksi dan vektor] Apa bagian plasmid untuk replikasi? :: Asal replikasi
- [enzim restriksi dan vektor] Apa fungsi fosfatase pada vektor? :: Cegah menutup
- [enzim restriksi dan vektor] Apa vektor untuk sisipan sangat besar? :: Kromosom buatan
- [enzim restriksi dan vektor] Apa daerah sisip banyak situs potong? :: Situs kloning
- [transformasi dan seleksi] Apa masuknya DNA ke dalam bakteri? :: Disebut transformasi
- [transformasi dan seleksi] Apa cara memasukkan DNA dengan listrik? :: Metode elektroporasi
- [transformasi dan seleksi] Apa istilah pemasukan DNA sel hewan? :: Disebut transfeksi
- [transformasi dan seleksi] Apa penanda seleksi paling umum plasmid? :: Resistensi antibiotik
- [transformasi dan seleksi] Apa gen yang terputus pada skrining biru? :: Gen lacZ
- [transformasi dan seleksi] Apa warna koloni yang membawa sisipan? :: Warna putih
- [transformasi dan seleksi] Apa cara paling pasti memastikan sisipan? :: Pembacaan urutan
- [transformasi dan seleksi] Apa pemeriksaan bahwa protein benar terbentuk? :: Uji ekspresi
- [reaksi berantai polimerase] Apa tahap pemisahan untai DNA? :: Tahap denaturasi
- [reaksi berantai polimerase] Apa enzim tahan panas pada PCR? :: Taq polimerase
- [reaksi berantai polimerase] Apa untai pendek penanda sasaran PCR? :: Disebut primer
- [reaksi berantai polimerase] Apa suhu pemanjangan PCR yang lazim? :: Sekitar 72
- [reaksi berantai polimerase] Apa kontrol untuk mendeteksi kontaminasi PCR? :: Tanpa cetakan
- [reaksi berantai polimerase] Apa PCR untuk mendeteksi RNA? :: Metode RT-PCR
- [reaksi berantai polimerase] Apa PCR yang mengukur jumlah awal? :: PCR kuantitatif
- [reaksi berantai polimerase] Apa muatan DNA saat elektroforesis? :: Muatan negatif
- [sistem ekspresi] Apa inang bakteri yang paling umum? :: Escherichia coli
- [sistem ekspresi] Apa gumpalan protein salah lipat bakteri? :: Badan inklusi
- [sistem ekspresi] Apa inang mamalia yang banyak dipakai? :: Sel CHO
- [sistem ekspresi] Apa modifikasi gula pada protein? :: Disebut glikosilasi
- [sistem ekspresi] Apa kelemahan glikosilasi ragi bagi manusia? :: Pola berbeda
- [sistem ekspresi] Apa hormon rekombinan klasik untuk diabetes? :: Insulin manusia
- [sistem ekspresi] Apa cara menyalakan ekspresi saat diperlukan? :: Induksi promotor
- [sistem ekspresi] Apa risiko khusus produksi sel mamalia? :: Cemaran virus
