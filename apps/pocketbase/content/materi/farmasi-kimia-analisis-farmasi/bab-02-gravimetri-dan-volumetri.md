<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan tahap analisis gravimetri.
- Membedakan baku primer dan sekunder.
- Menjelaskan kurva titrasi asam basa.
- Memilih indikator yang sesuai.
- Menghitung kadar dari data titrasi dan gravimetri.

## Kasus pembuka

Seorang mahasiswa menetapkan kadar tablet asetosal dengan titrasi memakai larutan NaOH yang dibuat bulan lalu dan disimpan dalam botol yang sering terbuka. Hasilnya 108 persen, padahal tabletnya sudah lolos uji di pabrik.

Apa yang salah dengan larutan itu, dan bagaimana seharusnya titran dipastikan?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Analisis klasik", "d": "massa dan volume", "anak": [{"t": "Gravimetri", "d": "timbang", "anak": [{"t": "Endapan"}]}, {"t": "Baku", "d": "larutan", "anak": [{"t": "Primer"}]}, {"t": "Asam basa", "d": "titrasi", "anak": [{"t": "Kurva"}]}, {"t": "Indikator", "d": "akhir", "anak": [{"t": "pH"}]}, {"t": "Kadar", "d": "hitung", "anak": [{"t": "Ekivalen"}]}]}}
```

Gravimetri dan volumetri adalah cara klasik yang masih dipakai farmakope. Keduanya tidak memerlukan alat mahal dan hasilnya dapat ditelusuri langsung ke massa dan volume.

```visual
{"id": "dua", "jenis": "banding", "judul": "Dua cara klasik", "baris": ["Yang diukur", "Kelebihan"], "panel": [{"judul": "Gravimetri", "nilai": ["massa endapan atau sisa", "mutlak, tanpa baku"], "nada": "info"}, {"judul": "Volumetri", "nilai": ["volume titran", "cepat, murah"], "nada": "good"}]}
```

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Metode mana?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Zat punya sifat asam/basa cukup kuat?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Titrasi asam basa", "alasan": "Pilih indikator.", "nada": "good"}, "c": {"tanya": "Dapat diendapkan murni?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Gravimetri", "alasan": "Timbang endapan.", "nada": "info"}, "e": {"hasil": "Cari titrasi khusus atau instrumen", "alasan": "Redoks, kompleks, spektro.", "nada": "warn"}}}
```

Mengapa cara lama masih dipelajari? Pertama, hasilnya bersandar pada massa, volume, dan perbandingan reaksi, sehingga menjadi acuan untuk menilai metode instrumen. Kedua, banyak uji mutu rutin seperti susut pengeringan, sisa pemijaran, dan pembakuan titran masih memakainya. Ketiga, ia melatih cara berpikir kuantitatif: setiap angka harus bisa dijelaskan asalnya.

Keterbatasannya juga jelas. Keduanya kurang peka untuk kadar sangat rendah dan kurang selektif bila sampel mengandung beberapa zat yang bereaksi serupa. Pada keadaan itu dipakai kromatografi atau spektrofotometri.

Kata volumetri merujuk pada semua penetapan yang mengukur volume larutan baku, dan bentuk yang paling umum adalah titrasi. Selain reaksi asam basa, ada reaksi oksidasi reduksi, pembentukan kompleks, dan pengendapan, yang dibahas pada bab berikutnya. Prinsip hitungannya sama: cari jumlah mol titran, ubah lewat perbandingan reaksi, lalu jadikan massa atau kadar.

Sebelum memilih metode, tiga hal ditanyakan. Apakah reaksinya berlangsung sempurna dan cepat? Apakah perbandingan molnya pasti? Apakah ada cara yang jelas untuk mengetahui kapan reaksi sudah selesai? Bila salah satu jawabannya tidak, metode itu akan memberi hasil yang meragukan.

Bayangkan dua timbangan pikiran. Pada satu sisi ada massa yang benar-benar ditimbang, pada sisi lain ada volume larutan yang diketahui kadarnya. Keduanya akhirnya menjadi mol, satuan yang menghubungkan jumlah partikel dengan massa. Sekali jalur massa ke mol dan volume ke mol dipahami, hampir semua hitungan bab ini tinggal mengikuti pola yang sama.

