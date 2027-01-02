<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan prinsip CBCT.
- Menentukan indikasi CBCT.
- Mengenal CT medis.
- Mengenal MRI.
- Mengenal ultrasonografi.
- Memilih modalitas.
- Mengenali artefak dan keselamatan.

## Kasus pembuka

Seorang pasien akan dipasang implan di regio molar bawah. Radiograf dua dimensi menunjukkan tinggi tulang tampak cukup, tetapi lebar tulang dan jarak sebenarnya ke kanal mandibula tidak dapat diketahui.

Ketika pertanyaan menyangkut dimensi ketiga, gambar datar tidak lagi memadai.

Dokter gigi memutuskan CBCT lapangan kecil pada regio terkait, lalu menuliskan alasannya di rekam medis.

Kasus implan dipilih karena memperlihatkan alasan yang paling jelas untuk melangkah ke tiga dimensi. Tulang yang tampak tinggi pada gambar datar bisa sempit dari sisi pipi ke lidah, atau memiliki cekungan di bawahnya, dan kanal saraf dapat berada lebih dekat daripada perkiraan.

Pemasangan implan yang salah arah atau terlalu dalam dapat melukai saraf dan menimbulkan mati rasa yang sulit pulih. Risiko itu yang membuat paparan tambahan dapat dibenarkan.

Sebaliknya, bila hanya ingin memeriksa karies, tidak ada alasan membawa pasien ke CBCT. Keputusan mengikuti pertanyaan, bukan ketersediaan alat.

Keputusan semacam ini juga harus dapat dijelaskan. Pasien berhak tahu mengapa pemeriksaan diperlukan, apa yang akan dilihat, dan apa konsekuensinya bila tidak dilakukan.

Bab ini menutup mata kuliah radiologi dasar dengan cara pandang yang sama seperti bab sebelumnya: justifikasi lebih dulu, lalu optimisasi, dan pembacaan yang tuntas. Yang berubah hanya alatnya.

Pembaca yang sudah memahami periapikal, bitewing, panoramik, dan sefalometri akan lebih mudah melihat kapan dimensi ketiga atau jaringan lunak menjadi persoalan yang berbeda.

## Peta bab

```visual
{"id": "peta", "jenis": "alur", "judul": "Memilih pencitraan lanjutan", "langkah": [{"t": "Pertanyaan", "d": "klinis", "nada": "info"}, {"t": "Radiograf dasar", "d": "cukup atau tidak", "nada": "warn"}, {"t": "Modalitas", "d": "tulang atau jaringan lunak", "nada": "warn"}, {"t": "Laporan", "d": "dibaca penuh", "nada": "good"}]}
```

```visual
{"id": "modal", "jenis": "hierarki", "judul": "Modalitas lanjutan", "akar": {"t": "Menurut dasar fisika", "d": "modalitas", "anak": [{"t": "Sinar-X", "d": "pengion", "anak": [{"t": "CBCT"}, {"t": "CT"}]}, {"t": "Medan magnet", "d": "non pengion", "anak": [{"t": "MRI"}]}, {"t": "Gelombang suara", "d": "non pengion", "anak": [{"t": "USG"}]}]}}
```

```visual
{"id": "banding", "jenis": "banding", "judul": "Empat modalitas", "baris": ["Unggul", "Kelemahan"], "panel": [{"judul": "CBCT", "nilai": ["tulang, gigi", "jaringan lunak buruk"], "nada": "good"}, {"judul": "CT", "nilai": ["tulang dan lunak", "dosis tinggi"], "nada": "warn"}, {"judul": "MRI", "nilai": ["jaringan lunak", "mahal, lama"], "nada": "info"}, {"judul": "USG", "nilai": ["permukaan lunak", "tak tembus tulang"], "nada": "info"}]}
```

Keempat modalitas menjawab pertanyaan berbeda. Tidak ada yang terbaik untuk segalanya.

Pencitraan lanjutan sering terdengar sebagai langkah yang lebih canggih dan karenanya lebih baik. Anggapan itu keliru. Lebih canggih hanya berarti memberi jenis informasi yang berbeda, dengan biaya, paparan, dan keterbatasan masing-masing.

Dokter gigi tidak harus menjadi ahli radiologi, tetapi harus tahu apa yang dapat ditanyakan, kapan merujuk, dan bagaimana menggunakan laporan untuk keputusan klinis.

