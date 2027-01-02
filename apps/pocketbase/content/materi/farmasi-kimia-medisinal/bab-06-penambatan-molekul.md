<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menilai struktur protein target.
- Menyiapkan ligan dan reseptor.
- Memahami fungsi skor.
- Memvalidasi protokol penambatan.
- Menafsirkan penapisan virtual dengan kritis.

## Kasus pembuka

Seorang mahasiswa menambatkan ratusan senyawa ke sebuah enzim bakteri. Ia memilih senyawa dengan skor terbaik dan menyebutnya calon antibiotik unggul. Saat diuji di laboratorium, senyawa itu sama sekali tidak aktif.

Apakah metodenya salah, atau kesimpulannya yang terlalu jauh?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Penambatan molekul", "d": "menebak cara menempel", "anak": [{"t": "Protein", "d": "struktur", "anak": [{"t": "PDB"}]}, {"t": "Persiapan", "d": "ligan", "anak": [{"t": "pH"}]}, {"t": "Skor", "d": "fungsi", "anak": [{"t": "Energi"}]}, {"t": "Validasi", "d": "redock", "anak": [{"t": "RMSD"}]}, {"t": "Virtual", "d": "saring", "anak": [{"t": "Hit"}]}]}}
```

**Penambatan molekul** atau docking adalah cara komputer memperkirakan bagaimana sebuah molekul kecil (ligan) menempel pada protein, termasuk posisi, arah, dan bentuknya, serta memberi perkiraan seberapa baik kecocokannya. Ia berguna untuk menyusun dugaan, bukan membuktikan khasiat.

```visual
{"id": "alur", "jenis": "skema", "judul": "Alur penambatan: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"protein, ligan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Siapkan</text></g><g data-tip=\"banyak posisi\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Cari pose</text></g><g data-tip=\"urutkan\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Beri skor</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga tahap"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"protein, ligan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Siapkan</text></g><g data-tip=\"banyak posisi\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Cari pose</text></g><g data-tip=\"urutkan\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Beri skor</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Mutu awal"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"protein, ligan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Siapkan</text></g><g data-tip=\"banyak posisi\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Cari pose</text></g><g data-tip=\"urutkan\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Beri skor</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Pencarian"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"protein, ligan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Siapkan</text></g><g data-tip=\"banyak posisi\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Cari pose</text></g><g data-tip=\"urutkan\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Beri skor</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Perkiraan"]}]}
```

Dua masalah dipecahkan sekaligus. Pertama, pencarian pose: mencoba banyak posisi dan bentuk. Kedua, penilaian: menentukan pose mana yang paling masuk akal. Keduanya dapat salah, sehingga hasil selalu perlu diperiksa.

Bayangkan mencari posisi duduk paling nyaman di sebuah kursi yang bentuknya rumit dalam gelap. Anda mencoba banyak posisi, lalu menilai mana yang paling pas. Penambatan melakukan hal serupa, hanya saja kursinya protein dan penilaiannya dengan rumus. Karena rumusnya disederhanakan, posisi yang tampak nyaman menurut rumus belum tentu nyaman di dunia nyata.

Karena itu penambatan paling berguna untuk mempersempit pilihan dan menyusun dugaan yang dapat diuji, misalnya gugus mana yang mungkin mengikat residu tertentu. Dugaan tersebut kemudian menjadi dasar rancangan senyawa berikutnya.

Sebelum memulai, rumuskan pertanyaannya. Apakah ingin memahami cara ikat satu senyawa, membandingkan beberapa turunan, atau menyaring pustaka besar? Setiap pertanyaan menuntut tingkat ketelitian dan waktu komputasi yang berbeda.

```visual
{"id": "guna", "jenis": "banding", "judul": "Kegunaan penambatan", "baris": ["Tingkat percaya"], "panel": [{"judul": "Menebak pose", "nilai": ["cukup berguna"], "nada": "good"}, {"judul": "Menyaring pustaka", "nilai": ["memperkaya, bukan memastikan"], "nada": "info"}, {"judul": "Mengurutkan turunan", "nilai": ["lemah"], "nada": "warn"}, {"judul": "Membuktikan khasiat", "nilai": ["tidak bisa"], "nada": "bad"}]}
```

Tingkat kepercayaan terhadap hasil penambatan bergantung pada apa yang ditanyakan. Menebak bagaimana satu ligan duduk pada kantong yang sudah dikenal relatif lebih andal daripada meramalkan seberapa kuat ligan itu bekerja. Semakin jauh pertanyaan dari cara protokol divalidasi, semakin kecil kepercayaan yang layak diberikan.

Penambatan juga berbeda dengan simulasi penuh. Ia membuat banyak penyederhanaan demi kecepatan: protein sering dianggap diam, pelarut diabaikan atau diwakili kasar, dan entropi diperkirakan sekenanya. Penyederhanaan itu bukan kesalahan selama pemakainya tahu apa yang dikorbankan.

Keluaran yang paling berharga sering bukan angka skor, melainkan gambaran interaksi: residu mana yang membentuk ikatan hidrogen, bagian mana yang menempel pada daerah lipofil, dan ruang mana yang masih kosong. Informasi itu menuntun perubahan struktur yang dapat diuji.

Sepanjang bab ini, ingat bahwa komputer menjawab persis pertanyaan yang diajukan dengan data yang diberikan. Bila strukturnya keliru, ligannya salah disiapkan, atau kotaknya di tempat yang salah, jawabannya tetap keluar dengan angka yang tampak meyakinkan. Tanggung jawab memeriksa masukan ada pada pemakai.

Contoh nyata membantu. Seorang peneliti ingin tahu mengapa dua turunan dengan struktur hampir sama berbeda aktivitas. Penambatan dapat menunjukkan bahwa turunan yang lebih aktif memiliki satu gugus tambahan yang mengisi rongga kecil. Penjelasan itu masuk akal dan bisa diuji dengan membuat turunan lain yang mengisi atau tidak mengisi rongga tersebut.

Sebaliknya, bila penambatan menghasilkan penjelasan yang bertentangan dengan data percobaan, data percobaan yang diikuti dan protokolnya yang diperiksa ulang.

Perbandingan antar turunan seperti itu lebih aman daripada meramalkan angka aktivitas, karena kesalahan sistematik pada perhitungan cenderung sama untuk senyawa yang mirip dan saling meniadakan sebagian.

## Struktur protein target

```visual
{"id": "sumber", "jenis": "banding", "judul": "Sumber struktur protein", "baris": ["Ciri"], "panel": [{"judul": "Kristalografi", "nilai": ["resolusi tinggi, keadaan kristal"], "nada": "good"}, {"judul": "Cryo-EM", "nilai": ["kompleks besar"], "nada": "info"}, {"judul": "NMR", "nilai": ["dalam larutan, protein kecil"], "nada": "warn"}, {"judul": "Model prediksi", "nilai": ["perlu hati-hati di kantong"], "nada": "bad"}]}
```

Titik awalnya adalah **struktur tiga dimensi** protein, sering dari basis data struktur protein. Struktur kristalografi sinar-X umum dipakai. Resolusi menyatakan kerincian: angka dalam angstrom yang lebih kecil berarti lebih rinci.

```visual
{"id": "cek", "jenis": "pasangan", "judul": "Memeriksa struktur", "pasangan": [{"a": "Resolusi", "b": "angka kecil lebih rinci"}, {"a": "Kelengkapan", "b": "loop yang hilang"}, {"a": "Ligan terikat", "b": "petunjuk kantong"}, {"a": "Air penting", "b": "jembatan hidrogen"}, {"a": "Ion logam", "b": "bagian sisi aktif"}]}
```

Struktur sebaiknya dipilih yang memiliki ligan terikat di kantong yang dituju, karena memberi petunjuk posisi dan bentuk kantong. Perlu diperiksa apakah ada bagian yang hilang, mutasi buatan, atau keadaan protein (aktif atau tidak aktif) yang tidak cocok dengan pertanyaan.

Protein bergerak. Struktur kristal hanyalah satu potret, sehingga kantong yang tampak tertutup dapat terbuka dalam kenyataan. Model hasil prediksi berguna bila struktur percobaan tidak ada, tetapi daerah kantong perlu ditelaah lebih hati-hati.

Satu protein sering memiliki banyak struktur di basis data, dengan ligan dan keadaan berbeda. Memilih satu di antaranya tanpa alasan dapat mengubah hasil secara besar. Beberapa peneliti menambatkan pada lebih dari satu struktur untuk menampung kelenturan protein.

Nilai faktor suhu dan peta kerapatan elektron membantu menilai seberapa yakin posisi tiap atom. Residu di sekitar kantong yang posisinya tidak pasti perlu ditandai, karena pose yang bergantung padanya menjadi lemah.

Sisi aktif enzim dan kantong alosterik juga berbeda. Bila tujuannya menghambat di tempat alosterik, kantong yang dipilih bukan tempat substrat. Mengetahui mekanisme yang dicari menentukan letak kotak pencarian.

Protein dari spesies yang berbeda dapat memiliki perbedaan kecil di kantong. Penambatan pada struktur bakteri untuk mencari antibiotik idealnya juga membandingkan dengan protein manusia yang serupa, agar dugaan selektivitas punya dasar.

Sebelum menjalankan ribuan senyawa, jalankan satu atau dua contoh yang hasilnya sudah diketahui dan periksa keluarannya dengan teliti. Kebiasaan kecil ini sering menangkap kesalahan berkas, format, atau muatan sejak awal.

Berkas masukan memiliki format tertentu dengan muatan parsial untuk tiap atom. Kesalahan konversi antar format dapat menghilangkan ikatan rangkap atau mengubah muatan tanpa terlihat, sehingga struktur hasil konversi perlu dilihat ulang sebelum dipakai.

Menyimpan salinan berkas sebelum dan sesudah persiapan memudahkan menemukan di langkah mana perubahan yang tidak diinginkan muncul, dan membuat pekerjaan dapat diulang oleh orang lain.

## Persiapan ligan dan reseptor

```visual
{"id": "siap_p", "jenis": "alur", "judul": "Menyiapkan protein", "langkah": [{"t": "Pilih rantai dan kantong", "d": "", "nada": "info"}, {"t": "Tambah hidrogen", "d": "sesuai pH", "nada": "warn"}, {"t": "Atur status residu", "d": "His, Asp, Glu", "nada": "good"}, {"t": "Putuskan air dan ion", "d": "", "nada": "bad"}]}
```

Struktur percobaan sering tidak memuat hidrogen. Menambahkannya berarti memilih status protonasi: residu histidin, misalnya, dapat bermuatan atau tidak, dan pilihan itu mengubah ikatan hidrogen yang mungkin terbentuk.

```visual
{"id": "siap_l", "jenis": "alur", "judul": "Menyiapkan ligan", "langkah": [{"t": "Struktur 2D jadi 3D", "d": "", "nada": "info"}, {"t": "Status ionisasi pH 7,4", "d": "", "nada": "warn"}, {"t": "Stereoisomer dan tautomer", "d": "", "nada": "good"}, {"t": "Ikatan putar dan konformer", "d": "", "nada": "bad"}]}
```

Ligan perlu disiapkan dengan status ionisasi pada pH terkait, stereokimia yang benar, dan bentuk tautomer yang masuk akal. Kesalahan pada tahap ini tidak dapat diperbaiki oleh algoritma secanggih apa pun.

```visual
{"id": "grid", "jenis": "banding", "judul": "Ruang pencarian", "baris": ["Akibat"], "panel": [{"judul": "Kotak terlalu kecil", "nilai": ["pose benar terpotong"], "nada": "bad"}, {"judul": "Kotak pas", "nilai": ["efisien dan lengkap"], "nada": "good"}, {"judul": "Kotak terlalu besar", "nilai": ["lambat, banyak pose salah"], "nada": "warn"}]}
```

Ruang pencarian dibatasi oleh kotak di sekitar kantong. Kotak yang tepat membuat pencarian efisien. Molekul dengan banyak ikatan putar memiliki banyak bentuk sehingga lebih sulit dicari dengan lengkap.

Molekul air tertentu dapat menjadi jembatan antara ligan dan protein. Bila air itu dihapus, ikatan jembatan hilang dan pose yang benar mungkin tidak ditemukan. Bila dipertahankan secara keliru, ia menghalangi ligan lain. Keputusan ini didasarkan pada struktur dan literatur, bukan kebiasaan.

Ion logam di sisi aktif perlu diberi muatan dan cara koordinasi yang benar. Banyak fungsi skor menangani logam dengan kurang baik sehingga hasil pada enzim logam perlu perhatian ekstra.

```visual
{"id": "lapor", "jenis": "pasangan", "judul": "Yang wajib dilaporkan", "pasangan": [{"a": "Struktur", "b": "kode dan resolusi"}, {"a": "Persiapan", "b": "pH, air, ion"}, {"a": "Kotak", "b": "pusat dan ukuran"}, {"a": "Perangkat", "b": "nama dan versi"}, {"a": "Validasi", "b": "nilai RMSD"}]}
```

Laporan yang baik mencantumkan semua pilihan di atas sehingga orang lain dapat mengulang hasil. Tanpa informasi itu, angka skor tidak bisa dibandingkan maupun diverifikasi, dan pembaca tidak dapat menilai apakah kesimpulannya pantas.

Perbedaan versi perangkat lunak dan pengaturan pencarian dapat memberi hasil berbeda. Menjalankan beberapa kali dan memeriksa apakah pose teratas konsisten adalah cara sederhana memperkirakan kestabilan.

Tautomer yang salah dapat mengubah donor menjadi akseptor sehingga ikatan hidrogen yang diperkirakan menjadi terbalik. Menyertakan beberapa bentuk yang masuk akal lalu memeriksa hasilnya lebih aman daripada menebak satu.

Fungsi berbasis pembelajaran mesin dapat tampak sangat akurat pada data mirip latihannya dan jauh lebih lemah pada protein atau kerangka baru. Kemampuannya pada kasus yang benar-benar baru perlu diuji tersendiri.

Fungsi skor juga memiliki parameter yang dikembangkan pada jenis protein tertentu. Protein dengan sisi aktif yang tidak lazim bisa berada di luar kemampuan fungsi itu, sehingga validasi pada protein yang bersangkutan menjadi wajib.

## Fungsi skor

```visual
{"id": "skor", "jenis": "banding", "judul": "Jenis fungsi skor", "baris": ["Dasar"], "panel": [{"judul": "Medan gaya", "nilai": ["energi fisik antar atom"], "nada": "info"}, {"judul": "Empiris", "nilai": ["bobot dari data percobaan"], "nada": "good"}, {"judul": "Berbasis pengetahuan", "nilai": ["statistik kontak struktur"], "nada": "warn"}, {"judul": "Pembelajaran mesin", "nilai": ["pola dari banyak data"], "nada": "bad"}]}
```

**Fungsi skor** memberi angka untuk tiap pose. Angka itu sering dinyatakan seperti energi, dengan nilai lebih negatif dianggap lebih baik, tetapi ia adalah perkiraan kasar, bukan energi ikatan yang sebenarnya.

Fungsi skor biasanya cukup baik untuk menemukan pose dan membedakan yang jelas buruk, tetapi lemah dalam mengurutkan senyawa mirip menurut kekuatan aktivitas. Perbedaan skor kecil antar senyawa sebaiknya tidak dibesar-besarkan.

Skor juga cenderung menguntungkan molekul besar karena banyak kontak. Membagi skor dengan jumlah atom berat membantu memperhatikan efisiensi, dan sifat fisikokimia tetap diperiksa terpisah.

Skor konsensus, yaitu menggabungkan beberapa fungsi skor, kadang membantu karena setiap fungsi punya kelemahan berbeda. Itu bukan jaminan. Penelaahan pose secara manual, memeriksa apakah ikatan hidrogen punya sudut wajar dan gugus polar tidak tertanam tanpa pasangan, sering menyingkirkan hasil yang tidak masuk akal.

Banyak fungsi skor memberi penalti bagi pose yang terlalu berdekatan antar atom, memberi bonus bagi ikatan hidrogen dan kontak lipofil, serta memperkirakan kerugian akibat terkuncinya ikatan putar. Penyederhanaan itu membuat perhitungan cepat sehingga jutaan senyawa dapat dinilai, tetapi mengorbankan ketelitian.

Energi pelarutan juga sulit ditangani. Gugus bermuatan yang harus melepas air sebelum masuk kantong membayar harga yang sering diremehkan skor sederhana, sehingga molekul bermuatan banyak dapat tampak terlalu baik.

Skor dari protokol yang berbeda tidak dapat dibandingkan langsung. Angka minus sembilan dari satu program tidak sama artinya dengan minus sembilan dari program lain, sehingga perbandingan harus dilakukan dalam protokol yang sama.

Jumlah senyawa aktif dan pengecoh juga perlu dilaporkan, karena faktor pengayaan bergantung pada proporsinya dan pada seberapa dalam daftar yang dilihat.

Catatan validasi sebaiknya ditulis bahkan ketika hasilnya buruk, karena kegagalan menunjukkan batas metode pada target tersebut dan mencegah orang lain mengulang kesalahan yang sama.

## Validasi penambatan

```visual
{"id": "valid", "jenis": "skema", "judul": "Validasi: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"ligan asli\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Redocking</text></g><g data-tip=\"banding pose\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">RMSD</text></g><g data-tip=\"aktif vs tidak\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Decoy</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga cek"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"ligan asli\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Redocking</text></g><g data-tip=\"banding pose\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">RMSD</text></g><g data-tip=\"aktif vs tidak\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Decoy</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Bisa ulang pose?"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"ligan asli\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Redocking</text></g><g data-tip=\"banding pose\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">RMSD</text></g><g data-tip=\"aktif vs tidak\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Decoy</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Seberapa dekat?"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"ligan asli\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Redocking</text></g><g data-tip=\"banding pose\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">RMSD</text></g><g data-tip=\"aktif vs tidak\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Decoy</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Bisa memilah?"]}]}
```

Sebelum percaya pada hasil, protokol harus membuktikan diri. Langkah paling lazim adalah **redocking**: ligan yang ada pada struktur dikeluarkan lalu ditambatkan kembali, dan posisinya dibandingkan dengan posisi aslinya.

```visual
{"id": "kalk_rmsd", "jenis": "kalkulator", "judul": "Jarak dua pose (RMSD)", "input": [{"k": "a", "l": "Geser atom 1 ×10", "v": 12, "u": "Å"}, {"k": "b", "l": "Geser atom 2 ×10", "v": 16, "u": "Å"}], "langkah": [], "hasil": {"l": "RMSD ×10", "f": "sqrt((pow(a,2)+pow(b,2))/2)", "u": "Å", "catatan": "Akar rata-rata kuadrat."}, "contoh": [{"nama": "lain", "nilai": {"a": 30, "b": 40}}]}
```

```visual
{"id": "batas", "jenis": "banding", "judul": "Membaca RMSD", "baris": ["Arti"], "panel": [{"judul": "≤ 2 Å", "nilai": ["pose dianggap berhasil"], "nada": "good"}, {"judul": "2 sampai 3 Å", "nilai": ["ragu"], "nada": "warn"}, {"judul": "> 3 Å", "nilai": ["gagal mereproduksi"], "nada": "bad"}]}
```

**RMSD** adalah akar rata-rata kuadrat selisih posisi atom. Nilai sekitar 2 angstrom atau kurang umumnya dianggap berhasil mereproduksi pose. Ambang ini konvensi, bukan jaminan.

```visual
{"id": "kalk_enr", "jenis": "kalkulator", "judul": "Faktor pengayaan", "input": [{"k": "h", "l": "Aktif di bagian atas", "v": 20, "u": ""}, {"k": "n", "l": "Jumlah bagian atas", "v": 100, "u": ""}, {"k": "a", "l": "Total aktif", "v": 50, "u": ""}, {"k": "t", "l": "Total senyawa", "v": 1000, "u": ""}], "langkah": [], "hasil": {"l": "EF", "f": "(h/n)/(a/t)", "u": "x", "catatan": "Di atas 1: lebih baik dari acak."}, "contoh": [{"nama": "lain", "nilai": {"h": 10, "n": 100, "a": 50, "t": 1000}}]}
```

Cara lain memakai campuran senyawa aktif dan senyawa pengecoh yang tidak aktif. Protokol yang baik menempatkan senyawa aktif di urutan atas lebih sering daripada kebetulan, dinyatakan dengan faktor pengayaan.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Hasil layak?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Redocking RMSD ≤ 2 Å?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"tanya": "Pose masuk akal secara kimia?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "c": {"hasil": "Perbaiki protokol", "alasan": "Belum layak.", "nada": "bad"}, "d": {"hasil": "Usulkan uji lab", "alasan": "Konfirmasi.", "nada": "good"}, "e": {"hasil": "Tolak walau skor bagus", "alasan": "Skor menipu.", "nada": "warn"}}}
```

