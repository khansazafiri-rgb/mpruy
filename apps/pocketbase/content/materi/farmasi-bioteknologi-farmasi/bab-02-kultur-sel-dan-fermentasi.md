<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Membedakan sel produsen dan menjelaskan fungsi isi media.
- Menjelaskan fase pertumbuhan dan menghitung pembelahan sederhana.
- Memahami parameter bioreaktor dan cara operasinya.
- Mengurutkan tahap pemanenan dan pemurnian.
- Menjelaskan kendali proses dan pemeriksaan cemaran.

## Kasus pembuka

Di sebuah fasilitas produksi, seorang apoteker bagian mutu mendapat laporan bahwa satu bioreaktor berisi sel mamalia mendadak tampak keruh. Nilai pH turun tajam dalam semalam dan oksigen terlarut anjlok, padahal hari sebelumnya semua normal.

Apa yang paling mungkin terjadi, dan mengapa bets itu tidak boleh diteruskan begitu saja?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Kultur dan fermentasi", "d": "dari sel ke produk murni", "anak": [{"t": "Sel dan media", "d": "makanan sel", "anak": [{"t": "Aseptik"}]}, {"t": "Pertumbuhan", "d": "empat fase", "anak": [{"t": "Kinetika"}]}, {"t": "Bioreaktor", "d": "lingkungan", "anak": [{"t": "Oksigen"}]}, {"t": "Hilir", "d": "pemurnian", "anak": [{"t": "Kromatografi"}]}, {"t": "Kendali", "d": "mutu", "anak": [{"t": "Sensor"}]}]}}
```

Banyak obat modern, mulai dari insulin sampai antibodi, tidak dibuat melalui sintesis kimia biasa, melainkan oleh sel hidup. Sel menjadi pabrik kecil yang merangkai protein panjang dengan lipatan yang rumit. Tugas teknologi bioproses adalah menyediakan lingkungan yang membuat pabrik itu bekerja konsisten, lalu mengambil produknya dalam keadaan murni.

Karena produk berasal dari makhluk hidup, sedikit perubahan pada kondisi dapat mengubah mutu. Itulah sebabnya dalam bidang ini berlaku ungkapan bahwa **proses menentukan produk**.

```visual
{"id": "alur_p", "jenis": "skema", "judul": "Perjalanan produk: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"menumbuhkan sel\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hulu</text></g><g data-tip=\"pisahkan sel\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Panen</text></g><g data-tip=\"memurnikan\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hilir</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga tahap"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"menumbuhkan sel\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hulu</text></g><g data-tip=\"pisahkan sel\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Panen</text></g><g data-tip=\"memurnikan\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hilir</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Tahap hulu"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"menumbuhkan sel\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hulu</text></g><g data-tip=\"pisahkan sel\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Panen</text></g><g data-tip=\"memurnikan\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hilir</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Tahap panen"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"menumbuhkan sel\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hulu</text></g><g data-tip=\"pisahkan sel\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Panen</text></g><g data-tip=\"memurnikan\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hilir</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Tahap hilir"]}]}
```

Seluruh rangkaian biasanya dibagi menjadi tahap **hulu** untuk memperbanyak sel dan membentuk produk, tahap panen untuk memisahkan sel dari cairan, serta tahap **hilir** untuk memurnikan dan memformulasikan.

Perbedaan dengan obat sintetis perlu dipahami sejak awal. Molekul obat kecil dibuat lewat reaksi kimia yang hasilnya dapat digambarkan dengan tepat, sedangkan protein berukuran ribuan kali lebih besar dan dapat memiliki banyak variasi halus pada lipatan serta gugus gulanya. Variasi itu tidak selalu berbahaya, tetapi harus dikenali dan dijaga dalam batas yang sama dari bets ke bets.

Kata fermentasi dalam industri dipakai luas untuk pertumbuhan mikroorganisme di tangki, baik dengan maupun tanpa oksigen. Dalam pelajaran biokimia, fermentasi punya arti lebih sempit, yaitu penguraian tanpa oksigen. Perhatikan konteks soal agar tidak tertukar.

Memahami alur dari sel sampai vial membantu tenaga kefarmasian menjawab pertanyaan praktis, misalnya mengapa produk biologi mahal, mengapa harus disimpan dingin, mengapa tidak boleh dikocok keras, dan mengapa penggantian antarproduk perlu pertimbangan.

Bab ini tidak menuntut kita menjadi insinyur proses. Yang perlu dikuasai adalah logika dasarnya: sel butuh makanan dan lingkungan yang cocok, pertumbuhannya mengikuti pola yang dapat diperkirakan, produknya harus dipisahkan dari ribuan zat lain, dan setiap langkah perlu dibuktikan menghasilkan mutu yang sama.

## Jenis kultur dan media

```visual
{"id": "sel", "jenis": "banding", "judul": "Pilihan sel produsen", "baris": ["Ciri"], "panel": [{"judul": "Bakteri", "nilai": ["cepat, murah, tanpa glikosilasi lengkap"], "nada": "info"}, {"judul": "Ragi", "nilai": ["cepat, glikosilasi berbeda"], "nada": "info"}, {"judul": "Sel mamalia", "nilai": ["lambat, glikosilasi mirip manusia"], "nada": "good"}]}
```

**Bakteri** seperti Escherichia coli tumbuh sangat cepat dan murah, cocok untuk protein kecil yang tidak memerlukan penambahan gula. Produknya kadang terkumpul sebagai gumpalan tak aktif di dalam sel sehingga harus dilipat ulang. **Ragi** tumbuh cepat, mampu mengeluarkan protein ke cairan, tetapi pola gulanya berbeda dari manusia. **Sel mamalia** seperti sel ovarium hamster Cina tumbuh lambat dan mahal, tetapi menghasilkan pola glikosilasi yang mendekati manusia.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Produk berupa protein dengan glikosilasi mirip manusia. Sel produsen?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Perlu glikosilasi kompleks?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Sel mamalia", "alasan": "Lebih mahal, mutu glikan sesuai.", "nada": "good"}, "c": {"tanya": "Protein kecil sederhana?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Bakteri", "alasan": "Cepat dan murah.", "nada": "good"}, "e": {"hasil": "Pertimbangkan ragi", "alasan": "Lipatan dan sekresi lebih baik.", "nada": "info"}}}
```

