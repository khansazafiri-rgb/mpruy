<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan mengapa eliminasi dapat jenuh dan apa akibatnya pada kadar.
- Menghitung laju eliminasi, klirens, dan kadar tunak dengan persamaan Michaelis-Menten.
- Memperkirakan Vmax dan Km dari dua pasang dosis dan kadar tunak.
- Menyesuaikan dosis fenitoin dengan aman.
- Mengenali sumber nonlinearitas lain dan arah penyimpangannya.

## Kasus pembuka

Tn. Dimas, 30 tahun, minum fenitoin 300 mg sehari. Kadar tunaknya 8 mg/L dan ia masih sesekali kejang. Seorang dokter muda berpikir sederhana: kadar perlu naik sekitar sepertiga, maka dosis dinaikkan sepertiga menjadi 400 mg. Tiga minggu kemudian Tn. Dimas datang sempoyongan, bicaranya pelo, dan bola matanya bergerak-gerak.

Hitungan proporsi yang benar pada bab-bab sebelumnya ternyata keliru di sini. Bab ini menjelaskan mengapa, dan bagaimana menghitung ketika proporsi tidak lagi berlaku.

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Kinetika nonlinear", "d": "ketika proporsi tidak berlaku", "anak": [{"t": "Jenuh", "d": "kapasitas terbatas", "anak": [{"t": "Vmax"}, {"t": "Km"}]}, {"t": "Persamaan", "d": "Michaelis-Menten", "anak": [{"t": "CL berubah"}]}, {"t": "Estimasi", "d": "dua kadar tunak", "anak": [{"t": "Garis lurus"}]}, {"t": "Fenitoin", "d": "titrasi hati-hati", "anak": [{"t": "Kenaikan kecil"}]}, {"t": "Sumber lain", "d": "bukan hanya enzim", "anak": [{"t": "Induksi"}, {"t": "Ikatan"}]}]}}
```

Semua rumus sebelumnya bersandar pada satu anggapan: tubuh membuang obat sebanding dengan banyaknya obat. Anggapan itu benar selama alat pembuangnya punya kapasitas jauh di atas kebutuhan. Alat itu berupa enzim dan pengangkut, dan jumlahnya terbatas. Bila kadar mendekati batas kemampuan mereka, aturan main berubah.

Kita mulai dari enzim yang terisi, lalu persamaannya, lalu cara mencari parameter pada pasien. Setelah itu fenitoin sebagai contoh utama, dan terakhir bentuk nonlinear lain yang arahnya bisa berlawanan.

Satu pertanyaan akan menuntun seluruh bab: pada kadar pasien sekarang, seberapa dekat alat pembuang dengan batasnya? Jauh di bawah batas, cara berpikir lama masih berlaku. Mendekati batas, setiap tambahan dosis harus diperlakukan sebagai langkah yang hasilnya belum pasti dan perlu diperiksa.

## Kinetika jenuh

Bayangkan delapan loket pelayanan. Saat pengunjung sedikit, tiap tambahan orang langsung dilayani, sehingga jumlah yang selesai per jam naik sebanding jumlah yang datang. Saat semua loket sibuk, tambahan pengunjung hanya memperpanjang antrean. Jumlah yang selesai per jam mentok.

```visual
{"id": "enzim", "jenis": "skema", "judul": "Enzim terisi: pilih kadar", "panel": [{"judul": "Umum", "svg": "<svg viewBox=\"0 0 360 155\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"enzim sedang bekerja\"><rect x=\"30\" y=\"30\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"60.0\" y=\"50.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">terisi</text></g><g data-tip=\"enzim sedang bekerja\"><rect x=\"110\" y=\"30\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"140.0\" y=\"50.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">terisi</text></g><g data-tip=\"enzim sedang bekerja\"><rect x=\"190\" y=\"30\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"220.0\" y=\"50.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">terisi</text></g><g data-tip=\"enzim sedang bekerja\"><rect x=\"270\" y=\"30\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"300.0\" y=\"50.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">terisi</text></g><g data-tip=\"enzim menunggu substrat\"><rect x=\"30\" y=\"78\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"60.0\" y=\"98.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kosong</text></g><g data-tip=\"enzim menunggu substrat\"><rect x=\"110\" y=\"78\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"140.0\" y=\"98.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kosong</text></g><g data-tip=\"enzim menunggu substrat\"><rect x=\"190\" y=\"78\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"220.0\" y=\"98.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kosong</text></g><g data-tip=\"enzim menunggu substrat\"><rect x=\"270\" y=\"78\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"300.0\" y=\"98.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kosong</text></g><text x=\"180\" y=\"140.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kadar menentukan berapa enzim terisi</text></svg>", "tab": "Umum", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Rendah", "svg": "<svg viewBox=\"0 0 360 155\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"enzim sedang bekerja\"><rect x=\"30\" y=\"30\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"60.0\" y=\"50.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">terisi</text></g><g data-tip=\"enzim menunggu substrat\"><rect x=\"110\" y=\"30\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"140.0\" y=\"50.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kosong</text></g><g data-tip=\"enzim menunggu substrat\"><rect x=\"190\" y=\"30\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"220.0\" y=\"50.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kosong</text></g><g data-tip=\"enzim menunggu substrat\"><rect x=\"270\" y=\"30\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"300.0\" y=\"50.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kosong</text></g><g data-tip=\"enzim menunggu substrat\"><rect x=\"30\" y=\"78\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"60.0\" y=\"98.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kosong</text></g><g data-tip=\"enzim menunggu substrat\"><rect x=\"110\" y=\"78\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"140.0\" y=\"98.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kosong</text></g><g data-tip=\"enzim menunggu substrat\"><rect x=\"190\" y=\"78\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"220.0\" y=\"98.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kosong</text></g><g data-tip=\"enzim menunggu substrat\"><rect x=\"270\" y=\"78\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"300.0\" y=\"98.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kosong</text></g><text x=\"180\" y=\"140.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kadar rendah: banyak enzim bebas</text></svg>", "tab": "Rendah", "nada": "good", "butir": ["Laju naik seiring kadar"]}, {"judul": "Sedang", "svg": "<svg viewBox=\"0 0 360 155\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"enzim sedang bekerja\"><rect x=\"30\" y=\"30\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"60.0\" y=\"50.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">terisi</text></g><g data-tip=\"enzim sedang bekerja\"><rect x=\"110\" y=\"30\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"140.0\" y=\"50.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">terisi</text></g><g data-tip=\"enzim sedang bekerja\"><rect x=\"190\" y=\"30\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"220.0\" y=\"50.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">terisi</text></g><g data-tip=\"enzim sedang bekerja\"><rect x=\"270\" y=\"30\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"300.0\" y=\"50.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">terisi</text></g><g data-tip=\"enzim menunggu substrat\"><rect x=\"30\" y=\"78\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"60.0\" y=\"98.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kosong</text></g><g data-tip=\"enzim menunggu substrat\"><rect x=\"110\" y=\"78\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"140.0\" y=\"98.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kosong</text></g><g data-tip=\"enzim menunggu substrat\"><rect x=\"190\" y=\"78\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"220.0\" y=\"98.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kosong</text></g><g data-tip=\"enzim menunggu substrat\"><rect x=\"270\" y=\"78\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"300.0\" y=\"98.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kosong</text></g><text x=\"180\" y=\"140.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kadar sedang: setengah terisi</text></svg>", "tab": "Sedang", "nada": "warn", "butir": ["Kenaikan mulai melambat"]}, {"judul": "Tinggi", "svg": "<svg viewBox=\"0 0 360 155\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"enzim sedang bekerja\"><rect x=\"30\" y=\"30\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"60.0\" y=\"50.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">terisi</text></g><g data-tip=\"enzim sedang bekerja\"><rect x=\"110\" y=\"30\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"140.0\" y=\"50.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">terisi</text></g><g data-tip=\"enzim sedang bekerja\"><rect x=\"190\" y=\"30\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"220.0\" y=\"50.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">terisi</text></g><g data-tip=\"enzim sedang bekerja\"><rect x=\"270\" y=\"30\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"300.0\" y=\"50.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">terisi</text></g><g data-tip=\"enzim sedang bekerja\"><rect x=\"30\" y=\"78\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"60.0\" y=\"98.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">terisi</text></g><g data-tip=\"enzim sedang bekerja\"><rect x=\"110\" y=\"78\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"140.0\" y=\"98.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">terisi</text></g><g data-tip=\"enzim sedang bekerja\"><rect x=\"190\" y=\"78\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"220.0\" y=\"98.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">terisi</text></g><g data-tip=\"enzim sedang bekerja\"><rect x=\"270\" y=\"78\" width=\"60\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"300.0\" y=\"98.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">terisi</text></g><text x=\"180\" y=\"140.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kadar tinggi: semua sibuk</text></svg>", "tab": "Tinggi", "nada": "bad", "butir": ["Laju mentok di Vmax"]}]}
```

Enzim berperilaku serupa. Pada kadar rendah sebagian besar enzim bebas, sehingga laju metabolisme naik mengikuti kadar. Itu kinetika orde satu. Pada kadar tinggi hampir semua enzim terisi, dan laju mendekati nilai tertinggi yang tetap. Itu mendekati orde nol: jumlah yang hilang per jam hampir sama berapa pun kadarnya.

Katzung menyebut pola ini eliminasi berkapasitas terbatas, juga disebut jenuh, bergantung dosis, nonlinear, atau Michaelis-Menten. Contoh yang penting dalam praktik ialah fenitoin, etanol, dan aspirin.

```visual
{"id": "banding1", "jenis": "banding", "judul": "Linear dibanding jenuh", "baris": ["Dosis dua kali", "Waktu paruh", "Klirens"], "panel": [{"judul": "Linear", "nilai": ["kadar dua kali", "tetap", "tetap"], "nada": "good"}, {"judul": "Jenuh", "nilai": ["kadar lebih dari dua kali", "memanjang saat kadar tinggi", "turun saat kadar naik"], "nada": "bad"}]}
```

Akibat terpentingnya: kenaikan dosis kecil dapat menghasilkan kenaikan kadar besar. Tubuh sudah bekerja hampir penuh, sehingga tambahan obat menumpuk.

> [!warning] Proporsi berhenti berlaku
> Pada eliminasi jenuh, kadar tidak sebanding dengan dosis. Rumus dosis baru = dosis lama x target / terukur akan meleset, dan arahnya menuju toksik bila menaikkan dosis.

Etanol adalah contoh sehari-hari. Katzung menyebut orang dewasa membuang sekitar 7 sampai 10 gram per jam, hampir tidak bergantung kadarnya. Minum lebih cepat daripada itu berarti kadar terus naik.

```visual
{"id": "kgabung", "jenis": "kalkulator", "judul": "Kalkulator penurunan orde nol", "input": [{"k": "g", "l": "Jumlah etanol", "v": 28, "u": "g"}, {"k": "r", "l": "Kapasitas per jam", "v": 8, "u": "g/jam"}, {"k": "t", "l": "Waktu", "v": 2, "u": "jam"}], "langkah": [{"k": "s", "l": "Sisa", "f": "max(g-r*t,0)", "u": "g"}], "hasil": {"l": "Perkiraan habis", "f": "g/r", "u": "jam", "catatan": "Katzung: sekitar 7-10 g per jam pada dewasa."}, "contoh": [{"nama": "minum lebih banyak", "nilai": {"g": 56}}]}
```

Contoh pasien: dua orang sama-sama minum obat yang dibuang enzim. Orang pertama mempunyai kadar jauh di bawah Km, sehingga dosisnya boleh disesuaikan secara proporsional. Orang kedua mempunyai kadar beberapa kali Km, sehingga kenaikan yang sama kecilnya dapat mendorong kadar naik tajam. Obatnya sama, yang berbeda adalah posisi masing-masing pada kurva. Karena itu pertanyaan apakah suatu obat linear sebaiknya dijawab bersama rentang kadarnya.

Kejenuhan juga menjelaskan overdosis. Obat yang pada dosis terapi berperilaku linear dapat menjadi jenuh ketika diminum berlebihan, sehingga waktu untuk membuangnya jauh lebih panjang daripada yang diperkirakan dari data dosis biasa. Aspirin adalah contoh yang disebut Katzung.

## Persamaan Michaelis-Menten

Hubungan laju dan kadar ditulis: laju eliminasi = **Vmax x C / (Km + C)**. **Vmax** adalah laju tertinggi, bersatuan jumlah per waktu, misalnya mg per hari. **Km** adalah kadar ketika laju tepat setengah Vmax, bersatuan sama dengan kadar.

```visual
{"id": "mm", "jenis": "skema", "judul": "Kurva Michaelis-Menten: ketuk titiknya", "panel": [{"judul": "Kurva", "svg": "<svg viewBox=\"0 0 360 180\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M45 10 L45 140 L340 140\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45.0 140.0 L54.7 115.0 L64.3 98.3 L83.7 77.5 L103.0 65.0 L122.3 56.7 L161.0 46.2 L199.7 40.0 L238.3 35.8 L286.7 32.2 L335.0 29.7\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45 15.0 L340 15.0\" fill=\"none\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><text x=\"190\" y=\"168.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">kadar (mg/L)</text><text x=\"14\" y=\"10.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"start\">laju</text><text x=\"300\" y=\"11.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">Vmax 500</text><text x=\"45.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">0</text><text x=\"83.66666666666666\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">4</text><text x=\"161.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">12</text><text x=\"238.33333333333331\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">20</text><text x=\"335.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">30</text><g data-tip=\"jauh di bawah Km: laju hampir sebanding kadar (orde satu)\"><circle cx=\"54.7\" cy=\"115.0\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"C = Km: laju tepat setengah Vmax, 250 mg/hari\"><circle cx=\"83.7\" cy=\"77.5\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"jauh di atas Km: laju hampir tetap (mendekati orde nol)\"><circle cx=\"286.7\" cy=\"32.2\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g></svg>", "tab": "Semua", "nada": "info", "butir": ["Laju mendatar pada kadar tinggi"]}, {"judul": "Rendah", "svg": "<svg viewBox=\"0 0 360 180\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M45 10 L45 140 L340 140\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45.0 140.0 L54.7 115.0 L64.3 98.3 L83.7 77.5 L103.0 65.0 L122.3 56.7 L161.0 46.2 L199.7 40.0 L238.3 35.8 L286.7 32.2 L335.0 29.7\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45 15.0 L340 15.0\" fill=\"none\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><text x=\"190\" y=\"168.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">kadar (mg/L)</text><text x=\"14\" y=\"10.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"start\">laju</text><text x=\"300\" y=\"11.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">Vmax 500</text><text x=\"45.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">0</text><text x=\"83.66666666666666\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">4</text><text x=\"161.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">12</text><text x=\"238.33333333333331\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">20</text><text x=\"335.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">30</text><g data-tip=\"jauh di bawah Km: laju hampir sebanding kadar (orde satu)\"><circle cx=\"54.7\" cy=\"115.0\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"3\"/></g><g data-tip=\"C = Km: laju tepat setengah Vmax, 250 mg/hari\"><circle cx=\"83.7\" cy=\"77.5\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"jauh di atas Km: laju hampir tetap (mendekati orde nol)\"><circle cx=\"286.7\" cy=\"32.2\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g></svg>", "tab": "C < Km", "nada": "good", "butir": ["Hampir orde satu"]}, {"judul": "Sama Km", "svg": "<svg viewBox=\"0 0 360 180\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M45 10 L45 140 L340 140\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45.0 140.0 L54.7 115.0 L64.3 98.3 L83.7 77.5 L103.0 65.0 L122.3 56.7 L161.0 46.2 L199.7 40.0 L238.3 35.8 L286.7 32.2 L335.0 29.7\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45 15.0 L340 15.0\" fill=\"none\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><text x=\"190\" y=\"168.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">kadar (mg/L)</text><text x=\"14\" y=\"10.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"start\">laju</text><text x=\"300\" y=\"11.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">Vmax 500</text><text x=\"45.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">0</text><text x=\"83.66666666666666\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">4</text><text x=\"161.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">12</text><text x=\"238.33333333333331\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">20</text><text x=\"335.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">30</text><g data-tip=\"jauh di bawah Km: laju hampir sebanding kadar (orde satu)\"><circle cx=\"54.7\" cy=\"115.0\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"C = Km: laju tepat setengah Vmax, 250 mg/hari\"><circle cx=\"83.7\" cy=\"77.5\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"3\"/></g><g data-tip=\"jauh di atas Km: laju hampir tetap (mendekati orde nol)\"><circle cx=\"286.7\" cy=\"32.2\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g></svg>", "tab": "C = Km", "nada": "warn", "butir": ["Setengah Vmax"]}, {"judul": "Tinggi", "svg": "<svg viewBox=\"0 0 360 180\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><path d=\"M45 10 L45 140 L340 140\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45.0 140.0 L54.7 115.0 L64.3 98.3 L83.7 77.5 L103.0 65.0 L122.3 56.7 L161.0 46.2 L199.7 40.0 L238.3 35.8 L286.7 32.2 L335.0 29.7\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M45 15.0 L340 15.0\" fill=\"none\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><text x=\"190\" y=\"168.0\" font-size=\"11\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">kadar (mg/L)</text><text x=\"14\" y=\"10.0\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"start\">laju</text><text x=\"300\" y=\"11.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">Vmax 500</text><text x=\"45.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">0</text><text x=\"83.66666666666666\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">4</text><text x=\"161.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">12</text><text x=\"238.33333333333331\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">20</text><text x=\"335.0\" y=\"154.0\" font-size=\"10\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">30</text><g data-tip=\"jauh di bawah Km: laju hampir sebanding kadar (orde satu)\"><circle cx=\"54.7\" cy=\"115.0\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"C = Km: laju tepat setengah Vmax, 250 mg/hari\"><circle cx=\"83.7\" cy=\"77.5\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"3\"/></g><g data-tip=\"jauh di atas Km: laju hampir tetap (mendekati orde nol)\"><circle cx=\"286.7\" cy=\"32.2\" r=\"8\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"3\"/></g></svg>", "tab": "C > Km", "nada": "bad", "butir": ["Hampir orde nol"]}]}
```

Dua batas mudah dibaca. Bila C jauh lebih kecil daripada Km, penyebut mendekati Km, sehingga laju = (Vmax / Km) x C, yaitu orde satu. Bila C jauh lebih besar daripada Km, penyebut mendekati C, sehingga laju mendekati Vmax, yaitu orde nol.

```visual
{"id": "zona3", "jenis": "zona", "judul": "Tiga daerah kadar", "zona": [{"t": "C jauh di bawah Km", "sub": "hampir linear", "nada": "good", "butir": ["laju ≈ (Vmax/Km) C"]}, {"t": "C sekitar Km", "sub": "campuran", "nada": "warn", "butir": ["proporsi mulai meleset"]}, {"t": "C jauh di atas Km", "sub": "hampir orde nol", "nada": "bad", "butir": ["laju ≈ Vmax"]}]}
```

Karena klirens adalah laju dibagi kadar, **CL = Vmax / (Km + C)**. Klirens mengecil ketika kadar naik. Jadi tidak ada satu angka klirens untuk obat jenuh. Katzung menyatakan AUC tidak boleh dipakai untuk menghitung klirens obat semacam ini.

```visual
{"id": "kmm", "jenis": "kalkulator", "judul": "Kalkulator laju dan klirens", "input": [{"k": "vm", "l": "Vmax", "v": 500, "u": "mg/hari"}, {"k": "km", "l": "Km", "v": 4, "u": "mg/L"}, {"k": "c", "l": "Kadar", "v": 12, "u": "mg/L"}], "langkah": [{"k": "r", "l": "Laju eliminasi", "f": "vm*c/(km+c)", "u": "mg/hari"}], "hasil": {"l": "Klirens saat itu", "f": "vm/(km+c)", "u": "L/hari", "catatan": "CL = Vmax / (Km + C)."}, "contoh": [{"nama": "kadar sangat rendah", "nilai": {"c": 0.4}}]}
```

Waktu paruh juga tidak tetap. Ketika kadar tinggi, penurunan terasa sangat lambat; ketika kadar sudah rendah, penurunan kembali seperti orde satu. Menyebut satu waktu paruh tanpa menyebut kadar menjadi tidak bermakna.

Pada keadaan tunak, laju dosis R sama dengan laju eliminasi. Persamaan itu dapat dibalik: **Css = Km x R / (Vmax - R)**. Perhatikan penyebutnya. Ketika R mendekati Vmax, penyebut mendekati nol dan Css melonjak tanpa batas. Bila R sama atau melebihi Vmax, tunak tidak pernah tercapai dan kadar terus naik selama obat diberikan.

```visual
{"id": "kcss", "jenis": "kalkulator", "judul": "Kalkulator kadar tunak", "input": [{"k": "R", "l": "Laju dosis", "v": 300, "u": "mg/hari"}, {"k": "vm", "l": "Vmax", "v": 500, "u": "mg/hari"}, {"k": "km", "l": "Km", "v": 4, "u": "mg/L"}], "langkah": [], "hasil": {"l": "Kadar tunak", "f": "km*R/(vm-R)", "u": "mg/L", "catatan": "Hanya bila R di bawah Vmax."}, "contoh": [{"nama": "naik sedikit", "nilai": {"R": 400}}, {"nama": "mendekati Vmax", "nilai": {"R": 450}}]}
```

Contoh dengan Vmax 500 mg per hari dan Km 4 mg/L: dosis 300 mg memberi Css 6 mg/L, dosis 400 mg memberi 16 mg/L, dan 450 mg memberi 36 mg/L. Menaikkan dosis sepertiga, dari 300 ke 400, menaikkan kadar hampir tiga kali.

```visual
{"id": "kurvacss", "jenis": "kurva", "judul": "Kadar tunak terhadap dosis harian", "kualitatif": true, "x": {"min": 0, "max": 500, "label": "Dosis (mg/hari)"}, "y": {"min": 0, "max": 40, "label": "Css (mg/L)"}, "seri": [{"nama": "Jenuh (Vmax 500, Km 4)", "nada": "bad", "titik": [[0, 0], [100, 1], [200, 2.7], [300, 6], [400, 16], [450, 36]]}, {"nama": "Bila linear", "nada": "good", "titik": [[0, 0], [100, 1], [200, 2], [300, 3], [400, 4], [450, 4.5]]}]}
```

Waktu mencapai tunak juga memanjang ketika dosis mendekati Vmax. Karena klirens mengecil saat kadar naik, penumpukan berlangsung makin lambat. Gejala toksik bisa baru muncul berminggu-minggu sesudah dosis diubah.

```visual
{"id": "waktu", "jenis": "alur", "judul": "Mengapa tunak lama tercapai", "langkah": [{"t": "Kadar naik", "d": "klirens mengecil", "nada": "info"}, {"t": "t½ tampak", "d": "makin panjang", "nada": "warn"}, {"t": "Tunak", "d": "datang lebih lambat", "nada": "bad"}, {"t": "Toksik", "d": "bisa muncul belakangan", "nada": "bad"}]}
```

Waktu turun setelah obat dihentikan diperoleh dengan mengintegralkan persamaan: t = [Km x ln(C0/C) + (C0 - C)] x V / Vmax, dengan Vmax dalam jumlah per waktu. Suku pertama berasal dari perilaku orde satu dan suku kedua dari perilaku orde nol. Pada kadar tinggi suku kedua yang dominan.

Coba hitung berapa lama penurunan dari 40 ke 20 mg/L dengan Vmax 500 mg per hari, Km 4 mg/L, dan V 50 L. Suku pertama 4 x ln 2 = 2,8, suku kedua 20, jumlahnya 22,8. Dikali 50 lalu dibagi 500 menghasilkan sekitar 2,3 hari. Penurunan dari 4 ke 2 mg/L memberi 2,8 + 2 = 4,8, atau sekitar setengah hari. Keduanya sama-sama menjadi separuh, tetapi lamanya berbeda hampir lima kali. Itulah arti waktu paruh yang tidak tetap.

Untuk pasien keracunan, hal ini berarti gejala dapat bertahan berhari-hari pada kadar tinggi, lalu membaik lebih cepat ketika kadar sudah turun.

## Estimasi Vmax dan Km

Vmax dan Km berbeda besar antar orang, sehingga nilai rata-rata hanya tebakan awal. Bila tersedia dua kadar tunak pada dua dosis berbeda, keduanya dapat dihitung untuk pasien itu.

Susun ulang persamaan tunak menjadi R = Vmax - Km x (R / Css). Ini persamaan garis lurus: R pada sumbu tegak, R/Css pada sumbu datar, titik potong tegaknya Vmax, dan kemiringannya -Km.

```visual
{"id": "estim", "jenis": "tahap", "judul": "Mencari Vmax dan Km dari dua dosis", "tahap": [{"label": "1", "judul": "Data", "nada": "info", "butir": ["dua dosis, dua Css"]}, {"label": "2", "judul": "Hitung R/C", "nada": "info", "butir": ["untuk tiap dosis"]}, {"label": "3", "judul": "Km", "nada": "warn", "butir": ["(R2-R1)/(R1/C1 - R2/C2)"]}, {"label": "4", "judul": "Vmax", "nada": "good", "butir": ["R1 + Km R1/C1"]}]}
```

Contoh: 200 mg per hari memberi 4 mg/L, dan 300 mg per hari memberi 10 mg/L. R/C masing-masing 50 dan 30 L per hari. Km = (300 - 200) / (50 - 30) = 5 mg/L. Vmax = 200 + 5 x 50 = 450 mg per hari.

```visual
{"id": "kest", "jenis": "kalkulator", "judul": "Kalkulator dua titik", "input": [{"k": "r1", "l": "Dosis pertama", "v": 200, "u": "mg/hari"}, {"k": "c1", "l": "Css pertama", "v": 4, "u": "mg/L"}, {"k": "r2", "l": "Dosis kedua", "v": 300, "u": "mg/hari"}, {"k": "c2", "l": "Css kedua", "v": 10, "u": "mg/L"}], "langkah": [{"k": "km", "l": "Km", "f": "(r2-r1)/(r1/c1-r2/c2)", "u": "mg/L"}], "hasil": {"l": "Vmax", "f": "r1+km*r1/c1", "u": "mg/hari", "catatan": "Garis R terhadap R/C: kemiringan -Km."}, "contoh": [{"nama": "kadar kedua lebih tinggi", "nilai": {"c2": 14}}]}
```

```visual
{"id": "plot", "jenis": "banding", "judul": "Cara menggambar data", "baris": ["Sumbu y", "Sumbu x", "Hasil"], "panel": [{"judul": "Langsung", "nilai": ["R", "R/C", "potong y = Vmax, kemiringan = -Km"], "nada": "good"}, {"judul": "Dua garis", "nilai": ["dosis pada sumbu tegak", "kadar ke arah negatif", "titik temu memberi Km dan Vmax"], "nada": "info"}]}
```

Sesudah Vmax dan Km diketahui, dosis untuk kadar sasaran dihitung dengan R = Vmax x C / (Km + C). Pada contoh tadi, sasaran 15 mg/L memerlukan 450 x 15 / 20, sekitar 338 mg per hari.

Kualitas hasil bergantung pada dua hal. Kedua kadar harus sungguh tunak, dan kepatuhan serta obat penyerta tidak berubah di antara keduanya. Bila salah satu kadar diambil terlalu dini, Vmax dan Km yang diperoleh bisa jauh melenceng.

Apa yang dilakukan bila baru ada satu pasang data? Satu titik tidak cukup untuk menentukan dua parameter. Yang lazim dilakukan adalah memakai nilai Km dari populasi sebagai anggapan, lalu menghitung Vmax pasien: Vmax = R x (Km + C) / C. Hasilnya hanya tebakan terarah, dan harus diganti dengan hitungan dari data pasien begitu pasangan kedua tersedia.

Contoh: dosis 300 mg per hari memberi 8 mg/L. Dengan anggapan Km 4, Vmax = 300 x 12 / 8 = 450 mg per hari. Untuk sasaran 15 mg/L dosisnya 450 x 15 / 19, sekitar 355 mg. Hasil itu jauh di bawah dua kali lipat yang akan disarankan proporsi.

Bila dua pasang data memberi hasil yang tidak masuk akal, misalnya Km bernilai negatif atau Vmax lebih kecil daripada dosis yang sedang dipakai, jangan paksakan angkanya. Periksa kembali waktu sampel, kepatuhan, dan obat penyerta.

## Fenitoin

Fenitoin dimetabolisme terutama oleh CYP2C9 dan CYP2C19, dan hanya sebagian kecil keluar utuh. Katzung menjelaskan bahwa pada kadar rendah eliminasinya mengikuti orde satu, lalu di rentang terapeutik kapasitas maksimum enzim sudah didekati.

Karena itu Katzung menganjurkan kenaikan tidak lebih dari 25 sampai 30 mg per hari pada dewasa, dengan waktu cukup untuk mencapai tunak baru. Kesalahan umum yang disebut ialah menaikkan langsung dari 300 ke 400 mg per hari.

```visual
{"id": "fnt", "jenis": "alur", "judul": "Titrasi fenitoin", "langkah": [{"t": "Tunggu tunak", "d": "cukup lama", "nada": "warn"}, {"t": "Ukur kadar", "d": "tepat waktu", "nada": "info"}, {"t": "Naik kecil", "d": "≤ 25-30 mg/hari (Katzung)", "nada": "good"}, {"t": "Ulang", "d": "pantau gejala", "nada": "info"}]}
```

Obat lain yang menghambat CYP2C9 atau CYP2C19 dapat menaikkan kadar fenitoin dengan tajam, sedangkan penginduksi menurunkannya. Perubahan kecil pada kemampuan enzim berdampak besar karena obat ini sudah bekerja di dekat batas.

Fenitoin juga terikat kuat pada albumin. Pada albumin rendah atau gagal ginjal berat, bagian bebas bertambah. Kadar total yang tampak rendah dapat disertai kadar bebas yang cukup atau berlebih. Keputusan tidak diambil dari angka total saja, dan bila tersedia kadar bebas diperiksa.

```visual
{"id": "organ", "jenis": "banding", "judul": "Keadaan yang mengubah parameter", "baris": ["Yang berubah", "Akibat"], "panel": [{"judul": "Penyakit hati", "nilai": ["Vmax turun", "kadar melonjak pada dosis sama"], "nada": "bad"}, {"judul": "Penghambat enzim", "nilai": ["Km tampak naik atau Vmax turun", "kadar naik"], "nada": "warn"}, {"judul": "Penginduksi", "nilai": ["Vmax naik", "kadar turun"], "nada": "info"}, {"judul": "Albumin rendah", "nilai": ["fraksi bebas naik", "kadar total menipu"], "nada": "warn"}]}
```

Contoh pasien: seorang lansia dengan albumin rendah mengantuk berat padahal kadar total fenitoin tampak di bawah rentang. Menaikkan dosis pada keadaan ini berbahaya. Gejala lebih dipercaya, dan kadar bebas diperiksa.

Cara pemberian juga perlu diperhatikan. Sediaan fenitoin yang berbeda dapat melarut dengan kecepatan berbeda, dan nutrisi lewat selang dapat mengurangi penyerapannya. Pada obat yang linear, perubahan penyerapan sebesar sepuluh persen mengubah kadar sepuluh persen. Pada obat jenuh di dekat batas, perubahan yang sama dapat mengubah kadar jauh lebih besar. Karena itu setiap perubahan sediaan diikuti pemeriksaan ulang.

## Sumber nonlinearitas lain

Tidak semua nonlinearitas berarti kadar melonjak. Arahnya bergantung pada proses mana yang jenuh atau berubah.

```visual
{"id": "sumberlain", "jenis": "banding", "judul": "Sumber nonlinear selain metabolisme", "baris": ["Akibat saat dosis naik", "Contoh"], "panel": [{"judul": "Absorpsi jenuh", "nilai": ["F turun, kadar naik kurang dari proporsi", "gabapentin"], "nada": "info"}, {"judul": "Autoinduksi", "nilai": ["klirens naik, kadar turun seiring waktu", "karbamazepin"], "nada": "warn"}, {"judul": "Ikatan protein jenuh", "nilai": ["fraksi bebas naik", "obat ikatan tinggi"], "nada": "warn"}, {"judul": "Metabolisme jenuh", "nilai": ["kadar melonjak", "fenitoin, etanol"], "nada": "bad"}]}
```

**Absorpsi jenuh.** Gabapentin diserap lewat pengangkut asam amino yang dapat jenuh. Pada dosis besar F turun, sehingga kadar naik kurang dari proporsi dosis. Membagi dosis harian menjadi beberapa kali biasanya memberi penyerapan lebih banyak.

**Autoinduksi.** Karbamazepin merangsang pembentukan enzim CYP3A4 dan CYP2B6 yang merombaknya sendiri. Kadar tunak pada dosis tetap turun setelah beberapa minggu, sehingga dosis awal dinaikkan bertahap.

**Ikatan protein jenuh.** Bila tempat ikat pada protein penuh, fraksi bebas bertambah. Obat bebas lebih banyak tersedia untuk efek dan juga untuk dibuang, sehingga kadar total naik kurang dari proporsi walaupun kadar bebas naik lebih.

**Ekskresi ginjal jenuh.** Sekresi aktif yang jenuh mengurangi klirens pada kadar tinggi, sedangkan reabsorpsi aktif yang jenuh justru menambah klirens.

```visual
{"id": "arah", "jenis": "zona", "judul": "Arah penyimpangan AUC saat dosis digandakan", "zona": [{"t": "Kurang dari dua kali", "sub": "absorpsi jenuh atau induksi", "nada": "info", "butir": ["F turun atau CL naik"]}, {"t": "Dua kali", "sub": "linear", "nada": "good", "butir": ["proporsional"]}, {"t": "Lebih dari dua kali", "sub": "eliminasi jenuh", "nada": "bad", "butir": ["CL turun"]}]}
```

```visual
{"id": "algoritma", "jenis": "pohon", "judul": "Algoritma: kadar tidak sebanding dosis", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Sampel sudah pada tunak dengan waktu benar?", "opsi": [{"t": "Tidak", "ke": "b"}, {"t": "Ya", "ke": "c"}]}, "b": {"hasil": "Ulangi pada waktu tepat", "alasan": "Pada obat jenuh, tunak datang lebih lambat.", "nada": "warn"}, "c": {"tanya": "Kadar naik lebih dari proporsi dosis?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Eliminasi jenuh", "alasan": "Gunakan Michaelis-Menten dan naikkan dosis sedikit demi sedikit.", "nada": "bad"}, "e": {"tanya": "Kadar turun seiring waktu pada dosis tetap?", "opsi": [{"t": "Ya", "ke": "f"}, {"t": "Tidak", "ke": "g"}]}, "f": {"hasil": "Curigai autoinduksi atau kepatuhan", "alasan": "Periksa keduanya sebelum menaikkan dosis.", "nada": "info"}, "g": {"hasil": "Curigai absorpsi jenuh", "alasan": "F turun pada dosis besar; bagi dosis.", "nada": "info"}}}
```

Membedakan sumber nonlinearitas penting karena tindakannya berlawanan. Bila kadar lebih rendah daripada proporsi akibat absorpsi jenuh, menaikkan satu dosis besar tidak banyak menolong, sedangkan membagi dosis menolong. Bila kadar turun karena autoinduksi, penambahan dosis bertahap adalah bagian dari rencana awal. Bila kadar melonjak karena metabolisme jenuh, tambahan dosis harus sangat kecil. Satu kata nonlinear tidak cukup untuk memutuskan; yang perlu disebut adalah proses mana yang berubah.

Contoh pasien: kadar karbamazepin baik pada minggu pertama, lalu turun pada minggu keempat tanpa perubahan dosis. Sebelum menuduh pasien tidak patuh, pertimbangkan autoinduksi. Tanyakan jadwal minum, lalu bandingkan dengan waktu dimulainya terapi.

## Penerapan: kembali ke Tn. Dimas

Gejala Tn. Dimas sesuai kadar berlebih. Kenaikan 100 mg pada obat yang enzimnya sudah hampir penuh mendorong dosis mendekati Vmax, sehingga kadar melonjak jauh di atas perhitungan proporsi, dan lonjakan itu baru terlihat setelah beberapa minggu.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: Tn. Dimas", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Fenitoin 300 mg/hari, kadar tunak 8 mg/L, masih kejang. Apa rencananya?", "opsi": [{"t": "Naikkan sedikit, sekitar 25-30 mg/hari, lalu pantau", "ke": "b"}, {"t": "Langsung 400 mg/hari", "ke": "x1"}, {"t": "Gandakan menjadi 600 mg/hari", "ke": "x2"}]}, "x1": {"hasil": "Berisiko", "alasan": "Katzung menyebut lompatan 300 ke 400 mg sebagai kesalahan umum yang sering berujung toksik.", "nada": "bad"}, "x2": {"hasil": "Berbahaya", "alasan": "Pada eliminasi jenuh kadar akan jauh lebih dari dua kali.", "nada": "bad"}, "b": {"tanya": "Dua minggu kemudian kejang berkurang tetapi muncul nistagmus. Apa yang dilakukan?", "opsi": [{"t": "Ukur kadar dan pertimbangkan turunkan sedikit", "ke": "c"}, {"t": "Naikkan lagi karena masih ada kejang", "ke": "x3"}, {"t": "Hentikan seketika", "ke": "x4"}]}, "x3": {"hasil": "Keliru", "alasan": "Nistagmus memberi isyarat kadar sudah tinggi.", "nada": "bad"}, "x4": {"hasil": "Berbahaya", "alasan": "Penghentian mendadak obat antikejang dapat memicu bangkitan.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Keputusan berdasar gejala dan kadar, dengan perubahan kecil.", "nada": "good"}}}
```

Rencana yang aman: tunda dosis sesuai penilaian dokter, periksa kadar, lalu lanjutkan dengan dosis di antara 300 dan 400 mg. Kenaikan berikutnya kecil, dan setiap perubahan diberi waktu cukup. Bila sudah ada dua pasang dosis dan kadar tunak yang andal, Vmax dan Km pasien dihitung sebagai panduan.

> [!klinis] Kecil, tunggu, ukur
> Untuk obat jenuh, ubah dosis sedikit, tunggu lebih lama daripada biasanya, lalu ukur dan tanyakan gejalanya.

Keluarga pasien ikut diberi tahu tanda yang perlu dilaporkan, misalnya jalan sempoyongan, bicara tidak jelas, mengantuk berlebihan, atau penglihatan ganda. Tanda itu sering terlihat oleh orang serumah sebelum pasien sendiri menyadarinya. Mereka juga diminta mencatat dosis yang terlewat dan obat baru yang mulai diminum, karena dua hal itu paling sering mengubah tafsiran kadar berikutnya. Jelaskan pula bahwa dosis tidak boleh ditambah sendiri ketika gejala penyakit muncul kembali.

## Sudut Dokter

Dokter menilai pasien, bukan angka. Pasien yang bebas kejang tanpa efek samping pada kadar di bawah rentang rujukan tidak perlu dinaikkan dosisnya. Sebaliknya gejala toksik pada kadar yang tampak wajar mendorong pemeriksaan kadar bebas, obat penyerta, dan fungsi hati.

```visual
{"id": "pasang", "jenis": "pasangan", "judul": "Pasangkan", "pasangan": [{"a": "Vmax", "b": "laju eliminasi tertinggi yang mungkin"}, {"a": "Km", "b": "kadar saat laju setengah Vmax"}, {"a": "Orde nol semu", "b": "laju hampir tetap pada kadar tinggi"}, {"a": "Autoinduksi", "b": "obat mempercepat metabolismenya sendiri"}, {"a": "Absorpsi jenuh", "b": "F turun saat dosis besar"}, {"a": "Fraksi bebas", "b": "bagian obat yang tidak terikat protein"}]}
```

## Sudut Apoteker

Apoteker memeriksa interaksi setiap kali obat baru ditambahkan atau dihentikan pada pasien pengguna fenitoin, karbamazepin, atau obat lain dengan sifat serupa. Ia menghitung perkiraan dosis bila datanya cukup, menyebut keterbatasannya, dan mengingatkan jadwal pemeriksaan ulang. Ia juga memastikan pasien tidak mengganti merek atau bentuk sediaan tanpa sepengetahuan dokter, karena perbedaan kecil pada penyerapan dapat berdampak besar pada obat jenuh.

Catatan yang baik untuk obat jenuh memuat riwayat pasangan dosis dan kadar beserta tanggalnya, termasuk obat lain yang dipakai saat itu. Riwayat itu adalah bahan untuk menghitung Vmax dan Km, dan menghindarkan pasien dari percobaan yang diulang setiap kali berpindah fasilitas.

Ketika menyampaikan perkiraan dosis, sebutkan juga rentang ketidakpastiannya dengan kata yang jelas: hitungan ini berasal dari berapa pasang data, apakah keduanya tunak, dan kapan kadar akan diperiksa lagi. Penulis resep perlu tahu apakah angka yang disodorkan sudah diuji pada pasien itu atau baru anggapan dari nilai rata-rata, karena tingkat kehati-hatiannya berbeda.

## Pola kasus high-yield {highyield}

- Dosis naik sedikit, kadar melonjak: eliminasi jenuh.
- Laju = Vmax C/(Km + C); C = Km memberi setengah Vmax.
- CL = Vmax/(Km + C): turun saat kadar naik.
- Css = Km R/(Vmax - R); R ≥ Vmax tidak pernah tunak.
- Fenitoin: naikkan tidak lebih dari 25-30 mg/hari.
- Karbamazepin: autoinduksi, kadar turun seiring waktu.
- Gabapentin: absorpsi jenuh, F turun.

## Flashcard {kartu}

- [kinetika jenuh] Apa sebab eliminasi obat bisa jenuh? :: Enzim atau pengangkut terbatas
- [kinetika jenuh] Apa orde semu pada kadar sangat tinggi? :: Mendekati orde nol
- [kinetika jenuh] Apa tiga contoh obat eliminasi jenuh? :: Fenitoin, etanol, aspirin
- [kinetika jenuh] Apa akibat dosis naik sedikit saat jenuh? :: Kadar melonjak besar
- [kinetika jenuh] Berapa etanol dibuang dewasa tiap jam? :: Sekitar 7-10 gram
- [kinetika jenuh] Apakah waktu paruh obat jenuh tetap? :: Tidak tetap
- [kinetika jenuh] Apa hubungan dosis dan kadar saat jenuh? :: Tidak sebanding
- [kinetika jenuh] Apa orde semu pada kadar sangat rendah? :: Orde satu
- [persamaan Michaelis-Menten] Apa rumus laju eliminasi obat jenuh? :: Vmax C / (Km + C)
- [persamaan Michaelis-Menten] Apa definisi Km pada persamaan ini? :: Kadar saat setengah Vmax
- [persamaan Michaelis-Menten] Apa rumus klirens obat yang jenuh? :: Vmax / (Km + C)
- [persamaan Michaelis-Menten] Apa rumus kadar tunak dari laju dosis? :: Km R / (Vmax - R)
- [persamaan Michaelis-Menten] Apa yang terjadi bila dosis melebihi Vmax? :: Tunak tidak tercapai
- [persamaan Michaelis-Menten] Apa arah klirens saat kadar naik? :: Menurun
- [persamaan Michaelis-Menten] Apa satuan Vmax pada dosis harian? :: mg per hari
- [persamaan Michaelis-Menten] Bolehkah AUC dipakai menghitung klirens jenuh? :: Tidak boleh
- [estimasi Vmax dan Km] Berapa pasang data minimum untuk estimasi? :: Dua pasang
- [estimasi Vmax dan Km] Apa sumbu x garis lurus estimasi? :: R dibagi Css
- [estimasi Vmax dan Km] Apa titik potong sumbu tegak garis? :: Nilai Vmax
- [estimasi Vmax dan Km] Apa kemiringan garis R terhadap R/C? :: Minus Km
- [estimasi Vmax dan Km] Apa rumus Km dari dua dosis? :: (R2-R1)/(R1/C1 - R2/C2)
- [estimasi Vmax dan Km] Apa syarat utama kadar yang dipakai? :: Sudah keadaan tunak
- [estimasi Vmax dan Km] Apa rumus dosis untuk kadar sasaran? :: Vmax C / (Km + C)
- [estimasi Vmax dan Km] Apa yang tak boleh berubah antar pengukuran? :: Kepatuhan dan obat penyerta
- [fenitoin] Apa enzim utama metabolisme fenitoin manusia? :: CYP2C9 dan CYP2C19
- [fenitoin] Berapa kenaikan dosis fenitoin maksimum dianjurkan? :: 25-30 mg per hari
- [fenitoin] Apa lompatan dosis yang sering toksik? :: 300 ke 400 mg
- [fenitoin] Apa protein pengikat utama obat fenitoin? :: Albumin
- [fenitoin] Apa akibat albumin rendah pada fenitoin? :: Fraksi bebas naik
- [fenitoin] Apa tanda toksik pada gerak mata? :: Nistagmus
- [fenitoin] Apa dampak penghambat enzim pada fenitoin? :: Kadar naik tajam
- [fenitoin] Apa yang diperiksa bila albumin rendah? :: Kadar bebas obat
- [sumber nonlinearitas lain] Apa obat contoh absorpsi yang jenuh? :: Gabapentin
- [sumber nonlinearitas lain] Apa obat contoh autoinduksi enzim sendiri? :: Karbamazepin
- [sumber nonlinearitas lain] Apa arah kadar pada autoinduksi kronik? :: Menurun
- [sumber nonlinearitas lain] Apa akibat absorpsi jenuh pada F? :: F menurun
- [sumber nonlinearitas lain] Apa akibat ikatan protein menjadi jenuh? :: Fraksi bebas naik
- [sumber nonlinearitas lain] Apa efek reabsorpsi ginjal yang jenuh? :: Klirens bertambah
- [sumber nonlinearitas lain] Apa efek sekresi ginjal yang jenuh? :: Klirens berkurang
- [sumber nonlinearitas lain] Apa cara atasi absorpsi yang jenuh? :: Bagi dosis harian
