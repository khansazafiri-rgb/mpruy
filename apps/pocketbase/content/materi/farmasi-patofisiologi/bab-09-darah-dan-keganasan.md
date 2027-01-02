<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Mengelompokkan anemia berdasarkan ukuran sel dan sebab.
- Menjelaskan penghentian perdarahan dan gangguannya.
- Menjelaskan peran leukosit dan leukemia.
- Menjelaskan bagaimana sel menjadi kanker.
- Menjelaskan sebaran tumor dan efeknya pada tubuh.

## Kasus pembuka

Seorang perempuan berusia tiga puluh delapan tahun merasa lemas berbulan-bulan, pucat, dan sesak saat naik tangga. Ia mengaku haidnya sangat banyak sejak setahun dan sering ingin mengunyah es batu. Hemoglobinnya delapan, dan sel darah merahnya kecil.

Mengapa sel darahnya kecil, apa yang hilang, dan mengapa minum tambah darah saja belum cukup?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Darah dan kanker", "d": "sel dan pembelahan", "anak": [{"t": "Anemia", "d": "kurang Hb", "anak": [{"t": "Pucat"}]}, {"t": "Bekuan", "d": "berdarah atau menyumbat", "anak": [{"t": "Trombosit"}]}, {"t": "Leukosit", "d": "pertahanan", "anak": [{"t": "Leukemia"}]}, {"t": "Kanker", "d": "gen rusak", "anak": [{"t": "Tumor"}]}, {"t": "Sebaran", "d": "metastasis", "anak": [{"t": "Efek"}]}]}}
```

Darah terdiri atas plasma dan sel yang dibuat di **sumsum tulang**. Sel darah punya umur terbatas, sehingga produksi harus terus menyamai kehilangan. Penyakit darah terjadi karena produksi kurang, penghancuran berlebih, kehilangan, atau pembuatan sel yang tidak terkendali.

```visual
{"id": "sel", "jenis": "banding", "judul": "Sel darah", "baris": ["Tugas", "Bila kurang"], "panel": [{"judul": "Eritrosit", "nilai": ["bawa oksigen", "anemia"], "nada": "bad"}, {"judul": "Leukosit", "nilai": ["pertahanan", "mudah infeksi"], "nada": "warn"}, {"judul": "Trombosit", "nilai": ["sumbat luka", "mudah berdarah"], "nada": "info"}]}
```

Bab ini juga membahas **keganasan**, yaitu pertumbuhan sel yang lolos dari aturan tubuh. Leukemia adalah keganasan sel darah, sehingga menjadi jembatan antara kedua tema.

Cara berpikirnya sederhana: tanyakan sel mana yang bermasalah, apakah jumlahnya kurang atau berlebih, dan apakah sebabnya di pabrik (sumsum), di perjalanan (darah), atau di luar (perdarahan, gizi, organ lain).

Ketiga jenis sel berasal dari sel punca yang sama di sumsum. Dari satu sumber itu lahir garis pembentuk sel merah, sel putih, dan trombosit, masing-masing dengan isyarat pertumbuhannya sendiri. Kalau sel punca atau lingkungan sumsum rusak, ketiganya dapat turun sekaligus, keadaan yang disebut pansitopenia dan patut diperiksa segera.

Umur sel juga menentukan seberapa cepat masalah tampak. Trombosit dan neutrofil hidup singkat, sehingga gangguan produksi cepat terlihat sebagai memar atau demam. Sel merah hidup jauh lebih lama, sehingga anemia karena produksi berkurang merambat pelan dan sering tidak disadari.

Sumsum tulang juga membutuhkan bahan dan perintah. Bahannya antara lain besi, vitamin B12, folat, dan protein. Perintahnya datang dari hormon dan faktor pertumbuhan. Kekurangan salah satu akan menurunkan hasil pabrik, walaupun sel puncanya sehat. Karena itu makanan, penyerapan usus, dan fungsi ginjal ikut menentukan kesehatan darah.

Pertanyaan sederhana yang sering membantu adalah sejak kapan keluhan muncul dan apakah ada pemeriksaan darah sebelumnya. Membandingkan hasil lama dan baru menunjukkan apakah penurunan itu mendadak atau sudah berlangsung bertahun-tahun, dan arah perubahannya sering lebih bermakna daripada satu angka tunggal.

## Anemia

```visual
{"id": "anemia", "jenis": "banding", "judul": "Anemia menurut ukuran sel", "baris": ["Contoh sebab"], "panel": [{"judul": "Mikrositik (kecil)", "nilai": ["kurang besi, talasemia"], "nada": "warn"}, {"judul": "Normositik", "nilai": ["perdarahan akut, penyakit kronis"], "nada": "info"}, {"judul": "Makrositik (besar)", "nilai": ["kurang B12 atau folat"], "nada": "bad"}]}
```

**Anemia** adalah hemoglobin di bawah batas sesuai usia dan jenis kelamin. Ia bukan diagnosis akhir, melainkan tanda bahwa ada sesuatu yang harus dicari. Gejalanya berasal dari jaringan yang kekurangan oksigen: lemas, pucat, berdebar, sesak saat aktivitas, pusing, dan sulit berkonsentrasi. Anemia yang berkembang pelan sering ditoleransi, sehingga orang baru datang ketika kadarnya sudah sangat rendah.

```visual
{"id": "besi", "jenis": "alur", "judul": "Anemia kurang besi", "langkah": [{"t": "Asupan kurang atau darah hilang", "d": "", "nada": "warn"}, {"t": "Cadangan habis", "d": "feritin turun", "nada": "warn"}, {"t": "Hb kurang dibuat", "d": "sel kecil pucat", "nada": "bad"}, {"t": "Lemas, sesak saat kerja", "d": "", "nada": "bad"}]}
```

Kekurangan **besi** adalah sebab tersering di dunia. Pada orang dewasa, temuan ini harus memicu pencarian sumber darah yang hilang, seperti haid berlebih, tukak, atau tumor saluran cerna, terutama pada lelaki dan perempuan setelah menopause. Keinginan mengunyah es atau tanah, kuku rapuh, dan sudut bibir pecah dapat menyertai.

```visual
{"id": "kalk_mcv", "jenis": "kalkulator", "judul": "Ukuran sel merah rata-rata", "input": [{"k": "h", "l": "Hematokrit", "v": 30, "u": "%"}, {"k": "e", "l": "Eritrosit", "v": 4, "u": "juta/µL"}], "langkah": [], "hasil": {"l": "MCV", "f": "h*10/e", "u": "fL", "catatan": "Kisaran lazim sekitar 80–100."}, "contoh": [{"nama": "kecil", "nilai": {"h": 24}}]}
```

**Talasemia** adalah kelainan bawaan rantai hemoglobin yang juga menghasilkan sel kecil, tetapi cadangan besinya tidak kurang, bahkan bisa berlebih. Memberi besi terus-menerus tanpa pemeriksaan dapat merugikan. Sebaliknya, kekurangan vitamin B12 atau folat membuat sel besar, dan kekurangan B12 juga dapat merusak saraf.

Anemia juga dapat muncul karena penghancuran berlebih (hemolisis), yang disertai kuning dan urine gelap, serta karena ginjal kurang menghasilkan eritropoietin atau sumsum gagal.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Pucat dan lemas", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Ada perdarahan, memar, atau demam?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Segera periksa darah lengkap", "alasan": "Curiga gangguan sumsum atau perdarahan.", "nada": "bad"}, "c": {"tanya": "Sel kecil?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Nilai besi dan sumber darah hilang", "alasan": "Talasemia bila besi normal.", "nada": "warn"}, "e": {"hasil": "Periksa B12, folat, ginjal", "alasan": "Sesuai gambaran.", "nada": "info"}}}
```

