<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menggambarkan struktur IgG dan fungsi tiap bagian.
- Menjelaskan prinsip pembuatan antibodi monoklonal.
- Membaca jenis antibodi dari namanya.
- Membedakan mekanisme kerja utama.
- Menjaga keamanan, penyiapan, dan pemantauan.

## Kasus pembuka

Seorang perempuan dengan artritis reumatoid berat memakai suntikan anti-TNF selama delapan bulan dan sendinya jauh membaik. Dalam sebulan terakhir ia batuk terus, berkeringat malam, demam ringan, dan berat badannya turun. Ia ingin tetap menyuntik karena takut sendinya kambuh.

Apa yang harus dicurigai, dan mengapa obat yang membantu sendinya bisa membahayakan?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Antibodi monoklonal", "d": "satu sasaran yang tepat", "anak": [{"t": "Struktur", "d": "Fab dan Fc", "anak": [{"t": "IgG"}]}, {"t": "Pembuatan", "d": "hibridoma", "anak": [{"t": "Display"}]}, {"t": "Nama", "d": "akhiran mab", "anak": [{"t": "Jenis"}]}, {"t": "Kerja", "d": "netralisasi", "anak": [{"t": "ADCC"}]}, {"t": "Keamanan", "d": "infus", "anak": [{"t": "Infeksi"}]}]}}
```

Antibodi adalah protein pertahanan yang dibuat sel B untuk mengenali satu bentuk sasaran dengan sangat spesifik. Dengan membuat antibodi yang semuanya sama dari satu klon sel, kita memperoleh **antibodi monoklonal**, obat yang dapat diarahkan pada satu molekul saja.

Ketepatan itu membuat antibodi menjadi obat penting untuk kanker, penyakit autoimun, dan banyak penyakit lain. Namun menekan satu bagian sistem imun juga membawa konsekuensi, sehingga ketepatan sasaran tidak sama dengan bebas risiko.

Sebelum ada teknik monoklonal, antibodi untuk pengobatan diambil dari darah hewan atau manusia yang sudah kebal, misalnya antiserum bisa ular. Isinya campuran banyak antibodi dengan sasaran berbeda, yang disebut antibodi poliklonal. Campuran itu berguna untuk menetralkan racun, tetapi sulit dibuat seragam dari satu bets ke bets berikutnya.

Antibodi monoklonal memecahkan masalah keseragaman itu. Karena berasal dari satu klon, setiap molekulnya mengenali bagian sasaran yang sama. Bagian yang dikenali itu disebut epitop, dan dua antibodi terhadap protein yang sama dapat mengenali epitop berbeda dengan efek yang berbeda pula.

Keberhasilan terapi antibodi bergantung pada pemilihan sasaran. Sasaran yang baik berperan penting dalam penyakit, mudah dijangkau di permukaan sel atau dalam cairan tubuh, dan tidak terlalu penting bagi jaringan sehat. Bila salah satu syarat ini tidak terpenuhi, obat dapat gagal atau menimbulkan efek samping berat.

Di apotek rumah sakit, antibodi sering termasuk obat dengan biaya tertinggi. Kesalahan kecil, misalnya salah pelarut atau vial yang terlanjur dikocok, berarti kerugian besar dan dosis yang tertunda bagi pasien. Karena itu penyiapannya biasanya dilakukan di ruang khusus oleh petugas terlatih dengan pemeriksaan ganda.

Saat belajar bab ini, pegang tiga pertanyaan untuk setiap antibodi: apa sasarannya, apa yang terjadi pada sel atau molekul setelah diikat, dan pertahanan tubuh apa yang ikut terganggu. Dari tiga jawaban itu, manfaat dan risikonya dapat ditebak dengan cukup baik.

Perlu diingat pula bahwa antibodi adalah protein, sehingga semua aturan kestabilan pada bab sebelumnya tetap berlaku di sini: jaga dingin, jangan dibekukan, jangan dikocok, lindungi dari cahaya bila diminta, dan patuhi batas waktu pakai.

## Struktur antibodi

```visual
{"id": "rantai", "jenis": "pasangan", "judul": "Susunan IgG", "pasangan": [{"a": "Rantai berat", "b": "dua buah"}, {"a": "Rantai ringan", "b": "kappa atau lambda"}, {"a": "Daerah variabel", "b": "mengenali antigen"}, {"a": "Daerah konstan", "b": "fungsi efektor"}, {"a": "Jembatan disulfida", "b": "menyatukan rantai"}]}
```

Antibodi **IgG** berbentuk huruf Y dengan dua rantai berat dan dua rantai ringan yang disatukan jembatan disulfida. Massanya sekitar seratus lima puluh ribu dalton. Ujung kedua lengan membentuk daerah **variabel** yang mengenali antigen, sedangkan sisanya daerah konstan.

```visual
{"id": "bagian_s", "jenis": "skema", "judul": "Bagian antibodi: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"mengenali antigen\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fab</text></g><g data-tip=\"lentur\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Engsel</text></g><g data-tip=\"memanggil imun\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fc</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga bagian"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"mengenali antigen\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fab</text></g><g data-tip=\"lentur\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Engsel</text></g><g data-tip=\"memanggil imun\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fc</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "good", "butir": ["Pengikat"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"mengenali antigen\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fab</text></g><g data-tip=\"lentur\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Engsel</text></g><g data-tip=\"memanggil imun\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fc</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "info", "butir": ["Sambungan"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"mengenali antigen\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fab</text></g><g data-tip=\"lentur\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Engsel</text></g><g data-tip=\"memanggil imun\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fc</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "warn", "butir": ["Efektor"]}]}
```

Bagian **Fab** adalah lengan pengikat antigen. Bagian **Fc** adalah tangkai yang berhubungan dengan sel imun, komplemen, dan reseptor FcRn yang memperpanjang waktu paruh. Di antara keduanya terdapat daerah engsel yang lentur, sehingga kedua lengan dapat menjangkau sasaran pada jarak berbeda.

Di dalam daerah variabel terdapat tiga putaran pada tiap rantai yang paling menentukan pengenalan, disebut daerah penentu kecocokan. Bagian inilah yang dipertahankan saat antibodi tikus dibuat lebih mirip manusia.

```visual
{"id": "kelas", "jenis": "banding", "judul": "Kelas imunoglobulin", "baris": ["Ciri"], "panel": [{"judul": "IgG", "nilai": ["terbanyak, menembus plasenta"], "nada": "good"}, {"judul": "IgM", "nilai": ["besar, respons awal"], "nada": "info"}, {"judul": "IgA", "nilai": ["selaput lendir, ASI"], "nada": "info"}, {"judul": "IgE", "nilai": ["alergi"], "nada": "warn"}]}
```

Antibodi obat umumnya berupa IgG karena waktu paruhnya panjang, mudah dimurnikan, dan dapat memakai fungsi Fc. Subkelas yang berbeda dipilih sesuai apakah fungsi pemanggilan sel imun dibutuhkan atau justru dihindari.

Kedua lengan antibodi IgG mengenali sasaran yang sama, sehingga dapat mengikat dua molekul sekaligus dan memperkuat cengkeraman. Beberapa obat baru dirancang agar tiap lengan mengenali sasaran berbeda, misalnya satu lengan menempel pada sel kanker dan lengan lain menarik sel T. Rancangan seperti ini disebut antibodi bispesifik.

Ada juga potongan antibodi yang hanya berupa Fab atau bagian pengikat kecil. Tanpa Fc, potongan ini tidak memanggil sel imun dan tidak diselamatkan FcRn, sehingga waktu paruhnya jauh lebih pendek. Sifat itu menguntungkan bila obat harus cepat hilang atau menembus jaringan.

Bayangkan antibodi sebagai kunci dengan dua mata yang sama dan sebuah gagang. Mata kunci menentukan pintu mana yang dapat dibuka, sedangkan gagang menentukan siapa yang dipanggil setelah pintu itu disentuh. Dengan merekayasa keduanya secara terpisah, perancang obat dapat memilih apakah antibodi hanya menutup sasaran atau sekaligus memancing sel imun untuk menghancurkannya.

Fungsi Fc berbeda antarsubkelas. IgG1 kuat memanggil sel pembunuh dan komplemen sehingga sering dipilih untuk menghabisi sel kanker. IgG4 lemah dalam hal itu sehingga cocok bila sel yang membawa sasaran tidak boleh dibunuh.

Ikatan antibodi dengan sasaran tidak bersifat permanen. Kekuatan ikatannya disebut afinitas, dan ikatan ganda oleh dua lengan menambah daya cengkeram keseluruhan yang disebut aviditas. Afinitas sangat tinggi tidak selalu lebih baik, karena antibodi dapat tertahan di lapisan luar tumor dan kurang menembus ke dalam.

## Pembuatan antibodi

```visual
{"id": "hibri_s", "jenis": "skema", "judul": "Membentuk hibridoma: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"pembuat antibodi\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sel B</text></g><g data-tip=\"bisa membelah\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sel mieloma</text></g><g data-tip=\"keduanya\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hibridoma</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga unsur"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"pembuat antibodi\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sel B</text></g><g data-tip=\"bisa membelah\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sel mieloma</text></g><g data-tip=\"keduanya\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hibridoma</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Imunisasi"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"pembuat antibodi\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sel B</text></g><g data-tip=\"bisa membelah\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sel mieloma</text></g><g data-tip=\"keduanya\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hibridoma</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Gabungkan"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"pembuat antibodi\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sel B</text></g><g data-tip=\"bisa membelah\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sel mieloma</text></g><g data-tip=\"keduanya\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hibridoma</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Seleksi dan klon"]}]}
```

Teknik **hibridoma** klasik dimulai dengan imunisasi hewan, mengambil sel B, lalu meleburkannya dengan sel mieloma yang mampu membelah tanpa henti. Sel gabungan dipilih pada media khusus yang hanya membiarkan hibridoma bertahan, kemudian tiap sel dipisah dan diuji agar diperoleh satu klon penghasil antibodi yang diinginkan.

Untuk mengurangi sifat asing, gen daerah tertentu dipindahkan ke kerangka antibodi manusia. Cara lain ialah **phage display**, yaitu menampilkan potongan antibodi pada permukaan virus bakteri lalu memilih yang mengikat sasaran paling baik, atau memakai tikus yang gen antibodinya telah diganti gen manusia.

Produksi skala besar biasanya memakai sel mamalia dalam bioreaktor dengan cara fed-batch atau perfusi, lalu dimurnikan dengan kromatografi protein A dan beberapa tahap lain. Pola gula pada Fc diawasi karena memengaruhi fungsi.

Media seleksi klasik hibridoma memakai kombinasi bahan yang menghambat satu jalur pembuatan nukleotida. Sel mieloma yang dipakai tidak memiliki jalur cadangan sehingga mati, sel B biasa tidak mampu membelah lama, dan hanya sel gabungan yang mewarisi kedua kemampuan sehingga bertahan.

Setelah klon ditemukan, sel disimpan dalam bank bertingkat agar setiap bets berawal dari sumber yang sama. Produk diuji ikatan pada sasaran, fungsi biologis, gumpalan, pola gula, serta cemaran dari sel inang.

```visual
{"id": "klon", "jenis": "alur", "judul": "Mendapat satu klon", "langkah": [{"t": "Campuran sel hasil lebur", "d": "", "nada": "info"}, {"t": "Media seleksi", "d": "", "nada": "warn"}, {"t": "Pisah satu sel per sumur", "d": "", "nada": "info"}, {"t": "Uji dan perbanyak", "d": "", "nada": "good"}]}
```

Kata rekombinan berarti gen yang menyandi antibodi dipindahkan ke sel produsen lain. Rantai berat dan rantai ringan harus dibuat dalam perbandingan yang pas agar dirangkai utuh, sehingga pemilihan klon produsen memperhatikan jumlah sekaligus mutu produk.

Pembuatan antibodi memerlukan waktu panjang, dari penemuan sasaran, pemilihan kandidat, rekayasa, uji praklinik, hingga uji klinik bertahap. Setiap tahap dapat menggugurkan kandidat, dan itulah salah satu alasan harganya tinggi.

## Penamaan dan jenis

```visual
{"id": "asal", "jenis": "banding", "judul": "Jenis menurut asal", "baris": ["Bagian tikus"], "panel": [{"judul": "Murine", "nilai": ["seluruhnya"], "nada": "bad"}, {"judul": "Kimerik", "nilai": ["daerah variabel"], "nada": "warn"}, {"judul": "Humanisasi", "nilai": ["hanya loop pengikat"], "nada": "info"}, {"judul": "Manusia penuh", "nilai": ["tidak ada"], "nada": "good"}]}
```

Antibodi murine seluruhnya berasal dari tikus sehingga mudah dikenali sistem imun manusia. Antibodi **kimerik** menyambung daerah variabel tikus dengan daerah konstan manusia. Antibodi **humanisasi** hanya membawa bagian pengikat kecil dari tikus. Antibodi manusia penuh memiliki urutan manusia seluruhnya.

```visual
{"id": "nama", "jenis": "pasangan", "judul": "Akhiran nama lama", "pasangan": [{"a": "-omab", "b": "murine"}, {"a": "-ximab", "b": "kimerik"}, {"a": "-zumab", "b": "humanisasi"}, {"a": "-umab", "b": "manusia penuh"}, {"a": "-mab", "b": "antibodi monoklonal"}]}
```

Pada sistem lama, akhiran nama memberi petunjuk asal: omab untuk murine, ximab untuk kimerik, zumab untuk humanisasi, dan umab untuk manusia. Aturan penamaan baru sudah menghapus petunjuk asal itu, sehingga nama obat baru tidak selalu mengikuti pola ini.

Semakin banyak bagian manusia, umumnya semakin kecil risiko antibodi terhadap obat, tetapi risikonya tidak hilang. Antibodi manusia penuh pun dapat menimbulkan respons imun.

Respons imun terhadap obat antibodi dapat membuat kadar obat turun sehingga penyakit kambuh, atau menimbulkan reaksi infus. Bila manfaat hilang setelah awalnya bekerja, dokter dapat memeriksa kadar obat dan antibodi terhadap obat sebelum memutuskan mengganti terapi. Pemberian bersama obat penekan imun ringan pada beberapa penyakit mengurangi risiko itu.

Nama antibodi juga memuat suku kata yang menunjukkan golongan sasaran pada sistem lama, misalnya tu untuk tumor dan li untuk imun. Tidak perlu menghafal semuanya. Yang lebih penting ialah mengetahui sasaran dan penyakit yang diobati dari sumber yang tepercaya, sebab menebak dari nama dapat menyesatkan.

Pemeriksaan antibodi terhadap obat sebaiknya ditafsirkan bersama kadar obat dan keadaan klinis, karena hasil positif tidak selalu berarti obat tidak bekerja.

## Mekanisme kerja

```visual
{"id": "target", "jenis": "banding", "judul": "Contoh sasaran", "baris": ["Penyakit"], "panel": [{"judul": "TNF alfa", "nilai": ["radang autoimun"], "nada": "info"}, {"judul": "CD20", "nilai": ["limfoma sel B"], "nada": "warn"}, {"judul": "HER2", "nilai": ["kanker payudara"], "nada": "warn"}, {"judul": "PD-1", "nilai": ["imunoterapi kanker"], "nada": "good"}]}
```

Obat antibodi diberi nama berdasarkan sasaran yang disebut saat belajar: anti **TNF alfa** untuk radang autoimun, anti CD20 yang menghabiskan sel B, anti HER2 pada kanker payudara tertentu, dan penghambat titik periksa seperti anti PD-1 yang melepas rem sel T agar menyerang tumor.

```visual
{"id": "mekanisme", "jenis": "pasangan", "judul": "Cara kerja", "pasangan": [{"a": "Netralisasi", "b": "menangkap sitokin"}, {"a": "Blok reseptor", "b": "sinyal berhenti"}, {"a": "ADCC", "b": "sel imun membunuh"}, {"a": "CDC", "b": "komplemen membunuh"}, {"a": "Konjugat obat", "b": "racun ke sel sasaran"}]}
```

Antibodi dapat menetralkan molekul terlarut, menutup reseptor, menandai sel untuk dibunuh sel pembunuh alami melalui **ADCC**, mengaktifkan komplemen, atau membawa obat racun. Satu antibodi dapat memakai lebih dari satu cara.

```visual
{"id": "adc", "jenis": "alur", "judul": "Antibodi pembawa obat", "langkah": [{"t": "Antibodi mengikat sel", "d": "", "nada": "info"}, {"t": "Diambil ke dalam sel", "d": "", "nada": "warn"}, {"t": "Penghubung diputus", "d": "", "nada": "warn"}, {"t": "Obat membunuh sel", "d": "", "nada": "bad"}]}
```

Pada **konjugat antibodi obat**, antibodi berperan sebagai pengantar, penghubung menjaga obat tetap terikat selama beredar, lalu obat dilepas di dalam sel sasaran. Keberhasilannya bergantung pada sasaran yang banyak di sel kanker dan sedikit di sel sehat.

Karena penghambat titik periksa melepas rem imun, efek sampingnya dapat berupa serangan pada organ sendiri, misalnya radang usus, paru, kulit, atau kelenjar tiroid. Diare berat atau sesak baru pada pasien ini harus segera dilaporkan.

Sebagian antibodi tidak bekerja bila sasarannya tidak ada, sehingga pemeriksaan penanda seperti HER2 diperlukan sebelum terapi.

Memahami mekanisme membantu menebak efek samping. Anti TNF mengurangi pertahanan terhadap kuman yang hidup di dalam sel. Anti CD20 menghabiskan sel B sehingga produksi antibodi dan respons vaksin menurun, dan hepatitis B lama dapat bangkit. Obat yang menghambat faktor pertumbuhan pembuluh darah dapat menaikkan tekanan darah, mengganggu penyembuhan luka, dan menimbulkan perdarahan.

Pada kehamilan, antibodi IgG mulai banyak melewati plasenta pada trimester lanjut, sehingga bayi dapat terpapar dan vaksin hidup untuk bayi tersebut mungkin perlu ditunda. Keputusan memakai obat saat hamil menimbang bahaya penyakit dan paparan pada bayi.

```visual
{"id": "sasaran_efek", "jenis": "pasangan", "judul": "Sasaran dan efek yang diwaspadai", "pasangan": [{"a": "Anti TNF", "b": "tuberkulosis"}, {"a": "Anti CD20", "b": "hepatitis B bangkit"}, {"a": "Anti VEGF", "b": "hipertensi dan perdarahan"}, {"a": "Anti PD-1", "b": "radang organ"}, {"a": "Anti HER2", "b": "gangguan fungsi jantung"}]}
```

Satu sasaran yang sama dapat dipakai pada beberapa penyakit, misalnya anti TNF untuk artritis, penyakit radang usus, dan psoriasis. Sebaliknya, satu penyakit dapat diobati dengan antibodi yang sasarannya berbeda, sehingga bila satu gagal, jalur lain dapat dicoba.

Antibodi sering diberikan bersama kemoterapi atau obat lain. Urutan dan jeda pemberian mengikuti protokol, sebab sebagian reaksi berat lebih mungkin terjadi pada kombinasi tertentu.

Pada kanker, sebagian sel dapat berhenti menampilkan sasaran sehingga obat kehilangan tempat melekat. Hal ini salah satu cara tumor menjadi kebal, dan alasan pemeriksaan ulang kadang diperlukan.

Efek penghambat titik periksa dapat muncul beberapa bulan setelah terapi dimulai, bahkan setelah dihentikan, sehingga riwayat pemakaiannya harus selalu disampaikan.

## Keamanan dan penanganan

```visual
{"id": "infus", "jenis": "alur", "judul": "Reaksi infus", "langkah": [{"t": "Pantau tanda vital", "d": "", "nada": "info"}, {"t": "Perlambat atau hentikan", "d": "", "nada": "warn"}, {"t": "Obati gejala", "d": "", "nada": "info"}, {"t": "Siapkan penanganan anafilaksis", "d": "", "nada": "bad"}]}
```

**Reaksi infus** dapat berupa demam, menggigil, gatal, sesak, atau tekanan darah turun, paling sering pada pemberian pertama. Premedikasi dan laju lambat di awal sering dipakai. Anafilaksis harus dapat ditangani di tempat.

```visual
{"id": "kalk_laju", "jenis": "kalkulator", "judul": "Laju infus", "input": [{"k": "v", "l": "Volume", "v": 250, "u": "mL"}, {"k": "j", "l": "Lama", "v": 2, "u": "jam"}], "langkah": [], "hasil": {"l": "Laju", "f": "v/j", "u": "mL per jam", "catatan": "Ikuti protokol."}, "contoh": [{"nama": "lain", "nilai": {"v": 500, "j": 4}}]}
```

```visual
{"id": "skrining", "jenis": "pasangan", "judul": "Periksa sebelum penekan imun", "pasangan": [{"a": "Tuberkulosis", "b": "bisa reaktivasi"}, {"a": "Hepatitis B", "b": "bisa kambuh"}, {"a": "Vaksin hidup", "b": "dihindari"}, {"a": "Infeksi aktif", "b": "tunda terapi"}, {"a": "Kehamilan", "b": "timbang risiko"}]}
```

Sebelum memberi obat penekan imun seperti anti TNF, periksa **tuberkulosis** laten dan hepatitis B karena keduanya dapat teraktivasi kembali. Vaksin hidup umumnya dihindari selama terapi, dan vaksinasi yang diperlukan sebaiknya dilengkapi sebelumnya.

Pasien perlu tahu bahwa demam, batuk lama, luka yang tak sembuh, atau berat turun selama terapi harus segera diperiksa. Obat yang membuat sendi membaik juga membuat tubuh lebih sulit melawan infeksi tertentu.

```visual
{"id": "simpan", "jenis": "alur", "judul": "Penyiapan infus", "langkah": [{"t": "Periksa vial dan suhu", "d": "", "nada": "info"}, {"t": "Encerkan dengan pelarut yang benar", "d": "", "nada": "good"}, {"t": "Jangan dikocok", "d": "", "nada": "warn"}, {"t": "Label waktu dan batas pakai", "d": "", "nada": "info"}]}
```

Vial disimpan dingin, tidak dibekukan, tidak dikocok, dan dilarutkan atau diencerkan sesuai label. Setelah disiapkan, batas waktu pakai pendek dan harus tertulis pada label.

```visual
{"id": "kalk_dosis", "jenis": "kalkulator", "judul": "Dosis per berat badan", "input": [{"k": "d", "l": "Dosis per kg", "v": 5, "u": "mg"}, {"k": "b", "l": "Berat", "v": 60, "u": "kg"}], "langkah": [], "hasil": {"l": "Total", "f": "d*b", "u": "mg", "catatan": "Sekali infus."}, "contoh": [{"nama": "lain", "nilai": {"d": 8, "b": 70}}]}
```

```visual
{"id": "kalk_vial", "jenis": "kalkulator", "judul": "Jumlah vial", "input": [{"k": "d", "l": "Dosis", "v": 400, "u": "mg"}, {"k": "v", "l": "Isi per vial", "v": 100, "u": "mg"}], "langkah": [], "hasil": {"l": "Vial", "f": "d/v", "u": "vial", "catatan": "Bulatkan ke atas bila perlu."}, "contoh": [{"nama": "lain", "nilai": {"d": 600, "v": 150}}]}
```

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Saat infus antibodi, pasien menggigil dan gatal. Langkah?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Ada sesak atau tekanan turun?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Hentikan, tangani anafilaksis", "alasan": "Darurat.", "nada": "bad"}, "c": {"tanya": "Gejala ringan?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Perlambat, obati, pantau", "alasan": "Lanjut bila membaik sesuai protokol.", "nada": "warn"}, "e": {"hasil": "Hentikan sementara, panggil dokter", "alasan": "Nilai ulang.", "nada": "warn"}}}
```

