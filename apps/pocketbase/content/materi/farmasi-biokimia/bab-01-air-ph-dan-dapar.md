<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan sifat air dan jenis ikatan yang menentukan kelarutan.
- Membedakan asam dan basa, kuat dan lemah, serta pasangan konjugatnya.
- Menghitung pH dan memakai pKa serta persamaan Henderson-Hasselbalch.
- Menjelaskan cara kerja dapar dan kapasitasnya.
- Menjelaskan pengaturan pH darah oleh dapar, paru, dan ginjal.

## Kasus pembuka

Sari, 19 tahun, penderita diabetes yang sudah dua hari tidak menyuntik insulin karena persediaannya habis. Ia datang lemas, mual, muntah, sangat haus, dan sering kencing. Napasnya dalam dan cepat dengan bau seperti buah. Gula darahnya sangat tinggi, pH darah 7,15, dan bikarbonat 9 mmol/L.

Mengapa kekurangan satu hormon bisa membuat darah menjadi asam? Dan mengapa tubuhnya bernapas sedalam itu padahal paru-parunya sehat?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Air, pH, dapar", "d": "dari molekul ke tubuh", "anak": [{"t": "Air", "d": "pelarut", "anak": [{"t": "Ikatan hidrogen"}]}, {"t": "Asam basa", "d": "donor, akseptor", "anak": [{"t": "Kuat, lemah"}]}, {"t": "pH", "d": "skala", "anak": [{"t": "pKa"}]}, {"t": "Dapar", "d": "penahan", "anak": [{"t": "Henderson"}]}, {"t": "Tubuh", "d": "darah", "anak": [{"t": "Paru"}, {"t": "Ginjal"}]}]}}
```

Hampir semua reaksi tubuh berlangsung di dalam air, dan kecepatannya sangat bergantung pada keasaman. Protein dan enzim hanya bekerja pada rentang pH yang sempit karena muatan pada asam aminonya berubah ketika pH berubah. Itulah sebabnya tubuh menjaga pH darah dengan sangat ketat.

Kita mulai dari sifat **air**, lalu **asam dan basa**, skala **pH** dan **pKa**, cara kerja **dapar**, dan akhirnya bagaimana darah, paru, serta ginjal bekerja sama. Bab ini menjadi dasar untuk farmasi: kelarutan, stabilitas, penyerapan, dan pengeluaran banyak obat ditentukan oleh pH.

## Air dan ikatan

```visual
{"id": "air", "jenis": "skema", "judul": "Molekul air: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 135\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"oksigen sedikit negatif\"><circle cx=\"90\" cy=\"40\" r=\"17\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"3\"/></g><text x=\"86\" y=\"45.0\" font-size=\"13\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">O</text><text x=\"64\" y=\"66.0\" font-size=\"12\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">H</text><text x=\"110\" y=\"66.0\" font-size=\"12\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">H</text><g data-tip=\"hidrogen sedikit positif\"><circle cx=\"200\" cy=\"95\" r=\"17\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"3\"/></g><text x=\"196\" y=\"100.0\" font-size=\"13\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">O</text><text x=\"174\" y=\"121.0\" font-size=\"12\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">H</text><text x=\"220\" y=\"121.0\" font-size=\"12\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">H</text><g data-tip=\"tiap molekul air dapat berikatan hidrogen dengan sampai empat tetangga\"><circle cx=\"310\" cy=\"40\" r=\"17\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"3\"/></g><text x=\"306\" y=\"45.0\" font-size=\"13\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">O</text><text x=\"284\" y=\"66.0\" font-size=\"12\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">H</text><text x=\"330\" y=\"66.0\" font-size=\"12\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">H</text><path d=\"M112 55 L182 85\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><path d=\"M222 85 L290 55\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Polar dan saling mengikat"]}, {"judul": "Oksigen", "svg": "<svg viewBox=\"0 0 360 135\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"oksigen sedikit negatif\"><circle cx=\"90\" cy=\"40\" r=\"17\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"3\"/></g><text x=\"86\" y=\"45.0\" font-size=\"13\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">O</text><text x=\"64\" y=\"66.0\" font-size=\"12\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">H</text><text x=\"110\" y=\"66.0\" font-size=\"12\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">H</text><g data-tip=\"hidrogen sedikit positif\"><circle cx=\"200\" cy=\"95\" r=\"17\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"3\"/></g><text x=\"196\" y=\"100.0\" font-size=\"13\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">O</text><text x=\"174\" y=\"121.0\" font-size=\"12\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">H</text><text x=\"220\" y=\"121.0\" font-size=\"12\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">H</text><g data-tip=\"tiap molekul air dapat berikatan hidrogen dengan sampai empat tetangga\"><circle cx=\"310\" cy=\"40\" r=\"17\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"3\"/></g><text x=\"306\" y=\"45.0\" font-size=\"13\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">O</text><text x=\"284\" y=\"66.0\" font-size=\"12\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">H</text><text x=\"330\" y=\"66.0\" font-size=\"12\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">H</text><path d=\"M112 55 L182 85\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><path d=\"M222 85 L290 55\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/></svg>", "tab": "O", "nada": "good", "butir": ["Negatif parsial"]}, {"judul": "Hidrogen", "svg": "<svg viewBox=\"0 0 360 135\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"oksigen sedikit negatif\"><circle cx=\"90\" cy=\"40\" r=\"17\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"3\"/></g><text x=\"86\" y=\"45.0\" font-size=\"13\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">O</text><text x=\"64\" y=\"66.0\" font-size=\"12\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">H</text><text x=\"110\" y=\"66.0\" font-size=\"12\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">H</text><g data-tip=\"hidrogen sedikit positif\"><circle cx=\"200\" cy=\"95\" r=\"17\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"3\"/></g><text x=\"196\" y=\"100.0\" font-size=\"13\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">O</text><text x=\"174\" y=\"121.0\" font-size=\"12\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">H</text><text x=\"220\" y=\"121.0\" font-size=\"12\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">H</text><g data-tip=\"tiap molekul air dapat berikatan hidrogen dengan sampai empat tetangga\"><circle cx=\"310\" cy=\"40\" r=\"17\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"3\"/></g><text x=\"306\" y=\"45.0\" font-size=\"13\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">O</text><text x=\"284\" y=\"66.0\" font-size=\"12\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">H</text><text x=\"330\" y=\"66.0\" font-size=\"12\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">H</text><path d=\"M112 55 L182 85\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><path d=\"M222 85 L290 55\" fill=\"none\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/></svg>", "tab": "H", "nada": "warn", "butir": ["Positif parsial"]}, {"judul": "Jaringan", "svg": "<svg viewBox=\"0 0 360 135\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"oksigen sedikit negatif\"><circle cx=\"90\" cy=\"40\" r=\"17\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"3\"/></g><text x=\"86\" y=\"45.0\" font-size=\"13\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">O</text><text x=\"64\" y=\"66.0\" font-size=\"12\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">H</text><text x=\"110\" y=\"66.0\" font-size=\"12\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">H</text><g data-tip=\"hidrogen sedikit positif\"><circle cx=\"200\" cy=\"95\" r=\"17\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"3\"/></g><text x=\"196\" y=\"100.0\" font-size=\"13\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">O</text><text x=\"174\" y=\"121.0\" font-size=\"12\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">H</text><text x=\"220\" y=\"121.0\" font-size=\"12\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">H</text><g data-tip=\"tiap molekul air dapat berikatan hidrogen dengan sampai empat tetangga\"><circle cx=\"310\" cy=\"40\" r=\"17\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"3\"/></g><text x=\"306\" y=\"45.0\" font-size=\"13\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">O</text><text x=\"284\" y=\"66.0\" font-size=\"12\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">H</text><text x=\"330\" y=\"66.0\" font-size=\"12\" font-weight=\"500\" fill=\"var(--fg)\" text-anchor=\"middle\">H</text><path d=\"M112 55 L182 85\" fill=\"none\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/><path d=\"M222 85 L290 55\" fill=\"none\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-dasharray=\"6 4\"/></svg>", "tab": "Ikatan", "nada": "info", "butir": ["Ikatan hidrogen"]}]}
```

Molekul air bengkok. Oksigen menarik elektron lebih kuat daripada hidrogen sehingga satu sisi sedikit negatif dan sisi lain sedikit positif: molekulnya **polar**. Muatan parsial itu membuat molekul air saling tarik melalui **ikatan hidrogen**. Satu ikatan lemah dan terus putus-sambung, tetapi jumlahnya sangat banyak.

Akibatnya air memiliki sifat istimewa. Titik didihnya tinggi untuk molekul sekecil itu, panas jenisnya besar sehingga suhu tubuh tidak mudah berubah, dan penguapannya menyerap banyak panas sehingga keringat mendinginkan kulit. Air juga mengelilingi ion dan memisahkannya, sehingga garam larut.

```visual
{"id": "ikatan", "jenis": "banding", "judul": "Ikatan lemah dan kuat", "baris": ["Kekuatan", "Contoh"], "panel": [{"judul": "Kovalen", "nilai": ["kuat", "kerangka molekul"], "nada": "bad"}, {"judul": "Ionik", "nilai": ["sedang di air", "jembatan garam"], "nada": "warn"}, {"judul": "Hidrogen", "nilai": ["lemah", "air, pasangan basa"], "nada": "info"}, {"judul": "Hidrofobik", "nilai": ["lemah", "lipatan protein"], "nada": "good"}]}
```

Ikatan kovalen membentuk kerangka molekul dan hanya putus lewat reaksi. Interaksi yang lemah, yaitu ionik, hidrogen, van der Waals, dan efek hidrofobik, menentukan bentuk tiga dimensi protein, pasangan basa DNA, serta pengikatan obat pada reseptor. Karena lemah, interaksi itu mudah dibentuk dan dilepas, cocok untuk pengenalan yang dapat balik.

```visual
{"id": "larut", "jenis": "banding", "judul": "Suka dan takut air", "baris": ["Sifat", "Contoh"], "panel": [{"judul": "Hidrofilik", "nilai": ["polar atau bermuatan", "glukosa, garam"], "nada": "info"}, {"judul": "Hidrofobik", "nilai": ["nonpolar", "lemak"], "nada": "warn"}, {"judul": "Amfipatik", "nilai": ["punya dua sisi", "fosfolipid, sabun"], "nada": "good"}]}
```

Zat polar dan bermuatan disebut **hidrofilik** dan mudah larut. Zat nonpolar disebut **hidrofobik**; ia cenderung berkumpul menjauhi air. Molekul **amfipatik** memiliki kepala suka air dan ekor takut air, sehingga di dalam air membentuk misel atau lapisan ganda. Membran sel dibangun dengan prinsip ini, dan sabun maupun surfaktan paru bekerja dengan cara yang serupa.

Air bergerak menyeberangi membran menurut kadar zat terlarut, yang disebut osmosis. Karena itu cairan infus dipilih dengan osmolalitas yang sesuai; air murni yang disuntikkan akan membuat sel darah merah membengkak dan pecah.

Sekitar separuh lebih berat badan orang dewasa adalah air, sebagian besar berada di dalam sel. Bayi memiliki proporsi air lebih tinggi sehingga lebih cepat mengalami kekurangan cairan saat diare atau demam. Orang dengan banyak lemak tubuh mempunyai proporsi air lebih kecil, karena jaringan lemak sedikit mengandung air. Perbedaan itu ikut menentukan seberapa luas obat yang larut air tersebar di tubuh.

Ion utama di luar sel ialah natrium dan klorida, sedangkan di dalam sel kalium dan fosfat. Perbedaan ini dijaga pompa pada membran yang memakai energi. Bila pompa berhenti, misalnya karena sel kekurangan oksigen, natrium dan air masuk sehingga sel membengkak.

Efek hidrofobik bukan karena molekul nonpolar saling tarik dengan kuat. Air di sekitar permukaan nonpolar terpaksa tersusun lebih teratur; bila bagian nonpolar berkumpul, permukaan yang berkontak dengan air berkurang dan air menjadi lebih bebas. Itulah sebabnya bagian dalam protein yang larut air umumnya berisi asam amino nonpolar, sedangkan permukaannya berisi yang polar.

## Asam dan basa

Menurut Bronsted, **asam** memberi proton (H+) dan **basa** menerimanya. Ketika asam melepas proton, sisanya menjadi basa konjugat yang dapat menerima kembali.

```visual
{"id": "asambasa", "jenis": "pasangan", "judul": "Pasangan asam dan basa konjugat", "pasangan": [{"a": "H2CO3", "b": "HCO3−"}, {"a": "CH3COOH", "b": "CH3COO−"}, {"a": "NH4+", "b": "NH3"}, {"a": "H2PO4−", "b": "HPO4 2−"}, {"a": "H3O+", "b": "H2O"}, {"a": "HCl", "b": "Cl−"}]}
```

Air sendiri dapat bertindak sebagai asam maupun basa. Sebagian sangat kecil molekulnya terurai menjadi H+ dan OH−. Pada 25 °C hasil kali keduanya tetap sebesar 10^-14, sehingga bila H+ naik, OH− turun.

```visual
{"id": "kuatlemah", "jenis": "banding", "judul": "Asam kuat dan lemah", "baris": ["Ionisasi", "pKa", "Contoh"], "panel": [{"judul": "Kuat", "nilai": ["hampir semua", "sangat rendah", "HCl"], "nada": "bad"}, {"judul": "Lemah", "nilai": ["sebagian", "lebih tinggi", "asam asetat"], "nada": "good"}]}
```

Asam kuat melepas hampir seluruh protonnya dalam air, sedangkan asam lemah hanya sebagian dan membentuk kesetimbangan. Kuat tidak sama dengan pekat: larutan asam kuat bisa sangat encer, dan larutan asam lemah bisa pekat. Kebanyakan molekul penting dalam tubuh, seperti asam amino, asam lemak, asam laktat, dan banyak obat, adalah asam atau basa lemah.

Tetapan disosiasi asam, Ka, menyatakan seberapa mudah proton dilepas. Agar mudah dibandingkan dipakai **pKa**, yaitu minus logaritma Ka. Makin kecil pKa, makin kuat asamnya.

Metabolisme terus menghasilkan asam. Pembakaran karbohidrat dan lemak menghasilkan CO2 yang di dalam air menjadi asam karbonat; CO2 disebut asam volatil karena dapat dibuang lewat napas. Protein yang mengandung belerang dan fosfat menghasilkan asam tidak menguap yang harus dibuang ginjal. Kerja otot tanpa cukup oksigen menghasilkan laktat, dan puasa panjang atau kekurangan insulin menghasilkan badan keton.

Satu molekul dapat memiliki lebih dari satu gugus yang dapat melepas proton. Asam fosfat mempunyai tiga tahap dengan pKa berbeda, sedangkan asam amino memiliki sedikitnya gugus karboksil yang asam dan gugus amino yang basa. Pada pH tubuh, keduanya umumnya bermuatan sekaligus, keadaan yang disebut zwitterion. Pada pH tertentu muatan bersihnya nol; itulah titik isoelektrik, saat protein paling mudah menggumpal dan mengendap.

Lambung mengeluarkan asam klorida yang membunuh banyak mikroba dan membantu mencerna protein. Di usus halus asam itu dinetralkan bikarbonat dari pankreas agar enzim pencernaan di sana dapat bekerja. Tiap bagian tubuh memiliki pH yang sesuai dengan tugasnya, termasuk lisosom yang asam di dalam sel.

## pH dan pKa

```visual
{"id": "skala", "jenis": "zona", "judul": "Skala pH", "zona": [{"t": "Asam", "sub": "pH di bawah 7", "nada": "bad", "butir": ["lambung sekitar 1,5-3,5"]}, {"t": "Netral", "sub": "pH 7 pada 25 °C", "nada": "info", "butir": ["air murni"]}, {"t": "Basa", "sub": "pH di atas 7", "nada": "good", "butir": ["cairan pankreas"]}]}
```

**pH** adalah minus logaritma konsentrasi H+. Karena skalanya logaritmik, turun satu satuan berarti H+ naik sepuluh kali, dan turun dua satuan berarti naik seratus kali. Perubahan pH darah yang tampak kecil, misalnya dari 7,4 ke 7,1, berarti H+ menjadi dua kali lipat.

```visual
{"id": "pH", "jenis": "kalkulator", "judul": "Kalkulator pH dari [H+]", "input": [{"k": "h", "l": "Konsentrasi H+", "v": 40, "u": "nmol/L"}], "langkah": [], "hasil": {"l": "pH", "f": "9-log(h)/2.302585", "u": "", "catatan": "pH = −log [H+] dalam mol/L."}, "contoh": [{"nama": "asidosis", "nilai": {"h": 80}}]}
```

Persamaan **Henderson-Hasselbalch** menghubungkan pH, pKa, dan perbandingan bentuk basa terhadap bentuk asam: pH = pKa + log ([basa konjugat]/[asam]). Bila kedua bentuk sama banyak, log 1 bernilai nol sehingga pH sama dengan pKa. Bila basa sepuluh kali asam, pH satu satuan di atas pKa; bila asam sepuluh kali basa, pH satu satuan di bawahnya.

```visual
{"id": "titrasi", "jenis": "kurva", "judul": "Kurva titrasi asam lemah (pKa 4,8)", "kualitatif": true, "x": {"min": 0, "max": 100, "label": "Basa ditambahkan (%)"}, "y": {"min": 0, "max": 14, "label": "pH"}, "seri": [{"nama": "Asam asetat", "nada": "info", "titik": [[0, 2.9], [10, 3.8], [25, 4.3], [50, 4.8], [75, 5.3], [90, 5.8], [99, 6.8], [100, 8.7]]}]}
```

Kurva titrasi memperlihatkan hal yang sama. Di sekitar pKa, penambahan basa hanya sedikit mengubah pH: kurvanya landai. Jauh dari pKa, sedikit basa saja mengubah pH banyak. Titik di tengah daerah landai, ketika separuh asam sudah dinetralkan, adalah pKa.

```visual
{"id": "wilayah", "jenis": "tahap", "judul": "Membaca jarak pH dari pKa", "tahap": [{"label": "pH = pKa−2", "judul": "Hampir semua asam", "nada": "bad", "butir": ["sekitar 99% terprotonasi"]}, {"label": "pH = pKa", "judul": "Seimbang", "nada": "info", "butir": ["50:50, dapar terbaik"]}, {"label": "pH = pKa+2", "judul": "Hampir semua basa", "nada": "good", "butir": ["sekitar 99% terionisasi"]}]}
```

pKa juga meramalkan muatan. Asam lemah pada pH di atas pKa-nya kebanyakan terionisasi dan bermuatan negatif. Basa lemah pada pH di bawah pKa asam konjugatnya kebanyakan terprotonasi dan bermuatan positif. Bentuk tak bermuatan lebih mudah menembus membran lemak, sedangkan bentuk bermuatan lebih mudah larut dalam air.

```visual
{"id": "obat", "jenis": "alur", "judul": "pH dan penyerapan obat", "langkah": [{"t": "Obat asam lemah", "d": "", "nada": "info"}, {"t": "Di lambung pH rendah", "d": "tak terion", "nada": "good"}, {"t": "Menembus membran", "d": "lebih mudah", "nada": "good"}, {"t": "Di plasma pH 7,4", "d": "terion", "nada": "warn"}, {"t": "Tertahan", "d": "sulit balik", "nada": "info"}]}
```

```visual
{"id": "ionisasi", "jenis": "kalkulator", "judul": "Kalkulator fraksi terionisasi asam lemah", "input": [{"k": "ph", "l": "pH", "v": 7.4, "u": ""}, {"k": "pk", "l": "pKa", "v": 3.5, "u": ""}], "langkah": [], "hasil": {"l": "Terionisasi", "f": "100/(1+pow(10,pk-ph))", "u": "%", "catatan": "Untuk asam lemah."}, "contoh": [{"nama": "di lambung", "nilai": {"ph": 1.5}}]}
```

Sifat ini dipakai dalam farmasi: garam dari obat dibuat agar lebih mudah larut, dan pH sediaan dipilih agar obat stabil sekaligus nyaman. Namun penyerapan tidak hanya ditentukan ionisasi; luas permukaan usus halus sangat besar sehingga banyak obat asam lemah pun terserap terutama di sana.

> [!klinis] Keracunan asam lemah
> Membuat urin lebih basa menahan salisilat dalam bentuk terionisasi sehingga lebih banyak keluar. Ini tindakan rumah sakit dengan pemantauan.

```visual
{"id": "urin", "jenis": "pohon", "judul": "Mengubah pH urin pada keracunan", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Obat yang tertelan berupa?", "opsi": [{"t": "Asam lemah seperti salisilat", "ke": "b"}, {"t": "Basa lemah", "ke": "c"}]}, "b": {"hasil": "Urin dibuat basa", "alasan": "Obat terionisasi dan tak diserap ulang; hanya di rumah sakit.", "nada": "good"}, "c": {"hasil": "Pengasaman tidak dianjurkan", "alasan": "Risikonya lebih besar daripada manfaat.", "nada": "bad"}}}
```

Menghitung dengan logaritma sering cukup dengan beberapa patokan. Perbandingan 1 memberi tambahan 0, perbandingan 2 sekitar 0,3, perbandingan 10 memberi 1, dan perbandingan 100 memberi 2. Sebaliknya, selisih pH dan pKa sebesar minus 1 berarti bentuk basa hanya sepersepuluh bentuk asam, sehingga kira-kira sembilan persen molekul berada dalam bentuk terionisasi untuk asam lemah.

Obat basa lemah berperilaku terbalik. Di lambung yang asam ia kebanyakan terprotonasi sehingga sulit menembus membran, sedangkan di usus yang lebih basa bentuk netralnya bertambah. Perbedaan pH antara dua sisi membran dapat membuat obat terperangkap pada sisi tempat ia lebih banyak bermuatan, misalnya basa lemah yang terkumpul di air susu yang sedikit lebih asam daripada plasma.

## Dapar

**Dapar** atau penyangga adalah campuran asam lemah dan basa konjugatnya. Bila asam ditambahkan, basa konjugat menangkap protonnya. Bila basa ditambahkan, asam lemah melepas proton untuk menetralkannya. Perubahan pH menjadi jauh lebih kecil daripada di air biasa.

```visual
{"id": "dapar", "jenis": "alur", "judul": "Cara dapar menahan perubahan", "langkah": [{"t": "Asam masuk", "d": "H+ naik", "nada": "bad"}, {"t": "Basa konjugat menangkap", "d": "", "nada": "info"}, {"t": "Asam lemah terbentuk", "d": "", "nada": "warn"}, {"t": "pH berubah sedikit", "d": "", "nada": "good"}]}
```

Kemampuan itu ada batasnya. **Kapasitas dapar** bergantung pada dua hal: kadar total komponennya dan jarak pH dari pKa. Dapar paling kuat saat pH sama dengan pKa, dan umumnya dianggap berguna dalam rentang satu satuan di atas dan di bawahnya. Menambah kadar memperbesar kapasitas tanpa mengubah pH, selama perbandingannya tetap.

Untuk menyiapkan dapar di laboratorium atau apotek, pilih pasangan dengan pKa dekat pH yang diinginkan, hitung perbandingan dengan Henderson-Hasselbalch, lalu periksa hasilnya dengan pH meter karena suhu dan kekuatan ion memengaruhinya. Dapar asetat cocok sekitar pH 4 sampai 6, sedangkan dapar fosfat sekitar pH 6 sampai 8.

Dapar dalam sediaan tetes mata atau suntikan sengaja dibuat dengan kapasitas secukupnya. Terlalu lemah membuat pH sediaan bergeser selama disimpan, sedangkan terlalu kuat membuat cairan tubuh sulit menetralkannya sehingga terasa perih.

> [!warning] Dapar bukan pembuang asam
> Dapar kimia hanya menahan perubahan untuk sementara. Asam tetap harus dikeluarkan oleh paru dan ginjal.

Contoh sederhana: dapar asetat dengan asetat 0,1 mol/L dan asam asetat 0,1 mol/L memiliki pH sama dengan pKa. Menambahkan sedikit HCl mengubah sebagian asetat menjadi asam asetat, sehingga perbandingan bergeser sedikit saja dan pH turun sedikit. Bila jumlah HCl melebihi asetat yang tersedia, dapar habis dan pH jatuh tajam.

Pengenceran dengan air tidak banyak mengubah pH dapar karena perbandingan komponennya tetap, tetapi kapasitasnya turun. Suhu juga mengubah pKa sebagian dapar, sehingga pH perlu diukur pada suhu pemakaian. Saat memilih dapar untuk sediaan obat, apoteker juga menilai apakah komponennya bereaksi dengan zat aktif atau mengganggu kestabilannya.

## Dapar tubuh

Darah arteri normalnya memiliki pH sekitar 7,35 sampai 7,45. Di bawahnya disebut asidemia, di atasnya alkalemia.

```visual
{"id": "tubuh", "jenis": "hierarki", "judul": "Dapar tubuh", "akar": {"t": "Tiga garis", "d": "cepat ke lambat", "anak": [{"t": "Kimia", "d": "detik", "anak": [{"t": "Bikarbonat"}, {"t": "Fosfat"}, {"t": "Protein"}]}, {"t": "Paru", "d": "menit", "anak": [{"t": "Buang CO2"}]}, {"t": "Ginjal", "d": "jam-hari", "anak": [{"t": "Buang H+"}, {"t": "Buat HCO3−"}]}]}}
```

Dapar bikarbonat paling penting di plasma. pKa-nya sekitar 6,1, cukup jauh dari 7,4, sehingga secara kimia murni ia bukan dapar terbaik. Keunggulannya ialah sistem ini terbuka: kadar CO2 diatur paru dan kadar bikarbonat diatur ginjal. Persamaannya untuk darah: pH = 6,1 + log ([HCO3−]/(0,03 × PCO2)). Pada keadaan normal perbandingannya sekitar 20 banding 1.

```visual
{"id": "hh", "jenis": "kalkulator", "judul": "Kalkulator Henderson-Hasselbalch darah", "input": [{"k": "b", "l": "Bikarbonat", "v": 24, "u": "mmol/L"}, {"k": "p", "l": "PCO2", "v": 40, "u": "mmHg"}], "langkah": [], "hasil": {"l": "pH", "f": "6.1+log(b/(0.03*p))/2.302585", "u": "", "catatan": "pKa 6,1; CO2 terlarut 0,03 x PCO2."}, "contoh": [{"nama": "asidosis metabolik", "nilai": {"b": 12}}]}
```

Fosfat penting di dalam sel dan di urin. Protein, terutama hemoglobin, memakai rantai samping histidin yang pKa-nya dekat pH tubuh untuk menangkap dan melepas proton.

```visual
{"id": "ginjal", "jenis": "banding", "judul": "Siapa mengatur apa", "baris": ["Komponen", "Kecepatan"], "panel": [{"judul": "Paru", "nilai": ["PCO2", "menit"], "nada": "info"}, {"judul": "Ginjal", "nilai": ["bikarbonat", "hari"], "nada": "good"}]}
```

Paru bertindak dalam hitungan menit: napas lebih cepat dan dalam membuang CO2 sehingga pH naik, napas lambat menahannya. Ginjal bertindak dalam jam sampai hari: membuang H+, menyerap kembali bikarbonat, membentuk bikarbonat baru, dan membuang asam bersama fosfat serta amonia.

```visual
{"id": "gangguan", "jenis": "banding", "judul": "Empat gangguan asam basa", "baris": ["pH", "Primer"], "panel": [{"judul": "Asidosis metabolik", "nilai": ["turun", "HCO3− turun"], "nada": "bad"}, {"judul": "Alkalosis metabolik", "nilai": ["naik", "HCO3− naik"], "nada": "warn"}, {"judul": "Asidosis respiratorik", "nilai": ["turun", "PCO2 naik"], "nada": "bad"}, {"judul": "Alkalosis respiratorik", "nilai": ["naik", "PCO2 turun"], "nada": "warn"}]}
```

Bila satu sistem terganggu, sistem lain mengimbangi: itu **kompensasi**. Kompensasi mendekatkan pH ke normal, tetapi biasanya tidak sampai melewatinya. Gangguan metabolik dikompensasi paru dan gangguan pernapasan dikompensasi ginjal.

```visual
{"id": "baca", "jenis": "pohon", "judul": "Membaca gas darah sederhana", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "pH?", "opsi": [{"t": "Di bawah 7,35", "ke": "as"}, {"t": "Di atas 7,45", "ke": "al"}, {"t": "Normal", "ke": "n"}]}, "as": {"tanya": "Yang searah menjelaskan?", "opsi": [{"t": "HCO3 rendah", "ke": "am"}, {"t": "PCO2 tinggi", "ke": "ar"}]}, "al": {"tanya": "Yang searah menjelaskan?", "opsi": [{"t": "HCO3 tinggi", "ke": "bm"}, {"t": "PCO2 rendah", "ke": "br"}]}, "n": {"hasil": "Normal atau terkompensasi", "alasan": "Periksa apakah HCO3 dan PCO2 sama-sama menyimpang.", "nada": "info"}, "am": {"hasil": "Asidosis metabolik", "alasan": "Kompensasi: napas dalam dan cepat.", "nada": "bad"}, "ar": {"hasil": "Asidosis respiratorik", "alasan": "Ventilasi kurang.", "nada": "bad"}, "bm": {"hasil": "Alkalosis metabolik", "alasan": "Misalnya muntah banyak.", "nada": "warn"}, "br": {"hasil": "Alkalosis respiratorik", "alasan": "Ventilasi berlebih.", "nada": "warn"}}}
```

Muntah banyak menghilangkan asam lambung sehingga cenderung terjadi alkalosis metabolik. Diare banyak membuang bikarbonat sehingga cenderung asidosis metabolik. Obat penenang berlebihan menekan napas sehingga CO2 menumpuk, sedangkan cemas berat dengan napas cepat membuang CO2 berlebihan.

```visual
{"id": "pasang", "jenis": "pasangan", "judul": "Pasangkan dapar dan tempat", "pasangan": [{"a": "Bikarbonat", "b": "plasma"}, {"a": "Fosfat", "b": "dalam sel dan urin"}, {"a": "Hemoglobin", "b": "eritrosit"}, {"a": "Amonia", "b": "urin ginjal"}, {"a": "Albumin", "b": "protein plasma"}, {"a": "Asetat", "b": "larutan laboratorium"}]}
```

```visual
{"id": "bikarbonat", "jenis": "skema", "judul": "Dapar terbuka: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 120\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"paru membuang CO2\"><rect x=\"10\" y=\"50\" width=\"90\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"55.0\" y=\"71.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Paru</text></g><g data-tip=\"CO2 dan air membentuk asam karbonat, dipercepat karbonat anhidrase\"><rect x=\"130\" y=\"50\" width=\"120\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"70.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">CO2 + H2O</text></g><g data-tip=\"ginjal membuang H+ dan mengatur bikarbonat\"><rect x=\"280\" y=\"50\" width=\"92\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"326.0\" y=\"70.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">H+ + HCO3</text></g><path d=\"M128 67 L102 67\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"102,67 108.3,64.0 108.3,70.0\" fill=\"var(--muted)\"/><path d=\"M252 67 L278 67\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"278,67 271.7,70.0 271.7,64.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Kesetimbangan bolak-balik"]}, {"judul": "Paru", "svg": "<svg viewBox=\"0 0 360 120\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"paru membuang CO2\"><rect x=\"10\" y=\"50\" width=\"90\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"55.0\" y=\"71.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Paru</text></g><g data-tip=\"CO2 dan air membentuk asam karbonat, dipercepat karbonat anhidrase\"><rect x=\"130\" y=\"50\" width=\"120\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"70.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">CO2 + H2O</text></g><g data-tip=\"ginjal membuang H+ dan mengatur bikarbonat\"><rect x=\"280\" y=\"50\" width=\"92\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"326.0\" y=\"70.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">H+ + HCO3</text></g><path d=\"M128 67 L102 67\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"102,67 108.3,64.0 108.3,70.0\" fill=\"var(--muted)\"/><path d=\"M252 67 L278 67\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"278,67 271.7,70.0 271.7,64.0\" fill=\"var(--muted)\"/></svg>", "tab": "Paru", "nada": "good", "butir": ["Cepat"]}, {"judul": "Kesetimbangan", "svg": "<svg viewBox=\"0 0 360 120\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"paru membuang CO2\"><rect x=\"10\" y=\"50\" width=\"90\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"55.0\" y=\"71.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Paru</text></g><g data-tip=\"CO2 dan air membentuk asam karbonat, dipercepat karbonat anhidrase\"><rect x=\"130\" y=\"50\" width=\"120\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"70.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">CO2 + H2O</text></g><g data-tip=\"ginjal membuang H+ dan mengatur bikarbonat\"><rect x=\"280\" y=\"50\" width=\"92\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"326.0\" y=\"70.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">H+ + HCO3</text></g><path d=\"M128 67 L102 67\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"102,67 108.3,64.0 108.3,70.0\" fill=\"var(--muted)\"/><path d=\"M252 67 L278 67\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"278,67 271.7,70.0 271.7,64.0\" fill=\"var(--muted)\"/></svg>", "tab": "Darah", "nada": "warn", "butir": ["Di darah"]}, {"judul": "Ginjal", "svg": "<svg viewBox=\"0 0 360 120\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"paru membuang CO2\"><rect x=\"10\" y=\"50\" width=\"90\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"55.0\" y=\"71.2\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Paru</text></g><g data-tip=\"CO2 dan air membentuk asam karbonat, dipercepat karbonat anhidrase\"><rect x=\"130\" y=\"50\" width=\"120\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"190.0\" y=\"70.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">CO2 + H2O</text></g><g data-tip=\"ginjal membuang H+ dan mengatur bikarbonat\"><rect x=\"280\" y=\"50\" width=\"92\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"326.0\" y=\"70.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">H+ + HCO3</text></g><path d=\"M128 67 L102 67\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"102,67 108.3,64.0 108.3,70.0\" fill=\"var(--muted)\"/><path d=\"M252 67 L278 67\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"278,67 271.7,70.0 271.7,64.0\" fill=\"var(--muted)\"/></svg>", "tab": "Ginjal", "nada": "info", "butir": ["Lambat"]}]}
```

Karbonat anhidrase di eritrosit dan ginjal mempercepat pembentukan serta penguraian asam karbonat. Di jaringan, CO2 masuk eritrosit dan diubah menjadi bikarbonat; proton yang terbentuk ditangkap hemoglobin yang baru melepas oksigen. Di paru reaksinya berbalik dan CO2 dihembuskan.

Kalium ikut terlibat pada gangguan asam basa. Pada asidosis, sebagian H+ masuk sel dan kalium keluar, sehingga kalium darah dapat tampak normal atau tinggi walaupun jumlah kalium tubuh sebenarnya berkurang. Ketika keadaan diperbaiki, kalium kembali masuk sel dan kadarnya dapat turun cepat.

Pemeriksaan gas darah arteri memberikan pH, PCO2, dan bikarbonat. Selisih anion, yaitu natrium dikurangi jumlah klorida dan bikarbonat, membantu menebak penyebab asidosis metabolik: selisih yang melebar menandakan ada asam tambahan seperti keton atau laktat.

Pada orang dengan penyakit paru menahun, CO2 dapat tertahan lama. Ginjal mengimbanginya dengan menyimpan lebih banyak bikarbonat sehingga pH mendekati normal walaupun kedua nilai itu jauh dari biasanya. Membaca satu angka saja akan menyesatkan. Sebaliknya, pada gagal ginjal, asam yang tidak menguap menumpuk dan paru berusaha membuang CO2 lebih banyak, sehingga penderitanya tampak bernapas dalam.

Gejala gangguan asam basa sering tidak khas: lemas, mual, bingung, kesemutan, atau kejang. Karena itu diagnosisnya bergantung pada pemeriksaan darah dan penelusuran penyebab, bukan pada keluhan saja. Pengobatan selalu diarahkan pada penyebabnya. Memberi basa atau asam tanpa memahami sumber masalah dapat memindahkan gangguan ke arah sebaliknya dan mengacaukan elektrolit.

## Penerapan: kembali ke Sari

Tanpa insulin, sel tidak dapat memakai glukosa dan tubuh membongkar lemak besar-besaran. Hati mengubahnya menjadi badan keton yang sebagian besar berupa asam. Asam itu melepas proton, bikarbonat habis menangkapnya, dan pH turun. Pusat napas merespons dengan napas dalam dan cepat untuk membuang CO2: kompensasi pernapasan.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: Sari, muntah dan napas cepat", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Sari diabetes, mual, muntah, napas dalam, bau aseton, gula sangat tinggi. pH 7,15 dan bikarbonat 9. Gangguannya?", "opsi": [{"t": "Asidosis metabolik", "ke": "b"}, {"t": "Alkalosis metabolik", "ke": "x1"}, {"t": "Asidosis respiratorik", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "pH rendah berarti asidosis.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Bikarbonat yang turun menunjukkan sebab metabolik.", "nada": "bad"}, "b": {"tanya": "Mengapa napasnya dalam dan cepat?", "opsi": [{"t": "Paru membuang CO2 untuk kompensasi", "ke": "c"}, {"t": "Paru rusak", "ke": "x3"}, {"t": "Ingin menambah CO2", "ke": "x4"}]}, "x3": {"hasil": "Keliru", "alasan": "Napas itu adaptasi, bukan kerusakan.", "nada": "bad"}, "x4": {"hasil": "Keliru", "alasan": "CO2 justru dibuang.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Keadaan gawat: segera rumah sakit.", "nada": "good"}}}
```