Tubuh beradaptasi terhadap kekurangan sel merah dengan memompa lebih cepat dan melepaskan oksigen lebih mudah ke jaringan. Adaptasi ini menjelaskan mengapa orang dengan anemia menahun masih bisa bekerja, sementara perdarahan mendadak dengan kadar yang sama dapat membuatnya pingsan. Pada lansia atau penderita penyakit jantung, anemia ringan saja dapat memicu nyeri dada atau gagal jantung.

Pada kehamilan, volume plasma bertambah lebih banyak daripada sel merah dan kebutuhan besi meningkat tajam, sehingga anemia sering terjadi dan berpengaruh pada ibu serta bayi. Pemberian tablet tambah darah dan pemeriksaan berkala menjadi bagian perawatan kehamilan.

Hitung retikulosit, yaitu sel merah muda, membantu menebak mekanisme. Bila tinggi, sumsum sedang bekerja mengejar perdarahan atau penghancuran. Bila rendah padahal anemia, pabriknya yang kekurangan bahan atau terganggu.

Membaca anemia sebaiknya dilakukan bertahap. Pertama pastikan memang anemia sesuai batas kelompoknya. Kedua lihat ukuran sel. Ketiga lihat retikulosit. Keempat cari petunjuk dari cerita: pola makan, haid, warna tinja, obat antinyeri, penyakit ginjal, riwayat keluarga, dan operasi lambung atau usus. Dengan urutan ini, pemeriksaan lanjutan dipilih karena ada alasan, bukan dipesan semuanya sekaligus.