> [!klinis] Skrining sebelum anti TNF
> Tanyakan riwayat tuberkulosis dan lakukan pemeriksaan sesuai pedoman sebelum terapi dimulai.

> [!warning] Reaksi infus berat
> Sesak atau tekanan darah turun saat infus: hentikan dan tangani sebagai anafilaksis.

Waktu paruh antibodi yang panjang berarti efek penekan imun tidak hilang begitu dosis ditunda. Pemantauan tetap diperlukan selama beberapa minggu, dan tenaga kesehatan lain perlu diberi tahu bahwa pasien memakai obat biologi.

Kartu pengingat berisi nama obat, tanggal suntikan terakhir, dan nomor kontak membantu bila pasien datang ke fasilitas lain dalam keadaan demam. Informasi sederhana ini dapat mempercepat pemeriksaan yang tepat.

Sebelum pasien pulang setelah infus, jelaskan tanda reaksi lambat seperti ruam, demam, atau nyeri sendi beberapa hari kemudian, serta kapan harus menghubungi rumah sakit.

Pemantauan laboratorium mengikuti obatnya, misalnya hitung darah, fungsi hati, fungsi jantung, atau fungsi tiroid. Catatan nilai awal membuat perubahan lebih mudah dikenali.

Premedikasi tidak menjamin bebas reaksi. Petugas tetap harus berada di dekat pasien pada menit-menit awal, ketika sebagian besar reaksi berat mulai terlihat.

