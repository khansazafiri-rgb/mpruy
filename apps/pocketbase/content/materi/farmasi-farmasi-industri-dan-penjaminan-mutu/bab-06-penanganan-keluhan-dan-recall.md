<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menangani keluhan mutu secara sistematis.
- Menyelidiki akar masalah dengan bukti.
- Menyusun tindakan korektif dan preventif.
- Memahami kelas dan jangkauan penarikan.
- Menangani obat kembalian dan pemusnahan.

## Kasus pembuka

Seorang pasien melapor sirup yang baru dibeli berbau asam dan bergumpal. Apotek lain melaporkan hal serupa dari bets yang sama. Pabrik menemukan bahwa air yang dipakai pada hari produksi pernah melewati batas mikroba. Apa yang harus dilakukan, dan seberapa jauh?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Isi bab", "akar": {"t": "Keluhan", "d": "dengar lalu bertindak", "anak": [{"t": "Terima", "d": "catat", "anak": [{"t": "Keluhan"}, {"t": "Risiko"}]}, {"t": "Selidiki", "d": "sebab", "anak": [{"t": "Akar masalah"}, {"t": "CAPA"}]}, {"t": "Tarik", "d": "recall", "anak": [{"t": "Kelas"}, {"t": "Jangkauan"}]}, {"t": "Sisa", "d": "akhir", "anak": [{"t": "Kembalian"}, {"t": "Musnah"}]}]}}
```

Sistem mutu yang baik tidak berhenti ketika produk dikirim. Keluhan adalah mata dan telinga industri di lapangan. Dari sana masalah dikenali, diselidiki, diperbaiki, dan bila perlu produk ditarik sebelum lebih banyak orang terdampak.

Tidak ada proses produksi yang sempurna. Sampel yang diuji hanya sebagian kecil dari bets, sehingga cacat yang jarang dapat lolos, kemasan dapat rusak di perjalanan, dan bahan dapat berubah selama disimpan di luar kendali pabrik. Karena itu, sistem mutu menyediakan jalur agar informasi dari lapangan kembali ke pabrik dengan cepat dan diolah secara terstruktur, bukan hanya dijawab dengan permintaan maaf.

Sikap terhadap keluhan menentukan hasilnya. Perusahaan yang memandang keluhan sebagai gangguan cenderung menutupnya cepat tanpa penyelidikan, sehingga masalah yang sama muncul lagi dan makin besar. Perusahaan yang memandangnya sebagai data akan menghubungkan keluhan satu dengan lainnya, mengenali pola, dan bertindak sebelum menjadi kejadian serius. Orang yang menerima keluhan perlu tahu kapan harus segera menaikkannya kepada penanggung jawab mutu.

Penanganan keluhan memiliki penanggung jawab yang jelas dan tidak boleh berada di tangan bagian pemasaran semata. Bagian mutu memimpin penilaian, penyelidikan, dan keputusan, karena keputusannya dapat menyangkut keselamatan pasien.

Bab ini merangkai semua yang sudah dipelajari tentang mutu. Dokumentasi bets memungkinkan penelusuran, sampel pertinggal memungkinkan pembandingan, validasi memberi dasar menilai apakah proses masih terkendali, dan pengemasan yang berlabel nomor bets memungkinkan produk ditemukan kembali. Bila salah satu lemah, penanganan keluhan ikut pincang karena pertanyaan yang muncul tidak bisa dijawab dengan bukti.

Contoh nyata membantu membayangkan bedanya. Sebuah botol yang tutupnya longgar mungkin hanya satu kejadian akibat benturan, tetapi bila laporan serupa datang dari beberapa kota untuk bets yang sama, penjelasannya lebih mungkin terletak pada mesin penutup di pabrik. Informasi kecil baru bermakna ketika dikumpulkan dan dibandingkan.

## Keluhan mutu

```visual
{"id": "alurkeluh", "jenis": "alur", "judul": "Alur keluhan", "langkah": [{"t": "Terima dan catat", "d": "lengkap", "nada": "info"}, {"t": "Nilai risiko", "d": "cepat", "nada": "warn"}, {"t": "Selidiki", "d": "bets terkait", "nada": "info"}, {"t": "Putuskan", "d": "tindakan", "nada": "warn"}, {"t": "Jawab dan tutup", "d": "pelapor", "nada": "good"}]}
```

Setiap keluhan dicatat, sekalipun tampak sepele. Data produk, nomor bets, tanggal kedaluwarsa, uraian kejadian, kondisi penyimpanan, dan kontak pelapor dikumpulkan. Sampel dari pelapor diminta bila aman dan memungkinkan.

```visual
{"id": "data", "jenis": "banding", "judul": "Data keluhan", "baris": ["Contoh"], "panel": [{"judul": "Produk", "nilai": ["nama, bets, ED"], "nada": "info"}, {"judul": "Kejadian", "nilai": ["apa, kapan"], "nada": "warn"}, {"judul": "Pelapor", "nilai": ["kontak"], "nada": "good"}, {"judul": "Sampel", "nilai": ["bila ada"], "nada": "info"}]}
```

```visual
{"id": "jenis", "jenis": "pasangan", "judul": "Pasangkan", "pasangan": [{"a": "Fisik", "b": "tablet retak"}, {"a": "Kimia", "b": "kadar turun"}, {"a": "Mikroba", "b": "keruh atau jamur"}, {"a": "Kemasan", "b": "segel rusak"}, {"a": "Label", "b": "salah cetak"}]}
```

```visual
{"id": "risiko", "jenis": "pohon", "judul": "Algoritma: urgensi keluhan", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Mengancam jiwa atau cedera serius?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Tindak segera", "alasan": "Lapor dan pertimbangkan tahan atau tarik.", "nada": "bad"}, "c": {"tanya": "Bisa berdampak pada bets lain?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Selidiki luas", "alasan": "Periksa bets terkait.", "nada": "warn"}, "e": {"hasil": "Selidiki rutin", "alasan": "Tetap dicatat dan dipantau.", "nada": "info"}}}
```

Keluhan dapat menyangkut mutu fisik, kimia, mikrobiologi, kemasan, atau penandaan. Keluhan efek samping dikelola lewat jalur keamanan obat, tetapi sering bersinggungan dengan mutu.

Penilaian risiko awal dilakukan secara cepat walau data belum lengkap. Pertanyaannya: apakah ada kemungkinan membahayakan pasien, seberapa parah akibatnya, dan apakah bets atau produk lain mungkin terdampak. Obat steril yang berpartikel, produk dengan label kekuatan salah, atau sediaan yang tercemar mikroba memerlukan tindakan segera. Cacat tampilan ringan pada satu kemasan tetap diselidiki tetapi tidak seurgen itu.

Sampel keluhan diperiksa dengan hati-hati dan disimpan sebagai bukti. Sampel pertinggal dari bets yang sama diperiksa sebagai pembanding, karena masalah pada keduanya menunjukkan sumber di proses, sedangkan masalah hanya pada sampel keluhan mengarah pada penyimpanan atau penanganan sesudah produk keluar dari pabrik. Namun sampel pertinggal yang baik tidak otomatis menyingkirkan masalah, sebab cacat mungkin hanya pada sebagian bets.

Cara menerima keluhan juga menentukan mutu informasinya. Petugas mendengarkan dengan tenang, tidak membantah pelapor, dan menanyakan hal yang perlu tanpa menghakimi. Kapan obat dibeli, di mana disimpan, apakah kemasan pernah dibuka, dan apa yang dirasakan pasien setelah memakainya. Nomor bets dibaca ulang karena satu angka keliru dapat mengarahkan penyelidikan ke bets yang salah.

Bila pasien mengalami keluhan kesehatan, ia diarahkan untuk mendapat pertolongan lebih dulu. Urusan administrasi tidak boleh menunda penanganan medis. Setelah itu, informasi efek yang dialami diteruskan juga ke jalur pelaporan keamanan obat.

Setiap keluhan mendapat nomor agar dapat dilacak sampai ditutup. Jawaban kepada pelapor disampaikan setelah penyelidikan, dengan bahasa yang jujur dan tidak menjanjikan hal yang belum terbukti.

Keluhan yang menyangkut pemalsuan diperlakukan berbeda. Produk yang kemasannya meniru, nomor bets tidak dikenal, atau mutunya sangat menyimpang bisa jadi bukan buatan pabrik. Sampel dan kemasannya diamankan, asal pembeliannya ditelusuri, dan temuan dilaporkan kepada otoritas. Menganggap setiap penyimpangan sebagai cacat produksi dapat membuat pemalsuan lolos dari perhatian.

Keluhan dapat pula berasal dari salah pakai, misalnya sediaan disimpan di kamar mandi yang lembap atau dibekukan tanpa sengaja. Informasi ini tetap berharga, sebab bila banyak pasien melakukan kesalahan serupa, penandaan mungkin kurang jelas dan perlu diperbaiki. Jadi jawaban yang menyebut salah pakai tidak selalu menutup persoalan.

Batas waktu juga bagian dari mutu penanganan. Keluhan diberi target penyelesaian menurut risikonya, dan status yang terlambat dilaporkan. Bila penyelidikan membutuhkan waktu lebih lama, tindakan sementara seperti menahan sisa stok bets di gudang dapat diambil lebih dulu sambil menunggu kepastian, sehingga risiko tidak bertambah selama proses berlangsung.

## Investigasi akar masalah

```visual
{"id": "akar", "jenis": "skema", "judul": "Alat analisis sebab", "panel": [{"judul": "Tulang ikan", "svg": "<svg viewBox=\"0 0 360 140\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Kejadian yang diselidiki.\"><rect x=\"250\" y=\"55\" width=\"90\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"295.0\" y=\"74.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">masalah</text></g><g data-tip=\"Sebab bahan.\"><rect x=\"20\" y=\"15\" width=\"90\" height=\"25\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"65.0\" y=\"31.7\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bahan</text></g><g data-tip=\"Sebab alat.\"><rect x=\"130\" y=\"15\" width=\"90\" height=\"25\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"175.0\" y=\"31.7\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">alat</text></g><g data-tip=\"Sebab orang.\"><rect x=\"20\" y=\"100\" width=\"90\" height=\"25\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"65.0\" y=\"116.7\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">orang</text></g><g data-tip=\"Sebab cara.\"><rect x=\"130\" y=\"100\" width=\"90\" height=\"25\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"175.0\" y=\"116.7\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">cara</text></g><text x=\"180\" y=\"134.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kelompokkan dugaan</text></svg>", "tab": "Ikan", "nada": "info", "butir": ["Daftar dugaan"]}, {"judul": "5 mengapa", "svg": "<svg viewBox=\"0 0 360 140\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Gejala.\"><rect x=\"30\" y=\"10\" width=\"300\" height=\"24\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"26.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">mengapa 1</text></g><g data-tip=\"Lapisan berikut.\"><rect x=\"50\" y=\"42\" width=\"260\" height=\"24\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"58.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">mengapa 2</text></g><g data-tip=\"Lebih dalam.\"><rect x=\"70\" y=\"74\" width=\"220\" height=\"24\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"90.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">mengapa 3</text></g><g data-tip=\"Penyebab yang dikendalikan.\"><rect x=\"90\" y=\"106\" width=\"180\" height=\"24\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"122.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">akar</text></g><text x=\"180\" y=\"138.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">gali sampai akar</text></svg>", "tab": "5W", "nada": "good", "butir": ["Rantai sebab"]}]}
```

Penyelidikan mencari **mengapa** sesuatu terjadi, bukan siapa yang disalahkan. Bukti dikumpulkan dari catatan bets, sampel pertinggal, data alat, bahan, lingkungan, dan orang yang terlibat.

```visual
{"id": "bukti", "jenis": "banding", "judul": "Bukti investigasi", "baris": ["Dilihat"], "panel": [{"judul": "Catatan bets", "nilai": ["penyimpangan"], "nada": "warn"}, {"judul": "Sampel pertinggal", "nilai": ["uji ulang"], "nada": "info"}, {"judul": "Alat", "nilai": ["kalibrasi, bersih"], "nada": "good"}, {"judul": "Orang", "nilai": ["wawancara"], "nada": "info"}]}
```

```visual
{"id": "tren", "jenis": "kalkulator", "judul": "Tingkat keluhan", "input": [{"k": "k", "l": "Keluhan", "v": 6, "u": ""}, {"k": "u", "l": "Unit terjual", "v": 300000, "u": ""}], "langkah": [], "hasil": {"l": "Per 100.000", "f": "k/u*100000", "u": "per 100 ribu", "catatan": "Pantau tren."}, "contoh": [{"nama": "12", "nilai": {"k": 12}}]}
```

Penyelidikan yang baik memiliki rencana: apa yang perlu dibuktikan, siapa yang memeriksa, dan kapan selesai. Kronologi disusun dari penerimaan bahan sampai distribusi. Perubahan yang terjadi di sekitar waktu itu, seperti ganti pemasok, perbaikan alat, atau personel baru, sering menjadi petunjuk. Setiap dugaan diuji terhadap data; dugaan yang tidak didukung bukti tidak boleh disebut sebagai penyebab hanya karena mudah diterima.

Kesalahan manusia jarang menjadi akar yang sebenarnya. Di baliknya biasanya ada prosedur yang rancu, alat yang membingungkan, beban kerja berlebih, atau pelatihan yang kurang. Berhenti pada kesimpulan operator lalai akan menghasilkan CAPA yang hanya berupa pelatihan ulang, dan masalah akan berulang.

Tren keluhan dipantau berkala. Kenaikan jenis keluhan tertentu, walaupun setiap kasus ringan, dapat menandakan pergeseran proses yang perlu ditangani.

Sebagai contoh, keluhan tablet retak pada satu bets ditelusuri ke tekanan cetak. Pertanyaan diteruskan: mengapa tekanan berubah, mengapa perubahan itu tidak terdeteksi pemeriksaan selama proses, dan mengapa interval pemeriksaan tidak cukup rapat. Jawaban pada tiap lapisan menunjukkan tindakan yang berbeda, dari perbaikan setelan sampai penambahan alarm atau perubahan rencana pemeriksaan.

Hasil penyelidikan ditulis lengkap: uraian masalah, bukti, analisis, kesimpulan penyebab, penilaian dampak terhadap bets lain, dan rekomendasi. Kesimpulan bahwa penyebab tidak ditemukan diperbolehkan bila penyelidikan sudah menyeluruh, asalkan alasan dan tindakan pemantauannya dicatat, bukan dipaksakan menjadi satu penyebab yang tidak terbukti.

```visual
{"id": "kuat", "jenis": "banding", "judul": "Kekuatan tindakan", "baris": ["Contoh"], "panel": [{"judul": "Kuat", "nilai": ["ubah rancangan"], "nada": "good"}, {"judul": "Sedang", "nilai": ["daftar periksa"], "nada": "info"}, {"judul": "Lemah", "nilai": ["pengingat saja"], "nada": "warn"}]}
```

Wawancara dengan orang yang terlibat dilakukan dengan tujuan memahami, bukan menghakimi. Pertanyaan terbuka seperti apa yang terjadi saat itu dan apa yang biasanya dilakukan sering mengungkap langkah yang tidak tertulis dalam prosedur. Bila kebiasaan di lapangan berbeda dari prosedur, keduanya perlu diperiksa: mungkin prosedurnya sulit dijalankan, mungkin kebiasaan itu yang berbahaya.

Dampak terhadap bets lain dinilai secara sistematis: apakah memakai bahan dari wadah yang sama, diproduksi pada alat atau hari yang sama, atau melalui pemeriksaan yang sama. Jawaban pertanyaan ini menentukan apakah hanya satu bets yang ditahan atau beberapa sekaligus. Menyimpulkan bahwa hanya satu bets terdampak harus didukung bukti, bukan sekadar harapan.

## CAPA

**CAPA** singkatan dari tindakan korektif dan preventif. **Koreksi** memperbaiki kejadian yang ada, **tindakan korektif** menghilangkan penyebab agar tidak berulang, dan **tindakan preventif** mencegah masalah serupa terjadi di tempat lain.

```visual
{"id": "capa", "jenis": "alur", "judul": "Siklus CAPA", "langkah": [{"t": "Temukan akar", "d": "bukti", "nada": "info"}, {"t": "Koreksi", "d": "perbaiki sekarang", "nada": "warn"}, {"t": "Tindakan korektif", "d": "cegah ulang", "nada": "good"}, {"t": "Tindakan preventif", "d": "cegah potensi", "nada": "good"}, {"t": "Cek efektivitas", "d": "ukur", "nada": "info"}]}
```

```visual
{"id": "beda", "jenis": "banding", "judul": "Tiga jenis tindakan", "baris": ["Contoh"], "panel": [{"judul": "Koreksi", "nilai": ["ganti label salah"], "nada": "warn"}, {"judul": "Korektif", "nilai": ["ubah prosedur cetak"], "nada": "good"}, {"judul": "Preventif", "nilai": ["pasang verifikasi di lini lain"], "nada": "info"}]}
```

Setiap tindakan CAPA memiliki penanggung jawab, tenggat, dan bukti penyelesaian. Tindakan yang kuat mengubah sistem, misalnya memasang verifikasi otomatis atau mengubah rancangan alat, sedangkan tindakan yang lemah hanya mengingatkan orang untuk berhati-hati. Makin besar risiko, makin kuat tindakan yang dipilih.

Efektivitas diperiksa setelah cukup waktu: apakah jenis keluhan atau penyimpangan itu berkurang, dan apakah perubahan tidak menimbulkan masalah baru. CAPA baru ditutup setelah bukti efektivitas ada. Bila masalah muncul lagi, akar yang ditemukan kemungkinan belum tepat dan penyelidikan dibuka kembali.

CAPA preventif tidak menunggu kejadian. Data keluhan di satu produk dapat menunjukkan risiko pada produk lain yang memakai alat, bahan, atau kemasan yang sama. Temuan audit, hasil pemantauan lingkungan, dan hampir-celaka juga menjadi masukan. Tindakan pencegahan diprioritaskan menurut besarnya risiko, bukan menurut kemudahan mengerjakannya.

Catatan CAPA ditinjau oleh manajemen secara berkala. Tindakan yang melewati tenggat ditanyakan alasannya, dan sumber daya yang diperlukan disediakan. Tanpa dukungan itu, CAPA hanya menjadi daftar niat baik yang menumpuk.

Koreksi sering diperlukan lebih dulu sebelum akar masalah diketahui, misalnya memisahkan produk cacat atau menghentikan sementara lini. Koreksi mencegah kerusakan bertambah, tetapi tidak boleh dianggap menyelesaikan masalah. Tanpa tindakan korektif, penyebab yang sama akan menghasilkan cacat yang sama pada bets berikutnya.

## Penarikan produk

**Penarikan** adalah pengambilan kembali produk dari peredaran karena masalah mutu, keamanan, atau penandaan. Penggolongan kelas menggambarkan beratnya risiko, sedangkan jangkauan menentukan sampai rantai mana produk diambil.

```visual
{"id": "kelas", "jenis": "skema", "judul": "Kelas penarikan (umum)", "panel": [{"judul": "Kelas I", "svg": "<svg viewBox=\"0 0 360 100\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Risiko serius sampai kematian.\"><ellipse cx=\"180\" cy=\"45\" rx=\"60\" ry=\"60\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180\" y=\"49.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">I</text></g><text x=\"180\" y=\"92.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">risiko paling berat</text></svg>", "tab": "I", "nada": "bad", "butir": ["Segera"]}, {"judul": "Kelas II", "svg": "<svg viewBox=\"0 0 360 100\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Risiko sementara atau dapat pulih.\"><ellipse cx=\"180\" cy=\"45\" rx=\"60\" ry=\"60\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180\" y=\"49.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">II</text></g><text x=\"180\" y=\"92.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">risiko sedang</text></svg>", "tab": "II", "nada": "warn", "butir": ["Cepat"]}, {"judul": "Kelas III", "svg": "<svg viewBox=\"0 0 360 100\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Kecil kemungkinan membahayakan.\"><ellipse cx=\"180\" cy=\"45\" rx=\"60\" ry=\"60\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180\" y=\"49.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">III</text></g><text x=\"180\" y=\"92.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">risiko ringan</text></svg>", "tab": "III", "nada": "good", "butir": ["Sesuai jadwal"]}]}
```

```visual
{"id": "jangkauan", "jenis": "skema", "judul": "Sejauh mana ditarik", "panel": [{"judul": "PBF", "svg": "<svg viewBox=\"0 0 360 105\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Distributor.\"><rect x=\"20\" y=\"20\" width=\"90\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"65.0\" y=\"44.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">PBF</text></g><g data-tip=\"Apotek, rumah sakit.\"><rect x=\"135\" y=\"20\" width=\"90\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"44.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sarana</text></g><g data-tip=\"Konsumen.\"><rect x=\"250\" y=\"20\" width=\"90\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"295.0\" y=\"44.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pasien</text></g><text x=\"180\" y=\"92.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">sampai distributor</text></svg>", "tab": "Distributor", "nada": "good", "butir": ["Distributor"]}, {"judul": "Sarana", "svg": "<svg viewBox=\"0 0 360 105\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Distributor.\"><rect x=\"20\" y=\"20\" width=\"90\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"65.0\" y=\"44.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">PBF</text></g><g data-tip=\"Apotek, rumah sakit.\"><rect x=\"135\" y=\"20\" width=\"90\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"44.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sarana</text></g><g data-tip=\"Konsumen.\"><rect x=\"250\" y=\"20\" width=\"90\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"295.0\" y=\"44.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pasien</text></g><text x=\"180\" y=\"92.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">sampai sarana</text></svg>", "tab": "Sarana", "nada": "warn", "butir": ["Apotek, RS"]}, {"judul": "Konsumen", "svg": "<svg viewBox=\"0 0 360 105\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Distributor.\"><rect x=\"20\" y=\"20\" width=\"90\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"65.0\" y=\"44.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">PBF</text></g><g data-tip=\"Apotek, rumah sakit.\"><rect x=\"135\" y=\"20\" width=\"90\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"44.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sarana</text></g><g data-tip=\"Konsumen.\"><rect x=\"250\" y=\"20\" width=\"90\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"295.0\" y=\"44.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Pasien</text></g><text x=\"180\" y=\"92.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">sampai konsumen</text></svg>", "tab": "Konsumen", "nada": "bad", "butir": ["Sampai pasien"]}]}
```

```visual
{"id": "tahaptarik", "jenis": "tahap", "judul": "Langkah penarikan", "tahap": [{"label": "1", "judul": "Putuskan", "nada": "bad", "butir": ["kelas, jangkauan"]}, {"label": "2", "judul": "Beri tahu", "nada": "warn", "butir": ["otoritas, distributor"]}, {"label": "3", "judul": "Tarik", "nada": "warn", "butir": ["pisahkan"]}, {"label": "4", "judul": "Rekonsiliasi", "nada": "info", "butir": ["jumlah"]}, {"label": "5", "judul": "Lapor, evaluasi", "nada": "good", "butir": ["CAPA"]}]}
```

```visual
{"id": "efektif", "jenis": "kalkulator", "judul": "Efektivitas penarikan", "input": [{"k": "k", "l": "Kembali", "v": 9200, "u": ""}, {"k": "d", "l": "Didistribusikan", "v": 10000, "u": ""}], "langkah": [], "hasil": {"l": "Persen", "f": "k/d*100", "u": "%", "catatan": "Sisanya dilacak."}, "contoh": [{"nama": "9800", "nilai": {"k": 9800}}]}
```

```visual
{"id": "mock", "jenis": "kalkulator", "judul": "Uji telusur (simulasi)", "input": [{"k": "t", "l": "Terlacak", "v": 4950, "u": ""}, {"k": "s", "l": "Disalurkan", "v": 5000, "u": ""}], "langkah": [], "hasil": {"l": "Terlacak", "f": "t/s*100", "u": "%", "catatan": "Catat waktu juga."}, "contoh": [{"nama": "penuh", "nilai": {"t": 5000}}]}
```

Keputusan menarik dapat datang dari pabrik sendiri, biasa disebut penarikan sukarela, atau diperintahkan otoritas. Apa pun asalnya, kecepatan dan ketelitian menentukan. Pemegang izin harus memiliki daftar pelanggan dan jumlah yang dikirim per bets, penanggung jawab yang dapat dihubungi setiap saat, serta prosedur yang sudah dilatih. Tanpa catatan distribusi yang baik, penarikan menjadi tebakan.

Kemampuan itu diuji dengan simulasi penarikan secara berkala: dalam waktu tertentu, seberapa banyak unit sebuah bets dapat dilacak sampai pelanggan. Hasil simulasi yang lambat atau tidak lengkap diperbaiki sebelum keadaan sebenarnya terjadi.

Selama penarikan, produk yang kembali disimpan terpisah, diberi label jelas, dan jumlahnya direkonsiliasi dengan jumlah yang disalurkan. Laporan akhir memuat kronologi, jumlah, penyebab, dan tindakan perbaikan.

Pemberitahuan penarikan disampaikan dengan jelas: nama obat, kekuatan, nomor bets, alasan, tindakan yang diminta, batas waktu, dan cara mengembalikan. Sarana yang menerima surat tidak menunggu akhir bulan; ia segera memeriksa rak, gudang, dan lemari obat di ruang rawat, memisahkan stok, menghitung, dan melaporkan walaupun stoknya nol, karena laporan nol pun membantu rekonsiliasi.

Bila jangkauan sampai konsumen, pengumuman ditujukan kepada masyarakat dengan bahasa sederhana dan menyebut apa yang harus dilakukan pasien: jangan diminum, bawa ke apotek, atau konsultasikan dengan dokter terutama bila obat dipakai untuk penyakit kronis agar terapi tidak terputus.

Penggolongan kelas membantu menentukan kecepatan dan cakupan, tetapi definisi resmi dan batas waktu pelaporan mengikuti peraturan yang berlaku. Secara umum, penarikan dengan risiko bahaya serius dilakukan paling cepat dan luas, sedangkan cacat yang kecil kemungkinan membahayakan dapat ditangani dengan jadwal yang lebih longgar namun tetap tuntas.

Penarikan bukan tanda kegagalan yang harus disembunyikan. Justru kemampuan menarik produk dengan cepat adalah bagian dari perlindungan pasien. Menunda keputusan karena khawatir citra perusahaan adalah kesalahan yang memperbesar jumlah orang terdampak dan akhirnya merusak kepercayaan jauh lebih dalam.

## Obat kembalian dan pemusnahan

```visual
{"id": "balik", "jenis": "pohon", "judul": "Algoritma: obat kembalian", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Simpan dan kirim terjamin, kemasan utuh?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"tanya": "Masa simpan dan hasil uji memadai?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "c"}]}, "c": {"hasil": "Musnahkan", "alasan": "Jangan dijual lagi.", "nada": "bad"}, "d": {"hasil": "Dapat dipertimbangkan kembali", "alasan": "Atas keputusan mutu sesuai aturan.", "nada": "warn"}}}
```

Obat yang kembali dari peredaran tidak otomatis boleh dijual lagi. Riwayat penyimpanan dan pengirimannya sering tidak dapat dipastikan.

```visual
{"id": "musnah", "jenis": "alur", "judul": "Pemusnahan", "langkah": [{"t": "Karantina", "d": "terpisah", "nada": "info"}, {"t": "Persetujuan", "d": "mutu", "nada": "warn"}, {"t": "Musnahkan", "d": "cara aman", "nada": "warn"}, {"t": "Saksi", "d": "sesuai aturan", "nada": "info"}, {"t": "Berita acara", "d": "arsip", "nada": "good"}]}
```

```visual
{"id": "cara", "jenis": "banding", "judul": "Cara memusnahkan", "baris": ["Catatan"], "panel": [{"judul": "Bentuk padat", "nilai": ["dihancurkan lalu diolah"], "nada": "info"}, {"judul": "Cairan", "nilai": ["tidak sembarang ke saluran"], "nada": "warn"}, {"judul": "Sitostatika", "nilai": ["penanganan khusus"], "nada": "bad"}, {"judul": "Label", "nilai": ["dirusak"], "nada": "good"}]}
```

```visual
{"id": "peran", "jenis": "banding", "judul": "Peran dalam keluhan", "baris": ["Tugas"], "panel": [{"judul": "Apoteker apotek", "nilai": ["terima, simpan bukti"], "nada": "info"}, {"judul": "Industri", "nilai": ["selidiki, CAPA"], "nada": "good"}, {"judul": "Otoritas", "nilai": ["awasi, umumkan"], "nada": "warn"}]}
```

> [!klinis] Kembali ke kasus
> Ada keluhan serupa pada satu bets dan bukti air tercemar: risiko mikroba pada sirup. Tahan sisa stok, nilai risiko, laporkan, dan tarik sampai jangkauan yang sesuai, lalu selidiki sistem air dan buat CAPA.

> [!warning] Jangan diamkan
> Keluhan yang menyangkut keselamatan dinaikkan segera, tidak menunggu rapat rutin.

> [!tip] Telusur
> Nomor bets adalah kunci mencari produk terdampak.

Obat kembalian juga datang karena alasan bukan mutu, misalnya salah kirim atau kelebihan pesan. Keputusan menerimanya kembali hanya bila dapat dibuktikan penyimpanan dan pengirimannya terjaga, kemasan belum dibuka, masa simpan masih memadai, dan dinilai oleh bagian mutu. Produk yang peka suhu biasanya tidak dapat diterima kembali bila rantai dinginnya tidak terbukti.

Obat yang diputuskan dimusnahkan dipisahkan, dicatat jumlahnya, dirusak labelnya agar tidak dapat dipakai lagi, dan dimusnahkan dengan cara yang tidak membahayakan lingkungan atau orang. Saksi dan berita acara mengikuti ketentuan, dan untuk golongan tertentu seperti narkotika dan psikotropika ada tata cara khusus.

Pemusnahan juga berlaku untuk obat kedaluwarsa dan rusak yang tidak berasal dari penarikan. Instalasi farmasi mencatat obat tersebut secara berkala, menyimpannya terpisah, dan mengajukan pemusnahan sesuai prosedur. Cairan tidak dituang sembarangan ke saluran air, dan wadah dirusak agar tidak diisi ulang oleh pihak yang tidak berwenang. Obat sitostatika dan limbah infeksius mengikuti cara pengolahan khusus.

Akhirnya, seluruh kegiatan ini ditinjau berkala dalam kajian mutu produk. Jumlah keluhan, penarikan, pengembalian, dan pemusnahan dibaca bersama data produksi, sehingga keputusan perbaikan didasarkan pada gambaran utuh. Laporan yang hanya disimpan tanpa dibaca tidak melindungi siapa pun, sedangkan laporan yang dibahas dan ditindaklanjuti menjadikan setiap kejadian sebagai pelajaran bagi proses berikutnya.

Mahasiswa farmasi yang memahami alur ini akan melihat bahwa keluhan bukan akhir dari sebuah proses, melainkan awal perbaikan berikutnya. Setiap tahap, dari penerimaan sampai penutupan, memerlukan catatan yang jujur, keputusan yang berdasar bukti, dan keberanian untuk menahan atau menarik produk ketika keselamatan pasien dipertaruhkan. Sikap itulah yang membedakan sistem mutu yang hidup dari sekadar tumpukan formulir di lemari arsip bagian mutu pabrik obat yang jarang sekali dibuka kembali oleh siapa pun sesudah audit selesai.

## Sudut Dokter

Dokter sering menjadi orang pertama yang melihat akibat produk bermasalah. Keluhan tak biasa pada beberapa pasien yang memakai obat sama layak dilaporkan, disertai nama produk dan nomor bets.

Saat menerima laporan pasien, dokter dapat menanyakan sumber obat, kapan dibeli, dan menyimpan sisa obatnya. Informasi ini membantu menentukan apakah masalah berasal dari produk, penyimpanan, atau penyakit pasien sendiri.

Dokter yang mengetahui adanya penarikan sebaiknya memeriksa daftar pasien pemakai obat tersebut dan menyiapkan pengganti, agar pasien tidak menghentikan terapi penting secara tiba-tiba hanya karena takut.

## Sudut Apoteker

Apoteker menahan produk yang dicurigai, menyimpan bukti, melaporkan, menindaklanjuti surat penarikan dengan segera, mengembalikan stok, dan menghubungi pasien bila diperlukan.

Di rumah sakit, apoteker berperan menjembatani: meneruskan keluhan perawat tentang kemasan rusak atau larutan berubah warna, menahan stok bets yang sama, mencari pasien yang telah menerima bila risiko tinggi, dan memastikan pengganti tersedia sehingga terapi tidak terhenti.

## Pola kasus high-yield {highyield}

- Keluhan: catat dan nilai risiko.
- Akar masalah: bukti, bukan menyalahkan.
- Korektif: cegah berulang.
- Kelas I: paling berbahaya.
- Kembalian meragukan: musnahkan.
- Pemusnahan: berita acara.

## Flashcard {kartu}

- [keluhan mutu] Apa langkah pertama menerima keluhan mutu? :: Catat lengkap
- [keluhan mutu] Apa kunci mencari produk yang terdampak? :: Nomor bets
- [keluhan mutu] Apa dinilai segera setelah keluhan masuk? :: Tingkat risiko
- [keluhan mutu] Apa diminta dari pelapor bila aman? :: Sampel produk
- [keluhan mutu] Apa keluhan sirup keruh berbau asam? :: Dugaan mikroba
- [keluhan mutu] Apa keluhan segel botol terbuka? :: Masalah kemasan
- [keluhan mutu] Apa dilakukan pada keluhan yang tampak sepele? :: Tetap dicatat
- [keluhan mutu] Siapa menerima jawaban hasil penyelidikan? :: Pihak pelapor
- [investigasi akar masalah] Apa tujuan penyelidikan akar masalah? :: Cari penyebab
- [investigasi akar masalah] Apa diagram untuk mengelompokkan dugaan sebab? :: Tulang ikan
- [investigasi akar masalah] Apa cara bertanya berulang mencari akar? :: Lima mengapa
- [investigasi akar masalah] Apa disimpan pabrik untuk uji ulang? :: Sampel pertinggal
- [investigasi akar masalah] Apa dokumen diperiksa dari bets terkait? :: Catatan bets
- [investigasi akar masalah] Apa dasar menyimpulkan penyebab masalah? :: Bukti nyata
- [investigasi akar masalah] Apa dipantau dari keluhan berulang? :: Tren keluhan
- [investigasi akar masalah] Apa yang dihindari dalam penyelidikan? :: Menyalahkan orang
- [CAPA] Apa kepanjangan tindakan dalam CAPA? :: Korektif preventif
- [CAPA] Apa memperbaiki kejadian yang sudah ada? :: Koreksi langsung
- [CAPA] Apa menghilangkan penyebab agar tak berulang? :: Tindakan korektif
- [CAPA] Apa mencegah masalah serupa di tempat lain? :: Tindakan preventif
- [CAPA] Apa diperiksa setelah CAPA dijalankan? :: Efektivitasnya
- [CAPA] Apa yang dimiliki tiap tindakan CAPA? :: Penanggung jawab
- [CAPA] Apa yang dicatat sebagai batas penyelesaian? :: Tenggat waktu
- [CAPA] Apa dilakukan bila CAPA tidak efektif? :: Evaluasi ulang
- [penarikan produk] Apa kelas penarikan paling berbahaya? :: Kelas satu
- [penarikan produk] Apa kelas penarikan risiko paling ringan? :: Kelas tiga
- [penarikan produk] Apa arti jangkauan penarikan produk? :: Tingkat rantai
- [penarikan produk] Apa dihitung untuk menilai penarikan? :: Persen kembali
- [penarikan produk] Apa latihan menguji kemampuan telusur? :: Simulasi penarikan
- [penarikan produk] Apa dilakukan sarana menerima surat tarik? :: Pisahkan stok
- [penarikan produk] Siapa diberi tahu selain distributor? :: Otoritas pengawas
- [penarikan produk] Apa dilakukan setelah penarikan selesai? :: Laporan evaluasi
- [obat kembalian dan pemusnahan] Apa nasib obat kembalian meragukan? :: Dimusnahkan
- [obat kembalian dan pemusnahan] Apa syarat obat kembalian dipertimbangkan? :: Kemasan utuh
- [obat kembalian dan pemusnahan] Apa dibuat sebagai bukti pemusnahan? :: Berita acara
- [obat kembalian dan pemusnahan] Siapa biasanya menyaksikan pemusnahan obat? :: Saksi resmi
- [obat kembalian dan pemusnahan] Apa dilakukan pada label saat dimusnahkan? :: Dirusak dulu
- [obat kembalian dan pemusnahan] Apa obat butuh penanganan pemusnahan khusus? :: Sitostatika
- [obat kembalian dan pemusnahan] Apa status obat menunggu keputusan? :: Karantina terpisah
- [obat kembalian dan pemusnahan] Apa risiko membuang cairan sembarangan? :: Mencemari lingkungan