CBCT paling dekat dengan praktik gigi sehari-hari, sedangkan CT, MRI, dan USG biasanya dilakukan di fasilitas radiologi melalui rujukan.

Bila ditanya perbedaan mendasar, jawab secara sederhana: CBCT dan CT memakai sinar pengion dan baik untuk struktur keras, MRI memakai magnet dan baik untuk jaringan lunak, sedangkan USG memakai suara dan baik untuk struktur dekat permukaan.

Dari sana sebagian besar keputusan pemilihan dapat diturunkan.

Perbedaan lain menyangkut kerja sama pasien. CBCT dan CT selesai dalam hitungan detik hingga puluhan detik, sedangkan MRI berlangsung lebih lama dan menuntut pasien diam di ruang sempit dengan suara keras. USG bergerak bersama tangan pemeriksa dan memungkinkan pasien berbicara.

Ada satu kebiasaan yang perlu dihindari sejak awal, yaitu meminta pemeriksaan lanjutan dengan harapan akan muncul sesuatu. Pemeriksaan tanpa pertanyaan cenderung menghasilkan temuan yang membingungkan, kecemasan pasien, dan pemeriksaan lanjutan lain.

Sebaliknya, pertanyaan yang tajam membuat hasil mudah dipakai.

## Prinsip CBCT

```visual
{"id": "cbct", "jenis": "skema", "judul": "Cara kerja CBCT", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Lebar.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">berkas kerucut</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Sekali.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">putaran mengelilingi kepala</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Basis data.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">banyak proyeksi</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Voxel.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">rekonstruksi volume</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Aksial, koronal, sagital.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lihat potongan</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Lebar.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">berkas kerucut</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Sekali.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">putaran mengelilingi kepala</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Basis data.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">banyak proyeksi</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Voxel.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">rekonstruksi volume</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Aksial, koronal, sagital.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lihat potongan</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">rekonstruksi volume</text></svg>", "tab": "Ingat", "nada": "info", "butir": ["Voxel kecil menambah detail dan derau."]}]}
```

```visual
{"id": "fov", "jenis": "zona", "judul": "Lapangan pandang (FOV)", "zona": [{"t": "Kecil", "sub": "beberapa gigi", "nada": "good", "butir": ["detail, dosis rendah"]}, {"t": "Sedang", "sub": "satu atau dua rahang", "nada": "info", "butir": ["implan"]}, {"t": "Besar", "sub": "kraniofasial", "nada": "warn", "butir": ["dosis lebih tinggi"]}]}
```

```visual
{"id": "potong", "jenis": "pasangan", "judul": "Bidang potongan", "pasangan": [{"a": "Aksial", "b": "mendatar"}, {"a": "Koronal", "b": "depan belakang"}, {"a": "Sagital", "b": "kiri kanan"}, {"a": "Panoramik", "b": "rekonstruksi lengkung"}, {"a": "Cross-section", "b": "tegak lurus lengkung"}, {"a": "Volume 3D", "b": "gambaran permukaan"}]}
```

**CBCT** memakai berkas berbentuk kerucut yang berputar sekali mengelilingi kepala, lalu komputer menyusun volume tiga dimensi.

Volume itu terdiri atas **voxel**, dan dapat dipotong ke arah mana pun.

Pada CBCT, sumber dan detektor berputar sekitar satu putaran atau kurang, mengumpulkan ratusan proyeksi. Komputer merekonstruksi proyeksi itu menjadi volume yang tersusun dari kubus kecil yang disebut voxel.

Ukuran voxel memengaruhi detail. Voxel kecil memberi gambaran halus tetapi lebih berderau dan bisa memerlukan paparan lebih tinggi. Pilihannya mengikuti kebutuhan.

Lapangan pandang adalah volume yang direkam. Lapangan kecil pada beberapa gigi memberi dosis lebih rendah dan detail lebih baik daripada lapangan besar yang mencakup seluruh kepala.

Dosis CBCT bervariasi sangat luas antar alat dan protokol. Karena itu menyebut satu angka untuk semua tidak jujur, dan fasilitas perlu mengetahui dosis alatnya sendiri.

Gerakan kecil selama putaran mengaburkan seluruh volume, sehingga kepala ditahan dan pasien diberi penjelasan.

Setelah volume tersedia, pembaca memilih potongan yang paling menjawab pertanyaan. Potongan panoramik rekonstruksi memberi gambaran menyeluruh lengkung, dan potongan tegak lurus lengkung menunjukkan profil tulang di setiap posisi.

