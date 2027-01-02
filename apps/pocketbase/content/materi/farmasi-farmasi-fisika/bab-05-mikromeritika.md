<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Menjelaskan arti diameter ekuivalen dan distribusi ukuran.
- Memilih metode pengukuran ukuran partikel.
- Menghitung dan menafsirkan luas permukaan.
- Membedakan bobot jenis sejati, butiran, curah, mampat, serta porositas.
- Menilai dan memperbaiki sifat alir serbuk.

## Kasus pembuka

Sebuah industri mengganti pemasok zat aktif berdosis kecil. Sertifikat menunjukkan kadar dan identitas sama persis. Namun pada produksi percobaan, tablet dari bets baru menunjukkan keseragaman kandungan yang buruk dan bobotnya naik-turun. Di bawah mikroskop, bahan baru tampak jauh lebih halus dan berbentuk jarum, sedangkan bahan lama berbutir lebih bulat. Sifat apa yang berubah, dan pemeriksaan apa yang seharusnya masuk dalam spesifikasi?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Isi bab", "akar": {"t": "Ilmu partikel kecil", "d": "ukuran menentukan perilaku", "anak": [{"t": "Ukuran", "d": "seberapa besar", "anak": [{"t": "Diameter"}, {"t": "Distribusi"}, {"t": "Cara ukur"}]}, {"t": "Permukaan", "d": "seberapa luas", "anak": [{"t": "Luas spesifik"}, {"t": "BET"}]}, {"t": "Kumpulan", "d": "sebagai serbuk", "anak": [{"t": "Bobot jenis"}, {"t": "Porositas"}, {"t": "Aliran"}]}]}}
```

**Mikromeritika** adalah ilmu dan teknologi partikel kecil. Hampir semua sediaan padat, suspensi, dan aerosol bermula dari partikel, dan perilakunya sangat ditentukan oleh ukuran, bentuk, luas permukaan, serta cara partikel menyusun diri. Ukuran memengaruhi laju disolusi dan penyerapan, keseragaman campuran, aliran ke cetakan tablet, kecepatan endap suspensi, rasa berpasir pada salep atau tetes mata, dan seberapa dalam partikel inhalasi mencapai paru.

Perhatian terhadap ukuran partikel muncul dari pengalaman praktis. Dua bahan baku dengan rumus dan kemurnian sama dapat memberi produk yang berbeda karena cara kristalisasi dan penggilingannya tidak sama. Perbedaan itu tidak terbaca pada uji identitas maupun kadar. Karena itu bagi zat yang sukar larut, zat berdosis kecil, dan zat untuk inhalasi atau suspensi, ukuran partikel diperlakukan sebagai sifat mutu yang dikendalikan, lengkap dengan batas yang boleh.

Ukuran juga bukan satu-satunya hal. Bentuk, kekasaran permukaan, muatan listrik statis, dan kecenderungan membentuk aglomerat ikut menentukan bagaimana partikel berperilaku. Aglomerat adalah kumpulan partikel halus yang menempel lemah; ia bisa tampak seperti satu partikel besar tetapi pecah saat diaduk atau saat masuk cairan. Membedakannya dari partikel tunggal penting agar hasil pengukuran tidak menyesatkan.

## Ukuran dan distribusi partikel

Partikel nyata jarang berbentuk bola, sehingga ukurannya dinyatakan sebagai **diameter ekuivalen**: diameter bola yang sama dalam satu sifat tertentu dengan partikel itu. Sifat yang dipakai menentukan angka yang diperoleh.

```visual
{"id": "diameter", "jenis": "banding", "judul": "Diameter ekuivalen", "baris": ["Disamakan dengan", "Berguna untuk"], "panel": [{"judul": "Feret", "nilai": ["jarak dua garis sejajar", "mikroskop"], "nada": "info"}, {"judul": "Luas proyeksi", "nilai": ["lingkaran seluas bayangan", "citra"], "nada": "info"}, {"judul": "Volume", "nilai": ["bola bervolume sama", "sensor elektronik"], "nada": "good"}, {"judul": "Stokes", "nilai": ["bola berlaju endap sama", "sedimentasi"], "nada": "good"}]}
```

Karena itu dua metode berbeda bisa melaporkan angka berbeda untuk contoh yang sama, dan keduanya benar menurut definisinya. Hasil selalu dilaporkan bersama metodenya.

```visual
{"id": "bentuk", "jenis": "banding", "judul": "Bentuk partikel dan akibatnya", "baris": ["Aliran", "Luas per massa"], "panel": [{"judul": "Bulat licin", "nilai": ["baik", "paling kecil pada volume sama"], "nada": "good"}, {"judul": "Tidak beraturan", "nilai": ["sedang", "lebih besar"], "nada": "info"}, {"judul": "Jarum atau lempeng", "nilai": ["buruk, saling mengait", "besar"], "nada": "warn"}]}
```

Serbuk juga tidak pernah berukuran tunggal. Yang digambarkan adalah **distribusi ukuran**, yaitu berapa banyak partikel atau berapa banyak bobot pada tiap rentang ukuran. **Modus** adalah ukuran yang paling sering, **median** membagi distribusi menjadi dua bagian sama. Pada distribusi miring, rata-rata, median, dan modus tidak berimpit.

```visual
{"id": "distribusi", "jenis": "kurva", "judul": "Distribusi ukuran (gambaran)", "kualitatif": true, "x": {"min": 0, "max": 100, "label": "Ukuran (µm)"}, "y": {"min": 0, "max": 100, "label": "Frekuensi relatif"}, "seri": [{"nama": "sempit", "nada": "good", "titik": [[0, 0], [30, 8], [45, 60], [50, 95], [55, 60], [70, 8], [100, 0]]}, {"nama": "lebar", "nada": "warn", "titik": [[0, 5], [20, 30], [40, 50], [50, 52], [60, 50], [80, 30], [100, 5]]}]}
```

Distribusi berbasis jumlah memberi bobot besar pada partikel halus karena jumlahnya banyak, sedangkan distribusi berbasis volume atau bobot didominasi partikel besar. Angka D50 berarti setengah bagian berada di bawah ukuran itu; D10 dan D90 menggambarkan ujung halus dan ujung kasar.

```visual
{"id": "rata", "jenis": "kalkulator", "judul": "Diameter rata-rata berbobot jumlah", "input": [{"k": "n1", "l": "Jumlah partikel 1", "v": 20, "u": ""}, {"k": "d1", "l": "Diameter 1", "v": 10, "u": "µm"}, {"k": "n2", "l": "Jumlah partikel 2", "v": 30, "u": ""}, {"k": "d2", "l": "Diameter 2", "v": 20, "u": "µm"}], "langkah": [], "hasil": {"l": "Rata-rata", "f": "(n1*d1+n2*d2)/(n1+n2)", "u": "µm", "catatan": "Rata-rata volume-permukaan memberi angka lebih besar."}, "contoh": [{"nama": "n1 = 40", "nilai": {"n1": 40}}]}
```

Contoh: sepuluh partikel berdiameter 10 mikrometer mempunyai volume jauh lebih kecil daripada satu partikel berdiameter 100 mikrometer, walaupun jumlahnya lebih banyak. Volume sebanding dengan pangkat tiga diameter.

Bentuk kurva distribusi memberi cerita tambahan. Distribusi sempit berarti sebagian besar partikel berukuran mirip sehingga perilakunya lebih dapat diramalkan. Distribusi lebar berisi partikel halus dan kasar sekaligus: yang halus mengisi celah sehingga memadat, sedangkan yang kasar cenderung naik ke permukaan saat wadah bergetar. Distribusi dengan dua puncak sering menandakan dua sumber bahan, penggilingan yang tidak merata, atau adanya aglomerat.

Untuk menggambarkan data, dipakai histogram frekuensi dan kurva kumulatif. Pada kurva kumulatif, D50 dibaca pada titik setengah, dan selisih D90 terhadap D10 dibagi D50 memberi ukuran lebar distribusi yang sering disebut rentang atau span. Angka kecil berarti distribusi sempit.

Contoh hitungan sederhana: D10 sebesar 20 mikrometer, D50 sebesar 50, dan D90 sebesar 100 memberi rentang (100 dikurangi 20) dibagi 50, yaitu 1,6. Angka itu berguna untuk membandingkan bets, asalkan metode pengukuran dan persiapan contohnya sama.

Pemilihan angka pewakil bergantung pada pertanyaan yang ingin dijawab. Bila yang dipersoalkan adalah risiko partikel terlalu besar, misalnya pada tetes mata atau suspensi suntik, ujung kasar distribusi lebih penting daripada rata-ratanya. Bila yang dipersoalkan adalah serbuk halus yang membuat aliran buruk, ujung halus yang diperhatikan. Melaporkan hanya satu rata-rata menyembunyikan kedua ujung itu, sehingga spesifikasi yang baik biasanya memuat lebih dari satu titik distribusi.

## Metode pengukuran

**Mikroskop** memungkinkan melihat bentuk dan gumpalan, tetapi lambat dan jumlah partikel yang dihitung terbatas. **Ayakan bertingkat** sederhana dan murah untuk serbuk yang tidak terlalu halus. Ayakan disusun dari lubang terbesar di atas sampai terkecil di bawah, digetarkan dengan waktu tertentu, lalu tiap fraksi ditimbang.

```visual
{"id": "ayak", "jenis": "alur", "judul": "Analisis ayakan", "langkah": [{"t": "Timbang contoh", "d": "bobot awal", "nada": "info"}, {"t": "Susun ayakan", "d": "lubang besar di atas", "nada": "info"}, {"t": "Getarkan", "d": "waktu dan amplitudo tetap", "nada": "warn"}, {"t": "Timbang tiap fraksi", "d": "tertahan di ayakan", "nada": "warn"}, {"t": "Hitung persen", "d": "buat distribusi", "nada": "good"}]}
```

```visual
{"id": "fraksi", "jenis": "kalkulator", "judul": "Persen fraksi tertahan", "input": [{"k": "f", "l": "Bobot di ayakan", "v": 12, "u": "g"}, {"k": "t", "l": "Bobot total", "v": 50, "u": "g"}], "langkah": [], "hasil": {"l": "Fraksi", "f": "f*100/t", "u": "%", "catatan": "Jumlah semua fraksi mendekati seratus persen."}, "contoh": [{"nama": "f = 20", "nilai": {"f": 20}}]}
```

**Sedimentasi** memakai hukum Stokes: partikel lebih besar mengendap lebih cepat, sehingga kadar pada kedalaman tertentu dari waktu ke waktu memberi gambaran ukuran. **Difraksi laser** menyinari partikel lalu menghitung ukuran dari pola hamburan; cepat, rentangnya lebar, dan hasilnya berbasis volume. Penghitung elektronik mendeteksi perubahan hambatan listrik saat partikel melewati lubang kecil.

```visual
{"id": "metode", "jenis": "banding", "judul": "Metode pengukuran ukuran", "baris": ["Kisaran kasar", "Catatan"], "panel": [{"judul": "Mikroskop", "nilai": ["di atas sekitar 1 µm", "melihat bentuk, lambat"], "nada": "info"}, {"judul": "Ayakan", "nilai": ["di atas sekitar 40 µm", "sederhana, serbuk kasar"], "nada": "good"}, {"judul": "Sedimentasi", "nilai": ["sekitar 1 sampai 200 µm", "memakai hukum Stokes"], "nada": "info"}, {"judul": "Difraksi laser", "nilai": ["rentang sangat lebar", "cepat, hasil berbasis volume"], "nada": "good"}]}
```

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Algoritma: memilih metode ukur", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Perlu melihat bentuk partikel?", "opsi": [{"t": "Ya", "ke": "m"}, {"t": "Tidak", "ke": "b"}]}, "m": {"hasil": "Mikroskop", "alasan": "Sekaligus mengenali aglomerat.", "nada": "good"}, "b": {"tanya": "Serbuk kasar dan alat sederhana?", "opsi": [{"t": "Ya", "ke": "s"}, {"t": "Tidak", "ke": "c"}]}, "s": {"hasil": "Ayakan", "alasan": "Cocok untuk kendali proses.", "nada": "good"}, "c": {"hasil": "Difraksi laser atau sedimentasi", "alasan": "Perhatikan cara dispersinya.", "nada": "info"}}}
```

