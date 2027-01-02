<!-- materi:v2 -->

## Tujuan belajar {tujuan}

- Mengenali jenis data dan skala pengukuran.
- Memilih ukuran pemusatan yang tepat.
- Menghitung dan menafsirkan ukuran sebaran.
- Menyajikan data dengan grafik yang jujur.
- Mengenali bentuk sebaran dan menangani pencilan.

## Kasus pembuka

Sebuah bangsal melaporkan bahwa rata-rata lama rawat pasiennya delapan hari. Ketika datanya dibuka, sebagian besar pasien pulang dalam tiga atau empat hari, dan hanya satu orang dirawat sebulan.

Apakah angka delapan itu menggambarkan pasien yang biasa?

## Peta bab

```visual
{"id": "peta", "jenis": "hierarki", "judul": "Peta isi bab", "akar": {"t": "Deskriptif", "d": "meringkas data", "anak": [{"t": "Jenis", "d": "skala", "anak": [{"t": "Empat"}]}, {"t": "Pusat", "d": "tengah", "anak": [{"t": "Median"}]}, {"t": "Sebaran", "d": "variasi", "anak": [{"t": "SD"}]}, {"t": "Sajian", "d": "grafik", "anak": [{"t": "Histogram"}]}, {"t": "Pencilan", "d": "aneh", "anak": [{"t": "Periksa"}]}]}}
```

Statistika deskriptif meringkas data agar dapat dimengerti. Ia tidak membuktikan apa pun tentang orang di luar data itu, tetapi ia menjadi dasar semua analisis sesudahnya. Ringkasan yang salah pilih dapat menyesatkan sejak awal.

```visual
{"id": "alur_s", "jenis": "skema", "judul": "Dari data ke pemahaman: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"angka\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Data mentah</text></g><g data-tip=\"pusat dan sebar\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ringkasan</text></g><g data-tip=\"pola terlihat\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Gambar</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga langkah"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"angka\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Data mentah</text></g><g data-tip=\"pusat dan sebar\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ringkasan</text></g><g data-tip=\"pola terlihat\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Gambar</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Kumpulkan"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"angka\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Data mentah</text></g><g data-tip=\"pusat dan sebar\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ringkasan</text></g><g data-tip=\"pola terlihat\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Gambar</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Ringkas"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"angka\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Data mentah</text></g><g data-tip=\"pusat dan sebar\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Ringkasan</text></g><g data-tip=\"pola terlihat\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Gambar</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Gambar"]}]}
```

Banyak mahasiswa merasa statistika sulit karena langsung diberi rumus. Padahal pertanyaan pertamanya sederhana: saya punya sekumpulan angka atau label, bagaimana menceritakannya dengan jujur dalam beberapa kalimat dan satu gambar. Bab ini menjawab pertanyaan itu.

Ringkasan selalu membuang rincian. Yang dipertahankan ialah hal yang penting bagi pertanyaan kita, yaitu di mana pusatnya, seberapa tersebar, dan bagaimana bentuknya. Tiga hal itu akan berulang di sepanjang mata kuliah ini.

Data yang dipakai dalam contoh bersifat rekaan agar perhitungannya mudah diikuti dengan tangan.

Kita akan memakai satu cerita yang berulang, yaitu catatan sebuah bangsal berisi umur, jenis kelamin, derajat nyeri, tekanan darah, dan lama rawat tiap pasien. Lima kolom itu sudah mewakili hampir semua jenis data yang akan ditemui.

Sebelum menghitung apa pun, periksa datanya: adakah nilai yang mustahil, seperti umur dua ratus tahun, adakah sel kosong, dan apakah satuannya seragam. Kesalahan pada tahap ini akan ikut sampai ke kesimpulan, betapa pun canggih analisisnya.

Cara belajar yang disarankan: hitung sendiri setiap contoh dengan kertas, lalu cocokkan. Angka yang dipakai sengaja kecil sehingga tidak perlu kalkulator, dan kesalahan hitung biasanya menunjukkan konsep yang belum jelas.

Perhatikan pula kata yang dipakai dalam soal. Kata biasanya, khas, atau mewakili mengarah pada median, sedangkan total atau anggaran mengarah pada rerata.

## Jenis data

