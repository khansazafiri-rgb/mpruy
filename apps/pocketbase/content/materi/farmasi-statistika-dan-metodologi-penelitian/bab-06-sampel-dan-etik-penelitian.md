<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Membedakan populasi sasaran, populasi terjangkau, dan sampel.
- Memilih teknik sampling yang sesuai.
- Menyebut faktor yang menentukan besar sampel.
- Menerapkan prinsip etik penelitian.
- Menjaga persetujuan dan kerahasiaan peserta.

## Kasus pembuka

Seorang dosen membagikan kuesioner tentang kebiasaan belajar di kelasnya sendiri dan meminta semua mahasiswa mengisinya sebelum pulang, dengan nama tercantum.

Adakah yang perlu diperbaiki sebelum data itu dikumpulkan?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Sampel dan etik", "d": "siapa dan bagaimana", "anak": [{"t": "Populasi", "d": "sasaran", "anak": [{"t": "kriteria"}]}, {"t": "Teknik", "d": "acak", "anak": [{"t": "strata"}]}, {"t": "Besar", "d": "hitung", "anak": [{"t": "kuasa"}]}, {"t": "Etik", "d": "tiga prinsip", "anak": [{"t": "komite"}]}, {"t": "Rahasia", "d": "persetujuan", "anak": [{"t": "data"}]}]}}
```

Penelitian yang hasilnya dapat dipercaya harus memenuhi dua hal sekaligus: pesertanya dipilih dengan cara yang memungkinkan kesimpulan diperluas, dan mereka diperlakukan dengan hormat serta dilindungi. Bab ini membahas keduanya.

Rancangan dan statistik yang sudah dipelajari tidak banyak berarti bila sampelnya tidak mewakili, terlalu sedikit untuk menjawab pertanyaan, atau dikumpulkan dengan cara yang merugikan orang. Karena itu keputusan tentang siapa, berapa, dan bagaimana harus dibuat sebelum satu data pun diambil.

Urutan pembahasannya mengikuti urutan yang dilalui peneliti: menentukan populasi, memilih cara mengambil sampel, menghitung jumlahnya, menilai aspek etik, lalu meminta persetujuan dan menjaga rahasia.

Bayangkan ingin mengetahui rasa sup dalam panci besar. Satu sendok sudah cukup bila sup diaduk rata, tetapi bila garamnya mengendap di dasar, sendok dari permukaan akan menipu berapa kali pun diulang. Sampling adalah soal mengaduk dan mengambil sendok dengan cara yang adil.

Perhatikan bahwa cara mengambil lebih menentukan daripada banyaknya. Sepuluh ribu jawaban dari pembaca satu situs tidak mewakili penduduk, sedangkan seribu orang yang dipilih acak dengan angka respons baik dapat memberi gambaran yang jauh lebih akurat.

Sebagai benang merah, kita akan membayangkan sebuah tim yang ingin mengetahui seberapa patuh pasien penyakit kronis minum obat, lalu mencoba konseling untuk memperbaikinya. Dari satu proyek itu muncul hampir semua pertanyaan dalam bab ini: siapa yang diambil, dengan cara apa, berapa orang, bolehkah, dan bagaimana menjaga kerahasiaan mereka.

Tidak ada jawaban yang sempurna. Yang dituntut dari peneliti ialah membuat pilihan yang masuk akal, menuliskannya secara terbuka, dan mengakui keterbatasan yang timbul darinya.

## Populasi dan sampel

```visual
{"id": "pop_s", "jenis": "skema", "judul": "Dari sasaran ke sampel: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sasaran\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Populasi</text></g><g data-tip=\"bisa dicapai\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Terjangkau</text></g><g data-tip=\"diteliti\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sampel</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Menyempit"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sasaran\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Populasi</text></g><g data-tip=\"bisa dicapai\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Terjangkau</text></g><g data-tip=\"diteliti\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sampel</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Ingin disimpulkan"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sasaran\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Populasi</text></g><g data-tip=\"bisa dicapai\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Terjangkau</text></g><g data-tip=\"diteliti\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sampel</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Bisa dijangkau"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sasaran\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Populasi</text></g><g data-tip=\"bisa dicapai\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Terjangkau</text></g><g data-tip=\"diteliti\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sampel</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Benar diukur"]}]}
```

**Populasi sasaran** ialah kelompok yang ingin kita buat kesimpulannya, misalnya semua orang dewasa dengan diabetes di suatu negara. **Populasi terjangkau** ialah bagian yang benar-benar dapat kita capai, misalnya pasien diabetes di klinik tertentu pada tahun ini. **Sampel** ialah mereka yang akhirnya diteliti.

Setiap penyempitan membuka peluang perbedaan. Pasien rumah sakit rujukan biasanya lebih berat daripada penderita di masyarakat, sehingga kesimpulan dari rumah sakit belum tentu berlaku bagi semua.

```visual
{"id": "kriteria", "jenis": "banding", "judul": "Kriteria peserta", "baris": ["Fungsi"], "panel": [{"judul": "Inklusi", "nilai": ["ciri yang harus ada"], "nada": "good"}, {"judul": "Eksklusi", "nilai": ["alasan dikeluarkan"], "nada": "bad"}, {"judul": "Terlalu ketat", "nilai": ["generalisasi sempit"], "nada": "warn"}]}
```

**Kriteria inklusi** menetapkan ciri yang harus dimiliki peserta, dan **kriteria eksklusi** menetapkan alasan untuk tidak mengikutsertakan orang yang sebenarnya memenuhi inklusi, misalnya karena risiko yang terlalu besar atau hal yang akan mengganggu pengukuran.

Kriteria ditulis jelas dan dapat diterapkan dengan cara yang sama oleh siapa pun. Kalimat seperti pasien yang sehat tidak cukup, karena tiap orang dapat menafsirkannya berbeda.

Kerangka sampling ialah daftar dari mana sampel diambil, misalnya daftar rekam medis. Bila daftar itu tidak lengkap, sebagian orang tidak mungkin terpilih, dan itu menimbulkan galat cakupan.

Contoh: penelitian tentang kepatuhan pasien hipertensi. Sasarannya semua pasien hipertensi dewasa di kabupaten. Terjangkaunya pasien yang berobat ke lima puskesmas selama tiga bulan. Sampelnya mereka yang setuju dan menyelesaikan wawancara. Pasien yang tidak pernah berobat tidak terwakili, dan itu perlu ditulis sebagai keterbatasan.

Mengecualikan orang hanya karena merepotkan, misalnya yang sulit berbahasa resmi, dapat menghilangkan kelompok yang justru paling membutuhkan hasil penelitian. Alasan eksklusi harus terkait keselamatan atau mutu pengukuran.

Setelah tahu siapa yang menjadi sasaran dan siapa yang dapat dijangkau, pertanyaan berikutnya ialah cara memilih orang dari kelompok terjangkau itu. Pilihan caranya menentukan seberapa jauh kesimpulan boleh diperluas.

## Teknik sampling

Teknik sampling dibagi dua. Pada **sampling probabilitas** setiap anggota populasi memiliki peluang terpilih yang diketahui dan bukan nol. Pada **nonprobabilitas** peluang itu tidak diketahui.

```visual
{"id": "prob", "jenis": "pasangan", "judul": "Sampling probabilitas", "pasangan": [{"a": "Acak sederhana", "b": "semua peluang sama"}, {"a": "Sistematik", "b": "tiap urutan ke-k"}, {"a": "Stratifikasi", "b": "acak tiap lapisan"}, {"a": "Klaster", "b": "pilih kelompok utuh"}, {"a": "Bertahap", "b": "beberapa tingkat"}]}
```

**Acak sederhana** memilih dari daftar memakai angka acak. **Sistematik** memilih setiap urutan ke-k setelah titik awal acak. Bila daftar memiliki pola berulang yang kebetulan sejalan dengan selang, hasilnya dapat bias.

```visual
{"id": "kalk_sistematik", "jenis": "kalkulator", "judul": "Interval sampling sistematik", "input": [{"k": "n", "l": "Populasi", "v": 1000, "u": ""}, {"k": "s", "l": "Sampel", "v": 100, "u": ""}], "langkah": [], "hasil": {"l": "k", "f": "n/s", "u": "", "catatan": "Populasi dibagi sampel."}, "contoh": [{"nama": "lain", "nilai": {"n": 600, "s": 50}}]}
```

**Stratifikasi** membagi populasi menjadi lapisan, misalnya menurut jenis kelamin atau tingkat keparahan, lalu mengambil acak dari tiap lapisan. Kelompok kecil pun terjamin terwakili.

```visual
{"id": "kalk_strata", "jenis": "kalkulator", "judul": "Alokasi proporsional", "input": [{"k": "h", "l": "Anggota lapisan", "v": 300, "u": ""}, {"k": "n", "l": "Total populasi", "v": 1000, "u": ""}, {"k": "s", "l": "Total sampel", "v": 100, "u": ""}], "langkah": [], "hasil": {"l": "Sampel lapisan", "f": "h*s/n", "u": "", "catatan": "Proporsi dikali sampel."}, "contoh": [{"nama": "lain", "nilai": {"h": 200, "n": 800, "s": 80}}]}
```

**Klaster** memilih kelompok utuh secara acak, misalnya beberapa puskesmas, lalu meneliti anggotanya. Praktis dan hemat, tetapi orang dalam satu kelompok cenderung mirip sehingga jumlah efektif informasi lebih sedikit daripada jumlah orangnya.

Perbedaan stratifikasi dan klaster sering tertukar. Pada stratifikasi semua lapisan diambil sebagian anggotanya; pada klaster hanya sebagian kelompok yang diambil, sering dengan semua anggotanya.

```visual
{"id": "nonprob", "jenis": "banding", "judul": "Sampling nonprobabilitas", "baris": ["Cara"], "panel": [{"judul": "Konsekutif", "nilai": ["semua yang datang"], "nada": "good"}, {"judul": "Konvenien", "nilai": ["yang mudah"], "nada": "bad"}, {"judul": "Purposif", "nilai": ["sengaja dipilih"], "nada": "warn"}, {"judul": "Bola salju", "nilai": ["rekomendasi"], "nada": "info"}]}
```

**Konsekutif** mengikutsertakan semua pasien yang memenuhi syarat dalam urutan kedatangan sampai jumlah tercapai, dan merupakan cara nonprobabilitas yang paling baik pada penelitian klinis. **Konvenien** mengambil yang paling mudah, sehingga mudah bias. **Purposif** sengaja memilih informan tertentu dan lazim pada penelitian kualitatif. **Bola salju** memakai rekomendasi peserta, berguna untuk kelompok yang sulit dijangkau.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Teknik sampling mana?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Ada daftar seluruh populasi?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "k"}]}, "b": {"tanya": "Perlu tiap lapisan terwakili?", "opsi": [{"t": "Ya", "ke": "s"}, {"t": "Tidak", "ke": "r"}]}, "s": {"hasil": "Stratifikasi", "alasan": "Acak tiap lapisan.", "nada": "good"}, "r": {"hasil": "Acak sederhana atau sistematik", "alasan": "Peluang sama.", "nada": "good"}, "k": {"tanya": "Populasi berkelompok alami?", "opsi": [{"t": "Ya", "ke": "c"}, {"t": "Tidak", "ke": "n"}]}, "c": {"hasil": "Klaster", "alasan": "Pilih kelompok.", "nada": "warn"}, "n": {"hasil": "Konsekutif", "alasan": "Akui keterbatasan.", "nada": "warn"}}}
```

