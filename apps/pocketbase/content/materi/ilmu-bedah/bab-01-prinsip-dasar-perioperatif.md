<!-- materi:v2 -->

## Tujuan Belajar {tujuan}

Setelah mempelajari bab ini, mahasiswa diharapkan mampu:

- menilai kesiapan pasien sebelum operasi;
- menerapkan asepsis, keselamatan operasi, dan antibiotik profilaksis;
- mengatur cairan dan nutrisi perioperatif;
- mengenali komplikasi pascaoperasi sejak awal.

## Gambaran Besar

Perawatan bedah berjalan dalam tiga fase: **praoperatif** (menilai dan mengoptimalkan), **intraoperatif** (mencegah cedera dan infeksi), dan **pascaoperatif** (memantau dan memulihkan). Sebagian besar komplikasi bisa dicegah di fase pertama.

![Tim bedah bekerja dengan gaun, sarung tangan, masker, dan lapangan steril.](https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/Surgeons_at_Work.jpg/960px-Surgeons_at_Work.jpg "Surgeons at Work, SSgt. Derrick C. Goode, U.S. Air Force, via Wikimedia Commons, Public domain")

## Penilaian Praoperatif {klinis}

- **Anamnesis**: keluhan, penyakit penyerta, obat (terutama antikoagulan, insulin, steroid), **alergi**, riwayat anestesi.
- **Pemeriksaan**: jalan napas, jantung, paru, status gizi.
- **Penunjang** dipilih **sesuai indikasi**, bukan rutin untuk semua orang.

**Klasifikasi ASA**:

1. **ASA I**: sehat.
2. **ASA II**: penyakit sistemik ringan (hipertensi terkontrol, perokok, hamil).
3. **ASA III**: penyakit sistemik berat dengan keterbatasan fungsi.
4. **ASA IV**: penyakit berat yang terus mengancam nyawa.
5. **ASA V**: diperkirakan tidak bertahan tanpa operasi.
6. **ASA VI**: mati batang otak, donor organ.

Huruf **E** ditambahkan untuk operasi **emergensi**.

### Puasa sebelum anestesi

- **Cairan jernih: 2 jam**.
- **ASI: 4 jam**.
- **Susu formula dan makanan ringan: 6 jam**.
- **Makanan berlemak atau daging: 8 jam**.

### Informed consent

Berisi diagnosis, tindakan, tujuan, **risiko**, alternatif, dan akibat bila tidak dilakukan. Diberikan oleh dokter yang memahami tindakan kepada pasien yang **kompeten**. Pada kegawatan yang mengancam nyawa tanpa wali, tindakan penyelamatan boleh dilakukan lebih dulu.

## Asepsis dan Keselamatan Operasi

- **Asepsis**: mencegah kuman masuk. **Antisepsis**: membunuh kuman pada jaringan hidup.
- Cuci tangan bedah, gaun dan sarung tangan steril, antiseptik kulit (klorheksidin-alkohol atau povidon iodin).
- Rambut hanya dipangkas bila mengganggu, dengan **clipper**, bukan silet.

![Cuci tangan bedah sebelum memakai gaun dan sarung tangan steril.](https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Scrubbing_in.jpg/960px-Scrubbing_in.jpg "Scrubbing in, Mike Blyth, via Wikimedia Commons, CC BY 3.0")

**WHO Surgical Safety Checklist**:

- **Sign in** (sebelum induksi): identitas, lokasi, persetujuan, alergi, jalan napas.
- **Time out** (sebelum insisi): tim memastikan pasien, tindakan, lokasi, antibiotik.
- **Sign out** (sebelum keluar kamar operasi): hitung kasa dan instrumen, label spesimen.

## Klasifikasi Luka Operasi dan Antibiotik Profilaksis

- **Bersih**: tidak membuka saluran napas, cerna, atau kemih (hernioplasti, tiroidektomi).
- **Bersih-terkontaminasi**: membuka saluran tersebut secara terkendali (kolesistektomi elektif).
- **Terkontaminasi**: tumpahan isi usus, luka trauma baru.
- **Kotor**: pus, perforasi lama. Antibiotik di sini bersifat **terapi**, bukan profilaksis.

Profilaksis (sering **sefazolin**) diberikan dalam **60 menit sebelum insisi**, diulang bila operasi lama atau perdarahan banyak, dan umumnya **dihentikan dalam 24 jam**.

```visual
{"jenis":"banding","judul":"Kelas luka operasi","panel":[{"judul":"Bersih","nilai":["Tidak membuka saluran napas, cerna, kemih","Profilaksis bila ada implan atau risiko"],"nada":"good"},{"judul":"Bersih-terkontaminasi","nilai":["Membuka saluran secara terkendali","Profilaksis"],"nada":"info"},{"judul":"Terkontaminasi","nilai":["Tumpahan isi usus, trauma baru","Profilaksis atau terapi sesuai keadaan"],"nada":"warn"},{"judul":"Kotor","nilai":["Pus, perforasi lama","Terapi"],"nada":"bad"}],"baris":["Contoh keadaan","Peran antibiotik"]}
```

## Cairan, Nutrisi, dan Pencegahan Trombosis

