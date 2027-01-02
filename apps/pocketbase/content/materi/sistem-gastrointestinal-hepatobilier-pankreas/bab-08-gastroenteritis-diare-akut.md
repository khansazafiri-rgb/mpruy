<!-- materi:v2 -->

## Tujuan Belajar {tujuan}

Setelah mempelajari bab ini, mahasiswa diharapkan mampu:

- menentukan derajat dehidrasi;
- menduga penyebab dari gambaran klinis;
- menerapkan rencana terapi A, B, C;
- memakai antibiotik secara tepat.

## Gambaran Besar

**Diare akut**: tinja cair 3 kali atau lebih sehari, berlangsung **kurang dari 14 hari**.

- **Virus**: **rotavirus** (anak), norovirus (dewasa).

![Rekonstruksi virus rotavirus, penyebab penting diare anak.](https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Rotavirus_Reconstruction.jpg/960px-Rotavirus_Reconstruction.jpg "Rotavirus Reconstruction, penulis tidak disebut, via Wikimedia Commons, CC BY 3.0")

- **Toksin siap pakai** (muntah dalam 1–6 jam): *S. aureus*, *B. cereus*.
- **Cair seperti air cucian beras**: **kolera**. ETEC: diare pelancong.
- **Disentri** (darah lendir): *Shigella*, *Campylobacter*, *Salmonella*, **amuba**.
- **Setelah antibiotik**: *C. difficile*.

## Menilai Dehidrasi {klinis}

- **Tanpa**: sadar baik, mata normal, minum biasa, turgor cepat.
- **Ringan-sedang**: gelisah, mata cekung, **haus**, turgor lambat.
- **Berat**: lesu atau tidak sadar, tidak bisa minum, turgor **sangat lambat**.

Dewasa: **skor Daldiyono** (defisit cairan = skor/15 × 10% × berat badan).

```visual
{"jenis":"kalkulator","judul":"Defisit cairan dewasa (skor Daldiyono)","input":[{"k":"s","l":"Skor Daldiyono","v":6},{"k":"bb","l":"Berat badan","v":60,"u":"kg"}],"langkah":[{"k":"d","l":"Defisit cairan","f":"s/15*0.1*bb*1000","u":"mL","tampil":"skor / 15 x 10% x berat badan"}],"hasil":{"l":"Perkiraan cairan pengganti defisit","f":"d","u":"mL","catatan":"Tetap nilai ulang klinis; tambahkan kehilangan yang masih berlangsung."},"contoh":[{"nama":"Skor 3","nilai":{"s":3}},{"nama":"Skor 9","nilai":{"s":9}}]}
```

## Terapi

- **Rencana A**: cairan dan **oralit** di rumah, ASI dan makan diteruskan.
- **Rencana B**: oralit **75 mL/kg** dalam 3 jam.
- **Rencana C**: **Ringer laktat 100 mL/kg** intravena (bayi lebih lambat).
- **Seng** anak: 10 mg (kurang dari 6 bulan) atau 20 mg selama **10 hari**.

```visual
{"jenis":"pohon","judul":"Pilih rencana terapi diare","simpul":{"d":{"tanya":"Derajat dehidrasinya?","opsi":[{"t":"Tanpa dehidrasi","ke":"a"},{"t":"Ringan-sedang","ke":"b"},{"t":"Berat","ke":"c"}]},"a":{"hasil":"Rencana A","alasan":"Cairan dan oralit di rumah, ASI dan makan diteruskan, seng pada anak","nada":"good"},"b":{"hasil":"Rencana B","alasan":"Oralit 75 mL/kg dalam 3 jam, nilai ulang","nada":"warn"},"c":{"hasil":"Rencana C","alasan":"Ringer laktat intravena 100 mL/kg segera","nada":"bad"}},"labelHasil":"Rencana","mulai":"d"}
```

## Antibiotik

Hanya untuk **disentri**, **kolera**, diare berat tertentu, atau daya tahan rendah.

- Kolera: **doksisiklin** dosis tunggal (anak: azitromisin).
- Amuba: **metronidazol**.
- *C. difficile*: **vankomisin oral** atau fidaksomisin.
- **EHEC**: antibiotik dan antimotilitas **dihindari** (risiko **HUS**).

Obat penghenti diare **tidak untuk anak** dan disentri.

> [!warning] Jangan asal antimotilitas
> - Obat penghenti diare tidak untuk anak dan disentri

## High-Yield & Jebakan Ujian {highyield}

- Sebagian besar sembuh tanpa antibiotik.
- Glukosa membantu serapan natrium (dasar oralit).
- Muntah cepat setelah makan: toksin.
- Disentri amuba: trofozoit berisi eritrosit.

## Flashcard {kartu}

- [Definisi] Berapa batas waktu diare disebut akut? :: Kurang dari 14 hari.
- [Rota] Apa virus penting penyebab diare anak? :: Rotavirus.
- [Toksin] Sebutkan bakteri penghasil toksin siap pakai. :: S. aureus dan B. cereus.
- [Kolera] Bagaimana gambaran tinja khas penyakit kolera? :: Seperti air cucian beras.
- [Disentri] Sebutkan penyebab bakteri diare berdarah. :: Shigella dan Campylobacter.
- [Daldiyono] Untuk apa skor Daldiyono digunakan? :: Menghitung defisit cairan dewasa.
- [B] Berapa volume oralit pada rencana terapi B? :: 75 mL per kg.
- [C] Cairan apa dipakai pada rencana terapi C? :: Ringer laktat intravena.
- [Seng] Berapa lama suplementasi seng pada diare anak? :: 10 hari.
- [Kolera] Antibiotik apa pilihan kolera pada dewasa? :: Doksisiklin.
- [Amuba] Apa obat pilihan untuk disentri amuba? :: Metronidazol.
- [Cdiff] Sebutkan terapi oral infeksi C. difficile. :: Vankomisin atau fidaksomisin.
- [HUS] Bakteri apa berisiko HUS bila diberi antibiotik? :: EHEC.
- [Oralit] Zat apa membantu penyerapan natrium di usus? :: Glukosa.
