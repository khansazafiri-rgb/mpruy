<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Melakukan fraksinasi dengan partisi cair-cair.
- Menjalankan dan membaca KLT dengan nilai Rf.
- Memahami kromatografi kolom dan elusi bertingkat.
- Mengenali bagian dan prinsip KCKT.
- Menafsirkan kromatogram dengan kritis.

## Kasus pembuka

Setelah ekstraksi, fraksi etil asetat suatu tanaman tampak pada pelat KLT sebagai dua bercak yang berimpit di sekitar Rf 0,5. Peneliti mengira itu satu senyawa murni dan langsung mengirimnya untuk pengukuran struktur.

Mengapa keputusan itu berisiko, dan bagaimana seharusnya langkah berikutnya?

Bab ini menekankan satu sikap: jangan percaya satu sistem pemisahan. Kemurnian, identitas, dan kadar selalu dinilai dari lebih dari satu sudut pandang.

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Fraksinasi dan kromatografi", "d": "menyederhanakan ekstrak", "anak": [{"t": "Partisi", "d": "cair cair", "anak": [{"t": "Corong pisah"}]}, {"t": "KLT", "d": "pelat tipis", "anak": [{"t": "Rf"}]}, {"t": "Kolom", "d": "fase diam", "anak": [{"t": "Gradien"}]}, {"t": "KCKT", "d": "tekanan tinggi", "anak": [{"t": "Waktu retensi"}]}, {"t": "Kromatogram", "d": "puncak", "anak": [{"t": "Tafsir"}]}]}}
```

Ekstrak kasar adalah campuran rumit puluhan sampai ratusan senyawa. Sebelum dapat ditentukan strukturnya, campuran itu harus disederhanakan. Fraksinasi memisahkan ekstrak menjadi kelompok menurut polaritas, dan kromatografi memisahkan lebih halus lagi sampai senyawa tunggal.

Bab ini berjalan dari partisi sederhana dengan corong pisah, KLT yang cepat dan murah, kromatografi kolom untuk skala preparatif, KCKT yang tajam dan dapat dikuantifikasi, sampai cara membaca kromatogram.

Mengapa tidak langsung memakai kolom untuk ekstrak kasar? Karena ekstrak kasar mengandung banyak pengotor seperti lemak, klorofil, gula, dan tanin yang dapat menyumbat kolom, menutupi pemisahan, dan menghabiskan fase diam. Fraksinasi awal menyingkirkan sebagian besar pengganggu itu dan membagi pekerjaan menjadi bagian-bagian yang lebih mudah dikelola.

Fraksinasi juga memberi informasi. Bila aktivitas biologis ekstrak ternyata terkumpul pada fraksi etil asetat, peneliti dapat memusatkan usaha pada fraksi itu dan mengabaikan yang lain. Pendekatan yang dipandu aktivitas ini menghemat waktu dan bahan.

Dalam praktik, jumlah pelarut tiap tahap dan banyaknya pengulangan menentukan seberapa tuntas pemindahan senyawa. Beberapa kali ekstraksi dengan porsi kecil lebih efisien daripada satu kali dengan porsi besar, karena tiap tahap menarik sebagian senyawa dan sisanya ditarik pada tahap berikutnya. Fraksi yang sama digabung, dikeringkan dengan natrium sulfat anhidrat, dan dipekatkan.

Catat volume dan jenis pelarut tiap tahap serta bobot fraksi yang diperoleh. Catatan ini memungkinkan menghitung rendemen tiap fraksi dan menilai di mana senyawa target terkumpul.

## Partisi cair-cair

```visual
{"id": "partisi", "jenis": "skema", "judul": "Partisi cair-cair: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"dua lapisan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Corong pisah</text></g><g data-tip=\"senyawa berpindah\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kocok</text></g><g data-tip=\"dipisah\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fraksi</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga langkah"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"dua lapisan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Corong pisah</text></g><g data-tip=\"senyawa berpindah\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kocok</text></g><g data-tip=\"dipisah\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fraksi</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Dua pelarut tak bercampur"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"dua lapisan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Corong pisah</text></g><g data-tip=\"senyawa berpindah\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kocok</text></g><g data-tip=\"dipisah\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fraksi</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Senyawa memilih lapisan"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"dua lapisan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Corong pisah</text></g><g data-tip=\"senyawa berpindah\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kocok</text></g><g data-tip=\"dipisah\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Fraksi</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Dipisahkan"]}]}
```

Partisi memanfaatkan perbedaan kelarutan senyawa antara dua pelarut yang tidak bercampur. Ekstrak dilarutkan dalam salah satu, ditambah pelarut kedua, dikocok dalam corong pisah, lalu dibiarkan memisah. Senyawa berpindah ke lapisan yang lebih cocok dengan polaritasnya.

```visual
{"id": "pelarut", "jenis": "banding", "judul": "Pasangan pelarut", "baris": ["Kegunaan"], "panel": [{"judul": "Heksana dan air", "nilai": ["menarik lemak"], "nada": "info"}, {"judul": "Etil asetat dan air", "nilai": ["menarik semipolar"], "nada": "good"}, {"judul": "Butanol dan air", "nilai": ["menarik polar"], "nada": "warn"}]}
```

Fraksinasi bertingkat biasanya memakai pelarut dengan polaritas meningkat. Ekstrak kasar dilarutkan dalam air atau metanol-air, lalu diekstraksi dengan heksana untuk menarik lemak dan senyawa nonpolar, kemudian etil asetat untuk semipolar, lalu butanol untuk senyawa polar. Fraksi yang diperoleh lebih sederhana daripada ekstrak awal dan dapat diuji aktivitasnya secara terpisah.

```visual
{"id": "langkah", "jenis": "alur", "judul": "Fraksinasi bertingkat", "langkah": [{"t": "Ekstrak kasar dilarutkan dalam air", "d": "", "nada": "info"}, {"t": "Ekstraksi heksana", "d": "", "nada": "info"}, {"t": "Ekstraksi etil asetat", "d": "", "nada": "warn"}, {"t": "Ekstraksi butanol", "d": "", "nada": "good"}]}
```

Emulsi adalah masalah umum ketika kocokan terlalu keras atau ekstrak mengandung surfaktan seperti saponin. Penanganannya adalah mendiamkan lebih lama, menambah larutan garam jenuh, atau menyaring melalui bahan berongga. Tekanan uap pelarut yang mudah menguap dilepaskan berkala lewat keran agar corong tidak meledak.

```visual
{"id": "emulsi", "jenis": "pasangan", "judul": "Masalah partisi", "pasangan": [{"a": "Emulsi", "b": "kocokan terlalu keras"}, {"a": "Lapisan tak jelas", "b": "tambah garam"}, {"a": "Senyawa hilang", "b": "pH tak tepat"}, {"a": "Kehilangan volume", "b": "tetesan di sambungan"}, {"a": "Tekanan", "b": "lepaskan gas berkala"}]}
```

Derajat keasaman larutan menentukan bentuk senyawa. Alkaloid dalam suasana basa berada sebagai basa bebas yang larut dalam pelarut organik, sedangkan dalam suasana asam berada sebagai garam yang larut dalam air. Sifat ini dipakai untuk memisahkan alkaloid dari senyawa netral.

Memilih eluen dapat dimulai dari panduan kasar: senyawa nonpolar memerlukan eluen nonpolar seperti heksana dengan sedikit etil asetat, senyawa semipolar memerlukan campuran seimbang, dan senyawa polar memerlukan eluen polar seperti kloroform-metanol atau etil asetat-metanol-air. Setiap kali eluen diubah, hasilnya dibandingkan dan dicatat.

Pelat KLT tersedia dalam beberapa jenis. Pelat berpendar ultraviolet memudahkan melihat senyawa yang menyerap sinar, karena bercak tampak gelap pada latar berpendar. Pelat fase balik dipakai untuk senyawa polar, dan pelat preparatif yang lebih tebal dipakai untuk memisahkan sampel dalam jumlah lebih banyak.

Pencatatan hasil KLT mencakup jenis pelat, eluen dan perbandingannya, cara mendeteksi, dan nilai Rf tiap bercak. Foto pelat di bawah cahaya putih dan ultraviolet menambah dokumentasi. Rf dapat berbeda antar percobaan karena suhu, kejenuhan bejana, dan kelembapan pelat, sehingga pembanding selalu diletakkan pada pelat yang sama dengan sampel.

Sebelum menotol, sampel dibuat dalam larutan yang cukup pekat tetapi tidak berlebihan. Pipa kapiler halus menyentuh pelat sebentar sehingga bercak awal sekecil mungkin; totolan dapat diulang setelah kering bila perlu. Bercak awal yang kecil menghasilkan bercak akhir yang bulat dan terpisah baik.

Eluen dituang sampai kedalaman kurang dari garis dasar, dan bejana ditutup rapat selama proses. Membuka bejana di tengah jalan mengubah kejenuhan dan mengganggu aliran. Pelat dikeluarkan saat batas eluen kira-kira satu sentimeter dari tepi atas dan batas itu ditandai segera dengan pensil sebelum mengering.

Pembanding baku diletakkan di samping sampel. Bila bercak sampel sejajar dengan baku dan memberi warna sama dengan penampak, dugaan identitas menguat, tetapi tetap perlu dibuktikan dengan sistem eluen kedua dan metode lain yang lebih spesifik.

## Kromatografi lapis tipis

```visual
{"id": "klt", "jenis": "skema", "judul": "Menjalankan KLT: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"di garis dasar\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Totolan</text></g><g data-tip=\"kapiler\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Eluen naik</text></g><g data-tip=\"terpisah\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Bercak</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga langkah"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"di garis dasar\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Totolan</text></g><g data-tip=\"kapiler\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Eluen naik</text></g><g data-tip=\"terpisah\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Bercak</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Totolan kecil"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"di garis dasar\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Totolan</text></g><g data-tip=\"kapiler\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Eluen naik</text></g><g data-tip=\"terpisah\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Bercak</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Eluen naik"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"di garis dasar\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Totolan</text></g><g data-tip=\"kapiler\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Eluen naik</text></g><g data-tip=\"terpisah\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Bercak</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Bercak dilihat"]}]}
```

**KLT** memakai pelat berlapis silika sebagai fase diam dan campuran pelarut sebagai fase gerak. Larutan sampel ditotolkan kecil pada garis dasar, pelat dimasukkan ke bejana berisi eluen, dan eluen naik karena kapilaritas membawa senyawa dengan kecepatan berbeda. Setelah eluen hampir mencapai batas atas, pelat diangkat, dikeringkan, dan bercak diamati.

```visual
{"id": "rf", "jenis": "pasangan", "judul": "Istilah KLT", "pasangan": [{"a": "Rf", "b": "jarak bercak / jarak eluen"}, {"a": "Fase diam", "b": "silika pada pelat"}, {"a": "Fase gerak", "b": "eluen"}, {"a": "Penampak", "b": "UV atau semprot"}, {"a": "Jenuh", "b": "bejana berisi uap"}]}
```

Bercak tak berwarna dilihat di bawah sinar ultraviolet atau disemprot pereaksi seperti vanilin-asam sulfat. Posisi bercak dinyatakan sebagai **Rf**, yaitu jarak bercak dibagi jarak eluen dari garis dasar. Nilainya antara nol dan satu.

```visual
{"id": "kalk_rf", "jenis": "kalkulator", "judul": "Nilai Rf", "input": [{"k": "b", "l": "Jarak bercak", "v": 3, "u": "cm"}, {"k": "e", "l": "Jarak eluen", "v": 6, "u": "cm"}], "langkah": [], "hasil": {"l": "Rf", "f": "b/e", "u": "", "catatan": "Antara nol dan satu."}, "contoh": [{"nama": "lain", "nilai": {"b": 2, "e": 8}}]}
```

Nilai Rf yang baik berada sekitar 0,3 sampai 0,7. Bila bercak terlalu tinggi, eluen terlalu polar; bila tertinggal di bawah, eluen terlalu nonpolar. Pengaturan eluen adalah latihan mencoba, sering dengan campuran dua atau tiga pelarut dengan perbandingan diubah sedikit demi sedikit.

```visual
{"id": "eluen", "jenis": "banding", "judul": "Eluen terlalu…", "baris": ["Akibat"], "panel": [{"judul": "Polar", "nilai": ["bercak naik tinggi, Rf besar"], "nada": "warn"}, {"judul": "Seimbang", "nilai": ["Rf sekitar 0,3 sampai 0,7"], "nada": "good"}, {"judul": "Nonpolar", "nilai": ["bercak tetap di bawah"], "nada": "bad"}]}
```

Bejana dijenuhkan uap eluen agar aliran rata. Totolan yang terlalu besar atau terlalu pekat menyebabkan bercak menyapu. Pelat yang kering dan bersih serta garis dasar yang tidak tercelup eluen adalah syarat dasar.

KLT sangat berguna untuk memantau reaksi, memeriksa fraksi kolom, membandingkan ekstrak dengan pembanding, dan memilih eluen untuk kolom. Tetapi KLT kurang tajam dan tidak dapat memastikan kemurnian, sebab dua senyawa dapat berimpit pada satu sistem eluen dan berpisah pada sistem lain.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Bercak pada KLT menumpuk di garis dasar. Tindakan?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Eluen terlalu nonpolar?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Naikkan polaritas eluen", "alasan": "Tambah pelarut polar.", "nada": "good"}, "c": {"tanya": "Sampel terlalu banyak?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Totol lebih sedikit atau encerkan", "alasan": "Hindari bercak menyapu.", "nada": "good"}, "e": {"hasil": "Ganti fase diam", "alasan": "Cek kecocokan.", "nada": "info"}}}
```

