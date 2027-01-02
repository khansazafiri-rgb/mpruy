<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Membedakan validasi, verifikasi, dan transfer metode.
- Menilai akurasi dan presisi.
- Membuktikan spesifisitas metode.
- Menetapkan linearitas dan rentang.
- Menghitung batas deteksi dan kuantitasi.

## Kasus pembuka

Sebuah laboratorium mengganti kolom HPLC dengan merek lain dan fase gerak baru karena kolom lama habis. Kadar tablet yang biasanya 99 persen kini 103 persen, dan seorang rekan mengatakan itu masih masuk spesifikasi sehingga tidak perlu apa-apa.

Cukupkah alasan itu, dan apa yang harus dibuktikan lebih dulu?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Validasi metode", "d": "bukti cocok tujuan", "anak": [{"t": "Akurasi", "d": "benar", "anak": [{"t": "Perolehan"}]}, {"t": "Presisi", "d": "rapat", "anak": [{"t": "RSD"}]}, {"t": "Spesifik", "d": "hanya analit", "anak": [{"t": "Stres"}]}, {"t": "Linear", "d": "garis", "anak": [{"t": "Rentang"}]}, {"t": "Batas", "d": "kecil", "anak": [{"t": "LOD LOQ"}]}]}}
```

**Validasi** adalah bukti terdokumentasi bahwa suatu prosedur analisis cocok untuk tujuannya. Sebuah metode yang memberi angka belum tentu memberi angka yang benar, sehingga angka harus diuji kekuatannya sebelum dipakai mengambil keputusan.

```visual
{"id": "kapan", "jenis": "banding", "judul": "Validasi atau verifikasi", "baris": ["Untuk"], "panel": [{"judul": "Validasi", "nilai": ["metode baru atau diubah besar"], "nada": "warn"}, {"judul": "Verifikasi", "nilai": ["metode farmakope dipakai di lab sendiri"], "nada": "info"}, {"judul": "Transfer", "nilai": ["pindah antar laboratorium"], "nada": "good"}]}
```

```visual
{"id": "alur", "jenis": "skema", "judul": "Alur validasi: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"protokol, kriteria\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Rencana</text></g><g data-tip=\"data sesuai rancangan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Uji</text></g><g data-tip=\"lolos atau tidak\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Laporan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga tahap"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"protokol, kriteria\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Rencana</text></g><g data-tip=\"data sesuai rancangan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Uji</text></g><g data-tip=\"lolos atau tidak\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Laporan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Kriteria dulu"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"protokol, kriteria\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Rencana</text></g><g data-tip=\"data sesuai rancangan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Uji</text></g><g data-tip=\"lolos atau tidak\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Laporan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Data mentah utuh"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"protokol, kriteria\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Rencana</text></g><g data-tip=\"data sesuai rancangan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Uji</text></g><g data-tip=\"lolos atau tidak\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Laporan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Kesimpulan jujur"]}]}
```

```visual
{"id": "tujuan", "jenis": "pasangan", "judul": "Tujuan uji dan parameter utama", "pasangan": [{"a": "Identifikasi", "b": "spesifisitas"}, {"a": "Kadar zat aktif", "b": "akurasi, presisi, linear"}, {"a": "Cemaran kuantitatif", "b": "tambah LOQ"}, {"a": "Uji batas cemaran", "b": "LOD"}, {"a": "Disolusi", "b": "akurasi dan presisi rentang lebar"}]}
```

Parameter yang diuji bergantung pada tujuan. Uji identitas terutama menuntut spesifisitas, sedangkan penetapan cemaran menuntut juga kepekaan.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Parameter mana?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Hanya identitas?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Spesifisitas", "alasan": "Cukup membedakan.", "nada": "good"}, "c": {"tanya": "Cemaran kadar rendah?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Tambah LOD dan LOQ", "alasan": "Sensitivitas.", "nada": "warn"}, "e": {"hasil": "Akurasi, presisi, linear, rentang", "alasan": "Spesifisitas tetap.", "nada": "info"}}}
```

Mengapa validasi begitu ditekankan? Bayangkan neraca yang selalu memberi angka stabil tetapi lebih berat dua persen. Semua hasil akan terlihat rapi dan konsisten, namun salah. Metode analisis dapat berperilaku sama, dan hanya pengujian terencana yang mengungkapnya. Validasi mengubah keyakinan menjadi bukti yang dapat diperiksa orang lain, termasuk pengawas yang tidak pernah melihat pekerjaan tersebut.

