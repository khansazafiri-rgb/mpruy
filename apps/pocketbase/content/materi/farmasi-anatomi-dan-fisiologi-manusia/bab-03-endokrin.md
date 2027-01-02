<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Membedakan golongan hormon beserta cara kerjanya pada sel sasaran.
- Menjelaskan sumbu hipotalamus, hipofisis, dan umpan balik.
- Menjelaskan fungsi tiroid, paratiroid, dan pengaturan kalsium.
- Menjelaskan hormon korteks dan medula adrenal.
- Menjelaskan pengaturan glukosa oleh insulin dan glukagon.

## Kasus pembuka

Bu Wati, 34 tahun, beberapa bulan ini cepat lelah, sering berdebar, berkeringat di ruangan sejuk, dan beratnya turun padahal makannya banyak. Lehernya terlihat membesar. Hasil pemeriksaan menunjukkan hormon tiroid bebas tinggi, sedangkan TSH hampir tidak terukur.

Bagaimana mungkin hormon "perangsang tiroid" justru rendah ketika tiroidnya bekerja berlebihan? Jawabannya ada pada umpan balik, gagasan yang dipakai berulang di seluruh sistem endokrin.

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Endokrin", "d": "pesan lewat darah", "anak": [{"t": "Prinsip", "d": "hormon, reseptor", "anak": [{"t": "Umpan balik"}]}, {"t": "Pusat", "d": "hipotalamus, hipofisis", "anak": [{"t": "ADH"}]}, {"t": "Leher", "d": "tiroid, paratiroid", "anak": [{"t": "Kalsium"}]}, {"t": "Adrenal", "d": "korteks, medula", "anak": [{"t": "Kortisol"}]}, {"t": "Pankreas", "d": "insulin, glukagon", "anak": [{"t": "Glukosa"}]}]}}
```

Kita mulai dengan aturan umum yang berlaku bagi semua hormon. Setelah itu kita mengikuti rantai komando dari otak, lalu mengunjungi kelenjar satu per satu. Pada tiap kelenjar, pertanyaannya sama: apa pemicunya, apa yang dilakukan hormonnya, apa yang menghentikannya, dan apa yang terjadi bila terlalu banyak atau terlalu sedikit.

Bayangkan sistem endokrin sebagai siaran radio. Pemancarnya kelenjar, gelombangnya hormon yang beredar di seluruh tubuh, dan hanya pesawat yang disetel pada saluran itu, yaitu sel dengan reseptor yang cocok, yang menangkapnya. Kekuatan siaran ditentukan oleh berapa banyak hormon dilepas dan berapa cepat ia dibersihkan; kejernihan penerimaan ditentukan oleh reseptor.

Dari gambaran itu lahir tiga sumber gangguan: pemancar yang terlalu lemah atau terlalu kuat, perjalanan yang terganggu misalnya karena protein pengikat atau pembersihan yang berubah, dan penerima yang tidak menanggapi. Penyakit dengan gejala serupa dapat berasal dari sumber yang berbeda.

## Prinsip hormon

Sistem endokrin adalah jaringan pesan kimia yang mengatur metabolisme, pertumbuhan, reproduksi, respons stres, serta keseimbangan cairan dan energi. Dibanding saraf, pesannya umumnya lebih lambat tetapi menjangkau banyak jaringan sekaligus. Lambat bukan aturan mutlak: katekolamin bekerja sangat cepat.

```visual
{"id": "jarak", "jenis": "banding", "judul": "Empat cara sel berkirim pesan", "baris": ["Sasaran", "Jalur"], "panel": [{"judul": "Autokrin", "nilai": ["sel itu sendiri", "setempat"], "nada": "info"}, {"judul": "Parakrin", "nilai": ["sel tetangga", "cairan antarsel"], "nada": "info"}, {"judul": "Endokrin", "nilai": ["sel jauh", "darah"], "nada": "good"}, {"judul": "Sinaps", "nilai": ["sel sasaran dekat", "celah sinaps"], "nada": "warn"}]}
```

Penggolongan itu ditentukan oleh jalur dan jarak, bukan jenis molekulnya. Zat yang sama dapat menjadi neurotransmiter di satu tempat dan hormon di tempat lain.

Hormon hanya bekerja pada sel yang mempunyai reseptornya. Kadar yang sama dapat memberi jawaban berbeda, tergantung jumlah reseptor, kekuatan ikatannya, jalur di belakang reseptor, keadaan sel, dan hormon lain yang hadir.

```visual
{"id": "kimia", "jenis": "banding", "judul": "Golongan hormon", "baris": ["Sifat", "Reseptor", "Contoh"], "panel": [{"judul": "Peptida", "nilai": ["larut air, disimpan", "membran", "insulin, ADH"], "nada": "good"}, {"judul": "Steroid", "nilai": ["larut lemak, dibuat saat perlu", "dalam sel", "kortisol"], "nada": "warn"}, {"judul": "Tiroid", "nilai": ["dari tirosin, terikat protein", "inti sel", "T3, T4"], "nada": "info"}, {"judul": "Katekolamin", "nilai": ["larut air, disimpan", "membran", "adrenalin"], "nada": "good"}]}
```

Hormon yang larut air tidak mudah menembus lipid sehingga bekerja lewat reseptor membran dan pembawa pesan kedua. Hormon yang larut lemak menembus membran, berikatan di dalam sel, lalu mengubah pembacaan gen. Karena harus membuat protein baru, awalnya lambat tetapi efeknya bertahan lebih lama.

```visual
{"id": "sinyal", "jenis": "banding", "judul": "Jalur sinyal utama", "baris": ["Rantai"], "panel": [{"judul": "Gs", "nilai": ["cAMP naik lalu PKA"], "nada": "good"}, {"judul": "Gi", "nilai": ["cAMP turun"], "nada": "warn"}, {"judul": "Gq", "nilai": ["IP3, DAG, Ca2+"], "nada": "info"}, {"judul": "Tirosin kinase", "nilai": ["fosforilasi berantai: insulin"], "nada": "good"}]}
```

Satu molekul hormon dapat mengaktifkan banyak protein, dan tiap protein menghasilkan banyak pembawa pesan. Penguatan bertingkat ini menjelaskan mengapa kadar yang sangat kecil berdampak besar.

Di plasma, hormon larut lemak sebagian besar menumpang protein pengikat: globulin pengikat tiroid, globulin pengikat kortisol, globulin pengikat hormon seks, dan albumin. Hanya bagian **bebas** yang langsung bekerja. Protein pengikat menjadi cadangan dan memperpanjang waktu paruh.

```visual
{"id": "kkonversi", "jenis": "kalkulator", "judul": "Kalkulator hormon bebas", "input": [{"k": "tot", "l": "Kadar total", "v": 100, "u": "satuan"}, {"k": "fb", "l": "Fraksi bebas", "v": 2, "u": "%"}], "langkah": [], "hasil": {"l": "Hormon bebas", "f": "tot*fb/100", "u": "satuan", "catatan": "Hanya bagian bebas yang langsung bekerja."}, "contoh": [{"nama": "protein pengikat naik", "nilai": {"tot": 150, "fb": 1.33}}]}
```

Contoh pasien: perempuan hamil mempunyai protein pengikat tiroid yang meningkat, sehingga hormon total tampak tinggi walaupun hormon bebasnya tetap wajar. Membaca angka total saja dapat menyesatkan.

Hormon juga harus disingkirkan, oleh hati, ginjal, enzim, atau dengan ditelan sel bersama reseptornya. Hormon peptida cepat hilang; hormon yang terikat kuat bertahan lama.

```visual
{"id": "kwaktu", "jenis": "kalkulator", "judul": "Kalkulator sisa hormon", "input": [{"k": "a", "l": "Kadar awal", "v": 80, "u": "satuan"}, {"k": "t", "l": "Waktu berlalu", "v": 12, "u": "menit"}, {"k": "h", "l": "Waktu paruh", "v": 4, "u": "menit"}], "langkah": [], "hasil": {"l": "Sisa", "f": "a*pow(0.5, t/h)", "u": "satuan", "catatan": "Meluruh separuh tiap satu waktu paruh."}, "contoh": [{"nama": "waktu paruh panjang", "nilai": {"h": 12}}]}
```

```visual
{"id": "kurvawaktu", "jenis": "kurva", "judul": "Peluruhan dua hormon dengan waktu paruh berbeda", "kualitatif": true, "x": {"min": 0, "max": 24, "label": "Waktu (menit)"}, "y": {"min": 0, "max": 100, "label": "Sisa (%)"}, "seri": [{"nama": "Waktu paruh 4 menit", "nada": "warn", "titik": [[0, 100], [4, 50], [8, 25], [12, 12.5], [16, 6.3], [24, 1.6]]}, {"nama": "Waktu paruh 12 menit", "nada": "info", "titik": [[0, 100], [6, 70.7], [12, 50], [18, 35.4], [24, 25]]}]}
```

Reseptor dapat menyesuaikan diri. Paparan hormon rendah berkepanjangan cenderung menambah reseptor, paparan tinggi berkepanjangan menguranginya. Antarhormon bisa permisif, misalnya hormon tiroid menambah reseptor beta sehingga katekolamin lebih terasa; sinergis; atau berlawanan seperti insulin dan glukagon.

Sekresi juga berirama. Kortisol umumnya paling tinggi pada pagi hari, hormon pertumbuhan naik pada awal tidur dalam, melatonin naik pada malam hari. Karena itu satu sampel acak belum tentu mencerminkan fungsi kelenjar.

> [!warning] Total bukan bebas
> Perubahan protein pengikat mengubah kadar total tanpa harus mengubah kadar bebas. Waktu pengambilan sampel juga memengaruhi hasil.

Contoh pasien: orang dengan hasil hormon "tinggi" tetapi tanpa gejala kelebihan perlu dipikirkan apakah yang diukur hormon total, apakah jam pengambilannya sesuai, dan apakah ada obat yang mengganggu pemeriksaan. Sebaliknya, gejala jelas dengan angka yang tampak wajar dapat terjadi bila reseptor tidak menanggapi secara normal.

Pada gangguan penerima, kelenjar sering justru menghasilkan lebih banyak hormon karena umpan baliknya tidak terpenuhi. Contoh yang sering dijumpai adalah insulin yang tinggi pada orang dengan resistensi insulin.

Latihan yang sangat membantu ialah mengisi lima kotak untuk tiap hormon, satu per satu: siapa pembuatnya, apa pemicunya, bagaimana ia diangkut, di mana reseptornya, dan apa yang mematikannya. Kotak yang kosong menunjukkan bagian yang belum dipahami. Setelah kelima kotak terisi, akibat kelebihan dan kekurangan biasanya dapat diturunkan sendiri tanpa dihafal.

## Hipotalamus dan hipofisis

Hipotalamus adalah jembatan antara saraf dan hormon. Ia mengirim hormon pelepas atau penghambat lewat sistem porta, sehingga jumlah yang kecil sampai ke hipofisis anterior dalam kadar tinggi. Hipofisis anterior lalu melepas hormon tropik yang merangsang kelenjar sasaran.

```visual
{"id": "sumbu", "jenis": "skema", "judul": "Sumbu dan umpan balik: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 150\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"hipotalamus melepas hormon pelepas atau penghambat ke sistem porta\"><rect x=\"110\" y=\"20\" width=\"140\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"39.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hipotalamus</text></g><g data-tip=\"hipofisis anterior melepas hormon tropik\"><rect x=\"110\" y=\"62\" width=\"140\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"81.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hipofisis</text></g><path d=\"M180 50 L180 61\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,61 177.0,54.7 183.0,54.7\" fill=\"var(--muted)\"/><g data-tip=\"kelenjar sasaran menghasilkan hormon akhir\"><rect x=\"110\" y=\"104\" width=\"140\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"123.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kelenjar</text></g><path d=\"M180 92 L180 103\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,103 177.0,96.7 183.0,96.7\" fill=\"var(--muted)\"/><path d=\"M250 119 L300 119 L300 35 L252 35\" fill=\"none\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><g data-tip=\"hormon akhir yang cukup menekan hipotalamus dan hipofisis (umpan balik negatif)\"><circle cx=\"300\" cy=\"77\" r=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"3\"/></g><text x=\"326\" y=\"81.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">(−)</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Hormon akhir menekan pusat"]}, {"judul": "Hipotalamus", "svg": "<svg viewBox=\"0 0 360 150\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"hipotalamus melepas hormon pelepas atau penghambat ke sistem porta\"><rect x=\"110\" y=\"20\" width=\"140\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"39.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hipotalamus</text></g><g data-tip=\"hipofisis anterior melepas hormon tropik\"><rect x=\"110\" y=\"62\" width=\"140\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"81.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hipofisis</text></g><path d=\"M180 50 L180 61\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,61 177.0,54.7 183.0,54.7\" fill=\"var(--muted)\"/><g data-tip=\"kelenjar sasaran menghasilkan hormon akhir\"><rect x=\"110\" y=\"104\" width=\"140\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"123.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kelenjar</text></g><path d=\"M180 92 L180 103\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,103 177.0,96.7 183.0,96.7\" fill=\"var(--muted)\"/><path d=\"M250 119 L300 119 L300 35 L252 35\" fill=\"none\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><g data-tip=\"hormon akhir yang cukup menekan hipotalamus dan hipofisis (umpan balik negatif)\"><circle cx=\"300\" cy=\"77\" r=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"3\"/></g><text x=\"326\" y=\"81.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">(−)</text></svg>", "tab": "Pusat", "nada": "good", "butir": ["Lewat sistem porta"]}, {"judul": "Hipofisis", "svg": "<svg viewBox=\"0 0 360 150\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"hipotalamus melepas hormon pelepas atau penghambat ke sistem porta\"><rect x=\"110\" y=\"20\" width=\"140\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"39.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hipotalamus</text></g><g data-tip=\"hipofisis anterior melepas hormon tropik\"><rect x=\"110\" y=\"62\" width=\"140\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"81.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hipofisis</text></g><path d=\"M180 50 L180 61\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,61 177.0,54.7 183.0,54.7\" fill=\"var(--muted)\"/><g data-tip=\"kelenjar sasaran menghasilkan hormon akhir\"><rect x=\"110\" y=\"104\" width=\"140\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"123.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kelenjar</text></g><path d=\"M180 92 L180 103\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,103 177.0,96.7 183.0,96.7\" fill=\"var(--muted)\"/><path d=\"M250 119 L300 119 L300 35 L252 35\" fill=\"none\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><g data-tip=\"hormon akhir yang cukup menekan hipotalamus dan hipofisis (umpan balik negatif)\"><circle cx=\"300\" cy=\"77\" r=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"3\"/></g><text x=\"326\" y=\"81.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">(−)</text></svg>", "tab": "Tropik", "nada": "warn", "butir": ["Hormon tropik"]}, {"judul": "Kelenjar", "svg": "<svg viewBox=\"0 0 360 150\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"hipotalamus melepas hormon pelepas atau penghambat ke sistem porta\"><rect x=\"110\" y=\"20\" width=\"140\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"39.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hipotalamus</text></g><g data-tip=\"hipofisis anterior melepas hormon tropik\"><rect x=\"110\" y=\"62\" width=\"140\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"81.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hipofisis</text></g><path d=\"M180 50 L180 61\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,61 177.0,54.7 183.0,54.7\" fill=\"var(--muted)\"/><g data-tip=\"kelenjar sasaran menghasilkan hormon akhir\"><rect x=\"110\" y=\"104\" width=\"140\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"123.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Kelenjar</text></g><path d=\"M180 92 L180 103\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,103 177.0,96.7 183.0,96.7\" fill=\"var(--muted)\"/><path d=\"M250 119 L300 119 L300 35 L252 35\" fill=\"none\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><g data-tip=\"hormon akhir yang cukup menekan hipotalamus dan hipofisis (umpan balik negatif)\"><circle cx=\"300\" cy=\"77\" r=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"3\"/></g><text x=\"326\" y=\"81.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">(−)</text></svg>", "tab": "Target", "nada": "info", "butir": ["Hormon akhir"]}]}
```

Hormon akhir menekan hipotalamus dan hipofisis. Itulah umpan balik negatif lengkung panjang. Hormon hipofisis juga dapat menekan hipotalamus, disebut lengkung pendek.

```visual
{"id": "hipofisis", "jenis": "banding", "judul": "Hipofisis depan dan belakang", "baris": ["Asal hormon", "Hormon"], "panel": [{"judul": "Anterior", "nilai": ["dibuat sendiri", "GH, prolaktin, ACTH, TSH, LH, FSH"], "nada": "good"}, {"judul": "Posterior", "nilai": ["dibuat di hipotalamus, disimpan", "ADH, oksitosin"], "nada": "info"}]}
```

Hipofisis posterior tidak membuat hormon. ADH dan oksitosin dibuat oleh neuron hipotalamus, diangkut sepanjang akson, disimpan di terminal, lalu dilepas ke darah.

ADH dilepas terutama bila osmolalitas plasma naik, juga bila volume atau tekanan turun banyak. Di duktus pengumpul ia mengikat reseptor V2 sehingga saluran air aquaporin-2 dipasang di membran, air diserap, dan urin memekat. Pada kadar tinggi ia juga menyempitkan pembuluh lewat reseptor V1.

```visual
{"id": "adh", "jenis": "alur", "judul": "Kerja ADH pada ginjal", "langkah": [{"t": "Osmolalitas naik", "d": "dirasakan hipotalamus", "nada": "warn"}, {"t": "ADH dilepas", "d": "dari posterior", "nada": "info"}, {"t": "Reseptor V2", "d": "cAMP, PKA", "nada": "info"}, {"t": "Aquaporin-2", "d": "masuk membran", "nada": "good"}, {"t": "Urin pekat", "d": "air diserap", "nada": "good"}]}
```

```visual
{"id": "diadh", "jenis": "zona", "judul": "Gangguan ADH", "zona": [{"t": "Kurang atau tak peka", "sub": "urin encer banyak", "nada": "warn", "butir": ["diabetes insipidus"]}, {"t": "Normal", "sub": "seimbang", "nada": "good", "butir": ["air sesuai kebutuhan"]}, {"t": "Berlebih", "sub": "air tertahan", "nada": "bad", "butir": ["SIADH, natrium encer"]}]}
```

Diabetes insipidus sentral berarti ADH kurang; nefrogenik berarti ginjal tidak menanggapi. Keduanya menimbulkan urin encer dalam jumlah banyak. Sindrom ADH berlebih menahan air sehingga natrium menjadi encer: masalahnya kelebihan air, bukan kekurangan garam semata.

Oksitosin menguatkan kontraksi rahim dan memancarkan ASI dari kelenjar saat bayi mengisap. Prolaktin berbeda tugas: ia untuk produksi ASI.

```visual
{"id": "kpola", "jenis": "pohon", "judul": "Algoritma: letak gangguan sumbu", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Hormon kelenjar sasaran tinggi atau rendah?", "opsi": [{"t": "Rendah", "ke": "b"}, {"t": "Tinggi", "ke": "c"}]}, "b": {"tanya": "Hormon tropiknya?", "opsi": [{"t": "Tinggi", "ke": "d"}, {"t": "Rendah atau tak sesuai", "ke": "e"}]}, "c": {"tanya": "Hormon tropiknya?", "opsi": [{"t": "Rendah", "ke": "f"}, {"t": "Tinggi", "ke": "g"}]}, "d": {"hasil": "Gangguan di kelenjar sasaran", "alasan": "Primer: pusat berusaha mendorong.", "nada": "warn"}, "e": {"hasil": "Gangguan di pusat", "alasan": "Sekunder atau tersier.", "nada": "info"}, "f": {"hasil": "Kelenjar berlebih sendiri", "alasan": "Primer: pusat ditekan.", "nada": "bad"}, "g": {"hasil": "Pusat berlebih", "alasan": "Dorongan dari hipofisis atau sumber lain.", "nada": "bad"}}}
```

Hormon pertumbuhan bekerja langsung pada jaringan dan tidak langsung lewat faktor pertumbuhan yang dibuat hati. Ia memacu pertumbuhan pada anak dan memengaruhi metabolisme pada orang dewasa, antara lain menaikkan gula darah dan memecah lemak. Kelebihannya sebelum lempeng tulang menutup membuat tubuh sangat tinggi, sedangkan sesudahnya membesarkan tangan, kaki, dan rahang.

Cara menguji sumbu mengikuti logika umpan balik. Bila dicurigai hormon berlebih, diberikan sesuatu yang semestinya menekan lalu dilihat apakah kadarnya turun. Bila dicurigai kekurangan, diberikan rangsangan lalu dilihat apakah kelenjar menanggapi. Cara ini lebih informatif daripada satu angka tunggal.

## Tiroid dan paratiroid

Rantainya TRH, TSH, lalu tiroid yang menghasilkan T4 dan T3. Keduanya menekan TSH dan TRH. Stimulasi TSH yang lama membuat kelenjar membesar. Unit kerjanya folikel berisi koloid yang kaya tiroglobulin, sehingga tiroid punya cadangan hormon yang besar.

```visual
{"id": "tiroidsintesis", "jenis": "tahap", "judul": "Membuat hormon tiroid", "tahap": [{"label": "1", "judul": "Tangkap iodida", "nada": "info", "butir": ["simport NIS"]}, {"label": "2", "judul": "Organifikasi", "nada": "warn", "butir": ["enzim TPO"]}, {"label": "3", "judul": "Gandeng", "nada": "warn", "butir": ["MIT+DIT=T3, DIT+DIT=T4"]}, {"label": "4", "judul": "Lepas", "nada": "good", "butir": ["proteolisis tiroglobulin"]}, {"label": "5", "judul": "Konversi", "nada": "good", "butir": ["T4 jadi T3 di jaringan"]}]}
```

Iodida masuk sel lewat simport natrium-iodida, diteruskan ke lumen folikel, lalu enzim tiroid peroksidase mengoksidasinya, menempelkannya pada tirosin, dan menggandengnya. Menghambat enzim itu menghentikan beberapa langkah sekaligus. Sebagian besar yang dilepas adalah T4; di jaringan ia diubah menjadi T3 yang lebih aktif, atau menjadi reverse T3 yang tidak aktif.

Hormon tiroid menaikkan laju metabolisme basal, pemakaian oksigen, dan produksi panas, penting bagi pematangan otak dan pertumbuhan, serta memperkuat efek katekolamin. Kelebihan memberi denyut cepat, tak tahan panas, dan berat turun; kekurangan memberi denyut lambat, tak tahan dingin, dan berat naik.

```visual
{"id": "polatiroid", "jenis": "banding", "judul": "Membaca T4 dan TSH", "baris": ["T4 bebas", "TSH"], "panel": [{"judul": "Hipertiroid primer", "nilai": ["tinggi", "rendah"], "nada": "bad"}, {"judul": "Hipotiroid primer", "nilai": ["rendah", "tinggi"], "nada": "warn"}, {"judul": "Gangguan hipofisis", "nilai": ["rendah", "rendah atau tak sesuai"], "nada": "info"}]}
```

Sel C di sela folikel menghasilkan kalsitonin yang menghambat perombakan tulang; perannya pada orang dewasa terbatas. Pengatur utama kalsium ialah hormon paratiroid. Sel utama paratiroid merasakan kalsium terion lewat reseptor peka kalsium dan melepas PTH saat kalsium turun.

```visual
{"id": "kalsium", "jenis": "alur", "judul": "Ketika kalsium turun", "langkah": [{"t": "Ca2+ turun", "d": "dirasakan CaSR", "nada": "warn"}, {"t": "PTH naik", "d": "chief cell", "nada": "info"}, {"t": "Tulang", "d": "resorpsi lewat RANKL", "nada": "info"}, {"t": "Ginjal", "d": "tahan Ca, buang fosfat", "nada": "info"}, {"t": "Kalsitriol", "d": "serap usus", "nada": "good"}]}
```

PTH merangsang osteoblas mengeluarkan RANKL yang mengaktifkan osteoklas, menahan kalsium di tubulus distal, membuang fosfat di tubulus proksimal, dan mengaktifkan vitamin D di ginjal. Vitamin D dari kulit atau makanan lebih dulu diubah di hati menjadi 25-hidroksivitamin D, lalu di ginjal menjadi kalsitriol yang meningkatkan penyerapan kalsium dan fosfat di usus.

Kalsium rendah akut membuat saraf dan otot mudah terangsang: kesemutan dan tetani. Kalsium tinggi menumpulkannya. Kelebihan PTH memberi kalsium tinggi dengan fosfat rendah, sedangkan kekurangannya kebalikannya.

Contoh pasien: setelah operasi di leher, seseorang mengeluh kesemutan di sekitar mulut dan jari, lalu tangannya kejang. Kelenjar paratiroid yang kecil dan menempel di belakang tiroid bisa ikut terganggu, sehingga PTH turun, kalsium jatuh, dan saraf menjadi mudah terangsang. Itulah sebabnya kalsium diawasi setelah operasi tiroid.

Pada penyakit ginjal menahun, dua hal terjadi sekaligus: fosfat tertahan dan kalsitriol berkurang. Kalsium cenderung turun, paratiroid bekerja terus-menerus, dan lama-kelamaan tulang ikut rapuh.

Yodium adalah bahan baku yang tidak bisa dibuat tubuh. Bila asupannya kurang dalam waktu lama, hormon tiroid sulit disusun, TSH naik karena umpan baliknya berkurang, dan rangsangan yang terus-menerus membesarkan kelenjar menjadi gondok. Pada masa janin dan bayi, kekurangan hormon tiroid mengganggu perkembangan otak, sehingga pemeriksaan sedini mungkin sangat penting.

## Adrenal

Kelenjar adrenal duduk di atas ginjal dan terdiri dari korteks dan medula dengan asal serta tugas berbeda.

```visual
{"id": "korteks", "jenis": "hierarki", "judul": "Adrenal", "akar": {"t": "Kelenjar adrenal", "d": "korteks dan medula", "anak": [{"t": "Glomerulosa", "d": "aldosteron", "anak": [{"t": "garam"}]}, {"t": "Fasikulata", "d": "kortisol", "anak": [{"t": "gula"}]}, {"t": "Retikularis", "d": "androgen", "anak": [{"t": "seks"}]}, {"t": "Medula", "d": "adrenalin", "anak": [{"t": "siaga"}]}]}}
```

**Aldosteron** diatur terutama oleh angiotensin II dan kadar kalium, bukan oleh ACTH. Saat volume efektif turun, renin naik, angiotensin II terbentuk, aldosteron dilepas. Di nefron distal ia menambah kanal natrium dan pompa, sehingga natrium ditahan dan kalium serta H+ dibuang. Kelebihannya memberi hipertensi, kalium rendah, dan alkalosis; kekurangannya kalium tinggi dan tekanan cenderung rendah. Peptida natriuretik atrium bekerja berlawanan.

**Kortisol** mengikuti rantai CRH, ACTH, kortisol, dengan puncak pagi dan lonjakan saat stres. Ia menaikkan pembentukan glukosa di hati, memecah protein dan lemak, serta mengurangi pemakaian glukosa di sebagian jaringan. Pemberian glukokortikoid dari luar dalam waktu lama menekan sumbu ini, sehingga penghentiannya perlu bertahap.

**Medula** menerima perintah dari saraf simpatis dan melepaskan epinefrin serta norepinefrin ke darah, respons siaga yang cepat.

Kekurangan hormon adrenal menunjukkan pentingnya kelenjar ini. Tanpa kortisol, tubuh sulit mempertahankan gula darah dan tekanan saat sakit; tanpa aldosteron, natrium hilang dan kalium menumpuk. Orang dengan kekurangan itu bisa jatuh ke syok ketika terkena infeksi. Karena itu pengguna hormon pengganti diberi tahu cara menaikkan dosis saat sakit sesuai rencana dokter.

Kelebihan kortisol dalam waktu lama memberi gambaran khas: lemak menumpuk di badan dan wajah, otot lengan dan tungkai mengecil, kulit tipis mudah memar, gula dan tekanan darah naik, serta tulang keropos.

> [!klinis] Jangan hentikan steroid mendadak
> Sumbu yang lama ditekan belum mampu menghasilkan kortisol sendiri. Penurunan dosis dilakukan bertahap dengan arahan dokter.

## Pankreas endokrin

Pulau Langerhans berisi sel beta penghasil insulin, sel alfa penghasil glukagon, sel delta penghasil somatostatin, dan sel penghasil polipeptida pankreas.

Insulin dibuat dari preproinsulin, menjadi proinsulin, lalu dipotong menjadi insulin dan peptida C yang dilepas dalam jumlah setara. Karena insulin suntikan tidak membawa peptida C, kadar peptida C menunjukkan produksi tubuh sendiri.

```visual
{"id": "betasel", "jenis": "skema", "judul": "Bagaimana sel beta melepas insulin: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 125\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"glukosa masuk lewat GLUT2 dan difosforilasi glukokinase\"><rect x=\"15\" y=\"45\" width=\"56\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"43.0\" y=\"68.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">glukosa</text></g><g data-tip=\"rasio ATP/ADP naik\"><rect x=\"85\" y=\"45\" width=\"56\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"113.0\" y=\"68.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ATP</text></g><path d=\"M72 65 L83 65\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"83,65 76.7,68.0 76.7,62.0\" fill=\"var(--muted)\"/><g data-tip=\"kanal K+ peka ATP menutup, membran terdepolarisasi\"><rect x=\"155\" y=\"45\" width=\"56\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"183.0\" y=\"68.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">KATP</text></g><path d=\"M142 65 L153 65\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"153,65 146.7,68.0 146.7,62.0\" fill=\"var(--muted)\"/><g data-tip=\"kanal Ca2+ berpintu tegangan membuka\"><rect x=\"225\" y=\"45\" width=\"56\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"253.0\" y=\"68.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ca2+</text></g><path d=\"M212 65 L223 65\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"223,65 216.7,68.0 216.7,62.0\" fill=\"var(--muted)\"/><g data-tip=\"granula melebur: insulin dan peptida C dilepas\"><rect x=\"295\" y=\"45\" width=\"56\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"323.0\" y=\"68.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">insulin</text></g><path d=\"M282 65 L293 65\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"293,65 286.7,68.0 286.7,62.0\" fill=\"var(--muted)\"/><text x=\"184\" y=\"112.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap langkah</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Glukosa menjadi sinyal listrik"]}, {"judul": "Masuk", "svg": "<svg viewBox=\"0 0 360 125\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"glukosa masuk lewat GLUT2 dan difosforilasi glukokinase\"><rect x=\"15\" y=\"45\" width=\"56\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"43.0\" y=\"68.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">glukosa</text></g><g data-tip=\"rasio ATP/ADP naik\"><rect x=\"85\" y=\"45\" width=\"56\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"113.0\" y=\"68.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ATP</text></g><path d=\"M72 65 L83 65\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"83,65 76.7,68.0 76.7,62.0\" fill=\"var(--muted)\"/><g data-tip=\"kanal K+ peka ATP menutup, membran terdepolarisasi\"><rect x=\"155\" y=\"45\" width=\"56\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"183.0\" y=\"68.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">KATP</text></g><path d=\"M142 65 L153 65\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"153,65 146.7,68.0 146.7,62.0\" fill=\"var(--muted)\"/><g data-tip=\"kanal Ca2+ berpintu tegangan membuka\"><rect x=\"225\" y=\"45\" width=\"56\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"253.0\" y=\"68.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ca2+</text></g><path d=\"M212 65 L223 65\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"223,65 216.7,68.0 216.7,62.0\" fill=\"var(--muted)\"/><g data-tip=\"granula melebur: insulin dan peptida C dilepas\"><rect x=\"295\" y=\"45\" width=\"56\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"323.0\" y=\"68.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">insulin</text></g><path d=\"M282 65 L293 65\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"293,65 286.7,68.0 286.7,62.0\" fill=\"var(--muted)\"/><text x=\"184\" y=\"112.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap langkah</text></svg>", "tab": "Glukosa", "nada": "good", "butir": ["Sensor glukosa"]}, {"judul": "Kanal", "svg": "<svg viewBox=\"0 0 360 125\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"glukosa masuk lewat GLUT2 dan difosforilasi glukokinase\"><rect x=\"15\" y=\"45\" width=\"56\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"43.0\" y=\"68.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">glukosa</text></g><g data-tip=\"rasio ATP/ADP naik\"><rect x=\"85\" y=\"45\" width=\"56\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"113.0\" y=\"68.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ATP</text></g><path d=\"M72 65 L83 65\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"83,65 76.7,68.0 76.7,62.0\" fill=\"var(--muted)\"/><g data-tip=\"kanal K+ peka ATP menutup, membran terdepolarisasi\"><rect x=\"155\" y=\"45\" width=\"56\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"183.0\" y=\"68.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">KATP</text></g><path d=\"M142 65 L153 65\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"153,65 146.7,68.0 146.7,62.0\" fill=\"var(--muted)\"/><g data-tip=\"kanal Ca2+ berpintu tegangan membuka\"><rect x=\"225\" y=\"45\" width=\"56\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"253.0\" y=\"68.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ca2+</text></g><path d=\"M212 65 L223 65\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"223,65 216.7,68.0 216.7,62.0\" fill=\"var(--muted)\"/><g data-tip=\"granula melebur: insulin dan peptida C dilepas\"><rect x=\"295\" y=\"45\" width=\"56\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"323.0\" y=\"68.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">insulin</text></g><path d=\"M282 65 L293 65\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"293,65 286.7,68.0 286.7,62.0\" fill=\"var(--muted)\"/><text x=\"184\" y=\"112.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap langkah</text></svg>", "tab": "KATP", "nada": "warn", "butir": ["Sasaran sulfonilurea"]}, {"judul": "Lepas", "svg": "<svg viewBox=\"0 0 360 125\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"glukosa masuk lewat GLUT2 dan difosforilasi glukokinase\"><rect x=\"15\" y=\"45\" width=\"56\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"43.0\" y=\"68.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">glukosa</text></g><g data-tip=\"rasio ATP/ADP naik\"><rect x=\"85\" y=\"45\" width=\"56\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"113.0\" y=\"68.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ATP</text></g><path d=\"M72 65 L83 65\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"83,65 76.7,68.0 76.7,62.0\" fill=\"var(--muted)\"/><g data-tip=\"kanal K+ peka ATP menutup, membran terdepolarisasi\"><rect x=\"155\" y=\"45\" width=\"56\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"183.0\" y=\"68.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">KATP</text></g><path d=\"M142 65 L153 65\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"153,65 146.7,68.0 146.7,62.0\" fill=\"var(--muted)\"/><g data-tip=\"kanal Ca2+ berpintu tegangan membuka\"><rect x=\"225\" y=\"45\" width=\"56\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"253.0\" y=\"68.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ca2+</text></g><path d=\"M212 65 L223 65\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"223,65 216.7,68.0 216.7,62.0\" fill=\"var(--muted)\"/><g data-tip=\"granula melebur: insulin dan peptida C dilepas\"><rect x=\"295\" y=\"45\" width=\"56\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"323.0\" y=\"68.5\" font-size=\"10\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">insulin</text></g><path d=\"M282 65 L293 65\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"293,65 286.7,68.0 286.7,62.0\" fill=\"var(--muted)\"/><text x=\"184\" y=\"112.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap langkah</text></svg>", "tab": "Insulin", "nada": "good", "butir": ["Dengan peptida C"]}]}
```

Glukosa yang dimakan memicu insulin lebih besar daripada glukosa infus pada kadar darah serupa, karena hormon usus GLP-1 dan GIP ikut mendorong. Itu disebut efek inkretin. Asam amino dan saraf parasimpatis juga merangsang.

Insulin mengikat reseptor tirosin kinase. Pada otot dan lemak ia memindahkan GLUT4 ke membran; hati memakai GLUT2 dan otak tidak bergantung pada insulin. Insulin menyimpan: glikogen, trigliserida, protein; menekan pemecahan lemak, pembuatan glukosa, dan keton; serta mendorong kalium masuk sel.

Glukagon bekerja terutama pada hati lewat cAMP: memecah glikogen, membuat glukosa, dan membentuk keton. Otot rangka bukan sasaran utamanya. Somatostatin meredam keduanya secara setempat.

```visual
{"id": "fed", "jenis": "banding", "judul": "Sesudah makan dan saat puasa", "baris": ["Hormon dominan", "Hati", "Lemak"], "panel": [{"judul": "Kenyang", "nilai": ["insulin", "menyimpan glikogen dan lemak", "menimbun"], "nada": "good"}, {"judul": "Puasa", "nilai": ["glukagon", "memecah glikogen, membuat glukosa", "melepas asam lemak"], "nada": "warn"}]}
```

Saat glukosa turun, glukagon dan epinefrin bergerak cepat, kortisol dan hormon pertumbuhan menyusul lebih lambat. Menjaga gula darah adalah kerja banyak hormon.

Sulfonilurea menutup kanal kalium peka ATP sehingga insulin keluar walau gula tidak tinggi, sedangkan diazoksid membukanya.

```visual
{"id": "pasang", "jenis": "pasangan", "judul": "Pasangkan hormon dengan kerja", "pasangan": [{"a": "ADH", "b": "menahan air di ginjal"}, {"a": "PTH", "b": "menaikkan kalsium darah"}, {"a": "Aldosteron", "b": "menahan natrium membuang kalium"}, {"a": "Kortisol", "b": "menaikkan pembentukan glukosa"}, {"a": "Oksitosin", "b": "kontraksi rahim dan pancaran ASI"}, {"a": "Glukagon", "b": "memecah glikogen hati"}]}
```

Dua keadaan ekstrem glukosa memperlihatkan logika yang sama. Saat insulin sangat kurang, sel seolah kelaparan di tengah limpahan gula: hati terus membuat glukosa, lemak dipecah besar-besaran, keton menumpuk, dan gula yang meluap ke urin menarik air sehingga pasien haus dan sering kencing. Saat insulin berlebih relatif terhadap kebutuhan, gula darah jatuh dan otak yang bergantung padanya segera terganggu, sehingga muncul bingung sampai pingsan. Karena itu gejala gula rendah ditangani lebih dulu dengan gula yang cepat diserap bila pasien masih sadar dan bisa menelan.

Pankreas juga memiliki fungsi eksokrin yang menghasilkan enzim pencernaan ke usus. Bagian endokrinnya hanya sebagian kecil dari massa organ, tersebar sebagai pulau-pulau. Letak sel alfa, beta, dan delta yang berdekatan memungkinkan mereka saling mengatur secara setempat sebelum hormonnya sampai ke hati lewat vena porta, sehingga hati menerima kadar yang lebih tinggi daripada jaringan lain.

## Penerapan: kembali ke Bu Wati

Tiroid Bu Wati menghasilkan hormon tanpa menunggu perintah. Hormon yang berlebih menekan hipotalamus dan hipofisis, sehingga TSH hampir hilang. Polanya gangguan primer di kelenjar. Denyut cepat dan rasa panas berasal dari metabolisme yang dipacu dan katekolamin yang makin terasa.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: Bu Wati, cepat lelah dan berdebar", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Berat turun, berdebar, tak tahan panas, leher membesar. T4 bebas tinggi, TSH sangat rendah. Di mana sumbernya?", "opsi": [{"t": "Kelenjar tiroid", "ke": "b"}, {"t": "Hipofisis", "ke": "x1"}, {"t": "Paratiroid", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Bila hipofisis yang berlebih, TSH tidak akan sangat rendah.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Paratiroid mengatur kalsium, bukan laju metabolisme.", "nada": "bad"}, "b": {"tanya": "Obat penghambat enzim TPO diberikan. Mengapa gejala tidak hilang seketika?", "opsi": [{"t": "Cadangan hormon di koloid dan waktu paruh T4 panjang", "ke": "c"}, {"t": "Obatnya tidak bekerja sama sekali", "ke": "x3"}, {"t": "TSH langsung melonjak", "ke": "x4"}]}, "x3": {"hasil": "Keliru", "alasan": "Obat bekerja pada sintesis baru.", "nada": "bad"}, "x4": {"hasil": "Keliru", "alasan": "TSH butuh waktu untuk pulih.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Sintesis dihentikan, tetapi cadangan dan hormon beredar harus habis dulu.", "nada": "good"}}}
```