Hasil hanya sebaik contohnya. Serbuk dapat memisah saat diangkut, sehingga contoh diambil dari beberapa titik lalu dibagi dengan cara yang benar. Untuk metode basah, cairan pendispersi tidak boleh melarutkan partikel, dan gumpalan dipecah dengan cara yang tidak merusak partikel aslinya.

Pada analisis ayakan, ukuran suatu fraksi biasanya diwakili oleh rata-rata lubang ayakan di atas dan di bawahnya. Lama dan kekuatan getaran harus tetap, karena terlalu singkat membuat pemisahan belum selesai, sedangkan terlalu lama bisa memecah butiran rapuh. Jumlah seluruh fraksi dibandingkan dengan bobot awal; selisih besar menandakan kehilangan selama kerja. Serbuk sangat halus sering menyumbat lubang atau menempel karena muatan statis, sehingga cara ayak kurang cocok untuk itu.

Pada mikroskop, pengukuran memakai skala yang dikalibrasi dan jumlah partikel yang cukup banyak agar mewakili. Orang yang menghitung cenderung memilih partikel yang mudah dilihat, sehingga aturan pemilihan bidang pandang ditetapkan lebih dulu. Analisis citra otomatis membantu mengurangi bias itu.

Sebelum mengukur, tentukan cara persiapan contoh dan tuliskan. Untuk difraksi laser basah, jenis cairan, penambahan pembasah, lama ultrasonik, dan kepekatan suspensi semuanya memengaruhi hasil. Ultrasonik yang terlalu singkat meninggalkan gumpalan sehingga ukuran tampak besar, sedangkan yang terlalu kuat dapat mematahkan kristal jarum sehingga ukuran tampak kecil. Metode divalidasi dengan memastikan hasil stabil pada rentang kondisi persiapan yang wajar dan berulang bila dikerjakan orang berbeda.