```visual
{"id": "jenis", "jenis": "pasangan", "judul": "Jenis variabel", "pasangan": [{"a": "Kategorik", "b": "nama atau peringkat"}, {"a": "Numerik diskret", "b": "hitungan bulat"}, {"a": "Numerik kontinu", "b": "pengukuran"}, {"a": "Biner", "b": "dua kemungkinan"}, {"a": "Bebas dan terikat", "b": "sebab dan akibat"}]}
```

Data dibedakan menjadi **kategorik** dan **numerik**. Data kategorik berisi nama atau peringkat, sedangkan numerik berisi angka hasil hitungan atau pengukuran.

```visual
{"id": "skala", "jenis": "banding", "judul": "Empat skala pengukuran", "baris": ["Contoh"], "panel": [{"judul": "Nominal", "nilai": ["golongan darah"], "nada": "info"}, {"judul": "Ordinal", "nilai": ["derajat nyeri"], "nada": "warn"}, {"judul": "Interval dan rasio", "nilai": ["suhu Celsius, berat"], "nada": "good"}]}
```

Skala **nominal** hanya memberi nama. **Ordinal** memberi urutan tetapi jaraknya tidak tentu. **Interval** memiliki jarak sama tanpa nol mutlak, dan **rasio** memiliki nol mutlak sehingga perbandingan kali bermakna.

Jenis data menentukan ringkasan, grafik, dan uji yang boleh dipakai.

Satuan analisis juga harus jelas. Apakah satu baris data mewakili satu pasien, satu kunjungan, atau satu resep. Bila seorang pasien muncul sepuluh kali dan dihitung sebagai sepuluh orang, ringkasan menjadi bias.

Data kategorik sering dikodekan dengan angka, misalnya satu untuk laki-laki dan dua untuk perempuan. Kode itu hanya label; menghitung reratanya tidak bermakna. Perangkat lunak akan tetap mengeluarkan angka, sehingga kita yang harus tahu apa yang masuk akal.

Data numerik bisa diubah menjadi kategori, misalnya umur menjadi kelompok usia. Pengelompokan memudahkan pembacaan tetapi membuang informasi, dan batas kelompok yang dipilih belakangan dapat dipakai untuk membuat hasil tampak menarik.

Skala menentukan operasi yang bermakna. Suhu 20 derajat Celsius tidak dua kali lebih panas daripada 10 derajat karena nolnya ditetapkan, sedangkan massa 20 gram memang dua kali 10 gram.

Untuk melatih mata, tentukan jenis tiap kolom cerita bangsal tadi. Umur adalah numerik, jenis kelamin nominal, derajat nyeri ordinal, tekanan darah numerik kontinu, dan lama rawat numerik diskret bila dihitung dalam hari utuh.

Skor nyeri nol sampai sepuluh sering diperlakukan sebagai angka. Itu dapat diterima dengan hati-hati, tetapi perlu diingat bahwa jarak antara dua dan tiga belum tentu sama dengan jarak antara delapan dan sembilan. Karena itu median sering lebih aman.

Variabel bebas ialah yang diduga memengaruhi, variabel terikat ialah yang diamati hasilnya. Penamaan ini bergantung pada pertanyaan penelitian, bukan pada sifat angkanya.

Dengan mengenali jenis data, setengah keputusan analisis sudah diambil. Seorang yang menghitung rerata golongan darah memperlihatkan bahwa langkah ini terlewat, walaupun perhitungannya benar secara aritmetika.

Tuliskan jenis setiap variabel di awal, misalnya dalam sebuah kamus data yang memuat nama kolom, arti, satuan, dan kode. Dokumen kecil itu menyelamatkan banyak waktu ketika data dibuka lagi setahun kemudian atau diteruskan kepada orang lain.

Dengan jenis data sudah dikenali, kita dapat menanyakan pertanyaan pertama yang paling sering diajukan orang terhadap sekumpulan angka: di sekitar nilai berapa data itu berkumpul.

## Ukuran pemusatan

