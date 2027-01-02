<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan mengapa kurva kadar setelah minum obat naik lalu turun.
- Menghitung konstanta absorpsi, Tmaks, Cmaks, dan bioavailabilitas.
- Membedakan pengaruh laju dan jumlah absorpsi pada kurva.
- Menafsirkan hasil bioekivalensi.
- Mengubah dosis sediaan segera ke lepas lambat dengan aman.

## Kasus pembuka

Bu Ratna, 68 tahun, minum tablet 100 mg empat kali sehari. Ia sering melewatkan dosis siang dan malam. Cucunya bertanya apakah obatnya bisa diganti dengan tablet yang cukup diminum dua kali, dan apakah boleh dihaluskan karena neneknya sulit menelan.

Kedua pertanyaan itu sederhana bunyinya, tetapi jawabannya bergantung pada bagaimana obat masuk ke tubuh. Bila kita salah mengganti dosis, kadar bisa terlalu rendah atau terlalu tinggi. Bila tablet lepas lambat dihaluskan, seluruh isinya bisa keluar sekaligus. Bab ini menyiapkan alat untuk menjawabnya.

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Pemberian oral", "d": "dari telan sampai kadar", "anak": [{"t": "Jalan", "d": "masuk tubuh", "anak": [{"t": "Lintas pertama"}, {"t": "F"}]}, {"t": "Model", "d": "naik lalu turun", "anak": [{"t": "ka"}, {"t": "k"}]}, {"t": "Puncak", "d": "waktu dan tinggi", "anak": [{"t": "Tmaks"}, {"t": "Cmaks"}]}, {"t": "Ukur", "d": "bandingkan", "anak": [{"t": "AUC"}, {"t": "BE"}]}, {"t": "Lepas lambat", "d": "sediaan", "anak": [{"t": "Konversi dosis"}]}]}}
```

Pada bab sebelumnya obat disuntikkan langsung ke pembuluh darah, sehingga seluruh dosis hadir pada detik pertama. Obat yang ditelan tidak begitu. Ia harus hancur, melarut, menembus usus, dan melewati hati sebelum sampai ke sirkulasi. Dua hal baru muncul: **berapa banyak** yang berhasil sampai dan **seberapa cepat** datangnya. Keduanya berbeda, dan seluruh bab ini berputar pada perbedaan itu.

Pegang satu gambaran sederhana sepanjang bab: ada dua wadah berurutan. Wadah pertama adalah saluran cerna, tempat dosis menunggu. Wadah kedua adalah tubuh, yaitu kompartemen yang sama dengan bab sebelumnya. Obat mengalir dari wadah pertama ke wadah kedua, lalu keluar dari tubuh. Kadar yang kita ukur hanya menggambarkan isi wadah kedua.

## Perjalanan obat dan bioavailabilitas

**Bioavailabilitas**, ditulis F, adalah bagian dosis yang mencapai sirkulasi sistemik dalam bentuk utuh. Nilainya antara 0 dan 1. Obat IV mempunyai F sama dengan 1 karena tidak melewati hambatan apa pun.

```visual
{"id": "jalan", "jenis": "skema", "judul": "Jalan obat oral: ketuk tiap tahap", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 226\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"tablet harus hancur dan zat aktif melarut dulu\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Larut di saluran cerna</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"permeabilitas; sebagian dipompa balik atau dimetabolisme di dinding usus\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tembus dinding usus</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"metabolisme lintas pertama mengurangi obat utuh\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Lewat hati (vena porta)</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"hanya bagian ini yang dihitung sebagai F\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sirkulasi sistemik</text></g><text x=\"180\" y=\"214.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">F = bagian dosis utuh yang sampai</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Empat tahap sebelum F"]}, {"judul": "Melarut", "svg": "<svg viewBox=\"0 0 360 226\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"tablet harus hancur dan zat aktif melarut dulu\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Larut di saluran cerna</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"permeabilitas; sebagian dipompa balik atau dimetabolisme di dinding usus\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tembus dinding usus</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"metabolisme lintas pertama mengurangi obat utuh\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Lewat hati (vena porta)</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"hanya bagian ini yang dihitung sebagai F\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sirkulasi sistemik</text></g><text x=\"180\" y=\"214.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Larut di saluran cerna</text></svg>", "tab": "Larut", "nada": "warn", "butir": ["Obat sukar larut: absorpsi dibatasi disolusi"]}, {"judul": "Dinding usus", "svg": "<svg viewBox=\"0 0 360 226\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"tablet harus hancur dan zat aktif melarut dulu\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Larut di saluran cerna</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"permeabilitas; sebagian dipompa balik atau dimetabolisme di dinding usus\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tembus dinding usus</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"metabolisme lintas pertama mengurangi obat utuh\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Lewat hati (vena porta)</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"hanya bagian ini yang dihitung sebagai F\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sirkulasi sistemik</text></g><text x=\"180\" y=\"214.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tembus dinding usus</text></svg>", "tab": "Usus", "nada": "warn", "butir": ["Permeabilitas, pompa keluar, enzim usus"]}, {"judul": "Hati", "svg": "<svg viewBox=\"0 0 360 226\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"tablet harus hancur dan zat aktif melarut dulu\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Larut di saluran cerna</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"permeabilitas; sebagian dipompa balik atau dimetabolisme di dinding usus\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tembus dinding usus</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"metabolisme lintas pertama mengurangi obat utuh\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Lewat hati (vena porta)</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"hanya bagian ini yang dihitung sebagai F\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sirkulasi sistemik</text></g><text x=\"180\" y=\"214.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Lewat hati (vena porta)</text></svg>", "tab": "Hati", "nada": "bad", "butir": ["Lintas pertama: F = f x (1 - ER)"]}]}
```

Ketika diminum, obat padat lebih dulu terurai menjadi partikel, lalu zat aktifnya melarut. Obat yang belum larut tidak dapat menembus dinding usus. Sesudah menembus, sebagian bisa dipompa kembali ke rongga usus oleh protein pengangkut seperti P-glikoprotein, atau dirombak enzim di dinding usus. Darah dari usus kemudian masuk ke vena porta menuju hati.

Hati dapat merombak sebagian besar obat sebelum sampai ke jantung. Inilah **eliminasi lintas pertama**. Katzung merumuskan F sebagai fraksi yang terabsorpsi dikalikan bagian yang lolos dari ekstraksi hati, F = f x (1 - ER). ER adalah rasio ekstraksi, yaitu klirens hati dibagi aliran darah hati. Jika f 0,8 dan ER 0,5, maka F hanya 0,4.

```visual
{"id": "sebabf", "jenis": "banding", "judul": "Tiga sebab F kurang dari 100%", "baris": ["Contoh mekanisme", "Yang bisa dilakukan"], "panel": [{"judul": "Absorpsi tidak lengkap", "nilai": ["obat terlalu polar atau tidak larut", "formulasi, garam, ukuran partikel"], "nada": "info"}, {"judul": "Dipompa atau dirombak di usus", "nilai": ["P-glikoprotein, CYP3A4 usus", "perhatikan interaksi"], "nada": "warn"}, {"judul": "Lintas pertama hati", "nilai": ["ekstraksi tinggi", "dosis oral lebih besar atau rute lain"], "nada": "bad"}]}
```

Lintas pertama menjelaskan mengapa dosis oral beberapa obat jauh lebih besar daripada dosis suntiknya. Ia juga menjelaskan interaksi: obat yang menghambat enzim hati atau usus dapat menaikkan F obat lain secara besar, sedangkan penginduksi menurunkannya.

Contoh pasien: dua orang minum dosis yang sama dari obat berekstraksi hati tinggi. Orang pertama mempunyai hati normal, sehingga hanya sebagian kecil obat lolos. Orang kedua mempunyai sirosis dengan aliran darah yang melewati hati lewat jalur pintas, sehingga jauh lebih banyak obat utuh masuk ke sirkulasi. Tablet yang sama dapat menimbulkan paparan yang jauh berbeda, walaupun dosisnya tidak diubah. Karena itu penyakit hati membuat dosis oral obat seperti ini perlu dipikirkan ulang.

Bedakan dua sumber kehilangan ketika membaca data. Bila F rendah karena obat tidak terabsorpsi, memperbaiki formulasi dapat membantu. Bila F rendah karena lintas pertama, formulasi yang lebih cepat larut tidak banyak menolong. Pilihan yang masuk akal adalah dosis lebih besar, rute lain seperti sublingual atau transdermal, atau obat lain.

Kelarutan juga bergantung pada pH dan bentuk terion. Asam lemah lebih banyak tak terion pada pH rendah, dan basa lemah pada pH tinggi. Bentuk tak terion lebih mudah menembus membran, tetapi bentuk terion biasanya lebih mudah larut. Selain itu luas permukaan usus halus jauh lebih besar daripada lambung, sehingga banyak asam lemah tetap diserap terutama di usus.

```visual
{"id": "ionisasi", "jenis": "simulasi", "model": "ionisasi", "judul": "pH dan bentuk tak terion"}
```

## Model oral satu kompartemen

Kini kita gambarkan seluruh perjalanan tadi dengan satu angka kecepatan. Obat di saluran cerna masuk ke tubuh secara orde satu dengan **konstanta absorpsi ka**, lalu dibuang dengan konstanta eliminasi k. Kadar pada waktu t diberikan oleh persamaan Bateman:

C = F x D x ka / (V x (ka - k)) x (e^(-kt) - e^(-ka t))

Persamaan itu memuat dua peluruhan. Yang pertama, e^(-kt), berasal dari eliminasi. Yang kedua, e^(-ka t), menunjukkan obat yang masih menunggu di usus. Saat t nol keduanya bernilai 1, sehingga selisihnya nol dan kadar memang nol. Ketika waktu bertambah, sisa di usus habis dan selisih itu tinggal dipengaruhi eliminasi.

```visual
{"id": "tahapkurva", "jenis": "skema", "judul": "Kurva oral: ketuk titiknya", "panel": [{"judul": "Keseluruhan", "svg": "<svg viewBox=\"0 0 360 180\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M45 10 L45 140 L340 140\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45.0 140.0 L57.1 73.5 L69.2 48.4 L82.5 42.3 L117.5 57.3 L141.7 71.2 L190.0 93.7 L262.5 114.5 L335.0 126.0\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"190\" y=\"168.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">waktu (jam)</text><text x=\"14\" y=\"10.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"start\">C</text><text x=\"45.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">0</text><text x=\"117.5\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">3</text><text x=\"190.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">6</text><text x=\"262.5\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">9</text><text x=\"335.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">12</text><g data-tip=\"fase naik: absorpsi lebih cepat daripada eliminasi\"><circle cx=\"57.1\" cy=\"73.5\" r=\"9\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"puncak: laju masuk sama dengan laju keluar; Cmaks 7,3 mg/L pada 1,55 jam\"><circle cx=\"82.5\" cy=\"42.3\" r=\"9\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"fase turun: eliminasi mendominasi\"><circle cx=\"190.0\" cy=\"93.7\" r=\"9\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g></svg>", "tab": "Semua", "nada": "info", "butir": ["Naik, puncak, turun"]}, {"judul": "Fase naik", "svg": "<svg viewBox=\"0 0 360 180\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M45 10 L45 140 L340 140\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45.0 140.0 L57.1 73.5 L69.2 48.4 L82.5 42.3 L117.5 57.3 L141.7 71.2 L190.0 93.7 L262.5 114.5 L335.0 126.0\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"190\" y=\"168.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">waktu (jam)</text><text x=\"14\" y=\"10.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"start\">C</text><text x=\"45.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">0</text><text x=\"117.5\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">3</text><text x=\"190.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">6</text><text x=\"262.5\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">9</text><text x=\"335.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">12</text><g data-tip=\"fase naik: absorpsi lebih cepat daripada eliminasi\"><circle cx=\"57.1\" cy=\"73.5\" r=\"9\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"3\"/></g><g data-tip=\"puncak: laju masuk sama dengan laju keluar; Cmaks 7,3 mg/L pada 1,55 jam\"><circle cx=\"82.5\" cy=\"42.3\" r=\"9\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"fase turun: eliminasi mendominasi\"><circle cx=\"190.0\" cy=\"93.7\" r=\"9\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g></svg>", "tab": "Naik", "nada": "good", "butir": ["Absorpsi menang"]}, {"judul": "Puncak", "svg": "<svg viewBox=\"0 0 360 180\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M45 10 L45 140 L340 140\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45.0 140.0 L57.1 73.5 L69.2 48.4 L82.5 42.3 L117.5 57.3 L141.7 71.2 L190.0 93.7 L262.5 114.5 L335.0 126.0\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"190\" y=\"168.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">waktu (jam)</text><text x=\"14\" y=\"10.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"start\">C</text><text x=\"45.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">0</text><text x=\"117.5\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">3</text><text x=\"190.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">6</text><text x=\"262.5\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">9</text><text x=\"335.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">12</text><g data-tip=\"fase naik: absorpsi lebih cepat daripada eliminasi\"><circle cx=\"57.1\" cy=\"73.5\" r=\"9\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"puncak: laju masuk sama dengan laju keluar; Cmaks 7,3 mg/L pada 1,55 jam\"><circle cx=\"82.5\" cy=\"42.3\" r=\"9\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"3\"/></g><g data-tip=\"fase turun: eliminasi mendominasi\"><circle cx=\"190.0\" cy=\"93.7\" r=\"9\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g></svg>", "tab": "Puncak", "nada": "warn", "butir": ["Masuk = keluar"]}, {"judul": "Fase turun", "svg": "<svg viewBox=\"0 0 360 180\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M45 10 L45 140 L340 140\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45.0 140.0 L57.1 73.5 L69.2 48.4 L82.5 42.3 L117.5 57.3 L141.7 71.2 L190.0 93.7 L262.5 114.5 L335.0 126.0\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><text x=\"190\" y=\"168.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">waktu (jam)</text><text x=\"14\" y=\"10.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"start\">C</text><text x=\"45.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">0</text><text x=\"117.5\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">3</text><text x=\"190.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">6</text><text x=\"262.5\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">9</text><text x=\"335.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">12</text><g data-tip=\"fase naik: absorpsi lebih cepat daripada eliminasi\"><circle cx=\"57.1\" cy=\"73.5\" r=\"9\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"puncak: laju masuk sama dengan laju keluar; Cmaks 7,3 mg/L pada 1,55 jam\"><circle cx=\"82.5\" cy=\"42.3\" r=\"9\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"fase turun: eliminasi mendominasi\"><circle cx=\"190.0\" cy=\"93.7\" r=\"9\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"3\"/></g></svg>", "tab": "Turun", "nada": "bad", "butir": ["Kemiringan = -k bila ka jauh lebih besar"]}]}
```

```visual
{"id": "urutan", "jenis": "alur", "judul": "Keseimbangan di sepanjang waktu", "langkah": [{"t": "t = 0", "d": "belum ada obat di plasma", "nada": "info"}, {"t": "Naik", "d": "laju absorpsi > laju eliminasi", "nada": "good"}, {"t": "Puncak", "d": "keduanya sama", "nada": "warn"}, {"t": "Turun", "d": "laju absorpsi < laju eliminasi", "nada": "bad"}]}
```

Contoh: D 500 mg, F 0,8, V 40 L, ka 1,5 per jam, k 0,2 per jam. Bagian depan persamaan bernilai 0,8 x 500 x 1,5 dibagi 40 x 1,3, yaitu 11,5 mg/L. Pada jam ke-3, e^(-0,6) = 0,55 dan e^(-4,5) = 0,011, sehingga C sekitar 6,2 mg/L. Perhatikan bahwa suku absorpsi hampir lenyap sesudah beberapa waktu paruh absorpsi.

Model ini memakai beberapa asumsi. Absorpsi dianggap orde satu, artinya makin banyak obat tersisa di usus, makin banyak yang masuk tiap jam. Eliminasi juga orde satu, dan F serta V tidak berubah selama pengamatan. Obat yang pelepasannya diatur, yang diangkut oleh pengangkut yang jenuh, atau yang mengalami sirkulasi enterohepatik tidak selalu patuh pada asumsi ini. Kurva dengan dua puncak adalah salah satu tandanya.

Contoh pasien: seorang pasien melaporkan efek obat baru terasa sekitar satu setengah jam setelah minum dan mereda pada malam hari. Pola itu cocok dengan kurva yang naik, mencapai puncak, lalu turun mengikuti eliminasi.

## Konstanta absorpsi

ka mengatur cepat atau lambatnya obat datang. Waktu paruh absorpsi = 0,693 / ka. Bila ka 1,5 per jam, separuh obat yang tersisa di usus terserap tiap 0,46 jam.

```visual
{"id": "kurvaka", "jenis": "kurva", "judul": "Sama dosis, beda kecepatan absorpsi", "kualitatif": true, "x": {"min": 0, "max": 12, "label": "Waktu (jam)"}, "y": {"min": 0, "max": 10, "label": "Kadar (mg/L)"}, "seri": [{"nama": "ka cepat (1,5/jam)", "nada": "good", "titik": [[0, 0], [0.5, 5.0], [1, 6.9], [1.6, 7.3], [3, 6.2], [6, 3.5], [9, 1.9], [12, 1.05]]}, {"nama": "ka lambat (0,4/jam)", "nada": "bad", "titik": [[0, 0], [1, 3.0], [2, 4.4], [3.5, 5.0], [6, 4.2], [9, 2.7], [12, 1.7]]}]}
```

Perhatikan kedua kurva. Dosis, V, dan k sama, hanya ka berbeda. Absorpsi lambat membuat puncak lebih rendah dan lebih mundur, tetapi luas di bawah kurva keduanya sama, asalkan F sama.

Untuk mencari ka, cara klasiknya ialah **metode residual**. Pada fase akhir, obat di usus sudah habis sehingga ln C turun lurus dengan kemiringan -k. Garis itu diperpanjang ke waktu awal. Pada titik awal, nilai garis lebih tinggi daripada kadar sebenarnya, dan selisihnya disebut residual. Grafik ln residual terhadap waktu berupa garis lurus dengan kemiringan -ka.

```visual
{"id": "residual", "jenis": "tahap", "judul": "Metode residual mencari ka", "tahap": [{"label": "1", "judul": "Garis akhir", "nada": "info", "butir": ["regresi ln C fase turun"]}, {"label": "2", "judul": "Ekstrapolasi", "nada": "info", "butir": ["ke waktu awal"]}, {"label": "3", "judul": "Selisih", "nada": "warn", "butir": ["nilai garis - kadar teramati"]}, {"label": "4", "judul": "Garis residual", "nada": "good", "butir": ["kemiringan ln = -ka"]}]}
```

```visual
{"id": "kres", "jenis": "kalkulator", "judul": "Kalkulator ka dari dua residual", "input": [{"k": "r1", "l": "Residual pertama", "v": 8, "u": "mg/L"}, {"k": "t1", "l": "Waktu pertama", "v": 0.5, "u": "jam"}, {"k": "r2", "l": "Residual kedua", "v": 2, "u": "mg/L"}, {"k": "t2", "l": "Waktu kedua", "v": 1.5, "u": "jam"}], "langkah": [{"k": "ka", "l": "Konstanta absorpsi", "f": "log(r1/r2)/(t2-t1)", "u": "/jam"}], "hasil": {"l": "Waktu paruh absorpsi", "f": "0.693/ka", "u": "jam", "catatan": "log adalah logaritma natural."}, "contoh": [{"nama": "residual turun lebih lambat", "nilai": {"r2": 4}}]}
```

Kita coba dengan angka. Garis fase akhir diperpanjang ke jam 0,5 memberi nilai 10,4 mg/L, padahal kadar terukur hanya 5,0 mg/L. Residualnya 5,4 mg/L. Pada jam 1,5 garis memberi 8,5 mg/L dan kadar terukur 7,3 mg/L, sehingga residual 1,2 mg/L. Residual turun dari 5,4 ke 1,2 dalam satu jam, jadi ka = ln(5,4/1,2) sekitar 1,5 per jam. Hasil ini cocok dengan nilai yang dipakai pada contoh sebelumnya.

Metode residual peka terhadap titik sampel awal. Kalau sampel awal terlalu sedikit, garis residual dibentuk oleh satu atau dua titik saja dan ka menjadi kasar. Rancangan sampling yang baik menaruh beberapa titik sebelum puncak, sekitar puncak, dan beberapa titik pada fase akhir.

Metode itu mengandaikan ka jauh lebih besar daripada k. Bila terbalik, fase akhir ditentukan oleh absorpsi. Keadaan ini disebut **flip-flop**: kemiringan akhir sebenarnya -ka, bukan -k. Sediaan lepas lambat sering berperilaku demikian, dan satu-satunya cara memastikannya adalah membandingkan dengan data IV.

```visual
{"id": "flip", "jenis": "banding", "judul": "Normal dibanding flip-flop", "baris": ["Konstanta yang lebih besar", "Kemiringan fase akhir"], "panel": [{"judul": "Keadaan lazim", "nilai": ["ka jauh lebih besar dari k", "-k"], "nada": "good"}, {"judul": "Flip-flop", "nilai": ["k lebih besar dari ka", "-ka"], "nada": "bad"}]}
```

Ada pula waktu tunda atau lag time, yaitu jeda sebelum kadar mulai naik, misalnya pada tablet salut enterik yang baru larut di usus. Jeda itu digeser dari waktu sebelum menghitung.

**Wagner-Nelson** adalah cara lain yang menaksir fraksi obat yang sudah diserap pada tiap waktu, tanpa mengandaikan orde absorpsi. Ia memakai kadar, k, dan luas di bawah kurva. Ia cocok untuk obat yang mengikuti satu kompartemen.

```visual
{"id": "wn", "jenis": "tahap", "judul": "Wagner-Nelson secara ringkas", "tahap": [{"label": "1", "judul": "Data", "nada": "info", "butir": ["kadar oral lengkap"]}, {"label": "2", "judul": "k", "nada": "info", "butir": ["dari fase akhir"]}, {"label": "3", "judul": "AUC", "nada": "warn", "butir": ["trapesium 0 sampai t"]}, {"label": "4", "judul": "Fraksi", "nada": "good", "butir": ["(Ct + k AUC0-t) / (k AUC0-tak hingga)"]}]}
```

```visual
{"id": "kwn", "jenis": "kalkulator", "judul": "Kalkulator fraksi terabsorpsi", "input": [{"k": "ct", "l": "Kadar pada t", "v": 5, "u": "mg/L"}, {"k": "k", "l": "k", "v": 0.2, "u": "/jam"}, {"k": "a", "l": "AUC 0-t", "v": 20, "u": "mg.jam/L"}, {"k": "ai", "l": "AUC 0-tak hingga", "v": 50, "u": "mg.jam/L"}], "langkah": [], "hasil": {"l": "Fraksi terabsorpsi", "f": "(ct+k*a)/(k*ai)*100", "u": "%", "catatan": "Asumsi: satu kompartemen."}, "contoh": [{"nama": "waktu lebih lama", "nilai": {"ct": 3, "a": 34}}]}
```

## Cmaks dan Tmaks

Puncak kurva terjadi ketika laju masuk sama dengan laju keluar. Waktunya **Tmaks = ln(ka/k) / (ka - k)**. Pada contoh tadi Tmaks = ln 7,5 / 1,3, sekitar 1,55 jam. Memasukkan Tmaks ke persamaan Bateman memberi **Cmaks**, sekitar 7,3 mg/L.

Perhatikan bahwa Tmaks hanya bergantung pada ka dan k, bukan pada dosis, F, atau V. Menggandakan dosis menggandakan Cmaks, tetapi puncaknya tetap datang pada waktu yang sama.

```visual
{"id": "kpuncak", "jenis": "kalkulator", "judul": "Kalkulator Tmaks dan Cmaks", "input": [{"k": "D", "l": "Dosis oral", "v": 500, "u": "mg"}, {"k": "F", "l": "Bioavailabilitas", "v": 0.8, "u": ""}, {"k": "V", "l": "Volume distribusi", "v": 40, "u": "L"}, {"k": "ka", "l": "ka", "v": 1.5, "u": "/jam"}, {"k": "k", "l": "k", "v": 0.2, "u": "/jam"}], "langkah": [{"k": "tm", "l": "Tmaks", "f": "log(ka/k)/(ka-k)", "u": "jam"}], "hasil": {"l": "Cmaks", "f": "F*D*ka/(V*(ka-k))*(pow(2.718282,0-k*tm)-pow(2.718282,0-ka*tm))", "u": "mg/L", "catatan": "Berlaku bila ka tidak sama dengan k."}, "contoh": [{"nama": "absorpsi lambat", "nilai": {"ka": 0.4}}]}
```

```visual
{"id": "pengaruh", "jenis": "banding", "judul": "Apa yang mengubah apa", "baris": ["Cmaks", "Tmaks", "AUC"], "panel": [{"judul": "ka turun", "nilai": ["turun", "mundur", "tetap"], "nada": "warn"}, {"judul": "F turun", "nilai": ["turun", "tetap", "turun"], "nada": "bad"}, {"judul": "CL turun", "nilai": ["naik", "mundur", "naik"], "nada": "info"}, {"judul": "Dosis naik", "nilai": ["naik", "tetap", "naik"], "nada": "good"}]}
```

Makanan sering mengubah kurva. Lambung yang penuh memperlambat pengosongan, sehingga puncak mundur, sementara jumlah yang diserap bisa tetap, naik, atau turun.

```visual
{"id": "makan", "jenis": "zona", "judul": "Bahan pertimbangan makanan", "zona": [{"t": "Ditunda", "sub": "Tmaks mundur", "nada": "warn", "butir": ["lambung lebih lama kosong", "F bisa tetap"]}, {"t": "Naik", "sub": "obat larut lemak", "nada": "good", "butir": ["garam empedu membantu melarutkan"]}, {"t": "Turun", "sub": "terikat atau terurai", "nada": "bad", "butir": ["misalnya kelasi dengan ion logam"]}]}
```

Cmaks penting untuk obat yang efek atau racunnya terkait puncak. AUC penting untuk paparan total. Tmaks memberi gambaran kapan efek diharapkan muncul, misalnya pada obat nyeri.

Contoh pasien: dua tablet obat nyeri mengandung dosis yang sama dan memberi AUC yang sama. Tablet pertama mencapai puncak dalam 30 menit, tablet kedua dalam 3 jam. Bagi pasien yang ingin nyeri cepat reda, tablet pertama lebih berguna, walaupun jumlah obat yang masuk identik. Sebaliknya, untuk obat yang menimbulkan mual ketika puncaknya tinggi, puncak yang lebih landai justru menguntungkan.

Hati-hati membaca Tmaks. Nilai ini diambil dari waktu sampel dengan kadar tertinggi, sehingga ketelitiannya dibatasi oleh jarak antar sampel. Tmaks hasil hitungan dari ka dan k bisa berbeda sedikit dari Tmaks yang teramati.

## Membandingkan sediaan

Karena AUC sebanding dengan jumlah obat yang masuk, **F absolut** dihitung dengan membandingkan oral dengan IV: F = (AUC oral / dosis oral) dibagi (AUC IV / dosis IV). **F relatif** membandingkan dua sediaan non-IV, biasanya sediaan uji terhadap pembanding.

```visual
{"id": "kf", "jenis": "kalkulator", "judul": "Kalkulator bioavailabilitas", "input": [{"k": "au", "l": "AUC sediaan uji", "v": 32, "u": "mg.jam/L"}, {"k": "du", "l": "Dosis uji", "v": 200, "u": "mg"}, {"k": "ar", "l": "AUC pembanding", "v": 20, "u": "mg.jam/L"}, {"k": "dr", "l": "Dosis pembanding", "v": 100, "u": "mg"}], "langkah": [], "hasil": {"l": "F relatif atau absolut", "f": "(au/du)/(ar/dr)*100", "u": "%", "catatan": "Pembanding IV memberi F absolut."}, "contoh": [{"nama": "dosis sama", "nilai": {"du": 100, "au": 18}}]}
```

AUC dihitung dengan aturan trapesium: rata-rata dua kadar dikalikan selang waktu, lalu dijumlahkan. Bagian setelah sampel terakhir diperkirakan sebagai Cterakhir / k.

Contoh trapesium: kadar 0, 6, dan 4 mg/L pada jam 0, 1, dan 3. Luas pertama (0 + 6)/2 x 1 = 3. Luas kedua (6 + 4)/2 x 2 = 10. AUC sampai jam 3 adalah 13 mg.jam/L. Bila k 0,2 per jam, sisa setelah jam 3 diperkirakan 4/0,2 = 20, sehingga AUC tak hingga 33 mg.jam/L. Pada contoh ini bagian ekstrapolasi terlalu besar, lebih dari separuh, tanda bahwa pengambilan sampel harus diperpanjang.

Membagi AUC dengan dosis membuat perbandingan adil bila dosis kedua sediaan berbeda. Cara ini hanya berlaku pada kinetika linear. Pada obat dengan eliminasi atau absorpsi jenuh, AUC tidak sebanding dengan dosis.

**Bioekivalensi** menanyakan apakah dua sediaan memberi laju dan jumlah paparan yang cukup serupa. Menurut ICH M13A, 90% interval kepercayaan rasio rata-rata geometrik untuk Cmaks dan AUC harus berada dalam 80,00 sampai 125,00 persen. Yang diperiksa adalah seluruh interval, bukan hanya angka rata-ratanya. AUC sampai sampel terakhir sebaiknya mencakup minimal 80 persen dari AUC tak hingga agar sampling dianggap cukup panjang.

```visual
{"id": "be", "jenis": "zona", "judul": "Rentang bioekivalensi (90% CI rasio)", "zona": [{"t": "Di bawah 80,00%", "sub": "tidak memenuhi", "nada": "bad", "butir": ["batas bawah keluar"]}, {"t": "80,00 - 125,00%", "sub": "memenuhi", "nada": "good", "butir": ["seluruh interval di dalam"]}, {"t": "Di atas 125,00%", "sub": "tidak memenuhi", "nada": "bad", "butir": ["batas atas keluar"]}]}
```

Contoh: rasio AUC 95 persen dengan interval 87 sampai 104 memenuhi. Rasio 98 persen dengan interval 78 sampai 118 tidak memenuhi karena batas bawah keluar, walaupun rata-ratanya sangat dekat 100.

## Sediaan lepas lambat

**Sediaan lepas lambat** sengaja memperkecil kecepatan masuk. Puncak diturunkan, lembah dinaikkan, dan frekuensi minum berkurang. Keuntungannya bagi kepatuhan besar, tetapi isinya jauh lebih banyak daripada satu dosis biasa.

```visual
{"id": "lepas", "jenis": "banding", "judul": "Bentuk pelepasan", "baris": ["Laju masuk", "Kurva"], "panel": [{"judul": "Segera", "nilai": ["cepat, sekaligus", "puncak tinggi, turun cepat"], "nada": "warn"}, {"judul": "Lepas lambat", "nilai": ["diperlambat, bertahap", "puncak rendah, tahan lama"], "nada": "good"}, {"judul": "Orde nol ideal", "nilai": ["jumlah tetap per jam", "mendatar"], "nada": "info"}]}
```

Idealnya obat dilepaskan pada laju tetap atau orde nol. Agar kadar tunak tertentu tercapai, laju pelepasan k0 = CL x C target / F. Isi obat yang diperlukan untuk periode pelepasan = k0 x lama pelepasan. Contoh: CL 5 L/jam, target 4 mg/L, F 0,8, lama 12 jam. Laju 25 mg/jam dan isi 300 mg.

```visual
{"id": "krel", "jenis": "kalkulator", "judul": "Kalkulator laju pelepasan", "input": [{"k": "cl", "l": "Klirens", "v": 5, "u": "L/jam"}, {"k": "c", "l": "Kadar target", "v": 4, "u": "mg/L"}, {"k": "F", "l": "Bioavailabilitas", "v": 0.8, "u": ""}, {"k": "t", "l": "Lama pelepasan", "v": 12, "u": "jam"}], "langkah": [{"k": "k0", "l": "Laju pelepasan", "f": "cl*c/F", "u": "mg/jam"}], "hasil": {"l": "Isi obat lepas lambat", "f": "k0*t", "u": "mg", "catatan": "Orde nol: isi = laju x lama."}, "contoh": [{"nama": "target dua kali", "nilai": {"c": 8}}]}
```

Tidak semua obat cocok dibuat lepas lambat. Obat dengan waktu paruh sudah panjang tidak banyak memperoleh manfaat. Obat yang hanya diserap di bagian atas usus bisa kehilangan bagiannya bila dilepaskan terlalu lambat. Dosis yang sangat besar membuat tablet sulit ditelan. Sediaan lepas lambat juga memerlukan waktu untuk mencapai kadar yang berguna, sehingga kadang disertai porsi pelepasan segera sebagai dosis awal.

Saat mengganti sediaan, samakan **jumlah obat yang masuk per hari**. Dosis harian baru = dosis harian lama x F lama / F baru. Lalu bagi menurut frekuensi baru, dan cek apakah besaran itu tersedia. Sediaan lepas lambat dari produk berbeda belum tentu dapat saling menggantikan, karena profil pelepasannya berbeda.

```visual
{"id": "ksr", "jenis": "kalkulator", "judul": "Kalkulator konversi ke lepas lambat", "input": [{"k": "d", "l": "Dosis segera per kali", "v": 100, "u": "mg"}, {"k": "n", "l": "Berapa kali sehari", "v": 4, "u": "kali"}, {"k": "fi", "l": "F sediaan segera", "v": 1, "u": ""}, {"k": "fs", "l": "F lepas lambat", "v": 0.8, "u": ""}, {"k": "m", "l": "Frekuensi lepas lambat", "v": 2, "u": "kali"}], "langkah": [{"k": "tot", "l": "Total harian lepas lambat", "f": "d*n*fi/fs", "u": "mg"}], "hasil": {"l": "Dosis per pemberian lepas lambat", "f": "tot/m", "u": "mg", "catatan": "Total harian disamakan setelah koreksi F."}, "contoh": [{"nama": "F sama", "nilai": {"fs": 1}}]}
```

Bahaya terbesar adalah **dose dumping**, yaitu pelepasan seluruh isi sekaligus. Ini dapat terjadi bila sediaan dikunyah, dihaluskan, atau, pada sediaan tertentu, bila bercampur alkohol.

```visual
{"id": "potong", "jenis": "alur", "judul": "Sebelum menghaluskan tablet", "langkah": [{"t": "Cek bentuk", "d": "lepas lambat atau salut?", "nada": "warn"}, {"t": "Cek label", "d": "boleh dibelah atau tidak", "nada": "info"}, {"t": "Risiko", "d": "dose dumping", "nada": "bad"}, {"t": "Alternatif", "d": "sediaan lain, atur ulang dosis", "nada": "good"}]}
```

> [!warning] Jangan haluskan sediaan lepas lambat
> Menghaluskan tablet lepas lambat mengubah obat dua belas jam menjadi satu suapan. Periksa label atau brosur sebelum membelah atau menghancurkan apa pun.

## Penerapan: kembali ke Bu Ratna

Kebutuhan Bu Ratna 400 mg sehari dari sediaan segera dengan F 1,0. Bila sediaan lepas lambat mempunyai F 0,8, total baru yang diperlukan 500 mg, dibagi dua menjadi 250 mg dua kali sehari. Obat yang masuk tetap 400 mg. Bila kesulitan menelan, tanyakan apakah ada bentuk yang boleh dibuka atau sirup, jangan dihaluskan.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: Bu Ratna", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Bu Ratna memakai tablet segera 100 mg empat kali sehari dan sering lupa. Apa yang dicek dulu?", "opsi": [{"t": "Apakah ada bentuk lepas lambat dan berapa F-nya", "ke": "b"}, {"t": "Langsung ganti 400 mg lepas lambat sekali sehari", "ke": "x1"}, {"t": "Suruh menghaluskan tablet agar mudah", "ke": "x2"}]}, "x1": {"hasil": "Belum tepat", "alasan": "F sediaan baru bisa berbeda, dan interval 24 jam belum tentu sesuai.", "nada": "bad"}, "x2": {"hasil": "Berbahaya", "alasan": "Sediaan lepas lambat yang dihancurkan melepaskan seluruh isinya sekaligus.", "nada": "bad"}, "b": {"tanya": "F segera 1,0 dan F lepas lambat 0,8, diberikan dua kali sehari. Dosis per kali?", "opsi": [{"t": "250 mg", "ke": "c"}, {"t": "200 mg", "ke": "x3"}, {"t": "160 mg", "ke": "x4"}]}, "x3": {"hasil": "Keliru", "alasan": "200 mg memberi total 400 mg, tetapi F 0,8 membuat obat yang masuk hanya 320 mg.", "nada": "bad"}, "x4": {"hasil": "Keliru", "alasan": "F terbalik dipakai: 400 x 0,8 mengurangi dosis, padahal harus dinaikkan.", "nada": "bad"}, "c": {"hasil": "Total 500 mg per hari, 250 mg dua kali", "alasan": "Obat masuk tetap 400 mg per hari; pantau gejala dan kadar.", "nada": "good"}}}
```