Dokumen validasi memuat tujuan, prosedur, kriteria penerimaan, data mentah, perhitungan, penyimpangan, dan kesimpulan. Kriteria ditulis sebelum data dikumpulkan, sebab kriteria yang disusun sesudah melihat hasil cenderung mengikuti angka yang diinginkan.

Alat dan instrumen harus sudah dikualifikasi dan dikalibrasi sebelum validasi dimulai. Bahan baku yang dipakai juga harus diketahui mutunya, karena metode yang dibandingkan dengan baku yang salah akan tampak bias walaupun metodenya baik.

```visual
{"id": "dok", "jenis": "alur", "judul": "Isi dokumen validasi", "langkah": [{"t": "Tujuan dan kriteria", "d": "", "nada": "info"}, {"t": "Data mentah dan hitungan", "d": "", "nada": "warn"}, {"t": "Penyimpangan dan penjelasan", "d": "", "nada": "bad"}, {"t": "Kesimpulan dan persetujuan", "d": "", "nada": "good"}]}
```

Laporan yang baik dapat dibaca orang yang tidak ikut bekerja. Ia menyebutkan apa yang direncanakan, apa yang benar-benar dilakukan, apa yang tidak sesuai rencana, dan bagaimana kesimpulan ditarik dari data. Jika sebuah hasil tidak memenuhi kriteria, hal itu ditulis apa adanya beserta langkah selanjutnya, bukan diganti dengan data yang lebih menyenangkan.

Cara mudah memahami validasi adalah membayangkannya sebagai ujian bagi sebuah metode. Soalnya ditentukan lebih dulu, nilai lulusnya ditentukan lebih dulu, dan hasilnya diterima apa pun adanya. Metode yang gagal bukan berarti pekerjaan sia-sia, karena kegagalan menunjukkan bagian mana yang harus diperbaiki sebelum dipakai untuk memutuskan nasib obat.

Lima parameter utama bab ini saling terkait. Presisi buruk membuat akurasi sulit dinilai, spesifisitas buruk merusak akurasi, dan rentang yang tidak diuji membuat linearitas tidak berarti di luar titik yang diukur. Urutan pengerjaan yang lazim dimulai dari spesifisitas, kemudian linearitas, akurasi, presisi, lalu batas deteksi bila diperlukan.

Perlu dibedakan antara kegagalan metode dan kegagalan sampel. Bila baku yang sama memberi hasil baik tetapi sampel memberi hasil aneh, dugaan mengarah ke matriks atau sampel. Bila baku sendiri bermasalah, dugaan mengarah ke alat, pereaksi, atau cara kerja. Memisahkan kedua kemungkinan itu menghemat banyak waktu.

Sebelum menjalankan seluruh rangkaian, percobaan pendahuluan kecil sering berguna untuk memastikan kondisi dasar masuk akal. Percobaan ini tidak menggantikan validasi dan datanya tidak dicampurkan ke dalam laporan resmi, tetapi mencegah waktu terbuang pada metode yang jelas belum siap.

Rancangan yang baik menyebut jumlah ulangan, tingkat kadar, siapa yang mengerjakan, dan alat yang dipakai, sehingga tidak ada keputusan yang dibuat mendadak di tengah pengujian.

## Akurasi

```visual
{"id": "akurasi", "jenis": "banding", "judul": "Cara menilai akurasi", "baris": ["Cara"], "panel": [{"judul": "Baku rujukan", "nilai": ["bandingkan nilai diketahui"], "nada": "info"}, {"judul": "Penambahan baku", "nilai": ["perolehan kembali pada matriks"], "nada": "good"}, {"judul": "Banding metode", "nilai": ["metode lain yang andal"], "nada": "warn"}]}
```

**Akurasi** adalah kedekatan hasil dengan nilai yang benar. Pada sediaan, cara yang lazim ialah menambahkan sejumlah diketahui bahan baku ke dalam matriks atau plasebo, lalu menghitung berapa yang ditemukan kembali.