Hasil dari metode yang berbeda tidak dicampur dalam satu grafik tren. Bila laboratorium mengganti alat, contoh lama dan baru diukur berdampingan dulu agar hubungan keduanya diketahui.

## Luas permukaan

Memecah partikel besar menjadi banyak partikel kecil memperbesar luas permukaan total dengan massa yang sama. **Luas permukaan spesifik** adalah luas per satuan massa atau volume. Untuk bola, nilainya berbanding terbalik dengan diameter.

```visual
{"id": "luas", "jenis": "skema", "judul": "Memperkecil ukuran", "panel": [{"judul": "Besar", "svg": "<svg viewBox=\"0 0 360 226\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Makin banyak butir kecil, makin luas total permukaannya.\"><ellipse cx=\"140\" cy=\"70\" rx=\"30\" ry=\"30\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Makin banyak butir kecil, makin luas total permukaannya.\"><ellipse cx=\"220\" cy=\"70\" rx=\"30\" ry=\"30\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Makin banyak butir kecil, makin luas total permukaannya.\"><ellipse cx=\"140\" cy=\"150\" rx=\"30\" ry=\"30\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Makin banyak butir kecil, makin luas total permukaannya.\"><ellipse cx=\"220\" cy=\"150\" rx=\"30\" ry=\"30\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"214.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk butirnya</text></svg>", "tab": "4 butir", "nada": "info", "butir": ["Luas total kecil"]}, {"judul": "Kecil", "svg": "<svg viewBox=\"0 0 360 226\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Makin banyak butir kecil, makin luas total permukaannya.\"><ellipse cx=\"116\" cy=\"46\" rx=\"12\" ry=\"12\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Makin banyak butir kecil, makin luas total permukaannya.\"><ellipse cx=\"148\" cy=\"46\" rx=\"12\" ry=\"12\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Makin banyak butir kecil, makin luas total permukaannya.\"><ellipse cx=\"180\" cy=\"46\" rx=\"12\" ry=\"12\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Makin banyak butir kecil, makin luas total permukaannya.\"><ellipse cx=\"212\" cy=\"46\" rx=\"12\" ry=\"12\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Makin banyak butir kecil, makin luas total permukaannya.\"><ellipse cx=\"244\" cy=\"46\" rx=\"12\" ry=\"12\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Makin banyak butir kecil, makin luas total permukaannya.\"><ellipse cx=\"116\" cy=\"78\" rx=\"12\" ry=\"12\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Makin banyak butir kecil, makin luas total permukaannya.\"><ellipse cx=\"148\" cy=\"78\" rx=\"12\" ry=\"12\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Makin banyak butir kecil, makin luas total permukaannya.\"><ellipse cx=\"180\" cy=\"78\" rx=\"12\" ry=\"12\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Makin banyak butir kecil, makin luas total permukaannya.\"><ellipse cx=\"212\" cy=\"78\" rx=\"12\" ry=\"12\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Makin banyak butir kecil, makin luas total permukaannya.\"><ellipse cx=\"244\" cy=\"78\" rx=\"12\" ry=\"12\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Makin banyak butir kecil, makin luas total permukaannya.\"><ellipse cx=\"116\" cy=\"110\" rx=\"12\" ry=\"12\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Makin banyak butir kecil, makin luas total permukaannya.\"><ellipse cx=\"148\" cy=\"110\" rx=\"12\" ry=\"12\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Makin banyak butir kecil, makin luas total permukaannya.\"><ellipse cx=\"180\" cy=\"110\" rx=\"12\" ry=\"12\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Makin banyak butir kecil, makin luas total permukaannya.\"><ellipse cx=\"212\" cy=\"110\" rx=\"12\" ry=\"12\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Makin banyak butir kecil, makin luas total permukaannya.\"><ellipse cx=\"244\" cy=\"110\" rx=\"12\" ry=\"12\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Makin banyak butir kecil, makin luas total permukaannya.\"><ellipse cx=\"116\" cy=\"142\" rx=\"12\" ry=\"12\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Makin banyak butir kecil, makin luas total permukaannya.\"><ellipse cx=\"148\" cy=\"142\" rx=\"12\" ry=\"12\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Makin banyak butir kecil, makin luas total permukaannya.\"><ellipse cx=\"180\" cy=\"142\" rx=\"12\" ry=\"12\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Makin banyak butir kecil, makin luas total permukaannya.\"><ellipse cx=\"212\" cy=\"142\" rx=\"12\" ry=\"12\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Makin banyak butir kecil, makin luas total permukaannya.\"><ellipse cx=\"244\" cy=\"142\" rx=\"12\" ry=\"12\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Makin banyak butir kecil, makin luas total permukaannya.\"><ellipse cx=\"116\" cy=\"174\" rx=\"12\" ry=\"12\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Makin banyak butir kecil, makin luas total permukaannya.\"><ellipse cx=\"148\" cy=\"174\" rx=\"12\" ry=\"12\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Makin banyak butir kecil, makin luas total permukaannya.\"><ellipse cx=\"180\" cy=\"174\" rx=\"12\" ry=\"12\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Makin banyak butir kecil, makin luas total permukaannya.\"><ellipse cx=\"212\" cy=\"174\" rx=\"12\" ry=\"12\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><g data-tip=\"Makin banyak butir kecil, makin luas total permukaannya.\"><ellipse cx=\"244\" cy=\"174\" rx=\"12\" ry=\"12\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/></g><text x=\"180\" y=\"214.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk butirnya</text></svg>", "tab": "25 butir", "nada": "good", "butir": ["Luas total besar"]}]}
```

