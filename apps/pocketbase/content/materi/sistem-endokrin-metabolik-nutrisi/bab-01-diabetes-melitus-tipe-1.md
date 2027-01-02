<!-- materi:v2 -->

## Tujuan Belajar {tujuan}

Setelah mempelajari bab ini, mahasiswa diharapkan mampu:

- menjelaskan patogenesis DM tipe 1;
- menegakkan diagnosis diabetes;
- menyusun regimen insulin basal-bolus;
- mengedukasi pasien tentang hipoglikemia dan hari sakit.

## Gambaran Besar

**DM tipe 1**: **kerusakan autoimun sel beta pankreas** (diperantarai sel T) sehingga terjadi **defisiensi insulin absolut**. Sering muncul pada anak dan remaja, tetapi bisa pada usia berapa pun.

![Pankreas dan pulau Langerhans; sel beta menghasilkan insulin.](https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e0/1820_The_Pancreas.jpg/960px-1820_The_Pancreas.jpg "1820 The Pancreas, OpenStax College, via Wikimedia Commons, CC BY 3.0")

Penanda: **anti-GAD65**, anti-IA-2, anti-ZnT8, autoantibodi insulin. **C-peptide rendah** menunjukkan produksi insulin sendiri sudah minim.

Tanpa insulin: glukosa tidak masuk sel (hiperglikemia), lemak dipecah menjadi **keton** (ketoasidosis).

## Gejala dan Diagnosis {klinis}

**Poliuria, polidipsia, polifagia, berat badan turun**, lemas; anak bisa **mengompol lagi**. Sering baru terdiagnosis saat **ketoasidosis**.

![Gejala utama diabetes melitus; beberapa lebih menonjol pada tipe 1.](https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Main_symptoms_of_diabetes.png/960px-Main_symptoms_of_diabetes.png "Main symptoms of diabetes, Mikael Häggström, via Wikimedia Commons, Public domain")

Kriteria diabetes (salah satu):

- gula darah sewaktu **200 atau lebih** disertai gejala klasik;
- gula darah puasa **126 atau lebih**;
- 2 jam TTGO **200 atau lebih**;
- **HbA1c 6,5% atau lebih**.

## Terapi Insulin

**Insulin wajib seumur hidup.** Regimen **basal-bolus** meniru tubuh:

- **Kerja cepat** (lispro, aspart, glulisine): sesaat sebelum makan.
- **Kerja pendek** (regular): sekitar 30 menit sebelum makan; bisa intravena.
- **Kerja menengah** (NPH).
- **Kerja panjang** (glargine, detemir, degludec): basal.

Dosis total awal sekitar **0,5–1 unit/kg/hari**, lebih tinggi saat pubertas. Basal kira-kira 40–50%.

![Pena insulin untuk penyuntikan subkutan.](https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Insulin_pen.JPG/960px-Insulin_pen.JPG "Insulin pen, No machine-readable author provided. PerPlex assumed (based, via Wikimedia Commons, Public domain")

Rotasi tempat suntik mencegah **lipohipertrofi**. **Fase bulan madu**: kebutuhan insulin turun sementara, insulin tidak boleh dihentikan.

```visual
{"jenis":"banding","judul":"Jenis insulin menurut lama kerja","panel":[{"judul":"Cepat","nilai":["Lispro, aspart, glulisine","Sesaat sebelum makan","Menutup gula makan"],"nada":"bad"},{"judul":"Pendek","nilai":["Regular","30 menit sebelum makan","Gula makan; bisa intravena"],"nada":"warn"},{"judul":"Panjang","nilai":["Glargine, detemir, degludec","Sekali sehari","Basal"],"nada":"info"}],"baris":["Contoh","Kapan disuntik","Fungsi"]}
```

```visual
{"jenis":"kalkulator","judul":"Perkiraan dosis insulin awal","input":[{"k":"bb","l":"Berat badan","v":30,"u":"kg"},{"k":"d","l":"Dosis per kg per hari","v":0.8,"u":"unit"}],"langkah":[{"k":"t","l":"Total harian","f":"bb*d","u":"unit","tampil":"berat x dosis"},{"k":"b","l":"Porsi basal sekitar setengah","f":"t*0.45","u":"unit","tampil":"total x 45%"},{"k":"p","l":"Porsi prandial","f":"t-b","u":"unit","tampil":"total - basal"}],"hasil":{"l":"Dosis per kali makan (3 kali)","f":"p/3","u":"unit","catatan":"Titik awal belajar; dosis nyata disesuaikan hasil pemantauan gula."},"contoh":[{"nama":"Anak 20 kg","nilai":{"bb":20,"d":0.7}},{"nama":"Remaja 50 kg","nilai":{"bb":50,"d":1}}]}
```

