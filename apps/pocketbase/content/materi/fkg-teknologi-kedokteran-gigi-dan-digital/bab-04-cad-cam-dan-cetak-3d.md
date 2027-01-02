<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Memahami alur digital dari data sampai alat.
- Mengenali parameter desain penting.
- Membedakan manufaktur subtraktif dan aditif.
- Mengenali bahan digital.
- Memahami pasca proses.
- Menjaga akurasi, keselamatan, dan etika.

## Kasus pembuka

Sebuah mahkota hasil frais tampak halus dan cantik, tetapi saat dicoba terlalu longgar dan mudah lepas. Berkas desain menunjukkan ruang semen diset jauh lebih besar daripada biasanya karena seorang operator lupa mengembalikan pengaturan setelah kasus sebelumnya.

Mesin bekerja tepat sesuai perintah. Kesalahannya ada pada perintah itu. Teknologi digital tidak memperbaiki keputusan yang salah, ia hanya melaksanakannya dengan sangat patuh.

Kasus ini mudah terjadi di laboratorium yang sibuk, di mana satu komputer dipakai banyak orang dan banyak kasus. Perubahan pengaturan untuk satu kasus khusus tertinggal dan menulari kasus berikutnya tanpa ada yang menyadari.

Cara pencegahannya sederhana: profil bahan yang baku dan terkunci, daftar periksa sebelum memulai, serta pencatatan setiap perubahan yang disengaja beserta alasannya.

Dokter gigi yang menerima mahkota longgar juga sebaiknya tidak sekadar memperbanyak semen. Semen tebal melemahkan retensi dan mengundang kebocoran.

Dari sisi pasien, mahkota yang longgar berarti kunjungan tambahan, gigi yang harus ditutup sementara lagi, dan kepercayaan yang berkurang. Dari sisi klinik, ada bahan terbuang dan jadwal yang bergeser.

Kejadian seperti ini layak dibahas bersama tanpa mencari siapa yang salah, agar sistemnya yang diperbaiki.

## Peta bab

```visual
{"id": "peta", "jenis": "alur", "judul": "Alur digital", "langkah": [{"t": "Data", "d": "pindai atau model", "nada": "info"}, {"t": "CAD", "d": "desain", "nada": "info"}, {"t": "CAM", "d": "frais atau cetak", "nada": "warn"}, {"t": "Selesaikan", "d": "pasca proses", "nada": "good"}]}
```

```visual
{"id": "famili", "jenis": "hierarki", "judul": "Manufaktur berbantuan komputer", "akar": {"t": "Menurut cara", "d": "metode", "anak": [{"t": "Subtraktif", "d": "mengurangi blok", "anak": [{"t": "frais"}, {"t": "gerinda"}]}, {"t": "Aditif", "d": "menambah lapis", "anak": [{"t": "SLA"}, {"t": "DLP"}]}, {"t": "Logam aditif", "d": "serbuk dilebur", "anak": [{"t": "SLM"}, {"t": "SLS"}]}]}}
```

**CAD** berarti merancang dengan bantuan komputer, sedangkan **CAM** berarti membuat dengan bantuan komputer. Gabungan keduanya menghubungkan data mulut dengan alat jadi.

Bab ini membahas alur digital, desain, frais, cetak tiga dimensi, bahan, pasca proses, serta akurasi dan etika.

Teknologi berubah cepat, sementara prinsip dasar tentang ketepatan dan tanggung jawab tetap.

Ada dua jalur: semuanya digital, atau campuran dengan cetakan biasa yang kemudian dipindai. Pilihannya mengikuti peralatan, kasus, dan keterampilan.

Belajar alur digital bukan berarti melupakan prinsip preparasi. Garis tepi yang jelas, ruang yang cukup, dan lapangan kering tetap menjadi syarat, bahkan lebih ketat.

Bayangkan alur ini sebagai rantai: kelemahan pada satu mata membuat seluruh hasil lemah, tidak peduli secanggih apa mata yang lain.

Perlu dibedakan antara mesin di klinik dan di laboratorium. Sistem di klinik memungkinkan restorasi selesai dalam satu kunjungan, tetapi menuntut dokter gigi atau asisten menguasai desain, frais, dan penyelesaian. Sistem di laboratorium memberi pilihan bahan lebih banyak dan dikerjakan tenaga yang terlatih.