Transfusi menyelamatkan pada perdarahan berat atau anemia yang menimbulkan gangguan jantung dan kesadaran. Namun pada anemia menahun yang stabil, mengganti bahan yang kurang lebih aman, sebab transfusi membawa risiko reaksi, kelebihan cairan, dan penumpukan besi bila berulang.

Hemolisis bawaan yang perlu dikenal antara lain kelainan enzim G6PD, di mana obat atau makanan tertentu memicu sel merah pecah mendadak. Pemiliknya perlu daftar pemicu yang harus dihindari dan menunjukkannya saat berobat.

Penyakit menahun seperti radang berkepanjangan, infeksi lama, dan kanker dapat menimbulkan anemia walaupun cadangan besi ada, sebab tubuh menahan besi di gudang agar tidak dipakai kuman. Mengobati penyakit dasarnya lebih berguna daripada menambah besi tanpa arah.

## Gangguan pembekuan

```visual
{"id": "bekuan", "jenis": "skema", "judul": "Tiga tahap menghentikan darah: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"menyempit\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pembuluh</text></g><g data-tip=\"sumbat awal\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Trombosit</text></g><g data-tip=\"jala kuat\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fibrin</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga tahap"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"menyempit\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pembuluh</text></g><g data-tip=\"sumbat awal\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Trombosit</text></g><g data-tip=\"jala kuat\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fibrin</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Refleks pembuluh"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"menyempit\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pembuluh</text></g><g data-tip=\"sumbat awal\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Trombosit</text></g><g data-tip=\"jala kuat\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fibrin</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Menempel dan berkumpul"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"menyempit\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pembuluh</text></g><g data-tip=\"sumbat awal\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Trombosit</text></g><g data-tip=\"jala kuat\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fibrin</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Kaskade faktor"]}]}
```

Saat pembuluh terluka, ia menyempit, **trombosit** menempel dan berkumpul membentuk sumbat awal, lalu kaskade faktor pembekuan menghasilkan jala **fibrin**. Hati membuat sebagian besar faktor, dan beberapa membutuhkan vitamin K. Ada pula sistem yang melarutkan bekuan setelah luka pulih, sehingga tubuh menjaga keseimbangan antara berdarah dan menyumbat.

```visual
{"id": "gangguan", "jenis": "banding", "judul": "Terlalu mudah berdarah atau membeku", "baris": ["Contoh", "Ciri"], "panel": [{"judul": "Trombosit kurang", "nilai": ["demam berdarah, ITP", "bintik, gusi berdarah"], "nada": "warn"}, {"judul": "Faktor kurang", "nilai": ["hemofilia", "perdarahan sendi dalam"], "nada": "bad"}, {"judul": "Terlalu beku", "nilai": ["trombosis vena", "betis bengkak nyeri"], "nada": "bad"}]}
```

Perdarahan akibat trombosit kurang tampak sebagai bintik merah, memar, gusi dan hidung berdarah. Kekurangan faktor, seperti pada **hemofilia**, cenderung menimbulkan perdarahan dalam di sendi dan otot yang timbul beberapa jam setelah benturan. Penyakit hati dan obat pengencer darah juga mengganggu pembekuan.

```visual
{"id": "virchow", "jenis": "pasangan", "judul": "Tiga pemicu bekuan (Virchow)", "pasangan": [{"a": "Aliran lambat", "b": "tirah baring lama"}, {"a": "Dinding rusak", "b": "cedera pembuluh"}, {"a": "Darah mudah beku", "b": "kanker, hamil, pil"}, {"a": "Bahaya", "b": "emboli paru"}, {"a": "Pencegah", "b": "gerak dan obat"}]}
```

**Trombosis** adalah bekuan yang terbentuk di tempat yang salah. Bekuan vena betis dapat lepas ke paru dan menimbulkan sesak mendadak serta nyeri dada, keadaan darurat.

