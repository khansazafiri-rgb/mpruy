<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Mengenali gugus fungsi dari spektrum inframerah.
- Menjelaskan prinsip spektrofotometri serapan atom.
- Menjelaskan alur spektrometri massa.
- Menyiapkan sampel secara benar.
- Menggabungkan beberapa data untuk identifikasi.

## Kasus pembuka

Bagian penerimaan bahan baku mengukur inframerah satu kiriman serbuk. Spektrumnya mirip pembanding, tetapi ada satu pita tambahan di daerah karbonil yang tidak ada pada pembanding. Pemasok mengatakan bahwa bahannya sama dan meminta segera dipakai.

Apa arti pita tambahan itu, dan bolehkah bahan diluluskan?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "IR, AAS, MS", "d": "identitas dan unsur", "anak": [{"t": "IR", "d": "ikatan", "anak": [{"t": "Gugus"}]}, {"t": "AAS", "d": "atom", "anak": [{"t": "Logam"}]}, {"t": "MS", "d": "massa", "anak": [{"t": "m/z"}]}, {"t": "Sampel", "d": "siapkan", "anak": [{"t": "Destruksi"}]}, {"t": "Gabung", "d": "bukti", "anak": [{"t": "Struktur"}]}]}}
```

Tiga teknik di bab ini menjawab pertanyaan yang berbeda. **Inframerah** melihat ikatan dan gugus, **serapan atom** menghitung unsur, dan **spektrometri massa** menimbang ion. Bersama UV-Vis, ketiganya menjadi alat identifikasi utama.

```visual
{"id": "banding", "jenis": "banding", "judul": "Tiga teknik", "baris": ["Melihat apa", "Hasil"], "panel": [{"judul": "IR", "nilai": ["getaran ikatan", "gugus fungsi"], "nada": "info"}, {"judul": "AAS", "nilai": ["serapan atom bebas", "kadar unsur"], "nada": "good"}, {"judul": "MS", "nilai": ["massa ion", "bobot dan pecahan"], "nada": "warn"}]}
```

```visual
{"id": "hemat", "jenis": "banding", "judul": "Memilih teknik", "baris": ["Pertanyaan"], "panel": [{"judul": "IR", "nilai": ["benarkah zatnya ini"], "nada": "info"}, {"judul": "AAS", "nilai": ["berapa logam berat"], "nada": "bad"}, {"judul": "MS", "nilai": ["apa produk urai tak dikenal"], "nada": "warn"}]}
```

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Teknik mana?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Mencari kadar unsur logam?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "AAS atau ICP", "alasan": "Atom bebas.", "nada": "good"}, "c": {"tanya": "Perlu massa molekul?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "MS", "alasan": "Sering bergandeng kromatografi.", "nada": "info"}, "e": {"hasil": "IR untuk gugus, UV untuk kadar", "alasan": "Pilih sesuai tujuan.", "nada": "warn"}}}
```

Mengapa tiga teknik ini dipelajari bersama? Karena di pabrik obat dan laboratorium mutu ketiganya muncul pada titik yang berbeda dari satu alur yang sama. Saat bahan baku tiba, inframerah memastikan zatnya benar. Saat produk jadi diuji cemaran, serapan atom atau metode plasma menghitung logam. Saat muncul puncak tak dikenal pada kromatogram, spektrometri massa membantu menebak apa zat itu.

Cara memilihnya sederhana: tanyakan lebih dulu informasi apa yang dibutuhkan. Identitas, jumlah unsur, atau massa molekul adalah tiga jawaban yang berbeda, dan tidak ada satu alat yang paling baik untuk semuanya.

Ketiga teknik ini berbagi satu cara berpikir: ada energi atau massa yang diukur, ada pola yang dihasilkan, dan pola itu dibandingkan dengan sesuatu yang diketahui. Pembeda utamanya hanyalah apa yang diukur. Inframerah mengukur energi getaran, serapan atom mengukur cahaya yang diambil atom, dan spektrometri massa mengukur perbandingan massa terhadap muatan.

Sebelum menafsirkan angka apa pun, catat kondisi pengukurannya. Spektrum yang sama dapat terlihat berbeda bila sampelnya lembap, terlalu tebal, atau diukur dengan cara yang berbeda, sehingga perbandingan hanya adil bila kondisinya disamakan.

