<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan farmakofor.
- Menebak efek gugus fungsi.
- Membedakan isoster dan bioisoster.
- Memahami modifikasi rantai dan cincin.
- Menilai selektivitas obat.

## Kasus pembuka

Seorang pasien dengan riwayat asma mendapat propranolol untuk gemetar dan jantung berdebar. Beberapa jam kemudian ia mengi dan sesak. Obat lain di golongan yang sama, misalnya bisoprolol, sering disebut lebih aman bagi paru.

Mengapa dua obat segolongan bisa berperilaku berbeda?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Struktur dan aktivitas", "d": "mengubah struktur, mengubah efek", "anak": [{"t": "Farmakofor", "d": "inti", "anak": [{"t": "Ikat"}]}, {"t": "Gugus", "d": "peran", "anak": [{"t": "OH, N"}]}, {"t": "Isoster", "d": "pengganti", "anak": [{"t": "Bio"}]}, {"t": "Homolog", "d": "rantai", "anak": [{"t": "Cincin"}]}, {"t": "Selektif", "d": "target", "anak": [{"t": "Subtipe"}]}]}}
```

**Hubungan struktur dan aktivitas** (HSA) mempelajari bagaimana perubahan pada molekul mengubah efek biologisnya. Prinsipnya sederhana: molekul yang bentuk dan sifatnya mirip cenderung berperilaku mirip, tetapi perubahan kecil di tempat yang tepat dapat membalik aktivitas sama sekali.

HSA adalah bahasa bersama antara kimiawan yang membuat molekul dan farmakolog yang mengujinya. Dari sekumpulan data, mereka membangun dugaan tentang bagian mana yang penting, lalu menguji dugaan itu dengan molekul baru. Siklus ini berulang sampai didapat senyawa yang cukup kuat, selektif, dan aman untuk dikembangkan.

Aturan utamanya ialah mengubah satu hal pada satu waktu. Bila dua gugus diubah sekaligus dan aktivitas turun, sulit mengetahui yang mana penyebabnya. Data juga harus diukur dengan uji yang sama agar angka dapat dibandingkan.

```visual
{"id": "alur", "jenis": "skema", "judul": "Cara kerja HSA: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"satu per satu\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ubah gugus</text></g><g data-tip=\"bandingkan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Uji aktivitas</text></g><g data-tip=\"peran gugus\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Simpulkan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga langkah"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"satu per satu\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ubah gugus</text></g><g data-tip=\"bandingkan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Uji aktivitas</text></g><g data-tip=\"peran gugus\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Simpulkan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Ubah satu hal"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"satu per satu\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ubah gugus</text></g><g data-tip=\"bandingkan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Uji aktivitas</text></g><g data-tip=\"peran gugus\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Simpulkan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Kondisi sama"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"satu per satu\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ubah gugus</text></g><g data-tip=\"bandingkan\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Uji aktivitas</text></g><g data-tip=\"peran gugus\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Simpulkan</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Hati-hati"]}]}
```

```visual
{"id": "aktivitas", "jenis": "alur", "judul": "Aktivitas tidak cuma ikatan", "langkah": [{"t": "Penyerapan", "d": "", "nada": "info"}, {"t": "Metabolisme", "d": "", "nada": "warn"}, {"t": "Ikatan target", "d": "", "nada": "good"}, {"t": "Ekskresi", "d": "", "nada": "bad"}]}
```

Perlu diingat bahwa aktivitas pada tabung uji hanya sebagian cerita. Molekul yang berikatan kuat bisa gagal karena tidak diserap, cepat dihancurkan, atau beracun. Karena itu HSA modern memperhatikan sifat fisikokimia dan metabolisme bersamaan dengan ikatan.

```visual
{"id": "sumber", "jenis": "pasangan", "judul": "Sumber data HSA", "pasangan": [{"a": "Turunan sintetis", "b": "ubah satu gugus"}, {"a": "Struktur protein", "b": "lihat kantong ikat"}, {"a": "Penapisan massal", "b": "temukan hit"}, {"a": "Produk alam", "b": "kerangka awal"}, {"a": "Komputasi", "b": "dugaan untuk diuji"}]}
```

Data struktur-aktivitas datang dari banyak sumber. Turunan yang disintesis satu demi satu memberi jawaban paling jelas, sedangkan penapisan ribuan senyawa memberi titik awal yang perlu diperiksa ulang karena ada hit palsu. Struktur protein memberi gambar kantong ikat, tetapi gambar itu satu keadaan saja dan protein sebenarnya bergerak.

Pembacaan data juga perlu kritis. Aktivitas yang tampak hilang mungkin karena senyawa mengendap di medium uji, rusak saat disimpan, atau mengganggu pembacaan alat. Karena itu senyawa penting diperiksa kemurniannya dan aktivitasnya dikonfirmasi dengan cara kedua sebelum dijadikan dasar kesimpulan.

Sepanjang bab ini, anggap setiap molekul sebagai kunci yang dapat diasah. Bagian gerigi yang harus pas dengan lubang adalah farmakofor, sedangkan pegangan kunci adalah sisa molekul yang menentukan apakah kunci itu nyaman dibawa. Mengasah gerigi mengubah apa yang terbuka, mengasah pegangan mengubah cara kunci sampai ke pintu.

Perbandingan itu punya batas, karena protein tidak kaku seperti lubang kunci. Ia dapat bergerak dan menyesuaikan diri, sehingga beberapa bentuk molekul dapat diterima dan sebagian perubahan kecil memberi hasil yang mengejutkan.

Sebelum masuk rinciannya, ingat bahwa HSA selalu bersifat perbandingan. Kalimat seperti gugus ini penting hanya bermakna bila ada senyawa pembanding yang diuji dengan cara sama. Tanpa pembanding, sebuah struktur hanya memberi dugaan, bukan pengetahuan.

## Farmakofor

**Farmakofor** adalah susunan ruang dari ciri-ciri yang dibutuhkan agar molekul dikenali oleh target dan menghasilkan efek. Ia bukan satu gugus tertentu, melainkan pola: di mana harus ada donor atau akseptor ikatan hidrogen, muatan, dan daerah lipofil, serta berapa jaraknya.

```visual
{"id": "fitur", "jenis": "pasangan", "judul": "Ciri farmakofor", "pasangan": [{"a": "Donor ikatan H", "b": "OH, NH"}, {"a": "Akseptor ikatan H", "b": "C=O, N"}, {"a": "Muatan positif", "b": "amina terprotonasi"}, {"a": "Muatan negatif", "b": "karboksilat"}, {"a": "Lipofil", "b": "cincin aromatik, alkil"}]}
```

```visual
{"id": "farmakofor", "jenis": "skema", "judul": "Farmakofor: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"banyak\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Senyawa aktif</text></g><g data-tip=\"susunan ruang\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Cari ciri sama</text></g><g data-tip=\"syarat ikat\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Farmakofor</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Dari data ke model"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"banyak\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Senyawa aktif</text></g><g data-tip=\"susunan ruang\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Cari ciri sama</text></g><g data-tip=\"syarat ikat\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Farmakofor</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Beragam kerangka"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"banyak\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Senyawa aktif</text></g><g data-tip=\"susunan ruang\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Cari ciri sama</text></g><g data-tip=\"syarat ikat\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Farmakofor</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Jarak dan arah"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"banyak\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Senyawa aktif</text></g><g data-tip=\"susunan ruang\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Cari ciri sama</text></g><g data-tip=\"syarat ikat\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Farmakofor</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Model hipotesis"]}]}
```

Contohnya, banyak agonis reseptor adrenergik memiliki cincin aromatik, rantai dua karbon, dan amina yang terprotonasi. Kerangka yang tampak berbeda dapat memiliki farmakofor sama bila ciri penting berada pada posisi ruang yang setara. Inilah dasar pencarian kerangka baru yang tidak mirip senyawa lama.

Model farmakofor adalah hipotesis. Ia dibangun dari senyawa aktif dan tidak aktif, atau dari struktur protein bila diketahui, lalu diuji dengan data baru. Bila sebuah senyawa memenuhi semua ciri tetapi tidak aktif, mungkin ada tabrakan ruang dengan protein, penyusunan yang salah, atau senyawa itu tidak sampai ke target.

Bagian molekul yang tidak termasuk farmakofor tetap penting. Ia menopang posisi ciri, mengatur kelarutan, dan menentukan metabolisme. Perancang obat sering mengubah bagian ini untuk memperbaiki farmakokinetika tanpa merusak ikatan.

```visual
{"id": "sulfa", "jenis": "alur", "judul": "Contoh sulfonamida", "langkah": [{"t": "Struktur mirip PABA", "d": "", "nada": "info"}, {"t": "Bersaing di enzim bakteri", "d": "", "nada": "warn"}, {"t": "Sintesis folat terganggu", "d": "", "nada": "good"}, {"t": "Ubah gugus: diuretik, antidiabetik", "d": "", "nada": "bad"}]}
```

Sulfonamida memberi contoh klasik. Strukturnya meniru asam para-aminobenzoat yang dipakai bakteri untuk membuat folat, sehingga bersaing di enzim tersebut. Perubahan pada gugus tertentu kemudian melahirkan obat dengan kegunaan lain, seperti sebagian diuretik dan antidiabetik, walaupun tidak lagi antibakteri.

Cara praktis membangun farmakofor ialah menempatkan beberapa senyawa aktif yang berbeda kerangka, lalu mencari titik ruang yang selalu ditempati ciri yang sama. Senyawa kaku sangat berguna di sini karena bentuknya tidak banyak berubah sehingga posisinya lebih pasti. Senyawa lentur bisa mengambil banyak bentuk, dan bentuk saat berikatan belum tentu bentuk berenergi terendah di larutan.

Farmakofor juga dipakai untuk menyaring pustaka senyawa secara komputasi. Molekul yang tidak dapat menempatkan ciri pada jarak yang dibutuhkan dibuang lebih awal, sehingga biaya pengujian berkurang. Kandidat yang lolos tetap harus diuji di laboratorium, karena model hanya menyaring kemungkinan.

Stereokimia ikut menentukan farmakofor. Dua enansiomer memiliki gugus yang sama, tetapi hanya satu yang dapat menempatkan tiga titik ikat pada posisi yang tepat sekaligus. Karena itu model farmakofor selalu disusun dalam tiga dimensi.

Dalam praktik, ahli kimia juga memperhatikan apakah molekul yang memenuhi farmakofor dapat disintesis dengan jumlah langkah yang wajar. Molekul ideal yang tidak dapat dibuat tidak pernah menjadi obat.

Ciri yang tidak ada juga informatif. Bila penambahan gugus di suatu tempat selalu menghilangkan aktivitas, kemungkinan ruang di situ sudah penuh oleh protein.

## Gugus fungsi dan efeknya

```visual
{"id": "gugus", "jenis": "banding", "judul": "Pengaruh gugus", "baris": ["Efek khas"], "panel": [{"judul": "Hidroksil", "nilai": ["larut naik; tempat konjugasi"], "nada": "info"}, {"judul": "Halogen", "nilai": ["lipofil naik; hambat oksidasi"], "nada": "good"}, {"judul": "Karboksilat", "nilai": ["bermuatan, sukar menembus"], "nada": "warn"}, {"judul": "Amina", "nilai": ["terion, ikatan ion"], "nada": "bad"}]}
```

Setiap **gugus fungsi** membawa paket sifat. Hidroksil menambah kemampuan ikatan hidrogen dan kelarutan air, tetapi juga menjadi tempat konjugasi glukuronat sehingga obat cepat dibuang. Halogen umumnya menambah lipofilisitas dan dapat menutup posisi yang rentan dioksidasi.

Karboksilat pada pH tubuh bermuatan negatif. Ia bagus untuk ikatan ion dan menjauhkan obat dari otak, tetapi menyulitkan penyerapan. Karena itu ia sering diubah menjadi ester sebagai prodrug. Amina alifatik bermuatan positif pada pH fisiologis dan sering menjadi jangkar yang mengikat residu asam pada protein.

```visual
{"id": "tempel", "jenis": "pasangan", "judul": "Modifikasi dan tujuan", "pasangan": [{"a": "Metil pada posisi rentan", "b": "memperlambat metabolisme"}, {"a": "Fluor pada cincin", "b": "menahan oksidasi"}, {"a": "Ester karboksilat", "b": "lebih mudah diserap"}, {"a": "Gugus polar", "b": "kurangi masuk otak"}, {"a": "Gugus besar", "b": "hambat enzim perusak"}]}
```

Posisi gugus sama pentingnya dengan jenisnya. Hidroksil pada posisi para sebuah cincin dapat memberi ikatan hidrogen yang tepat, sedangkan pada posisi orto menimbulkan halangan ruang. Gugus besar di dekat titik rentan dapat melindungi ikatan dari enzim, misalnya pada penisilin tertentu yang tahan beta-laktamase.

Ada pula gugus yang disebut peringatan struktural karena dapat diubah tubuh menjadi metabolit reaktif, seperti sebagian nitroaromatik dan anilin. Kehadirannya tidak otomatis beracun, tetapi menuntut pemantauan dan kadang dicari penggantinya.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Masalah apa?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Cepat dimetabolisme?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Blok posisi rentan", "alasan": "Fluor atau metil.", "nada": "warn"}, "c": {"tanya": "Sukar diserap?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Ester atau kurangi polar", "alasan": "Prodrug.", "nada": "info"}, "e": {"hasil": "Periksa selektivitas dan toksisitas", "alasan": "Target lain.", "nada": "good"}}}
```

