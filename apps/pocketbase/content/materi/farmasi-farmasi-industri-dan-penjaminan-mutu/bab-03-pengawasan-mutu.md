<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menyusun cara pengambilan sampel yang mewakili.
- Membaca spesifikasi dan menilai hasil uji.
- Menangani hasil di luar spesifikasi.
- Memahami stabilitas on-going.
- Memahami pelulusan produk dan verifikasi penimbangan.

## Kasus pembuka

Petugas mengambil sampel hanya dari drum paling depan. Hasil kadar tablet 88% sedangkan syarat 90 sampai 110 persen, lalu analis menguji ulang sampai keluar angka 95. Apa yang salah dan apa yang seharusnya dilakukan?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Isi bab", "akar": {"t": "Pengawasan mutu", "d": "uji dan putuskan", "anak": [{"t": "Sampel", "d": "wakil", "anak": [{"t": "Rencana"}, {"t": "Cara"}]}, {"t": "Uji", "d": "banding", "anak": [{"t": "Spesifikasi"}]}, {"t": "Menyimpang", "d": "selidiki", "anak": [{"t": "OOS"}]}, {"t": "Lanjut", "d": "pantau", "anak": [{"t": "Stabilitas"}, {"t": "Rilis"}]}]}}
```

**Pengawasan mutu** (QC) menyangkut pengambilan sampel, spesifikasi, pengujian, serta organisasi dan prosedur pelulusan, sehingga bahan atau produk tidak dipakai atau dijual sebelum mutunya dinilai memenuhi syarat. Pengawasan mutu tidak hanya terbatas pada laboratorium; ia ikut dalam keputusan yang menyangkut mutu.

```visual
{"id": "alur", "jenis": "alur", "judul": "Perjalanan sampel", "langkah": [{"t": "Ambil", "d": "sesuai rencana", "nada": "info"}, {"t": "Label", "d": "identitas", "nada": "info"}, {"t": "Uji", "d": "metode sah", "nada": "warn"}, {"t": "Bandingkan", "d": "spesifikasi", "nada": "warn"}, {"t": "Putuskan", "d": "lulus/tolak", "nada": "good"}]}
```

Perbedaan pengawasan mutu dengan pemastian mutu perlu jelas. Pengawasan mutu mengerjakan pengambilan sampel, pengujian, dan penilaian hasil terhadap spesifikasi. Pemastian mutu menjaga sistem yang membuat pengawasan itu dapat dipercaya, termasuk prosedur, pelatihan, dan pengendalian perubahan. Keduanya saling membutuhkan: pengujian tanpa sistem menghasilkan angka yang tidak dapat ditelusuri, sistem tanpa pengujian tidak punya bukti.

Laboratorium pengawasan mutu terpisah secara fisik dari area produksi, memiliki alat terkalibrasi, standar pembanding, metode tervalidasi, dan dokumen yang dikendalikan. Setiap angka yang dikeluarkan harus dapat ditelusuri sampai ke sampel, alat, pereaksi, dan analisnya.

Keputusan yang dibuat bagian pengawasan mutu berdampak langsung: bahan lulus boleh dipakai, bahan ditolak tidak boleh. Karena itu keputusan harus bersandar pada data yang sah, bukan pada keinginan memenuhi jadwal. Kemandirian bagian ini dari produksi adalah syarat, dan kepalanya memiliki wewenang serta tanggung jawab yang tertulis untuk menyetujui atau menolak bahan, produk antara, dan produk jadi, serta menilai catatan bets.

Pekerjaan pengawasan mutu juga meliputi hal yang tidak selalu terlihat, seperti mengelola sampel pertinggal, menilai pemasok bersama pemastian mutu, menyimpan standar pembanding, mengelola pereaksi, dan memastikan alat diverifikasi sebelum dipakai.

Bayangkan pengawasan mutu sebagai rangkaian pertanyaan. Apakah bahan yang datang benar bahan yang dipesan? Apakah mutunya memenuhi syarat? Apakah proses berjalan dalam batas? Apakah produk jadi sesuai? Apakah tetap sesuai sampai tanggal kedaluwarsa? Setiap pertanyaan punya sampel, metode, dan batas sendiri, dan jawabannya dicatat sehingga orang lain dapat memeriksa jalan penalarannya.

Keterbatasannya sama dengan pada uji sterilitas: pengujian hanya melihat sampel. Itu sebabnya pengambilan sampel yang baik dan pengendalian proses yang kuat saling melengkapi. Mutu tidak diciptakan oleh laboratorium, tetapi laboratorium memberi bukti apakah mutu itu tercapai.

## Pengambilan sampel

Sampel harus **mewakili** bahan yang dinilai. Sampel yang baik tidak dapat memperbaiki proses, tetapi sampel yang buruk dapat membuat keputusan salah. Cara, jumlah, alat, ruang, wadah, dan label ditetapkan dalam prosedur.

```visual
{"id": "rencana", "jenis": "kalkulator", "judul": "Jumlah wadah disampling", "input": [{"k": "n", "l": "Jumlah wadah", "v": 100, "u": "wadah"}], "langkah": [], "hasil": {"l": "Diambil", "f": "ceil(sqrt(n)+1)", "u": "wadah", "catatan": "Contoh aturan akar n tambah 1."}, "contoh": [{"nama": "n 400", "nilai": {"n": 400}}]}
```

Aturan akar jumlah wadah ditambah satu sering dipakai sebagai contoh, tetapi rencana sampling sebenarnya disesuaikan dengan risiko bahan, riwayat pemasok, dan ketentuan yang berlaku. Uji identitas bahan awal bisa memerlukan sampel dari setiap wadah.

```visual
{"id": "wadah_vis", "jenis": "skema", "judul": "Sampel acak dan tidak", "panel": [{"judul": "Tersebar", "svg": "<svg viewBox=\"0 0 360 135\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Wadah bahan.\"><rect x=\"20\" y=\"30\" width=\"44\" height=\"70\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Wadah bahan.\"><rect x=\"72\" y=\"30\" width=\"44\" height=\"70\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Wadah bahan.\"><rect x=\"124\" y=\"30\" width=\"44\" height=\"70\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Wadah bahan.\"><rect x=\"176\" y=\"30\" width=\"44\" height=\"70\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Wadah bahan.\"><rect x=\"228\" y=\"30\" width=\"44\" height=\"70\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Wadah bahan.\"><rect x=\"280\" y=\"30\" width=\"44\" height=\"70\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"125.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kuning = wadah diambil sampel</text></svg>", "tab": "Tersebar", "nada": "good", "butir": ["Mewakili"]}, {"judul": "Dekat pintu", "svg": "<svg viewBox=\"0 0 360 135\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Wadah bahan.\"><rect x=\"20\" y=\"30\" width=\"44\" height=\"70\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Wadah bahan.\"><rect x=\"72\" y=\"30\" width=\"44\" height=\"70\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Wadah bahan.\"><rect x=\"124\" y=\"30\" width=\"44\" height=\"70\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Wadah bahan.\"><rect x=\"176\" y=\"30\" width=\"44\" height=\"70\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Wadah bahan.\"><rect x=\"228\" y=\"30\" width=\"44\" height=\"70\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Wadah bahan.\"><rect x=\"280\" y=\"30\" width=\"44\" height=\"70\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"125.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kuning = wadah diambil sampel</text></svg>", "tab": "Bias", "nada": "bad", "butir": ["Bias"]}]}
```

```visual
{"id": "jenis_sampel", "jenis": "banding", "judul": "Jenis sampel", "baris": ["Tujuan"], "panel": [{"judul": "Bahan awal", "nilai": ["terima atau tolak"], "nada": "info"}, {"judul": "Proses", "nilai": ["kendali saat jalan"], "nada": "warn"}, {"judul": "Produk jadi", "nilai": ["pelulusan"], "nada": "good"}, {"judul": "Pertinggal", "nilai": ["keluhan"], "nada": "info"}]}
```

```visual
{"id": "cara", "jenis": "tahap", "judul": "Cara ambil sampel", "tahap": [{"label": "1", "judul": "Siapkan alat bersih", "nada": "info", "butir": ["steril bila perlu"]}, {"label": "2", "judul": "Buka wadah hati-hati", "nada": "info", "butir": ["hindari cemaran"]}, {"label": "3", "judul": "Ambil", "nada": "warn", "butir": ["dari posisi representatif"]}, {"label": "4", "judul": "Tutup dan label", "nada": "good", "butir": ["catat"]}]}
```

Sampel bahan awal diambil di ruang dengan pengendalian debu sehingga bahan tidak tercemar dan tidak mencemari lingkungan. Alat bersih dan kering dipakai, berbeda untuk bahan berbeda atau dibersihkan dengan cara tervalidasi. Wadah sampel diberi identitas, nomor lot, tanggal, nama petugas, dan asal wadah. Wadah yang dibuka ditutup rapat kembali dan ditandai sudah disampling.

Untuk bahan cair atau serbuk, posisi pengambilan memengaruhi hasil. Serbuk dapat tersegregasi menurut ukuran selama pengangkutan, sehingga pengambilan dari beberapa kedalaman membantu memberikan gambaran yang lebih jujur. Untuk produk jadi, sampel diambil dari awal, tengah, dan akhir jalannya bets.

Rencana sampling menjawab berapa wadah, dari mana, dan seberapa banyak dari tiap wadah. Untuk bahan berisiko tinggi atau pemasok baru, pemeriksaan lebih ketat. Untuk pemasok yang riwayatnya sangat baik dan telah diaudit, penurunan frekuensi dapat dipertimbangkan dengan alasan tertulis, tetapi identitas tetap diperiksa.

Sampel yang diambil harus cukup untuk pengujian, pengujian ulang yang sah, dan penyimpanan pertinggal. Mengambil terlalu sedikit membuat penyelidikan mustahil bila timbul masalah, sedangkan mengambil terlalu banyak membuang bahan.

Untuk bahan yang berbahaya, ruang sampling dan alat pelindung disesuaikan. Sampel zat sensitizer atau sitotoksik ditangani dengan penahan khusus. Sampel mikrobiologi diambil secara aseptik dengan alat steril dan segera dibawa ke laboratorium, karena penundaan dapat mengubah jumlah mikroba.

Catatan pengambilan sampel menyebut jumlah wadah yang dibuka, jumlah yang diambil, keadaan wadah, dan hal yang janggal, misalnya kemasan sobek atau label yang tidak cocok. Temuan seperti itu dilaporkan dan dapat menjadi alasan menolak seluruh kiriman.

Kesalahan saat pengambilan sampel tidak dapat diperbaiki oleh laboratorium yang paling canggih sekalipun. Bila sampel tercemar oleh alat kotor, laboratorium akan menyatakan bahan itu bermasalah padahal tidak. Bila sampel diambil hanya dari bagian yang baik, laboratorium akan meluluskan bahan yang sebenarnya buruk. Keduanya berakibat: yang pertama membuang bahan baik, yang kedua membahayakan pasien. Karena itu pengambilan sampel dikerjakan oleh petugas terlatih yang memahami risiko bahan.

## Spesifikasi dan pengujian

**Spesifikasi** memuat uji, metode, dan batas penerimaan. Sampel dibandingkan dengan batas itu. Spesifikasi tablet misalnya identitas, kadar, disolusi, keseragaman kandungan, pengotor, dan sifat fisik.

```visual
{"id": "spek", "jenis": "banding", "judul": "Isi spesifikasi produk tablet", "baris": ["Menilai"], "panel": [{"judul": "Identitas", "nilai": ["benar zatnya"], "nada": "info"}, {"judul": "Kadar", "nilai": ["jumlah zat"], "nada": "good"}, {"judul": "Disolusi", "nilai": ["pelepasan"], "nada": "warn"}, {"judul": "Keseragaman", "nilai": ["antar unit"], "nada": "warn"}]}
```

```visual
{"id": "kadar", "jenis": "kalkulator", "judul": "Persen kadar label", "input": [{"k": "h", "l": "Ditemukan", "v": 487.5, "u": "mg"}, {"k": "l", "l": "Label", "v": 500, "u": "mg"}], "langkah": [], "hasil": {"l": "Kadar", "f": "h/l*100", "u": "%", "catatan": "Bandingkan dengan rentang spesifikasi."}, "contoh": [{"nama": "525", "nilai": {"h": 525}}]}
```

Alat ukur yang dipakai, seperti timbangan dan alat volumetrik, diverifikasi. Penimbangan dan pengukuran volume bahan diperiksa kebenarannya terhadap target dan toleransi.

```visual
{"id": "timbang", "jenis": "kalkulator", "judul": "Verifikasi penimbangan", "input": [{"k": "t", "l": "Target", "v": 250, "u": "g"}, {"k": "a", "l": "Aktual", "v": 251.5, "u": "g"}], "langkah": [], "hasil": {"l": "Deviasi", "f": "(a-t)/t*100", "u": "%", "catatan": "Bandingkan dengan toleransi."}, "contoh": [{"nama": "248", "nilai": {"a": 248}}]}
```

```visual
{"id": "volume", "jenis": "kalkulator", "judul": "Verifikasi volume", "input": [{"k": "a", "l": "Volume dibaca", "v": 99.4, "u": "mL"}, {"k": "t", "l": "Target", "v": 100, "u": "mL"}], "langkah": [], "hasil": {"l": "Deviasi", "f": "abs(a-t)/t*100", "u": "%", "catatan": "Gunakan alat ukur sesuai."}, "contoh": [{"nama": "101", "nilai": {"a": 101}}]}
```

```visual
{"id": "alat_ukur", "jenis": "banding", "judul": "Alat ukur volume", "baris": ["Ketelitian"], "panel": [{"judul": "Labu takar", "nilai": ["tinggi"], "nada": "good"}, {"judul": "Pipet volume", "nilai": ["tinggi"], "nada": "good"}, {"judul": "Gelas ukur", "nilai": ["sedang"], "nada": "warn"}, {"judul": "Beker", "nilai": ["kasar"], "nada": "bad"}]}
```

Metode uji yang tercantum dalam spesifikasi harus divalidasi atau diverifikasi. Pereaksi diberi tanggal dan batas pakai, larutan standar disiapkan dari bahan pembanding bersertifikat, dan catatan penimbangan disimpan. Perhitungan diperiksa oleh orang kedua, terutama konversi satuan dan faktor pengenceran yang sering menjadi sumber kesalahan.

Verifikasi penimbangan dilakukan sebelum bahan dipakai: nama dan lot bahan, berat yang ditimbang, dan alatnya. Selisih terhadap target dinilai terhadap toleransi yang ditetapkan. Pada pengukuran volume, pemilihan alat menentukan ketelitian; beker tidak dipakai untuk mengukur dosis.

```visual
{"id": "meniskus", "jenis": "skema", "judul": "Membaca gelas ukur", "panel": [{"judul": "Sejajar", "svg": "<svg viewBox=\"0 0 360 130\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Tabung ukur.\"><rect x=\"150\" y=\"10\" width=\"60\" height=\"100\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"125.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">mata sejajar garis bawah</text></svg>", "tab": "Sejajar", "nada": "good", "butir": ["Benar"]}, {"judul": "Dari atas", "svg": "<svg viewBox=\"0 0 360 130\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Tabung ukur.\"><rect x=\"150\" y=\"10\" width=\"60\" height=\"100\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"125.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">terbaca keliru</text></svg>", "tab": "Paralaks", "nada": "bad", "butir": ["Salah"]}]}
```

Batas spesifikasi ditetapkan berdasarkan data pengembangan, pengetahuan stabilitas, dan persyaratan farmakope. Batas yang terlalu longgar membiarkan produk buruk lolos, sedangkan batas yang tidak realistis menimbulkan kegagalan semu. Perubahan batas adalah perubahan yang harus dikendalikan dan sering memerlukan persetujuan regulasi.

Uji disolusi menilai seberapa cepat zat aktif larut dari sediaan dalam media tertentu, sedangkan keseragaman kandungan menilai apakah setiap unit memuat jumlah yang mirip. Keduanya menjawab pertanyaan berbeda: kadar rata-rata yang baik tidak menjamin tiap tablet seragam.

Contoh: tablet berlabel 500 miligram yang rata-ratanya ditemukan 487,5 miligram berkadar 97,5 persen dan memenuhi rentang 90 sampai 110 persen. Bila tablet lain dalam sampel menyimpang jauh, keseragamannya dipersoalkan walau rata-rata baik.

Pengujian identitas bahan awal dapat memakai spektroskopi atau reaksi khas sehingga salah kirim cepat diketahui. Penetapan kadar lazim memakai kromatografi atau spektrofotometri, dan pengujian pengotor memakai metode yang peka serta spesifik. Pengujian fisik, misalnya kekerasan, kerapuhan, waktu hancur, dan bobot, memberi petunjuk perilaku tablet.

Laporan hasil mencantumkan angka dengan pembulatan yang konsisten terhadap batas. Kebiasaan membulatkan ke arah yang menguntungkan, misalnya 89,6 persen menjadi 90 tanpa aturan yang ditetapkan, dapat mengubah keputusan dan tidak dibenarkan.

Standar pembanding disimpan sesuai petunjuk, diberi tanggal terima dan batas pakai, serta penggunaannya dicatat. Standar kerja yang dibuat sendiri dibandingkan dengan standar primer. Pereaksi dan media disiapkan dengan catatan yang memungkinkan hasil ditelusuri ke bahan yang dipakai.

## Hasil di luar spesifikasi

Hasil yang tidak memenuhi batas disebut **hasil di luar spesifikasi** (OOS). Hasil itu tidak boleh diabaikan atau diuji ulang sampai lulus. Investigasi dimulai di laboratorium, lalu diperluas ke produksi bila tidak ada kesalahan laboratorium yang terbukti.

```visual
{"id": "oos", "jenis": "pohon", "judul": "Algoritma: hasil di luar spesifikasi", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Ada kesalahan laboratorium jelas?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Dokumentasikan dan uji ulang sesuai aturan", "alasan": "Alasan harus terbukti.", "nada": "warn"}, "c": {"tanya": "Ada penyimpangan proses?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Tolak atau tahan bets", "alasan": "Cari akar masalah.", "nada": "bad"}, "e": {"hasil": "Lanjut investigasi lengkap", "alasan": "Keputusan mutu.", "nada": "bad"}}}
```

```visual
{"id": "fase", "jenis": "alur", "judul": "Investigasi OOS", "langkah": [{"t": "Fase I", "d": "laboratorium", "nada": "warn"}, {"t": "Fase II", "d": "produksi", "nada": "warn"}, {"t": "Akar sebab", "d": "CAPA", "nada": "bad"}, {"t": "Simpulan", "d": "tertulis", "nada": "good"}]}
```

Selain itu ada **hasil di luar tren** (OOT): masih di dalam batas tetapi menyimpang dari pola biasa. Mendeteksinya memberi kesempatan bertindak sebelum gagal.

```visual
{"id": "oot", "jenis": "pohon", "judul": "Algoritma: tren menurun", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Masih dalam spesifikasi?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"tanya": "Pola menyimpang dari biasa?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "c": {"hasil": "Ini OOS", "alasan": "Investigasi segera.", "nada": "bad"}, "d": {"hasil": "OOT: selidiki dini", "alasan": "Sebelum melewati batas.", "nada": "warn"}, "e": {"hasil": "Lanjut pantau", "alasan": "Catat.", "nada": "good"}}}
```

Tahap laboratorium memeriksa perhitungan, pencatatan, alat, standar, pereaksi, dan cara kerja analis, serta mewawancarai analis selagi ingatan masih segar. Larutan sampel asli disimpan bila masih layak, sehingga dapat diperiksa tanpa membuat ulang. Bila kesalahan jelas terbukti, hasil awal dinyatakan tidak sah dengan alasan tertulis, dan pengujian diulang menurut aturan yang sudah ditetapkan.

Bila tidak ada kesalahan laboratorium, penyelidikan meluas ke pembuatan: catatan bets, peralatan, bahan, pemantauan lingkungan, dan bets lain yang dibuat dengan bahan atau alat yang sama. Keputusan diambil oleh bagian mutu dan dicatat beserta buktinya. Hasil yang tidak disukai tidak boleh dibuang, dirata-ratakan untuk menyamarkan, atau diulang tanpa batas.

Investigasi mempunyai batas waktu agar bets tidak tergantung tanpa keputusan. Laporan menyimpulkan penyebab yang paling didukung bukti, tindakan perbaikan dan pencegahan, dampak terhadap bets lain, dan keputusan terhadap bets yang bersangkutan. Bila penyebab tidak ditemukan, keputusan tetap harus dibuat dengan mempertimbangkan risiko pada pasien.

Mengambil rata-rata hasil lulus dan gagal untuk menghasilkan angka yang tampak memenuhi adalah salah satu pelanggaran integritas data yang paling serius. Demikian pula menjalankan pengujian percobaan diam-diam sebelum pengujian resmi untuk memilih hasil yang disukai.

OOT sering lebih berharga daripada OOS karena datang lebih awal. Contohnya kadar pengotor yang naik pelan antar bets walaupun masih jauh di bawah batas. Bila sebabnya ditemukan, seperti pemasok pereaksi baru atau penyimpanan bahan yang lembap, perbaikan dapat dilakukan sebelum ada bets yang gagal.

Pada tahap penyelidikan, analis tidak perlu takut melaporkan kesalahan sendiri. Kejujuran pada tahap ini mempercepat penemuan sebab, sedangkan menutupi kesalahan membuat penyelidikan mengejar sebab yang salah dan bets yang baik bisa ditolak, atau sebaliknya.

## Stabilitas on-going

Setelah produk dipasarkan, **stabilitas on-going** memantau bets komersial selama masa simpan untuk memastikan produk tetap memenuhi spesifikasi. Hasilnya menjadi bahan tinjauan dan, bila perlu, tindakan.

```visual
{"id": "kondisi", "jenis": "banding", "judul": "Program stabilitas", "baris": ["Fokus"], "panel": [{"judul": "Jangka panjang", "nilai": ["kondisi simpan"], "nada": "good"}, {"judul": "Dipercepat", "nilai": ["perkiraan awal"], "nada": "warn"}, {"judul": "On-going", "nilai": ["bets komersial"], "nada": "info"}]}
```

```visual
{"id": "stab", "jenis": "kalkulator", "judul": "Penurunan kadar per bulan", "input": [{"k": "a", "l": "Kadar awal", "v": 100, "u": "%"}, {"k": "b", "l": "Kadar akhir", "v": 97, "u": "%"}, {"k": "t", "l": "Lama", "v": 6, "u": "bulan"}], "langkah": [], "hasil": {"l": "Laju", "f": "(a-b)/t", "u": "%/bulan", "catatan": "Untuk melihat tren."}, "contoh": [{"nama": "12 bulan", "nilai": {"t": 12}}]}
```

Program stabilitas berkelanjutan mengambil sejumlah bets tiap tahun untuk setiap produk, menyimpannya pada kondisi sesuai label, dan mengujinya pada titik waktu tertentu sampai kedaluwarsa. Bila pada suatu titik hasil mendekati batas, analisis tren membantu memperkirakan apakah produk akan tetap memenuhi sampai akhir masa simpan. Temuan yang membahayakan dapat berujung pemberitahuan otoritas atau penarikan produk.

Lemari stabilitas dipantau suhu dan kelembapannya dengan alarm, dan kejadian penyimpangan kondisi dinilai pengaruhnya pada data.

Kondisi penyimpanan jangka panjang dipilih mengikuti label dan iklim pemasaran. Data dipercepat dengan suhu dan kelembapan lebih tinggi membantu memperkirakan perilaku awal, tetapi tidak menggantikan data jangka panjang. Untuk bets on-going, penambahan data tahunan membentuk gambaran nyata produk di pasar.

Hasil stabilitas yang di luar spesifikasi ditangani seperti OOS lain, ditambah penilaian terhadap bets yang sudah beredar. Tindakan yang mungkin mencakup pemendekan masa simpan, perubahan kondisi penyimpanan, atau penarikan.

Sampel pertinggal berbeda dengan sampel stabilitas. Sampel pertinggal disimpan untuk rujukan atau penyelidikan di kemudian hari, sedangkan sampel stabilitas diuji pada jadwal tertentu untuk menilai perubahan sepanjang waktu. Jumlah keduanya direncanakan sejak produksi agar tidak kekurangan ketika dibutuhkan.

## Pelulusan produk

Produk jadi dirilis oleh pejabat yang berwenang setelah hasil uji memenuhi, catatan bets lengkap dan ditinjau, serta penyimpangan selesai.

```visual
{"id": "rilis", "jenis": "tahap", "judul": "Pelulusan produk", "tahap": [{"label": "1", "judul": "Hasil uji", "nada": "info", "butir": ["memenuhi"]}, {"label": "2", "judul": "Catatan bets", "nada": "info", "butir": ["lengkap"]}, {"label": "3", "judul": "Penyimpangan", "nada": "warn", "butir": ["ditutup"]}, {"label": "4", "judul": "Keputusan", "nada": "good", "butir": ["tertulis"]}]}
```

```visual
{"id": "pasangan", "jenis": "pasangan", "judul": "Pasangkan", "pasangan": [{"a": "OOS", "b": "di luar spesifikasi"}, {"a": "OOT", "b": "tren menyimpang"}, {"a": "Labu takar", "b": "volume teliti"}, {"a": "Sampel pertinggal", "b": "keluhan"}, {"a": "On-going", "b": "bets komersial"}]}
```

> [!klinis] Kembali ke kasus
> Sampel dari drum depan saja tidak mewakili. Menguji ulang sampai lulus melanggar prinsip mutu; hasil 88% adalah OOS yang harus diinvestigasi.

> [!warning] Jangan uji sampai lulus
> Pengulangan hanya dengan alasan yang terbukti dan diatur prosedur.

> [!tip] Urutan investigasi
> Laboratorium dulu, lalu produksi.

Sertifikat analisis merangkum hasil uji terhadap spesifikasi dan menyertai bets. Sertifikat bukan pengganti penilaian: pejabat yang merilis memastikan bahwa data di dalamnya berasal dari pengujian yang sah dan konsisten dengan catatan bets.

Produk yang ditolak dipisahkan dengan jelas dan ditangani menurut prosedur, biasanya dimusnahkan. Pengolahan ulang hanya bila diizinkan dan dinilai risikonya.

```visual
{"id": "sertifikat", "jenis": "banding", "judul": "Isi sertifikat analisis", "baris": ["Contoh"], "panel": [{"judul": "Identitas", "nilai": ["nama, lot"], "nada": "info"}, {"judul": "Hasil", "nilai": ["uji dan batas"], "nada": "good"}, {"judul": "Kesimpulan", "nilai": ["memenuhi atau tidak"], "nada": "warn"}]}
```

Pejabat yang merilis meninjau bahwa sumber data berasal dari sistem yang tervalidasi, seluruh penyimpangan ditutup, dan tidak ada OOS yang belum selesai. Ia menandatangani keputusan, dan tanda tangan itu menjadi jaminan pribadi bahwa bets dibuat dan diuji sesuai ketentuan.

Setelah rilis, produk disalurkan mengikuti rantai pasok dengan pencatatan agar dapat ditarik kembali bila perlu.

Bila keputusannya menolak, alasan ditulis jelas dan pihak terkait diberi tahu. Penolakan yang cepat dan jujur lebih baik daripada mencoba membenarkan bets yang bermasalah, sebab dampak produk buruk pada pasien jauh lebih mahal daripada kerugian bahan.

Arsip hasil uji dan keputusan rilis disimpan cukup lama untuk mencakup masa simpan produk dan sesudahnya. Saat ada pertanyaan bertahun-tahun kemudian, jawabannya ada di catatan, bukan di ingatan orang yang mungkin sudah tidak bekerja di sana.

## Sudut Dokter

Hasil klinis yang tak sesuai harapan kadang berakar pada mutu produk. Laporkan nama, nomor bets, dan waktu agar pengawasan mutu dapat menguji sampel pertinggal dan menelusuri.

Di apotek dan rumah sakit, pengawasan mutu sederhana tetap relevan: memeriksa keseragaman sediaan racikan, menilai organoleptik, mencatat penimbangan, dan memastikan bahan yang dipakai memiliki sertifikat yang sesuai.

Informasi klinis yang lengkap membuat penyelidikan lebih tajam: kapan keluhan muncul, berapa pasien, apa yang berbeda dari biasanya, dan apakah sisa produk masih ada.

Sampaikan keluhan pasien secara lengkap dan jangan menyimpulkan sendiri. Pelaporan efek samping dan keluhan mutu adalah dua jalur yang sering saling melengkapi.

Perlu diingat bahwa pengawasan mutu yang baik tidak berhenti pada meluluskan atau menolak. Data yang terkumpul dari waktu ke waktu menunjukkan pemasok mana yang konsisten, proses mana yang rapuh, dan uji mana yang sering menimbulkan keraguan. Informasi itu dipakai untuk menyesuaikan frekuensi pemeriksaan, memperbaiki metode, atau mengganti pemasok dengan alasan yang terdokumentasi. Dengan demikian laboratorium menjadi sumber pengetahuan bagi seluruh pabrik, bukan sekadar penjaga gerbang di akhir lini yang hanya berkata boleh atau tidak boleh pada satu bets saja tanpa melihat pola di belakangnya.

## Sudut Apoteker

Apoteker pengawasan mutu merancang rencana sampling, memeriksa hasil, memimpin investigasi, dan memutuskan status bahan. Apoteker pelayanan memeriksa bets dan kondisi produk saat penerimaan.

Saat menerima kiriman, apoteker memeriksa kesesuaian nama, kekuatan, nomor bets, tanggal kedaluwarsa, keutuhan kemasan, dan kondisi suhu pengiriman, lalu memisahkan yang meragukan sampai ada keputusan.

Saat menemukan sediaan racikan yang tidak homogen atau berubah warna, apoteker menghentikan penyerahan, menandai, dan menelusuri penyebabnya sebelum membuat ulang.

Peran apoteker di rantai pasok juga menjaga bukti: faktur, catatan suhu, dan nomor bets disimpan sehingga ketika ada penarikan, produk yang terdampak dapat dicari dengan cepat.

## Pola kasus high-yield {highyield}

- Sampel dari drum depan saja: bias.
- OOS: investigasi.
- Tren menyimpang dalam batas: OOT.
- Labu takar lebih teliti daripada beker.
- Stabilitas on-going: bets komersial.
- Rilis: oleh pejabat mutu.

## Flashcard {kartu}

- [pengambilan sampel] Apa syarat utama sampel yang diambil? :: Mewakili seluruh bahan
- [pengambilan sampel] Apa isi label pada sampel? :: Identitas lot tanggal
- [pengambilan sampel] Apa dilakukan bila bahan steril disampling? :: Pakai alat steril
- [pengambilan sampel] Apa dilakukan wadah setelah disampling? :: Tutup dan tandai
- [pengambilan sampel] Apa fungsi sampel pertinggal produk? :: Penyelidikan keluhan
- [pengambilan sampel] Sebutkan contoh aturan sampling wadah! :: Akar n tambah satu
- [pengambilan sampel] Apa risiko sampel hanya dari depan? :: Hasil jadi bias
- [pengambilan sampel] Apa dasar menentukan rencana sampling? :: Risiko dan riwayat
- [spesifikasi dan pengujian] Apa isi suatu spesifikasi mutu? :: Uji metode batas
- [spesifikasi dan pengujian] Uji apa menilai pelepasan zat tablet? :: Uji disolusi
- [spesifikasi dan pengujian] Uji apa memastikan benar zatnya? :: Uji identitas
- [spesifikasi dan pengujian] Alat volume mana paling teliti? :: Labu dan pipet
- [spesifikasi dan pengujian] Bagaimana menghitung persen kadar label? :: Temuan bagi label
- [spesifikasi dan pengujian] Apa dibaca pada meniskus gelas ukur? :: Sejajar mata
- [spesifikasi dan pengujian] Apa diverifikasi pada penimbangan bahan? :: Target dan toleransi
- [spesifikasi dan pengujian] Apa dipakai sebagai pembanding kadar? :: Standar bersertifikat
- [hasil di luar spesifikasi] Apa singkatan hasil di luar spesifikasi? :: OOS saja
- [hasil di luar spesifikasi] Apa dilakukan pertama pada OOS? :: Investigasi laboratorium
- [hasil di luar spesifikasi] Bolehkah diuji sampai hasil lulus? :: Tidak boleh
- [hasil di luar spesifikasi] Apa tahap setelah fase laboratorium? :: Investigasi produksi
- [hasil di luar spesifikasi] Apa arti OOT pada data mutu? :: Menyimpang dari tren
- [hasil di luar spesifikasi] Apa dibutuhkan untuk mengulang uji? :: Alasan terbukti
- [hasil di luar spesifikasi] Apa dicari pada investigasi akhir? :: Akar penyebab
- [hasil di luar spesifikasi] Apa ditahan selama investigasi OOS? :: Bets terkait
- [stabilitas on going] Apa dipantau stabilitas on-going pada pengawasan? :: Bets komersial beredar
- [stabilitas on going] Sampai kapan bets dipantau stabilitasnya? :: Selama masa simpan
- [stabilitas on going] Apa studi untuk perkiraan cepat? :: Uji dipercepat
- [stabilitas on going] Apa dilakukan bila tren menurun? :: Telusuri sebelum gagal
- [stabilitas on going] Apa dibandingkan hasil stabilitas berkala? :: Spesifikasi produk
- [stabilitas on going] Apa dicatat pada lemari stabilitas? :: Suhu dan kelembapan
- [pelulusan produk] Siapa merilis produk jadi pada pengawasan? :: Pejabat mutu berwenang
- [pelulusan produk] Apa syarat rilis selain uji lolos? :: Catatan bets lengkap
- [pelulusan produk] Apa status produk sebelum dirilis? :: Karantina ditahan
- [pelulusan produk] Apa dilakukan penyimpangan sebelum rilis? :: Harus diselesaikan
- [pelulusan produk] Apa bentuk keputusan rilis yang sah? :: Tertulis bertanda tangan
- [pengambilan sampel] Siapa yang boleh mengambil sampel? :: Petugas terlatih
- [spesifikasi dan pengujian] Apa metode yang dipakai harus? :: Sudah tervalidasi
- [hasil di luar spesifikasi] Apa catatan hasil awal boleh dihapus? :: Tidak boleh
- [stabilitas on going] Apa bahan tinjauan dari stabilitas? :: Hasil tiap titik
- [pelulusan produk] Apa dilakukan bila produk ditolak? :: Dipisah dimusnahkan