Cara memasukkan sampel ke kolom ada dua. Pada pemuatan basah, sampel dilarutkan dalam sedikit eluen awal lalu dituang hati-hati di puncak silika. Pada pemuatan kering, sampel dicampurkan dengan silika, dikeringkan, lalu ditaburkan di puncak kolom. Pemuatan kering cocok untuk sampel yang sukar larut dalam eluen awal dan memberi pita yang lebih sempit.

Kecepatan aliran memengaruhi pemisahan. Terlalu lambat membuat pita melebar karena difusi, terlalu cepat tidak memberi waktu keseimbangan. Kolom tidak boleh mengering karena retakan akan merusak pemisahan, sehingga permukaan silika selalu tertutup cairan.

Kromatografi kolom cepat memakai tekanan gas untuk mempercepat aliran, dan banyak dipakai karena menghemat waktu. Sebaliknya kolom gravitasi lebih lambat tetapi sederhana dan murah.

Pemilihan eluen kolom sering dimulai dari hasil KLT. Eluen yang memberi Rf sekitar 0,2 sampai 0,3 untuk senyawa target pada KLT biasanya cocok sebagai eluen kolom, karena kolom memberi pemisahan yang lebih baik bila senyawa sedikit tertahan. Bila Rf terlalu tinggi, senyawa keluar terlalu cepat bersama pengotor.