Redocking adalah tes yang mudah karena protein sudah berbentuk pas untuk ligan tersebut. Uji yang lebih berat adalah menambatkan ligan lain ke struktur yang sama, yang disebut crossdocking, dan memeriksa apakah posisinya tetap sesuai dengan data percobaan.

Validasi dengan decoy membutuhkan daftar senyawa aktif dan tidak aktif yang benar. Bila pengecoh berbeda jauh sifatnya dari yang aktif, pengayaan tampak bagus hanya karena sifat fisik, bukan karena kemampuan mengenali pengikatan.

Ada dua kesalahan yang berlawanan. Menganggap protokol valid hanya karena redocking berhasil terlalu optimis, sedangkan menolak seluruh metode karena satu hasil buruk terlalu pesimis. Sikap yang tepat ialah mengetahui di mana metode itu kuat dan lemah, lalu memakainya sesuai batasnya.

Kurva pengayaan menggambarkan berapa banyak senyawa aktif yang ditemukan saat bagian daftar yang diperiksa diperbesar. Kurva yang naik tajam di awal menunjukkan protokol berguna untuk menyaring, sedangkan kurva mendekati garis diagonal berarti tidak lebih baik dari acak.

Corong penapisan menyempit bertahap. Pada tiap tahap dipakai metode yang lebih mahal dan teliti, sehingga sumber daya terbesar diberikan pada kandidat yang paling mungkin berguna.

