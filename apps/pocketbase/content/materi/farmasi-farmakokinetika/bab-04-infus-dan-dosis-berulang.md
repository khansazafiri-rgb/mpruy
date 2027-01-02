<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan mengapa kadar naik dan mendatar pada infus kontinu.
- Menghitung kadar tunak, kadar pada waktu tertentu, dan kadar sesudah infus dihentikan.
- Merancang dosis muatan dan rumatan.
- Menghitung faktor akumulasi, puncak, palung, dan kadar rata-rata tunak.
- Menyesuaikan dosis dari kadar terukur pada keadaan tunak.

## Kasus pembuka

Tn. Bayu dirawat di ICU. Dokter meminta obat L, obat rekaan untuk latihan, mencapai kadar 10 mg/L secepat mungkin dan bertahan di sana. Data perkiraan untuknya: volume distribusi 30 L dan klirens 3 L/jam. Sehari kemudian fungsi organnya memburuk.

Ada tiga keputusan di sini: berapa dosis awal, berapa laju infus, dan apa yang harus diubah ketika keadaan pasien berubah. Semuanya dijawab dengan satu gagasan yang sama, yaitu keseimbangan antara obat yang masuk dan yang keluar.

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Masuk terus menerus", "d": "infus dan dosis berulang", "anak": [{"t": "Infus", "d": "laju tetap", "anak": [{"t": "Css"}, {"t": "4 t½"}]}, {"t": "Muatan", "d": "isi cepat", "anak": [{"t": "V"}, {"t": "R"}]}, {"t": "Ulang", "d": "menumpuk", "anak": [{"t": "R"}, {"t": "τ"}]}, {"t": "Naik turun", "d": "puncak palung", "anak": [{"t": "Cavg"}]}, {"t": "Rejimen", "d": "rancang", "anak": [{"t": "Titrasi"}]}]}}
```

Bab 1 membahas satu suntikan, bab 2 satu tablet. Pasien sungguhan hampir selalu menerima obat berkali-kali atau terus menerus. Obat baru datang sebelum yang lama habis, sehingga obat menumpuk. Menumpuk bukan berarti bahaya; itu bagaimana kadar sasaran dicapai. Yang penting adalah tahu kapan menumpuk berhenti dan pada kadar berapa.

Sepanjang bab ada satu pertanyaan yang diulang: pada saat ini, apakah obat yang masuk lebih banyak, sama, atau lebih sedikit daripada yang keluar? Bila lebih banyak, kadar naik. Bila sama, kadar tetap. Bila lebih sedikit, kadar turun. Semua rumus di bawah hanyalah cara menghitung jawaban itu dengan angka.

## Infus kontinu

Bayangkan bak dengan keran masuk yang dibuka tetap dan lubang di dasarnya. Lubang itu mengalirkan lebih cepat bila air makin tinggi. Permukaan naik sampai aliran keluar sama dengan aliran masuk, lalu berhenti naik. Tubuh pada infus berperilaku seperti itu.

```visual
{"id": "keran", "jenis": "skema", "judul": "Infus: ketuk tiap bagian", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 145\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"laju masuk tetap (mg/jam)\"><rect x=\"18\" y=\"40\" width=\"90\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"63.0\" y=\"60.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Infus</text><text x=\"63.0\" y=\"74.4\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">R0</text></g><path d=\"M110 63 L134 63\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"134,63 127.7,66.0 127.7,60.0\" fill=\"var(--muted)\"/><g data-tip=\"jumlah obat di tubuh naik sampai keluar menyamai masuk\"><ellipse cx=\"188\" cy=\"63\" rx=\"50\" ry=\"40\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"188\" y=\"60.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tubuh</text><text x=\"188\" y=\"74.4\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">V, C</text></g><path d=\"M240 63 L264 63\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"264,63 257.7,66.0 257.7,60.0\" fill=\"var(--muted)\"/><g data-tip=\"laju keluar membesar seiring kadar naik\"><rect x=\"266\" y=\"40\" width=\"78\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"305.0\" y=\"60.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Keluar</text><text x=\"305.0\" y=\"74.4\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">CL x C</text></g><text x=\"180\" y=\"128.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tunak: R0 = CL x Css</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Masuk tetap, keluar membesar"]}, {"judul": "Masuk", "svg": "<svg viewBox=\"0 0 360 145\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"laju masuk tetap (mg/jam)\"><rect x=\"18\" y=\"40\" width=\"90\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"63.0\" y=\"60.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Infus</text><text x=\"63.0\" y=\"74.4\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">R0</text></g><path d=\"M110 63 L134 63\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"134,63 127.7,66.0 127.7,60.0\" fill=\"var(--muted)\"/><g data-tip=\"jumlah obat di tubuh naik sampai keluar menyamai masuk\"><ellipse cx=\"188\" cy=\"63\" rx=\"50\" ry=\"40\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"188\" y=\"60.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tubuh</text><text x=\"188\" y=\"74.4\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">V, C</text></g><path d=\"M240 63 L264 63\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"264,63 257.7,66.0 257.7,60.0\" fill=\"var(--muted)\"/><g data-tip=\"laju keluar membesar seiring kadar naik\"><rect x=\"266\" y=\"40\" width=\"78\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"305.0\" y=\"60.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Keluar</text><text x=\"305.0\" y=\"74.4\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">CL x C</text></g><text x=\"180\" y=\"128.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tunak: R0 = CL x Css</text></svg>", "tab": "Masuk", "nada": "good", "butir": ["R0 ditentukan pompa infus"]}, {"judul": "Tubuh", "svg": "<svg viewBox=\"0 0 360 145\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"laju masuk tetap (mg/jam)\"><rect x=\"18\" y=\"40\" width=\"90\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"63.0\" y=\"60.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Infus</text><text x=\"63.0\" y=\"74.4\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">R0</text></g><path d=\"M110 63 L134 63\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"134,63 127.7,66.0 127.7,60.0\" fill=\"var(--muted)\"/><g data-tip=\"jumlah obat di tubuh naik sampai keluar menyamai masuk\"><ellipse cx=\"188\" cy=\"63\" rx=\"50\" ry=\"40\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"188\" y=\"60.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tubuh</text><text x=\"188\" y=\"74.4\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">V, C</text></g><path d=\"M240 63 L264 63\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"264,63 257.7,66.0 257.7,60.0\" fill=\"var(--muted)\"/><g data-tip=\"laju keluar membesar seiring kadar naik\"><rect x=\"266\" y=\"40\" width=\"78\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"305.0\" y=\"60.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Keluar</text><text x=\"305.0\" y=\"74.4\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">CL x C</text></g><text x=\"180\" y=\"128.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tunak: R0 = CL x Css</text></svg>", "tab": "Tubuh", "nada": "warn", "butir": ["Menumpuk selama masuk > keluar"]}, {"judul": "Keluar", "svg": "<svg viewBox=\"0 0 360 145\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"laju masuk tetap (mg/jam)\"><rect x=\"18\" y=\"40\" width=\"90\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"63.0\" y=\"60.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Infus</text><text x=\"63.0\" y=\"74.4\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">R0</text></g><path d=\"M110 63 L134 63\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"134,63 127.7,66.0 127.7,60.0\" fill=\"var(--muted)\"/><g data-tip=\"jumlah obat di tubuh naik sampai keluar menyamai masuk\"><ellipse cx=\"188\" cy=\"63\" rx=\"50\" ry=\"40\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"188\" y=\"60.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tubuh</text><text x=\"188\" y=\"74.4\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">V, C</text></g><path d=\"M240 63 L264 63\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"264,63 257.7,66.0 257.7,60.0\" fill=\"var(--muted)\"/><g data-tip=\"laju keluar membesar seiring kadar naik\"><rect x=\"266\" y=\"40\" width=\"78\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"305.0\" y=\"60.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Keluar</text><text x=\"305.0\" y=\"74.4\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">CL x C</text></g><text x=\"180\" y=\"128.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tunak: R0 = CL x Css</text></svg>", "tab": "Keluar", "nada": "bad", "butir": ["Sebanding dengan kadar"]}]}
```

Laju masuk disebut R0, dalam mg per jam. Laju keluar adalah CL x C. Pada **keadaan tunak** keduanya sama, sehingga **Css = R0 / CL**. Rumus ini tidak memuat volume distribusi. Volume menentukan berapa banyak obat yang tersimpan di tubuh saat tunak, tetapi bukan setinggi apa kadarnya.

Jumlah obat di tubuh pada tunak adalah Css x V. Karena itu dua pasien dengan klirens sama tetapi volume berbeda mempunyai Css yang sama pada laju yang sama, tetapi menyimpan jumlah obat yang berbeda. Pasien dengan V lebih besar juga lebih lama mencapai tunak, karena t½ = 0,693 x V / CL menjadi lebih panjang.

Kita dapat memakai rumus itu terbalik. Dari kadar tunak yang terukur, klirens pasien = R0 / Css. Ini cara praktis memperkirakan klirens di ruang rawat: infus berjalan cukup lama, satu sampel diambil, lalu klirens dihitung. Syaratnya infus tidak pernah terhenti dan pompa berjalan sesuai catatan.

Sebelum tunak, kadar mengikuti C(t) = (R0 / CL) x (1 - e^(-kt)). Suku dalam kurung adalah fraksi dari Css yang sudah tercapai. Ia hanya bergantung pada k, atau pada jumlah waktu paruh yang sudah lewat.

```visual
{"id": "persen", "jenis": "tahap", "judul": "Kenaikan menuju tunak", "tahap": [{"label": "1 t½", "judul": "50% Css", "nada": "info", "butir": ["separuh jalan"]}, {"label": "2 t½", "judul": "75% Css", "nada": "info", "butir": [""]}, {"label": "3 t½", "judul": "87,5% Css", "nada": "warn", "butir": [""]}, {"label": "4 t½", "judul": "93,75% Css", "nada": "good", "butir": ["praktis tunak"]}, {"label": "5 t½", "judul": "96,9% Css", "nada": "good", "butir": ["hampir penuh"]}]}
```

Katzung merumuskan aturan praktis: sesudah sekitar empat waktu paruh, kadar sudah melampaui 90 persen kadar tunak. Waktu yang diperlukan ditentukan t½ saja, sedangkan besarnya laju menentukan tinggi Css.

```visual
{"id": "ubahr", "jenis": "banding", "judul": "Yang berubah bila laju digandakan", "baris": ["Css", "Waktu mencapai tunak"], "panel": [{"judul": "R0 dua kali", "nilai": ["dua kali", "sama"], "nada": "good"}, {"judul": "CL separuh", "nilai": ["dua kali", "dua kali lebih lama"], "nada": "bad"}]}
```

Contoh: CL 4 L/jam, V 40 L, infus 40 mg/jam. Css 10 mg/L. t½ = 0,693 x 40 / 4, sekitar 6,9 jam. Sesudah 7 jam kadar kira-kira separuh Css, sekitar 5 mg/L, dan sesudah 28 jam sekitar 94 persen.

```visual
{"id": "kinf", "jenis": "kalkulator", "judul": "Kalkulator infus kontinu", "input": [{"k": "R", "l": "Laju infus", "v": 40, "u": "mg/jam"}, {"k": "cl", "l": "Klirens", "v": 4, "u": "L/jam"}, {"k": "V", "l": "Volume distribusi", "v": 40, "u": "L"}, {"k": "t", "l": "Waktu sejak mulai", "v": 7, "u": "jam"}], "langkah": [{"k": "css", "l": "Css", "f": "R/cl", "u": "mg/L"}], "hasil": {"l": "Kadar saat itu", "f": "css*(1-pow(2.718282,0-cl/V*t))", "u": "mg/L", "catatan": "Css = R0 dibagi CL."}, "contoh": [{"nama": "lebih lama", "nilai": {"t": 28}}]}
```

```visual
{"id": "simin", "jenis": "simulasi", "model": "infus", "judul": "Coba hentikan infus pada waktu berbeda"}
```

Ketika infus dihentikan, tidak ada lagi yang masuk, sehingga kadar turun seperti setelah bolus. Ambil kadar pada saat henti, lalu kalikan e^(-kt'), dengan t' waktu sejak henti. Bila infus belum mencapai tunak saat dihentikan, pakai kadar yang benar-benar tercapai, bukan Css.

```visual
{"id": "stop", "jenis": "alur", "judul": "Saat infus dihentikan", "langkah": [{"t": "Kadar saat stop", "d": "C(T)", "nada": "info"}, {"t": "Mulai peluruhan", "d": "t' dihitung dari stop", "nada": "warn"}, {"t": "C = C(T) e^(-k t')", "d": "seperti bolus", "nada": "good"}]}
```

Contoh: kadar saat henti 8 mg/L dan t½ 4 jam. Delapan jam kemudian tersisa dua kali separuh, yaitu 2 mg/L.

> [!warning] Jangan memakai Css sebelum waktunya
> Kadar yang diambil pada satu waktu paruh baru separuh dari kadar tunak. Menaikkan laju berdasarkan angka itu akan membawa kadar akhir dua kali terlalu tinggi.

Contoh pasien: seorang perawat melaporkan pompa sempat berhenti dua jam tanpa disadari. Kadar yang diambil sesudahnya akan lebih rendah daripada Css sebenarnya. Menghitung klirens dari angka itu akan menghasilkan klirens yang tampak terlalu besar, dan menaikkan laju berdasarkan hasil itu berbahaya. Karena itu catatan pemberian selalu dibaca sebelum angka laboratorium ditafsirkan.

## Dosis muatan dan rumatan

Infus saja membutuhkan waktu. Untuk obat berwaktu paruh panjang, menunggu empat waktu paruh bisa berarti berhari-hari. **Dosis muatan** mengisi volume distribusi sekaligus, sehingga kadar segera berada di sasaran: LD = V x C target. Katzung mencontohkan teofilin: 35 L x 10 mg/L = 350 mg pada orang 70 kg.

```visual
{"id": "muatan", "jenis": "kurva", "judul": "Dengan dan tanpa muatan", "kualitatif": true, "x": {"min": 0, "max": 24, "label": "Waktu (jam)"}, "y": {"min": 0, "max": 100, "label": "Kadar (% target)"}, "seri": [{"nama": "Tanpa muatan", "nada": "bad", "titik": [[0, 0], [4, 50], [8, 75], [12, 88], [16, 94], [24, 98]]}, {"nama": "Muatan pas + infus", "nada": "good", "titik": [[0, 100], [8, 100], [16, 100], [24, 100]]}]}
```

Sesudah muatan, laju rumatan mengganti obat yang dibuang: R0 = CL x C target. Kalau muatan pas, kurva langsung mendatar. Bila muatan terlalu kecil, kadar naik perlahan ke sasaran; bila terlalu besar, kadar turun perlahan ke sasaran. Keadaan akhir tetap ditentukan oleh laju rumatan.

```visual
{"id": "kldose", "jenis": "kalkulator", "judul": "Kalkulator muatan dan rumatan", "input": [{"k": "V", "l": "Volume distribusi", "v": 30, "u": "L"}, {"k": "cl", "l": "Klirens", "v": 3, "u": "L/jam"}, {"k": "C", "l": "Kadar target", "v": 10, "u": "mg/L"}, {"k": "F", "l": "Bioavailabilitas", "v": 1, "u": ""}], "langkah": [{"k": "ld", "l": "Dosis muatan", "f": "V*C/F", "u": "mg"}], "hasil": {"l": "Laju rumatan", "f": "cl*C/F", "u": "mg/jam", "catatan": "Muatan mengisi V; rumatan mengganti CL."}, "contoh": [{"nama": "target naik", "nilai": {"C": 20}}]}
```

Pada bolus berulang, dosis muatan dapat dihitung dari dosis rumatan: LD = Drumatan x R, dengan R faktor akumulasi yang dibahas sebentar lagi. Untuk interval sama dengan waktu paruh, R = 2, sehingga muatan dua kali dosis rumatan.

Pemberian muatan yang cepat bisa berbahaya bila obat belum tersebar ke jaringan, karena kadar plasma sementara jauh lebih tinggi daripada sasaran. Karena itu muatan sering diberikan pelan atau dibagi. Bila pasien sudah menerima obat itu sebelumnya, hitung dari selisih kadar, bukan dari nol.

> [!klinis] Dua angka, dua parameter
> Muatan memakai V dan rumatan memakai CL. Saat ginjal atau hati memburuk, yang pertama sering tetap dan yang kedua harus turun.

Muatan juga bukan kewajiban. Bila obat berwaktu paruh pendek, sasaran tercapai dalam beberapa jam tanpa muatan, sehingga manfaatnya kecil sedangkan risikonya tetap ada. Bila obat mempunyai efek samping yang berkurang dengan kenaikan perlahan, misalnya beberapa obat susunan saraf, dosis justru dinaikkan bertahap. Keputusan memberi muatan mempertimbangkan kegawatan, waktu paruh, dan keamanan puncak.

Contoh pasien: pasien dengan gagal ginjal mendapat antibiotik yang dibuang ginjal. Dosis pertama tetap penuh agar kadar efektif tercapai segera, lalu dosis berikutnya dikurangi atau jaraknya dipanjangkan. Mengurangi dosis pertama hanya karena ginjal lemah dapat menunda efek pada infeksi berat.

## Akumulasi pada dosis berulang

Sekarang obat diberikan sebagai dosis terpisah tiap τ jam. Saat dosis kedua datang, masih ada sisa dosis pertama. Setelah banyak dosis, sisa yang menumpuk mencapai nilai tetap: jumlah yang hilang selama satu interval sama dengan satu dosis.

```visual
{"id": "gerigi", "jenis": "skema", "judul": "Dosis berulang: ketuk puncaknya", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 180\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M40 10 L40 140 L345 140\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M40 140 L40.0 87.8 L46.2 92.2 L52.5 96.1 L58.7 99.8 L65.0 103.1 L71.2 106.2 L77.5 109.0 L83.7 111.5 L90.0 113.9 L90.0 61.7 L96.2 68.2 L102.5 74.2 L108.7 79.6 L115.0 84.6 L121.2 89.2 L127.5 93.4 L133.7 97.3 L139.9 100.8 L140.0 48.7 L146.2 56.3 L152.5 63.2 L158.7 69.6 L165.0 75.4 L171.2 80.8 L177.5 85.7 L183.7 90.2 L190.0 94.3 L190.0 42.2 L196.2 50.3 L202.5 57.7 L208.7 64.5 L215.0 70.8 L221.2 76.5 L227.5 81.8 L233.7 86.6 L239.9 91.1 L240.0 38.9 L246.2 47.3 L252.5 55.0 L258.7 62.0 L265.0 68.5 L271.2 74.4 L277.5 79.9 L283.7 84.8 L289.9 89.4 L290.0 37.3 L296.2 45.8 L302.5 53.6 L308.7 60.8 L315.0 67.3 L321.2 73.4 L327.5 78.9 L333.7 84.0 L339.9 88.6\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"190\" y=\"168.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">waktu (jam), dosis tiap 8 jam</text><text x=\"40.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">0</text><text x=\"90.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">8</text><text x=\"140.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">16</text><text x=\"190.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">24</text><text x=\"240.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">32</text><text x=\"290.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">40</text><g data-tip=\"dosis pertama: puncak 1,0\"><circle cx=\"40.0\" cy=\"87.8\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"puncak ketiga: 1,75, belum tunak\"><circle cx=\"140.0\" cy=\"48.7\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"hampir tunak: puncak mendekati 2,0\"><circle cx=\"290.0\" cy=\"37.3\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g></svg>", "tab": "Semua", "nada": "info", "butir": ["Puncak naik lalu mendatar"]}, {"judul": "Awal", "svg": "<svg viewBox=\"0 0 360 180\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M40 10 L40 140 L345 140\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M40 140 L40.0 87.8 L46.2 92.2 L52.5 96.1 L58.7 99.8 L65.0 103.1 L71.2 106.2 L77.5 109.0 L83.7 111.5 L90.0 113.9 L90.0 61.7 L96.2 68.2 L102.5 74.2 L108.7 79.6 L115.0 84.6 L121.2 89.2 L127.5 93.4 L133.7 97.3 L139.9 100.8 L140.0 48.7 L146.2 56.3 L152.5 63.2 L158.7 69.6 L165.0 75.4 L171.2 80.8 L177.5 85.7 L183.7 90.2 L190.0 94.3 L190.0 42.2 L196.2 50.3 L202.5 57.7 L208.7 64.5 L215.0 70.8 L221.2 76.5 L227.5 81.8 L233.7 86.6 L239.9 91.1 L240.0 38.9 L246.2 47.3 L252.5 55.0 L258.7 62.0 L265.0 68.5 L271.2 74.4 L277.5 79.9 L283.7 84.8 L289.9 89.4 L290.0 37.3 L296.2 45.8 L302.5 53.6 L308.7 60.8 L315.0 67.3 L321.2 73.4 L327.5 78.9 L333.7 84.0 L339.9 88.6\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"190\" y=\"168.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">waktu (jam), dosis tiap 8 jam</text><text x=\"40.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">0</text><text x=\"90.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">8</text><text x=\"140.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">16</text><text x=\"190.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">24</text><text x=\"240.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">32</text><text x=\"290.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">40</text><g data-tip=\"dosis pertama: puncak 1,0\"><circle cx=\"40.0\" cy=\"87.8\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"3\"/></g><g data-tip=\"puncak ketiga: 1,75, belum tunak\"><circle cx=\"140.0\" cy=\"48.7\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"hampir tunak: puncak mendekati 2,0\"><circle cx=\"290.0\" cy=\"37.3\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g></svg>", "tab": "Awal", "nada": "good", "butir": ["Belum ada sisa"]}, {"judul": "Tengah", "svg": "<svg viewBox=\"0 0 360 180\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M40 10 L40 140 L345 140\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M40 140 L40.0 87.8 L46.2 92.2 L52.5 96.1 L58.7 99.8 L65.0 103.1 L71.2 106.2 L77.5 109.0 L83.7 111.5 L90.0 113.9 L90.0 61.7 L96.2 68.2 L102.5 74.2 L108.7 79.6 L115.0 84.6 L121.2 89.2 L127.5 93.4 L133.7 97.3 L139.9 100.8 L140.0 48.7 L146.2 56.3 L152.5 63.2 L158.7 69.6 L165.0 75.4 L171.2 80.8 L177.5 85.7 L183.7 90.2 L190.0 94.3 L190.0 42.2 L196.2 50.3 L202.5 57.7 L208.7 64.5 L215.0 70.8 L221.2 76.5 L227.5 81.8 L233.7 86.6 L239.9 91.1 L240.0 38.9 L246.2 47.3 L252.5 55.0 L258.7 62.0 L265.0 68.5 L271.2 74.4 L277.5 79.9 L283.7 84.8 L289.9 89.4 L290.0 37.3 L296.2 45.8 L302.5 53.6 L308.7 60.8 L315.0 67.3 L321.2 73.4 L327.5 78.9 L333.7 84.0 L339.9 88.6\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"190\" y=\"168.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">waktu (jam), dosis tiap 8 jam</text><text x=\"40.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">0</text><text x=\"90.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">8</text><text x=\"140.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">16</text><text x=\"190.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">24</text><text x=\"240.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">32</text><text x=\"290.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">40</text><g data-tip=\"dosis pertama: puncak 1,0\"><circle cx=\"40.0\" cy=\"87.8\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"puncak ketiga: 1,75, belum tunak\"><circle cx=\"140.0\" cy=\"48.7\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"3\"/></g><g data-tip=\"hampir tunak: puncak mendekati 2,0\"><circle cx=\"290.0\" cy=\"37.3\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g></svg>", "tab": "Tengah", "nada": "warn", "butir": ["Sisa menumpuk"]}, {"judul": "Tunak", "svg": "<svg viewBox=\"0 0 360 180\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M40 10 L40 140 L345 140\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M40 140 L40.0 87.8 L46.2 92.2 L52.5 96.1 L58.7 99.8 L65.0 103.1 L71.2 106.2 L77.5 109.0 L83.7 111.5 L90.0 113.9 L90.0 61.7 L96.2 68.2 L102.5 74.2 L108.7 79.6 L115.0 84.6 L121.2 89.2 L127.5 93.4 L133.7 97.3 L139.9 100.8 L140.0 48.7 L146.2 56.3 L152.5 63.2 L158.7 69.6 L165.0 75.4 L171.2 80.8 L177.5 85.7 L183.7 90.2 L190.0 94.3 L190.0 42.2 L196.2 50.3 L202.5 57.7 L208.7 64.5 L215.0 70.8 L221.2 76.5 L227.5 81.8 L233.7 86.6 L239.9 91.1 L240.0 38.9 L246.2 47.3 L252.5 55.0 L258.7 62.0 L265.0 68.5 L271.2 74.4 L277.5 79.9 L283.7 84.8 L289.9 89.4 L290.0 37.3 L296.2 45.8 L302.5 53.6 L308.7 60.8 L315.0 67.3 L321.2 73.4 L327.5 78.9 L333.7 84.0 L339.9 88.6\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"190\" y=\"168.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">waktu (jam), dosis tiap 8 jam</text><text x=\"40.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">0</text><text x=\"90.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">8</text><text x=\"140.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">16</text><text x=\"190.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">24</text><text x=\"240.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">32</text><text x=\"290.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">40</text><g data-tip=\"dosis pertama: puncak 1,0\"><circle cx=\"40.0\" cy=\"87.8\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"puncak ketiga: 1,75, belum tunak\"><circle cx=\"140.0\" cy=\"48.7\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"hampir tunak: puncak mendekati 2,0\"><circle cx=\"290.0\" cy=\"37.3\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"3\"/></g></svg>", "tab": "Tunak", "nada": "bad", "butir": ["Masuk tiap interval = keluar"]}]}
```

**Faktor akumulasi R** = 1 / (1 - e^(-kτ)). Penyebutnya adalah fraksi yang hilang dalam satu interval. Puncak tunak = puncak dosis pertama x R, dan palung tunak = puncak tunak x e^(-kτ).

```visual
{"id": "akum", "jenis": "zona", "judul": "Faktor akumulasi R = 1/(1 - e^(-k τ))", "zona": [{"t": "τ ≥ 4 t½", "sub": "R mendekati 1", "nada": "good", "butir": ["hampir tidak menumpuk"]}, {"t": "τ = t½", "sub": "R = 2", "nada": "warn", "butir": ["puncak tunak dua kali dosis tunggal"]}, {"t": "τ jauh < t½", "sub": "R besar", "nada": "bad", "butir": ["menumpuk banyak"]}]}
```

Katzung menyatakan bahwa bila interval lebih pendek daripada sekitar empat waktu paruh, akumulasi sudah dapat terdeteksi. Perlu dicatat, waktu untuk mencapai tunak tetap sekitar empat sampai lima waktu paruh, tidak bergantung pada interval.

```visual
{"id": "simdosis", "jenis": "simulasi", "model": "multidosis", "judul": "Coba ubah t½ dan interval"}
```

```visual
{"id": "kR", "jenis": "kalkulator", "judul": "Kalkulator akumulasi", "input": [{"k": "th", "l": "Waktu paruh", "v": 8, "u": "jam"}, {"k": "tau", "l": "Interval", "v": 8, "u": "jam"}, {"k": "C1", "l": "Puncak dosis pertama", "v": 10, "u": "mg/L"}], "langkah": [{"k": "R", "l": "Faktor akumulasi", "f": "1/(1-pow(2.718282,0-0.693/th*tau))", "u": ""}, {"k": "pk", "l": "Puncak tunak", "f": "C1*R", "u": "mg/L"}], "hasil": {"l": "Palung tunak", "f": "C1*R*pow(2.718282,0-0.693/th*tau)", "u": "mg/L", "catatan": "Puncak tunak = C1 x R."}, "contoh": [{"nama": "interval 24 jam", "nilai": {"tau": 24}}]}
```

Contoh: puncak dosis pertama 10 mg/L, t½ 8 jam, interval 8 jam. R = 1 / (1 - 0,5) = 2. Puncak tunak 20 mg/L dan palung 10 mg/L.

Perhatikan juga apa yang terjadi bila dosis terlewat pada keadaan tunak. Kadar turun selama dua interval, lalu dosis berikutnya tidak cukup untuk kembali ke puncak semula. Dibutuhkan beberapa dosis lagi untuk pulih. Menggandakan dosis berikutnya tanpa perhitungan bisa melampaui batas aman pada obat berindeks terapi sempit.

Faktor akumulasi juga menolong membaca klirens yang berubah. Bila fungsi ginjal turun sehingga t½ naik dari 8 menjadi 16 jam, sementara interval tetap 8 jam, fraksi yang hilang per interval turun dari 0,5 menjadi sekitar 0,29. R naik dari 2 menjadi 3,4. Dosis yang sama sekarang menghasilkan puncak yang jauh lebih tinggi, dan kadar baru itu memerlukan waktu lebih lama untuk muncul.

Contoh pasien: pasien lanjut usia merasa baik pada hari pertama sampai ketiga, lalu mengantuk berat pada hari kelima. Obatnya berwaktu paruh panjang, jadi penumpukan memang belum selesai pada hari-hari awal. Keluhan yang muncul belakangan tidak boleh langsung dianggap sebagai masalah baru yang tidak berkaitan.

## Fluktuasi dan kadar rata-rata

Kadar rata-rata tunak adalah luas satu interval dibagi panjang interval. Hasilnya **Cavg = F x D / (CL x τ)**. Artinya kadar rata-rata bergantung pada dosis per satuan waktu dan klirens, bukan pada volume.

```visual
{"id": "kavg", "jenis": "kalkulator", "judul": "Kalkulator kadar rata-rata tunak", "input": [{"k": "D", "l": "Dosis per kali", "v": 300, "u": "mg"}, {"k": "F", "l": "Bioavailabilitas", "v": 1, "u": ""}, {"k": "cl", "l": "Klirens", "v": 5, "u": "L/jam"}, {"k": "tau", "l": "Interval", "v": 12, "u": "jam"}], "langkah": [], "hasil": {"l": "Kadar rata-rata", "f": "F*D/(cl*tau)", "u": "mg/L", "catatan": "Tidak bergantung V."}, "contoh": [{"nama": "interval 8 jam", "nilai": {"tau": 8}}]}
```

Dua rejimen dengan dosis harian sama memberi Cavg sama. Bedanya ada pada naik turunnya kadar. Dosis besar jarang membuat puncak tinggi dan palung rendah, sedangkan dosis kecil sering membuat kurva lebih rata.

```visual
{"id": "fluk", "jenis": "banding", "judul": "Interval pendek dan panjang, total harian sama", "baris": ["Puncak", "Palung", "Rata-rata"], "panel": [{"judul": "Dosis kecil sering", "nilai": ["rendah", "tinggi", "sama"], "nada": "good"}, {"judul": "Dosis besar jarang", "nilai": ["tinggi", "rendah", "sama"], "nada": "bad"}]}
```

Besar fluktuasi terutama ditentukan τ dibandingkan t½. Perbandingan puncak terhadap palung pada tunak adalah e^(kτ). Bila τ = t½, puncak dua kali palung. Bila τ = 3 t½, puncak delapan kali palung. Obat berindeks terapi sempit butuh puncak di bawah batas toksik dan palung di atas batas efektif, sehingga interval dibatasi oleh jendela itu. Interval terpanjang yang masih muat adalah τ = ln(Cmax/Cmin) / k.

Sebagian obat justru memanfaatkan puncak tinggi dengan interval panjang, sementara obat lain memerlukan kadar di atas ambang selama mungkin. Itu urusan hubungan kadar dan efek, dan menentukan mana yang dicari sebelum memilih interval.

Bayangkan dua rejimen dengan 600 mg per hari: 600 mg sekali sehari atau 200 mg tiap 8 jam. Kadar rata-ratanya sama. Pada rejimen pertama puncak jauh lebih tinggi dan palung jauh lebih rendah. Bila efek samping obat terkait puncak, rejimen kedua lebih nyaman. Bila kepatuhan yang menjadi masalah, rejimen pertama lebih mudah dijalani, asalkan puncaknya aman dan palungnya masih cukup.

Contoh interval terpanjang: batas atas 20 mg/L, batas bawah 5 mg/L, dan k 0,1 per jam. Perbandingannya 4, ln 4 = 1,386, sehingga interval maksimal 13,9 jam. Di lapangan dibulatkan ke bawah menjadi 12 jam agar tetap di dalam jendela.

## Rejimen intermiten dan titrasi

Banyak obat diberikan sebagai infus singkat berulang, misalnya selama 1 jam tiap 8 jam. Kadar naik selama infus, puncak tercapai di akhir infus, lalu turun selama τ - T.

```visual
{"id": "intermiten", "jenis": "tahap", "judul": "Infus berkala", "tahap": [{"label": "Infus", "judul": "T jam", "nada": "info", "butir": ["kadar naik"]}, {"label": "Henti", "judul": "puncak di akhir infus", "nada": "warn", "butir": ["sampel setelah distribusi"]}, {"label": "Turun", "judul": "τ - T jam", "nada": "good", "butir": ["peluruhan"]}, {"label": "Ulang", "judul": "dosis berikutnya", "nada": "info", "butir": ["palung tepat sebelumnya"]}]}
```

Pada tunak, puncak di akhir infus = (R0 / CL) x (1 - e^(-kT)) / (1 - e^(-kτ)), dan palung = puncak x e^(-k(τ - T)). Bila T jauh lebih pendek daripada t½, hasilnya mendekati bolus. Sampel puncak biasanya diambil beberapa saat setelah infus selesai agar distribusi tidak mengganggu.

```visual
{"id": "sampel", "jenis": "banding", "judul": "Waktu sampel pemantauan", "baris": ["Kapan", "Mengukur"], "panel": [{"judul": "Puncak", "nilai": ["sesudah distribusi selesai", "efek dan risiko puncak"], "nada": "warn"}, {"judul": "Palung", "nilai": ["tepat sebelum dosis berikut", "paparan minimum dan penumpukan"], "nada": "good"}]}
```

**Titrasi** adalah menyesuaikan dosis berdasarkan respons atau kadar. Pada kinetika linear dan keadaan tunak, kadar sebanding dengan dosis per hari, sehingga D baru = D lama x C target / C terukur. Syaratnya tiga: sampel benar waktunya, keadaan sudah tunak, dan klirens tidak sedang berubah.

```visual
{"id": "titrasi", "jenis": "alur", "judul": "Titrasi pada kinetika linear", "langkah": [{"t": "Kadar tunak", "d": "ukur C lama", "nada": "info"}, {"t": "Target", "d": "tentukan C baru", "nada": "info"}, {"t": "Dosis baru", "d": "D x C target / C ukur", "nada": "good"}, {"t": "Tunggu 4 t½", "d": "ukur lagi", "nada": "warn"}]}
```

```visual
{"id": "ktit", "jenis": "kalkulator", "judul": "Kalkulator titrasi", "input": [{"k": "D", "l": "Dosis sekarang", "v": 200, "u": "mg"}, {"k": "cm", "l": "Kadar tunak terukur", "v": 6, "u": "mg/L"}, {"k": "ct", "l": "Kadar tunak target", "v": 9, "u": "mg/L"}], "langkah": [], "hasil": {"l": "Dosis baru", "f": "D*ct/cm", "u": "mg", "catatan": "Hanya untuk kinetika linear dan keadaan tunak."}, "contoh": [{"nama": "kadar terlalu tinggi", "nilai": {"cm": 12}}]}
```

Contoh: dosis 200 mg memberi kadar tunak 6 mg/L, sasaran 9 mg/L. Dosis baru 300 mg. Sesudah diubah, tunggu lagi sekitar empat waktu paruh sebelum mengukur. Aturan proporsi tidak berlaku pada obat berkinetika jenuh seperti fenitoin, yang dibahas pada Bab 5.

Contoh infus berkala: R0 = 500 mg/jam selama 1 jam, CL 5 L/jam, k 0,1 per jam, interval 12 jam. R0/CL = 100 mg/L. Bagian atas 1 - e^(-0,1) = 0,095, bagian bawah 1 - e^(-1,2) = 0,70. Puncak tunak sekitar 13,6 mg/L, dan palung = 13,6 x e^(-1,1), sekitar 4,5 mg/L. Angka ini hanya contoh hitungan, bukan sasaran obat tertentu.

Dalam titrasi, jangan menaikkan dosis berulang kali sebelum hasil yang lama terlihat. Kenaikan bertumpuk adalah cara paling sering orang melampaui sasaran: hari pertama dinaikkan karena kadar rendah, hari kedua dinaikkan lagi karena masih rendah, lalu hari keempat kadar muncul jauh di atas batas.

## Penerapan: kembali ke Tn. Bayu

V 30 L dan target 10 mg/L berarti muatan 300 mg. CL 3 L/jam berarti laju rumatan 30 mg/jam. Waktu paruhnya 0,693 x 30 / 3, sekitar 6,9 jam. Tanpa muatan, kadar baru mendekati 94 persen sasaran sesudah sekitar 28 jam.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: Tn. Bayu di ICU", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Obat L (rekaan): V 30 L, CL 3 L/jam, target 10 mg/L. Ingin target segera. Apa rencananya?", "opsi": [{"t": "Muatan 300 mg lalu infus 30 mg/jam", "ke": "b"}, {"t": "Infus 30 mg/jam saja", "ke": "x1"}, {"t": "Infus 300 mg/jam terus", "ke": "x2"}]}, "x1": {"hasil": "Terlalu lambat", "alasan": "t½ 6,9 jam, jadi perlu lebih dari satu hari untuk mendekati target.", "nada": "bad"}, "x2": {"hasil": "Berbahaya", "alasan": "Css akan menjadi 100 mg/L, sepuluh kali target.", "nada": "bad"}, "b": {"tanya": "Klirens turun menjadi 1,5 L/jam. Apa yang diubah?", "opsi": [{"t": "Laju menjadi 15 mg/jam", "ke": "c"}, {"t": "Muatan dipotong separuh saja", "ke": "x3"}, {"t": "Tidak ada", "ke": "x4"}]}, "x3": {"hasil": "Keliru", "alasan": "Muatan bergantung V, bukan klirens.", "nada": "bad"}, "x4": {"hasil": "Keliru", "alasan": "Css akan menjadi 20 mg/L bila laju tetap.", "nada": "bad"}, "c": {"hasil": "Laju 15 mg/jam, pantau ulang", "alasan": "Css kembali 10 mg/L, dicapai lebih lambat karena t½ kini dua kali lipat.", "nada": "good"}}}
```