Satu kebiasaan baik adalah menulis persamaan reaksi yang setara sebelum menghitung apa pun. Perbandingan mol di persamaan itulah yang menjembatani titran dengan zat yang dicari, dan sebagian besar kesalahan hitungan terjadi karena langkah ini dilewati.

Perbedaan utama keduanya juga terasa saat bekerja. Gravimetri memakan waktu lama karena menunggu pengendapan, penyaringan, dan pengeringan, tetapi hampir tidak bergantung pada larutan acuan. Volumetri selesai dalam hitungan menit, tetapi seluruh hasilnya bergantung pada seberapa benar kadar titran yang dipakai.

## Gravimetri

```visual
{"id": "grav", "jenis": "skema", "judul": "Langkah gravimetri: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"bentuk endapan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Endapkan</text></g><g data-tip=\"bebas pengotor\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Saring, cuci</text></g><g data-tip=\"timbang tetap\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Keringkan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga tahap"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"bentuk endapan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Endapkan</text></g><g data-tip=\"bebas pengotor\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Saring, cuci</text></g><g data-tip=\"timbang tetap\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Keringkan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Larutan encer, panas"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"bentuk endapan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Endapkan</text></g><g data-tip=\"bebas pengotor\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Saring, cuci</text></g><g data-tip=\"timbang tetap\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Keringkan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Hilangkan pengotor"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"bentuk endapan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Endapkan</text></g><g data-tip=\"bebas pengotor\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Saring, cuci</text></g><g data-tip=\"timbang tetap\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Keringkan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Bobot tetap"]}]}
```

Pada **gravimetri** zat yang dicari dipisahkan sebagai bentuk padat yang komposisinya diketahui, lalu ditimbang sampai bobot tetap. Dari massa itu kadar dihitung.

```visual
{"id": "endapan", "jenis": "pasangan", "judul": "Syarat dan masalah endapan", "pasangan": [{"a": "Kelarutan sangat kecil", "b": "agar tak hilang"}, {"a": "Kristal besar", "b": "mudah disaring"}, {"a": "Kopresipitasi", "b": "pengotor ikut"}, {"a": "Pemeraman", "b": "partikel tumbuh"}, {"a": "Koloid", "b": "sulit disaring"}]}
```

Endapan yang baik sukar larut, mudah disaring, dan tidak membawa pengotor. **Pemeraman** dalam larutan panas membuat partikel kecil larut kembali dan menumpang pada partikel besar, sehingga kristal tumbuh.

```visual
{"id": "kalk_grav", "jenis": "kalkulator", "judul": "Faktor gravimetri", "input": [{"k": "m", "l": "Massa endapan", "v": 233, "u": "mg"}, {"k": "mz", "l": "Mr zat dicari", "v": 96, "u": ""}, {"k": "me", "l": "Mr endapan", "v": 233, "u": ""}], "langkah": [], "hasil": {"l": "Zat", "f": "m*mz/me", "u": "mg", "catatan": "Sulfat dari BaSO4."}, "contoh": [{"nama": "lain", "nilai": {"m": 466, "mz": 96, "me": 233}}]}
```

```visual
{"id": "susut", "jenis": "pasangan", "judul": "Analisis gravimetri farmakope", "pasangan": [{"a": "Susut pengeringan", "b": "air dan zat menguap"}, {"a": "Sisa pemijaran", "b": "abu anorganik"}, {"a": "Abu tak larut asam", "b": "tanah atau pasir"}, {"a": "Kadar air Karl Fischer", "b": "titrasi khusus air"}, {"a": "Residu penguapan", "b": "zat tak menguap"}]}
```

Urutan kerja gravimetri berbasis endapan biasanya seperti ini: sampel dilarutkan, pereaksi pengendap ditambahkan perlahan sambil diaduk ke larutan yang encer dan hangat, endapan diperam, disaring, dicuci dengan cairan yang sesuai, lalu dikeringkan atau dipijarkan. Pengendapan perlahan dari larutan encer menghasilkan kristal lebih besar dan lebih bersih.

Pencucian harus cukup menghilangkan pengotor tetapi tidak melarutkan endapan. Kadang dipakai larutan pencuci yang mengandung sedikit ion senama untuk menekan kelarutan, atau elektrolit volatil agar endapan tidak kembali menjadi koloid yang lolos dari saringan.

