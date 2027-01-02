<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menuliskan konfigurasi elektron dan menentukan elektron valensi.
- Membedakan ikatan ionik, kovalen, koordinasi, dan logam.
- Meramalkan bentuk molekul dan hibridisasi.
- Menilai kepolaran molekul.
- Menghubungkan gaya antarmolekul dengan sifat obat.

## Kasus pembuka

Seorang apoteker di industri mendapat bahan obat baru berupa basa lemah yang hampir tidak larut dalam air. Tablet percobaannya lambat hancur dan kadar obat dalam darah hewan uji rendah. Rekannya menyarankan membuat garamnya dengan asam klorida.

Mengapa mengubah sedikit susunan muatan dapat membuat zat yang sama lebih mudah larut?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Struktur molekul", "d": "menentukan sifat", "anak": [{"t": "Atom", "d": "elektron", "anak": [{"t": "Valensi"}]}, {"t": "Ikatan", "d": "gabung", "anak": [{"t": "Kovalen"}]}, {"t": "Bentuk", "d": "ruang", "anak": [{"t": "VSEPR"}]}, {"t": "Kutub", "d": "muatan", "anak": [{"t": "Dipol"}]}, {"t": "Antarmolekul", "d": "tarik", "anak": [{"t": "H"}]}]}}
```

Sifat suatu zat, mulai dari titik didih, kelarutan, rasa, sampai cara obat menempel pada reseptor, berasal dari **struktur** molekulnya. Struktur ditentukan oleh atom apa yang ada, bagaimana mereka terikat, bentuk ruangnya, dan sebaran muatannya.

Urutan belajar bab ini mengikuti ukuran: dari atom, ke ikatan antaratom, ke bentuk molekul, ke kutub muatan, dan akhirnya ke tarik-menarik antarmolekul. Tiap langkah memakai hasil langkah sebelumnya, sehingga jangan dihafal terpisah.

Bayangkan molekul sebagai bangunan. Atom adalah batanya, ikatan adalah semennya, bentuk adalah denahnya, kepolaran adalah cara catnya tersebar tidak merata, dan gaya antarmolekul adalah cara satu bangunan bersandar pada bangunan lain. Perubahan kecil, seperti menambah satu gugus hidroksil, dapat mengubah seluruh perilaku zat di air, di lemak, dan di dalam tubuh.

Dalam farmasi, pengetahuan ini bukan hiasan. Ia menjawab mengapa satu obat perlu dibuat sirup dan yang lain suspensi, mengapa ada yang menembus otak dan ada yang tidak, serta mengapa dua sediaan yang dicampur dapat mengendap.

Cara berlatih yang paling berguna adalah mengambil satu molekul obat yang dikenal, misalnya parasetamol atau asam asetilsalisilat, lalu menandai atomnya, menghitung ikatan tiap atom, mencari pasangan bebas, menentukan bagian yang datar, dan menebak bagian mana yang suka air. Latihan ini membuat teori terasa sebagai alat membaca, bukan sekumpulan istilah.

Saat membaca tiap topik, ajukan tiga pertanyaan yang sama: di mana elektronnya, seberapa rapat atom-atomnya tersusun dalam ruang, dan apa yang akan menarik molekul lain mendekat. Hampir semua sifat yang muncul di bab berikutnya, dari keasaman sampai reaktivitas dan stereokimia, adalah jawaban lanjutan dari tiga pertanyaan itu.

Jangan terburu menghafal pengecualian. Kuasai dahulu pola umum pada karbon, nitrogen, oksigen, dan halogen, karena sebagian besar obat tersusun dari unsur-unsur itu. Setelah pola umum kuat, pengecualian akan terasa sebagai tambahan kecil yang mudah diingat, bukan beban yang membingungkan sejak awal.

## Atom dan konfigurasi elektron

```visual
{"id": "atom", "jenis": "skema", "judul": "Susunan atom: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"proton, neutron\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Inti</text></g><g data-tip=\"terisi penuh\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kulit dalam</text></g><g data-tip=\"valensi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kulit luar</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga lapisan"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"proton, neutron\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Inti</text></g><g data-tip=\"terisi penuh\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kulit dalam</text></g><g data-tip=\"valensi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kulit luar</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Penentu unsur"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"proton, neutron\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Inti</text></g><g data-tip=\"terisi penuh\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kulit dalam</text></g><g data-tip=\"valensi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kulit luar</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "good", "butir": ["Stabil"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"proton, neutron\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Inti</text></g><g data-tip=\"terisi penuh\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kulit dalam</text></g><g data-tip=\"valensi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kulit luar</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "warn", "butir": ["Penentu ikatan"]}]}
```

```visual
{"id": "partikel", "jenis": "banding", "judul": "Partikel atom", "baris": ["Muatan", "Letak"], "panel": [{"judul": "Proton", "nilai": ["positif", "inti"], "nada": "bad"}, {"judul": "Neutron", "nilai": ["netral", "inti"], "nada": "info"}, {"judul": "Elektron", "nilai": ["negatif", "kulit"], "nada": "good"}]}
```

Jumlah **proton** menentukan jenis unsur dan disebut nomor atom. Jumlah proton ditambah neutron disebut nomor massa. Atom netral memiliki elektron sebanyak protonnya. **Isotop** adalah atom unsur sama dengan neutron berbeda, dan sebagian isotop radioaktif dipakai di kedokteran.

Elektron menempati kulit dan subkulit s, p, d, f. Aturan pengisiannya: isi tingkat energi rendah dahulu, tiap orbital paling banyak dua elektron berlawanan spin, dan orbital setingkat diisi satu-satu lebih dulu. Contoh karbon bernomor atom enam memiliki susunan 1s2 2s2 2p2.

```visual
{"id": "valensi", "jenis": "pasangan", "judul": "Valensi unsur penting obat", "pasangan": [{"a": "Hidrogen", "b": "satu ikatan"}, {"a": "Karbon", "b": "empat ikatan"}, {"a": "Nitrogen", "b": "tiga ikatan"}, {"a": "Oksigen", "b": "dua ikatan"}, {"a": "Klorin", "b": "satu ikatan, halogen"}]}
```

Elektron di kulit terluar disebut **elektron valensi**. Merekalah yang dipakai berikatan. Kecenderungan atom mencapai delapan elektron terluar (aturan oktet) menjelaskan banyak pola, walaupun ada pengecualian seperti hidrogen yang cukup dua, serta fosfor dan belerang yang dapat melebihi delapan.

Susunan berkala unsur merangkum pola ini. Unsur segolongan memiliki jumlah elektron valensi yang sama sehingga berperilaku mirip. Dalam satu periode dari kiri ke kanan, inti menarik lebih kuat, ukuran atom mengecil, dan keelektronegatifan naik. Dalam satu golongan dari atas ke bawah, kulit bertambah sehingga atom membesar dan elektron terluar lebih mudah lepas.

Atom yang melepaskan elektron menjadi kation, sedangkan yang menerima menjadi anion. Natrium cenderung melepas satu, kalsium dua, dan klorin menerima satu. Ion-ion inilah yang kita temui sebagai elektrolit di darah dan sebagai bagian garam obat.

Energi ionisasi adalah tenaga untuk melepaskan elektron, sedangkan afinitas elektron menggambarkan kecenderungan menerimanya. Dua sifat ini menjelaskan mengapa logam di sebelah kiri mudah menjadi ion positif.

```visual
{"id": "ukuran", "jenis": "pasangan", "judul": "Pola dalam susunan berkala", "pasangan": [{"a": "Ke kanan satu periode", "b": "atom mengecil"}, {"a": "Ke bawah satu golongan", "b": "atom membesar"}, {"a": "Segolongan", "b": "valensi sama"}, {"a": "Kiri tabel", "b": "mudah jadi kation"}, {"a": "Halogen", "b": "mudah terima satu elektron"}]}
```

Pola ini tidak perlu dihafal sebagai daftar terpisah. Semuanya berasal dari dua hal: seberapa kuat inti menarik elektron terluar, dan seberapa jauh elektron itu dari inti. Inti yang lebih banyak protonnya menarik lebih kuat, sedangkan kulit tambahan memberi jarak dan perisai. Dengan dua gagasan itu, sifat unsur yang belum pernah dipelajari dapat diperkirakan dari letaknya.

Isotop berperilaku kimia hampir sama karena jumlah elektronnya sama, tetapi massanya berbeda. Perbedaan massa dipakai pada spektrometri massa, sedangkan isotop radioaktif dipakai sebagai penanda untuk melacak perjalanan zat dalam tubuh atau untuk terapi pada penyakit tertentu. Penanganannya memerlukan perlindungan radiasi dan aturan khusus.

Ketika elektron berpindah ke tingkat energi lebih tinggi lalu turun kembali, ia memancarkan cahaya dengan panjang gelombang khas unsurnya. Inilah dasar uji nyala dan beberapa metode pengukuran logam dalam sampel.

## Ikatan kimia

```visual
{"id": "jenis", "jenis": "skema", "judul": "Tiga cara atom berikatan: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"serah terima\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ionik</text></g><g data-tip=\"berbagi\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kovalen</text></g><g data-tip=\"lautan elektron\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Logam</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga jenis"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"serah terima\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ionik</text></g><g data-tip=\"berbagi\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kovalen</text></g><g data-tip=\"lautan elektron\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Logam</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "warn", "butir": ["Ion berlawanan"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"serah terima\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ionik</text></g><g data-tip=\"berbagi\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kovalen</text></g><g data-tip=\"lautan elektron\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Logam</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "good", "butir": ["Pasangan bersama"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"serah terima\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ionik</text></g><g data-tip=\"berbagi\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kovalen</text></g><g data-tip=\"lautan elektron\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Logam</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "info", "butir": ["Elektron bebas"]}]}
```

**Ikatan ionik** terjadi ketika satu atom melepas elektron dan atom lain menerimanya, lalu ion berlawanan muatan saling tarik dalam kisi. **Ikatan kovalen** terjadi ketika dua atom berbagi pasangan elektron, lazim pada senyawa organik. Pada logam, elektron bergerak bebas di antara kation sehingga logam menghantar listrik.

```visual
{"id": "rangkap", "jenis": "banding", "judul": "Ikatan kovalen", "baris": ["Jumlah", "Sifat"], "panel": [{"judul": "Tunggal", "nilai": ["1 sigma", "bisa berputar"], "nada": "good"}, {"judul": "Rangkap dua", "nilai": ["1 sigma 1 pi", "kaku"], "nada": "warn"}, {"judul": "Rangkap tiga", "nilai": ["1 sigma 2 pi", "kaku, pendek"], "nada": "bad"}]}
```

Ikatan sigma terbentuk dari tumpang tindih sepanjang sumbu dan memungkinkan putaran. Ikatan pi terbentuk dari tumpang tindih menyamping, membuat bagian itu kaku, dan lebih mudah diserang pereaksi. Makin banyak ikatan antara dua atom, makin pendek dan makin kuat secara keseluruhan.

```visual
{"id": "koord", "jenis": "alur", "judul": "Ikatan koordinasi", "langkah": [{"t": "Donor punya pasangan bebas", "d": "", "nada": "info"}, {"t": "Akseptor punya orbital kosong", "d": "", "nada": "warn"}, {"t": "Pasangan dipakai bersama", "d": "satu pihak penyumbang", "nada": "good"}]}
```

Contoh ikatan koordinasi adalah ion amonium dan banyak kompleks logam, termasuk zat pengikat logam yang dipakai sebagai penawar keracunan.

```visual
{"id": "kalk_muatan", "jenis": "kalkulator", "judul": "Muatan formal", "input": [{"k": "v", "l": "Elektron valensi", "v": 5, "u": ""}, {"k": "b", "l": "Elektron bebas", "v": 0, "u": ""}, {"k": "i", "l": "Jumlah ikatan", "v": 4, "u": ""}], "langkah": [], "hasil": {"l": "Muatan formal", "f": "v-b-i", "u": "", "catatan": "Contoh nitrogen pada ion amonium."}, "contoh": [{"nama": "amina netral", "nilai": {"b": 2, "i": 3}}]}
```

**Muatan formal** dihitung dari elektron valensi dikurangi elektron bebas dikurangi jumlah ikatan, dan membantu memilih struktur Lewis yang paling masuk akal.

Struktur Lewis adalah cara menggambar elektron valensi. Langkahnya: hitung seluruh elektron valensi, hubungkan atom dengan ikatan tunggal, penuhi oktet atom luar, taruh sisa pada atom pusat, lalu bentuk ikatan rangkap bila atom pusat belum oktet. Ion diberi muatan sesuai elektron yang ditambah atau dikurangi.

Ikatan yang lebih kuat dibutuhkan energi lebih besar untuk memutusnya. Namun kemudahan bereaksi tidak hanya ditentukan kekuatan ikatan; letak elektron dan ketegangan cincin juga berpengaruh. Cincin beta-laktam pada penisilin, misalnya, tegang sehingga mudah terbuka, dan itulah dasar kerja sekaligus kerapuhannya.

Senyawa karbon istimewa karena karbon dapat membentuk empat ikatan dan menyambung dengan sesamanya membentuk rantai panjang, bercabang, atau cincin. Itu sebabnya keragaman senyawa organik begitu besar, dan hampir semua obat molekul kecil adalah senyawa organik yang memuat karbon dengan hidrogen, oksigen, nitrogen, serta kadang belerang dan halogen.

Penulisan struktur sering disingkat: tiap sudut dan ujung garis berarti karbon, hidrogen pada karbon tidak digambar, sedangkan atom lain ditulis. Membaca singkatan ini dengan teliti mencegah salah menghitung rumus molekul.

Ionik dan kovalen sebenarnya dua ujung dari satu rentang. Ikatan antara atom yang selisih keelektronegatifannya sedang bersifat kovalen polar, dengan elektron tidak dibagi rata. Tidak ada garis tajam di antara keduanya, sehingga angka batas hanya pedoman untuk menebak, bukan hukum pasti.

Senyawa ionik umumnya padat bertitik leleh tinggi, menghantarkan listrik bila larut atau meleleh, dan sering larut dalam air. Senyawa kovalen molekuler cenderung bertitik leleh lebih rendah dan banyak yang larut dalam pelarut organik.

## Bentuk molekul

```visual
{"id": "hibrid", "jenis": "banding", "judul": "Hibridisasi karbon", "baris": ["Bentuk", "Sudut"], "panel": [{"judul": "sp3", "nilai": ["tetrahedral", "109,5°"], "nada": "info"}, {"judul": "sp2", "nilai": ["datar segitiga", "120°"], "nada": "warn"}, {"judul": "sp", "nilai": ["lurus", "180°"], "nada": "good"}]}
```

Pasangan elektron saling menolak sehingga menyebar sejauh mungkin; inilah dasar teori **VSEPR**. Pasangan bebas menolak lebih kuat daripada pasangan ikatan, sehingga sudut pada air dan amonia menyempit dari bentuk tetrahedral.

```visual
{"id": "vsepr", "jenis": "pasangan", "judul": "Bentuk molekul", "pasangan": [{"a": "CH4", "b": "tetrahedral"}, {"a": "NH3", "b": "piramida segitiga"}, {"a": "H2O", "b": "bengkok"}, {"a": "CO2", "b": "linear"}, {"a": "BF3", "b": "segitiga datar"}]}
```

**Hibridisasi** adalah penggabungan orbital untuk membentuk orbital baru yang sesuai arah ikatan. Menghitung jumlah arah (ikatan sigma ditambah pasangan bebas) langsung memberi hibridisasi: empat arah sp3, tiga arah sp2, dua arah sp.

Pada benzena, enam karbon sp2 membentuk cincin datar, dan elektron pi tersebar merata di seluruh cincin. Penyebaran ini disebut **resonansi** dan membuat cincin lebih stabil daripada perkiraan ikatan rangkap yang diam.

Bentuk ruang menentukan kecocokan. Reseptor dan enzim memiliki kantong tiga dimensi, sehingga molekul yang datar, bengkok, atau bercabang akan pas pada tempat berbeda. Bagian yang kaku seperti cincin membatasi gerak dan dapat membuat obat lebih selektif, sedangkan rantai yang lentur dapat menyesuaikan diri tetapi kehilangan sebagian kekhususan.

Pada senyawa dengan ikatan rangkap berselang-seling, elektron pi tersebar di banyak atom. Keadaan ini menyerap cahaya pada panjang gelombang tertentu, sifat yang dimanfaatkan untuk mengukur kadar obat dengan spektrofotometri ultraviolet.

Pasangan elektron bebas bukan sekadar penghias gambar. Pada amina ia menerima proton sehingga zat bersifat basa; pada oksigen ia menerima ikatan hidrogen; dan pada kompleks logam ia disumbangkan untuk membentuk ikatan koordinasi. Saat pasangan itu ikut beresonansi dengan cincin atau gugus karbonil, ia kurang tersedia, sehingga amida jauh lebih lemah basanya daripada amina.

Muatan formal yang kecil dan penempatan muatan negatif pada atom paling elektronegatif menandai struktur Lewis yang lebih masuk akal. Bila ada beberapa struktur setara yang hanya berbeda letak elektron pi, molekul sebenarnya adalah gabungan dari semuanya, bukan berganti-ganti di antaranya.

## Kepolaran

```visual
{"id": "kalk_en", "jenis": "kalkulator", "judul": "Selisih keelektronegatifan", "input": [{"k": "a", "l": "EN atom A (x10)", "v": 30, "u": ""}, {"k": "b", "l": "EN atom B (x10)", "v": 21, "u": ""}], "langkah": [], "hasil": {"l": "Selisih x10", "f": "abs(a-b)", "u": "", "catatan": "Selisih sekitar 17 ke atas cenderung ionik, di bawah 4 nonpolar."}, "contoh": [{"nama": "Na-Cl", "nilai": {"a": 30, "b": 9}}]}
```

**Keelektronegatifan** adalah kemampuan atom menarik elektron ikatan. Bila dua atom berbeda, elektron condong ke yang lebih elektronegatif sehingga muncul muatan sebagian dan **dipol**. Fluor paling elektronegatif, lalu oksigen, nitrogen, dan klorin.

```visual
{"id": "kutub", "jenis": "banding", "judul": "Kepolaran", "baris": ["Contoh", "Alasan"], "panel": [{"judul": "Polar", "nilai": ["H2O, etanol", "dipol tak saling meniadakan"], "nada": "bad"}, {"judul": "Nonpolar", "nilai": ["CO2, CCl4, heksana", "simetris atau beda kecil"], "nada": "good"}]}
```

Molekul dapat mengandung ikatan polar tetapi secara keseluruhan nonpolar bila bentuknya simetris sehingga dipol saling meniadakan. Karbon dioksida yang linear adalah contohnya, sedangkan air yang bengkok tetap polar.

```visual
{"id": "like", "jenis": "alur", "judul": "Sejenis melarutkan sejenis", "langkah": [{"t": "Zat polar", "d": "", "nada": "info"}, {"t": "Pelarut polar", "d": "air", "nada": "good"}, {"t": "Zat nonpolar", "d": "lemak, minyak", "nada": "warn"}, {"t": "Pelarut nonpolar", "d": "heksana", "nada": "good"}]}
```

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Larut dalam air?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Bisa terion pada pH itu?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Cenderung larut", "alasan": "Muatan disukai air.", "nada": "good"}, "c": {"tanya": "Banyak gugus polar dibanding rantai karbon?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Cukup larut", "alasan": "Ikatan hidrogen.", "nada": "info"}, "e": {"hasil": "Kurang larut", "alasan": "Perlu bantuan formulasi.", "nada": "warn"}}}
```

Koefisien partisi menggambarkan perbandingan kadar zat di lapisan minyak dan air. Nilai tinggi berarti lebih suka lemak, menembus membran lebih mudah tetapi sulit larut dalam cairan usus. Nilai terlalu rendah membuat zat larut tetapi sulit menembus membran. Obat oral yang baik biasanya berada di tengah.

Metabolisme di hati cenderung menambahkan gugus polar pada obat yang larut lemak agar lebih larut air dan dapat dibuang lewat urine atau empedu.

Kepolaran juga bergantung pada keadaan ionisasi. Gugus asam yang melepas proton menjadi anion dan gugus basa yang menerima proton menjadi kation, keduanya jauh lebih larut air daripada bentuk netral. Karena itu pH lambung dan usus ikut menentukan bagian obat yang dapat menembus membran, sebuah gagasan yang akan dibahas lagi pada bab asam dan basa.

Gugus yang umum dapat diurutkan kasarnya dari yang paling menambah kelarutan air: gugus bermuatan, lalu asam karboksilat, alkohol dan amina, kemudian keton dan ester, lalu eter, dan akhirnya rantai hidrokarbon yang menurunkan kelarutan. Urutan ini membantu menebak sifat molekul besar dengan banyak gugus sekaligus.

Saat menilai molekul besar, lihat keseimbangan seluruhnya, bukan satu gugus saja. Satu gugus polar pada rantai karbon yang sangat panjang tidak cukup membuatnya larut air, sedangkan beberapa gugus hidroksil pada kerangka kecil, seperti pada gula, membuatnya sangat mudah larut dan sulit melewati membran tanpa bantuan pengangkut khusus.

## Gaya antarmolekul

```visual
{"id": "gaya", "jenis": "tahap", "judul": "Gaya antarmolekul dari lemah ke kuat", "tahap": [{"label": "1", "judul": "London", "nada": "info", "butir": ["semua molekul"]}, {"label": "2", "judul": "Dipol", "nada": "warn", "butir": ["molekul polar"]}, {"label": "3", "judul": "Hidrogen", "nada": "bad", "butir": ["H pada N, O, F"]}]}
```

**Gaya London** muncul dari pergeseran sesaat elektron dan bertambah dengan ukuran serta luas permukaan molekul. **Dipol-dipol** bekerja antarmolekul polar. **Ikatan hidrogen** adalah tarikan khusus yang jauh lebih kuat, penting pada air, protein, dan DNA.

```visual
{"id": "ikatan_h", "jenis": "alur", "judul": "Ikatan hidrogen", "langkah": [{"t": "H terikat N, O, atau F", "d": "sebagian positif", "nada": "info"}, {"t": "Atom lain punya pasangan bebas", "d": "", "nada": "warn"}, {"t": "Tarik-menarik kuat", "d": "titik didih naik", "nada": "good"}]}
```

```visual
{"id": "didih", "jenis": "banding", "judul": "Titik didih", "baris": ["Titik didih", "Sebab"], "panel": [{"judul": "Etanol", "nilai": ["sekitar 78 °C", "ikatan hidrogen"], "nada": "bad"}, {"judul": "Dimetil eter", "nilai": ["di bawah nol", "tanpa donor H"], "nada": "info"}]}
```

```visual
{"id": "obat_gaya", "jenis": "banding", "judul": "Gaya pada obat dan reseptor", "baris": ["Peran"], "panel": [{"judul": "Ionik", "nilai": ["tarikan jarak agak jauh"], "nada": "bad"}, {"judul": "Hidrogen", "nilai": ["arah tepat, kekhususan"], "nada": "warn"}, {"judul": "Hidrofobik", "nilai": ["sumbangan besar gabungan"], "nada": "good"}, {"judul": "Kovalen", "nilai": ["sering tak terbalikkan"], "nada": "info"}]}
```

> [!klinis] Sidik obat pada reseptor
> Banyak obat menempel lewat gabungan gaya lemah, sehingga dapat lepas kembali dan efeknya terbalikkan.

> [!warning] Ikatan bukan gaya antarmolekul
> Saat air mendidih, yang putus adalah tarikan antarmolekul, bukan ikatan O–H di dalamnya.

Kekuatan gaya antarmolekul tercermin pada titik didih, titik leleh, kekentalan, dan tekanan uap. Zat dengan tarikan kuat butuh panas lebih banyak untuk dipisahkan. Pada bentuk padat, susunan kristal berbeda dari zat yang sama, disebut polimorf, dapat memiliki kelarutan dan titik leleh berbeda, sehingga industri farmasi mengendalikannya dengan ketat.

Surfaktan memiliki kepala suka air dan ekor suka lemak. Di atas kadar tertentu mereka berkumpul membentuk misel yang dapat membawa zat nonpolar di dalamnya, cara yang dipakai untuk membantu melarutkan obat tertentu dan membuat emulsi.

Di dalam tubuh, protein plasma seperti albumin mengikat banyak obat melalui gabungan gaya hidrofobik, ionik, dan hidrogen. Hanya bagian yang tidak terikat yang dapat bekerja dan keluar dari pembuluh. Ketika dua obat berebut tempat yang sama, kadar bebas salah satunya dapat naik, sehingga interaksi seperti ini diperhatikan pada obat dengan rentang aman sempit.

Gaya lemah yang banyak dapat menghasilkan ikatan yang kuat bila bentuk dua molekul saling pas, sebab semuanya bekerja serentak. Itulah alasan perubahan kecil pada bentuk obat, yang menggeser satu atom dari tempatnya, dapat menurunkan kekuatan ikatan pada reseptor secara nyata. Sifat ini menjadi dasar rancangan obat: mempertahankan bagian yang menempel dan mengubah bagian lain untuk memperbaiki penyerapan atau lama kerja.

Air sendiri adalah contoh terbaik kekuatan gaya antarmolekul. Molekulnya kecil, tetapi setiap molekul dapat membentuk beberapa ikatan hidrogen sekaligus, sehingga titik didihnya tinggi, kalor jenisnya besar, dan es mengapung karena susunannya lebih renggang daripada air cair.

## Penerapan: kembali ke obat tak larut

Basa lemah menerima proton dari asam klorida menjadi kation, dengan klorida sebagai pasangannya. Bentuk bermuatan dikelilingi air melalui gaya ion-dipol, sehingga kelarutan naik. Di usus, sebagian kembali menjadi bentuk netral yang dapat menembus membran.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: obat tak larut", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Basa lemah hampir tak larut dalam air. Apa langkah kimianya?", "opsi": [{"t": "Bentuk garam dengan asam", "ke": "b"}, {"t": "Tambah air sebanyaknya", "ke": "x1"}, {"t": "Ganti inti atom karbon", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Kelarutan jenuh tak berubah.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Itu zat lain.", "nada": "bad"}, "b": {"tanya": "Garam HCl larut baik. Apa yang berubah?", "opsi": [{"t": "Molekul bermuatan, air mengelilinginya", "ke": "c"}, {"t": "Massa atom hilang", "ke": "x3"}]}, "x3": {"hasil": "Keliru", "alasan": "Atom tetap.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Ion-dipol menstabilkan dalam air.", "nada": "good"}}}
```

Pemilihan garam juga mempertimbangkan kestabilan, sifat menyerap lembap, dan kemudahan dibuat tablet, sehingga garam yang paling larut belum tentu dipilih.

Kasus ini juga menunjukkan bahwa satu nama obat dapat hadir sebagai garam berbeda dengan bobot molekul berbeda, sehingga dosis harus jelas menyebut apakah dihitung sebagai garam atau zat dasarnya. Kekeliruan membaca hal ini dapat membuat dosis menyimpang cukup besar.

Dari satu gambar struktur, tenaga kesehatan yang terlatih dapat menebak apakah obat perlu disuntikkan, apakah ia menumpuk di lemak, dan apakah fungsi ginjal akan memengaruhi dosisnya.

## Sudut Dokter

Dokter memahami bahwa sifat larut air dan lemak memengaruhi cara pemberian obat, seberapa jauh ia masuk otak, dan apakah ginjal yang membuangnya.

Kekeliruan pada dosis anak paling berbahaya, sehingga pemeriksaan ulang sebelum menyerahkan obat menjadi kebiasaan yang tidak boleh dilewati.

Penjelasan kepada pasien juga terbantu, misalnya mengapa obat tertentu harus diminum bersama makanan berlemak agar terserap lebih baik, atau mengapa obat lain tidak boleh digerus.

## Sudut Apoteker

Apoteker memakai struktur untuk meramalkan kelarutan, memilih pelarut atau bentuk garam, menilai ketercampuran sediaan, dan memperkirakan kestabilan.

## Pola kasus high-yield {highyield}

- Empat arah elektron: sp3.
- Molekul simetris: nonpolar walau ikatannya polar.
- H pada N, O, F: ikatan hidrogen.
- Basa lemah plus asam: garam lebih larut.
- Obat sangat nonpolar: masuk lemak dan otak lebih mudah.

## Flashcard {kartu}

- [atom dan konfigurasi elektron] Apa partikel penentu jenis unsur? :: Proton (nomor atom)
- [atom dan konfigurasi elektron] Apa partikel tanpa muatan inti? :: Neutron (netral)
- [atom dan konfigurasi elektron] Apa atom sama beda neutron? :: Isotop (unsur sama)
- [atom dan konfigurasi elektron] Apa elektron di kulit terluar? :: Elektron valensi
- [atom dan konfigurasi elektron] Apa konfigurasi elektron atom karbon? :: 1s2 2s2 2p2
- [atom dan konfigurasi elektron] Apa isi maksimum satu orbital? :: Dua elektron
- [atom dan konfigurasi elektron] Apa aturan delapan elektron terluar? :: Aturan oktet
- [atom dan konfigurasi elektron] Apa jumlah ikatan lazim karbon? :: Empat ikatan
- [ikatan kimia] Apa ikatan hasil serah terima? :: Ikatan ionik
- [ikatan kimia] Apa ikatan berbagi pasangan elektron? :: Ikatan kovalen
- [ikatan kimia] Apa ikatan satu pihak penyumbang? :: Ikatan koordinasi
- [ikatan kimia] Apa ikatan yang memungkinkan putaran? :: Ikatan sigma tunggal
- [ikatan kimia] Apa isi ikatan rangkap dua? :: Satu sigma satu pi
- [ikatan kimia] Apa isi ikatan rangkap tiga? :: Satu sigma dua pi
- [ikatan kimia] Apa rumus muatan formal atom? :: Valensi minus bebas ikatan
- [ikatan kimia] Apa sifat elektron pada logam? :: Bergerak bebas (lautan)
- [bentuk molekul] Apa hibridisasi karbon empat arah? :: sp3 (tetrahedral)
- [bentuk molekul] Apa hibridisasi karbon tiga arah? :: sp2 (datar)
- [bentuk molekul] Apa hibridisasi karbon dua arah? :: sp (lurus)
- [bentuk molekul] Apa sudut bentuk tetrahedral ideal? :: 109,5 derajat
- [bentuk molekul] Apa bentuk molekul air sesungguhnya? :: Bengkok (dua bebas)
- [bentuk molekul] Apa bentuk molekul amonia NH3? :: Piramida segitiga
- [bentuk molekul] Apa teori tolakan pasangan elektron? :: VSEPR (tolakan)
- [bentuk molekul] Apa penyebaran elektron pi benzena? :: Resonansi (delokalisasi)
- [kepolaran] Apa atom paling elektronegatif sistem? :: Fluor (F)
- [kepolaran] Apa pemisahan muatan dalam ikatan? :: Dipol (muatan sebagian)
- [kepolaran] Apa molekul linear CO2 bersifat? :: Nonpolar (dipol hilang)
- [kepolaran] Apa prinsip kelarutan paling dasar? :: Sejenis melarutkan sejenis
- [kepolaran] Apa pelarut polar paling umum? :: Air (H2O)
- [kepolaran] Apa pelarut nonpolar contoh lazim? :: Heksana (hidrokarbon)
- [kepolaran] Apa sifat zat larut lemak? :: Lipofilik (hidrofobik)
- [kepolaran] Apa sifat zat suka air? :: Hidrofilik (polar)
- [gaya antarmolekul] Apa gaya pada semua molekul? :: Gaya London (dispersi)
- [gaya antarmolekul] Apa syarat donor ikatan hidrogen? :: H pada N O
- [gaya antarmolekul] Apa gaya antara molekul polar? :: Dipol dipol (tarikan)
- [gaya antarmolekul] Apa gaya ion dengan air? :: Ion dipol (solvasi)
- [gaya antarmolekul] Apa sebab titik didih etanol? :: Ikatan hidrogen antarmolekul
- [gaya antarmolekul] Apa faktor menguatkan gaya London? :: Ukuran luas permukaan
- [gaya antarmolekul] Apa ikatan penahan pasangan DNA? :: Ikatan hidrogen basa
- [gaya antarmolekul] Apa sifat ikatan kovalen obat? :: Sering tak terbalikkan