Kultur juga dibedakan menurut cara sel tumbuh. Kultur **suspensi** membiarkan sel melayang di cairan dan mudah diperbesar skalanya. Kultur **lekat** memerlukan permukaan untuk menempel, sehingga luas permukaan menjadi pembatas.

Sel produsen disimpan dalam **bank sel** bertingkat. Bank induk dibuat sekali dan diuji ketat, lalu bank kerja dibuat darinya. Cara ini menjaga setiap bets berawal dari sel yang sama dan mencegah perubahan akibat pemindahan berulang.

```visual
{"id": "media", "jenis": "pasangan", "judul": "Isi media dan fungsinya", "pasangan": [{"a": "Glukosa", "b": "sumber energi"}, {"a": "Asam amino", "b": "bahan protein"}, {"a": "Vitamin", "b": "kofaktor enzim"}, {"a": "Garam", "b": "tekanan osmotik"}, {"a": "Dapar", "b": "menjaga pH"}]}
```

Media menyediakan sumber karbon dan nitrogen, vitamin, garam, serta unsur renik. Dulu serum sapi sering ditambahkan pada kultur sel mamalia, tetapi media tanpa serum kini lebih disukai karena komposisinya lebih pasti dan risiko cemaran dari hewan lebih kecil.

```visual
{"id": "aseptik", "jenis": "alur", "judul": "Kerja aseptik", "langkah": [{"t": "Sterilkan alat dan media", "d": "", "nada": "info"}, {"t": "Bekerja di aliran udara bersih", "d": "", "nada": "good"}, {"t": "Batasi wadah terbuka", "d": "", "nada": "warn"}, {"t": "Periksa cemaran berkala", "d": "", "nada": "info"}]}
```

Teknik **aseptik** penting karena bakteri dan jamur tumbuh jauh lebih cepat daripada sel mamalia dan segera menguasai kultur. Mikoplasma lebih licik karena tidak membuat cairan keruh, sehingga harus diperiksa secara khusus.

