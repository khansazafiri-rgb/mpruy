<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Mengubah massa menjadi mol dan sebaliknya.
- Menyetarakan reaksi dan menentukan pereaksi pembatas.
- Menyatakan kadar larutan dalam berbagai satuan.
- Menghitung pengenceran dengan benar.
- Menjelaskan sifat koligatif dan tonisitas.

## Kasus pembuka

Di apotek rumah sakit diperlukan lima ratus mililiter alkohol tujuh puluh persen untuk antiseptik, sedangkan yang tersedia alkohol sembilan puluh enam persen. Seorang mahasiswa magang menyarankan mencampur sama banyak alkohol dan air karena "kira-kira pas".

Mengapa kira-kira tidak cukup, dan bagaimana menghitungnya dengan benar?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Menghitung zat", "d": "mol dan larutan", "anak": [{"t": "Mol", "d": "jembatan", "anak": [{"t": "Mr"}]}, {"t": "Reaksi", "d": "setara", "anak": [{"t": "Pembatas"}]}, {"t": "Kadar", "d": "satuan", "anak": [{"t": "Molar"}]}, {"t": "Encer", "d": "M1V1", "anak": [{"t": "Stok"}]}, {"t": "Koligatif", "d": "jumlah partikel", "anak": [{"t": "Osmotik"}]}]}}
```

Kimia tidak bisa dihitung per molekul karena jumlahnya terlalu besar, sehingga dipakai satuan jumlah yang disebut **mol**. Dengan mol, massa yang ditimbang dapat diubah menjadi jumlah partikel yang bereaksi, lalu menjadi kadar larutan dan sifat larutan.

Kesalahan hitung di farmasi dan klinik paling sering berasal dari satuan. Karena itu setiap angka harus ditulis bersama satuannya, lalu satuan diperiksa apakah saling mencoret menjadi satuan yang diminta.

Bayangkan resep kue yang ditulis dalam jumlah butir telur dan sendok gula. Kimia juga punya resep, tetapi satuannya mol. Timbangan hanya mengenal gram, sedangkan reaksi hanya mengenal jumlah partikel, dan Mr adalah penerjemah antara keduanya. Begitu terbiasa menerjemahkan bolak-balik, sebagian besar soal hitungan menjadi urutan langkah yang sama.

Urutan yang disarankan: tulis yang diketahui beserta satuannya, ubah ke mol, pakai perbandingan reaksi bila ada reaksi, lalu ubah ke satuan yang diminta. Terakhir periksa apakah besar jawabannya masuk akal, misalnya volume yang diambil dari stok tidak mungkin lebih besar daripada volume akhir pada pengenceran.

Besaran yang akan sering muncul ada lima: massa, volume, mol, kadar, dan jumlah partikel. Semua soal di bab ini adalah perjalanan dari salah satu besaran ke besaran lain. Peta perjalanan itu selalu melewati mol sebagai simpang utama. Bila bingung harus mulai dari mana, ubah dulu data yang ada menjadi mol, lalu lihat besaran apa yang diminta.

Latihan yang baik dimulai dari angka bulat agar polanya tertangkap, lalu dilanjutkan dengan angka nyata dari label obat. Ambil satu botol sirup atau ampul di sekitar, baca kadarnya, hitung berapa miligram dalam satu sendok takar, lalu ubah ke milimol. Latihan kecil seperti ini membuat teori terhubung dengan benda yang benar-benar dipegang.

## Konsep mol

```visual
{"id": "mol", "jenis": "skema", "judul": "Mol sebagai jembatan: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"gram\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Massa</text></g><g data-tip=\"jumlah zat\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Mol</text></g><g data-tip=\"molekul\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Partikel</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga besaran"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"gram\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Massa</text></g><g data-tip=\"jumlah zat\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Mol</text></g><g data-tip=\"molekul\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Partikel</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Ditimbang"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"gram\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Massa</text></g><g data-tip=\"jumlah zat\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Mol</text></g><g data-tip=\"molekul\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Partikel</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Gram dibagi Mr"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"gram\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Massa</text></g><g data-tip=\"jumlah zat\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Mol</text></g><g data-tip=\"molekul\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Partikel</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Dikali Avogadro"]}]}
```

Satu **mol** berisi sekitar 6,02 x 10^23 partikel, yaitu bilangan Avogadro. **Massa molekul relatif** (Mr) adalah jumlah massa atom penyusun molekul; angkanya sama dengan massa satu mol dalam gram. Contoh: air tersusun dari dua hidrogen dan satu oksigen sehingga Mr sekitar delapan belas.

```visual
{"id": "kalk_mol", "jenis": "kalkulator", "judul": "Mol dari massa", "input": [{"k": "m", "l": "Massa", "v": 1800, "u": "mg"}, {"k": "mr", "l": "Massa molekul relatif", "v": 180, "u": "g/mol"}], "langkah": [], "hasil": {"l": "Mol", "f": "m/mr", "u": "mmol", "catatan": "mg dibagi g/mol menghasilkan mmol."}, "contoh": [{"nama": "glukosa 3,6 g", "nilai": {"m": 3600}}]}
```

```visual
{"id": "satuan", "jenis": "pasangan", "judul": "Satuan yang sering keliru", "pasangan": [{"a": "1 g", "b": "1000 mg"}, {"a": "1 mg", "b": "1000 mikrogram"}, {"a": "1 L", "b": "1000 mL"}, {"a": "1 mol", "b": "1000 mmol"}, {"a": "1% b/v", "b": "1 g dalam 100 mL"}]}
```

Rumus empiris menunjukkan perbandingan atom paling sederhana, sedangkan rumus molekul menunjukkan jumlah atom sebenarnya. Glukosa memiliki rumus molekul C6H12O6 dan rumus empiris CH2O. Persen massa unsur dalam senyawa dihitung dari massa unsur dibagi Mr.

Sebagai contoh, parasetamol memiliki rumus C8H9NO2 dengan Mr sekitar seratus lima puluh satu. Satu tablet lima ratus miligram berisi sekitar tiga koma tiga milimol, yang berarti sekitar dua ribu miliar miliar molekul. Angka sebesar itu menunjukkan mengapa mol jauh lebih praktis daripada menghitung molekul satu per satu.

Banyak obat tersedia sebagai garam atau hidrat. Massa garam mencakup ion pasangan dan air kristal, sehingga mol zat aktifnya lebih sedikit daripada bila seluruh massa dianggap zat dasar. Ini alasan label sering menulis "setara dengan sekian miligram basa".

```visual
{"id": "urutan", "jenis": "alur", "judul": "Urutan menghitung", "langkah": [{"t": "Tulis data dan satuan", "d": "", "nada": "info"}, {"t": "Ubah ke mol", "d": "", "nada": "warn"}, {"t": "Pakai perbandingan reaksi", "d": "", "nada": "warn"}, {"t": "Ubah ke satuan diminta", "d": "cek masuk akal", "nada": "good"}]}
```

Contoh lengkap: berapa milimol glukosa dalam lima ratus mililiter larutan glukosa lima persen? Lima persen b/v berarti lima gram per seratus mililiter, sehingga lima ratus mililiter memuat dua puluh lima gram. Dengan Mr seratus delapan puluh, jumlahnya sekitar seratus tiga puluh sembilan milimol. Tiap langkah memakai satu konversi yang jelas.

Contoh kedua: berapa gram natrium klorida untuk dua liter larutan 0,9 persen? Sembilan per seribu gram per mililiter dikali dua ribu mililiter memberi delapan belas gram. Perhatikan bahwa persen b/v selalu dibaca per seratus mililiter, bukan per liter.

Ketelitian angka juga perlu dijaga. Jangan membulatkan di tengah perhitungan, karena kesalahan kecil dapat menumpuk. Bulatkan di akhir sesuai ketelitian data. Angka penting mencerminkan seberapa teliti alat ukurnya: menimbang dengan timbangan dapur tidak pantas ditulis sampai empat angka di belakang koma.

Persamaan reaksi tidak menceritakan seberapa cepat reaksi berlangsung atau apakah benar terjadi pada kondisi tertentu. Ia hanya mencatat perbandingan bahan bila reaksi berjalan. Kecepatan dan arah reaksi dibahas terpisah dalam kinetika dan termodinamika, sehingga persamaan yang setara belum tentu berarti reaksinya praktis dilakukan.

## Persamaan reaksi

```visual
{"id": "setara", "jenis": "alur", "judul": "Menyetarakan reaksi", "langkah": [{"t": "Tulis pereaksi dan hasil", "d": "", "nada": "info"}, {"t": "Hitung atom tiap sisi", "d": "", "nada": "warn"}, {"t": "Ubah koefisien, bukan subskrip", "d": "", "nada": "bad"}, {"t": "Cek muatan dan atom", "d": "", "nada": "good"}]}
```

Persamaan reaksi yang setara menunjukkan kekekalan massa: jumlah tiap jenis atom di kiri sama dengan di kanan. **Koefisien** menyatakan perbandingan mol, bukan perbandingan massa. Mengubah subskrip akan mengubah zatnya, sehingga yang diubah hanya koefisien.

```visual
{"id": "pembatas", "jenis": "banding", "judul": "Pereaksi pembatas", "baris": ["Ciri"], "panel": [{"judul": "Pembatas", "nilai": ["habis duluan, menentukan hasil"], "nada": "bad"}, {"judul": "Berlebih", "nilai": ["masih tersisa"], "nada": "good"}]}
```

Pereaksi **pembatas** ditentukan dengan membandingkan mol yang tersedia dibagi koefisiennya; yang nilainya terkecil habis lebih dahulu. Jumlah hasil teori dihitung dari pereaksi ini, bukan dari yang berlebih.

```visual
{"id": "rendemen", "jenis": "kalkulator", "judul": "Rendemen", "input": [{"k": "n", "l": "Hasil nyata", "v": 8, "u": "g"}, {"k": "t", "l": "Hasil teori", "v": 10, "u": "g"}], "langkah": [], "hasil": {"l": "Rendemen", "f": "n*100/t", "u": "%", "catatan": "Rendemen jarang 100 persen."}, "contoh": [{"nama": "rendah", "nilai": {"n": 5}}]}
```

Rendemen nyata lebih kecil daripada teori karena reaksi tidak tuntas, ada reaksi samping, atau kehilangan saat pemurnian. Pada sintesis obat, rendemen dan kemurnian keduanya penting.

Contoh reaksi netralisasi antasida: magnesium hidroksida bereaksi dengan dua molekul asam klorida menghasilkan magnesium klorida dan air. Artinya satu mol antasida ini menetralkan dua mol asam. Perbandingan inilah yang dipakai untuk membandingkan kemampuan penetral antar produk, bukan hanya berat tabletnya.

Reaksi dapat dikelompokkan menjadi penggabungan, penguraian, pertukaran, pembakaran, netralisasi, dan redoks. Mengenali jenisnya membantu meramalkan hasil, tetapi penyetaraan tetap dilakukan dengan menghitung atom.

Jumlah hasil teori dapat dihitung berantai. Misalnya dua mol hidrogen bereaksi dengan satu mol oksigen menghasilkan dua mol air. Bila tersedia empat mol hidrogen dan tiga mol oksigen, hidrogen habis lebih dahulu karena empat dibagi dua adalah dua, lebih kecil daripada tiga dibagi satu. Air yang terbentuk empat mol dan oksigen sisa satu mol.

Kesalahan yang sering adalah memilih pereaksi pembatas berdasarkan massa paling kecil. Massa kecil dari molekul ringan bisa berarti mol banyak, sehingga perbandingan harus selalu dilakukan dalam mol. Koefisien juga sering terlupa saat membandingkan.

Stoikiometri juga menjelaskan mengapa satu tablet antasida tidak dapat menetralkan asam tanpa batas, atau mengapa sejumlah arang aktif hanya mampu mengikat racun dalam jumlah tertentu. Setiap zat punya kapasitas yang dapat dihitung, sehingga dosis tidak boleh ditentukan dari perasaan.

Analisis kadar obat di laboratorium memakai prinsip yang sama. Pada titrasi, volume larutan baku yang dipakai dikalikan kadarnya memberi mol pereaksi, dan lewat perbandingan reaksi diperoleh mol zat yang diperiksa dalam sampel.

Persentase yang sama dapat berarti jumlah zat yang sangat berbeda bila satuannya berbeda, misalnya persen v/v pada alkohol dan persen b/v pada larutan garam. Selalu tanyakan persen dari apa. Pada resep dan instruksi, menulis singkatan b/v atau v/v menghilangkan keraguan.

## Konsentrasi larutan

```visual
{"id": "kadar", "jenis": "banding", "judul": "Cara menyatakan kadar", "baris": ["Arti", "Dipakai untuk"], "panel": [{"judul": "Molaritas", "nilai": ["mol per liter larutan", "reaksi di lab"], "nada": "info"}, {"judul": "Molalitas", "nilai": ["mol per kg pelarut", "koligatif"], "nada": "warn"}, {"judul": "Persen b/v", "nilai": ["gram per 100 mL", "sediaan farmasi"], "nada": "good"}, {"judul": "ppm", "nilai": ["bagian per juta", "kadar sangat kecil"], "nada": "bad"}]}
```

```visual
{"id": "kalk_molar", "jenis": "kalkulator", "judul": "Molaritas", "input": [{"k": "g", "l": "Massa", "v": 5850, "u": "mg"}, {"k": "mr", "l": "Mr", "v": 585, "u": "x0,1 g/mol"}, {"k": "v", "l": "Volume", "v": 500, "u": "mL"}], "langkah": [], "hasil": {"l": "Kadar", "f": "g*10000/(mr*v)", "u": "mmol/L", "catatan": "NaCl 5,85 g dalam 500 mL."}, "contoh": [{"nama": "1 L", "nilai": {"v": 1000}}]}
```

**Zat terlarut** adalah yang larut, sedangkan **pelarut** adalah mediumnya. Persen b/b berarti gram per seratus gram, persen b/v gram per seratus mililiter, dan persen v/v mililiter per seratus mililiter. Label alkohol umumnya v/v, sedangkan infus NaCl 0,9% adalah b/v.

Untuk kadar sangat kecil dipakai **ppm**, misalnya pada cemaran logam berat. Dalam larutan encer berair, satu ppm kira-kira sama dengan satu miligram per liter.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Hitung kebutuhan stok", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Diketahui kadar stok dan tujuan?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Pakai M1V1 = M2V2", "alasan": "Satuan harus sama.", "nada": "good"}, "c": {"tanya": "Diketahui massa dan Mr?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Hitung mol lalu bagi volume", "alasan": "Cek satuan.", "nada": "info"}, "e": {"hasil": "Lengkapi data dulu", "alasan": "Jangan menebak.", "nada": "warn"}}}
```

