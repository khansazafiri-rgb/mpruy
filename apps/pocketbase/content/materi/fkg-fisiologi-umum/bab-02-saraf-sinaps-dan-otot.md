<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan fase potensial aksi dan masa refrakter.
- Menjelaskan hantaran pada serat bermielin dan tanpa mielin.
- Menjelaskan sinaps kimia, neurotransmiter, dan penjumlahan.
- Menjelaskan sambungan saraf-otot dan kontraksi otot rangka.
- Membedakan otot rangka, jantung, dan polos.
- Menghubungkan semua itu dengan anestesi lokal dan otot kunyah.

## Kasus pembuka

Seorang perempuan tiga puluh tahun mengeluh rahangnya cepat lelah ketika makan daging, sehingga harus berhenti dan beristirahat sebelum melanjutkan. Menjelang sore kelopak matanya turun. Pagi hari keadaannya jauh lebih baik. Otot kunyah tampak normal saat diperiksa sekilas. Mengapa kelelahan meningkat seiring pemakaian, bagian mana dari rantai saraf ke otot yang mungkin terganggu, dan apa yang perlu dilakukan dokter gigi?

Keluhan lelah mengunyah sering dianggap soal gigi atau sendi. Padahal jalur dari otak sampai otot panjang, dan tiap titiknya bisa bermasalah. Sebelum membaca, coba urutkan: di mana perintah dimulai, di mana pesan berubah dari listrik menjadi kimia, dan di mana menjadi gerak.

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Dari sinyal ke gerak", "akar": {"t": "Listrik lalu mekanik", "d": "empat langkah", "anak": [{"t": "Saraf", "d": "membawa", "anak": [{"t": "Potensial aksi"}]}, {"t": "Sinaps", "d": "meneruskan", "anak": [{"t": "Kimia"}]}, {"t": "Sambungan", "d": "saraf-otot", "anak": [{"t": "ACh"}]}, {"t": "Otot", "d": "berkontraksi", "anak": [{"t": "Aktin miosin"}]}]}}
```

Setiap gigitan adalah rantai peristiwa. Neuron motorik menghantarkan **potensial aksi** sampai ujungnya, di sana pesan diubah menjadi zat kimia, zat itu memicu listrik pada serat otot, lalu listrik diubah menjadi gerak oleh protein kontraktil. Bila satu mata rantai terputus, gerak melemah atau hilang. Memahami rantai ini menjelaskan mengapa anestesi lokal menghilangkan nyeri, mengapa toksin tertentu melumpuhkan, dan mengapa rahang bisa terkunci.

Sepanjang bab ini kita akan mengikuti satu perintah gigit dari awal sampai akhir. Di setiap langkah, tanyakan ion apa yang bergerak, ke arah mana, dan apa yang terjadi bila ion itu tidak bisa bergerak. Tiga pertanyaan itu cukup untuk menjawab sebagian besar soal tentang saraf dan otot.

## Potensial aksi

Neuron istirahat bermuatan sekitar minus tujuh puluh milivolt di bagian dalam. Rangsangan kecil hanya menimbulkan **potensial bertingkat** yang besarnya sebanding dengan rangsang dan melemah seiring jarak. Bila gabungan potensial itu membawa membran ke **ambang**, kira-kira minus lima puluh lima milivolt, kanal natrium bergerbang tegangan membuka serentak dan terjadi **potensial aksi**.

```visual
{"id": "graded", "jenis": "banding", "judul": "Graded dan potensial aksi", "baris": ["Graded", "Aksi"], "panel": [{"judul": "Besar", "nilai": ["bertingkat", "selalu penuh"], "nada": "info"}, {"judul": "Jarak", "nilai": ["melemah", "tak melemah"], "nada": "good"}, {"judul": "Jumlah", "nilai": ["bisa dijumlah", "tak dijumlah"], "nada": "warn"}, {"judul": "Kanal", "nilai": ["ligan", "tegangan"], "nada": "info"}]}
```

Potensial aksi mengikuti prinsip **semua atau tidak sama sekali**: begitu ambang dilewati, besarnya selalu sama. Kekuatan rangsang tidak disampaikan lewat tinggi potensial aksi, melainkan lewat **frekuensi** impuls dan jumlah serat yang ikut aktif.

```visual
{"id": "aksi", "jenis": "skema", "judul": "Fase potensial aksi", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Sekitar minus tujuh puluh.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">istirahat</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Cukup untuk memicu.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ambang</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Natrium masuk deras.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">naik</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Kalium keluar.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">turun</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Lebih negatif sebentar.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">susul</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Sekitar minus tujuh puluh.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">istirahat</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Cukup untuk memicu.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ambang</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Natrium masuk deras.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">naik</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Kalium keluar.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">turun</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Lebih negatif sebentar.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">susul</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">naik</text></svg>", "tab": "Ingat", "nada": "good", "butir": ["Kanal natrium cepat membuka."]}]}
```

Urutannya: kanal natrium membuka sehingga natrium masuk deras dan membran menjadi positif (depolarisasi). Lalu kanal natrium masuk keadaan inaktif dan kanal kalium yang lambat terbuka, kalium keluar dan membran kembali negatif (repolarisasi). Kalium kadang keluar berlebihan sehingga sesaat lebih negatif daripada istirahat (hiperpolarisasi susulan). Pompa natrium-kalium memelihara gradien untuk jangka panjang; ia bukan penyebab langsung repolarisasi.

Kanal natrium memiliki tiga keadaan: tertutup tetapi siap, terbuka, dan inaktif. Keadaan inaktif baru kembali siap setelah membran kembali negatif. Inilah dasar **masa refrakter**. Pada masa **absolut** tidak ada rangsang sebesar apa pun yang dapat memicu impuls baru. Pada masa **relatif** impuls bisa dipicu, tetapi perlu rangsang yang lebih besar.

```visual
{"id": "refrakter", "jenis": "pasangan", "judul": "Masa refrakter", "pasangan": [{"a": "Absolut", "b": "tak bisa dirangsang"}, {"a": "Penyebab", "b": "kanal natrium inaktif"}, {"a": "Relatif", "b": "butuh rangsang besar"}, {"a": "Penyebab relatif", "b": "kalium masih keluar"}, {"a": "Akibat", "b": "hantaran satu arah"}, {"a": "Batas", "b": "frekuensi tembak"}]}
```

Gambaran pada alat perekam menampilkan potensial aksi sebagai lonjakan tajam yang selesai dalam beberapa milidetik. Setelah lonjakan, sel siap dipakai lagi hampir seketika, asalkan gradien ion masih ada. Satu potensial aksi hanya memindahkan sedikit sekali ion dibanding persediaannya, sehingga neuron dapat menembak berkali-kali bahkan bila pompa dihentikan sebentar.

Kalium darah yang tinggi membuat potensial istirahat kurang negatif; bila berlangsung lama, sebagian kanal natrium masuk keadaan inaktif sehingga sel justru sulit dirangsang. Kalium rendah membuat membran lebih jauh dari ambang. Kedua keadaan dapat menimbulkan kelemahan otot dan gangguan irama jantung.

Kalsium luar sel yang rendah membuat kanal natrium lebih mudah terbuka sehingga saraf terlalu peka, muncul kesemutan dan kejang otot.

## Hantaran impuls

Potensial aksi merambat karena arus lokal dari daerah yang sedang terdepolarisasi mendorong daerah sebelahnya mencapai ambang. Daerah yang baru saja aktif masih refrakter sehingga gelombang bergerak maju, tidak bolak-balik. Kecepatan hantaran naik bila diameter serat besar dan bila serat dibungkus **mielin**.

Mielin adalah lapisan lemak yang mengisolasi akson, dibentuk sel Schwann di saraf tepi dan oligodendrosit di otak. Di antara segmen mielin terdapat **nodus Ranvier** yang kaya kanal natrium. Impuls seolah melompat dari nodus ke nodus, disebut **hantaran saltatorik**, sehingga jauh lebih cepat dan lebih hemat energi.

```visual
{"id": "mielin", "jenis": "banding", "judul": "Saraf bermielin dan tidak", "baris": ["Kecepatan", "Cara"], "panel": [{"judul": "Bermielin", "nilai": ["cepat", "loncat nodus"], "nada": "good"}, {"judul": "Tanpa mielin", "nilai": ["lambat", "merambat terus"], "nada": "warn"}, {"judul": "Diameter besar", "nilai": ["lebih cepat", "hambatan kecil"], "nada": "info"}]}
```

Serat saraf berbeda ukuran dan fungsinya. Di gigi dan mulut, nyeri tajam dan cepat dibawa serat **A delta** yang bermielin tipis, sedangkan nyeri tumpul, berdenyut, dan menetap dibawa serat **C** tanpa mielin. Sentuhan dan tekanan dibawa serat bermielin lebih tebal.

```visual
{"id": "serat", "jenis": "zona", "judul": "Serat saraf gigi", "zona": [{"t": "A delta", "sub": "cepat, tajam", "nada": "good", "butir": ["bermielin tipis"]}, {"t": "C", "sub": "lambat, tumpul", "nada": "warn", "butir": ["tanpa mielin"]}, {"t": "A beta", "sub": "sentuh", "nada": "info", "butir": ["bermielin tebal"]}]}
```

Hantaran pada serat tanpa mielin berlangsung berurutan sepanjang membran, seperti api yang menjalar di sumbu. Pada serat bermielin, arus bergerak cepat di dalam akson lalu diperbarui hanya di nodus. Bila mielin rusak, seperti pada penyakit demielinisasi, arus bocor di bagian yang terbuka sehingga impuls melambat atau terhenti.

Klinisi sering memakai urutan hilangnya sensasi saat anestesi sebagai petunjuk: nyeri dan suhu biasanya hilang lebih dulu, disusul sentuhan, lalu tekanan. Pasien yang masih merasakan dorongan atau getaran saat ekstraksi belum tentu berarti anestesi gagal; yang penting adalah tidak ada nyeri tajam. Jelaskan hal ini sebelum mulai agar tidak timbul kecemasan.

Regenerasi serat juga penting. Akson di saraf tepi dapat tumbuh kembali secara perlahan bila selubung pembungkusnya utuh, sedangkan di otak dan sumsum hampir tidak. Cedera saraf alveolar inferior atau lingualis setelah tindakan dapat menimbulkan kebas yang pulih dalam minggu sampai bulan, atau menetap, sehingga harus dicatat dan dipantau.

## Sinaps dan neurotransmiter

**Sinaps** adalah tempat satu sel meneruskan sinyal ke sel lain. Pada sinaps listrik, arus lewat langsung melalui celah sambung, sehingga cepat. Pada **sinaps kimia**, yang jauh lebih banyak, impuls diubah menjadi pelepasan zat kimia melintasi celah, sehingga ada jeda kecil tetapi bisa diatur, diperkuat, atau dihambat.

```visual
{"id": "sinaps", "jenis": "skema", "judul": "Transmisi sinaps kimia", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Depolarisasi ujung akson.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">aksi tiba</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Kanal kalsium membuka.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kalsium</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Eksositosis transmiter.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">vesikel</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Kanal pascasinaps terbuka.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">reseptor</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Diurai atau diambil kembali.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">akhir</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Kunci", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Depolarisasi ujung akson.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">aksi tiba</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Kanal kalsium membuka.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kalsium</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Eksositosis transmiter.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">vesikel</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Kanal pascasinaps terbuka.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">reseptor</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Diurai atau diambil kembali.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">akhir</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kalsium</text></svg>", "tab": "Kunci", "nada": "good", "butir": ["Kalsium memicu pelepasan."]}]}
```

Saat impuls sampai di ujung akson, kanal **kalsium** membuka. Kalsium yang masuk menyebabkan vesikel melebur dengan membran dan melepaskan transmiter. Transmiter menempel pada reseptor di sel berikutnya: reseptor **ionotropik** langsung membuka kanal, reseptor **metabotropik** bekerja lewat protein G dan pembawa pesan kedua sehingga efeknya lebih lambat tetapi lebih lama. Sinyal diakhiri dengan penguraian enzimatik, pengambilan kembali, atau difusi menjauh.

Perubahan potensial di sel penerima bisa mendekati ambang (**EPSP**) atau menjauhinya (**IPSP**). Neuron menjumlahkan banyak masukan sekaligus: penjumlahan **spasial** dari banyak sinaps, dan **temporal** dari satu sinaps yang menembak berulang cepat. Hasil bersih penjumlahan menentukan apakah neuron menembakkan impuls.

```visual
{"id": "epsp", "jenis": "pasangan", "judul": "Potensial pascasinaps", "pasangan": [{"a": "EPSP", "b": "mendekati ambang"}, {"a": "IPSP", "b": "menjauhi ambang"}, {"a": "Spasial", "b": "banyak sinaps sekaligus"}, {"a": "Temporal", "b": "berurutan cepat"}, {"a": "GABA", "b": "penghambat utama otak"}, {"a": "Glutamat", "b": "perangsang utama otak"}]}
```

Penting membedakan transmiter dengan reseptornya. Transmiter yang sama bisa berefek berbeda tergantung reseptornya. Asetilkolin merangsang otot rangka lewat reseptor nikotinik, tetapi memperlambat jantung lewat reseptor muskarinik. Karena itu obat penghambat muskarinik menimbulkan mulut kering dan denyut cepat tanpa melumpuhkan otot kunyah.

Contoh transmiter lain: noradrenalin pada sebagian besar ujung saraf simpatis, dopamin pada jalur gerak dan penghargaan, serotonin pada pengaturan suasana hati, serta neuropeptida seperti substansi P yang berperan pada penghantaran nyeri. Banyak obat nyeri, obat penenang, dan obat antidepresan bekerja di sinaps, sehingga penting menanyakan obat yang sedang diminum.

Nyeri dari gigi masuk ke batang otak melalui saraf trigeminus, lalu diteruskan lewat beberapa sinaps menuju korteks. Di tiap sinaps, sinyal dapat diperkuat atau dilemahkan. Ini menjelaskan mengapa cemas, lelah, atau nyeri yang berlangsung lama membuat rasa sakit terasa lebih hebat.

## Sambungan saraf otot

Ujung akson motorik bertemu serat otot rangka di **lempeng akhir motorik**. Impuls tiba, kalsium masuk, **asetilkolin** dilepaskan, lalu menempel pada **reseptor nikotinik** di otot. Kanal terbuka, natrium masuk, timbul potensial lempeng akhir yang pada keadaan normal selalu cukup besar untuk memicu potensial aksi otot. Asetilkolin segera dipecah oleh **asetilkolinesterase** sehingga sinyal tidak berkepanjangan.

```visual
{"id": "nmj", "jenis": "alur", "judul": "Sambungan saraf otot", "langkah": [{"t": "ACh dilepas", "d": "vesikel", "nada": "info"}, {"t": "Reseptor nikotinik", "d": "natrium masuk", "nada": "good"}, {"t": "Potensial lempeng", "d": "memicu aksi otot", "nada": "warn"}, {"t": "Asetilkolinesterase", "d": "memecah ACh", "nada": "good"}]}
```

Satu neuron motorik beserta seluruh serat otot yang dipersarafinya disebut **unit motorik**. Otot yang butuh gerak halus memiliki unit motorik kecil, sedangkan otot bertenaga besar memiliki unit besar. Saat tenaga perlu ditambah, unit motorik kecil direkrut dulu lalu yang besar, dan frekuensi impuls dinaikkan.

Keamanan hantaran di sambungan ini sangat besar: asetilkolin dilepas jauh melebihi yang diperlukan. Cadangan itu menipis bila reseptor berkurang, seperti pada miastenia, sehingga impuls pertama masih berhasil tetapi impuls berulang mulai gagal. Itulah pola kelelahan yang khas.

Obat pelumpuh otot yang dipakai dalam anestesi umum bekerja di lempeng akhir ini, sedangkan toksin botulinum mencegah vesikel melepas asetilkolin sehingga otot lemas selama beberapa bulan. Di bidang gigi dan wajah, suntikan toksin kadang dipertimbangkan untuk otot kunyah yang membesar atau nyeri, dengan indikasi ketat.

Pelepasan asetilkolin bergantung pada kalsium yang masuk ke ujung saraf. Bila kalsium rendah, lebih sedikit vesikel yang lepas; bila magnesium tinggi, masuknya kalsium dihambat.

## Kontraksi otot rangka

Serat otot berisi miofibril yang tersusun dari satuan berulang bernama **sarkomer**. Filamen tebal tersusun dari **miosin**, filamen tipis dari **aktin** bersama **troponin** dan **tropomiosin**. Saat istirahat, tropomiosin menutupi tempat ikat miosin pada aktin.

```visual
{"id": "filamen", "jenis": "banding", "judul": "Filamen sarkomer", "baris": ["Isi"], "panel": [{"judul": "Tebal", "nilai": ["miosin, punya kepala"], "nada": "good"}, {"judul": "Tipis", "nilai": ["aktin, troponin, tropomiosin"], "nada": "info"}, {"judul": "Saat pendek", "nilai": ["filamen geser, panjang tetap"], "nada": "warn"}]}
```

Potensial aksi merambat masuk lewat **tubulus T**, memicu pelepasan kalsium dari **retikulum sarkoplasma**. Kalsium berikatan dengan **troponin C**, tropomiosin bergeser, dan kepala miosin menempel pada aktin lalu menariknya. Inilah **teori filamen geser**: sarkomer memendek karena filamen saling menyusup, sedangkan panjang tiap filamen tetap.

```visual
{"id": "kait", "jenis": "skema", "judul": "Eksitasi ke kontraksi", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Aksi merambat di membran.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">aksi</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Masuk ke tubulus T.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">T tubulus</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Retikulum melepas kalsium.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kalsium keluar</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Kalsium ikat troponin C.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">troponin</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Kepala miosin menarik aktin.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">jembatan</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Kunci", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Aksi merambat di membran.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">aksi</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Masuk ke tubulus T.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">T tubulus</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Retikulum melepas kalsium.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kalsium keluar</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Kalsium ikat troponin C.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">troponin</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Kepala miosin menarik aktin.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">jembatan</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">troponin</text></svg>", "tab": "Kunci", "nada": "good", "butir": ["Kalsium membuka tempat ikat."]}]}
```

```visual
{"id": "siklus", "jenis": "alur", "judul": "Siklus jembatan silang", "langkah": [{"t": "ATP lepaskan", "d": "miosin lepas", "nada": "info"}, {"t": "ATP dipecah", "d": "kepala siap", "nada": "good"}, {"t": "Ikat aktin", "d": "menarik", "nada": "warn"}, {"t": "Tanpa ATP", "d": "kaku mayat", "nada": "bad"}]}
```

ATP punya tiga tugas: memberi energi untuk mengisi kepala miosin, melepaskan kepala dari aktin, dan menggerakkan pompa yang mengembalikan kalsium ke retikulum saat relaksasi. Tanpa ATP kepala miosin tetap menempel, sebab itu timbul kaku mayat.

Impuls tunggal menghasilkan **kedutan**. Impuls berulang cepat menumpuk kedutan sampai **tetanus**, kontraksi terus-menerus yang lebih kuat. Tenaga otot juga bergantung pada panjang awal: ada panjang optimal ketika tumpang tindih aktin dan miosin paling baik.

Energi datang dari **kreatin fosfat** pada detik awal, lalu **glikolisis**, kemudian **fosforilasi oksidatif** untuk kerja lama. Serat lambat kaya mitokondria dan tahan lelah, serat cepat kuat tetapi cepat lelah.

```visual
{"id": "energi", "jenis": "tahap", "judul": "Sumber energi otot", "tahap": [{"label": "1", "judul": "Kreatin fosfat", "nada": "good", "butir": ["detik awal"]}, {"label": "2", "judul": "Glikolisis", "nada": "warn", "butir": ["menit"]}, {"label": "3", "judul": "Oksidatif", "nada": "info", "butir": ["lama"]}]}
```

```visual
{"id": "tipe", "jenis": "banding", "judul": "Tipe serat otot", "baris": ["Lambat", "Cepat"], "panel": [{"judul": "Warna", "nilai": ["merah", "pucat"], "nada": "info"}, {"judul": "Lelah", "nilai": ["tahan", "cepat lelah"], "nada": "warn"}, {"judul": "Energi", "nilai": ["oksidatif", "glikolisis"], "nada": "good"}, {"judul": "Gunanya", "nilai": ["sikap tubuh", "ledakan"], "nada": "info"}]}
```

Sarkomer dibatasi garis Z, dengan filamen tipis menancap di sana dan filamen tebal di tengah. Saat berkontraksi, jarak antar garis Z memendek, daerah yang hanya berisi filamen tipis menyempit, sementara panjang daerah filamen tebal tetap. Pola garis gelap dan terang pada otot bergaris berasal dari susunan itu.

Ketika impuls berhenti, pompa kalsium mengembalikan kalsium ke retikulum, troponin melepaskannya, tropomiosin kembali menutup, dan otot mengendur. Otot tidak memanjang sendiri; ia perlu ditarik oleh otot lawan atau gravitasi. Otot yang membuka dan menutup rahang bekerja berpasangan seperti itu.

Kontraksi disebut isometrik bila panjang tetap tetapi tegangan naik, misalnya menggigit keras pada benda yang tidak bergerak, dan isotonik bila otot memendek menggerakkan beban. Menahan gigitan lama menekan pembuluh di dalam otot sehingga pasokan oksigen turun dan timbul nyeri; inilah sebabnya pasien lelah bila harus membuka lebar terlalu lama di kursi gigi, dan jeda istirahat perlu diberikan.

Kelelahan otot muncul dari gabungan menumpuknya fosfat, perubahan ion, berkurangnya glikogen, dan menurunnya pelepasan kalsium, bukan semata asam laktat.

## Otot jantung dan polos

**Otot jantung** bergaris, bekerja tanpa sadar, dan sel-selnya terhubung **diskus interkalaris** dengan celah sambung sehingga berkontraksi serempak. Potensial aksinya panjang dengan plateau kalsium, sehingga masa refrakternya panjang dan jantung tidak dapat mengalami tetanus. Kalsium dari luar sel memicu pelepasan kalsium tambahan dari dalam.

**Otot polos** tidak bergaris, ada di dinding pembuluh, usus, dan saluran. Kontraksinya diatur kalsium yang berikatan dengan **kalmodulin**, lalu mengaktifkan kinase pada miosin. Gerakannya lambat tetapi dapat bertahan lama dengan energi rendah.

```visual
{"id": "tiga", "jenis": "banding", "judul": "Rangka, jantung, polos", "baris": ["Kendali", "Kalsium"], "panel": [{"judul": "Rangka", "nilai": ["sadar", "retikulum"], "nada": "good"}, {"judul": "Jantung", "nilai": ["tak sadar", "luar sel memicu"], "nada": "warn"}, {"judul": "Polos", "nilai": ["tak sadar", "kalmodulin"], "nada": "info"}]}
```

Sistem saraf otonom mengatur otot polos, jantung, dan kelenjar. **Simpatis** menyiapkan tubuh menghadapi tekanan, menaikkan denyut jantung. **Parasimpatis** mendukung istirahat dan pencernaan, termasuk memicu aliran liur yang encer.

Perbedaan sumber kalsium punya arti klinis. Otot jantung bergantung pada kalsium dari luar sel sehingga obat penghambat kanal kalsium melemahkan kontraksi dan melebarkan pembuluh. Otot rangka hampir tidak bergantung, karena kalsiumnya berasal dari dalam. Obat yang sama karena itu lebih terasa pada jantung dan pembuluh, dan dapat menyebabkan pembesaran gusi pada sebagian pasien, temuan yang patut dikenali dokter gigi.

Ketika merencanakan tindakan pada pasien dengan penyakit jantung, pikirkan adrenalin dalam campuran anestesi. Adrenalin memperlambat penyerapan obat sehingga efek lebih lama dan perdarahan lebih sedikit, tetapi dosisnya perlu dibatasi pada pasien tertentu. Tanyakan riwayat dan tekanan darah sebelum menyuntik.

## Penerapan klinis

```visual
{"id": "rahang", "jenis": "zona", "judul": "Otot kunyah", "zona": [{"t": "Elevator", "sub": "menutup", "nada": "good", "butir": ["masseter, temporal"]}, {"t": "Depresor", "sub": "membuka", "nada": "warn", "butir": ["suprahioid"]}, {"t": "Protrusi", "sub": "maju", "nada": "info", "butir": ["pterigoid lateral"]}]}
```

```visual
{"id": "anestesi", "jenis": "alur", "judul": "Anestesi lokal", "langkah": [{"t": "Masuk jaringan", "d": "bentuk basa", "nada": "info"}, {"t": "Masuk saraf", "d": "tembus membran", "nada": "good"}, {"t": "Blok kanal Na", "d": "dari dalam", "nada": "bad"}, {"t": "Sakit hilang", "d": "impuls putus", "nada": "good"}]}
```

**Anestesi lokal** menghambat kanal natrium saraf sehingga potensial aksi tidak terbentuk. Obat harus dalam bentuk basa yang tak bermuatan untuk menembus selubung saraf, lalu bekerja dalam bentuk bermuatan di dalam. Pada jaringan meradang yang asam, lebih sedikit bentuk basa tersedia sehingga anestesi kurang bekerja. Serat kecil cenderung terblok lebih dulu daripada serat besar, sehingga nyeri hilang sebelum sentuhan.

```visual
{"id": "klinik", "jenis": "pasangan", "judul": "Keadaan klinis", "pasangan": [{"a": "Miastenia", "b": "antibodi reseptor ACh"}, {"a": "Botulinum", "b": "hambat pelepasan ACh"}, {"a": "Tetanus", "b": "trismus, kaku"}, {"a": "Bruksisme", "b": "aktivitas otot berlebih"}, {"a": "Infeksi ruang", "b": "trismus"}, {"a": "Organofosfat", "b": "ACh menumpuk"}]}
```

> [!klinis] Kembali ke pasien dengan rahang cepat lelah
> Kelelahan yang meningkat dengan pemakaian dan membaik setelah istirahat, disertai kelopak turun, khas untuk gangguan pada reseptor asetilkolin di sambungan saraf-otot. Catat, jangan menganggapnya sekadar kecemasan, dan rujuk ke dokter. Beri perawatan pendek pada pagi hari dan hindari posisi yang melelahkan.

```visual
{"id": "algo", "jenis": "pohon", "judul": "Algoritma: bius tidak bekerja", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Jaringan sangat meradang?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "pH asam, basa sedikit", "alasan": "Blok saraf lebih jauh.", "nada": "warn"}, "c": {"tanya": "Titik suntik tepat?", "opsi": [{"t": "Ya", "ke": "x"}, {"t": "Tidak", "ke": "y"}]}, "x": {"hasil": "Cari variasi saraf", "alasan": "Teknik tambahan.", "nada": "info"}, "y": {"hasil": "Ulang dengan tepat", "alasan": "Cek anatomi.", "nada": "good"}}}
```

> [!warning] Segera rujuk
> Kesulitan menelan atau bernapas yang memburuk cepat adalah keadaan darurat.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus: kelopak turun dan lelah mengunyah", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Memburuk setelah aktivitas?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Curiga miastenia", "alasan": "Rujuk dokter.", "nada": "warn"}, "c": {"hasil": "Cari sebab lain", "alasan": "Periksa otot dan sendi.", "nada": "good"}}}
```