Biaya pembelian, perawatan, lisensi perangkat lunak, dan pelatihan perlu dihitung jujur sebelum memutuskan. Alat yang jarang dipakai cepat menjadi beban.

Istilah yang sering muncul di brosur, seperti cepat, presisi, dan otomatis, perlu dibaca dengan kritis. Cepat pada tahap mesin belum tentu cepat secara keseluruhan bila desain diulang. Presisi mesin tidak berarti presisi hasil bila data masuknya kabur.

## Alur digital

```visual
{"id": "istilah", "jenis": "pasangan", "judul": "Istilah", "pasangan": [{"a": "CAD", "b": "desain dengan komputer"}, {"a": "CAM", "b": "membuat dengan komputer"}, {"a": "STL", "b": "berkas permukaan segitiga"}, {"a": "Nesting", "b": "menata bagian"}, {"a": "Support", "b": "penopang cetak"}, {"a": "Sumbu", "b": "arah gerak mesin"}]}
```

Data berasal dari pemindai di mulut atau pemindai model. Berkas bentuk permukaan, misalnya **STL**, berisi susunan segitiga kecil yang menggambarkan permukaan.

Alur digital dapat mengurangi sebagian kesalahan bahan cetak dan gips, tetapi membawa jenis kesalahan baru pada pemindaian, desain, dan mesin.

Berkas permukaan hanya menyimpan bentuk, bukan bahan. Format lain dapat menyertakan warna dan tekstur yang membantu komunikasi estetik.

Saat data dari rahang atas dan bawah digabung, rekaman gigitan digital dipakai untuk menentukan hubungan keduanya. Gigitan yang salah pada tahap ini akan membuat desain kontak salah.

Data yang berlubang sering ditambal otomatis oleh perangkat lunak, yang berbahaya bila lubang itu tepat di garis tepi.

Pemindaian model gips memakai pemindai meja memberi data yang stabil karena tidak terganggu air liur atau gerakan, tetapi membawa kesalahan dari cetakan dan gips. Pemindaian langsung di mulut memotong tahap itu, tetapi sensitif terhadap kelembapan dan jaringan yang menutupi tepi.

Berkas dikirim ke laboratorium lewat jaringan, sehingga perlu diberi identitas kasus yang jelas dan dikirim dengan cara yang aman.

Ketika memakai cetakan konvensional lalu memindainya, periksa dahulu model gips. Gelembung atau cacat pada garis tepi akan ikut terekam dan dipercaya oleh komputer sebagai bentuk gigi yang sebenarnya.

Memotong dan menandai die digital dilakukan seperti pada die fisik: bebas gangguan jaringan dan margin terlihat utuh.

## Desain

```visual
{"id": "desain", "jenis": "skema", "judul": "Merancang restorasi", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Lengkap.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">impor data</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Teliti.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tandai garis tepi</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Sesuai bahan.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">atur ruang semen</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Antagonis.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bentuk anatomi dan kontak</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Kekuatan.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">periksa tebal minimum</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Lengkap.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">impor data</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Teliti.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tandai garis tepi</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Sesuai bahan.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">atur ruang semen</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Antagonis.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bentuk anatomi dan kontak</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Kekuatan.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">periksa tebal minimum</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tandai garis tepi</text></svg>", "tab": "Ingat", "nada": "warn", "butir": ["Garis tepi salah menghasilkan celah."]}]}
```

```visual
{"id": "periksa", "jenis": "banding", "judul": "Yang diperiksa pada desain", "baris": ["Mengapa"], "panel": [{"judul": "Margin", "nilai": ["menentukan celah"], "nada": "bad"}, {"judul": "Tebal", "nilai": ["mencegah patah"], "nada": "warn"}, {"judul": "Kontak", "nilai": ["fungsi dan gusi"], "nada": "info"}, {"judul": "Oklusi", "nilai": ["kenyamanan"], "nada": "good"}]}
```

Operator menandai garis tepi, mengatur ruang semen, membentuk anatomi, dan memeriksa tebal minimum sesuai bahan.

Perangkat lunak menyarankan bentuk dari perpustakaan gigi, tetapi penyesuaian terhadap gigi lawan dan gigi sebelah tetap diperlukan.

