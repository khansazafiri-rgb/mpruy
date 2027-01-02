<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan urutan hemostasis primer dan sekunder.
- Menafsirkan uji hemostasis dasar.
- Mengenali gangguan perdarahan bawaan dan didapat.
- Mengelola pasien dengan obat antitrombotik secara aman.
- Menghentikan perdarahan setelah pencabutan.

## Kasus pembuka

Seorang laki-laki 62 tahun datang dengan gigi geraham goyang. Ia minum warfarin setelah penggantian katup jantung, dan juga sesekali minum obat nyeri yang dibeli sendiri. Ia berkata, "Saya sudah berhenti warfarin tiga hari supaya aman dicabut." Apa yang salah, dan apa yang harus dilakukan?

Jawaban cepatnya: berhenti sendiri adalah keputusan yang berbahaya. Orang dengan katup buatan sangat berisiko mengalami bekuan bila obatnya dihentikan. Kita perlu menghubungi dokter jantungnya, mengetahui INR, menanyakan obat nyeri tersebut, dan menyiapkan cara menghentikan perdarahan secara lokal.

Ada tiga hal yang dipelajari dari kasus ini. Pertama, pasien sering berniat baik tetapi salah karena takut berdarah. Kedua, informasi tentang obat bebas sering tidak disebut kecuali ditanya langsung. Ketiga, keputusan tentang obat jantung bukan wewenang dokter gigi, sehingga komunikasi dengan dokter yang merawat menjadi bagian dari tindakan.