```visual
{"id": "pusat_s", "jenis": "skema", "judul": "Tiga ukuran pusat: ketuk", "panel": [{"judul": "Utuh", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"jumlah dibagi n\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Rerata</text></g><g data-tip=\"nilai tengah\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Median</text></g><g data-tip=\"paling sering\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Modus</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "Semua", "nada": "info", "butir": ["Tiga cara"]}, {"judul": "1", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"jumlah dibagi n\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Rerata</text></g><g data-tip=\"nilai tengah\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Median</text></g><g data-tip=\"paling sering\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Modus</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "1", "nada": "info", "butir": ["Rerata"]}, {"judul": "2", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"jumlah dibagi n\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Rerata</text></g><g data-tip=\"nilai tengah\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Median</text></g><g data-tip=\"paling sering\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Modus</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "2", "nada": "warn", "butir": ["Median"]}, {"judul": "3", "svg": "<svg viewBox=\"0 0 360 90\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Inter, system-ui, sans-serif\"><g data-tip=\"jumlah dibagi n\"><rect x=\"10\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"62.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Rerata</text></g><g data-tip=\"nilai tengah\"><rect x=\"137\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--blue)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"189.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Median</text></g><g data-tip=\"paling sering\"><rect x=\"264\" y=\"30\" width=\"105\" height=\"36\" rx=\"10\" fill=\"var(--surface)\" stroke=\"var(--red)\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/><text x=\"316.5\" y=\"51.9\" font-size=\"11\" font-weight=\"700\" fill=\"var(--fg)\" text-anchor=\"middle\">Modus</text></g><path d=\"M116 48 L136 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"136,48 129.7,51.0 129.7,45.0\" fill=\"var(--muted)\"/><path d=\"M243 48 L263 48\" fill=\"none\" stroke=\"var(--muted)\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><polygon points=\"263,48 256.7,51.0 256.7,45.0\" fill=\"var(--muted)\"/></svg>", "tab": "3", "nada": "good", "butir": ["Modus"]}]}
```

**Rerata** dihitung dari jumlah data dibagi banyaknya. **Median** adalah nilai tengah setelah diurutkan. **Modus** nilai yang paling sering muncul.

```visual
{"id": "kalk_rerata", "jenis": "kalkulator", "judul": "Rerata tiga nilai", "input": [{"k": "a", "l": "Nilai 1", "v": 120, "u": "mmHg"}, {"k": "b", "l": "Nilai 2", "v": 130, "u": "mmHg"}, {"k": "c", "l": "Nilai 3", "v": 140, "u": "mmHg"}], "langkah": [], "hasil": {"l": "Rerata", "f": "(a+b+c)/3", "u": "mmHg", "catatan": "Jumlah dibagi tiga."}, "contoh": [{"nama": "lain", "nilai": {"a": 100, "b": 110, "c": 180}}]}
```

Rerata memakai seluruh nilai sehingga peka terhadap nilai ekstrem. Median hanya memperhatikan posisi sehingga tahan terhadap pencilan.

```visual
{"id": "pilih_pusat", "jenis": "banding", "judul": "Kapan memakai apa", "baris": ["Cocok bila"], "panel": [{"judul": "Rerata", "nilai": ["simetris, tanpa pencilan"], "nada": "good"}, {"judul": "Median", "nilai": ["miring atau ada pencilan"], "nada": "warn"}, {"judul": "Modus", "nilai": ["data kategorik"], "nada": "info"}]}
```

Pada data lama rawat, biaya, atau konsentrasi obat yang sering miring, median biasanya lebih mewakili pasien yang khas.

Contoh: lima tekanan darah sistolik 110, 120, 120, 130, dan 170. Reratanya 130, mediannya 120, dan modusnya 120. Satu nilai tinggi mengangkat rerata tetapi tidak menggeser median. Keduanya benar, hanya menjawab pertanyaan yang berbeda.

Bila yang ditanyakan total kebutuhan, misalnya biaya keseluruhan bangsal, rerata tetap berguna karena rerata dikali jumlah pasien memberi total. Bila yang ditanyakan seperti apa pasien yang biasa, median lebih tepat.

Rerata dari rerata kelompok tidak sama dengan rerata seluruh orang bila ukuran kelompoknya berbeda. Gunakan rerata berbobot, yaitu tiap rerata dikalikan jumlah anggotanya.

Untuk data dengan jumlah genap, misalnya 3, 5, 7, dan 11, median ialah rata-rata dua nilai tengah, yaitu 6. Median tidak harus berupa nilai yang benar-benar ada pada data.

Modus dapat lebih dari satu. Sebaran dengan dua puncak sering menandakan dua kelompok berbeda yang tercampur, misalnya pasien anak dan dewasa. Meringkasnya dengan satu rerata menghasilkan angka yang tidak mewakili siapa pun.

Rerata geometrik dipakai untuk data yang berubah secara kali lipat, misalnya titer antibodi atau rasio kadar obat pada uji bioekivalensi. Ia dihitung dengan logaritma, dan tidak sama dengan rerata biasa. Cukup kenali kegunaannya pada tahap ini.