Besar fraksi disesuaikan dengan ukuran kolom dan kesulitan pemisahan. Fraksi yang terlalu besar mencampurkan pita yang berdekatan, sedangkan fraksi terlalu kecil menghasilkan banyak tabung yang melelahkan diperiksa. Pengalaman membantu menentukan keseimbangan ini.

Setelah kolom selesai, silika dibilas dengan pelarut polar untuk melihat senyawa yang tertahan. Senyawa yang tak pernah keluar mungkin terikat kuat dan tidak dapat diambil, sehingga neraca massa dihitung: jumlah seluruh fraksi dibanding jumlah sampel awal. Kehilangan besar menandakan adsorpsi ireversibel atau penguraian di kolom.

## Kromatografi kolom

```visual
{"id": "kolom", "jenis": "alur", "judul": "Kromatografi kolom", "langkah": [{"t": "Kemas kolom dengan silika", "d": "", "nada": "info"}, {"t": "Sampel dimuat", "d": "", "nada": "info"}, {"t": "Elusi bertingkat", "d": "", "nada": "warn"}, {"t": "Kumpulkan fraksi, cek KLT", "d": "", "nada": "good"}]}
```

**Kromatografi kolom** menerapkan prinsip yang sama pada skala preparatif. Tabung diisi silika atau bahan lain sebagai fase diam, sampel dimuat di puncak, dan eluen dialirkan. Senyawa keluar pada waktu berbeda dan ditampung dalam tabung-tabung fraksi.

