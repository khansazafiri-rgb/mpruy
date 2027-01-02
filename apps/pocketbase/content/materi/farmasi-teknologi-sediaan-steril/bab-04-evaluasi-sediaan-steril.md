<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan metode uji sterilitas dan keterbatasannya.
- Membedakan uji endotoksin dan uji pirogen.
- Memahami pengujian bahan partikulat.
- Menilai kebocoran dan kejernihan wadah.
- Menjelaskan pelulusan bets sediaan steril.

## Kasus pembuka

Suatu bets injeksi diluluskan karena uji sterilitasnya negatif, padahal pencatat suhu autoklaf menunjukkan siklus sempat turun. Di tempat lain, satu tabung media keruh sementara kontrol negatif juga keruh. Apa yang dapat dipercaya dan apa yang harus diselidiki?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Isi bab", "akar": {"t": "Evaluasi steril", "d": "aman sebelum lulus", "anak": [{"t": "Mikroba", "d": "hidup", "anak": [{"t": "Sterilitas"}]}, {"t": "Pirogen", "d": "demam", "anak": [{"t": "LAL"}, {"t": "Kelinci"}]}, {"t": "Fisik", "d": "wujud", "anak": [{"t": "Partikel"}, {"t": "Kebocoran"}]}, {"t": "Putusan", "d": "lulus", "anak": [{"t": "Telaah bets"}]}]}}
```

Sediaan steril masuk langsung ke jaringan atau darah, sehingga mutu tidak boleh hanya diandaikan. Namun pengujian akhir punya keterbatasan: banyak uji merusak sampel dan hanya memeriksa sebagian kecil wadah. Karena itu jaminan mutu dibangun sejak proses, sedangkan pengujian akhir berperan sebagai pemeriksaan bukti.

Evaluasi sediaan steril menjawab empat pertanyaan: apakah ada mikroba hidup, apakah ada pirogen, apakah ada benda asing, dan apakah wadahnya utuh. Jawaban keempatnya tidak saling menggantikan. Sediaan bisa steril tetapi tetap mengandung endotoksin dari bakteri yang sudah mati. Bisa bebas endotoksin tetapi berisi serat kaca. Bisa jernih tetapi segelnya retak.

Setiap uji juga memiliki arti statistik. Uji yang merusak hanya dilakukan pada sampel, sehingga hasilnya berlaku sebagai petunjuk mengenai bets, bukan jaminan untuk setiap wadah. Pemahaman ini menjelaskan mengapa industri menempatkan begitu banyak upaya pada pengendalian proses, lingkungan, dan personel.

Ada dua kesalahan cara berpikir yang perlu dihindari sejak awal. Pertama, menganggap lulus uji akhir berarti aman sepenuhnya. Kedua, menganggap uji akhir tidak berguna karena sampelnya kecil. Yang benar ada di tengah: uji akhir adalah salah satu lapis bukti, dipakai bersama validasi proses, pemantauan lingkungan, pelatihan personel, dan telaah catatan. Bila salah satu lapis memberi tanda bahaya, lapis lain tidak boleh dipakai untuk menutupinya.

Urutan waktu juga penting. Uji endotoksin selesai dalam hitungan jam, uji partikel dan kebocoran dapat dikerjakan pada hari yang sama, sedangkan uji sterilitas membutuhkan dua minggu. Karena itu bets biasanya menunggu di karantina sampai semua hasil tersedia, dan perencanaan produksi harus memperhitungkan masa tunggu ini. Untuk sediaan berumur sangat pendek, seperti radiofarmaka, hasil uji sterilitas datang setelah produk dipakai, sehingga penjaminan bertumpu pada proses.

## Uji sterilitas

**Uji sterilitas** mencari mikroorganisme hidup dalam sampel. Cara filtrasi membran menyaring cairan, membilas untuk membuang zat antimikroba, lalu membran diinkubasi dalam media. Inokulasi langsung memasukkan sediaan ke media dan dipakai bila tidak dapat disaring.

```visual
{"id": "uji_steril", "jenis": "banding", "judul": "Dua metode uji sterilitas", "baris": ["Cocok untuk", "Catatan"], "panel": [{"judul": "Filtrasi membran", "nilai": ["cairan yang bisa disaring", "bilas membran"], "nada": "good"}, {"judul": "Inokulasi langsung", "nilai": ["tak bisa disaring", "perhatikan antimikroba"], "nada": "warn"}]}
```

Media **tioglikolat cair** (FTM) mendukung bakteri aerob dan anaerob, sedangkan **kasein kedelai** (SCD) mendukung aerob dan jamur. Inkubasi umumnya empat belas hari, kemudian dibaca kekeruhan.

```visual
{"id": "media", "jenis": "skema", "judul": "Media uji sterilitas", "panel": [{"judul": "Negatif", "svg": "<svg viewBox=\"0 0 360 182\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Tabung media cair.\"><rect x=\"100\" y=\"30\" width=\"60\" height=\"120\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"130\" y=\"170.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">FTM</text><g data-tip=\"Tabung media cair.\"><rect x=\"200\" y=\"30\" width=\"60\" height=\"120\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"230\" y=\"170.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">SCD</text></svg>", "tab": "Tak tumbuh", "nada": "good", "butir": ["Jernih"]}, {"judul": "Positif", "svg": "<svg viewBox=\"0 0 360 182\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Tabung media cair.\"><rect x=\"100\" y=\"30\" width=\"60\" height=\"120\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"130\" y=\"170.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">FTM</text><g data-tip=\"Tabung media cair.\"><rect x=\"200\" y=\"30\" width=\"60\" height=\"120\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"230\" y=\"170.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">SCD</text><g data-tip=\"Kekeruhan: tumbuh.\"><ellipse cx=\"230\" cy=\"90\" rx=\"30\" ry=\"30\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g></svg>", "tab": "Tumbuh", "nada": "bad", "butir": ["Keruh"]}]}
```

```visual
{"id": "alur_steril", "jenis": "alur", "judul": "Uji sterilitas", "langkah": [{"t": "Sampel", "d": "acak", "nada": "info"}, {"t": "Saring", "d": "membran", "nada": "info"}, {"t": "Media", "d": "FTM dan SCD", "nada": "warn"}, {"t": "Inkubasi", "d": "14 hari", "nada": "warn"}, {"t": "Baca", "d": "jernih/keruh", "nada": "good"}]}
```

Sebelum dipakai, metode harus lolos uji kesesuaian: mikroba uji yang ditambahkan dalam jumlah kecil harus dapat tumbuh di hadapan sediaan. Tanpa itu, hasil negatif dapat menipu karena zat antimikroba menghambat pertumbuhan.

```visual
{"id": "batas_steril", "jenis": "banding", "judul": "Keterbatasan uji sterilitas", "baris": ["Penjelasan"], "panel": [{"judul": "Sampel kecil", "nilai": ["tak mewakili seluruh bets"], "nada": "bad"}, {"judul": "Jenis mikroba", "nilai": ["tak semua tumbuh"], "nada": "warn"}, {"judul": "Lama", "nilai": ["hasil lambat"], "nada": "info"}]}
```

Peluang mendeteksi cemaran kecil sangat terbatas bila hanya puluhan wadah diperiksa dari ribuan.

```visual
{"id": "peluang", "jenis": "kalkulator", "judul": "Peluang lolos sampel", "input": [{"k": "p", "l": "Fraksi tercemar", "v": 0.01, "u": ""}, {"k": "n", "l": "Jumlah sampel", "v": 20, "u": ""}], "langkah": [], "hasil": {"l": "Peluang lolos", "f": "pow(1-p,n)", "u": "", "catatan": "Makin kecil sampel makin sulit mendeteksi."}, "contoh": [{"nama": "p 0,1", "nilai": {"p": 0.1}}]}
```

Ketika tabung keruh, langkah pertama adalah memastikan apakah uji itu sah. Kesalahan laboratorium yang terbukti memungkinkan pengulangan menurut aturan, tetapi mengulang sampai hasil negatif tanpa alasan adalah pelanggaran.

```visual
{"id": "hasil_steril", "jenis": "pohon", "judul": "Algoritma: tabung keruh", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Kontrol negatif juga keruh?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Selidiki kesalahan uji", "alasan": "Uji dapat tidak sah.", "nada": "warn"}, "c": {"tanya": "Ada bukti kesalahan laboratorium?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Uji dapat diulang menurut aturan", "alasan": "Dokumentasikan.", "nada": "warn"}, "e": {"hasil": "Bets gagal", "alasan": "Tahan dan investigasi.", "nada": "bad"}}}
```

Pemilihan sampel menentukan nilai uji. Sampel diambil mewakili bets, termasuk awal, tengah, dan akhir pengisian, serta lokasi yang berisiko dalam alat sterilisasi. Pada pengisian aseptik, sampel dari saat terjadi gangguan atau intervensi layak diikutkan. Jumlah wadah dan volume yang diuji ditentukan oleh farmakope sesuai ukuran bets dan jenis sediaan.

Lingkungan uji harus sangat terkendali agar kekeruhan tidak berasal dari laboratorium. Isolator atau kabinet aseptik dipakai, personel terlatih, dan kontrol negatif disertakan pada tiap pengerjaan. Pemantauan lingkungan selama uji memberi bahan untuk menafsirkan hasil positif.

Kesesuaian metode menjadi penting terutama pada sediaan yang mengandung antibiotik atau pengawet. Zat itu dapat menghambat mikroba di media sehingga tabung tetap jernih walau sediaan tercemar. Pembilasan membran, penambahan zat penetral, atau pengenceran dipakai untuk menghilangkan hambatan, lalu dibuktikan bahwa mikroba uji dalam jumlah kecil masih dapat tumbuh.

Mikroba uji dipilih mewakili bakteri gram positif, gram negatif, anaerob, ragi, dan kapang. Inokulum yang kecil membuat uji bermakna; inokulum besar akan tumbuh meskipun ada sedikit hambatan sehingga menyamarkan masalah. Uji kesesuaian diulang bila formula atau metode berubah.

Pembacaan hasil dilakukan dengan mengamati kekeruhan selama dan pada akhir inkubasi. Bila sediaan sendiri membuat media keruh, misalnya suspensi atau emulsi, sebagian isi dipindahkan ke media baru dan diamati lagi sehingga pertumbuhan dapat dibedakan dari keruh bawaan.

Investigasi hasil sterilitas positif menelusuri banyak hal sekaligus: identifikasi mikroorganisme yang tumbuh, perbandingan dengan isolat dari lingkungan dan personel, catatan intervensi selama pengisian, integritas filter, rekaman sterilisasi, serta kondisi laboratorium uji. Bila spesies yang sama ditemukan di ruang pengisian, dugaan cemaran produk menguat. Identifikasi sampai tingkat spesies memberi petunjuk jalur masuk, misalnya flora kulit mengarah pada personel, sedangkan kuman air mengarah pada sistem air atau pencucian.

## Uji endotoksin dan pirogen

**Uji endotoksin bakteri** memakai lisat amebosit limulus (LAL). Metode gel memberikan hasil ambang, sedangkan turbidimetri dan kromogenik kuantitatif. **Uji pirogen kelinci** mengukur kenaikan suhu dan menangkap pirogen bukan endotoksin, tetapi kini sering diganti cara lain.

```visual
{"id": "uji_demam", "jenis": "banding", "judul": "Uji pirogen dan endotoksin", "baris": ["Sampel", "Sifat"], "panel": [{"judul": "LAL gel", "nilai": ["endotoksin", "semi kuantitatif"], "nada": "good"}, {"judul": "Turbidimetri", "nilai": ["endotoksin", "kuantitatif"], "nada": "good"}, {"judul": "Kromogenik", "nilai": ["endotoksin", "kuantitatif"], "nada": "info"}, {"judul": "Kelinci", "nilai": ["pirogen luas", "hewan"], "nada": "warn"}]}
```

Sampel yang mengganggu reaksi diencerkan, tetapi tidak boleh melebihi **pengenceran maksimum yang sah**.

```visual
{"id": "mvd", "jenis": "kalkulator", "judul": "Pengenceran maksimum", "input": [{"k": "b", "l": "Batas endotoksin", "v": 0.5, "u": "EU/mL"}, {"k": "l", "l": "Kepekaan lisat", "v": 0.03125, "u": "EU/mL"}], "langkah": [], "hasil": {"l": "MVD", "f": "b/l", "u": "kali", "catatan": "Pengenceran terbesar yang masih sah."}, "contoh": [{"nama": "batas 2", "nilai": {"b": 2}}]}
```

```visual
{"id": "gel", "jenis": "kalkulator", "judul": "Kadar endotoksin metode gel", "input": [{"k": "t", "l": "Pengenceran titik akhir", "v": 16, "u": "kali"}, {"k": "l", "l": "Kepekaan", "v": 0.03125, "u": "EU/mL"}], "langkah": [], "hasil": {"l": "Kadar", "f": "t*l", "u": "EU/mL", "catatan": "Kalikan titik akhir dengan kepekaan."}, "contoh": [{"nama": "8x", "nilai": {"t": 8}}]}
```

Uji endotoksin dengan gel memakai pengenceran berderet. Tabung diinkubasi lalu dibalik pelan; gel yang bertahan menandakan hasil positif pada pengenceran itu. Titik akhir adalah pengenceran tertinggi yang masih positif, dan kadar endotoksin dihitung dengan mengalikan titik akhir dengan kepekaan lisat. Kontrol positif, kontrol negatif, dan kontrol gangguan menyertai uji.

Kadar ditetapkan dalam satuan per mililiter atau per miligram, lalu dibandingkan dengan batas produk. Perlu diingat bahwa endotoksin melekat pada permukaan dan dapat tidak terlepas merata, sehingga kontrol pemulihan penting pada alat kesehatan dan wadah tertentu.

Perbedaan endotoksin dan pirogen perlu jelas. Semua endotoksin bersifat pirogen, tetapi tidak semua pirogen endotoksin. Bahan kimia tertentu, partikel, dan produk mikroba lain dapat menaikkan suhu. Uji LAL hanya melihat endotoksin, sehingga untuk produk yang dicurigai mengandung pirogen lain diperlukan uji aktivasi monosit atau uji hewan.

Batas endotoksin diturunkan dari ambang dan dosis maksimum, seperti dibahas pada bab parenteral. Dari batas itu dihitung pengenceran maksimum yang masih sah, sehingga analis mengetahui seberapa jauh sampel boleh diencerkan untuk mengatasi gangguan tanpa kehilangan kemampuan mendeteksi.

Alat dan bahan uji juga harus bebas endotoksin. Tabung dan pipet yang tidak didepirogenasi dapat memberi hasil positif palsu. Karena itu kontrol negatif memakai air uji yang diketahui bebas endotoksin, sedangkan kontrol positif memastikan lisat masih peka.

Sebagai contoh perhitungan, lisat dengan kepekaan 0,03125 EU per mililiter dan titik akhir pada pengenceran enam belas kali memberi kadar sekitar 0,5 EU per mililiter. Bila batas produk dua EU per mililiter, hasil ini memenuhi. Bila batasnya seperempat EU per mililiter, produk gagal. Angka selalu dibandingkan dengan satuan yang sama, sebab keliru antara per mililiter dan per miligram adalah sumber kesalahan yang sering.

## Bahan partikulat

Partikel tampak diperiksa secara visual pada setiap wadah, sedangkan partikel tak tampak dihitung dengan alat pada sampel. Sediaan volume besar mendapat perhatian lebih karena jumlah yang masuk tubuh banyak.

```visual
{"id": "partikel", "jenis": "banding", "judul": "Partikel", "baris": ["Cara", "Catatan"], "panel": [{"judul": "Tampak", "nilai": ["periksa visual", "latar hitam putih"], "nada": "good"}, {"judul": "Tak tampak", "nilai": ["hitung cahaya", "ukuran 10 dan 25 um"], "nada": "info"}, {"judul": "Mikroskopik", "nilai": ["saring lalu hitung", "untuk tertentu"], "nada": "warn"}]}
```

```visual
{"id": "partikel_hit", "jenis": "kalkulator", "judul": "Partikel per wadah", "input": [{"k": "c", "l": "Hitung per mL", "v": 20, "u": ""}, {"k": "v", "l": "Volume wadah", "v": 5, "u": "mL"}], "langkah": [], "hasil": {"l": "Per wadah", "f": "c*v", "u": "partikel", "catatan": "Bandingkan dengan batas."}, "contoh": [{"nama": "10 mL", "nilai": {"v": 10}}]}
```

```visual
{"id": "sumber_partikel", "jenis": "banding", "judul": "Sumber partikel", "baris": ["Contoh"], "panel": [{"judul": "Intrinsik", "nilai": ["dari bahan atau wadah"], "nada": "warn"}, {"judul": "Ekstrinsik", "nilai": ["serat, rambut, debu"], "nada": "bad"}, {"judul": "Melekat", "nilai": ["endapan sediaan"], "nada": "info"}]}
```

Partikel dalam suntikan dapat menyumbat kapiler, memicu peradangan, dan membentuk granuloma. Partikel dari karet tutup, serpihan kaca, serat pakaian, dan endapan zat aktif atau zat tambahan semuanya mungkin. Menyelidiki jenis partikel membantu menemukan sumbernya: serat menunjuk pada pakaian atau lingkungan, sedangkan kristal menunjuk pada formula atau penyimpanan.

Pembacaan alat penghitung partikel dipengaruhi gelembung udara dan tetesan minyak silikon, sehingga persiapan sampel harus hati-hati dan hasil yang aneh dikaji sebelum disimpulkan. Sediaan berwarna pekat atau keruh secara alami memerlukan cara lain.

Volume besar dan sediaan untuk anak kecil memiliki perhatian khusus karena jumlah partikel yang diterima tubuh relatif besar. Farmakope menetapkan batas per mililiter atau per wadah sesuai volume, untuk ukuran partikel tertentu. Angka batas sebaiknya selalu dibaca dari farmakope yang berlaku, bukan diingat dari sumber sekunder.

Pencegahan partikel dimulai dari pencucian wadah dan tutup, penyaringan larutan, pakaian ruang bersih yang tidak melepaskan serat, dan alur kerja yang tidak menimbulkan gesekan berlebihan antar kaca. Ketika angka cacat naik, kumpulkan partikelnya, identifikasi, lalu telusuri langkah mana yang menghasilkannya.

## Kebocoran dan kejernihan

Kebocoran membuka jalan masuk mikroba, sehingga keutuhan segel diperiksa. Ampul dapat dicelupkan ke zat warna, sedangkan cara peluruhan tekanan atau loncatan listrik tidak merusak sediaan.

```visual
{"id": "bocor", "jenis": "skema", "judul": "Uji kebocoran", "panel": [{"judul": "Zat warna", "svg": "<svg viewBox=\"0 0 360 130\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Bak larutan warna.\"><rect x=\"120\" y=\"10\" width=\"120\" height=\"100\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Ampul.\"><rect x=\"165\" y=\"30\" width=\"30\" height=\"70\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"125.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">warna masuk bila bocor</text></svg>", "tab": "Warna", "nada": "info", "butir": ["Merusak"]}, {"judul": "Vakum", "svg": "<svg viewBox=\"0 0 360 130\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Ruang vakum.\"><rect x=\"110\" y=\"10\" width=\"140\" height=\"100\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Vial.\"><rect x=\"165\" y=\"40\" width=\"30\" height=\"60\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"125.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tekanan berubah bila bocor</text></svg>", "tab": "Vakum", "nada": "good", "butir": ["Tak merusak"]}]}
```

```visual
{"id": "jernih", "jenis": "pohon", "judul": "Algoritma: wadah tidak lolos", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Ada partikel atau keruh?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Tolak wadah", "alasan": "Catat jenis cacat.", "nada": "bad"}, "c": {"tanya": "Segel retak atau bocor?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "d"}]}, "d": {"hasil": "Terima", "alasan": "Lanjut pelabelan.", "nada": "good"}}}
```

```visual
{"id": "aql", "jenis": "kalkulator", "judul": "Persen cacat visual", "input": [{"k": "d", "l": "Wadah cacat", "v": 30, "u": ""}, {"k": "n", "l": "Diperiksa", "v": 2000, "u": ""}], "langkah": [], "hasil": {"l": "Cacat", "f": "d/n*100", "u": "%", "catatan": "Bandingkan dengan batas internal."}, "contoh": [{"nama": "50 cacat", "nilai": {"d": 50}}]}
```

Inspeksi visual manusia dipengaruhi kelelahan dan pencahayaan. Petugas diuji ketajaman penglihatan, dilatih dengan contoh wadah cacat yang sudah diketahui, dan diberi jeda berkala. Mesin otomatis memakai kamera dan kalibrasi serupa. Pada kedua cara, angka cacat yang tiba-tiba naik menjadi petunjuk bahwa ada yang berubah dalam proses, bukan sekadar wadah yang dibuang.

Kejernihan juga dinilai untuk larutan: warna yang berubah atau kabut halus dapat menandakan penguraian walau tanpa partikel yang jelas. Perbandingan dengan standar warna membantu penilaian yang lebih konsisten.

Uji kebocoran dipilih berdasarkan sifat wadah dan produk. Cara zat warna murah tetapi merusak sampel dan bergantung pada ketelitian pengamat. Cara peluruhan tekanan atau loncatan listrik dapat diotomatisasi dan diterapkan pada semua wadah, namun memerlukan validasi dengan wadah yang sengaja diberi lubang kecil berukuran diketahui agar kepekaannya terbukti.

Selain kebocoran, keutuhan sistem penutup diuji selama stabilitas, karena karet dan segel dapat berubah setelah lama disimpan atau setelah perubahan suhu. Wadah dosis ganda juga harus tetap terlindung setelah ditusuk beberapa kali, yang dinilai lewat uji efektivitas pengawet dan uji penusukan karet.

Dalam praktik, temuan cacat diklasifikasikan menurut tingkat bahaya. Cacat kritis, misalnya segel terbuka atau partikel besar yang nyata, berpotensi membahayakan pasien. Cacat mayor memengaruhi fungsi, sedangkan cacat minor terutama soal tampilan. Batas penerimaan tiap golongan ditetapkan sebelum pemeriksaan, bukan sesudah melihat hasil, agar keputusan tidak disesuaikan demi meloloskan bets.

## Pelulusan bets

**Pelulusan bets** adalah keputusan berdasar seluruh bukti: catatan bets, hasil uji, data lingkungan, penyimpangan, dan rekaman sterilisasi. Hasil uji negatif tidak menghapus kegagalan proses.

```visual
{"id": "telaah", "jenis": "tahap", "judul": "Telaah sebelum lulus", "tahap": [{"label": "1", "judul": "Catatan bets", "nada": "info", "butir": ["lengkap"]}, {"label": "2", "judul": "Hasil uji", "nada": "info", "butir": ["memenuhi"]}, {"label": "3", "judul": "Lingkungan", "nada": "warn", "butir": ["dipantau"]}, {"label": "4", "judul": "Penyimpangan", "nada": "warn", "butir": ["ditutup"]}, {"label": "5", "judul": "Keputusan", "nada": "good", "butir": ["lulus/tolak"]}]}
```

```visual
{"id": "lulus_pohon", "jenis": "pohon", "judul": "Algoritma: memutuskan bets", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Semua uji memenuhi?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"tanya": "Catatan dan penyimpangan selesai?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "c"}]}, "c": {"hasil": "Karantina atau tolak", "alasan": "Jangan dirilis.", "nada": "bad"}, "d": {"hasil": "Dirilis oleh orang berwenang", "alasan": "Dengan tanda tangan.", "nada": "good"}}}
```

Sebagian produk tersterilisasi akhir dapat dilepas secara **parametrik**, yaitu berdasarkan data proses kritis yang tervalidasi, tanpa menunggu uji sterilitas. Ini tidak berlaku bagi proses aseptik.

```visual
{"id": "param", "jenis": "banding", "judul": "Pelepasan parametrik", "baris": ["Catatan"], "panel": [{"judul": "Syarat", "nilai": ["sterilisasi akhir tervalidasi"], "nada": "good"}, {"judul": "Dasar", "nilai": ["data proses kritis"], "nada": "info"}, {"judul": "Batas", "nilai": ["bukan untuk aseptik"], "nada": "bad"}]}
```

```visual
{"id": "pasangan", "jenis": "pasangan", "judul": "Pasangkan", "pasangan": [{"a": "FTM", "b": "anaerob dan aerob"}, {"a": "SCD", "b": "aerob dan jamur"}, {"a": "LAL", "b": "endotoksin"}, {"a": "Zat warna", "b": "kebocoran"}, {"a": "Karantina", "b": "sebelum lulus"}]}
```

> [!klinis] Kembali ke kasus
> Siklus yang turun adalah penyimpangan proses dan bets ditahan, walau uji sterilitas negatif. Tabung keruh dengan kontrol negatif keruh menunjukkan uji mungkin tidak sah dan harus diselidiki.

> [!warning] Hasil negatif
> Tidak membuktikan seluruh bets steril.

> [!tip] MVD
> Batas dibagi kepekaan lisat.

Penyimpangan yang terjadi selama pembuatan harus dicatat, dinilai dampaknya, dan ditutup sebelum keputusan. Investigasi memakai data: rekaman alat, hasil pemantauan lingkungan, catatan intervensi, dan hasil uji bets yang berdekatan. Keputusan menolak tidak boleh dipengaruhi oleh nilai ekonomi bets.

Setelah diluluskan, sampel pertinggal disimpan selama jangka yang ditetapkan. Bila ada keluhan, sampel itu diperiksa bersama catatan bets untuk menentukan apakah masalah berasal dari pembuatan, penyimpanan, atau pemakaian.

Status karantina dipertahankan sampai keputusan keluar, ditandai jelas, dan dipisahkan secara fisik atau lewat sistem komputer agar tidak terdistribusi. Keputusan tertulis memuat identitas bets, hasil yang ditinjau, penyimpangan beserta penilaiannya, nama pejabat, dan waktu. Catatan ini menjadi dasar penelusuran bila kelak muncul masalah.

Pelepasan parametrik memerlukan persetujuan dan bukti yang kuat: proses sterilisasi akhir tervalidasi, pemantauan parameter kritis dengan alat terkalibrasi, indikator yang sesuai, dan sistem mutu yang matang. Bila rekaman parameter hilang atau menyimpang, bets tidak boleh dilepas hanya berdasarkan uji sterilitas pengganti.

Peran orang yang berwenang meluluskan bersifat pribadi dan tidak dapat diganti oleh tekanan jadwal. Ia berhak meminta data tambahan, menunda, atau menolak. Keterbukaan mengenai penyimpangan lebih dihargai daripada catatan yang tampak sempurna, karena catatan yang dipalsukan menghilangkan dasar seluruh penjaminan mutu dan dapat berakibat pada sanksi hukum.

Terakhir, keputusan mutu tidak berhenti saat produk keluar dari pabrik. Penyimpanan suhu, guncangan selama pengiriman, dan cara penanganan di gudang atau bangsal dapat merusak segel atau menurunkan mutu. Keluhan dari lapangan, hasil pemantauan stabilitas, dan temuan saat penyerahan dikumpulkan dan ditinjau berkala. Informasi itu kembali menjadi bahan perbaikan proses, penyesuaian spesifikasi, atau bila perlu penarikan bets dari peredaran. Dengan cara itu evaluasi menjadi siklus yang terus berjalan, bukan sekadar serangkaian uji di akhir produksi sebelum barang dikirim ke gudang distributor atau instalasi farmasi rumah sakit yang memesannya.

## Sudut Dokter

Dokter mengandalkan mutu produk steril dan perlu melaporkan reaksi yang tidak biasa, misalnya demam beberapa saat setelah infus, partikel terlihat, atau wadah bocor. Catat nomor bets agar penelusuran dapat dilakukan, dan hentikan pemakaian produk yang dicurigai.

Tanyakan kapan reaksi mulai, produk apa saja yang diberikan bersamaan, dan bagaimana produk disimpan. Informasi ini membantu membedakan reaksi obat, infeksi, dan cemaran produk.

Informasi yang lengkap juga mempercepat penarikan produk. Rumah sakit sebaiknya dapat menelusuri bets yang diberikan kepada pasien, terutama pada produk risiko tinggi dan racikan sendiri, sehingga pasien terdampak dapat segera dikenali dan dipantau.

Bila keluarga pasien membawa sisa sediaan, simpan sebagaimana adanya, jangan dibuang atau dibersihkan, dan catat rantai penyimpanannya untuk pemeriksaan lebih lanjut.

## Sudut Apoteker

Apoteker penjaminan mutu meninjau catatan, hasil uji, dan penyimpangan sebelum memutuskan. Apoteker pelayanan memeriksa wadah sebelum diserahkan, menyimpan sesuai suhu, dan menarik produk yang diumumkan bermasalah.

Di industri, apoteker juga merancang program pemantauan lingkungan, menetapkan batas waspada dan batas tindakan, menelaah tren, dan menghubungkan hasil uji dengan perbaikan proses. Tren yang pelan naik sering lebih penting daripada satu nilai tunggal.

Apoteker rumah sakit yang meracik campuran steril menyusun uji berkala yang sesuai kemampuan, misalnya uji simulasi media untuk menilai teknik petugas, pemantauan permukaan dan udara, serta pemeriksaan visual setiap produk. Hasil yang tidak memenuhi menuntut latihan ulang sebelum petugas bekerja lagi.

Kesalahan yang berulang biasanya berakar pada sistem, bukan pada satu orang. Menyalahkan petugas tanpa memperbaiki alur, desain ruang, atau beban kerja membuat masalah yang sama kembali. Karena itu laporan kejadian dipakai untuk belajar dan memperbaiki, dengan tindak lanjut yang dipantau sampai terbukti efektif.

## Pola kasus high-yield {highyield}

- FTM dan SCD: dua media.
- Hasil negatif: tidak menjamin seluruh bets.
- Kontrol negatif keruh: uji dipertanyakan.
- LAL: endotoksin.
- Siklus menyimpang: tahan bets.
- Aseptik: tidak parametrik.

## Flashcard {kartu}

- [uji sterilitas] Apa dua media utama uji sterilitas? :: FTM dan SCD
- [uji sterilitas] Berapa lama inkubasi uji sterilitas umumnya? :: Empat belas hari
- [uji sterilitas] Metode apa dipakai cairan yang tersaring? :: Filtrasi membran
- [uji sterilitas] Apa tujuan uji kesesuaian metode? :: Pastikan mikroba tumbuh
- [uji sterilitas] Apa keterbatasan utama uji sterilitas? :: Sampel sangat kecil
- [uji sterilitas] Apa tanda pertumbuhan pada media cair? :: Kekeruhan tampak
- [uji sterilitas] Mengapa membran dibilas sesudah menyaring? :: Buang zat antimikroba
- [uji sterilitas] Media apa mendukung bakteri anaerob? :: Tioglikolat cair
- [uji endotoksin dan pirogen] Apa bahan uji LAL berasal? :: Darah kepiting ladam
- [uji endotoksin dan pirogen] Sebutkan metode endotoksin yang kuantitatif! :: Turbidimetri dan kromogenik
- [uji endotoksin dan pirogen] Apa diukur pada uji pirogen kelinci? :: Kenaikan suhu badan
- [uji endotoksin dan pirogen] Bagaimana menghitung pengenceran maksimum sah? :: Batas bagi kepekaan
- [uji endotoksin dan pirogen] Apa dilakukan bila sampel mengganggu reaksi? :: Encerkan secara sah
- [uji endotoksin dan pirogen] Apa hasil khas metode gel? :: Gel terbentuk padat
- [bahan partikulat] Bagaimana partikel tampak diperiksa rutin? :: Visual tiap wadah
- [bahan partikulat] Apa cara menghitung partikel tak tampak? :: Pelemahan cahaya
- [bahan partikulat] Sebutkan contoh partikel ekstrinsik sediaan! :: Serat dan debu
- [bahan partikulat] Ukuran partikel apa lazim dihitung? :: 10 dan 25 mikrometer
- [bahan partikulat] Mengapa volume besar diawasi lebih ketat? :: Jumlah masuk banyak
- [kebocoran dan kejernihan] Apa risiko utama wadah yang bocor? :: Mikroba masuk wadah
- [kebocoran dan kejernihan] Sebutkan uji kebocoran perusak sampel! :: Celup zat warna
- [kebocoran dan kejernihan] Apa latar periksa kejernihan yang lazim? :: Hitam dan putih
- [kebocoran dan kejernihan] Apa dilakukan pada wadah berpartikel? :: Ditolak dicatat
- [kebocoran dan kejernihan] Sebutkan uji kebocoran tanpa merusak! :: Peluruhan tekanan vakum
- [pelulusan bets] Apa yang ditinjau sebelum meluluskan bets? :: Catatan dan hasil
- [pelulusan bets] Apa status bets sebelum diluluskan? :: Karantina ditahan
- [pelulusan bets] Apa syarat pelepasan parametrik produk? :: Sterilisasi akhir tervalidasi
- [pelulusan bets] Apakah aseptik boleh pelepasan parametrik? :: Tidak boleh
- [pelulusan bets] Siapa berwenang meluluskan bets produk? :: Orang berwenang mutu
- [pelulusan bets] Apa dilakukan bila siklus menyimpang? :: Tahan dan selidiki
- [uji sterilitas] Kapan uji ulang sterilitas dibolehkan? :: Kesalahan lab terbukti
- [uji endotoksin dan pirogen] Apa keterbatasan uji LAL terhadap pirogen? :: Hanya endotoksin
- [bahan partikulat] Dari mana partikel intrinsik berasal? :: Bahan atau wadah
- [kebocoran dan kejernihan] Apa cacat segel yang harus ditolak? :: Retak atau longgar
- [pelulusan bets] Apa sampel pertinggal digunakan untuk? :: Penyelidikan bila keluhan
- [uji sterilitas] Kontrol negatif keruh menandakan apa? :: Uji bermasalah
- [uji endotoksin dan pirogen] Uji mana menangkap pirogen non endotoksin? :: Uji kelinci
- [bahan partikulat] Apa batas diputuskan dari mana? :: Farmakope berlaku
- [kebocoran dan kejernihan] Apa dicatat pada inspeksi cacat? :: Jenis dan jumlah
- [pelulusan bets] Apakah uji negatif menghapus penyimpangan? :: Tidak menghapus