> [!tip] Ingat
> Kalsium memicu pelepasan transmiter; kalsium juga memicu kontraksi.

Keracunan anestesi lokal terjadi bila kadar di darah terlalu tinggi, misalnya akibat suntikan ke dalam pembuluh atau dosis berlebih. Gejalanya dimulai dari rasa logam, kesemutan sekitar mulut, pusing, gelisah, lalu kejang dan gangguan jantung. Hentikan penyuntikan, panggil bantuan, jaga jalan napas, dan beri oksigen. Aspirasi sebelum menyuntik serta menghitung dosis mencegah sebagian besar kejadian.

Perhatikan juga pasien dengan gangguan hati, karena sebagian anestesi dipecah di sana, dan anak kecil, karena dosis maksimalnya kecil akibat berat badan rendah.

## Sudut Dokter Gigi

Lakukan aspirasi sebelum menyuntik untuk menghindari masuknya anestesi ke pembuluh, hitung dosis maksimal menurut berat badan, dan tanyakan penyakit jantung atau alergi.

Trismus, yaitu sulit membuka mulut, dapat berasal dari infeksi ruang kunyah, cedera otot oleh jarum, gangguan sendi, atau tetanus. Masing-masing butuh penanganan berbeda, sehingga anamnesis waktu mulai dan demam penting.

