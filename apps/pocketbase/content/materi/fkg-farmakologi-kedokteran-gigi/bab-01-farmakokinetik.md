<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan absorpsi, distribusi, metabolisme, dan ekskresi.
- Menghubungkan sifat obat dengan kecepatan dan lama efek.
- Memahami waktu paruh, keadaan tunak, dan dosis muat.
- Mengenali keadaan pasien yang mengubah nasib obat.
- Menerapkannya pada peresepan di kedokteran gigi.

## Kasus pembuka

Seorang perempuan 74 tahun dengan penyakit ginjal ringan datang dengan abses gigi. Ia juga memakai obat jantung dan obat tidur. Dokter gigi muda ingin memberi antibiotik dan pereda nyeri dengan dosis dewasa biasa, lalu bertanya mengapa pasien itu dulu pernah mengantuk seharian setelah minum obat yang sama dengan cucunya.

Jawabannya tidak ada pada nama obat saja, melainkan pada perjalanan obat di dalam tubuhnya. Pada usia lanjut, hati dan ginjal membuang obat lebih lambat, lemak tubuh bertambah, dan air tubuh berkurang.

Cucunya yang muda dan sehat membuang obat jauh lebih cepat, sehingga dosis yang sama menghasilkan kadar yang berbeda pada keduanya. Perbedaan itu bukan soal keberuntungan, melainkan soal fisiologi yang dapat diperkirakan.

Dengan memahami empat tahap perjalanan obat, dokter gigi bisa menebak sebagian besar masalah sebelum terjadi.