Sari memerlukan cairan, insulin, dan pemantauan elektrolit di rumah sakit. Memberi bikarbonat tidak dilakukan secara rutin; yang utama menghentikan pembentukan asamnya.

Sesudah keadaan stabil, tim kesehatan menelusuri mengapa insulinnya sampai habis: biaya, jarak, salah jadwal kontrol, atau anggapan bahwa insulin boleh dilewati saat tidak makan. Menyelesaikan penyebab itu sama pentingnya dengan mengoreksi pH, karena tanpa perubahan kejadian serupa mudah berulang. Edukasi yang singkat, jelas, dan diulang pada setiap kunjungan, disertai rencana tertulis untuk hari sakit, membantu pasien dan keluarganya bertindak lebih cepat sebelum keadaan menjadi gawat serta tahu ke mana harus segera meminta pertolongan.

Catatan harian gula darah juga membantu dokter melihat pola sebelum masalah muncul.

## Sudut Dokter

Dokter membaca pH, PCO2, dan bikarbonat bersama, menghitung apakah kompensasinya sesuai, mencari penyebab, memantau kalium karena dapat turun tajam saat insulin diberikan, dan menilai tanda kekurangan cairan serta infeksi pencetus.

## Sudut Apoteker

Apoteker memastikan persediaan insulin pasien cukup dan cara penyimpanannya benar, mengingatkan agar insulin tidak dihentikan sendiri saat sakit, memeriksa kompatibilitas dan pH sediaan suntik yang dicampur, serta menjelaskan tanda bahaya yang mengharuskan segera berobat.