> [!warning] Obat yang mengencerkan darah
> Antinyeri tertentu dan jamu dapat menambah risiko perdarahan pada pemakai antikoagulan.

Pemeriksaan pembekuan membantu memilah letak gangguan. Jumlah trombosit menilai sel, sedangkan waktu protrombin dan waktu tromboplastin parsial menilai jalur faktor. Namun angka normal belum tentu menyingkirkan gangguan fungsi trombosit, misalnya akibat obat antiplatelet.

Demam berdarah adalah contoh yang sering ditemui: trombosit turun dan pembuluh bocor. Yang paling berbahaya sering bukan angka trombositnya, melainkan kebocoran plasma yang memicu syok, sehingga cairan dan tanda bahaya dipantau ketat. Antinyeri seperti ibuprofen dan aspirin dihindari.

Pencegahan bekuan pada pasien rawat inap berisiko meliputi mobilisasi dini, gerakan kaki, cukup cairan, alat penekan, dan obat pencegah bila risiko perdarahannya rendah.

Cerita perdarahan sering lebih tajam daripada satu angka. Tanyakan apakah luka kecil lama berhenti, apakah ada perdarahan banyak sesudah cabut gigi atau melahirkan, apakah haid sangat panjang, dan apakah keluarga mengalami hal serupa. Perdarahan sejak kecil mengarah ke kelainan bawaan, sedangkan yang baru muncul mengarah ke obat, hati, atau penurunan trombosit.

Penyakit von Willebrand adalah kelainan bawaan perdarahan yang cukup sering dan ringan, kadang baru dikenali karena haid berat. Pada gangguan berat yang menghabiskan faktor dan trombosit sekaligus, misalnya pada sepsis, pasien dapat berdarah dan menyumbat bersamaan.

Gejala emboli paru meliputi sesak mendadak, nyeri dada saat menarik napas, batuk darah, denyut cepat, dan pingsan. Keadaan ini tidak boleh ditunggu.

Vitamin K diberikan pada bayi baru lahir karena cadangannya sedikit dan tanpa itu dapat terjadi perdarahan serius, termasuk di otak. Pada orang dewasa, kekurangannya muncul akibat gangguan penyerapan lemak, antibiotik lama, atau asupan sangat buruk.

## Leukosit dan leukemia

**Leukosit** bertugas mempertahankan tubuh. Neutrofil melawan bakteri, limfosit mengurus virus dan memori imun, eosinofil berperan pada parasit dan alergi. Jumlah leukosit tinggi sering berarti infeksi atau radang, bukan kanker.

```visual
{"id": "kalk_anc", "jenis": "kalkulator", "judul": "Neutrofil mutlak", "input": [{"k": "l", "l": "Leukosit", "v": 2000, "u": "/µL"}, {"k": "n", "l": "Neutrofil", "v": 20, "u": "%"}], "langkah": [], "hasil": {"l": "ANC", "f": "l*n/100", "u": "/µL", "catatan": "Di bawah 500 risiko infeksi sangat tinggi."}, "contoh": [{"nama": "aman", "nilai": {"l": 6000, "n": 60}}]}
```

```visual
{"id": "leuk", "jenis": "banding", "judul": "Leukemia", "baris": ["Ciri"], "panel": [{"judul": "Akut", "nilai": ["sel muda, cepat memburuk"], "nada": "bad"}, {"judul": "Kronik", "nilai": ["sel lebih matang, lambat"], "nada": "info"}, {"judul": "Limfoid", "nilai": ["dari garis limfosit"], "nada": "warn"}, {"judul": "Mieloid", "nilai": ["dari garis mieloid"], "nada": "good"}]}
```

Pada **leukemia**, sumsum dipenuhi sel darah putih abnormal yang tidak berfungsi. Ironisnya, jumlah leukosit bisa sangat tinggi tetapi tubuh mudah terinfeksi karena sel sehat terdesak.

```visual
{"id": "gejala_leuk", "jenis": "tahap", "judul": "Sumsum tulang penuh sel ganas", "tahap": [{"label": "1", "judul": "Eritrosit turun", "nada": "warn", "butir": ["pucat lemas"]}, {"label": "2", "judul": "Trombosit turun", "nada": "bad", "butir": ["memar berdarah"]}, {"label": "3", "judul": "Leukosit sehat turun", "nada": "bad", "butir": ["demam infeksi"]}]}
```