Ruang semen yang disarankan berbeda menurut bahan dan sistem. Terlalu kecil membuat restorasi tak mau duduk, terlalu besar membuatnya longgar dan lapisan semen tebal.

Tebal minimum mengikuti data bahan. Zirkonia monolitik dapat lebih tipis daripada porselen, tetapi tetap ada batas.

Bentuk anatomi diatur agar kontak tidak terlalu ringan atau berat, dan oklusi mengikuti arah gerak rahang.

Sebelum dikirim ke mesin, desain diputar dan diperiksa dari semua sisi.

Desain yang baik juga memikirkan cara pembuatannya. Tepi setipis pisau dapat gompal saat difrais, dan sudut dalam yang sangat tajam tidak dapat diikuti mata bur.

Komunikasi antara dokter gigi dan perancang dapat dilakukan lewat gambar layar, sehingga persetujuan diberikan sebelum bahan dipotong.

Desain jembatan menambahkan pertimbangan konektor. Luas penampang konektor yang cukup menentukan ketahanan terhadap patah, dan angka minimumnya berbeda menurut bahan.

Pontik dibentuk agar dapat dibersihkan, tidak menekan gusi berlebihan, dan tetap tampak alami.

Untuk gigi tiruan lepasan digital, desain basis dan posisi gigi anasir dapat disimpan sehingga pembuatan ulang lebih mudah bila hilang atau patah.

## Manufaktur subtraktif

```visual
{"id": "frais", "jenis": "banding", "judul": "Mesin frais", "baris": ["Ciri"], "panel": [{"judul": "Tiga sumbu", "nilai": ["bentuk sederhana"], "nada": "info"}, {"judul": "Empat sumbu", "nilai": ["lebih luwes"], "nada": "info"}, {"judul": "Lima sumbu", "nilai": ["undercut dan bentuk rumit"], "nada": "good"}]}
```

```visual
{"id": "kering", "jenis": "pasangan", "judul": "Frais basah dan kering", "pasangan": [{"a": "Basah", "b": "keramik kaca"}, {"a": "Kering", "b": "zirkonia pra-sinter"}, {"a": "Pendingin", "b": "air bersih"}, {"a": "Debu", "b": "penyedot"}, {"a": "Mata bur", "b": "cek aus"}, {"a": "Kalibrasi", "b": "berkala"}]}
```

**Frais** mengurangi blok padat dengan mata bur yang dikendalikan komputer. Mesin dengan lebih banyak sumbu dapat membentuk lekuk yang lebih rumit.

Keramik kaca biasanya difrais basah, sedangkan zirkonia pra-sinter sering difrais kering.

Mata bur memiliki ukuran minimum, sehingga lekuk dalam yang sempit tidak dapat dibentuk sempurna dan mesin menambah ruang di sudut dalam.

Penataan benda pada blok mempertimbangkan arah, posisi penahan, dan penggunaan bahan. Penahan dipotong dan dirapikan sesudahnya.

Bahan yang dibuang pada frais cukup besar, sehingga perlu dikumpulkan sesuai aturan.

Suara dan getaran yang tidak biasa dapat menandakan mata bur patah atau blok longgar.

Sebelum tombol mulai ditekan, ada beberapa hal yang layak dipastikan, dari profil bahan sampai kondisi mata bur.

```visual
{"id": "siap", "jenis": "skema", "judul": "Sebelum mesin dijalankan", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Baku.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pilih profil bahan</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Tak tertukar.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">cek nomor kasus</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Normal.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">periksa pengaturan semen</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Benar jenisnya.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pasang blok atau resin</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Bur dan wadah.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">periksa kondisi alat</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Baku.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pilih profil bahan</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Tak tertukar.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">cek nomor kasus</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Normal.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">periksa pengaturan semen</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Benar jenisnya.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pasang blok atau resin</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Bur dan wadah.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">periksa kondisi alat</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">periksa pengaturan semen</text></svg>", "tab": "Ingat", "nada": "warn", "butir": ["Pengaturan khusus harus dikembalikan."]}]}
```

Mesin frais perlu dibersihkan setelah dipakai. Lumpur keramik dan debu zirkonia yang menumpuk mengganggu gerak sumbu dan mencemari kerja berikutnya.