Gambar permukaan tiga dimensi membantu orientasi dan komunikasi, tetapi pengukuran dan diagnosis dilakukan pada potongan.

Perangkat lunak dapat menandai kanal mandibula, namun penandaan itu tetap harus diperiksa manual.

Menyimpan volume asli memungkinkan dibaca ulang tanpa memotret lagi, misalnya untuk pertanyaan baru.

Pada praktik harian, dokter gigi perlu bisa membuka volume, menggeser potongan, dan mengukur dengan benar. Kemampuan itu dipelajari dengan latihan dan pendampingan, bukan sekadar menekan tombol pada perangkat lunak.

Pengukuran dilakukan pada potongan yang tegak lurus terhadap struktur yang diukur. Potongan miring membuat jarak tampak lebih panjang.

## Indikasi CBCT

```visual
{"id": "indik", "jenis": "hierarki", "judul": "Indikasi CBCT", "akar": {"t": "Bila 2D tak cukup", "d": "indikasi", "anak": [{"t": "Implan", "d": "rencana", "anak": [{"t": "tinggi tulang"}, {"t": "saraf"}]}, {"t": "Endodonsi", "d": "kompleks", "anak": [{"t": "fraktur"}, {"t": "resorpsi"}]}, {"t": "Bedah", "d": "gigi terpendam", "anak": [{"t": "posisi"}, {"t": "kanal"}]}]}}
```

```visual
{"id": "tidak", "jenis": "banding", "judul": "Kapan tidak", "baris": ["Alasan"], "panel": [{"judul": "Karies rutin", "nilai": ["detail intraoral lebih baik"], "nada": "bad"}, {"judul": "Skrining tanpa indikasi", "nilai": ["tak dibenarkan"], "nada": "bad"}, {"judul": "Jaringan lunak", "nilai": ["MRI atau USG"], "nada": "warn"}]}
```

CBCT dipertimbangkan hanya bila radiograf biasa tidak menjawab pertanyaan dan hasilnya akan mengubah tindakan.

Indikasi yang sering diterima meliputi perencanaan implan, gigi terpendam yang berdekatan dengan struktur penting, dugaan fraktur akar atau resorpsi yang tidak jelas pada periapikal, kelainan saluran akar kompleks, serta kelainan rahang tertentu.

CBCT tidak menggantikan radiograf intraoral untuk karies dan tidak menjadi pemeriksaan skrining. Kontras jaringan lunaknya lemah, sehingga tumor atau abses jaringan lunak memerlukan modalitas lain.

Keterbatasan lain ialah bahwa nilai kecerahan pada CBCT tidak sebanding secara andal dengan kepadatan, sehingga tidak sama dengan satuan Hounsfield CT medis.

Sebelum meminta, periksa apakah sudah ada gambar tiga dimensi sebelumnya yang masih relevan.

Menentukan lapangan dan resolusi adalah bentuk optimisasi. Pertanyaan tentang satu akar tidak memerlukan seluruh kepala.

Pada anak, paparan dipertimbangkan lebih ketat, dan protokol khusus dipakai bila tersedia.

Bila kebutuhan hanya mengetahui posisi relatif dua struktur, kadang dua radiograf dengan sudut berbeda sudah cukup dan lebih hemat dosis. Tidak semua pertanyaan tiga dimensi memerlukan volume.

Laporan radiologi untuk CBCT sebaiknya memuat indikasi, parameter, temuan pada daerah yang ditanyakan, temuan lain, dan kesimpulan. Dokter gigi pengirim membaca laporan itu bersama gambarnya.

Bila laporan tidak menjawab pertanyaan, hubungi radiolog dan jelaskan apa yang masih perlu diketahui.

## CT medis

```visual
{"id": "ct", "jenis": "pasangan", "judul": "Ciri CT medis", "pasangan": [{"a": "Berkas", "b": "kipas berlapis"}, {"a": "Satuan", "b": "Hounsfield"}, {"a": "Jendela", "b": "tulang dan lunak"}, {"a": "Kontras", "b": "iodium bila perlu"}, {"a": "Kegunaan", "b": "trauma, infeksi leher, tumor"}, {"a": "Dosis", "b": "umumnya lebih tinggi"}]}
```