Demam berulang, pucat, memar tanpa sebab, nyeri tulang, atau pembesaran kelenjar dan limpa yang menetap perlu diperiksa darah. Pada anak, leukemia limfoblastik akut adalah jenis tersering dan banyak yang dapat disembuhkan bila diobati tuntas.

Leukemia akut biasanya muncul dalam minggu, dengan keluhan yang jelas memburuk. Leukemia kronik sering ditemukan kebetulan dari pemeriksaan darah rutin, saat pasien belum mengeluh. Diagnosis dipastikan dengan pemeriksaan sumsum tulang dan penanda sel, karena jenis yang berbeda diobati berbeda.

Pengobatan keganasan darah dapat menurunkan sel sehat sementara. Saat neutrofil sangat rendah, demam adalah keadaan darurat walaupun pasien tampak baik, sebab tanda infeksi lain dapat tidak muncul.

Limfoma adalah keganasan limfosit yang berawal di kelenjar atau jaringan limfoid. Kelenjar yang membesar tanpa nyeri, menetap berminggu-minggu, disertai demam, keringat malam, atau berat turun perlu diperiksa.

Jumlah leukosit harus dibaca bersama hitung jenisnya. Neutrofil tinggi sering menandai infeksi bakteri atau stres, limfosit tinggi sering pada virus, dan eosinofil tinggi pada alergi atau cacing. Obat steroid juga menaikkan neutrofil tanpa infeksi. Sebaliknya, neutrofil rendah dapat terjadi karena obat, infeksi virus, atau gangguan sumsum.

## Karsinogenesis

```visual
{"id": "kanker", "jenis": "skema", "judul": "Tahap terjadinya kanker: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"DNA rusak\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Inisiasi</text></g><g data-tip=\"sel membelah\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Promosi</text></g><g data-tip=\"makin ganas\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Progresi</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga tahap"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"DNA rusak\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Inisiasi</text></g><g data-tip=\"sel membelah\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Promosi</text></g><g data-tip=\"makin ganas\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Progresi</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "warn", "butir": ["Perubahan gen"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"DNA rusak\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Inisiasi</text></g><g data-tip=\"sel membelah\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Promosi</text></g><g data-tip=\"makin ganas\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Progresi</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Sel terpicu"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"DNA rusak\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Inisiasi</text></g><g data-tip=\"sel membelah\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Promosi</text></g><g data-tip=\"makin ganas\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Progresi</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "bad", "butir": ["Menyerbu"]}]}
```

Sel normal membelah hanya bila diperintah, berhenti bila berdesakan, dan mati bila rusak berat. **Kanker** muncul setelah beberapa kerusakan gen menumpuk sehingga aturan itu hilang: sel terus membelah, menghindari kematian, membentuk pembuluh sendiri, dan menyerbu jaringan sekitar.

```visual
{"id": "gen", "jenis": "banding", "judul": "Gen pengatur pembelahan", "baris": ["Tugas normal", "Bila rusak"], "panel": [{"judul": "Onkogen (dari proto)", "nilai": ["gas pembelahan", "gas macet"], "nada": "bad"}, {"judul": "Penekan tumor", "nilai": ["rem", "rem blong"], "nada": "warn"}, {"judul": "Perbaikan DNA", "nilai": ["memperbaiki", "kesalahan menumpuk"], "nada": "info"}]}
```

```visual
{"id": "karsin", "jenis": "pasangan", "judul": "Pencetus kanker", "pasangan": [{"a": "Rokok", "b": "paru, mulut"}, {"a": "HPV", "b": "serviks"}, {"a": "Hepatitis B", "b": "hati"}, {"a": "Sinar UV", "b": "kulit"}, {"a": "H. pylori", "b": "lambung"}]}
```

Sebagian penyebab dapat dicegah: tidak merokok, vaksin HPV dan hepatitis B, membatasi alkohol, menjaga berat, serta melindungi dari sinar matahari. Skrining serviks dan beberapa jenis lain menemukan perubahan sebelum menjadi ganas.

```visual
{"id": "jinak", "jenis": "banding", "judul": "Jinak atau ganas", "baris": ["Jinak", "Ganas"], "panel": [{"judul": "Batas", "nilai": ["tegas", "tidak tegas"], "nada": "info"}, {"judul": "Tumbuh", "nilai": ["lambat", "sering cepat"], "nada": "warn"}, {"judul": "Sebaran", "nilai": ["tidak", "bisa metastasis"], "nada": "bad"}]}
```

