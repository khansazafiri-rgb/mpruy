<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menelaah artikel dengan tiga pertanyaan.
- Menghitung ukuran efek absolut dan relatif.
- Menafsirkan NNT dan menerapkannya.
- Menjelaskan telaah sistematis.
- Membaca forest plot.
- Menilai heterogenitas dan bias publikasi.
- Memahami tingkat kepastian bukti.

## Kasus pembuka

Sinta membaca iklan pasta gigi khusus: menurunkan risiko karies baru hingga lima puluh persen. Ia langsung ingin menyarankannya kepada semua pasien.

Dosennya bertanya: lima puluh persen dari berapa?

Bila risiko seorang pasien dalam dua tahun dua puluh persen, setengahnya berarti sepuluh persen, dan dari sepuluh pasien yang memakai, satu mungkin terhindar dari lubang. Bila risikonya hanya dua persen, dari seratus pasien hanya satu yang merasakan manfaat.

Angka lima puluh persennya sama. Artinya bagi pasien sangat berbeda.

Lalu dosennya menambahkan pertanyaan lain: studi mana yang menghasilkan angka itu, dan apakah ada studi lain yang mengatakan sebaliknya?

Sinta mencari artikelnya. Angka lima puluh persen ternyata berasal dari satu uji pada remaja berisiko tinggi, dibandingkan pasta tanpa fluorida, selama satu tahun, dan dibiayai produsen. Tidak satu pun rincian itu tercantum dalam iklan.

Ia juga menemukan satu telaah sistematis yang menggabungkan beberapa uji dengan pembanding pasta berfluorida biasa. Di sana perbedaannya jauh lebih kecil, dan intervalnya menyentuh nilai tanpa efek.

Dua angka itu tidak saling bertentangan. Keduanya menjawab pertanyaan berbeda, dan yang relevan bagi pasiennya adalah yang kedua, karena hampir semua pasiennya sudah memakai pasta berfluorida.

Dosennya memintanya menuliskan jawaban dalam tiga baris untuk pasien: siapa yang diteliti, berapa dari seratus orang yang terbantu, dan seberapa yakin kita. Sinta menghabiskan satu malam untuk tiga baris itu, dan mengaku bahwa baris ketiga paling sulit.

