<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Merancang strategi isolasi dipandu aktivitas.
- Memurnikan senyawa dengan kolom dan KCKT preparatif.
- Menguji kemurnian dengan beberapa cara.
- Melakukan rekristalisasi.
- Mencatat dan bekerja dengan aman.

## Kasus pembuka

Dari tiga puluh gram ekstrak, seorang peneliti hanya mendapat dua miligram senyawa aktif setelah enam bulan bekerja. Ia merasa gagal dan ingin mengulang dari awal.

Bagaimana seharusnya ia menilai apa yang terjadi?

Bayangkan isolasi seperti mencari satu orang dalam kota besar. Fraksinasi mempersempit wilayah, kolom mempersempit jalan, dan KCKT preparatif menunjuk rumahnya. Tanpa catatan dan peta, pencari akan berputar-putar di tempat yang sama.

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Isolasi senyawa", "d": "dari campuran ke senyawa tunggal", "anak": [{"t": "Strategi", "d": "dipandu aktivitas", "anak": [{"t": "Bioassay-guided"}]}, {"t": "Pemurnian", "d": "kolom, preparatif", "anak": [{"t": "KCKT semi"}]}, {"t": "Kemurnian", "d": "KLT, titik leleh", "anak": [{"t": "Satu puncak"}]}, {"t": "Rekristalisasi", "d": "pelarut pas", "anak": [{"t": "Kristal"}]}, {"t": "Catatan", "d": "K3", "anak": [{"t": "Keselamatan"}]}]}}
```

Isolasi berarti memisahkan satu senyawa dari campuran rumit sampai murni. Pekerjaan ini panjang, banyak tahap, dan sering menghasilkan jumlah yang sangat kecil dibanding bahan awal. Karena itu perencanaan, pencatatan, dan pengendalian kehilangan sama pentingnya dengan keterampilan teknik.

Bab ini membahas strategi, pemurnian, uji kemurnian, rekristalisasi, dan hal-hal praktis seperti pencatatan dan keselamatan.

Isolasi senyawa dari bahan alam adalah pekerjaan yang sering berjalan berbulan-bulan, dan peneliti yang tidak merencanakan strategi dari awal mudah tersesat di antara puluhan fraksi. Rencana yang baik menjawab beberapa pertanyaan: apa tujuan isolasi, berapa banyak bahan awal yang tersedia, bagaimana senyawa target dideteksi di setiap tahap, dan apa kriteria berhenti.

Jumlah bahan awal menentukan banyak hal. Senyawa yang berkadar nol koma nol satu persen dari bahan kering memerlukan beberapa kilogram bahan untuk menghasilkan puluhan miligram isolat. Karena itu peneliti memperkirakan kadar lebih dulu dengan KCKT atau KLT kuantitatif, dan menyiapkan bahan dalam jumlah memadai, tersedia dari sumber yang sama supaya profilnya konsisten.

Pemilihan bagian tanaman dan waktu panen juga berpengaruh. Bila senyawa target berkadar tertinggi pada akar muda, mengisolasinya dari batang akan membuang tenaga. Sidik jari kromatografi bagian tanaman yang berbeda membantu keputusan awal ini.

Aspek etik dan hukum tidak boleh dilupakan. Pengumpulan bahan dari alam memerlukan izin, dan pemanfaatan sumber daya hayati mengikuti aturan pembagian manfaat yang adil. Spesimen acuan disimpan di herbarium agar identitas tanaman dapat diperiksa kembali.

Tim yang bekerja sama biasanya membagi tugas: ahli botani mengidentifikasi tanaman, ahli kimia mengekstraksi dan memisahkan, ahli farmakologi menjalankan uji aktivitas, dan ahli spektroskopi menentukan struktur. Komunikasi yang lancar antar bagian sangat memengaruhi kecepatan, sebab hasil uji aktivitas menentukan fraksi mana yang dikerjakan berikutnya, dan keterlambatan uji menghambat seluruh rantai.

Penentuan kriteria berhenti juga penting. Isolasi dapat dihentikan ketika diperoleh senyawa dengan kemurnian cukup dan jumlah memadai untuk pengukuran struktur dan uji dasar, bukan terus menerus sampai bahan habis.

Pada praktiknya satu senyawa aktif jarang bekerja sendirian. Ekstrak sering lebih aktif daripada senyawa tunggal yang diisolasi darinya karena sinergi antar komponen atau karena bioavailabilitas yang lebih baik. Penurunan aktivitas yang wajar ini tidak berarti isolasi gagal, melainkan petunjuk bahwa kerja bersama perlu diteliti.

## Strategi isolasi

```visual
{"id": "lamban", "jenis": "banding", "judul": "Dua pendekatan isolasi", "baris": ["Ciri"], "panel": [{"judul": "Dipandu aktivitas", "nilai": ["mengikuti hasil uji biologi"], "nada": "good"}, {"judul": "Dipandu kimia", "nilai": ["mengikuti pola kromatogram atau golongan"], "nada": "info"}, {"judul": "Dereplikasi", "nilai": ["cek senyawa yang sudah dikenal"], "nada": "warn"}]}
```

Dua strategi utama dipakai. Pada isolasi **dipandu aktivitas**, setiap tahap pemisahan diikuti uji biologi, dan hanya fraksi yang aktif dilanjutkan. Cara ini menjamin bahwa senyawa yang akhirnya diperoleh berkaitan dengan aktivitas yang dicari. Pada isolasi **dipandu kimia**, pemisahan mengikuti pola kromatogram atau golongan senyawa tertentu, misalnya semua alkaloid atau senyawa dengan serapan khas.

```visual
{"id": "strategi", "jenis": "skema", "judul": "Isolasi dipandu aktivitas: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"campuran\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ekstrak</text></g><g data-tip=\"menyempit\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fraksi aktif</text></g><g data-tip=\"tunggal\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Senyawa</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga langkah"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"campuran\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ekstrak</text></g><g data-tip=\"menyempit\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fraksi aktif</text></g><g data-tip=\"tunggal\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Senyawa</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Ekstrak diuji aktivitas"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"campuran\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ekstrak</text></g><g data-tip=\"menyempit\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fraksi aktif</text></g><g data-tip=\"tunggal\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Senyawa</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Fraksi aktif dilanjutkan"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"campuran\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ekstrak</text></g><g data-tip=\"menyempit\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fraksi aktif</text></g><g data-tip=\"tunggal\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Senyawa</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Senyawa diuji ulang"]}]}
```

Kelemahan pendekatan dipandu aktivitas adalah aktivitas dapat hilang karena senyawa rusak, karena aktivitas berasal dari kerja sama beberapa senyawa, atau karena kadar yang terlalu rendah pada fraksi akhir. Bila aktivitas menurun setiap tahap tanpa senyawa jelas, kemungkinan-kemungkinan ini diperiksa.

```visual
{"id": "alur_iso", "jenis": "alur", "judul": "Jalur isolasi khas", "langkah": [{"t": "Ekstrak kasar", "d": "", "nada": "info"}, {"t": "Fraksinasi partisi", "d": "", "nada": "info"}, {"t": "Kolom fraksi aktif", "d": "", "nada": "warn"}, {"t": "Pemurnian akhir dan uji kemurnian", "d": "", "nada": "good"}]}
```

Sebelum isolasi, dilakukan **dereplikasi**, yaitu memeriksa apakah senyawa dalam fraksi aktif sudah dikenal. Dengan KCKT yang digabung spektrometri massa, waktu retensi, massa molekul, dan spektrum ultraviolet dibandingkan dengan basis data. Bila senyawa sudah dikenal, tenaga dapat dialihkan ke fraksi lain.

```visual
{"id": "dereplikasi", "jenis": "pasangan", "judul": "Dereplikasi", "pasangan": [{"a": "Basis data", "b": "senyawa yang sudah dikenal"}, {"a": "KCKT-MS", "b": "massa puncak"}, {"a": "UV", "b": "pola serapan"}, {"a": "Waktu retensi", "b": "bandingkan standar"}, {"a": "Tujuan", "b": "hindari isolasi ulang"}]}
```

Uji aktivitas yang dipakai untuk memandu harus cepat, murah, dan dapat diulang karena dijalankan berkali-kali. Kontrol positif dan negatif mendampingi tiap uji.

Pada praktiknya, fraksi aktif dari kolom pertama jarang langsung murni. Biasanya masih ada tiga sampai lima bercak pada KLT. Fraksi itu diproses ulang pada kolom yang lebih halus dengan eluen yang diatur dari hasil KLT. Proses berulang sampai bercak tunggal tercapai, dan di tiap siklus jumlah bahan berkurang sehingga kolom yang dipakai makin kecil.

KLT preparatif berguna bila jumlah sampel kecil. Sampel ditotol sebagai pita di pelat tebal, dikembangkan, lalu pita target ditandai dengan sinar ultraviolet, dikerik, dan senyawa dilarutkan kembali dari silika dengan pelarut polar. Cara ini murah dan cepat, tetapi kapasitasnya terbatas dan silika yang larut dapat mengotori hasil.

KCKT preparatif atau semi preparatif memakai kolom lebih besar dan laju alir lebih tinggi untuk memisahkan senyawa dalam jumlah miligram. Pelarut dibuat dari bahan yang mudah diuapkan, karena dapar nonvolatil harus dihindari agar tidak tertinggal di isolat. Puncak yang dipisahkan ditampung memakai pengumpul fraksi otomatis atau dengan tangan mengikuti sinyal detektor.

Pengeringan akhir dilakukan dengan penguap putar lalu pengering beku atau vakum untuk menyingkirkan sisa pelarut. Sisa pelarut terlihat pada spektrum NMR dan dapat membingungkan penentuan struktur, sehingga pengeringan tuntas adalah bagian dari pemurnian.

```visual
{"id": "rencana", "jenis": "pasangan", "judul": "Rencana isolasi", "pasangan": [{"a": "Tujuan", "b": "aktivitas atau senyawa tertentu"}, {"a": "Bahan awal", "b": "jumlah dan sumber"}, {"a": "Deteksi", "b": "uji atau KLT tiap tahap"}, {"a": "Kriteria berhenti", "b": "kemurnian dan jumlah"}, {"a": "Izin", "b": "pengumpulan dan herbarium"}]}
```

Pemilihan fase diam sesuai sifat senyawa sangat menentukan. Senyawa yang mudah terurai pada silika yang bersifat sedikit asam dapat dipisahkan dengan silika yang dinetralkan, alumina, atau fase balik. Senyawa sangat polar seperti glikosida sering lebih cocok dengan fase balik atau Sephadex daripada silika biasa.

Pelarut dipilih dengan mempertimbangkan kemudahan penguapan dan sifat melarutkan. Campuran yang mengandung asam atau basa diatur seminimal mungkin agar senyawa tidak berubah, dan sisa asam atau basa dinetralkan atau dihilangkan sebelum pemekatan.

Setiap tahap pemurnian dicatat rendemennya, yaitu bobot fraksi dibanding bahan awal tahap itu. Rantai angka ini memperlihatkan di mana bahan paling banyak berkurang dan apakah pengurangan itu wajar karena pengotor tersingkir atau tidak wajar karena senyawa hilang.

## Pemurnian

```visual
{"id": "pemurnian", "jenis": "banding", "judul": "Alat pemurnian", "baris": ["Skala"], "panel": [{"judul": "Kolom biasa", "nilai": ["gram"], "nada": "info"}, {"judul": "KLT preparatif", "nilai": ["miligram"], "nada": "info"}, {"judul": "KCKT preparatif", "nilai": ["miligram, sangat tajam"], "nada": "good"}, {"judul": "Sephadex", "nilai": ["penghilang pengotor kecil"], "nada": "warn"}]}
```

Pemurnian biasanya bertahap dan memakai prinsip pemisahan yang berbeda-beda. Tahap awal memakai kolom silika untuk pemisahan kasar. Tahap berikut dapat memakai Sephadex untuk menyingkirkan pengotor menurut ukuran dan adsorpsi, lalu KLT preparatif atau KCKT semi preparatif untuk pemisahan halus.

```visual
{"id": "urutan", "jenis": "alur", "judul": "Pemurnian bertahap", "langkah": [{"t": "Kasar dengan kolom silika", "d": "", "nada": "info"}, {"t": "Pisah fenol dengan Sephadex", "d": "", "nada": "info"}, {"t": "Halus dengan KCKT semi preparatif", "d": "", "nada": "warn"}, {"t": "Senyawa tunggal", "d": "", "nada": "good"}]}
```

Memakai mekanisme pemisahan yang berbeda berturut-turut lebih efektif daripada mengulang mekanisme yang sama, sebab pengotor yang berimpit pada satu sistem sering terpisah pada sistem lain. Pada setiap tahap fraksi dicek dengan KLT atau KCKT sebelum digabung.

```visual
{"id": "kalk_rend", "jenis": "kalkulator", "judul": "Rendemen isolasi", "input": [{"k": "i", "l": "Senyawa murni", "v": 45, "u": "mg"}, {"k": "e", "l": "Ekstrak awal", "v": 30, "u": "g"}], "langkah": [], "hasil": {"l": "Kadar", "f": "i/e", "u": "mg/g", "catatan": "Senyawa per gram ekstrak."}, "contoh": [{"nama": "lain", "nilai": {"i": 20, "e": 40}}]}
```

Kehilangan terjadi di setiap tahap. Senyawa dapat menempel pada silika, terurai karena panas atau cahaya, menguap, tertinggal pada wadah, atau hilang saat dipekatkan sampai kering.

```visual
{"id": "hilang", "jenis": "pasangan", "judul": "Kehilangan saat isolasi", "pasangan": [{"a": "Adsorpsi", "b": "menempel pada silika"}, {"a": "Penguraian", "b": "panas, cahaya, asam"}, {"a": "Penguapan", "b": "senyawa atsiri"}, {"a": "Perpindahan wadah", "b": "sisa menempel"}, {"a": "Pemekatan", "b": "kering berlebihan"}]}
```

Neraca massa tiap tahap membantu menemukan tempat kehilangan terbesar. Bila satu tahap menghilangkan setengah dari senyawa, tahap itulah yang perlu diperbaiki, misalnya dengan mengganti fase diam atau mengurangi pemanasan.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Senyawa tak mengkristal dan masih dua bercak. Langkah?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Masih ada pengotor jelas?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Murnikan dengan kolom atau KCKT preparatif", "alasan": "Kristal butuh kemurnian tinggi.", "nada": "good"}, "c": {"tanya": "Pelarut sudah dicoba beberapa macam?", "opsi": [{"t": "Belum", "ke": "d"}, {"t": "Sudah", "ke": "e"}]}, "d": {"hasil": "Coba pelarut lain atau campuran", "alasan": "Uji skala kecil.", "nada": "good"}, "e": {"hasil": "Terima sebagai amorf dan ukur struktur", "alasan": "Tak semua mengkristal.", "nada": "info"}}}
```