Bobot tetap berarti dua penimbangan berturut-turut setelah pemanasan ulang tidak berbeda melebihi batas yang ditentukan. Sebelum ditimbang, wadah didinginkan dalam desikator agar tidak menyerap uap air dan agar arus udara panas tidak mengganggu neraca.

Kopresipitasi dapat terjadi lewat beberapa jalan: ion asing menempel pada permukaan kristal, terperangkap di dalam kristal yang tumbuh cepat, atau membentuk kristal campuran karena ukurannya mirip. Penambahan pereaksi perlahan, larutan hangat, pemeraman, dan bila perlu melarutkan kembali lalu mengendapkan ulang dapat menguranginya.

Koloid terbentuk bila partikel sangat halus membawa muatan sehingga saling menolak dan lolos saringan. Menambahkan elektrolit dan memanaskan membantu partikel bergabung, proses yang disebut koagulasi.

Faktor gravimetri mengubah massa bentuk yang ditimbang menjadi massa zat yang dicari. Untuk sulfat yang ditimbang sebagai barium sulfat, faktornya adalah massa molar sulfat dibagi massa molar barium sulfat, sekitar 0,41. Bila perbandingan molnya bukan satu banding satu, koefisien harus ikut dimasukkan.

Gravimetri tidak hanya berbentuk pengendapan. Cara penguapan menghitung zat yang hilang sebagai massa berkurang, sedangkan cara ekstraksi memisahkan zat ke pelarut lalu menguapkan pelarutnya dan menimbang sisanya. Penetapan lemak total pada bahan makanan memakai prinsip terakhir ini.

Pada susut pengeringan, semua zat yang menguap pada suhu itu ikut terhitung, bukan hanya air. Karena itu untuk menentukan air secara khusus dipakai titrasi Karl Fischer, yang reaksinya selektif terhadap air.

Endapan yang dipijarkan harus stabil pada suhu tinggi dan komposisinya tetap. Bila zatnya terurai menjadi campuran dengan komposisi berubah, angka hasil tidak bisa dipercaya. Karena itu suhu pijar ditetapkan dalam prosedur, bukan dipilih sendiri.

Peralatan yang menunjang antara lain neraca analitik, oven, tanur, desikator, kertas saring bebas abu, dan cawan. Kertas bebas abu dipakai bila endapan akan dipijarkan, agar sisa kertas tidak menambah massa.

## Larutan baku

```visual
{"id": "baku", "jenis": "banding", "judul": "Baku primer dan sekunder", "baris": ["Ciri", "Contoh"], "panel": [{"judul": "Primer", "nilai": ["murni, stabil, tak higroskopis", "kalium hidrogen ftalat"], "nada": "good"}, {"judul": "Sekunder", "nilai": ["dibakukan dulu", "larutan NaOH"], "nada": "warn"}]}
```

```visual
{"id": "syarat", "jenis": "tahap", "judul": "Syarat baku primer", "tahap": [{"label": "1", "judul": "Murni tinggi", "nada": "good", "butir": ["diketahui persis"]}, {"label": "2", "judul": "Stabil", "nada": "info", "butir": ["tak bereaksi udara"]}, {"label": "3", "judul": "Tak higroskopis", "nada": "warn", "butir": ["mudah ditimbang"]}, {"label": "4", "judul": "Mr besar", "nada": "bad", "butir": ["galat timbang kecil"]}]}
```

**Larutan baku** adalah larutan yang kadarnya diketahui teliti. **Baku primer** dapat ditimbang langsung karena murni dan stabil. Zat seperti NaOH dan HCl tidak memenuhinya sehingga kadarnya ditetapkan dulu dengan baku primer, proses yang disebut pembakuan.

```visual
{"id": "kalk_baku", "jenis": "kalkulator", "judul": "Molaritas dari baku primer", "input": [{"k": "m", "l": "Massa KHP", "v": 408, "u": "mg"}, {"k": "mr", "l": "Mr", "v": 204, "u": ""}, {"k": "v", "l": "Volume NaOH", "v": 20, "u": "mL"}], "langkah": [], "hasil": {"l": "M NaOH", "f": "m/mr/v", "u": "M", "catatan": "mmol per mL."}, "contoh": [{"nama": "lain", "nilai": {"m": 204, "mr": 204, "v": 10}}]}
```