```visual
{"id": "ssa", "jenis": "kalkulator", "judul": "Luas permukaan spesifik bola", "input": [{"k": "d", "l": "Diameter", "v": 10, "u": "µm"}, {"k": "r", "l": "Bobot jenis", "v": 1.5, "u": "g/cm3"}], "langkah": [], "hasil": {"l": "Luas spesifik", "f": "60000/(r*d)", "u": "cm2/g", "catatan": "Untuk bola licin; partikel nyata lebih luas."}, "contoh": [{"nama": "d = 5", "nilai": {"d": 5}}]}
```

Luas permukaan yang besar mempercepat disolusi dan meningkatkan kapasitas adsorpsi, tetapi juga mempermudah serapan lembap, oksidasi, dan daya lekat antarpartikel. Serbuk yang terlalu halus justru dapat menggumpal sehingga luas efektifnya turun.

Luas permukaan diukur antara lain dengan **adsorpsi gas**. Gas, biasanya nitrogen, dibiarkan menempel pada permukaan pada suhu rendah, dan jumlahnya diolah dengan persamaan **BET** untuk memperkirakan lapisan tunggal. Metode lain memakai permeabilitas udara melalui lapisan serbuk.

```visual
{"id": "bet", "jenis": "tahap", "judul": "Mengukur luas dengan adsorpsi gas", "tahap": [{"label": "1", "judul": "Bersihkan permukaan", "nada": "info", "butir": ["dibebaskan dari uap"]}, {"label": "2", "judul": "Alirkan nitrogen dingin", "nada": "info", "butir": ["gas menempel"]}, {"label": "3", "judul": "Catat volume terserap", "nada": "warn", "butir": ["pada beberapa tekanan"]}, {"label": "4", "judul": "Olah dengan BET", "nada": "good", "butir": ["luas permukaan"]}]}
```