Air pendingin diganti sesuai jadwal, dan saringannya diperiksa.

Mata bur memiliki batas usia pakai yang biasanya dihitung oleh mesin, tetapi tetap diperiksa secara visual.

Waktu frais bergantung pada ukuran, bahan, dan strategi lintasan. Strategi yang terlalu agresif mempercepat pekerjaan tetapi meningkatkan gompal pada tepi tipis dan keausan mata bur.

## Manufaktur aditif

```visual
{"id": "aditif", "jenis": "banding", "judul": "Cetak tiga dimensi", "baris": ["Prinsip"], "panel": [{"judul": "SLA", "nilai": ["laser keraskan resin cair"], "nada": "info"}, {"judul": "DLP", "nilai": ["proyektor keraskan selapis"], "nada": "good"}, {"judul": "FDM", "nilai": ["lelehan filamen"], "nada": "warn"}, {"judul": "SLM", "nilai": ["laser lebur serbuk logam"], "nada": "good"}]}
```

```visual
{"id": "lapis", "jenis": "zona", "judul": "Efek tebal lapisan", "zona": [{"t": "Tipis", "sub": "detail halus", "nada": "good", "butir": ["lebih lama"]}, {"t": "Tebal", "sub": "cepat", "nada": "warn", "butir": ["bertangga"]}, {"t": "Orientasi", "sub": "memengaruhi akurasi", "nada": "info", "butir": ["uji"]}]}
```

**Cetak tiga dimensi** membangun bentuk lapis demi lapis. Pada teknik resin, cahaya mengeraskan cairan; pada logam, laser melebur serbuk.

Tebal lapisan dan orientasi benda memengaruhi detail, kekuatan, dan waktu.

Teknik lain memakai material yang disemprotkan dalam tetesan lalu dikeraskan, atau serbuk yang disinter tanpa melebur penuh.

Benda yang menggantung memerlukan penopang agar tidak melengkung. Orientasi diatur agar penopang tidak menempel pada permukaan penting, seperti permukaan yang menyentuh gigi.

Resin yang kedaluwarsa atau sudah terpapar cahaya dapat menghasilkan cetakan gagal.

Printer logam memerlukan perlakuan panas sesudahnya untuk melepas tegangan.

Cetak tiga dimensi unggul untuk bentuk rumit dan produksi beberapa benda sekaligus dengan limbah lebih sedikit. Kelemahannya terletak pada pasca proses yang panjang dan mutu yang sangat bergantung pada kecocokan antara printer, resin, dan pengaturan.

Memakai resin merek lain pada pengaturan yang tidak divalidasi dapat menghasilkan benda yang tampak baik tetapi sifatnya tidak terjamin.

Suhu ruangan dan kocokan botol sebelum dipakai juga memengaruhi hasil cetak.

Platform cetak harus rata dan bersih, dan wadah resin diperiksa terhadap serpihan keras dari cetakan gagal sebelumnya. Serpihan dapat merusak lapisan dasar wadah.

Cetakan yang gagal sebaiknya ditelusuri penyebabnya, apakah penopang kurang, orientasi salah, atau bahan lama, sebelum mengulang dengan pengaturan yang sama.

## Bahan

```visual
{"id": "bahan", "jenis": "banding", "judul": "Bahan digital", "baris": ["Untuk"], "panel": [{"judul": "Blok PMMA", "nilai": ["sementara, basis"], "nada": "info"}, {"judul": "Komposit blok", "nilai": ["inlay, mahkota"], "nada": "good"}, {"judul": "Keramik kaca", "nilai": ["estetik"], "nada": "good"}, {"judul": "Zirkonia", "nilai": ["kuat"], "nada": "good"}]}
```

```visual
{"id": "resin", "jenis": "pasangan", "judul": "Resin cetak", "pasangan": [{"a": "Model", "b": "akurasi"}, {"a": "Panduan bedah", "b": "biokompatibel"}, {"a": "Sementara", "b": "jangka pendek"}, {"a": "Pola cor", "b": "terbakar bersih"}, {"a": "Cair belum keras", "b": "iritasi"}, {"a": "Label", "b": "indikasi resmi"}]}
```

Blok industri dibuat dalam kondisi terkendali sehingga umumnya lebih seragam daripada bahan yang dicampur di kursi. Resin cetak memiliki indikasi yang berbeda-beda dan tidak boleh dipertukarkan.