Selama menunggu cadangan habis, dokter dapat memberi penyekat beta untuk meredakan berdebar. Itu tidak mengubah produksi hormon, hanya meredam dampaknya.

Rencana selanjutnya mencakup pemantauan berkala T4 bebas dan TSH. Pada awal pengobatan TSH sering masih rendah walaupun T4 sudah turun, karena hipofisis yang lama ditekan memerlukan waktu untuk pulih. Keputusan dosis pada masa itu lebih bertumpu pada T4 bebas dan gejala. Bu Wati diminta segera melapor bila demam atau sakit tenggorok selama minum obat penghambat tiroid, sesuai pesan dokternya.

## Sudut Dokter

Dokter membaca hormon sebagai pasangan: hormon sasaran bersama hormon tropiknya. Ia mempertimbangkan jam pengambilan, kehamilan, obat, dan penyakit akut sebelum memutuskan ada gangguan kelenjar.

## Sudut Apoteker

Apoteker mengingatkan pengguna glukokortikoid lama agar tidak berhenti mendadak, menjelaskan bahwa hormon tiroid diminum teratur dan berjarak dari kalsium atau zat besi sesuai anjuran, serta memastikan pasien pengguna insulin dan sulfonilurea mengenali tanda gula darah rendah: gemetar, berkeringat, lapar, bingung.