Ketika klirens turun menjadi 1,5 L/jam, laju harus diturunkan menjadi 15 mg/jam. Karena t½ kini sekitar 14 jam, keadaan tunak baru dicapai lebih lama, sehingga pemantauan perlu dijadwalkan ulang. Muatan tidak perlu diulang hanya karena klirens berubah.

```visual
{"id": "algoritma", "jenis": "pohon", "judul": "Algoritma: kadar pemantauan tak sesuai", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Sampel diambil pada keadaan tunak (≥ 4 t½)?", "opsi": [{"t": "Belum", "ke": "b"}, {"t": "Ya", "ke": "c"}]}, "b": {"hasil": "Tunggu atau hitung dengan model", "alasan": "Kadar sebelum tunak meremehkan hasil akhir.", "nada": "warn"}, "c": {"tanya": "Waktu sampel dan waktu dosis tercatat benar?", "opsi": [{"t": "Tidak", "ke": "d"}, {"t": "Ya", "ke": "e"}]}, "d": {"hasil": "Ulang pengambilan", "alasan": "Palung yang diambil salah waktu menyesatkan.", "nada": "bad"}, "e": {"tanya": "Kinetika linear dan fungsi organ stabil?", "opsi": [{"t": "Ya", "ke": "f"}, {"t": "Tidak", "ke": "g"}]}, "f": {"hasil": "Titrasi proporsional", "alasan": "Ubah dosis sebanding, lalu pantau ulang.", "nada": "good"}, "g": {"hasil": "Hitung ulang parameter", "alasan": "Proporsi tidak berlaku; pakai parameter pasien terbaru.", "nada": "info"}}}
```