Pada inhalasi, partikel berukuran sekitar 1 sampai 5 mikrometer paling mungkin mencapai saluran napas bawah. Partikel lebih besar tertahan di mulut dan tenggorok, sedangkan yang sangat halus sebagian keluar kembali bersama napas.

Dua partikel dengan diameter luar sama dapat mempunyai luas permukaan sangat berbeda bila yang satu licin dan yang lain berpori. Karena itu luas yang dihitung dari diameter hanyalah batas bawah, dan pengukuran langsung diperlukan untuk bahan berpori seperti adsorben atau eksipien tertentu. Luas permukaan juga menentukan jumlah pelicin yang diperlukan: pelicin harus menyelubungi permukaan, sehingga serbuk yang lebih halus memerlukan lebih banyak, dan waktu pencampuran berlebih dapat membuat lapisan hidrofobik terlalu rata.

Dalam penghalusan, energi terbanyak terbuang sebagai panas. Zat peka panas atau bertitik leleh rendah bisa lengket atau berubah bentuk, sehingga dipilih alat, kecepatan, atau pendinginan yang sesuai. Penghalusan juga dapat menimbulkan bagian amorf di permukaan yang kemudian menyerap lembap.

## Porositas dan bobot jenis serbuk

Serbuk berisi padatan dan rongga. Ada rongga di antara partikel dan ada pori di dalam partikel. Tergantung volume mana yang dihitung, diperoleh angka bobot jenis berbeda.

```visual
{"id": "pori", "jenis": "skema", "judul": "Volume dalam serbuk", "panel": [{"judul": "Semua", "svg": "<svg viewBox=\"0 0 360 178\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Berkurang bila serbuk dimampatkan.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">rongga antarpartikel</text></g><g data-tip=\"Hanya sebagian yang dapat dimasuki cairan atau gas.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pori di dalam partikel</text></g><g data-tip=\"Volume tanpa rongga apa pun.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">padatan sejati</text></g><text x=\"180\" y=\"166.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">ketuk tiap bagian</text></svg>", "tab": "Semua", "nada": "info", "butir": ["Ketuk tiap bagian"]}, {"judul": "Antarpartikel", "svg": "<svg viewBox=\"0 0 360 178\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"Berkurang bila serbuk dimampatkan.\"><rect x=\"24\" y=\"8\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"28.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">rongga antarpartikel</text></g><g data-tip=\"Hanya sebagian yang dapat dimasuki cairan atau gas.\"><rect x=\"24\" y=\"56\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"76.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">pori di dalam partikel</text></g><g data-tip=\"Volume tanpa rongga apa pun.\"><rect x=\"24\" y=\"104\" width=\"312\" height=\"34\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--line)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"180.0\" y=\"124.8\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">padatan sejati</text></g><text x=\"180\" y=\"166.0\" font-size=\"12\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">rongga antarpartikel</text></svg>", "tab": "Antara", "nada": "good", "butir": ["Bisa dimampatkan"]}]}
```

**Bobot jenis sejati** memakai volume padatan saja, diukur dengan piknometer gas, biasanya helium karena dapat masuk ke pori halus. **Bobot jenis butiran** menyertakan pori dalam yang tidak dimasuki. **Bobot jenis curah** memakai volume serbuk sebagaimana dituang, sedangkan **mampat** memakai volume setelah diketuk.

```visual
{"id": "bj", "jenis": "banding", "judul": "Tiga bobot jenis", "baris": ["Volume yang dihitung"], "panel": [{"judul": "Sejati", "nilai": ["padatan saja"], "nada": "info"}, {"judul": "Butiran", "nilai": ["padatan + pori dalam"], "nada": "warn"}, {"judul": "Curah", "nilai": ["padatan + semua rongga"], "nada": "good"}]}
```

**Porositas** adalah bagian volume curah yang berupa rongga, dihitung dari satu dikurangi perbandingan bobot jenis curah terhadap sejati. **Volume curah spesifik** atau bulkiness adalah kebalikan bobot jenis curah. Serbuk ringan dan mengembang memerlukan wadah atau cangkang kapsul lebih besar untuk massa yang sama.

```visual
{"id": "porositas", "jenis": "kalkulator", "judul": "Porositas serbuk", "input": [{"k": "c", "l": "Bobot jenis curah", "v": 0.6, "u": "g/cm3"}, {"k": "s", "l": "Bobot jenis sejati", "v": 1.5, "u": "g/cm3"}], "langkah": [], "hasil": {"l": "Porositas total", "f": "(1-c/s)*100", "u": "%", "catatan": "Bagian volume curah yang berupa rongga."}, "contoh": [{"nama": "curah 0,9", "nilai": {"c": 0.9}}]}
```