```visual
{"id": "wakili", "jenis": "alur", "judul": "Syarat sampel mewakili", "langkah": [{"t": "Daftar populasi", "d": "", "nada": "info"}, {"t": "Pilih acak", "d": "", "nada": "good"}, {"t": "Angka respons tinggi", "d": "", "nada": "warn"}, {"t": "Bandingkan yang tak ikut", "d": "", "nada": "info"}]}
```

Angka respons rendah melemahkan keterwakilan, sebab yang tidak menjawab mungkin berbeda dari yang menjawab. Mengirim pengingat dan membandingkan ciri keduanya membantu menilai masalah itu.

Sampling acak berbeda dari alokasi acak. Sampling acak membantu generalisasi, sedangkan alokasi acak membantu perbandingan sebab akibat. Banyak uji klinik memakai alokasi acak pada sampel yang dipilih konsekutif.

Contoh stratifikasi: populasi 1000 mahasiswa terdiri dari 300 tingkat pertama dan 700 tingkat lain. Sampel 100 dialokasikan proporsional sebanyak 30 dan 70. Bila ingin membandingkan kedua kelompok, kadang kelompok kecil sengaja diambil lebih banyak, dan saat menggabungkan hasilnya diberi bobot kembali.

Pada klaster, memilih lebih banyak kelompok dengan sedikit orang per kelompok biasanya lebih informatif daripada sedikit kelompok yang masing-masing diambil banyak orang. Ukuran kemiripan dalam kelompok dipakai untuk menaikkan besar sampel yang diperlukan.