Tidak perlu menghafal seluruh tabel angka. Cukup beberapa jangkar: hidroksil dan amina di atas 3200, ikatan karbon hidrogen sekitar 2900, rangkap tiga sekitar 2200, karbonil sekitar 1700, cincin aromatik sekitar 1600 dan 1500, lalu sisanya daerah sidik jari. Dengan jangkar itu sebagian besar spektrum obat dapat dibaca secara kasar.

Satu aturan praktis yang menyelamatkan: jangan menyimpulkan adanya gugus dari satu pita saja. Gugus yang benar biasanya meninggalkan lebih dari satu jejak, dan tidak adanya pita yang seharusnya muncul sama informatifnya dengan adanya pita.

Latihan yang berguna adalah mengambil struktur obat sederhana, menebak pita apa saja yang akan muncul, lalu membandingkan dengan spektrum aslinya. Selisih antara tebakan dan kenyataan mengajarkan lebih banyak daripada menghafal tabel.

## Inframerah

Radiasi inframerah tidak cukup kuat untuk memindahkan elektron, tetapi cukup untuk menggetarkan ikatan. Tiap jenis ikatan bergetar pada energi tertentu, sehingga muncul sebagai pita pada **bilangan gelombang** yang khas.

```visual
{"id": "ir_daerah", "jenis": "banding", "judul": "Daerah serapan IR", "baris": ["cm-1", "Ciri"], "panel": [{"judul": "O-H, N-H", "nilai": ["3200-3600", "O-H lebar"], "nada": "info"}, {"judul": "C-H alifatik", "nilai": ["2850-2960", "tajam"], "nada": "good"}, {"judul": "C=O", "nilai": ["1650-1750", "kuat dan tajam"], "nada": "bad"}, {"judul": "Sidik jari", "nilai": ["di bawah 1500", "khas tiap molekul"], "nada": "warn"}]}
```

```visual
{"id": "getar", "jenis": "pasangan", "judul": "Gugus dan angka kira-kira", "pasangan": [{"a": "Hidroksil", "b": "pita lebar di 3300"}, {"a": "Karbonil ester", "b": "sekitar 1735"}, {"a": "Karbonil amida", "b": "sekitar 1650"}, {"a": "Nitril", "b": "sekitar 2250"}, {"a": "Cincin aromatik", "b": "sekitar 1500 dan 1600"}]}
```

Daerah di bawah sekitar 1500 per sentimeter disebut **daerah sidik jari**, sebab pita-pitanya rumit dan khas tiap senyawa. Karena itu identitas bahan sering ditetapkan dengan membandingkan seluruh spektrum dengan pembanding.

```visual
{"id": "kalk_wn", "jenis": "kalkulator", "judul": "Bilangan gelombang", "input": [{"k": "l", "l": "Panjang gelombang", "v": 5.85, "u": "mikrometer"}], "langkah": [], "hasil": {"l": "cm-1", "f": "10000/l", "u": "cm-1", "catatan": "Kebalikan panjang gelombang."}, "contoh": [{"nama": "3 um", "nilai": {"l": 3}}]}
```

```visual
{"id": "ir_sampel", "jenis": "banding", "judul": "Cara menyiapkan sampel IR", "baris": ["Cara", "Catatan"], "panel": [{"judul": "Pelet KBr", "nilai": ["digerus dengan KBr", "hindari lembap"], "nada": "info"}, {"judul": "ATR", "nilai": ["tekan pada kristal", "cepat, sedikit persiapan"], "nada": "good"}, {"judul": "Film cair", "nilai": ["di antara dua keping", "untuk cairan"], "nada": "warn"}]}
```

Ikatan yang menyerap inframerah adalah ikatan yang getarannya mengubah momen dipol molekul. Ikatan antara dua atom sama dalam molekul simetris tidak menyerap, sedangkan ikatan polar seperti karbon dan oksigen menyerap sangat kuat. Karena itu pita karbonil hampir selalu mencolok dan menjadi penanda pertama yang dicari.

Letak pita dipengaruhi kekuatan ikatan dan massa atom. Ikatan rangkap dua bergetar lebih cepat daripada tunggal, dan rangkap tiga lebih cepat lagi. Ikatan yang melibatkan hidrogen, karena atomnya ringan, muncul di bilangan gelombang tinggi. Konjugasi dan ikatan hidrogen menggeser angka ke bawah, sehingga nilai dalam tabel adalah perkiraan, bukan angka pasti.

