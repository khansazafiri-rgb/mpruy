<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Membedakan DQ, IQ, OQ, dan PQ.
- Menjelaskan validasi proses dan parameter kritis.
- Memahami validasi pembersihan.
- Menjelaskan parameter validasi metode analisis.
- Menerapkan pengendalian perubahan.

## Kasus pembuka

Mesin kempa baru dipasang dan langsung dipakai karena target mendesak. Pembersihan tangki dinyatakan bersih hanya karena tampak kinclong. Tim mengganti pemasok bahan pengisi tanpa penilaian, lalu disolusi tablet berubah. Mana yang seharusnya dibuktikan lebih dulu?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Isi bab", "akar": {"t": "Validasi", "d": "bukti bahwa berhasil", "anak": [{"t": "Alat", "d": "kualifikasi", "anak": [{"t": "DQ"}, {"t": "IQ-OQ-PQ"}]}, {"t": "Proses", "d": "konsisten", "anak": [{"t": "Parameter kritis"}]}, {"t": "Bersih", "d": "sisa", "anak": [{"t": "Swab"}]}, {"t": "Metode", "d": "andal", "anak": [{"t": "Akurasi"}, {"t": "Presisi"}]}]}}
```

**Validasi** adalah pembuktian terdokumentasi bahwa suatu proses, metode, atau sistem secara konsisten memberikan hasil yang memenuhi kriteria yang telah ditetapkan. **Kualifikasi** adalah pembuktian serupa untuk alat, ruang, dan sistem penunjang.

Kata kuncinya adalah bukti, kriteria yang ditetapkan sebelumnya, dan konsistensi. Pekerjaan dilakukan menurut protokol yang disetujui, hasilnya dibandingkan dengan kriteria, lalu disimpulkan dalam laporan.

Mengapa tidak cukup melihat hasil bets yang baik? Satu atau dua bets yang berhasil bisa terjadi karena keberuntungan: bahan kebetulan baik, operator kebetulan berpengalaman, atau cuaca kebetulan mendukung. Validasi menuntut lebih dari itu: rentang kondisi yang dipahami, kriteria yang jelas, pengulangan, dan data yang menunjukkan hasil tetap memenuhi walau ada variasi wajar. Dengan memahami rentang itu, perusahaan tahu kapan proses aman dan kapan sudah keluar dari wilayah terbukti.

Kegiatan ini direncanakan dalam rencana induk validasi yang memuat apa yang divalidasi, prioritasnya, penanggung jawab, jadwal, dan cara menilai hasil. Tanpa rencana, pekerjaan sering terlewat atau diulang tanpa arah. Prioritas ditentukan oleh risiko terhadap pasien, sehingga proses aseptik, pembersihan produk berpotensi tinggi, dan metode pelulusan didahulukan.

Validasi menjawab satu pertanyaan yang sama di berbagai tempat: bagaimana kita tahu bahwa ini bekerja seperti yang kita katakan? Pada alat, jawabannya berupa kualifikasi. Pada proses, berupa hasil bets yang memenuhi di dalam rentang yang dipahami. Pada pembersihan, berupa data sisa di bawah batas. Pada metode, berupa bukti bahwa angka yang keluar dapat dipercaya. Pada perubahan, berupa penilaian bahwa bukti lama masih berlaku atau harus dibuat lagi.

Istilah yang sering tertukar perlu dibedakan sejak awal. Verifikasi memeriksa bahwa sesuatu yang sudah diketahui sesuai dalam kondisi kita, validasi membangun bukti untuk sesuatu yang belum terbukti, dan kalibrasi menautkan alat ukur ke standar.

Cara berpikir berbasis risiko menuntun seberapa dalam pembuktian dilakukan. Alat yang menyentuh produk dan menentukan mutu, seperti mesin pencampur atau autoklaf, menuntut pemeriksaan yang rinci. Alat pendukung yang tidak memengaruhi mutu, seperti meja kantor, tidak memerlukannya. Keputusan itu ditulis beserta alasannya, sehingga pemeriksa dapat menilai apakah penilaiannya masuk akal.

## Kualifikasi alat

Kualifikasi berlangsung bertahap. **Kualifikasi desain** (DQ) memastikan rancangan sesuai kebutuhan. **Kualifikasi instalasi** (IQ) membuktikan alat terpasang sesuai spesifikasi. **Kualifikasi operasional** (OQ) membuktikan alat bekerja dalam rentang operasinya. **Kualifikasi kinerja** (PQ) membuktikan alat menghasilkan hasil yang konsisten pada kondisi nyata.

```visual
{"id": "dq", "jenis": "alur", "judul": "Tahapan kualifikasi", "langkah": [{"t": "DQ", "d": "rancangan", "nada": "info"}, {"t": "IQ", "d": "pemasangan", "nada": "info"}, {"t": "OQ", "d": "operasi", "nada": "warn"}, {"t": "PQ", "d": "kinerja", "nada": "good"}]}
```

```visual
{"id": "iqoq", "jenis": "banding", "judul": "Isi tiap tahap", "baris": ["Yang dibuktikan"], "panel": [{"judul": "DQ", "nilai": ["rancangan sesuai kebutuhan"], "nada": "info"}, {"judul": "IQ", "nilai": ["terpasang sesuai spesifikasi"], "nada": "info"}, {"judul": "OQ", "nilai": ["bekerja dalam rentang operasi"], "nada": "warn"}, {"judul": "PQ", "nilai": ["hasil konsisten dengan bahan nyata"], "nada": "good"}]}
```

Kalibrasi alat ukur menjadi prasyarat, dan penyimpangan kecil yang tidak disadari dapat menipu seluruh pembuktian.

```visual
{"id": "kalib", "jenis": "kalkulator", "judul": "Simpangan suhu alat", "input": [{"k": "r", "l": "Suhu terbaca", "v": 121.8, "u": "C"}, {"k": "s", "l": "Suhu standar", "v": 121, "u": "C"}], "langkah": [], "hasil": {"l": "Simpangan", "f": "r-s", "u": "C", "catatan": "Bandingkan dengan batas."}, "contoh": [{"nama": "122,5", "nilai": {"r": 122.5}}]}
```

Kualifikasi bukan sekali seumur hidup. Perbaikan besar, pemindahan, atau pergantian komponen penting memerlukan penilaian apakah tahap tertentu harus diulang. Alat yang lama tidak dipakai juga dinilai lagi sebelum digunakan.

Contoh sederhana: pada autoklaf, IQ memeriksa pemasangan uap, listrik, sensor, dan dokumen alat. OQ menguji apakah siklus dapat mencapai dan mempertahankan suhu pada ruang kosong serta apakah alarm bekerja. PQ menguji dengan muatan nyata yang terberat atau paling sulit ditembus uap, memakai sensor dan indikator biologi di titik terdingin.

Ruang bersih dan sistem air juga dikualifikasi. Udara diperiksa kecepatan, arah aliran, beda tekanan, keutuhan filter, serta jumlah partikel dan mikroba. Air dipantau dalam jangka panjang karena mutunya dapat berubah mengikuti musim dan pemakaian.

Dokumentasi tiap tahap menyebut tujuan, cara, kriteria, hasil, penyimpangan, dan kesimpulan yang ditandatangani. Tahap berikutnya baru dimulai setelah tahap sebelumnya disetujui, atau penyimpangannya dinilai tidak memengaruhi.

Perhatikan bahwa kriteria penerimaan ditulis di protokol sebelum pengujian dimulai. Bila hasil tidak memenuhi, penyimpangan dicatat, penyebabnya dicari, dan keputusan diambil secara terbuka. Menyesuaikan kriteria setelah melihat angka agar terlihat lulus menghancurkan arti seluruh pembuktian.

Alat yang dipakai pada kualifikasi, seperti sensor suhu, penghitung partikel, dan timbangan, harus sendiri dikalibrasi dan sertifikatnya disertakan dalam laporan. Kalau alat ukur salah, seluruh kesimpulan salah walau dokumen terlihat lengkap.

Sebagai contoh, lemari pendingin vaksin di rumah sakit dapat dikualifikasi dengan memeriksa pemasangan dan suplai listrik, menguji alarm dan sistem cadangan, lalu memetakan suhu di berbagai rak saat kosong dan saat terisi. Hasilnya menunjukkan rak mana yang terlalu dingin dekat pendingin dan mana yang hangat dekat pintu. Vaksin yang peka beku tidak diletakkan di titik terdingin. Termometer pencatat dikalibrasi dan dibaca pada jadwal tertentu.

## Validasi proses

**Validasi proses** membuktikan proses menghasilkan produk bermutu secara konsisten. Bentuk prospektif dilakukan sebelum produk dipasarkan, sedangkan konkuren dilakukan saat produksi karena alasan khusus. Sesudahnya proses terus dipantau dalam verifikasi berkelanjutan.

```visual
{"id": "vp", "jenis": "banding", "judul": "Jenis validasi proses", "baris": ["Waktu", "Catatan"], "panel": [{"judul": "Prospektif", "nilai": ["sebelum pasar", "paling dianjurkan"], "nada": "good"}, {"judul": "Konkuren", "nilai": ["saat produksi", "alasan khusus"], "nada": "warn"}, {"judul": "Verifikasi berkelanjutan", "nilai": ["sepanjang siklus", "pantau tren"], "nada": "info"}]}
```

Sebelum membuktikan, tim menetapkan **atribut mutu kritis** produk dan **parameter proses kritis** yang memengaruhinya.

```visual
{"id": "parameter", "jenis": "pohon", "judul": "Algoritma: apakah parameter kritis?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Memengaruhi mutu kritis bila berubah?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Parameter proses kritis", "alasan": "Kendalikan dan pantau.", "nada": "bad"}, "c": {"hasil": "Bukan kritis", "alasan": "Tetap dicatat bila perlu.", "nada": "good"}}}
```

Kemampuan proses dapat dinilai secara statistik dari sebaran hasil dibanding batas.

```visual
{"id": "cpk", "jenis": "kalkulator", "judul": "Kemampuan proses", "input": [{"k": "u", "l": "Batas atas", "v": 105, "u": "%"}, {"k": "l", "l": "Batas bawah", "v": 95, "u": "%"}, {"k": "m", "l": "Rata-rata", "v": 100, "u": "%"}, {"k": "s", "l": "Simpangan baku", "v": 1.25, "u": "%"}], "langkah": [], "hasil": {"l": "Cpk", "f": "min(u-m,m-l)/(3*s)", "u": "", "catatan": "Di atas 1,33 sering dianggap cukup."}, "contoh": [{"nama": "s 2", "nilai": {"s": 2}}]}
```

Jumlah bets yang dipakai untuk validasi awal sering tiga, tetapi angka itu bukan sihir. Yang penting adalah cukup untuk menunjukkan konsistensi, dengan alasan yang didokumentasikan. Pendekatan modern menekankan pemahaman proses sejak pengembangan, pembuktian pada tahap kualifikasi, lalu pemantauan selama produksi.

Atribut mutu kritis untuk tablet misalnya kadar, keseragaman kandungan, disolusi, dan kemurnian. Parameter proses yang mungkin kritis antara lain lama pencampuran, kadar air granul, dan gaya kempa. Hubungan keduanya ditelusuri lewat percobaan yang dirancang, bukan coba-coba di bets produksi.

Peta kendali menempatkan hasil tiap bets terhadap garis rata-rata dan batas. Pola seperti beberapa titik berurutan di satu sisi rata-rata memberi peringatan sebelum ada hasil yang gagal.

Proses yang tervalidasi tetap dapat bergeser seiring waktu: keausan alat, variasi bahan dari pemasok, pergantian operator, atau perubahan lingkungan. Karena itu data tiap bets dikumpulkan dan dianalisis, bukan hanya dinilai lulus atau gagal. Bila sebaran membesar atau rata-rata bergerak, ditelusuri sebelum produk tidak memenuhi syarat.

Kemampuan proses yang rendah berarti sebaran hasil hampir menyentuh batas. Menambah pengujian tidak memperbaiki proses seperti itu; yang diperlukan adalah mengurangi sumber variasi, misalnya dengan mengendalikan ukuran partikel bahan atau lama pencampuran.

Sampel yang dipakai dalam validasi proses sering lebih banyak daripada pengujian rutin, misalnya dari beberapa posisi dalam pencampur dan beberapa waktu selama pengempaan. Tujuannya memetakan sebaran: apakah ada titik mati dalam pencampur, atau apakah bagian akhir bets berbeda karena segregasi. Temuan seperti itu dipakai menyesuaikan proses sebelum diproduksi secara rutin.

Hasil validasi menjadi dasar parameter yang tertulis pada catatan bets induk. Operator tidak boleh mengubah parameter itu tanpa melalui kendali perubahan.

## Validasi pembersihan

Peralatan yang dipakai bergantian harus dibersihkan sampai sisa zat sebelumnya, bahan pembersih, dan mikroba berada di bawah batas aman. **Tampak bersih** saja tidak cukup.

```visual
{"id": "bersih", "jenis": "tahap", "judul": "Validasi pembersihan", "tahap": [{"label": "1", "judul": "Tetapkan batas", "nada": "info", "butir": ["sisa maksimum"]}, {"label": "2", "judul": "Pilih lokasi sulit", "nada": "warn", "butir": ["titik uji"]}, {"label": "3", "judul": "Uji swab atau bilas", "nada": "info", "butir": ["metode tervalidasi"]}, {"label": "4", "judul": "Simpulkan", "nada": "good", "butir": ["memenuhi"]}]}
```

Pengambilan sampel dilakukan dengan usap permukaan atau air bilasan. Usap menilai tempat tertentu, sedangkan bilasan menjangkau bagian yang sulit dijangkau.

```visual
{"id": "swab", "jenis": "skema", "judul": "Dua cara ambil sampel", "panel": [{"judul": "Swab", "svg": "<svg viewBox=\"0 0 360 130\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Permukaan alat.\"><rect x=\"90\" y=\"20\" width=\"180\" height=\"80\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Luas usap terukur.\"><rect x=\"150\" y=\"40\" width=\"60\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"122.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">usap luas tertentu</text></svg>", "tab": "Swab", "nada": "good", "butir": ["Langsung"]}, {"judul": "Bilas", "svg": "<svg viewBox=\"0 0 360 130\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Alat dibilas.\"><rect x=\"120\" y=\"10\" width=\"120\" height=\"90\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Cairan bilas ditampung.\"><rect x=\"160\" y=\"105\" width=\"40\" height=\"20\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"122.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tampung air bilas</text></svg>", "tab": "Bilas", "nada": "info", "butir": ["Menjangkau sulit"]}]}
```

```visual
{"id": "maco", "jenis": "kalkulator", "judul": "Batas per luas permukaan", "input": [{"k": "a", "l": "Sisa maksimum", "v": 100, "u": "mg"}, {"k": "l", "l": "Luas alat", "v": 20000, "u": "cm2"}, {"k": "s", "l": "Luas swab", "v": 100, "u": "cm2"}], "langkah": [], "hasil": {"l": "Per swab", "f": "a/l*s", "u": "mg", "catatan": "Sisa yang boleh pada satu usapan."}, "contoh": [{"nama": "luas 40000", "nilai": {"l": 40000}}]}
```

Sebelum dipakai, cara pengambilan sampel harus dibuktikan mampu mengambil kembali zat yang sengaja ditambahkan.

```visual
{"id": "recovery", "jenis": "kalkulator", "judul": "Perolehan kembali swab", "input": [{"k": "h", "l": "Terukur", "v": 0.4, "u": "mg"}, {"k": "t", "l": "Ditambahkan", "v": 0.5, "u": "mg"}], "langkah": [], "hasil": {"l": "Perolehan", "f": "h/t*100", "u": "%", "catatan": "Koreksi hasil bila perlu."}, "contoh": [{"nama": "0,45", "nilai": {"h": 0.45}}]}
```

Batas sisa ditetapkan dengan dasar yang dapat dipertanggungjawabkan, misalnya berdasarkan data toksikologi atau sebagian kecil dosis terapi, disertai batas visual dan batas mikroba. Zat yang sangat sensitizer atau sangat toksik memiliki batas jauh lebih ketat atau dipisahkan fasilitasnya.

Lokasi pengambilan sampel dipilih pada titik paling sulit dibersihkan, seperti sudut, sambungan, dan katup. Waktu tunggu antara pemakaian dan pembersihan, serta lama alat bersih boleh disimpan, juga perlu ditetapkan karena sisa yang mengering lebih sulit hilang dan permukaan bersih dapat tercemar kembali.

Perolehan kembali pada cara usap dan bilas diperiksa dengan sengaja menambahkan zat dalam jumlah diketahui pada potongan bahan yang sama dengan permukaan alat, lalu mengambilnya dengan cara yang akan dipakai. Bila hanya sebagian yang terambil, hasil sampel dikoreksi atau cara pengambilan diperbaiki. Zat yang mudah terurai dan yang sangat lengket memerlukan perhatian khusus.

Pemakaian kembali alat untuk berbagai produk dapat disederhanakan dengan memilih kasus terburuk, misalnya produk paling sukar larut atau paling toksik. Bila kasus terburuk berhasil dibersihkan, produk yang lebih mudah umumnya tercakup, dengan alasan yang didokumentasikan.

Metode analisis untuk menguji sisa pembersihan juga harus cukup peka. Bila batas sisa sangat kecil tetapi metode tidak mampu mendeteksinya, hasil "tidak terdeteksi" tidak berarti apa-apa. Batas kuantitasi metode harus berada di bawah batas penerimaan. Metode nonspesifik, seperti karbon organik total, dapat dipakai bila alasannya kuat karena mendeteksi sisa organik apa pun.

## Validasi metode

Metode analisis yang dipakai untuk memutuskan mutu harus dibuktikan andal. **Spesifisitas** menjawab apakah yang diukur hanya zat sasaran. **Akurasi** adalah kedekatan dengan nilai benar. **Presisi** adalah kedekatan hasil pengulangan. **Linearitas** menunjukkan respons sebanding kadar dalam suatu rentang.

```visual
{"id": "vm", "jenis": "banding", "judul": "Parameter validasi metode", "baris": ["Menjawab"], "panel": [{"judul": "Spesifisitas", "nilai": ["hanya zat sasaran?"], "nada": "info"}, {"judul": "Akurasi", "nilai": ["dekat nilai benar?"], "nada": "good"}, {"judul": "Presisi", "nilai": ["hasil ulang dekat?"], "nada": "good"}]}
```

```visual
{"id": "lin", "jenis": "skema", "judul": "Linearitas dan presisi", "panel": [{"judul": "Linear", "svg": "<svg viewBox=\"0 0 360 178\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Grafik respons terhadap kadar.\"><rect x=\"50\" y=\"10\" width=\"270\" height=\"140\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Titik kalibrasi.\"><ellipse cx=\"70\" cy=\"130\" rx=\"10\" ry=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Titik kalibrasi.\"><ellipse cx=\"130\" cy=\"105\" rx=\"10\" ry=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Titik kalibrasi.\"><ellipse cx=\"190\" cy=\"80\" rx=\"10\" ry=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Titik kalibrasi.\"><ellipse cx=\"250\" cy=\"55\" rx=\"10\" ry=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Titik kalibrasi.\"><ellipse cx=\"300\" cy=\"35\" rx=\"10\" ry=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"185\" y=\"168.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">respons naik sebanding kadar</text></svg>", "tab": "Linear", "nada": "good", "butir": ["Sebanding"]}, {"judul": "Sebaran", "svg": "<svg viewBox=\"0 0 360 130\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Hasil ulang.\"><ellipse cx=\"140\" cy=\"60\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Hasil ulang.\"><ellipse cx=\"165\" cy=\"60\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Hasil ulang.\"><ellipse cx=\"180\" cy=\"60\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Hasil ulang.\"><ellipse cx=\"195\" cy=\"60\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Hasil ulang.\"><ellipse cx=\"220\" cy=\"60\" rx=\"14\" ry=\"14\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"122.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">hasil menyebar sempit</text></svg>", "tab": "Presisi", "nada": "info", "butir": ["Presisi"]}]}
```

```visual
{"id": "akurasi", "jenis": "kalkulator", "judul": "Perolehan kembali akurasi", "input": [{"k": "d", "l": "Kadar ditemukan", "v": 49.5, "u": "mg"}, {"k": "t", "l": "Kadar ditambahkan", "v": 50, "u": "mg"}], "langkah": [], "hasil": {"l": "Perolehan", "f": "d/t*100", "u": "%", "catatan": "Dekat 100% menandakan akurat."}, "contoh": [{"nama": "51", "nilai": {"d": 51}}]}
```

```visual
{"id": "rsd", "jenis": "kalkulator", "judul": "Simpangan baku relatif", "input": [{"k": "s", "l": "Simpangan baku", "v": 0.8, "u": ""}, {"k": "x", "l": "Rata-rata", "v": 100, "u": ""}], "langkah": [], "hasil": {"l": "RSD", "f": "s/x*100", "u": "%", "catatan": "Makin kecil makin presisi."}, "contoh": [{"nama": "s 2", "nilai": {"s": 2}}]}
```

**Batas deteksi** adalah kadar terkecil yang dapat dikenali, sedangkan **batas kuantitasi** adalah kadar terkecil yang dapat diukur dengan andal. **Ketegaran** menilai apakah hasil tahan terhadap perubahan kecil pada kondisi.

Metode yang tercantum di farmakope biasanya tidak perlu divalidasi ulang penuh, melainkan diverifikasi kesesuaiannya di laboratorium pemakai. Metode baru buatan sendiri memerlukan validasi penuh. Saat metode dipindahkan ke laboratorium lain, dilakukan alih metode yang membandingkan hasil keduanya.

Uji kesesuaian sistem dijalankan sebelum setiap sekuens analisis, misalnya memeriksa resolusi puncak dan presisi injeksi. Bila gagal, hasil sampel pada sekuens itu tidak dipakai.

Akurasi dan presisi tidak sama. Metode bisa presisi tetapi tidak akurat bila selalu memberi hasil yang sama-sama meleset, misalnya karena standar salah timbang. Metode bisa akurat secara rata-rata tetapi tidak presisi bila hasilnya tersebar lebar. Keduanya harus memenuhi kriteria.

Spesifisitas diuji dengan memasukkan zat pengganggu yang mungkin hadir, seperti eksipien dan hasil urai, lalu memastikan respons zat sasaran tidak dipengaruhi. Untuk uji stabilitas, metode harus mampu memisahkan zat utuh dari produk degradasinya.

```visual
{"id": "vm2", "jenis": "banding", "judul": "Rentang kerja metode", "baris": ["Menjawab"], "panel": [{"judul": "Linearitas", "nilai": ["sebanding kadar?"], "nada": "warn"}, {"judul": "LOD-LOQ", "nilai": ["batas terkecil?"], "nada": "info"}, {"judul": "Ketegaran", "nilai": ["tahan variasi?"], "nada": "good"}]}
```

Parameter yang dinilai disesuaikan dengan tujuan metode. Uji identitas terutama menuntut spesifisitas. Uji kadar menuntut akurasi, presisi, linearitas, dan rentang. Uji pengotor berkadar rendah tambahan menuntut batas deteksi atau kuantitasi. Memvalidasi parameter yang tidak relevan membuang waktu, sedangkan melewatkan yang relevan meninggalkan celah.

Presisi dibagi menjadi keterulangan pada satu hari oleh satu analis, dan presisi antara yang melibatkan hari, analis, atau alat berbeda di laboratorium yang sama. Perbandingan antar laboratorium disebut reproduksibilitas.

## Pengendalian perubahan

**Pengendalian perubahan** adalah proses resmi untuk menilai, menyetujui, menerapkan, dan meninjau perubahan yang dapat memengaruhi mutu. Perubahan yang diusulkan dinilai dampaknya sebelum dijalankan.

```visual
{"id": "ubah", "jenis": "alur", "judul": "Kendali perubahan", "langkah": [{"t": "Usul", "d": "alasan", "nada": "info"}, {"t": "Nilai", "d": "risiko dan dampak", "nada": "warn"}, {"t": "Setujui", "d": "mutu", "nada": "warn"}, {"t": "Jalankan", "d": "dilatih", "nada": "info"}, {"t": "Tinjau", "d": "efektif?", "nada": "good"}]}
```

```visual
{"id": "ubah_pohon", "jenis": "pohon", "judul": "Algoritma: perlu validasi ulang?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Perubahan menyentuh mutu kritis?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Validasi ulang atau tambahan", "alasan": "Sesuai hasil penilaian risiko.", "nada": "bad"}, "c": {"hasil": "Dokumentasikan penilaian", "alasan": "Tetap tercatat.", "nada": "good"}}}
```

```visual
{"id": "revalid", "jenis": "banding", "judul": "Pemicu kaji ulang", "baris": ["Contoh"], "panel": [{"judul": "Alat baru", "nilai": ["mesin pengganti"], "nada": "warn"}, {"judul": "Bahan baru", "nilai": ["pemasok lain"], "nada": "warn"}, {"judul": "Tren buruk", "nilai": ["penyimpangan berulang"], "nada": "bad"}]}
```

```visual
{"id": "pasangan", "jenis": "pasangan", "judul": "Pasangkan", "pasangan": [{"a": "IQ", "b": "pemasangan"}, {"a": "PQ", "b": "kinerja nyata"}, {"a": "Swab", "b": "sisa permukaan"}, {"a": "RSD", "b": "presisi"}, {"a": "Kendali perubahan", "b": "nilai sebelum ubah"}]}
```

> [!klinis] Kembali ke kasus
> Mesin baru perlu IQ, OQ, dan PQ sebelum dipakai rutin. Bersih harus dibuktikan dengan uji sisa. Penggantian pemasok bahan pengisi adalah perubahan yang harus dinilai dan mungkin divalidasi ulang.

> [!warning] Kriteria
> Ditetapkan sebelum pengujian, bukan sesudah melihat hasil.

> [!tip] Urutan
> DQ, IQ, OQ, PQ.

Perubahan darurat pun tetap dicatat dan dinilai, hanya waktunya yang diperpendek. Sesudah perubahan diterapkan, hasil bets berikutnya dipantau untuk memastikan tidak ada efek yang tidak diinginkan. Perubahan yang memengaruhi izin edar juga perlu dilaporkan atau disetujui otoritas sebelum berlaku.

Penilaian perubahan sebaiknya melibatkan beberapa bidang: produksi, mutu, teknik, regulasi, dan bila perlu pengembangan. Satu sudut pandang sering melewatkan dampak di tempat lain, misalnya perubahan kemasan yang memengaruhi stabilitas atau penandaan.

Perubahan kecil yang tampak sepele, seperti mengganti merek tisu pembersih atau menggeser letak rak di ruang dingin, dapat memengaruhi hasil pembersihan atau sebaran suhu. Penilaian tidak harus berat untuk hal kecil, tetapi tetap harus ada jejaknya. Catatan itu memungkinkan penelusuran bila kemudian muncul masalah.

Hasil penilaian perubahan menentukan tindak lanjutnya: cukup dokumentasi, perlu uji tambahan, perlu validasi ulang, atau perlu penambahan data stabilitas. Perubahan formula atau lokasi produksi biasanya termasuk yang berdampak besar dan memerlukan bukti bahwa produk tetap setara.

Semua bukti yang dikumpulkan perlu disimpan dan dapat ditemukan kembali. Laporan validasi menjelaskan apa yang diuji, hasilnya, penyimpangan yang terjadi, penilaian dampaknya, dan kesimpulan apakah sistem layak dipakai. Laporan yang hanya berisi tanda centang tanpa data tidak dapat dinilai ulang oleh orang lain. Bila kelak ada keluhan, laporan itu membantu menjawab apakah proses sebenarnya sudah dibuktikan pada kondisi yang sama dengan saat masalah muncul.

Validasi juga bukan alat untuk membenarkan proses yang buruk. Bila pembuktian berulang kali gagal, yang diperbaiki adalah prosesnya, bukan kriterianya. Keputusan untuk mendesain ulang formula, mengganti alat, atau menambah pengendalian adalah hasil wajar dari validasi yang jujur dan menunjukkan sistem mutu bekerja sebagaimana mestinya.

## Sudut Dokter

Dokter tidak melakukan validasi, tetapi merasakannya dalam kepercayaan bahwa dua bets obat yang sama berperilaku sama. Bila pasien yang sebelumnya terkontrol mendadak berubah respons setelah ganti bets atau produk, pertimbangkan mutu dan bioekuivalensi sebagai salah satu kemungkinan dan laporkan.

Informasi itu berguna bagi industri dan badan pengawas. Sertakan nama produk, nomor bets, waktu mulai, obat lain yang dipakai, dan perubahan cara minum, agar laporan dapat ditelusuri dengan tepat.

Dalam komunikasi dengan pasien, hindari menyimpulkan bahwa produk bermutu buruk tanpa pemeriksaan. Sampaikan bahwa keluhan dicatat dan akan diselidiki.

Pertanyaan yang baik saat menghadapi klaim mutu adalah: apa yang diuji, pada kondisi apa, dengan kriteria apa, dan kapan terakhir kali ditinjau. Jawaban yang jelas menunjukkan pembuktian sungguh dilakukan, sedangkan jawaban yang samar layak ditelusuri lebih jauh. Kebiasaan bertanya ini berguna bagi siapa pun yang menerima, menyimpan, atau menyerahkan obat, sebab setiap mata rantai ikut menjaga mutu sampai ke pasien dan memastikan bukti yang tersedia tidak berhenti sebagai arsip di rak tanpa pernah dibaca kembali.

## Sudut Apoteker

Apoteker menyusun protokol, menetapkan kriteria, menilai hasil, dan menyetujui perubahan. Di rumah sakit, prinsipnya dipakai untuk memvalidasi teknik aseptik, lemari pendingin vaksin, dan alat ukur sederhana.

Di apotek peracikan, apoteker dapat memastikan timbangan diverifikasi harian, lemari pendingin dipantau suhunya, dan prosedur peracikan diuji pada formula yang sering dibuat, misalnya dengan memeriksa keseragaman serbuk bagi.

Kemampuan membaca laporan validasi juga berguna saat memilih pemasok atau alat: minta protokol, kriteria, dan data, bukan hanya pernyataan bahwa sudah tervalidasi.

## Pola kasus high-yield {highyield}

- Terpasang sesuai: IQ.
- Konsisten pada bahan nyata: PQ.
- Tampak bersih: tidak cukup.
- Pengulangan dekat: presisi.
- Dekat nilai benar: akurasi.
- Ganti pemasok: kendali perubahan.

## Flashcard {kartu}

- [kualifikasi alat] Apa singkatan kualifikasi rancangan alat? :: DQ atau desain
- [kualifikasi alat] Apa dibuktikan pada kualifikasi instalasi? :: Terpasang sesuai spesifikasi
- [kualifikasi alat] Apa dibuktikan pada kualifikasi operasional? :: Bekerja dalam rentang
- [kualifikasi alat] Apa dibuktikan pada kualifikasi kinerja? :: Hasil konsisten nyata
- [kualifikasi alat] Apa prasyarat alat ukur saat kualifikasi? :: Sudah terkalibrasi
- [kualifikasi alat] Apa urutan lazim kualifikasi alat? :: DQ IQ OQ PQ
- [kualifikasi alat] Apa dipakai membimbing pelaksanaan kualifikasi? :: Protokol disetujui
- [kualifikasi alat] Apa dibuat setelah pengujian selesai? :: Laporan kesimpulan
- [validasi proses] Apa dibuktikan pada validasi proses? :: Konsistensi mutu produk
- [validasi proses] Apa bentuk validasi sebelum dipasarkan? :: Validasi prospektif
- [validasi proses] Apa arti parameter proses kritis? :: Memengaruhi mutu kritis
- [validasi proses] Apa disebut mutu yang harus dijaga? :: Atribut mutu kritis
- [validasi proses] Apa dilakukan sesudah validasi awal? :: Verifikasi berkelanjutan
- [validasi proses] Apa indeks kemampuan proses statistik? :: Indeks Cpk
- [validasi proses] Kapan validasi konkuren dapat diterima? :: Alasan khusus kuat
- [validasi pembersihan] Apakah tampak bersih sudah cukup? :: Tidak cukup
- [validasi pembersihan] Sebutkan dua cara mengambil sampel sisa! :: Usap dan bilas
- [validasi pembersihan] Apa diuji pada perolehan kembali swab? :: Kemampuan mengambil zat
- [validasi pembersihan] Mengapa titik sulit dipilih sebagai uji? :: Kasus terburuk
- [validasi pembersihan] Apa yang harus di bawah batas? :: Sisa zat mikroba
- [validasi pembersihan] Apa kepanjangan sisa maksimum dibawa? :: MACO saja
- [validasi pembersihan] Kapan pembersihan divalidasi ulang dalam validasi? :: Saat ada perubahan
- [validasi metode] Apa arti akurasi suatu metode? :: Dekat nilai benar
- [validasi metode] Apa arti presisi suatu metode? :: Pengulangan berdekatan
- [validasi metode] Apa arti spesifisitas suatu metode? :: Hanya zat sasaran
- [validasi metode] Apa arti linearitas suatu metode? :: Respons sebanding kadar
- [validasi metode] Apa batas kadar terkecil terdeteksi? :: LOD batas deteksi
- [validasi metode] Apa batas kadar terkecil terukur? :: LOQ batas kuantitasi
- [validasi metode] Apa ukuran presisi yang lazim? :: Simpangan baku relatif
- [validasi metode] Apa arti ketegaran metode analisis? :: Tahan perubahan kecil
- [pengendalian perubahan] Apa dilakukan sebelum perubahan dijalankan? :: Dinilai dan disetujui
- [pengendalian perubahan] Sebutkan contoh pemicu validasi ulang! :: Alat bahan baru
- [pengendalian perubahan] Apa dinilai pada usul perubahan? :: Risiko dan dampak
- [pengendalian perubahan] Apa dilakukan setelah perubahan diterapkan? :: Tinjau efektivitas
- [pengendalian perubahan] Siapa menyetujui perubahan mutu dalam validasi? :: Bagian mutu
- [pengendalian perubahan] Apa disertakan saat perubahan berlaku? :: Pelatihan petugas
- [kualifikasi alat] Apa dilakukan alat setelah dipindah? :: Kualifikasi ulang dinilai
- [validasi proses] Apa fungsi peta kendali proses? :: Memantau tren variasi
- [validasi metode] Apa dipakai mengukur akurasi praktis? :: Perolehan kembali
- [validasi pembersihan] Apa dipantau selain sisa zat aktif? :: Pembersih dan mikroba