```visual
{"id": "ketelitian", "jenis": "alur", "judul": "Menjaga ketelitian", "langkah": [{"t": "Bilas buret dengan titran", "d": "", "nada": "info"}, {"t": "Buang gelembung", "d": "", "nada": "warn"}, {"t": "Baca meniskus sejajar", "d": "", "nada": "good"}, {"t": "Titrasi blanko", "d": "", "nada": "bad"}]}
```

Contoh pembakuan: kalium hidrogen ftalat 0,408 gram, dengan Mr sekitar 204, berisi 2 milimol. Bila titik akhir tercapai setelah 20 mL NaOH, molaritas NaOH adalah 2 dibagi 20 yaitu 0,1 M. Pembakuan dilakukan beberapa kali dan sebarannya diperiksa sebelum rata-rata dipakai.

Air untuk membuat larutan NaOH sebaiknya sudah dididihkan agar bebas karbon dioksida. Botol ditutup rapat, lebih baik berbahan plastik karena basa pekat menyerang kaca perlahan, dan tanggal pembakuan ditulis pada label.

Baku primer yang lazim selain kalium hidrogen ftalat antara lain natrium karbonat anhidrat untuk asam, dan beberapa garam dengan komposisi pasti untuk titrasi lain. Setiap baku primer biasanya dikeringkan dulu dengan suhu dan waktu yang ditentukan agar air yang menempel tidak ikut ditimbang.

Larutan sekunder tidak berarti buruk. Ia sangat berguna selama kadarnya diketahui teliti dan diperiksa secara berkala, karena banyak zat yang penting untuk titrasi memang tidak dapat diperoleh dalam bentuk murni yang stabil.

Contoh mengencerkan: untuk membuat 1 liter HCl 0,1 M dari asam pekat sekitar 12 M, dibutuhkan kira-kira 8,3 mL asam yang dituangkan ke dalam sebagian air lalu dicukupkan. Hasilnya belum pasti 0,1 M karena kadar asam pekat tidak tetap, sehingga pembakuan tetap diperlukan.

Normalitas, yang menghitung jumlah ekivalen per liter, masih dipakai di sebagian prosedur. Larutan asam sulfat 0,1 M berarti 0,2 N karena setiap molekul memberi dua proton. Perlu dibaca cermat satuan mana yang dimaksud prosedur.

Perlu juga diingat bahwa volume berubah dengan suhu. Larutan baku yang dibuat di ruang sejuk lalu dipakai di ruang panas akan sedikit mengembang sehingga molaritasnya turun. Pada kerja yang teliti suhu dicatat dan koreksinya diperhitungkan.

Label botol baku sebaiknya memuat nama zat, molaritas hasil pembakuan, tanggal, nama pembuat, dan tanggal kapan harus dibakukan ulang. Informasi ini mencegah larutan lama dipakai tanpa disadari, persis seperti yang terjadi pada kasus pembuka.

## Titrasi asam basa

```visual
{"id": "titrasi", "jenis": "skema", "judul": "Susunan titrasi: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"titran\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Buret</text></g><g data-tip=\"sampel + indikator\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Erlenmeyer</text></g><g data-tip=\"warna berubah\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Titik akhir</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga unsur"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"titran\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Buret</text></g><g data-tip=\"sampel + indikator\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Erlenmeyer</text></g><g data-tip=\"warna berubah\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Titik akhir</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Kadar diketahui"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"titran\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Buret</text></g><g data-tip=\"sampel + indikator\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Erlenmeyer</text></g><g data-tip=\"warna berubah\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Titik akhir</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Kadar dicari"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"titran\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Buret</text></g><g data-tip=\"sampel + indikator\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Erlenmeyer</text></g><g data-tip=\"warna berubah\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Titik akhir</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Dekat titik setara"]}]}
```

```visual
{"id": "kurva", "jenis": "banding", "judul": "Kurva titrasi asam basa", "baris": ["pH setara", "Indikator"], "panel": [{"judul": "Asam kuat + basa kuat", "nilai": ["7", "bromtimol biru, fenolftalein"], "nada": "good"}, {"judul": "Asam lemah + basa kuat", "nilai": ["di atas 7", "fenolftalein"], "nada": "info"}, {"judul": "Basa lemah + asam kuat", "nilai": ["di bawah 7", "metil merah, metil jingga"], "nada": "warn"}, {"judul": "Lemah + lemah", "nilai": ["tak tajam", "tidak disarankan"], "nada": "bad"}]}
```

