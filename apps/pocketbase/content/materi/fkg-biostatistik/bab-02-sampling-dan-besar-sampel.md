<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Membedakan populasi dan sampel.
- Memilih cara sampling probabilitas.
- Mengenali sampling non-probabilitas.
- Menjelaskan faktor penentu besar sampel.
- Menghitung contoh sederhana.
- Menambahkan cadangan dan koreksi.
- Menilai keterwakilan dan bias.

## Kasus pembuka

Dinda, mahasiswa kedokteran gigi, ingin mengetahui proporsi mahasiswa yang mengalami gigi sensitif. Ia berencana membagikan kuesioner kepada tiga puluh teman dekatnya karena mudah dihubungi dan pasti mengembalikan.

Dosen pembimbingnya bertanya dua hal. Mengapa teman dekat, dan mengapa tiga puluh. Dinda menjawab bahwa kakak tingkatnya dulu juga memakai tiga puluh orang.

Mengapa jawaban itu tidak cukup?

Teman dekat cenderung mirip dalam jurusan, kebiasaan, bahkan minuman yang disukai. Angka tiga puluh juga bukan sihir. Besar sampel yang memadai bergantung pada apa yang ingin diketahui dan seberapa teliti jawabannya harus.

Dinda semula mengira dosennya hanya meminta angka yang lebih besar. Ia menawarkan enam puluh teman. Dosennya menggeleng: enam puluh teman dekat masih teman dekat. Yang diminta pertama-tama adalah cara memilih yang memberi kesempatan kepada mahasiswa yang tidak ia kenal.

Mahasiswa yang tidak ia kenal mungkin lebih tua, jarang ke kampus, atau punya kebiasaan yang berbeda. Justru perbedaan itulah yang harus tercermin bila kesimpulannya ingin berlaku bagi seluruh fakultas.

Untuk angka, dosennya meminta alasan yang bisa ditulis. Berapa perkiraan proporsinya, seberapa lebar ketidakpastian yang masih berguna, dan berapa kuesioner yang mungkin tidak kembali. Dari tiga jawaban itu angka muncul dengan sendirinya.

Dinda juga diingatkan bahwa rencana itu harus melalui persetujuan etik dan setiap responden berhak menolak.

Bagi Dinda, percakapan itu mengubah cara pandang. Ia semula menganggap pengumpulan data sebagai bagian yang sulit dan rancangan sebagai formalitas di halaman tiga proposal. Ternyata kesalahan di rancangan tidak bisa diperbaiki setelah kuesioner terkumpul, sebanyak apa pun lembarnya.

Dosennya menambahkan satu pertanyaan penutup: bila hasilnya nanti menunjukkan separuh mahasiswa mengalami gigi sensitif, kepada siapa ia berani mengatakan angka itu berlaku. Jawaban yang jujur atas pertanyaan itu menentukan judul penelitiannya.