Kemurnian dilaporkan sebagai persentase, misalnya lebih dari sembilan puluh lima persen menurut KCKT pada panjang gelombang tertentu. Angka ini hanya berlaku untuk detektor dan kondisi yang dipakai; pengotor yang tidak menyerap sinar pada panjang gelombang itu tidak terlihat. Karena itu laporan menyebut kondisinya, dan kadang dipakai lebih dari satu panjang gelombang atau detektor lain.

Kemurnian untuk penelitian biologis perlu lebih tinggi daripada untuk penentuan struktur awal, sebab pengotor kecil yang sangat aktif dapat menimbulkan aktivitas yang keliru dikaitkan dengan senyawa utama. Karena itu hasil bioassay isolat dievaluasi setelah kemurnian dipastikan.

Senyawa yang tampak murni pada satu sistem kadang ternyata campuran isomer yang sangat mirip. Isomer posisi dan stereoisomer sulit dipisahkan, dan pemisahannya memerlukan kolom khusus, misalnya fase diam kiral. Bila spektrum NMR menunjukkan sinyal ganda atau melebar, kemungkinan adanya campuran isomer perlu dipertimbangkan.

Untuk kepentingan pelaporan, kemurnian dan identitas dicantumkan bersama: metode, kondisi, dan hasilnya. Laporan yang hanya menulis senyawa murni tanpa bukti kurang dapat dipercaya.