Angka di atas rekaan untuk melatih cara berpikir. Pada praktik, kesetaraan dosis mengikuti informasi produk dan respons pasien, lalu dipantau.

> [!klinis] Ganti bentuk, pantau ulang
> Sesudah mengganti sediaan, periksa gejala, efek samping, dan bila tersedia kadar obat. Penyerapan pada lansia atau pasien dengan gangguan saluran cerna bisa berbeda dari rata-rata.

```visual
{"id": "algoritma", "jenis": "pohon", "judul": "Algoritma: kadar oral lebih rendah dari ramalan", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Pasien benar minum sesuai jadwal?", "opsi": [{"t": "Tidak", "ke": "b"}, {"t": "Ya", "ke": "c"}]}, "b": {"hasil": "Perbaiki kepatuhan dulu", "alasan": "Jangan menaikkan dosis sebelum penyebab diketahui.", "nada": "warn"}, "c": {"tanya": "Ada obat atau makanan yang bersamaan?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Periksa interaksi absorpsi", "alasan": "Kelasi, penurun asam, atau penginduksi: atur jarak atau ganti.", "nada": "info"}, "e": {"tanya": "Puncak mundur tetapi AUC normal?", "opsi": [{"t": "Ya", "ke": "f"}, {"t": "Tidak", "ke": "g"}]}, "f": {"hasil": "Absorpsi diperlambat", "alasan": "F tidak berubah; kecepatan yang turun.", "nada": "good"}, "g": {"hasil": "Periksa F atau CL", "alasan": "AUC rendah berarti F turun atau CL naik.", "nada": "bad"}}}
```