Di akhir bab, kamu diharapkan mampu menjelaskan kepada pasien ini mengapa resepnya berbeda dari resep cucunya, dengan bahasa yang sederhana dan tanpa menakut-nakuti.

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Nasib obat", "akar": {"t": "ADME", "d": "wajib", "anak": [{"t": "Absorpsi", "d": "masuk darah", "anak": [{"t": "rute"}, {"t": "pH"}]}, {"t": "Distribusi", "d": "menyebar", "anak": [{"t": "protein"}]}, {"t": "Metabolisme", "d": "diubah", "anak": [{"t": "hati"}]}, {"t": "Ekskresi", "d": "dibuang", "anak": [{"t": "ginjal"}]}]}}
```

**Farmakokinetik** membahas apa yang dilakukan tubuh terhadap obat: seberapa banyak dan seberapa cepat obat masuk, ke mana menyebar, bagaimana diubah, dan bagaimana dibuang. Sebaliknya, farmakodinamik membahas apa yang dilakukan obat terhadap tubuh.

```visual
{"id": "lokasi", "jenis": "zona", "judul": "Organ ADME", "zona": [{"t": "Usus", "sub": "serap", "nada": "info", "butir": ["oral"]}, {"t": "Hati", "sub": "ubah", "nada": "warn", "butir": ["enzim"]}, {"t": "Ginjal", "sub": "buang", "nada": "good", "butir": ["urin"]}]}
```

Bab ini mengikuti urutan ADME, lalu menutup dengan waktu paruh, dosis, dan kaitan dengan praktik gigi.

Bayangkan tubuh sebagai bak air dengan keran dan saluran buang. Dosis adalah air yang dituang, volume distribusi adalah ukuran bak, dan klirens adalah besarnya saluran buang. Kadar obat adalah tinggi airnya.

Empat tahap itu tidak berlangsung bergiliran. Sejak obat pertama masuk ke darah, ia sudah mulai disebarkan, diubah, dan dibuang bersamaan. Yang berubah hanyalah tahap mana yang paling dominan pada satu saat.

## Dasar farmakokinetik

```visual
{"id": "urutan", "jenis": "skema", "judul": "Perjalanan tablet", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Di lambung atau usus.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">larut</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Tembus dinding.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">diserap</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Sebagian dirusak.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lewat hati</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Ke jaringan.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">beredar</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Ginjal atau empedu.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">dibuang</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Di lambung atau usus.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">larut</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Tembus dinding.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">diserap</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Sebagian dirusak.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lewat hati</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Ke jaringan.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">beredar</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"Ginjal atau empedu.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">dibuang</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lewat hati</text></svg>", "tab": "Ingat", "nada": "warn", "butir": ["Lintas pertama."]}]}
```

Efek obat umumnya sebanding dengan kadarnya di tempat kerja, dan kadar itu biasanya diikuti lewat kadar plasma. Dua hal menentukan kurva kadar terhadap waktu: kecepatan masuk dan kecepatan keluar.

Puncak kadar terjadi ketika laju masuk seimbang dengan laju keluar. Setelahnya kadar turun karena pembuangan lebih dominan.

Agar bisa bekerja, sebagian besar obat harus melewati membran sel yang berlapis lemak. Cara tersering adalah **difusi pasif** mengikuti perbedaan kadar. Ada pula pengangkut aktif yang memakai energi dan dapat jenuh.

Pengangkut aktif dapat memindahkan zat melawan perbedaan kadar, dan sebagian berperan memompa obat keluar dari sel, misalnya di dinding usus dan sawar otak. Hal ini turut menentukan seberapa banyak obat yang benar-benar masuk.

Obat yang sangat larut air atau bermuatan sulit menembus membran dan sering perlu diberikan lewat suntikan.

Karena kita jarang bisa mengambil sampel jaringan, kadar plasma dijadikan jendela untuk memperkirakan apa yang terjadi di tempat kerja obat. Hubungannya tidak selalu sempurna, tetapi cukup untuk mengatur dosis.

Ukuran molekul, muatan, dan kelarutan dalam lemak bersama-sama menentukan seberapa mudah suatu obat menembus penghalang di tubuh.

Perlu diingat bahwa kadar yang sama tidak selalu memberi efek yang sama pada setiap orang, karena kepekaan jaringan juga berbeda. Itulah wilayah farmakodinamik yang dibahas pada bab berikutnya.

## Absorpsi

```visual
{"id": "rute", "jenis": "banding", "judul": "Rute pemberian", "baris": ["Ciri"], "panel": [{"judul": "Oral", "nilai": ["mudah, ada lintas pertama"], "nada": "info"}, {"judul": "Sublingual", "nilai": ["cepat, sebagian lewati hati"], "nada": "good"}, {"judul": "Intravena", "nilai": ["langsung 100 persen"], "nada": "bad"}, {"judul": "Intramuskular", "nilai": ["relatif cepat"], "nada": "warn"}]}
```

**Absorpsi** adalah perpindahan obat dari tempat pemberian ke darah. Rute menentukan kecepatan dan banyaknya obat yang masuk. Pemberian intravena tidak melewati absorpsi sama sekali.

```visual
{"id": "faktorabs", "jenis": "pasangan", "judul": "Yang memengaruhi serapan", "pasangan": [{"a": "Kelarutan lemak", "b": "tembus membran"}, {"a": "Luas permukaan", "b": "usus besar luas"}, {"a": "Aliran darah", "b": "angkut cepat"}, {"a": "Pengosongan", "b": "lambung lambat"}, {"a": "Makanan", "b": "ubah kecepatan"}, {"a": "Sediaan", "b": "cepat larut"}]}
```

Sebagian besar obat oral diserap di usus halus karena permukaannya sangat luas, walaupun obat asam lemah secara teori lebih mudah tembus dinding lambung.

```visual
{"id": "ion", "jenis": "banding", "judul": "pH dan bentuk obat", "baris": ["Di lambung asam", "Di usus lebih basa"], "panel": [{"judul": "Asam lemah", "nilai": ["tak terion, mudah diserap", "lebih terion"], "nada": "info"}, {"judul": "Basa lemah", "nilai": ["terion, sulit diserap", "tak terion, diserap"], "nada": "warn"}]}
```

Obat bersifat asam lemah atau basa lemah berada dalam bentuk terionisasi dan tidak terionisasi. Bentuk tidak terionisasi lebih larut lemak sehingga mudah menembus membran. Perbandingannya bergantung pada pH lingkungan.

Prinsip ini menjelaskan mengapa anestesi lokal, yang basa lemah, kurang bekerja pada jaringan yang meradang dan asam: lebih banyak molekul terionisasi sehingga sulit menembus selubung saraf.

```visual
{"id": "lintas", "jenis": "alur", "judul": "Lintas pertama", "langkah": [{"t": "Usus", "d": "diserap", "nada": "info"}, {"t": "Vena porta", "d": "ke hati", "nada": "warn"}, {"t": "Hati", "d": "sebagian diubah", "nada": "bad"}, {"t": "Sistemik", "d": "sisa beredar", "nada": "good"}]}
```

Obat yang diserap dari usus melewati hati dulu lewat vena porta. Bila hati merusak sebagian besar sebelum sampai ke peredaran umum, itu disebut **efek lintas pertama**. Akibatnya dosis oral bisa harus lebih besar daripada dosis suntikan.

```visual
{"id": "bio", "jenis": "banding", "judul": "Bioavailabilitas", "baris": ["Arti"], "panel": [{"judul": "100 persen", "nilai": ["intravena"], "nada": "good"}, {"judul": "Sedang", "nilai": ["oral dengan lintas pertama"], "nada": "warn"}, {"judul": "Sangat rendah", "nilai": ["banyak dirusak di hati"], "nada": "bad"}]}
```

**Bioavailabilitas** adalah bagian dosis yang sampai ke peredaran sistemik dalam bentuk aktif. Pemberian sublingual sebagian melewati lintas pertama karena darah dari mulut tidak langsung menuju hati.

Sediaan juga berpengaruh. Tablet harus hancur dan larut lebih dulu, sedangkan larutan siap diserap. Sediaan lepas lambat sengaja memperlambat pelepasan agar kadar lebih rata dan dosis lebih jarang.

Makanan dapat memperlambat pengosongan lambung sehingga puncak tertunda, dan untuk obat tertentu mengurangi jumlah yang diserap. Sebagian obat justru disarankan diminum setelah makan untuk mengurangi iritasi lambung.

Suntikan intramuskular umumnya cepat, tetapi obat yang sukar larut air dapat mengendap dan diserap lambat sehingga menjadi depot.

Pilihan rute dalam praktik bergantung pada seberapa cepat efek dibutuhkan, kemampuan pasien menelan, dan keamanan. Rute oral paling sering dipilih karena nyaman dan lebih mudah dihentikan bila timbul masalah, sedangkan rute suntikan dipakai bila dibutuhkan kecepatan atau obat tidak diserap lewat usus.

Obat yang sudah disuntikkan ke pembuluh tidak dapat ditarik kembali, sehingga pemberian intravena menuntut kehati-hatian paling besar.

Penyakit saluran cerna, muntah, dan operasi usus dapat mengurangi serapan. Pada keadaan darurat dengan sirkulasi buruk, suntikan di otot atau bawah kulit pun diserap tidak menentu.

## Distribusi

```visual
{"id": "ikat", "jenis": "pasangan", "judul": "Ikatan protein", "pasangan": [{"a": "Terikat", "b": "simpanan, tidak aktif"}, {"a": "Bebas", "b": "aktif"}, {"a": "Albumin", "b": "obat asam"}, {"a": "Glikoprotein asam", "b": "obat basa"}, {"a": "Geser", "b": "interaksi"}, {"a": "Albumin rendah", "b": "bebas naik"}]}
```

**Distribusi** adalah penyebaran obat ke seluruh tubuh. Di plasma, obat sebagian terikat protein dan sebagian bebas. Hanya bentuk **bebas** yang dapat menembus jaringan, bekerja, dimetabolisme, dan disaring ginjal.

Ikatan protein yang kuat menjadi semacam simpanan. Bila albumin rendah atau obat lain menggeser ikatan, bagian bebas dapat naik.

**Volume distribusi** adalah angka hitungan yang menggambarkan seberapa luas obat menyebar. Volume yang besar berarti obat banyak berada di jaringan, misalnya lemak, dibandingkan plasma.

```visual
{"id": "sawar", "jenis": "banding", "judul": "Sawar", "baris": ["Ciri"], "panel": [{"judul": "Sawar darah otak", "nilai": ["hanya larut lemak mudah"], "nada": "warn"}, {"judul": "Plasenta", "nilai": ["banyak obat tembus"], "nada": "bad"}, {"judul": "Air susu", "nilai": ["obat larut lemak masuk"], "nada": "warn"}]}
```

Sawar darah otak membuat hanya obat larut lemak atau yang punya pengangkut yang mudah masuk ke otak. Plasenta dilewati banyak obat, sehingga peresepan pada kehamilan perlu hati-hati. Obat juga dapat masuk ke air susu dan saliva.

Obat yang sangat larut lemak dapat menumpuk di jaringan lemak dan dilepaskan perlahan, sehingga efeknya terasa lama.

Jaringan dengan aliran darah besar seperti otak, jantung, hati, dan ginjal menerima obat lebih dulu. Setelah itu sebagian obat berpindah ke otot dan lemak. Redistribusi ini dapat mengakhiri efek obat penenang yang disuntikkan, walaupun obatnya belum dibuang.

Anak dan bayi memiliki komposisi air dan lemak yang berbeda serta sawar yang belum matang, sehingga sebaran obatnya tidak sama dengan dewasa.

Obat yang terikat kuat dengan protein biasanya lebih lambat dibuang karena hanya bagian bebas yang disaring. Bagian bebas yang berkurang akan segera digantikan dari simpanan terikat.

Pergeseran ikatan lebih berarti untuk obat dengan ikatan sangat tinggi dan batas aman yang sempit, misalnya sebagian pengencer darah.

## Metabolisme

```visual
{"id": "fase", "jenis": "banding", "judul": "Fase metabolisme", "baris": ["Reaksi"], "panel": [{"judul": "Fase I", "nilai": ["oksidasi, reduksi, hidrolisis"], "nada": "info"}, {"judul": "Fase II", "nilai": ["konjugasi, larut air"], "nada": "good"}]}
```

**Metabolisme** mengubah obat menjadi bentuk yang biasanya lebih larut air agar mudah dibuang. Hati adalah organ utama. **Fase I** mengoksidasi, mereduksi, atau menghidrolisis; **fase II** menempelkan gugus seperti glukuronat.

Hasil metabolisme tidak selalu tidak aktif. Ada **prodrug** yang baru aktif setelah diubah, dan ada metabolit yang beracun.

```visual
{"id": "enzim", "jenis": "pasangan", "judul": "Enzim dan interaksi", "pasangan": [{"a": "CYP", "b": "oksidasi utama"}, {"a": "Induktor", "b": "rifampisin"}, {"a": "Inhibitor", "b": "ketokonazol"}, {"a": "Induksi", "b": "obat cepat habis"}, {"a": "Inhibisi", "b": "obat menumpuk"}, {"a": "Prodrug", "b": "aktif setelah diubah"}]}
```

Enzim **sitokrom P450** bertanggung jawab atas banyak reaksi fase I. Obat tertentu menginduksi enzim sehingga obat lain cepat habis, sedangkan obat lain menghambat enzim sehingga obat menumpuk. Inilah sumber banyak interaksi.

Kemampuan metabolisme dipengaruhi usia, penyakit hati, dan bawaan genetik. Sebagian orang memiliki enzim yang bekerja sangat cepat atau sangat lambat sehingga respons terhadap obat yang sama bisa sangat berbeda.

Pada bayi baru lahir, sebagian reaksi fase II belum matang, sedangkan pada lansia aliran darah hati dan massa hati berkurang.

Metabolit yang lebih polar tidak mudah diserap kembali di tubulus sehingga terbuang lewat urin. Inilah tujuan utama metabolisme dari sudut pandang tubuh.

Bila jalur pembuangan utama jenuh, sebagian obat dialihkan ke jalur lain yang dapat menghasilkan zat beracun, contohnya parasetamol dalam dosis sangat besar.

## Ekskresi

```visual
{"id": "ginjal", "jenis": "skema", "judul": "Ekskresi ginjal", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 226\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Obat bebas.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">filtrasi</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Aktif.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">sekresi</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Obat larut lemak kembali.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">reabsorpsi</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Dibuang.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">urin</text></g><text x=\"180\" y=\"214.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 226\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Obat bebas.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">filtrasi</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"Aktif.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">sekresi</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"Obat larut lemak kembali.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">reabsorpsi</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"Dibuang.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">urin</text></g><text x=\"180\" y=\"214.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">reabsorpsi</text></svg>", "tab": "Ingat", "nada": "warn", "butir": ["pH urin berpengaruh."]}]}
```

**Ginjal** adalah jalur utama ekskresi. Obat bebas disaring di glomerulus, sebagian disekresikan aktif di tubulus, dan obat larut lemak dapat diserap kembali. Karena itu bentuk larut air lebih mudah dibuang.

Perubahan pH urin dapat mengubah bagian terionisasi sehingga mempercepat atau memperlambat ekskresi obat tertentu.

```visual
{"id": "empedu", "jenis": "alur", "judul": "Siklus enterohepatik", "langkah": [{"t": "Hati", "d": "ke empedu", "nada": "info"}, {"t": "Usus", "d": "dilepas lagi", "nada": "warn"}, {"t": "Diserap", "d": "kembali", "nada": "bad"}, {"t": "Efek", "d": "lebih lama", "nada": "bad"}]}
```

Obat juga dapat keluar lewat empedu ke usus lalu tinja. Sebagian diserap kembali, yang disebut **siklus enterohepatik**, sehingga efeknya memanjang. Gas anestesi dan zat volatil keluar lewat paru.

Penisilin G memiliki waktu paruh sekitar setengah jam karena disekresikan cepat oleh tubulus. Probenesid dapat menghambat sekresi itu sehingga kadarnya bertahan lebih lama. Contoh ini menunjukkan bahwa obat dapat saling memengaruhi di ginjal.

Pada gangguan ginjal, obat yang terutama dibuang lewat ginjal menumpuk, sehingga dosis atau jarak pemberian perlu disesuaikan.

Obat juga keluar dalam jumlah kecil lewat keringat, air mata, dan saliva, serta lewat air susu yang penting diperhatikan pada ibu menyusui.

Pada anak, fungsi ginjal berkembang bertahap, dan pada lansia menurun meskipun kreatinin tampak normal. Memperkirakan fungsi ginjal membantu memilih jarak pemberian yang aman.

## Waktu paruh dan dosis

```visual
{"id": "orde", "jenis": "banding", "judul": "Orde kinetika", "baris": ["Ciri"], "panel": [{"judul": "Orde satu", "nilai": ["fraksi tetap, waktu paruh tetap"], "nada": "good"}, {"judul": "Orde nol", "nilai": ["jumlah tetap per waktu"], "nada": "bad"}, {"judul": "Jenuh", "nilai": ["campuran, dosis tinggi"], "nada": "warn"}]}
```

Pada **kinetika orde satu**, fraksi obat yang hilang per satuan waktu tetap. Kebanyakan obat mengikuti pola ini. Pada **orde nol**, jumlah yang hilang tetap, biasanya karena enzim atau pengangkut sudah jenuh. Alkohol adalah contoh klasik, dibuang sekitar delapan gram per jam.

```visual
{"id": "paruh", "jenis": "skema", "judul": "Sisa obat tiap waktu paruh", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Awal.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">100</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"1 paruh.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">50</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"2 paruh.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">25</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"3 paruh.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">12,5</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"4 paruh.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">6,25</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap kotak</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap kotak"]}, {"judul": "Ingat", "svg": "<svg viewBox=\"0 0 360 274\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Awal.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">100</text></g><path d=\"M180 43 L180 54\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,54 177.0,47.7 183.0,47.7\" fill=\"var(--muted)\"/><g data-tip=\"1 paruh.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">50</text></g><path d=\"M180 91 L180 102\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,102 177.0,95.7 183.0,95.7\" fill=\"var(--muted)\"/><g data-tip=\"2 paruh.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">25</text></g><path d=\"M180 139 L180 150\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,150 177.0,143.7 183.0,143.7\" fill=\"var(--muted)\"/><g data-tip=\"3 paruh.\"><rect x=\"24\" y=\"152\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"172.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">12,5</text></g><path d=\"M180 187 L180 198\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"180,198 177.0,191.7 183.0,191.7\" fill=\"var(--muted)\"/><g data-tip=\"4 paruh.\"><rect x=\"24\" y=\"200\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"220.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">6,25</text></g><text x=\"180\" y=\"262.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">6,25</text></svg>", "tab": "Ingat", "nada": "warn", "butir": ["Empat paruh: hampir habis."]}]}
```

**Waktu paruh** adalah waktu yang dibutuhkan kadar turun menjadi separuh. Pada orde satu, proses dianggap hampir selesai setelah sekitar empat waktu paruh. Waktu paruh bergantung pada volume distribusi dan klirens: sebanding dengan volume, berbanding terbalik dengan klirens.

```visual
{"id": "tunak", "jenis": "banding", "judul": "Keadaan tunak", "baris": ["Arti"], "panel": [{"judul": "Sekitar 4-5 waktu paruh", "nilai": ["kadar menetap"], "nada": "good"}, {"judul": "Dosis muat", "nilai": ["cepat capai kadar"], "nada": "warn"}, {"judul": "Dosis rumatan", "nilai": ["pertahankan"], "nada": "info"}]}
```

Bila obat diberikan berulang sebelum habis, kadar menumpuk sampai mencapai **keadaan tunak**, kira-kira setelah empat sampai lima waktu paruh. Bila efek diperlukan segera untuk obat berwaktu paruh panjang, diberikan **dosis muat**, lalu dosis rumatan.

Aspirin memberi contoh menarik. Pada kadar terapeutik waktu paruh salisilat sekitar tiga jam, tetapi pada kelebihan dosis sebagian jalur pembuangan jenuh sehingga waktu paruhnya dapat mencapai sekitar dua puluh jam. Karena itu keracunan dapat memburuk dengan cepat.

Jarak dosis yang lebih pendek dibanding waktu paruh membuat kadar naik turun lebih kecil. Jarak yang terlalu panjang membuat kadar jatuh di bawah batas efektif sebelum dosis berikutnya.

Mencapai keadaan tunak membutuhkan waktu, sehingga menambah dosis sebelum waktunya hanya menaikkan risiko efek samping.

Klirens adalah volume darah yang dibersihkan dari obat per satuan waktu oleh metabolisme dan ekskresi. Bila klirens turun, waktu paruh memanjang dan kadar tunak naik, sehingga dosis perlu dikurangi.

Waktu untuk mencapai keadaan tunak ditentukan waktu paruh, bukan besarnya dosis. Dosis yang lebih besar hanya menaikkan tinggi kadar tunaknya.

Sebaliknya, dosis muat tidak mengubah waktu paruh. Ia hanya membuat kadar sasaran tercapai lebih cepat, lalu dosis rumatan menjaga kadar itu dengan mengganti obat yang hilang.

## Kaitan kedokteran gigi

```visual
{"id": "pasien", "jenis": "pasangan", "judul": "Pasien khusus", "pasangan": [{"a": "Lansia", "b": "eliminasi lambat"}, {"a": "Anak", "b": "dosis per berat"}, {"a": "Gagal ginjal", "b": "obat menumpuk"}, {"a": "Sakit hati", "b": "metabolisme turun"}, {"a": "Hamil", "b": "risiko janin"}, {"a": "Menyusui", "b": "masuk ASI"}]}
```

Peresepan pada praktik gigi meliputi antibiotik, pereda nyeri, anestesi lokal, dan obat penenang. Setiap obat punya jalur buang sendiri, sehingga kondisi ginjal dan hati pasien perlu diketahui.

Obat antijamur golongan azol dan antibiotik makrolida tertentu menghambat enzim hati sehingga meningkatkan kadar obat lain, termasuk beberapa obat penenang dan pengencer darah.

Infeksi yang menurunkan pH jaringan membuat anestesi sulit bekerja; pilihannya antara lain blok di daerah yang jauh dari radang atau menunda tindakan setelah infeksi terkendali, sesuai penilaian klinis.

Vasokonstriktor dalam anestesi lokal memperlambat penyerapan sehingga efek bertahan lebih lama dan kadar puncak di darah lebih rendah.

Pada anak, dosis anestesi lokal dan obat lain dihitung berdasarkan berat badan dan tidak boleh melebihi batas maksimum.

Antibiotik untuk infeksi gigi bekerja baik bila kadarnya terjaga sesuai pola yang diperlukan, sehingga pasien perlu memahami mengapa jadwal tidak boleh dilewati atau digandakan sembarangan.

Obat penenang yang diberikan sebelum tindakan pada lansia dapat bertahan lama, sehingga pasien perlu pendamping dan tidak boleh mengemudi.

## Penerapan klinis

```visual
{"id": "algo", "jenis": "pohon", "judul": "Algoritma: menyesuaikan dosis", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Gangguan ginjal atau hati?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"tanya": "Obat dibuang organ yang sakit?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Kurangi atau perpanjang jarak", "alasan": "Cek pedoman.", "nada": "warn"}, "e": {"hasil": "Dosis biasa, pantau", "alasan": "Tetap hati-hati.", "nada": "good"}, "c": {"hasil": "Dosis sesuai usia dan berat", "alasan": "Cek interaksi.", "nada": "good"}}}
```

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus: antibiotik cepat hilang", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Waktu paruh sangat singkat?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Jarak dosis lebih pendek", "alasan": "Jaga kadar.", "nada": "warn"}, "c": {"hasil": "Jarak biasa", "alasan": "Patuhi jadwal.", "nada": "good"}}}
```