Memilih sel produsen adalah keputusan yang menimbang beberapa hal sekaligus: apakah protein memerlukan gula, berapa besar molekulnya, berapa banyak yang dibutuhkan, berapa biaya yang dapat diterima, dan cemaran apa yang mungkin terbawa. Tidak ada satu sel yang terbaik untuk semua produk. Insulin, misalnya, dapat dibuat dengan bakteri atau ragi karena tidak memerlukan gula, sedangkan banyak antibodi dibuat pada sel mamalia.

Media dipilih sesuai sel. Bakteri dapat tumbuh pada media sederhana berisi garam dan glukosa, atau media kaya berisi ekstrak ragi dan pepton. Sel mamalia lebih manja dan memerlukan campuran lengkap dengan banyak asam amino, vitamin, lipid, dan faktor pertumbuhan. Tekanan osmotik, pH, dan suhu harus dijaga dalam rentang sempit.

Setiap bahan baku diperiksa mutunya. Perubahan pemasok bahan media sekecil apa pun dapat memengaruhi pertumbuhan atau pola gula protein, sehingga perubahan seperti itu harus dikelola secara resmi, dievaluasi, dan didokumentasikan sebelum dipakai rutin.

Kultur awal diperbesar bertahap, dari satu botol beku ke labu kecil, ke labu besar, lalu tangki benih, dan akhirnya tangki produksi. Setiap pemindahan menjaga sel tetap dalam fase tumbuh aktif agar tidak kehilangan tenaga dan tidak memperpanjang fase adaptasi.

Bank sel disimpan sangat dingin, biasanya dalam nitrogen cair, dan dicatat jumlah botolnya. Sebelum dipakai, bank diuji identitasnya serta bebas dari mikoplasma, bakteri, jamur, dan virus yang relevan. Bila identitas sel salah atau bank tercemar, semua bets turunannya ikut bermasalah.

Satu pertanyaan sederhana sering membantu saat belajar: tahap mana yang sedang dibahas, hulu atau hilir. Dari jawabannya, tujuan dan masalah yang mungkin muncul menjadi lebih mudah ditebak.

## Kinetika pertumbuhan

```visual
{"id": "fase", "jenis": "pasangan", "judul": "Fase pertumbuhan", "pasangan": [{"a": "Lag", "b": "sel beradaptasi"}, {"a": "Eksponensial", "b": "pembelahan cepat"}, {"a": "Stasioner", "b": "tambah sama dengan mati"}, {"a": "Kematian", "b": "jumlah hidup turun"}]}
```

Pada kultur tertutup, jumlah sel melewati fase **lag**, eksponensial, stasioner, dan kematian. Pada fase lag sel menyesuaikan diri dan menyiapkan enzim. Pada fase eksponensial sel membelah dengan laju tetap. Fase stasioner muncul saat nutrisi menipis atau hasil buangan menumpuk.

Selama fase eksponensial, jumlah sel berlipat dua setiap **waktu generasi**. Setelah k kali pembelahan, jumlah sel menjadi jumlah awal dikali dua pangkat k. Waktu generasi bakteri dapat sekitar dua puluh menit pada kondisi ideal, sedangkan sel mamalia sekitar satu hari.

```visual
{"id": "kalk_ganda", "jenis": "kalkulator", "judul": "Jumlah sel setelah pembelahan", "input": [{"k": "n", "l": "Sel awal (juta)", "v": 2, "u": ""}, {"k": "k", "l": "Kali membelah", "v": 3, "u": ""}], "langkah": [], "hasil": {"l": "Sel", "f": "n*pow(2,k)", "u": "juta", "catatan": "Fase eksponensial."}, "contoh": [{"nama": "lain", "nilai": {"n": 1, "k": 5}}]}
```

Kurva pertumbuhan membantu menentukan kapan memberi makan tambahan dan kapan memanen. Memanen terlalu awal memberi sel sedikit dan produk sedikit, sedangkan memanen terlambat membuat banyak sel mati dan melepaskan enzim pemecah protein.

```visual
{"id": "metab", "jenis": "banding", "judul": "Metabolit", "baris": ["Kapan muncul"], "panel": [{"judul": "Primer", "nilai": ["seiring pertumbuhan"], "nada": "info"}, {"judul": "Sekunder", "nilai": ["sering di fase stasioner"], "nada": "warn"}]}
```