Saat membaca spektrum, mulai dari daerah tinggi: adakah pita lebar O-H atau N-H, adakah C-H di bawah 3000, adakah karbonil, lalu baru daerah sidik jari untuk perbandingan.

Sampel yang terlalu banyak atau terlalu tebal membuat pita jenuh dan melebar sehingga puncak rata di dasar. Sampel terlalu sedikit membuat pita lemah dan tenggelam dalam derau. Mendapat spektrum yang baik adalah soal menimbang jumlah yang pas, biasanya sekitar satu bagian sampel dengan seratus bagian kalium bromida.

Dalam obat, gugus yang paling sering diperiksa adalah karbonil ester, amida, dan asam, nitro, serta amina. Ester pada aspirin dan asam karboksilatnya, misalnya, memberi dua pita karbonil yang berbeda letaknya, sehingga hilangnya salah satu setelah hidrolisis mudah terlihat.

Inframerah dekat, yang berada di antara tampak dan inframerah biasa, dipakai pabrik untuk memeriksa bahan lewat kemasan tanpa merusaknya, dengan bantuan model statistik. Metode ini cepat tetapi memerlukan kalibrasi yang baik dari banyak sampel.

Spektrum inframerah modern diperoleh dengan alat transformasi Fourier. Semua frekuensi diukur bersamaan lalu diolah secara matematis menjadi spektrum, sehingga hasilnya cepat, peka, dan derau dapat dikurangi dengan menjumlahkan banyak pemindaian. Latar udara diukur lebih dulu dan dikurangkan.

Ketika mengukur, urutan dimulai dari blanko, lalu baku dari encer ke pekat, kemudian sampel, dan baku pemeriksa diselipkan secara berkala untuk memastikan sinyal tidak bergeser selama pengukuran berlangsung.

Spektroskopi inframerah juga dapat dipakai secara kuantitatif, tetapi ketelitiannya biasanya lebih rendah daripada UV-Vis karena ketebalan sampel sulit dibuat seragam. Untuk penetapan kadar, metode lain lebih disukai.

## Serapan atom

```visual
{"id": "aas", "jenis": "skema", "judul": "Alur AAS: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"nyala atau tungku\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Atomisasi</text></g><g data-tip=\"garis khas\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Lampu katoda</text></g><g data-tip=\"sebanding kadar\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Serapan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga tahap"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"nyala atau tungku\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Atomisasi</text></g><g data-tip=\"garis khas\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Lampu katoda</text></g><g data-tip=\"sebanding kadar\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Serapan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Jadi atom bebas"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"nyala atau tungku\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Atomisasi</text></g><g data-tip=\"garis khas\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Lampu katoda</text></g><g data-tip=\"sebanding kadar\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Serapan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Unsur sama"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"nyala atau tungku\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Atomisasi</text></g><g data-tip=\"garis khas\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Lampu katoda</text></g><g data-tip=\"sebanding kadar\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Serapan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Hukum Beer"]}]}
```

Pada **spektrofotometri serapan atom**, sampel dipanaskan menjadi atom bebas. Atom itu menyerap cahaya pada panjang gelombang khas yang berasal dari **lampu katoda berongga** berbahan unsur yang sama, sehingga metodenya sangat selektif.

```visual
{"id": "atomisasi", "jenis": "tahap", "judul": "Kepekaan atomisasi", "tahap": [{"label": "1", "judul": "Nyala", "nada": "info", "butir": ["ppm, cepat"]}, {"label": "2", "judul": "Tungku grafit", "nada": "good", "butir": ["ppb, sampel sedikit"]}, {"label": "3", "judul": "Hidrida", "nada": "warn", "butir": ["As, Se"]}, {"label": "4", "judul": "Uap dingin", "nada": "bad", "butir": ["Hg"]}]}
```

```visual
{"id": "ganggu_aas", "jenis": "pasangan", "judul": "Gangguan AAS", "pasangan": [{"a": "Fosfat pada Ca", "b": "tambah La atau Sr"}, {"a": "Ionisasi K, Na", "b": "tambah CsCl"}, {"a": "Serapan latar", "b": "koreksi deuterium"}, {"a": "Viskositas beda", "b": "samakan matriks"}, {"a": "Kontaminasi wadah", "b": "bilas asam"}]}
```