Setiap daftar kandidat disertai alasan mengapa senyawa dipilih, sehingga setelah uji dapat diketahui alasan mana yang benar.

## Penapisan virtual

```visual
{"id": "virtual", "jenis": "skema", "judul": "Penapisan virtual: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"struktur\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Jutaan</text></g><g data-tip=\"skor, sifat\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Saring</text></g><g data-tip=\"konfirmasi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Uji lab</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Corong"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"struktur\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Jutaan</text></g><g data-tip=\"skor, sifat\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Saring</text></g><g data-tip=\"konfirmasi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Uji lab</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Pustaka besar"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"struktur\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Jutaan</text></g><g data-tip=\"skor, sifat\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Saring</text></g><g data-tip=\"konfirmasi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Uji lab</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Kurangi bertahap"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"struktur\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Jutaan</text></g><g data-tip=\"skor, sifat\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Saring</text></g><g data-tip=\"konfirmasi\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Uji lab</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Kenyataan"]}]}
```

**Penapisan virtual** menambatkan atau membandingkan banyak senyawa untuk memilih sedikit yang diuji. Langkahnya bertahap: saring sifat mirip obat, tambatkan, periksa pose, kelompokkan berdasarkan kerangka, lalu pilih yang beragam.

```visual
{"id": "kalk_hit", "jenis": "kalkulator", "judul": "Tingkat hit", "input": [{"k": "h", "l": "Terbukti aktif", "v": 6, "u": ""}, {"k": "u", "l": "Diuji", "v": 60, "u": ""}], "langkah": [], "hasil": {"l": "Hit rate", "f": "h*100/u", "u": "%", "catatan": "Aktivitas nyata."}, "contoh": [{"nama": "lain", "nilai": {"h": 2, "u": 50}}]}
```