Blok komposit dan PMMA industri dipolimerisasi pada tekanan dan suhu terkendali sehingga sisa monomer umumnya rendah.

Blok bergradasi warna memungkinkan hasil estetik tanpa lapisan porselen tambahan.

Resin untuk panduan bedah atau bagian yang menyentuh jaringan harus memiliki bukti biokompatibilitas untuk penggunaan tersebut.

Untuk restorasi tetap hasil cetak, bukti jangka panjang masih berkembang, sehingga indikasi resmi dan anjuran terbaru perlu diikuti, dan pasien diberi tahu secara jujur.

Bahan frais keramik membawa bukti yang lebih lama, tetapi tetap memerlukan desain dan sementasi yang benar.

Warna bahan digital mengikuti panduan warna, tetapi hasil akhir juga dipengaruhi tebal dan warna gigi di bawahnya. Foto dengan tab warna tetap berguna untuk komunikasi.

Bahan yang kuat belum tentu paling cocok. Gigi lawan, kebiasaan menggertakkan gigi, ruang tersedia, dan kebutuhan estetik ikut menentukan.

## Pasca proses

```visual
{"id": "pasca", "jenis": "skema", "judul": "Pasca proses cetak resin", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Hati-hati.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lepas dari platform</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Sesuai label.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">cuci dengan pelarut</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Tuntas.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">keringkan</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Waktu cukup.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">sinar pengerasan akhir</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Bekas.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lepas penopang dan haluskan</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Hati-hati.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lepas dari platform</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Sesuai label.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">cuci dengan pelarut</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Tuntas.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">keringkan</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Waktu cukup.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">sinar pengerasan akhir</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Bekas.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lepas penopang dan haluskan</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">sinar pengerasan akhir</text></svg>", "tab": "Ingat", "nada": "warn", "butir": ["Pengerasan kurang meninggalkan sisa monomer."]}]}
```

```visual
{"id": "sinter", "jenis": "alur", "judul": "Pasca frais zirkonia", "langkah": [{"t": "Keringkan", "d": "buang lembap", "nada": "info"}, {"t": "Warnai", "d": "bila perlu", "nada": "info"}, {"t": "Sinter", "d": "menyusut", "nada": "warn"}, {"t": "Poles", "d": "akhir", "nada": "good"}]}
```

Benda cetak resin harus dicuci dan dikeraskan akhir. Zirkonia harus disinter dan menyusut, sedangkan disilikat perlu kristalisasi.

Pencucian yang terlalu lama dapat merusak permukaan, terlalu singkat meninggalkan resin cair. Waktu pengerasan akhir yang kurang menurunkan kekuatan dan meninggalkan monomer.

Penopang dipotong hati-hati agar tidak merusak permukaan yang penting, lalu bekasnya diratakan.

Setelah sinter, kesesuaian diperiksa karena perubahan ukuran dapat berbeda bila faktor penyusutan salah.

Urutan pasca proses tidak boleh ditukar. Mengeraskan sebelum dicuci bersih mengunci lapisan resin cair di permukaan, sehingga dimensi berubah dan permukaan tetap mengiritasi.

Pelarut pencuci yang sudah jenuh tidak lagi membersihkan dengan baik dan perlu diganti.

Poles akhir mengurangi penumpukan plak dan keausan gigi lawan.

Glasir dan pewarnaan pada keramik kaca dilakukan dalam tungku dengan program yang sesuai. Program yang salah mengubah warna atau membuat permukaan keruh.

Setelah semua proses, restorasi diperiksa kembali di bawah pembesaran terhadap retak halus dan tepi gompal.

## Akurasi, keselamatan, dan etika

```visual
{"id": "akurasi", "jenis": "zona", "judul": "Sumber kesalahan", "zona": [{"t": "Data", "sub": "pindaian buruk", "nada": "bad", "butir": ["ulang"]}, {"t": "Desain", "sub": "parameter salah", "nada": "warn", "butir": ["cek"]}, {"t": "Mesin", "sub": "aus, kalibrasi", "nada": "warn", "butir": ["rawat"]}, {"t": "Akhir", "sub": "susut", "nada": "info", "butir": ["ikuti label"]}]}
```