## Uji kemurnian

```visual
{"id": "murni", "jenis": "banding", "judul": "Uji kemurnian", "baris": ["Tanda murni"], "panel": [{"judul": "KLT", "nilai": ["satu bercak pada tiga eluen"], "nada": "good"}, {"judul": "KCKT", "nilai": ["satu puncak simetris"], "nada": "good"}, {"judul": "Titik leleh", "nilai": ["rentang sempit 1 sampai 2 derajat"], "nada": "warn"}, {"judul": "Spektrum NMR", "nilai": ["sinyal bersih tanpa pengotor"], "nada": "info"}]}
```

Kemurnian tidak dapat dibuktikan dengan satu uji. Praktik yang baik memakai beberapa cara: KLT dengan tiga sistem eluen berbeda menunjukkan satu bercak, KCKT menunjukkan satu puncak simetris dengan spektrum yang sama di seluruh puncak, titik leleh memiliki rentang sempit, dan spektrum NMR tidak memperlihatkan sinyal pengganggu.

```visual
{"id": "kalk_murni", "jenis": "kalkulator", "judul": "Kemurnian dari luas puncak", "input": [{"k": "p", "l": "Luas puncak utama", "v": 950, "u": ""}, {"k": "t", "l": "Luas total", "v": 1000, "u": ""}], "langkah": [], "hasil": {"l": "Kemurnian", "f": "p*100/t", "u": "%", "catatan": "Perkiraan dari KCKT."}, "contoh": [{"nama": "lain", "nilai": {"p": 880, "t": 1000}}]}
```