Pada kasus pembuka, dosis dewasa biasa tidak otomatis tepat. Periksa fungsi ginjal, pilih obat yang aman, kurangi dosis atau perpanjang jarak bila perlu, hindari tambahan penenang, dan cek interaksi dengan obat jantungnya.

> [!klinis] Jaringan meradang
> Anestesi lokal bisa kurang efektif karena pH jaringan lebih asam.

> [!warning] Interaksi
> Selalu tanyakan semua obat sebelum menambah resep.

> [!tip] Cara ingat
> ADME: serap, sebar, ubah, buang.

Bila pasien memakai banyak obat, buat daftarnya dan periksa satu per satu apakah ada yang saling memengaruhi jalur metabolisme atau ekskresi. Konsultasikan dengan dokter yang merawat bila ragu.

## Sudut Dokter Gigi

Tuliskan usia, berat badan, penyakit hati dan ginjal, serta obat rutin sebelum menulis resep. Untuk lansia, mulailah dari dosis rendah dan naikkan pelan bila perlu.

Jelaskan jadwal minum dengan jelas, karena jarak dosis menentukan apakah kadar obat tetap cukup.

## Pola kasus high-yield {highyield}

- Lintas pertama: dosis oral lebih besar.
- Jaringan asam: anestesi kurang efektif.
- Albumin rendah: obat bebas naik.
- Inhibitor enzim: obat menumpuk.
- Empat waktu paruh: hampir habis.