Pada **titrasi**, titran ditambahkan sedikit demi sedikit sampai jumlahnya setara dengan zat yang dicari. **Titik setara** adalah saat kesetaraan secara kimia, sedangkan **titik akhir** adalah saat perubahan yang teramati.

```visual
{"id": "kurva_alur", "jenis": "alur", "judul": "Perjalanan pH (asam lemah dititrasi)", "langkah": [{"t": "Awal: asam lemah", "d": "", "nada": "info"}, {"t": "Daerah penyangga", "d": "pH = pKa di tengah", "nada": "good"}, {"t": "Lonjakan", "d": "titik setara", "nada": "warn"}, {"t": "Kelebihan basa", "d": "pH tinggi", "nada": "bad"}]}
```

```visual
{"id": "kalk_half", "jenis": "kalkulator", "judul": "Volume setengah setara", "input": [{"k": "v", "l": "Volume setara", "v": 20, "u": "mL"}], "langkah": [], "hasil": {"l": "V setengah", "f": "v/2", "u": "mL", "catatan": "Di sini pH = pKa."}, "contoh": [{"nama": "30 mL", "nilai": {"v": 30}}]}
```

Pada titrasi asam lemah, di pertengahan menuju titik setara pH sama dengan pKa, sehingga titrasi juga dapat dipakai menentukan pKa.

Bentuk kurva menentukan seberapa mudah titik akhir diamati. Makin kuat asam dan basanya serta makin pekat larutannya, makin tajam lonjakan pH-nya. Asam yang sangat lemah atau larutan sangat encer memberi lonjakan landai sehingga indikator berubah perlahan dan hasilnya tidak tajam.

Sebagai alternatif indikator, titik akhir dapat ditentukan dengan elektrode pH yang mencatat pH sepanjang titrasi. Titik setara dicari dari perubahan paling curam, dan cara ini berguna untuk larutan berwarna atau keruh yang menyembunyikan warna indikator.

Selama titrasi, erlenmeyer diputar agar titran tercampur merata, dan menjelang titik akhir penambahan dilakukan tetes demi tetes, bahkan setengah tetes dengan membilas ujung buret. Warna dianggap sudah mencapai titik akhir bila bertahan sekitar setengah menit, sebab warna yang cepat hilang berarti reaksi belum selesai.

Sampel yang tidak larut air dapat dilarutkan dalam pelarut yang sesuai, tetapi pelarut itu harus dinetralkan lebih dulu atau dikoreksi lewat blanko agar keasaman sisanya tidak ikut terhitung.

Pada asam diprotik atau triprotik, kurva dapat memiliki lebih dari satu lonjakan bila jarak nilai pKa cukup jauh. Asam fosfat, misalnya, memberi dua lonjakan yang dapat diamati, sedangkan proton ketiganya terlalu lemah untuk dititrasi tajam dalam air.

Meniskus dibaca sejajar mata pada dasar lengkungan untuk larutan bening, dan dicatat sampai dua desimal. Volume awal tidak harus nol, yang penting dicatat. Selisih pembacaan akhir dan awal adalah volume yang dipakai dalam hitungan.

Latar putih di bawah erlenmeyer membantu melihat perubahan warna yang samar, terutama pada peralihan dari tak berwarna ke merah muda pucat.

## Indikator dan titik akhir

```visual
{"id": "indikator", "jenis": "banding", "judul": "Rentang indikator", "baris": ["pH berubah"], "panel": [{"judul": "Metil jingga", "nilai": ["3,1 sampai 4,4"], "nada": "warn"}, {"judul": "Metil merah", "nilai": ["4,4 sampai 6,2"], "nada": "info"}, {"judul": "Bromtimol biru", "nilai": ["6,0 sampai 7,6"], "nada": "good"}, {"judul": "Fenolftalein", "nilai": ["8,2 sampai 10"], "nada": "bad"}]}
```

**Indikator** asam basa adalah asam atau basa lemah yang warnanya berbeda antara bentuk terprotonasi dan tidak. Ia dipilih agar rentang berubah warnanya jatuh di dalam lonjakan pH pada titik setara.

Selisih antara titik akhir dan titik setara disebut kesalahan titrasi. Titrasi blanko membantu mengoreksi titran yang terpakai hanya untuk mengubah warna indikator atau bereaksi dengan pelarut.