```visual
{"id": "kalk_aas", "jenis": "kalkulator", "judul": "Kadar logam dari kurva", "input": [{"k": "a", "l": "Serapan", "v": 0.3, "u": ""}, {"k": "k", "l": "Kemiringan", "v": 0.05, "u": "per ppm"}, {"k": "f", "l": "Pengenceran", "v": 10, "u": ""}], "langkah": [], "hasil": {"l": "ppm asli", "f": "a*f/k", "u": "ppm", "catatan": "Kurva melalui nol."}, "contoh": [{"nama": "lain", "nilai": {"a": 0.2, "k": 0.05, "f": 50}}]}
```

Perbedaan penting dengan UV-Vis: di sini yang menyerap adalah atom, bukan molekul, sehingga pita serapannya sangat sempit. Itulah sebabnya sumber cahaya harus memancarkan garis yang sama sempitnya, yaitu lampu katoda berongga dengan unsur yang dicari. Tiap unsur memerlukan lampu sendiri.

Nyala menguapkan pelarut, memecah senyawa, dan membebaskan atom. Sampel dengan banyak garam atau bahan organik dapat menyumbat pembakar atau menimbulkan latar, sehingga matriks baku dibuat semirip mungkin dengan sampel. Koreksi latar dengan lampu deuterium memisahkan serapan atom dari serapan dan hamburan latar.

Untuk banyak unsur sekaligus dan kadar sangat rendah, dipakai plasma induktif berpasangan dengan emisi atau massa, yang dikenal sebagai ICP-OES dan ICP-MS.

Contoh hitungan AAS: kurva memberi 0,05 serapan per ppm. Sampel yang diencerkan sepuluh kali memberi 0,3, sehingga kadar larutan encer 6 ppm dan kadar asli 60 ppm. Seperti pada UV-Vis, pengenceran harus selalu dikalikan kembali.

Kadar yang dinyatakan ppm berarti bagian per juta, kira-kira satu miligram per liter untuk larutan encer. Untuk sampel padat hasil diubah menjadi mikrogram per gram dengan mengalikan kadar terbaca dengan volume akhir lalu membaginya dengan massa sampel.

Batas deteksi tungku grafit jauh lebih rendah daripada nyala karena seluruh sampel diubah menjadi atom dalam ruang kecil dan atom bertahan lebih lama di lintasan cahaya. Harganya, waktu ukur lebih lama dan keterulangannya lebih peka terhadap cara menyuntik. Program suhu tungku diatur bertahap: pengeringan, pengabuan untuk membuang matriks, lalu atomisasi cepat.

Uap dingin untuk raksa memanfaatkan sifat raksa yang sudah menguap pada suhu ruang setelah direduksi, sehingga tidak perlu nyala sama sekali. Teknik hidrida mengubah arsen atau selenium menjadi gas sehingga terpisah dari matriks sebelum diatomisasi.

Elektrosemprot membuat tetesan halus bermuatan yang pelarutnya menguap hingga tersisa ion gas. Karena lembut, molekul besar dan rapuh bisa sampai ke detektor dalam keadaan utuh.

Perbedaan antara nyala dan plasma terletak pada suhunya. Plasma jauh lebih panas sehingga hampir semua unsur terurai sempurna, dan banyak unsur terbaca sekaligus dalam satu kali suntik.

## Spektrometri massa

```visual
{"id": "ms", "jenis": "skema", "judul": "Alat massa: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"beri muatan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ionisasi</text></g><g data-tip=\"penganalisis\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pemisahan m/z</text></g><g data-tip=\"spektrum\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Detektor</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga bagian"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"beri muatan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ionisasi</text></g><g data-tip=\"penganalisis\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pemisahan m/z</text></g><g data-tip=\"spektrum\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Detektor</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["EI atau ESI"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"beri muatan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ionisasi</text></g><g data-tip=\"penganalisis\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pemisahan m/z</text></g><g data-tip=\"spektrum\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Detektor</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Kuadrupol, TOF"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"beri muatan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ionisasi</text></g><g data-tip=\"penganalisis\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pemisahan m/z</text></g><g data-tip=\"spektrum\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Detektor</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Intensitas"]}]}
```

**Spektrometri massa** mengubah molekul menjadi ion, memisahkan ion menurut perbandingan massa dan muatan, lalu menghitung jumlahnya. Hasilnya grafik intensitas terhadap m/z.

