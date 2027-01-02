<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan arti CPOB dan hubungan dengan QA dan QC.
- Menjelaskan tanggung jawab dan syarat personel.
- Memahami syarat bangunan, peralatan, dan pencegahan kontaminasi silang.
- Mengisi dan mengoreksi dokumentasi dengan benar.
- Menjelaskan sanitasi, line clearance, dan rekonsiliasi.

## Kasus pembuka

Di ruang kempa, sisa tablet bets sebelumnya ditemukan di bawah hopper saat bets baru berjalan. Pada lembar penimbangan, angka yang salah ditutup cairan penghapus. Di gudang, drum amoksisilin diletakkan bersebelahan dengan drum parasetamol dan ditimbang di ruang yang sama. Apa saja yang salah, dan mengapa berbahaya?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Isi bab", "akar": {"t": "CPOB", "d": "mutu dibangun, bukan diuji", "anak": [{"t": "Sistem", "d": "aturan", "anak": [{"t": "QA"}, {"t": "QC"}]}, {"t": "Orang", "d": "kompeten", "anak": [{"t": "Latih"}, {"t": "Higiene"}]}, {"t": "Fasilitas", "d": "layak", "anak": [{"t": "Ruang"}, {"t": "Alat"}]}, {"t": "Bukti", "d": "catat", "anak": [{"t": "Catatan bets"}]}]}}
```

**Cara Pembuatan Obat yang Baik (CPOB)** adalah bagian dari pemastian mutu yang memastikan obat dibuat dan dikendalikan secara konsisten sampai memenuhi standar sesuai tujuan pemakaiannya. Gagasan dasarnya sederhana: mutu harus dibangun sejak awal proses, tidak cukup diuji pada akhir produksi.

Mengapa uji akhir tidak cukup? Sebuah bets berisi ratusan ribu tablet, sedangkan yang diuji hanya beberapa puluh. Bila satu bagian campuran kurang homogen, atau satu mesin mencemari sebagian produk, sampel kecil bisa luput. Uji juga hanya memeriksa sifat yang memang diuji; cemaran tak terduga tidak akan muncul dalam kolom hasil. Karena itu yang dijamin adalah prosesnya: bahan yang benar, alat yang layak, orang yang terlatih, ruang yang terkendali, dan catatan yang jujur.

CPOB berlaku sebagai aturan minimal, bukan puncak mutu. Perusahaan dapat melampauinya, tetapi tidak boleh di bawahnya. Penilaian kepatuhan dilakukan lewat inspeksi oleh otoritas dan audit internal, yang temuannya ditindaklanjuti dengan rencana perbaikan.

Kata "konsisten" adalah kunci. Obat yang baik bukan hanya baik pada satu bets, melainkan setiap bets, hari ini maupun tahun depan, di siang maupun giliran malam. Konsistensi lahir dari prosedur yang jelas, peralatan yang terbukti bekerja, bahan yang terkendali, dan orang yang melakukan hal yang sama dengan cara yang sama. Bila sesuatu berubah, perubahan itu direncanakan dan dibuktikan, bukan terjadi diam-diam.

CPOB juga melindungi pekerja dan lingkungan secara tidak langsung, walau tujuan utamanya pasien. Ruang yang bersih, alur yang teratur, dan pengendalian debu mengurangi paparan bahan berbahaya pada petugas.

Cara membaca bab ini: pikirkan tiga pertanyaan pada setiap situasi. Apa yang bisa salah di sini, apa yang mencegahnya, dan bukti apa yang menunjukkan pencegahan itu benar dijalankan. Campur baur dicegah dengan line clearance dan label, buktinya daftar periksa berparaf. Kontaminasi dicegah dengan tata ruang dan sanitasi, buktinya catatan pembersihan dan pemantauan. Salah timbang dicegah dengan alat terkalibrasi dan pemeriksa kedua, buktinya lembar penimbangan.

## Sistem mutu

Sistem mutu mencakup seluruh pengaturan yang menjamin obat bermutu, mulai dari desain produk, pemilihan pemasok, pembuatan, pengujian, penyimpanan, sampai distribusi. **Pemastian mutu** (QA) mengurus sistem secara menyeluruh, sedangkan **pengawasan mutu** (QC) menguji bahan dan produk serta memutuskan memenuhi spesifikasi atau tidak.

```visual
{"id": "mutu", "jenis": "banding", "judul": "Tiga lapisan mutu", "baris": ["Peran"], "panel": [{"judul": "CPOB", "nilai": ["cara membuat yang konsisten"], "nada": "good"}, {"judul": "QC", "nilai": ["uji dan keputusan sampel"], "nada": "info"}, {"judul": "QA", "nilai": ["sistem yang menjamin"], "nada": "warn"}]}
```

Sistem mutu yang baik tidak statis. Penyimpangan, keluhan, dan hasil uji dikumpulkan, ditinjau berkala, lalu dipakai untuk memperbaiki. Perubahan pada bahan, alat, atau metode harus dinilai dan disetujui sebelum diterapkan.

```visual
{"id": "siklus", "jenis": "alur", "judul": "Siklus perbaikan", "langkah": [{"t": "Rencana", "d": "tujuan", "nada": "info"}, {"t": "Kerjakan", "d": "sesuai SOP", "nada": "info"}, {"t": "Periksa", "d": "tren", "nada": "warn"}, {"t": "Tindak", "d": "perbaikan", "nada": "good"}]}
```

Sumber daya terbatas sehingga perhatian dibagi menurut **risiko**: seberapa parah akibatnya, seberapa sering dapat terjadi, dan seberapa mudah terdeteksi.

```visual
{"id": "risiko", "jenis": "kalkulator", "judul": "Nilai risiko sederhana", "input": [{"k": "s", "l": "Keparahan", "v": 4, "u": "1-5"}, {"k": "k", "l": "Kemungkinan", "v": 3, "u": "1-5"}, {"k": "d", "l": "Sulit dideteksi", "v": 2, "u": "1-5"}], "langkah": [], "hasil": {"l": "Skor", "f": "s*k*d", "u": "", "catatan": "Makin tinggi makin diprioritaskan."}, "contoh": [{"nama": "deteksi 5", "nilai": {"d": 5}}]}
```

Inti sistem mutu adalah kemampuan belajar dari kejadian. Setiap penyimpangan, yaitu kejadian yang tidak sesuai prosedur atau spesifikasi, dilaporkan, dinilai dampaknya terhadap produk, dicari akar sebabnya, lalu ditetapkan tindakan perbaikan dan pencegahan. Keberhasilan tindakan diperiksa kemudian. Menyembunyikan penyimpangan lebih berbahaya daripada penyimpangan itu sendiri, karena menghilangkan kesempatan melindungi pasien.

Pemilihan pemasok bahan juga bagian dari sistem mutu. Pemasok dinilai, diaudit bila perlu, dan bahan diterima dengan pemeriksaan identitas. Sertifikat analisis dari pemasok membantu, tetapi tidak menghapus kewajiban pabrik untuk memastikan identitas bahan yang datang.

Tinjauan mutu produk berkala mengumpulkan hasil uji bets, penyimpangan, keluhan, pengembalian, perubahan, dan hasil stabilitas selama setahun untuk setiap produk. Tren yang halus, misalnya kadar yang pelan turun atau kekerasan yang makin beragam, terlihat dari gambaran panjang dan tidak dari satu bets. Hasilnya dipakai memutuskan apakah proses atau spesifikasi perlu ditinjau.

Audit internal dilakukan terjadwal oleh orang yang tidak memeriksa pekerjaannya sendiri. Temuan digolongkan menurut beratnya, diberi penanggung jawab dan tenggat, lalu diverifikasi penyelesaiannya. Audit bukan untuk mencari kambing hitam, melainkan menemukan celah sebelum celah itu mencapai pasien.

Penilaian risiko tidak harus rumit. Sering cukup duduk bersama orang produksi, mutu, dan teknik, memetakan langkah proses, lalu menanyakan di mana kegagalan paling mungkin dan paling berbahaya. Angka skor membantu mengurutkan, tetapi bukan pengganti pertimbangan. Risiko dengan keparahan tinggi layak diperhatikan walau jarang terjadi.

## Personalia

Mutu dijalankan oleh orang. Jumlah personel harus cukup, kualifikasinya sesuai, dan tanggung jawabnya tertulis. Kepala produksi dan kepala pengawasan mutu tidak boleh dirangkap satu orang, supaya keputusan mutu tidak tunduk pada tekanan target produksi.

```visual
{"id": "peran", "jenis": "banding", "judul": "Peran penting", "baris": ["Tanggung jawab"], "panel": [{"judul": "Kepala produksi", "nilai": ["menjalankan sesuai prosedur"], "nada": "info"}, {"judul": "Kepala QC", "nilai": ["lulus atau tolak bahan"], "nada": "good"}, {"judul": "Kepala QA", "nilai": ["rilis bets dan sistem"], "nada": "warn"}]}
```

Pelatihan dimulai dengan induksi CPOB, dilanjutkan pelatihan spesifik tugas, lalu dinilai apakah benar-benar dipahami, bukan hanya dihadiri. Personel di area steril atau berbahaya mendapat pelatihan tambahan.

```visual
{"id": "latih", "jenis": "tahap", "judul": "Pelatihan personel", "tahap": [{"label": "1", "judul": "Induksi", "nada": "info", "butir": ["dasar CPOB"]}, {"label": "2", "judul": "Kerja spesifik", "nada": "info", "butir": ["SOP area"]}, {"label": "3", "judul": "Nilai efektivitas", "nada": "warn", "butir": ["amati"]}, {"label": "4", "judul": "Ulang", "nada": "good", "butir": ["berkala"]}]}
```

Higiene perorangan mencakup pakaian kerja yang sesuai area, larangan makan dan berhias di area produksi, serta pelaporan bila sakit menular atau memiliki luka terbuka.

Organisasi yang sehat memberi kewenangan nyata kepada pemegang keputusan mutu. Kepala pemastian mutu dapat menahan bets walau jadwal pengiriman mendesak. Tanpa kewenangan itu, nama jabatan tidak berarti apa-apa.

Jumlah petugas yang terlalu sedikit memaksa orang merangkap dan bergegas, dua keadaan yang memicu kesalahan. Karena itu perencanaan tenaga, jadwal giliran, dan waktu istirahat juga urusan mutu. Petugas perlu merasa aman melaporkan kesalahan sendiri tanpa dihukum semata-mata karena melapor.

Status bahan dan produk harus dapat dikenali sekilas. Bahan yang baru datang berstatus karantina sampai lulus uji. Yang lulus diberi tanda boleh pakai, yang ditolak dipisahkan secara fisik agar tidak mungkin terambil. Sistem komputer dapat menggantikan label warna, asalkan sama andalnya mencegah pemakaian bahan yang belum lulus.

```visual
{"id": "status", "jenis": "skema", "judul": "Status bahan", "panel": [{"judul": "Karantina", "svg": "<svg viewBox=\"0 0 360 120\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Belum boleh dipakai.\"><rect x=\"120\" y=\"10\" width=\"120\" height=\"80\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"112.0\" font-size=\"13\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">menunggu uji</text></svg>", "tab": "Karantina", "nada": "warn", "butir": ["Tahan"]}, {"judul": "Lulus", "svg": "<svg viewBox=\"0 0 360 120\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Boleh dipakai.\"><rect x=\"120\" y=\"10\" width=\"120\" height=\"80\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"112.0\" font-size=\"13\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">boleh dipakai</text></svg>", "tab": "Lulus", "nada": "good", "butir": ["Pakai"]}, {"judul": "Ditolak", "svg": "<svg viewBox=\"0 0 360 120\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Dipisahkan.\"><rect x=\"120\" y=\"10\" width=\"120\" height=\"80\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"112.0\" font-size=\"13\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">dipisahkan</text></svg>", "tab": "Tolak", "nada": "bad", "butir": ["Jangan"]}]}
```

Orang juga punya peran dalam mencegah cemaran. Rambut, kulit, napas, dan pakaian membawa partikel dan mikroba. Karena itu aturan berpakaian berbeda menurut kelas area, dan orang yang tidak berkepentingan dibatasi masuk.

Kompetensi dipelihara, bukan sekali dibuktikan. Perubahan prosedur disertai pelatihan sebelum berlaku. Pekerja yang kembali setelah lama tidak bertugas dinilai lagi. Catatan pelatihan menunjukkan siapa berwenang mengerjakan apa, sehingga tugas kritis tidak diberikan kepada orang yang belum memenuhi syarat.

## Bangunan dan peralatan

Bangunan dirancang agar mencegah campur baur, kontaminasi, dan kesalahan. Permukaan halus dan mudah dibersihkan, tata letak mengikuti alur bahan dan orang, pencahayaan dan suhu memadai, serta ada perlindungan dari hama. Sistem udara mengendalikan debu dan arah aliran dengan beda tekanan.

```visual
{"id": "ruang", "jenis": "skema", "judul": "Aliran udara dan tekanan", "panel": [{"judul": "Debu", "svg": "<svg viewBox=\"0 0 360 178\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Tekanan udara diatur.\"><rect x=\"20\" y=\"20\" width=\"100\" height=\"120\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"70.0\" y=\"84.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">penimbangan</text></g><g data-tip=\"Jalur orang dan bahan.\"><rect x=\"130\" y=\"20\" width=\"100\" height=\"120\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"84.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">koridor</text></g><g data-tip=\"Ruang proses.\"><rect x=\"240\" y=\"20\" width=\"100\" height=\"120\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"290.0\" y=\"84.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pengolahan</text></g><text x=\"180\" y=\"165.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">koridor bertekanan lebih tinggi dari ruang debu</text></svg>", "tab": "Tekanan", "nada": "info", "butir": ["Debu tertahan"]}, {"judul": "Beta laktam", "svg": "<svg viewBox=\"0 0 360 178\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Tekanan udara diatur.\"><rect x=\"20\" y=\"20\" width=\"100\" height=\"120\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"70.0\" y=\"84.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">penimbangan</text></g><g data-tip=\"Jalur orang dan bahan.\"><rect x=\"130\" y=\"20\" width=\"100\" height=\"120\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"84.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">koridor</text></g><g data-tip=\"Ruang proses.\"><rect x=\"240\" y=\"20\" width=\"100\" height=\"120\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"290.0\" y=\"84.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pengolahan</text></g><text x=\"180\" y=\"165.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">udara ruang beta laktam tidak kembali ke area lain</text></svg>", "tab": "Beta laktam", "nada": "bad", "butir": ["Terpisah"]}]}
```

```visual
{"id": "alur_gerak", "jenis": "alur", "judul": "Alur satu arah", "langkah": [{"t": "Terima", "d": "karantina", "nada": "warn"}, {"t": "Sampling", "d": "uji", "nada": "info"}, {"t": "Timbang", "d": "bahan lulus", "nada": "info"}, {"t": "Olah", "d": "proses", "nada": "info"}, {"t": "Kemas", "d": "akhir", "nada": "good"}]}
```

**Beta laktam** memicu reaksi alergi berat pada orang tertentu walau dalam jumlah sangat kecil. Karena itu produksinya dipisahkan dalam fasilitas khusus, termasuk udara, peralatan, dan pakaian, sehingga tidak mengontaminasi produk lain.

```visual
{"id": "silang", "jenis": "pohon", "judul": "Algoritma: risiko kontaminasi silang", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Bahan sangat sensitizer atau beta laktam?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Fasilitas terpisah khusus", "alasan": "Termasuk udara dan alat.", "nada": "bad"}, "c": {"tanya": "Peralatan dipakai bergantian?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Pembersihan tervalidasi", "alasan": "Dengan batas sisa.", "nada": "warn"}, "e": {"hasil": "Kendalikan alur dan label", "alasan": "Line clearance.", "nada": "good"}}}
```

Bila peralatan dipakai bergantian, pembersihannya divalidasi dan sisa bahan yang boleh tertinggal dibatasi.

```visual
{"id": "sisa", "jenis": "kalkulator", "judul": "Batas sisa bahan", "input": [{"k": "d", "l": "Dosis terkecil produk lama", "v": 100, "u": "mg"}, {"k": "b", "l": "Bets produk baru", "v": 200000000, "u": "mg"}, {"k": "t", "l": "Dosis harian produk baru", "v": 1000, "u": "mg"}], "langkah": [], "hasil": {"l": "MACO", "f": "(d/1000)*b/t", "u": "mg", "catatan": "Contoh kriteria 1/1000 dosis terkecil."}, "contoh": [{"nama": "dosis 10", "nilai": {"d": 10}}]}
```

Peralatan dikualifikasi, dirawat, dan alat ukur dikalibrasi. Status tiap alat, apakah bersih, sedang dipakai, atau rusak, ditandai jelas.

```visual
{"id": "alat", "jenis": "banding", "judul": "Peralatan", "baris": ["Catatan"], "panel": [{"judul": "Kualifikasi", "nilai": ["terbukti berfungsi"], "nada": "good"}, {"judul": "Kalibrasi", "nilai": ["akurasi alat ukur"], "nada": "info"}, {"judul": "Perawatan", "nilai": ["cegah rusak"], "nada": "warn"}]}
```

```visual
{"id": "kalib", "jenis": "kalkulator", "judul": "Kesalahan timbangan", "input": [{"k": "b", "l": "Bacaan", "v": 100.04, "u": "g"}, {"k": "s", "l": "Standar", "v": 100, "u": "g"}], "langkah": [], "hasil": {"l": "Galat", "f": "abs(b-s)/s*100", "u": "%", "catatan": "Bandingkan dengan batas internal."}, "contoh": [{"nama": "100,2", "nilai": {"b": 100.2}}]}
```

Kalibrasi berbeda dengan verifikasi harian. Kalibrasi membandingkan alat dengan standar tertelusur pada jangka tertentu dan menghasilkan sertifikat, sedangkan verifikasi harian memastikan alat masih dalam batas sebelum dipakai, misalnya dengan anak timbangan acuan. Bila verifikasi gagal, alat diberi tanda tidak boleh dipakai dan hasil sejak verifikasi terakhir yang lulus ditinjau.

Perawatan terjadwal mencegah kerusakan yang dapat mencemari produk, seperti serpihan logam atau minyak pelumas. Pelumas yang mungkin bersentuhan dengan produk dipilih dari mutu yang sesuai. Setiap perbaikan dicatat dan sesudahnya alat dinilai lagi sebelum dipakai.

Ruang penimbangan layak mendapat perhatian khusus. Serbuk yang beterbangan dapat mendarat di wadah lain, sehingga ruang ini dipisahkan, diberi penghisap debu setempat, dan dibersihkan di antara bahan yang berbeda. Bahan sitotoksik, hormon, dan bahan berpotensi tinggi lain mungkin membutuhkan penahan khusus seperti isolator.

Air juga bagian dari fasilitas. Air murni atau air untuk injeksi diproduksi dan disalurkan oleh sistem yang dirancang agar tidak menjadi tempat mikroba berkembang, dipantau rutin, dan hasilnya ditinjau tren. Udara bertekanan atau gas yang menyentuh produk juga disaring.

Desain ruang sebaiknya membuat cara yang benar menjadi cara yang paling mudah. Jalur yang memaksa petugas menyeberang antara bahan bersih dan kotor mengundang jalan pintas. Ruang penyimpanan yang cukup mencegah bahan diletakkan di lantai atau di area proses. Pencahayaan yang baik mengurangi salah baca label. Titik-titik kecil ini sama pentingnya dengan mesin yang canggih.

## Dokumentasi

Dokumentasi yang baik memperjelas apa yang harus dilakukan dan membuktikan apa yang sudah dilakukan. **Spesifikasi** menetapkan syarat, **prosedur** menjelaskan cara, dan **catatan** merekam pelaksanaan.

```visual
{"id": "dok", "jenis": "banding", "judul": "Jenis dokumen", "baris": ["Isi"], "panel": [{"judul": "Spesifikasi", "nilai": ["syarat mutu"], "nada": "info"}, {"judul": "Prosedur", "nilai": ["cara mengerjakan"], "nada": "good"}, {"judul": "Catatan", "nilai": ["bukti dikerjakan"], "nada": "warn"}]}
```

Catatan diisi langsung saat pekerjaan dilakukan, terbaca, dan tidak boleh dikosongkan atau diisi lebih dulu. Kesalahan dicoret satu garis sehingga tulisan lama tetap terbaca, ditulis yang benar, diparaf, dan diberi tanggal serta alasan bila perlu.

```visual
{"id": "koreksi", "jenis": "pohon", "judul": "Algoritma: salah tulis di catatan", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Bisa diperbaiki?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Coret satu garis, tulis benar, paraf, tanggal", "alasan": "Tulisan lama tetap terbaca.", "nada": "good"}, "c": {"hasil": "Buat penyimpangan", "alasan": "Jangan dihapus atau diganti lembar.", "nada": "bad"}}}
```

```visual
{"id": "alcoa", "jenis": "banding", "judul": "Data baik (ALCOA)", "baris": ["Arti"], "panel": [{"judul": "Attributable", "nilai": ["siapa"], "nada": "info"}, {"judul": "Legible", "nilai": ["terbaca"], "nada": "info"}, {"judul": "Contemporaneous", "nilai": ["saat itu juga"], "nada": "warn"}, {"judul": "Accurate", "nilai": ["benar"], "nada": "good"}]}
```

Catatan bets menelusuri satu bets dari bahan awal sampai pengemasan. Lembar penimbangan memuat bahan, nomor lot, jumlah, penimbang, pemeriksa, dan waktu. Catatan disimpan selama jangka yang ditetapkan.

Dokumen dibuat, ditinjau, disetujui, dan diberi nomor versi. Versi lama ditarik dari area kerja agar tidak dipakai. Formulir kosong hanya diambil dari sumber yang dikendalikan. Sistem elektronik tunduk pada aturan yang sama: pengguna punya akun sendiri, perubahan data tercatat dalam jejak audit, dan data dicadangkan.

Keterlacakan berarti dari nomor bets produk jadi dapat diketahui lot bahan, alat, petugas, dan hasil uji yang terlibat, dan sebaliknya dari satu lot bahan dapat diketahui semua produk yang memakainya. Saat ada keluhan atau penarikan, kemampuan ini menentukan kecepatan bertindak.

Catatan yang baik menjawab pertanyaan siapa, apa, kapan, berapa, dan dengan alat mana. Bila seseorang tidak hadir saat pekerjaan dilakukan, ia tidak boleh mengisi atau memaraf untuknya. Data tidak boleh dicatat di kertas lepas lalu disalin belakangan, karena salinan bisa salah dan aslinya hilang. Bila hasil uji tampak aneh, hasil itu tidak dibuang; diselidiki menurut prosedur hasil di luar spesifikasi.

Tanda tangan berarti tanggung jawab. Pemeriksa memastikan sendiri apa yang diperiksa, bukan sekadar menambahkan paraf di bawah paraf operator. Pemeriksaan semu seperti itu memberi rasa aman palsu.

Periode simpan dokumen ditetapkan secara tertulis, dan arsip disimpan aman dari kehilangan, air, serta perubahan tanpa jejak. Saat inspeksi, dokumen yang tidak dapat ditemukan dianggap sama dengan tidak ada bukti pekerjaan itu pernah dilakukan.

## Sanitasi dan produksi

Sanitasi mencakup personel, ruang, alat, dan bahan. Ada jadwal, cara, bahan pembersih, dan petugas yang jelas, serta pengendalian hama dengan bahan yang tidak mencemari produk.

```visual
{"id": "sanitasi", "jenis": "banding", "judul": "Sanitasi", "baris": ["Fokus"], "panel": [{"judul": "Personel", "nilai": ["pakaian, cuci tangan"], "nada": "info"}, {"judul": "Ruang", "nilai": ["jadwal pembersihan"], "nada": "good"}, {"judul": "Alat", "nilai": ["bersih sebelum pakai"], "nada": "warn"}]}
```

Sebelum mengerjakan bets baru dilakukan **line clearance**: memastikan tidak ada bahan, label, atau dokumen dari bets sebelumnya.

```visual
{"id": "clear", "jenis": "tahap", "judul": "Line clearance", "tahap": [{"label": "1", "judul": "Singkirkan sisa", "nada": "warn", "butir": ["bets lama"]}, {"label": "2", "judul": "Bersihkan", "nada": "info", "butir": ["alat"]}, {"label": "3", "judul": "Periksa", "nada": "warn", "butir": ["orang kedua"]}, {"label": "4", "judul": "Label", "nada": "good", "butir": ["produk baru"]}]}
```

Setiap tahap diperiksa rendemennya dan jumlah label serta kemasan direkonsiliasi. Selisih di luar batas harus dijelaskan sebelum bets dilanjutkan.

```visual
{"id": "rendemen", "jenis": "kalkulator", "judul": "Rendemen dan rekonsiliasi", "input": [{"k": "h", "l": "Hasil", "v": 98500, "u": "tablet"}, {"k": "t", "l": "Teoretis", "v": 100000, "u": "tablet"}], "langkah": [], "hasil": {"l": "Rendemen", "f": "h/t*100", "u": "%", "catatan": "Di luar batas perlu penjelasan."}, "contoh": [{"nama": "hasil 95000", "nilai": {"h": 95000}}]}
```

```visual
{"id": "pasangan", "jenis": "pasangan", "judul": "Pasangkan", "pasangan": [{"a": "Spesifikasi", "b": "syarat mutu"}, {"a": "Line clearance", "b": "cegah campur baur"}, {"a": "Kalibrasi", "b": "alat ukur tepat"}, {"a": "Beta laktam", "b": "fasilitas terpisah"}, {"a": "Catatan bets", "b": "riwayat pembuatan"}]}
```

> [!klinis] Kembali ke kasus
> Sisa tablet menunjukkan line clearance gagal. Cairan penghapus menghilangkan data asli dan melanggar aturan koreksi. Amoksisilin di ruang yang sama dengan parasetamol berisiko mencemari produk lain dengan beta laktam.

> [!warning] Koreksi
> Tidak boleh dihapus, ditimpa, atau diganti lembar baru.

> [!tip] Mutu
> Dibangun di proses, dibuktikan oleh catatan.

Pencegahan campur baur juga dilakukan pada kemasan dan label. Label dihitung saat diterima, dipakai, rusak, dan dikembalikan; selisih diselidiki karena label yang tertukar dapat membuat pasien menerima obat yang salah. Jalur pengemasan diberi identitas produk yang jelas, dan bets berbeda tidak dikerjakan berdampingan tanpa pemisahan.

Pengawasan selama proses, misalnya bobot tablet, kekerasan, dan kadar air granul, dilakukan pada interval yang ditentukan dan dicatat. Penyimpangan yang cepat diketahui dapat diperbaiki sebelum memengaruhi seluruh bets.

Kontaminasi silang tidak selalu terlihat. Debu halus berpindah lewat udara, sepatu, dan alat bersama. Penjadwalan produksi ikut mengurangi risiko, misalnya mengerjakan produk berwarna terang sebelum gelap, atau kadar rendah sebelum tinggi, dengan pembersihan penuh di antaranya. Urutan itu tetap tidak menggantikan validasi pembersihan.

Bahan yang sisa dari satu bets tidak boleh dicampur begitu saja ke bets lain. Pengolahan ulang hanya dilakukan bila diizinkan, dinilai risikonya, didokumentasikan, dan hasilnya diuji. Mencampurkan produk rusak supaya lolos adalah pelanggaran serius.

Pada akhir produksi, hasil teoretis dibandingkan dengan hasil nyata ditambah sampel dan buangan yang tercatat. Keseimbangan ini membantu menemukan produk hilang, tercampur, atau salah hitung sebelum bets dilepas.

## Sudut Dokter

Dokter jarang melihat pabrik, tetapi menerima akibat mutu: efek yang tidak terduga, tablet yang berbeda rupa, atau reaksi alergi yang tidak cocok dengan obatnya. Melaporkan kejadian dengan nama produk dan nomor bets membantu industri dan badan pengawas menelusuri, termasuk kemungkinan cemaran silang.

Bila pasien mengeluhkan tablet yang berubah warna atau rupa, tanyakan cara simpan dan lihat kemasannya, catat nomor bets, lalu laporkan. Jangan menyimpulkan sendiri bahwa obatnya aman hanya karena belum lewat kedaluwarsa.

Konsumen akhir jarang tahu apa yang terjadi di balik sebutir tablet. Mereka percaya bahwa isinya sesuai label, dosisnya tepat, dan tidak membawa cemaran. Kepercayaan itu dijaga oleh ribuan tindakan kecil yang dicatat dengan jujur, dari gudang bahan awal sampai penyerahan di apotek. Saat salah satu tindakan diabaikan, akibatnya bisa baru terlihat lama sesudahnya dan sulit ditelusuri.

## Sudut Apoteker

Apoteker memegang peran kunci di industri: menyusun dan menilai prosedur, meninjau catatan bets, memutuskan status bahan, menyelidiki penyimpangan, dan melatih. Di apotek dan rumah sakit, prinsip yang sama berlaku pada peracikan: ruang bersih, penimbangan dicek orang kedua, label jelas, dan dokumentasi lengkap.

Pada peracikan sehari-hari, kebiasaan kecil berdampak besar: wadah diberi label sebelum diisi, hanya satu formula dikerjakan pada satu waktu, spatula tidak berpindah antarbahan tanpa dibersihkan, dan hasil hitung diperiksa sebelum ditimbang. Aturan ini adalah CPOB dalam skala kecil.

Sikap terbuka terhadap temuan adalah budaya yang dibangun pimpinan. Apoteker memberi contoh dengan mencatat kesalahannya sendiri, menanyakan sebab tanpa menyalahkan, dan menuntaskan tindakan perbaikan tepat waktu.

Pengetahuan tentang alur ini juga berguna saat apoteker menjadi pihak pembeli atau pengguna: ia dapat menilai pemasok, menanyakan status sertifikasi, dan memahami pemberitahuan penarikan dengan cepat.

## Pola kasus high-yield {highyield}

- Salah tulis: coret satu garis, paraf.
- Beta laktam: fasilitas terpisah.
- Sebelum bets baru: line clearance.
- Alat ukur: kalibrasi.
- QA menjaga sistem, QC menguji.
- Kepala produksi dan QC: orang berbeda.

## Flashcard {kartu}

- [sistem mutu] Apa prinsip dasar mutu dalam CPOB? :: Dibangun sejak proses
- [sistem mutu] Apa tugas utama bagian pengawasan mutu? :: Menguji dan memutuskan
- [sistem mutu] Apa yang diurus oleh pemastian mutu? :: Seluruh sistem mutu
- [sistem mutu] Apa dilakukan sebelum perubahan diterapkan? :: Dinilai dan disetujui
- [sistem mutu] Apa tiga unsur penilaian risiko sederhana? :: Parah sering terdeteksi
- [sistem mutu] Apa arti CPOB dalam industri? :: Cara membuat obat baik
- [sistem mutu] Apa bahan perbaikan sistem mutu berkala? :: Penyimpangan dan keluhan
- [sistem mutu] Apa sumber daya mutu dibagi berdasarkan? :: Tingkat risiko
- [personalia] Apakah kepala produksi boleh merangkap QC? :: Tidak boleh
- [personalia] Apa awal pelatihan karyawan baru pabrik? :: Induksi CPOB dasar
- [personalia] Apa dilakukan bila personel sakit menular? :: Lapor dan dibatasi
- [personalia] Apa syarat hasil pelatihan dinilai baik? :: Dipahami dan diterapkan
- [personalia] Sebutkan larangan di area produksi obat! :: Makan dan berhias
- [personalia] Mengapa tanggung jawab personel ditulis? :: Agar peran jelas
- [personalia] Apa pakaian di area produksi disesuaikan? :: Dengan kelas area
- [bangunan dan peralatan] Mengapa beta laktam diproduksi terpisah? :: Alergi walau sedikit
- [bangunan dan peralatan] Apa fungsi beda tekanan udara ruang? :: Atur arah debu
- [bangunan dan peralatan] Apa permukaan ruang produksi yang baik? :: Halus mudah bersih
- [bangunan dan peralatan] Apa dilakukan alat ukur secara berkala? :: Kalibrasi terjadwal
- [bangunan dan peralatan] Apa ditandai pada alat produksi? :: Status bersih dipakai
- [bangunan dan peralatan] Apa syarat alat dipakai bergantian? :: Pembersihan tervalidasi
- [bangunan dan peralatan] Apa alur bahan yang dianjurkan? :: Satu arah teratur
- [bangunan dan peralatan] Apa dicegah oleh tata letak baik? :: Campur baur cemaran
- [dokumentasi] Bagaimana cara mengoreksi salah tulis? :: Coret satu garis
- [dokumentasi] Kapan catatan produksi harus diisi? :: Saat pekerjaan dilakukan
- [dokumentasi] Dokumen apa menetapkan syarat mutu? :: Spesifikasi bahan produk
- [dokumentasi] Dokumen apa menjelaskan cara kerja? :: Prosedur tertulis baku
- [dokumentasi] Apa dicatat bila menimbang bahan? :: Lot jumlah paraf
- [dokumentasi] Apakah cairan penghapus boleh dipakai? :: Tidak boleh
- [dokumentasi] Apa arti contemporaneous pada data? :: Dicatat saat itu
- [dokumentasi] Apa arti attributable pada data? :: Jelas pelakunya
- [sanitasi dan produksi] Apa dilakukan sebelum mulai bets baru? :: Line clearance bersih
- [sanitasi dan produksi] Apa tujuan rekonsiliasi label kemasan? :: Cegah label tercampur
- [sanitasi dan produksi] Apa dihitung tiap tahap produksi? :: Rendemen hasil
- [sanitasi dan produksi] Siapa memeriksa line clearance ulang? :: Orang kedua
- [sanitasi dan produksi] Apa dilakukan bila selisih melewati batas? :: Jelaskan sebelum lanjut
- [sanitasi dan produksi] Apa syarat bahan pengendali hama? :: Tidak mencemari produk
- [sanitasi dan produksi] Apa komponen program sanitasi pabrik? :: Jadwal cara petugas
- [personalia] Siapa memutuskan lulus atau tolak bahan? :: Pengawasan mutu
- [bangunan dan peralatan] Apa dipasang untuk menyaring udara bersih? :: Filter HEPA