```visual
{"id": "aman", "jenis": "pasangan", "judul": "Keselamatan", "pasangan": [{"a": "Resin cair", "b": "sarung tangan"}, {"a": "Uap", "b": "ventilasi"}, {"a": "Pelarut", "b": "jauh dari api"}, {"a": "Sinar UV", "b": "pelindung mata"}, {"a": "Debu frais", "b": "masker"}, {"a": "Limbah", "b": "sesuai aturan"}]}
```

```visual
{"id": "etika", "jenis": "skema", "judul": "Menjaga data dan mutu", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Privasi.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">simpan data aman</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Telusur.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">catat bahan dan lot</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Bandingkan.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">verifikasi hasil</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Dokter.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tinjau klinis</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Ulang bila rusak.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">arsipkan berkas desain</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Privasi.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">simpan data aman</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Telusur.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">catat bahan dan lot</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Bandingkan.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">verifikasi hasil</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Dokter.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tinjau klinis</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Ulang bila rusak.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">arsipkan berkas desain</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tinjau klinis</text></svg>", "tab": "Ingat", "nada": "info", "butir": ["Tanggung jawab klinis tetap pada dokter gigi."]}]}
```

Mesin yang tidak dikalibrasi atau mata bur aus menghasilkan ukuran yang meleset. Data pasien disimpan aman, dan keputusan klinis tetap pada dokter gigi.

Memeriksa akurasi dapat dilakukan dengan mencetak benda uji secara berkala dan mengukurnya. Hasil yang bergeser menandakan perlunya kalibrasi.

Perlindungan hak pasien mencakup persetujuan tentang penyimpanan dan pengiriman data, terutama bila dikirim ke luar daerah atau negara.

Pemasok perangkat lunak dan mesin dapat mengubah pengaturan lewat pembaruan, sehingga hasil perlu diverifikasi ulang setelahnya.

Catatan yang rapi menghubungkan satu alat dengan data, bahan, dan orang yang membuatnya.

```visual
{"id": "dokumen", "jenis": "pasangan", "judul": "Catatan setiap kasus", "pasangan": [{"a": "Identitas", "b": "nomor kasus"}, {"a": "Bahan", "b": "merek dan lot"}, {"a": "Mesin", "b": "profil dipakai"}, {"a": "Berkas", "b": "versi desain"}, {"a": "Operator", "b": "nama"}, {"a": "Hasil", "b": "diterima atau diulang"}]}
```

Etika juga menyangkut kejujuran tentang asal pekerjaan. Pasien berhak tahu bahan apa yang dipasang di mulut mereka, dan catatan lot memungkinkan tindakan bila suatu saat ada penarikan produk.

Perangkat lunak yang memakai saran otomatis membantu, tetapi saran itu harus dinilai, bukan diterima mentah.

Cadangan berkas disimpan di tempat terpisah agar kerusakan satu komputer tidak menghapus riwayat pasien.

Uap resin dan pelarut menumpuk di ruang kecil, sehingga printer dan bak pencuci ditempatkan di area berventilasi, jauh dari tempat makan dan ruang tunggu.

Sisa resin cair, tisu yang terkena, dan pelarut bekas diperlakukan sebagai limbah berbahaya sesuai aturan setempat.

Pelatihan berkala bagi semua pengguna alat mencegah kebiasaan jalan pintas menjadi budaya.

## Penerapan klinis