```visual
{"id": "kalk_rec", "jenis": "kalkulator", "judul": "Perolehan kembali", "input": [{"k": "f", "l": "Terukur total", "v": 14.9, "u": "mg"}, {"k": "o", "l": "Awal", "v": 10, "u": "mg"}, {"k": "a", "l": "Ditambahkan", "v": 5, "u": "mg"}], "langkah": [], "hasil": {"l": "Perolehan", "f": "(f-o)*100/a", "u": "%", "catatan": "Yang ditambahkan yang dinilai."}, "contoh": [{"nama": "lain", "nilai": {"f": 25, "o": 20, "a": 5}}]}
```

Akurasi biasanya diuji pada beberapa tingkat kadar di dalam rentang, masing-masing diulang, sehingga kebiasan di ujung rentang dapat ditemukan.

Contoh perolehan kembali: tablet mengandung 10 miligram, ditambahkan 5 miligram baku, dan total terukur 14,9 miligram. Yang ditemukan kembali dari tambahan adalah 4,9 miligram dari 5, yaitu 98 persen. Penting untuk menghitung bagian tambahan, bukan total, sebab total yang tampak baik bisa menyembunyikan kehilangan pada tambahan.

Untuk sediaan yang matriksnya rumit, penambahan baku sebaiknya dilakukan sejak awal preparasi agar kehilangan saat ekstraksi dan penyaringan ikut terukur. Bila ditambahkan pada akhir, hanya kebenaran pembacaan alat yang diuji.

Bias yang konsisten bisa berasal dari matriks yang menahan sebagian analit, dari baku yang kemurniannya tidak diperhitungkan, atau dari pengenceran yang salah. Kemurnian baku sering terlupakan: bila baku berkemurnian 98 persen dan dianggap 100 persen, semua hasil akan bergeser sekitar dua persen tanpa terlihat dari sebarannya.

Menilai akurasi pada satu tingkat kadar saja dapat menipu, karena bias sering berbeda di kadar rendah dan tinggi. Itulah mengapa beberapa tingkat dipakai dan hasil tiap tingkat dilaporkan terpisah, bukan dirata-ratakan sampai pola buruknya hilang.

Perlu diingat bahwa akurasi dan presisi dapat bertolak belakang pada tingkat rendah, sehingga kriteria di kadar kecil dibuat realistis namun tetap cukup ketat untuk tujuan pengujian.

Semua hasil ulangan ditampilkan lengkap di laporan beserta rata-rata dan sebarannya, bukan hanya ringkasan, agar pembaca dapat menilai sendiri.

## Presisi

```visual
{"id": "presisi", "jenis": "tahap", "judul": "Tingkatan presisi", "tahap": [{"label": "1", "judul": "Keterulangan", "nada": "good", "butir": ["satu analis, hari"]}, {"label": "2", "judul": "Presisi antara", "nada": "info", "butir": ["hari, analis, alat beda"]}, {"label": "3", "judul": "Reprodusibilitas", "nada": "warn", "butir": ["antar laboratorium"]}]}
```

**Presisi** adalah kedekatan antar hasil. Disertakan sebagai simpangan baku atau RSD, dan makin sempit syaratnya bila metode dipakai untuk penetapan kadar.

```visual
{"id": "kalk_rsd", "jenis": "kalkulator", "judul": "RSD ulangan", "input": [{"k": "s", "l": "SD", "v": 0.8, "u": ""}, {"k": "x", "l": "Rata-rata", "v": 100, "u": ""}], "langkah": [], "hasil": {"l": "RSD", "f": "s*100/x", "u": "%", "catatan": "Kriteria menurut tujuan."}, "contoh": [{"nama": "lain", "nilai": {"s": 2, "x": 80}}]}
```

Keterulangan diperiksa dengan misalnya enam penetapan pada kadar seratus persen atau sembilan penetapan pada tiga tingkat. Presisi antara melibatkan variasi hari, analis, dan alat di dalam satu laboratorium, sedangkan reprodusibilitas dinilai lewat uji kolaboratif antar laboratorium, terutama sebelum metode dimasukkan ke farmakope.

Sebaran berasal dari banyak sumber: penimbangan, pelarutan, pengenceran, penyuntikan, hingga pengolahan data. Bila RSD besar, menelusuri langkah demi langkah lebih berguna daripada sekadar mengulang. Satu cara ialah menyuntik larutan yang sama beberapa kali; bila sebarannya kecil, sumbernya ada pada preparasi, bukan alat.