Sifat gugus saling memengaruhi. Gugus penarik elektron pada cincin dapat menurunkan pKa fenol atau asam di dekatnya sehingga lebih banyak terionisasi, sedangkan gugus pendorong elektron berlaku sebaliknya. Perubahan itu dapat mengubah kekuatan ikatan ion, penyerapan, dan kecepatan metabolisme sekaligus.

Ukuran dan arah juga berarti. Metil kecil dapat mengisi rongga lipofil dengan pas dan menambah afinitas, tetapi gugus yang lebih besar di tempat yang sama dapat menabrak dinding kantong dan menghilangkan aktivitas. Temuan semacam ini memberi petunjuk tentang ukuran ruang yang tersedia pada target.

Gugus fungsi juga menentukan cara obat terurai di rak. Ester dan beta-laktam mudah terhidrolisis, sedangkan fenol dan katekol mudah teroksidasi. Pengetahuan ini memengaruhi pemilihan sediaan, kemasan, dan cara penyimpanan.

## Isosterisme dan bioisosterisme

**Isoster** pada awalnya berarti atom atau gugus dengan jumlah dan susunan elektron luar yang mirip, misalnya pertukaran CH2, NH, dan O, atau pertukaran H dengan F yang berukuran hampir sama. **Bioisoster** lebih luas: pengganti yang memberi efek biologis serupa walaupun struktur kimianya berbeda.

