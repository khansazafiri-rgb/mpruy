<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menentukan uji mikrobiologi yang wajib menurut jenis sediaan.
- Menghitung angka lempeng total dan memahami media serta inkubasinya.
- Menjelaskan pencarian mikroba tertentu.
- Menjelaskan uji sterilitas dan endotoksin beserta batasnya.
- Membuktikan kesesuaian metode terhadap daya hambat sediaan.

## Kasus pembuka

Sebuah pabrik meluncurkan sirup batuk berpengawet. Analis menguji angka lempeng total dan mendapat nol koloni pada semua cawan. Manajer produksi senang dan ingin segera melepas bets. Apoteker penanggung jawab mutu meminta satu percobaan tambahan: sejumlah kecil kuman sengaja dimasukkan ke dalam sirup, lalu diuji dengan cara yang sama. Ternyata kuman itu pun tidak tumbuh.

Apa arti temuan ini? Mengapa angka nol tadi tidak boleh dipercaya?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Mutu mikrobiologi sediaan", "d": "menurut risiko", "anak": [{"t": "Non steril", "d": "dibatasi", "anak": [{"t": "ALT"}, {"t": "kapang khamir"}]}, {"t": "Spesifik", "d": "harus tidak ada", "anak": [{"t": "E. coli"}]}, {"t": "Steril", "d": "tanpa kuman", "anak": [{"t": "Sterilitas"}]}, {"t": "Pirogen", "d": "endotoksin", "anak": [{"t": "LAL"}]}, {"t": "Metode", "d": "kesesuaian", "anak": [{"t": "Netralisasi"}]}]}}
```

Tidak semua obat harus bebas sama sekali dari mikroba. Yang disuntikkan, diteteskan ke mata, atau ditanam harus **steril**. Yang diminum atau dioleskan boleh mengandung sedikit mikroba asalkan di bawah batas dan tidak mengandung jenis berbahaya tertentu. Tambahan yang khusus untuk sediaan parenteral adalah pengujian **endotoksin**, sisa dinding bakteri Gram negatif yang menimbulkan demam.

```visual
{"id": "wajib", "jenis": "banding", "judul": "Persyaratan menurut jenis sediaan", "baris": ["Uji utama", "Sasaran"], "panel": [{"judul": "Steril (suntik, mata)", "nilai": ["sterilitas, endotoksin", "bebas kuman"], "nada": "bad"}, {"judul": "Oral", "nilai": ["ALT, kapang khamir, E. coli", "di bawah batas"], "nada": "info"}, {"judul": "Topikal", "nilai": ["ALT, S. aureus, Pseudomonas", "di bawah batas"], "nada": "warn"}, {"judul": "Bahan alam", "nilai": ["batas khusus, Salmonella", "ketat pada patogen"], "nada": "warn"}]}
```

Pengujian mikrobiologi berbeda dari pengujian kimia karena yang dicari adalah makhluk hidup yang tersebar tidak merata, dapat bertambah, atau dapat tertekan oleh isi sediaan itu sendiri. Itulah sebabnya cara mengambil contoh, kebersihan ruang uji, dan bukti bahwa metode sanggup menemukan kuman sama pentingnya dengan angka yang keluar.

Contoh uji diambil dari beberapa wadah dan beberapa bagian bets sesuai rencana yang tertulis. Wadah dibuka dengan teknik aseptik, dan bahan yang tidak larut air diolah dengan pengemulsi agar kuman di dalamnya terbagi rata. Contoh yang dibiarkan lama sebelum diuji dapat berubah jumlah kumannya, sehingga penyimpanan sementara dan batas waktunya juga diatur.

Rencana pengujian sebuah sediaan disusun sejak tahap pengembangan. Tim menentukan rute pemakaian, siapa pasiennya, apakah bahan bakunya berisiko membawa kuman, seberapa banyak air bebas di dalamnya, dan apakah ada pengawet. Jawaban-jawaban itu menentukan uji apa yang wajib, seberapa sering dilakukan, dan batas mana yang dipakai. Sediaan kering seperti tablet hampir tidak memungkinkan kuman tumbuh, sedangkan sediaan berair yang dipakai berulang memberi kesempatan besar.

Pemakaian ulang menambah lapisan risiko. Botol tetes, krim dalam pot, dan sirup dalam botol besar berkali-kali bersentuhan dengan tangan, sendok, atau mata. Karena itu selain uji jumlah, sediaan semacam ini memerlukan bukti bahwa pengawetnya sanggup membunuh kuman yang masuk kemudian, yang disebut uji efektivitas pengawet.

Satu gagasan mengikat semua uji di bab ini: hasil negatif hanya bernilai sebesar kemampuan cara itu untuk menemukan sesuatu. Cawan kosong, media jernih, dan reaksi yang tidak menggumpal dapat berarti bersih, tetapi dapat juga berarti kumannya tertekan, contohnya salah, atau pereaksinya lemah. Karena itu setiap uji ditemani pembanding yang menunjukkan bahwa cara itu bekerja pada hari tersebut.

Gagasan kedua: cemaran jarang tersebar merata. Satu botol dari ribuan bisa saja tercemar sementara yang lain bersih. Pengujian contoh memberi gambaran, bukan kepastian, sehingga mutu dibangun sejak bahan baku, air, ruangan, peralatan, dan orang, kemudian diperiksa di akhir.

## Jumlah mikroba total

**Angka lempeng total** (ALT) menghitung bakteri aerob, sedangkan **angka kapang dan khamir** menghitung jamur. Hasil dinyatakan sebagai **CFU**, satuan pembentuk koloni, per gram atau per mililiter. Satu koloni belum tentu berasal dari satu sel; gumpalan sel tetap dihitung satu, sehingga istilah yang dipakai adalah satuan pembentuk koloni, bukan jumlah sel.

```visual
{"id": "alt", "jenis": "skema", "judul": "Jalan hitungan mikroba total: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"ditimbang dan diencerkan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sampel</text></g><g data-tip=\"tuang atau saring\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tanam</text></g><g data-tip=\"CFU per gram\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hitung</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga langkah"]}, {"judul": "Sampel", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"ditimbang dan diencerkan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sampel</text></g><g data-tip=\"tuang atau saring\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tanam</text></g><g data-tip=\"CFU per gram\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hitung</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "warn", "butir": ["Encerkan"]}, {"judul": "Tanam", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"ditimbang dan diencerkan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sampel</text></g><g data-tip=\"tuang atau saring\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tanam</text></g><g data-tip=\"CFU per gram\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hitung</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "info", "butir": ["Sesuai sifat"]}, {"judul": "Hitung", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"ditimbang dan diencerkan\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sampel</text></g><g data-tip=\"tuang atau saring\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Tanam</text></g><g data-tip=\"CFU per gram\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Hitung</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Kalikan faktor"]}]}
```

Sampel yang padat ditimbang lalu dilarutkan atau disuspensikan dalam pengencer berdapar. Pengenceran bertahap sepuluh kali dibuat agar sedikitnya satu cawan memiliki jumlah koloni yang layak dihitung. Terlalu banyak koloni saling menutupi, sedangkan terlalu sedikit membuat hasil sangat dipengaruhi kebetulan.

```visual
{"id": "media", "jenis": "banding", "judul": "Media dan inkubasi hitungan", "baris": ["Media", "Suhu dan lama"], "panel": [{"judul": "Bakteri aerob", "nilai": ["TSA (kasein kedelai)", "30-35 C, 3-5 hari"], "nada": "info"}, {"judul": "Kapang khamir", "nilai": ["Sabouraud dekstrosa", "20-25 C, 5-7 hari"], "nada": "warn"}]}
```

```visual
{"id": "teknik", "jenis": "banding", "judul": "Teknik tanam", "baris": ["Kapan", "Batas"], "panel": [{"judul": "Tuang", "nilai": ["larutan biasa", "panas agar"], "nada": "info"}, {"judul": "Sebar", "nilai": ["jumlah kuman", "volume kecil"], "nada": "info"}, {"judul": "Saring membran", "nilai": ["volume besar, berdaya hambat", "perlu larut"], "nada": "good"}, {"judul": "MPN", "nilai": ["jumlah sedikit, keruh", "kurang teliti"], "nada": "warn"}]}
```

```visual
{"id": "cfu", "jenis": "kalkulator", "judul": "CFU per gram", "input": [{"k": "k", "l": "Koloni di cawan", "v": 120, "u": ""}, {"k": "f", "l": "Faktor pengenceran", "v": 100, "u": "kali"}, {"k": "v", "l": "Volume ditanam", "v": 1, "u": "mL"}], "langkah": [], "hasil": {"l": "Hasil", "f": "k*f/v", "u": "CFU/g", "catatan": "Untuk 1 g sampel yang diencerkan."}, "contoh": [{"nama": "cawan kurang padat", "nilai": {"k": 30}}]}
```

Pada cara tuang, agar cair bersuhu sekitar empat puluh lima derajat dicampur dengan sampel; terlalu panas membunuh sebagian kuman. Pada cara sebar, volume kecil diratakan di permukaan agar kering. Penyaringan membran menahan kuman pada membran yang kemudian diletakkan di atas agar, cocok untuk volume besar atau sediaan yang mengandung zat penghambat karena membran dapat dibilas. Cara angka paling mungkin memakai deret tabung dan menyatakan perkiraan statistik ketika koloni sulit dihitung.

Hasil ALT dibandingkan dengan batas pada monografi atau pedoman untuk jenis sediaannya. Batas sediaan oral umumnya lebih longgar daripada sediaan yang dipakai pada kulit terluka. Bahan asal tanaman sering membawa kuman tanah dalam jumlah tinggi sehingga diberi batas tersendiri, tetapi patogen tertentu tetap tidak boleh ada.

Contoh perhitungan memperjelas cara berpikirnya. Sepuluh gram bahan disuspensikan dalam sembilan puluh mililiter pengencer sehingga terjadi pengenceran sepuluh kali. Dari suspensi itu dibuat pengenceran seratus kali, lalu satu mililiter ditanam. Jika muncul tiga puluh lima koloni, maka tiap gram bahan asal mengandung tiga puluh lima dikali seratus, yaitu tiga ribu lima ratus CFU. Faktor yang terlewat menghasilkan angka seratus kali terlalu kecil.

Dua cawan atau lebih dibuat untuk setiap pengenceran lalu dirata-ratakan. Bila tidak ada koloni pada pengenceran terendah, hasil tidak ditulis nol, melainkan kurang dari batas deteksi, misalnya kurang dari sepuluh CFU per gram. Menulis nol memberi kesan kepastian yang tidak dimiliki metode.

Hasil di atas batas diperlakukan sebagai penyimpangan. Penyelidikan memeriksa bahan baku, air, alat, personel, dan waktu tunggu proses. Kecenderungan naik yang masih di bawah batas juga perlu diperhatikan, karena itu tanda sumber cemaran sedang tumbuh.

## Mikroba tertentu

```visual
{"id": "bahaya", "jenis": "pasangan", "judul": "Mengapa kuman ini diwaspadai", "pasangan": [{"a": "E. coli", "b": "petunjuk cemaran tinja"}, {"a": "Salmonella", "b": "infeksi saluran cerna"}, {"a": "S. aureus", "b": "infeksi luka dan toksin"}, {"a": "P. aeruginosa", "b": "infeksi mata dan luka bakar"}, {"a": "Burkholderia", "b": "sediaan berair, pasien paru"}]}
```

Selain jumlah, jenis kuman penting. Sediaan yang jumlah kumannya kecil tetapi mengandung satu patogen tertentu tetap ditolak. Pencarian dilakukan dengan sejumlah contoh tertentu dan hasilnya berupa ada atau tidak ada, bukan angka.

```visual
{"id": "alur_sp", "jenis": "alur", "judul": "Alur mencari mikroba tertentu", "langkah": [{"t": "Pra-pengayaan", "d": "kuman lemah dipulihkan", "nada": "info"}, {"t": "Pengayaan selektif", "d": "saingan ditekan", "nada": "warn"}, {"t": "Media selektif", "d": "ciri koloni", "nada": "info"}, {"t": "Konfirmasi", "d": "biokimia atau molekuler", "nada": "good"}]}
```

**Pra-pengayaan** memberi kesempatan kuman yang lemah akibat proses atau pengawet untuk pulih. **Pengayaan selektif** menekan kuman pesaing dan memberi keuntungan pada sasaran. Kemudian digores pada **media selektif** yang memperlihatkan ciri koloni. Koloni yang dicurigai **dikonfirmasi** dengan uji biokimia, spektrometri, atau molekuler.

```visual
{"id": "spesifik", "jenis": "banding", "judul": "Mikroba tertentu", "baris": ["Media selektif", "Tanda"], "panel": [{"judul": "E. coli", "nilai": ["MacConkey", "merah muda"], "nada": "info"}, {"judul": "Salmonella", "nilai": ["XLD", "merah dengan pusat hitam"], "nada": "bad"}, {"judul": "S. aureus", "nilai": ["Mannitol salt", "kuning"], "nada": "warn"}, {"judul": "P. aeruginosa", "nilai": ["Cetrimide", "hijau kebiruan"], "nada": "good"}]}
```

Warna koloni hanyalah petunjuk. Kuman lain dapat menyerupai sasaran, sehingga keputusan menolak bets diambil setelah konfirmasi, sedangkan sambil menunggu, bets ditahan. Daftar mikroba yang dicari bergantung pada rute pemakaian: saluran cerna mewaspadai E. coli dan Salmonella, kulit mewaspadai S. aureus dan P. aeruginosa.

> [!klinis] Pseudomonas pada tetes mata
> Kornea yang tergores dan terkena P. aeruginosa dapat rusak sangat cepat.

Burkholderia cepacia menjadi contoh kuman yang tidak selalu masuk daftar lama tetapi berbahaya pada sediaan berair, karena mampu hidup dalam air dengan sedikit nutrisi dan bahkan di dalam sebagian pengawet. Penilaian risiko menambahkan kuman semacam ini ke daftar yang dicari bila sediaan dipakai pasien yang rentan, misalnya penderita penyakit paru menahun atau imunitas rendah.

Pencarian mikroba tertentu selalu disertai kontrol. Kontrol positif membuktikan bahwa media dan cara mampu menemukan sasaran, sedangkan kontrol negatif membuktikan bahwa bahan dan pekerjaan tidak membawa cemaran. Tanpa keduanya, hasil tidak ada tidak dapat dipercaya, dan hasil ada tidak dapat dipastikan berasal dari contoh.

Identifikasi kuman yang ditemukan pada sediaan juga memberi arah penyelidikan. Kuman kulit menunjuk pada tangan atau pakaian, kuman air pada sistem air atau alat yang tidak kering, spora dan kapang pada debu atau bahan baku alami. Mengetahui nama kuman membuat perbaikan lebih terarah daripada sekadar membersihkan ulang seluruh ruangan.

## Uji sterilitas

```visual
{"id": "sterilitas", "jenis": "skema", "judul": "Jalan uji sterilitas: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"unit dari bets\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sampel</text></g><g data-tip=\"TSB dan tioglikolat\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Media</text></g><g data-tip=\"14 hari\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Inkubasi</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga tahap"]}, {"judul": "Sampel", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"unit dari bets\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sampel</text></g><g data-tip=\"TSB dan tioglikolat\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Media</text></g><g data-tip=\"14 hari\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Inkubasi</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "warn", "butir": ["Mewakili"]}, {"judul": "Media", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"unit dari bets\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sampel</text></g><g data-tip=\"TSB dan tioglikolat\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Media</text></g><g data-tip=\"14 hari\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Inkubasi</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "info", "butir": ["Dua media"]}, {"judul": "Baca", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"unit dari bets\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Sampel</text></g><g data-tip=\"TSB dan tioglikolat\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Media</text></g><g data-tip=\"14 hari\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Inkubasi</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "bad", "butir": ["Keruh = tumbuh"]}]}
```

Uji sterilitas memeriksa apakah contoh mengandung mikroba yang dapat tumbuh dalam media cair. Dua media dipakai agar jangkauannya luas: tioglikolat cair terutama untuk bakteri termasuk anaerob, dan kasein kedelai cair untuk bakteri aerob serta jamur. Inkubasi berlangsung sekurangnya empat belas hari, karena kuman yang lemah bisa tumbuh lambat.

```visual
{"id": "kultur", "jenis": "banding", "judul": "Media sterilitas", "baris": ["Untuk", "Suhu"], "panel": [{"judul": "Tioglikolat cair", "nilai": ["anaerob dan aerob", "30-35 C"], "nada": "info"}, {"judul": "Kasein kedelai cair", "nilai": ["aerob dan jamur", "20-25 C"], "nada": "warn"}]}
```

```visual
{"id": "cara_st", "jenis": "banding", "judul": "Dua cara uji sterilitas", "baris": ["Cara", "Dipakai"], "panel": [{"judul": "Saring membran", "nilai": ["saring lalu bilas, inkubasi membran", "pilihan utama, antimikroba"], "nada": "good"}, {"judul": "Tanam langsung", "nilai": ["sampel ke dalam media", "volume kecil, sederhana"], "nada": "warn"}]}
```

Pada **penyaringan membran**, sediaan disaring, membran dibilas untuk membuang zat penghambat, lalu dimasukkan ke media. Pada **tanam langsung**, sediaan dimasukkan ke media dengan perbandingan tertentu agar zat penghambat terencerkan.

```visual
{"id": "lingkungan", "jenis": "zona", "judul": "Ruang uji sterilitas", "zona": [{"t": "Isolator", "sub": "paling terlindung", "nada": "good", "butir": ["operator di luar"]}, {"t": "LAF kelas A", "sub": "udara searah", "nada": "info", "butir": ["di ruang latar bersih"]}, {"t": "Ruang biasa", "sub": "tidak boleh", "nada": "bad", "butir": ["risiko positif palsu"]}]}
```

Ruang uji harus lebih bersih daripada produk yang diuji. Kekeruhan akibat kuman dari operator menghasilkan positif palsu. Karena itu uji dilakukan di isolator atau aliran udara searah, dengan kontrol negatif dan pemantauan lingkungan setiap kali.

Bila ada pertumbuhan, bets dinyatakan gagal. Uji ulang hanya diterima bila terbukti ada kesalahan laboratorium, misalnya kontrol negatif tumbuh atau kuman sama dengan yang ditemukan pada lingkungan uji saat itu. Sebaliknya, uji yang bersih **tidak membuktikan seluruh bets steril**, hanya bahwa contoh yang diambil tidak menunjukkan pertumbuhan.

> [!warning] Keterbatasan
> Peluang menangkap cemaran yang jarang sangat kecil; jaminan sterilitas datang dari proses yang tervalidasi.

Jumlah contoh pada uji sterilitas ditetapkan menurut ukuran bets. Bila autoklaf dipakai, contoh juga diambil dari bagian yang paling sulit disterilkan. Wadah dibuka setelah bagian luarnya didesinfeksi, dan petugas memakai pakaian steril. Setiap sesi dicatat lengkap: siapa yang bekerja, alat yang dipakai, nomor media, serta hasil pemantauan udara dan permukaan.

Bila media menjadi keruh karena sediaan sendiri, misalnya emulsi, kekeruhan tidak bisa dibaca dengan mata. Sebagian media lalu dipindahkan ke media segar setelah empat belas hari dan diinkubasi lagi beberapa hari. Kuman yang identik dengan yang ada pada jari operator atau udara isolator pada hari itu menjadi petunjuk kuat bahwa cemaran berasal dari proses pengujian.

## Uji endotoksin

**Endotoksin** adalah lipopolisakarida dinding bakteri Gram negatif. Ia tahan panas, lolos saringan bakteri, dan dalam jumlah kecil pun dapat menimbulkan demam, penurunan tekanan darah, dan syok bila masuk pembuluh darah. Satuan yang dipakai adalah **EU**, unit endotoksin.

```visual
{"id": "lal", "jenis": "alur", "judul": "Uji endotoksin dengan LAL", "langkah": [{"t": "Sampel diencerkan", "d": "atasi gangguan", "nada": "info"}, {"t": "Tambah pereaksi LAL", "d": "dari darah belangkas", "nada": "warn"}, {"t": "Inkubasi 37 C", "d": "terkendali", "nada": "info"}, {"t": "Baca", "d": "gel, keruh, atau warna", "nada": "good"}]}
```

Pereaksi **LAL** dibuat dari sel darah belangkas yang menggumpal bila terkena endotoksin. Kini tersedia juga pereaksi rekombinan yang tidak memerlukan hewan.

```visual
{"id": "metode_e", "jenis": "banding", "judul": "Cara membaca LAL", "baris": ["Tanda", "Sifat"], "panel": [{"judul": "Gel clot", "nilai": ["gumpalan bertahan saat dibalik", "sederhana"], "nada": "info"}, {"judul": "Turbidimetri", "nilai": ["keruh", "kuantitatif"], "nada": "good"}, {"judul": "Kromogenik", "nilai": ["warna", "kuantitatif"], "nada": "good"}, {"judul": "Rekombinan", "nilai": ["faktor C", "tanpa darah hewan"], "nada": "warn"}]}
```

```visual
{"id": "batas", "jenis": "kalkulator", "judul": "Batas endotoksin per sediaan", "input": [{"k": "k", "l": "Batas tubuh K", "v": 5, "u": "EU/kg/jam"}, {"k": "m", "l": "Dosis maksimum", "v": 10, "u": "mg/kg/jam"}], "langkah": [], "hasil": {"l": "Batas", "f": "k/m", "u": "EU/mg", "catatan": "Dosis lebih tinggi membuat batas per mg lebih ketat."}, "contoh": [{"nama": "dosis besar", "nilai": {"m": 50}}]}
```

Batas endotoksin ditetapkan dari jumlah yang masih aman bagi tubuh per kilogram per jam dibagi dosis maksimum obat per kilogram per jam. Obat yang diberikan dalam dosis besar karena itu harus lebih bersih per miligram daripada obat berdosis kecil.

```visual
{"id": "mvd", "jenis": "kalkulator", "judul": "Pengenceran maksimum yang boleh (MVD)", "input": [{"k": "l", "l": "Batas endotoksin", "v": 0.5, "u": "EU/mL"}, {"k": "s", "l": "Kepekaan pereaksi", "v": 0.0625, "u": "EU/mL"}], "langkah": [], "hasil": {"l": "MVD", "f": "l/s", "u": "kali", "catatan": "Sampel boleh diencerkan sampai sebanyak ini."}, "contoh": [{"nama": "batas lebih ketat", "nilai": {"l": 0.25}}]}
```

Zat dalam sampel dapat menghambat atau meningkatkan reaksi. Pengenceran mengurangi gangguan, tetapi tidak boleh melewati **MVD**, pengenceran maksimum yang masih memungkinkan batas terdeteksi.

```visual
{"id": "gangguan", "jenis": "pasangan", "judul": "Gangguan dan jalan keluar", "pasangan": [{"a": "Sampel terlalu asam", "b": "atur pH"}, {"a": "Pengikat ion", "b": "tambah ion"}, {"a": "Antimikroba tersisa", "b": "netralkan atau bilas"}, {"a": "Protein pengganggu", "b": "encerkan atau panaskan"}, {"a": "Beta-glukan", "b": "reagen penekan faktor G"}]}
```

Uji pirogen pada kelinci, yang mengukur kenaikan suhu, mendeteksi juga pirogen selain endotoksin, namun makin jarang dipakai karena memerlukan hewan dan kurang kuantitatif.

Sumber endotoksin yang sering adalah air. Sistem air untuk injeksi dijaga bersirkulasi pada suhu tinggi agar bakteri Gram negatif tidak membentuk lapisan di pipa. Bahan baku alami, wadah, dan sumbat karet juga diperiksa. Membunuh bakteri dengan autoklaf tidak menghilangkan endotoksin yang sudah terbentuk, sehingga pencegahan lebih penting daripada pengolahan sesudahnya.

Alat dan tabung untuk uji LAL harus bebas endotoksin, biasanya dengan pemanasan kering suhu tinggi atau memakai bahan sekali pakai bersertifikat. Setiap seri pengujian memakai air pereaksi sebagai kontrol negatif, baku endotoksin sebagai kontrol positif, dan sampel yang ditambah baku untuk melihat apakah ada gangguan.

Hasil endotoksin dilaporkan sebagai angka dalam satuan per miligram atau per mililiter, lalu dibandingkan dengan batas. Sampel yang ditambah baku harus memberi pemulihan dalam rentang yang ditentukan; bila tidak, hasil dianggap tidak sah dan sampel diencerkan atau diolah ulang. Laporan juga mencantumkan lot pereaksi karena kepekaan tiap lot dapat berbeda dan harus dikonfirmasi saat diterima.

## Kesesuaian metode

```visual
{"id": "suai", "jenis": "alur", "judul": "Membuktikan metode sesuai", "langkah": [{"t": "Inokulasi kuman kecil", "d": "kurang dari 100 CFU", "nada": "info"}, {"t": "Ke sampel dan kontrol", "d": "bandingkan", "nada": "warn"}, {"t": "Pemulihan", "d": "50-200 persen", "nada": "good"}, {"t": "Bila gagal", "d": "netralkan atau encerkan", "nada": "bad"}]}
```

Sebelum sediaan diuji rutin, harus dibuktikan bahwa kalau ada kuman, cara itu akan menemukannya. Sejumlah kecil kuman uji baku, biasanya kurang dari seratus CFU, dimasukkan ke sampel dan ke pembanding tanpa sampel. Pemulihan pada sampel harus memadai dibanding pembanding, lazimnya antara lima puluh dan dua ratus persen untuk hitungan.

```visual
{"id": "netral", "jenis": "banding", "judul": "Menghilangkan daya hambat", "baris": ["Cara", "Contoh"], "panel": [{"judul": "Netralisasi", "nilai": ["bahan penetral", "lesitin, polisorbat"], "nada": "good"}, {"judul": "Pengenceran", "nilai": ["turunkan kadar", "1:100"], "nada": "info"}, {"judul": "Membran", "nilai": ["saring lalu bilas", "antibiotik"], "nada": "warn"}, {"judul": "Enzim", "nilai": ["rusak obat", "penisilinase"], "nada": "info"}]}
```

Sirup berpengawet, salep berantiseptik, dan antibiotik mempunyai daya hambat sendiri. Daya itu dihilangkan dengan penetral, pengenceran, pembilasan membran, atau enzim perusak obat. Penetral sendiri tidak boleh beracun bagi kuman, dan ini juga dibuktikan.

Uji pertumbuhan media juga wajib: media yang dibeli dan diseduh harus sanggup menumbuhkan kuman uji dalam jumlah kecil. Kuman uji berasal dari koleksi baku dengan jumlah pindah tanam dibatasi.

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Algoritma memilih uji", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Sediaan harus steril?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"tanya": "Masuk ke pembuluh darah atau cairan tubuh?", "opsi": [{"t": "Ya", "ke": "e"}, {"t": "Tidak", "ke": "s"}]}, "s": {"hasil": "Uji sterilitas", "alasan": "Endotoksin sesuai monografi.", "nada": "info"}, "e": {"hasil": "Sterilitas dan endotoksin", "alasan": "Keduanya wajib.", "nada": "bad"}, "c": {"hasil": "Uji batas mikroba", "alasan": "ALT, kapang khamir, mikroba tertentu.", "nada": "good"}}}
```

Kesesuaian metode dilakukan sekali untuk tiap produk dan diulang bila ada perubahan bermakna pada formula, proses, atau metode. Catatan percobaan menyebut kuman uji, jumlah yang dimasukkan, penetral yang dipakai, dan persen pemulihan tiap kuman. Kuman uji mencakup bakteri Gram positif, Gram negatif, khamir, dan kapang, karena pengawet tidak menekan semuanya sama kuat. Keberhasilan pada satu kuman tidak mewakili yang lain.

Dalam praktik industri, pengujian mikrobiologi menuntut kesabaran karena hasil baru keluar setelah beberapa hari sampai dua minggu. Perencanaan produksi memperhitungkan masa karantina itu. Metode cepat mulai dikembangkan, tetapi tetap harus dibuktikan setara atau lebih baik daripada cara baku sebelum dipakai untuk meluluskan bets.

Data dari seluruh bets ditinjau berkala. Angka yang biasanya sangat rendah lalu naik perlahan patut dicari sebabnya sebelum melewati batas. Tren memberi peringatan lebih dini daripada satu hasil gagal.

## Penerapan: kembali ke sirup berpengawet

Angka nol dari sirup tidak bermakna karena kuman yang sengaja dimasukkan pun tidak pulih. Pengawet yang terbawa ke cawan menghambat pertumbuhan, sehingga cawan kosong bukan bukti sirup bersih. Metode harus diperbaiki sampai kuman tambahan itu kembali terhitung.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: sirup baru", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Pengujian ALT sirup berpengawet memberi 0 CFU pada percobaan pertama. Apa yang perlu dibuktikan?", "opsi": [{"t": "Metode mampu menemukan kuman", "ke": "b"}, {"t": "Langsung luluskan", "ke": "x1"}, {"t": "Ulang tanpa perubahan", "ke": "x2"}]}, "x1": {"hasil": "Keliru", "alasan": "Pengawet bisa menekan kuman di cawan.", "nada": "bad"}, "x2": {"hasil": "Keliru", "alasan": "Daya hambat tetap ada.", "nada": "bad"}, "b": {"tanya": "Kuman yang sengaja dimasukkan tidak kembali. Tindakan?", "opsi": [{"t": "Netralkan pengawet atau encerkan", "ke": "c"}, {"t": "Kurangi kuman uji", "ke": "x3"}]}, "x3": {"hasil": "Keliru", "alasan": "Tidak mengatasi hambatan.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Ulangi kesesuaian sampai pemulihan memenuhi syarat, baru uji rutin.", "nada": "good"}}}
```

Analis menambahkan penetral, misalnya lesitin dan polisorbat, atau mengencerkan lebih jauh, atau memakai membran yang dibilas. Setelah pemulihan memenuhi syarat, pengujian bets diulang dengan cara yang sudah terbukti, dan hasil pertama tidak dipakai sebagai dasar pelulusan.

Bets yang dihasilkan selagi metode belum sahih tidak boleh dianggap aman hanya karena angka lama tampak baik. Apoteker menilai ulang bets yang sudah dirilis dengan metode yang benar bila contoh pertinggal tersedia, lalu memutuskan penarikan menurut temuan.

## Sudut Dokter

Dokter yang menemukan klaster infeksi setelah pemakaian satu produk perlu mencatat nama dan nomor bets, mengambil kultur sebelum antibiotik bila memungkinkan, dan melaporkannya. Demam atau menggigil segera setelah infus dapat menandakan endotoksin atau cemaran; infus dihentikan dan sisa cairan disimpan.

Kehati-hatian juga berlaku di apotek dan bangsal. Sediaan yang dibuat racikan steril, misalnya campuran nutrisi parenteral, memiliki batas waktu pakai yang pendek karena tidak diuji sterilitas satu per satu. Teknik kerja yang disiplin menjadi jaminan utamanya.

## Sudut Apoteker

Apoteker memastikan setiap metode sudah diuji kesesuaiannya untuk produk yang bersangkutan, meninjau data pemantauan lingkungan, menahan bets saat ada keraguan, dan menolak uji ulang yang tidak punya alasan teknis. Perubahan formula, terutama pengawet, memicu penilaian ulang metode.

## Pola kasus high-yield {highyield}

- Sediaan parenteral: sterilitas dan endotoksin.
- Sirup berpengawet: netralisasi sebelum ALT.
- Sterilitas 14 hari, dua media.
- LAL untuk endotoksin Gram negatif.
- Dosis besar, batas endotoksin per mg lebih ketat.
- Mikroba tertentu: ada atau tidak.

## Flashcard {kartu}

- [jumlah mikroba total] Apa singkatan angka lempeng total? :: ALT (bakteri aerob)
- [jumlah mikroba total] Apa satuan hasil hitungan mikroba? :: CFU per gram
- [jumlah mikroba total] Apa media hitungan bakteri aerob? :: Agar kasein kedelai (TSA)
- [jumlah mikroba total] Apa media untuk kapang khamir? :: Agar Sabouraud dekstrosa
- [jumlah mikroba total] Apa suhu inkubasi bakteri aerob? :: 30 sampai 35 C
- [jumlah mikroba total] Apa cara untuk volume besar? :: Penyaringan membran
- [jumlah mikroba total] Apa cara statistik deret tabung? :: Angka paling mungkin (MPN)
- [jumlah mikroba total] Apa suhu agar cara tuang? :: Sekitar 45 C
- [mikroba tertentu] Apa bentuk hasil pencarian patogen? :: Ada atau tidak
- [mikroba tertentu] Apa media selektif untuk Salmonella? :: Agar XLD
- [mikroba tertentu] Apa media selektif Staphylococcus aureus? :: Mannitol salt agar
- [mikroba tertentu] Apa media selektif Pseudomonas aeruginosa? :: Agar setrimida
- [mikroba tertentu] Apa media untuk mencari E. coli? :: Agar MacConkey
- [mikroba tertentu] Apa tahap memulihkan kuman lemah? :: Pra-pengayaan
- [mikroba tertentu] Apa tahap penekan kuman pesaing? :: Pengayaan selektif
- [mikroba tertentu] Apa langkah sesudah koloni dicurigai? :: Uji konfirmasi
- [uji sterilitas] Apa lama inkubasi uji sterilitas? :: Sekurangnya 14 hari
- [uji sterilitas] Apa media untuk bakteri anaerob? :: Tioglikolat cair
- [uji sterilitas] Apa media aerob dan jamur? :: Kasein kedelai cair
- [uji sterilitas] Apa cara utama uji sterilitas? :: Penyaringan membran
- [uji sterilitas] Apa kontrol untuk mendeteksi cemaran uji? :: Kontrol negatif
- [uji sterilitas] Apa tempat terbaik melakukan uji? :: Isolator atau LAF
- [uji sterilitas] Apa arti hasil tanpa pertumbuhan? :: Contoh tak tumbuh, bukan seluruh bets
- [uji sterilitas] Apa syarat boleh uji ulang? :: Kesalahan lab terbukti
- [uji endotoksin] Apa sumber endotoksin bakteri patogen? :: Dinding Gram negatif (LPS)
- [uji endotoksin] Apa pereaksi uji endotoksin klasik? :: LAL dari belangkas
- [uji endotoksin] Apa satuan untuk jumlah endotoksin? :: EU (unit endotoksin)
- [uji endotoksin] Apa singkatan pengenceran maksimum sah? :: MVD (dilusi valid)
- [uji endotoksin] Apa cara LAL paling sederhana? :: Gel clot (gumpalan)
- [uji endotoksin] Apa pereaksi tanpa darah hewan? :: Faktor C rekombinan
- [uji endotoksin] Apa uji pirogen pada hewan? :: Uji pirogen kelinci
- [uji endotoksin] Apa rumus batas endotoksin sediaan? :: K dibagi dosis M
- [kesesuaian metode] Apa jumlah kuman yang ditambahkan? :: Kurang dari 100 CFU
- [kesesuaian metode] Apa rentang pemulihan yang diterima? :: 50 sampai 200 persen
- [kesesuaian metode] Apa bahan penetral pengawet umum? :: Lesitin dan polisorbat
- [kesesuaian metode] Apa enzim perusak penisilin terbawa? :: Penisilinase (beta-laktamase)
- [kesesuaian metode] Apa cara membuang zat penghambat? :: Bilas membran
- [kesesuaian metode] Apa uji media yang baru? :: Uji kesuburan (pertumbuhan)
- [kesesuaian metode] Apa sebab hasil negatif palsu? :: Daya hambat sediaan
- [kesesuaian metode] Apa perubahan yang memicu penilaian ulang? :: Perubahan formula pengawet