Sistematik memerlukan titik awal acak antara satu dan k. Tanpa titik awal acak, pemilihan menjadi dapat ditebak.

Cara memilih sudah ditentukan. Sekarang tinggal jumlahnya, dan di sini statistika dari bab uji hipotesis kembali dipakai, terutama alfa, kuasa, besar efek, dan variasi.

Satu hal lagi: teknik apa pun yang dipilih, catat berapa orang yang didekati, berapa yang menolak, dan berapa yang tidak memenuhi syarat. Angka-angka itu kelak membantu pembaca menilai apakah yang akhirnya diteliti masih menyerupai orang yang ingin diwakili.

Tanpa catatan sejak hari pertama, informasi itu hampir mustahil dikumpulkan kembali.

Bila ada beberapa hasil yang sama pentingnya, besar sampel dihitung untuk yang memerlukan peserta paling banyak, sehingga semua pertanyaan utama memiliki peluang yang wajar untuk dijawab.

## Besar sampel

Sampel terlalu kecil tidak mampu menemukan perbedaan yang penting, sehingga peserta menanggung risiko tanpa hasil. Sampel terlalu besar membuang sumber daya dan memajankan lebih banyak orang daripada yang perlu.

```visual
{"id": "faktor", "jenis": "pasangan", "judul": "Faktor besar sampel", "pasangan": [{"a": "Alfa", "b": "makin kecil makin banyak"}, {"a": "Kuasa", "b": "makin tinggi makin banyak"}, {"a": "Efek", "b": "makin tipis makin besar sampel"}, {"a": "Variasi", "b": "makin besar makin banyak"}, {"a": "Keluar", "b": "tambahkan cadangan"}]}
```