```visual
{"id": "sumbervar", "jenis": "pasangan", "judul": "Sumber sebaran", "pasangan": [{"a": "Penimbangan", "b": "neraca, kelembapan"}, {"a": "Pengenceran", "b": "labu, pipet"}, {"a": "Penyuntikan", "b": "volume suntik"}, {"a": "Integrasi", "b": "cara tarik garis puncak"}, {"a": "Analis", "b": "teknik berbeda"}]}
```

Mengenali sumber sebaran memberi petunjuk perbaikan yang tepat. Sebaran dari penimbangan diperbaiki dengan neraca dan cara timbang yang benar, sedangkan sebaran dari integrasi diperbaiki dengan aturan integrasi yang ditetapkan sebelum data diolah.

Kriteria RSD disesuaikan dengan kadar dan tujuan. Penetapan kadar zat aktif pada bahan baku menuntut sebaran sangat kecil, sedangkan cemaran dalam jumlah renik mengizinkan sebaran lebih lebar. Angka yang dipakai sebagai batas harus beralasan dan ditulis pada protokol sebelum pengujian.

Setiap penyimpangan dari rencana pengujian, misalnya vial pecah atau alat berhenti di tengah, dicatat saat terjadi beserta keputusannya. Data yang dikeluarkan harus punya sebab teknis yang jelas, bukan karena angkanya tidak disukai.

Sediaan dengan beberapa zat aktif menuntut pembuktian bahwa masing-masing terukur tanpa saling mengganggu, termasuk pada perbandingan yang ekstrem ketika salah satu zat sangat sedikit.

Bukti spesifisitas biasanya berupa kromatogram atau spektrum yang ditumpuk: blanko, plasebo, baku, dan sampel, diletakkan berdampingan sehingga mudah diperiksa.

## Spesifisitas

```visual
{"id": "stres", "jenis": "alur", "judul": "Uji urai paksa", "langkah": [{"t": "Paparkan asam, basa, panas, cahaya, oksidan", "d": "", "nada": "bad"}, {"t": "Hasil urai terbentuk", "d": "", "nada": "warn"}, {"t": "Periksa pemisahan", "d": "", "nada": "info"}, {"t": "Kemurnian puncak", "d": "analit sendirian", "nada": "good"}]}
```

**Spesifisitas** adalah kemampuan mengukur analit tanpa terganggu zat lain yang mungkin ada, seperti eksipien, cemaran, dan hasil urai.

```visual
{"id": "spes", "jenis": "pasangan", "judul": "Sumber gangguan", "pasangan": [{"a": "Eksipien", "b": "uji plasebo"}, {"a": "Cemaran sintesis", "b": "baku cemaran"}, {"a": "Hasil urai", "b": "uji stres"}, {"a": "Matriks biologis", "b": "plasma kosong"}, {"a": "Pelarut", "b": "blanko"}]}
```

Plasebo diperiksa untuk memastikan tidak ada puncak atau serapan pada posisi analit. Uji urai paksa dengan asam, basa, panas, cahaya, dan pengoksidasi membuktikan bahwa hasil urai terpisah dari zat aktif.

Puncak yang tampak tunggal belum tentu murni. Detektor susunan dioda atau spektrometri massa membantu memeriksa apakah ada zat lain di bawahnya. Untuk uji identitas, metode harus mampu membedakan zat yang dicari dari zat yang strukturnya mirip.

Uji urai paksa dibuat cukup keras agar terbentuk sejumlah hasil urai, tetapi tidak sampai menghancurkan zat seluruhnya. Sebagian penguraian yang terukur memberi informasi paling berguna tentang jalur urai dan kemampuan metode memisahkannya.

Dalam analisis cairan biologis, spesifisitas diuji dengan menganalisis sampel kosong dari beberapa sumber, karena tiap orang membawa zat bawaan yang berbeda. Obat lain yang mungkin diminum bersamaan juga diperiksa apakah muncul pada posisi yang sama.

Pada uji stres cahaya, sampel dan blanko tertutup disinari bersama, sehingga perubahan dari panas lampu dapat dibedakan dari perubahan akibat cahaya. Pada uji oksidasi dipakai hidrogen peroksida encer, dengan waktu kontak yang dikendalikan agar penguraian tidak berlebihan.