Seluruh penyiapan dan pemberian dicatat, termasuk waktu mulai, laju, gejala yang muncul, serta tindakan yang diambil, sebagai bahan keputusan pada jadwal berikutnya.

## Penerapan: kembali ke batuk lama

Batuk menetap, keringat malam, demam, dan berat turun pada pemakai anti TNF harus dianggap tuberkulosis sampai terbukti lain. TNF alfa berperan menjaga kuman tuberkulosis terkurung, sehingga menekannya dapat membuat infeksi laten muncul kembali.

Tindakan: tunda dosis berikutnya, periksa dahak dan foto dada, obati infeksi, dan dokter menimbang kapan atau apakah terapi biologis dapat dilanjutkan. Jelaskan kepada pasien bahwa menunda satu dosis lebih aman daripada membiarkan infeksi menyebar, dan kontrol sendi tetap direncanakan.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: demam setelah anti-TNF", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Pasien memakai anti-TNF, kini batuk lama, demam, dan berat turun. Dugaan?", "opsi": [{"t": "Tuberkulosis aktif", "ke": "b"}, {"t": "Efek biasa saja", "ke": "x1"}]}, "x1": {"hasil": "Keliru", "alasan": "Bisa berbahaya.", "nada": "bad"}, "b": {"tanya": "Tindakan?", "opsi": [{"t": "Tunda dosis dan periksa segera", "ke": "c"}, {"t": "Lanjutkan suntikan", "ke": "x2"}]}, "x2": {"hasil": "Berbahaya", "alasan": "Infeksi menyebar.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Obati infeksi lebih dulu.", "nada": "good"}}}
```

Biosimilar antibodi harus menunjukkan kemiripan struktur, fungsi, farmakokinetik, dan keamanan dengan produk acuan. Perpindahan antarproduk dicatat dengan nomor bets, dan pasien diberi penjelasan agar tidak mengira obatnya sama sekali berbeda.

Keluarga pasien sebaiknya ikut diberi tahu, karena merekalah yang sering pertama kali melihat perubahan seperti lemas, demam, atau sesak di rumah.

## Sudut Dokter

Dokter melakukan skrining sebelum terapi, memantau infeksi dan efek imun, serta menentukan penanda sasaran yang perlu diperiksa.

Dokter juga perlu mendiskusikan pilihan lain bila terapi biologis harus dihentikan lama, agar nyeri dan peradangan tetap terkendali tanpa memperberat infeksi.

Kerja sama antara dokter, perawat, dan apoteker membuat terapi biologis yang rumit berjalan aman dari peresepan sampai pemantauan di rumah.

## Sudut Apoteker

Apoteker memeriksa dosis menurut berat badan, menyiapkan infus secara aseptik, mencatat nomor bets, dan mengedukasi tanda bahaya.

Apoteker dapat menyusun daftar periksa sebelum setiap pemberian: identitas pasien, nama dan dosis obat, berat badan terbaru, hasil skrining, tanda infeksi, vaksin terakhir, serta kesiapan obat untuk reaksi infus.

Semua temuan dicatat dengan jelas agar petugas berikutnya tidak perlu menebak apa yang sudah diperiksa dan apa yang belum dilakukan sebelum infus dimulai.

## Pola kasus high-yield {highyield}

- Fab mengikat, Fc memanggil imun.
- Hibridoma: sel B dan mieloma.
- Ximab kimerik, zumab humanisasi.
- Anti TNF: skrining tuberkulosis.
- Penghambat titik periksa: radang organ.
- Reaksi infus paling sering pada dosis pertama.

## Flashcard {kartu}

- [struktur antibodi] Apa susunan rantai pada antibodi IgG? :: Dua berat dan dua ringan
- [struktur antibodi] Apa bagian pengikat antigen antibodi? :: Lengan Fab
- [struktur antibodi] Apa bagian yang memanggil sel imun? :: Tangkai Fc
- [struktur antibodi] Apa fungsi daerah engsel antibodi? :: Memberi kelenturan lengan
- [struktur antibodi] Apa kelas antibodi yang menembus plasenta? :: Imunoglobulin G
- [struktur antibodi] Apa kelas antibodi terkait alergi? :: Imunoglobulin E
- [struktur antibodi] Apa massa molekul IgG kira-kira? :: Sekitar 150 ribu dalton
- [struktur antibodi] Apa daerah penentu kecocokan antigen? :: Putaran di daerah variabel
- [pembuatan antibodi] Apa gabungan sel B dan mieloma? :: Hibridoma
- [pembuatan antibodi] Apa keunggulan sel mieloma bagi hibridoma? :: Mampu membelah tanpa henti
- [pembuatan antibodi] Apa teknik tampilan pada virus bakteri? :: Phage display
- [pembuatan antibodi] Apa arti kata monoklonal pada antibodi? :: Berasal dari satu klon
- [pembuatan antibodi] Apa cara memurnikan antibodi yang khas? :: Kromatografi protein A
- [pembuatan antibodi] Apa hewan bergen antibodi manusia untuk? :: Membuat antibodi manusia penuh
- [pembuatan antibodi] Apa tujuan klon tunggal diisolasi? :: Antibodi seragam
- [pembuatan antibodi] Apa pola yang diawasi pada Fc? :: Glikosilasi
- [penamaan dan jenis] Apa antibodi yang seluruhnya dari tikus? :: Antibodi murine
- [penamaan dan jenis] Apa antibodi variabel tikus konstan manusia? :: Antibodi kimerik
- [penamaan dan jenis] Apa akhiran lama antibodi kimerik? :: Akhiran ximab
- [penamaan dan jenis] Apa akhiran lama antibodi humanisasi? :: Akhiran zumab
- [penamaan dan jenis] Apa akhiran lama antibodi manusia penuh? :: Akhiran umab
- [penamaan dan jenis] Apa akhiran lama antibodi tikus murni? :: Akhiran omab
- [penamaan dan jenis] Apa risiko antibodi asing bagi tubuh? :: Terbentuk antibodi anti-obat
- [penamaan dan jenis] Apa perubahan pada aturan nama baru? :: Petunjuk asal dihapus
- [mekanisme kerja] Apa singkatan pembunuhan oleh sel imun? :: ADCC oleh sel NK
- [mekanisme kerja] Apa sasaran pada limfoma sel B? :: Protein CD20
- [mekanisme kerja] Apa sasaran pada kanker payudara tertentu? :: Reseptor HER2
- [mekanisme kerja] Apa efek penghambat titik periksa? :: Melepas rem sel T
- [mekanisme kerja] Apa nama antibodi pembawa racun sel? :: Konjugat antibodi obat
- [mekanisme kerja] Apa penanda diperiksa sebelum anti HER2? :: Ekspresi HER2
- [mekanisme kerja] Apa arti netralisasi oleh antibodi? :: Menangkap molekul terlarut
- [mekanisme kerja] Apa efek samping imunoterapi checkpoint? :: Radang organ sendiri
- [keamanan dan penanganan] Apa skrining sebelum anti TNF? :: Tuberkulosis dan hepatitis B
- [keamanan dan penanganan] Apa vaksin yang dihindari saat terapi? :: Vaksin hidup
- [keamanan dan penanganan] Apa gejala reaksi infus ringan? :: Menggigil dan gatal
- [keamanan dan penanganan] Apa tindakan pada tekanan turun infus? :: Hentikan dan tangani anafilaksis
- [keamanan dan penanganan] Apa waktu reaksi infus paling sering? :: Pemberian pertama
- [keamanan dan penanganan] Apa larangan saat menyiapkan vial? :: Jangan dikocok atau dibekukan
- [keamanan dan penanganan] Apa keluhan wajib lapor pada anti-TNF? :: Demam dan batuk lama
- [keamanan dan penanganan] Apa yang ditulis pada label infus? :: Waktu siap dan batas pakai
