<!-- materi:v2 -->

## Tujuan Belajar {tujuan}

Setelah mempelajari bab ini, mahasiswa diharapkan mampu:

- menilai derajat dehidrasi dan memilih rencana terapi diare;
- mengklasifikasikan ISPA dan pneumonia;
- mengenali penyebab batuk dan stridor yang gawat;
- mendiagnosis dan mengobati demam tifoid anak.

## Diare Akut

Diare cair **kurang dari 14 hari**. Penyebab tersering pada balita: **rotavirus**. Darah pada tinja (disentri): curiga ***Shigella***.

![Model partikel rotavirus, penyebab tersering diare berat pada balita.](https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Rotavirus_Reconstruction.jpg/960px-Rotavirus_Reconstruction.jpg "Rotavirus Reconstruction, penulis tidak disebut, via Wikimedia Commons, CC BY 3.0")

### Derajat dehidrasi (WHO) {klinis}

- **Berat** (minimal 2): lemah atau tidak sadar, mata cekung, tidak bisa atau malas minum, **cubitan kulit kembali sangat lambat** (lebih dari 2 detik).
- **Ringan-sedang** (minimal 2): gelisah atau rewel, mata cekung, haus, cubitan kembali lambat.
- **Tanpa dehidrasi**: tidak memenuhi di atas.

### Rencana terapi

- **A** (tanpa dehidrasi): rawat di rumah, cairan lebih banyak, oralit tiap BAB.
- **B** (ringan-sedang): **oralit 75 mL/kg dalam 3 jam**, lalu nilai ulang.
- **C** (berat): **Ringer laktat 100 mL/kg** intravena. Di bawah 1 tahun: 30 mL/kg dalam 1 jam, lalu 70 mL/kg dalam 5 jam. Usia 1 tahun ke atas: 30 menit lalu 2,5 jam.

**Lintas Diare**: oralit, **zink 10 hari** (10 mg di bawah 6 bulan, **20 mg** setelahnya), **ASI dan makan diteruskan**, antibiotik **hanya atas indikasi** (disentri, kolera), edukasi. **Antimotilitas tidak diberikan** pada anak.

```visual
{"jenis":"kalkulator","judul":"Cairan diare anak","input":[{"k":"bb","l":"Berat badan","v":10,"u":"kg"}],"langkah":[{"k":"b","l":"Rencana B: oralit dalam 3 jam","f":"75*bb","u":"mL","tampil":"75 mL/kg"},{"k":"c","l":"Rencana C: Ringer laktat","f":"100*bb","u":"mL","tampil":"100 mL/kg"}],"hasil":{"l":"Oralit rencana B","f":"b","u":"mL","catatan":"Rencana C diberikan bertahap dengan waktu menurut usia."},"contoh":[{"nama":"Bayi 6 kg","nilai":{"bb":6}},{"nama":"Anak 15 kg","nilai":{"bb":15}}]}
```

## ISPA dan Pneumonia

**Napas cepat** (hitung 1 menit penuh saat tenang):

- kurang dari 2 bulan: **60 atau lebih**;
- 2–11 bulan: **50 atau lebih**;
- 1–5 tahun: **40 atau lebih**.

**Batuk bukan pneumonia**: tanpa napas cepat; tidak perlu antibiotik. **Pneumonia**: napas cepat; **amoksisilin** oral. **Pneumonia berat**: tanda bahaya umum, sianosis atau saturasi rendah, tarikan dinding dada berat; rawat, oksigen, antibiotik suntik. Sebagian pedoman menggolongkan setiap tarikan dinding dada sebagai berat, ikuti pedoman setempat.

```visual
{"jenis":"pohon","judul":"Batuk pada balita","simpul":{"b":{"tanya":"Ada tanda bahaya umum atau tarikan dinding dada ke dalam yang berat?","opsi":[{"t":"Ya","ke":"berat"},{"t":"Tidak","ke":"n"}]},"n":{"tanya":"Napas cepat sesuai batas usia?","opsi":[{"t":"Ya","ke":"pn"},{"t":"Tidak","ke":"bk"}]},"berat":{"hasil":"Pneumonia berat atau penyakit sangat berat","alasan":"Dosis awal antibiotik lalu rujuk","nada":"bad"},"pn":{"hasil":"Pneumonia","alasan":"Antibiotik oral dan kontrol","nada":"warn"},"bk":{"hasil":"Batuk bukan pneumonia","alasan":"Tidak perlu antibiotik","nada":"good"}},"labelHasil":"Klasifikasi","mulai":"b"}
```