```visual
{"id": "isoster", "jenis": "banding", "judul": "Isoster klasik dan non-klasik", "baris": ["Contoh"], "panel": [{"judul": "Klasik", "nilai": ["CH2, NH, O; F dan H"], "nada": "info"}, {"judul": "Cincin", "nilai": ["benzena dan tiofena"], "nada": "good"}, {"judul": "Non-klasik", "nilai": ["karboksilat diganti tetrazol"], "nada": "warn"}]}
```

Contoh yang sering disebut adalah tetrazol sebagai pengganti karboksilat. Keduanya asam dan bermuatan negatif pada pH tubuh, tetapi tetrazol lebih lipofil sehingga sifat penyerapannya dapat berbeda. Penggantian cincin benzena dengan tiofena juga sering dipakai.

```visual
{"id": "bio", "jenis": "alur", "judul": "Bioisosterisme", "langkah": [{"t": "Senyawa penuntun", "d": "", "nada": "info"}, {"t": "Pilih gugus bermasalah", "d": "", "nada": "warn"}, {"t": "Ganti bioisoster", "d": "sifat mirip", "nada": "good"}, {"t": "Uji ulang semua sifat", "d": "", "nada": "bad"}]}
```

Bioisosterisme bukan jaminan. Penggantian yang tampak mirip bisa mengubah sudut ikatan, pKa, metabolisme, atau toksisitas, sehingga setiap turunan diuji ulang. Tujuannya bisa memperbaiki potensi, menurunkan racun, memperpanjang kerja, atau menghindari paten pihak lain.