## Pemantauan

Cek gula mandiri beberapa kali sehari atau sensor kontinu; **HbA1c tiap 3 bulan**, target umumnya **kurang dari 7%**. Hitung karbohidrat. Skrining penyakit autoimun penyerta (**tiroid**, celiac).

![Glukometer untuk pemeriksaan gula darah.](https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Glucometer.jpg/960px-Glucometer.jpg "Glucometer, Anelya Topoleva, via Wikimedia Commons, CC BY-SA 4.0")

- **Fenomena fajar**: gula pagi tinggi karena hormon kontra-insulin.
- **Efek Somogyi**: gula pagi tinggi setelah **hipoglikemia** malam; cek gula dini hari.

```visual
{"jenis":"pohon","judul":"Gula pagi tinggi: kenapa?","simpul":{"g":{"tanya":"Gula darah sekitar pukul 3 pagi?","opsi":[{"t":"Rendah","ke":"s"},{"t":"Normal atau tinggi","ke":"f"}]},"s":{"hasil":"Efek Somogyi","alasan":"Rebound setelah hipoglikemia: kurangi atau geser insulin malam","nada":"warn"},"f":{"hasil":"Fenomena fajar atau insulin basal kurang","alasan":"Sesuaikan insulin basal","nada":"info"}},"labelHasil":"Penyebab","mulai":"g"}
```

## Edukasi Keselamatan

- **Hipoglikemia**: 15 g gula cepat, cek ulang 15 menit. Tidak sadar: **glukagon** atau dekstrosa intravena.
- **Hari sakit**: **jangan menghentikan insulin basal**, cek keton dan gula lebih sering, cukup cairan.

> [!warning] Hari sakit
> - Insulin basal tidak boleh dihentikan walau tidak mau makan

## High-Yield & Jebakan Ujian {highyield}

- Anti-GAD dan C-peptide rendah: tipe 1.
- Muntah dan nyeri perut pada anak: cek gula, ingat ketoasidosis.
- Tipe 1 tidak diobati dengan obat antidiabetes oral saja.
- Gula pagi tinggi: bedakan fajar dan Somogyi.

## Flashcard {kartu}

- [Patogenesis] Apa mekanisme dasar diabetes melitus tipe 1? :: Destruksi autoimun sel beta pankreas.
- [Antibodi] Sebutkan autoantibodi penanda diabetes tipe 1. :: Anti-GAD65, anti-IA-2, dan anti-ZnT8.
- [C-peptide] Bagaimana kadar C-peptide pada diabetes tipe 1? :: Rendah atau tidak terdeteksi.
- [Gejala] Sebutkan gejala klasik diabetes melitus. :: Poliuria, polidipsia, polifagia, berat turun.
- [GDP] Berapa batas gula puasa untuk diagnosis diabetes? :: 126 mg/dL atau lebih.
- [HbA1c] Berapa batas HbA1c untuk diagnosis diabetes? :: 6,5 persen atau lebih.
- [Cepat] Sebutkan contoh insulin analog kerja cepat. :: Lispro, aspart, dan glulisine.
- [Basal] Sebutkan contoh insulin kerja panjang. :: Glargine, detemir, dan degludec.
- [IV] Insulin jenis apa lazim diberikan secara intravena? :: Insulin reguler.
- [Lipo] Bagaimana mencegah lipohipertrofi akibat suntikan insulin? :: Merotasi tempat suntikan.
- [Somogyi] Apa penyebab gula pagi tinggi pada Somogyi? :: Hipoglikemia pada malam hari.
- [Fajar] Apa penyebab fenomena fajar pada diabetes? :: Hormon kontra-insulin menjelang pagi.
- [Sakit] Apa aturan insulin basal saat pasien sakit? :: Tidak boleh dihentikan.
- [Skrining] Penyakit autoimun apa sering diskrining bersama tipe 1? :: Penyakit tiroid dan celiac.