Fenolftalein tak berwarna pada pH rendah dan merah muda pada pH basa. Metil jingga merah pada asam dan kuning pada pH lebih tinggi. Mata manusia biasanya baru melihat perubahan setelah perbandingan dua bentuk warna cukup berubah, sehingga rentangnya sekitar dua satuan pH di sekitar pKa indikator.

Jumlah indikator sedikit saja sudah cukup. Indikator berlebih ikut memakai titran dan dapat mengaburkan perubahan warna, menambah kesalahan tanpa manfaat apa pun.

Pemilihan indikator sebaiknya dicek terhadap perhitungan pH titik setara. Untuk asam asetat 0,1 M dititrasi NaOH 0,1 M, pH setara sekitar 8,7 sehingga fenolftalein cocok sedangkan metil jingga akan berubah jauh sebelum titik setara dan memberi hasil terlalu rendah.

Instrumen titrator otomatis menambahkan titran dalam langkah kecil dan menghitung sendiri titik setara dari sinyal elektrode. Keunggulannya keterulangan lebih baik dan pencatatan data otomatis, tetapi elektrode tetap perlu dikalibrasi dengan larutan penyangga dan dirawat.

Titik akhir yang terlewat tidak bisa dikembalikan dengan menambah sampel sembarangan. Titrasi diulang dengan lebih hati-hati, dan data titrasi yang gagal tetap dicatat bersama alasannya.

## Perhitungan kadar

```visual
{"id": "kesetaraan", "jenis": "pasangan", "judul": "Faktor kesetaraan", "pasangan": [{"a": "HCl", "b": "1 proton"}, {"a": "H2SO4", "b": "2 proton"}, {"a": "H3PO4", "b": "3 proton (bertahap)"}, {"a": "NaOH", "b": "1 hidroksida"}, {"a": "Ca(OH)2", "b": "2 hidroksida"}]}
```

```visual
{"id": "kalk_titr", "jenis": "kalkulator", "judul": "Titrasi: mmol titran", "input": [{"k": "m", "l": "Molaritas", "v": 0.1, "u": "M"}, {"k": "v", "l": "Volume", "v": 25, "u": "mL"}], "langkah": [], "hasil": {"l": "mmol", "f": "m*v", "u": "mmol", "catatan": "M x mL."}, "contoh": [{"nama": "lain", "nilai": {"m": 0.2, "v": 15}}]}
```

Intinya mencari **mmol** titran, mengubahnya ke mmol zat lewat perbandingan reaksi, lalu ke massa dengan massa molekul relatif. Kadar adalah massa zat dibagi massa sampel kali seratus persen.

```visual
{"id": "kalk_kadar", "jenis": "kalkulator", "judul": "Kadar dari titrasi", "input": [{"k": "n", "l": "mmol zat", "v": 2.5, "u": ""}, {"k": "mr", "l": "Mr", "v": 180, "u": ""}, {"k": "s", "l": "Massa sampel", "v": 500, "u": "mg"}], "langkah": [], "hasil": {"l": "Kadar", "f": "n*mr*100/s", "u": "%", "catatan": "Contoh asetosal."}, "contoh": [{"nama": "lain", "nilai": {"n": 2.7, "mr": 180, "s": 500}}]}
```

```visual
{"id": "balik", "jenis": "alur", "judul": "Titrasi balik", "langkah": [{"t": "Tambah baku berlebih", "d": "", "nada": "info"}, {"t": "Biarkan bereaksi", "d": "", "nada": "warn"}, {"t": "Titrasi sisanya", "d": "", "nada": "good"}, {"t": "Kurangi dari jumlah awal", "d": "", "nada": "bad"}]}
```

**Titrasi balik** dipakai bila reaksi lambat atau zat sukar larut: baku ditambahkan berlebih, sisanya dititrasi.

> [!klinis] Obat dengan rentang sempit
> Kadar bahan aktif yang keliru dapat lolos menjadi dosis yang keliru; itu sebabnya titran dibakukan dan alat dikalibrasi.

> [!warning] Basa dan asam pekat
> Larutan baku dibuat dari bahan pekat yang korosif; gunakan pelindung mata dan tambahkan asam ke air.