## Sudut Dokter

Dokter menetapkan sasaran dan menimbang seberapa cepat kadar harus dicapai. Pada keadaan gawat, muatan memberi waktu; pada keadaan tenang, titrasi pelan lebih aman. Ketika pasien membaik atau memburuk, klirens ikut berubah, dan rejimen hari kemarin tidak lagi otomatis tepat.

```visual
{"id": "pasang", "jenis": "pasangan", "judul": "Pasangkan", "pasangan": [{"a": "R0", "b": "laju masuk infus"}, {"a": "Css", "b": "kadar saat masuk sama dengan keluar"}, {"a": "τ", "b": "jarak antar dosis"}, {"a": "R", "b": "faktor akumulasi"}, {"a": "Palung", "b": "kadar tepat sebelum dosis berikutnya"}, {"a": "Muatan", "b": "dosis awal untuk mengisi V"}]}
```

Dokter juga membaca gejala dalam konteks waktu. Toksisitas yang muncul sehari setelah dosis dinaikkan bisa jadi hasil penumpukan yang baru selesai, bukan dari dosis terakhir saja.

Pertimbangan dokter juga mencakup apa yang terjadi bila obat dihentikan. Obat berwaktu paruh panjang masih bekerja berhari-hari setelah dosis terakhir, sehingga efek samping tidak hilang segera dan obat lain yang berinteraksi perlu diwaspadai selama masa itu. Obat berwaktu paruh pendek hilang cepat, sehingga gejala dapat muncul kembali dalam hitungan jam.