```visual
{"id": "kalk_kolom", "jenis": "kalkulator", "judul": "Berat silika kolom", "input": [{"k": "s", "l": "Sampel", "v": 2, "u": "g"}, {"k": "r", "l": "Nisbah silika", "v": 30, "u": ""}], "langkah": [], "hasil": {"l": "Silika", "f": "s*r", "u": "g", "catatan": "Perkiraan kasar."}, "contoh": [{"nama": "lain", "nilai": {"s": 5, "r": 50}}]}
```

Banyaknya silika biasanya tiga puluh sampai lima puluh kali berat sampel, dan semakin sulit pemisahan semakin banyak yang diperlukan. Kemasan harus rata tanpa gelembung atau retakan, karena celah membuat aliran menyimpang dan pemisahan buruk.

```visual
{"id": "gradien", "jenis": "banding", "judul": "Jenis elusi", "baris": ["Ciri"], "panel": [{"judul": "Isokratik", "nilai": ["komposisi tetap"], "nada": "info"}, {"judul": "Gradien", "nilai": ["polaritas naik bertahap"], "nada": "good"}]}
```

**Elusi gradien** menaikkan polaritas eluen bertahap, misalnya dari heksana murni ke campuran heksana-etil asetat lalu ke etil asetat-metanol. Gradien memisahkan senyawa bervariasi polaritas dalam satu kali jalan. **Isokratik** memakai komposisi tetap dan cocok bila senyawa berdekatan.