**Titik leleh** adalah uji klasik. Senyawa murni melebur pada rentang sempit, sekitar satu sampai dua derajat. Pengotor menurunkan dan melebarkan rentang itu. Campuran senyawa dengan baku yang sama tidak mengubah titik leleh, sedangkan bila berbeda titik leleh akan turun.

```visual
{"id": "leleh", "jenis": "pasangan", "judul": "Titik leleh", "pasangan": [{"a": "Senyawa murni", "b": "rentang sempit"}, {"a": "Bercampur", "b": "rentang lebar dan turun"}, {"a": "Campuran dengan baku", "b": "tak turun bila sama"}, {"a": "Pemanasan cepat", "b": "hasil melebar"}, {"a": "Alat", "b": "kapiler dan pemanas"}]}
```

Senyawa amorf atau berupa minyak tidak dapat diuji dengan titik leleh, sehingga kemurniannya dinilai dengan KCKT dan NMR. Pengotor pelarut yang tertinggal di sampel juga dilihat dari spektrum NMR, dan sampel dikeringkan pada vakum sebelum diukur.

Pemilihan pelarut dilakukan dengan percobaan kecil. Sedikit padatan dimasukkan ke beberapa tabung berisi pelarut berbeda, diamati kelarutannya pada suhu kamar dan setelah dipanaskan. Pelarut yang melarutkan hanya saat panas menjadi kandidat. Bila tidak ada pelarut tunggal yang cocok, pasangan pelarut dicoba dengan menambahkan pelarut lemah tetes demi tetes pada larutan panas sampai sedikit keruh, lalu dijernihkan dengan sedikit pelarut kuat.