Selama uji stres, tidak semua zat akan terurai pada setiap kondisi. Bila zat sangat stabil, kondisi diperkuat dalam batas wajar, dan hasil tanpa penguraian dilaporkan apa adanya daripada dipaksakan agar ada puncak tambahan.

Titik nol tidak otomatis disertakan sebagai data, karena garis seharusnya dibentuk oleh data yang benar-benar diukur dalam rentang yang akan dipakai.

Persamaan regresi, koefisien, sisa selisih, dan grafik disertakan bersama data mentah, bukan hanya angka r yang tampak meyakinkan.

## Linearitas dan rentang

```visual
{"id": "linear", "jenis": "banding", "judul": "Linearitas", "baris": ["Arti"], "panel": [{"judul": "Koefisien korelasi", "nilai": ["kuat hubungan, tak cukup sendiri"], "nada": "warn"}, {"judul": "Grafik residual", "nilai": ["pola menunjukkan lengkung"], "nada": "good"}, {"judul": "Intersep", "nilai": ["mendekati nol bila tanpa bias"], "nada": "info"}]}
```

**Linearitas** berarti sinyal sebanding dengan kadar dalam rentang tertentu. Paling sedikit lima tingkat kadar diukur, lalu garis regresi dan sebaran residual diperiksa.

```visual
{"id": "kalk_reg", "jenis": "kalkulator", "judul": "Sinyal dari garis", "input": [{"k": "b", "l": "Kemiringan", "v": 20, "u": ""}, {"k": "x", "l": "Kadar", "v": 50, "u": ""}, {"k": "a", "l": "Intersep", "v": 5, "u": ""}], "langkah": [], "hasil": {"l": "y", "f": "b*x+a", "u": "", "catatan": "Garis regresi."}, "contoh": [{"nama": "lain", "nilai": {"b": 10, "x": 30, "a": 0}}]}
```

```visual
{"id": "rentang", "jenis": "pasangan", "judul": "Rentang lazim", "pasangan": [{"a": "Kadar zat aktif", "b": "80 sampai 120 persen"}, {"a": "Keseragaman kandungan", "b": "70 sampai 130 persen"}, {"a": "Disolusi", "b": "kurang lebih 20 di sekitar target"}, {"a": "Cemaran", "b": "dari LOQ sampai 120 batas"}, {"a": "Uji batas", "b": "sekitar batas"}]}
```

**Rentang** adalah selang kadar tempat metode terbukti memiliki akurasi, presisi, dan linearitas yang dapat diterima.

Koefisien korelasi yang tinggi tidak menjamin garisnya lurus. Grafik residual, selisih antara data dan garis, memperlihatkan pola melengkung yang tidak tampak dari satu angka. Intersep yang jauh dari nol juga diperiksa karena dapat menandakan gangguan atau kehilangan.

Rentang tidak hanya sesempit kadar yang diperkirakan. Untuk penetapan kadar ia mencakup sedikit di atas dan di bawah target sehingga sampel yang gagal spesifikasi pun terukur dengan benar.

Rentang untuk disolusi lebih lebar ke bawah karena pada menit awal hanya sedikit obat yang larut. Untuk cemaran, rentang biasanya dimulai dari batas kuantitasi sampai sedikit di atas batas yang diizinkan. Setiap tujuan menentukan rentangnya sendiri, sehingga satu metode tidak otomatis cocok untuk semua pengujian.

Larutan untuk linearitas sebaiknya dibuat dari penimbangan atau pengenceran yang teliti, bukan dari satu pengenceran berantai panjang, agar kesalahan tidak menumpuk. Titik diukur dalam urutan acak untuk mengurangi pengaruh pergeseran alat seiring waktu.

Bila ada bagian rentang yang menunjukkan kelengkungan, pilihannya adalah membatasi rentang, memakai model lain dengan alasan yang jelas, atau mengencerkan sampel ke daerah yang lurus. Memaksakan garis lurus pada data melengkung memberi bias yang berbeda-beda di tiap kadar.

Pada uji batas, yang dibutuhkan hanyalah membuktikan bahwa zat pada batas dapat dideteksi dengan andal, bukan diukur nilainya secara teliti.

Dengan demikian, sensitivitas yang dilaporkan bukan sekadar hasil rumus, melainkan sesuatu yang sudah pernah terlihat pada alat.

## Batas deteksi dan kuantitasi