```visual
{"id": "fase", "jenis": "banding", "judul": "Fase diam kolom", "baris": ["Penggunaan"], "panel": [{"judul": "Silika gel", "nilai": ["senyawa semipolar"], "nada": "good"}, {"judul": "Sephadex LH-20", "nilai": ["ukuran dan adsorpsi, fenol"], "nada": "info"}, {"judul": "C18 fase balik", "nilai": ["senyawa polar sampai semipolar"], "nada": "warn"}, {"judul": "Alumina", "nilai": ["basa, alkaloid"], "nada": "info"}]}
```

Selain silika, fase diam lain dipilih menurut sifat senyawa. Sephadex LH-20 memisahkan menurut ukuran dan adsorpsi, cocok untuk fenol dan flavonoid. Fase balik C18 menahan senyawa nonpolar, sedangkan alumina cocok untuk senyawa basa.

```visual
{"id": "kalk_fraksi", "jenis": "kalkulator", "judul": "Jumlah fraksi", "input": [{"k": "v", "l": "Volume eluat", "v": 500, "u": "mL"}, {"k": "f", "l": "Volume per fraksi", "v": 20, "u": "mL"}], "langkah": [], "hasil": {"l": "Fraksi", "f": "v/f", "u": "tabung", "catatan": "Jumlah tabung."}, "contoh": [{"nama": "lain", "nilai": {"v": 300, "f": 10}}]}
```

Tiap fraksi diperiksa dengan KLT, lalu fraksi dengan pola sama digabung. Penggabungan yang cermat mengurangi jumlah fraksi yang perlu diolah lebih lanjut dan mencegah pekerjaan terulang.

Parameter yang diatur dalam KCKT antara lain laju alir, suhu kolom, komposisi fase gerak, panjang gelombang detektor, dan volume suntikan. Perubahan kecil pada salah satunya dapat menggeser waktu retensi, sehingga kondisi dicatat dan dijaga. Sebelum sampel berharga dijalankan, sistem diuji dengan larutan standar untuk memastikan waktu retensi, bentuk puncak, dan luas puncak sesuai harapan.

Kurva kalibrasi dibuat dari beberapa konsentrasi standar yang dijalankan pada kondisi sama. Luas puncak diplot terhadap konsentrasi dan garis lurusnya dipakai menghitung kadar sampel. Kurva yang baik mencakup kisaran kadar sampel dan memiliki koefisien korelasi yang tinggi. Sampel di luar kisaran diencerkan atau dipekatkan lebih dulu.

Kelebihan KCKT dibanding KLT adalah ketelitian dan kemampuan kuantitatif, tetapi ia memerlukan alat mahal, pelarut bermutu, dan tenaga terlatih. Karena itu KLT tetap dipakai sebagai alat cepat, sedangkan KCKT dipakai ketika diperlukan angka yang dapat dipertanggungjawabkan.

Fase gerak yang mengandung air dan pelarut organik rentan ditumbuhi mikroba bila disimpan lama, sehingga dibuat segar atau disimpan dengan baik. Dapar fosfat yang mengkristal dapat menyumbat sistem ketika pelarut organik tinggi, sehingga sistem dibilas dengan air murni sebelum dimatikan.

Detektor dioda array merekam spektrum serapan di sepanjang puncak, sehingga identitas dan kemurnian dapat dinilai lebih baik daripada detektor satu panjang gelombang. Detektor massa memberi informasi bobot molekul dan sangat membantu untuk senyawa tanpa gugus penyerap.