Setiap ukuran pusat memberi jawaban yang berbeda, sehingga laporan yang jujur menyebut ukuran mana yang dipakai dan mengapa, bukan sekadar menulis kata rata-rata.

Pusat yang sama belum berarti keadaan yang sama, sehingga pertanyaan berikutnya ialah seberapa jauh nilai-nilai itu tersebar di sekitar pusatnya.

## Ukuran sebaran

```visual
{"id": "sebar", "jenis": "pasangan", "judul": "Ukuran sebaran", "pasangan": [{"a": "Rentang", "b": "maksimum kurang minimum"}, {"a": "Rentang antarkuartil", "b": "Q3 kurang Q1"}, {"a": "Varians", "b": "rerata kuadrat simpangan"}, {"a": "Simpang baku", "b": "akar varians"}, {"a": "Koefisien variasi", "b": "SD dibagi rerata"}]}
```

Dua kelompok dapat memiliki rerata sama tetapi variasi sangat berbeda. Karena itu pusat selalu dilaporkan bersama **sebaran**.

```visual
{"id": "hitung_sd", "jenis": "alur", "judul": "Menghitung simpang baku sampel", "langkah": [{"t": "Cari rerata", "d": "", "nada": "info"}, {"t": "Kurangkan tiap data, kuadratkan", "d": "", "nada": "warn"}, {"t": "Jumlahkan, bagi n kurang satu", "d": "", "nada": "warn"}, {"t": "Tarik akar", "d": "", "nada": "good"}]}
```

**Simpang baku** menggambarkan jarak khas data dari reratanya. Untuk sampel, pembaginya n kurang satu.

```visual
{"id": "kuartil", "jenis": "alur", "judul": "Lima angka ringkasan", "langkah": [{"t": "Minimum", "d": "", "nada": "info"}, {"t": "Kuartil satu", "d": "", "nada": "info"}, {"t": "Median dan kuartil tiga", "d": "", "nada": "warn"}, {"t": "Maksimum", "d": "", "nada": "good"}]}
```

**Rentang antarkuartil** mencakup separuh data di tengah, sehingga tidak terpengaruh ekstrem.

```visual
{"id": "kalk_cv", "jenis": "kalkulator", "judul": "Koefisien variasi", "input": [{"k": "s", "l": "Simpang baku", "v": 10, "u": "mg"}, {"k": "m", "l": "Rerata", "v": 200, "u": "mg"}], "langkah": [], "hasil": {"l": "CV", "f": "s*100/m", "u": "persen", "catatan": "SD dibagi rerata."}, "contoh": [{"nama": "lain", "nilai": {"s": 6, "m": 50}}]}
```

**Koefisien variasi** membandingkan variasi antarbesaran yang satuannya atau reratanya berbeda, misalnya presisi dua metode analisis.

Contoh hitungan simpang baku untuk data 2, 4, dan 6. Reratanya 4, simpangannya minus 2, 0, dan 2, kuadratnya 4, 0, dan 4. Jumlahnya 8, dibagi dua menjadi 4, dan akarnya 2. Jadi simpang bakunya 2.

Simpang baku kecil berarti nilai berkerumun dekat rerata. Ia berbeda dari galat baku, yang menggambarkan ketidakpastian rerata dan akan dibahas pada bab berikutnya. Menukar keduanya membuat variasi tampak lebih kecil daripada kenyataan.

Pada sebaran mendekati normal, sekitar 68 persen data berada dalam satu simpang baku dari rerata dan sekitar 95 persen dalam dua simpang baku. Aturan ini tidak berlaku untuk sebaran yang sangat miring.

Satuan simpang baku sama dengan satuan datanya, sedangkan varians memakai satuan kuadrat sehingga lebih sulit ditafsirkan.

```visual
{"id": "kalk_rentang", "jenis": "kalkulator", "judul": "Rentang antarkuartil", "input": [{"k": "a", "l": "Kuartil 1", "v": 3, "u": "hari"}, {"k": "c", "l": "Kuartil 3", "v": 7, "u": "hari"}], "langkah": [], "hasil": {"l": "IQR", "f": "c-a", "u": "hari", "catatan": "Q3 dikurangi Q1."}, "contoh": [{"nama": "lain", "nilai": {"a": 10, "c": 25}}]}
```