Porositas tablet memengaruhi masuknya cairan dan waktu hancur. Tekanan kempa yang lebih tinggi mengurangi porositas, menaikkan kekerasan, dan sering memperlambat disolusi.

Penyusunan partikel menentukan porositas. Bola seukuran yang tertata longgar menyisakan rongga lebih banyak daripada yang tersusun rapat, dan campuran beberapa ukuran dapat mengisi celah sehingga rongga berkurang. Karena itu volume curah tidak bisa ditebak dari bobot jenis sejati saja. Saat meracik kapsul, volume serbuk yang tertampung cangkang ditentukan oleh bobot jenis curah atau mampat bahan yang dipakai, sehingga dua obat dengan bobot sama bisa memerlukan cangkang berbeda.

Pengukuran bobot jenis curah dipengaruhi cara menuang dan tinggi jatuh, sedangkan bobot jenis mampat dipengaruhi jumlah ketukan. Prosedur yang seragam diperlukan agar angka antarbets sebanding.

## Sifat alir

Aliran serbuk menentukan seragam tidaknya pengisian die, kapsul, dan sachet. Gaya lekat antarpartikel, gesekan, dan saling mengait melawan gaya berat. Partikel halus di bawah sekitar 100 mikrometer cenderung kohesif, sedangkan partikel bulat dan licin mengalir lebih baik.

**Sudut diam** diukur dari kerucut serbuk yang terbentuk setelah dituang lewat corong. Tangen sudutnya sama dengan tinggi kerucut dibagi jari-jari alas. Sudut kecil berarti aliran baik.

```visual
{"id": "sudut", "jenis": "kalkulator", "judul": "Tangen sudut diam", "input": [{"k": "h", "l": "Tinggi kerucut", "v": 3, "u": "cm"}, {"k": "r", "l": "Jari-jari alas", "v": 5, "u": "cm"}], "langkah": [], "hasil": {"l": "Tangen", "f": "h/r", "u": "", "catatan": "Sudut diam adalah arctangen nilai ini."}, "contoh": [{"nama": "h = 5", "nilai": {"h": 5}}]}
```

```visual
{"id": "alir_zona", "jenis": "zona", "judul": "Sudut diam dan aliran (pedoman umum)", "zona": [{"t": "Sangat baik", "sub": "25 sampai 30°", "nada": "good", "butir": ["mengalir bebas"]}, {"t": "Baik", "sub": "31 sampai 35°", "nada": "good", "butir": ["umumnya cukup"]}, {"t": "Cukup sampai sedang", "sub": "36 sampai 45°", "nada": "warn", "butir": ["mungkin perlu pelincir"]}, {"t": "Buruk", "sub": "di atas 46°", "nada": "bad", "butir": ["perlu granulasi"]}]}
```

**Indeks Carr** dan **rasio Hausner** membandingkan bobot jenis curah dan mampat. Serbuk yang banyak memampat saat diketuk menandakan interaksi antarpartikel yang kuat.

```visual
{"id": "carr", "jenis": "kalkulator", "judul": "Indeks Carr dan Hausner", "input": [{"k": "c", "l": "Bobot jenis curah", "v": 0.5, "u": "g/mL"}, {"k": "m", "l": "Bobot jenis mampat", "v": 0.6, "u": "g/mL"}], "langkah": [{"k": "h", "l": "Hausner", "f": "m/c", "u": ""}], "hasil": {"l": "Carr", "f": "(m-c)*100/m", "u": "%", "catatan": "Kecil berarti umumnya alir baik."}, "contoh": [{"nama": "mampat 0,7", "nilai": {"m": 0.7}}]}
```

Perbaikan dilakukan dengan memperbesar ukuran lewat granulasi, mengurangi fraksi halus, menambah **glidan** seperti silika koloidal dalam jumlah kecil, mengendalikan kelembapan, atau memakai alat bantu getar dan pengaduk paksa pada corong mesin.

```visual
{"id": "perbaiki", "jenis": "pohon", "judul": "Algoritma: serbuk tidak mengalir", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Partikel terlalu halus atau kohesif?", "opsi": [{"t": "Ya", "ke": "b"}, {"t": "Tidak", "ke": "c"}]}, "b": {"hasil": "Granulasi atau buang halusnya", "alasan": "Partikel lebih besar mengalir lebih baik.", "nada": "good"}, "c": {"tanya": "Lembap?", "opsi": [{"t": "Ya", "ke": "d"}, {"t": "Tidak", "ke": "e"}]}, "d": {"hasil": "Keringkan dan kendalikan ruang", "alasan": "Jembatan cair menambah lekatan.", "nada": "warn"}, "e": {"hasil": "Tambah glidan", "alasan": "Jumlahnya dibatasi, berlebih malah mengganggu.", "nada": "info"}}}
```