Latihan: ambil satu antibiotik yang sering kamu resepkan, lalu tuliskan rute, apakah ada lintas pertama, ikatan protein, organ yang membuangnya, waktu paruhnya, dan pasien mana yang perlu penyesuaian. Gunakan sumber dosis terbaru.

Latihan kedua: gambar kurva kadar terhadap waktu untuk dosis tunggal dan dosis berulang, lalu tunjukkan di mana keadaan tunak tercapai.

Ingat bahwa acuan bab ini adalah buku edisi lama, sehingga untuk angka dan interaksi pada pasien nyata, periksa pedoman dan basis data obat terkini.

Satu pertanyaan penutup untuk diuji kepada diri sendiri: bila dua pasien menerima dosis yang sama, sebutkan empat alasan mengapa kadar obat di darah mereka bisa sangat berbeda, satu dari tiap tahap ADME.

Kebiasaan bertanya seperti itu membuat peresepan lebih aman daripada sekadar menghafal dosis dewasa.

Catat pula jawaban pasien tentang efek samping terdahulu, karena riwayat itu sering menjadi petunjuk pertama bahwa tubuhnya menangani obat secara berbeda.

Sebagai latihan mandiri, tulis ulang peta ADME dari ingatan, lalu letakkan setiap contoh obat pada tahap yang paling menggambarkannya. Bandingkan dengan catatan ini, dan ulangi bagian yang terlewat beberapa hari kemudian agar ingatannya bertahan lebih lama.