Iklan itu tidak berbohong secara harfiah. Yang hilang hanyalah keterangan yang membuat angka dapat dimengerti. Keterampilan dalam bab ini adalah mencari keterangan yang hilang itu.

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Menilai bukti", "akar": {"t": "Artikel", "d": "nilai", "anak": [{"t": "Percaya?", "d": "validitas", "anak": [{"t": "bias"}]}, {"t": "Seberapa?", "d": "efek", "anak": [{"t": "NNT"}]}, {"t": "Banyak studi", "d": "gabungan", "anak": [{"t": "kepastian"}]}]}}
```

Membaca bukti adalah keterampilan yang **dilatih**.

Artikel yang terbit belum tentu benar, belum tentu penting, dan belum tentu berlaku bagi pasien di depan kita. Telaah kritis memeriksa ketiganya secara berurutan.

Bab ini membahas langkah telaah, ukuran efek, NNT, telaah sistematis, meta-analisis, heterogenitas, dan kepastian bukti.

Telaah kritis bukan kegiatan mencari kesalahan sebanyak-banyaknya. Tidak ada penelitian yang sempurna. Yang dinilai adalah apakah kelemahan yang ada cukup besar untuk mengubah kesimpulan, dan ke arah mana.

Waktu yang terbatas membuat urutan membaca penting. Judul dan abstrak untuk menentukan relevansi, metode untuk menilai mutu, lalu hasil. Pembahasan dan kesimpulan dibaca terakhir, sebagai pendapat penulis yang perlu diperiksa.

Bab ini tidak mengharuskan pembaca menjadi ahli statistik. Yang dibutuhkan adalah beberapa pertanyaan yang diajukan secara tertib dan hitungan sederhana yang dapat dikerjakan di selembar kertas.

Contoh yang dipakai berulang adalah pencegahan karies dengan pasta dan bahan tambahan, karena hampir setiap pasien pernah bertanya tentangnya dan iklannya ada di mana-mana.

Tujuan akhirnya praktis: pada hari kerja berikutnya, dapat mengatakan kepada pasien apa yang diketahui, seberapa besar, dan seberapa pasti.

## Langkah telaah kritis

```visual
{"id": "tk", "jenis": "alur", "judul": "Tiga pertanyaan", "langkah": [{"t": "Valid?", "d": "cara", "nada": "info"}, {"t": "Penting?", "d": "besar efek", "nada": "warn"}, {"t": "Cocok?", "d": "pasien saya", "nada": "good"}, {"t": "Putuskan", "d": "bersama", "nada": "good"}]}
```

```visual
{"id": "kt", "jenis": "pohon", "judul": "Artikel layak dipakai?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Metode dapat dipercaya?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Baca besar efek", "alasan": "Lanjut penerapan.", "nada": "good"}, "c": {"hasil": "Cari bukti lain", "alasan": "Jangan ubah praktik.", "nada": "warn"}}}
```

```visual
{"id": "tk_c", "jenis": "banding", "judul": "Alat bantu telaah", "baris": ["Untuk"], "panel": [{"judul": "CASP", "nilai": ["daftar periksa"], "nada": "info"}, {"judul": "RoB 2", "nilai": ["uji acak"], "nada": "good"}, {"judul": "ROBINS-I", "nilai": ["non acak"], "nada": "warn"}, {"judul": "AMSTAR 2", "nilai": ["tinjauan"], "nada": "info"}]}
```

Valid, penting, **terapkan**.

Pertama, apakah cara penelitiannya dapat dipercaya: pertanyaannya jelas, pemilihan subjek sesuai, kelompok sebanding, pengukuran adil, dan yang hilang diperhitungkan. Kedua, seberapa besar dan seberapa teliti efeknya. Ketiga, apakah pasien, tindakan, dan keadaan kita cukup mirip.

Daftar periksa seperti dari CASP membantu agar tidak ada langkah yang terlewat. Untuk menilai risiko bias tersedia alat khusus, misalnya RoB 2 untuk uji acak. Bacalah metode sebelum kesimpulan penulis.

Saat memeriksa validitas uji acak, periksa pengacakan, penyembunyian alokasi, penyamaran, kesetaraan perlakuan lain, dan berapa yang hilang. Pada studi observasional, periksa pemilihan pembanding, pengukuran paparan, dan perancu yang disesuaikan.

Sumber dana dan kepentingan penulis tidak membuat hasil otomatis salah, tetapi mengingatkan pembaca untuk memeriksa pembanding, luaran yang dipilih, dan cara penyajiannya lebih teliti.

Tabel awal karakteristik peserta dan bagan alur adalah dua tempat pertama yang layak dilihat. Dari sana ketimpangan kelompok dan jumlah yang hilang terlihat dalam satu menit. Bila sepertiga peserta hilang, angka hasil apa pun perlu dibaca dengan sangat hati-hati.

Periksa juga apakah luaran yang dilaporkan sama dengan yang direncanakan di registri atau di bagian metode.

```visual
{"id": "mb", "jenis": "skema", "judul": "Menelaah uji acak", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Cara.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">acak</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Giliran.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">alokasi tersembunyi</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Siapa.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">samaran</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Berapa.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kehilangan</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Registri.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">luaran sesuai rencana</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Cara.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">acak</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Giliran.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">alokasi tersembunyi</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Siapa.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">samaran</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Berapa.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kehilangan</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Registri.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">luaran sesuai rencana</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kehilangan</text></svg>", "tab": "Ingat", "nada": "warn", "butir": ["Kehilangan besar atau timpang dapat menghapus keuntungan pengacakan."]}]}
```

## Ukuran efek absolut dan relatif

```visual
{"id": "ar", "jenis": "banding", "judul": "Contoh 20 dan 10 persen", "baris": ["Nilai"], "panel": [{"judul": "Risiko kontrol", "nilai": ["20 persen"], "nada": "warn"}, {"judul": "Risiko intervensi", "nilai": ["10 persen"], "nada": "good"}, {"judul": "ARR", "nilai": ["10 poin"], "nada": "good"}, {"judul": "RR", "nilai": ["0,5"], "nada": "info"}]}
```

```visual
{"id": "ar_p", "jenis": "pasangan", "judul": "Rumus", "pasangan": [{"a": "ARR", "b": "kontrol - intervensi"}, {"a": "RR", "b": "intervensi / kontrol"}, {"a": "RRR", "b": "1 - RR"}, {"a": "NNT", "b": "1 / ARR"}]}
```

Selisih dan **perbandingan** bercerita berbeda.

Penurunan risiko absolut atau ARR adalah risiko kelompok kontrol dikurangi risiko kelompok intervensi. Risiko relatif adalah risiko intervensi dibagi risiko kontrol. Penurunan risiko relatif atau RRR adalah satu dikurangi risiko relatif.

Pada risiko 20 persen turun menjadi 10 persen, ARR 10 poin, RR 0,5, dan RRR 50 persen. Angka relatif tampak lebih besar dan lebih sering dipakai dalam promosi, sedangkan angka absolut menunjukkan berapa orang yang benar-benar diuntungkan.

Risiko dasar setiap pasien berbeda. Anak dengan banyak lesi aktif, mulut kering, dan jajan manis sering berisiko jauh lebih tinggi daripada orang dewasa tanpa karies bertahun-tahun. Bila RRR dianggap serupa, manfaat absolutnya jauh lebih besar pada kelompok pertama.

Karena itu satu angka NNT dari penelitian tidak dapat ditempelkan begitu saja pada setiap pasien; ia disesuaikan dengan perkiraan risiko orang yang dihadapi.

Interval kepercayaan berlaku untuk setiap ukuran, termasuk ARR dan NNT. Bila interval ARR memuat nol, interval NNT menjadi aneh dan mencakup kemungkinan tidak ada manfaat atau bahkan kerugian, sehingga lebih jelas melaporkan ARR beserta intervalnya.

Odds ratio sering muncul pada tinjauan. Untuk kejadian yang sering, angkanya tampak lebih ekstrem daripada risiko relatif dan tidak boleh dibaca sebagai penurunan risiko secara langsung.

Latihan cepat: risiko 8 persen turun menjadi 6 persen memberi ARR 2 poin, RRR 25 persen, dan NNT 50. Bila hanya angka 25 persen yang disampaikan, pasien mudah mengira seperempat orang akan terbantu, padahal satu dari lima puluh.

## NNT dan penerapan

```visual
{"id": "nn", "jenis": "banding", "judul": "NNT pada dua risiko", "baris": ["NNT"], "panel": [{"judul": "20 ke 10 persen", "nilai": ["10"], "nada": "good"}, {"judul": "2 ke 1 persen", "nilai": ["100"], "nada": "warn"}, {"judul": "0,2 ke 0,1", "nilai": ["1000"], "nada": "bad"}, {"judul": "RRR semua", "nilai": ["50 persen"], "nada": "info"}]}
```

```visual
{"id": "nn_a", "jenis": "alur", "judul": "Menerapkan", "langkah": [{"t": "Risiko pasien", "d": "perkirakan", "nada": "info"}, {"t": "Kali RRR", "d": "manfaatnya", "nada": "info"}, {"t": "Banding rugi", "d": "biaya, efek", "nada": "warn"}, {"t": "Nilai pasien", "d": "pilih", "nada": "good"}]}
```

Berapa orang dirawat untuk **satu** manfaat.

Jumlah yang perlu dirawat atau NNT adalah satu dibagi ARR. ARR 10 poin memberi NNT 10; ARR satu poin memberi NNT 100. Makin kecil NNT, makin sering manfaat dirasakan. NNT selalu disertai lama pengamatan dan pembandingnya.

Hal serupa berlaku untuk kerugian: jumlah yang perlu dirawat agar satu orang mengalami efek buruk. Keputusan menimbang keduanya beserta biaya dan pilihan pasien.

Menerapkan bukti juga berarti memeriksa apakah tindakan dapat dikerjakan di tempat kita, apakah bahannya tersedia dan terjangkau, dan apakah pasien mampu menjalankan bagian yang bergantung padanya, misalnya memakai obat kumur setiap hari.

Pasien berhak tahu bila manfaatnya kecil atau belum pasti. Keputusan yang diambil dengan pengetahuan itu lebih kokoh daripada keputusan yang lahir dari janji.

```visual
{"id": "nk", "jenis": "pasangan", "judul": "Manfaat dan rugi", "pasangan": [{"a": "NNT", "b": "satu manfaat"}, {"a": "NNH", "b": "satu kerugian"}, {"a": "Lama", "b": "wajib disebut"}, {"a": "Pembanding", "b": "juga disebut"}]}
```

Perkiraan risiko pasien dapat diambil dari penilaian risiko karies: riwayat lesi baru, plak, pola makan, paparan fluorida, dan aliran saliva. Penilaian itu kasar, tetapi jauh lebih baik daripada menganggap semua pasien sama.

Kerugian sering dilaporkan kurang rinci dibanding manfaat. Bila studi tidak mencatatnya, itu tidak sama dengan tidak ada kerugian, dan perlu disebut sebagai hal yang belum diketahui.

## Telaah sistematis

```visual
{"id": "ts", "jenis": "skema", "judul": "Telaah sistematis", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Daftar.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">protokol</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Banyak basis.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">cari luas</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Dua orang.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">seleksi ganda</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Tiap studi.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">nilai risiko bias</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Gabung atau narasi.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">sintesis</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Daftar.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">protokol</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Banyak basis.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">cari luas</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Dua orang.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">seleksi ganda</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Tiap studi.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">nilai risiko bias</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Gabung atau narasi.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">sintesis</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">protokol</text></svg>", "tab": "Ingat", "nada": "good", "butir": ["Protokol dibuat dan didaftarkan sebelum melihat hasil."]}]}
```

```visual
{"id": "ts_b", "jenis": "banding", "judul": "Dua jenis tinjauan", "baris": ["Ciri"], "panel": [{"judul": "Naratif", "nilai": ["pilihan penulis"], "nada": "warn"}, {"judul": "Sistematis", "nilai": ["protokol jelas"], "nada": "good"}, {"judul": "Scoping", "nilai": ["memetakan"], "nada": "info"}, {"judul": "Meta-analisis", "nilai": ["gabung angka"], "nada": "info"}]}
```

Mencari semua, menilai **adil**.

Telaah sistematis menjawab satu pertanyaan dengan protokol: cara mencari, kriteria memilih, cara menilai risiko bias, dan rencana sintesis. Seleksi dan ekstraksi data sebaiknya dilakukan dua orang secara terpisah. Protokol dapat didaftarkan, misalnya di PROSPERO, dan pelaporannya mengikuti PRISMA 2020.

Berbeda dari tinjauan naratif yang artikelnya dipilih menurut penulis, telaah sistematis dapat diulang dan diperiksa. Ia tidak selalu memakai meta-analisis.

Pencarian yang baik memakai beberapa basis data, menelusuri daftar pustaka, dan mencari penelitian yang belum terbit, misalnya di registri uji. Membatasi pada satu bahasa atau hanya artikel gratis dapat menggeser hasil.

Bagan alur memperlihatkan jumlah artikel yang ditemukan, disingkirkan beserta alasannya, dan akhirnya dimasukkan.

Dua penelaah yang bekerja terpisah mengurangi salah pilih dan salah salin. Perbedaan diselesaikan dengan diskusi atau penilai ketiga, dan alasan pengeluaran artikel pada tahap teks lengkap dicatat satu per satu.

Risiko bias dinilai untuk tiap studi, idealnya per luaran. Hasil penilaian itu tidak berhenti sebagai tabel warna, melainkan dipakai saat menafsirkan gabungan dan menentukan kepastian.

Pertanyaan tinjauan disusun dengan PICO seperti penelitian lain, dan kriteria inklusi mengikuti susunan itu. Menetapkannya di muka mencegah studi dipilih karena hasilnya menyenangkan.

Data yang kurang di artikel dapat diminta kepada penulis aslinya. Bila tidak diperoleh, hal itu disebut.

Telaah yang mutunya buruk juga ada: pencarian sempit, tanpa penilaian risiko bias, atau menggabungkan hal yang terlalu berbeda. Alat seperti AMSTAR 2 membantu menilainya, sehingga label sistematis tidak diterima begitu saja.

Periksa pula tahun pencarian terakhirnya. Tinjauan yang baik pun bisa sudah usang bila uji besar terbit sesudahnya.

## Meta-analisis dan forest plot

```visual
{"id": "ma", "jenis": "banding", "judul": "Membaca forest plot", "baris": ["Arti"], "panel": [{"judul": "Kotak", "nilai": ["efek studi"], "nada": "info"}, {"judul": "Garis", "nilai": ["interval"], "nada": "info"}, {"judul": "Ukuran kotak", "nilai": ["bobot"], "nada": "warn"}, {"judul": "Berlian", "nilai": ["gabungan"], "nada": "good"}]}
```

```visual
{"id": "ma_m", "jenis": "banding", "judul": "Dua model", "baris": ["Anggapan"], "panel": [{"judul": "Efek tetap", "nilai": ["satu efek benar"], "nada": "info"}, {"judul": "Efek acak", "nilai": ["efek beragam"], "nada": "warn"}, {"judul": "Bobot kecil", "nilai": ["naik pada acak"], "nada": "info"}, {"judul": "Interval", "nilai": ["lebih lebar acak"], "nada": "warn"}]}
```

Angka digabung dengan **bobot**.

Meta-analisis menggabungkan hasil beberapa studi secara statistik sehingga ketelitiannya meningkat. Pada forest plot setiap studi digambar sebagai kotak dan garis interval, ukuran kotak mencerminkan bobot, dan berlian menunjukkan hasil gabungan. Garis tegak menandai tidak ada efek.

Bila berlian tidak menyentuh garis tegak, gabungannya bermakna statistik. Model efek tetap menganggap satu efek yang sama pada semua studi, sedangkan model efek acak menganggap efeknya boleh berbeda dan biasanya memberi interval lebih lebar.

Contoh: lima studi memberi risiko relatif 0,6, 0,8, 0,9, 1,0, dan 0,7. Studi besar dengan interval sempit mendapat bobot terbesar. Bila berlian gabungan berada pada 0,85 dengan interval 0,75 sampai 0,97, ia tidak menyentuh satu, tetapi penurunannya sekitar 15 persen, bukan 40 persen seperti studi paling menonjol.

Untuk data numerik dipakai selisih rerata. Bila studi memakai skala berbeda, dipakai selisih rerata terstandar, dan garis tanpa efeknya berada pada nol.

```visual
{"id": "fp", "jenis": "alur", "judul": "Urutan baca forest plot", "langkah": [{"t": "Garis tegak", "d": "tanpa efek", "nada": "bad"}, {"t": "Tiap studi", "d": "kotak, garis", "nada": "info"}, {"t": "Berlian", "d": "gabungan", "nada": "good"}, {"t": "I kuadrat", "d": "sejalan?", "nada": "warn"}]}
```

Bobot dihitung terutama dari ketelitian: studi dengan lebih banyak kejadian dan interval lebih sempit berpengaruh lebih besar. Pada model efek acak, perbedaan bobot antara studi besar dan kecil menjadi lebih tipis, sehingga studi kecil yang bias bisa lebih memengaruhi hasil.

## Heterogenitas dan bias publikasi

```visual
{"id": "ht", "jenis": "zona", "judul": "I kuadrat pegangan", "zona": [{"t": "Rendah", "sub": "sekitar 25", "nada": "good", "butir": ["cukup seragam"]}, {"t": "Sedang", "sub": "sekitar 50", "nada": "warn", "butir": ["telusuri"]}, {"t": "Tinggi", "sub": "75 ke atas", "nada": "bad", "butir": ["gabungan diragukan"]}]}
```

```visual
{"id": "ht_p", "jenis": "alur", "judul": "Menelusuri beda", "langkah": [{"t": "Cek data", "d": "salah ketik", "nada": "info"}, {"t": "Beda desain", "d": "populasi", "nada": "warn"}, {"t": "Subkelompok", "d": "direncanakan", "nada": "info"}, {"t": "Pertimbangkan", "d": "tak digabung", "nada": "bad"}]}
```

```visual
{"id": "ht_f", "jenis": "banding", "judul": "Funnel plot", "baris": ["Arti"], "panel": [{"judul": "Simetris", "nilai": ["kurang tanda bias"], "nada": "good"}, {"judul": "Asimetris", "nilai": ["bias atau sebab lain"], "nada": "warn"}, {"judul": "Studi sedikit", "nilai": ["sulit dibaca"], "nada": "bad"}, {"judul": "Literatur abu", "nilai": ["dicari"], "nada": "info"}]}
```

Apakah studinya **sejalan**?

I kuadrat memperkirakan persentase keragaman yang berasal dari perbedaan antar studi, bukan dari kebetulan. Sekitar 25, 50, dan 75 persen sering dipakai sebagai pegangan rendah, sedang, dan tinggi, tetapi bukan batas mutlak. Keragaman tinggi perlu ditelusuri, dan kadang angka sebaiknya tidak digabung.

Funnel plot memetakan efek terhadap ketelitian tiap studi. Bentuk tidak simetris dapat menandakan bias publikasi, mutu studi kecil yang buruk, atau perbedaan nyata. Dengan studi sedikit, plot ini sulit dibaca.

Analisis subkelompok dan meta-regresi membantu mencari sebab keragaman, misalnya usia peserta atau kadar fluorida. Penjelasan yang ditemukan setelah melihat data diperlakukan sebagai dugaan.

Analisis kepekaan mengulang penggabungan tanpa studi berisiko bias tinggi. Bila kesimpulannya berubah, kesimpulan itu rapuh.

Sebab bias publikasi antara lain peneliti tidak menulis hasil yang nihil, jurnal lebih suka temuan menarik, dan sponsor menahan hasil yang merugikan. Pendaftaran uji sebelum dimulai membuat penelitian yang hilang dapat dilacak.

Menguji banyak subkelompok menaikkan peluang menemukan perbedaan karena kebetulan, sehingga hanya sedikit subkelompok yang direncanakan dan beralasan biologis yang layak dipercaya.

## Kepastian bukti

```visual
{"id": "gr", "jenis": "banding", "judul": "Kepastian GRADE", "baris": ["Makna"], "panel": [{"judul": "Tinggi", "nilai": ["yakin"], "nada": "good"}, {"judul": "Sedang", "nilai": ["cukup yakin"], "nada": "info"}, {"judul": "Rendah", "nilai": ["terbatas"], "nada": "warn"}, {"judul": "Sangat rendah", "nilai": ["sangat ragu"], "nada": "bad"}]}
```

```visual
{"id": "gr_t", "jenis": "banding", "judul": "Menurunkan dan menaikkan", "baris": ["Arah"], "panel": [{"judul": "Risiko bias", "nilai": ["turun"], "nada": "bad"}, {"judul": "Tidak konsisten", "nilai": ["turun"], "nada": "warn"}, {"judul": "Tidak presisi", "nilai": ["turun"], "nada": "warn"}, {"judul": "Tak langsung", "nilai": ["turun"], "nada": "warn"}]}
```

Arah efek dan **keyakinan** dibaca terpisah.

Pendekatan GRADE menilai kepastian bukti per luaran dalam empat tingkat: tinggi, sedang, rendah, dan sangat rendah. Bukti uji acak berangkat dari tinggi, lalu dapat diturunkan karena risiko bias, hasil tidak konsisten, ketidaklangsungan, ketidaktepatan, dan bias publikasi.

Bukti observasional berangkat dari rendah dan dapat dinaikkan, misalnya bila efeknya sangat besar atau ada hubungan dosis dan respons.

Kepastian rendah tidak berarti perlakuannya tidak berguna. Artinya perkiraan efek bisa berubah bila ada penelitian baru. Rekomendasi juga mempertimbangkan imbang manfaat dan rugi, biaya, serta nilai pasien, sehingga bukti sedang kadang sudah cukup untuk anjuran kuat.

Pedoman klinis yang baik menyebut kepastian bukti di balik setiap anjuran.

Ketidaklangsungan berarti peserta, perlakuan, pembanding, atau luaran studi berbeda dari pertanyaan kita. Ketidaktepatan berarti interval lebar karena peserta atau kejadian sedikit, sehingga bisa memuat manfaat maupun tanpa manfaat.

Alasan setiap penurunan ditulis, sehingga pembaca dapat setuju atau tidak.

## Penerapan klinis

```visual
{"id": "ks", "jenis": "banding", "judul": "Klaim Sinta", "baris": ["Koreksi"], "panel": [{"judul": "Turun 50 persen", "nilai": ["sebut absolut"], "nada": "bad"}, {"judul": "Meta pasti kuat", "nilai": ["nilai studi"], "nada": "bad"}, {"judul": "I kuadrat 85", "nilai": ["telusuri"], "nada": "warn"}, {"judul": "Tanpa rugi", "nilai": ["sebut efek"], "nada": "warn"}]}
```

```visual
{"id": "algo", "jenis": "pohon", "judul": "Pakai hasil gabungan?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Studi cukup mirip?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"tanya": "Kepastian cukup?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "c": {"hasil": "Jangan gabung", "alasan": "Rangkum naratif.", "nada": "warn"}, "d": {"hasil": "Pertimbangkan", "alasan": "Sesuaikan pasien.", "nada": "good"}, "e": {"hasil": "Hati-hati", "alasan": "Bukti lemah.", "nada": "warn"}}}
```

Sinta menulis ulang sarannya: pada pasien berisiko tinggi, pasta tersebut mungkin mencegah satu lubang untuk tiap sekitar sepuluh pemakai dalam dua tahun, dengan kepastian bukti rendah, dan pilihan diserahkan setelah membahas harga.

> [!warning] Relatif tanpa absolut menyesatkan
> Selalu minta risiko dasarnya.

> [!klinis] Gabungan dari studi lemah tetap lemah
> Lihat risiko bias tiap studi.

> [!tip] Cara ingat
> NNT sama dengan satu per ARR.

Di lembar pasien ia menggambar seratus orang kecil dan mewarnai berapa yang terbantu. Pasien yang melihatnya bertanya lebih tajam, dan beberapa memilih tetap pada pasta biasa sambil mengurangi jajan manis, perubahan yang menurut mereka lebih mungkin mereka pertahankan.

Dosennya menilai hasil itu baik. Tujuan telaah bukan membuat pasien membeli, melainkan membuat keputusan yang berdasar.

Beberapa bulan kemudian sebuah uji baru yang lebih besar terbit. Sinta memeriksa apakah hasilnya mengubah gambaran, menambahkannya ke catatan, dan memperbarui lembar pasien. Bukti bergerak, dan saran yang baik bergerak bersamanya.

Ia juga mencatat tanggal pencarian terakhir di bagian bawah lembar itu, agar siapa pun yang memakainya tahu seberapa baru isinya.

Kepada rekan sejawat ia menyarankan kebiasaan singkat setiap membaca artikel: tulis PICO-nya, tandai satu kelemahan terbesar, hitung angka absolutnya, dan putuskan apakah ada yang berubah untuk pasien besok. Lima menit cukup, dan dalam setahun kebiasaan itu mengubah cara mereka berbicara tentang bukti.

Ia juga belajar mengucapkan kalimat yang dulu terasa memalukan: kita belum tahu pasti. Pasien ternyata tidak kecewa mendengarnya, selama disertai penjelasan tentang apa yang sudah jelas dan apa yang sebaiknya dilakukan sementara ini.

Dosennya menambahkan satu pesan terakhir: kerendahan hati terhadap angka bukan berarti ragu untuk bertindak. Keputusan tetap harus diambil hari itu, dengan bukti terbaik yang ada.

Besok pagi Sinta memakai lembar itu pada pasien pertamanya, lalu mencatat pertanyaan yang belum bisa ia jawab untuk dicari kemudian.

## Sudut Dokter Gigi

Menjelaskan manfaat dengan jumlah orang lebih mudah dipahami daripada persentase relatif, dan membantu pasien memutuskan apakah biaya tambahannya sepadan.

Latihan pertama: hitung ARR, RRR, dan NNT dari satu tabel.

Latihan kedua: baca forest plot dan sebutkan kesimpulannya.

Latihan ketiga: jelaskan arti I kuadrat 80 persen.

Latihan keempat: sebutkan alasan menurunkan kepastian bukti.

## Pola kasus high-yield {highyield}

- ARR = kontrol - intervensi.
- NNT = 1 / ARR.
- Berlian menyentuh garis: tidak bermakna.
- I kuadrat tinggi: telusuri.
- Telaah sistematis tidak selalu meta-analisis.

## Flashcard {kartu}

- [langkah telaah kritis] Apa pertanyaan pertama telaah kritis? :: Apakah bisa dipercaya
- [langkah telaah kritis] Apa pertanyaan kedua telaah kritis? :: Seberapa besar efek
- [langkah telaah kritis] Apa pertanyaan ketiga telaah kritis? :: Cocok untuk pasien
- [langkah telaah kritis] Apa dibaca sebelum kesimpulan penulis? :: Bagian metode dahulu
- [langkah telaah kritis] Apa alat risiko bias uji? :: Alat RoB 2
- [ukuran efek absolut dan relatif] Apa rumus penurunan risiko absolut? :: Kontrol kurang intervensi
- [ukuran efek absolut dan relatif] Apa rumus risiko relatif itu? :: Intervensi bagi kontrol
- [ukuran efek absolut dan relatif] Apa rumus penurunan risiko relatif? :: Satu kurang RR
- [ukuran efek absolut dan relatif] Apa sering dipakai dalam promosi? :: Angka relatif besar
- [ukuran efek absolut dan relatif] Berapa ARR 20 ke 10? :: Sepuluh poin persen
- [NNT dan penerapan] Apa rumus nilai NNT itu? :: Satu bagi ARR
- [NNT dan penerapan] Berapa NNT ARR satu persen? :: Seratus orang dirawat
- [NNT dan penerapan] Apa arti NNT makin kecil? :: Manfaat lebih sering
- [NNT dan penerapan] Apa harus menyertai nilai NNT? :: Lama dan pembanding
- [NNT dan penerapan] Apa ditimbang selain manfaat terapi? :: Kerugian dan biaya
- [telaah sistematis] Apa dibuat sebelum telaah dimulai? :: Protokol yang jelas
- [telaah sistematis] Siapa melakukan seleksi artikel sebaiknya? :: Dua orang terpisah
- [telaah sistematis] Apa pedoman laporan telaah sistematis? :: PRISMA 2020 terbaru
- [telaah sistematis] Apa tempat daftar protokol telaah? :: Registri PROSPERO saja
- [telaah sistematis] Apakah setiap telaah memakai meta-analisis? :: Tidak selalu begitu
- [meta-analisis dan forest plot] Apa gambar berlian forest plot? :: Hasil gabungan studi
- [meta-analisis dan forest plot] Apa gambar kotak forest plot? :: Efek tiap studi
- [meta-analisis dan forest plot] Apa arti ukuran kotak besar? :: Bobot lebih besar
- [meta-analisis dan forest plot] Apa arti garis tegak plot? :: Tidak ada efek
- [meta-analisis dan forest plot] Apa model menganggap efek beragam? :: Model efek acak
- [heterogenitas dan bias publikasi] Apa diukur nilai I kuadrat? :: Keragaman antar studi
- [heterogenitas dan bias publikasi] Apa petunjuk bias publikasi grafik? :: Funnel plot asimetris
- [heterogenitas dan bias publikasi] Apa dilakukan bila keragaman tinggi? :: Telusuri penyebab dahulu
- [heterogenitas dan bias publikasi] Apa kendala funnel studi sedikit? :: Sulit untuk dibaca
- [heterogenitas dan bias publikasi] Apa sebab lain funnel miring? :: Mutu studi kecil
- [kepastian bukti] Apa nama pendekatan kepastian bukti? :: Pendekatan GRADE umum
- [kepastian bukti] Apa jumlah tingkat kepastian GRADE? :: Empat tingkat kepastian
- [kepastian bukti] Dari mana bukti acak berangkat? :: Tingkat yang tinggi
- [kepastian bukti] Dari mana bukti observasional berangkat? :: Tingkat yang rendah
- [kepastian bukti] Apa menaikkan bukti observasional kuat? :: Efek sangat besar
- [kepastian bukti] Apa menurunkan kepastian bukti acak? :: Risiko bias tinggi
- [telaah sistematis] Apa ciri tinjauan naratif biasa? :: Pilihan penulis sendiri
- [ukuran efek absolut dan relatif] Berapa RRR 20 ke 10? :: Lima puluh persen
- [meta-analisis dan forest plot] Apa tujuan utama meta-analisis itu? :: Menambah ketelitian efek
- [NNT dan penerapan] Apa nama jumlah untuk rugi? :: NNH jumlah dirugikan