Untuk membandingkan dua rerata, diperlukan perkiraan selisih terkecil yang penting, simpang baku, alfa, dan kuasa. Untuk proporsi, diperlukan perkiraan proporsi pada tiap kelompok.

Perkiraan itu diambil dari penelitian sebelumnya atau studi pendahuluan. Perkiraan yang terlalu optimistis tentang besar efek menghasilkan sampel terlalu kecil.

```visual
{"id": "hitung_s", "jenis": "alur", "judul": "Merencanakan besar sampel", "langkah": [{"t": "Tetapkan hasil utama", "d": "", "nada": "info"}, {"t": "Perkirakan efek dan variasi", "d": "", "nada": "info"}, {"t": "Pilih alfa dan kuasa", "d": "", "nada": "warn"}, {"t": "Hitung lalu tambah cadangan", "d": "", "nada": "good"}]}
```

Untuk survei yang hanya memperkirakan satu proporsi, yang ditentukan ialah seberapa sempit interval yang diinginkan. Ketepatan dua kali lipat memerlukan kira-kira empat kali sampel.

```visual
{"id": "kalk_cadangan", "jenis": "kalkulator", "judul": "Tambahan cadangan", "input": [{"k": "n", "l": "Sampel hitungan", "v": 90, "u": ""}, {"k": "d", "l": "Perkiraan keluar", "v": 10, "u": "persen"}], "langkah": [], "hasil": {"l": "Rekrut", "f": "n*100/(100-d)", "u": "", "catatan": "Dibagi proporsi bertahan."}, "contoh": [{"nama": "lain", "nilai": {"n": 160, "d": 20}}]}
```

Bila hitungan memberi 90 orang dan diperkirakan sepuluh persen keluar, yang direkrut 100 orang, karena 90 dibagi 0,9 sama dengan 100. Menambah sepuluh persen saja, menjadi 99, sedikit kurang.

Perhitungan besar sampel dicantumkan dalam proposal beserta asumsinya, sehingga penelaah dapat menilai kewajarannya.

Studi pendahuluan dipakai untuk menguji kelayakan prosedur, memperkirakan variasi, dan menemukan pertanyaan yang membingungkan dalam kuesioner. Perkiraan efek dari studi kecil sangat tidak pasti, sehingga tidak boleh diterima mentah-mentah.

Menghitung besar sampel setelah penelitian selesai berdasarkan efek yang ditemukan, yang disebut kuasa pasca analisis, tidak memberi informasi baru. Interval kepercayaan jauh lebih berguna untuk menunjukkan ketidakpastian yang tersisa.

Pada penelitian kualitatif, jumlah peserta ditentukan oleh kejenuhan, yaitu saat wawancara tambahan tidak lagi memunculkan tema baru.