## Sudut Apoteker

Apoteker memeriksa hitungan muatan, laju pompa, konsentrasi larutan, dan satuan. Laju dalam mg/jam harus diubah ke mL/jam dengan konsentrasi kantong infus: mL/jam = mg/jam dibagi mg/mL. Apoteker juga mengatur jadwal sampel agar hasilnya bisa ditafsirkan, lalu menulis saran dosis lengkap dengan alasan dan waktu kontrol berikutnya.

Contoh: laju 30 mg/jam dengan larutan 2 mg/mL berarti pompa diatur 15 mL/jam.

Ada satu kebiasaan yang menolong: sebelum memberi saran, tulis empat hal pada satu baris, yaitu parameter yang dipakai, apakah keadaan sudah tunak, waktu sampel, dan rencana kontrol. Bila salah satu kosong, saran belum siap diberikan. Kebiasaan kecil ini mencegah sebagian besar kesalahan yang berasal dari data, bukan dari rumus.

## Pola kasus high-yield {highyield}

- Css = R0 / CL, bebas V.
- Waktu menuju tunak ditentukan t½, bukan laju.
- Muatan = V x C; rumatan = CL x C.
- R = 1 / (1 - e^(-kτ)); τ = t½ memberi R = 2.
- Cavg = F D / (CL τ).
- Titrasi proporsional hanya pada linear dan tunak.