```visual
{"id": "batas", "jenis": "skema", "judul": "LOD dan LOQ: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"latar\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Derau</text></g><g data-tip=\"3 kali derau\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">LOD</text></g><g data-tip=\"10 kali derau\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">LOQ</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Dua ambang"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"latar\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Derau</text></g><g data-tip=\"3 kali derau\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">LOD</text></g><g data-tip=\"10 kali derau\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">LOQ</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Latar"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"latar\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Derau</text></g><g data-tip=\"3 kali derau\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">LOD</text></g><g data-tip=\"10 kali derau\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">LOQ</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Terlihat"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"latar\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Derau</text></g><g data-tip=\"3 kali derau\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">LOD</text></g><g data-tip=\"10 kali derau\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">LOQ</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Terukur"]}]}
```

**Batas deteksi** adalah jumlah terkecil yang masih dapat dibedakan dari latar, sedangkan **batas kuantitasi** adalah jumlah terkecil yang dapat diukur dengan akurasi dan presisi memadai. Cara penentuannya antara lain rasio sinyal terhadap derau atau simpangan baku respons dibagi kemiringan.

```visual
{"id": "kalk_loq", "jenis": "kalkulator", "judul": "LOQ dari regresi", "input": [{"k": "s", "l": "SD respons", "v": 0.5, "u": ""}, {"k": "b", "l": "Kemiringan", "v": 5, "u": ""}], "langkah": [], "hasil": {"l": "LOQ", "f": "10*s/b", "u": "", "catatan": "LOD memakai 3,3."}, "contoh": [{"nama": "lain", "nilai": {"s": 1, "b": 20}}]}
```

```visual
{"id": "robust", "jenis": "alur", "judul": "Ketahanan (robustness)", "langkah": [{"t": "Ubah sengaja sedikit", "d": "pH, suhu, alir", "nada": "warn"}, {"t": "Amati dampak", "d": "", "nada": "info"}, {"t": "Tetapkan batas aman", "d": "", "nada": "good"}, {"t": "Tulis pada metode", "d": "", "nada": "good"}]}
```

```visual
{"id": "ulang", "jenis": "alur", "judul": "Saat revalidasi", "langkah": [{"t": "Perubahan metode", "d": "", "nada": "warn"}, {"t": "Perubahan formula", "d": "", "nada": "info"}, {"t": "Perubahan sintesis bahan", "d": "cemaran baru", "nada": "bad"}, {"t": "Nilai dampak", "d": "ulang parameter terkait", "nada": "good"}]}
```

> [!klinis] Mengapa penting bagi pasien
> Metode yang tidak spesifik dapat menyembunyikan hasil urai berbahaya sehingga produk tampak bermutu.

> [!warning] Data palsu
> Mengulang sampai lolos, memilih data, atau menghapus jejak adalah pelanggaran serius.

Ketahanan diuji dengan mengubah parameter secara sengaja dalam batas kecil, misalnya pH fase gerak, suhu kolom, laju alir, atau komposisi pelarut. Hasilnya menentukan seberapa hati-hati pengaturan harus dijaga dan parameter mana yang paling sensitif, yang kemudian dicantumkan sebagai pengingat pada prosedur.

Verifikasi dipakai saat metode yang sudah divalidasi, misalnya metode farmakope, dijalankan pada laboratorium, alat, dan sediaan sendiri. Cakupannya lebih sempit tetapi tetap membuktikan bahwa metode bekerja di tempat tersebut.

Pada cara sinyal banding derau, kadar rendah disuntik dan tinggi puncaknya dibandingkan dengan gelombang garis dasar di sekitarnya. Pada cara regresi, simpangan baku residual atau intersep dipakai bersama kemiringan garis. Kedua cara dapat memberi angka agak berbeda, sehingga cara yang dipakai ditulis dan batasnya dibuktikan dengan pengukuran nyata.

Batas kuantitasi yang dibuktikan hendaknya lebih rendah daripada batas cemaran yang harus dilaporkan, sebab metode yang baru dapat mengukur di atas batas tersebut tidak berguna untuk memastikan cemaran berada di bawahnya.

Angka batas harus dibaca bersama satuannya. Batas dalam mikrogram per mililiter larutan uji belum sama dengan persentase terhadap zat aktif, sehingga perlu diubah memakai kadar larutan yang disiapkan sebelum dibandingkan dengan persyaratan.