Minggu berikutnya ia datang membawa selembar rencana yang berbeda sama sekali. Di bagian atas tertulis siapa sasarannya, di tengah bagaimana mereka dipilih, dan di bawah hitungan jumlah beserta sumber setiap angka. Dosennya hanya mengoreksi satu hal kecil pada pembulatan.

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Siapa dan berapa", "akar": {"t": "Pertanyaan", "d": "jawab", "anak": [{"t": "Siapa", "d": "sampling", "anak": [{"t": "probabilitas atau bukan"}]}, {"t": "Berapa", "d": "besar sampel", "anak": [{"t": "rumus"}]}, {"t": "Aman", "d": "cadangan", "anak": [{"t": "dan bias"}]}]}}
```

Dua pertanyaan: **siapa** dan berapa.

Sampling menentukan siapa yang masuk sehingga menentukan apakah hasilnya mewakili. Besar sampel menentukan seberapa teliti perkiraannya. Keduanya terpisah: sampel besar yang dipilih dengan cara miring tetap miring, dan sampel acak yang terlalu kecil tetap goyah.

Bab ini membahas populasi dan sampel, cara probabilitas dan non-probabilitas, faktor besar sampel, contoh hitungan, cadangan, serta keterwakilan.

Memeriksa seluruh populasi disebut sensus. Sensus menghilangkan galat akibat pemilihan, tetapi mahal, lambat, dan tetap bisa bias bila banyak yang tidak ikut. Sampel yang dirancang baik sering memberi jawaban yang cukup dengan sumber jauh lebih sedikit.

Istilah dalam bab ini sering tertukar karena terdengar mirip. Cara paling mudah membedakannya adalah membayangkan corong: lebar di atas berisi semua orang yang ingin diketahui, menyempit menjadi yang bisa didatangi, lalu yang dipilih, dan paling bawah yang datanya benar-benar masuk ke tabel.

## Populasi dan sampel

```visual
{"id": "ps", "jenis": "alur", "judul": "Dari sasaran ke data", "langkah": [{"t": "Populasi target", "d": "ingin disimpulkan", "nada": "info"}, {"t": "Populasi terjangkau", "d": "bisa didatangi", "nada": "warn"}, {"t": "Sampel", "d": "dipilih", "nada": "info"}, {"t": "Subjek dianalisis", "d": "data lengkap", "nada": "good"}]}
```

```visual
{"id": "ps_k", "jenis": "pasangan", "judul": "Kriteria", "pasangan": [{"a": "Inklusi", "b": "syarat masuk"}, {"a": "Eksklusi", "b": "alasan dikeluarkan"}, {"a": "Kerangka sampel", "b": "daftar anggota"}, {"a": "Unit sampel", "b": "yang dipilih"}]}
```

Tentukan dulu **sasaran** kesimpulan.

Populasi target adalah kelompok yang ingin disimpulkan. Populasi terjangkau adalah bagian dari sasaran yang benar-benar bisa didatangi peneliti. Sampel dipilih dari populasi terjangkau, dan yang akhirnya dianalisis adalah subjek yang datanya lengkap.

Kriteria inklusi menyebut syarat untuk masuk, sedangkan kriteria eksklusi menyebut alasan mengeluarkan subjek yang sebenarnya memenuhi syarat, misalnya sedang dirawat dengan alat ortodonti pada penelitian kebersihan mulut. Eksklusi bukan sekadar kebalikan inklusi.

Kerangka sampel adalah daftar anggota populasi terjangkau. Daftar yang usang atau tidak lengkap membuat sebagian orang tidak punya kesempatan terpilih.

Urutan berpikirnya selalu dari sasaran ke bawah. Bila kesimpulan ingin berlaku bagi penduduk satu kota, sampel dari pasien satu klinik membutuhkan alasan yang kuat mengapa keduanya dianggap serupa, dan sering kali alasan itu tidak ada.

Subjek yang memenuhi kriteria tetapi menolak ikut dihitung dan dilaporkan. Alur jumlah dari yang dinilai kelayakannya sampai yang dianalisis membantu pembaca melihat di mana orang-orang hilang.

```visual
{"id": "al", "jenis": "skema", "judul": "Alur peserta", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Catat n.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">dinilai kelayakan</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Inklusi.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">memenuhi kriteria</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Tolak dicatat.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">setuju ikut</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Hilang dicatat.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">selesai diikuti</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Akhir.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">dianalisis</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Catat n.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">dinilai kelayakan</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Inklusi.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">memenuhi kriteria</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Tolak dicatat.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">setuju ikut</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Hilang dicatat.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">selesai diikuti</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Akhir.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">dianalisis</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">setuju ikut</text></svg>", "tab": "Ingat", "nada": "good", "butir": ["Setiap penyusutan jumlah perlu disebut beserta alasannya."]}]}
```

Satu orang dapat memenuhi syarat inklusi dan sekaligus terkena eksklusi. Karena itu keduanya ditulis jelas dan diterapkan sama kepada semua calon subjek, bukan diputuskan satu per satu menurut selera peneliti.

## Sampling probabilitas

```visual
{"id": "pr", "jenis": "banding", "judul": "Sampling probabilitas", "baris": ["Cara"], "panel": [{"judul": "Acak sederhana", "nilai": ["undi dari daftar"], "nada": "good"}, {"judul": "Sistematik", "nilai": ["selang tetap"], "nada": "info"}, {"judul": "Stratifikasi", "nilai": ["acak tiap lapisan"], "nada": "good"}, {"judul": "Klaster", "nilai": ["acak kelompok"], "nada": "warn"}]}
```

```visual
{"id": "pr_s", "jenis": "skema", "judul": "Sampling sistematik", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Lengkap.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">siapkan daftar N</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Jumlah.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tentukan n</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Selang.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">hitung selang N bagi n</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Acak.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">acak titik awal</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Teratur.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ambil tiap selang</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Lengkap.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">siapkan daftar N</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Jumlah.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tentukan n</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Selang.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">hitung selang N bagi n</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Acak.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">acak titik awal</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Teratur.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ambil tiap selang</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">acak titik awal</text></svg>", "tab": "Ingat", "nada": "bad", "butir": ["Titik awal harus acak, kalau tidak pemilih bisa menentukan siapa yang masuk."]}]}
```

```visual
{"id": "pr_b", "jenis": "banding", "judul": "Strata lawan klaster", "baris": ["Strata", "Klaster"], "panel": [{"judul": "Isi kelompok", "nilai": ["seragam", "beragam"], "nada": "info"}, {"judul": "Diambil dari", "nilai": ["semua kelompok", "sebagian kelompok"], "nada": "warn"}, {"judul": "Tujuan", "nilai": ["teliti", "hemat"], "nada": "good"}, {"judul": "Sampel perlu", "nilai": ["bisa lebih kecil", "lebih besar"], "nada": "bad"}]}
```

Peluang terpilih **diketahui**.

Pada sampling probabilitas, setiap anggota populasi punya peluang terpilih yang diketahui dan tidak nol. Acak sederhana memberi peluang sama kepada tiap anggota, misalnya dengan pembangkit angka acak dari daftar.

Sistematik mengambil setiap anggota pada selang tetap, dengan titik awal yang diacak. Stratifikasi membagi populasi menurut lapisan seperti angkatan atau jenis kelamin, lalu mengacak di dalam tiap lapisan sehingga semuanya terwakili.

Klaster mengacak kelompok utuh, misalnya sekolah atau kelas. Cara ini hemat biaya, tetapi anggota satu kelompok cenderung mirip sehingga ketelitiannya lebih rendah untuk jumlah orang yang sama.

Acak bukan berarti sembarangan. Memilih orang yang kebetulan lewat terasa acak, padahal peluangnya tidak diketahui dan dipengaruhi tempat serta jam. Pengacakan memerlukan daftar dan mekanisme yang tidak bisa diatur oleh pemilih.

Pada sampling sistematik, waspadai pola berulang dalam daftar. Bila daftar disusun selalu laki-laki lalu perempuan dan selangnya genap, yang terpilih bisa hanya satu jenis.

Stratifikasi dapat memakai alokasi sebanding, yaitu jumlah tiap lapisan mengikuti ukurannya, atau alokasi lebih besar pada lapisan kecil agar dapat dianalisis, dengan pembobotan saat digabung.

Sampling bertahap menggabungkan beberapa cara, misalnya mengacak kecamatan, lalu sekolah di kecamatan terpilih, lalu siswa di sekolah terpilih. Cara ini lazim pada survei wilayah luas karena daftar seluruh siswa satu provinsi jarang tersedia, sedangkan daftar sekolah ada.

Semakin banyak tahap pengelompokan, semakin perlu diperhitungkan kemiripan di dalam kelompok. Lebih baik mengambil banyak kelompok dengan sedikit orang daripada sedikit kelompok dengan banyak orang.

## Sampling non probabilitas

```visual
{"id": "np", "jenis": "banding", "judul": "Sampling non probabilitas", "baris": ["Cara"], "panel": [{"judul": "Konsekutif", "nilai": ["semua berurutan"], "nada": "good"}, {"judul": "Convenience", "nilai": ["yang mudah"], "nada": "bad"}, {"judul": "Purposif", "nilai": ["dipilih alasan"], "nada": "warn"}, {"judul": "Snowball", "nilai": ["ajak teman"], "nada": "warn"}]}
```

```visual
{"id": "np_p", "jenis": "pohon", "judul": "Ada daftar populasi?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Daftar lengkap tersedia?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Pilih acak", "alasan": "Sederhana atau berlapis.", "nada": "good"}, "c": {"hasil": "Pertimbangkan konsekutif", "alasan": "Akui keterbatasan.", "nada": "warn"}}}
```

Praktis, tetapi perlu **diakui** batasnya.

Konsekutif memasukkan semua orang yang memenuhi syarat secara berurutan sampai jumlah tercapai. Cara ini sering dipakai di klinik dan dianggap paling baik di antara yang non-probabilitas.

Convenience mengambil siapa saja yang mudah didapat. Purposif memilih dengan pertimbangan tertentu, misalnya informan yang berpengalaman. Snowball meminta peserta mengajak orang lain, berguna untuk kelompok yang sulit ditemukan.

Tidak semua penelitian dapat memakai acak. Pasien dengan kelainan langka tidak tersedia dalam daftar yang bisa diundi. Dalam keadaan itu memasukkan semua kasus berurutan lebih baik daripada memilih kasus yang menarik.

Yang perlu dihindari adalah menulis teknik acak padahal yang dilakukan kemudahan. Menyebut cara yang sebenarnya, beserta akibatnya bagi kesimpulan, lebih dihargai daripada istilah yang terdengar kuat.

```visual
{"id": "zn", "jenis": "zona", "judul": "Kekuatan cara memilih", "zona": [{"t": "Acak", "sub": "peluang diketahui", "nada": "good", "butir": ["bisa digeneralisasi"]}, {"t": "Konsekutif", "sub": "semua berurutan", "nada": "warn", "butir": ["cukup baik di klinik"]}, {"t": "Kemudahan", "sub": "yang ada", "nada": "bad", "butir": ["rawan miring"]}]}
```

Randomisasi berbeda dari sampling acak. Sampling acak memilih siapa yang masuk penelitian dan berkaitan dengan keterterapan. Randomisasi membagi subjek yang sudah masuk ke kelompok perlakuan dan berkaitan dengan kesetaraan antar kelompok. Sebuah uji klinik bisa memakai pasien konsekutif lalu mengacaknya ke dua perlakuan.

Mencampuradukkan keduanya sering muncul dalam ujian maupun proposal.

Pemilihan cara mengikuti pertanyaan dan sumber yang ada. Survei prevalensi sangat bergantung pada keterwakilan sehingga acak diutamakan. Penelitian mekanisme atau uji pendahuluan lebih dapat menerima sampel yang praktis.

## Faktor besar sampel

```visual
{"id": "fk", "jenis": "banding", "judul": "Penentu besar sampel", "baris": ["n bertambah bila"], "panel": [{"judul": "Alfa", "nilai": ["diperkecil"], "nada": "info"}, {"judul": "Power", "nilai": ["diperbesar"], "nada": "info"}, {"judul": "Efek", "nilai": ["makin kecil"], "nada": "bad"}, {"judul": "Keragaman", "nilai": ["makin besar"], "nada": "warn"}]}
```

```visual
{"id": "fk_z", "jenis": "pasangan", "judul": "Nilai Z lazim", "pasangan": [{"a": "Alfa 0,05 dua arah", "b": "1,96"}, {"a": "Alfa 0,01 dua arah", "b": "2,58"}, {"a": "Power 80%", "b": "0,84"}, {"a": "Power 90%", "b": "1,28"}]}
```

Makin halus yang dicari, makin **banyak** yang diperlukan.

Pada uji hipotesis, besar sampel dipengaruhi alfa, power, besar efek yang ingin dideteksi, dan keragaman data. Alfa yang lebih kecil, power yang lebih tinggi, efek yang lebih kecil, dan keragaman yang lebih besar semuanya menaikkan jumlah.

Power adalah peluang mendeteksi efek bila efek itu memang ada, yaitu satu dikurangi beta. Nilai 80 atau 90 persen lazim dipakai. Besar efek ditentukan dari apa yang bermakna secara klinis atau dari penelitian sebelumnya, bukan dipilih agar sampelnya kecil.

Alfa adalah batas peluang menyatakan ada efek padahal tidak ada yang bersedia diterima. Beta adalah peluang gagal menemukan efek yang nyata. Menurunkan keduanya sekaligus hanya mungkin dengan menambah subjek.

Efek yang diharapkan terlalu besar membuat hitungan memberi sampel kecil, dan penelitian lalu gagal mendeteksi efek yang sebenarnya lebih sederhana. Menanyakan berapa selisih terkecil yang akan mengubah keputusan klinis adalah cara yang sehat untuk menetapkannya.

Rancangan berpasangan, ketika subjek menjadi pembanding bagi dirinya, sering memerlukan lebih sedikit orang karena keragaman antar individu berkurang.

Jumlah pembanding juga dapat diatur. Pada studi kasus kontrol dengan kasus terbatas, mengambil dua kontrol per kasus menaikkan power, walaupun tambahan manfaatnya mengecil setelah sekitar empat kontrol per kasus.

Jumlah kelompok yang sama besar umumnya paling efisien untuk jumlah total yang tetap.

## Hitung besar sampel

```visual
{"id": "hb", "jenis": "alur", "judul": "Proporsi", "langkah": [{"t": "Z kuadrat", "d": "3,84", "nada": "info"}, {"t": "p kali 1-p", "d": "0,25", "nada": "info"}, {"t": "Bagi d kuadrat", "d": "0,0025", "nada": "warn"}, {"t": "n", "d": "sekitar 385", "nada": "good"}]}
```

```visual
{"id": "hb_d", "jenis": "banding", "judul": "Presisi dan n", "baris": ["n perkiraan"], "panel": [{"judul": "d 10 persen", "nilai": ["97"], "nada": "info"}, {"judul": "d 5 persen", "nilai": ["385"], "nada": "warn"}, {"judul": "d 2,5 persen", "nilai": ["1537"], "nada": "bad"}, {"judul": "Separuh d", "nilai": ["n empat kali"], "nada": "good"}]}
```

```visual
{"id": "hb_m", "jenis": "banding", "judul": "Dua rerata", "baris": ["n per kelompok"], "panel": [{"judul": "Efek 1 SD", "nilai": ["sekitar 16"], "nada": "good"}, {"judul": "Efek 0,5 SD", "nilai": ["sekitar 63"], "nada": "warn"}, {"judul": "Efek 0,25 SD", "nilai": ["sekitar 252"], "nada": "bad"}, {"judul": "Syarat", "nilai": ["alfa 5 power 80"], "nada": "info"}]}
```

Rumus mengikuti **tujuan**.

Untuk memperkirakan satu proporsi, rumus sederhananya n sama dengan Z kuadrat dikali p dikali satu kurang p, dibagi d kuadrat. Z 1,96 untuk tingkat kepercayaan 95 persen, p perkiraan proporsi, dan d ketelitian yang diinginkan.

Bila p belum diketahui dipakai 0,5 karena memberi jumlah terbesar. Dengan d 0,05 hasilnya sekitar 384,2 sehingga dibulatkan ke atas menjadi 385. Dengan d 0,10 cukup sekitar 97.

Untuk membandingkan dua rerata dengan alfa 0,05 dua arah dan power 80 persen, perkiraan cepatnya sekitar 16 per kelompok bila selisih yang dicari sebesar satu simpang baku, dan sekitar 63 per kelompok bila setengah simpang baku.

Angka dari rumus adalah perkiraan yang bergantung pada asumsi. Bila proporsi atau simpang baku yang diduga keliru, jumlah yang dihasilkan juga keliru. Asumsi dan sumbernya ditulis dalam proposal agar dapat dinilai.

Hasil hitungan selalu dibulatkan ke atas, karena membulatkan ke bawah membuat ketelitian atau power lebih rendah dari rencana. Perangkat lunak membantu, tetapi pengguna tetap harus memilih rumus yang sesuai dengan rancangannya.

Contoh langkah hitung proporsi: Z kuadrat 1,96 adalah sekitar 3,84. Dikalikan p 0,5 dan satu kurang p 0,5 menghasilkan sekitar 0,96. Dibagi d kuadrat 0,0025 menghasilkan sekitar 384. Memakai p 0,2 hasilnya lebih kecil, sekitar 246, karena variasinya lebih kecil.

Untuk studi korelasi, regresi, atau uji diagnostik ada rumus lain. Memakai rumus proporsi untuk semua penelitian adalah kekeliruan yang umum.

## Cadangan dan data hilang

```visual
{"id": "cd", "jenis": "alur", "judul": "Cadangan", "langkah": [{"t": "n hitung", "d": "100", "nada": "info"}, {"t": "Perkiraan hilang", "d": "20 persen", "nada": "warn"}, {"t": "n bagi 0,8", "d": "125", "nada": "good"}, {"t": "Direkrut", "d": "bukan 120", "nada": "info"}]}
```

```visual
{"id": "cd_k", "jenis": "banding", "judul": "Koreksi lain", "baris": ["Arah"], "panel": [{"judul": "Populasi terbatas", "nilai": ["n turun"], "nada": "good"}, {"judul": "Klaster", "nilai": ["n naik"], "nada": "warn"}, {"judul": "Banyak subkelompok", "nilai": ["n naik"], "nada": "warn"}, {"judul": "Hilang data", "nilai": ["n naik"], "nada": "bad"}]}
```

Rekrut lebih dari yang **dibutuhkan**.

Bila diperkirakan sebagian subjek akan hilang, jumlah hitungan dibagi dengan proporsi yang diharapkan tersisa. Dengan n 100 dan kehilangan 20 persen, yang direkrut adalah 100 dibagi 0,8, yaitu 125, bukan 120.

Pada sampling klaster jumlah dikalikan efek rancangan. Bila populasinya kecil, koreksi populasi terbatas dapat menurunkan jumlah. Analisis tiap subkelompok membutuhkan jumlah yang cukup di setiap subkelompok.

Perkiraan kehilangan diambil dari pengalaman penelitian serupa dan dari lamanya pengikutan. Makin panjang pengikutan, makin banyak yang pindah, sakit, atau berhenti.

Cadangan hanya menjaga jumlah. Bila yang hilang memiliki ciri khusus, misalnya yang gagal dirawat lalu tidak kembali, hasil tetap miring walaupun jumlah akhirnya sesuai rencana. Karena itu usaha mempertahankan peserta tetap penting.

Studi pendahuluan kecil berguna untuk memperkirakan simpang baku, proporsi, dan angka penolakan, sekaligus menguji instrumen. Ukurannya ditentukan oleh tujuan itu, dan hasilnya tidak dipakai untuk menyimpulkan efek.

Keterbatasan sumber kadang membuat jumlah ideal tidak tercapai. Menyatakannya terbuka, beserta apa yang masih dapat disimpulkan, lebih baik daripada memilih asumsi yang dibuat-buat agar angkanya kecil.

Catat pula alasan setiap subjek yang hilang. Daftar alasan itu membantu menilai apakah kehilangannya acak atau berkaitan dengan hasil, sesuatu yang tidak dapat diketahui dari jumlahnya saja.

## Keterwakilan dan bias

```visual
{"id": "kw", "jenis": "banding", "judul": "Dua jenis galat", "baris": ["Obat"], "panel": [{"judul": "Galat acak", "nilai": ["perbesar sampel"], "nada": "info"}, {"judul": "Bias seleksi", "nilai": ["perbaiki cara pilih"], "nada": "bad"}, {"judul": "Non respons", "nilai": ["kejar yang absen"], "nada": "warn"}, {"judul": "Salah daftar", "nilai": ["mutakhirkan"], "nada": "warn"}]}
```

```visual
{"id": "kw_v", "jenis": "alur", "judul": "Keterterapan", "langkah": [{"t": "Sampel", "d": "hasil", "nada": "info"}, {"t": "Validitas dalam", "d": "benar untuk sampel", "nada": "warn"}, {"t": "Populasi", "d": "mirip?", "nada": "info"}, {"t": "Validitas luar", "d": "bisa diterapkan", "nada": "good"}]}
```

Jumlah tidak menambal **cara** yang salah.

Galat acak berkurang ketika sampel diperbesar. Bias seleksi tidak. Responden yang menolak atau tidak hadir dapat berbeda dari yang ikut, sehingga tingkat respons perlu dilaporkan.

Validitas dalam menyangkut apakah hasil benar untuk subjek yang diteliti. Validitas luar menyangkut apakah hasil dapat diterapkan pada orang lain. Kriteria yang sangat ketat memperkuat yang pertama tetapi dapat mempersempit yang kedua.

Saat membaca artikel, tiga hal diperiksa lebih dulu: dari mana peserta direkrut, bagaimana dipilih, dan berapa yang tersisa saat dianalisis. Setelah itu baru hasilnya dibaca.

Perhitungan power setelah penelitian selesai, memakai efek yang teramati, tidak menambah informasi. Interval kepercayaan lebih berguna untuk menilai nilai-nilai yang masih mungkin.

## Penerapan klinis

```visual
{"id": "ks", "jenis": "banding", "judul": "Rancangan Dinda", "baris": ["Perbaikan"], "panel": [{"judul": "Sampel teman", "nilai": ["daftar dan acak"], "nada": "bad"}, {"judul": "n 30 tanpa alasan", "nilai": ["hitung"], "nada": "bad"}, {"judul": "Tanpa cadangan", "nilai": ["tambah"], "nada": "warn"}, {"judul": "Satu klinik", "nilai": ["akui batas"], "nada": "info"}]}
```

```visual
{"id": "algo", "jenis": "pohon", "judul": "Hasil tidak bermakna", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Sampel cukup untuk efek penting?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Efek besar tak didukung", "alasan": "Lihat interval.", "nada": "info"}, "c": {"hasil": "Belum dapat disimpulkan", "alasan": "Bukan bukti nol.", "nada": "warn"}}}
```

Rancangan Dinda diperbaiki: sasaran ditetapkan sebagai mahasiswa fakultasnya, daftar mahasiswa aktif diminta ke bagian akademik, pemilihan dilakukan acak per angkatan, jumlah dihitung dari rumus proporsi dengan koreksi populasi, dan ditambah cadangan.

> [!warning] Tidak bermakna bukan berarti tidak ada
> Sampel kecil bisa melewatkan efek nyata.

> [!klinis] Baca siapa pesertanya sebelum menerapkan hasil
> Pasien Anda mungkin berbeda.

> [!tip] Cara ingat
> Efek kecil, sampel besar.

Dengan proporsi dugaan setengah, ketelitian lima persen, dan populasi enam ratus mahasiswa, hitungan awal 385 turun menjadi sekitar 235 setelah koreksi populasi terbatas. Ditambah cadangan kuesioner yang tidak kembali sepersepuluh, ia membagikan sekitar 262.

Jumlahnya jauh lebih besar daripada tiga puluh, tetapi masih dapat dikerjakan oleh dua orang dalam beberapa minggu. Yang lebih berharga, ia kini dapat menjelaskan dari mana setiap angka berasal.

Dalam praktik sehari-hari gagasan yang sama dipakai tanpa disadari. Tiga pasien berturut-turut yang puas pada bahan baru belum menjadi bukti, dan satu kegagalan yang mencolok juga belum. Jumlah dan cara memilih menentukan seberapa jauh pengalaman boleh digeneralisasi.

Ia juga menyiapkan satu pengingat singkat untuk responden yang belum mengisi setelah seminggu, dan mencatat angkatan serta jenis kelamin yang tidak menjawab agar dapat dibandingkan dengan yang menjawab.

Pelajaran yang ia bawa sederhana: angka yang meyakinkan berasal dari keputusan yang dapat dijelaskan, satu per satu, kepada siapa pun yang bertanya.

Sebelum mengirim proposal, ia meminta seorang teman membaca bagian sampel dan menebak siapa yang akan menerima kuesioner. Tebakan temannya tepat, tanda bahwa rencananya sudah cukup jelas untuk diulang orang lain.

Kebiasaan menuliskan alasan di samping angka juga memudahkan dirinya sendiri ketika beberapa bulan kemudian harus menjelaskan ulang rancangan itu.

## Sudut Dokter Gigi

Perhitungan sampel dilakukan sebelum data dikumpulkan, bukan sesudah hasilnya terlihat.

Latihan pertama: tentukan jenis sampling dari lima contoh.

Latihan kedua: hitung n untuk proporsi dengan d 10 persen.

Latihan ketiga: tambahkan cadangan 10 persen pada n 200.

Latihan keempat: sebutkan bias yang mungkin pada satu artikel.

## Pola kasus high-yield {highyield}

- Acak: sederhana, sistematik, strata, klaster.
- Non-acak: konsekutif, convenience, purposif, snowball.
- Efek kecil memerlukan sampel besar.
- p 0,5 memberi n terbesar.
- n dibagi (1 dikurangi kehilangan).

## Flashcard {kartu}

- [populasi dan sampel] Apa arti populasi target penelitian? :: Sasaran akhir kesimpulan
- [populasi dan sampel] Apa arti populasi terjangkau itu? :: Bagian yang didatangi
- [populasi dan sampel] Apa disebut daftar anggota populasi? :: Kerangka sampel penelitian
- [populasi dan sampel] Apa arti kriteria inklusi penelitian? :: Syarat untuk masuk
- [populasi dan sampel] Apa arti kriteria eksklusi penelitian? :: Alasan untuk dikeluarkan
- [sampling probabilitas] Apa ciri sampling probabilitas utama? :: Peluang terpilih diketahui
- [sampling probabilitas] Apa cara acak sederhana bekerja? :: Undian dari daftar
- [sampling probabilitas] Apa cara sampling sistematik bekerja? :: Selang tetap berurutan
- [sampling probabilitas] Apa tujuan sampling dengan stratifikasi? :: Tiap lapisan terwakili
- [sampling probabilitas] Apa diacak pada sampling klaster? :: Kelompok yang utuh
- [sampling non probabilitas] Apa arti sampling konsekutif itu? :: Semua yang berurutan
- [sampling non probabilitas] Apa arti sampling convenience itu? :: Yang mudah didapat
- [sampling non probabilitas] Apa arti sampling purposif itu? :: Dipilih dengan pertimbangan
- [sampling non probabilitas] Apa arti sampling snowball itu? :: Peserta mengajak lain
- [sampling non probabilitas] Apa paling baik non probabilitas klinik? :: Cara konsekutif berurutan
- [faktor besar sampel] Apa akibat alfa diperkecil penelitian? :: Sampel perlu bertambah
- [faktor besar sampel] Apa akibat power diperbesar penelitian? :: Sampel perlu bertambah
- [faktor besar sampel] Apa akibat efek makin kecil? :: Sampel makin besar
- [faktor besar sampel] Apa rumus nilai power penelitian? :: Satu kurang beta
- [faktor besar sampel] Apa dasar menentukan besar efek? :: Makna klinis nyata
- [hitung besar sampel] Apa nilai Z kepercayaan 95? :: Sekitar 1,96 saja
- [hitung besar sampel] Apa p dipakai bila tak diketahui? :: Setengah atau 0,5
- [hitung besar sampel] Berapa n proporsi d lima persen? :: Sekitar 385 orang
- [hitung besar sampel] Berapa n proporsi d sepuluh persen? :: Sekitar 97 orang
- [hitung besar sampel] Berapa per kelompok efek setengah SD? :: Sekitar 63 orang
- [cadangan dan data hilang] Apa rumus menambah cadangan subjek? :: n bagi tersisa
- [cadangan dan data hilang] Berapa rekrut n100 hilang 20? :: Rekrut 125 orang
- [cadangan dan data hilang] Apa dikalikan pada sampling klaster? :: Efek rancangan klaster
- [cadangan dan data hilang] Apa akibat koreksi populasi terbatas? :: Jumlah sampel turun
- [cadangan dan data hilang] Apa perlu pada analisis subkelompok? :: Jumlah cukup tiap
- [keterwakilan dan bias] Apa berkurang bila sampel diperbesar? :: Galat acak saja
- [keterwakilan dan bias] Apa tidak hilang karena sampel? :: Bias seleksi tetap
- [keterwakilan dan bias] Apa arti validitas dalam penelitian? :: Benar bagi subjek
- [keterwakilan dan bias] Apa arti validitas luar penelitian? :: Bisa diterapkan luas
- [keterwakilan dan bias] Apa wajib dilaporkan soal partisipasi? :: Tingkat respons peserta
- [faktor besar sampel] Apa akibat keragaman data besar? :: Sampel perlu bertambah
- [populasi dan sampel] Apa dianalisis pada akhir penelitian? :: Subjek data lengkap
- [sampling probabilitas] Apa diacak pada titik sistematik? :: Titik awal daftar
- [hitung besar sampel] Apa akibat d dipersempit separuh? :: n empat kali
- [sampling non probabilitas] Kapan snowball berguna bagi peneliti? :: Kelompok sulit ditemukan