```visual
{"id": "kalk_le", "jenis": "kalkulator", "judul": "Efisiensi ligan", "input": [{"k": "p", "l": "pIC50", "v": 8, "u": ""}, {"k": "n", "l": "Atom berat", "v": 28, "u": ""}], "langkah": [], "hasil": {"l": "LE", "f": "1.4*p/n", "u": "", "catatan": "Makin tinggi makin efisien."}, "contoh": [{"nama": "lain", "nilai": {"p": 6, "n": 20}}]}
```

```visual
{"id": "kalk_lle", "jenis": "kalkulator", "judul": "Efisiensi lipofilisitas", "input": [{"k": "p", "l": "pIC50", "v": 8, "u": ""}, {"k": "l", "l": "logP", "v": 3, "u": ""}], "langkah": [], "hasil": {"l": "LipE", "f": "p-l", "u": "", "catatan": "Potensi dikurangi lemak."}, "contoh": [{"nama": "lain", "nilai": {"p": 7, "l": 5}}]}
```

Dua ukuran membantu memilih penggantian. **Efisiensi ligan** membagi potensi dengan jumlah atom berat, sehingga molekul kecil yang kuat dihargai. **Efisiensi lipofilisitas** mengurangkan logP dari potensi, sehingga kekuatan yang dibeli dengan lemak berlebihan terlihat.