Catat juga bahwa kenaikan kadar empat persen tanpa perubahan produk adalah sinyal yang cukup kuat untuk curiga pada metode sebelum mencari penyebab pada produknya.

Kasus ini memberi contoh bahwa memenuhi spesifikasi dan memiliki data yang dapat dipercaya adalah dua hal yang berbeda.

## Penerapan: kembali ke kolom baru

Masuk spesifikasi tidak membuktikan metode masih benar. Kolom dan fase gerak berbeda mengubah selektivitas, sehingga spesifisitas, akurasi, dan presisi perlu diperiksa ulang sebelum angka 103 persen dipercaya.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: metode diubah", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Lab mengganti kolom HPLC dengan merek berbeda dan pelarut lain. Hasil kadar sedikit berbeda. Langkah?", "opsi": [{"t": "Nilai dampak dan validasi ulang parameter terkait", "ke": "b"}, {"t": "Gunakan langsung karena sama-sama HPLC", "ke": "x1"}, {"t": "Sesuaikan angka agar cocok", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Kolom berbeda mengubah selektivitas.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Memaksa angka adalah manipulasi.", "nada": "bad"}, "b": {"tanya": "Spesifisitas gagal: hasil urai menyatu. Berikutnya?", "opsi": [{"t": "Optimasi pemisahan lalu validasi lagi", "ke": "c"}, {"t": "Abaikan hasil urai", "ke": "x3"}]}, "x3": {"hasil": "Keliru", "alasan": "Cemaran tersembunyi.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Dokumentasikan perubahan.", "nada": "good"}}}
```

Pengendalian perubahan meminta setiap perubahan dinilai dampaknya sebelum dipakai: apa yang berubah, mengapa, parameter mana yang terpengaruh, siapa menyetujui, dan bagaimana hasil lama dibandingkan.

Data dari metode lama dan baru dibandingkan pada sampel yang sama sebelum metode baru dipakai untuk keputusan, agar pergeseran sistematis diketahui dan dipahami sebelum memengaruhi penilaian bets.

Penjelasan kepada rekan klinis: angka kadar hanyalah sebaik metode yang menghasilkannya, dan perubahan metode tanpa bukti dapat membuat produk yang sama tampak berbeda dari waktu ke waktu.

Hal serupa berlaku untuk pemeriksaan klinis. Laboratorium yang mengganti alat atau pereaksi biasanya membandingkan hasil lama dan baru serta memperbarui rentang rujukan bila perlu.

Keputusan yang berdampak pada pasien sebaiknya tidak diambil dari data yang asal-usul metodenya tidak diketahui.

## Sudut Dokter

Dokter bergantung pada hasil bahwa obat berisi sesuai label, sehingga laporan efek tidak wajar perlu disertai nomor bets agar dapat diperiksa.

Bila satu bets sudah diluluskan dengan metode yang belum terbukti, perlu dinilai apakah hasilnya masih dapat dipercaya atau harus diuji ulang.

Ia juga menyimpan semua versi prosedur dengan nomor dan tanggal berlaku, sehingga setiap hasil lama dapat ditelusuri ke metode yang digunakan saat itu.

Bila terjadi perbedaan antara dua laboratorium, keduanya membandingkan prosedur, baku, dan perhitungan sebelum menyalahkan salah satu pihak.

Latihan yang baik adalah membaca satu laporan validasi nyata dan menanyakan untuk tiap angka: dari data mana ia berasal dan kriteria apa yang dipakai.

Bila keraguan tentang mutu produk muncul di klinik, jalur pelaporan resmi dipakai agar sampel dan catatan metodenya dapat diperiksa bersama oleh pihak yang berwenang.

Informasi yang lengkap sejak awal membuat penelusuran lebih cepat dan mengurangi kesimpulan yang tergesa dari satu keluhan saja.

Dengan cara itu keluhan berubah menjadi data yang berguna.

## Sudut Apoteker

Apoteker menyusun protokol dengan kriteria sebelum data dikumpulkan, menilai hasil secara jujur, dan memastikan perubahan metode dikelola lewat pengendalian perubahan.

## Pola kasus high-yield {highyield}

- Kriteria ditetapkan sebelum uji.
- Perolehan kembali menilai akurasi.
- Hari dan analis beda: presisi antara.
- Stres membuktikan spesifisitas.
- LOD 3,3 SD per kemiringan, LOQ 10.
- Perubahan metode: validasi ulang.

## Flashcard {kartu}

- [akurasi] Apa arti akurasi suatu metode? :: Dekat dengan nilai benar
- [akurasi] Apa cara uji perolehan kembali? :: Tambah baku lalu hitung
- [akurasi] Apa campuran tanpa zat aktif? :: Plasebo (matriks kosong)
- [akurasi] Apa bahan bernilai diketahui resmi? :: Bahan rujukan bersertifikat
- [akurasi] Apa kata lain untuk penyimpangan? :: Bias (galat sistematik)
- [akurasi] Apa jumlah tingkat kadar akurasi? :: Beberapa dalam rentang
- [akurasi] Apa rumus perolehan kembali sederhana? :: Ditemukan per ditambahkan
- [akurasi] Apa pembanding metode baru lain? :: Metode yang sudah andal
- [presisi] Apa arti presisi suatu metode? :: Kedekatan antar hasil
- [presisi] Apa presisi kondisi sama persis? :: Keterulangan (repeatability)
- [presisi] Apa presisi beda hari analis? :: Presisi antara (intermediate)
- [presisi] Apa presisi antar laboratorium berbeda? :: Reprodusibilitas (antar lab)
- [presisi] Apa ukuran sebaran relatif persen? :: RSD (koefisien variasi)
- [presisi] Apa pengaruh lebih banyak kondisi? :: Sebaran cenderung melebar
- [presisi] Apa yang dibutuhkan hitung RSD? :: SD dan rata-rata
- [presisi] Apa ketelitian paling ketat diminta? :: Penetapan kadar zat
- [spesifisitas] Apa arti spesifisitas suatu metode? :: Hanya mengukur analit
- [spesifisitas] Apa uji gangguan bahan pengisi? :: Uji plasebo matriks
- [spesifisitas] Apa uji membuat hasil urai? :: Uji urai paksa
- [spesifisitas] Apa pemicu stres kimia pertama? :: Asam dan basa
- [spesifisitas] Apa stres lain selain kimia? :: Panas dan cahaya
- [spesifisitas] Apa alat periksa puncak tunggal? :: Detektor susunan dioda
- [spesifisitas] Apa uji matriks sampel biologis? :: Plasma atau urine kosong
- [spesifisitas] Apa akibat metode tak spesifik? :: Cemaran ikut terhitung
- [linearitas dan rentang] Apa arti linearitas suatu metode? :: Sinyal sebanding kadar
- [linearitas dan rentang] Apa jumlah tingkat linearitas minimum? :: Lima tingkat kadar
- [linearitas dan rentang] Apa grafik menunjukkan lengkung tersembunyi? :: Grafik residual regresi
- [linearitas dan rentang] Apa arti rentang suatu metode? :: Selang kadar terbukti
- [linearitas dan rentang] Apa rentang lazim kadar aktif? :: 80 sampai 120 persen
- [linearitas dan rentang] Apa rentang keseragaman kandungan lazim? :: 70 sampai 130 persen
- [linearitas dan rentang] Apa arti intersep besar garis? :: Kemungkinan ada bias
- [linearitas dan rentang] Apa angka tak cukup sendiri? :: Koefisien korelasi saja
- [batas deteksi dan kuantitasi] Apa jumlah terkecil terlihat saja? :: Batas deteksi (LOD)
- [batas deteksi dan kuantitasi] Apa jumlah terkecil terukur teliti? :: Batas kuantitasi (LOQ)
- [batas deteksi dan kuantitasi] Apa rasio sinyal derau deteksi? :: Sekitar tiga banding satu
- [batas deteksi dan kuantitasi] Apa rasio sinyal derau kuantitasi? :: Sekitar sepuluh banding satu
- [batas deteksi dan kuantitasi] Apa pengali LOD rumus regresi? :: Tiga koma tiga
- [batas deteksi dan kuantitasi] Apa pengali LOQ rumus regresi? :: Sepuluh kali SD
- [batas deteksi dan kuantitasi] Apa verifikasi batas hasil hitung? :: Ukur sungguhan kadar
- [batas deteksi dan kuantitasi] Apa uji ubahan kecil disengaja? :: Ketahanan (robustness)
