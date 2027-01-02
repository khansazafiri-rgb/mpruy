<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Membedakan validitas dan reliabilitas.
- Mengenali jenis validitas alat ukur.
- Membedakan validitas internal dan eksternal.
- Menguji reliabilitas antar dan intra pemeriksa.
- Menghitung dan menafsirkan kappa.
- Memilih ICC atau Cronbach alfa.
- Merencanakan kalibrasi dan adaptasi instrumen.

## Kasus pembuka

Lala dan Bima memeriksa karies anak sekolah untuk penelitian bersama. Pada minggu pertama, dari satu kelas yang sama, Lala menemukan jumlah gigi berlubang hampir dua kali lipat temuan Bima.

Mereka sempat saling menuduh kurang teliti. Dosennya bertanya sederhana: apa yang kalian sebut berlubang?

Lala menghitung bercak putih yang buram. Bima baru menghitung bila sonde tersangkut. Keduanya memeriksa dengan sungguh-sungguh, tetapi mengukur dua hal yang berbeda.

Apakah data minggu pertama masih bisa dipakai?

Sebelum bertanya apakah suatu perlakuan bekerja atau suatu kelompok lebih sakit, peneliti harus bisa menjawab apakah angkanya dapat dipercaya.

Dosennya tidak menganggap perbedaan itu aib. Ia justru berkata bahwa perbedaan yang ketahuan di minggu pertama jauh lebih murah daripada yang ketahuan setelah tiga bulan, atau yang tidak pernah ketahuan sama sekali.

Ia meminta keduanya memeriksa ulang lima anak bersama, menyebutkan temuannya dengan suara keras, dan mencatat setiap gigi yang mereka perdebatkan. Daftar perdebatan itu kelak menjadi bahan utama kriteria tertulis: bercak putih dicatat tersendiri, sonde tidak ditekan pada permukaan yang masih utuh, dan gigi dikeringkan sebelum dinilai.

Satu jam latihan itu mengubah cara mereka memandang angka di lembar data. Setiap angka ternyata memuat keputusan orang yang mencatatnya.

Bima kemudian mengusulkan agar mereka membagi sekolah saja supaya tidak perlu sepakat. Dosennya menolak. Bila Lala memeriksa sekolah di kota dan Bima di desa, perbedaan cara menilai akan tampak sebagai perbedaan karies antara kota dan desa, dan tidak ada analisis yang bisa memisahkannya.