Molaritas berubah sedikit dengan suhu karena volume larutan mengembang, sedangkan molalitas tidak, sebab massa pelarut tetap. Di bangsal, kadar obat injeksi sering ditulis miligram per mililiter, dan kecepatan infus dihitung dari kadar itu bersama dosis yang diminta per satuan waktu.

Miliekuivalen dipakai untuk elektrolit karena memperhitungkan muatan: satu milimol ion bermuatan dua sama dengan dua miliekuivalen. Kalium dan natrium bermuatan satu sehingga keduanya sama, sedangkan kalsium dan magnesium berbeda dua kali.

Pada racikan salep atau serbuk, prinsip yang sama berlaku dengan massa: kadar bahan aktif dikali massa campuran awal sama dengan kadar akhir dikali massa akhir. Metode aligasi memudahkan mencampur dua kadar untuk memperoleh kadar di antaranya, dengan selisih silang sebagai perbandingan bagian.

Contoh aligasi: untuk membuat alkohol tujuh puluh persen dari sembilan puluh persen dan lima puluh persen, selisihnya masing-masing dua puluh, sehingga dicampur sama banyak. Cara ini mengabaikan penyusutan volume, sehingga hasil akhir tetap diperiksa.

Larutan jenuh mengandung zat terlarut sebanyak yang dapat dilarutkan pada suhu tertentu. Menambahkan lebih banyak hanya menghasilkan endapan, bukan kadar lebih tinggi. Kelarutan dapat berubah dengan suhu, sehingga sirup pekat yang dibuat panas kadang mengkristal saat dingin atau disimpan di lemari es.

