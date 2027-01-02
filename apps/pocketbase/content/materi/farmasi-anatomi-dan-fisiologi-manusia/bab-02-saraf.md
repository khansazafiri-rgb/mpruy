<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan urutan peristiwa potensial aksi dan hantarannya.
- Menjelaskan transmisi di sinaps dan sambungan saraf otot.
- Mengenali bagian sistem saraf pusat dan jaras utamanya.
- Membedakan lesi neuron motor atas dan bawah serta memahami lengkung refleks.
- Meramalkan efek simpatis dan parasimpatis pada organ.

## Kasus pembuka

Pak Rudi, 62 tahun, sedang sarapan ketika sendoknya jatuh. Sudut mulut kanan turun, lengan kanan lemah, dan kata-katanya kacau. Istrinya ingin membiarkannya tidur dulu. Anaknya mencatat jam dan memanggil ambulans.

Untuk mengerti mengapa gangguan di satu sisi kepala melumpuhkan sisi tubuh yang berlawanan, dan mengapa jam begitu penting, kita perlu mengikuti perjalanan sinyal saraf: dari satu membran, melewati sambungan, menyusuri jaras, sampai ke otot dan organ.

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Sistem saraf", "d": "menerima, mengolah, menjawab", "anak": [{"t": "Sinyal", "d": "potensial aksi", "anak": [{"t": "Mielin"}]}, {"t": "Sambungan", "d": "sinaps", "anak": [{"t": "NMJ"}]}, {"t": "Pusat", "d": "otak dan medula", "anak": [{"t": "Jaras"}]}, {"t": "Tepi", "d": "saraf, refleks", "anak": [{"t": "UMN, LMN"}]}, {"t": "Otonom", "d": "tak disadari", "anak": [{"t": "Simpatis"}, {"t": "Parasimpatis"}]}]}}
```

Sistem saraf menerima perubahan, mengolahnya, lalu menjawab. Secara anatomis ia dibagi menjadi sistem saraf pusat, yaitu otak dan medula spinalis, serta sistem saraf tepi. Menurut arahnya, serabut aferen membawa informasi menuju pusat dan serabut eferen membawa perintah keluar. Eferen terbagi lagi menjadi somatik untuk otot rangka dan otonom untuk otot polos, otot jantung, serta kelenjar.

Cara memahami bab ini ialah selalu bertanya sinyal sedang berada di mana dan berwujud apa. Di akson ia berwujud perubahan tegangan. Di celah sinaps ia berwujud zat kimia. Di sel sasaran ia berubah lagi menjadi tegangan atau menjadi kerja di dalam sel. Gangguan di tiap perpindahan memberi penyakit dan obat yang berbeda.

## Neuron dan potensial aksi

Satu neuron menerima masukan di dendrit, mengintegrasikannya di badan sel, dan memicu impuls di segmen awal akson, tempat yang disebut zona pemicu. Impuls berjalan sepanjang akson ke terminal yang melepaskan neurotransmiter. Menurut bentuknya neuron dibagi multipolar, bipolar, dan pseudounipolar. Neuron sensorik tubuh umumnya pseudounipolar dengan badan sel di ganglion akar dorsal.

Sinyal pertama yang muncul biasanya potensial lokal. Besarnya sebanding dengan kuat rangsang, melemah seiring jarak, dan dapat dijumlahkan. Bila jumlahnya membawa membran mencapai **ambang**, lahirlah **potensial aksi**, yang bersifat semua atau tidak sama sekali.

```visual
{"id": "graded", "jenis": "banding", "judul": "Potensial lokal dan potensial aksi", "baris": ["Besar", "Jarak", "Penjumlahan"], "panel": [{"judul": "Lokal (graded)", "nilai": ["sebanding rangsang", "melemah", "bisa dijumlahkan"], "nada": "info"}, {"judul": "Aksi", "nilai": ["semua atau tidak sama sekali", "tidak melemah", "tidak dijumlahkan"], "nada": "good"}]}
```

Ada tiga istilah arah. Depolarisasi berarti membran menjadi kurang negatif. Repolarisasi berarti kembali ke nilai istirahat. Hiperpolarisasi berarti lebih negatif daripada istirahat. Berubah dari -90 ke -70 mV sudah termasuk depolarisasi walaupun angkanya masih negatif.

```visual
{"id": "aksi", "jenis": "skema", "judul": "Potensial aksi: ketuk titiknya", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 180\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M45 10 L45 140 L340 140\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45 106.3 L340 106.3\" fill=\"none\" stroke=\"var(--amber)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><path d=\"M45.0 120.8 L93.3 120.8 L122.3 106.3 L151.3 24.6 L190.0 82.3 L219.0 130.4 L267.3 122.7 L335.0 120.8\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"190\" y=\"168.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">waktu (ms)</text><text x=\"14\" y=\"10.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"start\">mV</text><text x=\"312\" y=\"102.3\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">ambang</text><g data-tip=\"ambang: kanal Na+ berpintu tegangan mulai terbuka berantai\"><circle cx=\"122.3\" cy=\"106.3\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"puncak: kanal Na+ terinaktivasi, kanal K+ terbuka\"><circle cx=\"151.3\" cy=\"24.6\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"repolarisasi: K+ keluar\"><circle cx=\"190.0\" cy=\"82.3\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"hiperpolarisasi susulan: kanal K+ masih terbuka\"><circle cx=\"219.0\" cy=\"130.4\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g></svg>", "tab": "Semua", "nada": "info", "butir": ["Urutan peristiwa kanal"]}, {"judul": "Naik", "svg": "<svg viewBox=\"0 0 360 180\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M45 10 L45 140 L340 140\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45 106.3 L340 106.3\" fill=\"none\" stroke=\"var(--amber)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><path d=\"M45.0 120.8 L93.3 120.8 L122.3 106.3 L151.3 24.6 L190.0 82.3 L219.0 130.4 L267.3 122.7 L335.0 120.8\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"190\" y=\"168.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">waktu (ms)</text><text x=\"14\" y=\"10.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"start\">mV</text><text x=\"312\" y=\"102.3\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">ambang</text><g data-tip=\"ambang: kanal Na+ berpintu tegangan mulai terbuka berantai\"><circle cx=\"122.3\" cy=\"106.3\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"3\"/></g><g data-tip=\"puncak: kanal Na+ terinaktivasi, kanal K+ terbuka\"><circle cx=\"151.3\" cy=\"24.6\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"repolarisasi: K+ keluar\"><circle cx=\"190.0\" cy=\"82.3\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"hiperpolarisasi susulan: kanal K+ masih terbuka\"><circle cx=\"219.0\" cy=\"130.4\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g></svg>", "tab": "Ambang", "nada": "good", "butir": ["Na+ masuk"]}, {"judul": "Puncak", "svg": "<svg viewBox=\"0 0 360 180\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M45 10 L45 140 L340 140\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45 106.3 L340 106.3\" fill=\"none\" stroke=\"var(--amber)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><path d=\"M45.0 120.8 L93.3 120.8 L122.3 106.3 L151.3 24.6 L190.0 82.3 L219.0 130.4 L267.3 122.7 L335.0 120.8\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"190\" y=\"168.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">waktu (ms)</text><text x=\"14\" y=\"10.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"start\">mV</text><text x=\"312\" y=\"102.3\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">ambang</text><g data-tip=\"ambang: kanal Na+ berpintu tegangan mulai terbuka berantai\"><circle cx=\"122.3\" cy=\"106.3\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"puncak: kanal Na+ terinaktivasi, kanal K+ terbuka\"><circle cx=\"151.3\" cy=\"24.6\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"3\"/></g><g data-tip=\"repolarisasi: K+ keluar\"><circle cx=\"190.0\" cy=\"82.3\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"hiperpolarisasi susulan: kanal K+ masih terbuka\"><circle cx=\"219.0\" cy=\"130.4\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g></svg>", "tab": "Puncak", "nada": "warn", "butir": ["Na+ terinaktivasi"]}, {"judul": "Turun", "svg": "<svg viewBox=\"0 0 360 180\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M45 10 L45 140 L340 140\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45 106.3 L340 106.3\" fill=\"none\" stroke=\"var(--amber)\" stroke-width=\"1.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><path d=\"M45.0 120.8 L93.3 120.8 L122.3 106.3 L151.3 24.6 L190.0 82.3 L219.0 130.4 L267.3 122.7 L335.0 120.8\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"190\" y=\"168.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">waktu (ms)</text><text x=\"14\" y=\"10.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"start\">mV</text><text x=\"312\" y=\"102.3\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">ambang</text><g data-tip=\"ambang: kanal Na+ berpintu tegangan mulai terbuka berantai\"><circle cx=\"122.3\" cy=\"106.3\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"puncak: kanal Na+ terinaktivasi, kanal K+ terbuka\"><circle cx=\"151.3\" cy=\"24.6\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"repolarisasi: K+ keluar\"><circle cx=\"190.0\" cy=\"82.3\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"3\"/></g><g data-tip=\"hiperpolarisasi susulan: kanal K+ masih terbuka\"><circle cx=\"219.0\" cy=\"130.4\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g></svg>", "tab": "Turun", "nada": "info", "butir": ["K+ keluar"]}]}
```

Saat ambang tercapai, kanal natrium berpintu tegangan terbuka. Natrium masuk, membran makin positif, dan makin banyak kanal terbuka: proses yang memperkuat dirinya. Kanal natrium punya gerbang inaktivasi yang menutup segera setelahnya. Kanal kalium yang lebih lambat lalu terbuka, kalium keluar, dan membran turun kembali. Sering ia melampaui nilai istirahat sebentar sebelum pulih.

Selama banyak kanal natrium masih terinaktivasi, rangsang sekuat apa pun tidak menghasilkan impuls baru. Itu masa refrakter mutlak. Sesudahnya ada masa refrakter relatif, ketika impuls bisa dipicu dengan rangsang lebih kuat. Masa refrakter membatasi frekuensi impuls dan membantu impuls berjalan satu arah.

```visual
{"id": "refrakter", "jenis": "zona", "judul": "Masa refrakter", "zona": [{"t": "Mutlak", "sub": "tak bisa dirangsang", "nada": "bad", "butir": ["Na+ masih terinaktivasi"]}, {"t": "Relatif", "sub": "perlu rangsang kuat", "nada": "warn", "butir": ["K+ masih tinggi"]}, {"t": "Pulih", "sub": "siap", "nada": "good", "butir": ["kanal kembali"]}]}
```

```visual
{"id": "kfrek", "jenis": "kalkulator", "judul": "Kalkulator frekuensi maksimum", "input": [{"k": "r", "l": "Masa refrakter mutlak", "v": 1, "u": "ms"}], "langkah": [], "hasil": {"l": "Frekuensi tertinggi", "f": "1000/r", "u": "impuls/detik", "catatan": "Batas teoretis: satu impuls tiap masa refrakter mutlak."}, "contoh": [{"nama": "refrakter lebih lama", "nilai": {"r": 2}}]}
```

Kuat rangsang tidak diterjemahkan menjadi impuls yang lebih tinggi, melainkan menjadi impuls yang lebih sering dan lebih banyak serabut yang ikut. Seperti pesan singkat berulang: isinya sama, kekerapannya yang berbeda.

Impuls merambat karena arus lokal dari bagian yang terdepolarisasi membawa bagian di sebelahnya mencapai ambang. Tiap segmen membuat impuls baru, sehingga sinyal tidak mengecil. Pada akson bermielin, impuls dibangkitkan di nodus Ranvier sehingga tampak melompat. Hantaran demikian cepat dan hemat energi.

```visual
{"id": "hantar", "jenis": "banding", "judul": "Yang menentukan kecepatan hantar", "baris": ["Efek"], "panel": [{"judul": "Diameter besar", "nilai": ["lebih cepat"], "nada": "good"}, {"judul": "Bermielin", "nilai": ["lompat antar nodus Ranvier, cepat dan hemat"], "nada": "good"}, {"judul": "Demielinisasi", "nilai": ["arus bocor, lambat atau terhambat"], "nada": "bad"}]}
```

```visual
{"id": "kec", "jenis": "kalkulator", "judul": "Kalkulator waktu hantar", "input": [{"k": "p", "l": "Panjang akson", "v": 1, "u": "m"}, {"k": "v", "l": "Kecepatan", "v": 50, "u": "m/s"}], "langkah": [], "hasil": {"l": "Waktu hantar", "f": "p/v*1000", "u": "ms", "catatan": "Waktu = jarak dibagi kecepatan."}, "contoh": [{"nama": "tanpa mielin", "nilai": {"v": 1}}]}
```

```visual
{"id": "kurvakec", "jenis": "kurva", "judul": "Waktu hantar terhadap kecepatan (jarak 1 m)", "kualitatif": true, "x": {"min": 1, "max": 100, "label": "Kecepatan (m/s)"}, "y": {"min": 0, "max": 1000, "label": "Waktu (ms)"}, "seri": [{"nama": "Jarak 1 m", "nada": "info", "titik": [[1, 1000], [2, 500], [5, 200], [10, 100], [20, 50], [50, 20], [100, 10]]}]}
```

Glia menyokong kerja ini. Astrosit menjaga kalium dan membantu sawar darah otak, oligodendrosit membentuk mielin di pusat, sel Schwann di tepi, mikroglia menjadi sel imun, dan ependim melapisi ventrikel.

> [!warning] Kalium mengubah keterangsangan
> Kalium luar yang sedikit naik mendekatkan membran ke ambang, tetapi kenaikan berat dapat menginaktivasi kanal natrium sehingga hantaran justru turun. Kalium rendah membuat membran lebih sukar dirangsang.

Aktivitas listrik banyak sel dapat direkam dari permukaan: EKG untuk jantung, EEG untuk otak, dan EMG untuk otot rangka.

Contoh pasien: pada penyakit yang merusak mielin, orang dapat merasakan penglihatan kabur atau kaki terasa lemah dan keluhan itu memburuk saat badan panas. Selubung yang rusak membuat arus bocor, sehingga impuls nyaris tidak sampai ke ambang di segmen berikutnya; sedikit perubahan kondisi sudah cukup untuk menghentikannya.

Contoh kedua: obat bius lokal menghambat kanal natrium berpintu tegangan pada saraf di sekitar suntikan. Ambang tidak tercapai, impuls nyeri tidak merambat, dan pasien tidak merasakan tindakan walaupun tetap sadar. Begitu obat terbawa aliran darah, kanal kembali berfungsi.

Kecepatan juga berbeda menurut tugas. Serabut besar bermielin membawa informasi posisi dan perintah otot, yang harus tiba dalam hitungan milidetik. Serabut halus tanpa mielin membawa sebagian rasa nyeri dan sinyal otonom yang tidak perlu secepat itu. Itu sebabnya saat kaki tersandung, rasa benturan terasa lebih dulu, lalu nyeri yang tumpul menyusul.

## Sinaps

Sinaps adalah titik sinyal berpindah dari neuron ke sel berikutnya. Pada sinaps kimia, impuls membuka kanal kalsium di terminal, kalsium memicu vesikel melebur dengan membran, lalu neurotransmiter menyeberangi celah dan mengikat reseptor.

```visual
{"id": "sinaps", "jenis": "skema", "judul": "Sinaps kimia: ketuk langkahnya", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 135\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"impuls tiba di terminal saraf\"><rect x=\"30\" y=\"45\" width=\"68\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"64.0\" y=\"71.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">terminal</text></g><g data-tip=\"Ca2+ masuk lewat kanal berpintu tegangan\"><rect x=\"110\" y=\"45\" width=\"68\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"144.0\" y=\"71.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ca2+</text></g><path d=\"M98 68 L109 68\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"109,68 102.7,71.0 102.7,65.0\" fill=\"var(--muted)\"/><g data-tip=\"vesikel melepas neurotransmiter\"><rect x=\"190\" y=\"45\" width=\"68\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"224.0\" y=\"71.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">vesikel</text></g><path d=\"M178 68 L189 68\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"189,68 182.7,71.0 182.7,65.0\" fill=\"var(--muted)\"/><g data-tip=\"neurotransmiter mengikat reseptor pascasinaps\"><rect x=\"270\" y=\"45\" width=\"68\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"304.0\" y=\"71.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">reseptor</text></g><path d=\"M258 68 L269 68\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"269,68 262.7,71.0 262.7,65.0\" fill=\"var(--muted)\"/><text x=\"184\" y=\"122.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap langkah</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Dari listrik ke kimia ke listrik"]}, {"judul": "Masuk", "svg": "<svg viewBox=\"0 0 360 135\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"impuls tiba di terminal saraf\"><rect x=\"30\" y=\"45\" width=\"68\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"64.0\" y=\"71.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">terminal</text></g><g data-tip=\"Ca2+ masuk lewat kanal berpintu tegangan\"><rect x=\"110\" y=\"45\" width=\"68\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"144.0\" y=\"71.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ca2+</text></g><path d=\"M98 68 L109 68\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"109,68 102.7,71.0 102.7,65.0\" fill=\"var(--muted)\"/><g data-tip=\"vesikel melepas neurotransmiter\"><rect x=\"190\" y=\"45\" width=\"68\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"224.0\" y=\"71.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">vesikel</text></g><path d=\"M178 68 L189 68\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"189,68 182.7,71.0 182.7,65.0\" fill=\"var(--muted)\"/><g data-tip=\"neurotransmiter mengikat reseptor pascasinaps\"><rect x=\"270\" y=\"45\" width=\"68\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"304.0\" y=\"71.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">reseptor</text></g><path d=\"M258 68 L269 68\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"269,68 262.7,71.0 262.7,65.0\" fill=\"var(--muted)\"/><text x=\"184\" y=\"122.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap langkah</text></svg>", "tab": "Kalsium", "nada": "warn", "butir": ["Ca2+ pemicu"]}, {"judul": "Lepas", "svg": "<svg viewBox=\"0 0 360 135\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"impuls tiba di terminal saraf\"><rect x=\"30\" y=\"45\" width=\"68\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"64.0\" y=\"71.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">terminal</text></g><g data-tip=\"Ca2+ masuk lewat kanal berpintu tegangan\"><rect x=\"110\" y=\"45\" width=\"68\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"144.0\" y=\"71.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ca2+</text></g><path d=\"M98 68 L109 68\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"109,68 102.7,71.0 102.7,65.0\" fill=\"var(--muted)\"/><g data-tip=\"vesikel melepas neurotransmiter\"><rect x=\"190\" y=\"45\" width=\"68\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"224.0\" y=\"71.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">vesikel</text></g><path d=\"M178 68 L189 68\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"189,68 182.7,71.0 182.7,65.0\" fill=\"var(--muted)\"/><g data-tip=\"neurotransmiter mengikat reseptor pascasinaps\"><rect x=\"270\" y=\"45\" width=\"68\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"304.0\" y=\"71.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">reseptor</text></g><path d=\"M258 68 L269 68\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"269,68 262.7,71.0 262.7,65.0\" fill=\"var(--muted)\"/><text x=\"184\" y=\"122.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap langkah</text></svg>", "tab": "Vesikel", "nada": "good", "butir": ["Eksositosis"]}, {"judul": "Ikat", "svg": "<svg viewBox=\"0 0 360 135\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"impuls tiba di terminal saraf\"><rect x=\"30\" y=\"45\" width=\"68\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"64.0\" y=\"71.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">terminal</text></g><g data-tip=\"Ca2+ masuk lewat kanal berpintu tegangan\"><rect x=\"110\" y=\"45\" width=\"68\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"144.0\" y=\"71.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ca2+</text></g><path d=\"M98 68 L109 68\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"109,68 102.7,71.0 102.7,65.0\" fill=\"var(--muted)\"/><g data-tip=\"vesikel melepas neurotransmiter\"><rect x=\"190\" y=\"45\" width=\"68\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"224.0\" y=\"71.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">vesikel</text></g><path d=\"M178 68 L189 68\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"189,68 182.7,71.0 182.7,65.0\" fill=\"var(--muted)\"/><g data-tip=\"neurotransmiter mengikat reseptor pascasinaps\"><rect x=\"270\" y=\"45\" width=\"68\" height=\"46\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"304.0\" y=\"71.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">reseptor</text></g><path d=\"M258 68 L269 68\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"269,68 262.7,71.0 262.7,65.0\" fill=\"var(--muted)\"/><text x=\"184\" y=\"122.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap langkah</text></svg>", "tab": "Reseptor", "nada": "info", "butir": ["Respons pascasinaps"]}]}
```

Hasilnya bisa mendorong atau menahan. Sinyal eksitatorik membawa sel mendekati ambang, sedangkan sinyal inhibitorik menjauhkannya, misalnya lewat masuknya klorida atau keluarnya kalium. Neuron memutuskan berdasarkan jumlah keseluruhan di zona pemicu.

```visual
{"id": "epsp", "jenis": "banding", "judul": "Sinyal pascasinaps", "baris": ["Arah", "Contoh ion"], "panel": [{"judul": "EPSP", "nilai": ["mendekati ambang", "masuknya muatan positif"], "nada": "good"}, {"judul": "IPSP", "nilai": ["menjauhi ambang", "Cl- masuk atau K+ keluar"], "nada": "bad"}]}
```

Penjumlahan temporal terjadi ketika satu masukan menembak beruntun. Penjumlahan spasial terjadi ketika beberapa masukan aktif hampir bersamaan.

**Sambungan neuromuskular** adalah sinaps antara saraf motorik dan otot rangka. Asetilkolin yang dilepas mengikat reseptor nikotinik di lempeng ujung motorik, muncul potensial lempeng ujung yang normalnya cukup untuk memicu impuls otot. Asetilkolinesterase di celah segera memecah asetilkolin, dan kolin diambil kembali. Pelepasan terjadi dalam paket vesikel, sehingga disebut kuantal.

```visual
{"id": "urutnmj", "jenis": "tahap", "judul": "Dari saraf sampai otot", "tahap": [{"label": "1", "judul": "Impuls", "nada": "info", "butir": ["tiba di terminal"]}, {"label": "2", "judul": "Kalsium", "nada": "warn", "butir": ["vesikel melebur"]}, {"label": "3", "judul": "Asetilkolin", "nada": "good", "butir": ["mengikat nikotinik"]}, {"label": "4", "judul": "Potensial lempeng", "nada": "good", "butir": ["memicu impuls otot"]}, {"label": "5", "judul": "Pemecahan", "nada": "info", "butir": ["asetilkolinesterase"]}]}
```

```visual
{"id": "obatnmj", "jenis": "pasangan", "judul": "Pasangkan zat dengan kerjanya", "pasangan": [{"a": "Botulinum", "b": "menghambat lepasnya asetilkolin"}, {"a": "Tetanus", "b": "menghambat lepasnya GABA dan glisin"}, {"a": "Pankuronium", "b": "menghalangi reseptor nikotinik"}, {"a": "Asetilkolinesterase", "b": "memecah asetilkolin di celah"}, {"a": "Kalsium", "b": "memicu peleburan vesikel"}]}
```

Contoh pasien: orang yang keracunan racun botulinum mengalami kelumpuhan lemas karena asetilkolin tidak dilepaskan, sedangkan pada tetanus otot kejang karena rem penghambat hilang. Dua racun yang sama-sama mengganggu pelepasan vesikel memberi gambaran berlawanan karena zat yang dihambatnya berbeda.

Sinaps juga merupakan tempat tersering obat bekerja, karena di sini ada banyak langkah yang bisa dipengaruhi: pembuatan neurotransmiter, penyimpanannya dalam vesikel, pelepasannya, reseptornya, dan penyingkirannya dari celah. Menambah efek dapat dilakukan dengan menghambat enzim pemecah atau pengambilan kembali. Mengurangi efek dapat dilakukan dengan menghalangi reseptor atau menghambat pelepasan.

Sifat reseptor menentukan hasil. Neurotransmiter yang sama dapat mempercepat satu organ dan memperlambat organ lain, karena yang menentukan adalah reseptor di sel sasaran beserta jalur di belakangnya, bukan zat pembawa pesannya saja. Reseptor berupa kanal ion memberi respons sangat cepat, sedangkan reseptor berpasangan protein G lebih lambat tetapi dapat mengubah banyak proses sekaligus.

Latihan yang berguna: untuk setiap obat atau racun, tanyakan langkah sinaps mana yang diganggu, lalu apakah hasil akhirnya menambah atau mengurangi sinyal. Setelah itu tanyakan sinyal apa yang dibawa. Menghilangkan sinyal penghambat memberi gejala berlebihan, sedangkan menghilangkan sinyal perangsang memberi kelemahan.

## Sistem saraf pusat

Otak mengolah dan memutuskan. Girus presentral di lobus frontal adalah korteks motorik primer dan girus postsentral di lobus parietal korteks sensorik primer. Wilayah tungkai berada lebih ke tengah, wajah dan lengan lebih ke samping.

```visual
{"id": "otak", "jenis": "hierarki", "judul": "Bagian otak dan tugas", "akar": {"t": "Otak", "d": "pusat integrasi", "anak": [{"t": "Korteks", "d": "gerak, rasa, bahasa", "anak": [{"t": "Presentral"}, {"t": "Postsentral"}]}, {"t": "Talamus", "d": "relai rasa", "anak": [{"t": "kecuali hidu"}]}, {"t": "Hipotalamus", "d": "homeostasis", "anak": [{"t": "otonom, endokrin"}]}, {"t": "Serebelum", "d": "koordinasi", "anak": [{"t": "ipsilateral"}]}, {"t": "Batang otak", "d": "napas, sirkulasi", "anak": [{"t": "saraf kranial"}]}]}}
```

Talamus merupakan relai utama rasa, kecuali penghidu. Hipotalamus mengatur otonom, hormon, dan homeostasis. Serebelum mengatur koordinasi; lesinya lazimnya di sisi yang sama dan menimbulkan gerakan tidak terkoordinasi, bukan lumpuh. Batang otak memuat pusat napas dan sirkulasi serta inti saraf kranial.

Cairan serebrospinal dibuat di ventrikel, mengalir dari ventrikel lateral ke ventrikel tiga, lewat akuaduktus ke ventrikel empat, lalu ke ruang subaraknoid.

Medula spinalis dewasa berakhir sekitar vertebra L1 sampai L2, sehingga pungsi lumbal dilakukan di bawahnya, di sela L3-L4 atau L4-L5. Dari medula keluar 31 pasang saraf spinal. Akar dorsal membawa sensorik, akar ventral membawa motorik.

```visual
{"id": "jaras", "jenis": "banding", "judul": "Tiga jaras medula spinalis", "baris": ["Membawa", "Menyilang di"], "panel": [{"judul": "Kolom dorsal", "nilai": ["getar, posisi, raba halus", "medula oblongata"], "nada": "info"}, {"judul": "Spinotalamikus", "nilai": ["nyeri dan suhu", "dekat tempat masuk"], "nada": "warn"}, {"judul": "Kortikospinal", "nilai": ["perintah gerak", "medula oblongata"], "nada": "good"}]}
```

Perbedaan tempat menyilang menjelaskan sindrom setengah medula: di bawah lesi, kelemahan dan hilangnya rasa posisi terjadi di sisi yang sama, sedangkan hilangnya nyeri dan suhu di sisi berlawanan.

Pembuluh otak yang tersumbat memberi pola khas. Arteri serebri media menyuplai permukaan lateral sehingga mengenai wajah, lengan, dan bahasa; arteri serebri anterior lebih mengenai tungkai; arteri serebri posterior mengenai penglihatan.

Pembagian berdasarkan tingkat juga membantu. Medula spinalis menghantarkan jaras naik dan turun serta memusatkan banyak refleks. Bagian otak bawah mengatur hal otomatis seperti napas, tekanan darah, postur, dan keseimbangan. Korteks menangani kesadaran, bahasa, perencanaan, ingatan, dan gerak yang dikehendaki.

Cara melokalisasi dari gejala: kelemahan satu sisi tubuh bersama wajah mengarah ke otak sisi berlawanan. Batas rasa yang jelas melingkari badan dengan kelemahan kedua tungkai mengarah ke medula spinalis. Keluhan yang mengikuti satu jalur dermatom mengarah ke akar saraf, sedangkan yang simetris dari ujung kaki dan tangan mengarah ke banyak saraf tepi sekaligus.

Contoh pasien: orang dengan diabetes lama mengeluh kebas di kedua telapak kaki yang perlahan naik. Luka kecil tidak terasa sehingga terlambat dirawat. Pemeriksaan rasa pada kaki karena itu menjadi bagian kunjungan rutin.

Sawar darah otak membatasi zat yang boleh masuk dari darah ke jaringan saraf, dibentuk sambungan ketat endotel dengan bantuan astrosit dan sel perisit. Sawar ini melindungi otak, tetapi juga menyulitkan banyak obat untuk mencapai sasarannya. Zat yang larut lemak lebih mudah lewat.

Materi kelabu berisi badan sel neuron, materi putih berisi akson bermielin. Di otak besar dan kecil materi kelabu berada di luar, sedangkan di medula spinalis berada di tengah dan dikelilingi materi putih.

## Saraf perifer dan refleks

Saraf tepi dibungkus jaringan ikat berlapis: endoneurium pada tiap serat, perineurium pada berkas, epineurium pada seluruh saraf. Daerah kulit yang dipersarafi satu akar disebut dermatom, dan ia tidak sama dengan wilayah satu saraf tepi.

**Refleks** adalah jawaban cepat yang tidak menunggu kesadaran.

```visual
{"id": "refleks", "jenis": "alur", "judul": "Lengkung refleks", "langkah": [{"t": "Reseptor", "d": "merasakan", "nada": "info"}, {"t": "Aferen", "d": "membawa ke pusat", "nada": "info"}, {"t": "Pusat", "d": "mengolah di medula", "nada": "warn"}, {"t": "Eferen", "d": "membawa perintah", "nada": "good"}, {"t": "Efektor", "d": "otot atau kelenjar", "nada": "good"}]}
```

Refleks regang hanya melewati satu sinaps: otot diregang, gelendong otot terangsang, serabut Ia mengaktifkan neuron motorik otot yang sama, otot berkontraksi. Ketukan lutut memakai jalur ini. Organ tendon Golgi mengukur tegangan dan menurunkan aktivitas otot yang sama. Refleks menarik diri dari nyeri melewati beberapa sinaps, dan pada tungkai disertai peregangan tungkai sebelah untuk menopang badan.

Perintah gerak sadar melewati dua neuron. Neuron motor atas berasal dari korteks atau batang otak. Neuron motor bawah berada di kornu anterior atau inti saraf kranial dan menjadi jalur akhir ke otot.

```visual
{"id": "lesi", "jenis": "banding", "judul": "Lesi neuron motor atas dan bawah", "baris": ["Tonus", "Refleks", "Atrofi"], "panel": [{"judul": "UMN", "nilai": ["meningkat", "meningkat, Babinski", "ringan"], "nada": "warn"}, {"judul": "LMN", "nilai": ["menurun", "menurun atau hilang", "nyata, fasikulasi"], "nada": "bad"}]}
```

```visual
{"id": "lokasi", "jenis": "pohon", "judul": "Algoritma: melokalisasi kelemahan", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Refleks meningkat dan ada Babinski?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Lesi neuron motor atas", "alasan": "Otak atau medula spinalis.", "nada": "warn"}, "c": {"tanya": "Refleks hilang, otot mengecil, fasikulasi?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Lesi neuron motor bawah", "alasan": "Kornu anterior, akar, atau saraf.", "nada": "bad"}, "e": {"tanya": "Lemah makin berat saat dipakai berulang?", "opsi": [{"t": "Ya", "ke": "f"}, {"t": "Tidak", "ke": "g"}]}, "f": {"hasil": "Curigai sambungan saraf otot", "alasan": "Transmisi di NMJ terganggu.", "nada": "info"}, "g": {"hasil": "Periksa otot atau sebab umum", "alasan": "Termasuk elektrolit.", "nada": "info"}}}
```

Pemeriksaan refleks berguna karena tidak bergantung pada kemauan pasien. Refleks yang meningkat berarti rem dari otak berkurang, sedangkan refleks yang hilang berarti salah satu bagian lengkung terputus: reseptor, serabut aferen, pusat di medula, serabut eferen, atau ototnya.

## Saraf otonom

Sistem otonom mengatur organ dalam tanpa disadari lewat dua neuron: praganglion, sinaps di ganglion, lalu pascaganglion. Semua neuron praganglion melepaskan asetilkolin ke reseptor nikotinik.

```visual
{"id": "otonom", "jenis": "banding", "judul": "Simpatis dan parasimpatis", "baris": ["Asal", "Neuron pra ganglion", "Neurotransmiter akhir"], "panel": [{"judul": "Simpatis", "nilai": ["torakolumbal", "pendek", "noradrenalin (keringat: ACh)"], "nada": "warn"}, {"judul": "Parasimpatis", "nilai": ["kraniosakral", "panjang", "asetilkolin"], "nada": "good"}]}
```

Medula adrenal ibarat ganglion simpatis yang dimodifikasi: ia melepaskan epinefrin dan norepinefrin ke darah sehingga memperkuat respons ke seluruh tubuh. Kelenjar keringat adalah pengecualian, dipersarafi simpatis tetapi memakai asetilkolin pada reseptor muskarinik.

```visual
{"id": "reseptor", "jenis": "banding", "judul": "Reseptor otonom utama", "baris": ["Protein G", "Efek khas"], "panel": [{"judul": "Alfa-1", "nilai": ["Gq", "vasokonstriksi"], "nada": "warn"}, {"judul": "Beta-1", "nilai": ["Gs", "denyut dan kontraksi naik"], "nada": "info"}, {"judul": "Beta-2", "nilai": ["Gs", "bronkus melebar"], "nada": "good"}, {"judul": "M2 / M3", "nilai": ["Gi / Gq", "jantung lambat / kelenjar aktif"], "nada": "info"}]}
```

Simpatis menaikkan denyut dan kontraktilitas jantung, melebarkan pupil dan bronkus, menyempitkan sebagian besar pembuluh, menekan gerak usus, dan membantu kandung kemih menyimpan urin. Parasimpatis memperlambat jantung lewat saraf vagus, mengecilkan pupil, menyempitkan bronkus, menambah gerak dan sekresi saluran cerna, dan mengosongkan kandung kemih. Sebagian besar pembuluh darah hanya menerima simpatis.

Refleks baroreseptor contohnya: sensor di sinus karotis dan arkus aorta melaporkan tekanan. Tekanan naik membuat simpatis ditahan dan parasimpatis dirangsang; saat berdiri mendadak yang terjadi sebaliknya.

> [!klinis] Membaca efek obat
> Antimuskarinik seperti atropin memberi denyut cepat, pupil lebar, dan urin sukar keluar. Penyekat beta-1 memperlambat jantung. Penyekat alfa-1 dapat membuat pusing saat berdiri.

Dua sistem otonom tidak selalu berlawanan secara sederhana. Pada kelenjar ludah keduanya merangsang sekresi dengan mutu yang berbeda, dan pada fungsi seksual pria keduanya bekerja berurutan: ereksi terutama parasimpatis, emisi terutama simpatis. Keadaan istirahat juga bukan berarti salah satu mati; keduanya punya tonus dasar yang dinaikkan atau diturunkan sesuai kebutuhan.

Contoh pasien: orang yang mendadak berdiri setelah lama berbaring merasa gelap sesaat. Darah berkumpul di tungkai, tekanan turun, baroreseptor mengurangi sinyal, lalu simpatis menyempitkan pembuluh dan mempercepat jantung. Bila obat atau kerusakan saraf otonom menghalangi jawaban itu, orang tersebut bisa jatuh.

Untuk mengingat efek otonom tanpa menghafal daftar, bayangkan orang yang lari menghindari bahaya: jantung perlu memompa lebih banyak, paru perlu udara lebih banyak, mata perlu menerima lebih banyak cahaya, bahan bakar perlu dilepas, dan pencernaan serta buang air bisa menunggu. Kebalikannya terjadi saat duduk santai sehabis makan.

## Penerapan: kembali ke Pak Rudi

Kelemahan wajah dan lengan kanan disertai gangguan bahasa menunjuk hemisfer kiri, wilayah yang lazimnya disuplai arteri serebri media. Jaras gerak menyilang di medula oblongata, sehingga kerusakan kiri tampak di kanan. Ini lesi neuron motor atas; pada awalnya tonus bisa lemas, lalu meningkat dengan refleks yang berlebihan.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: Pak Rudi, bicara pelo mendadak", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Lengan dan wajah kanan lemah mendadak, bicara pelo. Sisi otak mana yang dicurigai?", "opsi": [{"t": "Hemisfer kiri", "ke": "b"}, {"t": "Hemisfer kanan", "ke": "x1"}, {"t": "Saraf tepi lengan kanan", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Jaras gerak menyilang, sehingga kelemahan kanan berasal dari kiri.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Wajah dan bicara ikut terkena, bukan satu saraf tepi.", "nada": "bad"}, "b": {"tanya": "Apa yang paling mendesak?", "opsi": [{"t": "Bawa segera ke unit stroke, catat jam awal gejala", "ke": "c"}, {"t": "Tunggu sampai besok pagi", "ke": "x3"}, {"t": "Beri obat tidur", "ke": "x4"}]}, "x3": {"hasil": "Berbahaya", "alasan": "Jaringan otak rusak terus; waktu sangat menentukan.", "nada": "bad"}, "x4": {"hasil": "Berbahaya", "alasan": "Menutupi perubahan kesadaran dan menunda pertolongan.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Jam awal gejala menentukan pilihan terapi.", "nada": "good"}}}
```

Di rumah sakit, pemeriksaan pencitraan membedakan sumbatan dari perdarahan sebelum terapi dipilih. Itulah sebabnya keluarga tidak memberi obat apa pun sendiri.

Sesudah keadaan akut lewat, pemulihan bergantung pada latihan yang teratur, bertahap, dan sesuai kemampuan pasien. Dukungan keluarga di rumah membantu latihan itu berlangsung setiap hari tanpa membuat pasien kelelahan atau berkecil hati. Jaringan otak yang mati tidak tumbuh kembali, tetapi sirkuit di sekitarnya dapat mengambil alih sebagian tugas bila terus dipakai. Fisioterapi, latihan bicara, dan latihan menelan dimulai sedini kondisi pasien mengizinkan. Keluarga diajari memposisikan lengan yang lemah, memperhatikan batuk saat makan, dan mencegah jatuh. Pengendalian tekanan darah, gula, dan lemak darah mengurangi risiko serangan berikutnya.

## Sudut Dokter

Dokter memeriksa kekuatan, tonus, refleks, dan rasa untuk menempatkan lesi, lalu memakai pencitraan sesuai dugaan. Lokalisasi mendahului diagnosis: tentukan di mana, baru apa sebabnya.

## Sudut Apoteker

Apoteker mengenali efek antikolinergik yang menumpuk pada lansia yang minum beberapa obat sekaligus: mulut kering, sembelit, retensi urin, dan bingung. Ia juga memperhatikan obat yang dapat memperberat gangguan sambungan saraf otot dan mengingatkan keluarga agar tidak menghentikan obat pencegah stroke tanpa anjuran dokter.

## Pola kasus high-yield {highyield}

- Potensial aksi: Na+ masuk (naik), K+ keluar (turun).
- Refrakter mutlak: Na+ terinaktivasi.
- Mielin mempercepat hantaran secara melompat.
- Ca2+ memicu pelepasan neurotransmiter.
- Kolom dorsal dan kortikospinal menyilang di medula oblongata; spinotalamikus dekat tempat masuk.
- UMN: hiperrefleksia; LMN: arefleksia dan atrofi.
- Simpatis torakolumbal; parasimpatis kraniosakral.
- Keringat: simpatis memakai asetilkolin.

## Flashcard {kartu}

- [neuron dan potensial aksi] Apa lokasi pemicu potensial aksi neuron? :: Segmen awal akson
- [neuron dan potensial aksi] Apa ion masuk pada fase naik? :: Natrium
- [neuron dan potensial aksi] Apa ion keluar pada fase turun? :: Kalium
- [neuron dan potensial aksi] Apa sebab masa refrakter mutlak terjadi? :: Kanal Na+ terinaktivasi
- [neuron dan potensial aksi] Apa arti prinsip semua atau tidak? :: Amplitudo impuls tetap
- [neuron dan potensial aksi] Apa cara mengodekan rangsang yang kuat? :: Frekuensi impuls naik
- [neuron dan potensial aksi] Apa tempat lompatan impuls akson bermielin? :: Nodus Ranvier
- [neuron dan potensial aksi] Apa akibat demielinisasi pada hantaran saraf? :: Lambat atau terhambat
- [sinaps] Apa ion pemicu pelepasan neurotransmiter di terminal? :: Kalsium
- [sinaps] Apa neurotransmiter di sambungan saraf otot? :: Asetilkolin
- [sinaps] Apa enzim pemecah asetilkolin di celah? :: Asetilkolinesterase
- [sinaps] Apa arti sinyal inhibitorik pada neuron? :: Menjauhi ambang
- [sinaps] Apa penjumlahan dari satu masukan beruntun? :: Penjumlahan temporal
- [sinaps] Apa penjumlahan dari banyak masukan serentak? :: Penjumlahan spasial
- [sinaps] Apa racun penghambat pelepasan asetilkolin otot? :: Botulinum
- [sinaps] Apa zat yang dihambat racun tetanus? :: GABA dan glisin
- [sistem saraf pusat] Apa letak korteks motorik primer otak? :: Girus presentral
- [sistem saraf pusat] Apa relai utama rasa menuju korteks? :: Talamus
- [sistem saraf pusat] Apa fungsi utama serebelum pada gerak? :: Koordinasi
- [sistem saraf pusat] Apa batas bawah medula spinalis dewasa? :: Sekitar L1 sampai L2
- [sistem saraf pusat] Apa jaras pembawa nyeri dan suhu? :: Spinotalamikus
- [sistem saraf pusat] Apa tempat menyilang jaras kortikospinal utama? :: Medula oblongata
- [sistem saraf pusat] Apa jumlah pasang saraf spinal manusia? :: 31 pasang
- [sistem saraf pusat] Apa arteri tersering wajah dan lengan? :: Arteri serebri media
- [saraf perifer dan refleks] Apa lima komponen lengkung refleks berurutan? :: Reseptor, aferen, pusat, eferen, efektor
- [saraf perifer dan refleks] Apa reseptor pada refleks regang otot? :: Gelendong otot
- [saraf perifer dan refleks] Apa yang diukur organ tendon Golgi? :: Tegangan otot
- [saraf perifer dan refleks] Apa jumlah sinaps refleks ketuk lutut? :: Satu sinaps
- [saraf perifer dan refleks] Apa tanda khas lesi motor atas? :: Hiperrefleksia dan Babinski
- [saraf perifer dan refleks] Apa tanda khas lesi motor bawah? :: Atrofi dan arefleksia
- [saraf perifer dan refleks] Apa akar saraf pembawa informasi sensorik? :: Akar dorsal
- [saraf perifer dan refleks] Apa selubung berkas saraf tepi itu? :: Perineurium
- [saraf otonom] Apa asal keluaran saraf simpatis? :: Torakolumbal
- [saraf otonom] Apa asal keluaran saraf parasimpatis? :: Kraniosakral
- [saraf otonom] Apa neurotransmiter semua neuron pra ganglion? :: Asetilkolin
- [saraf otonom] Apa pengecualian simpatis pada kelenjar keringat? :: Memakai asetilkolin
- [saraf otonom] Apa reseptor jantung penaik denyut nadi? :: Beta-1
- [saraf otonom] Apa reseptor pelebar bronkus yang utama? :: Beta-2
- [saraf otonom] Apa efek parasimpatis pada ukuran pupil? :: Mengecilkan pupil
- [saraf otonom] Apa organ mirip ganglion penghasil adrenalin? :: Medula adrenal