Kuartil dihitung dengan beberapa konvensi yang sedikit berbeda antarperangkat lunak. Perbedaannya kecil pada data besar, tetapi dapat terlihat pada sampel kecil. Yang penting konsisten dan menyebut perangkat yang dipakai.

Rentang memakai dua nilai paling ekstrem sehingga sangat peka dan cenderung membesar bila sampel makin banyak. Karena itu rentang antarkuartil atau simpang baku lebih sering dilaporkan.

Bila sebaran dua kelompok dibandingkan, lihat pusat dan sebarannya bersama. Rerata yang berbeda sedikit dengan sebaran yang lebar berarti banyak individu dari kedua kelompok saling tumpang tindih.

Dalam mutu sediaan, variasi adalah perhatian utama. Tablet dengan rerata bobot tepat tetapi simpang baku besar berarti sebagian tablet mengandung obat terlalu sedikit dan sebagian terlalu banyak. Rerata yang bagus tidak menebus keragaman yang buruk.

Karena itu uji keseragaman memeriksa tiap unit, bukan hanya rata-ratanya, dan presisi metode dilaporkan sebagai koefisien variasi dari pengukuran berulang.

Angka ringkasan yang sudah dipilih kemudian perlu ditampilkan agar orang lain dapat membacanya dengan cepat dan benar, baik lewat tabel maupun gambar.

## Penyajian data

```visual
{"id": "grafik", "jenis": "banding", "judul": "Grafik sesuai data", "baris": ["Data"], "panel": [{"judul": "Diagram batang", "nilai": ["kategorik"], "nada": "info"}, {"judul": "Histogram", "nilai": ["numerik kontinu"], "nada": "good"}, {"judul": "Boxplot", "nilai": ["banding sebaran"], "nada": "warn"}]}
```

Grafik dipilih menurut jenis data. Batang untuk kategori dipisah celah, histogram untuk numerik kontinu tanpa celah, dan boxplot untuk membandingkan sebaran antarkelompok.

```visual
{"id": "kalk_persen", "jenis": "kalkulator", "judul": "Persentase kategori", "input": [{"k": "k", "l": "Jumlah kategori", "v": 30, "u": "orang"}, {"k": "n", "l": "Total", "v": 120, "u": "orang"}], "langkah": [], "hasil": {"l": "Persen", "f": "k*100/n", "u": "persen", "catatan": "Kategori dibagi total."}, "contoh": [{"nama": "lain", "nilai": {"k": 45, "n": 150}}]}
```

Persentase selalu disertai jumlah, karena 50 persen dari dua orang berbeda maknanya dengan 50 persen dari dua ratus orang.

```visual
{"id": "sesat", "jenis": "pasangan", "judul": "Grafik yang menyesatkan", "pasangan": [{"a": "Sumbu terpotong", "b": "selisih dibesarkan"}, {"a": "Tiga dimensi", "b": "proporsi kabur"}, {"a": "Skala tak sama", "b": "perbandingan rusak"}, {"a": "Tanpa n", "b": "tak tahu dasar"}, {"a": "Terlalu banyak irisan", "b": "sulit dibaca"}]}
```

Tabel yang baik punya judul, satuan, jumlah sampel, dan keterangan singkatan. Pembaca sebaiknya dapat memahaminya tanpa membaca teks.

Pilih grafik yang menjawab satu pertanyaan. Grafik yang mencoba menampilkan semua hal sekaligus biasanya tidak menampilkan apa pun dengan jelas. Warna dipakai untuk membedakan, bukan menghias.

Diagram lingkaran bekerja hanya untuk sedikit kategori dengan perbedaan besar. Untuk membandingkan, panjang batang lebih mudah dibaca mata daripada luas irisan.

Data berpasangan atau berulang, misalnya tekanan darah sebelum dan sesudah, lebih jelas dengan garis yang menghubungkan titik tiap orang daripada dua batang rerata, karena perubahan individual terlihat.

Lebar kelas pada histogram memengaruhi kesan. Terlalu lebar menyembunyikan puncak, terlalu sempit membuat gambar bergerigi. Coba beberapa lebar sebelum memutuskan, dan jangan memilih yang paling menguntungkan kesimpulan.

Boxplot memperlihatkan median sebagai garis di dalam kotak, kuartil sebagai tepi kotak, dan titik terpisah untuk nilai yang jauh. Bila sampel kecil, menampilkan semua titik lebih jujur daripada kotak saja.