Dua minggu kemudian mereka kembali dengan kriteria setebal dua halaman dan satu tabel kesepakatan. Perbedaan masih ada, tetapi sekarang mereka tahu di gigi mana dan mengapa.

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Bisakah angka dipercaya", "akar": {"t": "Mutu ukur", "d": "dua sisi", "anak": [{"t": "Tepat", "d": "validitas", "anak": [{"t": "internal, eksternal"}]}, {"t": "Konsisten", "d": "reliabilitas", "anak": [{"t": "kappa, ICC"}]}, {"t": "Latih", "d": "kalibrasi", "anak": [{"t": "instrumen"}]}]}}
```

Dua pertanyaan: **tepatkah** dan konsistenkah.

Validitas menanyakan apakah alat atau studi mengukur yang seharusnya diukur. Reliabilitas menanyakan apakah hasilnya sama ketika diulang. Keduanya diperlukan, dan masing-masing diperiksa dengan cara berbeda.

Bab ini membahas konsep dasar, jenis validitas, validitas internal dan eksternal, reliabilitas, kappa, ICC dan alfa, serta kalibrasi.

Istilah validitas dan reliabilitas dipakai di banyak tempat, dari alat laboratorium sampai kuesioner kepuasan. Pertanyaannya tetap sama, hanya cara memeriksanya yang berbeda.

Gambar papan sasaran membantu: kumpulan lubang yang rapat tetapi jauh dari pusat, dan kumpulan yang tersebar di sekitar pusat, adalah dua kegagalan yang berbeda dan diperbaiki dengan cara berbeda.

Bab ini memakai contoh pemeriksaan karies karena hampir setiap mahasiswa pernah mengalaminya, tetapi gagasan yang sama berlaku pada kedalaman poket, pembacaan radiograf, skor plak, dan isian kuesioner.

Satu kebiasaan yang membantu adalah bertanya setiap kali melihat angka: siapa yang mengukur, dengan alat apa, menurut kriteria apa, dan apakah orang lain akan memperoleh angka yang sama.

## Konsep dasar

```visual
{"id": "kd", "jenis": "banding", "judul": "Sasaran tembak", "baris": ["Valid", "Reliabel"], "panel": [{"judul": "Rapat di tengah", "nilai": ["ya", "ya"], "nada": "good"}, {"judul": "Rapat meleset", "nilai": ["tidak", "ya"], "nada": "warn"}, {"judul": "Sebar di sekitar tengah", "nilai": ["rata-rata", "tidak"], "nada": "warn"}, {"judul": "Sebar meleset", "nilai": ["tidak", "tidak"], "nada": "bad"}]}
```

```visual
{"id": "kd_g", "jenis": "pasangan", "judul": "Dua jenis galat", "pasangan": [{"a": "Acak", "b": "turunkan konsistensi"}, {"a": "Sistematik", "b": "geser hasil"}, {"a": "Rerata ulang", "b": "kurangi acak"}, {"a": "Kalibrasi", "b": "kurangi geser"}]}
```

```visual
{"id": "ds", "jenis": "pohon", "judul": "Alat reliabel?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Hasil konsisten saat diulang?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Periksa validitas", "alasan": "Bandingkan acuan.", "nada": "info"}, "c": {"hasil": "Latih dan baiki", "alasan": "Belum layak dipakai.", "nada": "warn"}}}
```

Konsisten belum tentu **benar**.

Alat yang selalu membaca dua milimeter lebih dalam sangat konsisten tetapi tidak tepat. Sebaliknya, pengukuran yang sangat berpencar bisa rata-ratanya mendekati nilai benar, tetapi satu pengukuran tidak dapat dipercaya.

Galat acak menyebarkan hasil dan menurunkan reliabilitas. Galat sistematik menggeser hasil ke satu arah dan menurunkan validitas. Mengulang dan merata-ratakan mengurangi galat acak tetapi tidak menyingkirkan geseran.

Dalam pemeriksaan gigi, sumber galat acak antara lain pencahayaan yang berubah, gigi yang tidak sama kering, kelelahan, dan posisi anak yang bergerak. Sumber galat sistematik antara lain kebiasaan menekan probe terlalu kuat, kriteria yang lebih longgar, atau alat yang skalanya aus.

Mengenali sumbernya menentukan obatnya. Pencahayaan diperbaiki dengan lampu yang sama, sedangkan kebiasaan pemeriksa hanya dapat diubah dengan latihan dan umpan balik.

```visual
{"id": "gs", "jenis": "banding", "judul": "Sumber galat periksa", "baris": ["Obat"], "panel": [{"judul": "Cahaya", "nilai": ["lampu sama"], "nada": "info"}, {"judul": "Gigi basah", "nilai": ["keringkan"], "nada": "info"}, {"judul": "Lelah", "nilai": ["jeda"], "nada": "warn"}, {"judul": "Tekanan probe", "nilai": ["latih"], "nada": "bad"}]}
```

Contoh angka: gigi yang panjang sebenarnya 20 milimeter diukur lima kali. Hasil 22, 22, 22, 22, 22 menunjukkan alat yang konsisten tetapi meleset dua milimeter. Hasil 18, 22, 20, 17, 23 rata-ratanya 20, tepat secara rata-rata, tetapi satu pengukuran bisa salah tiga milimeter.

Pada praktiknya alat jarang sepenuhnya valid atau tidak. Yang ditanyakan adalah cukup baik untuk tujuan apa. Timbangan dapur cukup untuk memasak tetapi tidak untuk menimbang bahan obat, begitu pula skor kasar cukup untuk penyaringan tetapi tidak untuk memantau perubahan kecil.

## Jenis validitas

```visual
{"id": "jv", "jenis": "banding", "judul": "Jenis validitas alat", "baris": ["Pertanyaan"], "panel": [{"judul": "Isi", "nilai": ["mencakup semua?"], "nada": "info"}, {"judul": "Muka", "nilai": ["tampak masuk akal?"], "nada": "warn"}, {"judul": "Kriteria", "nilai": ["cocok acuan?"], "nada": "good"}, {"judul": "Konstruk", "nilai": ["sesuai teori?"], "nada": "info"}]}
```

```visual
{"id": "jv_k", "jenis": "alur", "judul": "Validitas kriteria", "langkah": [{"t": "Alat baru", "d": "diukur", "nada": "info"}, {"t": "Baku emas", "d": "diukur", "nada": "info"}, {"t": "Bandingkan", "d": "Se Sp atau selisih", "nada": "warn"}, {"t": "Putuskan", "d": "layak?", "nada": "good"}]}
```

Validitas dinilai dari beberapa **sudut**.

Validitas muka berarti alat tampak mengukur yang dimaksud. Validitas isi berarti butirnya mencakup seluruh aspek penting, biasanya dinilai para ahli. Validitas kriteria membandingkan dengan acuan terbaik. Validitas konstruk menilai apakah hasil berperilaku sesuai teori, misalnya skor kecemasan lebih tinggi pada orang yang menghindari dokter gigi.

Validitas kriteria dapat konkuren, dibandingkan pada waktu yang sama, atau prediktif, dibandingkan dengan kejadian kemudian.

Alat yang sudah divalidasi pada orang dewasa belum tentu valid pada anak, dan yang divalidasi dalam satu bahasa belum tentu dipahami sama dalam bahasa lain. Validitas melekat pada penggunaan tertentu, bukan sifat abadi sebuah alat.

Bila tidak ada baku emas, misalnya untuk kecemasan atau kualitas hidup, validitas dibangun dari beberapa bukti sekaligus: sejalan dengan ukuran serupa, berbeda dengan hal yang memang tidak berkaitan, dan berubah ketika keadaan berubah.

Pembuktian validitas kriteria memakai ukuran yang sesuai datanya: sensitivitas dan spesifisitas bila hasilnya ya atau tidak, selisih dan batas kesepakatan bila hasilnya angka. Acuan yang dipakai dan jaraknya dengan pengukuran alat baru ditulis agar pembaca dapat menilai.

## Validitas internal dan eksternal

```visual
{"id": "ie", "jenis": "banding", "judul": "Dua validitas studi", "baris": ["Terancam oleh"], "panel": [{"judul": "Internal", "nilai": ["bias dan perancu"], "nada": "bad"}, {"judul": "Eksternal", "nilai": ["subjek tak mirip"], "nada": "warn"}, {"judul": "Internal dulu", "nilai": ["syarat"], "nada": "good"}, {"judul": "Eksternal", "nilai": ["nilai sendiri"], "nada": "info"}]}
```

```visual
{"id": "ie_z", "jenis": "zona", "judul": "Ancaman internal", "zona": [{"t": "Seleksi", "sub": "kelompok beda", "nada": "bad", "butir": ["sejak awal"]}, {"t": "Informasi", "sub": "ukur keliru", "nada": "warn", "butir": ["tak seragam"]}, {"t": "Perancu", "sub": "faktor ketiga", "nada": "warn", "butir": ["sesuaikan"]}, {"t": "Hilang", "sub": "tak acak", "nada": "bad", "butir": ["lapor"]}]}
```

Benar di **sini** dan berlaku di sana.

Validitas internal menyangkut apakah hasil penelitian benar bagi subjek yang diteliti, bebas dari bias dan perancu yang berarti. Validitas eksternal menyangkut apakah hasil dapat diterapkan pada orang, tempat, atau waktu lain.

Tanpa validitas internal, pertanyaan generalisasi tidak relevan. Tetapi studi dengan kriteria yang sangat sempit dapat kuat secara internal namun hanya berlaku bagi sedikit pasien.

Ancaman terhadap validitas eksternal antara lain peserta sukarela yang lebih peduli kesehatan, klinik rujukan dengan kasus berat, operator sangat ahli, dan pengawasan ketat yang tidak terjadi dalam praktik biasa. Pembaca menilai seberapa mirip keadaan itu dengan tempatnya sendiri.

Validitas internal dinilai dengan menelusuri alur penelitian: bagaimana subjek dipilih, apakah kelompok sebanding sejak awal, apakah pengukuran sama pada semua orang, siapa yang hilang, dan apakah faktor lain sudah diperhitungkan. Satu kelemahan besar pada salah satu titik dapat menggugurkan kesimpulan.

Pengacakan membantu validitas internal, sedangkan pemilihan peserta yang luas membantu validitas eksternal. Keduanya diputuskan pada tahap rancangan, dan hampir tidak bisa diperbaiki setelah data terkumpul.

Penulis yang baik menyebut batas keduanya sendiri, bukan menunggu pembaca menemukannya.

## Reliabilitas

```visual
{"id": "rl", "jenis": "banding", "judul": "Jenis reliabilitas", "baris": ["Diuji dengan"], "panel": [{"judul": "Intra pemeriksa", "nilai": ["orang sama, waktu beda"], "nada": "info"}, {"judul": "Antar pemeriksa", "nilai": ["orang beda"], "nada": "warn"}, {"judul": "Tes ulang", "nilai": ["alat sama diulang"], "nada": "info"}, {"judul": "Konsistensi internal", "nilai": ["butir kuesioner"], "nada": "good"}]}
```

```visual
{"id": "rl_s", "jenis": "skema", "judul": "Uji antar pemeriksa", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Variasi.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pilih subjek beragam</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Bebas.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">periksa terpisah</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Buta.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">catat tanpa berdiskusi</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Kappa atau ICC.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">hitung kesepakatan</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Latih.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bahas selisih</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Variasi.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pilih subjek beragam</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Bebas.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">periksa terpisah</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Buta.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">catat tanpa berdiskusi</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Kappa atau ICC.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">hitung kesepakatan</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Latih.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bahas selisih</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">catat tanpa berdiskusi</text></svg>", "tab": "Ingat", "nada": "bad", "butir": ["Pemeriksa tidak boleh saling melihat hasil, kalau tidak kesepakatan tampak palsu."]}]}
```

Ulangi, lalu **bandingkan**.

Reliabilitas intra pemeriksa membandingkan hasil orang yang sama pada dua waktu. Antar pemeriksa membandingkan hasil orang berbeda pada subjek yang sama. Tes ulang menilai kestabilan alat atau kuesioner pada orang yang keadaannya tidak berubah.

Jarak antar pengulangan perlu dipilih: terlalu dekat pemeriksa masih ingat, terlalu jauh keadaan subjek bisa berubah.

Subjek untuk uji reliabilitas sebaiknya mencakup rentang keadaan yang akan ditemui, dari sehat sampai berat. Bila semua subjek sehat, kesepakatan tampak tinggi padahal kemampuan membedakan belum diuji.

Besar sampel uji kesepakatan juga perlu dipikirkan. Lima gigi terlalu sedikit untuk memberi angka yang mantap, dan hasilnya disertai interval kepercayaan.

Untuk kuesioner, tes ulang dilakukan pada sebagian responden setelah satu sampai dua minggu, jarak yang cukup agar jawaban tidak sekadar diingat tetapi keadaan belum banyak berubah. Rentang itu pegangan, bukan aturan mutlak, dan disesuaikan dengan hal yang diukur.

Reliabilitas intra pemeriksa biasanya lebih tinggi daripada antar pemeriksa, karena orang cenderung konsisten dengan kebiasaannya sendiri, termasuk kebiasaan yang keliru.

## Kappa dan kesepakatan

```visual
{"id": "kp_t", "jenis": "banding", "judul": "Tabel 100 gigi", "baris": ["B karies", "B sehat"], "panel": [{"judul": "A karies", "nilai": ["40", "10"], "nada": "info"}, {"judul": "A sehat", "nilai": ["10", "40"], "nada": "info"}]}
```

```visual
{"id": "kp_h", "jenis": "alur", "judul": "Hitung kappa", "langkah": [{"t": "Sepakat teramati", "d": "0,80", "nada": "info"}, {"t": "Karena kebetulan", "d": "0,50", "nada": "warn"}, {"t": "Selisih", "d": "0,30", "nada": "info"}, {"t": "Bagi 0,50", "d": "kappa 0,60", "nada": "good"}]}
```

```visual
{"id": "kp", "jenis": "banding", "judul": "Kappa", "baris": ["Pegangan"], "panel": [{"judul": "Sampai 0,40", "nilai": ["lemah"], "nada": "bad"}, {"judul": "0,41 sampai 0,60", "nilai": ["sedang"], "nada": "warn"}, {"judul": "0,61 sampai 0,80", "nilai": ["baik"], "nada": "good"}, {"judul": "Di atas 0,80", "nilai": ["sangat baik"], "nada": "good"}]}
```

Persen sepakat bisa **menipu**.

Dua pemeriksa yang menebak pun sesekali sepakat. Kappa mengukur kesepakatan di luar yang diharapkan dari kebetulan: kesepakatan teramati dikurangi kesepakatan kebetulan, dibagi satu dikurangi kesepakatan kebetulan.

Pada contoh 100 gigi, keduanya sepakat pada 80, sehingga kesepakatan teramati 0,80. Karena masing-masing menyatakan karies pada separuh gigi, kebetulan diperkirakan 0,50. Kappa 0,30 dibagi 0,50, yaitu 0,60.

Untuk skor berurutan dipakai kappa berbobot, yang memberi hukuman lebih besar pada selisih yang jauh.

Kappa dipengaruhi prevalensi. Bila hampir semua gigi sehat, kesepakatan karena kebetulan sudah sangat tinggi, sehingga kappa dapat rendah walaupun persen sepakat besar. Karena itu tabel kesepakatan sebaiknya ikut dilaporkan, bukan hanya satu angka.

Batas pegangan untuk menyebut kappa baik berbeda antar sumber. Yang lebih penting daripada labelnya adalah apakah tingkat kesalahan itu dapat diterima untuk keputusan yang akan dibuat.

Contoh kedua: dari 100 gigi, kedua pemeriksa sepakat sehat pada 90, sepakat karies pada 2, dan berbeda pada 8. Persen sepakat 92 persen terdengar sangat baik. Namun karena karies sangat jarang, kesepakatan karena kebetulan sudah sekitar 88 persen, sehingga kappa hanya sekitar 0,29.

Angka itu memberi tahu bahwa pada gigi yang benar-benar dipersoalkan, yaitu yang mungkin berkaries, keduanya masih sering berbeda.

Saat membaca artikel, periksa apakah kappa dilaporkan untuk tingkat yang sama dengan yang dianalisis. Kesepakatan tinggi pada status karies per orang tidak menjamin kesepakatan pada tiap permukaan gigi, yang jauh lebih sulit.

Bila ada lebih dari dua pemeriksa, tersedia perluasan kappa, atau setiap pemeriksa dibandingkan dengan pemeriksa acuan satu per satu.

## ICC dan Cronbach alfa

```visual
{"id": "ic", "jenis": "banding", "judul": "ICC dan alfa", "baris": ["Untuk"], "panel": [{"judul": "ICC", "nilai": ["data numerik"], "nada": "good"}, {"judul": "Cronbach alfa", "nilai": ["butir kuesioner"], "nada": "info"}, {"judul": "Bland Altman", "nilai": ["selisih dua alat"], "nada": "warn"}, {"judul": "Korelasi", "nilai": ["bukan kesepakatan"], "nada": "bad"}]}
```

```visual
{"id": "ic_p", "jenis": "pasangan", "judul": "Pilih ukuran", "pasangan": [{"a": "Karies ya tidak", "b": "kappa"}, {"a": "Skor berurutan", "b": "kappa berbobot"}, {"a": "Kedalaman poket", "b": "ICC"}, {"a": "Skala sikap", "b": "alfa"}]}
```

```visual
{"id": "algo", "jenis": "pohon", "judul": "Pilih ukuran sepakat", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Data kategorik?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Kappa", "alasan": "Berbobot bila berurutan.", "nada": "good"}, "c": {"hasil": "ICC", "alasan": "Tambah Bland Altman.", "nada": "good"}}}
```

Data numerik dan kuesioner punya ukuran **sendiri**.

ICC, koefisien korelasi intrakelas, menilai kesepakatan data numerik dan memperhitungkan perbedaan sistematis antar pemeriksa bila dipilih model kesepakatan mutlak. Korelasi Pearson tidak cukup: dua pemeriksa yang selalu beda satu milimeter tetap berkorelasi sempurna.

Cronbach alfa menilai konsistensi internal, yaitu sejauh mana butir satu skala saling sejalan. Alfa naik dengan bertambahnya butir, dan alfa sangat tinggi dapat berarti butirnya hampir mengulang.

Grafik Bland dan Altman memetakan selisih dua pengukuran terhadap rata-ratanya. Dari sana terlihat apakah satu alat cenderung membaca lebih tinggi, seberapa lebar selisih yang lazim, dan apakah selisih membesar pada nilai besar.

Batas kesepakatan itu dibandingkan dengan selisih yang masih dapat diterima secara klinis. Untuk kedalaman poket, selisih setengah milimeter mungkin wajar, sedangkan tiga milimeter akan mengubah keputusan perawatan.

```visual
{"id": "ba", "jenis": "alur", "judul": "Bland Altman", "langkah": [{"t": "Selisih", "d": "tiap subjek", "nada": "info"}, {"t": "Rerata", "d": "dua ukuran", "nada": "info"}, {"t": "Bias", "d": "rata selisih", "nada": "warn"}, {"t": "Batas", "d": "dapat diterima?", "nada": "good"}]}
```

ICC memiliki beberapa model, tergantung apakah pemeriksa dianggap mewakili pemeriksa lain dan apakah yang dinilai konsistensi urutan atau kesepakatan mutlak. Laporan perlu menyebut model yang dipakai, karena angkanya bisa berbeda.

Untuk kuesioner, alfa dihitung per dimensi. Menggabungkan butir pengetahuan, sikap, dan perilaku menjadi satu alfa tidak bermakna karena ketiganya mengukur hal yang berbeda.

Alfa sekitar 0,7 sampai 0,9 sering dianggap memadai untuk skala penelitian. Nilai rendah dapat berarti butirnya sedikit, mengukur hal yang berbeda, atau ada butir bernada terbalik yang lupa dibalik skornya sebelum dihitung.

Alfa tidak membuktikan bahwa skala mengukur satu hal saja, dan sama sekali tidak membuktikan validitas.

## Kalibrasi dan instrumen

```visual
{"id": "kb", "jenis": "skema", "judul": "Kalibrasi pemeriksa", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Tertulis.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">samakan kriteria</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Bersama.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">latih pada contoh</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Kappa.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">uji kesepakatan</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Perbaiki.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ulang bila rendah</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Saat studi.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">cek ulang berkala</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Tertulis.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">samakan kriteria</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Bersama.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">latih pada contoh</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Kappa.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">uji kesepakatan</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Perbaiki.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ulang bila rendah</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Saat studi.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">cek ulang berkala</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">cek ulang berkala</text></svg>", "tab": "Ingat", "nada": "warn", "butir": ["Kesepakatan bisa menurun selama studi, sehingga perlu diperiksa ulang."]}]}
```

```visual
{"id": "kb_k", "jenis": "banding", "judul": "Mengadaptasi kuesioner", "baris": ["Tujuan"], "panel": [{"judul": "Terjemah dua arah", "nilai": ["makna setia"], "nada": "info"}, {"judul": "Uji coba", "nilai": ["dipahami"], "nada": "warn"}, {"judul": "Reliabilitas", "nilai": ["konsisten"], "nada": "good"}, {"judul": "Validitas", "nilai": ["tepat"], "nada": "good"}]}
```

Samakan **kriteria** sebelum mengukur.

Kalibrasi dimulai dari kriteria tertulis yang jelas, latihan bersama pada contoh, lalu uji kesepakatan pada subjek yang beragam. Bila rendah, perbedaan dibahas dan latihan diulang sampai memadai. Pemeriksaan berkala selama studi mencegah pergeseran.

Kuesioner dari bahasa lain diterjemahkan dua arah, diuji coba pada sasaran, lalu diperiksa reliabilitas dan validitasnya pada kelompok tersebut.

Pemeriksa dalam survei besar biasanya dikalibrasi terhadap pemeriksa acuan, sehingga yang diuji bukan hanya saling sepakat tetapi juga sepakat dengan standar. Dua orang bisa sangat sepakat satu sama lain sambil sama-sama keliru.

Hasil kalibrasi ditulis di bagian metode: jumlah pemeriksa, cara latihan, jumlah subjek ulang, dan nilai kesepakatan yang dicapai.

Uji coba kuesioner dilakukan pada orang yang mirip sasaran. Mereka diminta menjelaskan dengan kata sendiri apa yang ditanyakan setiap butir. Butir yang dipahami berbeda-beda diperbaiki sebelum dipakai mengumpulkan data.

Alat ukur fisik juga dikalibrasi. Timbangan, sensor radiografi, dan mesin uji diperiksa berkala terhadap acuan yang diketahui. Probe yang tandanya memudar diganti, karena pembacaannya tidak lagi dapat dipercaya.

Pada radiografi, pembaca dilatih dengan pencahayaan layar yang seragam dan ruangan redup agar perbedaan tidak berasal dari kondisi melihat.

## Penerapan klinis

```visual
{"id": "ks", "jenis": "banding", "judul": "Laporan Lala", "baris": ["Perbaikan"], "panel": [{"judul": "Dua pemeriksa tanpa latihan", "nilai": ["kalibrasi"], "nada": "bad"}, {"judul": "Lapor persen sepakat", "nilai": ["hitung kappa"], "nada": "warn"}, {"judul": "Korelasi sebagai sepakat", "nilai": ["ICC"], "nada": "bad"}, {"judul": "Kuesioner terjemahan bebas", "nilai": ["uji coba"], "nada": "warn"}]}
```

Lala dan Bima menyepakati kriteria tertulis dengan foto contoh, berlatih pada dua puluh anak, menghitung kappa, dan mengulang sampai baik sebelum pengumpulan data dimulai. Data minggu pertama disimpan sebagai latihan.

> [!warning] Korelasi bukan kesepakatan
> Selisih tetap tidak terlihat oleh r.

> [!klinis] Tekanan probe berbeda memberi angka berbeda
> Latih kekuatan dan sudut yang sama.

> [!tip] Cara ingat
> Valid tepat, reliabel rapat.

Selama pengumpulan data mereka memeriksa ulang satu dari setiap sepuluh anak. Pada minggu keenam kesepakatan sedikit turun, karena keduanya mulai tergesa menjelang jam pulang. Setelah latihan singkat dan jadwal yang diperlonggar, angkanya kembali.

Dalam laporannya mereka menuliskan nilai kappa awal dan akhir, beserta apa yang dilakukan ketika angkanya turun. Dosennya menilai bagian itu paling meyakinkan dari seluruh naskah.

Kriteria tertulis mereka kelak dipakai lagi oleh adik tingkat, yang tinggal menambahkan foto contoh baru. Dengan dasar yang sama, hasil dari dua tahun berbeda dapat dibandingkan dengan lebih berani.

Mereka juga menetapkan aturan sederhana untuk kasus ragu: dicatat sebagai ragu, difoto bila orang tua mengizinkan, dan dibahas pada akhir hari. Aturan itu mencegah keputusan mendadak yang berbeda-beda.

Jumlah kasus ragu ternyata menurun dari minggu ke minggu. Itu sendiri tanda bahwa kriteria mereka makin dipahami.

Di akhir semester, Bima mengaku bahwa bagian yang paling mengubah cara kerjanya bukan rumus kappa, melainkan kebiasaan menuliskan apa yang ia maksud dengan sebuah kata sebelum menghitung apa pun. Kebiasaan itu terbawa ke pencatatan rekam medis di klinik, tempat dokter lain harus memahami catatannya tanpa bisa bertanya langsung kepadanya.

Kebiasaan kecil itu sama berharganya dengan angka statistik mana pun.

## Sudut Dokter Gigi

Prinsip ini berlaku juga di klinik: dua dokter yang membaca radiograf yang sama dapat memberi rencana berbeda. Menyepakati kriteria mengurangi perbedaan yang membingungkan pasien.

Latihan pertama: tentukan posisi empat alat pada papan sasaran.

Latihan kedua: hitung kappa dari satu tabel.

Latihan ketiga: pilih ukuran kesepakatan untuk tiga jenis data.

Latihan keempat: rancang kalibrasi dua pemeriksa indeks plak.

## Pola kasus high-yield {highyield}

- Reliabel belum tentu valid.
- Kategorik: kappa. Numerik: ICC.
- Butir kuesioner: Cronbach alfa.
- Bias mengancam validitas internal.
- Kalibrasi sebelum dan selama studi.

## Flashcard {kartu}

- [konsep dasar] Apa arti validitas suatu alat? :: Mengukur yang dimaksud
- [konsep dasar] Apa arti reliabilitas suatu alat? :: Hasil yang konsisten
- [konsep dasar] Apa galat yang turunkan konsistensi? :: Galat acak saja
- [konsep dasar] Apa galat yang geser hasil? :: Galat sistematik tetap
- [konsep dasar] Apa alat konsisten tapi meleset? :: Reliabel tidak valid
- [jenis validitas] Apa arti validitas muka alat? :: Tampak masuk akal
- [jenis validitas] Apa arti validitas isi instrumen? :: Butir mencakup semua
- [jenis validitas] Apa dibandingkan pada validitas kriteria? :: Acuan baku terbaik
- [jenis validitas] Apa dinilai pada validitas konstruk? :: Sesuai dengan teori
- [jenis validitas] Apa arti validitas kriteria prediktif? :: Dibanding kejadian kemudian
- [validitas internal dan eksternal] Apa dinilai validitas internal penelitian? :: Benar bagi subjek
- [validitas internal dan eksternal] Apa dinilai validitas eksternal penelitian? :: Bisa diterapkan luas
- [validitas internal dan eksternal] Apa mengancam validitas internal studi? :: Bias dan perancu
- [validitas internal dan eksternal] Apa akibat kriteria terlalu sempit? :: Generalisasi menjadi terbatas
- [validitas internal dan eksternal] Mana didahulukan dalam penilaian studi? :: Validitas internal dahulu
- [reliabilitas] Apa arti reliabilitas intra pemeriksa? :: Orang sama berulang
- [reliabilitas] Apa arti reliabilitas antar pemeriksa? :: Orang berbeda dibandingkan
- [reliabilitas] Apa arti reliabilitas tes ulang? :: Alat diulang nanti
- [reliabilitas] Apa risiko jarak ulang dekat? :: Pemeriksa masih ingat
- [reliabilitas] Apa risiko jarak ulang jauh? :: Keadaan subjek berubah
- [kappa dan kesepakatan] Apa dikurangi dari sepakat teramati? :: Kesepakatan karena kebetulan
- [kappa dan kesepakatan] Apa jenis data cocok kappa? :: Data bersifat kategorik
- [kappa dan kesepakatan] Apa dipakai untuk skor berurutan? :: Kappa berbobot tingkat
- [kappa dan kesepakatan] Berapa kappa sepakat 0,8 kebetulan? :: Sekitar 0,60 saja
- [kappa dan kesepakatan] Apa arti kappa bernilai nol? :: Setara kebetulan saja
- [ICC dan Cronbach alfa] Apa ukuran sepakat data numerik? :: Nilai ICC pemeriksa
- [ICC dan Cronbach alfa] Apa dinilai oleh Cronbach alfa? :: Konsistensi butir skala
- [ICC dan Cronbach alfa] Apa akibat butir bertambah banyak? :: Nilai alfa naik
- [ICC dan Cronbach alfa] Mengapa korelasi tak cukup sepakat? :: Selisih tetap tersembunyi
- [ICC dan Cronbach alfa] Apa grafik menilai selisih alat? :: Grafik Bland Altman
- [kalibrasi dan instrumen] Apa langkah awal kalibrasi pemeriksa? :: Kriteria tertulis jelas
- [kalibrasi dan instrumen] Apa dilakukan bila kappa rendah? :: Bahas lalu latih
- [kalibrasi dan instrumen] Kapan kesepakatan perlu diperiksa ulang? :: Selama studi berjalan
- [kalibrasi dan instrumen] Apa dilakukan pada kuesioner asing? :: Terjemahkan dua arah
- [kalibrasi dan instrumen] Apa wajib setelah adaptasi kuesioner? :: Uji coba sasaran
- [konsep dasar] Apa dikurangi dengan merata-ratakan ulangan? :: Galat acak saja
- [jenis validitas] Siapa biasanya menilai validitas isi? :: Para ahli bidang
- [reliabilitas] Apa syarat pemeriksa saat uji? :: Tidak saling melihat
- [kappa dan kesepakatan] Apa keliru pada persen sepakat? :: Mengabaikan faktor kebetulan
- [ICC dan Cronbach alfa] Apa arti alfa sangat tinggi? :: Butir mungkin mengulang