Sebagai dokter gigi, tugasmu bukan menghafal seluruh kaskade, melainkan mampu memperkirakan siapa yang akan berdarah, seberapa besar risikonya, dan apa yang dilakukan bila terjadi.

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Menghentikan perdarahan", "akar": {"t": "Hemostasis", "d": "wajib", "anak": [{"t": "Primer", "d": "sumbat", "anak": [{"t": "trombosit"}, {"t": "vWF"}]}, {"t": "Sekunder", "d": "fibrin", "anak": [{"t": "faktor beku"}]}, {"t": "Fibrinolisis", "d": "bersihkan", "anak": [{"t": "plasmin"}]}]}}
```

Hemostasis adalah kerja sama pembuluh, trombosit, dan protein plasma untuk menghentikan perdarahan tanpa menyumbat pembuluh yang sehat. Bila terlalu lemah, orang berdarah; bila terlalu kuat, terbentuk bekuan yang menyumbat.

```visual
{"id": "lokasi", "jenis": "zona", "judul": "Tiga tahap", "zona": [{"t": "Pembuluh", "sub": "menyempit", "nada": "info", "butir": ["refleks"]}, {"t": "Trombosit", "sub": "sumbat", "nada": "warn", "butir": ["primer"]}, {"t": "Faktor", "sub": "fibrin", "nada": "good", "butir": ["sekunder"]}]}
```

Bab ini membahas prinsip dasar, hemostasis primer, kaskade koagulasi, uji laboratorium, gangguan perdarahan, obat antitrombotik, lalu penerapannya pada praktik gigi.

Bayangkan atap yang bocor. Pertama kita kecilkan aliran air, lalu menutup lubang dengan tambalan sementara, kemudian mengecor supaya permanen, dan akhirnya membersihkan sisa material setelah atap baru terbentuk. Urutan tubuh mirip dengan itu.

Sebagian besar pertanyaan klinis dapat dijawab dengan tiga hal: apa riwayatnya, obat apa yang diminum, dan apa yang akan dikerjakan. Angka laboratorium melengkapi, bukan menggantikan, ketiganya.

## Dasar hemostasis

```visual
{"id": "tahap", "jenis": "skema", "judul": "Urutan hemostasis", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Cepat.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pembuluh menyempit</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Lewat vWF.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">trombosit menempel</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Sumbat lunak.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">trombosit menggumpal</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Menguatkan.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">fibrin terbentuk</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Setelah sembuh.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bekuan dilarutkan</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Cepat.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pembuluh menyempit</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Lewat vWF.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">trombosit menempel</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Sumbat lunak.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">trombosit menggumpal</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Menguatkan.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">fibrin terbentuk</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Setelah sembuh.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bekuan dilarutkan</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">fibrin terbentuk</text></svg>", "tab": "Ingat", "nada": "warn", "butir": ["Fibrin menguatkan."]}]}
```

Begitu pembuluh terluka, ia menyempit untuk mengurangi aliran. Trombosit lalu menempel pada jaringan yang terbuka dan membentuk sumbat lunak. Setelah itu protein pembekuan membentuk jaring fibrin yang menguatkan sumbat. Ketika jaringan pulih, bekuan dilarutkan perlahan oleh sistem fibrinolisis.

```visual
{"id": "primsek", "jenis": "banding", "judul": "Primer dan sekunder", "baris": ["Pola perdarahan"], "panel": [{"judul": "Gangguan primer", "nilai": ["segera, petekie, gusi, mimisan"], "nada": "warn"}, {"judul": "Gangguan sekunder", "nilai": ["terlambat, hematoma, sendi"], "nada": "bad"}]}
```

Perbedaan antara primer dan sekunder sangat membantu di klinik. Gangguan primer menimbulkan perdarahan segera pada kulit dan selaput lendir, sedangkan gangguan sekunder menimbulkan perdarahan yang muncul belakangan, lebih dalam, dan bisa ke otot atau sendi.

Pada keadaan normal, lapisan dalam pembuluh mencegah pembekuan. Ketika lapisan itu rusak, jaringan di bawahnya yang mengandung kolagen dan faktor jaringan terpapar darah, dan itulah sinyal untuk membeku.

Keseimbangan ini diatur oleh penghambat alami seperti antitrombin, protein C, dan protein S. Kekurangan penghambat membuat seseorang mudah membentuk bekuan.

```visual
{"id": "zat", "jenis": "pasangan", "judul": "Zat penting", "pasangan": [{"a": "vWF", "b": "perekat ke kolagen"}, {"a": "Tromboksan", "b": "ajak trombosit lain"}, {"a": "Fibrinogen", "b": "jembatan antar trombosit"}, {"a": "Trombin", "b": "ubah fibrinogen"}, {"a": "Fibrin", "b": "jaring bekuan"}, {"a": "Plasmin", "b": "melarutkan"}]}
```

Sistem ini selalu berjalan dalam keadaan seimbang. Penghambat alami membatasi bekuan hanya di tempat luka, sehingga darah di tempat lain tetap cair. Fibrinolisis juga bekerja sejak awal agar bekuan tidak tumbuh tanpa batas.

Di rongga mulut ada tantangan khusus. Saliva mengandung enzim yang dapat melarutkan bekuan, lidah dan makanan mudah mengganggu soket, dan jaringannya kaya pembuluh. Karena itulah luka kecil di mulut kadang berdarah lebih lama daripada luka di kulit, dan asam traneksamat yang menghambat fibrinolisis sangat berguna.

Pemahaman tentang urutan ini juga menjelaskan mengapa tekanan sederhana efektif. Tekanan memperlambat aliran sehingga trombosit dan faktor memiliki waktu untuk bekerja di tempat yang sama.

## Hemostasis primer

```visual
{"id": "trombosit", "jenis": "alur", "judul": "Kerja trombosit", "langkah": [{"t": "Menempel", "d": "kolagen lewat vWF", "nada": "info"}, {"t": "Aktif", "d": "ADP dan tromboksan", "nada": "warn"}, {"t": "Menggumpal", "d": "fibrinogen", "nada": "good"}, {"t": "Sumbat", "d": "lunak", "nada": "good"}]}
```

Trombosit adalah potongan sel dari megakariosit. Ia menempel pada kolagen lewat **faktor von Willebrand (vWF)** yang bekerja seperti lem. Setelah menempel, trombosit aktif dan melepaskan zat seperti **ADP** dan **tromboksan** yang memanggil trombosit lain.

Trombosit lalu saling terikat oleh **fibrinogen** yang menjembatani reseptor di permukaannya. Hasilnya adalah sumbat trombosit. Aspirin menghambat pembuatan tromboksan secara tidak dapat dipulihkan selama umur trombosit, sekitar tujuh sampai sepuluh hari.

Obat antiinflamasi nonsteroid lain juga menghambat tromboksan, tetapi biasanya sementara. Klopidogrel menghambat reseptor ADP.

Jumlah trombosit yang cukup belum menjamin fungsinya baik. Pada gagal ginjal dan penggunaan obat tertentu, jumlah dapat normal tetapi kerja sumbat terganggu.

Gejala gangguan hemostasis primer sering mudah dikenali: titik merah kecil di palatum yang disebut petekie, bercak memar yang lebih luas, mimisan berulang, gusi berdarah saat menyikat, dan haid yang sangat banyak pada perempuan.

Saat memeriksa mulut pasien, petekie tanpa trauma yang jelas harus membuat kita bertanya tentang demam, obat, dan penyakit darah. Jangan menganggapnya iritasi biasa bila disertai keluhan umum.

Fungsi trombosit juga dapat terganggu oleh penyakit, misalnya ginjal tahap lanjut yang membuat racun sisa menghambat perlekatan. Pasien seperti ini memerlukan perhatian walaupun jumlah trombositnya normal.

## Kaskade koagulasi

```visual
{"id": "jalur", "jenis": "banding", "judul": "Jalur koagulasi", "baris": ["Diukur"], "panel": [{"judul": "Ekstrinsik", "nilai": ["PT / INR"], "nada": "info"}, {"judul": "Intrinsik", "nilai": ["aPTT"], "nada": "warn"}, {"judul": "Bersama", "nilai": ["keduanya"], "nada": "good"}]}
```

Model lama membagi koagulasi menjadi jalur ekstrinsik, intrinsik, dan bersama. Jalur ekstrinsik dimulai oleh faktor jaringan dan faktor VII. Jalur intrinsik melibatkan faktor XII, XI, IX, dan VIII. Keduanya bertemu pada faktor X.

```visual
{"id": "faktor", "jenis": "pasangan", "judul": "Faktor dan catatan", "pasangan": [{"a": "VIII", "b": "hemofilia A"}, {"a": "IX", "b": "hemofilia B"}, {"a": "II, VII, IX, X", "b": "tergantung vitamin K"}, {"a": "I", "b": "fibrinogen"}, {"a": "XIII", "b": "menstabilkan fibrin"}, {"a": "IV", "b": "kalsium"}]}
```

Faktor X yang aktif bersama faktor V mengubah protrombin menjadi **trombin**. Trombin adalah pusat proses: mengubah fibrinogen menjadi fibrin, mengaktifkan trombosit, dan memperkuat proses. Faktor XIII lalu mengikat silang fibrin sehingga bekuan kokoh.

Model yang lebih modern menekankan bahwa pembekuan terjadi di permukaan sel, terutama trombosit, dimulai oleh faktor jaringan lalu diperbesar. Model lama tetap berguna untuk menafsirkan uji laboratorium.

Faktor II, VII, IX, dan X memerlukan **vitamin K** agar berfungsi. Warfarin bekerja menghambat daur ulang vitamin K sehingga faktor-faktor tersebut tidak aktif. Hati membuat sebagian besar faktor, sehingga penyakit hati memengaruhi pembekuan.

Untuk menghafal faktor yang bergantung vitamin K, ingat angka dua, tujuh, sembilan, dan sepuluh. Faktor VII memiliki umur paling pendek, sehingga PT atau INR biasanya memanjang lebih dulu ketika warfarin baru dimulai atau saat kekurangan vitamin K berkembang.

Vitamin K berasal dari sayuran hijau dan dari bakteri usus. Pemakaian antibiotik spektrum luas yang lama, gangguan penyerapan lemak, atau asupan yang sangat buruk dapat mengurangi ketersediaannya.

Kalsium diperlukan pada beberapa tahap, dan inilah alasan sitrat di tabung laboratorium mencegah pembekuan dengan mengikat kalsium. Sebelum diperiksa, kalsium ditambahkan kembali agar proses dapat diukur.

Tubuh juga memiliki rem. Antitrombin menetralkan trombin dan faktor Xa, dan heparin bekerja dengan memperkuat antitrombin. Protein C bersama protein S memecah faktor V dan VIII yang aktif.

Kaskade sering terasa rumit, tetapi tujuannya hanya satu: menghasilkan trombin dalam jumlah cukup di tempat yang tepat. Sedikit trombin di awal memicu pembentukan lebih banyak trombin, sehingga prosesnya berjalan cepat sekali setelah dimulai.

Trombin juga menghubungkan pembekuan dengan trombosit dan peradangan, sehingga gangguan pada satu sisi sering memengaruhi sisi lain.

## Uji hemostasis

```visual
{"id": "uji", "jenis": "pasangan", "judul": "Uji dan artinya", "pasangan": [{"a": "PT/INR", "b": "ekstrinsik"}, {"a": "aPTT", "b": "intrinsik"}, {"a": "Trombosit", "b": "jumlah"}, {"a": "Fibrinogen", "b": "bahan bekuan"}, {"a": "D-dimer", "b": "pecahan fibrin"}, {"a": "Fungsi trombosit", "b": "kerja sumbat"}]}
```

**Jumlah trombosit** berasal dari darah lengkap. **PT**, sering dilaporkan sebagai **INR**, menilai jalur ekstrinsik dan bersama. **aPTT** menilai jalur intrinsik dan bersama. **Fibrinogen** menilai bahan pembentuk bekuan, sedangkan **D-dimer** adalah pecahan fibrin yang menandakan ada bekuan yang sedang dilarutkan.

```visual
{"id": "pola", "jenis": "banding", "judul": "Pola hasil", "baris": ["PT", "aPTT"], "panel": [{"judul": "Warfarin awal", "nilai": ["memanjang", "normal"], "nada": "warn"}, {"judul": "Hemofilia", "nilai": ["normal", "memanjang"], "nada": "bad"}, {"judul": "Trombositopenia", "nilai": ["normal", "normal"], "nada": "info"}, {"judul": "Hati lanjut", "nilai": ["memanjang", "memanjang"], "nada": "bad"}]}
```

INR adalah PT yang distandarkan sehingga hasil antar laboratorium bisa dibandingkan. Orang tanpa pengobatan memiliki INR sekitar satu. Pasien yang memakai warfarin memiliki sasaran lebih tinggi sesuai alasannya, misalnya pada katup mekanik.

Uji yang normal tidak menyingkirkan semua gangguan. Penyakit von Willebrand ringan dan gangguan fungsi trombosit sering lolos dari PT dan aPTT. Karena itu riwayat perdarahan sama pentingnya dengan angka.

Antikoagulan langsung tidak dipantau rutin dengan INR; hasil PT atau aPTT tidak dapat dipakai menilai kekuatannya secara andal.

Cara membaca pola sangat membantu. Jika PT normal dan aPTT memanjang, pikirkan faktor jalur intrinsik seperti VIII, IX, atau XI. Jika PT memanjang dan aPTT normal, pikirkan faktor VII, warfarin, atau kekurangan vitamin K awal. Bila keduanya memanjang, pikirkan jalur bersama, penyakit hati berat, DIC, atau antikoagulan.

Hasil abnormal tidak selalu berarti pasien akan berdarah. Kekurangan faktor XII, misalnya, memanjangkan aPTT tetapi biasanya tidak menimbulkan perdarahan. Sebaliknya, hasil normal tidak menjamin aman.

Sampel koagulasi harus diisi sesuai garis pada tabung sitrat, karena perbandingan darah dan antikoagulan yang salah mengubah hasil. Sampel yang membeku sebagian juga harus diulang.

## Gangguan perdarahan

```visual
{"id": "penyakit", "jenis": "banding", "judul": "Gangguan bawaan", "baris": ["Masalah"], "panel": [{"judul": "vWD", "nilai": ["vWF kurang, paling sering"], "nada": "warn"}, {"judul": "Hemofilia A", "nilai": ["faktor VIII"], "nada": "bad"}, {"judul": "Hemofilia B", "nilai": ["faktor IX"], "nada": "bad"}]}
```

**Penyakit von Willebrand** adalah gangguan perdarahan bawaan tersering. Gejalanya meliputi mimisan, gusi berdarah, haid banyak, dan perdarahan setelah cabut gigi. **Hemofilia A** dan **B** biasanya diturunkan terkait kromosom X sehingga lebih sering pada laki-laki, dengan perdarahan ke sendi dan otot.

```visual
{"id": "didapat", "jenis": "pasangan", "judul": "Gangguan didapat", "pasangan": [{"a": "Penyakit hati", "b": "faktor berkurang"}, {"a": "Kurang vitamin K", "b": "II VII IX X"}, {"a": "Obat antikoagulan", "b": "beku ditekan"}, {"a": "Gagal ginjal", "b": "fungsi trombosit"}, {"a": "Trombositopenia", "b": "jumlah"}, {"a": "DIC", "b": "konsumsi faktor"}]}
```

Gangguan didapat jauh lebih sering dibanding bawaan: obat, penyakit hati, gagal ginjal, kekurangan vitamin K, dan trombositopenia. **DIC** adalah keadaan gawat di mana pembekuan luas menghabiskan trombosit dan faktor sehingga terjadi perdarahan sekaligus sumbatan.

```visual
{"id": "waktu", "jenis": "banding", "judul": "Waktu muncul perdarahan", "baris": ["Kemungkinan"], "panel": [{"judul": "Langsung tak berhenti", "nilai": ["trombosit atau lokal"], "nada": "warn"}, {"judul": "Berhenti lalu muncul lagi", "nilai": ["faktor atau fibrinolisis"], "nada": "bad"}]}
```

Pada anak laki-laki yang mudah memar saat belajar berjalan atau berdarah lama setelah tumbuh gigi, hemofilia perlu dipikirkan. Tindakan gigi pada penderita hemofilia direncanakan bersama ahli hematologi karena faktor pengganti mungkin perlu diberikan sebelumnya.

Blok saraf mandibula pada gangguan pembekuan berat berisiko menimbulkan hematoma dalam yang dapat mengancam jalan napas. Teknik infiltrasi atau intraligamen sering lebih aman, sesuai arahan ahli.

Trombositopenia ringan jarang menimbulkan masalah pada tindakan kecil, tetapi angka yang sangat rendah memerlukan persiapan khusus. Ambang yang dipakai bergantung pada jenis tindakan dan kebijakan tempat praktik.

Penyakit hati lanjut menggabungkan beberapa masalah sekaligus: faktor berkurang, trombosit turun karena limpa membesar, dan fibrinolisis yang tidak terkendali.

Riwayat operasi terdahulu merupakan uji alami yang berharga. Seseorang yang pernah dicabut gigi atau dioperasi tanpa masalah cenderung tidak memiliki gangguan bawaan berat, sedangkan cerita harus kembali karena perdarahan malam hari patut ditelusuri.

Bila curiga, jangan melakukan tindakan sambil berharap aman; minta pemeriksaan dan konsultasi lebih dulu.

## Obat antitrombotik

```visual
{"id": "obat", "jenis": "banding", "judul": "Obat antitrombotik", "baris": ["Contoh"], "panel": [{"judul": "Antiplatelet", "nilai": ["aspirin, klopidogrel"], "nada": "warn"}, {"judul": "Antagonis vitamin K", "nilai": ["warfarin, dipantau INR"], "nada": "bad"}, {"judul": "Antikoagulan langsung", "nilai": ["rivaroksaban, apiksaban, dabigatran"], "nada": "bad"}, {"judul": "Heparin", "nilai": ["suntikan"], "nada": "info"}]}
```

Antitrombotik dipakai untuk mencegah serangan jantung, stroke, dan bekuan di vena atau katup. **Antiplatelet** bekerja pada trombosit, sedangkan **antikoagulan** menekan pembentukan fibrin.

```visual
{"id": "henti", "jenis": "alur", "judul": "Jangan sembarang stop", "langkah": [{"t": "Risiko stop", "d": "stroke atau sumbatan", "nada": "bad"}, {"t": "Perdarahan gigi", "d": "biasanya terkendali lokal", "nada": "good"}, {"t": "Keputusan", "d": "bersama dokter", "nada": "info"}]}
```

Prinsip penting: perdarahan dari mulut umumnya dapat dikendalikan secara lokal, sedangkan stroke akibat penghentian obat sering tidak dapat dipulihkan. Karena itu dokter gigi tidak menghentikan obat sendiri, dan pasien diberi tahu agar tidak berhenti tanpa izin.

Obat nyeri yang termasuk antiinflamasi nonsteroid menambah risiko perdarahan, terutama bila digabung dengan antikoagulan. Beberapa antibiotik dan antijamur, seperti metronidazol dan flukonazol, dapat meningkatkan efek warfarin sehingga INR naik.

Pada pasien dengan stent jantung baru, dua antiplatelet biasanya diberikan bersamaan selama periode tertentu. Menghentikan salah satunya terlalu dini dapat menyebabkan stent tersumbat secara mendadak, sehingga tindakan elektif yang berisiko lebih baik dibicarakan dengan dokter jantungnya.

Untuk warfarin, banyak pedoman memperbolehkan pencabutan sederhana bila INR berada dalam rentang yang aman dan baru diperiksa, misalnya kurang dari satu atau tiga hari sebelumnya. Batas angkanya perlu dicocokkan dengan pedoman yang berlaku.

Antikoagulan langsung bekerja cepat dan hilang lebih cepat daripada warfarin. Kadang dokter menyarankan menunda dosis pagi pada tindakan tertentu, tetapi keputusan itu tetap milik dokter yang merawat.

## Kaitan kedokteran gigi

```visual
{"id": "riwayat", "jenis": "pasangan", "judul": "Tanya sebelum tindakan", "pasangan": [{"a": "Mimisan", "b": "sering"}, {"a": "Gusi", "b": "berdarah spontan"}, {"a": "Cabut lalu", "b": "perdarahan lama"}, {"a": "Keluarga", "b": "riwayat serupa"}, {"a": "Obat", "b": "pengencer"}, {"a": "Memar", "b": "tanpa sebab"}]}
```

Anamnesis yang baik menemukan sebagian besar masalah sebelum tindakan. Tanyakan perdarahan sebelumnya, riwayat keluarga, obat, penyakit hati, ginjal, dan darah.

```visual
{"id": "lokal", "jenis": "skema", "judul": "Kendali perdarahan lokal", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Kassa 20-30 menit.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tekan</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Spons atau sejenis.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bahan hemostatik</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Tutup luka.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">jahit</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Asam traneksamat.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kumur antifibrinolitik</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Cek ulang.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kontrol</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Kassa 20-30 menit.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tekan</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Spons atau sejenis.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">bahan hemostatik</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Tutup luka.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">jahit</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Asam traneksamat.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kumur antifibrinolitik</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Cek ulang.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kontrol</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tekan</text></svg>", "tab": "Ingat", "nada": "warn", "butir": ["Tekan dulu."]}]}
```

```visual
{"id": "penyebablokal", "jenis": "pasangan", "judul": "Penyebab lokal", "pasangan": [{"a": "Jaringan granulasi", "b": "sisa radang"}, {"a": "Pembuluh terpotong", "b": "teknik"}, {"a": "Fraktur tulang", "b": "tajam"}, {"a": "Bekuan lepas", "b": "berkumur keras"}, {"a": "Infeksi", "b": "melarutkan bekuan"}, {"a": "Luka lebar", "b": "perlu jahitan"}]}
```

Sebagian besar perdarahan setelah pencabutan berasal dari sebab lokal: sisa jaringan radang, pembuluh di tulang, atau bekuan yang lepas karena berkumur terlalu keras. Menekan dengan kassa bersih secara terus menerus adalah langkah pertama.

Saat menjahit, usahakan tepi gusi mendekat dan bahan hemostatik tertahan di dalam soket. Sebelum pasien pulang, amati beberapa menit untuk memastikan perdarahan benar-benar berhenti.

Instruksi pulang yang baik meliputi jangan berkumur keras pada hari pertama, jangan meludah berulang, hindari makanan panas dan merokok, gigit kassa baru bila merembes, dan hubungi klinik bila perdarahan tidak berhenti setelah ditekan dengan benar.

Ludah yang bercampur sedikit darah sering tampak mengerikan padahal volumenya kecil. Jelaskan hal ini agar pasien tidak panik, tetapi tetap ajarkan tanda bahaya seperti mulut penuh bekuan, pusing, dan lemas.

Bila pasien kembali dengan perdarahan, bersihkan bekuan yang lembek, cari sumbernya dengan pencahayaan dan penghisap yang baik, beri anestesi lokal bila perlu, kemudian tekan, jahit, dan tambahkan bahan hemostatik.

Selalu catat jumlah perkiraan kehilangan darah, tekanan darah, nadi, obat yang dipakai, dan tindakan yang dilakukan.

Risiko perdarahan dan risiko bekuan selalu ditimbang bersama. Tindakan kecil seperti skeling atau satu pencabutan berisiko rendah berbeda dengan bedah mulut luas atau pencabutan banyak gigi sekaligus yang berisiko lebih tinggi.

Pada tindakan berisiko tinggi, memecahnya menjadi beberapa kunjungan sering menjadi cara yang lebih aman.

## Penerapan klinis

```visual
{"id": "algo", "jenis": "pohon", "judul": "Algoritma: perdarahan setelah cabut", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Ada tanda syok atau perdarahan deras tak terkendali?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Gawat darurat", "alasan": "Tekan, rujuk segera.", "nada": "bad"}, "c": {"tanya": "Berhenti dengan tekan 20-30 menit?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Instruksi dan kontrol", "alasan": "Jangan berkumur keras.", "nada": "good"}, "e": {"hasil": "Periksa sumber, jahit, hemostatik", "alasan": "Cek riwayat dan obat, rujuk bila gagal.", "nada": "warn"}}}
```

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus: minum warfarin", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "INR terbaru tersedia dan dalam rentang aman?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Tindakan terbatas", "alasan": "Kendali lokal, jangan stop sendiri.", "nada": "good"}, "c": {"hasil": "Periksa INR dulu", "alasan": "Konsul dokter.", "nada": "warn"}}}
```

Pada kasus pembuka, pasien tidak boleh dicabut dalam keadaan tanpa obat tanpa sepengetahuan dokternya. Hubungi dokter jantung, minta agar obat dilanjutkan sesuai arahan, periksa INR, tanyakan obat nyeri, lalu jadwalkan tindakan terbatas dengan jahitan dan bahan hemostatik. Antibiotik profilaksis juga dipertimbangkan karena katup buatan.

> [!klinis] Tekan dulu
> Tekan kassa terus menerus 20 sampai 30 menit tanpa sering diintip.

> [!warning] Jangan stop sendiri
> Obat pengencer darah dihentikan hanya atas keputusan dokter yang meresepkan.

> [!tip] Cara ingat
> PT menilai ekstrinsik, aPTT menilai intrinsik; trombosit untuk primer.

Perlu pula ditanyakan suplemen seperti minyak ikan, ginkgo, atau bawang putih dosis tinggi, karena sebagian dapat menambah kecenderungan perdarahan terutama bila digabung dengan obat lain.

## Sudut Dokter Gigi

Jadwalkan tindakan berisiko pada awal hari dan awal minggu agar bila ada masalah masih ada waktu menanganinya. Lakukan pencabutan sedikit demi sedikit.

Berikan instruksi tertulis dan nomor yang bisa dihubungi. Ajarkan cara menekan kassa di rumah.

## Pola kasus high-yield {highyield}

- Katup mekanik: jangan hentikan antikoagulan sendiri.
- Petekie dan mimisan: gangguan primer.
- Hemartrosis: gangguan faktor.
- PT memanjang: warfarin, hati, vitamin K.
- vWD: gangguan bawaan tersering.

Dalam praktik, tim kecil yang terlatih jauh lebih berharga daripada alat canggih. Pastikan kassa, jahitan, bahan hemostatik, dan alat penghisap selalu tersedia serta mudah dijangkau, dan sepakati siapa yang menelepon rujukan bila keadaan tidak terkendali.

Latihan: ceritakan ulang jalannya hemostasis dari pembuluh terluka sampai bekuan larut, lalu jelaskan di tahap mana aspirin, warfarin, dan asam traneksamat bekerja.

Latihan kedua: susun tiga pertanyaan yang akan kamu ajukan kepada setiap pasien sebelum pencabutan, dan jelaskan mengapa masing-masing penting.

Ingat bahwa rekomendasi tentang antitrombotik sering diperbarui, sehingga rujukan terbaru harus selalu diperiksa sebelum memutuskan tindakan pada pasien nyata.

Kasus pembuka mengingatkan bahwa pasien perlu diberi alasan, bukan sekadar larangan. Jelaskan bahwa bekuan pada katup dapat terbawa ke otak, sedangkan perdarahan dari soket dapat kita tekan dan jahit di kursi. Penjelasan seperti ini membuat pasien lebih patuh.

## Flashcard {kartu}

- [dasar hemostasis] Proses menghentikan perdarahan disebut apa? :: Disebut hemostasis
- [dasar hemostasis] Respons pertama pembuluh yang terluka apa? :: Menyempit dulu
- [dasar hemostasis] Sistem pelarut bekuan setelah sembuh apa? :: Sistem fibrinolisis
- [dasar hemostasis] Penghambat alami pembekuan contohnya apa? :: Zat antitrombin
- [dasar hemostasis] Enzim utama pelarut fibrin bernama apa? :: Enzim plasmin
- [hemostasis primer] Protein perekat trombosit ke kolagen apa? :: Faktor vWF
- [hemostasis primer] Sel induk penghasil trombosit bernama apa? :: Sel megakariosit
- [hemostasis primer] Obat penghambat tromboksan tak pulih apa? :: Obat aspirin
- [hemostasis primer] Obat penghambat reseptor ADP contohnya? :: Obat klopidogrel
- [hemostasis primer] Protein jembatan antar trombosit bernama apa? :: Protein fibrinogen
- [kaskade koagulasi] Pusat proses pembentuk fibrin adalah apa? :: Enzim trombin
- [kaskade koagulasi] Faktor bergantung vitamin K yaitu apa? :: II VII IX X
- [kaskade koagulasi] Faktor pengikat silang fibrin nomor berapa? :: Faktor XIII
- [kaskade koagulasi] Ion penting untuk pembekuan darah apa? :: Ion kalsium
- [kaskade koagulasi] Titik temu jalur intrinsik ekstrinsik apa? :: Faktor X
- [uji hemostasis] Uji penilai jalur ekstrinsik disebut apa? :: Uji PT
- [uji hemostasis] Uji penilai jalur intrinsik disebut apa? :: Uji aPTT
- [uji hemostasis] Hasil PT yang distandarkan disebut apa? :: Nilai INR
- [uji hemostasis] Pecahan fibrin penanda bekuan disebut apa? :: Zat D-dimer
- [uji hemostasis] INR orang tanpa obat kira-kira berapa? :: Sekitar satu
- [gangguan perdarahan] Gangguan perdarahan bawaan paling sering apa? :: Penyakit vWD
- [gangguan perdarahan] Hemofilia A kekurangan faktor nomor berapa? :: Faktor VIII
- [gangguan perdarahan] Hemofilia B kekurangan faktor nomor berapa? :: Faktor IX
- [gangguan perdarahan] Perdarahan sendi disebut istilah apa? :: Disebut hemartrosis
- [gangguan perdarahan] Pembekuan luas menghabiskan faktor disebut? :: Disebut DIC
- [obat antitrombotik] Obat antagonis vitamin K contohnya apa? :: Obat warfarin
- [obat antitrombotik] Antikoagulan langsung anti trombin contohnya? :: Obat dabigatran
- [obat antitrombotik] Antikoagulan anti faktor Xa contohnya? :: Obat rivaroksaban
- [obat antitrombotik] Warfarin dipantau memakai pemeriksaan apa? :: Nilai INR
- [obat antitrombotik] Antibiotik penaik efek warfarin contohnya? :: Obat metronidazol
- [kaitan kedokteran gigi] Langkah pertama menghentikan perdarahan cabut? :: Tekan kassa
- [kaitan kedokteran gigi] Kumur antifibrinolitik yang dipakai apa? :: Asam traneksamat
- [kaitan kedokteran gigi] Lama menekan kassa terus menerus kira-kira? :: 20-30 menit
- [kaitan kedokteran gigi] Obat nyeri dihindari bersama antikoagulan? :: Golongan AINS
- [kaitan kedokteran gigi] Tindakan berisiko dijadwalkan waktu kapan? :: Awal hari
- [kaitan kedokteran gigi] Siapa memutuskan menghentikan pengencer darah? :: Dokter perawat
- [dasar hemostasis] Sumbat awal yang lunak dibentuk oleh apa? :: Sel trombosit
- [kaskade koagulasi] Faktor mulai jalur ekstrinsik nomor berapa? :: Faktor VII
- [gangguan perdarahan] Kekurangan vitamin memanjangkan PT apa? :: Vitamin K
- [uji hemostasis] Apa uji yang mengukur jumlah trombosit? :: Darah lengkap