Jumlah pelarut seminimal mungkin agar larutan jenuh. Pelarut berlebih menurunkan perolehan kembali karena sebagian senyawa tetap larut saat dingin. Untuk itu pelarut panas ditambahkan sedikit demi sedikit sampai padatan tepat larut.

Bila larutan panas berwarna karena pengotor, karbon aktif dapat ditambahkan sebentar lalu disaring panas. Penyaringan panas harus cepat agar kristal tidak terbentuk di kertas saring. Perolehan kembali yang baik dari rekristalisasi biasanya lebih dari tujuh puluh persen, dan kemurnian yang naik sebanding dengan kehilangan itu.

Kristal yang diperoleh dikeringkan dalam desikator atau vakum. Bentuk kristal, warna, dan titik lelehnya dicatat, dan sebagian dapat disimpan sebagai bahan acuan di laboratorium. Kadang senyawa yang sama dapat mengkristal dalam bentuk berbeda atau polimorf dengan titik leleh berbeda, sehingga kondisi rekristalisasi dicantumkan bersama hasil.

Tidak semua senyawa perlu direkristalisasi. Bila jumlahnya hanya beberapa miligram, rekristalisasi dapat menghabiskan sebagian besar bahan, sehingga pemurnian akhir dengan KCKT sering lebih ekonomis.

## Rekristalisasi

```visual
{"id": "rekris", "jenis": "skema", "judul": "Rekristalisasi: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"jenuh\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Larutan panas</text></g><g data-tip=\"kristal tumbuh\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Didinginkan</text></g><g data-tip=\"kristal murni\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Disaring</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga langkah"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"jenuh\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Larutan panas</text></g><g data-tip=\"kristal tumbuh\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Didinginkan</text></g><g data-tip=\"kristal murni\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Disaring</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Larutkan dalam pelarut panas"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"jenuh\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Larutan panas</text></g><g data-tip=\"kristal tumbuh\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Didinginkan</text></g><g data-tip=\"kristal murni\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Disaring</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Dinginkan perlahan"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"jenuh\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Larutan panas</text></g><g data-tip=\"kristal tumbuh\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Didinginkan</text></g><g data-tip=\"kristal murni\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Disaring</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Saring dan keringkan"]}]}
```

**Rekristalisasi** memurnikan padatan dengan melarutkannya dalam pelarut panas sampai jenuh, lalu mendinginkan perlahan. Senyawa yang kelarutannya turun tajam pada suhu rendah mengkristal, sedangkan pengotor tetap terlarut. Kristal disaring, dibilas sedikit pelarut dingin, dan dikeringkan.