```visual
{"id": "ionisasi", "jenis": "banding", "judul": "Sumber ion", "baris": ["Sifat", "Cocok"], "panel": [{"judul": "EI", "nilai": ["keras, banyak pecahan", "molekul kecil volatil"], "nada": "bad"}, {"judul": "ESI", "nilai": ["lunak", "polar, besar, LC"], "nada": "good"}, {"judul": "MALDI", "nilai": ["lunak, matriks dan laser", "protein, polimer"], "nada": "info"}]}
```

```visual
{"id": "spektrum", "jenis": "pasangan", "judul": "Membaca spektrum massa", "pasangan": [{"a": "Ion molekul", "b": "bobot molekul"}, {"a": "Puncak dasar", "b": "paling tinggi"}, {"a": "M+2 rasio 3:1", "b": "satu atom klor"}, {"a": "M+2 rasio 1:1", "b": "satu atom brom"}, {"a": "Massa ganjil", "b": "jumlah N ganjil"}]}
```

```visual
{"id": "kalk_mz", "jenis": "kalkulator", "judul": "m/z ion bermuatan", "input": [{"k": "m", "l": "Massa molekul", "v": 1000, "u": ""}, {"k": "z", "l": "Muatan", "v": 2, "u": ""}], "langkah": [], "hasil": {"l": "m/z", "f": "(m+z)/z", "u": "", "catatan": "Proton massanya 1."}, "contoh": [{"nama": "muatan 4", "nilai": {"m": 4000, "z": 4}}]}
```

Alat ini sangat peka dan sering digandeng dengan kromatografi, yaitu LC-MS dan GC-MS, sehingga campuran dipisahkan lebih dulu baru ditimbang.

Penganalisis massa memiliki beberapa bentuk. Kuadrupol menyaring ion berdasar kestabilan lintasannya dalam medan listrik dan relatif murah. Waktu tempuh mengukur lama ion terbang menuju detektor, yang ringan tiba lebih dulu. Alat beresolusi tinggi dapat membedakan massa yang sangat dekat sehingga rumus molekul dapat ditebak.

Pada ionisasi lunak, ion yang tampak sering berupa molekul ditambah proton, ditulis M+H. Pada molekul besar, satu molekul dapat membawa beberapa proton sehingga muncul pada m/z yang lebih kecil daripada massanya. Itu harus diperhitungkan saat menafsirkan.

Puncak isotop juga memberi petunjuk tambahan. Klorin memiliki isotop 35 dan 37 dengan perbandingan sekitar tiga banding satu, sedangkan bromin 79 dan 81 hampir satu banding satu. Sepasang puncak yang terpisah dua satuan massa dengan pola seperti itu sangat khas.

Kaidah nitrogen menyatakan bahwa molekul netral bermassa ganjil mengandung jumlah atom nitrogen yang ganjil, bila hanya terdiri dari unsur umum. Kaidah ini membantu menyaring rumus yang mungkin sebelum informasi lain diperiksa.

Pecahan juga bercerita. Kehilangan 18 sering berarti lepasnya air, 28 dapat berarti lepasnya karbon monoksida, dan 44 lepasnya karbon dioksida. Pola ini membantu menebak gugus yang dimiliki, meskipun selalu perlu dikonfirmasi.

Spektrum massa yang baik membutuhkan sampel yang bersih. Garam dan penyangga yang tidak menguap dapat menekan ionisasi sehingga sinyal zat yang dicari hilang, masalah yang disebut penekanan ion. Pemisahan kromatografi dan pembersihan sampel menguranginya, begitu pula pemilihan penyangga yang mudah menguap.

Semua langkah persiapan dicatat, termasuk waktu dan suhu, sehingga bila hasil dipertanyakan, orang lain dapat mengulang persis langkah yang sama.

Hal yang sering terlupakan adalah stabilitas larutan hasil preparasi. Beberapa logam menempel pada dinding wadah bila larutan dibiarkan tanpa asam, sehingga kadarnya tampak turun. Menambahkan sedikit asam nitrat menjaga logam tetap terlarut.

## Persiapan sampel

```visual
{"id": "destruksi", "jenis": "alur", "judul": "Menyiapkan sampel logam", "langkah": [{"t": "Timbang sampel", "d": "", "nada": "info"}, {"t": "Destruksi asam/panas", "d": "matriks organik hancur", "nada": "warn"}, {"t": "Encerkan ke volume", "d": "", "nada": "good"}, {"t": "Blanko destruksi", "d": "koreksi kontaminasi", "nada": "bad"}]}
```