Tindak lanjutnya sama penting. Dua minggu setelah penggantian, tanyakan apakah dosis masih terlewat, apakah muncul efek samping beberapa jam setelah minum, dan apakah gejala kembali menjelang dosis berikutnya. Bila gejala kembali sebelum dosis berikutnya, profil pelepasan mungkin tidak bertahan selama dua belas jam pada pasien ini. Laporan seperti itu lebih berguna daripada hanya menanyakan apakah obat cocok.

## Sudut Dokter

Dokter menentukan apakah respons klinis dan kadar sesuai harapan setelah sediaan atau jadwal berubah. Puncak yang terlalu tinggi dapat muncul sebagai efek samping beberapa jam setelah minum, sedangkan lembah yang rendah sebagai gejala yang kembali menjelang dosis berikutnya. Keluhan yang waktunya berpola memberi petunjuk ke arah kurva.

Dokter juga memikirkan keadaan yang mengubah penyerapan, seperti muntah, diare, operasi saluran cerna, atau syok. Pada keadaan darurat jalur IV dipilih justru karena tidak bergantung pada absorpsi.

```visual
{"id": "pasang", "jenis": "pasangan", "judul": "Pasangkan istilah dan artinya", "pasangan": [{"a": "F", "b": "bagian dosis utuh yang mencapai sirkulasi"}, {"a": "ka", "b": "kecepatan relatif obat masuk"}, {"a": "Tmaks", "b": "waktu tercapainya kadar tertinggi"}, {"a": "Lintas pertama", "b": "kehilangan sebelum mencapai sirkulasi sistemik"}, {"a": "Flip-flop", "b": "fase akhir ditentukan absorpsi"}, {"a": "Dose dumping", "b": "isi sediaan lepas sekaligus"}]}
```