Produk yang terbentuk seiring pertumbuhan disebut berkaitan dengan pertumbuhan, sedangkan banyak antibiotik alami merupakan metabolit sekunder yang terutama muncul saat pertumbuhan melambat. Pemahaman ini menentukan strategi waktu pemberian nutrisi.

Hasil buangan seperti **laktat** dan amonia menghambat pertumbuhan sel mamalia. Pemberian glukosa sedikit demi sedikit dapat menekan penumpukan laktat dibanding memberikan semuanya di awal.

Kepadatan sel diukur dengan menghitung di bawah mikroskop, dengan alat penghitung otomatis, atau pada bakteri dengan kekeruhan menggunakan spektrofotometer. Kekeruhan mencakup sel hidup dan mati, sehingga hitung sel hidup memerlukan cara lain, misalnya pewarnaan yang hanya masuk ke sel yang membrannya rusak.

Viabilitas, yaitu persentase sel hidup, menjadi tanda kesehatan kultur. Penurunan viabilitas menandakan kondisi memburuk dan membantu menentukan saat panen. Bila viabilitas terlalu rendah, isi sel yang pecah menambah beban pemurnian dan dapat merusak produk.

Pertumbuhan eksponensial tidak dapat berlangsung selamanya di tangki tertutup. Pada suatu titik, satu faktor menjadi pembatas, entah sumber karbon, asam amino tertentu, oksigen, atau penumpukan hasil buangan. Mengenali faktor pembatas adalah inti dari perbaikan proses.

Suhu dan pH yang bergeser sedikit dapat mengubah laju tumbuh, lipatan protein, serta pola gulanya. Sebagian proses sengaja menurunkan suhu setelah sel cukup banyak agar sel berhenti membelah dan lebih banyak memakai tenaga untuk membuat produk. Keputusan seperti ini diperoleh dari percobaan terencana, bukan tebakan.

## Bioreaktor

```visual
{"id": "mode", "jenis": "banding", "judul": "Cara mengoperasikan", "baris": ["Pemasukan", "Panen"], "panel": [{"judul": "Batch", "nilai": ["sekali di awal", "di akhir"], "nada": "info"}, {"judul": "Fed-batch", "nilai": ["ditambah bertahap", "di akhir"], "nada": "good"}, {"judul": "Kontinu", "nilai": ["terus masuk", "terus keluar"], "nada": "warn"}]}
```

Pada cara **batch**, semua media dimasukkan di awal dan produk dipanen di akhir. Pada **fed-batch**, nutrisi ditambahkan bertahap sehingga sel hidup lebih lama dan produk lebih banyak, cara yang sangat umum untuk antibodi. Pada cara kontinu atau perfusi, media segar masuk terus dan cairan keluar terus, sementara sel dapat ditahan di dalam.

```visual
{"id": "reaktor", "jenis": "hierarki", "judul": "Parameter bioreaktor", "akar": {"t": "Bioreaktor", "d": "lingkungan terkendali", "anak": [{"t": "Suhu", "d": "jaket", "anak": []}, {"t": "pH", "d": "asam basa", "anak": []}, {"t": "Oksigen", "d": "aerasi", "anak": []}, {"t": "Aduk", "d": "pencampuran", "anak": []}, {"t": "Busa", "d": "antibusa", "anak": []}]}}
```

Bioreaktor tangki berpengaduk mengatur suhu, pH, oksigen, pengadukan, dan busa. Sel mamalia tidak berdinding sehingga rentan rusak oleh geseran pengaduk dan pecahnya gelembung, maka pengadukan dibuat lembut dan dapat ditambahkan bahan pelindung.

```visual
{"id": "oksigen", "jenis": "alur", "judul": "Menjaga oksigen terlarut", "langkah": [{"t": "Ukur oksigen", "d": "", "nada": "info"}, {"t": "Naikkan aliran udara", "d": "", "nada": "warn"}, {"t": "Naikkan kecepatan aduk", "d": "", "nada": "warn"}, {"t": "Jaga sel dari geseran", "d": "", "nada": "good"}]}
```

Oksigen sukar larut dalam air dan cepat habis dipakai sel, sehingga sering menjadi pembatas saat kepadatan sel tinggi. Pemindahan oksigen ditingkatkan dengan aliran udara, ukuran gelembung yang kecil, pengadukan, atau gas yang kaya oksigen.