Kepada keluarga, jelaskan bahwa banyak obat hormon bekerja lambat dan hasilnya dinilai dalam hitungan minggu, sehingga jadwal kontrol tetap dipenuhi walaupun keluhan sudah berkurang.

## Pola kasus high-yield {highyield}

- Hormon larut lemak: reseptor di dalam sel, efek lambat dan lama.
- Hanya fraksi bebas yang aktif.
- T4 tinggi dengan TSH rendah: hipertiroid primer.
- Posterior hipofisis hanya menyimpan ADH dan oksitosin.
- PTH naikkan Ca, turunkan fosfat.
- Aldosteron: tahan Na, buang K.
- Insulin dan peptida C dilepas setara.
- Glukagon terutama pada hati.

## Flashcard {kartu}

- [prinsip hormon] Apa reseptor hormon yang larut air? :: Reseptor membran
- [prinsip hormon] Apa reseptor hormon steroid pada sel? :: Reseptor dalam sel
- [prinsip hormon] Apa bagian hormon yang langsung bekerja? :: Fraksi bebas
- [prinsip hormon] Apa contoh pembawa pesan kedua intrasel? :: cAMP atau IP3
- [prinsip hormon] Apa akibat paparan hormon tinggi berkepanjangan? :: Reseptor berkurang
- [prinsip hormon] Apa arti kerja permisif antar hormon? :: Memungkinkan hormon lain
- [prinsip hormon] Apa waktu puncak sekresi kortisol harian? :: Pagi hari
- [prinsip hormon] Apa bahan baku semua hormon steroid? :: Kolesterol
- [hipotalamus dan hipofisis] Apa jalur darah hipotalamus ke hipofisis? :: Sistem porta
- [hipotalamus dan hipofisis] Apa dua hormon hipofisis bagian posterior? :: ADH dan oksitosin
- [hipotalamus dan hipofisis] Apa tempat pembuatan hormon ADH sebenarnya? :: Neuron hipotalamus
- [hipotalamus dan hipofisis] Apa pemicu utama pelepasan hormon ADH? :: Osmolalitas plasma naik
- [hipotalamus dan hipofisis] Apa saluran air yang dipasang ADH? :: Aquaporin-2
- [hipotalamus dan hipofisis] Apa reseptor ADH di duktus pengumpul? :: Reseptor V2
- [hipotalamus dan hipofisis] Apa ciri urin pada diabetes insipidus? :: Encer dan banyak
- [hipotalamus dan hipofisis] Apa tugas utama hormon prolaktin ibu? :: Produksi ASI
- [tiroid dan paratiroid] Apa enzim penyusun hormon tiroid utama? :: Tiroid peroksidase
- [tiroid dan paratiroid] Apa hormon tiroid yang lebih aktif? :: T3 (triiodotironin)
- [tiroid dan paratiroid] Apa hormon tiroid yang terbanyak dilepas? :: T4 (tiroksin)
- [tiroid dan paratiroid] Apa pola TSH pada hipotiroid primer? :: Tinggi
- [tiroid dan paratiroid] Apa pemicu utama pelepasan hormon paratiroid? :: Kalsium terion turun
- [tiroid dan paratiroid] Apa efek PTH pada fosfat ginjal? :: Membuang fosfat
- [tiroid dan paratiroid] Apa bentuk aktif vitamin D tubuh? :: Kalsitriol
- [tiroid dan paratiroid] Apa gejala saraf kalsium darah rendah? :: Kesemutan dan tetani
- [adrenal] Apa hormon zona glomerulosa korteks adrenal? :: Aldosteron
- [adrenal] Apa hormon zona fasikulata korteks adrenal? :: Kortisol
- [adrenal] Apa pengatur utama pelepasan hormon aldosteron? :: Angiotensin II dan kalium
- [adrenal] Apa efek aldosteron pada kalium darah? :: Menurunkan kalium
- [adrenal] Apa rantai sumbu pengatur hormon kortisol? :: CRH, ACTH, kortisol
- [adrenal] Apa risiko henti mendadak glukokortikoid lama? :: Krisis kekurangan kortisol
- [adrenal] Apa hasil utama medula kelenjar adrenal? :: Epinefrin
- [adrenal] Apa efek kortisol pada glukosa hati? :: Menambah pembentukan
- [pankreas endokrin] Apa sel pulau penghasil hormon insulin? :: Sel beta
- [pankreas endokrin] Apa sel pulau penghasil hormon glukagon? :: Sel alfa
- [pankreas endokrin] Apa penanda produksi insulin dari tubuh? :: Peptida C
- [pankreas endokrin] Apa kanal yang ditutup saat ATP naik? :: Kanal KATP
- [pankreas endokrin] Apa pengangkut glukosa yang bergantung insulin? :: GLUT4
- [pankreas endokrin] Apa organ sasaran utama hormon glukagon? :: Organ hati
- [pankreas endokrin] Apa efek insulin pada kalium darah? :: Memasukkan ke sel
- [pankreas endokrin] Apa obat penutup kanal KATP beta? :: Sulfonilurea