Suspensi berbeda dari larutan: partikelnya tidak terlarut dan dapat mengendap, sehingga harus dikocok sebelum diambil. Dosis suspensi yang tidak dikocok bisa terlalu rendah di awal botol dan terlalu tinggi di akhir.

## Pengenceran

```visual
{"id": "encer", "jenis": "skema", "judul": "Pengenceran: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sedikit volume\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pekat</text></g><g data-tip=\"mol tetap\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tambah pelarut</text></g><g data-tip=\"volume besar\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Encer</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga keadaan"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sedikit volume\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pekat</text></g><g data-tip=\"mol tetap\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tambah pelarut</text></g><g data-tip=\"volume besar\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Encer</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "bad", "butir": ["Larutan stok"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sedikit volume\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pekat</text></g><g data-tip=\"mol tetap\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tambah pelarut</text></g><g data-tip=\"volume besar\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Encer</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Zat tidak bertambah"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"sedikit volume\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pekat</text></g><g data-tip=\"mol tetap\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tambah pelarut</text></g><g data-tip=\"volume besar\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Encer</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Kadar turun"]}]}
```

Saat pelarut ditambah, jumlah zat terlarut tidak berubah, sehingga berlaku kadar awal dikali volume awal sama dengan kadar akhir dikali volume akhir. Satuan kadar dan volume di kedua sisi harus sama.