Keberhasilan diukur dari tingkat hit setelah uji nyata. Bahkan tingkat hit yang rendah dapat berharga bila menemukan kerangka baru, asalkan aktivitasnya terkonfirmasi.

```visual
{"id": "batasan", "jenis": "pasangan", "judul": "Keterbatasan", "pasangan": [{"a": "Protein kaku", "b": "induced fit terlewat"}, {"a": "Air diabaikan", "b": "skor meleset"}, {"a": "Entropi", "b": "sulit dihitung"}, {"a": "Skor", "b": "bukan afinitas pasti"}, {"a": "Tanpa ADME", "b": "bisa gagal di tubuh"}]}
```

```visual
{"id": "lanjut", "jenis": "alur", "judul": "Sesudah penambatan", "langkah": [{"t": "Periksa pose secara visual", "d": "", "nada": "info"}, {"t": "Saring sifat obat", "d": "", "nada": "warn"}, {"t": "Simulasi dinamika bila perlu", "d": "", "nada": "good"}, {"t": "Uji di laboratorium", "d": "", "nada": "bad"}]}
```

Simulasi dinamika molekul dapat memeriksa apakah pose bertahan saat protein dan air bergerak. Ia lebih mahal dan tetap merupakan model.

> [!klinis] Skor bukan khasiat
> Senyawa yang menempel baik di komputer belum tentu diserap, stabil, aman, atau aktif pada sel.