Pada pasien bruksisme, otot kunyah aktif berlebihan saat tidur, menimbulkan gigi aus, nyeri pagi, dan otot membesar. Pelindung gigitan dan pengelolaan stres membantu, dengan evaluasi berkala.

Jelaskan kepada pasien bahwa rasa tebal setelah anestesi akan hilang perlahan, dan ingatkan agar tidak menggigit bibir atau lidah selagi masih kebas, terutama anak.

Terakhir, catat setiap keluhan kebas yang menetap setelah tindakan, lengkap dengan daerah yang terkena, waktu mulai, dan hasil pemeriksaan sentuh, lalu jadwalkan kontrol agar perbaikan atau perburukan dapat dinilai secara objektif.

## Pola kasus high-yield {highyield}

- Potensial aksi: semua atau tidak.
- Absolut refrakter: kanal natrium inaktif.
- Mielin mempercepat lewat lompatan.
- Kalsium memicu pelepasan transmiter.
- ACh di sambungan saraf-otot.
- Troponin C mengikat kalsium.
- ATP melepas miosin.
- Anestesi lokal: blok kanal natrium.

## Flashcard {kartu}

- [potensial aksi] Ion pemicu fase naik potensial aksi apa? :: Ion natrium
- [potensial aksi] Ion keluar saat repolarisasi membran apa? :: Ion kalium
- [potensial aksi] Prinsip besar potensial aksi disebut apa? :: Semua tidak
- [potensial aksi] Masa tak bisa dirangsang apa namanya? :: Refrakter absolut
- [potensial aksi] Kekuatan rangsang dikodekan lewat apa? :: Frekuensi impuls
- [hantaran impuls] Selubung lemak pengisolasi akson disebut? :: Selubung mielin
- [hantaran impuls] Celah antar mielin disebut apa namanya? :: Nodus Ranvier
- [hantaran impuls] Hantaran melompat disebut apa namanya? :: Hantaran saltatorik
- [hantaran impuls] Serat nyeri tajam cepat bernama apa? :: Serat Adelta
- [hantaran impuls] Serat nyeri tumpul lambat bernama apa? :: Serat tipeC
- [sinaps dan neurotransmiter] Ion pemicu pelepasan transmiter apa namanya? :: Ion kalsium
- [sinaps dan neurotransmiter] Potensial mendekati ambang disebut apa? :: Potensial EPSP
- [sinaps dan neurotransmiter] Potensial menjauhi ambang disebut apa? :: Potensial IPSP
- [sinaps dan neurotransmiter] Penghambat utama di otak bernama apa? :: Zat GABA
- [sinaps dan neurotransmiter] Penjumlahan dari banyak sinaps disebut? :: Penjumlahan spasial
- [sambungan saraf otot] Transmiter sambungan saraf otot apa namanya? :: Asetilkolin ACh
- [sambungan saraf otot] Reseptor otot rangka bertipe apa namanya? :: Reseptor nikotinik
- [sambungan saraf otot] Enzim pemecah asetilkolin apa namanya? :: Asetilkolin esterase
- [sambungan saraf otot] Neuron dan serat ototnya disebut apa? :: Unit motorik
- [sambungan saraf otot] Unit motorik kecil cocok untuk gerak? :: Gerak halus
- [kontraksi otot rangka] Protein filamen tebal otot rangka apa? :: Protein miosin
- [kontraksi otot rangka] Kalsium berikatan pada protein apa? :: Troponin C
- [kontraksi otot rangka] Organel penyimpan kalsium otot apa? :: Retikulum sarkoplasma
- [kontraksi otot rangka] Tanpa ATP otot menjadi bagaimana? :: Kaku mayat
- [kontraksi otot rangka] Sumber energi detik awal otot apa? :: Kreatin fosfat
- [otot jantung dan polos] Sambungan antar sel otot jantung apa? :: Diskus interkalaris
- [otot jantung dan polos] Protein pengikat kalsium otot polos? :: Protein kalmodulin
- [otot jantung dan polos] Jantung tak bisa tetanus karena apa? :: Refrakter panjang
- [otot jantung dan polos] Saraf yang memicu liur encer apa? :: Saraf parasimpatis
- [otot jantung dan polos] Otot polos terdapat di organ apa? :: Dinding pembuluh
- [penerapan klinis] Anestesi lokal menghambat kanal apa? :: Kanal natrium
- [penerapan klinis] Jaringan radang anestesi lemah karena apa? :: Suasana asam
- [penerapan klinis] Antibodi reseptor ACh penyakit apa? :: Miastenia gravis
- [penerapan klinis] Toksin botulinum menghambat pelepasan apa? :: Pelepasan asetilkolin
- [penerapan klinis] Sulit membuka mulut disebut apa? :: Kondisi trismus
- [penerapan klinis] Menggeram gigi saat tidur disebut? :: Kebiasaan bruksisme
- [potensial aksi] Potensial ambang neuron sekitar berapa? :: Minus limapuluhlima
- [sinaps dan neurotransmiter] Reseptor yang langsung membuka kanal disebut? :: Reseptor ionotropik
- [hantaran impuls] Pembentuk mielin saraf tepi apa? :: Sel Schwann
- [kontraksi otot rangka] Saluran membawa potensial ke dalam apa? :: Tubulus T