Sebelum membuat grafik, putuskan pesan yang ingin disampaikan dalam satu kalimat, lalu periksa apakah pembaca yang tidak mengenal data dapat sampai pada kalimat itu hanya dari gambar dan judulnya. Bila tidak, sederhanakan.

Grafik juga membuka hal yang tidak tampak dalam angka ringkasan, yaitu bentuk sebaran dan adanya nilai yang menyendiri jauh dari kelompoknya.

## Distribusi dan pencilan

```visual
{"id": "bentuk", "jenis": "banding", "judul": "Bentuk sebaran", "baris": ["Hubungan"], "panel": [{"judul": "Simetris", "nilai": ["rerata sama median"], "nada": "good"}, {"judul": "Miring kanan", "nilai": ["rerata di atas median"], "nada": "warn"}, {"judul": "Miring kiri", "nilai": ["rerata di bawah median"], "nada": "info"}]}
```

Bentuk sebaran dilihat dari histogram. Sebaran **simetris** memiliki rerata dan median berdekatan. Pada sebaran **miring ke kanan**, ekor panjang berada di nilai besar dan rerata terdorong ke atas.

```visual
{"id": "pencilan", "jenis": "alur", "judul": "Menangani pencilan", "langkah": [{"t": "Temukan", "d": "", "nada": "info"}, {"t": "Periksa salah catat", "d": "", "nada": "warn"}, {"t": "Nilai kemungkinan biologis", "d": "", "nada": "warn"}, {"t": "Laporkan keputusan", "d": "", "nada": "good"}]}
```

**Pencilan** ialah nilai yang jauh dari yang lain. Ia bisa berarti salah catat, salah ukur, atau memang nyata.

```visual
{"id": "lapor", "jenis": "banding", "judul": "Cara melaporkan", "baris": ["Contoh"], "panel": [{"judul": "Normal", "nilai": ["rerata dan simpang baku"], "nada": "good"}, {"judul": "Miring", "nilai": ["median dan antarkuartil"], "nada": "warn"}, {"judul": "Kategorik", "nilai": ["jumlah dan persen"], "nada": "info"}]}
```

```visual
{"id": "pilih", "jenis": "pohon", "judul": "Ringkasan apa yang dipakai?", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Apakah datanya kategorik?", "opsi": [{"t": "Ya", "ke": "x"}, {"t": "Tidak", "ke": "b"}]}, "x": {"hasil": "Jumlah dan persen", "alasan": "Sajikan batang.", "nada": "good"}, "b": {"tanya": "Apakah sebarannya miring atau ada pencilan?", "opsi": [{"t": "Ya", "ke": "y"}, {"t": "Tidak", "ke": "c"}]}, "y": {"hasil": "Median dan antarkuartil", "alasan": "Sajikan boxplot.", "nada": "warn"}, "c": {"hasil": "Rerata dan simpang baku", "alasan": "Sajikan histogram.", "nada": "good"}}}
```

> [!klinis] Pasien khas
> Median sering lebih mewakili pengalaman pasien daripada rerata.

> [!warning] Jangan hapus diam-diam
> Membuang data tanpa alasan tertulis merusak kejujuran penelitian.

Aturan pengenal pencilan yang sering dipakai ialah nilai di bawah Q1 dikurangi satu setengah kali rentang antarkuartil, atau di atas Q3 ditambah kelipatan yang sama. Aturan itu hanya menandai untuk diperiksa, bukan perintah untuk membuang.

Bila pencilan berasal dari salah catat, perbaiki dari sumber aslinya dan catat perubahannya. Bila nyata, laporkan analisis dengan dan tanpa nilai itu agar pembaca melihat pengaruhnya.

Transformasi, misalnya logaritma, dapat membuat sebaran miring menjadi lebih simetris sehingga analisis lebih sesuai. Hasilnya kemudian dikembalikan ke satuan asli saat dilaporkan.

Pada data klinis, nilai ekstrem sering justru paling penting. Satu pasien dengan lama rawat sebulan mungkin mengalami komplikasi yang perlu dipelajari. Membuangnya demi grafik yang rapi berarti membuang pelajaran.

Catat pula batas bawah pengukuran. Hasil laboratorium yang tertulis di bawah batas deteksi bukan nol, dan memperlakukannya sebagai nol menggeser rerata.