> [!warning] Waspada klaim berlebihan
> Berita tentang tanaman atau obat yang unggul hanya dari docking belum membuktikan manfaat pada manusia.

Di akhir penapisan, orang sering terpaku pada daftar teratas. Lebih baik memilih beberapa dari kelompok kerangka berbeda, sehingga bila satu kelompok ternyata artefak, yang lain masih memberi peluang. Senyawa dengan gugus pengganggu uji yang dikenal juga disingkirkan sebelum dibeli atau disintesis.

Pustaka yang disaring juga menentukan hasil. Pustaka yang berisi banyak molekul tidak mirip obat atau tidak bisa dibeli membuang waktu. Filter awal yang wajar, misalnya bobot, logP, dan gugus reaktif, membuat tahap berikutnya lebih berguna.

Bila uji pertama gagal, data itu tetap dipakai: senyawa yang tidak aktif menjadi pembanding untuk memperbaiki protokol pada putaran berikutnya.

Terakhir, cek apakah senyawa terpilih tersedia atau dapat disintesis dengan wajar. Daftar kandidat yang tidak dapat diperoleh tidak pernah diuji.

Untuk antibakteri, hambatan tambahan berupa dinding dan pompa keluar membuat senyawa yang menghambat enzim murni sering gagal pada sel utuh.