```visual
{"id": "hu", "jenis": "zona", "judul": "Perkiraan nilai Hounsfield", "zona": [{"t": "Udara", "sub": "sekitar -1000", "nada": "info", "butir": ["gelap"]}, {"t": "Air", "sub": "0", "nada": "info", "butir": ["acuan"]}, {"t": "Tulang padat", "sub": "ratusan hingga ribuan", "nada": "good", "butir": ["terang"]}]}
```

**CT** memakai berkas berbentuk kipas dengan detektor berlapis, menghasilkan potongan tipis dengan pembedaan jaringan lunak yang lebih baik daripada CBCT.

CT medis menghasilkan potongan tipis dengan pengaturan jendela yang dapat diubah untuk tulang atau jaringan lunak. Dengan bahan kontras intravena, pembuluh dan peradangan dapat lebih jelas, dengan mempertimbangkan fungsi ginjal dan riwayat alergi.

Pada kedokteran gigi, CT biasanya diminta melalui rujukan untuk trauma wajah, infeksi leher dalam, tumor, dan perencanaan bedah besar.

Satuan Hounsfield memberi ukuran relatif terhadap air, sehingga jaringan dapat dibedakan secara angka. Nilai ini menjadi dasar membedakan cairan, lemak, dan tulang.

Dosisnya umumnya lebih tinggi daripada radiografi gigi, sehingga diminta dengan alasan jelas.

CT juga dipakai saat infeksi odontogenik diduga menyebar ke ruang leher dalam, karena penyebaran itu dapat mengancam jalan napas. Pada keadaan itu rujukan segera lebih penting daripada menunggu pemeriksaan di klinik.

Tanda bahaya yang mengarahkan rujukan darurat antara lain sulit menelan, sulit bernapas, trismus berat, bengkak yang cepat meluas, dan demam tinggi.

Pencitraan tidak boleh menunda penanganan jalan napas.

Pasien perlu ditanya tentang kehamilan, alergi, penyakit ginjal, dan obat tertentu sebelum CT dengan kontras. Informasi ini disampaikan dalam surat rujukan agar fasilitas dapat menyiapkan diri.

CT memerlukan pasien berbaring diam. Anak kecil dapat memerlukan pendekatan khusus, dan keputusan sedasi berada di tangan dokter yang berwenang.

## MRI

```visual
{"id": "mri", "jenis": "pasangan", "judul": "Dasar MRI", "pasangan": [{"a": "Sumber sinyal", "b": "inti hidrogen"}, {"a": "Medan", "b": "magnet kuat"}, {"a": "Pemicu", "b": "gelombang radio"}, {"a": "T1", "b": "anatomi, lemak terang"}, {"a": "T2", "b": "cairan terang"}, {"a": "Diskus TMJ", "b": "terlihat baik"}]}
```

```visual
{"id": "mriak", "jenis": "banding", "judul": "Keselamatan MRI", "baris": ["Catatan"], "panel": [{"judul": "Alat pacu jantung", "nilai": ["bisa kontraindikasi"], "nada": "bad"}, {"judul": "Logam feromagnetik", "nilai": ["bahaya tarikan"], "nada": "bad"}, {"judul": "Klaustrofobia", "nilai": ["perlu persiapan"], "nada": "warn"}, {"judul": "Restorasi gigi", "nilai": ["umumnya aman, artefak lokal"], "nada": "info"}]}
```

**MRI** tidak memakai sinar-X. Ia memakai medan magnet dan gelombang radio, dan unggul untuk jaringan lunak.

MRI membentuk gambar dari sinyal inti hidrogen dalam tubuh yang ditata medan magnet kuat dan dirangsang gelombang radio. Berbagai urutan menonjolkan sifat jaringan yang berbeda.

Di kepala dan leher, MRI berguna untuk diskus sendi rahang, massa jaringan lunak, saraf, dan penyebaran tumor.

Sebelum pemeriksaan, pasien diskrining dengan teliti: alat pacu jantung, implan elektronik, klip pembuluh, serpihan logam di mata, dan beberapa implan lain dapat berbahaya. Tindik dan benda logam dilepas.

Restorasi gigi umumnya tidak menimbulkan bahaya, tetapi dapat membuat distorsi lokal pada gambar. Pasien yang takut ruang sempit perlu persiapan.

Bagi pasien, penjelasan sebelum MRI mengurangi kecemasan: pemeriksaan tidak menggunakan sinar, berlangsung cukup lama, bising, dan pendengaran dilindungi. Pasien diberi alat untuk memanggil petugas.

Bila ada riwayat pekerjaan dengan logam, petugas dapat meminta foto sederhana untuk memastikan tidak ada serpihan di mata sebelum masuk ruang magnet.