Contoh: sampel asetosal 500 mg membutuhkan 25 mL NaOH 0,1 M sampai titik akhir. Jumlah NaOH 2,5 milimol setara 2,5 milimol asetosal bila reaksinya satu banding satu pada gugus karboksilat, sehingga massanya 450 mg atau 90 persen dari sampel. Bila prosedurnya memakai hidrolisis ester dengan basa berlebih, perbandingannya menjadi satu banding dua dan hitungannya berubah. Karena itu prosedur harus dibaca dulu sebelum menghitung.

Titrasi balik juga memerlukan blanko yang menjalani perlakuan sama. Selisih volume antara blanko dan sampel mewakili titran yang dipakai oleh zat yang dicari.

Angka kadar selalu dilaporkan bersama kondisi: berapa ulangan, berapa sebaran, dan apakah blanko dikurangkan. Tanpa itu pembaca tidak dapat menilai apakah 90 persen berarti tablet bermutu buruk atau prosedur yang kurang teliti.

Sebagai pemeriksaan kewajaran, bandingkan hasil dengan pernyataan pada label. Hasil jauh di atas 100 persen pada produk yang stabil hampir selalu mengisyaratkan masalah pada titran, perhitungan, atau bahan pembanding, bukan tablet yang tiba-tiba lebih banyak isinya.

Kesalahan juga bisa datang dari sampel: tablet harus digerus halus dan seluruh serbuk diaduk rata sebelum ditimbang, karena zat aktif tidak selalu tersebar merata di antara bahan pengisi. Biasanya dua puluh tablet digerus bersama agar mewakili bets.

Dengan demikian analisis yang baik adalah rantai: sampel yang mewakili, titran yang dibakukan, indikator yang tepat, pembacaan yang teliti, dan hitungan yang sesuai persamaan reaksi. Satu mata rantai yang lemah cukup untuk merusak angka akhirnya.

Bila ragu, hitung ulang dari data mentah, lalu minta rekan memeriksa satuan dan perbandingan mol sebelum hasil dilaporkan.

## Penerapan: kembali ke asetosal