Kepastian jinak atau ganas ditentukan dengan **biopsi**, yaitu pemeriksaan jaringan di bawah mikroskop, bukan dengan meraba atau menebak.

Kanker biasanya memerlukan waktu bertahun-tahun dari kerusakan pertama sampai menjadi tumor yang terlihat. Rentang panjang inilah yang memberi peluang bagi pencegahan dan skrining. Sebagian kecil kanker berkaitan dengan kelainan gen yang diwariskan, sehingga riwayat keluarga dengan kanker pada usia muda patut dibicarakan.

Paparan yang bersifat mutagen merusak DNA secara langsung, sedangkan promotor mendorong sel yang sudah rusak untuk membelah. Radang menahun, seperti pada hepatitis kronik, meningkatkan risiko karena jaringan terus-menerus rusak lalu memperbaiki diri.

Ada pula perubahan yang belum ganas tetapi berisiko, seperti displasia, yaitu sel yang tampak tidak teratur namun belum menembus batas jaringan. Menemukan dan membuang perubahan ini mencegah kanker sebelum terjadi, sebagaimana dilakukan pada pemeriksaan leher rahim dan pengangkatan polip usus. Tidak semua displasia akan menjadi kanker, sehingga tindak lanjutnya disesuaikan dengan derajatnya.

Skrining berarti memeriksa orang tanpa keluhan agar penyakit ditemukan dini. Manfaatnya paling besar bila penyakitnya sering, pemeriksaannya aman, dan ada tindak lanjut yang jelas. Hasil positif pada skrining bukan diagnosis; ia perlu dipastikan sebelum siapa pun menyimpulkan kanker.

## Metastasis dan efek tumor

```visual
{"id": "sebaran", "jenis": "alur", "judul": "Perjalanan metastasis", "langkah": [{"t": "Tumor menembus batas", "d": "", "nada": "warn"}, {"t": "Masuk darah atau limfe", "d": "", "nada": "warn"}, {"t": "Bertahan dan keluar di organ lain", "d": "", "nada": "bad"}, {"t": "Tumbuh koloni baru", "d": "", "nada": "bad"}]}
```

**Metastasis** adalah penyebaran sel kanker ke tempat jauh. Ia sebab utama kematian akibat tumor padat. Stadium menilai ukuran, kelenjar terkena, dan sebaran jauh, lalu menentukan pilihan terapi.

```visual
{"id": "tempat", "jenis": "banding", "judul": "Tempat sebaran lazim", "baris": ["Sering ke"], "panel": [{"judul": "Payudara", "nilai": ["tulang, paru, hati, otak"], "nada": "info"}, {"judul": "Usus besar", "nilai": ["hati, paru"], "nada": "warn"}, {"judul": "Prostat", "nilai": ["tulang"], "nada": "good"}, {"judul": "Paru", "nilai": ["otak, tulang, adrenal"], "nada": "bad"}]}
```

Tumor mengganggu lewat desakan, penyumbatan, perdarahan, dan nyeri. Ia juga dapat menimbulkan penurunan berat dan otot yang tidak dapat dipulihkan hanya dengan makan (**kakeksia**), anemia, bekuan darah, serta gejala jauh akibat zat yang dihasilkannya, misalnya kalsium tinggi.

```visual
{"id": "alarm", "jenis": "pasangan", "judul": "Tanda bahaya kanker", "pasangan": [{"a": "Benjolan menetap", "b": "periksa"}, {"a": "Perdarahan tak wajar", "b": "selidiki"}, {"a": "Berat turun tanpa sebab", "b": "cari penyebab"}, {"a": "Luka tak sembuh", "b": "biopsi"}, {"a": "Perubahan BAB lama", "b": "kolonoskopi"}]}
```

> [!klinis] Jangan menunggu nyeri
> Banyak kanker awal tidak nyeri; benjolan yang menetap tetap harus diperiksa.

Pengobatan kanker dapat berupa operasi, radiasi, kemoterapi, terapi sasaran, terapi hormon, atau imunoterapi, sering digabung. Tujuannya bisa menyembuhkan, mengendalikan, atau meredakan gejala, dan tujuan itu perlu dipahami pasien. Perawatan paliatif yang mengurus nyeri, sesak, mual, dan beban pikiran dapat diberikan sejak awal bersama pengobatan lain, bukan hanya di akhir hidup.