Kasus di awal bab ini menunjukkan bahwa keterampilan yang terpenting bukan sekadar menjalankan perangkat lunak, melainkan mampu menilai dengan jujur kapan hasil hitungannya memang pantas untuk dipercaya dan kapan sebaiknya diragukan serta diuji ulang.

Penilaian seperti ini menuntut pengetahuan kimia dan biologi sekaligus, sehingga kerja sama antara orang yang menghitung dan orang yang menguji hampir selalu memberi hasil yang lebih baik daripada bekerja sendiri.

## Penerapan: kembali ke skor terbaik

Skor terbaik hanya berarti pose itu terlihat paling menguntungkan menurut fungsi tertentu. Senyawa bisa sukar larut, menggumpal, salah status ionisasi, terikat di protein kaku yang tidak mewakili keadaan sebenarnya, atau gagal menembus dinding bakteri. Mahasiswa perlu memvalidasi protokol, memeriksa pose, menyaring sifat, dan menguji beberapa kandidat.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: skor terbaik", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Senyawa berskor terbaik dari penambatan tidak aktif sama sekali di uji. Penjelasan paling tepat?", "opsi": [{"t": "Skor hanya perkiraan; kelarutan, pose, dan protein kaku bisa menyesatkan", "ke": "b"}, {"t": "Uji lab pasti salah", "ke": "x1"}, {"t": "Penambatan menjamin aktif", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Periksa keduanya.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Tak ada jaminan.", "nada": "bad"}, "b": {"tanya": "Langkah berikutnya?", "opsi": [{"t": "Periksa protokol, sifat senyawa, dan uji beberapa kandidat lain", "ke": "c"}, {"t": "Buang metode selamanya", "ke": "x3"}]}, "x3": {"hasil": "Keliru", "alasan": "Metode tetap berguna.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Iterasi berbasis bukti.", "nada": "good"}}}
```

Pelajaran utamanya: hasil komputer adalah pertanyaan yang dirumuskan dengan baik, jawabannya datang dari percobaan.

Bila sebuah produk diiklankan memiliki skor lebih baik daripada obat standar, itu tidak sama dengan lebih efektif pada pasien.

Kehati-hatian itu melindungi pasien dari harapan palsu.

## Sudut Dokter

Dokter membaca klaim terapi yang hanya berdasar simulasi dengan hati-hati dan menunggu bukti percobaan serta uji pada manusia sebelum mengubah praktik.

Ketika pasien bertanya tentang suplemen yang diklaim menurut komputer, jelaskan bahwa klaim itu belum didukung bukti pada manusia dan jangan menghentikan terapi yang diresepkan.

Informasi yang jujur membantu pasien memilih dengan tenang.

## Sudut Apoteker

Apoteker menjelaskan kepada masyarakat bahwa hasil komputer adalah tahap awal, dan produk tidak dapat diklaim berkhasiat atas dasar skor penambatan.

## Pola kasus high-yield {highyield}

- Resolusi kecil lebih rinci.
- Protonasi dan stereo disiapkan.
- Skor bukan afinitas pasti.
- Redocking RMSD sekitar 2 Å.
- Faktor pengayaan di atas 1.
- Docking selalu perlu uji.

## Flashcard {kartu}

- [struktur protein target] Apa sumber struktur paling umum? :: Kristalografi sinar-X (kristal)
- [struktur protein target] Apa arti resolusi angka kecil? :: Struktur lebih rinci
- [struktur protein target] Apa basis data struktur protein? :: PDB (Protein Data)
- [struktur protein target] Apa teknik untuk kompleks besar? :: Cryo-EM (mikroskop elektron)
- [struktur protein target] Apa petunjuk posisi kantong ikat? :: Ligan terikat sebelumnya
- [struktur protein target] Apa keterbatasan satu struktur kristal? :: Hanya potret sesaat
- [struktur protein target] Apa bagian struktur sering hilang? :: Loop yang lentur
- [struktur protein target] Apa model perlu hati-hati terutama? :: Daerah kantong prediksi
- [persiapan ligan dan reseptor] Apa atom sering ditambahkan dulu? :: Atom hidrogen (protonasi)
- [persiapan ligan dan reseptor] Apa residu status protonasi penting? :: Histidin (imidazol)
- [persiapan ligan dan reseptor] Apa pH status ionisasi ligan? :: Sesuai pH fisiologis
- [persiapan ligan dan reseptor] Apa yang harus benar pada ligan? :: Stereokimia dan tautomer
- [persiapan ligan dan reseptor] Apa kotak pembatas pencarian disebut? :: Grid (kotak pencarian)
- [persiapan ligan dan reseptor] Apa akibat kotak terlalu kecil? :: Pose benar terlewat
- [persiapan ligan dan reseptor] Apa sulit bila banyak putaran? :: Konformer sangat banyak
- [persiapan ligan dan reseptor] Apa molekul air kadang penting? :: Jembatan hidrogen air
- [fungsi skor] Apa angka penilai tiap pose? :: Fungsi skor (scoring)
- [fungsi skor] Apa arah skor yang baik? :: Lebih negatif energi
- [fungsi skor] Apa skor berbasis fisika atom? :: Medan gaya (forcefield)
- [fungsi skor] Apa skor berbobot data percobaan? :: Fungsi skor empiris
- [fungsi skor] Apa skor dari statistik kontak? :: Berbasis pengetahuan (knowledge)
- [fungsi skor] Apa kelemahan urutkan senyawa mirip? :: Peringkat kurang akurat
- [fungsi skor] Apa bias skor terhadap ukuran? :: Molekul besar diuntungkan
- [fungsi skor] Apa skor bukan ukuran pasti? :: Bukan afinitas sebenarnya
- [validasi penambatan] Apa uji ulang ligan asli? :: Redocking (tambat ulang)
- [validasi penambatan] Apa singkatan selisih posisi atom? :: RMSD (akar rata-rata)
- [validasi penambatan] Apa ambang RMSD yang lazim? :: Sekitar dua angstrom
- [validasi penambatan] Apa senyawa pengecoh tak aktif? :: Decoy (pengecoh uji)
- [validasi penambatan] Apa ukuran perkaya senyawa aktif? :: Faktor pengayaan (EF)
- [validasi penambatan] Apa arti EF sama satu? :: Setara acak saja
- [validasi penambatan] Apa cek visual perlu dilakukan? :: Pose masuk akal
- [validasi penambatan] Apa beda redocking crossdocking sederhana? :: Ligan struktur lain
- [penapisan virtual] Apa tujuan penapisan virtual utama? :: Pilih sedikit diuji
- [penapisan virtual] Apa saring awal sifat obat? :: Aturan mirip obat
- [penapisan virtual] Apa ukuran keberhasilan uji nyata? :: Tingkat hit (rate)
- [penapisan virtual] Apa pilih kandidat yang beragam? :: Kerangka berbeda (scaffold)
- [penapisan virtual] Apa simulasi gerak protein air? :: Dinamika molekul (MD)
- [penapisan virtual] Apa syarat wajib setelah komputer? :: Uji laboratorium nyata
- [penapisan virtual] Apa risiko tanpa cek ADME? :: Gagal di tubuh
- [penapisan virtual] Apa contoh hit palsu penyebab? :: Agregasi senyawa uji