Bahan kontras MRI yang berbasis gadolinium juga memerlukan pertimbangan fungsi ginjal.

Urutan gambar MRI yang dipilih bergantung pada pertanyaan. Untuk diskus sendi, misalnya, gambar diambil pada posisi mulut tertutup dan terbuka, sehingga perpindahan diskus dan apakah ia kembali dapat dinilai.

Hasil MRI dibaca oleh radiolog, dan dokter gigi menghubungkannya dengan gejala seperti klik, nyeri, atau terbatasnya bukaan mulut.

## Ultrasonografi

```visual
{"id": "usg", "jenis": "skema", "judul": "Pemeriksaan USG", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Hilangkan udara.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">oleskan gel</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Arah diubah.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tempel probe</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Beda jaringan.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">gema dipantulkan</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Gerak terlihat.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bentuk gambar waktu nyata</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Operator.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tafsir bersama klinis</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Hilangkan udara.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">oleskan gel</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Arah diubah.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tempel probe</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Beda jaringan.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">gema dipantulkan</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Gerak terlihat.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bentuk gambar waktu nyata</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Operator.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tafsir bersama klinis</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">gema dipantulkan</text></svg>", "tab": "Ingat", "nada": "warn", "butir": ["Tulang memblokir gelombang."]}]}
```

```visual
{"id": "eko", "jenis": "pasangan", "judul": "Istilah USG", "pasangan": [{"a": "Anekoik", "b": "hitam, cairan"}, {"a": "Hipoekoik", "b": "lebih gelap"}, {"a": "Hiperekoik", "b": "lebih terang"}, {"a": "Bayangan", "b": "di belakang batu"}, {"a": "Doppler", "b": "aliran darah"}, {"a": "Pengguna", "b": "bergantung keahlian"}]}
```

**USG** memakai gelombang suara, aman, cepat, dan menampilkan gerak secara langsung, tetapi tidak menembus tulang.

Ultrasonografi mengirim gelombang suara dari probe ke jaringan dan menerima gema. Waktu dan kekuatan gema membentuk gambar waktu nyata.

Pada daerah wajah dan leher, USG berguna untuk kelenjar ludah, kelenjar getah bening, massa superfisial, abses jaringan lunak, dan menuntun pengambilan sampel dengan jarum.

Kelemahannya, gelombang tidak menembus tulang dan udara, dan hasilnya sangat bergantung pada keahlian pemeriksa.

Doppler menunjukkan aliran darah, berguna untuk membedakan massa berpembuluh dari kista.

Pada dugaan batu kelenjar ludah, USG sering menjadi pilihan awal karena tanpa radiasi, dengan radiograf oklusal atau CT sebagai pelengkap.

Gema yang kuat dengan bayangan di belakangnya menandakan batu. Saluran yang melebar di depan batu memperkuat dugaan.

Temuan USG dilaporkan bersama gambar yang mewakili, tetapi tafsirnya paling bermakna ketika pemeriksa menyaksikan gerak secara langsung.

USG tidak memerlukan persiapan khusus pada sebagian besar pemeriksaan daerah leher. Pasien berbaring atau duduk dengan leher sedikit mendongak.

Pemeriksaan sambil merangsang air liur, misalnya dengan rasa asam, dapat memperlihatkan saluran yang melebar bila tersumbat.

## Memilih modalitas

```visual
{"id": "pilih", "jenis": "zona", "judul": "Pilih menurut jaringan", "zona": [{"t": "Tulang dan gigi", "sub": "CBCT atau CT", "nada": "good", "butir": ["3D"]}, {"t": "Jaringan lunak dalam", "sub": "MRI", "nada": "info", "butir": ["kontras"]}, {"t": "Massa superfisial", "sub": "USG", "nada": "warn", "butir": ["cepat"]}]}
```

```visual
{"id": "tanya", "jenis": "skema", "judul": "Sebelum merujuk", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Spesifik.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tentukan pertanyaan</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Cukup atau tidak.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">cek radiograf lama</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Manfaat.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pertimbangkan dosis dan biaya</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Bagi petugas.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tulis indikasi</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Radiolog.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">rencanakan siapa membaca</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Spesifik.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tentukan pertanyaan</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Cukup atau tidak.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">cek radiograf lama</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Manfaat.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pertimbangkan dosis dan biaya</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Bagi petugas.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tulis indikasi</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Radiolog.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">rencanakan siapa membaca</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">rencanakan siapa membaca</text></svg>", "tab": "Ingat", "nada": "warn", "butir": ["Seluruh volume harus dibaca."]}]}
```