Persiapan menentukan mutu hasil. Untuk logam, bahan organik dihancurkan dengan asam dan panas, misalnya destruksi dalam bejana tertutup berbantuan gelombang mikro agar unsur yang mudah menguap tidak hilang.

```visual
{"id": "kalk_prep", "jenis": "kalkulator", "judul": "Kadar dalam sampel padat", "input": [{"k": "c", "l": "Terbaca", "v": 2, "u": "ug/mL"}, {"k": "v", "l": "Volume akhir", "v": 50, "u": "mL"}, {"k": "s", "l": "Massa sampel", "v": 0.5, "u": "g"}], "langkah": [], "hasil": {"l": "ug/g", "f": "c*v/s", "u": "ug/g", "catatan": "Jumlah per massa."}, "contoh": [{"nama": "lain", "nilai": {"c": 4, "v": 100, "s": 2}}]}
```

Blanko menjalani semua langkah yang sama untuk mengukur kontaminasi dari pereaksi dan wadah.

Untuk inframerah, pelet dibuat dengan menggerus sampel bersama kalium bromida kering lalu menekannya menjadi keping tipis bening. Uap air menghasilkan pita lebar yang mengacaukan daerah hidroksil, sehingga bahan dan cetakan harus kering. Cara ATR jauh lebih cepat, tetapi kristal harus bersih dan kontak sampel harus baik.

Pada analisis logam renik, kontaminasi adalah musuh utama. Air harus sangat murni, pereaksi bermutu tinggi, dan peralatan dibilas asam. Debu atau wadah logam dapat memberi angka yang jauh lebih tinggi daripada isi sebenarnya.

Untuk destruksi kering, sampel diabukan dalam tanur lalu abunya dilarutkan dengan asam. Cara ini sederhana tetapi unsur yang mudah menguap seperti raksa dan arsen dapat hilang, sehingga destruksi basah tertutup lebih disukai untuk unsur tersebut.

Uji perolehan kembali dengan menambahkan sejumlah logam yang diketahui ke dalam sampel sebelum destruksi menunjukkan apakah ada yang hilang atau tertutupi di sepanjang proses. Nilai yang jauh dari seratus persen menandakan metode harus diperbaiki.

Penimbangan sampel padat harus dari serbuk yang sudah dihomogenkan, dan jumlahnya dicatat persis. Tablet digerus, salep diaduk, dan cairan dikocok sebelum diambil. Sampel yang tidak mewakili membuat angka seteliti apa pun tidak berarti.

Pada tahap ini sikap skeptis sangat berguna: tanyakan apa lagi yang bisa menjelaskan pola yang sama sebelum menetapkan satu jawaban.

Basis data spektrum massa dan inframerah membantu pencarian kemiripan, tetapi skor kemiripan hanyalah petunjuk, bukan bukti. Orang yang membaca tetap harus memeriksa apakah struktur usulan cocok dengan seluruh data.

## Interpretasi gabungan

```visual
{"id": "bukti", "jenis": "alur", "judul": "Menyusun struktur", "langkah": [{"t": "MS: berapa massanya", "d": "", "nada": "info"}, {"t": "IR: gugus apa", "d": "", "nada": "good"}, {"t": "UV: sistem terkonjugasi", "d": "", "nada": "warn"}, {"t": "Cocokkan pembanding", "d": "", "nada": "bad"}]}
```

```visual
{"id": "kasus_alur", "jenis": "alur", "judul": "Identifikasi bahan baku", "langkah": [{"t": "Bandingkan spektrum IR", "d": "dengan pembanding", "nada": "info"}, {"t": "Sama di semua puncak", "d": "identitas cocok", "nada": "good"}, {"t": "Puncak tambahan", "d": "cemaran atau polimorf", "nada": "warn"}, {"t": "Selidiki", "d": "", "nada": "bad"}]}
```

Satu teknik jarang cukup. Massa molekul dari MS, gugus dari IR, dan sistem terkonjugasi dari UV saling menguatkan, sedangkan bahan pembanding memberi patokan terakhir.

> [!klinis] Logam berat dalam sediaan
> Cemaran logam seperti timbal atau arsen berbahaya pada paparan jangka panjang, sehingga dibatasi ketat.