```visual
{"id": "pasangan", "jenis": "pasangan", "judul": "Pasangkan alat dan yang diukur", "pasangan": [{"a": "Ayakan bertingkat", "b": "distribusi serbuk kasar"}, {"a": "Piknometer helium", "b": "bobot jenis sejati"}, {"a": "Alat adsorpsi nitrogen", "b": "luas permukaan"}, {"a": "Corong sudut diam", "b": "sifat alir"}, {"a": "Gelas ukur ketuk", "b": "bobot jenis mampat"}]}
```

Penghalusan atau **pengayakan** juga bagian dari pekerjaan apoteker: derajat halus serbuk dinyatakan menurut nomor ayakan yang ditetapkan farmakope, dan serbuk disaring untuk memperoleh ukuran yang seragam sebelum dicampur.

> [!klinis] Kembali ke pemasok baru
> Kadar sama tidak berarti partikel sama. Partikel halus berbentuk jarum mengalir buruk dan mudah memisah, sehingga keseragaman kandungan terganggu. Distribusi ukuran dan bentuk perlu masuk spesifikasi bahan baku.

> [!warning] Angka ukuran tanpa metode tidak bermakna
> Selalu sebutkan cara ukur dan cara dispersinya saat membandingkan.

> [!tip] Hubungan cepat
> Diameter turun setengah, luas permukaan spesifik naik dua kali.

Aliran tidak cukup dinilai dengan satu angka. Sudut diam, indeks Carr, laju alir lewat lubang, dan pengamatan di mesin yang sebenarnya saling melengkapi. Serbuk yang tampak cukup baik di laboratorium bisa menyumbat corong produksi karena getaran membuat serbuk memadat. Aliran yang terlalu deras pun bermasalah bila disertai pemisahan ukuran, sehingga keseragaman kandungan tetap harus diperiksa di awal, tengah, dan akhir pengisian.

Bila masalah muncul, telusuri urutan sebabnya: apakah bahan baku berubah, apakah kelembapan ruang naik, apakah penggilingan menghasilkan lebih banyak halus, atau apakah pelicin belum tercampur. Jawaban atas pertanyaan itu menentukan apakah cukup menyesuaikan alat atau formula perlu diperbaiki.

Sifat alir juga memengaruhi pelayanan sehari-hari. Puyer yang lembap dan menggumpal sukar dibagi rata, sehingga bungkus pertama dan terakhir bisa berisi jumlah berbeda. Serbuk yang sangat ringan beterbangan saat dituang dan sebagian hilang di udara atau menempel di kertas, sedangkan serbuk bermuatan statis melekat pada mortir. Peracik mengatasinya dengan menambah pengisi yang sesuai, bekerja di ruang yang tidak lembap, memakai alat yang bersih dan kering, serta membagi dengan menimbang bila keseragaman sangat penting, misalnya pada obat berindeks terapi sempit.

Pada akhirnya mikromeritika mengajarkan bahwa serbuk bukan sekadar bobot. Ia kumpulan partikel dengan ukuran, bentuk, permukaan, dan rongga, dan setiap sifat itu meninggalkan jejak pada mutu sediaan yang sampai ke pasien.

Ketika menyusun laporan, cantumkan alat, metode, cara persiapan, jumlah ulangan, dan tanggal bersama angka hasilnya. Sertakan juga gambar mikroskop bila ada, karena satu foto sering menjelaskan sesuatu yang tidak terlihat pada tabel angka, misalnya adanya kristal panjang atau gumpalan. Bila hasil di luar batas, ulangi pengambilan contoh dengan benar sebelum menyimpulkan bahwa bahannya salah. Kebiasaan sederhana ini mencegah perdebatan antarlaboratorium dan memudahkan penelusuran bila masalah produk muncul kemudian hari.

Mahasiswa dapat melatih pemahaman dengan membandingkan dua serbuk di meja: tuangkan lewat corong, ketuk dalam gelas ukur, lalu lihat di bawah mikroskop. Tiga pengamatan itu biasanya sudah cukup menjelaskan mengapa yang satu mengalir lancar dan yang lain tersendat.

## Sudut Dokter

Ukuran partikel menentukan tempat kerja obat hirup, sehingga teknik pemakaian dan alat tidak boleh diganti tanpa penjelasan. Partikel kasar pada tetes mata atau salep mata dapat mengiritasi. Bila pasien mengeluh obat terasa berpasir atau endapan berbeda, sampaikan ke apotek.

## Sudut Apoteker

Apoteker memakai mikromeritika saat menggerus dan mengayak serbuk, memilih ukuran cangkang kapsul, menilai keseragaman campuran, dan menjelaskan mengapa sediaan perlu dikocok. Di industri, ia menetapkan spesifikasi ukuran bahan baku, memantau proses penghalusan, dan menyelidiki masalah aliran.

Bagi industri, pengendalian ukuran partikel juga soal ekonomi. Penghalusan berlebihan memakan energi dan waktu, menambah debu, serta menuntut perlindungan pekerja yang lebih ketat, terutama bila zatnya poten. Penghalusan yang kurang membuat disolusi lambat atau campuran tidak seragam. Titik yang tepat dicari lewat percobaan yang menghubungkan ukuran dengan mutu produk, lalu dijaga sebagai parameter proses. Dengan demikian keputusan ukuran tidak bergantung pada kebiasaan operator, melainkan pada data yang bisa diperiksa dan dipertanggungjawabkan saat audit maupun saat keluhan muncul dari lapangan.