```visual
{"id": "kalk_encer", "jenis": "kalkulator", "judul": "Volume stok yang diambil", "input": [{"k": "c1", "l": "Kadar stok", "v": 70, "u": "%"}, {"k": "c2", "l": "Kadar tujuan", "v": 7, "u": "%"}, {"k": "v2", "l": "Volume tujuan", "v": 100, "u": "mL"}], "langkah": [], "hasil": {"l": "Ambil stok", "f": "c2*v2/c1", "u": "mL", "catatan": "Lalu tambah pelarut sampai volume tujuan."}, "contoh": [{"nama": "alkohol", "nilai": {"c2": 35}}]}
```

```visual
{"id": "bertingkat", "jenis": "tahap", "judul": "Pengenceran bertingkat 1:10", "tahap": [{"label": "1", "judul": "Tabung A", "nada": "bad", "butir": ["1 bagian stok + 9 pelarut"]}, {"label": "2", "judul": "Tabung B", "nada": "warn", "butir": ["ambil dari A, 1:10"]}, {"label": "3", "judul": "Tabung C", "nada": "good", "butir": ["ambil dari B, total 1:1000"]}]}
```

Pengenceran bertingkat dipakai untuk mencapai kadar sangat rendah dengan teliti, misalnya pada uji potensi antibiotik. Faktor totalnya adalah hasil kali faktor tiap tahap.