Ringkasan angka tanpa melihat gambar dapat menipu. Sekumpulan data yang berbeda bentuk bisa memiliki rerata dan simpang baku yang sama persis. Selalu gambar datanya lebih dulu sebelum memilih ringkasan.

## Penerapan: kembali ke lama rawat

Rerata delapan hari ditarik oleh satu pasien. Laporkan median dan rentang antarkuartil, tampilkan grafik, dan sebutkan kasus yang lama itu beserta penjelasannya.

```visual
{"id": "kasus", "jenis": "pohon", "judul": "Kasus berjalan: lama rawat pasien", "mulai": "a", "labelHasil": "Keputusan", "simpul": {"a": {"tanya": "Data lama rawat 2, 3, 3, 4, 30 hari. Ringkasan utama?", "opsi": [{"t": "Median dan antarkuartil", "ke": "b"}, {"t": "Rerata saja", "ke": "x1"}]}, "x1": {"hasil": "Menyesatkan", "alasan": "Satu nilai besar menarik rerata.", "nada": "bad"}, "b": {"tanya": "Nilai 30 ternyata benar. Lalu?", "opsi": [{"t": "Pertahankan dan jelaskan", "ke": "c"}, {"t": "Hapus agar rapi", "ke": "x2"}]}, "x2": {"hasil": "Bias", "alasan": "Data benar tidak boleh dibuang.", "nada": "bad"}, "c": {"hasil": "Tepat", "alasan": "Jujur dan informatif.", "nada": "good"}}}
```

Pertanyaan yang baik kepada penyusun laporan: berapa banyak pasiennya, apa satuan analisisnya, dan adakah yang dikeluarkan. Jawaban atas tiga hal itu sering lebih penting daripada angka utamanya.

Laporan yang baik juga menyebut data yang hilang, karena pasien yang datanya tidak ada mungkin berbeda dari yang ada.

Untuk kasus pembuka, kalimat laporan yang baik misalnya: median lama rawat tiga hari dengan rentang antarkuartil tiga sampai empat hari, satu pasien dirawat tiga puluh hari karena komplikasi. Pembaca memperoleh gambaran pasien biasa dan pengecualiannya sekaligus.

## Sudut Dokter

Dokter yang membaca laporan menanyakan bentuk sebaran sebelum percaya pada rerata, karena keputusan untuk pasien tunggal tidak cukup dari satu angka.

Saat membahas laporan dengan tim, dokter dapat meminta grafik per pasien bila keputusan menyangkut individu, karena ringkasan kelompok tidak menggambarkan setiap orang.

## Sudut Apoteker

Apoteker memakai ringkasan ini untuk memantau kadar obat, pemakaian antibiotik, dan mutu sediaan, serta menyajikannya secara jujur.

Saat menyusun laporan pemakaian obat bulanan, tampilkan angka bersama satuannya dan jumlah dasar, serta tandai bila ada perubahan cara pencatatan yang memengaruhi perbandingan antarbulan.

Sebagai latihan, ambil sepuluh angka apa saja dari keseharian, urutkan, hitung rerata, median, dan rentangnya, lalu tambahkan satu angka yang sangat besar dan lihat mana yang berubah paling banyak.

Latihan singkat itu memberi pemahaman yang tidak didapat hanya dari membaca definisi, dan sekaligus menunjukkan mengapa pemilihan ukuran bukan soal selera.

Apoteker juga dapat menyajikan rerata waktu tunggu resep bersama median dan nilai terlama, sehingga pimpinan melihat baik pengalaman biasa maupun kasus yang perlu diperbaiki.

Bila angka tampak terlalu bagus, periksa cara pengumpulannya sebelum merayakannya.

Bila ada data yang hilang, sebutkan jumlahnya di bawah tabel sehingga pembaca tahu ringkasan dihitung dari berapa orang.

Rangkaiannya singkat: kenali jenis data, pilih pusat dan sebaran yang sesuai, gambar datanya, lalu periksa nilai yang ganjil sebelum menarik kesimpulan apa pun.

Urutan itu sama pada laporan kecil di apotek maupun pada penelitian besar dengan ribuan peserta.

Bawalah selalu kebiasaan baik yang sederhana itu ke bab berikutnya, karena peluang dan pengujian hipotesis berdiri di atas ringkasan yang sama. Orang yang keliru meringkas pada tahap awal akan keliru pula saat menafsirkan hasil uji, sebaik apa pun perangkat lunak yang dipakainya.

## Pola kasus high-yield {highyield}