Saat memperbesar skala dari labu ke tangki ribuan liter, perbandingan luas permukaan terhadap volume mengecil. Pencampuran, pembuangan panas, dan pemindahan gas menjadi lebih sulit, sehingga kondisi yang berhasil di skala kecil harus diuji ulang. Bioreaktor sekali pakai berbahan plastik mengurangi kebutuhan pencucian dan risiko cemaran silang.

Selain bejana berpengaduk, dikenal pula bejana angkat udara yang mengaduk dengan gelembung, serta sistem goyang berkantong plastik untuk skala benih. Pemilihan ditentukan oleh kepekaan sel, kebutuhan oksigen, dan skala yang diinginkan.

Pengendalian busa penting karena busa dapat menyumbat saringan udara keluar, membawa sel keluar dari cairan, dan membuka jalan bagi cemaran. Bahan antibusa dipakai secukupnya karena sisa bahan itu harus disingkirkan pada tahap hilir.

Udara yang masuk ke tangki disaring dengan filter steril, dan udara keluar juga disaring agar mikroorganisme produksi tidak lepas ke lingkungan. Tangki baja dibersihkan dan disterilkan dengan uap di antara bets, lalu hasil pembersihannya dibuktikan lewat pemeriksaan.

Pada perfusi, kepadatan sel bisa sangat tinggi dan produk yang tidak stabil cepat dikeluarkan sebelum rusak. Imbalannya, sistemnya lebih rumit, memakai banyak media, dan risiko cemaran meningkat karena berlangsung lama.

## Pemanenan dan pemurnian

```visual
{"id": "panen", "jenis": "banding", "judul": "Cara memisahkan sel", "baris": ["Catatan"], "panel": [{"judul": "Sentrifugasi", "nilai": ["gaya putar"], "nada": "info"}, {"judul": "Filtrasi membran", "nilai": ["ukuran pori"], "nada": "info"}, {"judul": "Pemecahan sel", "nilai": ["bila produk di dalam"], "nada": "warn"}]}
```

Bila produk dikeluarkan ke cairan, sel cukup dipisahkan dengan sentrifugasi atau filtrasi. Bila produk berada di dalam sel, sel dipecah lebih dulu, sehingga cairan mengandung jauh lebih banyak cemaran yang harus disingkirkan.

```visual
{"id": "kromatografi", "jenis": "pasangan", "judul": "Jenis kromatografi", "pasangan": [{"a": "Afinitas", "b": "ikatan spesifik"}, {"a": "Penukar ion", "b": "muatan"}, {"a": "Eksklusi ukuran", "b": "besar molekul"}, {"a": "Interaksi hidrofobik", "b": "sifat tak suka air"}]}
```

Kromatografi adalah tulang punggung pemurnian. Pada antibodi, **protein A** dipakai untuk menangkap antibodi dari cairan panen melalui ikatan spesifik. Penukar ion memisahkan berdasarkan muatan, sedangkan eksklusi ukuran memisahkan gumpalan dari bentuk tunggal.

```visual
{"id": "hilir", "jenis": "alur", "judul": "Urutan hilir umum", "langkah": [{"t": "Klarifikasi", "d": "", "nada": "info"}, {"t": "Penangkapan", "d": "", "nada": "good"}, {"t": "Pemolesan", "d": "", "nada": "warn"}, {"t": "Filtrasi steril dan formulasi", "d": "", "nada": "info"}]}
```

Urutan yang lazim ialah klarifikasi, penangkapan, pemolesan, penyingkiran virus, lalu pemekatan dan penggantian dapar dengan ultrafiltrasi, dan diakhiri filtrasi steril. Setiap tahap kehilangan sebagian produk, sehingga jumlah tahap perlu seimbang antara kemurnian dan rendemen.

```visual
{"id": "kalk_hasil", "jenis": "kalkulator", "judul": "Rendemen pemurnian", "input": [{"k": "a", "l": "Produk awal", "v": 1000, "u": "mg"}, {"k": "b", "l": "Produk akhir", "v": 600, "u": "mg"}], "langkah": [], "hasil": {"l": "Rendemen", "f": "b*100/a", "u": "%", "catatan": "Dari awal."}, "contoh": [{"nama": "lain", "nilai": {"a": 500, "b": 400}}]}
```