## KCKT

```visual
{"id": "kckt", "jenis": "pasangan", "judul": "Bagian KCKT", "pasangan": [{"a": "Pompa", "b": "mengalirkan fase gerak"}, {"a": "Injektor", "b": "memasukkan sampel"}, {"a": "Kolom", "b": "pemisah"}, {"a": "Detektor", "b": "UV atau lain"}, {"a": "Perekam", "b": "kromatogram"}]}
```

**Kromatografi cair kinerja tinggi** memakai pompa bertekanan tinggi untuk mengalirkan fase gerak melalui kolom berpartikel sangat halus, sehingga pemisahan jauh lebih tajam dan cepat dibanding kolom biasa. Sampel disuntik, terpisah di kolom, lalu dideteksi, biasanya dengan detektor ultraviolet, dan direkam sebagai kromatogram.

Mode yang paling sering dipakai adalah fase balik dengan kolom C18. Di sini senyawa polar keluar lebih dulu dan nonpolar belakangan, kebalikan dari silika biasa. Fase gerak terdiri dari air dan pelarut organik seperti metanol atau asetonitril, dengan komposisi yang dinaikkan bertahap.

```visual
{"id": "balik", "jenis": "alur", "judul": "Urutan keluar fase balik", "langkah": [{"t": "Polar keluar dulu", "d": "", "nada": "info"}, {"t": "Semipolar kemudian", "d": "", "nada": "info"}, {"t": "Nonpolar paling lama", "d": "", "nada": "warn"}, {"t": "Gradien pelarut organik naik", "d": "", "nada": "good"}]}
```

KCKT dipakai untuk kuantifikasi, pemeriksaan kemurnian, dan pemisahan preparatif skala kecil. Fase gerak harus disaring dan dibebaskan dari gelembung, dan sampel disaring agar kolom tidak tersumbat. Kolom mahal, sehingga perawatan seperti pencucian dan penyimpanan yang benar sangat penting.

Pada puncak yang tidak terpisah penuh, resolusi dihitung dari jarak dua puncak dibanding lebarnya. Resolusi di atas sekitar satu setengah dianggap terpisah baik. Bila resolusi kurang, komposisi fase gerak, suhu, atau kolom diubah sampai puncak terpisah.

Puncak berekor sering menandakan interaksi kuat dengan kolom, misalnya senyawa basa dengan silanol. Penambahan sedikit asam atau dapar dapat memperbaiki bentuk puncak. Puncak yang bercabang dua dapat menandakan kolom rusak atau sampel dilarutkan dalam pelarut yang jauh lebih kuat daripada fase gerak.

Puncak pelarut dan pengotor sistem juga muncul dan harus dibedakan dari puncak sampel dengan menjalankan blanko. Tanpa blanko, puncak palsu dapat dikira senyawa baru.

Dalam penelitian bahan alam, kromatogram ekstrak sering dipakai sebagai sidik jari. Pola puncak dibandingkan antar bets, antar sumber, atau antar spesies. Perbandingan ini dapat dibantu analisis statistik untuk mengelompokkan sampel yang mirip, dan menemukan sampel yang menyimpang dari pola normal, misalnya karena pemalsuan atau perbedaan asal.

Laporan yang jujur mencantumkan kolom, fase gerak, laju alir, suhu, detektor, dan volume suntikan, sehingga orang lain dapat mengulang analisis.

## Menafsirkan kromatogram

```visual
{"id": "tafsir", "jenis": "banding", "judul": "Membaca kromatogram", "baris": ["Arti"], "panel": [{"judul": "Waktu retensi", "nilai": ["identitas awal"], "nada": "good"}, {"judul": "Luas puncak", "nilai": ["jumlah"], "nada": "info"}, {"judul": "Lebar puncak", "nilai": ["efisiensi"], "nada": "warn"}, {"judul": "Bahu puncak", "nilai": ["pengotor tumpang tindih"], "nada": "bad"}]}
```

**Waktu retensi** adalah waktu dari injeksi sampai puncak muncul, dan dibandingkan dengan standar pada kondisi yang sama sebagai petunjuk identitas. **Luas puncak** sebanding dengan jumlah senyawa, sehingga dipakai untuk kuantifikasi dengan kurva kalibrasi. Puncak yang sempit dan simetris menandakan pemisahan yang baik, sedangkan puncak lebar, berekor, atau berbahu menandakan masalah.