```visual
{"id": "algo", "jenis": "pohon", "judul": "Algoritma: memilih cara buat", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Perlu kekuatan tinggi dan estetik keramik?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Frais keramik atau zirkonia", "alasan": "Ikuti pasca proses.", "nada": "good"}, "c": {"tanya": "Perlu model atau panduan?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Cetak resin sesuai indikasi", "alasan": "Cuci dan keraskan.", "nada": "info"}, "e": {"hasil": "Frais PMMA atau komposit", "alasan": "Untuk sementara atau inlay.", "nada": "info"}}}
```

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus: mahkota digital terlalu longgar", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Ruang semen di desain terlalu besar?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Koreksi parameter", "alasan": "Buat ulang.", "nada": "warn"}, "c": {"tanya": "Pindaian margin jelas?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Periksa mata bur dan kalibrasi", "alasan": "Rawat mesin.", "nada": "info"}, "e": {"hasil": "Pindai ulang dengan retraksi", "alasan": "Lapangan kering.", "nada": "warn"}}}
```

Pada kasus pembuka, perbaiki parameter, buat ulang, dan jadikan pengaturan baku sebagai bagian dari daftar periksa sebelum memulai setiap kasus.

> [!warning] Resin cair
> Hindari sentuhan kulit dan uapnya.

> [!klinis] Cek parameter
> Ruang semen yang salah membuat longgar atau sesak.

> [!tip] Cara ingat
> Data, desain, buat, selesaikan.

Bila restorasi tidak pas, telusuri dari data sampai akhir sebelum menyalahkan mesin. Banyak masalah ternyata berasal dari pindaian atau desain.

Pada kasus model atau panduan bedah, kesalahan kecil juga berdampak. Panduan yang tidak duduk penuh dapat mengarahkan bor ke posisi keliru, sehingga kedudukannya diperiksa melalui jendela pengamatan sebelum dipakai.

Bila ragu terhadap hasil, jangan pakai. Membuat ulang jauh lebih murah daripada memperbaiki akibat di mulut pasien.

## Sudut Dokter Gigi

Jelaskan kepada pasien bahwa teknologi membantu, tetapi pemeriksaan pas dan gigitan tetap dilakukan. Jangan menjanjikan hasil sempurna hanya karena memakai komputer.

Catat bahan, merek, dan lot pada rekam medis.

## Pola kasus high-yield {highyield}

- CAD desain, CAM buat.
- Subtraktif frais, aditif cetak.
- Resin cetak: cuci dan keraskan.
- Zirkonia: sinter menyusut.
- Parameter salah: tidak pas.

Latihan pertama: gambar alur digital dari pindaian sampai pasang dan tandai satu risiko pada tiap tahap.

Latihan kedua: pada perangkat lunak latihan, ubah ruang semen dan amati pengaruhnya pada desain.

Latihan ketiga: bandingkan benda hasil frais dan cetak pada permukaan dalam dan tepinya.

Latihan keempat: susun daftar periksa sebelum memulai setiap kasus digital.

Latihan kelima: perankan menjelaskan kepada pasien bagaimana data mulut mereka disimpan.

Latihan keenam: diskusikan kapan alur konvensional masih lebih baik daripada digital.

Sebagai pegangan, data bersih, desain diperiksa, mesin dirawat, pasca proses tuntas, dan hasil diverifikasi di mulut.

Pada akhirnya, mesin tidak memiliki pertimbangan klinis. Ia tidak tahu apakah pasien menggertakkan gigi, apakah gusi sedang meradang, atau apakah warna gigi tetangga sudah berubah. Semua pertimbangan itu datang dari dokter gigi dan teknisi yang mengoperasikannya.

Karena itu, keterampilan klinis dan kebiasaan memeriksa tetap menjadi inti, sedangkan alat digital adalah cara untuk menjalankan keputusan itu dengan lebih konsisten.

Bila ada fitur otomatis baru, uji dulu pada kasus percobaan, bandingkan hasilnya, dan baru percayakan pada pasien setelah terbukti sesuai.

Dokter gigi yang tidak mengoperasikan mesin sendiri tetap perlu memahami prosesnya agar dapat memberi perintah yang jelas, menilai hasil dengan adil, dan berdiskusi dengan laboratorium memakai istilah yang sama.

Kalimat sederhana seperti bahan yang diminta, letak garis tepi, dan warna, ditambah foto klinis, sering mencegah satu kali pengerjaan ulang.

Latihan ketujuh: kumpulkan tiga contoh pekerjaan yang diulang, lalu golongkan sumber kesalahannya pada data, desain, mesin, atau pasca proses.

Latihan kedelapan: tulis catatan kasus lengkap untuk satu restorasi digital seperti yang akan diperiksa orang lain setahun kemudian.

Dengan kebiasaan itu, teknologi menjadi alat belajar: setiap kegagalan meninggalkan jejak yang bisa dibaca, dan mutu meningkat dari waktu ke waktu tanpa bergantung pada keberuntungan.

Yang terpenting, ukur keberhasilan bukan dari canggihnya layar, tetapi dari restorasi yang duduk pas, gigitan yang nyaman, gusi yang tetap sehat, dan pasien yang tidak perlu datang berulang kali.

## Flashcard {kartu}

- [alur digital] Pada teknologi digital, kepanjangan desain berbantuan komputer? :: Disebut CAD
- [alur digital] Pada teknologi digital, kepanjangan membuat berbantuan komputer? :: Disebut CAM
- [alur digital] Pada teknologi digital, berkas permukaan segitiga umum? :: Berkas STL
- [alur digital] Pada teknologi digital, sumber data dari mulut? :: Pemindai intraoral
- [alur digital] Pada teknologi digital, menata bagian pada blok? :: Disebut nesting
- [desain] Batas akhir restorasi di desain? :: Garis tepi
- [desain] Celah yang diatur untuk semen? :: Ruang semen
- [desain] Pada teknologi digital, yang mencegah restorasi patah? :: Tebal minimum
- [desain] Acuan hubungan gigit saat desain? :: Gigi antagonis
- [desain] Pada teknologi digital, sumber bentuk awal gigi? :: Perpustakaan gigi
- [manufaktur subtraktif] Pada teknologi digital, proses mengurangi blok disebut? :: Disebut frais
- [manufaktur subtraktif] Pada teknologi digital, mesin untuk bentuk rumit? :: Lima sumbu
- [manufaktur subtraktif] Pada teknologi digital, keramik kaca difrais secara? :: Secara basah
- [manufaktur subtraktif] Pada teknologi digital, zirkonia pra-sinter difrais? :: Secara kering
- [manufaktur subtraktif] Pada teknologi digital, mata bur aus menimbulkan? :: Ukuran meleset
- [manufaktur aditif] Cetak lapis demi lapis disebut? :: Manufaktur aditif
- [manufaktur aditif] Pada teknologi digital, laser mengeraskan resin cair? :: Teknik SLA
- [manufaktur aditif] Pada teknologi digital, proyektor keraskan selapis? :: Teknik DLP
- [manufaktur aditif] Pada teknologi digital, laser melebur serbuk logam? :: Teknik SLM
- [manufaktur aditif] Pada teknologi digital, penopang bagian menggantung? :: Disebut support
- [bahan] Pada teknologi digital, bahan blok untuk sementara? :: Blok PMMA
- [bahan] Pada teknologi digital, bahan kuat untuk posterior? :: Bahan zirkonia
- [bahan] Pada teknologi digital, resin cetak dipakai sesuai? :: Indikasi resmi
- [bahan] Resin untuk pola cor harus? :: Terbakar bersih
- [bahan] Pada teknologi digital, blok industri umumnya lebih? :: Lebih seragam
- [pasca proses] Pada teknologi digital, langkah setelah lepas platform? :: Cuci pelarut
- [pasca proses] Pada teknologi digital, pengerasan terakhir resin cetak? :: Sinar akhir
- [pasca proses] Pada teknologi digital, zirkonia setelah frais perlu? :: Proses sinter
- [pasca proses] Pada teknologi digital, disilikat biru perlu? :: Proses kristalisasi
- [pasca proses] Pada teknologi digital, pengerasan kurang meninggalkan? :: Sisa monomer
- [akurasi, keselamatan, dan etika] Pada teknologi digital, pemeliharaan agar ukuran tepat? :: Kalibrasi berkala
- [akurasi, keselamatan, dan etika] Pada teknologi digital, pelindung tangan dari resin? :: Sarung tangan
- [akurasi, keselamatan, dan etika] Pada teknologi digital, data pasien harus? :: Disimpan aman
- [akurasi, keselamatan, dan etika] Pada teknologi digital, keputusan klinis tetap pada? :: Dokter gigi
- [akurasi, keselamatan, dan etika] Pada teknologi digital, pencatatan bahan untuk? :: Penelusuran lot
- [alur digital] Kesalahan baru pada alur digital? :: Kesalahan pindaian
- [desain] Pada teknologi digital, operator salah parameter menyebabkan? :: Restorasi longgar
- [manufaktur aditif] Pada teknologi digital, lapisan tipis menghasilkan? :: Detail halus
- [pasca proses] Pada teknologi digital, zirkonia saat sinter akan? :: Ikut menyusut
- [bahan] Pada teknologi digital, bahan estetik keramik digital? :: Keramik kaca