## Flashcard {kartu}

- [infus kontinu] Apa rumus kadar tunak pada infus kontinu? :: R0 dibagi CL
- [infus kontinu] Apa penentu waktu menuju keadaan tunak? :: Waktu paruh
- [infus kontinu] Berapa persen Css sesudah satu waktu paruh? :: 50 persen
- [infus kontinu] Berapa persen Css sesudah empat waktu paruh? :: 93,75 persen
- [infus kontinu] Apa efek laju digandakan pada Css? :: Menjadi dua kali
- [infus kontinu] Apa efek V terhadap nilai Css? :: Tidak berpengaruh
- [infus kontinu] Apa yang terjadi setelah infus dihentikan? :: Peluruhan orde satu
- [infus kontinu] Apa rumus fraksi Css pada waktu t? :: 1 - e^(-kt)
- [dosis muatan] Apa rumus dosis muatan obat intravena? :: V kali kadar target
- [dosis muatan] Apa tujuan utama pemberian dosis muatan? :: Sasaran segera tercapai
- [dosis muatan] Apa rumus muatan dari dosis rumatan? :: Rumatan kali R
- [dosis muatan] Apa parameter penentu laju rumatan infus? :: Klirens
- [dosis muatan] Apa bahaya muatan yang diberikan terlalu cepat? :: Kadar puncak berlebih
- [dosis muatan] Apa dasar muatan bila sudah ada obat? :: Selisih kadar
- [dosis muatan] Apakah muatan mengubah kadar tunak akhir? :: Tidak
- [dosis muatan] Berapa rasio muatan bila interval sama t½? :: Dua kali rumatan
- [akumulasi] Apa rumus faktor akumulasi dosis berulang? :: 1 / (1 - e^(-k tau))
- [akumulasi] Berapa R bila interval sama dengan t½? :: Dua kali
- [akumulasi] Apa arti penyebut pada faktor akumulasi? :: Fraksi hilang per interval
- [akumulasi] Berapa lama dosis berulang mencapai tunak? :: Empat sampai lima t½
- [akumulasi] Apa efek interval pada waktu menuju tunak? :: Tidak berpengaruh
- [akumulasi] Apa rumus palung tunak dari puncak tunak? :: Puncak kali e^(-k tau)
- [akumulasi] Kapan akumulasi mulai dapat terdeteksi nyata? :: Interval di bawah 4 t½
- [akumulasi] Apa dampak dosis terlewat saat tunak? :: Kadar turun sementara
- [fluktuasi kadar] Apa rumus kadar rata-rata tunak? :: F D dibagi CL tau
- [fluktuasi kadar] Apa rasio puncak terhadap palung tunak? :: e^(k tau)
- [fluktuasi kadar] Apa dampak interval panjang pada fluktuasi? :: Makin besar
- [fluktuasi kadar] Apa rumus interval terpanjang dalam jendela? :: ln(Cmax/Cmin) dibagi k
- [fluktuasi kadar] Apa efek dosis harian sama terhadap Cavg? :: Cavg sama
- [fluktuasi kadar] Apa parameter yang tidak memengaruhi Cavg? :: Volume distribusi
- [fluktuasi kadar] Berapa rasio puncak palung pada tau tiga t½? :: Delapan
- [fluktuasi kadar] Apa kurva dosis kecil yang sering? :: Lebih rata
- [rejimen intermiten] Kapan puncak infus berkala terjadi? :: Akhir infus
- [rejimen intermiten] Kapan sampel palung sebaiknya diambil? :: Sebelum dosis berikut
- [rejimen intermiten] Apa rumus titrasi pada kinetika linear? :: D kali Ctarget/Cukur
- [rejimen intermiten] Apa syarat waktu sebelum titrasi proporsional? :: Keadaan tunak
- [rejimen intermiten] Apa contoh obat tak boleh dititrasi proporsional? :: Fenitoin
- [rejimen intermiten] Apa cara mengubah mg/jam menjadi mL/jam? :: Bagi konsentrasi
- [rejimen intermiten] Apa yang ditunggu sesudah dosis diubah? :: Sekitar empat t½
- [rejimen intermiten] Apa data minimum saran perubahan dosis? :: Waktu sampel dan dosis