> [!warning] Tambah sampai volume
> Pelarut ditambahkan sampai volume akhir, bukan sebanyak volume akhir.

Saat mengukur, pipet volumetrik dan labu ukur jauh lebih teliti daripada gelas beker. Miniskus dibaca setinggi mata. Setelah pelarut ditambahkan sampai tanda, larutan dikocok merata sebelum dipakai, karena bagian atas dan bawah bisa berbeda kadar.

Kesalahan yang berulang adalah membaca pengenceran "satu banding sepuluh" secara berbeda. Dalam buku laboratorium, sebaiknya dituliskan jelas volume sampel dan volume total agar tidak ada tafsir ganda.

Pengenceran obat untuk anak sering diperlukan karena volume dosisnya terlalu kecil untuk diukur teliti. Misalnya larutan diencerkan sepuluh kali sehingga volume yang diberikan menjadi mudah dibaca pada spuit. Label baru harus mencantumkan kadar setelah pengenceran, tanggal, dan batas pemakaian, agar tidak tertukar dengan larutan asal.

Menghitung kecepatan infus juga soal satuan. Dosis dalam mikrogram per kilogram per menit diubah menjadi mililiter per jam dengan mengalikan berat badan dan enam puluh menit, lalu membagi dengan kadar larutan dalam mikrogram per mililiter. Menuliskan satuan di setiap langkah membuat kesalahan seribu kali lipat segera terlihat.

Air yang berpindah karena osmosis tidak memerlukan energi tambahan dari sel; ia mengalir mengikuti perbedaan kadar. Sel darah merah sering dipakai untuk menunjukkan akibatnya karena mudah diamati, tetapi prinsip yang sama berlaku pada semua sel, termasuk sel otak yang sensitif terhadap perubahan cepat.

