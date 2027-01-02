<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menyusun pohon keputusan dan menghitung nilai harapan.
- Menjelaskan prinsip model Markov untuk penyakit kronik.
- Menghitung QALY dari lama dan utilitas.
- Menerapkan diskonto pada biaya dan hasil masa depan.
- Menguji ketahanan kesimpulan dengan analisis sensitivitas.

## Kasus pembuka

Komite ingin tahu apakah obat pencegah stroke layak, padahal manfaatnya baru terasa bertahun-tahun kemudian dan stroke dapat terjadi berulang. Uji klinis hanya berjalan dua tahun.

Bagaimana memperkirakan hasil jangka panjang tanpa menunggu dua puluh tahun?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Model keputusan", "d": "melihat ke depan", "anak": [{"t": "Pohon", "d": "jalur", "anak": [{"t": "Peluang"}]}, {"t": "Markov", "d": "keadaan", "anak": [{"t": "Siklus"}]}, {"t": "QALY", "d": "mutu", "anak": [{"t": "Utilitas"}]}, {"t": "Diskonto", "d": "waktu", "anak": [{"t": "Nilai kini"}]}, {"t": "Sensitif", "d": "uji", "anak": [{"t": "Tornado"}]}]}}
```

Keputusan kesehatan sering berakibat jauh ke depan, sedangkan data studi singkat. **Model keputusan** adalah cara terstruktur menggabungkan peluang, biaya, dan hasil dari berbagai sumber untuk memperkirakan akibat tiap pilihan.

Model bukan ramalan pasti. Ia penyederhanaan yang membuat asumsi terlihat sehingga dapat diperdebatkan dan diuji. Model yang baik jujur tentang apa yang ia tidak tahu.

Cara belajar bab ini paling mudah bila Anda menggambar sendiri. Ambil kertas, tulis satu keputusan di kiri, tarik cabang ke kanan, dan beri angka pada tiap peluang. Begitu gambarnya ada, banyak hal yang terdengar rumit menjadi aritmetika sederhana.

Model juga membantu menggabungkan bukti yang terpisah. Satu studi memberi angka kesembuhan, studi lain memberi peluang efek samping, dan catatan rumah sakit memberi biaya rawat. Tidak satu pun menjawab sendiri, tetapi bersama-sama dapat disusun menjadi perkiraan.

Manfaat lainnya ialah terbukanya perdebatan. Bila dua orang berbeda pendapat tentang suatu obat, model memperlihatkan angka mana yang mereka perselisihkan, sehingga diskusi pindah dari kesan umum ke hal yang bisa diperiksa.

Perlu dibedakan antara model dan kenyataan. Peta kota tidak memuat setiap batu di jalan, tetapi tetap berguna karena memuat jalan utama dan arahnya. Demikian pula model keputusan membuang rincian yang tidak mengubah pilihan dan mempertahankan yang menentukan. Keterampilan pemodel justru terletak pada memilih apa yang dipertahankan.

Lima bagian bab ini disusun mengikuti urutan kerja: dari cara menggambar masalah singkat, lalu masalah panjang, kemudian cara mengukur hasil, cara memperlakukan waktu, dan akhirnya cara menguji apakah jawaban itu bisa dipercaya.

Satu peringatan sejak awal: angka keluaran model terlihat sangat rapi, berdesimal dan meyakinkan, padahal ketelitiannya tidak pernah melebihi ketelitian bahan masuknya. Peluang yang ditebak akan menghasilkan jawaban yang juga tebakan, hanya saja berpakaian lebih rapi. Karena itu asal setiap angka perlu dicatat.

Bila Anda baru pertama kali mengenal model, jangan mengejar kelengkapan. Buatlah yang paling sederhana yang masih menjawab pertanyaan, periksa apakah hasilnya masuk akal, baru tambahkan rincian satu per satu sambil melihat apakah kesimpulan berubah.

Dengan cara itu, setiap penambahan punya alasan yang bisa dijelaskan kepada orang lain, dan model tetap dapat diperiksa dari awal sampai akhir.

## Pohon keputusan

```visual
{"id": "pohon_s", "jenis": "skema", "judul": "Unsur pohon keputusan: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"simpul kotak\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pilihan</text></g><g data-tip=\"simpul bulat\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Peluang</text></g><g data-tip=\"biaya dan efek\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hasil</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga unsur"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"simpul kotak\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pilihan</text></g><g data-tip=\"simpul bulat\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Peluang</text></g><g data-tip=\"biaya dan efek\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hasil</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Keputusan"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"simpul kotak\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pilihan</text></g><g data-tip=\"simpul bulat\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Peluang</text></g><g data-tip=\"biaya dan efek\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hasil</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Peluang"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"simpul kotak\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pilihan</text></g><g data-tip=\"simpul bulat\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Peluang</text></g><g data-tip=\"biaya dan efek\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hasil</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Ujung"]}]}
```

**Pohon keputusan** menggambarkan pilihan sebagai cabang. Simpul kotak menandai keputusan yang kita kendalikan, simpul bulat menandai peluang yang tidak kita kendalikan, dan ujung cabang memuat biaya serta hasil.

```visual
{"id": "langkah", "jenis": "alur", "judul": "Membangun pohon", "langkah": [{"t": "Tentukan keputusan", "d": "", "nada": "info"}, {"t": "Gambar cabang dan peluang", "d": "", "nada": "info"}, {"t": "Isi biaya dan hasil ujung", "d": "", "nada": "warn"}, {"t": "Gulung balik nilai harapan", "d": "", "nada": "good"}]}
```

```visual
{"id": "harapan", "jenis": "pasangan", "judul": "Aturan pohon", "pasangan": [{"a": "Cabang peluang", "b": "jumlahnya satu"}, {"a": "Nilai harapan", "b": "peluang kali nilai"}, {"a": "Gulung balik", "b": "dari kanan ke kiri"}, {"a": "Pilih", "b": "nilai harapan terbaik"}, {"a": "Asumsi", "b": "dari bukti"}]}
```

Peluang pada cabang yang keluar dari satu simpul bulat harus berjumlah satu. **Nilai harapan** diperoleh dengan mengalikan tiap nilai dengan peluangnya lalu menjumlahkan, dikerjakan dari ujung ke pangkal.

```visual
{"id": "kalk_harap", "jenis": "kalkulator", "judul": "Nilai harapan biaya", "input": [{"k": "p", "l": "Peluang sembuh", "v": 80, "u": "persen"}, {"k": "a", "l": "Biaya sembuh", "v": 100, "u": "ribu"}, {"k": "b", "l": "Biaya gagal", "v": 600, "u": "ribu"}], "langkah": [], "hasil": {"l": "Harapan", "f": "(p*a+(100-p)*b)/100", "u": "ribu", "catatan": "Rata-rata berbobot."}, "contoh": [{"nama": "lain", "nilai": {"p": 90, "a": 150, "b": 600}}]}
```

Pohon cocok untuk masalah singkat, misalnya pengobatan infeksi selama satu minggu dengan hasil sembuh atau gagal. Bila cabang bercabang sangat banyak karena kejadian berulang, pohon menjadi tidak praktis.

Contoh: obat A punya peluang sembuh delapan puluh persen dengan biaya seratus ribu bila sembuh dan enam ratus ribu bila gagal karena harus pindah terapi. Nilai harapannya dua ratus ribu. Obat B lebih mahal bila sembuh tetapi peluang sembuhnya sembilan puluh persen, sehingga nilai harapannya dapat dihitung dan dibandingkan dengan cara yang sama.

Efek pun dihitung serupa. Bila yang diukur ialah pasien sembuh, nilai harapan efek adalah peluang sembuh itu sendiri. Dua angka harapan, biaya dan efek, kemudian dipakai menghitung rasio tambahan seperti bab sebelumnya.

Pohon yang terlalu rumit sulit diperiksa. Lebih baik menampilkan jalur penting secara jelas daripada memasukkan setiap kemungkinan kecil yang tidak mengubah keputusan.

Urutan membaca pohon dari kiri ke kanan mengikuti waktu: keputusan dulu, lalu kejadian yang mungkin, lalu akibatnya. Menghitungnya berjalan sebaliknya. Di tiap simpul peluang, ganti seluruh cabang dengan satu angka nilai harapan, lalu lanjut ke simpul sebelumnya sampai tersisa satu angka untuk tiap pilihan.

Untuk memeriksa pekerjaan sendiri, pastikan setiap nilai harapan berada di antara nilai terkecil dan terbesar cabangnya. Bila hasilnya di luar rentang itu, hampir pasti ada salah hitung atau peluang yang tidak berjumlah satu.

Keputusan berdasarkan nilai harapan menganggap pengambil keputusan netral terhadap risiko. Untuk kejadian langka yang sangat berat, sebagian orang memberi bobot lebih, sehingga hasil model tetap perlu ditimbang dengan pertimbangan lain.

Contoh pemakaian sehari-hari ialah memilih antara tes lebih dulu lalu obati yang positif, atau langsung obati semua. Tiap strategi menjadi satu cabang keputusan, hasil tes dan kesembuhan menjadi simpul peluang, dan biaya tes ikut dimasukkan pada cabang yang memakainya.

Selain itu, periksa apakah setiap cabang berakhir pada hasil yang bisa dinilai. Cabang yang menggantung tanpa biaya atau efek membuat nilai harapan salah tanpa terlihat mencolok.

Bila kedua pemeriksaan itu lolos, barulah hasil pohon layak dibawa ke rapat untuk dibahas bersama klinisi dan pengelola anggaran.

## Model Markov

```visual
{"id": "markov_s", "jenis": "skema", "judul": "Keadaan Markov: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"siklus demi siklus\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sehat</text></g><g data-tip=\"bisa kembali\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sakit</text></g><g data-tip=\"menetap\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Meninggal</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga keadaan"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"siklus demi siklus\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sehat</text></g><g data-tip=\"bisa kembali\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sakit</text></g><g data-tip=\"menetap\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Meninggal</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "good", "butir": ["Sehat"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"siklus demi siklus\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sehat</text></g><g data-tip=\"bisa kembali\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sakit</text></g><g data-tip=\"menetap\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Meninggal</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Sakit"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"siklus demi siklus\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sehat</text></g><g data-tip=\"bisa kembali\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sakit</text></g><g data-tip=\"menetap\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Meninggal</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "bad", "butir": ["Meninggal"]}]}
```

**Model Markov** membagi perjalanan penyakit menjadi keadaan yang saling lepas, lalu memindahkan pasien antarkeadaan pada tiap siklus dengan peluang tertentu. Contohnya sehat, pasca stroke, dan meninggal.

```visual
{"id": "siklus", "jenis": "alur", "judul": "Satu siklus Markov", "langkah": [{"t": "Mulai di suatu keadaan", "d": "", "nada": "info"}, {"t": "Pindah sesuai peluang", "d": "", "nada": "info"}, {"t": "Kumpulkan biaya dan QALY", "d": "", "nada": "warn"}, {"t": "Ulang sampai horizon", "d": "", "nada": "good"}]}
```

```visual
{"id": "ciri", "jenis": "pasangan", "judul": "Ciri model Markov", "pasangan": [{"a": "Keadaan", "b": "saling lepas"}, {"a": "Siklus", "b": "lama tetap"}, {"a": "Transisi", "b": "peluang pindah"}, {"a": "Ingatan", "b": "tidak melihat masa lalu"}, {"a": "Menyerap", "b": "tak bisa keluar"}]}
```

Keadaan meninggal bersifat menyerap karena tidak ada jalan keluar. Lama siklus dipilih cukup pendek agar kejadian penting tidak terlewat, misalnya satu bulan atau satu tahun.

Asumsi dasar model ini ialah peluang pindah hanya bergantung pada keadaan saat ini, bukan riwayat sebelumnya. Bila riwayat penting, misalnya stroke kedua lebih mungkin setelah stroke pertama, ditambahkan keadaan tersendiri.

```visual
{"id": "kapan", "jenis": "banding", "judul": "Kapan memakai model apa", "baris": ["Cocok"], "panel": [{"judul": "Pohon keputusan", "nilai": ["kejadian singkat, sekali"], "nada": "info"}, {"judul": "Markov", "nilai": ["penyakit kronik berulang"], "nada": "warn"}, {"judul": "Simulasi individu", "nilai": ["riwayat memengaruhi"], "nada": "good"}]}
```

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Penyakit bisa kambuh berkali-kali selama bertahun-tahun. Model?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Apakah kejadian berulang dan berlangsung lama?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"tanya": "Apakah riwayat pasien memengaruhi peluang?", "opsi": [{"t": "Tidak", "ke": "d"}, {"t": "Ya", "ke": "e"}]}, "c": {"hasil": "Pohon keputusan cukup", "alasan": "Sederhana.", "nada": "good"}, "d": {"hasil": "Model Markov", "alasan": "Keadaan dan siklus.", "nada": "good"}, "e": {"hasil": "Tambah keadaan atau simulasi individu", "alasan": "Ingatan diperlukan.", "nada": "warn"}}}
```

Bayangkan seribu orang mulai dalam keadaan sehat. Pada tahun pertama sebagian tetap sehat, sebagian terkena stroke, dan sedikit meninggal. Pada tahun kedua perpindahan dihitung lagi dari sebaran yang baru. Dengan mengulang ini sampai horizon, diperoleh berapa orang berada di tiap keadaan setiap tahun.

Biaya dan utilitas tiap keadaan dikalikan dengan jumlah orang di dalamnya, lalu dijumlahkan untuk semua siklus. Obat yang menurunkan peluang stroke menggeser sebaran itu, dan selisih totalnya menunjukkan manfaat sekaligus biaya tambahan.

Peluang transisi harus dijumlahkan menjadi satu untuk tiap keadaan asal. Kesalahan kecil di sini menyebabkan orang muncul atau hilang dalam model, sehingga pemeriksaan jumlah adalah kebiasaan baik.

Markov tidak menyimpan cerita pribadi setiap pasien. Dua orang di keadaan pasca stroke diperlakukan sama walaupun satu baru kemarin dan satu sudah lima tahun lalu. Bila perbedaan itu penting, keadaannya dipecah, misalnya tahun pertama pasca stroke dan sesudahnya.

Koreksi setengah siklus sering dipakai karena perpindahan sebenarnya terjadi sepanjang siklus, bukan tepat di ujungnya. Koreksi ini mencegah biaya dan hasil terhitung sedikit terlalu tinggi atau rendah.

Horizon yang terlalu pendek membuat obat pencegahan tampak tidak bermanfaat, sedangkan horizon yang panjang memerlukan asumsi lebih banyak tentang masa yang tidak diamati.

Struktur model sebaiknya disepakati bersama klinisi sebelum angka dimasukkan. Keadaan yang tidak masuk akal secara klinis atau perpindahan yang mustahil, seperti kembali dari meninggal, menunjukkan struktur perlu diperbaiki.

Hasil model Markov biasanya disajikan sebagai biaya total dan QALY total per pasien untuk tiap pilihan, sehingga langsung dapat dipakai pada perhitungan rasio tambahan.

Setelah tahu bagaimana orang berpindah antarkeadaan, pertanyaan berikutnya ialah seberapa bernilai waktu yang dijalani di tiap keadaan itu.

## Utilitas dan QALY

```visual
{"id": "utilitas", "jenis": "banding", "judul": "Nilai utilitas", "baris": ["Contoh"], "panel": [{"judul": "1", "nilai": ["sehat penuh"], "nada": "good"}, {"judul": "Antara", "nilai": ["ada keterbatasan"], "nada": "warn"}, {"judul": "0", "nilai": ["meninggal"], "nada": "bad"}]}
```

**Utilitas** adalah nilai suatu keadaan kesehatan dalam rentang sehat penuh sampai meninggal. **QALY** dihitung dengan mengalikan lama hidup pada suatu keadaan dengan utilitasnya lalu menjumlahkan semua keadaan.

```visual
{"id": "kalk_qaly", "jenis": "kalkulator", "judul": "QALY", "input": [{"k": "t", "l": "Tahun", "v": 8, "u": "tahun"}, {"k": "u", "l": "Utilitas", "v": 75, "u": "persen"}], "langkah": [], "hasil": {"l": "QALY", "f": "t*u/100", "u": "QALY", "catatan": "Tahun kali utilitas."}, "contoh": [{"nama": "lain", "nilai": {"t": 5, "u": 60}}]}
```

```visual
{"id": "ukur", "jenis": "pasangan", "judul": "Cara mengukur utilitas", "pasangan": [{"a": "Kuesioner", "b": "mutu hidup generik"}, {"a": "Tukar waktu", "b": "rela lepas umur"}, {"a": "Taruhan baku", "b": "pilih risiko"}, {"a": "Skala nilai", "b": "tanda di garis"}, {"a": "Sumber", "b": "pasien atau masyarakat"}]}
```

Kuesioner generik menilai dimensi seperti mobilitas, perawatan diri, aktivitas, nyeri, dan cemas. Cara tukar waktu bertanya berapa tahun rela dilepas demi sehat penuh, dan taruhan baku memakai pilihan risiko.

```visual
{"id": "daly", "jenis": "banding", "judul": "QALY dan DALY", "baris": ["Arah"], "panel": [{"judul": "QALY", "nilai": ["tambah sehat, makin besar makin baik"], "nada": "good"}, {"judul": "DALY", "nilai": ["beban penyakit, makin kecil makin baik"], "nada": "warn"}]}
```

**DALY** mengukur beban penyakit berupa tahun sehat yang hilang. Berbeda arahnya dengan QALY, sehingga jangan tertukar.

Contoh: pasien hidup lima tahun dengan utilitas 0,8 lalu tiga tahun dengan utilitas 0,5. QALY totalnya empat ditambah satu koma lima, yaitu lima koma lima. Obat yang menambah satu tahun pada utilitas rendah bisa menambah QALY lebih kecil daripada obat yang memperbaiki mutu tanpa menambah umur.

Utilitas dapat turun karena efek samping obat, bukan hanya karena penyakit. Obat yang memperpanjang umur tetapi menimbulkan mual berat sepanjang waktu perlu dinilai dengan utilitas yang mencerminkan beban itu.

Nilai utilitas dari penelitian di negara lain belum tentu mencerminkan pandangan masyarakat setempat, sehingga sumbernya dicantumkan.

Cara mengukur utilitas menghasilkan angka yang tidak selalu sama. Kuesioner generik praktis dan sering dipakai, tetapi kurang peka pada keluhan khusus suatu penyakit. Kuesioner khusus penyakit lebih peka tetapi sulit dibandingkan lintas penyakit.

Bila pasien dan masyarakat memberi nilai berbeda, perbedaan itu masuk akal: pasien yang sudah beradaptasi sering menilai keadaannya lebih baik daripada orang yang hanya membayangkannya.

Utilitas sementara, misalnya saat demam selama seminggu, berdampak kecil pada QALY karena lamanya singkat. Keadaan menahun dengan utilitas sedikit turun justru dapat menyumbang selisih besar karena berlangsung bertahun-tahun.

Dengan memahami utilitas, angka QALY tidak lagi terasa misterius: ia hanya lama waktu yang diberi bobot menurut seberapa baik hidup dijalani pada waktu tersebut.

Selanjutnya, biaya dan QALY yang muncul di tahun-tahun berbeda perlu disetarakan waktunya sebelum dijumlahkan.

## Diskonto

```visual
{"id": "diskon", "jenis": "alur", "judul": "Mengapa diskonto", "langkah": [{"t": "Nilai sekarang lebih disukai", "d": "", "nada": "info"}, {"t": "Biaya dan hasil tahun depan", "d": "", "nada": "info"}, {"t": "Bagi dengan faktor diskonto", "d": "", "nada": "warn"}, {"t": "Jumlahkan nilai kini", "d": "", "nada": "good"}]}
```

**Diskonto** menyesuaikan biaya dan hasil di masa depan ke nilai sekarang karena orang umumnya lebih menghargai sesuatu yang diterima lebih cepat, dan uang hari ini dapat dimanfaatkan.

```visual
{"id": "kalk_kini", "jenis": "kalkulator", "judul": "Nilai kini satu tahun", "input": [{"k": "n", "l": "Nilai tahun depan", "v": 1050, "u": "ribu"}, {"k": "r", "l": "Laju", "v": 5, "u": "persen"}], "langkah": [], "hasil": {"l": "Nilai kini", "f": "n*100/(100+r)", "u": "ribu", "catatan": "Dibagi satu tambah laju."}, "contoh": [{"nama": "lain", "nilai": {"n": 2060, "r": 3}}]}
```

Rumus nilai kini ialah nilai masa depan dibagi satu tambah laju diskonto dipangkatkan jumlah tahun. Dengan laju lima persen, seribu lima puluh pada tahun depan bernilai seribu sekarang.

```visual
{"id": "laju", "jenis": "banding", "judul": "Laju diskonto", "baris": ["Pengaruh"], "panel": [{"judul": "Nol persen", "nilai": ["masa depan penuh"], "nada": "info"}, {"judul": "Rendah", "nilai": ["sedikit turun"], "nada": "warn"}, {"judul": "Tinggi", "nilai": ["program jangka panjang tampak lemah"], "nada": "bad"}]}
```

Laju diskonto besar membuat program pencegahan yang hasilnya jauh di masa depan tampak kurang bernilai. Karena itu laju yang dipakai disebutkan dan diuji.

Contoh untuk dua tahun: biaya seribu yang muncul dua tahun lagi dengan laju lima persen bernilai kira-kira sembilan ratus tujuh sekarang, karena dibagi satu koma nol lima dua kali. Makin jauh waktunya, makin kecil nilai kininya.

Perdebatan muncul apakah hasil kesehatan harus didiskonto dengan laju yang sama dengan biaya. Banyak pedoman memakai laju sama, tetapi ada yang memakai laju lebih kecil untuk hasil. Yang penting dinyatakan dan diuji.

Tahun pertama umumnya tidak didiskonto karena dianggap sekarang.

Diskonto juga mengingatkan bahwa program yang manfaatnya untuk generasi mendatang, seperti vaksinasi atau pencegahan pada anak, mudah diremehkan oleh laju tinggi. Karena itu beberapa pembuat kebijakan meminta hasil juga disajikan tanpa diskonto sebagai pembanding.

Jangan mencampur harga dari tahun berbeda tanpa penyesuaian sebelum mendiskonto, karena inflasi dan diskonto menjawab dua hal yang berbeda.

Nilai kini dari aliran biaya tahunan diperoleh dengan mendiskonto tiap tahun sesuai jaraknya dari sekarang lalu menjumlahkan semuanya. Karena itu biaya yang sama tiap tahun menyumbang nilai kini yang makin kecil pada tahun-tahun belakang.

Ringkasnya, diskonto tidak menilai apakah masa depan penting, melainkan menetapkan cara yang konsisten untuk membandingkan akibat yang terjadi pada waktu berbeda.

Setelah model selesai dihitung, pekerjaan belum berakhir sampai kita tahu seberapa rapuh jawabannya.

## Analisis sensitivitas

```visual
{"id": "sensitif", "jenis": "pasangan", "judul": "Jenis uji kepekaan", "pasangan": [{"a": "Satu arah", "b": "ubah satu angka"}, {"a": "Dua arah", "b": "ubah dua bersamaan"}, {"a": "Skenario", "b": "paket asumsi"}, {"a": "Probabilistik", "b": "sebaran acak"}, {"a": "Ambang", "b": "titik keputusan berbalik"}]}
```

**Analisis sensitivitas** mengubah asumsi untuk melihat apakah kesimpulan berubah. Bila kesimpulan tetap sama pada rentang yang masuk akal, kita lebih yakin.

```visual
{"id": "tornado", "jenis": "alur", "judul": "Membaca diagram tornado", "langkah": [{"t": "Batang terpanjang di atas", "d": "", "nada": "info"}, {"t": "Parameter paling berpengaruh", "d": "", "nada": "warn"}, {"t": "Cek apakah keputusan berbalik", "d": "", "nada": "bad"}, {"t": "Cari data lebih baik", "d": "", "nada": "good"}]}
```

Analisis satu arah mengubah satu parameter, analisis probabilistik mengambil banyak nilai dari sebaran tiap parameter sekaligus. Hasilnya dapat disajikan sebagai peluang suatu pilihan layak pada berbagai ambang.

Analisis ambang mencari nilai parameter saat keputusan berbalik, misalnya harga obat tertinggi yang masih layak.

> [!klinis] Periksa asumsi
> Model hanya sebaik angka dan struktur di dalamnya. Tanyakan dari mana peluang berasal.

> [!warning] Jangan percaya angka tunggal
> Rasio tanpa rentang ketidakpastian memberi rasa yakin yang palsu.

Selain angka, struktur model juga tidak pasti. Apakah keadaan stroke ringan dan berat dipisah, atau apakah efek obat memudar setelah studi berakhir, dapat mengubah kesimpulan. Menguji struktur yang berbeda sama pentingnya dengan menguji angka.

Hasil sensitivitas yang jujur menyebutkan kapan keputusan berbalik. Informasi itu berguna bagi komite, misalnya sebagai dasar tawar-menawar harga.

Bila ketidakpastian besar dan keputusan mahal, studi tambahan mungkin layak dibiayai sebelum keputusan final.

Cara membaca hasil probabilistik adalah bertanya: dari seluruh percobaan, berapa persen yang menunjukkan obat baru layak pada ambang tertentu. Bila hanya separuh, komite hampir sama saja dengan melempar koin, dan keputusan perlu disertai rencana pengumpulan data.

Analisis skenario berguna untuk pertanyaan yang nyata, misalnya bagaimana bila kepatuhan di rumah hanya enam puluh persen, jauh di bawah uji klinis.

Laporan yang baik menampilkan asumsi dasar dalam satu tabel sehingga pembaca tahu apa yang diubah dan dari mana angkanya.

Rentang yang diuji harus masuk akal dan disebutkan asalnya, misalnya rentang kepercayaan dari studi, bukan angka yang dipilih agar kesimpulan tetap sama.

## Penerapan: kembali ke obat pencegah stroke

Gunakan model Markov dengan keadaan sehat, pasca stroke, dan meninggal, siklus satu tahun, dan horizon panjang. Peluang diambil dari uji klinis dan data kohort, lalu diperpanjang dengan asumsi yang dinyatakan terbuka. Tiap keadaan diberi biaya dan utilitas, hasil diberi diskonto, dan kesimpulan diuji dengan analisis sensitivitas, terutama atas seberapa lama efek obat bertahan.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: obat pencegah stroke", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Obat mencegah stroke sepanjang bertahun-tahun; stroke dapat kambuh. Model?", "opsi": [{"t": "Markov dengan keadaan sehat, pasca stroke, meninggal", "ke": "b"}, {"t": "Pohon sekali jalan untuk sebulan", "ke": "x1"}]}, "x1": {"hasil": "Kurang tepat", "alasan": "Manfaat jangka panjang terlewat.", "nada": "warn"}, "b": {"tanya": "Hasil sangat bergantung peluang stroke dari studi. Langkah?", "opsi": [{"t": "Lakukan analisis sensitivitas", "ke": "c"}, {"t": "Anggap pasti", "ke": "x2"}]}, "x2": {"hasil": "Keliru", "alasan": "Ketidakpastian disembunyikan.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Lihat apakah keputusan bertahan.", "nada": "good"}}}
```

Komite juga dapat meminta versi sederhana model dalam lembar kerja yang bisa diubah, sehingga anggota dapat mencoba sendiri angka lokal dan melihat akibatnya.

Setelah obat dipakai, data nyata tentang kejadian stroke dan efek samping dapat menggantikan asumsi, sehingga model diperbarui dan keputusan ditinjau.

## Sudut Dokter

Dokter menilai apakah keadaan dan perpindahan pada model masuk akal secara klinis serta apakah kelompok pasiennya sesuai.

Dokter juga dapat menunjukkan kelompok pasien yang paling diuntungkan, sehingga model dapat dihitung terpisah untuk mereka.

Dokter dapat pula meminta model disusun ulang bila pedoman terapi berubah dan pembandingnya tidak lagi sama.

## Sudut Apoteker

Apoteker menyiapkan data biaya obat, efek samping, dan kepatuhan, lalu memeriksa asumsi yang paling berpengaruh.

Keduanya menyepakati terlebih dahulu hasil apa yang paling penting bagi pasien, agar model menjawab pertanyaan yang memang ditanyakan.

## Pola kasus high-yield {highyield}

- Pohon: singkat dan sekali; Markov: kronik berulang.
- Peluang cabang berjumlah satu.
- QALY = tahun kali utilitas.
- DALY: beban, makin kecil makin baik.
- Diskonto menurunkan nilai masa depan.
- Sensitivitas menguji ketahanan.

## Flashcard {kartu}

- [pohon keputusan] Apa simpul kotak pada pohon? :: Titik keputusan kita
- [pohon keputusan] Apa simpul bulat pada pohon? :: Titik peluang kejadian
- [pohon keputusan] Apa jumlah peluang satu simpul? :: Harus tepat satu
- [pohon keputusan] Apa cara menghitung nilai harapan? :: Peluang kali nilai
- [pohon keputusan] Apa arah pengerjaan gulung balik? :: Dari ujung pangkal
- [pohon keputusan] Apa masalah yang cocok pohon? :: Kejadian singkat sekali
- [pohon keputusan] Apa isi ujung setiap cabang? :: Biaya dan hasil
- [pohon keputusan] Apa kelemahan pohon kejadian berulang? :: Cabang terlalu banyak
- [model Markov] Apa dipindah pasien tiap siklus? :: Antar keadaan kesehatan
- [model Markov] Apa sifat keadaan meninggal model? :: Keadaan yang menyerap
- [model Markov] Apa asumsi ingatan model Markov? :: Hanya keadaan sekarang
- [model Markov] Apa cara memasukkan riwayat pasien? :: Tambah keadaan baru
- [model Markov] Apa disebut lama satu putaran? :: Siklus model tetap
- [model Markov] Apa penyakit cocok model ini? :: Kronik dan berulang
- [model Markov] Apa dikumpulkan pada setiap siklus? :: Biaya dan QALY
- [model Markov] Apa syarat antar keadaan kesehatan? :: Saling lepas tegas
- [utilitas dan QALY] Apa nilai utilitas sehat penuh? :: Bernilai satu utuh
- [utilitas dan QALY] Apa nilai utilitas saat meninggal? :: Bernilai nol persis
- [utilitas dan QALY] Apa rumus menghitung angka QALY? :: Tahun kali utilitas
- [utilitas dan QALY] Apa cara ukur dengan lepas? :: Tukar waktu hidup
- [utilitas dan QALY] Apa cara ukur memakai risiko? :: Taruhan baku pasien
- [utilitas dan QALY] Apa ukuran beban penyakit hilang? :: DALY tahun hilang
- [utilitas dan QALY] Apa arah baik angka DALY? :: Makin kecil baik
- [utilitas dan QALY] Apa dimensi kuesioner mutu hidup? :: Nyeri dan aktivitas
- [diskonto] Apa tujuan menerapkan diskonto biaya? :: Menuju nilai sekarang
- [diskonto] Apa rumus dasar nilai kini? :: Nilai bagi faktor
- [diskonto] Apa pengaruh laju tinggi pencegahan? :: Tampak kurang bernilai
- [diskonto] Apa yang juga didiskonto selain biaya? :: Hasil kesehatan juga
- [diskonto] Apa alasan utama diskonto dipakai? :: Preferensi waktu orang
- [diskonto] Apa perlakuan tahun pertama berjalan? :: Umumnya tanpa diskonto
- [diskonto] Apa wajib disebut dalam laporan? :: Laju diskonto dipakai
- [diskonto] Apa nilai seribu lima puluh tahun depan? :: Seribu bila lima
- [analisis sensitivitas] Apa tujuan mengubah asumsi model? :: Uji ketahanan simpulan
- [analisis sensitivitas] Apa uji mengubah satu parameter? :: Analisis satu arah
- [analisis sensitivitas] Apa uji memakai sebaran acak? :: Analisis probabilistik
- [analisis sensitivitas] Apa diagram batang parameter pengaruh? :: Diagram tornado klasik
- [analisis sensitivitas] Apa mencari titik keputusan balik? :: Analisis ambang nilai
- [analisis sensitivitas] Apa paket asumsi diubah bersama? :: Analisis skenario tertentu
- [analisis sensitivitas] Apa arti kesimpulan tetap sama? :: Temuan lebih kuat
- [analisis sensitivitas] Apa dua parameter diubah bersama? :: Analisis dua arah
