<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan syarat dan cara pakai tetes serta salep mata.
- Membedakan tetes hidung dan tetes telinga.
- Memahami alat inhalasi dan ukuran partikel.
- Memilih alat hirup sesuai kemampuan pasien.
- Memberi konseling pemakaian yang benar.

## Kasus pembuka

Seorang lansia memakai dua tetes mata dan satu salep, dan meneteskan semuanya sekaligus. Seorang anak dengan asma memakai inhaler tetapi tidak membaik karena menekan setelah selesai menghirup. Seorang dewasa memakai dekongestan hidung tiga minggu dan sumbatnya makin parah. Apa yang salah pada masing-masing?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Isi bab", "akar": {"t": "Sediaan lokal khusus", "d": "mata sampai paru", "anak": [{"t": "Mata", "d": "tetes, salep", "anak": [{"t": "Steril"}, {"t": "Isotonis"}]}, {"t": "Hidung-telinga", "d": "tetes", "anak": [{"t": "Posisi"}, {"t": "Waktu"}]}, {"t": "Napas", "d": "inhaler", "anak": [{"t": "MDI"}, {"t": "DPI"}, {"t": "Nebulizer"}]}]}}
```

Sediaan untuk mata, hidung, telinga, dan saluran napas bekerja dekat tempat masalah. Keberhasilannya sangat bergantung pada cara pakai, karena sebagian besar dosis dapat terbuang bila teknik keliru.

Jaringan yang dituju sediaan ini peka. Mata bertugas melihat dan tidak memberi toleransi bagi kotoran; selaput hidung menyaring udara; telinga menjaga keseimbangan selain pendengaran; paru menyerap gas pada permukaan sangat luas. Formula yang baik menyesuaikan diri dengan jaringan itu: tidak mengiritasi, tidak membawa mikroba, dan tidak merusak mekanisme pertahanan.

Banyak kegagalan terapi di sini sebenarnya kegagalan pemakaian. Obatnya tepat, tetapi tidak sampai ke sasaran. Karena itu penjelasan cara pakai sama pentingnya dengan resepnya.

Empat rute ini punya persamaan: sediaan ditujukan ke permukaan yang dapat dicapai dari luar, sehingga dosis yang diperlukan sering lebih kecil daripada bila ditelan. Keuntungan itu berkurang bila cara pakainya salah. Obat yang tertelan dari hidung atau mulut tetap diserap dan dapat menimbulkan efek di tempat lain, sehingga "lokal" tidak berarti bebas efek sistemik.

Perbedaannya terletak pada syarat mutu. Tetes mata wajib steril. Sediaan hirup dituntut tepat ukuran partikelnya dan seragam dosisnya. Sediaan hidung dan telinga memiliki syarat mikroba serta kenyamanan yang juga ketat, apalagi bila dipakai pada jaringan yang terluka.

Saat membaca resep untuk bagian tubuh ini, tiga pertanyaan membantu. Pertama, ke mana obat harus sampai: permukaan mata, selaput hidung, liang telinga, atau bronkus. Kedua, apa yang menghalanginya sampai ke sana, misalnya kedipan, lendir, kotoran, atau hirupan yang lemah. Ketiga, apa akibatnya bila obat justru sampai ke tempat lain. Jawaban ketiga pertanyaan itu menuntun pemilihan bentuk sediaan dan isi konseling.

## Tetes mata

**Tetes mata** adalah larutan atau suspensi steril untuk kantung konjungtiva. Kantung ini hanya menampung sekitar tiga puluh mikroliter, sementara satu tetes bisa lebih besar, sehingga kelebihan tumpah atau mengalir ke saluran air mata menuju hidung. Karena itu menambah jumlah tetes sekaligus tidak menambah manfaat.

```visual
{"id": "kantung", "jenis": "kalkulator", "judul": "Kelebihan tetes", "input": [{"k": "v", "l": "Volume tetes", "v": 50, "u": "uL"}, {"k": "k", "l": "Kapasitas tampung", "v": 30, "u": "uL"}], "langkah": [], "hasil": {"l": "Sisa terbuang", "f": "max(v-k,0)", "u": "uL", "catatan": "Kelebihan tumpah atau dialirkan."}, "contoh": [{"nama": "tetes 40", "nilai": {"v": 40}}]}
```

```visual
{"id": "mata", "jenis": "banding", "judul": "Syarat tetes mata", "baris": ["Alasan"], "panel": [{"judul": "Steril", "nilai": ["kornea tanpa darah"], "nada": "bad"}, {"judul": "Isotonis", "nilai": ["tidak perih"], "nada": "good"}, {"judul": "pH nyaman", "nilai": ["kurang air mata"], "nada": "info"}, {"judul": "Partikel halus", "nilai": ["tak menggores"], "nada": "warn"}]}
```

Zat dan formula diusahakan nyaman: mendekati isotonis, pH yang tidak memicu banyak air mata, dan viskositas cukup agar lebih lama menempel. Botol dosis ganda diberi pengawet, sedangkan unit dosis tunggal tidak perlu. Larutan yang keruh atau berubah warna tidak dipakai. Suspensi dikocok dahulu.

```visual
{"id": "mata_pakai", "jenis": "tahap", "judul": "Meneteskan mata", "tahap": [{"label": "1", "judul": "Cuci tangan", "nada": "info", "butir": ["bersih"]}, {"label": "2", "judul": "Tarik kelopak bawah", "nada": "info", "butir": ["bentuk kantung"]}, {"label": "3", "judul": "Teteskan 1", "nada": "warn", "butir": ["jangan sentuh ujung"]}, {"label": "4", "judul": "Tutup, tekan sudut", "nada": "good", "butir": ["1-2 menit"]}]}
```

Menekan sudut mata dalam dekat hidung, disebut **oklusi punctum**, mengurangi aliran ke saluran air mata sehingga penyerapan sistemik berkurang. Ini penting pada obat yang efek sistemiknya berbahaya, misalnya penyekat beta untuk glaukoma.

```visual
{"id": "jeda", "jenis": "pohon", "judul": "Algoritma: beberapa sediaan mata", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Ada salep dan tetes?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Tetes dulu, salep terakhir", "alasan": "Salep menghalangi tetes.", "nada": "warn"}, "c": {"tanya": "Dua tetes berbeda?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Beri jeda sekitar 5 menit", "alasan": "Agar tidak saling membilas.", "nada": "good"}, "e": {"hasil": "Satu tetes cukup", "alasan": "Kantung hanya menampung sedikit.", "nada": "info"}}}
```

Penyerapan obat mata sedikit. Air mata segera membilas dan saluran air mata mengalirkan cairan ke hidung, lalu obat dapat diserap ke darah dan menimbulkan efek sistemik. Kornea sendiri memiliki lapisan luar berlemak dan lapisan tengah berair, sehingga zat yang seimbang kelarutannya paling mudah menembus. Lensa kontak perlu dilepas pada sebagian sediaan karena dapat menyerap pengawet tertentu, dan dipasang kembali setelah waktu yang dianjurkan.

Tetes mata dosis ganda memiliki batas pakai setelah dibuka yang lebih pendek daripada kedaluwarsa pabrik, karena pencemaran selama pemakaian. Ikuti keterangan pada label dan buang sisa setelah lewat.

```visual
{"id": "kepala", "jenis": "skema", "judul": "Posisi saat meneteskan", "panel": [{"judul": "Mata", "svg": "<svg viewBox=\"0 0 360 120\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Kepala tengadah, lihat ke atas.\"><ellipse cx=\"180\" cy=\"55\" rx=\"90\" ry=\"60\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"112.0\" font-size=\"13\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tengadah</text></svg>", "tab": "Mata", "nada": "info", "butir": ["Lihat atas"]}, {"judul": "Telinga", "svg": "<svg viewBox=\"0 0 360 120\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Kepala miring, telinga sakit di atas.\"><ellipse cx=\"180\" cy=\"55\" rx=\"70\" ry=\"90\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"112.0\" font-size=\"13\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">miring</text></svg>", "tab": "Telinga", "nada": "good", "butir": ["Tahan"]}]}
```

Formula tetes mata mengandung zat aktif, pembawa, pengisotonis, dapar, peningkat kekentalan bila perlu, dan pengawet untuk wadah dosis ganda. Peningkat kekentalan seperti turunan selulosa memperlama sentuhan dengan permukaan mata. Pengawet tertentu, misalnya benzalkonium klorida, efektif tetapi dapat mengiritasi permukaan mata bila dipakai sangat sering atau lama. Pada pasien dengan mata kering atau pemakaian banyak tetes, unit dosis tanpa pengawet dapat dipertimbangkan.

Sterilitas dicapai dengan sterilisasi akhir bila zatnya tahan panas, atau penyaringan steril dan pengisian aseptik bila tidak. Suspensi mata memerlukan partikel yang sangat halus dan terkendali agar tidak menggores.

Contoh praktis pemakaian tetes. Seorang pasien glaukoma diberi dua jenis tetes, masing-masing dua kali sehari. Ia diajari meneteskan satu tetes obat pertama, menutup mata sambil menekan sudut dalam, menunggu sekitar lima menit, lalu meneteskan obat kedua dengan cara yang sama. Jadwal ditautkan pada kebiasaan harian, misalnya sesudah sikat gigi pagi dan malam, sehingga lebih mudah diingat. Bila satu tetes meleset, tetes pengganti boleh diberikan, tetapi tidak perlu menambah tetes secara rutin.

Keluhan perih singkat sesudah tetes sering wajar. Nyeri menetap, bengkak kelopak, atau gatal hebat dapat menandakan alergi terhadap zat aktif atau pengawet dan perlu dilaporkan kepada dokter.

## Salep mata

**Salep mata** tinggal lebih lama dan melepas zat perlahan, tetapi mengaburkan penglihatan sementara sehingga sering dipakai menjelang tidur. Syaratnya steril, partikel sangat halus, dan basis tidak mengiritasi. Aplikasikan garis tipis ke dalam kantung bawah tanpa menyentuh ujung tube ke mata.

```visual
{"id": "sm", "jenis": "banding", "judul": "Salep mata", "baris": ["Ciri"], "panel": [{"judul": "Kontak", "nilai": ["lebih lama"], "nada": "good"}, {"judul": "Penglihatan", "nilai": ["kabur sementara"], "nada": "warn"}, {"judul": "Syarat", "nilai": ["steril, halus"], "nada": "bad"}]}
```

Pada kedua sediaan mata, ujung wadah tidak boleh menyentuh kelopak, bulu mata, atau jari. Sentuhan memindahkan mikroba ke dalam wadah dan mencemari seluruh isi untuk pemakaian berikutnya. Bila terlanjur tersentuh pada pasien dengan infeksi, pertimbangkan mengganti wadah. Setiap orang memiliki botolnya sendiri, sekalipun gejalanya mirip.

Salep mata dibuat dengan basis yang meleleh atau menyebar pada suhu mata, sering campuran parafin lunak. Zat yang tidak larut dihaluskan dan dicampurkan secara aseptik. Bila terapi memerlukan tetes dan salep pada jam yang berdekatan, tetes didahulukan, ditunggu sebentar, baru salep, supaya lapisan berminyak tidak menghalangi air. Pasien diberi tahu bahwa penglihatan kabur sementara sehingga sebaiknya tidak menyetir setelahnya.

Salep mata juga berguna bagi pasien yang sulit meneteskan atau saat diperlukan kontak semalam, misalnya pada mata yang tidak menutup sempurna. Tube dipegang dekat tanpa menyentuh, diberi garis sekitar satu sentimeter atau sesuai anjuran, lalu mata ditutup dan digerakkan pelan agar salep menyebar. Kelebihan di kelopak diseka dengan tisu bersih.

## Tetes hidung

Selaput hidung berbulu silia yang membersihkan lendir. Larutan sebaiknya isotonis dengan pH mendekati normal agar silia tidak terganggu. **Dekongestan** topikal menyempitkan pembuluh dan melegakan cepat, tetapi pemakaian lebih dari beberapa hari menimbulkan **kongesti balik**: sumbatan datang lebih parah ketika efek hilang.

```visual
{"id": "hidung", "jenis": "banding", "judul": "Tetes dan semprot hidung", "baris": ["Catatan"], "panel": [{"judul": "Isotonis", "nilai": ["tak rusak silia"], "nada": "good"}, {"judul": "Dekongestan", "nilai": ["maks. beberapa hari"], "nada": "bad"}, {"judul": "Posisi", "nilai": ["kepala sesuai alat"], "nada": "info"}]}
```

```visual
{"id": "rebound", "jenis": "pohon", "judul": "Algoritma: hidung tersumbat lagi", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Dekongestan tetes dipakai lama?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Curiga kongesti balik", "alasan": "Hentikan bertahap, konsultasi.", "nada": "warn"}, "c": {"tanya": "Ada demam atau nyeri berat?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Rujuk dokter", "alasan": "Cari infeksi.", "nada": "bad"}, "e": {"hasil": "Lanjutkan sesuai petunjuk", "alasan": "Pantau.", "nada": "good"}}}
```

Semprot hidung diarahkan sedikit ke luar, menjauhi sekat hidung, sambil menghirup pelan. Ujung alat tidak dipakai bergantian antarorang.

Selain dekongestan, sediaan hidung berisi kortikosteroid dipakai untuk rinitis alergi. Efeknya baru terasa setelah beberapa hari pemakaian teratur, berbeda dengan dekongestan yang cepat. Pasien yang tidak diberi tahu sering berhenti karena mengira tidak bekerja. Larutan garam isotonis dipakai untuk membilas dan melembapkan tanpa efek obat.

Penghantaran lewat hidung juga dapat dimanfaatkan untuk efek sistemik pada sebagian obat, karena daerahnya kaya pembuluh darah, namun volume yang dapat ditampung tiap lubang hidung sangat terbatas.

Posisi kepala berbeda menurut alat. Untuk semprot hidung umumnya kepala sedikit menunduk, sedangkan tetes hidung sering dipakai dengan kepala tengadah atau miring mengikuti petunjuk. Buang lendir lebih dulu, lalu gunakan dosis yang dianjurkan. Setelah pakai, bersihkan ujung alat dan tutup rapat.

Pada anak, dosis dan konsentrasi sediaan hidung berbeda dari dewasa, dan sebagian dekongestan tidak dianjurkan untuk usia muda. Selalu periksa batas usia pada label. Bayi bernapas terutama lewat hidung sehingga sumbatan mengganggu menyusu; larutan garam isotonis dan pembersihan lembut sering menjadi langkah pertama sebelum obat.

## Tetes telinga

Tetes telinga digunakan untuk telinga luar. Botol dihangatkan di genggaman supaya tidak terlalu dingin, yang dapat menimbulkan pusing. Pasien berbaring miring, meneteskan, dan bertahan beberapa menit. Sebelum obat diberikan, dokter memastikan apakah gendang telinga utuh, karena sebagian obat berbahaya bila sampai ke telinga tengah.

```visual
{"id": "telinga", "jenis": "banding", "judul": "Tetes telinga", "baris": ["Catatan"], "panel": [{"judul": "Suhu", "nilai": ["dekati suhu tubuh"], "nada": "good"}, {"judul": "Posisi", "nilai": ["miring, tahan"], "nada": "info"}, {"judul": "Gendang bocor", "nilai": ["banyak obat dihindari"], "nada": "bad"}]}
```

Kotoran telinga yang menumpuk dapat menghalangi obat. Dokter kadang membersihkannya lebih dulu atau memberi pelunak serumen. Cotton bud tidak dianjurkan dimasukkan dalam karena mendorong kotoran dan melukai. Nyeri hebat, keluar cairan bernanah, demam, atau penurunan pendengaran adalah alasan merujuk.

Cairan tetes telinga lebih kental dan kadang berminyak untuk memperlama sentuhan. Obat yang dipakai pada telinga dengan lubang pada gendang dipilih cermat karena sebagian dapat merusak pendengaran. Setelah diteteskan, pasien tetap miring beberapa menit, lalu kelebihan yang keluar diseka di luar liang telinga.

## Aerosol dan inhaler

Obat hirup mengantar zat langsung ke saluran napas, sehingga dosis lebih kecil dan efek sistemik lebih ringan. Ukuran partikel menentukan tempat endapan.

```visual
{"id": "paru_vis", "jenis": "skema", "judul": "Tempat endapan partikel", "panel": [{"judul": "Besar", "svg": "<svg viewBox=\"0 0 360 182\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Saluran udara besar.\"><rect x=\"150\" y=\"10\" width=\"60\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"34.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">trakea</text></g><g data-tip=\"Cabang saluran udara.\"><rect x=\"90\" y=\"60\" width=\"180\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"84.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bronkus</text></g><g data-tip=\"Kantung udara kecil.\"><rect x=\"60\" y=\"110\" width=\"240\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"134.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">alveoli</text></g><text x=\"180\" y=\"170.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">partikel besar di mulut dan tenggorok</text></svg>", "tab": ">5 um", "nada": "bad", "butir": ["Di mulut"]}, {"judul": "Sedang", "svg": "<svg viewBox=\"0 0 360 182\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Saluran udara besar.\"><rect x=\"150\" y=\"10\" width=\"60\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"34.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">trakea</text></g><g data-tip=\"Cabang saluran udara.\"><rect x=\"90\" y=\"60\" width=\"180\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"84.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bronkus</text></g><g data-tip=\"Kantung udara kecil.\"><rect x=\"60\" y=\"110\" width=\"240\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"134.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">alveoli</text></g><text x=\"180\" y=\"170.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">partikel sedang di bronkus</text></svg>", "tab": "2-5 um", "nada": "good", "butir": ["Bronkus"]}, {"judul": "Halus", "svg": "<svg viewBox=\"0 0 360 182\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Saluran udara besar.\"><rect x=\"150\" y=\"10\" width=\"60\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"34.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">trakea</text></g><g data-tip=\"Cabang saluran udara.\"><rect x=\"90\" y=\"60\" width=\"180\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"84.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bronkus</text></g><g data-tip=\"Kantung udara kecil.\"><rect x=\"60\" y=\"110\" width=\"240\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"134.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">alveoli</text></g><text x=\"180\" y=\"170.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">partikel halus ke alveoli</text></svg>", "tab": "<2 um", "nada": "info", "butir": ["Alveoli"]}]}
```

Partikel di atas sekitar lima mikrometer banyak tertahan di mulut dan tenggorokan, sedangkan yang sekitar satu sampai lima mikrometer dapat sampai ke saluran bawah.

```visual
{"id": "aerosol", "jenis": "banding", "judul": "Alat hirup", "baris": ["Cara", "Catatan"], "panel": [{"judul": "MDI", "nilai": ["tekan sambil hirup pelan", "butuh koordinasi"], "nada": "warn"}, {"judul": "DPI", "nilai": ["hirup kuat cepat", "tidak perlu koordinasi tekan"], "nada": "good"}, {"judul": "Nebulizer", "nilai": ["uap, napas biasa", "butuh alat listrik"], "nada": "info"}]}
```

**Inhaler dosis terukur** (MDI) berisi propelan dan menuntut koordinasi menekan dan menghirup. **Spacer** adalah ruang tambahan yang memudahkan dan mengurangi obat yang menumpuk di mulut. **Inhaler serbuk kering** (DPI) mengandalkan hirupan kuat dan tidak perlu menekan bersamaan. **Nebulizer** mengubah larutan menjadi kabut halus dan cocok bagi yang tak mampu memakai alat lain.

```visual
{"id": "mdi", "jenis": "tahap", "judul": "Memakai MDI dengan spacer", "tahap": [{"label": "1", "judul": "Kocok", "nada": "info", "butir": ["sebelum pakai"]}, {"label": "2", "judul": "Buang napas", "nada": "info", "butir": ["pelan"]}, {"label": "3", "judul": "Tekan sekali", "nada": "warn", "butir": ["ke spacer"]}, {"label": "4", "judul": "Hirup, tahan", "nada": "good", "butir": ["sekitar 10 detik"]}]}
```

```visual
{"id": "dosis_mdi", "jenis": "kalkulator", "judul": "Lama pemakaian inhaler", "input": [{"k": "n", "l": "Isi dosis", "v": 200, "u": "semprot"}, {"k": "s", "l": "Semprot per hari", "v": 4, "u": ""}], "langkah": [], "hasil": {"l": "Hari", "f": "n/s", "u": "hari", "catatan": "Pantau penghitung."}, "contoh": [{"nama": "6 per hari", "nilai": {"s": 6}}]}
```

Memilih alat berarti mencocokkan kemampuan dengan cara kerja. Anak kecil memakai spacer dengan masker. Lansia dengan tangan lemah mungkin kesulitan menekan tabung MDI. Pasien dengan hirupan lemah saat serangan berat kurang cocok memakai DPI karena serbuk tidak terurai sempurna. Nebulizer membantu pada keadaan sulit, tetapi memerlukan pembersihan rutin agar tidak menjadi sumber infeksi.

Obat pelega bekerja cepat saat serangan, sedangkan obat pengontrol dipakai teratur walaupun tidak ada gejala. Pasien sering berhenti memakai pengontrol ketika merasa sehat, lalu serangan kembali. Penjelasan ini perlu diulang dengan bahasa sederhana.

```visual
{"id": "pilih_alat", "jenis": "pohon", "judul": "Algoritma: memilih alat hirup", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Mampu koordinasi tekan dan hirup?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "MDI, sebaiknya dengan spacer", "alasan": "Latih dan tinjau.", "nada": "good"}, "c": {"tanya": "Hirupan cukup kuat?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "DPI", "alasan": "Tidak perlu menekan bersamaan.", "nada": "info"}, "e": {"hasil": "MDI-spacer atau nebulizer", "alasan": "Sesuaikan usia dan keadaan.", "nada": "warn"}}}
```

Partikel mengendap melalui tumbukan pada belokan besar, pengendapan oleh gravitasi di saluran yang lebih sempit, dan gerak acak pada partikel sangat halus. Kecepatan hirupan ikut menentukan: terlalu cepat membuat partikel menumbuk tenggorok, sedangkan menahan napas memberi waktu mengendap. Itu sebabnya instruksi MDI adalah hirup pelan dan dalam, lalu tahan.

Pada DPI, serbuk halus zat aktif biasanya menempel pada pembawa yang lebih besar. Hirupan kuat melepaskan partikel halus. Pasien tidak boleh mengembuskan napas ke dalam alat karena lembap menggumpalkan serbuk.

Nebulizer memakai udara bertekanan atau getaran untuk membentuk kabut. Larutan yang dipakai harus steril dan sesuai untuk dinebulisasi; tidak semua cairan suntik atau sirup boleh dimasukkan. Volume isi, lamanya pemberian, dan pencampuran dua obat mengikuti data kompatibilitas. Masker harus pas di wajah, terutama pada anak, karena celah membuat kabut bocor, termasuk ke arah mata.

## Penggunaan

Konseling yang baik memakai peragaan dan meminta pasien mengulang. Setiap alat memiliki cara sendiri. Setelah **kortikosteroid hirup**, pasien berkumur dan membuang air untuk mengurangi kandidiasis mulut dan suara serak.

```visual
{"id": "kumur", "jenis": "banding", "judul": "Setelah steroid hirup", "baris": ["Tindakan"], "panel": [{"judul": "Kumur", "nilai": ["cegah jamur mulut"], "nada": "good"}, {"judul": "Telan", "nilai": ["dihindari"], "nada": "warn"}]}
```

```visual
{"id": "tetes_kalk", "jenis": "kalkulator", "judul": "Lama botol tetes", "input": [{"k": "v", "l": "Volume botol", "v": 5, "u": "mL"}, {"k": "t", "l": "Tetes per mL", "v": 20, "u": ""}, {"k": "d", "l": "Tetes per hari", "v": 4, "u": ""}], "langkah": [], "hasil": {"l": "Hari", "f": "v*t/d", "u": "hari", "catatan": "Cek batas pakai setelah dibuka."}, "contoh": [{"nama": "8 tetes", "nilai": {"d": 8}}]}
```

```visual
{"id": "simpan", "jenis": "banding", "judul": "Setelah dibuka", "baris": ["Catatan"], "panel": [{"judul": "Tetes mata", "nilai": ["batas singkat, ikuti label"], "nada": "warn"}, {"judul": "Inhaler", "nilai": ["jauh dari panas"], "nada": "info"}]}
```

```visual
{"id": "pasangan", "jenis": "pasangan", "judul": "Pasangkan", "pasangan": [{"a": "Punctum ditekan", "b": "kurangi absorpsi sistemik"}, {"a": "Spacer", "b": "bantu MDI"}, {"a": "DPI", "b": "hirup kuat"}, {"a": "Kongesti balik", "b": "dekongestan lama"}, {"a": "Salep mata", "b": "kontak lama"}]}
```

> [!klinis] Kembali ke kasus
> Lansia: beri jeda antar tetes, salep terakhir. Anak: gunakan spacer dan tekan bersamaan awal hirupan. Dewasa: hentikan dekongestan jangka panjang dan konsultasi karena kongesti balik.

> [!warning] Ujung botol
> Jangan menyentuhkan ujung alat ke mata, hidung, atau telinga.

> [!tip] Urutan mata
> Tetes dulu, salep terakhir.

Kebersihan alat juga bagian dari pemakaian. Corong dibersihkan, dikeringkan, dan disimpan tertutup. Spacer dicuci berkala dan dibiarkan kering di udara karena menggosoknya dapat menambah muatan statis yang menahan obat. Penghitung dosis dipantau agar pasien tidak memakai tabung kosong yang masih terasa menyemprotkan propelan.

Bila gejala memburuk walaupun pemakaian benar, pasien diarahkan segera ke fasilitas kesehatan. Sesak berat, bibir kebiruan, atau tidak dapat berbicara kalimat penuh adalah tanda gawat yang tidak boleh ditunggu.

```visual
{"id": "obat_napas", "jenis": "banding", "judul": "Pelega dan pengontrol", "baris": ["Kapan"], "panel": [{"judul": "Pelega", "nilai": ["saat gejala"], "nada": "warn"}, {"judul": "Pengontrol", "nilai": ["teratur tiap hari"], "nada": "good"}]}
```

Penilaian teknik dilakukan secara berkala, bukan hanya saat pertama diberikan, sebab kebiasaan keliru mudah muncul. Catat hasilnya sehingga kunjungan berikutnya dapat melanjutkan dari sana. Tanyakan juga berapa sering obat pelega dipakai; pemakaian yang sering menandakan penyakit belum terkendali dan perlu dinilai dokter.

Perawatan sediaan di rumah juga perlu dibahas. Simpan sesuai label, jauh dari jangkauan anak, dan jangan memindahkan ke wadah lain tanpa keterangan. Bawa semua obat hirup dan tetes saat kontrol agar dokter atau apoteker dapat melihat yang sebenarnya dipakai, termasuk obat yang dibeli sendiri. Daftar itu sering mengungkap pemakaian ganda, obat yang sudah lewat batas pakai, atau alat yang tidak pernah dipakai karena pasien tidak paham caranya.

Untuk pasien dengan keterbatasan penglihatan atau tangan yang gemetar, libatkan keluarga atau pendamping, dan pertimbangkan alat bantu penetes. Keluarga diajari cara yang sama sehingga bantuan mereka tidak justru menambah cemaran atau membuat dosis terlewat pada hari tertentu ketika pendamping yang biasa sedang tidak ada di rumah.

## Sudut Dokter

Dokter memastikan diagnosis sebelum meresepkan tetes mata berisi steroid atau antibiotik, sebab pemakaian keliru dapat memperburuk infeksi virus atau jamur dan menaikkan tekanan bola mata. Pada asma dan penyakit paru, pilih alat sesuai usia dan kemampuan, lalu tinjau teknik pada setiap kunjungan.

Konseling yang efektif singkat namun nyata: peragakan, minta pasien mengulang, koreksi satu atau dua hal yang paling berpengaruh, lalu tinjau lagi saat pasien mengambil obat berikutnya. Lembar bergambar membantu mereka yang sulit mengingat urutan.

## Sudut Apoteker

Apoteker memeriksa interaksi, mengajarkan teknik, memberi label tanggal buka, menjelaskan batas pakai, dan menanyakan kepatuhan. Di industri, apoteker mengendalikan sterilitas tetes mata dan ukuran partikel sediaan hirup.

Keluhan mata merah disertai nyeri, penurunan penglihatan, atau silau tidak boleh ditangani dengan tetes bebas; pasien harus diperiksa dokter. Sama halnya telinga dengan cairan atau nyeri berat. Peran apoteker termasuk mengenali batas pelayanan sendiri dan merujuk tepat waktu.

Di rumah sakit, apoteker juga memastikan sediaan untuk mata yang diracik secara khusus, misalnya tetes antibiotik kadar tinggi, dibuat aseptik, diberi label jelas, disimpan sesuai suhu, dan diberi batas pakai yang pendek. Perawat diberi tahu agar tidak menukar botol antarpasien atau antarmata yang terinfeksi dan yang sehat.

Di apotek, saat menyerahkan inhaler pertama kali, jelaskan juga cara mengetahui alat habis, kapan alat baru perlu disemprot percobaan ke udara sebelum dipakai, dan suhu penyimpanan. Tabung bertekanan tidak boleh ditusuk atau dibakar, juga sesudah kosong. Informasi kecil ini mencegah kecelakaan dan pemakaian alat yang tidak lagi mengeluarkan dosis.

## Pola kasus high-yield {highyield}

- Tetes banyak sekaligus: terbuang.
- Tekan sudut mata: kurangi efek sistemik.
- Salep mata: terakhir, penglihatan kabur.
- Dekongestan lama: kongesti balik.
- MDI sulit koordinasi: spacer.
- Steroid hirup: kumur.

## Flashcard {kartu}

- [tetes mata] Berapa kapasitas kantung konjungtiva kira-kira? :: Sekitar 30 mikroliter
- [tetes mata] Mengapa tetes mata harus steril sekali? :: Kornea rentan infeksi
- [tetes mata] Apa fungsi menekan sudut mata dalam? :: Kurangi absorpsi sistemik
- [tetes mata] Mengapa botol ganda memerlukan pengawet? :: Ditusuk berulang kali
- [tetes mata] Apa dilakukan sebelum suspensi mata diteteskan? :: Kocok dahulu
- [salep mata] Apa kelemahan salep mata untuk penglihatan? :: Kabur sementara
- [salep mata] Kapan salep mata sering dipakai? :: Menjelang tidur
- [salep mata] Apa urutan bila ada tetes dan salep? :: Tetes dahulu
- [salep mata] Apa syarat partikel pada salep mata? :: Sangat halus
- [salep mata] Apakah salep mata harus steril juga? :: Harus steril
- [tetes hidung] Apa akibat dekongestan hidung terlalu lama? :: Kongesti balik
- [tetes hidung] Mengapa larutan hidung sebaiknya isotonis? :: Silia tidak terganggu
- [tetes hidung] Ke mana semprot hidung diarahkan baik? :: Menjauhi sekat
- [tetes hidung] Apa cara kerja dekongestan topikal hidung? :: Menyempitkan pembuluh
- [tetes hidung] Bolehkah ujung semprot dipakai bersama? :: Tidak boleh
- [tetes telinga] Mengapa tetes telinga dihangatkan dahulu? :: Cegah pusing
- [tetes telinga] Apa harus dipastikan sebelum tetes telinga? :: Gendang telinga utuh
- [tetes telinga] Posisi apa saat meneteskan telinga? :: Miring beberapa menit
- [tetes telinga] Sediaan telinga umumnya untuk bagian mana? :: Telinga luar
- [tetes telinga] Apa bahaya obat ke telinga tengah? :: Sebagian toksik
- [aerosol dan inhaler] Partikel berapa mikrometer mencapai saluran bawah? :: Satu sampai lima
- [aerosol dan inhaler] Apa alat bantu untuk inhaler MDI? :: Spacer atau ruang
- [aerosol dan inhaler] Apa syarat hirupan pada inhaler serbuk? :: Kuat dan cepat
- [aerosol dan inhaler] Alat apa membuat larutan menjadi kabut? :: Nebulizer
- [aerosol dan inhaler] Di mana partikel besar banyak tertahan? :: Mulut dan tenggorok
- [penggunaan] Apa dilakukan sesudah steroid hirup? :: Berkumur
- [penggunaan] Apa cara terbaik menilai teknik pasien? :: Minta peragaan ulang
- [penggunaan] Apa yang ditulis saat botol dibuka? :: Tanggal dibuka
- [penggunaan] Apa jeda antara dua tetes berbeda? :: Sekitar lima menit
- [penggunaan] Apa indikator sisa dosis inhaler? :: Penghitung dosis
- [tetes mata] Apa tanda tetes mata tak layak? :: Keruh atau berubah
- [salep mata] Bagaimana cara mengoles salep mata? :: Garis tipis bawah
- [tetes hidung] Apa fungsi silia pada hidung? :: Membersihkan lendir
- [tetes telinga] Mengapa botol digenggam sebelum diteteskan? :: Menghangatkan larutan
- [aerosol dan inhaler] Apa kelemahan MDI bagi anak kecil? :: Sulit koordinasi
- [penggunaan] Mengapa steroid mata perlu diagnosis? :: Bisa perburuk infeksi
- [aerosol dan inhaler] Apa propelan berfungsi pada MDI? :: Mendorong obat keluar
- [tetes mata] Apa efek viskositas lebih tinggi? :: Kontak lebih lama
- [aerosol dan inhaler] Apa keunggulan rute hirup dibanding oral? :: Dosis lebih kecil
- [penggunaan] Apa dilakukan pada corong inhaler? :: Dibersihkan rutin