## Batuk dan Stridor

- **Bronkiolitis**: bayi, **RSV**, mengi pertama; terapi suportif.
- **Croup**: batuk **menggonggong**, stridor; **deksametason**, nebulisasi adrenalin bila berat.
- **Epiglotitis**: demam tinggi, ngiler, posisi duduk condong; **jangan periksa tenggorok**, amankan jalan napas.
- **Pertusis**: batuk beruntun dengan **whoop**; **makrolida**.
- **Difteri**: **pseudomembran** abu-abu yang mudah berdarah, leher bengkak; **antitoksin** segera, antibiotik, isolasi.
- **Campak**: demam, batuk, pilek, konjungtivitis, **bercak Koplik**, ruam dari belakang telinga; beri **vitamin A**.

## Demam Tifoid

Penyebab: ***Salmonella* Typhi**, penularan **fekal-oral**.

![Bakteri Salmonella menyerang sel pada mikroskop elektron berwarna.](https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b4/SalmonellaNIAID.jpg/960px-SalmonellaNIAID.jpg "SalmonellaNIAID, NIAID, via Wikimedia Commons, Public domain")

- Demam naik bertahap, lebih tinggi sore-malam, nyeri perut, gangguan BAB, **lidah kotor**, hepatomegali.
- **Biakan darah** adalah baku emas (minggu pertama); Widal kurang spesifik.
- **Terapi**: kloramfenikol, amoksisilin, atau kotrimoksazol; **seftriakson atau sefiksim** bila resisten atau berat. Pilihan mengikuti pola resistensi.
- **Komplikasi** (minggu ke-2 sampai 3): perdarahan dan **perforasi usus**, ensefalopati.

> [!warning] Tanda bahaya umum balita
> Tidak bisa minum atau menyusu, memuntahkan semuanya, kejang, letargis atau tidak sadar. Salah satu saja: **rujuk segera**.

## High-Yield & Jebakan Ujian {highyield}

- Rencana B: 75 mL/kg dalam 3 jam.
- Zink diteruskan 10 hari walau diare berhenti.
- Batuk pilek tanpa napas cepat: tanpa antibiotik.
- Stridor dengan ngiler: jangan pakai spatel lidah.

## Flashcard {kartu}

- [Etiologi] Apa penyebab tersering diare berat pada balita? :: Rotavirus.
- [Dehidrasi] Berapa lama cubitan kulit kembali pada dehidrasi berat? :: Lebih dari 2 detik.
- [Rencana B] Berapa dosis oralit rencana terapi B? :: 75 mL/kg dalam 3 jam.
- [Rencana C] Cairan apa dipakai pada dehidrasi berat anak? :: Ringer laktat 100 mL/kg.
- [Zink] Berapa dosis zink harian anak usia satu tahun? :: 20 mg selama 10 hari.
- [Disentri] Kuman apa dicurigai pada diare berdarah? :: Shigella.
- [Napas] Berapa batas napas cepat bayi 2 sampai 11 bulan? :: 50 kali per menit.
- [Napas] Berapa batas napas cepat anak 1 sampai 5 tahun? :: 40 kali per menit.
- [Antibiotik] Apa antibiotik lini pertama pneumonia rawat jalan anak? :: Amoksisilin oral.
- [Croup] Bagaimana bunyi batuk khas pada croup? :: Menggonggong.
- [Pertusis] Golongan antibiotik apa untuk pertusis? :: Makrolida.
- [Difteri] Apa temuan tenggorok khas pada difteri? :: Pseudomembran abu-abu mudah berdarah.
- [Campak] Apa tanda patognomonik pada mulut penderita campak? :: Bercak Koplik.
- [Tifoid] Apa pemeriksaan baku emas demam tifoid? :: Biakan darah.
- [Perforasi] Apa komplikasi usus demam tifoid yang gawat? :: Perforasi ileum terminal.
- [Bahaya] Sebutkan tanda bahaya umum pada balita sakit. :: Tidak minum, muntah semua, kejang, letargis.