Pemilihan dimulai dari pertanyaan, bukan dari alat yang tersedia.

Pendekatan yang baik dimulai dengan radiograf dasar yang sederhana, lalu bertanya apakah masih ada hal yang belum diketahui dan akan mengubah tindakan. Baru kemudian modalitas tambahan dipilih menurut jenis jaringan.

Biaya, ketersediaan, dan kenyamanan pasien juga masuk pertimbangan, tanpa mengalahkan keselamatan.

Rujukan ke radiologi sebaiknya menyertakan riwayat, temuan klinis, gambar sebelumnya, dan pertanyaan spesifik.

Bila dua modalitas tampak sama-sama mungkin, konsultasi dengan radiolog sebelum memotret sering menghemat paparan, biaya, dan waktu.

Kadang jawaban terbaik justru tidak memotret, melainkan memantau secara klinis dan menilai ulang setelah jangka tertentu.

Pertimbangan etis juga berlaku: pemeriksaan mahal yang tidak mengubah tindakan membebani pasien tanpa manfaat. Jelaskan pilihan dan biayanya dengan jujur.

## Artefak dan keselamatan

```visual
{"id": "artefak", "jenis": "banding", "judul": "Artefak", "baris": ["Penyebab"], "panel": [{"judul": "Garis dan coretan", "nilai": ["logam tebal (CBCT, CT)"], "nada": "warn"}, {"judul": "Gerak", "nilai": ["pasien bergerak"], "nada": "warn"}, {"judul": "Distorsi magnet", "nilai": ["logam (MRI)"], "nada": "info"}, {"judul": "Beam hardening", "nilai": ["spektrum berubah"], "nada": "info"}]}
```

```visual
{"id": "temuan", "jenis": "pasangan", "judul": "Temuan di luar daerah", "pasangan": [{"a": "Sinus", "b": "penebalan mukosa"}, {"a": "Saluran napas", "b": "penyempitan"}, {"a": "Tulang leher", "b": "kelainan"}, {"a": "Kalsifikasi", "b": "arteri karotis"}, {"a": "Dasar tengkorak", "b": "perlu rujuk"}, {"a": "Tindak", "b": "beri tahu pasien"}]}
```

Logam tebal dapat menimbulkan coretan yang mengaburkan daerah di sekitarnya.

Volume tiga dimensi memuat struktur di luar daerah yang ditanyakan. Temuan di sinus, tulang leher, atau pembuluh yang terkalsifikasi mungkin muncul. Orang yang kompeten harus membaca seluruh volume, dan temuan bermakna diberitahukan kepada pasien dengan arahan lanjutan.

Artefak logam berupa coretan terang dan gelap dapat meniru fraktur atau menyamarkan lesi, misalnya di sekitar restorasi atau implan.

Keselamatan pada modalitas pengion mengikuti prinsip yang sama dengan radiografi dasar, yaitu justifikasi, lapangan sekecil mungkin yang menjawab, dan faktor paparan yang disesuaikan.

Keselamatan MRI berbeda: bahayanya berasal dari tarikan magnet pada benda logam, pemanasan pada implan tertentu, dan gangguan alat elektronik. Zona pengamanan ruang magnet tidak boleh diabaikan.

Setiap artefak dicurigai lebih dulu sebelum dianggap penyakit, terutama bila letaknya dekat benda padat dan arahnya menyebar dari benda itu.

## Penerapan klinis

