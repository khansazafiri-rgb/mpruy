<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Mengurutkan fase siklus sel dan menyebut kejadian di tiap fase.
- Membedakan mitosis dan meiosis serta akibat bila kromosom gagal berpisah.
- Menjelaskan cara siklin, CDK, Rb, dan p53 mengendalikan pembelahan.
- Membedakan apoptosis dari nekrosis.
- Menghubungkan kendali siklus sel dengan mukosa mulut, kemoterapi, dan lesi mulut yang tidak sembuh.

## Kasus pembuka

Seorang laki-laki berusia 56 tahun, perokok sejak muda, datang karena luka di tepi lidah yang sudah enam minggu tidak sembuh. Tepinya keras dan menonjol, tidak begitu nyeri, dan tidak ada gigi tajam di dekatnya. Ia meminta obat sariawan saja. Mengapa luka biasa menutup dalam hitungan hari, sedangkan yang ini terus bertahan dan membesar?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Isi bab", "akar": {"t": "Nasib sel", "d": "membelah, diam, atau mati", "anak": [{"t": "Membelah", "d": "memperbanyak", "anak": [{"t": "Siklus sel"}, {"t": "Mitosis"}, {"t": "Meiosis"}]}, {"t": "Diawasi", "d": "rem dan gas", "anak": [{"t": "CDK"}, {"t": "p53 dan Rb"}]}, {"t": "Mati", "d": "dibuang", "anak": [{"t": "Apoptosis"}, {"t": "Nekrosis"}]}]}}
```

Setiap sel punya tiga pilihan besar: membelah, menjalankan tugas tanpa membelah, atau mati. Jaringan sehat menjaga ketiganya seimbang. Bila pembelahan terlalu sedikit, luka sulit menutup. Bila terlalu banyak atau kematian terhambat, sel menumpuk dan bisa menjadi tumor. Bab ini membahas mesin pembelahannya lebih dulu, lalu pengawasnya, lalu kematian sel.

## Fase siklus sel

**Siklus sel** adalah perjalanan sebuah sel dari lahir sampai menghasilkan dua sel anak. Sebagian besar waktunya dihabiskan pada **interfase**, masa di antara dua pembelahan, yang terdiri atas G1, S, dan G2. Setelah itu barulah fase M, yaitu pembelahan itu sendiri.

```visual
{"id": "siklus", "jenis": "skema", "judul": "Urutan siklus sel", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Sel membesar dan membuat protein.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">G1: tumbuh dan bersiap</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Tiap kromosom menjadi dua kromatid saudara.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">S: DNA digandakan</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Keutuhan DNA baru dinilai sebelum membelah.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">G2: periksa dan bersiap</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Kromatid dipisahkan, lalu sitoplasma dibagi.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">M: mitosis</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Istirahat; sebagian bisa kembali bila ada faktor pertumbuhan.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">G0: keluar dari siklus</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Interfase", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Sel membesar dan membuat protein.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">G1: tumbuh dan bersiap</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Tiap kromosom menjadi dua kromatid saudara.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">S: DNA digandakan</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Keutuhan DNA baru dinilai sebelum membelah.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">G2: periksa dan bersiap</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Kromatid dipisahkan, lalu sitoplasma dibagi.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">M: mitosis</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Istirahat; sebagian bisa kembali bila ada faktor pertumbuhan.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">G0: keluar dari siklus</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">G1: tumbuh dan bersiap</text></svg>", "tab": "Interfase", "nada": "info", "butir": ["G1, S, dan G2 bersama-sama disebut interfase."]}, {"judul": "Penggandaan", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Sel membesar dan membuat protein.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">G1: tumbuh dan bersiap</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Tiap kromosom menjadi dua kromatid saudara.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">S: DNA digandakan</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Keutuhan DNA baru dinilai sebelum membelah.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">G2: periksa dan bersiap</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Kromatid dipisahkan, lalu sitoplasma dibagi.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">M: mitosis</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Istirahat; sebagian bisa kembali bila ada faktor pertumbuhan.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">G0: keluar dari siklus</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">S: DNA digandakan</text></svg>", "tab": "Penggandaan", "nada": "warn", "butir": ["DNA hanya digandakan sekali per siklus."]}]}
```

Pada G1 sel tumbuh, membuat banyak mRNA dan protein, serta menyiapkan bahan untuk menggandakan DNA. Pada fase S, DNA disalin secara semikonservatif: tiap molekul baru membawa satu untai lama dan satu untai baru. Hasilnya, tiap kromosom terdiri atas dua **kromatid saudara** yang identik dan masih melekat. Jumlah DNA menjadi dua kali lipat, tetapi hitungan kromosomnya belum berubah karena kromosom dihitung dari sentromernya. Pada G2 sel melanjutkan persiapan dan memeriksa apakah salinan DNA utuh.

```visual
{"id": "fase", "jenis": "tahap", "judul": "Yang terjadi di tiap fase", "tahap": [{"label": "G1", "judul": "Tumbuh", "nada": "info", "butir": ["protein dan organel bertambah"]}, {"label": "S", "judul": "Sintesis DNA", "nada": "warn", "butir": ["replikasi semikonservatif"]}, {"label": "G2", "judul": "Persiapan", "nada": "info", "butir": ["DNA diperiksa"]}, {"label": "M", "judul": "Pembelahan", "nada": "good", "butir": ["inti lalu sitoplasma"]}]}
```

Sel juga bisa keluar dari siklus dan masuk **G0**. Di G0 sel tetap hidup dan bekerja, hanya tidak bersiap membelah. Sebagian bisa dipanggil kembali bila ada faktor pertumbuhan, sebagian menetap di sana seumur hidup. Berdasarkan kemampuan ini, jaringan sering dikelompokkan menjadi tiga.

```visual
{"id": "kemampuan", "jenis": "zona", "judul": "Kemampuan jaringan membelah", "zona": [{"t": "Labil", "sub": "terus membelah", "nada": "good", "butir": ["epitel mukosa mulut", "sumsum tulang"]}, {"t": "Stabil", "sub": "membelah bila perlu", "nada": "warn", "butir": ["hati", "fibroblas"]}, {"t": "Permanen", "sub": "praktis tidak", "nada": "bad", "butir": ["neuron", "otot jantung", "ameloblas hilang setelah erupsi"]}]}
```

Contoh pasien: luka bekas gigitan di pipi biasanya menutup dalam beberapa hari karena epitel mulut termasuk jaringan yang terus membelah. Sebaliknya, email yang patah tidak pernah tumbuh lagi karena ameloblas sudah tidak ada setelah gigi erupsi.

Mengapa urutannya harus G1, lalu S, lalu G2, baru M? Karena tiap langkah menyiapkan syarat langkah berikutnya. Menggandakan DNA sebelum bahannya siap akan berhenti di tengah jalan. Membelah sebelum DNA selesai disalin membuat satu sel anak kekurangan gen. Membelah dengan DNA yang rusak mewariskan kerusakan itu ke semua keturunannya. Lama G1 sangat berbeda antarsel, dan di situlah perbedaan utama antara sel yang cepat berganti dan sel yang jarang membelah. Fase S, G2, dan M relatif lebih seragam.

## Mitosis

**Mitosis** membagi satu inti menjadi dua inti dengan isi genetik yang sama. Ia diikuti **sitokinesis**, yaitu pembagian sitoplasma. Tahapnya dikenali dari apa yang dilakukan kromosom.

```visual
{"id": "mitosis", "jenis": "skema", "judul": "Tahap mitosis", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 226\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Kromatin memadat, selubung inti terurai.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">profase</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Kromosom berjajar di bidang tengah.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">metafase</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Kromatid saudara ditarik ke kutub berlawanan.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">anafase</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Inti baru terbentuk, lalu sel terbelah.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">telofase dan sitokinesis</text></g><text x=\"180\" y=\"214.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Berjajar", "svg": "<svg viewBox=\"0 0 360 226\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Kromatin memadat, selubung inti terurai.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">profase</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Kromosom berjajar di bidang tengah.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">metafase</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Kromatid saudara ditarik ke kutub berlawanan.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">anafase</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Inti baru terbentuk, lalu sel terbelah.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">telofase dan sitokinesis</text></g><text x=\"180\" y=\"214.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">metafase</text></svg>", "tab": "Berjajar", "nada": "good", "butir": ["Tahap terbaik untuk melihat kromosom."]}, {"judul": "Berpisah", "svg": "<svg viewBox=\"0 0 360 226\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Kromatin memadat, selubung inti terurai.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">profase</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Kromosom berjajar di bidang tengah.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">metafase</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Kromatid saudara ditarik ke kutub berlawanan.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">anafase</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Inti baru terbentuk, lalu sel terbelah.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">telofase dan sitokinesis</text></g><text x=\"180\" y=\"214.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">anafase</text></svg>", "tab": "Berpisah", "nada": "warn", "butir": ["Semua pasangan kromatid berpisah serentak."]}]}
```

Pada profase, kromatin memadat sehingga kromosom terlihat, sentriol bergerak ke kutub berlawanan, dan lamina inti terurai sehingga selubung inti bubar. Pada metafase, kromosom berjajar di bidang tengah, dan serat gelendong melekat pada **kinetokor** di daerah sentromer. Pada anafase, kromatid saudara dipisahkan serentak dan ditarik ke kutub. Pada telofase, kromosom mengendur, selubung inti terbentuk kembali, lalu membran sel mencekik di tengah sampai menjadi dua sel.

```visual
{"id": "ciri_mitosis", "jenis": "banding", "judul": "Mengenali tahap mitosis", "baris": ["Tanda utama", "Struktur"], "panel": [{"judul": "Profase", "nilai": ["kromosom memadat", "lamina terurai"], "nada": "info"}, {"judul": "Metafase", "nilai": ["berbaris di tengah", "kinetokor terikat"], "nada": "good"}, {"judul": "Anafase", "nilai": ["dua kelompok bergerak", "gelendong menarik"], "nada": "warn"}, {"judul": "Telofase", "nilai": ["dua inti", "membran inti kembali"], "nada": "info"}]}
```

Gelendong tersusun dari mikrotubulus yang harus bisa dirakit dan dibongkar. Obat kemoterapi paklitaksel mengganggu perombakan itu sehingga sel tertahan di tengah mitosis. Obat seperti ini tidak bisa membedakan sel kanker dari sel normal yang juga cepat membelah.

```visual
{"id": "obat", "jenis": "alur", "judul": "Obat yang menghentikan mitosis", "langkah": [{"t": "Paklitaksel masuk sel", "d": "mengikat mikrotubulus", "nada": "info"}, {"t": "Gelendong tidak bisa dirombak", "d": "kromatid tertahan", "nada": "warn"}, {"t": "Pembelahan gagal", "d": "sel cepat membelah paling terdampak", "nada": "bad"}, {"t": "Mukosa mulut meradang", "d": "mukositis", "nada": "bad"}]}
```

> [!warning] Kromatid dan kromosom
> Sebelum anafase, dua kromatid saudara yang masih menempel dihitung sebagai satu kromosom. Setelah terpisah, masing-masing dihitung sebagai kromosom sendiri.

Contoh pasien: pada preparat biopsi epitel mulut yang sehat, gambaran mitosis terlihat di dekat membran basal dan berbentuk teratur, dua kelompok kromosom yang sejajar. Bila mitosis muncul tinggi di dekat permukaan, atau berbentuk tiga kutub dan tidak simetris, patolog mencatatnya sebagai tanda pembelahan yang tidak terkendali. Jadi mengenali tahap normal bukan sekadar hafalan, melainkan dasar untuk mengenali yang menyimpang.

Sitokinesis tidak selalu mengikuti pembelahan inti. Bila inti membelah tetapi sitoplasma tidak, terbentuk sel berinti lebih dari satu. Sel raksasa berinti banyak yang dijumpai pada jaringan, termasuk osteoklas, umumnya terbentuk dengan cara lain, yaitu peleburan beberapa sel. Membedakan keduanya membantu memahami mengapa jumlah inti banyak tidak otomatis berarti pembelahan yang giat.

Untuk ujian, hafalkan tahapnya lewat gerak kromosom, bukan lewat nama: memadat, berbaris, berpisah, lalu mengendur. Empat kata itu sudah cukup untuk menebak tahap dari sebuah gambar atau deskripsi yang dilihat di mikroskop.

## Meiosis dan kelainan kromosom

**Meiosis** hanya terjadi pada pembentukan gamet. Tujuannya mengubah sel diploid menjadi sel haploid dengan 23 kromosom, sehingga saat sperma dan sel telur bersatu jumlahnya kembali 46. Caranya: DNA digandakan sekali, lalu sel membelah dua kali berturut-turut.

```visual
{"id": "meiosis", "jenis": "alur", "judul": "Dari satu sel menjadi empat gamet", "langkah": [{"t": "Replikasi DNA", "d": "sekali saja", "nada": "info"}, {"t": "Meiosis I", "d": "kromosom homolog berpisah", "nada": "warn"}, {"t": "Meiosis II", "d": "kromatid saudara berpisah", "nada": "warn"}, {"t": "Sel haploid", "d": "23 kromosom", "nada": "good"}]}
```

Meiosis I memisahkan pasangan **kromosom homolog**, satu dari ayah dan satu dari ibu. Pada profase I, pasangan itu merapat dan bertukar potongan, disebut **pindah silang**. Meiosis II mirip mitosis: kromatid saudara dipisahkan tanpa replikasi DNA lagi. Pindah silang dan pembagian homolog secara acak membuat tiap gamet berbeda, dan inilah sebabnya saudara kandung tidak identik.

```visual
{"id": "mit_mei", "jenis": "banding", "judul": "Mitosis dan meiosis", "baris": ["Jumlah pembelahan", "Hasil", "Variasi genetik"], "panel": [{"judul": "Mitosis", "nilai": ["satu", "2 sel diploid sama", "tidak ada"], "nada": "info"}, {"judul": "Meiosis", "nilai": ["dua", "sel haploid berbeda", "pindah silang dan pemilahan acak"], "nada": "good"}]}
```

Pada laki-laki pembagian sitoplasmanya merata. Pada perempuan tidak merata: satu sel telur besar dan badan kutub kecil. Pembelahan kedua sel telur baru selesai bila terjadi pembuahan.

```visual
{"id": "gamet", "jenis": "banding", "judul": "Spermatogenesis dan oogenesis", "baris": ["Pembagian sitoplasma", "Waktu"], "panel": [{"judul": "Sperma", "nilai": ["sama rata", "berlangsung sejak pubertas"], "nada": "info"}, {"judul": "Sel telur", "nilai": ["tidak sama, ada badan kutub", "mulai sebelum lahir, tertahan"], "nada": "warn"}]}
```

Bila kromosom gagal berpisah, terjadi **nondisjunction**. Gametnya membawa jumlah kromosom yang salah dan keturunannya bisa **aneuploid**, misalnya trisomi 21. Risikonya meningkat seiring usia ibu. Anak dengan trisomi 21 sering datang ke dokter gigi dengan erupsi terlambat, gigi hilang atau kecil, lidah relatif menonjol, dan risiko penyakit periodontal yang tinggi.

```visual
{"id": "nondisj", "jenis": "alur", "judul": "Bagaimana trisomi terjadi", "langkah": [{"t": "Pasangan gagal berpisah", "d": "nondisjunction", "nada": "warn"}, {"t": "Gamet membawa 24 kromosom", "d": "satu berlebih", "nada": "bad"}, {"t": "Dibuahi gamet normal", "d": "23 kromosom", "nada": "info"}, {"t": "Zigot 47 kromosom", "d": "contoh trisomi 21", "nada": "bad"}]}
```

Tidak semua kelainan genetik berasal dari salah jumlah kromosom. Kromosom bisa juga kehilangan potongan, mendapat potongan ganda, terbalik, atau bertukar potongan dengan kromosom lain. Kesalahan pada satu gen saja bahkan tidak tampak pada pemeriksaan kromosom. Kesalahan pada gamet diteruskan ke seluruh sel anak, sedangkan kesalahan yang timbul pada sel tubuh sesudah lahir hanya mengenai keturunan sel itu. Perbedaan ini penting: sebagian besar kanker mulut berasal dari mutasi yang menumpuk pada sel epitel selama hidup, bukan diwariskan dari orang tua.

## Titik periksa dan CDK

Sel tidak boleh membelah sembarangan. Kemajuannya diatur di beberapa **titik periksa**. Mesin pendorongnya adalah **cyclin-dependent kinase** (CDK), enzim yang hanya aktif bila berpasangan dengan **siklin**. Kadar CDK relatif tetap, sedangkan kadar siklin naik turun mengikuti fase. Dari sinilah nama siklin.

```visual
{"id": "cdk", "jenis": "banding", "judul": "Pasangan siklin dan CDK", "baris": ["CDK", "Gerbang"], "panel": [{"judul": "Siklin D", "nilai": ["CDK4 dan CDK6", "G1: fosforilasi Rb"], "nada": "info"}, {"judul": "Siklin E", "nilai": ["CDK2", "masuk S"], "nada": "warn"}, {"judul": "Siklin A", "nilai": ["CDK2 atau CDK1", "S dan G2"], "nada": "info"}, {"judul": "Siklin B", "nilai": ["CDK1", "masuk mitosis"], "nada": "good"}]}
```

Gerbang paling penting ada di akhir G1, disebut **titik restriksi**. Sebelum titik itu, sel masih bisa berhenti. Sesudahnya, sel berkomitmen menyelesaikan fase S. Penjaga gerbangnya adalah protein retinoblastoma, **Rb**, yang menggenggam faktor transkripsi **E2F**. Ketika kompleks siklin D dengan CDK4 atau CDK6 menambahkan fosfat pada Rb, genggaman lepas, E2F menyalakan gen yang dibutuhkan, dan sel masuk fase S.

```visual
{"id": "gerbang", "jenis": "alur", "judul": "Melewati titik restriksi", "langkah": [{"t": "Faktor pertumbuhan", "d": "mendorong siklin D", "nada": "info"}, {"t": "Siklin D + CDK4/6", "d": "memfosforilasi Rb", "nada": "warn"}, {"t": "Rb melepas E2F", "d": "rem terbuka", "nada": "warn"}, {"t": "E2F menyalakan gen", "d": "sel masuk S", "nada": "good"}]}
```

Rem untuk mesin ini adalah penghambat CDK, antara lain p16, p21, dan p27. Di sisi lain siklus, kompleks siklin B dengan CDK1 mendorong sel masuk mitosis dengan memfosforilasi banyak protein, termasuk yang membuat kromosom memadat dan selubung inti bubar. Di dalam mitosis juga ada pemeriksaan gelendong: anafase ditahan sampai semua kinetokor terikat dengan benar.

Mengapa dibuat berlapis seperti ini? Satu kesalahan mengaktifkan satu protein tidak boleh cukup untuk membuat sel membelah tanpa henti. Siklin harus terbentuk, berpasangan dengan CDK yang tepat, lolos dari penghambat, baru mengubah sasarannya. Setelah tugas selesai, siklin dihancurkan sehingga mesin tidak bisa diputar mundur. Penghancuran inilah yang membuat siklus berjalan satu arah.

## Gen pengendali pertumbuhan

Gen yang mengatur pembelahan bisa dibagi seperti pedal mobil. **Proto-onkogen** adalah pedal gas yang normal. Bila bermutasi menjadi **onkogen**, ia mendorong terus, dan satu alel yang rusak sudah bisa cukup. **Gen penekan tumor** adalah rem. Biasanya kedua alelnya harus hilang fungsi sebelum rem benar-benar blong.

```visual
{"id": "gas_rem", "jenis": "banding", "judul": "Gas dan rem pertumbuhan", "baris": ["Normalnya", "Mutasi yang berbahaya", "Contoh"], "panel": [{"judul": "Proto-onkogen", "nilai": ["mendorong tumbuh", "satu alel aktif berlebihan sudah cukup", "ras, siklin D"], "nada": "bad"}, {"judul": "Penekan tumor", "nilai": ["menahan tumbuh", "umumnya dua alel hilang", "p53, Rb"], "nada": "good"}]}
```

Contoh gas: protein **ras**. Mutasi tertentu membuatnya kehilangan kemampuan mematikan diri sehingga sinyal tumbuh menyala terus. Ekspresi siklin D yang berlebihan juga sering ditemukan pada keganasan. Contoh rem: Rb, yang bila hilang memudahkan timbulnya retinoblastoma dan kemudian osteosarkoma, serta **p53**.

p53 sering disebut penjaga genom. Saat DNA rusak oleh radiasi, sinar ultraviolet, atau zat kimia, p53 meningkat. Ia menyalakan gen p21 yang menghambat CDK, sehingga sel berhenti di G1 dan sempat memperbaiki diri. Bila kerusakan terlalu berat, p53 mendorong sel ke apoptosis. Mutasi p53 dijumpai pada lebih dari separuh tumor manusia. Orang yang mewarisi satu salinan rusak, pada sindrom Li-Fraumeni, mendapat kanker lebih muda.

```visual
{"id": "p53", "jenis": "pohon", "judul": "Algoritma: DNA rusak di G1", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Ada kerusakan DNA?", "opsi": [{"t": "Tidak", "ke": "l"}, {"t": "Ya, p53 naik", "ke": "b"}]}, "b": {"tanya": "p53 menyalakan p21. Bisa diperbaiki?", "opsi": [{"t": "Bisa", "ke": "r"}, {"t": "Tidak", "ke": "m"}]}, "l": {"hasil": "Lanjut ke fase S", "alasan": "Tidak ada alasan menahan sel.", "nada": "good"}, "r": {"hasil": "Berhenti, perbaiki, lalu lanjut", "alasan": "p21 menghambat CDK sehingga Rb tetap menahan E2F.", "nada": "info"}, "m": {"hasil": "Apoptosis", "alasan": "p53 menyalakan gen pro-apoptosis seperti Bax.", "nada": "bad"}}}
```

Beberapa virus merebut rem ini. Protein E6 dari virus papiloma manusia tipe risiko tinggi mengganggu p53, sedangkan E7 mengganggu Rb. Karena itu HPV berkaitan dengan sebagian kanker orofaring.

Satu mutasi jarang cukup untuk menimbulkan kanker. Biasanya diperlukan beberapa perubahan yang terkumpul selama bertahun-tahun: gas menyala, rem blong, kematian sel terhindari, lalu kemampuan menyerbu jaringan. Ini menjelaskan mengapa kanker mulut lebih sering muncul pada usia lanjut dan pada orang dengan paparan lama. Asap rokok, alkohol, dan menyirih menyiram epitel mulut yang sama berulang kali sehingga kerusakan menumpuk di satu lapangan yang luas. Akibatnya, setelah satu lesi diangkat, daerah di sekitarnya masih berisiko dan pasien perlu dipantau jangka panjang.

Contoh pasien: perokok yang juga peminum dengan bercak putih di dasar mulut yang tidak bisa dikerok. Bercak itu belum tentu kanker, tetapi sebagian lesi semacam ini sudah menyimpan sel dengan kendali siklus yang terganggu. Menghentikan paparan, biopsi, dan kontrol berkala adalah tiga langkah yang saling melengkapi.

## Apoptosis dan nekrosis

**Apoptosis** adalah kematian sel yang terprogram dan rapi. Sel mengecil, kromatin memadat, inti terpecah, lalu sel terbagi menjadi badan-badan kecil berbungkus membran yang segera ditelan fagosit. Karena isinya tidak tumpah, hampir tidak timbul radang. **Nekrosis** adalah kematian akibat cedera berat: sel membengkak, membran pecah, isi tumpah, dan radang menyusul.

```visual
{"id": "apo_nek", "jenis": "banding", "judul": "Apoptosis dan nekrosis", "baris": ["Ukuran sel", "Membran", "Radang"], "panel": [{"judul": "Apoptosis", "nilai": ["mengecil", "utuh, membentuk badan kecil", "tidak"], "nada": "good"}, {"judul": "Nekrosis", "nilai": ["membengkak", "pecah", "ya"], "nada": "bad"}]}
```

Pelaksana apoptosis adalah **kaspase**, protease yang biasanya tersimpan dalam bentuk tidak aktif. Ada dua pintu untuk menyalakannya. Pintu luar lewat reseptor kematian, misalnya oleh TNF atau ligan Fas. Pintu dalam lewat mitokondria.

```visual
{"id": "pemicu", "jenis": "hierarki", "judul": "Jalur menuju kaspase", "akar": {"t": "Kaspase", "d": "pelaksana", "anak": [{"t": "Jalur dalam", "d": "mitokondria", "anak": [{"t": "DNA rusak"}, {"t": "Faktor tumbuh hilang"}]}, {"t": "Jalur luar", "d": "reseptor kematian", "anak": [{"t": "TNF"}, {"t": "Ligan Fas"}]}]}}
```

Pada jalur dalam, nasib sel ditentukan perbandingan protein **Bcl-2** yang melindungi dan **Bax** yang mendorong kematian. Bila Bax menang, sitokrom c keluar dari mitokondria, bergabung dengan Apaf-1, lalu mengaktifkan rangkaian kaspase. DNA terpotong menjadi fragmen teratur.

```visual
{"id": "intrinsik", "jenis": "alur", "judul": "Jalur mitokondria", "langkah": [{"t": "Sinyal rusak", "d": "DNA atau kehilangan faktor", "nada": "info"}, {"t": "Bax mengalahkan Bcl-2", "d": "membran bocor", "nada": "warn"}, {"t": "Sitokrom c keluar", "d": "bertemu Apaf-1", "nada": "warn"}, {"t": "Kaspase aktif", "d": "protein dan DNA dipotong", "nada": "bad"}, {"t": "Badan apoptotik", "d": "ditelan fagosit", "nada": "good"}]}
```

Apoptosis bukan hanya untuk membuang sel rusak. Saat perkembangan, ia membantu membentuk struktur, misalnya menghilangkan sebagian sel epitel pada tempat bertemunya bilah palatum dan sisa organ email setelah tugasnya selesai. Bila apoptosis terhambat, sel rusak bertahan dan menumpuk mutasi.

Kedua jenis kematian bisa dijumpai di mulut. Pada ulkus akibat bahan kimia yang menempel lama, misalnya tablet obat yang dikulum, sel permukaan mengalami nekrosis dan menimbulkan lapisan putih yang perih disertai radang di sekitarnya. Sebaliknya, pergantian sel epitel dan neutrofil yang selesai bertugas berlangsung lewat jalur yang tenang. Saat membaca preparat, sel apoptotik tampak sendirian dan mengerut, sedangkan nekrosis mengenai sekelompok sel yang berdekatan dengan sebukan sel radang.

## Pembaruan jaringan mulut

Epitel mulut membelah di lapisan basal. Sel anak terdorong ke permukaan, menjadi matang, lalu terlepas. Mukosa yang tidak berkeratin seperti dasar mulut dan sisi bawah lidah umumnya lebih cepat berganti daripada mukosa berkeratin seperti palatum keras. Keseimbangan antara sel baru dan sel yang lepas menjaga tebal epitel.

```visual
{"id": "pembaruan", "jenis": "alur", "judul": "Perjalanan satu sel epitel", "langkah": [{"t": "Lapisan basal", "d": "membelah", "nada": "info"}, {"t": "Terdorong naik", "d": "berhenti membelah", "nada": "info"}, {"t": "Matang", "d": "membuat keratin atau tetap lunak", "nada": "warn"}, {"t": "Lepas", "d": "digantikan sel dari bawah", "nada": "good"}]}
```

Kemoterapi dan radioterapi menyasar sel yang membelah. Akibatnya lapisan basal mulut ikut terkena dan muncul **mukositis** yang nyeri. Sumsum tulang juga terdampak sehingga jumlah sel darah turun. Karena itu pencabutan dan perawatan fokus infeksi sebaiknya diselesaikan sebelum terapi dimulai, berkoordinasi dengan dokter yang merawat.

Pada pulpa dan periodonsium, penyembuhan bergantung pada sel punca dan sel progenitor yang masih mampu membelah. Usia, diabetes yang tidak terkendali, dan merokok menurunkan kemampuan itu.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus: ulkus yang tidak sembuh", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Ulkus di tepi lidah lebih dari 2 minggu, keras, tanpa penyebab gesekan. Langkah?", "opsi": [{"t": "Curigai dan biopsi atau rujuk", "ke": "b"}, {"t": "Beri obat kumur, tunggu 3 bulan", "ke": "x"}]}, "x": {"hasil": "Terlalu lama ditunda", "alasan": "Lesi yang bertahan lebih dari 2 minggu tanpa sebab jelas perlu dipastikan jaringannya.", "nada": "bad"}, "b": {"tanya": "Histologi: banyak mitosis, sebagian bentuknya abnormal, p53 menumpuk. Artinya?", "opsi": [{"t": "Kendali siklus sel rusak", "ke": "c"}, {"t": "Pembaruan epitel normal", "ke": "y"}]}, "y": {"hasil": "Tidak sesuai", "alasan": "Mitosis normal terbatas di lapisan bawah dan bentuknya teratur.", "nada": "bad"}, "c": {"hasil": "Arah keganasan, tangani tim", "alasan": "Temuan dinilai patolog bersama invasi ke jaringan di bawahnya.", "nada": "good"}}}
```

> [!klinis] Kembali ke luka di lidah
> Luka yang tidak sembuh dalam dua minggu setelah penyebab lokal disingkirkan harus dicurigai. Pada keganasan, rem siklus sel rusak dan apoptosis terhambat, sehingga sel terus membelah dan menyerbu jaringan di bawahnya. Obat sariawan hanya menunda. Langkah yang benar adalah biopsi atau rujukan segera ke dokter gigi spesialis bedah mulut atau penyakit mulut.

> [!tip] Cara mengingat
> Siklin D membuka gerbang, Rb menjaga gerbang, p53 mengawasi DNA, kaspase melaksanakan hukuman.

Penyembuhan luka pencabutan memperlihatkan semua isi bab ini sekaligus. Setelah bekuan darah terbentuk, fibroblas dan sel endotel dipanggil keluar dari keadaan istirahat oleh faktor pertumbuhan, lalu membelah. Epitel di tepi soket membelah dan merayap menutup permukaan. Sel radang yang tugasnya selesai dibuang lewat apoptosis. Bila pasokan darah buruk, infeksi menetap, atau pasien merokok, tiap tahap melambat dan risiko komplikasi naik.

Rencana perawatan gigi pada pasien yang akan menjalani terapi kanker sebaiknya disusun dalam tiga waktu. Sebelum terapi, gigi yang tidak dapat dipertahankan dicabut dengan jeda penyembuhan yang cukup, karies ditangani, dan kebersihan mulut dilatih. Selama terapi, fokusnya mengurangi nyeri, mencegah infeksi, dan menjaga mukosa tetap bersih dengan cara yang lembut. Sesudah terapi, pasien dipantau karena sebagian efek, seperti mulut kering setelah radiasi daerah kepala, dapat menetap dan meningkatkan risiko karies.

## Sudut Dokter Gigi

Tiga kebiasaan praktis keluar dari bab ini. Pertama, catat tanggal saat menemukan ulkus, lalu kontrol ulang dalam dua minggu; lesi yang menetap tidak boleh dibiarkan menjadi urusan bulan depan. Kedua, tanyakan rencana kemoterapi dan radioterapi pada setiap pasien onkologi, karena waktu perawatan gigi sangat menentukan. Ketiga, jangan menyamakan kata mitosis pada laporan patologi dengan kanker. Yang dinilai adalah letak, jumlah, dan bentuk mitosis bersama ciri lain.

```visual
{"id": "pasangan", "jenis": "pasangan", "judul": "Pasangkan molekul dan perannya", "pasangan": [{"a": "p53", "b": "penjaga DNA yang menahan siklus"}, {"a": "Rb", "b": "mengikat E2F"}, {"a": "p21", "b": "penghambat CDK"}, {"a": "Bcl-2", "b": "mencegah apoptosis"}, {"a": "Bax", "b": "melubangi membran mitokondria"}, {"a": "Kaspase", "b": "protease pelaksana kematian"}]}
```

## Pola kasus high-yield {highyield}

- DNA digandakan pada fase S.
- Titik restriksi di akhir G1: Rb melepas E2F setelah difosforilasi.
- DNA rusak: p53, lalu p21, sel berhenti; bila gagal diperbaiki, apoptosis.
- Metafase: kromosom berjajar; anafase: kromatid berpisah.
- Meiosis I memisahkan homolog; meiosis II memisahkan kromatid.
- Nondisjunction menghasilkan aneuploidi, misalnya trisomi 21.
- Apoptosis: sel mengecil tanpa radang; nekrosis: membengkak dengan radang.
- Kemoterapi menimbulkan mukositis karena epitel cepat membelah.

## Flashcard {kartu}

- [fase siklus sel] Pada fase mana DNA sel digandakan? :: Fase S
- [fase siklus sel] Fase apa saja yang termasuk dalam interfase? :: G1, S, dan G2
- [fase siklus sel] Apa sebutan fase istirahat di luar siklus sel? :: Fase G0
- [fase siklus sel] Apa sebutan dua salinan kromosom yang masih melekat? :: Kromatid saudara
- [fase siklus sel] Jaringan mulut apa yang tergolong terus membelah? :: Epitel mukosa mulut
- [fase siklus sel] Mengapa email yang patah tidak tumbuh kembali? :: Ameloblas sudah tidak ada
- [mitosis] Pada tahap mana kromosom berjajar di bidang tengah? :: Metafase
- [mitosis] Pada tahap mana kromatid saudara dipisahkan ke kutub? :: Anafase
- [mitosis] Pada tahap mana selubung inti mulai bubar? :: Profase
- [mitosis] Apa nama pembagian sitoplasma di akhir pembelahan? :: Sitokinesis
- [mitosis] Di bagian kromosom mana serat gelendong melekat? :: Kinetokor
- [mitosis] Struktur sel apa yang diganggu obat paklitaksel? :: Mikrotubulus gelendong
- [meiosis dan kelainan kromosom] Apa yang dipisahkan pada meiosis pertama? :: Kromosom homolog
- [meiosis dan kelainan kromosom] Apa yang dipisahkan pada meiosis kedua? :: Kromatid saudara
- [meiosis dan kelainan kromosom] Apa nama pertukaran potongan antar kromosom homolog? :: Pindah silang
- [meiosis dan kelainan kromosom] Apa nama kegagalan kromosom untuk berpisah? :: Nondisjunction
- [meiosis dan kelainan kromosom] Berapa jumlah kromosom gamet manusia yang normal? :: 23 kromosom
- [meiosis dan kelainan kromosom] Faktor ibu apa yang menaikkan risiko nondisjunction? :: Usia ibu yang bertambah
- [titik periksa dan cdk] Protein apa yang harus berpasangan dengan CDK agar aktif? :: Siklin
- [titik periksa dan cdk] Apa nama gerbang penting di akhir fase G1? :: Titik restriksi
- [titik periksa dan cdk] Faktor transkripsi apa yang ditahan protein Rb? :: Faktor E2F
- [titik periksa dan cdk] Kompleks siklin apa yang mendorong masuk mitosis? :: Siklin B dengan CDK1
- [titik periksa dan cdk] Sebutkan contoh protein penghambat CDK. :: p16, p21, atau p27
- [titik periksa dan cdk] CDK mana yang berpasangan dengan siklin D? :: CDK4 dan CDK6
- [gen pengendali pertumbuhan] Gen penekan tumor mana berjuluk penjaga genom? :: Gen p53
- [gen pengendali pertumbuhan] Apa sebutan proto-onkogen yang sudah bermutasi aktif? :: Onkogen
- [gen pengendali pertumbuhan] Protein apa yang dinyalakan p53 untuk menahan siklus? :: Protein p21
- [gen pengendali pertumbuhan] Tumor mata apa yang terkait hilangnya fungsi Rb? :: Retinoblastoma
- [gen pengendali pertumbuhan] Sindrom apa yang akibat mutasi p53 yang diwariskan? :: Sindrom Li-Fraumeni
- [gen pengendali pertumbuhan] Protein HPV mana yang mengganggu fungsi p53? :: Protein E6
- [apoptosis dan nekrosis] Protease apa yang melaksanakan apoptosis di dalam sel? :: Kaspase
- [apoptosis dan nekrosis] Bagaimana ukuran sel yang sedang mengalami apoptosis? :: Mengecil
- [apoptosis dan nekrosis] Protein apa yang keluar mitokondria dan memicu kaspase? :: Sitokrom c
- [apoptosis dan nekrosis] Apakah Bcl-2 mendorong atau mencegah kematian sel? :: Mencegah apoptosis
- [apoptosis dan nekrosis] Kematian sel mana yang khas diikuti radang? :: Nekrosis
- [apoptosis dan nekrosis] Sebutkan contoh sinyal jalur luar apoptosis. :: TNF atau ligan Fas
- [pembaruan jaringan mulut] Di lapisan mana sel epitel mulut membelah? :: Lapisan basal
- [pembaruan jaringan mulut] Apa nama radang mukosa akibat kemoterapi atau radiasi? :: Mukositis
- [pembaruan jaringan mulut] Mukosa mana yang lebih cepat berganti, berkeratin atau tidak? :: Yang tidak berkeratin
- [pembaruan jaringan mulut] Berapa lama ulkus menetap sebelum patut dicurigai ganas? :: Lebih dari dua minggu
- [pembaruan jaringan mulut] Kapan fokus infeksi gigi sebaiknya dibereskan pada pasien kanker? :: Sebelum terapi dimulai
- [pembaruan jaringan mulut] Penyakit umum apa yang menghambat penyembuhan bila tidak terkendali? :: Diabetes melitus