> [!warning] Gas dan asam
> Nyala asetilena dan destruksi asam pekat memerlukan lemari asam dan prosedur darurat.

Susunan pembuktian yang baik bergerak dari pertanyaan umum ke khusus. Massa molekul menyaring calon, rasio isotop menunjukkan adanya halogen, inframerah menunjukkan gugus, UV-Vis menunjukkan konjugasi, lalu satu pembanding resmi memastikan. Bila satu data bertentangan, jangan diabaikan; ia menunjukkan asumsi yang salah atau cemaran.

Perbandingan spektrum dilakukan pada kondisi yang sama dengan pembanding, sebab bentuk kristal dan kelembapan dapat mengubah pita. Bila perbedaan hanya pada bentuk kristal, farmakope kadang meminta keduanya dilarutkan dan diuapkan kembali dengan pelarut yang sama sebelum diukur ulang.

Kasus ini juga mengingatkan bahwa tekanan waktu tidak boleh mengalahkan bukti. Bahan yang belum jelas identitasnya tidak masuk produksi, sebab kesalahan di awal akan ikut terbawa ke semua bets yang dibuat darinya dan jauh lebih mahal diperbaiki daripada menunda satu hari.

Bila penyebabnya ternyata bentuk kristal yang berbeda, keputusan selanjutnya bergantung pada persyaratan: apakah bentuk itu diizinkan dan apakah memengaruhi kelarutan serta ketersediaan obat. Bentuk kristal yang berbeda dapat larut jauh lebih lambat walaupun secara kimia zatnya sama.

Pemasok diberi tahu temuan tersebut beserta spektrumnya, dan penyelidikan mencakup proses pembuatan, penyimpanan, serta pengiriman bahan.

Keputusan apa pun dicatat beserta alasannya, sehingga pemeriksa berikutnya dapat melihat mengapa bahan itu ditahan atau dilepas.

## Penerapan: kembali ke pita tambahan