```visual
{"id": "algo", "jenis": "pohon", "judul": "Algoritma: butuh pencitraan tambahan?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Radiograf dasar menjawab?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Tak perlu tambahan", "alasan": "Catat alasan.", "nada": "good"}, "c": {"tanya": "Masalah tulang atau gigi?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "CBCT lapangan sekecil mungkin", "alasan": "Dengan justifikasi.", "nada": "info"}, "e": {"hasil": "MRI atau USG sesuai lokasi", "alasan": "Konsultasi radiolog.", "nada": "info"}}}
```

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus: benjolan di sudut rahang", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Superfisial dan lunak?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "USG sebagai langkah awal", "alasan": "Lanjut bila perlu.", "nada": "info"}, "c": {"tanya": "Tanda melibatkan tulang?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "CT atau CBCT dan rujuk", "alasan": "Segera bila mengkhawatirkan.", "nada": "bad"}, "e": {"hasil": "MRI sesuai anjuran spesialis", "alasan": "Rujuk.", "nada": "warn"}}}
```

Pada kasus pembuka, CBCT lapangan kecil menunjukkan lebar tulang, posisi kanal, dan konkavitas lingual, sehingga ukuran dan arah implan dapat direncanakan.

> [!warning] Dosis tidak seragam
> CBCT jauh lebih besar dari periapikal.

> [!klinis] Baca seluruh volume
> Bukan hanya regio implan.

> [!tip] Cara ingat
> Tulang: CBCT/CT. Lunak: MRI. Superfisial: USG.

Pada kasus pembuka, setelah lapangan kecil diambil, potongan melintang tegak lurus lengkung dipakai mengukur tinggi dan lebar tulang. Bila cekungan lingual dalam, arah pengeboran disesuaikan untuk menghindari perforasi.

Perencanaan tetap mempertimbangkan gigi lawan, ruang protesa, kesehatan umum, dan keinginan pasien, karena gambar tulang hanya satu bagian dari keputusan.

Bila kanal terlalu dekat, pilihan dapat berupa implan lebih pendek, prosedur tambahan, atau alternatif tanpa implan.

Pada kunjungan berikutnya, pasien diberi penjelasan dengan potongan yang menunjukkan kanal dan rencana posisi implan, sehingga mengerti alasan pemilihan ukuran.

## Sudut Dokter Gigi

Tuliskan pertanyaan pada rujukan dan pastikan ada yang bertanggung jawab membaca seluruh volume.

Jelaskan pada pasien manfaat dan pajanannya.

Riwayat pajanan pasien sebaiknya dicatat, terutama bila pemeriksaan tiga dimensi berulang, sehingga keputusan berikutnya mempertimbangkan yang sudah diterima.

Dalam mengomunikasikan hasil, gunakan potongan yang paling menjelaskan dan hindari menunjukkan gambar yang membingungkan tanpa pendampingan.

## Pola kasus high-yield {highyield}

- Implan: CBCT.
- Diskus sendi: MRI.
- Massa superfisial: USG.
- Logam: coretan.
- Alat pacu: skrining MRI.

Latihan pertama: pada volume contoh, cari potongan aksial, koronal, dan sagital dari satu gigi.

Latihan kedua: bandingkan dosis dan manfaat CBCT lapangan kecil dengan lapangan besar untuk satu kasus.

Latihan ketiga: susun daftar pertanyaan skrining sebelum MRI.

Latihan keempat: tentukan modalitas untuk lima keluhan, misalnya benjolan leher, klik sendi, implan, trauma wajah, dan batu duktus.

Latihan kelima: tulis surat rujukan radiologi yang memuat pertanyaan jelas.

Latihan keenam: diskusikan temuan di luar daerah keluhan dan cara menyampaikannya.

Pegangan akhirnya, pencitraan lanjutan bermakna bila dipilih karena pertanyaan yang jelas, dibaca seluruhnya oleh orang yang kompeten, dan hasilnya benar-benar dipakai untuk kepentingan pasien.

Seluruh mata kuliah ini dapat diringkas dalam satu kebiasaan: sebelum menyalakan alat apa pun, tanyakan apa yang ingin diketahui, apakah ada jalan dengan paparan lebih kecil, dan siapa yang akan membaca hasilnya sampai tuntas.

Bila ketiganya terjawab, pemilihan modalitas menjadi mudah.

Bab berikutnya masuk ke mata kuliah interpretasi radiografi, yang membahas bagaimana temuan pada gambar dibaca dan dinamai.

Sikap yang sama akan dipakai pada setiap gambar yang ditemui: kenali dulu mutu dan batasnya, deskripsikan apa yang terlihat dengan jujur, baru kemudian hubungkan dengan keluhan dan pemeriksaan mulut sebelum menyimpulkan apa pun.

Kebiasaan sederhana itu melindungi pasien dan membuat keputusan klinis lebih tenang.

## Flashcard {kartu}

- [prinsip CBCT] Dalam pencitraan lanjutan, bentuk berkas pada CBCT? :: Bentuk kerucut
- [prinsip CBCT] Unsur terkecil volume tiga dimensi? :: Disebut voxel
- [prinsip CBCT] Dalam pencitraan lanjutan, lapangan pandang disingkat? :: Disingkat FOV
- [prinsip CBCT] Dalam pencitraan lanjutan, lapangan kecil menguntungkan karena? :: Dosis rendah
- [prinsip CBCT] Dalam pencitraan lanjutan, potongan mendatar disebut? :: Potongan aksial
- [indikasi CBCT] Dalam pencitraan lanjutan, CBCT untuk implan menilai? :: Lebar tulang
- [indikasi CBCT] Dalam pencitraan lanjutan, CBCT untuk gigi terpendam? :: Hubungan kanal
- [indikasi CBCT] Dalam pencitraan lanjutan, karies rutin memakai CBCT? :: Tidak dianjurkan
- [indikasi CBCT] Dalam pencitraan lanjutan, syarat utama meminta CBCT? :: Mengubah tindakan
- [indikasi CBCT] Fraktur akar vertikal dicari dengan? :: Lapangan kecil
- [CT medis] Dalam pencitraan lanjutan, satuan kepadatan pada CT? :: Satuan Hounsfield
- [CT medis] Dalam pencitraan lanjutan, nilai air pada CT? :: Sekitar nol
- [CT medis] Dalam pencitraan lanjutan, bentuk berkas CT medis? :: Bentuk kipas
- [CT medis] Dalam pencitraan lanjutan, CT berguna pada trauma? :: Tulang wajah
- [CT medis] Dalam pencitraan lanjutan, kontras CT umumnya berbahan? :: Bahan iodium
- [MRI] Dalam pencitraan lanjutan, sumber sinyal MRI terutama? :: Inti hidrogen
- [MRI] Dalam pencitraan lanjutan, MRI memakai sinar-X? :: Tidak sama sekali
- [MRI] Dalam pencitraan lanjutan, cairan terang pada urutan? :: Urutan T2
- [MRI] Dalam pencitraan lanjutan, diskus sendi rahang dinilai? :: Dengan MRI
- [MRI] Dalam pencitraan lanjutan, kontraindikasi utama perlu skrining? :: Implan elektronik
- [ultrasonografi] Dalam pencitraan lanjutan, gelombang dipakai USG? :: Gelombang suara
- [ultrasonografi] Dalam pencitraan lanjutan, daerah hitam berisi cairan? :: Disebut anekoik
- [ultrasonografi] Dalam pencitraan lanjutan, USG menilai aliran darah? :: Teknik Doppler
- [ultrasonografi] Dalam pencitraan lanjutan, USG tak menembus? :: Jaringan tulang
- [ultrasonografi] Dalam pencitraan lanjutan, hasil USG bergantung pada? :: Keahlian operator
- [memilih modalitas] Dalam pencitraan lanjutan, massa superfisial leher awalnya? :: Pemeriksaan USG
- [memilih modalitas] Dalam pencitraan lanjutan, jaringan lunak dalam dengan? :: Pemeriksaan MRI
- [memilih modalitas] Dalam pencitraan lanjutan, struktur tulang halus gigi? :: Pakai CBCT
- [memilih modalitas] Dalam pencitraan lanjutan, dasar pemilihan modalitas? :: Pertanyaan klinis
- [memilih modalitas] Dalam pencitraan lanjutan, bila 2D cukup, maka? :: Tanpa tambahan
- [artefak dan keselamatan] Logam tebal di CBCT menimbulkan? :: Coretan garis
- [artefak dan keselamatan] Dalam pencitraan lanjutan, gerak saat putaran menimbulkan? :: Gambar ganda
- [artefak dan keselamatan] Temuan tak terduga di volume? :: Harus ditindaklanjuti
- [artefak dan keselamatan] Dalam pencitraan lanjutan, siapa membaca seluruh volume? :: Yang kompeten
- [artefak dan keselamatan] Dalam pencitraan lanjutan, dosis CBCT dibanding periapikal? :: Jauh tinggi
- [CT medis] Dalam pencitraan lanjutan, jendela CT dipilih untuk? :: Jenis jaringan
- [prinsip CBCT] Dalam pencitraan lanjutan, rekonstruksi lengkung mirip? :: Gambar panoramik
- [MRI] Dalam pencitraan lanjutan, restorasi gigi pada MRI? :: Artefak lokal
- [ultrasonografi] Dalam pencitraan lanjutan, batu kelenjar ludah memberi? :: Bayangan akustik
- [indikasi CBCT] Dalam pencitraan lanjutan, resorpsi akar dinilai dengan? :: Tiga dimensi