Kesamaan waktu retensi dengan standar tidak membuktikan identitas, karena senyawa berbeda dapat memiliki waktu retensi yang sama. Identitas diperkuat dengan spektrum detektor, ko-injeksi standar, atau spektrometri massa.

Kemurnian puncak dinilai dengan membandingkan spektrum di beberapa titik pada puncak yang sama. Bila spektrum berubah, puncak tersebut mungkin berisi lebih dari satu senyawa.

> [!klinis] Mutu obat herbal
> KCKT dipakai untuk menetapkan kadar penanda pada produk herbal dan memeriksa konsistensi antar bets.

> [!warning] Pelarut kromatografi
> Pelarut organik mudah terbakar dan beracun; bekerja di ruang berventilasi dan buang limbah sesuai aturan.

Banyak penemuan yang keliru berasal dari anggapan bahwa satu bercak atau satu puncak berarti satu senyawa. Karena itu kemurnian perlu dibuktikan dengan lebih dari satu sistem pemisahan, misalnya dua eluen KLT yang berbeda atau KLT dan KCKT.

```visual
{"id": "resolusi", "jenis": "pasangan", "judul": "Masalah puncak KCKT", "pasangan": [{"a": "Berekor", "b": "interaksi kuat dengan kolom"}, {"a": "Bercabang", "b": "kolom rusak atau pelarut kuat"}, {"a": "Bergeser", "b": "komposisi atau suhu berubah"}, {"a": "Puncak palsu", "b": "pelarut atau sistem"}, {"a": "Tekanan tinggi", "b": "kolom tersumbat"}]}
```

Sikap ragu yang sehat terhadap satu bercak adalah kebiasaan paling penting yang dilatih bab ini.

## Penerapan: kembali ke bercak berimpit