```visual
{"id": "pelarut_r", "jenis": "banding", "judul": "Pelarut rekristalisasi", "baris": ["Ciri"], "panel": [{"judul": "Baik", "nilai": ["larut panas, sukar larut dingin"], "nada": "good"}, {"judul": "Terlalu kuat", "nilai": ["larut dingin, tak mengkristal"], "nada": "bad"}, {"judul": "Terlalu lemah", "nilai": ["tak larut walau panas"], "nada": "bad"}]}
```

Pelarut yang baik melarutkan senyawa saat panas tetapi sukar melarutkannya saat dingin. Bila pelarut terlalu kuat, senyawa tidak mengkristal, dan bila terlalu lemah, ia tidak larut walaupun panas. Campuran dua pelarut, satu yang melarutkan dan satu yang tidak, sering dipakai untuk menyetel kekuatan.

```visual
{"id": "kalk_pemulihan", "jenis": "kalkulator", "judul": "Pemulihan rekristalisasi", "input": [{"k": "a", "l": "Setelah", "v": 80, "u": "mg"}, {"k": "b", "l": "Sebelum", "v": 100, "u": "mg"}], "langkah": [], "hasil": {"l": "Pemulihan", "f": "a*100/b", "u": "%", "catatan": "Jumlah yang diperoleh kembali."}, "contoh": [{"nama": "lain", "nilai": {"a": 60, "b": 100}}]}
```

Pendinginan lambat menghasilkan kristal besar dan murni, sedangkan pendinginan cepat menjebak pengotor dalam kristal kecil. Bila kristal tidak muncul, goresan pada dinding wadah atau penambahan bibit kristal dapat memicu pembentukan inti.

```visual
{"id": "masalah", "jenis": "pasangan", "judul": "Kristal tak terbentuk", "pasangan": [{"a": "Terlalu encer", "b": "uapkan sebagian"}, {"a": "Tidak ada inti", "b": "gores wadah atau tanam bibit"}, {"a": "Minyak memisah", "b": "ganti pelarut"}, {"a": "Terlalu cepat dingin", "b": "kristal kecil"}, {"a": "Pengotor banyak", "b": "murnikan dulu"}]}
```

Sebagian senyawa bahan alam sulit mengkristal karena struktur fleksibel atau sisa pengotor. Senyawa yang berbentuk kristal baik memudahkan penentuan struktur dengan difraksi sinar-X, yang memberi gambaran tiga dimensi paling pasti.

```visual
{"id": "kph", "jenis": "alur", "judul": "Rekristalisasi dengan pasangan pelarut", "langkah": [{"t": "Larutkan dalam pelarut kuat panas", "d": "", "nada": "info"}, {"t": "Tambah pelarut lemah sampai keruh", "d": "", "nada": "info"}, {"t": "Jernihkan dengan sedikit pelarut kuat", "d": "", "nada": "warn"}, {"t": "Dinginkan perlahan", "d": "", "nada": "good"}]}
```

Data mentah seperti kromatogram dan spektrum disimpan dengan nama berkas yang jelas dan dicadangkan. Setiap spektrum dihubungkan dengan kode sampel dan tanggal pengukuran, sehingga saat menulis laporan tidak ada keraguan tentang asal data.

Perencanaan keselamatan dimulai sebelum bekerja: membaca lembar data bahan, memastikan alat pelindung tersedia, mengetahui letak pemadam dan pancuran darurat, dan tidak bekerja sendirian pada pekerjaan berisiko. Kecelakaan kecil seperti pecah kaca atau tumpahan pelarut ditangani dengan prosedur yang sudah dipelajari, dan dilaporkan kepada penanggung jawab laboratorium.

## Pencatatan dan keselamatan kerja

Buku catatan laboratorium adalah rekam jejak pekerjaan. Setiap tahap ditulis: tanggal, bahan, jumlah, pelarut, kondisi, pengamatan, dan hasil. Penulisan dilakukan langsung, tidak di kemudian hari, dengan tinta, dan koreksi dengan satu coretan sehingga tulisan lama masih terbaca.

Setiap fraksi dan botol diberi label yang jelas berisi kode, asal, tanggal, dan pelarut. Fraksi tanpa label adalah pekerjaan yang hilang. Sampel disimpan sesuai sifatnya: dingin, gelap, dan kering bagi senyawa peka.