Semua hitungan di atas mengandaikan bahwa orang bersedia dan boleh diikutsertakan. Itu bukan hal yang otomatis, dan aturan tentangnya merupakan syarat, bukan pelengkap administrasi.

Peneliti yang baik memikirkan etik sejak merancang pertanyaan, bukan setelah proposal selesai ditulis.

Tuliskan pula apa yang akan dilakukan bila jumlah yang diperlukan tidak tercapai, misalnya memperpanjang masa pengumpulan atau menambah tempat penelitian dengan persetujuan baru. Keputusan semacam itu lebih baik dipikirkan dengan kepala dingin sejak awal daripada diambil tergesa ketika tenggat sudah dekat.

## Etik penelitian

```visual
{"id": "etik_s", "jenis": "skema", "judul": "Tiga prinsip etik: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"persetujuan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hormat</text></g><g data-tip=\"lebih besar\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Manfaat</text></g><g data-tip=\"beban rata\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Adil</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Landasan"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"persetujuan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hormat</text></g><g data-tip=\"lebih besar\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Manfaat</text></g><g data-tip=\"beban rata\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Adil</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "good", "butir": ["Otonomi"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"persetujuan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hormat</text></g><g data-tip=\"lebih besar\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Manfaat</text></g><g data-tip=\"beban rata\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Adil</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Timbang risiko"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"persetujuan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hormat</text></g><g data-tip=\"lebih besar\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Manfaat</text></g><g data-tip=\"beban rata\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Adil</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "info", "butir": ["Tidak memilih yang lemah"]}]}
```

Aturan etik penelitian lahir dari pelanggaran berat di masa lalu, ketika orang dijadikan subjek tanpa tahu atau tanpa boleh menolak. **Deklarasi Helsinki** dan **Laporan Belmont** merumuskan pedoman yang kini menjadi acuan.

```visual
{"id": "prinsip", "jenis": "banding", "judul": "Prinsip Belmont", "baris": ["Wujud"], "panel": [{"judul": "Menghormati orang", "nilai": ["persetujuan"], "nada": "good"}, {"judul": "Berbuat baik", "nilai": ["risiko dikecilkan"], "nada": "warn"}, {"judul": "Keadilan", "nilai": ["pemilihan adil"], "nada": "info"}]}
```

**Menghormati orang** berarti mengakui hak seseorang memutuskan dan melindungi mereka yang kemampuan memutuskannya terbatas. **Berbuat baik** berarti memaksimalkan manfaat dan mengecilkan risiko. **Keadilan** berarti beban dan manfaat penelitian tidak boleh jatuh tidak seimbang, misalnya hanya memakai orang miskin untuk menguji sesuatu yang dinikmati orang lain.

```visual
{"id": "rentan", "jenis": "banding", "judul": "Kelompok rentan", "baris": ["Perlindungan"], "panel": [{"judul": "Anak", "nilai": ["izin wali dan persetujuan anak"], "nada": "warn"}, {"judul": "Tahanan atau bawahan", "nilai": ["jaga dari tekanan"], "nada": "bad"}, {"judul": "Gangguan kognitif", "nilai": ["wakil yang sah"], "nada": "warn"}]}
```

**Kelompok rentan** membutuhkan perlindungan tambahan karena dapat sulit menolak atau memahami. Anak memerlukan izin orang tua atau wali dan sedapat mungkin persetujuan anak itu sendiri.

```visual
{"id": "komite", "jenis": "alur", "judul": "Alur telaah etik", "langkah": [{"t": "Proposal diajukan", "d": "", "nada": "info"}, {"t": "Komite menilai", "d": "", "nada": "warn"}, {"t": "Perbaiki bila perlu", "d": "", "nada": "info"}, {"t": "Disetujui sebelum mulai", "d": "", "nada": "good"}]}
```

Penelitian pada manusia ditelaah komite etik sebelum dimulai. Perubahan rancangan yang berarti diajukan kembali, dan kejadian tak diinginkan yang serius dilaporkan.

Rancangan yang lemah juga persoalan etik, sebab membebani peserta tanpa kemungkinan memperoleh pengetahuan. Data hewan percobaan pun tunduk pada prinsip pengurangan jumlah, penggantian, dan penyempurnaan cara.