Rendemen total adalah hasil kali rendemen tiap tahap. Lima tahap dengan rendemen masing-masing sembilan puluh persen hanya menyisakan sekitar lima puluh sembilan persen.

```visual
{"id": "kalk_titer", "jenis": "kalkulator", "judul": "Total produk", "input": [{"k": "t", "l": "Kadar", "v": 3, "u": "g/L"}, {"k": "v", "l": "Volume", "v": 200, "u": "L"}], "langkah": [], "hasil": {"l": "Total", "f": "t*v", "u": "g", "catatan": "Sebelum hilir."}, "contoh": [{"nama": "lain", "nilai": {"t": 5, "v": 1000}}]}
```

Protein terapeutik umumnya tidak tahan pemanasan sehingga tidak disterilkan dengan autoklaf. Sterilitas dicapai dengan filter berpori sangat kecil dan pengisian secara aseptik.

Rancangan pemurnian memanfaatkan perbedaan antara produk dan cemaran dalam ukuran, muatan, sifat hidrofobik, dan afinitas. Tahap yang memakai sifat berbeda saling melengkapi, sehingga cemaran yang lolos dari satu tahap tertahan di tahap berikutnya.

Penyingkiran virus pada produk dari sel mamalia memakai beberapa cara yang mekanismenya berbeda, misalnya inaktivasi pada pH rendah, pelarut dan deterjen, serta filtrasi nano. Pemakaian beberapa cara sekaligus memberi jaminan berlapis.

Pada tahap akhir, produk ditempatkan dalam dapar dan bahan pelindung yang menjaga kestabilan, lalu disaring steril dan diisikan ke wadah. Selama seluruh hilir, suhu, waktu tunggu, dan pengadukan dibatasi agar protein tidak menggumpal atau terurai.

Produk yang menggumpal perlu disingkirkan karena gumpalan protein dapat memicu respons imun pada pasien dan menurunkan khasiat. Karena itu kemurnian tidak hanya berarti bebas zat asing, tetapi juga bebas bentuk produk yang rusak.

## Kendali proses

```visual
{"id": "kendali_s", "jenis": "skema", "judul": "Lingkar kendali proses: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"membaca nilai\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sensor</text></g><g data-tip=\"membandingkan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pengendali</text></g><g data-tip=\"mengoreksi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Aktuator</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga bagian"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"membaca nilai\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sensor</text></g><g data-tip=\"membandingkan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pengendali</text></g><g data-tip=\"mengoreksi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Aktuator</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Ukur"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"membaca nilai\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sensor</text></g><g data-tip=\"membandingkan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pengendali</text></g><g data-tip=\"mengoreksi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Aktuator</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Bandingkan"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"membaca nilai\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sensor</text></g><g data-tip=\"membandingkan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pengendali</text></g><g data-tip=\"mengoreksi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Aktuator</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Koreksi"]}]}
```

Kendali proses memakai sensor untuk suhu, pH, dan oksigen terlarut, ditambah pengambilan contoh untuk kepadatan sel, viabilitas, glukosa, dan laktat. Pengendali membandingkan nilai dengan target lalu memerintahkan koreksi, misalnya menambah basa bila pH turun.

Pendekatan **quality by design** menentukan lebih dulu sifat mutu kritis produk, lalu mencari parameter proses yang memengaruhinya dan menetapkan rentang yang aman. Dengan cara ini mutu dibangun ke dalam proses, bukan hanya diuji di ujung.

```visual
{"id": "cemar", "jenis": "pasangan", "judul": "Cemaran dan pemeriksaannya", "pasangan": [{"a": "Mikroba", "b": "uji sterilitas"}, {"a": "Endotoksin", "b": "uji LAL"}, {"a": "DNA sel inang", "b": "uji kuantitatif"}, {"a": "Protein inang", "b": "uji imunologi"}, {"a": "Virus", "b": "uji dan tahap penyingkiran"}]}
```

Produk akhir diperiksa identitas, kemurnian, potensi, sterilitas, **endotoksin**, serta sisa protein dan DNA sel inang. Endotoksin berasal dari dinding bakteri Gram negatif dan dapat menimbulkan demam sampai syok, sehingga dibatasi ketat dan diuji antara lain dengan uji LAL.

Setiap penyimpangan dicatat dan diselidiki. Catatan bets yang lengkap memungkinkan penelusuran bila kelak ditemukan masalah pada pasien.