Keselamatan mencakup pelindung diri, lemari asam untuk pelarut mudah menguap dan asam, pemadam api, serta pemahaman lembar data keselamatan tiap bahan. Pelarut organik dipisahkan menurut jenis dan dibuang sesuai aturan. Bahan yang belum diketahui toksisitasnya diperlakukan sebagai berbahaya.

Senyawa hasil isolasi sering sangat aktif dan belum diketahui keamanannya. Kontak kulit dan inhalasi debu dihindari, dan sampel diberi tanda peringatan yang sesuai.

> [!klinis] Dari isolat ke obat
> Senyawa murni hasil isolasi masih memerlukan uji keamanan dan efikasi bertahun-tahun sebelum menjadi obat.

> [!warning] Senyawa belum diketahui
> Perlakukan isolat baru sebagai berpotensi toksik sampai terbukti sebaliknya.

Neraca massa yang dicatat sejak awal juga memberi bahan untuk bagian metode pada laporan, sehingga peneliti lain dapat meniru dan memperbaikinya. Penelitian yang dapat diulang jauh lebih bernilai daripada yang hanya berhasil sekali.

Ketekunan dalam isolasi bukan sekadar bekerja lama, tetapi bekerja dengan data. Angka kehilangan per tahap, hasil uji aktivitas per fraksi, dan kemurnian per isolat adalah tiga kompas yang menuntun keputusan.

## Penerapan: kembali ke dua miligram