- Nominal, ordinal, interval, rasio.
- Miring: pakai median.
- SD sebaran, bukan ketidakpastian rerata.
- Histogram untuk kontinu.
- Pencilan diperiksa, bukan dibuang otomatis.

## Flashcard {kartu}

- [jenis data] Apa jenis data golongan darah? :: Nominal tanpa urutan apa
- [jenis data] Apa jenis data derajat nyeri? :: Ordinal punya urutan saja
- [jenis data] Apa ciri skala rasio itu? :: Memiliki titik nol mutlak
- [jenis data] Apa contoh skala interval umum? :: Suhu dalam derajat Celsius
- [jenis data] Apa contoh data numerik diskret? :: Jumlah anak dalam keluarga
- [jenis data] Apa contoh data numerik kontinu? :: Berat badan hasil pengukuran
- [jenis data] Apa nama data dua kemungkinan? :: Data biner ya tidak
- [jenis data] Apa pengaruh jenis data terhadap? :: Pemilihan ringkasan dan uji
- [ukuran pemusatan] Apa cara menghitung nilai rerata? :: Jumlah data dibagi banyaknya
- [ukuran pemusatan] Apa arti median dari data? :: Nilai tengah setelah urut
- [ukuran pemusatan] Apa arti modus dari data? :: Nilai paling sering muncul
- [ukuran pemusatan] Apa ukuran peka terhadap pencilan? :: Rerata memakai semua nilai
- [ukuran pemusatan] Apa ukuran tahan terhadap pencilan? :: Median memakai posisi tengah
- [ukuran pemusatan] Apa pilihan untuk data miring? :: Median dan rentang antarkuartil
- [ukuran pemusatan] Apa ukuran untuk data nominal? :: Modus atau proporsi kategori
- [ukuran pemusatan] Apa median bila data genap? :: Rata dua nilai tengah
- [ukuran sebaran] Apa rumus rentang sebuah data? :: Maksimum dikurangi nilai minimum
- [ukuran sebaran] Apa arti rentang antar kuartil? :: Kuartil tiga kurang satu
- [ukuran sebaran] Apa hubungan varians dan SD? :: SD adalah akar varians
- [ukuran sebaran] Apa pembagi varians untuk sampel? :: Jumlah sampel dikurangi satu
- [ukuran sebaran] Apa arti koefisien variasi itu? :: SD dibagi rerata persen
- [ukuran sebaran] Apa kegunaan koefisien variasi utama? :: Membandingkan presisi beda skala
- [ukuran sebaran] Apa laporan bersama ukuran pusat? :: Selalu sertakan ukuran sebaran
- [ukuran sebaran] Apa persen data antar kuartil? :: Lima puluh persen tengah
- [penyajian data] Apa grafik cocok data kategorik? :: Diagram batang terpisah celah
- [penyajian data] Apa grafik cocok data kontinu? :: Histogram tanpa celah antarkolom
- [penyajian data] Apa grafik membandingkan sebaran kelompok? :: Boxplot lima angka ringkasan
- [penyajian data] Apa wajib menyertai persentase itu? :: Jumlah dasar atau n
- [penyajian data] Apa akibat sumbu yang terpotong? :: Selisih tampak lebih besar
- [penyajian data] Apa isi tabel yang baik? :: Judul satuan jumlah sampel
- [penyajian data] Apa masalah grafik tiga dimensi? :: Proporsi menjadi kabur dibaca
- [penyajian data] Apa tujuan utama sebuah grafik? :: Memperlihatkan pola secara jujur
- [distribusi dan pencilan] Apa ciri sebaran yang simetris? :: Rerata dan median berdekatan
- [distribusi dan pencilan] Apa letak ekor miring kanan? :: Di nilai yang besar
- [distribusi dan pencilan] Apa hubungan pada miring kanan? :: Rerata lebih dari median
- [distribusi dan pencilan] Apa arti sebuah nilai pencilan? :: Jauh dari nilai lain
- [distribusi dan pencilan] Apa langkah pertama temukan pencilan? :: Periksa kemungkinan salah catat
- [distribusi dan pencilan] Apa dilakukan bila pencilan benar? :: Pertahankan lalu jelaskan alasannya
- [distribusi dan pencilan] Apa laporan untuk sebaran normal? :: Rerata serta simpang baku
- [distribusi dan pencilan] Apa larangan terhadap data aneh? :: Menghapus tanpa alasan tertulis