## Pola kasus high-yield {highyield}

- pH turun satu satuan berarti H+ naik sepuluh kali.
- pH sama dengan pKa berarti bentuk asam dan basa seimbang.
- Dapar terbaik di sekitar pKa.
- Bikarbonat kuat karena sistemnya terbuka.
- Paru cepat, ginjal lambat.
- Muntah cenderung alkalosis, diare cenderung asidosis.

## Flashcard {kartu}

- [air dan ikatan] Apa ikatan utama antar molekul air? :: Ikatan hidrogen
- [air dan ikatan] Apa sifat molekul dengan muatan parsial? :: Bersifat polar
- [air dan ikatan] Apa sebutan zat yang menyukai air? :: Zat hidrofilik
- [air dan ikatan] Apa molekul dengan dua sisi berbeda? :: Molekul amfipatik
- [air dan ikatan] Apa struktur dasar penyusun membran sel? :: Lapisan ganda fosfolipid
- [air dan ikatan] Apa ikatan terkuat penyusun kerangka molekul? :: Ikatan kovalen
- [air dan ikatan] Apa perpindahan air menembus membran semipermeabel? :: Peristiwa osmosis
- [air dan ikatan] Apa sifat air penahan perubahan suhu? :: Panas jenis tinggi
- [asam dan basa] Apa definisi asam menurut Bronsted? :: Pemberi proton (donor)
- [asam dan basa] Apa definisi basa menurut Bronsted? :: Penerima proton (akseptor)
- [asam dan basa] Apa basa konjugat dari asam karbonat? :: Ion bikarbonat
- [asam dan basa] Apa asam konjugat dari amonia? :: Ion amonium
- [asam dan basa] Apa contoh asam kuat di lambung? :: Asam klorida
- [asam dan basa] Apa nama asam yang dibuang paru? :: Asam volatil CO2
- [asam dan basa] Apa asam hasil otot kurang oksigen? :: Asam laktat
- [asam dan basa] Apa arti pKa yang lebih kecil? :: Asamnya lebih kuat
- [pH dan pKa] Apa rumus pH dari ion hidrogen? :: Minus log [H+]
- [pH dan pKa] Apa arti pH turun satu satuan? :: H+ naik sepuluh kali
- [pH dan pKa] Apa nilai pH air murni 25 derajat? :: Sekitar 7,0
- [pH dan pKa] Apa hubungan pH dan pKa saat seimbang? :: Keduanya sama besar
- [pH dan pKa] Apa bentuk asam lemah pada pH tinggi? :: Terionisasi bermuatan negatif
- [pH dan pKa] Apa bentuk obat yang mudah menembus membran? :: Bentuk tak terionisasi
- [pH dan pKa] Apa persamaan penghubung pH dan pKa? :: Persamaan Henderson-Hasselbalch
- [pH dan pKa] Apa daerah landai pada kurva titrasi? :: Daerah sekitar pKa
- [dapar] Apa komponen penyusun sebuah larutan dapar? :: Asam lemah dan basa konjugat
- [dapar] Apa penentu pertama kapasitas suatu dapar? :: Kadar total komponennya
- [dapar] Apa rentang kerja dapar yang berguna? :: pKa plus minus satu
- [dapar] Apa dapar yang cocok sekitar pH lima? :: Dapar asetat
- [dapar] Apa dapar yang cocok sekitar pH tujuh? :: Dapar fosfat
- [dapar] Apa alat pemeriksa pH larutan dapar? :: Alat pH meter
- [dapar] Apa yang ditangkap basa konjugat saat diasamkan? :: Ion hidrogen
- [dapar] Apa akibat dapar tetes mata terlalu kuat? :: Terasa perih di mata
- [dapar tubuh] Apa rentang normal pH darah arteri? :: 7,35 sampai 7,45
- [dapar tubuh] Apa dapar terpenting dalam plasma darah? :: Dapar bikarbonat
- [dapar tubuh] Apa organ pengatur kadar CO2 darah? :: Paru-paru
- [dapar tubuh] Apa organ pengatur kadar bikarbonat darah? :: Ginjal
- [dapar tubuh] Apa asam amino penyangga utama pada protein? :: Histidin
- [dapar tubuh] Apa gangguan asam basa akibat diare berat? :: Asidosis metabolik
- [dapar tubuh] Apa gangguan asam basa akibat muntah berat? :: Alkalosis metabolik
- [dapar tubuh] Apa sebutan upaya mengimbangi gangguan asam basa? :: Kompensasi