> [!klinis] Endotoksin
> Produk suntik yang steril belum tentu bebas endotoksin, karena sisa dinding bakteri mati tetap dapat menimbulkan demam.

> [!warning] Kultur tercemar
> Bets produksi yang tercemar tidak diselamatkan dengan antibiotik.

Validasi menunjukkan bahwa proses menghasilkan mutu yang diharapkan secara berulang, bukan sekali saja. Pabrik juga memantau kecenderungan data dari bets ke bets, sehingga pergeseran pelan dapat diperbaiki sebelum menghasilkan produk di luar batas.

Perubahan proses setelah produk beredar memerlukan studi pembanding untuk menunjukkan bahwa mutu, keamanan, dan khasiatnya tetap sebanding.

Dokumentasi yang rapi dan jujur adalah bagian dari mutu. Nilai yang tidak sesuai tidak boleh dihapus atau diulang diam-diam sampai tampak baik, karena keputusan pelepasan bets harus didasarkan pada seluruh data.

Petugas juga perlu dilatih berulang, karena sebagian besar cemaran berkaitan dengan cara kerja manusia, bukan dengan alatnya.

## Penerapan: kembali ke bioreaktor keruh

Kekeruhan mendadak, pH turun, dan oksigen anjlok paling sesuai dengan cemaran bakteri yang tumbuh cepat dan memakan oksigen serta membentuk asam. Tindakan: hentikan bets, tangani sesuai prosedur, konfirmasi jenis cemaran, telusuri sumbernya, dan catat sebagai penyimpangan.