Contoh menimbang: mengambil darah tambahan pada anak sehat untuk penelitian memberi risiko kecil tetapi nyata tanpa manfaat langsung bagi anak itu. Komite akan meminta alasan kuat, volume sekecil mungkin, dan bila bisa memakai sisa darah pemeriksaan yang memang diperlukan.

Risiko penelitian tidak hanya fisik. Pertanyaan tentang riwayat kekerasan dapat menimbulkan tekanan batin, dan kebocoran data penyakit dapat merugikan pekerjaan atau hubungan sosial seseorang. Keduanya harus direncanakan cara menanganinya.

Memakai plasebo atau menunda terapi yang terbukti menimbulkan persoalan berbuat baik, sehingga pembanding biasanya terapi baku.

Prinsip menghormati orang diwujudkan paling nyata dalam dua hal: cara meminta izin dan cara menjaga apa yang dipercayakan kepada peneliti.

## Persetujuan dan kerahasiaan

```visual
{"id": "ic", "jenis": "alur", "judul": "Persetujuan setelah penjelasan", "langkah": [{"t": "Informasi lengkap", "d": "", "nada": "info"}, {"t": "Dipahami", "d": "", "nada": "info"}, {"t": "Sukarela", "d": "", "nada": "good"}, {"t": "Boleh mundur kapan saja", "d": "", "nada": "warn"}]}
```

**Persetujuan setelah penjelasan** memuat tujuan, prosedur, risiko, manfaat, pilihan lain, kerahasiaan, serta hak mundur kapan saja tanpa memengaruhi pelayanan. Bahasanya sederhana, dan peserta diberi waktu untuk bertanya.

Tanda tangan bukan tujuan akhirnya. Yang penting ialah pemahaman dan kesukarelaan. Imbalan yang terlalu besar dapat membuat orang mengabaikan risiko, dan hubungan kuasa seperti dokter dengan pasien atau dosen dengan mahasiswa dapat membuat penolakan terasa mustahil.

```visual
{"id": "data_r", "jenis": "pasangan", "judul": "Melindungi data", "pasangan": [{"a": "Anonim", "b": "identitas tak bisa dilacak"}, {"a": "Samaran", "b": "kode dengan kunci"}, {"a": "Akses", "b": "hanya yang berwenang"}, {"a": "Simpan", "b": "tempat terkunci"}, {"a": "Lapor", "b": "tanpa nama"}]}
```

Data pribadi dikumpulkan seperlunya saja. **Anonim** berarti tidak ada cara menghubungkan data dengan orang. **Pseudonim** mengganti nama dengan kode, sedangkan kuncinya disimpan terpisah.

Data disimpan aman, akses dibatasi, dan hasil dilaporkan secara gabungan sehingga orang tidak dapat dikenali, termasuk pada kelompok sangat kecil atau penyakit sangat jarang.

```visual
{"id": "salah", "jenis": "banding", "judul": "Pelanggaran integritas", "baris": ["Artinya"], "panel": [{"judul": "Fabrikasi", "nilai": ["membuat data"], "nada": "bad"}, {"judul": "Falsifikasi", "nilai": ["mengubah data"], "nada": "bad"}, {"judul": "Plagiarisme", "nilai": ["mengambil tanpa akui"], "nada": "warn"}]}
```

Integritas penelitian juga bagian dari etik. Mengarang data, mengubah data agar cocok dengan harapan, dan menyalin karya tanpa pengakuan merusak pengetahuan yang dipakai orang lain untuk mengambil keputusan.

> [!klinis] Boleh menolak
> Peserta yang menolak atau mundur harus tetap mendapat pelayanan yang sama.

> [!warning] Nama tidak perlu
> Jangan mengumpulkan identitas yang tidak dibutuhkan untuk menjawab pertanyaan.

Penelitian yang memakai data rekam medis lama kadang mendapat pengecualian persetujuan perorangan dari komite bila risikonya minimal dan meminta persetujuan tidak praktis. Keputusan itu ada pada komite, bukan pada peneliti sendiri.

Bila hasil pemeriksaan penelitian menemukan hal yang penting bagi kesehatan peserta, rencana untuk memberi tahu dan merujuk sudah harus ditulis sejak awal.

Dengan bekal itu, kasus di awal dapat dinilai satu per satu: siapa yang mengambil sampel, apakah mahasiswa bebas menolak, dan apakah nama memang diperlukan.