## Pola kasus high-yield {highyield}

- Diameter Stokes dari laju endap.
- Ayakan: serbuk kasar; difraksi laser: rentang lebar.
- Luas spesifik berbanding terbalik dengan diameter.
- Piknometer helium: bobot jenis sejati.
- Porositas = 1 - curah/sejati.
- Sudut diam kecil: aliran baik.
- Inhalasi ideal sekitar 1 sampai 5 mikrometer.

## Flashcard {kartu}

- [ukuran dan distribusi partikel] Apa nama ilmu tentang partikel kecil ini? :: Mikromeritika
- [ukuran dan distribusi partikel] Apa arti diameter ekuivalen suatu partikel padat? :: Diameter bola bersifat sama
- [ukuran dan distribusi partikel] Apa arti modus pada distribusi ukuran partikel? :: Ukuran paling sering muncul
- [ukuran dan distribusi partikel] Apa arti median pada distribusi ukuran partikel? :: Membagi distribusi jadi dua
- [ukuran dan distribusi partikel] Apa arti D90 pada laporan ukuran partikel? :: 90 persen di bawahnya
- [ukuran dan distribusi partikel] Distribusi apa yang didominasi partikel besar? :: Berbasis volume atau bobot
- [metode pengukuran] Metode apa yang sekaligus memperlihatkan bentuk partikel? :: Mikroskop
- [metode pengukuran] Bagaimana urutan lubang pada ayakan bertingkat? :: Besar di atas, kecil bawah
- [metode pengukuran] Hukum apa yang dipakai pada metode sedimentasi? :: Stokes
- [metode pengukuran] Metode apa yang membaca pola hamburan cahaya? :: Difraksi laser
- [metode pengukuran] Mengapa contoh serbuk diambil dari beberapa titik? :: Serbuk bisa memisah
- [metode pengukuran] Apa syarat cairan pendispersi pada pengukuran basah? :: Tidak melarutkan partikel
- [luas permukaan] Apa arti luas permukaan spesifik suatu serbuk? :: Luas per satuan massa
- [luas permukaan] Bagaimana luas spesifik saat diameter diperkecil setengah? :: Menjadi dua kali
- [luas permukaan] Persamaan apa yang mengolah data adsorpsi gas? :: Persamaan BET
- [luas permukaan] Gas apa yang lazim dipakai pada metode adsorpsi? :: Nitrogen
- [luas permukaan] Berapa kisaran ukuran inhalasi menuju paru bawah? :: Sekitar 1 sampai 5 µm
- [luas permukaan] Apa risiko permukaan sangat luas terhadap stabilitas? :: Lembap dan oksidasi meningkat
- [porositas dan bobot jenis serbuk] Volume apa dipakai bobot jenis sejati? :: Volume padatan saja
- [porositas dan bobot jenis serbuk] Alat apa mengukur bobot jenis sejati serbuk? :: Piknometer helium
- [porositas dan bobot jenis serbuk] Apa beda bobot jenis curah dan mampat? :: Sebelum dan sesudah diketuk
- [porositas dan bobot jenis serbuk] Bagaimana rumus porositas total dari bobot jenis? :: 1 - curah per sejati
- [porositas dan bobot jenis serbuk] Apa arti volume curah spesifik serbuk? :: Kebalikan bobot jenis curah
- [porositas dan bobot jenis serbuk] Apa akibat tekanan kempa tinggi pada porositas? :: Porositas berkurang
- [sifat alir] Bagaimana menghitung tangen sudut diam serbuk? :: Tinggi dibagi jari-jari alas
- [sifat alir] Apa arti sudut diam yang kecil? :: Aliran serbuk baik
- [sifat alir] Sifat apa dari partikel sangat halus itu? :: Kohesif dan sukar mengalir
- [sifat alir] Apa nama bahan pelancar aliran serbuk? :: Glidan
- [sifat alir] Sebutkan contoh glidan yang lazim dipakai! :: Silika koloidal
- [sifat alir] Proses apa yang memperbesar ukuran agar mengalir? :: Granulasi
- [sifat alir] Bentuk partikel apa yang cenderung mengalir baik? :: Bulat dan licin
- [sifat alir] Bagaimana rumus indeks Carr suatu serbuk? :: (mampat-curah)/mampat x 100
- [sifat alir] Bagaimana rumus rasio Hausner suatu serbuk? :: Mampat dibagi curah
- [ukuran dan distribusi partikel] Mengapa dua metode bisa memberi angka berbeda? :: Definisi diameternya berbeda
- [metode pengukuran] Alat apa mendeteksi partikel lewat hambatan listrik? :: Penghitung elektronik
- [luas permukaan] Mengapa serbuk terlalu halus bisa lambat larut? :: Menggumpal, luas efektif turun
- [porositas dan bobot jenis serbuk] Mengapa serbuk mengembang perlu cangkang besar? :: Volumenya besar per massa
- [ukuran dan distribusi partikel] Bagaimana volume partikel terhadap diameternya? :: Sebanding pangkat tiga
- [metode pengukuran] Apa keunggulan utama metode ayakan bertingkat? :: Sederhana dan murah
- [sifat alir] Apa sebab serbuk lembap sukar mengalir? :: Jembatan cair menambah lekatan