Nyeri punggung baru yang berat pada pasien kanker disertai lemah tungkai atau gangguan buang air dapat berarti sumsum tulang belakang tertekan, keadaan yang harus ditangani dalam hitungan jam.

Penanda tumor di darah dapat membantu memantau pengobatan pada jenis tertentu, tetapi tidak cukup dipakai sendiri untuk menegakkan atau menyingkirkan kanker. Nilai yang naik bisa berasal dari keadaan jinak, dan nilai normal tidak menjamin bebas penyakit.

Nyeri kanker dapat dikendalikan pada sebagian besar pasien dengan obat yang diberikan teratur, termasuk opioid, disertai pencegahan sembelit. Takut ketagihan tidak boleh membuat pasien dibiarkan kesakitan.

Sebagai rangkuman bab ini, darah dan sel tubuh mengikuti aturan jumlah. Terlalu sedikit sel merah membuat jaringan kekurangan oksigen, terlalu sedikit trombosit atau faktor membuat darah tak berhenti, terlalu mudah membeku menyumbat pembuluh, dan pembelahan tanpa rem menjadi keganasan. Mengenali arah penyimpangannya adalah langkah pertama menuju pemeriksaan yang tepat.

## Penerapan: kembali ke pucat dan lemas

Darah yang hilang tiap bulan membawa besi. Cadangan habis, sumsum membuat sel kecil dan pucat, dan jaringan kekurangan oksigen. Tanpa menghentikan sumber kehilangan, tablet besi hanya mengisi ember yang bocor.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: pucat dan lemas", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Perempuan 38 tahun lemas, pucat, haid sangat banyak setahun. Hb 8, sel kecil. Langkah?", "opsi": [{"t": "Pastikan kurang besi, cari sumber, obati keduanya", "ke": "b"}, {"t": "Hanya minum jamu", "ke": "x1"}, {"t": "Langsung transfusi banyak", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Sebab tak tertangani.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Kondisi stabil, tak perlu.", "nada": "bad"}, "b": {"tanya": "Feritin rendah, ditemukan mioma. Lalu?", "opsi": [{"t": "Besi oral benar dan obati mioma", "ke": "c"}, {"t": "Besi seminggu saja", "ke": "x3"}]}, "x3": {"hasil": "Keliru", "alasan": "Cadangan belum pulih.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Lanjutkan hingga cadangan penuh, evaluasi Hb.", "nada": "good"}}}
```

Tablet besi paling baik diserap saat perut kosong, tetapi bila mual boleh bersama makanan ringan. Teh, kopi, susu, dan antasida mengurangi penyerapan, sedangkan vitamin C membantu. Tinja menghitam adalah hal yang biasa selama minum besi. Setelah hemoglobin normal, pengobatan diteruskan beberapa bulan agar cadangan terisi kembali.

Pasien juga diminta mencatat lama dan banyaknya haid, lalu kontrol untuk menilai apakah hemoglobin naik sesuai harapan. Kalau tidak naik, dipikirkan kepatuhan, cara minum yang menghambat serapan, perdarahan yang belum berhenti, gangguan penyerapan di usus, atau diagnosis yang keliru.

## Sudut Dokter

Dokter menafsirkan darah lengkap sebagai satu cerita, mencari sebab di balik anemia, mengenali tanda bahaya, dan menyampaikan kabar kanker dengan jujur, pelan, serta memberi ruang bertanya.

Kunjungan itu juga menjadi kesempatan menanyakan antinyeri yang biasa dibeli sendiri saat haid, sebab sebagian dapat memperberat perdarahan saluran cerna.

Ketika kabar yang disampaikan berat, misalnya kemungkinan keganasan, dokter menanyakan dulu apa yang sudah diketahui pasien, menjelaskan sedikit demi sedikit, lalu menyepakati langkah berikutnya agar pasien tidak pulang hanya membawa rasa takut tanpa rencana.

## Sudut Apoteker

Apoteker mengajarkan cara minum besi, memeriksa interaksi antikoagulan, serta membantu menyiapkan dan memantau kemoterapi termasuk efek mual, penurunan sel darah, dan keamanan penanganan obat.

## Pola kasus high-yield {highyield}

- Sel kecil, haid banyak: kurang besi.
- Sel besar dan kesemutan: kurang B12.
- Sendi bengkak sejak kecil: hemofilia.
- Betis bengkak lalu sesak: emboli.
- Demam, memar, pucat: periksa leukemia.
- Benjolan menetap: biopsi.

## Flashcard {kartu}

- [anemia] Apa penyebab anemia paling sering? :: Kurang zat besi
- [anemia] Apa ukuran sel kurang besi? :: Mikrositik (kecil)
- [anemia] Apa vitamin kurang sel besar? :: B12 atau folat
- [anemia] Apa protein cadangan besi tubuh? :: Feritin (cadangan)
- [anemia] Apa kelainan bawaan rantai hemoglobin? :: Talasemia (bawaan)
- [anemia] Apa hormon ginjal pembuat eritrosit? :: Eritropoietin (EPO)
- [anemia] Apa tanda penghancuran sel merah? :: Kuning urine gelap
- [anemia] Apa keinginan aneh kurang besi? :: Pika (es batu)
- [gangguan pembekuan] Apa sel pembentuk sumbat awal? :: Trombosit (keping darah)
- [gangguan pembekuan] Apa jala penguat bekuan darah? :: Fibrin (protein)
- [gangguan pembekuan] Apa vitamin penting faktor bekuan? :: Vitamin K (hati)
- [gangguan pembekuan] Apa penyakit kurang faktor bekuan? :: Hemofilia (faktor)
- [gangguan pembekuan] Apa organ pembuat faktor bekuan? :: Hati (liver)
- [gangguan pembekuan] Apa tiga pemicu bekuan vena? :: Trias Virchow
- [gangguan pembekuan] Apa komplikasi bekuan vena lepas? :: Emboli paru (darurat)
- [gangguan pembekuan] Apa tanda trombosit sangat rendah? :: Bintik merah (petekie)
- [leukosit dan leukemia] Apa sel utama lawan bakteri? :: Neutrofil (netrofil)
- [leukosit dan leukemia] Apa sel pembawa memori imun? :: Limfosit (B T)
- [leukosit dan leukemia] Apa kanker sel darah putih? :: Leukemia (sumsum)
- [leukosit dan leukemia] Apa jenis tersering pada anak? :: Limfoblastik akut (ALL)
- [leukosit dan leukemia] Apa batas neutrofil risiko berat? :: Di bawah 500
- [leukosit dan leukemia] Apa sel muda leukemia akut? :: Blast (sel muda)
- [leukosit dan leukemia] Apa sel terkait alergi parasit? :: Eosinofil (eosin)
- [leukosit dan leukemia] Apa organ membesar pada leukemia? :: Limpa (kelenjar)
- [karsinogenesis] Apa gen pemicu pembelahan rusak? :: Onkogen (gas)
- [karsinogenesis] Apa gen rem pembelahan sel? :: Penekan tumor (p53)
- [karsinogenesis] Apa pemeriksaan pasti jenis benjolan? :: Biopsi (jaringan)
- [karsinogenesis] Apa virus pemicu kanker serviks? :: HPV (papiloma)
- [karsinogenesis] Apa virus pemicu kanker hati? :: Hepatitis B C
- [karsinogenesis] Apa bakteri terkait kanker lambung? :: Helicobacter pylori
- [karsinogenesis] Apa tahap pertama karsinogenesis sel? :: Inisiasi (DNA rusak)
- [karsinogenesis] Apa pencegah kanker serviks utama? :: Vaksin dan skrining
- [metastasis dan efek tumor] Apa penyebaran kanker jauh disebut? :: Metastasis (sebaran)
- [metastasis dan efek tumor] Apa jalur sebaran selain darah? :: Limfe (getah bening)
- [metastasis dan efek tumor] Apa penurunan berat akibat kanker? :: Kakeksia (otot)
- [metastasis dan efek tumor] Apa penilaian luas penyakit kanker? :: Stadium (TNM)
- [metastasis dan efek tumor] Apa tujuan sebaran kanker prostat? :: Tulang (sering)
- [metastasis dan efek tumor] Apa organ sebaran usus besar? :: Hati (lewat porta)
- [metastasis dan efek tumor] Apa mineral darah bisa naik? :: Kalsium (hiperkalsemia)
- [metastasis dan efek tumor] Apa sifat tumor jinak utama? :: Tidak menyebar jauh