## Flashcard {kartu}

- [dasar farmakokinetik] Ilmu nasib obat di tubuh disebut apa? :: Disebut farmakokinetik
- [dasar farmakokinetik] Singkatan empat tahap nasib obat apa? :: Disingkat ADME
- [dasar farmakokinetik] Cara tersering obat menembus membran apa? :: Difusi pasif
- [dasar farmakokinetik] Kadar plasma dipakai memperkirakan apa? :: Besar efek
- [absorpsi] Rute pemberian tanpa proses absorpsi apa? :: Rute intravena
- [absorpsi] Bagian dosis yang sampai sistemik disebut? :: Disebut bioavailabilitas
- [absorpsi] Perusakan obat oleh hati sebelum beredar? :: Lintas pertama
- [absorpsi] Bentuk obat yang mudah menembus membran? :: Tak terionisasi
- [absorpsi] Organ utama penyerapan obat oral apa? :: Usus halus
- [distribusi] Bagian obat plasma yang aktif yaitu? :: Obat bebas
- [distribusi] Protein plasma pengikat obat asam apa? :: Protein albumin
- [distribusi] Angka gambaran sebaran obat disebut apa? :: Volume distribusi
- [distribusi] Sawar pelindung otak dari obat bernama? :: Sawar darah-otak
- [distribusi] Jaringan penyimpan obat larut lemak apa? :: Jaringan lemak
- [metabolisme] Organ utama metabolisme obat adalah apa? :: Organ hati
- [metabolisme] Fase metabolisme berupa konjugasi disebut? :: Fase dua
- [metabolisme] Keluarga enzim oksidasi obat utama apa? :: Sitokrom P450
- [metabolisme] Obat yang aktif setelah dimetabolisme disebut? :: Disebut prodrug
- [metabolisme] Contoh obat penghambat enzim hati apa? :: Obat ketokonazol
- [metabolisme] Contoh obat penginduksi enzim kuat apa? :: Obat rifampisin
- [ekskresi] Organ utama ekskresi obat larut air? :: Organ ginjal
- [ekskresi] Obat diserap lagi dari empedu disebut? :: Siklus enterohepatik
- [ekskresi] Jalur keluar gas anestesi utama apa? :: Lewat paru
- [ekskresi] Faktor urin pengubah ekskresi obat lemah? :: pH urin
- [waktu paruh dan dosis] Kadar turun setengah memerlukan waktu? :: Waktu paruh
- [waktu paruh dan dosis] Keadaan tunak tercapai setelah berapa? :: 4-5 paruh
- [waktu paruh dan dosis] Kinetika fraksi tetap per waktu disebut? :: Orde satu
- [waktu paruh dan dosis] Kinetika jumlah tetap per waktu disebut? :: Orde nol
- [waktu paruh dan dosis] Dosis awal besar pencapai kadar disebut? :: Dosis muat
- [waktu paruh dan dosis] Contoh zat berkinetika orde nol? :: Zat alkohol
- [kaitan kedokteran gigi] Jaringan meradang membuat anestesi lokal? :: Kurang efektif
- [kaitan kedokteran gigi] Penyebab anestesi lemah di jaringan radang? :: pH asam
- [kaitan kedokteran gigi] Dosis lansia sebaiknya dimulai dari? :: Dosis rendah
- [kaitan kedokteran gigi] Dosis anak umumnya dihitung berdasarkan? :: Berat badan
- [kaitan kedokteran gigi] Sebelum menambah resep tanyakan apa? :: Semua obat
- [distribusi] Obat hamil perlu hati-hati karena sawar? :: Sawar plasenta
- [absorpsi] Rute bawah lidah disebut apa? :: Rute sublingual
- [ekskresi] Proses penyaringan obat di ginjal disebut? :: Filtrasi glomerulus
- [metabolisme] Fase metabolisme oksidasi dan reduksi disebut? :: Fase satu
- [dasar farmakokinetik] Ilmu efek obat pada tubuh disebut? :: Disebut farmakodinamik