## Sifat koligatif

```visual
{"id": "koligatif", "jenis": "banding", "judul": "Empat sifat koligatif", "baris": ["Efek penambahan zat"], "panel": [{"judul": "Tekanan uap", "nilai": ["turun"], "nada": "info"}, {"judul": "Titik didih", "nilai": ["naik"], "nada": "warn"}, {"judul": "Titik beku", "nilai": ["turun"], "nada": "good"}, {"judul": "Tekanan osmotik", "nilai": ["naik"], "nada": "bad"}]}
```

**Sifat koligatif** bergantung pada jumlah partikel terlarut, bukan jenisnya. Menambah zat terlarut menurunkan titik beku, itulah sebabnya garam mencairkan es di jalan.

```visual
{"id": "ion", "jenis": "pasangan", "judul": "Jumlah partikel saat larut", "pasangan": [{"a": "Glukosa", "b": "satu partikel"}, {"a": "NaCl", "b": "sekitar dua"}, {"a": "CaCl2", "b": "sekitar tiga"}, {"a": "Urea", "b": "satu, tak terion"}, {"a": "Faktor i", "b": "memperbesar efek"}]}
```

```visual
{"id": "osmosis", "jenis": "alur", "judul": "Osmosis", "langkah": [{"t": "Membran semipermeabel", "d": "lewat air saja", "nada": "info"}, {"t": "Sisi lebih pekat", "d": "menarik air", "nada": "warn"}, {"t": "Volume sisi pekat naik", "d": "", "nada": "bad"}, {"t": "Tekanan osmotik menahan", "d": "setimbang", "nada": "good"}]}
```

```visual
{"id": "tonik", "jenis": "banding", "judul": "Larutan terhadap sel darah", "baris": ["Air bergerak", "Sel merah"], "panel": [{"judul": "Hipotonik", "nilai": ["masuk sel", "membengkak, pecah"], "nada": "bad"}, {"judul": "Isotonik", "nilai": ["seimbang", "tetap"], "nada": "good"}, {"judul": "Hipertonik", "nilai": ["keluar sel", "mengerut"], "nada": "warn"}]}
```

```visual
{"id": "kalk_osm", "jenis": "kalkulator", "judul": "Osmolaritas NaCl", "input": [{"k": "m", "l": "Kadar NaCl", "v": 154, "u": "mmol/L"}, {"k": "i", "l": "Faktor partikel", "v": 2, "u": ""}], "langkah": [], "hasil": {"l": "Osmolaritas", "f": "m*i", "u": "mOsm/L", "catatan": "NaCl 0,9% mendekati plasma."}, "contoh": [{"nama": "glukosa", "nilai": {"m": 278, "i": 1}}]}
```

> [!klinis] Infus tidak boleh sembarangan
> Air murni yang diinfuskan langsung dapat memecah sel darah merah.

Osmolaritas menghitung partikel terlarut per liter, sedangkan tonisitas memperhatikan partikel yang tidak dapat menembus membran sel. Urea, misalnya, menambah osmolaritas tetapi mudah masuk sel sehingga kurang menimbulkan perpindahan air yang menetap. Larutan glukosa yang tadinya isotonik menjadi seperti air bebas setelah glukosanya dipakai sel.

Tetes mata dibuat mendekati isotonik agar nyaman dan tidak merusak permukaan kornea. Bahan pengisotonis ditambahkan sesuai perhitungan, sekaligus memperhatikan pH dan sterilitas. Pada injeksi volume besar, ketidaksesuaian tonisitas lebih berbahaya daripada pada sediaan volume kecil.

Titik beku plasma sekitar setengah derajat di bawah nol. Angka ini dipakai sebagai patokan tonisitas pada pembuatan sediaan: larutan yang menurunkan titik beku sebesar plasma dianggap mendekati isotonik. Perhitungan dengan ekuivalen natrium klorida adalah cara lain yang lazim di teknologi sediaan steril.

Tekanan osmotik juga menjelaskan mengapa cairan dapat menumpuk di jaringan saat albumin darah rendah, karena daya tarik air di dalam pembuluh berkurang, dan mengapa larutan hipertonik tertentu dipakai untuk menarik air pada keadaan khusus di bawah pengawasan ketat.