Larutan NaOH yang terbuka menyerap karbon dioksida udara membentuk karbonat, sehingga kadar basa efektifnya turun. Volume titran yang dibutuhkan lebih banyak, dan bila dihitung dengan molaritas lama hasilnya terlalu tinggi.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: NaOH lama", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Kadar asetosal terbaca tinggi. NaOH disimpan lama terbuka. Dugaan?", "opsi": [{"t": "NaOH menyerap CO2 sehingga molaritas turun", "ke": "b"}, {"t": "Molaritas NaOH naik karena penguapan asetosal", "ke": "x1"}, {"t": "Indikator tidak diperlukan", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Asetosal tidak mengubah titran.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Indikator tetap diperlukan.", "nada": "bad"}, "b": {"tanya": "Perbaikan?", "opsi": [{"t": "Bakukan ulang dengan baku primer sebelum dipakai", "ke": "c"}, {"t": "Kurangi hasil dengan perkiraan", "ke": "x3"}]}, "x3": {"hasil": "Keliru", "alasan": "Perkiraan bukan analisis.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Simpan tertutup dan bakukan berkala.", "nada": "good"}}}
```

Penyimpangan juga harus diselidiki menurut prosedur, bukan dikoreksi dengan angka perkiraan. Catatan pembakuan, umur larutan, serta kondisi penyimpanan titran diperiksa lebih dulu.

Pelaporan yang baik menyebut nama produk, nomor bets, tanggal kedaluwarsa, apa yang dilihat, dan kapan, sehingga penyelidikan dapat menelusuri sumbernya dengan cepat.

## Sudut Dokter

Dokter jarang melakukan titrasi, tetapi perlu tahu bahwa mutu obat ditentukan lewat analisis seperti ini sehingga laporan produk tidak bermutu layak disampaikan.

Dokter juga dapat menerima laporan dari pasien tentang obat yang tampak berubah warna atau berbau, dan meneruskannya ke jalur pelaporan mutu agar contohnya dianalisis.

Ia memastikan buret, pipet, dan neraca tercatat jadwal kalibrasinya, dan bahan baku primer disimpan dalam desikator dengan label tanggal buka.

## Sudut Apoteker

Apoteker memastikan baku primer terdokumentasi, pembakuan dilakukan berkala, perhitungan diperiksa orang kedua, dan penyimpanan titran tertutup rapat.

## Pola kasus high-yield {highyield}

- Baku primer: murni, stabil, tak higroskopis.
- NaOH menyerap CO2, harus dibakukan.
- Asam lemah dengan basa kuat: pH setara di atas 7.
- pH sama dengan pKa di setengah setara.
- Titrasi balik: untuk reaksi lambat.
- Faktor gravimetri: Mr zat per Mr endapan.

## Flashcard {kartu}

- [gravimetri] Apa dasar ukur metode gravimetri? :: Massa bentuk padat
- [gravimetri] Apa syarat kelarutan endapan itu? :: Sangat sukar larut
- [gravimetri] Apa proses pertumbuhan partikel endapan? :: Pemeraman (digestion)
- [gravimetri] Apa pengotor ikut mengendap bersama? :: Kopresipitasi (terbawa)
- [gravimetri] Apa tanda penimbangan sudah cukup? :: Bobot tetap tercapai
- [gravimetri] Apa uji sisa anorganik pijar? :: Sisa pemijaran (abu)
- [gravimetri] Apa uji hilang saat dipanaskan? :: Susut pengeringan (LOD)
- [gravimetri] Apa rumus faktor gravimetri dasar? :: Mr zat per endapan
- [larutan baku] Apa zat murni ditimbang langsung? :: Baku primer (standar)
- [larutan baku] Apa larutan perlu dibakukan dulu? :: Baku sekunder (NaOH)
- [larutan baku] Apa contoh baku primer basa? :: Kalium hidrogen ftalat
- [larutan baku] Apa masalah NaOH terbuka udara? :: Menyerap karbon dioksida
- [larutan baku] Apa sifat baku tak menyerap? :: Tidak higroskopis (kering)
- [larutan baku] Apa keuntungan Mr baku besar? :: Galat timbang kecil
- [larutan baku] Apa nama penetapan kadar titran? :: Pembakuan (standardisasi)
- [larutan baku] Apa urutan aman mengencerkan asam? :: Asam ke air
- [titrasi asam basa] Apa larutan yang diteteskan buret? :: Titran (penitrasi)
- [titrasi asam basa] Apa saat setara secara kimia? :: Titik setara (ekivalen)
- [titrasi asam basa] Apa pH setara asam kuat? :: Sekitar tujuh
- [titrasi asam basa] Apa pH setara asam lemah? :: Di atas tujuh
- [titrasi asam basa] Apa pH setara basa lemah? :: Di bawah tujuh
- [titrasi asam basa] Apa nilai pH setengah setara? :: Sama dengan pKa
- [titrasi asam basa] Apa daerah pH tahan perubahan? :: Daerah penyangga (buffer)
- [titrasi asam basa] Apa titrasi lemah dengan lemah? :: Tak tajam (dihindari)
- [indikator dan titik akhir] Apa perubahan teramati saat titrasi? :: Titik akhir (warna)
- [indikator dan titik akhir] Apa rentang warna fenolftalein basa? :: 8,2 sampai 10
- [indikator dan titik akhir] Apa rentang warna metil jingga? :: 3,1 sampai 4,4
- [indikator dan titik akhir] Apa indikator cocok asam lemah? :: Fenolftalein (basa)
- [indikator dan titik akhir] Apa indikator cocok basa lemah? :: Metil merah jingga
- [indikator dan titik akhir] Apa selisih titik akhir setara? :: Kesalahan titrasi (galat)
- [indikator dan titik akhir] Apa koreksi titran oleh pelarut? :: Titrasi blanko (kosong)
- [indikator dan titik akhir] Apa hakikat molekul indikator itu? :: Asam basa lemah
- [perhitungan kadar] Apa satuan mol kali volume? :: Milimol (M x mL)
- [perhitungan kadar] Apa rumus kadar persen berat? :: Zat per sampel
- [perhitungan kadar] Apa titrasi sisa baku berlebih? :: Titrasi balik (kembali)
- [perhitungan kadar] Apa alasan memakai titrasi balik? :: Reaksi lambat atau sukar
- [perhitungan kadar] Apa jumlah proton asam sulfat? :: Dua proton (diprotik)
- [perhitungan kadar] Apa jumlah hidroksida kalsium hidroksida? :: Dua hidroksida (dibasa)
- [perhitungan kadar] Apa pembilang faktor kesetaraan reaksi? :: Perbandingan mol reaksi
- [perhitungan kadar] Apa pemeriksa perhitungan yang baik? :: Orang kedua memeriksa