Selain tetrazol, ada pasangan lain yang sering dipakai, misalnya amida dengan cincin triazol atau oksadiazol yang lebih tahan hidrolisis, dan gugus trifluorometil sebagai pengganti metil yang lebih tahan oksidasi. Setiap pasangan punya kelebihan dan biaya, sehingga pilihan mengikuti masalah yang sedang diselesaikan.

Dalam pengembangan, penggantian bioisoster sering dipilih ketika senyawa penuntun sudah kuat tetapi terhambat oleh satu kelemahan seperti waktu paruh pendek atau penyerapan buruk. Mengubah bagian itu saja menjaga farmakofor tetap utuh.

Contoh efisiensi lipofilisitas: senyawa dengan pIC50 8 dan logP 3 memiliki nilai 5, sedangkan senyawa dengan pIC50 8 tetapi logP 6 hanya bernilai 2. Keduanya sama kuat, tetapi senyawa pertama lebih menjanjikan karena potensinya tidak dibeli dengan lemak.

Sebelum mengganti gugus, tentukan dulu peran gugus itu: berikatan, menopang bentuk, atau mengatur sifat fisik. Pengganti yang dipilih harus menjaga peran tersebut. Bila perannya berikatan, pengganti harus dapat memberi interaksi yang sama. Bila perannya mengatur sifat fisik, kebebasan memilih lebih besar.

Contoh penggantian yang gagal pun berharga, karena menunjukkan sifat mana yang ternyata tidak boleh diubah dan mempersempit pilihan pada putaran berikutnya.

## Modifikasi homolog dan cincin

**Deret homolog** adalah senyawa yang berbeda satu atau beberapa gugus CH2. Saat rantai diperpanjang, lipofilisitas naik dan sering aktivitas meningkat sampai titik tertentu, lalu turun karena kelarutan buruk atau rantai tidak lagi muat di kantong.

```visual
{"id": "homolog", "jenis": "banding", "judul": "Rantai homolog", "baris": ["Akibat"], "panel": [{"judul": "Terlalu pendek", "nilai": ["kontak lipofil kurang"], "nada": "warn"}, {"judul": "Sedang", "nilai": ["aktivitas sering puncak"], "nada": "good"}, {"judul": "Terlalu panjang", "nilai": ["turun karena larut atau ukuran"], "nada": "bad"}]}
```

Cabang pada rantai juga berpengaruh. Cabang di dekat gugus yang rentan dapat melindunginya dari metabolisme, sedangkan cabang di dekat pusat ikatan dapat memperkuat atau mengganggu kecocokan, serta menciptakan pusat kiral baru.

```visual
{"id": "cincin", "jenis": "pasangan", "judul": "Modifikasi cincin", "pasangan": [{"a": "Pembukaan cincin", "b": "molekul lebih lentur"}, {"a": "Penutupan cincin", "b": "kaku, pra-atur"}, {"a": "Perluasan cincin", "b": "ubah sudut"}, {"a": "Penyederhanaan", "b": "mudah disintesis"}, {"a": "Fusi cincin", "b": "permukaan lipofil"}]}
```

Menutup rantai menjadi cincin membatasi gerak molekul. Bila bentuk yang dikunci sama dengan bentuk saat berikatan, afinitas naik karena sedikit kebebasan yang hilang saat menempel. Sebaliknya, bila terkunci pada bentuk yang salah, aktivitas hilang. Membuka cincin menghasilkan kelenturan lebih besar dan sintesis yang kadang lebih mudah.