Dua miligram dari tiga puluh gram bukan selalu kegagalan, karena banyak senyawa aktif alami memang berkadar sangat rendah. Penilaian yang tepat adalah menghitung neraca massa tiap tahap, menemukan tahap dengan kehilangan terbesar, dan memperbaikinya. Pengerjaan ulang dari awal tanpa informasi itu hanya mengulang kesalahan yang sama.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: rendemen rendah", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Dari 30 g ekstrak diperoleh 2 mg senyawa aktif dan peneliti ingin menyerah. Penilaian?", "opsi": [{"t": "Periksa kehilangan tiap tahap", "ke": "b"}, {"t": "Langsung ulang dari awal", "ke": "x1"}]}, "x1": {"hasil": "Boros", "alasan": "Lokasi kehilangan belum diketahui.", "nada": "bad"}, "b": {"tanya": "Bagaimana tahapannya?", "opsi": [{"t": "Hitung neraca massa per tahap", "ke": "c"}, {"t": "Abaikan", "ke": "x2"}]}, "x2": {"hasil": "Tidak ilmiah", "alasan": "Butuh data.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Temukan tahap yang paling banyak menghilangkan.", "nada": "good"}}}
```

Karena itu, klaim bahwa suatu senyawa tunggal dari tanaman menjadi obat harus dibaca bersama data tentang dosis, keamanan, dan uji pada manusia, bukan sekadar hasil isolasi.

## Sudut Dokter

Dokter perlu memahami bahwa banyak obat berawal dari isolat yang diperoleh sangat sedikit dari bahan alam, sehingga pasokan berkelanjutan, misalnya lewat sintesis atau kultur, menjadi persoalan besar.

Dalam pengembangan obat dari bahan alam, apoteker sering terlibat pada standardisasi isolat sebagai senyawa acuan, yang memerlukan dokumen kemurnian, identitas, dan stabilitas yang lengkap.

Ketika menemukan produk yang menyebut mengandung isolat murni, apoteker dapat meminta sertifikat analisis yang mencantumkan metode, kemurnian, dan identitas senyawa.

## Sudut Apoteker

Apoteker menilai bahwa hasil isolasi di laboratorium belum sama dengan bahan baku obat yang bermutu, karena harus ada standar kemurnian, stabilitas, dan proses produksi yang terkontrol.

Ringkasnya, isolasi yang berhasil bergantung pada empat hal: strategi yang jelas, pemurnian bertahap dengan mekanisme berbeda, bukti kemurnian yang beragam, dan catatan yang lengkap.

## Pola kasus high-yield {highyield}

- Isolasi dipandu aktivitas memakai bioassay tiap tahap.
- Dereplikasi menghindari isolasi ulang.
- Gunakan mekanisme pemisahan berbeda.
- Kemurnian dibuktikan dengan beberapa cara.
- Titik leleh murni sempit.
- Rekristalisasi: larut panas, sukar larut dingin.

## Flashcard {kartu}

- [strategi isolasi] Apa arti isolasi dipandu aktivitas? :: Tiap tahap diikuti uji biologi
- [strategi isolasi] Apa arti isolasi dipandu kimia? :: Mengikuti pola golongan senyawa
- [strategi isolasi] Apa arti dereplikasi dalam isolasi? :: Cek senyawa sudah dikenal
- [strategi isolasi] Apa alat utama dereplikasi modern? :: KCKT digabung spektrometri massa
- [strategi isolasi] Apa sebab aktivitas menurun sepanjang isolasi? :: Senyawa rusak atau sinergi hilang
- [strategi isolasi] Apa syarat uji aktivitas pemandu? :: Cepat, murah, dapat diulang
- [strategi isolasi] Apa kegunaan kontrol pada uji? :: Memastikan hasil dapat dipercaya
- [strategi isolasi] Apa keuntungan pendekatan dipandu aktivitas? :: Senyawa terkait aktivitas
- [pemurnian] Apa kolom tahap awal pemurnian? :: Kolom silika
- [pemurnian] Apa fungsi Sephadex dalam pemurnian? :: Menyingkirkan pengotor menurut ukuran
- [pemurnian] Apa alat pemisahan halus akhir? :: KCKT semi preparatif
- [pemurnian] Apa keuntungan mekanisme pemisahan berbeda? :: Pengotor berimpit terpisah
- [pemurnian] Apa penyebab kehilangan pada kolom? :: Senyawa menempel pada silika
- [pemurnian] Apa akibat pemekatan sampai kering? :: Senyawa dapat hilang
- [pemurnian] Apa cara menemukan tahap kehilangan? :: Neraca massa tiap tahap
- [pemurnian] Apa skala jumlah pada KLT preparatif? :: Miligram
- [uji kemurnian] Apa tanda murni pada KLT? :: Satu bercak tiga eluen
- [uji kemurnian] Apa tanda murni pada KCKT? :: Satu puncak simetris
- [uji kemurnian] Apa rentang titik leleh senyawa murni? :: Satu sampai dua derajat
- [uji kemurnian] Apa akibat pengotor pada titik leleh? :: Turun dan melebar
- [uji kemurnian] Apa kegunaan campuran dengan baku? :: Membandingkan titik leleh
- [uji kemurnian] Apa arti titik leleh tidak turun? :: Senyawa sama dengan baku
- [uji kemurnian] Apa cara menilai kemurnian minyak? :: KCKT dan NMR
- [uji kemurnian] Apa yang diperiksa pada NMR murni? :: Sinyal tanpa pengganggu
- [rekristalisasi] Apa prinsip rekristalisasi dalam pemurnian? :: Larut panas, kristal dingin
- [rekristalisasi] Apa ciri pelarut rekristalisasi yang baik? :: Larut panas, sukar dingin
- [rekristalisasi] Apa akibat pendinginan terlalu cepat? :: Kristal kecil dan kotor
- [rekristalisasi] Apa cara memicu pembentukan kristal? :: Gores wadah atau tanam bibit
- [rekristalisasi] Apa akibat pelarut terlalu kuat? :: Tak mengkristal
- [rekristalisasi] Apa akibat pelarut terlalu lemah? :: Tak larut walau panas
- [rekristalisasi] Apa keuntungan kristal yang baik? :: Struktur ditentukan sinar-X
- [rekristalisasi] Apa cara membilas kristal yang disaring? :: Sedikit pelarut dingin
- [pencatatan dan keselamatan kerja] Apa isi catatan laboratorium yang baik? :: Tanggal, bahan, kondisi, hasil
- [pencatatan dan keselamatan kerja] Apa cara mengoreksi kesalahan catatan lab? :: Satu coretan, tetap terbaca
- [pencatatan dan keselamatan kerja] Apa saja isi label pada fraksi? :: Kode, asal, tanggal, pelarut
- [pencatatan dan keselamatan kerja] Apa cara menyimpan senyawa peka? :: Dingin, gelap, dan kering
- [pencatatan dan keselamatan kerja] Apa tempat bekerja dengan pelarut menguap? :: Lemari asam
- [pencatatan dan keselamatan kerja] Apa perlakuan senyawa baru belum diketahui? :: Dianggap berbahaya
- [pencatatan dan keselamatan kerja] Apa dasar pemisahan limbah pelarut organik? :: Menurut jenisnya
- [pencatatan dan keselamatan kerja] Apa sumber informasi bahaya suatu bahan? :: Lembar data keselamatan
