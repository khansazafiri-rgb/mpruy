<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan mengapa disolusi membatasi sebagian absorpsi.
- Memakai persamaan Noyes-Whitney untuk menalar.
- Menjalankan logika uji disolusi dan kondisinya.
- Membandingkan profil dengan faktor f2.
- Memahami tingkat korelasi in vitro-in vivo.

## Kasus pembuka

Dua tablet generik mengandung zat dan dosis sama. Keduanya lolos uji kadar, tetapi pasien merasa salah satunya kurang bekerja. Di laboratorium, tablet pertama larut 90% dalam 20 menit, tablet kedua baru 40% setelah satu jam. Apa yang salah, dan apa artinya bagi tubuh?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Isi bab", "akar": {"t": "Disolusi", "d": "larut lalu diserap", "anak": [{"t": "Teori", "d": "laju", "anak": [{"t": "Noyes-Whitney"}, {"t": "Sink"}]}, {"t": "Uji", "d": "alat", "anak": [{"t": "Dayung"}, {"t": "Keranjang"}]}, {"t": "Banding", "d": "profil", "anak": [{"t": "f2"}]}, {"t": "Hubung", "d": "tubuh", "anak": [{"t": "IVIVC"}, {"t": "Formula"}]}]}}
```

Obat padat harus larut sebelum diserap. Bila larutnya lambat, kecepatan dan jumlah yang masuk darah dibatasi oleh tahap ini. Uji disolusi mengukur kemampuan itu di luar tubuh, dan bila dirancang baik, dapat memperkirakan perilaku di dalam tubuh.

Bayangkan gula batu dan gula halus di dalam teh. Jumlahnya sama, tetapi yang halus habis lebih dulu. Obat mengikuti logika serupa, hanya dengan taruhan yang lebih besar: bagian yang belum larut saat melewati tempat serap akan terbuang. Karena itu dua sediaan dengan kandungan yang tepat sama dapat memberi paparan yang berbeda.

Tidak semua obat bergantung pada tahap ini. Obat yang sangat larut dan cepat hancur biasanya larut habis sebelum meninggalkan lambung, sehingga laju serapnya ditentukan pengosongan lambung atau permeabilitas. Obat yang sukar larut tetapi mudah menembus membran adalah kelompok yang paling bergantung pada disolusi. Mengenali kelompok ini membantu menentukan seberapa ketat uji disolusi perlu dibuat dan seberapa besar maknanya bagi pasien.

Disolusi juga menjelaskan mengapa rute dan bentuk sediaan berbeda. Larutan oral melewati tahap ini sehingga sering paling cepat diserap. Suspensi hanya perlu melarutkan partikelnya. Kapsul harus membuka cangkang dahulu, sedangkan tablet harus hancur lalu larut. Urutan umum kecepatan ketersediaan dari larutan, suspensi, kapsul, tablet, hingga tablet bersalut mencerminkan banyaknya rintangan sebelum molekul bebas, walaupun formula yang baik dapat mengubah urutan itu.

## Laju disolusi

```visual
{"id": "tahap", "jenis": "alur", "judul": "Dari tablet ke darah", "langkah": [{"t": "Hancur", "d": "jadi granul", "nada": "info"}, {"t": "Larut", "d": "molekul bebas", "nada": "warn"}, {"t": "Menembus", "d": "epitel", "nada": "info"}, {"t": "Sistemik", "d": "darah", "nada": "good"}]}
```

Sebutir tablet melewati penghancuran menjadi granul dan partikel, lalu molekul meninggalkan permukaan partikel ke dalam cairan. Tahap terakhir ini yang disebut **disolusi**. Persamaan **Noyes-Whitney** menyatakan bahwa laju larut sebanding dengan koefisien difusi, luas permukaan, dan selisih antara kelarutan jenuh dengan kadar di media, serta berbanding terbalik dengan tebal lapisan difusi.

```visual
{"id": "nw", "jenis": "kalkulator", "judul": "Noyes-Whitney disederhanakan", "input": [{"k": "k", "l": "Konstanta D/h", "v": 2, "u": ""}, {"k": "a", "l": "Luas permukaan", "v": 10, "u": "cm2"}, {"k": "s", "l": "Kelarutan", "v": 5, "u": "mg/mL"}, {"k": "c", "l": "Kadar media", "v": 1, "u": "mg/mL"}], "langkah": [], "hasil": {"l": "Laju", "f": "k*a*(s-c)", "u": "mg/waktu", "catatan": "Model."}, "contoh": [{"nama": "luas 20", "nilai": {"a": 20}}]}
```

Dari persamaan ini, cara mempercepat menjadi jelas: memperluas permukaan dengan memperkecil partikel, menaikkan kelarutan lewat garam, bentuk amorf, atau pH, serta memperbanyak pengadukan yang menipiskan lapisan difusi.

```visual
{"id": "faktor", "jenis": "banding", "judul": "Pengubah laju larut", "baris": ["Arah"], "panel": [{"judul": "Partikel halus", "nilai": ["laju naik"], "nada": "good"}, {"judul": "Polimorf amorf", "nilai": ["biasanya naik"], "nada": "good"}, {"judul": "Lubrikan hidrofob berlebih", "nilai": ["turun"], "nada": "bad"}, {"judul": "Pengadukan kuat", "nilai": ["naik"], "nada": "info"}]}
```

Kondisi **sink** berarti kadar obat di media jauh di bawah jenuh, sehingga selisihnya tetap besar dan larutnya tidak terhambat oleh kadar yang sudah terlarut. Tubuh sering menyerupai kondisi ini karena obat yang larut segera diserap.

```visual
{"id": "sink", "jenis": "skema", "judul": "Kondisi sink", "panel": [{"judul": "Sink", "svg": "<svg viewBox=\"0 0 360 110\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Media banyak.\"><rect x=\"60\" y=\"20\" width=\"240\" height=\"60\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tablet.\"><ellipse cx=\"110\" cy=\"50\" rx=\"24\" ry=\"24\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"96.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">kadar jauh di bawah jenuh</text></svg>", "tab": "Sink", "nada": "good", "butir": ["Larut bebas"]}, {"judul": "Jenuh", "svg": "<svg viewBox=\"0 0 360 110\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Media sedikit.\"><rect x=\"140\" y=\"20\" width=\"80\" height=\"60\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tablet.\"><ellipse cx=\"160\" cy=\"50\" rx=\"24\" ry=\"24\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"96.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">hampir jenuh</text></svg>", "tab": "Jenuh", "nada": "bad", "butir": ["Larut melambat"]}]}
```

Cara menalar Noyes-Whitney lebih berguna daripada menghafal rumusnya. Bila luas permukaan digandakan, laju awal kira-kira berlipat dua. Bila media sudah setengah jenuh, selisih pendorong tinggal setengah dan laju melambat. Bila media diaduk lebih kuat, lapisan diam di sekitar partikel menipis dan molekul lebih cepat pergi.

Namun memperkecil partikel tidak selalu menolong. Serbuk sangat halus dapat menggumpal, sukar terbasahi, atau bermuatan listrik statis sehingga permukaan efektifnya tidak bertambah. Penambahan pembasah sering diperlukan bersama pengecilan ukuran. Bentuk amorf larut lebih mudah tetapi dapat berubah kembali menjadi kristal selama penyimpanan sehingga masa simpan perlu diperhatikan.

Kelarutan yang bergantung pada pH menjelaskan banyak perbedaan. Basa lemah larut baik di lambung yang asam tetapi dapat mengendap ketika pindah ke usus yang pH-nya lebih tinggi. Asam lemah sebaliknya lebih mudah larut di usus. Karena itu satu media saja tidak cukup menggambarkan perjalanan obat, dan perbandingan pada beberapa pH memberi gambaran yang lebih utuh.

Garam dari suatu obat sering larut lebih cepat daripada bentuk asam atau basa bebasnya, karena ia menciptakan lingkungan mikro yang mendukung pelarutan di sekitar partikel. Pemilihan bentuk garam pada tahap awal pengembangan karena itu dapat menentukan apakah suatu molekul dapat menjadi obat oral.

Makanan dan garam empedu di dalam usus juga membantu melarutkan obat lipofil. Media buatan yang meniru keadaan puasa atau setelah makan dipakai dalam penelitian untuk memperkirakan pengaruh tersebut. Media semacam ini bukan untuk uji mutu rutin, melainkan untuk memahami perilaku obat.

Contoh perhitungan memperjelas. Bila media 900 mL berisi 0,45 mg/mL dan dosis tablet 500 mg, jumlah terlarut adalah 405 mg atau 81 persen. Angka seperti ini dibandingkan dengan batas pada waktu tertentu yang tertulis dalam spesifikasi.

## Metode uji disolusi

```visual
{"id": "alat", "jenis": "skema", "judul": "Alat disolusi utama", "panel": [{"judul": "Dayung", "svg": "<svg viewBox=\"0 0 360 150\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Labu berisi media 900 mL.\"><rect x=\"120\" y=\"20\" width=\"120\" height=\"100\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Poros.\"><rect x=\"176\" y=\"0\" width=\"8\" height=\"90\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Dayung memutar media.\"><rect x=\"150\" y=\"82\" width=\"60\" height=\"10\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"91.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">dayung</text></g><text x=\"180\" y=\"138.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">dayung: 50 rpm lazim</text></svg>", "tab": "Dayung", "nada": "good", "butir": ["Tablet di dasar"]}, {"judul": "Keranjang", "svg": "<svg viewBox=\"0 0 360 150\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Labu berisi media 900 mL.\"><rect x=\"120\" y=\"20\" width=\"120\" height=\"100\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Poros.\"><rect x=\"176\" y=\"0\" width=\"8\" height=\"60\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Tablet di dalam keranjang.\"><rect x=\"155\" y=\"58\" width=\"50\" height=\"40\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"82.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">keranjang</text></g><text x=\"180\" y=\"138.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">keranjang: 100 rpm lazim</text></svg>", "tab": "Keranjang", "nada": "info", "butir": ["Kapsul, melayang"]}]}
```

Dua alat yang paling sering adalah **keranjang** dan **dayung**. Keranjang menahan sediaan yang cenderung mengapung, seperti sebagian kapsul. Dayung memutar media di atas tablet yang berada di dasar. Alat lain dipakai untuk sediaan khusus, seperti lepas lambat atau transdermal.

```visual
{"id": "kondisi", "jenis": "banding", "judul": "Kondisi uji", "baris": ["Contoh"], "panel": [{"judul": "Volume", "nilai": ["900 mL atau kurang"], "nada": "info"}, {"judul": "Suhu", "nilai": ["37 derajat"], "nada": "info"}, {"judul": "pH", "nilai": ["1,2; 4,5; 6,8"], "nada": "good"}, {"judul": "Putaran", "nilai": ["50 atau 100 rpm"], "nada": "good"}]}
```

Media harus mencerminkan lingkungan saluran cerna. Untuk perbandingan, dipakai dapar pH 1,2; 4,5; dan 6,8 tanpa surfaktan kecuali ada alasan yang didukung. Suhu dijaga 37 derajat, dan media dibebaskan dari gas karena gelembung mengganggu.

```visual
{"id": "jalan", "jenis": "tahap", "judul": "Menjalankan uji", "tahap": [{"label": "1", "judul": "Siapkan", "nada": "info", "butir": ["media, suhu"]}, {"label": "2", "judul": "Masukkan", "nada": "info", "butir": ["enam unit"]}, {"label": "3", "judul": "Ambil", "nada": "warn", "butir": ["tiap titik"]}, {"label": "4", "judul": "Ukur", "nada": "good", "butir": ["kadar"]}]}
```

Sampel diambil pada waktu yang ditentukan, disaring, lalu kadarnya diukur. Hasil dinyatakan sebagai persen obat terlarut terhadap dosis.

```visual
{"id": "q", "jenis": "kalkulator", "judul": "Persen terlarut", "input": [{"k": "c", "l": "Kadar terukur", "v": 0.45, "u": "mg/mL"}, {"k": "v", "l": "Volume", "v": 900, "u": "mL"}, {"k": "d", "l": "Dosis", "v": 500, "u": "mg"}], "langkah": [], "hasil": {"l": "Terlarut", "f": "c*v/d*100", "u": "%", "catatan": "Tanpa koreksi sampel."}, "contoh": [{"nama": "c 0,5", "nilai": {"c": 0.5}}]}
```

```visual
{"id": "tanda", "jenis": "banding", "judul": "Tanda uji bermasalah", "baris": ["Sebab"], "panel": [{"judul": "Gundukan di dasar", "nilai": ["coning"], "nada": "warn"}, {"judul": "Gelembung", "nilai": ["media kurang bebas gas"], "nada": "warn"}, {"judul": "Hasil sangat acak", "nilai": ["unit atau alat"], "nada": "bad"}]}
```

Uji disolusi memiliki dua tujuan yang perlu dibedakan. Sebagai uji mutu rutin, ia harus peka terhadap perubahan proses dan bets, sehingga masalah produksi terdeteksi. Sebagai alat perbandingan produk, ia harus memakai kondisi yang seragam bagi kedua produk dan cukup banyak titik untuk menggambarkan bentuk kurva.

Daya pembeda uji harus dibuktikan. Uji yang selalu memberi hasil 100% dalam lima menit, misalnya karena pengadukan terlalu kuat atau surfaktan terlalu banyak, tidak akan membedakan formula baik dan buruk. Sebaliknya, uji yang terlalu lemah dapat menolak produk yang sebenarnya baik. Metode juga divalidasi agar pengambilan sampel dan pengukurannya dapat dipercaya.

Pengambilan sampel mengurangi volume media. Bila volume tidak diganti, perhitungan persen terlarut harus dikoreksi terhadap obat yang sudah ikut terambil. Filter yang dipakai juga perlu diperiksa agar tidak menahan zat aktif.

Sebelum uji dijalankan, alat diperiksa: poros tegak dan berada di tengah, jarak dayung atau keranjang dari dasar labu sesuai, kecepatan putar tepat, suhu stabil, dan tidak ada getaran dari lingkungan. Penyimpangan kecil pada susunan alat dapat mengubah hasil secara nyata, sehingga kalibrasi dan verifikasi kinerja dilakukan berkala.

Titik waktu dipilih agar menggambarkan naiknya kurva sampai mendatar. Terlalu sedikit titik di bagian awal membuat perbedaan kecepatan tidak terlihat. Untuk sediaan lepas lambat, pengamatan diperpanjang berjam-jam dan batas diberikan pada beberapa titik, misalnya awal untuk mencegah lepas berlebihan sekaligus, tengah, dan akhir untuk memastikan hampir seluruhnya keluar.

Pada sediaan dengan salut enterik, uji dilakukan dalam dua tahap: di media asam, obat tidak boleh banyak keluar; setelah dipindahkan ke media dapar, ia harus larut sesuai ketentuan. Cara ini meniru perpindahan dari lambung ke usus.

Jumlah unit yang diuji juga mencerminkan variasi alami. Enam unit cukup untuk pemeriksaan tahap awal pada uji mutu, dengan tahap berikutnya bila hasil belum memenuhi. Untuk perbandingan profil antarproduk, dua belas unit memberi rata-rata yang lebih dapat dipercaya dan memperlihatkan seberapa seragam unit tersebut.

Hasil yang menyebar lebar sering berarti ada masalah: tablet tidak seragam, gundukan terbentuk di bawah dayung, tablet menempel di dinding, atau gelembung menutupi permukaan. Sebelum menyalahkan produk, penyimpangan alat dan teknik diperiksa lebih dulu.

## Perbandingan profil

```visual
{"id": "cepat", "jenis": "banding", "judul": "Kategori kecepatan", "baris": ["Syarat"], "panel": [{"judul": "Sangat cepat", "nilai": ["85% dalam 15 menit"], "nada": "good"}, {"judul": "Cepat", "nilai": ["85% dalam 30 menit"], "nada": "info"}, {"judul": "Lebih lambat", "nilai": ["perlu dievaluasi"], "nada": "warn"}]}
```

Ketika dua produk dibandingkan, yang dilihat bukan satu angka, melainkan seluruh profil. **Faktor kemiripan f2** merangkum selisih rata-rata pada tiap titik waktu dalam satu angka. Nilai 100 berarti identik; nilai 50 kira-kira setara selisih rata-rata 10%.

```visual
{"id": "f2", "jenis": "kalkulator", "judul": "Faktor f2 (selisih rata-rata sama)", "input": [{"k": "d", "l": "Selisih tiap titik", "v": 10, "u": "%"}], "langkah": [], "hasil": {"l": "f2", "f": "50*log(100*pow(1+d*d,-0.5))/log(10)", "u": "", "catatan": "Bila selisih seragam."}, "contoh": [{"nama": "selisih 5", "nilai": {"d": 5}}]}
```

```visual
{"id": "syarat", "jenis": "banding", "judul": "Syarat menghitung f2", "baris": ["Ketentuan"], "panel": [{"judul": "Unit", "nilai": ["12 per produk"], "nada": "info"}, {"judul": "Titik", "nilai": ["waktu sama"], "nada": "info"}, {"judul": "Di atas 85%", "nilai": ["paling banyak satu titik"], "nada": "warn"}, {"judul": "Variasi", "nilai": ["terlalu besar tak sah"], "nada": "bad"}]}
```

```visual
{"id": "f2pohon", "jenis": "pohon", "judul": "Algoritma: menilai kemiripan profil", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Keduanya 85% dalam 15 menit?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Anggap mirip", "alasan": "f2 tidak perlu.", "nada": "good"}, "c": {"tanya": "f2 50 atau lebih?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Profil mirip", "alasan": "Sesuai syarat lain.", "nada": "good"}, "e": {"hasil": "Tidak mirip", "alasan": "Tinjau formula atau uji in vivo.", "nada": "bad"}}}
```

Uji memakai dua belas unit per produk. Perbedaan yang sangat besar antarunit membuat f2 tidak sah, dan titik waktu setelah keduanya melewati 85% tidak boleh dipakai berlebihan.

Kemiripan profil bukan jaminan kemiripan klinis untuk semua obat. Ia bermakna bila disolusi memang tahap yang menentukan, dan bila kondisi uji dipilih dengan alasan yang baik. Bila zat aktif sangat larut dan permeabel dan sediaannya sangat cepat larut, perbandingan in vitro dapat menjadi dasar pembebasan uji pada manusia, dengan syarat lain seperti eksipien yang tidak memengaruhi absorpsi. Rinciannya dibahas pada bab bioekivalensi.

Perhatikan bahwa f2 hanya meringkas selisih rata-rata, sehingga dua profil dengan selisih berlawanan arah pada waktu berbeda bisa mendapat nilai yang tampak baik. Lihat juga grafiknya. Selisih seragam sekitar 10 poin memberi nilai sekitar 50, sehingga angka itu menjadi garis batas yang masuk akal. Untuk dua produk yang sama-sama sangat cepat, perbandingan titik demi titik tidak bermakna karena keduanya sudah habis larut sebelum dapat dibedakan.

Dalam praktik, keputusan jarang bergantung pada satu angka. Peneliti melihat grafik, variasi, titik yang dipakai, dan sifat obat, lalu menilai apakah perbedaan yang tersisa mungkin bermakna bagi pasien. Untuk obat bermargin sempit, perbedaan kecil pun dapat menjadi perhatian.

## Korelasi in vitro-in vivo

**IVIVC** adalah hubungan matematis antara sifat in vitro, biasanya disolusi, dengan respons in vivo, biasanya fraksi obat yang terserap atau kadar plasma. Bila terbukti, uji di laboratorium dapat menggantikan sebagian uji pada manusia untuk perubahan tertentu.

```visual
{"id": "ivivc", "jenis": "banding", "judul": "Tingkat korelasi", "baris": ["Isi"], "panel": [{"judul": "A", "nilai": ["titik demi titik"], "nada": "good"}, {"judul": "B", "nilai": ["rerata waktu"], "nada": "info"}, {"judul": "C", "nilai": ["satu titik ke satu parameter"], "nada": "warn"}]}
```

```visual
{"id": "bangun", "jenis": "alur", "judul": "Membangun IVIVC", "langkah": [{"t": "Beberapa formula", "d": "laju berbeda", "nada": "info"}, {"t": "Uji in vitro", "d": "profil", "nada": "info"}, {"t": "Uji in vivo", "d": "kadar darah", "nada": "warn"}, {"t": "Dekonvolusi", "d": "fraksi serap", "nada": "warn"}, {"t": "Cek prediksi", "d": "validasi", "nada": "good"}]}
```

```visual
{"id": "kapan", "jenis": "pohon", "judul": "Algoritma: kapan IVIVC berguna", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Disolusi membatasi absorpsi?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "IVIVC berpeluang", "alasan": "Kelas II atau lepas lambat.", "nada": "good"}, "c": {"hasil": "Korelasi sulit", "alasan": "Permeabilitas atau lambung membatasi.", "nada": "warn"}}}
```

Tingkat A adalah yang paling berharga karena setiap titik pada kurva disolusi berpasangan dengan titik serapan di tubuh, sehingga kurva kadar plasma dapat diperkirakan seluruhnya. Tingkat B membandingkan rata-rata waktu larut dengan rata-rata waktu tinggal di tubuh, sehingga bentuk kurva tidak terlihat. Tingkat C menghubungkan satu titik disolusi, misalnya persen larut pada 30 menit, dengan satu parameter seperti kadar puncak.

Membangunnya memerlukan sediaan dengan beberapa laju pelepasan yang berbeda cukup nyata, sehingga hubungan dapat terlihat. Data plasma diolah dengan dekonvolusi untuk memperkirakan berapa banyak yang sudah terserap pada tiap waktu. Setelah hubungan diperoleh, kemampuan prediksinya diuji pada data yang tidak dipakai untuk membangunnya.

Korelasi sering gagal bila penyerapan dibatasi permeabilitas, bila obat dimetabolisme besar sebelum sistemik, atau bila lingkungan saluran cerna sangat berpengaruh pada pelepasan. Kegagalan itu bukan berarti uji disolusi tidak berguna untuk mutu, hanya tidak dapat menggantikan data manusia.

Keuntungan korelasi yang tervalidasi sangat praktis. Perubahan kecil pada tempat produksi, alat, atau komposisi dapat dinilai dengan uji laboratorium, dan batas spesifikasi disolusi dapat ditetapkan berdasarkan dampaknya pada tubuh, bukan sekadar kemampuan proses. Tanpa korelasi, batas ditetapkan dari data bets yang terbukti baik secara klinis atau bioekivalen.

```visual
{"id": "dua", "jenis": "banding", "judul": "Dua tujuan uji disolusi", "baris": ["Menuntut"], "panel": [{"judul": "Mutu rutin", "nilai": ["peka perubahan bets"], "nada": "good"}, {"judul": "Banding produk", "nilai": ["kondisi seragam, banyak titik"], "nada": "info"}]}
```

Sistem lepas lambat paling cocok untuk IVIVC karena pelepasan dari sediaan sengaja dibuat menjadi tahap penentu. Bila pelepasan lambat, penyerapan mengikuti laju keluarnya obat, sehingga data laboratorium memantulkan apa yang terjadi di tubuh dengan cukup baik.

Sebaliknya, pada sediaan lepas segera dari obat yang sangat larut, disolusi berlangsung sangat cepat dibanding pengosongan lambung, sehingga korelasi hampir mustahil dibangun: semua formula terlihat sama di dalam tubuh.

## Faktor formulasi

```visual
{"id": "form", "jenis": "banding", "judul": "Eksipien dan disolusi", "baris": ["Peran"], "panel": [{"judul": "Disintegran", "nilai": ["pecahkan tablet"], "nada": "good"}, {"judul": "Surfaktan", "nilai": ["bantu basahi"], "nada": "good"}, {"judul": "Pengikat kuat", "nilai": ["bisa memperlambat"], "nada": "warn"}, {"judul": "Salut", "nilai": ["atur tempat lepas"], "nada": "info"}]}
```

Formula dan proses menentukan profil: ukuran partikel, bentuk kristal, jumlah disintegran dan pengikat, lubrikan, tekanan kempa, salut, dan penyimpanan. Perubahan kecil pada salah satunya bisa mengubah pelarutan walaupun kadar zat tetap benar.

```visual
{"id": "pasangan", "jenis": "pasangan", "judul": "Pasangkan", "pasangan": [{"a": "Dayung", "b": "tablet lazim"}, {"a": "Keranjang", "b": "kapsul mengapung"}, {"a": "f2 50", "b": "batas mirip"}, {"a": "IVIVC A", "b": "titik demi titik"}, {"a": "Sink", "b": "jauh dari jenuh"}]}
```

> [!klinis] Kembali ke kasus
> Tablet kedua larut terlalu lambat. Kadarnya benar, tetapi obat tidak tersedia cukup cepat untuk diserap. Periksa ukuran partikel, lubrikan, tekanan kempa, dan stabilitas bentuk kristal.

> [!warning] Lolos kadar belum cukup
> Uji kadar hanya menjawab berapa banyak, bukan seberapa cepat larut.

> [!tip] f2 ≥ 50
> Profil dianggap mirip, asalkan syarat datanya terpenuhi.

Penyimpanan ikut menentukan. Kelembapan dapat membuat tablet mengeras atau lengket, suhu tinggi dapat memicu perubahan bentuk kristal, dan salut dapat mengeras seiring usia sehingga pelarutan melambat. Karena itu uji disolusi termasuk dalam studi stabilitas, dan spesifikasinya berlaku sampai tanggal kedaluwarsa, bukan hanya saat produk baru dibuat.

Perubahan proses, pemasok bahan, atau skala produksi dinilai dengan membandingkan profil sebelum dan sesudah. Inilah hubungan bab ini dengan pengendalian perubahan pada industri farmasi.

Faktor proses sering bekerja bersama. Granul yang terlalu keras ditambah lubrikan yang dicampur terlalu lama akan membentuk lapisan kedap air pada permukaan, sehingga tablet sulit dibasahi. Ketika disolusi turun, penyelidikan memeriksa riwayat bets: lama pencampuran lubrikan, tekanan kempa, kadar air granul, dan perubahan pemasok eksipien.

Eksipien harus dipahami sebagai bagian aktif dari rancangan, bukan pengisi kosong. Disintegran yang tepat mempercepat pecahnya tablet, surfaktan menurunkan tegangan permukaan agar cairan masuk ke pori, dan zat pengisi yang larut air membantu membuka jalan. Sebaliknya, pengikat berlebih dan lapisan hidrofob memperlambat masuknya cairan.

Akhirnya, disolusi menjadi jembatan antara meja formulasi dan pasien. Formulator mengubah bahan dan proses, analis mengukur profilnya, dan data itu dipakai untuk memperkirakan apakah perubahan akan terasa oleh tubuh. Jembatan itu hanya dapat dipercaya bila metode uji peka, kondisinya relevan, alatnya terkendali, dan batasnya punya dasar. Bila salah satu unsur lemah, angka yang tampak rapi di laporan dapat menenangkan secara keliru, sehingga sikap kritis terhadap hasil uji sendiri merupakan bagian yang tidak terpisahkan dari pekerjaan mutu di laboratorium mana pun, baik di industri maupun di lembaga pengujian milik pemerintah.

## Sudut Dokter

Dokter jarang melihat uji disolusi, tetapi merasakan akibatnya: respons yang berbeda setelah ganti merek, terutama pada obat bermargin sempit atau sediaan lepas lambat. Melaporkan kejadian dengan nama produk dan bets membantu penelusuran.

Bila pasien bertanya mengapa tabletnya terlihat utuh di feses, apoteker menjelaskan bahwa pada sebagian sistem lepas lambat cangkang kosong memang keluar setelah obatnya dilepaskan, lalu memastikan produk tersebut memang jenis itu sebelum menenangkan.

Bila beberapa pasien mengeluh hal serupa sesudah pergantian produk, dokter dan apoteker dapat bersama-sama mencatat polanya, memeriksa apakah perubahan terjadi pada produk atau pada cara minum, lalu meneruskannya kepada pemegang izin edar untuk diselidiki.

## Sudut Apoteker

Apoteker industri merancang dan memvalidasi uji disolusi serta membandingkan produk. Di pelayanan, apoteker tahu bahwa mengganti bentuk sediaan atau menggerus tablet mengubah pelepasan, dan menanyakan produk yang biasa dipakai pasien.

Dalam konseling, apoteker menghindari mengganti bentuk sediaan lepas lambat tanpa penilaian dan mengingatkan agar tablet tidak dibelah atau digerus bila petunjuknya melarang.

Informasi bets dan cara simpan yang dicatat pasien membantu bila keluhan muncul, sebab masalah pelarutan dapat berasal dari satu bets yang terpapar kelembapan tinggi.

## Pola kasus high-yield {highyield}

- Kadar benar tapi kurang bekerja: cek disolusi.
- Partikel kecil: larut cepat.
- Keranjang: kapsul mengapung.
- f2 di atas 50: mirip.
- IVIVC tingkat A: titik demi titik.
- Kelas II: peluang korelasi.

## Flashcard {kartu}

- [laju disolusi] Apa persamaan yang menjelaskan laju larut? :: Noyes-Whitney klasik
- [laju disolusi] Apa pengaruh partikel kecil pada laju? :: Larut makin cepat
- [laju disolusi] Apa kondisi kadar jauh dari jenuh? :: Kondisi sink
- [laju disolusi] Apa bentuk padat yang larut lebih mudah? :: Bentuk amorf
- [laju disolusi] Apa lapisan yang dilalui molekul larut? :: Lapisan difusi
- [laju disolusi] Apa akibat lubrikan hidrofob berlebih? :: Larut melambat
- [laju disolusi] Apa tahap sebelum obat diserap? :: Harus larut
- [laju disolusi] Apa menipiskan lapisan difusi saat uji? :: Pengadukan lebih kuat
- [metode uji disolusi] Apa alat memakai pengaduk berbentuk daun? :: Alat dayung
- [metode uji disolusi] Apa alat cocok kapsul yang mengapung? :: Alat keranjang
- [metode uji disolusi] Apa suhu media uji disolusi? :: Tiga puluh tujuh
- [metode uji disolusi] Sebutkan tiga pH dapar pembanding! :: Satu dua, empat lima, enam delapan
- [metode uji disolusi] Apa volume media yang lazim dipakai? :: Sembilan ratus mililiter
- [metode uji disolusi] Apa gangguan akibat gas pada media? :: Gelembung udara
- [metode uji disolusi] Apa gundukan serbuk di dasar labu? :: Fenomena coning
- [metode uji disolusi] Apa dilakukan pada sampel sebelum diukur? :: Disaring dahulu
- [perbandingan profil] Apa angka kemiripan profil disolusi? :: Faktor f2
- [perbandingan profil] Apa batas f2 untuk dianggap mirip? :: Lima puluh lebih
- [perbandingan profil] Apa arti nilai f2 seratus? :: Profil identik
- [perbandingan profil] Apa kategori 85% dalam 15 menit? :: Sangat cepat
- [perbandingan profil] Apa kategori 85% dalam 30 menit? :: Cepat larut
- [perbandingan profil] Berapa unit diuji tiap produk? :: Dua belas unit
- [perbandingan profil] Kapan f2 tidak perlu dihitung? :: Keduanya sangat cepat
- [perbandingan profil] Apa membuat perhitungan f2 tak sah? :: Variasi terlalu besar
- [korelasi in vitro-in vivo] Apa singkatan korelasi laboratorium dan tubuh? :: IVIVC singkatnya
- [korelasi in vitro-in vivo] Apa tingkat korelasi titik demi titik? :: Tingkat A
- [korelasi in vitro-in vivo] Apa tingkat korelasi rerata waktu? :: Tingkat B
- [korelasi in vitro-in vivo] Apa korelasi satu titik ke parameter? :: Tingkat C
- [korelasi in vitro-in vivo] Apa olahan data kadar plasma menjadi serapan? :: Dekonvolusi data
- [korelasi in vitro-in vivo] Apa syarat korelasi mudah dibangun? :: Disolusi membatasi
- [korelasi in vitro-in vivo] Apa sediaan sering cocok untuk IVIVC? :: Lepas lambat
- [korelasi in vitro-in vivo] Apa langkah akhir setelah membangun korelasi? :: Validasi prediksi
- [faktor formulasi] Apa eksipien yang memecah tablet? :: Disintegran tablet
- [faktor formulasi] Apa eksipien membantu membasahi serbuk? :: Surfaktan ringan
- [faktor formulasi] Apa akibat tekanan kempa terlalu besar? :: Hancur lambat
- [faktor formulasi] Apa sifat padatan yang berubah saat simpan? :: Bentuk kristal
- [faktor formulasi] Apa salut yang baru larut di usus? :: Salut enterik
- [faktor formulasi] Apa yang tidak cukup diuji kadar saja? :: Kecepatan larut
- [faktor formulasi] Apa pengikat berlebih terhadap pelarutan? :: Bisa memperlambat
- [faktor formulasi] Apa proses yang membuat partikel kecil? :: Mikronisasi serbuk