Menambahkan antibiotik lalu meneruskan produksi tidak dapat diterima. Sisa mikroba, toksin, dan enzimnya dapat mencemari produk, dan mutu tidak lagi bisa dijamin.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: kultur keruh", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Kultur sel mamalia mendadak keruh dan pH turun tajam. Dugaan?", "opsi": [{"t": "Kontaminasi bakteri", "ke": "b"}, {"t": "Sel tumbuh luar biasa baik", "ke": "x1"}]}, "x1": {"hasil": "Keliru", "alasan": "Perubahan mendadak patut dicurigai.", "nada": "bad"}, "b": {"tanya": "Tindakan?", "opsi": [{"t": "Hentikan, singkirkan sesuai prosedur, telusuri sumber", "ke": "c"}, {"t": "Tambah antibiotik lalu lanjut produksi", "ke": "x2"}]}, "x2": {"hasil": "Tidak tepat", "alasan": "Bets produksi tercemar tidak boleh dipakai.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Dokumentasikan penyimpangan.", "nada": "good"}}}
```

Penyelidikan yang baik menanyakan kapan perubahan pertama terlihat, siapa yang mengambil contoh, sambungan mana yang dibuka, apakah filter udara utuh, dan apakah bank sel serta media lolos uji. Tujuannya menemukan penyebab agar tidak berulang, bukan mencari siapa yang disalahkan.

## Sudut Dokter

Dokter perlu memahami bahwa obat biologi yang berbeda pabrik dapat memiliki sedikit perbedaan, sehingga nama produk dan nomor bets sebaiknya dicatat saat diberikan kepada pasien.

Pencatatan nomor bets juga memudahkan penarikan produk dengan cepat dan tepat sasaran bila suatu saat ditemukan masalah mutu.

Komunikasi yang jelas antara bagian produksi, mutu, dan klinik mempercepat tindakan bila ada keluhan dari pasien.

## Sudut Apoteker

Apoteker berperan dalam penjaminan mutu, penelaahan catatan bets, penyimpanan sesuai suhu, dan pelaporan kejadian tidak diinginkan beserta nomor bets.

Saat menyiapkan produk biologi di rumah sakit, ikuti petunjuk pelarutan, hindari pengocokan keras, jaga rantai dingin, dan catat waktu penyiapan serta batas pakainya.

## Pola kasus high-yield {highyield}

- Glikosilasi mirip manusia: sel mamalia.
- Fase eksponensial: pembelahan tetap.
- Fed-batch umum untuk antibodi.
- Protein A menangkap antibodi.
- Endotoksin dari bakteri Gram negatif.
- Sterilisasi protein dengan filtrasi.

## Flashcard {kartu}

- [jenis kultur dan media] Apa sel dengan glikosilasi mirip manusia? :: Sel mamalia
- [jenis kultur dan media] Apa kelebihan utama bakteri produsen? :: Cepat tumbuh dan murah
- [jenis kultur dan media] Apa kekurangan pola gula ragi? :: Berbeda dari manusia
- [jenis kultur dan media] Apa sel mamalia yang sering dipakai? :: Sel ovarium hamster Cina
- [jenis kultur dan media] Apa fungsi dapar dalam media? :: Menjaga nilai pH
- [jenis kultur dan media] Apa alasan media tanpa serum? :: Komposisi pasti, cemaran kecil
- [jenis kultur dan media] Apa cemaran yang tidak mengeruhkan media? :: Mikoplasma
- [jenis kultur dan media] Apa tujuan bank sel bertingkat? :: Awal tiap bets konsisten
- [kinetika pertumbuhan] Apa fase saat sel beradaptasi? :: Fase lag
- [kinetika pertumbuhan] Apa fase dengan pembelahan laju tetap? :: Fase eksponensial
- [kinetika pertumbuhan] Apa arti fase stasioner kultur? :: Tambah sama dengan mati
- [kinetika pertumbuhan] Apa rumus sel setelah k pembelahan? :: Awal kali dua pangkat k
- [kinetika pertumbuhan] Apa waktu generasi bakteri cepat? :: Sekitar dua puluh menit
- [kinetika pertumbuhan] Apa buangan penghambat sel mamalia? :: Laktat dan amonia
- [kinetika pertumbuhan] Apa jenis metabolit antibiotik alami? :: Metabolit sekunder
- [kinetika pertumbuhan] Apa akibat panen terlalu lambat? :: Sel mati, enzim terlepas
- [bioreaktor] Apa cara operasi nutrisi bertahap? :: Fed-batch
- [bioreaktor] Apa cara dengan media masuk terus? :: Kontinu atau perfusi
- [bioreaktor] Apa alasan aduk lembut sel mamalia? :: Rentan rusak oleh geseran
- [bioreaktor] Apa gas yang sering jadi pembatas? :: Oksigen terlarut
- [bioreaktor] Apa cara menaikkan pindah oksigen? :: Gelembung kecil dan pengadukan
- [bioreaktor] Apa masalah saat memperbesar skala? :: Campur, panas, gas sulit
- [bioreaktor] Apa keuntungan bioreaktor sekali pakai? :: Cemaran silang berkurang
- [bioreaktor] Apa pengatur suhu pada tangki? :: Jaket pemanas pendingin
- [pemanenan dan pemurnian] Apa cara memisahkan sel dengan putaran? :: Sentrifugasi
- [pemanenan dan pemurnian] Apa penangkap antibodi yang khas? :: Kromatografi protein A
- [pemanenan dan pemurnian] Apa dasar pemisahan penukar ion? :: Perbedaan muatan
- [pemanenan dan pemurnian] Apa pemisah gumpalan dari bentuk tunggal? :: Eksklusi ukuran
- [pemanenan dan pemurnian] Apa guna ultrafiltrasi dan diafiltrasi? :: Memekatkan dan ganti dapar
- [pemanenan dan pemurnian] Apa cara sterilisasi produk protein? :: Filtrasi membran steril
- [pemanenan dan pemurnian] Apa rumus rendemen total proses? :: Hasil kali tiap tahap
- [pemanenan dan pemurnian] Apa tahap tambahan produk intraseluler? :: Pemecahan sel
- [kendali proses] Apa pendekatan membangun mutu sejak desain? :: Quality by design
- [kendali proses] Apa parameter sensor yang umum? :: Suhu, pH, oksigen
- [kendali proses] Apa uji endotoksin yang dikenal? :: Uji LAL
- [kendali proses] Apa bagian bakteri asal endotoksin? :: Dinding Gram negatif
- [kendali proses] Apa koreksi bila pH turun? :: Menambah basa
- [kendali proses] Apa sisa sel inang yang diperiksa? :: Protein dan DNA
- [kendali proses] Apa yang dilakukan saat penyimpangan? :: Catat dan selidiki
- [kendali proses] Apa yang dicatat saat obat biologi diberikan? :: Nama produk dan bets