Pita tambahan menandakan ada sesuatu yang berbeda: cemaran, hasil urai, bentuk kristal lain, atau kesalahan preparasi. Preparasi diulang, dibandingkan dalam kondisi yang sama, dan bahan ditahan sambil diperiksa lebih lanjut.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: bahan baku", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Spektrum IR bahan baku punya pita berbeda dari pembanding. Langkah?", "opsi": [{"t": "Periksa preparasi dan kemungkinan polimorf atau cemaran", "ke": "b"}, {"t": "Terima karena mirip", "ke": "x1"}, {"t": "Buang seluruh bahan tanpa telusur", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Mirip bukan sama.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Telusur dulu penyebabnya.", "nada": "bad"}, "b": {"tanya": "Preparasi diulang, tetap beda. Berikutnya?", "opsi": [{"t": "Uji tambahan dan tahan bahan sambil diselidiki", "ke": "c"}, {"t": "Luluskan dulu", "ke": "x3"}]}, "x3": {"hasil": "Keliru", "alasan": "Bahan belum terbukti identitasnya.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Karantina dan dokumentasi.", "nada": "good"}}}
```

Keputusan akhir juga melihat jumlah dan jenis pita yang berbeda, riwayat pemasok, dan hasil uji lain. Satu data yang mencurigakan cukup alasan untuk menahan, tetapi belum cukup untuk menyimpulkan penyebabnya.

## Sudut Dokter

Dokter perlu tahu bahwa paparan logam berat dapat berasal dari produk yang tidak diawasi, sehingga riwayat penggunaan jamu dan suplemen ditanyakan bila gejala tidak jelas.

Bila paparan dicurigai, pasien dirujuk untuk pemeriksaan kadar logam dalam darah atau urine, dan sisa produk disimpan untuk diperiksa.

Menanyakan merek, tempat membeli, dan lama pemakaian membantu menelusuri sumber paparan sehingga orang lain yang memakai produk yang sama juga dapat diingatkan.

Informasi tersebut juga berguna saat melapor kepada badan pengawas, sehingga penarikan produk yang berbahaya dapat dipertimbangkan dengan dasar yang jelas.

## Sudut Apoteker

Apoteker mengendalikan penerimaan bahan baku dengan uji identitas, mengarantina bahan yang meragukan, dan mendokumentasikan setiap penyimpangan.

## Pola kasus high-yield {highyield}

- Pita kuat 1700: karbonil.
- Lebar di 3300: hidroksil.
- Logam berat: AAS atau ICP.
- ESI lunak untuk molekul polar besar.
- M dan M+2 rasio 3:1: klor.
- Blanko menangkap kontaminasi.

## Flashcard {kartu}

- [inframerah] Apa yang diserap radiasi inframerah? :: Getaran ikatan molekul
- [inframerah] Apa satuan sumbu spektrum inframerah? :: Bilangan gelombang (cm-1)
- [inframerah] Apa daerah khas tiap senyawa? :: Sidik jari (di bawah 1500)
- [inframerah] Apa daerah serapan gugus karbonil? :: Sekitar 1650-1750
- [inframerah] Apa ciri pita gugus hidroksil? :: Lebar sekitar 3300
- [inframerah] Apa daerah serapan gugus nitril? :: Sekitar 2250 cm-1
- [inframerah] Apa cara sampel tanpa pelet? :: ATR (pantulan teredam)
- [inframerah] Apa pengganggu pada pelet KBr? :: Kelembapan (air)
- [serapan atom] Apa sumber cahaya metode AAS? :: Lampu katoda berongga
- [serapan atom] Apa wujud unsur saat diukur? :: Atom bebas (gas)
- [serapan atom] Apa gas nyala yang lazim? :: Udara dan asetilena
- [serapan atom] Apa atomisasi paling peka lazim? :: Tungku grafit (ppb)
- [serapan atom] Apa teknik khusus raksa renik? :: Uap dingin (Hg)
- [serapan atom] Apa teknik untuk unsur arsen? :: Pembentukan hidrida (arsin)
- [serapan atom] Apa zat pelepas gangguan fosfat? :: Lantanum atau stronsium
- [serapan atom] Apa penekan gangguan ionisasi alkali? :: Garam cesium klorida
- [spektrometri massa] Apa besaran yang dipisahkan alat? :: Massa per muatan
- [spektrometri massa] Apa ion molekul utuh bernama? :: Ion molekul (M+)
- [spektrometri massa] Apa puncak paling tinggi bernama? :: Puncak dasar (base)
- [spektrometri massa] Apa ionisasi keras banyak pecahan? :: Tumbukan elektron (EI)
- [spektrometri massa] Apa ionisasi lunak untuk LC? :: Elektrosemprot (ESI)
- [spektrometri massa] Apa rasio isotop klor M+2? :: Tiga banding satu
- [spektrometri massa] Apa rasio isotop brom M+2? :: Satu banding satu
- [spektrometri massa] Apa arti massa molekul ganjil? :: Nitrogen jumlah ganjil
- [persiapan sampel] Apa tujuan destruksi bahan organik? :: Membebaskan unsur logam
- [persiapan sampel] Apa cara destruksi cegah penguapan? :: Bejana tertutup gelombang mikro
- [persiapan sampel] Apa guna blanko destruksi asam? :: Koreksi kontaminasi pereaksi
- [persiapan sampel] Apa wadah aman analisis renik? :: Bilas asam lebih dulu
- [persiapan sampel] Apa asam umum destruksi logam? :: Asam nitrat pekat
- [persiapan sampel] Apa satuan kadar sampel padat? :: Mikrogram per gram
- [persiapan sampel] Apa cara atasi matriks berbeda? :: Penambahan baku (adisi)
- [persiapan sampel] Apa keharusan sampel padat diambil? :: Homogen dan mewakili
- [interpretasi gabungan] Apa data pemberi massa molekul? :: Spektrometri massa (MS)
- [interpretasi gabungan] Apa data pemberi gugus fungsi? :: Inframerah (IR)
- [interpretasi gabungan] Apa data pemberi sistem konjugasi? :: UV-Vis (serapan)
- [interpretasi gabungan] Apa patokan terakhir identitas senyawa? :: Bahan pembanding resmi
- [interpretasi gabungan] Apa gandengan pemisah dan massa? :: LC-MS atau GC-MS
- [interpretasi gabungan] Apa arti pita tambahan spektrum? :: Cemaran atau polimorf
- [interpretasi gabungan] Apa tindakan bahan diragukan identitasnya? :: Karantina lalu selidiki
- [interpretasi gabungan] Apa keunggulan bukti dari banyak? :: Saling menguatkan kesimpulan