Penyederhanaan struktur produk alam adalah contoh berguna. Molekul besar dengan banyak cincin dan pusat kiral dapat dipangkas sambil mempertahankan ciri farmakofor, sehingga lebih mudah disintesis dan sifatnya lebih baik.

Penghubung antar dua bagian molekul juga dapat diubah panjang atau kekakuannya. Bila dua ciri farmakofor harus berada pada jarak tertentu, penghubung yang tepat panjang memberi aktivitas tinggi, sedangkan yang terlalu pendek atau panjang menurunkannya.

Sebagian obat dirancang dengan dua unit aktif dalam satu molekul. Pendekatan ini dapat memperkuat ikatan atau memberi dua kerja sekaligus, tetapi ukurannya menjadi besar sehingga penyerapan perlu diperhatikan.

Kaku atau lentur bukan soal baik dan buruk. Molekul lentur dapat menyesuaikan diri dengan beberapa target sehingga kurang selektif, sedangkan yang kaku lebih memilih satu bentuk. Penutupan cincin kadang dipakai untuk menaikkan selektivitas, dengan risiko kehilangan aktivitas bila bentuknya salah.

Perubahan ukuran cincin mengubah sudut antar gugus. Cincin lima dan enam sering memberi bentuk berbeda walaupun gugusnya sama, sehingga keduanya layak dicoba bila kecocokan ruang menjadi masalah.

## Selektivitas

**Selektivitas** berarti obat lebih kuat pada target yang dituju daripada target lain. Ia bukan sifat mutlak: pada dosis tinggi, obat yang selektif dapat juga mengenai target lain.

```visual
{"id": "kalk_ki", "jenis": "kalkulator", "judul": "Rasio selektivitas", "input": [{"k": "a", "l": "Ki target lain", "v": 1000, "u": "nM"}, {"k": "b", "l": "Ki target tuju", "v": 10, "u": "nM"}], "langkah": [], "hasil": {"l": "Selektivitas", "f": "a/b", "u": "x", "catatan": "Besar: lebih selektif."}, "contoh": [{"nama": "lain", "nilai": {"a": 200, "b": 50}}]}
```

```visual
{"id": "selektif", "jenis": "banding", "judul": "Contoh selektivitas", "baris": ["Sasaran"], "panel": [{"judul": "Beta-1 selektif", "nilai": ["jantung, lebih sedikit bronkus"], "nada": "good"}, {"judul": "COX-2 selektif", "nilai": ["lambung lebih aman, awas jantung"], "nada": "warn"}, {"judul": "ARB", "nilai": ["reseptor AT1"], "nada": "info"}]}
```

Sumber selektivitas adalah perbedaan kecil antar protein: satu asam amino yang lebih kecil di kantong, rongga tambahan, atau bentuk konformasi yang berbeda. Perancang memanfaatkan gugus yang mengisi rongga tersebut. Penghambat COX-2 memanfaatkan rongga samping yang lebih lapang pada enzim itu.

Selektivitas membantu mengurangi efek samping, tetapi tidak menghapusnya. Target yang sama ada di banyak organ, dan menekan satu jalur dapat mengganggu keseimbangan jalur lain. Penghambat COX-2 lebih ramah lambung dibanding banyak OAINS klasik, tetapi memerlukan kehati-hatian pada risiko kardiovaskular.

```visual
{"id": "tangga", "jenis": "tahap", "judul": "Dari temuan ke obat", "tahap": [{"label": "1", "judul": "Hit", "nada": "info", "butir": ["aktif lemah"]}, {"label": "2", "judul": "Penuntun", "nada": "warn", "butir": ["dioptimasi"]}, {"label": "3", "judul": "Kandidat", "nada": "good", "butir": ["aman dan poten"]}, {"label": "4", "judul": "Obat", "nada": "bad", "butir": ["uji klinis"]}]}
```

Dari senyawa hit yang aktif lemah, kimiawan membangun senyawa penuntun lalu mengoptimalkannya menjadi kandidat. Setiap tahap menimbang potensi, selektivitas, sifat fisikokimia, metabolisme, dan keamanan sekaligus.

> [!klinis] Selektif bukan berarti bebas
> Penyekat beta selektif beta-1 tetap dapat memperburuk asma pada dosis tinggi atau pasien peka.