Dua bercak berimpit pada satu sistem eluen tidak menjamin kemurnian. Langkah tepat adalah mengubah komposisi eluen sampai bercak terpisah, lalu melanjutkan dengan kolom memakai sistem tersebut, memeriksa tiap fraksi dengan KLT, dan menilai kemurnian sebelum pengukuran struktur.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: dua bercak berimpit", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "KLT fraksi etil asetat menunjukkan dua bercak yang berimpit pada Rf sekitar 0,5. Langkah?", "opsi": [{"t": "Ubah eluen agar bercak terpisah", "ke": "b"}, {"t": "Anggap satu senyawa murni", "ke": "x1"}]}, "x1": {"hasil": "Menyesatkan", "alasan": "Bercak berimpit belum tentu satu senyawa.", "nada": "bad"}, "b": {"tanya": "Setelah terpisah, lanjut dengan?", "opsi": [{"t": "Kolom dengan eluen yang sama", "ke": "c"}, {"t": "Langsung uji struktur", "ke": "x2"}]}, "x2": {"hasil": "Terlalu dini", "alasan": "Masih campuran.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Kumpulkan dan periksa fraksi dengan KLT.", "nada": "good"}}}
```

Laporan uji klinik yang tidak menyebut cara standardisasi membuat dokter sulit menilai apakah hasil dapat diterapkan pada produk yang beredar.

## Sudut Dokter

Dokter perlu memahami bahwa ekstrak herbal yang sama namanya dapat berbeda sidik jari kromatografinya, sehingga pasien perlu produk yang mutunya dikendalikan.

Dalam pengendalian mutu, sidik jari kromatografi dibandingkan dengan profil acuan untuk menolak bahan yang tidak sesuai, dan apoteker memahami bahwa kemiripan visual tidak cukup untuk memastikan kesamaan.

## Sudut Apoteker

Apoteker mengenali kromatogram sebagai bukti pengendalian mutu dan menanyakan apakah produk memakai penanda terukur serta hasil sidik jari yang konsisten.

## Pola kasus high-yield {highyield}

- Rf adalah jarak bercak dibagi jarak eluen.
- Rf ideal 0,3 sampai 0,7.
- Silika: polar keluar belakangan.
- Fase balik: polar keluar duluan.
- Gradien menaikkan polaritas.
- Dua bercak berimpit belum tentu murni.

## Flashcard {kartu}

- [partisi cair cair] Apa prinsip partisi cair-cair sederhana? :: Beda kelarutan dua pelarut
- [partisi cair cair] Apa alat untuk partisi cair-cair? :: Corong pisah
- [partisi cair cair] Apa urutan pelarut fraksinasi bertingkat? :: Heksana, etil asetat, butanol
- [partisi cair cair] Apa yang ditarik oleh heksana? :: Lemak dan nonpolar
- [partisi cair cair] Apa penyebab emulsi saat partisi? :: Kocokan keras dan surfaktan
- [partisi cair cair] Apa cara mengatasi emulsi pada corong? :: Tambah larutan garam jenuh
- [partisi cair cair] Apa yang perlu dilepas dari corong? :: Tekanan uap pelarut
- [partisi cair cair] Apa bentuk alkaloid dalam asam? :: Garam larut air
- [kromatografi lapis tipis] Apa fase diam pelat KLT? :: Silika gel
- [kromatografi lapis tipis] Apa fase gerak pada KLT? :: Eluen campuran pelarut
- [kromatografi lapis tipis] Apa rumus untuk menghitung nilai Rf? :: Jarak bercak per jarak eluen
- [kromatografi lapis tipis] Apa rentang nilai Rf yang baik? :: Sekitar 0,3 sampai 0,7
- [kromatografi lapis tipis] Apa akibat eluen terlalu polar? :: Bercak naik tinggi
- [kromatografi lapis tipis] Apa akibat eluen terlalu nonpolar? :: Bercak tertinggal di bawah
- [kromatografi lapis tipis] Apa cara melihat bercak tak berwarna? :: Sinar UV atau semprot
- [kromatografi lapis tipis] Apa kelemahan utama cara KLT ini? :: Kurang tajam dan tak pasti murni
- [kromatografi kolom] Apa fase diam kolom yang lazim? :: Silika gel
- [kromatografi kolom] Apa perbandingan silika terhadap sampel? :: Sekitar tiga puluh sampai lima puluh
- [kromatografi kolom] Apa arti dari elusi gradien? :: Polaritas eluen naik bertahap
- [kromatografi kolom] Apa arti dari elusi isokratik? :: Komposisi eluen tetap
- [kromatografi kolom] Apa cara menggabungkan fraksi kolom? :: Pola KLT yang sama
- [kromatografi kolom] Apa fase diam untuk fenol dan flavonoid? :: Sephadex LH-20
- [kromatografi kolom] Apa masalah kemasan kolom retak? :: Aliran menyimpang
- [kromatografi kolom] Apa fase diam yang cocok alkaloid basa? :: Alumina
- [KCKT] Apa arti dari singkatan KCKT ini? :: Kromatografi cair kinerja tinggi
- [KCKT] Apa fungsi pompa pada KCKT? :: Mengalirkan fase gerak
- [KCKT] Apa kolom yang paling umum? :: Kolom fase balik C18
- [KCKT] Apa detektor yang sering dipakai? :: Detektor ultraviolet
- [KCKT] Apa urutan keluar pada fase balik? :: Polar keluar lebih dulu
- [KCKT] Apa kegunaan kuantitatif dari KCKT ini? :: Menetapkan kadar penanda
- [KCKT] Apa perlakuan fase gerak sebelum dipakai? :: Disaring dan bebas gelembung
- [KCKT] Apa pelarut organik yang umum? :: Metanol atau asetonitril
- [menafsirkan kromatogram] Apa arti dari waktu retensi? :: Waktu dari injeksi ke puncak
- [menafsirkan kromatogram] Apa arti dari luas puncak? :: Sebanding dengan jumlah
- [menafsirkan kromatogram] Apa tanda dari pemisahan yang baik? :: Puncak sempit dan simetris
- [menafsirkan kromatogram] Apa arti dari bahu puncak? :: Pengotor tumpang tindih
- [menafsirkan kromatogram] Apa arti waktu retensi sama dengan standar? :: Petunjuk, bukan bukti identitas
- [menafsirkan kromatogram] Apa cara memperkuat identitas puncak? :: Spektrum atau ko-injeksi
- [menafsirkan kromatogram] Apa kegunaan dari kurva kalibrasi ini? :: Mengubah luas menjadi kadar
- [menafsirkan kromatogram] Apa cara menilai kemurnian puncak? :: Bandingkan spektrum beberapa titik
