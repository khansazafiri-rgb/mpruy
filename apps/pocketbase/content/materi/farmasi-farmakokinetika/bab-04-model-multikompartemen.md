<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan mengapa kurva kadar sebagian obat memiliki dua fase.
- Menghitung A, B, alfa, dan beta dengan metode residual.
- Menghitung konstanta mikro, klirens, dan tiga jenis volume distribusi.
- Menjelaskan akibat fase distribusi pada dosis muatan dan waktu pengambilan sampel.
- Mengenali kapan model satu kompartemen menyesatkan.

## Kasus pembuka

Ny. Sari menerima obat M, obat rekaan untuk latihan, secara intravena. Perawat mengambil darah tiga puluh menit kemudian dan hasilnya tinggi sekali, jauh di atas kadar yang biasa dilaporkan untuk obat itu. Seorang residen mengusulkan memotong dosis berikutnya menjadi separuh. Delapan jam kemudian kadar yang sama turun tajam, lalu residen lain mengusulkan menaikkan dosis.

Dua usulan yang berlawanan itu lahir dari satu kekeliruan yang sama, yaitu membaca kadar tanpa memperhitungkan bahwa obat masih berpindah tempat. Bab ini menjelaskan perpindahan itu, cara menghitungnya, dan cara menghindari keputusan yang salah karenanya.

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Dua kompartemen", "d": "ketika obat butuh waktu menyebar", "anak": [{"t": "Kurva", "d": "dua fase", "anak": [{"t": "α"}, {"t": "β"}]}, {"t": "Model", "d": "sentral dan perifer", "anak": [{"t": "k12"}, {"t": "k21"}, {"t": "k10"}]}, {"t": "Residual", "d": "cari A dan α", "anak": [{"t": "B"}, {"t": "β"}]}, {"t": "Volume", "d": "tiga macam", "anak": [{"t": "V1"}, {"t": "Vss"}, {"t": "Vβ"}]}, {"t": "Klinik", "d": "dosis dan sampel", "anak": [{"t": "Muatan"}, {"t": "Waktu"}]}]}}
```

Model satu kompartemen mengandaikan obat menyebar ke seluruh tubuh dalam sekejap. Untuk banyak obat anggapan itu cukup baik. Untuk sebagian lain, darah dan organ yang kaya aliran terisi lebih dulu, sedangkan otot dan jaringan lain menyusul kemudian. Selama proses menyusul itu, kadar plasma turun jauh lebih cepat daripada yang dapat dijelaskan oleh pembuangan saja.

Kita akan melihat bentuk kurvanya dulu, lalu membangun model yang menghasilkan bentuk tersebut, lalu belajar membaca angka-angkanya dari data. Di bagian akhir barulah terlihat mengapa semua ini penting bagi pasien.

## Fase distribusi

Grafik logaritma kadar terhadap waktu pada obat satu kompartemen berupa satu garis lurus. Pada obat dua kompartemen garis itu patah: curam di awal, lalu melandai dan menjadi lurus.

```visual
{"id": "kurva-dua", "jenis": "skema", "judul": "Kurva dua fase: ketuk titiknya", "panel": [{"judul": "Keseluruhan", "svg": "<svg viewBox=\"0 0 360 190\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M45 10 L45 150 L340 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45.0 20.1 L51.0 31.2 L57.1 41.1 L63.1 49.7 L69.2 56.9 L81.2 67.3 L93.3 73.9 L117.5 81.9 L141.7 88.0 L190.0 99.4 L238.3 110.6 L335.0 133.2\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45.0 65.5 L335.0 133.2\" fill=\"none\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><text x=\"190\" y=\"178.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">waktu (jam)</text><text x=\"14\" y=\"10.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"start\">ln C</text><text x=\"45.0\" y=\"164.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">0</text><text x=\"141.66666666666666\" y=\"164.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">4</text><text x=\"238.33333333333331\" y=\"164.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">8</text><text x=\"335.0\" y=\"164.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">12</text><g data-tip=\"C0 = A + B = 50 mg/L\"><circle cx=\"45.0\" cy=\"20.1\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"fase distribusi: turun curam karena obat pindah ke jaringan dan sekaligus dibuang\"><circle cx=\"57.1\" cy=\"41.1\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"fase akhir: kemiringan -beta\"><circle cx=\"238.3\" cy=\"110.6\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"perpotongan garis putus-putus: B = 10 mg/L\"><circle cx=\"45.0\" cy=\"65.5\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g></svg>", "tab": "Semua", "nada": "info", "butir": ["Curam lalu landai"]}, {"judul": "Awal", "svg": "<svg viewBox=\"0 0 360 190\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M45 10 L45 150 L340 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45.0 20.1 L51.0 31.2 L57.1 41.1 L63.1 49.7 L69.2 56.9 L81.2 67.3 L93.3 73.9 L117.5 81.9 L141.7 88.0 L190.0 99.4 L238.3 110.6 L335.0 133.2\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45.0 65.5 L335.0 133.2\" fill=\"none\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><text x=\"190\" y=\"178.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">waktu (jam)</text><text x=\"14\" y=\"10.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"start\">ln C</text><text x=\"45.0\" y=\"164.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">0</text><text x=\"141.66666666666666\" y=\"164.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">4</text><text x=\"238.33333333333331\" y=\"164.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">8</text><text x=\"335.0\" y=\"164.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">12</text><g data-tip=\"C0 = A + B = 50 mg/L\"><circle cx=\"45.0\" cy=\"20.1\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"3\"/></g><g data-tip=\"fase distribusi: turun curam karena obat pindah ke jaringan dan sekaligus dibuang\"><circle cx=\"57.1\" cy=\"41.1\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"fase akhir: kemiringan -beta\"><circle cx=\"238.3\" cy=\"110.6\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"perpotongan garis putus-putus: B = 10 mg/L\"><circle cx=\"45.0\" cy=\"65.5\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g></svg>", "tab": "C0", "nada": "good", "butir": ["C0 = A + B"]}, {"judul": "Distribusi", "svg": "<svg viewBox=\"0 0 360 190\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M45 10 L45 150 L340 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45.0 20.1 L51.0 31.2 L57.1 41.1 L63.1 49.7 L69.2 56.9 L81.2 67.3 L93.3 73.9 L117.5 81.9 L141.7 88.0 L190.0 99.4 L238.3 110.6 L335.0 133.2\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45.0 65.5 L335.0 133.2\" fill=\"none\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><text x=\"190\" y=\"178.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">waktu (jam)</text><text x=\"14\" y=\"10.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"start\">ln C</text><text x=\"45.0\" y=\"164.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">0</text><text x=\"141.66666666666666\" y=\"164.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">4</text><text x=\"238.33333333333331\" y=\"164.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">8</text><text x=\"335.0\" y=\"164.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">12</text><g data-tip=\"C0 = A + B = 50 mg/L\"><circle cx=\"45.0\" cy=\"20.1\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"fase distribusi: turun curam karena obat pindah ke jaringan dan sekaligus dibuang\"><circle cx=\"57.1\" cy=\"41.1\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"3\"/></g><g data-tip=\"fase akhir: kemiringan -beta\"><circle cx=\"238.3\" cy=\"110.6\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"perpotongan garis putus-putus: B = 10 mg/L\"><circle cx=\"45.0\" cy=\"65.5\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g></svg>", "tab": "Fase α", "nada": "warn", "butir": ["Didominasi α"]}, {"judul": "Akhir", "svg": "<svg viewBox=\"0 0 360 190\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M45 10 L45 150 L340 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45.0 20.1 L51.0 31.2 L57.1 41.1 L63.1 49.7 L69.2 56.9 L81.2 67.3 L93.3 73.9 L117.5 81.9 L141.7 88.0 L190.0 99.4 L238.3 110.6 L335.0 133.2\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45.0 65.5 L335.0 133.2\" fill=\"none\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><text x=\"190\" y=\"178.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">waktu (jam)</text><text x=\"14\" y=\"10.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"start\">ln C</text><text x=\"45.0\" y=\"164.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">0</text><text x=\"141.66666666666666\" y=\"164.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">4</text><text x=\"238.33333333333331\" y=\"164.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">8</text><text x=\"335.0\" y=\"164.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">12</text><g data-tip=\"C0 = A + B = 50 mg/L\"><circle cx=\"45.0\" cy=\"20.1\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"fase distribusi: turun curam karena obat pindah ke jaringan dan sekaligus dibuang\"><circle cx=\"57.1\" cy=\"41.1\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"fase akhir: kemiringan -beta\"><circle cx=\"238.3\" cy=\"110.6\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"3\"/></g><g data-tip=\"perpotongan garis putus-putus: B = 10 mg/L\"><circle cx=\"45.0\" cy=\"65.5\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g></svg>", "tab": "Fase β", "nada": "bad", "butir": ["Didominasi β"]}]}
```

Fase curam disebut **fase distribusi**. Di dalamnya dua hal terjadi sekaligus: obat pindah dari darah ke jaringan, dan sebagian dibuang. Fase landai disebut **fase eliminasi** atau fase terminal. Pada fase itu jaringan dan darah sudah mencapai perbandingan yang tetap, sehingga keduanya turun bersama.

```visual
{"id": "sebab", "jenis": "alur", "judul": "Mengapa turun curam di awal", "langkah": [{"t": "Obat menumpuk di sentral", "d": "sesaat setelah bolus", "nada": "info"}, {"t": "Pindah ke jaringan", "d": "kadar plasma turun cepat", "nada": "warn"}, {"t": "Dibuang", "d": "berjalan bersamaan", "nada": "info"}, {"t": "Jaringan mengembalikan", "d": "penurunan melambat", "nada": "good"}]}
```

Perlu dipahami bahwa nama fase menunjukkan proses yang dominan, bukan satu-satunya. Eliminasi tidak menunggu distribusi selesai. Sebaliknya, pada fase terminal masih ada obat yang bolak balik antara jaringan dan darah, hanya saja arusnya sudah berirama tetap.

```visual
{"id": "fase", "jenis": "tahap", "judul": "Apa yang terjadi setelah bolus", "tahap": [{"label": "Detik", "judul": "Di sentral", "nada": "info", "butir": ["kadar tertinggi"]}, {"label": "Awal", "judul": "Distribusi", "nada": "warn", "butir": ["masuk jaringan > kembali"]}, {"label": "Titik balik", "judul": "Seimbang semu", "nada": "info", "butir": ["arus dua arah hampir sebanding"]}, {"label": "Akhir", "judul": "Eliminasi", "nada": "good", "butir": ["seluruh tubuh turun bersama"]}]}
```

Contoh pasien: kadar pada menit ke-30 adalah 24 mg/L dan pada jam ke-2 adalah 7 mg/L. Bila dibaca sebagai pembuangan saja, separuh lebih obat tampak hilang dalam waktu singkat. Padahal sebagian besar hanya pindah ke jaringan dan akan kembali sedikit demi sedikit.

```visual
{"id": "banding1", "jenis": "banding", "judul": "Satu dibanding dua kompartemen", "baris": ["Grafik ln C", "Jumlah eksponen", "Volume"], "panel": [{"judul": "Satu", "nilai": ["lurus", "satu", "satu V"], "nada": "good"}, {"judul": "Dua", "nilai": ["patah dua fase", "dua", "V1, Vss, Vβ"], "nada": "warn"}]}
```

Fase distribusi tidak selalu terlihat. Bila sampel pertama diambil terlambat, bagian curamnya sudah lewat dan data tampak seperti satu kompartemen. Karena itu rancangan pengambilan sampel menentukan model mana yang dapat ditemukan.

> [!warning] Tidak terlihat bukan berarti tidak ada
> Data yang tampak lurus bisa berasal dari sampling yang dimulai terlalu lambat. Sebelum menyimpulkan satu kompartemen, periksa kapan sampel pertama diambil.

Bayangkan menuang pewarna ke sebuah bak yang tersambung dengan bak kedua lewat pipa sempit, sementara bak pertama juga mempunyai lubang buang. Warna di bak pertama mula-mula pudar dengan cepat karena sebagian mengalir ke bak sebelah. Setelah bak sebelah berwarna, aliran balik mulai terasa dan pemudaran melambat. Pemudaran lambat itulah yang setara dengan fase terminal.

Gambaran itu menjelaskan mengapa mengukur terlalu awal memberi kesan obat cepat hilang. Obat yang meninggalkan bak pertama belum tentu meninggalkan sistem. Yang benar-benar hilang hanya yang keluar lewat lubang buang.

## Model dua kompartemen

Model ini memakai dua wadah. **Kompartemen sentral** berisi plasma dan jaringan yang cepat seimbang dengannya, misalnya organ yang kaya aliran darah. **Kompartemen perifer** berisi jaringan yang lebih lambat terisi. Obat masuk ke sentral, pindah ke perifer dengan konstanta k12, kembali dengan k21, dan dibuang dari sentral dengan k10.

```visual
{"id": "model", "jenis": "skema", "judul": "Model dua kompartemen: ketuk bagiannya", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 165\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"plasma dan organ kaya aliran darah; sampel diambil dari sini\"><ellipse cx=\"95\" cy=\"55\" rx=\"62\" ry=\"34\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"95\" y=\"52.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sentral</text><text x=\"95\" y=\"66.4\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">V1</text></g><g data-tip=\"jaringan yang lebih lambat terisi, misalnya otot\"><ellipse cx=\"265\" cy=\"55\" rx=\"62\" ry=\"34\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"265\" y=\"52.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Perifer</text><text x=\"265\" y=\"66.4\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">V2</text></g><path d=\"M158 45 L201 45\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"201,45 194.7,48.0 194.7,42.0\" fill=\"var(--muted)\"/><text x=\"180\" y=\"34.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">k12</text><path d=\"M201 66 L158 66\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"158,66 164.3,63.0 164.3,69.0\" fill=\"var(--muted)\"/><text x=\"180\" y=\"84.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">k21</text><path d=\"M95 90 L95 120\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"95,120 92.0,113.7 98.0,113.7\" fill=\"var(--muted)\"/><g data-tip=\"eliminasi hanya dari kompartemen sentral\"><rect x=\"55\" y=\"123\" width=\"80\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"95.0\" y=\"142.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">keluar k10</text></g><path d=\"M95 4 L95 19\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"95,19 92.0,12.7 98.0,12.7\" fill=\"var(--muted)\"/><text x=\"130\" y=\"13.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">dosis IV</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Dua ruang, satu pintu keluar"]}, {"judul": "Sentral", "svg": "<svg viewBox=\"0 0 360 165\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"plasma dan organ kaya aliran darah; sampel diambil dari sini\"><ellipse cx=\"95\" cy=\"55\" rx=\"62\" ry=\"34\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"95\" y=\"52.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sentral</text><text x=\"95\" y=\"66.4\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">V1</text></g><g data-tip=\"jaringan yang lebih lambat terisi, misalnya otot\"><ellipse cx=\"265\" cy=\"55\" rx=\"62\" ry=\"34\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"265\" y=\"52.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Perifer</text><text x=\"265\" y=\"66.4\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">V2</text></g><path d=\"M158 45 L201 45\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"201,45 194.7,48.0 194.7,42.0\" fill=\"var(--muted)\"/><text x=\"180\" y=\"34.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">k12</text><path d=\"M201 66 L158 66\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"158,66 164.3,63.0 164.3,69.0\" fill=\"var(--muted)\"/><text x=\"180\" y=\"84.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">k21</text><path d=\"M95 90 L95 120\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"95,120 92.0,113.7 98.0,113.7\" fill=\"var(--muted)\"/><g data-tip=\"eliminasi hanya dari kompartemen sentral\"><rect x=\"55\" y=\"123\" width=\"80\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"95.0\" y=\"142.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">keluar k10</text></g><path d=\"M95 4 L95 19\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"95,19 92.0,12.7 98.0,12.7\" fill=\"var(--muted)\"/><text x=\"130\" y=\"13.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">dosis IV</text></svg>", "tab": "Sentral", "nada": "good", "butir": ["Tempat obat masuk dan diukur"]}, {"judul": "Perifer", "svg": "<svg viewBox=\"0 0 360 165\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"plasma dan organ kaya aliran darah; sampel diambil dari sini\"><ellipse cx=\"95\" cy=\"55\" rx=\"62\" ry=\"34\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"95\" y=\"52.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sentral</text><text x=\"95\" y=\"66.4\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">V1</text></g><g data-tip=\"jaringan yang lebih lambat terisi, misalnya otot\"><ellipse cx=\"265\" cy=\"55\" rx=\"62\" ry=\"34\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"265\" y=\"52.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Perifer</text><text x=\"265\" y=\"66.4\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">V2</text></g><path d=\"M158 45 L201 45\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"201,45 194.7,48.0 194.7,42.0\" fill=\"var(--muted)\"/><text x=\"180\" y=\"34.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">k12</text><path d=\"M201 66 L158 66\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"158,66 164.3,63.0 164.3,69.0\" fill=\"var(--muted)\"/><text x=\"180\" y=\"84.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">k21</text><path d=\"M95 90 L95 120\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"95,120 92.0,113.7 98.0,113.7\" fill=\"var(--muted)\"/><g data-tip=\"eliminasi hanya dari kompartemen sentral\"><rect x=\"55\" y=\"123\" width=\"80\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"95.0\" y=\"142.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">keluar k10</text></g><path d=\"M95 4 L95 19\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"95,19 92.0,12.7 98.0,12.7\" fill=\"var(--muted)\"/><text x=\"130\" y=\"13.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">dosis IV</text></svg>", "tab": "Perifer", "nada": "warn", "butir": ["Terisi lalu mengembalikan"]}, {"judul": "Keluar", "svg": "<svg viewBox=\"0 0 360 165\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"plasma dan organ kaya aliran darah; sampel diambil dari sini\"><ellipse cx=\"95\" cy=\"55\" rx=\"62\" ry=\"34\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"95\" y=\"52.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sentral</text><text x=\"95\" y=\"66.4\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">V1</text></g><g data-tip=\"jaringan yang lebih lambat terisi, misalnya otot\"><ellipse cx=\"265\" cy=\"55\" rx=\"62\" ry=\"34\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"265\" y=\"52.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Perifer</text><text x=\"265\" y=\"66.4\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">V2</text></g><path d=\"M158 45 L201 45\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"201,45 194.7,48.0 194.7,42.0\" fill=\"var(--muted)\"/><text x=\"180\" y=\"34.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">k12</text><path d=\"M201 66 L158 66\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"158,66 164.3,63.0 164.3,69.0\" fill=\"var(--muted)\"/><text x=\"180\" y=\"84.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">k21</text><path d=\"M95 90 L95 120\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"95,120 92.0,113.7 98.0,113.7\" fill=\"var(--muted)\"/><g data-tip=\"eliminasi hanya dari kompartemen sentral\"><rect x=\"55\" y=\"123\" width=\"80\" height=\"30\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"95.0\" y=\"142.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">keluar k10</text></g><path d=\"M95 4 L95 19\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"95,19 92.0,12.7 98.0,12.7\" fill=\"var(--muted)\"/><text x=\"130\" y=\"13.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">dosis IV</text></svg>", "tab": "Keluar", "nada": "bad", "butir": ["k10 hanya dari sentral"]}]}
```

Kompartemen bukan organ yang bisa ditunjuk. Jaringan yang sama dapat masuk kompartemen sentral untuk satu obat dan perifer untuk obat lain, tergantung seberapa cepat obat itu menembusnya.

Eliminasi ditempatkan di sentral karena organ pembuang utama, yaitu hati dan ginjal, mendapat aliran darah besar. Model dengan eliminasi dari perifer juga mungkin, tetapi tidak dapat dibedakan hanya dari kadar plasma.

Penyelesaian model itu berupa jumlah dua peluruhan: C = A x e^(-αt) + B x e^(-βt). **Alfa** selalu lebih besar daripada **beta**. A dan B adalah titik potong kedua garis pada waktu nol. Karena pada waktu nol kedua eksponen bernilai satu, C0 = A + B.

Ketika waktu cukup lama, suku A praktis hilang karena alfa besar, sehingga tersisa B x e^(-βt). Inilah sebabnya garis fase akhir lurus dan dapat dipakai lebih dulu.

```visual
{"id": "konstanta", "jenis": "banding", "judul": "Dua jenis konstanta", "baris": ["Contoh", "Sifat"], "panel": [{"judul": "Mikro", "nilai": ["k12, k21, k10", "arus antar ruang"], "nada": "info"}, {"judul": "Hibrida", "nilai": ["α, β", "dibaca dari kurva"], "nada": "warn"}]}
```

k12, k21, dan k10 disebut konstanta mikro. Alfa dan beta disebut konstanta hibrida karena masing-masing mengandung ketiga konstanta mikro sekaligus. Hubungannya sederhana: alfa + beta = k12 + k21 + k10, dan alfa x beta = k21 x k10. Beta bukan konstanta eliminasi. Beta menggambarkan kecepatan turun fase terminal, sedangkan k10 menggambarkan fraksi yang dibuang dari sentral.

Waktu paruh distribusi = 0,693 / α dan waktu paruh terminal = 0,693 / β. Pada contoh bab ini alfa 2 per jam dan beta 0,2 per jam, sehingga waktu paruhnya sekitar 21 menit dan 3,5 jam.

Cara membayangkan konstanta mikro adalah sebagai fraksi per jam. Bila k12 0,9 per jam, arus keluar dari sentral menuju jaringan pada tiap saat sebanding dengan 0,9 kali jumlah obat di sentral. Arus balik sebanding dengan k21 kali jumlah di perifer. Pada saat jumlah di perifer mencapai puncaknya, kedua arus itu sama besar. Sebelum saat itu jaringan masih menerima, sesudahnya jaringan lebih banyak mengembalikan.

## Metode residual

Bagaimana memperoleh A, B, alfa, dan beta dari data? Caranya disebut **metode residual**. Pertama, ambil titik-titik fase akhir dan buat garis regresi ln C. Kemiringannya memberi -β, dan titik potongnya memberi ln B.

Kedua, hitung nilai garis itu pada waktu-waktu awal. Ketiga, kurangkan nilai garis dari kadar terukur. Selisihnya adalah residual, yaitu bagian yang berasal dari suku A. Keempat, gambarkan ln residual terhadap waktu. Kemiringannya -α dan titik potongnya ln A.

```visual
{"id": "langkah", "jenis": "tahap", "judul": "Metode residual", "tahap": [{"label": "1", "judul": "Fase akhir", "nada": "info", "butir": ["regresi: β dan B"]}, {"label": "2", "judul": "Ekstrapolasi", "nada": "info", "butir": ["B e^(-βt)"]}, {"label": "3", "judul": "Residual", "nada": "warn", "butir": ["C - B e^(-βt)"]}, {"label": "4", "judul": "Garis residual", "nada": "good", "butir": ["α dan A"]}]}
```

Contoh: beta 0,2 per jam dan B 10 mg/L. Pada jam 0,25 kadar terukur 33,8 mg/L. Nilai garis akhir pada waktu itu 9,5 mg/L, sehingga residualnya 24,3 mg/L. Pada jam 1 kadar terukur 13,6 dan nilai garis 8,2, residualnya 5,4. Alfa = ln(24,3 / 5,4) dibagi 0,75 jam, hasilnya 2 per jam.

```visual
{"id": "kres", "jenis": "kalkulator", "judul": "Kalkulator residual", "input": [{"k": "c1", "l": "Kadar terukur t1", "v": 33.8, "u": "mg/L"}, {"k": "c2", "l": "Kadar terukur t2", "v": 13.6, "u": "mg/L"}, {"k": "t1", "l": "Waktu t1", "v": 0.25, "u": "jam"}, {"k": "t2", "l": "Waktu t2", "v": 1, "u": "jam"}, {"k": "B", "l": "B", "v": 10, "u": "mg/L"}, {"k": "b", "l": "β", "v": 0.2, "u": "/jam"}], "langkah": [{"k": "r1", "l": "Residual 1", "f": "c1-B*pow(2.718282,0-b*t1)", "u": "mg/L"}, {"k": "r2", "l": "Residual 2", "f": "c2-B*pow(2.718282,0-b*t2)", "u": "mg/L"}], "hasil": {"l": "Alfa", "f": "log(r1/r2)/(t2-t1)", "u": "/jam", "catatan": "log = logaritma natural."}, "contoh": [{"nama": "β lebih kecil", "nilai": {"b": 0.1}}]}
```

Metode ini bekerja baik bila alfa jauh lebih besar daripada beta, biasanya beberapa kali lipat. Bila keduanya berdekatan, dua garis sukar dipisahkan dan hasilnya tidak stabil. Residual yang bernilai negatif pada bolus IV menandakan ada yang salah: titik fase akhir yang dipakai terlalu dini, catatan waktu keliru, atau modelnya tidak sesuai.

Setelah A, B, alfa, dan beta diperoleh, konstanta mikro dihitung berurutan. k21 = (A β + B α) / (A + B). Lalu k10 = α β / k21. Terakhir k12 = α + β - k21 - k10.

```visual
{"id": "kmikro", "jenis": "kalkulator", "judul": "Kalkulator konstanta mikro", "input": [{"k": "A", "l": "A", "v": 40, "u": "mg/L"}, {"k": "B", "l": "B", "v": 10, "u": "mg/L"}, {"k": "a", "l": "α", "v": 2, "u": "/jam"}, {"k": "b", "l": "β", "v": 0.2, "u": "/jam"}], "langkah": [{"k": "k21", "l": "k21", "f": "(A*b+B*a)/(A+B)", "u": "/jam"}, {"k": "k10", "l": "k10", "f": "a*b/k21", "u": "/jam"}], "hasil": {"l": "k12", "f": "a+b-k21-k10", "u": "/jam", "catatan": "Urutan: k21, k10, lalu k12."}, "contoh": [{"nama": "fase distribusi lebih cepat", "nilai": {"a": 3}}]}
```

Dengan A 40, B 10, alfa 2, dan beta 0,2, diperoleh k21 = 0,56, k10 sekitar 0,71, dan k12 sekitar 0,93 per jam. Nilai k12 lebih besar daripada k21 berarti obat cenderung tinggal di perifer.

Ketelitian metode ini bergantung pada titik yang dipilih. Untuk fase akhir diperlukan sedikitnya tiga titik yang jelas berada pada bagian lurus. Untuk fase awal diperlukan beberapa titik yang rapat segera sesudah dosis. Bila fase distribusi berlangsung sekitar dua puluh menit, sampel pertama pada jam kedua tidak akan menangkapnya sama sekali.

Perangkat lunak modern mencocokkan kedua eksponen sekaligus dengan regresi nonlinear. Metode residual tetap berguna untuk memberi tebakan awal dan untuk memeriksa apakah hasil komputer masuk akal. Hasil dengan alfa lebih kecil daripada beta, atau konstanta bernilai negatif, menandakan sesuatu yang keliru.

## Volume dan klirens

Pada satu kompartemen hanya ada satu volume. Pada dua kompartemen jawaban atas pertanyaan berapa volumenya bergantung pada kapan ditanyakan.

```visual
{"id": "volume", "jenis": "banding", "judul": "Tiga volume", "baris": ["Rumus", "Dipakai untuk"], "panel": [{"judul": "V1", "nilai": ["D/(A+B)", "kadar segera setelah bolus"], "nada": "info"}, {"judul": "Vss", "nilai": ["V1 (1 + k12/k21)", "jumlah obat saat tunak"], "nada": "good"}, {"judul": "Vβ", "nilai": ["CL/β", "jumlah obat di fase akhir"], "nada": "warn"}]}
```

**V1** adalah volume kompartemen sentral, V1 = D / (A + B). Inilah ruang yang dilihat obat sesaat setelah disuntikkan, sehingga V1 menentukan puncak awal.

**Vss** adalah volume pada keadaan tunak, ketika arus masuk dan keluar jaringan sama besar. Vss = V1 x (1 + k12 / k21). Jumlah obat di tubuh pada tunak adalah Css x Vss.

**Vβ**, disebut juga Varea, adalah CL / β. Ia menghubungkan kadar plasma dengan jumlah obat di tubuh selama fase terminal. Nilainya ikut berubah bila klirens berubah, walaupun jaringan tidak berubah, sehingga kurang cocok untuk menggambarkan distribusi.

```visual
{"id": "urutv", "jenis": "zona", "judul": "Urutan besar volume", "zona": [{"t": "V1", "sub": "terkecil", "nada": "info", "butir": ["hanya sentral"]}, {"t": "Vss", "sub": "di tengah", "nada": "good", "butir": ["sentral dan perifer seimbang"]}, {"t": "Vβ", "sub": "terbesar", "nada": "warn", "butir": ["dipengaruhi eliminasi"]}]}
```

Klirens tetap dihitung dari luas kurva: CL = D / AUC, dengan AUC = A / α + B / β. Hasilnya sama dengan V1 x k10, dan itu cara memeriksa hitungan.

```visual
{"id": "kvol", "jenis": "kalkulator", "judul": "Kalkulator volume dan klirens", "input": [{"k": "D", "l": "Dosis", "v": 500, "u": "mg"}, {"k": "A", "l": "A", "v": 40, "u": "mg/L"}, {"k": "B", "l": "B", "v": 10, "u": "mg/L"}, {"k": "a", "l": "α", "v": 2, "u": "/jam"}, {"k": "b", "l": "β", "v": 0.2, "u": "/jam"}], "langkah": [{"k": "v1", "l": "V1", "f": "D/(A+B)", "u": "L"}, {"k": "auc", "l": "AUC", "f": "A/a+B/b", "u": "mg.jam/L"}, {"k": "cl", "l": "Klirens", "f": "D/auc", "u": "L/jam"}], "hasil": {"l": "Vβ", "f": "cl/b", "u": "L", "catatan": "CL = D/AUC."}, "contoh": [{"nama": "dosis dua kali, kadar ikut dua kali", "nilai": {"D": 1000, "A": 80, "B": 20}}]}
```

Pada contoh dosis 500 mg: V1 = 10 L, AUC = 20 + 50 = 70 mg.jam/L, CL sekitar 7,1 L/jam, Vβ sekitar 36 L, dan Vss sekitar 26 L. Volume dalam urutan V1, Vss, Vβ selalu makin besar.

Perhatikan bagian AUC. Suku A yang tampak dramatis hanya menyumbang 20 dari 70. Sebagian besar paparan berada pada fase akhir. Karena itu klirens tidak boleh dihitung hanya dari titik-titik awal.

```visual
{"id": "kfraksi", "jenis": "kalkulator", "judul": "Kalkulator bagian fase distribusi", "input": [{"k": "A", "l": "A", "v": 40, "u": "mg/L"}, {"k": "B", "l": "B", "v": 10, "u": "mg/L"}, {"k": "a", "l": "α", "v": 2, "u": "/jam"}, {"k": "b", "l": "β", "v": 0.2, "u": "/jam"}], "langkah": [], "hasil": {"l": "Porsi AUC dari fase akhir", "f": "(B/b)/(A/a+B/b)*100", "u": "%", "catatan": "Fase curam sering menyumbang sedikit AUC."}, "contoh": [{"nama": "A lebih besar", "nilai": {"A": 100}}]}
```

Contoh pasien: seorang perempuan dengan data V1 10 L dan Vss 26 L ditargetkan 8 mg/L. Mengisi V1 memerlukan 80 mg, sedangkan mengisi Vss memerlukan sekitar 210 mg. Selisihnya lebih dari dua kali. Memilih angka tanpa menyebut volume mana yang dipakai membuat saran dosis tidak dapat diperiksa orang lain.

Ketiga volume akan sama bila tidak ada perpindahan ke perifer. Keadaan itu tidak lain adalah model satu kompartemen, sehingga model sederhana dapat dilihat sebagai kasus khusus dari model yang sedang dipelajari. Makin banyak obat tinggal di jaringan, makin jauh jarak antara V1 dan dua volume lainnya.

## Implikasi klinik

Akibat pertama menyangkut **dosis muatan**. Bila muatan dihitung dengan Vss, jumlahnya cukup untuk mengisi seluruh tubuh, tetapi pada menit-menit awal semuanya masih di sentral yang kecil, sehingga kadar plasma melonjak. Bila dihitung dengan V1, puncak awal pas, tetapi kadar lalu jatuh di bawah sasaran ketika obat pindah ke jaringan.

```visual
{"id": "muat", "jenis": "kurva", "judul": "Dua cara menghitung muatan", "kualitatif": true, "x": {"min": 0, "max": 6, "label": "Waktu (jam)"}, "y": {"min": 0, "max": 100, "label": "Kadar (skala relatif)"}, "seri": [{"nama": "Muatan berdasar Vss", "nada": "bad", "titik": [[0, 80], [0.5, 57], [1, 45], [2, 34], [4, 30], [6, 30]]}, {"nama": "Muatan berdasar V1", "nada": "warn", "titik": [[0, 30], [0.5, 22], [1, 17], [2, 13], [4, 11], [6, 11]]}]}
```

Jalan tengahnya ialah memberi total yang dibutuhkan secara bertahap atau lebih lambat, sehingga distribusi sempat mengimbangi. Katzung mengingatkan bahwa untuk obat seperti lidokain, pemberian terlalu cepat dapat menimbulkan toksisitas sesaat walaupun jumlah muatannya benar.

```visual
{"id": "bagi", "jenis": "alur", "judul": "Memberi muatan pada obat dua kompartemen", "langkah": [{"t": "Pilih target", "d": "di tempat kerja", "nada": "info"}, {"t": "Hitung total", "d": "volume yang sesuai", "nada": "info"}, {"t": "Bagi atau perlambat", "d": "beri waktu menyebar", "nada": "good"}, {"t": "Pantau", "d": "efek dan tanda toksik", "nada": "warn"}]}
```

Di mana obat bekerja ikut menentukan. Bila tempat kerjanya berada di kompartemen sentral, lonjakan awal berbahaya. Bila tempat kerjanya di perifer, efek tertinggal di belakang kadar plasma, dan kadar plasma dini tidak meramalkan efek.

Akibat kedua menyangkut **waktu sampel**. Kadar yang diambil pada fase distribusi tidak mewakili kadar di jaringan. Katzung menyebut sampel digoksin diambil sekurangnya enam jam sesudah dosis karena alasan ini.

```visual
{"id": "sampel", "jenis": "tahap", "judul": "Kapan sampel diambil", "tahap": [{"label": "Terlalu dini", "judul": "Fase distribusi", "nada": "bad", "butir": ["kadar belum mewakili jaringan"]}, {"label": "Sesudah distribusi", "judul": "Bisa ditafsirkan", "nada": "good", "butir": ["digoksin: sekurangnya 6 jam"]}, {"label": "Sebelum dosis", "judul": "Palung", "nada": "good", "butir": ["pemantauan rutin"]}]}
```

Akibat ketiga menyangkut **lama mencapai tunak**. Jaringan yang lambat terisi membuat penumpukan berlangsung mengikuti waktu paruh yang panjang, sehingga waktu menuju tunak dapat lebih lama daripada yang diperkirakan dari fase awal.

Keadaan pasien juga menggeser parameter. Aliran darah yang buruk memperlambat dan mengurangi distribusi, sehingga kadar awal lebih tinggi. Gagal ginjal terutama mengurangi klirens sehingga fase akhir melandai.

```visual
{"id": "organ", "jenis": "banding", "judul": "Perubahan pasien dan parameternya", "baris": ["Yang terutama berubah", "Akibat"], "panel": [{"judul": "Syok atau gagal jantung", "nilai": ["V1 dan aliran ke jaringan", "puncak awal lebih tinggi"], "nada": "bad"}, {"judul": "Gagal ginjal", "nilai": ["k10 atau CL", "fase akhir melandai"], "nada": "warn"}, {"judul": "Massa otot kecil", "nilai": ["ruang perifer", "distribusi berubah"], "nada": "info"}]}
```

Sebagian obat memerlukan tiga kompartemen, dengan satu ruang yang sangat lambat dan ekor kurva yang panjang. Prinsipnya sama, hanya sukunya bertambah satu. Model dipilih sesederhana mungkin yang masih menjelaskan data.

```visual
{"id": "tiga", "jenis": "banding", "judul": "Kapan perlu kompartemen ketiga", "baris": ["Tanda pada kurva"], "panel": [{"judul": "Dua", "nilai": ["dua kemiringan"], "nada": "good"}, {"judul": "Tiga", "nilai": ["tiga kemiringan, ekor sangat panjang"], "nada": "warn"}]}
```

```visual
{"id": "algoritma", "jenis": "pohon", "judul": "Algoritma: memilih model dari data", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Ada cukup titik di awal dan akhir?", "opsi": [{"t": "Tidak", "ke": "b"}, {"t": "Ya", "ke": "c"}]}, "b": {"hasil": "Model belum bisa dipilih", "alasan": "Fase distribusi mungkin tidak terlihat karena tidak disampel.", "nada": "warn"}, "c": {"tanya": "Grafik ln C lurus sejak awal?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Satu kompartemen cukup", "alasan": "Model sederhana dipilih bila sisaannya acak.", "nada": "good"}, "e": {"tanya": "Setelah dikurangi fase akhir, residual lurus?", "opsi": [{"t": "Ya", "ke": "f"}, {"t": "Tidak", "ke": "g"}]}, "f": {"hasil": "Dua kompartemen", "alasan": "Dua eksponen menjelaskan data.", "nada": "good"}, "g": {"hasil": "Periksa tiga kompartemen atau data", "alasan": "Bisa juga ada galat waktu sampel.", "nada": "info"}}}
```

Apakah model satu kompartemen boleh dipakai untuk obat dua kompartemen? Boleh, dengan syarat. Bila semua sampel diambil pada fase terminal dan pertanyaannya hanya menyangkut palung atau waktu pemberian berikutnya, pendekatan satu kompartemen sering memadai. Ia gagal ketika yang ditanyakan adalah kadar puncak dini, kecepatan bolus, atau keadaan segera setelah muatan.

## Penerapan: kembali ke Ny. Sari

Kadar tinggi pada menit ke-30 adalah hal yang diharapkan: obat masih terkumpul di sentral. Kadar pada jam ke-8 sudah berada pada fase terminal dan dapat ditafsirkan. Perbedaan besar antara keduanya sebagian besar adalah distribusi, bukan pembuangan yang luar biasa cepat. Kedua usulan residen sama-sama tidak perlu.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: Ny. Sari", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Obat M (rekaan), dua kompartemen. Kadar 30 menit setelah dosis IV sangat tinggi, di atas rentang fase akhir. Apa langkahnya?", "opsi": [{"t": "Cek waktu sampel terhadap fase distribusi", "ke": "b"}, {"t": "Turunkan dosis separuh", "ke": "x1"}, {"t": "Hitung CL dengan model satu kompartemen", "ke": "x2"}]}, "x1": {"hasil": "Belum tepat", "alasan": "Angka itu belum mewakili paparan di jaringan.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Kemiringan fase awal jauh lebih curam sehingga CL akan tampak terlalu besar.", "nada": "bad"}, "b": {"tanya": "Sampel diulang 8 jam setelah dosis dan berada dalam rentang. Kesimpulan?", "opsi": [{"t": "Dosis dipertahankan, catat waktu sampel", "ke": "c"}, {"t": "Naikkan dosis karena turun jauh", "ke": "x3"}, {"t": "Ambil sampel 30 menit lagi besok", "ke": "x4"}]}, "x3": {"hasil": "Keliru", "alasan": "Penurunan itu sebagian besar distribusi, bukan hilang dari tubuh.", "nada": "bad"}, "x4": {"hasil": "Kurang berguna", "alasan": "Akan menghasilkan angka fase distribusi lagi.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Waktu sampel kini ditetapkan sesudah distribusi selesai.", "nada": "good"}}}
```

Tindakan yang berguna adalah menetapkan waktu pengambilan sampel untuk obat itu, menuliskannya pada instruksi, dan memastikan jam dosis serta jam sampel tercatat. Bila gejala toksik muncul segera setelah pemberian, kecepatan suntikan yang diperiksa lebih dulu, bukan dosis totalnya.

> [!klinis] Tanya jamnya dulu
> Sebelum menilai angka kadar, tanyakan kapan dosis diberikan dan kapan darah diambil. Untuk obat dengan fase distribusi panjang, angka tanpa jam tidak bisa dipakai.

Contoh tambahan: seorang pasien tidak menunjukkan tanda toksik walaupun kadar satu jam sesudah dosis tampak tinggi. Sampel diambil terlalu dini. Pengulangan pada waktu yang benar memberi angka dalam rentang, dan rejimen dipertahankan.

## Sudut Dokter

Dokter menghubungkan waktu efek dengan waktu kadar. Efek yang muncul cepat lalu hilang cepat setelah satu bolus sering kali disebabkan obat meninggalkan tempat kerja menuju jaringan lain, bukan karena sudah dibuang. Dosis ulang berkali-kali akan mengisi jaringan itu, dan sesudahnya efek dapat bertahan jauh lebih lama daripada setelah dosis pertama.

Dokter juga mempertimbangkan keadaan sirkulasi sebelum memberi bolus. Pada pasien dengan curah jantung rendah, dosis biasa dapat menghasilkan kadar awal yang lebih tinggi pada organ yang masih mendapat darah, termasuk otak dan jantung.

```visual
{"id": "pasang", "jenis": "pasangan", "judul": "Pasangkan", "pasangan": [{"a": "V1", "b": "ruang awal tempat dosis muncul"}, {"a": "α", "b": "kemiringan hibrida fase distribusi"}, {"a": "β", "b": "kemiringan hibrida fase akhir"}, {"a": "k21", "b": "kembali dari perifer ke sentral"}, {"a": "k10", "b": "eliminasi dari sentral"}, {"a": "Vss", "b": "volume saat keadaan tunak"}]}
```

## Sudut Apoteker

Apoteker menuliskan kecepatan pemberian bersama dosisnya, mengatur jadwal sampel sesudah fase distribusi, dan memeriksa apakah parameter rujukan yang dipakai berasal dari model satu atau dua kompartemen. Menukar volume dari satu jenis dengan jenis lain menghasilkan dosis yang jauh berbeda, sehingga sumber angka selalu disebut.

Saat memberi saran dosis, apoteker menyebut volume mana yang dipakai dan alasannya. Bila data yang tersedia hanya dua kadar, pernyataan bahwa hitungan memakai model satu kompartemen pada fase terminal juga dituliskan, lengkap dengan keterbatasannya.

## Pola kasus high-yield {highyield}

- Grafik ln C patah dua fase: dua kompartemen.
- C = A e^(-αt) + B e^(-βt); C0 = A + B.
- Residual = kadar terukur dikurangi garis fase akhir.
- V1 = D/(A+B); V1 < Vss < Vβ.
- CL = D / (A/α + B/β) = V1 x k10.
- Sampel dini pada fase distribusi menyesatkan.
- Bolus cepat dapat toksik sesaat walaupun dosis total benar.

## Flashcard {kartu}

- [fase distribusi] Apa bentuk grafik ln C obat dua kompartemen? :: Curam lalu landai
- [fase distribusi] Apa dua proses pada fase curam? :: Distribusi dan eliminasi
- [fase distribusi] Apa nama lain fase akhir kurva? :: Fase terminal
- [fase distribusi] Apa sebab fase distribusi tidak terlihat? :: Sampel awal terlambat
- [fase distribusi] Apakah eliminasi menunggu distribusi selesai dulu? :: Tidak menunggu
- [fase distribusi] Apa yang dominan menurunkan kadar di awal? :: Perpindahan ke jaringan
- [fase distribusi] Apa keadaan jaringan dan plasma fase akhir? :: Turun bersama
- [fase distribusi] Apa obat contoh sampel minimal enam jam? :: Digoksin
- [parameter dua kompartemen] Apa persamaan kadar model dua kompartemen? :: A e^(-αt) + B e^(-βt)
- [parameter dua kompartemen] Apa nilai kadar awal dari A dan B? :: A ditambah B
- [parameter dua kompartemen] Apa konstanta pindah sentral ke perifer? :: Konstanta k12
- [parameter dua kompartemen] Apa konstanta kembali perifer ke sentral? :: Konstanta k21
- [parameter dua kompartemen] Apa konstanta eliminasi dari kompartemen sentral? :: Konstanta k10
- [parameter dua kompartemen] Apa nama alfa dan beta sebagai konstanta? :: Konstanta hibrida
- [parameter dua kompartemen] Apa hasil kali alfa dengan beta? :: k21 kali k10
- [parameter dua kompartemen] Mana yang lebih besar, alfa atau beta? :: Alfa lebih besar
- [volume pada dua kompartemen] Apa rumus volume kompartemen sentral? :: D dibagi (A + B)
- [volume pada dua kompartemen] Apa rumus volume pada keadaan tunak? :: V1 (1 + k12/k21)
- [volume pada dua kompartemen] Apa rumus volume beta atau area? :: CL dibagi beta
- [volume pada dua kompartemen] Apa urutan tiga volume dari terkecil? :: V1, Vss, Vbeta
- [volume pada dua kompartemen] Apa volume yang menentukan puncak awal? :: Volume sentral
- [volume pada dua kompartemen] Apa volume yang dipengaruhi perubahan klirens? :: Volume beta
- [volume pada dua kompartemen] Apa rumus AUC model dua kompartemen? :: A/α + B/β
- [volume pada dua kompartemen] Apa rumus klirens dari V1? :: V1 kali k10
- [metode residual] Apa titik yang diregresi lebih dulu? :: Titik fase akhir
- [metode residual] Apa rumus residual pada waktu awal? :: Terukur dikurangi garis
- [metode residual] Apa kemiringan garis residual pada ln? :: Minus alfa
- [metode residual] Apa titik potong garis residual itu? :: Nilai ln A
- [metode residual] Apa titik potong garis fase akhir? :: Nilai ln B
- [metode residual] Apa arti residual negatif pada bolus? :: Data atau model salah
- [metode residual] Kapan dua garis sukar dipisahkan? :: Alfa dekat beta
- [metode residual] Apa konstanta mikro yang dihitung pertama? :: Konstanta k21
- [implikasi klinik] Apa risiko muatan berdasar Vss cepat? :: Lonjakan kadar awal
- [implikasi klinik] Apa risiko muatan berdasar V1 saja? :: Kadar lalu kurang
- [implikasi klinik] Apa cara aman memberi muatan besar? :: Bertahap atau diperlambat
- [implikasi klinik] Apa obat contoh toksik bila disuntik cepat? :: Lidokain
- [implikasi klinik] Apa yang dicek sebelum menafsirkan kadar? :: Jam dosis dan sampel
- [implikasi klinik] Apa akibat curah jantung rendah pada bolus? :: Kadar awal tinggi
- [implikasi klinik] Apa efek jaringan lambat pada tunak? :: Waktu lebih lama
- [implikasi klinik] Apa prinsip memilih jumlah kompartemen model? :: Sesederhana yang cukup