Kewajiban peneliti tidak selesai ketika data sudah terkumpul. Menyimpan, memakai, dan akhirnya memusnahkan data sesuai janji kepada peserta adalah bagian dari persetujuan itu sendiri. Bila kelak data ingin dipakai untuk pertanyaan lain, periksa apakah persetujuan semula mencakupnya.

## Penerapan: kembali ke kelas dosen

Mahasiswa mudah merasa wajib, sehingga kuesioner dibuat sukarela, tanpa nama, dikumpulkan orang yang tidak menilai mereka, dengan penjelasan bahwa tidak ikut tidak berpengaruh pada nilai. Bila penelitian ini akan diterbitkan, ajukan dulu ke komite etik.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: survei mahasiswa", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Seorang dosen meminta mahasiswa di kelasnya mengisi kuesioner tentang nilai. Masalah utama?", "opsi": [{"t": "Tekanan karena hubungan kuasa", "ke": "b"}, {"t": "Tidak ada masalah", "ke": "x1"}]}, "x1": {"hasil": "Keliru", "alasan": "Bawahan rentan merasa terpaksa.", "nada": "bad"}, "b": {"tanya": "Perbaikan?", "opsi": [{"t": "Sukarela, anonim, dikumpulkan pihak lain", "ke": "c"}, {"t": "Beri nilai tambahan wajib", "ke": "x2"}]}, "x2": {"hasil": "Memperburuk", "alasan": "Imbalan memaksa.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Kebebasan menolak terjaga.", "nada": "good"}}}
```

Setelah diperbaiki, dosen juga perlu memikirkan siapa yang mengisi. Bila hanya mahasiswa rajin yang bersedia, gambaran kebiasaan belajar akan tampak lebih baik daripada kenyataan. Kesukarelaan melindungi mahasiswa, sedangkan keterbatasan itu tetap perlu diakui.

## Sudut Dokter

Dokter yang mengajak pasiennya ikut penelitian perlu menyadari hubungan kepercayaan itu, memberi waktu berpikir, dan bila mungkin meminta orang lain yang menjelaskan.

Bila pasien menanyakan mengapa ia diminta ikut, dokter menjawab dengan jujur apa yang diteliti, apa yang diharapkan darinya, dan bahwa jawabannya tidak memengaruhi perawatan.

## Sudut Apoteker

Apoteker yang meneliti data resep memakai kode, membatasi akses, dan memastikan ada izin etik maupun izin dari institusi pemilik data, walaupun data sudah tersedia di sistem.

Dalam tim penelitian, apoteker dapat memeriksa bahwa lembar pengumpulan data tidak memuat nama atau nomor yang tidak diperlukan, dan bahwa berkas kunci kode disimpan terpisah dari data analisis.

Data resep yang dianonimkan pun perlu dijaga, karena gabungan umur, tanggal, dan obat langka kadang cukup untuk mengenali seseorang.

Sebagai rangkuman mata kuliah ini, sebuah penelitian yang baik dimulai dari pertanyaan yang jelas, memilih rancangan yang sesuai, mengambil sampel dengan adil, menganalisis sesuai jenis data, dan melaporkan hasil beserta ketidakpastiannya tanpa melebih-lebihkan.

Urutan itu juga cara yang berguna untuk menilai penelitian orang lain, dari artikel jurnal sampai klaim di iklan.

Bila salah satu mata rantai itu lemah, angka yang tampak meyakinkan di akhir tidak dapat menutupinya. Lebih baik sebuah penelitian kecil yang jujur tentang batasnya daripada penelitian besar yang menyembunyikan cara pesertanya dipilih.

Akhirnya, sampaikan hasil kembali kepada peserta atau masyarakat tempat penelitian dilakukan bila memungkinkan. Mereka telah menyumbang waktu dan kepercayaan, dan mengetahui apa yang ditemukan merupakan bentuk penghormatan.

Latihan penutup: susun proposal satu halaman untuk proyek kepatuhan tadi, berisi pertanyaan, rancangan, cara sampling, jumlah peserta, dan pertimbangan etiknya, lalu minta teman mengkritiknya.

## Pola kasus high-yield {highyield}

- Semua peluang sama: acak sederhana.
- Tiap lapisan terwakili: stratifikasi.
- Pilih puskesmas lalu semua anggota: klaster.
- Semua pasien yang datang: konsekutif.
- Efek kecil: sampel besar.
- Hormat, baik, adil.

## Flashcard {kartu}

- [populasi dan sampel] Apa arti populasi sasaran itu? :: Kelompok yang ingin disimpulkan
- [populasi dan sampel] Apa arti populasi terjangkau itu? :: Bagian yang bisa dicapai
- [populasi dan sampel] Apa arti sampel penelitian itu? :: Orang yang akhirnya diteliti
- [populasi dan sampel] Apa fungsi kriteria inklusi itu? :: Menetapkan ciri yang wajib
- [populasi dan sampel] Apa fungsi kriteria eksklusi itu? :: Alasan tidak mengikutkan peserta
- [populasi dan sampel] Apa daftar sumber pengambilan sampel? :: Disebut dengan kerangka sampling
- [populasi dan sampel] Apa masalah daftar tak lengkap? :: Menimbulkan galat karena cakupan
- [populasi dan sampel] Apa beda pasien rumah rujukan? :: Lebih berat daripada masyarakat
- [teknik sampling] Apa ciri sampling probabilitas itu? :: Peluang terpilih diketahui pasti
- [teknik sampling] Apa cara sampling sistematik bekerja? :: Tiap urutan ke k
- [teknik sampling] Apa tujuan stratifikasi dalam sampling? :: Tiap lapisan pasti terwakili
- [teknik sampling] Apa yang diambil klaster sampling? :: Kelompok utuh secara acak
- [teknik sampling] Apa teknik nonprobabilitas terbaik klinis? :: Konsekutif sampai jumlah tercapai
- [teknik sampling] Apa teknik mengambil termudah saja? :: Konvenien yang rawan bias
- [teknik sampling] Apa teknik rekomendasi antar peserta? :: Disebut dengan bola salju
- [teknik sampling] Apa beda sampling dan alokasi? :: Generalisasi lawan perbandingan sebab
- [besar sampel] Apa risiko sampel terlalu kecil? :: Tidak mampu menemukan perbedaan
- [besar sampel] Apa pengaruh efek makin kecil? :: Sampel perlu makin banyak
- [besar sampel] Apa pengaruh kuasa makin tinggi? :: Sampel perlu makin banyak
- [besar sampel] Apa pengaruh variasi makin besar? :: Sampel perlu makin banyak
- [besar sampel] Apa pengaruh alfa makin ketat? :: Sampel perlu makin banyak
- [besar sampel] Apa cadangan bila ada keluar? :: Dibagi proporsi yang bertahan
- [besar sampel] Apa ketepatan dua kali butuh? :: Kira kira empat kali
- [besar sampel] Apa sumber perkiraan efek awal? :: Penelitian lalu atau pendahuluan
- [etik penelitian] Apa prinsip menghormati orang berarti? :: Mengakui hak untuk memutuskan
- [etik penelitian] Apa prinsip berbuat baik berarti? :: Manfaat besar risiko kecil
- [etik penelitian] Apa prinsip keadilan dalam penelitian? :: Beban dan manfaat merata
- [etik penelitian] Apa pedoman etik penelitian dunia? :: Deklarasi Helsinki untuk medis
- [etik penelitian] Apa yang menelaah sebelum dimulai? :: Komite etik penelitian setempat
- [etik penelitian] Apa contoh kelompok rentan peserta? :: Anak tahanan dan bawahan
- [etik penelitian] Apa diperlukan pada peserta anak? :: Izin wali dan persetujuan
- [etik penelitian] Apa tiga pelanggaran integritas utama? :: Fabrikasi falsifikasi dan plagiarisme
- [persetujuan dan kerahasiaan] Apa syarat persetujuan yang sah? :: Paham sukarela dan lengkap
- [persetujuan dan kerahasiaan] Apa hak peserta selama penelitian? :: Boleh mundur kapan saja
- [persetujuan dan kerahasiaan] Apa akibat menolak bagi pelayanan? :: Tidak ada pengurangan pelayanan
- [persetujuan dan kerahasiaan] Apa arti data benar anonim? :: Tak bisa dilacak orangnya
- [persetujuan dan kerahasiaan] Apa arti data berpseudonim itu? :: Diberi kode dengan kunci
- [persetujuan dan kerahasiaan] Apa risiko imbalan terlalu besar? :: Orang mengabaikan risiko penelitian
- [persetujuan dan kerahasiaan] Apa cara menyajikan hasil aman? :: Gabungan tanpa identitas perorangan
- [persetujuan dan kerahasiaan] Apa prinsip jumlah data pribadi? :: Dikumpulkan seperlunya saja benar
