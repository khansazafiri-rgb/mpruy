<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan tegangan permukaan, pembasahan, dan peran surfaktan.
- Menghitung HLB campuran untuk kebutuhan emulsi.
- Membedakan adsorpsi fisik dan kimia.
- Mengenali jenis koloid dan hal yang menjaga kestabilannya.
- Membedakan pola aliran dan menerapkannya pada sediaan.

## Kasus pembuka

Seorang mahasiswa membuat suspensi dari serbuk yang licin dan ringan. Saat air ditambahkan, serbuk mengapung dan membentuk gumpalan kering di permukaan. Ia mengaduk lebih keras, muncul busa, dan setelah didiamkan sebentar sebagian partikel mengendap keras di dasar botol sampai tidak bisa disebarkan lagi. Sifat apa yang bekerja di sini, dan bahan apa yang seharusnya ditambahkan?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Isi bab", "akar": {"t": "Batas, partikel, aliran", "d": "perilaku sistem terdispersi", "anak": [{"t": "Antarmuka", "d": "batas dua fase", "anak": [{"t": "Tegangan"}, {"t": "HLB"}, {"t": "Adsorpsi"}]}, {"t": "Koloid", "d": "partikel halus", "anak": [{"t": "Jenis"}, {"t": "Muatan"}, {"t": "Stabilitas"}]}, {"t": "Reologi", "d": "cara mengalir", "anak": [{"t": "Newton"}, {"t": "Plastis"}, {"t": "Tiksotropi"}]}]}}
```

Banyak sediaan tidak berupa satu fase yang seragam. Suspensi berisi padatan dalam cairan, emulsi berisi cairan dalam cairan, busa berisi gas dalam cairan, dan salep sering berupa campuran semua itu. Pada sistem seperti ini, peristiwa penting terjadi di **batas antarfase**, pada **partikel yang sangat kecil**, dan pada **cara campuran mengalir**. Ketiganya menentukan apakah sediaan bisa dibuat, tetap seragam selama disimpan, dan nyaman dipakai.

Bab ini berjalan dari batas dua fase, ke bahan yang bekerja di batas itu, ke penempelan molekul pada permukaan, ke partikel koloid, lalu ke reologi, yaitu ilmu tentang aliran dan perubahan bentuk.

## Tegangan permukaan dan pembasahan

Molekul di tengah cairan ditarik sama kuat ke segala arah. Molekul di permukaan hanya punya sedikit tetangga di sisi udara, sehingga tertarik ke dalam. Akibatnya permukaan cenderung mengecil, seperti selaput yang menegang. Gaya per satuan panjang itu disebut **tegangan permukaan**. Antara dua cairan yang tidak bercampur disebut **tegangan antarmuka**. Air mempunyai tegangan permukaan sekitar 72 dyne/cm pada suhu ruang, lebih tinggi daripada kebanyakan pelarut organik.

Tegangan permukaan turun bila suhu naik. Ia diukur antara lain dengan kenaikan cairan dalam pipa kapiler, atau dengan cincin yang ditarik dari permukaan lalu gaya lepasnya dicatat.

```visual
{"id": "kapiler", "jenis": "kalkulator", "judul": "Tegangan permukaan dari kenaikan kapiler", "input": [{"k": "r", "l": "Jari-jari pipa", "v": 0.02, "u": "cm"}, {"k": "h", "l": "Tinggi naik", "v": 7.4, "u": "cm"}, {"k": "d", "l": "Bobot jenis", "v": 1, "u": "g/cm3"}, {"k": "g", "l": "Percepatan gravitasi", "v": 981, "u": "cm/s2"}], "langkah": [], "hasil": {"l": "Tegangan", "f": "r*h*d*g/2", "u": "dyne/cm", "catatan": "Sudut kontak dianggap nol."}, "contoh": [{"nama": "h = 3", "nilai": {"h": 3}}]}
```

Kemampuan cairan menyebar pada padatan digambarkan dengan **sudut kontak**, yaitu sudut antara permukaan padat dan garis singgung tetesan. Sudut mendekati nol berarti cairan menyebar penuh. Sudut lebih dari 90 derajat berarti cairan menggulung dan padatan sukar terbasahi.

```visual
{"id": "basah", "jenis": "skema", "judul": "Pembasahan", "panel": [{"judul": "Membasahi", "svg": "<svg viewBox=\"0 0 360 226\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Permukaan padat.\"><rect x=\"20\" y=\"180\" width=\"320\" height=\"12\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Sudut kontak kecil: cairan menyebar.\"><ellipse cx=\"180\" cy=\"167\" rx=\"90\" ry=\"22\" fill=\"var(--surface)\" stroke=\"var(--green)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"215.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tetesan</text></svg>", "tab": "Membasahi", "nada": "good", "butir": ["Sudut kecil"]}, {"judul": "Sedang", "svg": "<svg viewBox=\"0 0 360 226\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Permukaan padat.\"><rect x=\"20\" y=\"180\" width=\"320\" height=\"12\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Sudut kontak sedang.\"><ellipse cx=\"180\" cy=\"156\" rx=\"60\" ry=\"45\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"215.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tetesan</text></svg>", "tab": "Sedang", "nada": "info", "butir": ["Sebagian"]}, {"judul": "Sukar basah", "svg": "<svg viewBox=\"0 0 360 226\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Permukaan padat.\"><rect x=\"20\" y=\"180\" width=\"320\" height=\"12\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Sudut kontak besar: cairan menggulung.\"><ellipse cx=\"180\" cy=\"143\" rx=\"40\" ry=\"70\" fill=\"var(--surface)\" stroke=\"var(--amber)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"215.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tetesan</text></svg>", "tab": "Sukar", "nada": "bad", "butir": ["Sudut besar"]}]}
```

Serbuk hidrofobik terperangkap udara di permukaannya sehingga mengapung. Untuk membasahinya dipakai **pembasah**, yaitu surfaktan berkadar rendah atau cairan seperti gliserin dan propilen glikol, yang menurunkan sudut kontak dan mengusir udara. Cara meracik yang baik adalah membuat serbuk menjadi pasta dengan sedikit pembasah dulu, baru ditambah pembawa sedikit demi sedikit.

Peristiwa yang sama terjadi pada tablet. Cairan harus merembes ke pori tablet sebelum penghancur bekerja. Pelicin hidrofobik yang terlalu banyak memperbesar sudut kontak sehingga tablet lambat hancur.

Tegangan antarmuka juga menjelaskan mengapa minyak dan air cepat memisah setelah dikocok. Mengocok memecah minyak menjadi butiran kecil, sehingga luas batas antarfase bertambah berkali lipat. Penambahan luas itu memerlukan energi, dan sistem cenderung melepaskannya kembali dengan menyatukan butiran. Menurunkan tegangan antarmuka mengurangi energi yang tersimpan sehingga butiran lebih mudah dibuat dan tidak secepat itu bergabung. Namun penurunan tegangan saja belum cukup; diperlukan juga lapisan penghalang di sekitar butiran agar emulsi bertahan lama.

Contoh lain adalah tetesan obat. Ukuran tetes dari sebuah pipet bergantung pada tegangan permukaan cairan dan diameter ujung pipet. Cairan beralkohol mempunyai tegangan lebih rendah daripada air sehingga tetesnya lebih kecil, artinya jumlah tetes per mililiter lebih banyak. Karena itu penetes bawaan suatu produk tidak boleh ditukar dengan penetes lain bila dosisnya dinyatakan dalam tetes.

## Surfaktan dan HLB

**Surfaktan** berkumpul di antarmuka dengan bagian hidrofilik di air dan bagian lipofilik di minyak atau udara. Dengan begitu ia menurunkan tegangan antarmuka. Kegunaannya bergantung pada keseimbangan dua bagian itu, yang dinyatakan sebagai **HLB**, singkatan dari hydrophile-lipophile balance. Nilai rendah berarti cenderung lipofilik, nilai tinggi cenderung hidrofilik.

```visual
{"id": "hlb_skala", "jenis": "zona", "judul": "Rentang HLB dan kegunaan", "zona": [{"t": "3 sampai 6", "sub": "emulgator air dalam minyak", "nada": "info", "butir": ["larut minyak"]}, {"t": "8 sampai 18", "sub": "emulgator minyak dalam air", "nada": "good", "butir": ["larut atau terdispersi air"]}, {"t": "13 sampai 15", "sub": "detergen", "nada": "warn", "butir": ["pencuci"]}, {"t": "15 ke atas", "sub": "penolong kelarutan", "nada": "warn", "butir": ["solubilisator"]}]}
```

Untuk emulsi, minyak tertentu mempunyai **HLB butuhan**, yaitu nilai emulgator yang memberi emulsi paling stabil. Nilai itu dicapai dengan mencampur dua surfaktan, satu rendah dan satu tinggi. HLB campuran adalah rata-rata berbobot menurut fraksi massa masing-masing.

```visual
{"id": "hlb_camp", "jenis": "kalkulator", "judul": "HLB campuran dua surfaktan", "input": [{"k": "a", "l": "Fraksi surfaktan A", "v": 0.6, "u": ""}, {"k": "ha", "l": "HLB A", "v": 15, "u": ""}, {"k": "hb", "l": "HLB B", "v": 4.3, "u": ""}], "langkah": [], "hasil": {"l": "HLB campuran", "f": "a*ha+(1-a)*hb", "u": "", "catatan": "Rata-rata berbobot menurut fraksi massa."}, "contoh": [{"nama": "Fraksi 0,3", "nilai": {"a": 0.3}}]}
```

Bila sasaran sudah diketahui, fraksi surfaktan hidrofilik dihitung dari selisih sasaran dengan HLB rendah, dibagi selisih kedua HLB. Fraksi itu lalu dikalikan dengan jumlah total emulgator yang ditetapkan formula.

```visual
{"id": "hlb_fraksi", "jenis": "kalkulator", "judul": "Fraksi A untuk HLB sasaran", "input": [{"k": "t", "l": "HLB sasaran", "v": 12, "u": ""}, {"k": "ha", "l": "HLB A", "v": 15, "u": ""}, {"k": "hb", "l": "HLB B", "v": 4.3, "u": ""}], "langkah": [], "hasil": {"l": "Fraksi A", "f": "(t-hb)/(ha-hb)", "u": "", "catatan": "Fraksi B sama dengan satu dikurangi fraksi A."}, "contoh": [{"nama": "Sasaran 10", "nilai": {"t": 10}}]}
```

Contoh: emulgator total 5 g, diperlukan HLB 12 dari surfaktan ber-HLB 15 dan 4,3. Fraksi yang ber-HLB 15 sekitar 0,72, sehingga ditimbang kira-kira 3,6 g dan 1,4 g. Bila minyak terdiri atas beberapa jenis, HLB butuhan campuran juga dihitung sebagai rata-rata berbobot dari HLB butuhan tiap minyak.

```visual
{"id": "emulsi_lapis", "jenis": "skema", "judul": "Surfaktan di batas minyak-air", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 178\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Fase luar pada emulsi minyak dalam air.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">fase air</text></g><g data-tip=\"Menurunkan tegangan antarmuka dan menghalangi penggabungan.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lapisan surfaktan</text></g><g data-tip=\"Fase terdispersi.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tetes minyak</text></g><text x=\"180\" y=\"166.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap lapisan</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap lapisan"]}, {"judul": "Lapisan", "svg": "<svg viewBox=\"0 0 360 178\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Fase luar pada emulsi minyak dalam air.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">fase air</text></g><g data-tip=\"Menurunkan tegangan antarmuka dan menghalangi penggabungan.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lapisan surfaktan</text></g><g data-tip=\"Fase terdispersi.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">tetes minyak</text></g><text x=\"180\" y=\"166.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">lapisan surfaktan</text></svg>", "tab": "Film", "nada": "good", "butir": ["Penstabil"]}]}
```

Campuran dua emulgator sering memberi lapisan antarmuka yang lebih rapat daripada satu emulgator dengan HLB sama. Lapisan itu menghalangi tetes bergabung, yang disebut **koalesensi**. HLB hanya memberi arah, sedangkan stabilitas nyata tetap diuji dengan penyimpanan.

Bila fase luar adalah air, emulsinya tipe minyak dalam air: mudah diencerkan air, mudah dicuci, dan menghantar listrik. Tipe air dalam minyak terasa lebih berminyak dan sukar dicuci. Kelarutan emulgator umumnya menentukan fase luar, yaitu fase tempat ia lebih larut.

```visual
{"id": "tipe_emulsi", "jenis": "banding", "judul": "Dua tipe emulsi", "baris": ["Fase luar", "Uji sederhana", "Kesan di kulit"], "panel": [{"judul": "Minyak dalam air", "nilai": ["air", "mudah diencerkan air", "ringan, mudah dicuci"], "nada": "good"}, {"judul": "Air dalam minyak", "nilai": ["minyak", "tidak bercampur dengan air", "berminyak, menutup"], "nada": "info"}]}
```

Surfaktan juga menimbulkan busa karena menstabilkan lapisan tipis cairan di sekitar gelembung udara. Busa mengganggu pengukuran volume dan pengisian, sehingga pengadukan diusahakan tidak terlalu keras.

Ada tiga golongan emulgator yang lazim. Surfaktan sintetis seperti polisorbat dan ester sorbitan membentuk lapisan tunggal yang tipis. Bahan alam seperti gom akasia membentuk lapisan tebal dan kuat di sekitar tetes. Padatan halus seperti bentonit dapat berkumpul di antarmuka dan menjadi penghalang mekanis. Pemilihan ditentukan oleh rute pemakaian: emulsi yang diminum memerlukan bahan yang aman ditelan dan tidak terlalu pahit, sedangkan krim memerlukan bahan yang lembut di kulit.

Cara mengenali tipe emulsi sederhana. Bila setetes emulsi mudah tercampur ketika ditambah air, air adalah fase luarnya. Pewarna yang larut air akan menyebar merata pada tipe minyak dalam air, sedangkan pada tipe sebaliknya hanya tampak titik-titik. Larutan dengan air sebagai fase luar juga menghantarkan arus listrik lebih baik.

## Adsorpsi

**Adsorpsi** adalah menempelnya molekul pada permukaan, berbeda dari absorpsi yang berarti masuk ke dalam. **Adsorpsi fisik** memakai gaya lemah, dapat dibalik, dan bisa membentuk banyak lapisan. **Adsorpsi kimia** membentuk ikatan kimia, lebih sulit dibalik, dan terbatas satu lapisan.

```visual
{"id": "adsorpsi", "jenis": "banding", "judul": "Adsorpsi fisik dan kimia", "baris": ["Ikatan", "Sifat"], "panel": [{"judul": "Fisik", "nilai": ["gaya van der Waals", "bolak-balik, bisa berlapis"], "nada": "good"}, {"judul": "Kimia", "nilai": ["ikatan kimia", "sulit dibalik, satu lapis"], "nada": "warn"}]}
```

Jumlah yang menempel pada suhu tetap terhadap kadar bebas disebut **isoterm**. Model **Langmuir** menganggap tempat tempel terbatas sehingga kurva mendatar saat penuh. Model **Freundlich** bersifat empiris dan cocok untuk permukaan yang tidak seragam.

```visual
{"id": "isoterm", "jenis": "kurva", "judul": "Dua bentuk isoterm", "kualitatif": true, "x": {"min": 0, "max": 10, "label": "Kadar zat bebas"}, "y": {"min": 0, "max": 100, "label": "Zat terserap"}, "seri": [{"nama": "Langmuir (jenuh)", "nada": "good", "titik": [[0, 0], [1, 45], [2, 65], [4, 80], [7, 88], [10, 91]]}, {"nama": "Freundlich (terus naik)", "nada": "info", "titik": [[0, 0], [1, 30], [2, 43], [4, 60], [7, 78], [10, 93]]}]}
```

Adsorpsi dimanfaatkan dan juga diwaspadai. **Arang aktif** mempunyai permukaan sangat luas sehingga mengikat banyak racun di saluran cerna bila diberikan cukup dini. Ia tidak mengikat semua zat dengan baik, misalnya logam dan alkohol. Di sisi lain, adsorben seperti sebagian antasida dapat mengikat obat lain dan menurunkan penyerapannya. Wadah, saringan, atau selang juga dapat mengadsorpsi zat berdosis kecil sehingga jumlah yang sampai ke pasien berkurang.

```visual
{"id": "arang", "jenis": "alur", "judul": "Arang aktif pada keracunan", "langkah": [{"t": "Racun di lambung", "d": "masih belum terserap", "nada": "warn"}, {"t": "Arang diberikan", "d": "permukaan sangat luas", "nada": "info"}, {"t": "Racun menempel", "d": "adsorpsi fisik", "nada": "info"}, {"t": "Ikut keluar", "d": "penyerapan berkurang", "nada": "good"}]}
```

Jumlah zat yang teradsorpsi bergantung pada luas permukaan, sifat kimia permukaan, sifat zat, pH, suhu, dan waktu kontak. Zat dalam bentuk tak terion umumnya lebih kuat menempel pada arang daripada bentuk terionnya, sehingga pH berpengaruh. Adsorben yang halus dan berpori punya luas jauh lebih besar daripada yang dapat diperkirakan dari ukurannya. Di laboratorium, isoterm dibuat dengan mengocok sejumlah adsorben bersama larutan berbagai kadar, lalu mengukur zat yang tersisa setelah seimbang; selisihnya adalah yang menempel.

Kolom kromatografi memakai prinsip yang sama untuk memisahkan campuran: zat yang menempel lebih kuat pada fase diam keluar lebih lambat.

## Sistem koloid

**Koloid** adalah dispersi dengan ukuran partikel kira-kira 1 nanometer sampai 1 mikrometer. Partikelnya tidak terlihat mata dan tidak segera mengendap, tetapi cukup besar untuk menghamburkan cahaya. Berkas cahaya yang tampak saat melewati koloid disebut **efek Tyndall**. Partikelnya juga bergerak acak akibat tumbukan molekul pelarut, yaitu **gerak Brown**.

```visual
{"id": "koloid_jenis", "jenis": "banding", "judul": "Tiga golongan koloid", "baris": ["Sifat", "Contoh"], "panel": [{"judul": "Liofil", "nilai": ["suka pelarut, mudah dibuat, stabil", "akasia, gelatin"], "nada": "good"}, {"judul": "Liofob", "nilai": ["tidak suka pelarut, peka elektrolit", "emas, belerang"], "nada": "warn"}, {"judul": "Asosiasi", "nilai": ["misel di atas KMK", "surfaktan"], "nada": "info"}]}
```

Koloid **liofil** menyukai pelarutnya, mudah dibuat hanya dengan mendispersikan bahan, dan relatif tahan terhadap elektrolit. Koloid **liofob** tidak menyukai pelarut dan dipertahankan terutama oleh muatan listrik. Koloid **asosiasi** terbentuk dari misel surfaktan.

Partikel bermuatan dikelilingi ion berlawanan. Potensial pada bidang geser disebut **potensial zeta**. Bila besarnya cukup tinggi, partikel saling tolak dan dispersi stabil. Bila mendekati nol, gaya tarik menang dan partikel bergabung.

```visual
{"id": "zeta_kurva", "jenis": "kurva", "judul": "Potensial zeta dan kecenderungan bergabung", "kualitatif": true, "x": {"min": 0, "max": 60, "label": "Besar potensial zeta (mV)"}, "y": {"min": 0, "max": 100, "label": "Risiko bergabung"}, "seri": [{"nama": "gambaran umum", "nada": "warn", "titik": [[0, 95], [10, 85], [20, 55], [30, 25], [45, 10], [60, 5]]}]}
```

Elektrolit menipiskan lapisan ion sehingga koloid liofob mudah menggumpal. Menurut aturan **Schulze-Hardy**, daya gumpal ion berlawanan muatan naik tajam dengan besar muatannya. Koloid hidrofil yang ditambahkan dapat menyelubungi partikel liofob dan melindunginya.

```visual
{"id": "stabil", "jenis": "pohon", "judul": "Algoritma: koloid menggumpal", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Ditambahkan elektrolit?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Lapisan listrik menipis", "alasan": "Kurangi elektrolit atau beri pelindung hidrofil.", "nada": "warn"}, "c": {"tanya": "pH berubah?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Muatan permukaan berkurang", "alasan": "Kembalikan pH yang memberi muatan cukup.", "nada": "info"}, "e": {"hasil": "Periksa suhu dan pencemaran", "alasan": "Cari pemicu lain sebelum mengganti formula.", "nada": "info"}}}
```

Pada suspensi kasar, kecepatan mengendap digambarkan hukum **Stokes**: sebanding dengan kuadrat diameter partikel dan selisih bobot jenis, serta berbanding terbalik dengan viskositas pembawa. Memperkecil diameter adalah cara paling kuat memperlambat pengendapan.

```visual
{"id": "stokes", "jenis": "kalkulator", "judul": "Laju endap menurut Stokes", "input": [{"k": "d", "l": "Diameter partikel", "v": 10, "u": "um"}, {"k": "dr", "l": "Selisih bobot jenis", "v": 0.5, "u": "g/cm3"}, {"k": "e", "l": "Viskositas", "v": 1, "u": "cP"}], "langkah": [], "hasil": {"l": "Kecepatan", "f": "pow(d,2)*dr*9.81/(18*e)/1000", "u": "mm/s", "catatan": "Berlaku untuk partikel bulat yang tidak saling mengganggu."}, "contoh": [{"nama": "d = 5", "nilai": {"d": 5}}]}
```

Dua keadaan penting pada suspensi adalah **flokulasi** dan **deflokulasi**. Pada sistem terflokulasi, partikel bergabung longgar membentuk gumpalan berpori yang cepat turun tetapi endapannya tebal dan mudah disebarkan kembali. Pada sistem terdeflokulasi, partikel terpisah satu per satu, turun lambat, dan cairan atas tetap keruh lama, tetapi endapan akhirnya padat dan sukar disebarkan. Formulator sering memilih flokulasi terkendali: cukup longgar untuk mudah dikocok, tidak terlalu cepat memisah. Elektrolit atau polimer dalam jumlah yang dihitung dipakai untuk mencapai keadaan itu, lalu hasilnya dinilai dari perbandingan tinggi endapan terhadap tinggi seluruh suspensi.

## Aliran Newton dan non-Newton

**Viskositas** adalah hambatan cairan untuk mengalir. Pada cairan **Newton**, laju geser sebanding dengan tegangan geser sehingga viskositasnya tetap. Air, etanol, dan gliserin termasuk golongan ini.

```visual
{"id": "newton", "jenis": "kalkulator", "judul": "Viskositas cairan Newton", "input": [{"k": "f", "l": "Tegangan geser", "v": 20, "u": "dyne/cm2"}, {"k": "g", "l": "Laju geser", "v": 10, "u": "per detik"}], "langkah": [], "hasil": {"l": "Viskositas", "f": "f/g", "u": "poise", "catatan": "Tetap pada berbagai laju geser."}, "contoh": [{"nama": "F = 50", "nilai": {"f": 50}}]}
```

Banyak sediaan farmasi bersifat **non-Newton**: viskositasnya berubah menurut laju geser. Aliran **plastis** baru mulai bila tegangan melewati **nilai luluh**. Aliran **pseudoplastis** menjadi makin encer saat digeser lebih cepat, khas larutan polimer. Aliran **dilatan** menjadi makin kental saat digeser lebih cepat, terjadi pada suspensi sangat pekat.

```visual
{"id": "kurva_aliran", "jenis": "kurva", "judul": "Empat pola aliran", "kualitatif": true, "x": {"min": 0, "max": 10, "label": "Tegangan geser"}, "y": {"min": 0, "max": 100, "label": "Laju geser"}, "seri": [{"nama": "Newton", "nada": "info", "titik": [[0, 0], [5, 40], [10, 80]]}, {"nama": "plastis (ada nilai luluh)", "nada": "warn", "titik": [[0, 0], [3, 1], [5, 18], [8, 55], [10, 80]]}, {"nama": "pseudoplastis", "nada": "good", "titik": [[0, 0], [3, 8], [6, 30], [8, 58], [10, 98]]}, {"nama": "dilatan", "nada": "bad", "titik": [[0, 0], [3, 30], [6, 45], [8, 52], [10, 56]]}]}
```

```visual
{"id": "aliran_pilih", "jenis": "pohon", "judul": "Algoritma: mengenali pola aliran", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Viskositas tetap saat laju geser berubah?", "opsi": [{"t": "Ya", "ke": "n"}, {"t": "Tidak", "ke": "b"}]}, "n": {"hasil": "Newton", "alasan": "Contoh air dan gliserin murni.", "nada": "good"}, "b": {"tanya": "Perlu tegangan minimum untuk mulai mengalir?", "opsi": [{"t": "Ya", "ke": "p"}, {"t": "Tidak", "ke": "c"}]}, "p": {"hasil": "Plastis", "alasan": "Contoh suspensi terflokulasi pekat.", "nada": "info"}, "c": {"tanya": "Makin cepat diaduk makin encer?", "opsi": [{"t": "Ya", "ke": "s"}, {"t": "Tidak", "ke": "d"}]}, "s": {"hasil": "Pseudoplastis", "alasan": "Contoh larutan polimer.", "nada": "good"}, "d": {"hasil": "Dilatan", "alasan": "Contoh suspensi sangat pekat yang terdeflokulasi.", "nada": "warn"}}}
```

Pola pseudoplastis disukai untuk suspensi: kental saat diam sehingga partikel lambat mengendap, encer saat dikocok dan dituang. Pola dilatan menyulitkan mesin karena campuran dapat mengeras saat diaduk cepat.

Viskositas sebagian besar cairan turun saat suhu naik. Karena itu pengukuran selalu mencantumkan suhu. Viskometer kapiler cocok untuk cairan Newton, sedangkan viskometer rotasi dapat mengukur pada berbagai laju geser sehingga sesuai untuk sistem non-Newton.

Laju geser berbeda pada setiap tahap pemakaian. Selama disimpan hampir nol, saat dituang sedang, saat dikocok, dipompa, atau disuntikkan lewat jarum sangat tinggi. Sediaan yang baik dirancang agar viskositasnya sesuai pada tiap keadaan itu. Larutan kental untuk mata bertahan lebih lama di permukaan, tetapi menipis ketika berkedip sehingga tidak terasa mengganjal. Gel yang harus disuntikkan perlu cukup encer di bawah tekanan jarum lalu mengental kembali di jaringan.

## Tiksotropi dan viskositas

**Tiksotropi** adalah penurunan viskositas akibat geseran yang pulih secara perlahan saat didiamkan. Pada grafik, kurva naik dan kurva turun tidak berimpit dan membentuk celah yang disebut **lengkung histeresis**. Luas celah menggambarkan banyaknya struktur yang pecah.

```visual
{"id": "tikso", "jenis": "tahap", "judul": "Tiksotropi dalam botol", "tahap": [{"label": "1", "judul": "Diam: kental seperti gel", "nada": "info", "butir": ["partikel tertahan"]}, {"label": "2", "judul": "Dikocok: struktur pecah", "nada": "warn", "butir": ["menjadi encer"]}, {"label": "3", "judul": "Dituang: mudah mengalir", "nada": "good", "butir": ["dosis terukur"]}, {"label": "4", "judul": "Diam lagi: pulih", "nada": "info", "butir": ["pelan-pelan"]}]}
```

Suspensi tiksotropik menguntungkan: di rak ia menahan partikel, setelah dikocok mudah dituang, dan kembali mengental sehingga tidak cepat mengendap. Salep dan krim juga memanfaatkan pola serupa agar mudah dioles tetapi tidak meleleh dari kulit.

Kebalikannya, **antitiksotropi** atau rheopeksi, ialah naiknya kekentalan selama digeser. Gejala ini jarang, tetapi perlu dikenali bila sediaan mengental setelah diaduk lama.

```visual
{"id": "pasangan", "jenis": "pasangan", "judul": "Pasangkan istilah dan artinya", "pasangan": [{"a": "Nilai luluh", "b": "tegangan minimum untuk mulai mengalir"}, {"a": "Sudut kontak", "b": "ukuran kemampuan membasahi"}, {"a": "Efek Tyndall", "b": "hamburan cahaya oleh koloid"}, {"a": "Gerak Brown", "b": "gerak acak partikel halus"}, {"a": "Koalesensi", "b": "penggabungan tetes menjadi lebih besar"}]}
```

Bahan pengental seperti derivat selulosa, gom, dan tanah liat mengatur reologi. Jumlah berlebih membuat sediaan sukar dituang atau disuntikkan, jumlah kurang membuat partikel cepat mengendap. Uji reologi membantu memastikan bets baru berperilaku sama dengan bets sebelumnya, dan perubahan viskositas selama penyimpanan menjadi tanda dini ketidakstabilan.

> [!klinis] Kembali ke serbuk yang mengapung
> Serbuknya hidrofobik. Basahi dengan sedikit pembasah sampai menjadi pasta, baru tambahkan pembawa. Tambahkan bahan pensuspensi agar endapan tidak memadat dan dapat disebarkan kembali.

> [!warning] HLB bukan jaminan
> HLB yang tepat membantu memilih emulgator, tetapi kestabilan tetap harus dibuktikan lewat pengamatan selama penyimpanan.

> [!tip] Ingat pola
> Pseudoplastis: makin diaduk makin encer. Dilatan: makin diaduk makin kental.

Saat mengukur reologi, riwayat geser sampel harus disamakan. Sampel yang baru diaduk akan memberi angka lebih rendah daripada sampel yang sudah lama diam, sehingga waktu istirahat, suhu, spindel, dan kecepatan putar dicatat bersama hasilnya. Tanpa keterangan itu, dua angka viskositas tidak bisa dibandingkan secara adil.

Semua sifat yang dibahas di bab ini saling terkait dalam satu botol. Pembasah menentukan apakah serbuk dapat tersebar, ukuran partikel dan kekentalan menentukan seberapa cepat ia turun, muatan permukaan menentukan bentuk endapannya, dan pola aliran menentukan apakah pasien bisa menuang dosis yang sama setiap kali. Mengubah satu bahan sering menggeser sifat lain. Pengental tambahan memang memperlambat endapan, tetapi juga menyulitkan pengocokan ulang; elektrolit untuk flokulasi dapat mengganggu pengental yang bermuatan. Karena itu perubahan formula diuji sebagai satu kesatuan, bukan bahan per bahan, dan hasilnya diamati selama beberapa waktu, bukan hanya pada hari pembuatan.

Pengamatan sederhana yang berguna adalah tinggi endapan dalam tabung berskala, jumlah kocokan yang diperlukan untuk menyebarkannya kembali, rupa tetes saat dituang, serta ada tidaknya gumpalan atau lapisan minyak. Bila hasilnya berubah dari minggu ke minggu, formula belum stabil walaupun pada awalnya tampak baik.

## Sudut Dokter

Sediaan yang harus dikocok akan memberi dosis keliru bila tidak dikocok. Sebutkan hal ini saat meresepkan suspensi, terutama obat antikejang. Arang aktif hanya berguna untuk sebagian zat dan waktu yang tepat, serta berisiko bila kesadaran pasien menurun tanpa jalan napas yang terlindungi. Antasida dan adsorben dapat mengurangi penyerapan obat lain.

Perlu diingat pula bahwa pasien menilai sediaan dari rasa dan kemudahan pakainya. Suspensi yang terlalu kental tertinggal di sendok, krim yang terlalu encer mengalir dari kulit, dan emulsi yang memisah dianggap rusak. Keluhan semacam itu layak ditanyakan saat kontrol karena sering menjadi alasan obat tidak dipakai sampai selesai, dan dapat dijawab dengan memilih sediaan lain bersama apoteker.

## Sudut Apoteker

Apoteker memilih pembasah, emulgator, dan pengental, serta memeriksa hasilnya dari rupa, keseragaman, dan kemudahan disebarkan kembali. Saat konseling, apoteker memastikan pasien mengocok botol dengan benar. Saat meninjau resep, ia memperhatikan obat yang berisiko terikat adsorben dan menyarankan jarak minum.

## Pola kasus high-yield {highyield}

- Air: tegangan permukaan tinggi.
- Sudut kontak besar: sukar basah.
- HLB 3-6: air dalam minyak; 8-18: minyak dalam air.
- Langmuir mendatar, satu lapis.
- Potensial zeta kecil: mudah menggumpal.
- Stokes: diameter kuadrat.
- Pseudoplastis encer saat digeser; dilatan sebaliknya.
- Tiksotropi: pulih perlahan.

## Flashcard {kartu}

- [tegangan permukaan] Apa arti tegangan permukaan pada suatu cairan? :: Gaya per panjang di permukaan
- [tegangan permukaan] Berapa kira-kira tegangan permukaan air suhu ruang? :: Sekitar 72 dyne/cm
- [tegangan permukaan] Bagaimana pengaruh suhu pada tegangan permukaan cairan? :: Turun bila suhu naik
- [tegangan permukaan] Apa arti sudut kontak yang sangat besar? :: Padatan sukar terbasahi
- [tegangan permukaan] Sebutkan contoh cairan pembasah untuk serbuk hidrofobik! :: Gliserin atau propilen glikol
- [tegangan permukaan] Apa fungsi utama pembasah pada suatu suspensi? :: Mengusir udara dan membasahi
- [surfaktan dan HLB] Apa kepanjangan dari singkatan HLB pada surfaktan? :: Hydrophile-lipophile balance
- [surfaktan dan HLB] Berapa rentang HLB emulgator air dalam minyak? :: Sekitar 3 sampai 6
- [surfaktan dan HLB] Berapa rentang HLB emulgator minyak dalam air? :: Sekitar 8 sampai 18
- [surfaktan dan HLB] Bagaimana cara menghitung HLB campuran dua surfaktan? :: Rata-rata berbobot menurut fraksi
- [surfaktan dan HLB] Apa nama penggabungan tetes emulsi menjadi besar? :: Koalesensi
- [surfaktan dan HLB] Apa yang biasanya menentukan fase luar suatu emulsi? :: Kelarutan emulgator
- [adsorpsi] Apa beda arti adsorpsi dan absorpsi itu? :: Menempel permukaan versus masuk
- [adsorpsi] Apa gaya yang bekerja pada adsorpsi fisik? :: Gaya lemah van der Waals
- [adsorpsi] Berapa lapisan yang terbentuk pada adsorpsi kimia? :: Satu lapisan
- [adsorpsi] Model isoterm mana yang mendatar saat jenuh? :: Langmuir
- [adsorpsi] Sebutkan contoh adsorben untuk penanganan keracunan! :: Arang aktif
- [adsorpsi] Sebutkan zat yang kurang terikat oleh arang aktif! :: Logam dan alkohol
- [sistem koloid] Berapa kisaran ukuran partikel dalam sistem koloid? :: Sekitar 1 nm sampai 1 µm
- [sistem koloid] Apa nama hamburan cahaya oleh partikel koloid? :: Efek Tyndall
- [sistem koloid] Apa nama gerak acak partikel sangat halus? :: Gerak Brown
- [sistem koloid] Sebutkan tiga golongan koloid menurut afinitas pelarutnya! :: Liofil, liofob, asosiasi
- [sistem koloid] Apa arti potensial zeta yang mendekati nol? :: Partikel mudah bergabung
- [sistem koloid] Aturan apa yang menjelaskan daya gumpal ion? :: Schulze-Hardy
- [sistem koloid] Bagaimana pengaruh diameter pada laju endap Stokes? :: Sebanding kuadrat diameter
- [aliran Newton dan non-Newton] Apa ciri utama cairan yang bersifat Newton? :: Viskositas tetap terhadap geser
- [aliran Newton dan non-Newton] Apa arti nilai luluh pada aliran plastis? :: Tegangan minimum untuk mengalir
- [aliran Newton dan non-Newton] Apa perilaku cairan pseudoplastis saat digeser cepat? :: Menjadi makin encer
- [aliran Newton dan non-Newton] Apa perilaku cairan dilatan saat digeser cepat? :: Menjadi makin kental
- [aliran Newton dan non-Newton] Pola aliran apa yang khas larutan polimer? :: Pseudoplastis
- [aliran Newton dan non-Newton] Viskometer apa untuk sistem non-Newton itu? :: Viskometer rotasi
- [tiksotropi dan viskositas] Apa arti tiksotropi pada suatu sediaan? :: Encer digeser, pulih perlahan
- [tiksotropi dan viskositas] Apa nama celah kurva naik dan turun? :: Lengkung histeresis
- [tiksotropi dan viskositas] Apa arti antitiksotropi pada suatu sistem? :: Mengental selama digeser
- [tiksotropi dan viskositas] Bagaimana umumnya viskositas cairan saat dipanaskan? :: Menurun
- [tiksotropi dan viskositas] Apa keuntungan suspensi tiksotropik bagi pasien? :: Awet tersebar, mudah dituang
- [sistem koloid] Apa fungsi koloid pelindung pada dispersi liofob? :: Menyelubungi agar tak menggumpal
- [adsorpsi] Apa risiko adsorben terhadap obat lain? :: Penyerapan obat menurun
- [surfaktan dan HLB] Apa ciri emulsi minyak dalam air? :: Mudah dicuci dengan air
- [aliran Newton dan non-Newton] Sebutkan tiga contoh cairan bersifat Newton! :: Air, etanol, gliserin