## Sudut Apoteker

Apoteker memeriksa bentuk sediaan sebelum menyetujui cara pemakaian, menjelaskan jarak minum dengan makanan atau mineral yang mengganggu penyerapan, dan memilih kekuatan yang tersedia saat mengganti sediaan. Semua perubahan dicatat dengan alasan dan rencana pemantauan. Saat resep meminta penghalusan sediaan yang tidak boleh, apoteker menghubungi penulis resep dan menawarkan pilihan lain.

## Pola kasus high-yield {highyield}

- Kurva naik lalu turun: ka mengatur naik, k mengatur turun.
- Tmaks tidak bergantung dosis; Cmaks dan AUC sebanding dosis.
- AUC mengukur jumlah; Cmaks dan Tmaks dipengaruhi laju.
- F = f x (1 - ER).
- Flip-flop: kemiringan akhir = -ka.
- Bioekivalen: 90% CI Cmaks dan AUC dalam 80,00-125,00%.
- Lepas lambat jangan dihaluskan.

## Flashcard {kartu}

- [model oral] Apa persamaan kadar oral satu kompartemen disebut? :: Persamaan Bateman
- [model oral] Apa yang terjadi pada kadar saat puncak? :: Masuk sama dengan keluar
- [model oral] Apa dua konstanta pada kurva oral sederhana? :: ka dan k
- [model oral] Apa kurva yang dominan saat fase akhir lazim? :: Eliminasi
- [model oral] Apa istilah jeda sebelum kadar mulai naik? :: Lag time
- [model oral] Mengapa kadar oral nol pada waktu nol? :: Belum ada terserap
- [model oral] Apa yang mendominasi pada fase naik kurva? :: Absorpsi
- [model oral] Apa asumsi orde proses absorpsi model ini? :: Orde satu
- [konstanta absorpsi] Apa rumus waktu paruh absorpsi obat oral? :: 0,693 dibagi ka
- [konstanta absorpsi] Apa metode klasik untuk mencari ka? :: Metode residual
- [konstanta absorpsi] Apa kemiringan grafik ln residual terhadap waktu? :: Minus ka
- [konstanta absorpsi] Apa keadaan bila ka lebih kecil dari k? :: Flip-flop
- [konstanta absorpsi] Apa efek ka turun pada tinggi puncak? :: Puncak lebih rendah
- [konstanta absorpsi] Apa metode fraksi terabsorpsi tanpa orde absorpsi? :: Wagner-Nelson
- [konstanta absorpsi] Apa efek ka turun pada AUC bila F tetap? :: Tetap
- [konstanta absorpsi] Data apa yang memastikan ada flip-flop? :: Data intravena
- [Cmaks dan Tmaks] Apa rumus waktu puncak obat oral? :: ln(ka/k) / (ka - k)
- [Cmaks dan Tmaks] Apa pengaruh dosis ganda terhadap Tmaks? :: Tidak berubah
- [Cmaks dan Tmaks] Apa pengaruh dosis ganda terhadap Cmaks? :: Menjadi dua kali
- [Cmaks dan Tmaks] Apa dua faktor penentu Tmaks? :: ka dan k
- [Cmaks dan Tmaks] Apa pengaruh F turun terhadap Tmaks? :: Tidak berubah
- [Cmaks dan Tmaks] Apa ukuran kurva penentu toksisitas puncak? :: Cmaks
- [Cmaks dan Tmaks] Apa efek makanan memperlambat pengosongan lambung? :: Tmaks mundur
- [Cmaks dan Tmaks] Apa pengaruh CL turun terhadap AUC oral? :: AUC naik
- [bioavailabilitas] Apa arti bioavailabilitas obat secara singkat? :: Bagian utuh sampai sistemik
- [bioavailabilitas] Apa rumus F dari fraksi dan ekstraksi? :: f x (1 - ER)
- [bioavailabilitas] Apa nilai F obat intravena? :: Satu atau 100 persen
- [bioavailabilitas] Apa pembanding untuk menghitung F absolut? :: Sediaan intravena
- [bioavailabilitas] Apa metode numerik lazim menghitung AUC? :: Trapesium
- [bioavailabilitas] Berapa rentang penerimaan bioekivalensi 90% CI? :: 80,00 sampai 125,00 persen
- [bioavailabilitas] Apa dua parameter utama penilaian bioekivalensi? :: Cmaks dan AUC
- [bioavailabilitas] Apa nama kehilangan obat sebelum sistemik? :: Lintas pertama
- [sediaan lepas lambat] Apa tujuan utama sediaan lepas lambat? :: Kurangi frekuensi, ratakan kadar
- [sediaan lepas lambat] Apa orde pelepasan ideal sediaan lepas lambat? :: Orde nol
- [sediaan lepas lambat] Apa rumus laju pelepasan untuk kadar tunak? :: CL x C dibagi F
- [sediaan lepas lambat] Apa istilah pelepasan isi sekaligus? :: Dose dumping
- [sediaan lepas lambat] Apa yang disamakan saat konversi sediaan? :: Obat masuk per hari
- [sediaan lepas lambat] Apa larangan utama pada tablet lepas lambat? :: Dihaluskan
- [sediaan lepas lambat] Apa zat yang dapat memicu dose dumping? :: Alkohol
- [sediaan lepas lambat] Apa efek lepas lambat pada puncak kadar? :: Lebih rendah