> [!warning] Jangan menyimpulkan dari struktur saja
> Kemiripan struktur tidak menjamin keamanan atau alergi silang yang sama; lihat data klinis.

Selektivitas diukur dengan membandingkan afinitas pada dua target. Angka dari uji sel atau protein menunjukkan kecenderungan, sedangkan selektivitas yang berarti bagi pasien bergantung pada kadar yang dicapai di tubuh. Obat dengan rasio seratus kali tetap dapat mengenai target lain bila kadarnya sangat tinggi atau eliminasinya terganggu.

Ada pula kasus yang sengaja dibuat tidak selektif, misalnya obat yang menghambat beberapa kinase untuk penyakit yang digerakkan banyak jalur. Di situ tujuannya keseimbangan antara manfaat dan racun, bukan satu sasaran semata.

Di samping target utama, perancang memeriksa target antisasaran, yaitu protein yang bila terkena menimbulkan bahaya, misalnya kanal kalium jantung tertentu atau enzim metabolisme utama. Menghindari antisasaran sejak awal lebih murah daripada menghentikan kandidat di tahap akhir.

Bagi pasien, selektivitas adalah satu dari beberapa pertimbangan. Fungsi ginjal dan hati, obat lain, serta penyakit penyerta menentukan apakah keuntungan selektivitas benar-benar terasa.

Selektivitas juga dapat dibangun dari tempat kerja, misalnya obat hirup yang terutama bekerja di paru atau obat yang sukar masuk otak. Cara ini tidak mengubah afinitas pada protein, tetapi mengubah di mana obat berada.

## Penerapan: kembali ke propranolol