- **Cairan rumatan (rumus 4-2-1)**: 4 mL/kg/jam untuk 10 kg pertama, 2 untuk 10 kg kedua, 1 untuk sisanya.
- **Resusitasi** memakai kristaloid seimbang (Ringer laktat); transfusi mengikuti kondisi klinis dan hemoglobin.
- **Nutrisi enteral lebih disukai** daripada parenteral bila usus berfungsi. Waspadai **refeeding syndrome** (fosfat turun) pada malnutrisi berat.
- **Cegah DVT**: mobilisasi dini, kompresi mekanik, antikoagulan profilaksis sesuai risiko.

```visual
{"jenis":"kalkulator","judul":"Cairan rumatan rumus 4-2-1","input":[{"k":"bb","l":"Berat badan","v":25,"u":"kg"}],"langkah":[{"k":"a","l":"10 kg pertama (4 mL/kg)","f":"4*(bb < 10 ? bb : 10)","u":"mL/jam"},{"k":"b","l":"10 kg kedua (2 mL/kg)","f":"2*(bb > 20 ? 10 : (bb > 10 ? bb-10 : 0))","u":"mL/jam"},{"k":"c","l":"Sisanya (1 mL/kg)","f":"bb > 20 ? bb-20 : 0","u":"mL/jam"}],"hasil":{"l":"Kecepatan rumatan","f":"a+b+c","u":"mL/jam","catatan":"Rumatan saja; defisit dan kehilangan yang berjalan dihitung terpisah."},"contoh":[{"nama":"Anak 8 kg","nilai":{"bb":8}},{"nama":"Dewasa 60 kg","nilai":{"bb":60}}]}
```

## Komplikasi Pascaoperasi {klinis}

Urutan penyebab demam (**5W**):

1. **Wind** (hari 1–2): atelektasis, pneumonia.
2. **Water** (hari 3–5): infeksi saluran kemih.
3. **Walking** (hari 4–6): DVT dan emboli paru.
4. **Wound** (hari 5–7): infeksi luka operasi.
5. **Wonder drugs** (kapan saja): obat atau transfusi.

Kebocoran anastomosis biasanya muncul sekitar **hari ke-5 sampai 7**: demam, nyeri perut, takikardia, ileus.

> [!warning] Takikardia yang tidak terjelaskan
> Pascaoperasi, takikardia sering menjadi tanda pertama perdarahan, sepsis, kebocoran anastomosis, atau emboli paru. Cari sebabnya, jangan hanya diobati nyerinya.

```visual
{"jenis":"tahap","judul":"Demam pascaoperasi: 5W","tahap":[{"label":"1–2","judul":"Wind","butir":["Hari 1–2: atelektasis, pneumonia"],"nada":"info"},{"label":"3–5","judul":"Water","butir":["Hari 3–5: infeksi saluran kemih"],"nada":"info"},{"label":"4–6","judul":"Walking","butir":["Hari 4–6: DVT dan emboli paru"],"nada":"warn"},{"label":"5–7","judul":"Wound","butir":["Hari 5–7: infeksi luka operasi"],"nada":"bad","catatan":"Wonder drugs: obat atau transfusi bisa menyebabkan demam kapan saja"}]}
```

## High-Yield & Jebakan Ujian {highyield}

- Antibiotik profilaksis: sebelum insisi, bukan sesudah.
- Cairan jernih boleh sampai 2 jam sebelum anestesi.
- Demam hari pertama: pikirkan paru lebih dulu.
- Sesak mendadak pascaoperasi dengan kaki bengkak: emboli paru.

## Flashcard {kartu}

- [ASA] Termasuk kelas ASA berapa pasien sehat tanpa penyakit? :: ASA I.
- [ASA] Apa arti huruf E pada klasifikasi ASA? :: Operasi emergensi.
- [Puasa] Berapa lama puasa cairan jernih sebelum anestesi? :: Minimal 2 jam.
- [Puasa] Berapa lama puasa makanan ringan sebelum anestesi? :: Minimal 6 jam.
- [Checklist] Sebutkan tiga tahap WHO Surgical Safety Checklist. :: Sign in, time out, dan sign out.
- [Time out] Kapan tahap time out dilakukan di kamar operasi? :: Sebelum insisi kulit.
- [Asepsis] Apa beda antisepsis dengan asepsis pada pembedahan? :: Antisepsis membunuh kuman pada jaringan hidup.
- [Kelas luka] Termasuk kelas luka apa operasi hernia tanpa kontaminasi? :: Luka bersih.
- [Profilaksis] Kapan antibiotik profilaksis bedah idealnya diberikan? :: Dalam 60 menit sebelum insisi.
- [Profilaksis] Antibiotik apa yang sering dipakai untuk profilaksis bedah? :: Sefazolin.
- [Rumatan] Berapa kebutuhan cairan rumatan per jam pasien 30 kg? :: Sekitar 70 mL per jam.
- [Demam] Apa penyebab demam tersering hari pertama pascaoperasi? :: Atelektasis paru.
- [Demam] Kapan infeksi luka operasi biasanya menimbulkan demam? :: Sekitar hari ke-5 sampai 7.
- [Trombosis] Sebutkan cara mencegah DVT pada pasien pascaoperasi. :: Mobilisasi dini, kompresi mekanik, antikoagulan.
- [Refeeding] Elektrolit apa yang khas turun pada refeeding syndrome? :: Fosfat.
- [Consent] Sebutkan isi pokok informed consent sebelum operasi. :: Diagnosis, tindakan, risiko, alternatif, dan akibat.