Berbagai cairan infus memiliki kandungan yang berbeda, sehingga pemilihannya mengikuti tujuan: mengganti cairan yang hilang, memberi elektrolit, atau membawa obat. Label menyebut kadar dalam persen atau milimol per liter, dan membacanya memerlukan kemampuan konversi yang dipelajari pada bab ini.

Sifat koligatif juga dipakai untuk memperkirakan massa molekul zat yang belum diketahui: dengan mengukur penurunan titik beku, jumlah partikel dapat dihitung, lalu massa yang dilarutkan dibagi jumlah mol memberi massa molekulnya.

Akhirnya, seluruh bab ini dapat diringkas menjadi satu kebiasaan: tuliskan apa yang diketahui, apa yang diminta, satuan masing-masing, lalu cari jalan paling pendek melalui mol. Kebiasaan itu akan dipakai berulang pada asam basa, analisis, farmasetika, dan farmakokinetika.

## Penerapan: kembali ke antiseptik

Kadar akhir harus tepat karena alkohol di kisaran enam puluh sampai delapan puluh persen bekerja baik sebagai antiseptik. Perhitungan memberi volume stok yang harus diambil, lalu air ditambahkan hingga tanda lima ratus mililiter.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: antiseptik", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Tersedia alkohol 96%. Perlu 500 mL alkohol 70%. Langkah?", "opsi": [{"t": "Hitung M1V1, ukur stok, tambah air sampai 500", "ke": "b"}, {"t": "Tambah 500 mL air ke 500 mL stok", "ke": "x1"}, {"t": "Ambil 70 mL stok", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Kadar sekitar separuh.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Angka persen bukan volume.", "nada": "bad"}, "b": {"tanya": "Stok yang diambil sekitar 365 mL. Mengapa ditambah sampai tanda?", "opsi": [{"t": "Volume campuran alkohol-air bisa menyusut", "ke": "c"}, {"t": "Air menambah mol alkohol", "ke": "x3"}]}, "x3": {"hasil": "Keliru", "alasan": "Mol alkohol tetap.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Tanda volume akhir menjamin kadar.", "nada": "good"}}}
```

Pada praktik nyata, penyusutan volume campuran alkohol dan air membuat hasil sedikit berbeda dari penjumlahan sederhana, sehingga menepatkan sampai tanda volume akhir adalah cara yang benar.

Sebagai pemeriksaan akhir, bandingkan volume yang diambil dengan volume akhir dan perkirakan secara kasar: kadar tujuan sekitar tiga perempat kadar stok berarti stok yang diambil kira-kira tiga perempat volume akhir.

Catatan racikan yang baik memuat nama bahan, jumlah yang ditimbang atau diukur, volume akhir, tanggal, pembuat, dan pemeriksa, sehingga setiap botol dapat ditelusuri kembali bila muncul pertanyaan di kemudian hari tentang isi atau kadarnya.

## Sudut Dokter

Dokter menghitung dosis, kecepatan infus, dan kebutuhan cairan; satu salah satuan dapat menjadi kelebihan dosis sepuluh kali lipat.

Kebiasaan yang menyelamatkan adalah menuliskan seluruh langkah, bukan hanya angka akhir, sehingga orang lain dapat menelusuri dan menemukan kekeliruan sebelum obat sampai ke pasien.

Membaca ulang resep dan hasil hitungan sebelum memberi obat, terutama untuk bayi, adalah kebiasaan sederhana yang mencegah kejadian berat.

Bila dua orang menghitung sendiri-sendiri dan memperoleh angka berbeda, perbedaan itu harus diselesaikan sebelum obat diberikan, bukan dengan mengambil nilai tengahnya. Telusuri satuan pada tiap langkah sampai sumber selisihnya ditemukan.

## Sudut Apoteker

Apoteker menghitung bahan racikan, membuat larutan stok, memeriksa tonisitas tetes mata dan infus, serta memastikan perhitungan diperiksa orang kedua pada obat berisiko tinggi.

Alat bantu hitung boleh dipakai, tetapi pengguna tetap harus tahu kira-kira hasil yang wajar, sebab salah ketik satu angka tidak akan diperingatkan oleh kalkulator.

## Pola kasus high-yield {highyield}

- Gram ke mol: bagi Mr.
- Hasil ditentukan pereaksi pembatas.
- M1V1 = M2V2.
- NaCl menghasilkan dua partikel.
- Infus hipotonik ekstrem memecah eritrosit.
- Selalu tulis satuan.

## Flashcard {kartu}

- [konsep mol] Apa jumlah partikel satu mol? :: 6,02 x 10^23
- [konsep mol] Apa rumus mencari jumlah mol? :: Massa dibagi Mr
- [konsep mol] Apa massa molekul relatif air? :: Sekitar delapan belas
- [konsep mol] Apa rumus empiris senyawa glukosa? :: CH2O (sederhana)
- [konsep mol] Apa konversi satu gram mikrogram? :: Satu juta mikrogram
- [konsep mol] Apa arti Mr dalam gram? :: Massa satu mol
- [konsep mol] Apa beda rumus molekul empiris? :: Jumlah sebenarnya (perbandingan)
- [konsep mol] Apa persen unsur dalam senyawa? :: Massa unsur per Mr
- [persamaan reaksi] Apa makna koefisien persamaan reaksi? :: Perbandingan mol (koefisien)
- [persamaan reaksi] Apa yang tidak boleh diubah? :: Subskrip rumus zat
- [persamaan reaksi] Apa pereaksi yang habis duluan? :: Pereaksi pembatas
- [persamaan reaksi] Apa hukum dasar penyetaraan atom? :: Kekekalan massa
- [persamaan reaksi] Apa rumus rendemen suatu reaksi? :: Nyata per teori
- [persamaan reaksi] Apa penentu jumlah hasil teori? :: Pereaksi pembatas (habis)
- [persamaan reaksi] Apa sebab rendemen kurang sempurna? :: Reaksi samping kehilangan
- [persamaan reaksi] Apa cara menentukan pereaksi pembatas? :: Mol bagi koefisien
- [konsentrasi larutan] Apa arti molaritas suatu larutan? :: Mol per liter
- [konsentrasi larutan] Apa arti molalitas suatu larutan? :: Mol per kilogram
- [konsentrasi larutan] Apa arti persen berat volume? :: Gram per 100mL
- [konsentrasi larutan] Apa satuan kadar sangat kecil? :: ppm (per juta)
- [konsentrasi larutan] Apa zat medium pelarut larutan? :: Pelarut (solvent)
- [konsentrasi larutan] Apa isi NaCl 0,9 persen? :: 0,9 gram per 100
- [konsentrasi larutan] Apa satuan label alkohol umum? :: Persen volume volume
- [konsentrasi larutan] Apa kira satu ppm air? :: Satu mg per liter
- [pengenceran] Apa rumus dasar pengenceran larutan? :: M1V1 sama M2V2
- [pengenceran] Apa yang tetap saat diencerkan? :: Jumlah zat terlarut
- [pengenceran] Apa syarat satuan kedua sisi? :: Harus sama (konsisten)
- [pengenceran] Apa faktor total pengenceran bertingkat? :: Hasil kali faktor
- [pengenceran] Apa arti pengenceran satu sepuluh? :: Satu dalam sepuluh
- [pengenceran] Apa cara menambah pelarut benar? :: Sampai volume akhir
- [pengenceran] Apa kadar antiseptik alkohol efektif? :: Sekitar 70 persen
- [pengenceran] Apa nama larutan awal pekat? :: Larutan stok (induk)
- [sifat koligatif] Apa sifat bergantung jumlah partikel? :: Sifat koligatif
- [sifat koligatif] Apa efek terlarut pada beku? :: Titik beku turun
- [sifat koligatif] Apa efek terlarut pada didih? :: Titik didih naik
- [sifat koligatif] Apa perpindahan air lewat membran? :: Osmosis (air)
- [sifat koligatif] Apa larutan setara plasma darah? :: Isotonik (seimbang)
- [sifat koligatif] Apa sel dalam larutan hipotonik? :: Membengkak (lisis)
- [sifat koligatif] Apa sel dalam larutan hipertonik? :: Mengerut (krenasi)
- [sifat koligatif] Apa jumlah partikel NaCl larut? :: Sekitar dua partikel