Propranolol adalah penyekat beta nonselektif. Ia menghambat beta-1 di jantung dan juga beta-2 di bronkus, sehingga bronkus lebih mudah menyempit. Turunan yang membawa gugus tertentu pada cincin, seperti bisoprolol, lebih memilih beta-1. Pada pasien asma, penyekat beta nonselektif umumnya dihindari; bila diperlukan, dipilih yang selektif dengan pemantauan.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: beta blocker pada asma", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Pasien asma diberi propranolol lalu mengi. Penjelasan struktur-aktivitas yang paling tepat?", "opsi": [{"t": "Nonselektif, juga menghambat beta-2 bronkus", "ke": "b"}, {"t": "Propranolol antibiotik", "ke": "x1"}, {"t": "Asma tak terkait reseptor", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Bukan antibiotik.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Beta-2 melebarkan bronkus.", "nada": "bad"}, "b": {"tanya": "Bila penyekat beta memang perlu, pilihan?", "opsi": [{"t": "Yang lebih selektif beta-1 dengan pemantauan dokter", "ke": "c"}, {"t": "Naikkan dosis propranolol", "ke": "x3"}]}, "x3": {"hasil": "Keliru", "alasan": "Memperburuk.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Selektivitas tergantung dosis.", "nada": "good"}}}
```

Kasus ini mengingatkan bahwa nama golongan tidak cukup. Dua obat dalam satu golongan dapat berbeda selektivitas, lama kerja, kelarutan lemak, dan jalur eliminasi, sehingga pilihan disesuaikan dengan pasien.

## Sudut Dokter

Dokter memakai pemahaman struktur-aktivitas untuk menduga efek samping, memilih obat segolongan yang paling sesuai dengan penyakit penyerta, dan waspada terhadap klaim selektivitas yang berlebihan.

Catatan tentang alergi dan efek samping sebelumnya juga diperiksa, karena riwayat itu sering memberi petunjuk yang lebih berguna daripada kemiripan struktur di atas kertas.

Dengan begitu keputusan lahir dari data pasien dan data obat sekaligus.

## Sudut Apoteker

Apoteker menjelaskan perbedaan obat segolongan, memeriksa kontraindikasi seperti asma, serta menyarankan alternatif bila struktur tertentu bermasalah bagi pasien.

## Pola kasus high-yield {highyield}

- Farmakofor: susunan ciri.
- Ubah satu hal sekali.
- Halogen: lipofil, tahan oksidasi.
- Tetrazol bioisoster karboksilat.
- Homolog: aktivitas puncak lalu turun.
- Selektif tak mutlak.

## Flashcard {kartu}

- [farmakofor] Apa susunan ciri pengikat target? :: Farmakofor (pola ruang)
- [farmakofor] Apa contoh ciri donor hidrogen? :: Gugus OH dan NH
- [farmakofor] Apa contoh ciri akseptor hidrogen? :: Karbonil dan nitrogen
- [farmakofor] Apa dasar membangun model farmakofor? :: Data aktif dan tidak
- [farmakofor] Apa status model farmakofor sebenarnya? :: Hipotesis yang diuji
- [farmakofor] Apa yang ditiru obat sulfonamida? :: Asam para-aminobenzoat (PABA)
- [farmakofor] Apa jalur diganggu sulfonamida bakteri? :: Sintesis folat bakteri
- [farmakofor] Apa peran bagian luar farmakofor? :: Mengatur farmakokinetika obat
- [gugus fungsi dan efeknya] Apa efek utama gugus hidroksil? :: Menambah larut air
- [gugus fungsi dan efeknya] Apa efek halogen pada cincin? :: Naikkan sifat lipofil
- [gugus fungsi dan efeknya] Apa muatan karboksilat pH tubuh? :: Negatif (terion karboksilat)
- [gugus fungsi dan efeknya] Apa muatan amina pH tubuh? :: Positif (terprotonasi amina)
- [gugus fungsi dan efeknya] Apa tempat konjugasi glukuronat umum? :: Gugus hidroksil bebas
- [gugus fungsi dan efeknya] Apa cara tutup posisi oksidasi? :: Pasang fluor atau halogen
- [gugus fungsi dan efeknya] Apa nama gugus pemicu reaktif? :: Peringatan struktural (alert)
- [gugus fungsi dan efeknya] Apa cara lindungi ikatan rentan? :: Gugus besar berdekatan
- [isosterisme dan bioisosterisme] Apa bioisoster lazim karboksilat pada obat? :: Tetrazol (cincin asam)
- [isosterisme dan bioisosterisme] Apa isoster klasik atom hidrogen? :: Atom fluor kecil
- [isosterisme dan bioisosterisme] Apa isoster cincin benzena umum? :: Cincin tiofena aromatik
- [isosterisme dan bioisosterisme] Apa arti bioisoster secara luas? :: Pengganti efek serupa
- [isosterisme dan bioisosterisme] Apa rumus efisiensi ligan singkat? :: Potensi bagi atom berat
- [isosterisme dan bioisosterisme] Apa rumus efisiensi lipofilisitas sederhana? :: pIC50 dikurangi logP
- [isosterisme dan bioisosterisme] Apa wajib setelah ganti bioisoster? :: Uji ulang semua sifat
- [isosterisme dan bioisosterisme] Apa isoster CH2 paling umum? :: Oksigen atau NH
- [modifikasi homolog dan cincin] Apa beda anggota deret homolog? :: Jumlah gugus CH2
- [modifikasi homolog dan cincin] Apa pola aktivitas rantai panjang? :: Naik lalu turun
- [modifikasi homolog dan cincin] Apa efek menutup rantai cincin? :: Molekul menjadi kaku
- [modifikasi homolog dan cincin] Apa efek membuka cincin molekul? :: Molekul lebih lentur
- [modifikasi homolog dan cincin] Apa untung kaku bentuk tepat? :: Afinitas dapat meningkat
- [modifikasi homolog dan cincin] Apa efek cabang dekat rentan? :: Melindungi dari metabolisme
- [modifikasi homolog dan cincin] Apa tujuan sederhanakan produk alam? :: Sintesis lebih mudah
- [modifikasi homolog dan cincin] Apa risiko cabang pada rantai? :: Muncul pusat kiral
- [selektivitas] Apa arti selektivitas sebuah obat? :: Lebih kuat sasaran
- [selektivitas] Apa sifat selektivitas dosis tinggi? :: Dapat berkurang hilang
- [selektivitas] Apa sasaran utama penyekat beta-1? :: Jantung (beta satu)
- [selektivitas] Apa sasaran beta-2 di paru? :: Melebarkan saluran napas
- [selektivitas] Apa risiko penghambat COX-2 selektif? :: Kejadian kardiovaskular meningkat
- [selektivitas] Apa rumus rasio selektivitas sederhana? :: Ki lain bagi tuju
- [selektivitas] Apa sumber selektivitas antar protein? :: Perbedaan kecil kantong
- [selektivitas] Apa golongan obat reseptor AT1? :: ARB (penyekat angiotensin)
