<!-- materi:v2 -->

## Tujuan Belajar {tujuan}

Setelah mempelajari bab ini, mahasiswa diharapkan mampu:

- menilai kualitas foto toraks;
- membacanya secara sistematis;
- mengenali kelainan yang sering dan gawat.

## Menilai Kualitas {klinis}

- **Identitas dan sisi** (marker kanan-kiri).
- **Proyeksi**: **PA** berdiri paling baik; **AP** (berbaring) membuat **jantung tampak lebih besar**.
- **Inspirasi cukup**: terlihat sekitar 5–6 iga depan atau 9–10 iga belakang.
- **Rotasi**: ujung klavikula simetris terhadap prosesus spinosus.
- **Penetrasi**: vertebra samar terlihat di balik jantung.

![Foto toraks PA normal.](https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Chest_Xray_PA_3-8-2010.png/960px-Chest_Xray_PA_3-8-2010.png "Chest Xray PA 3-8-2010, Stillwaterising, via Wikimedia Commons, CC0")

## Membaca Sistematis (ABCDE)

- **A**irway: trakea di tengah, karina, posisi selang (ujung pipa trakea sekitar **3–5 cm di atas karina**).
- **B**reathing: lapang paru kanan-kiri, pleura.
- **C**irculation: jantung (**CTR kurang dari 0,5** pada PA), mediastinum, hilus.
- **D**iaphragm: kubah kanan sedikit lebih tinggi, **sudut kostofrenikus** tajam.
- **E**verything else: tulang, jaringan lunak, alat.

Jangan lupa area tersembunyi: **apeks, belakang jantung, di bawah diafragma, hilus**.

```visual
{"jenis":"alur","judul":"Membaca foto toraks dengan ABCDE","langkah":[{"t":"Airway","d":"Trakea, karina, posisi selang","nada":"info"},{"t":"Breathing","d":"Lapang paru dan pleura","nada":"info"},{"t":"Circulation","d":"Jantung dan mediastinum","nada":"info"},{"t":"Diaphragm","d":"Kubah dan sudut kostofrenikus","nada":"info"},{"t":"Everything else","d":"Tulang, jaringan lunak, alat","nada":"good"}]}
```

```visual
{"jenis":"kalkulator","judul":"Rasio jantung-toraks","input":[{"k":"j","l":"Lebar jantung","v":14,"u":"cm"},{"k":"t","l":"Lebar rongga toraks","v":29,"u":"cm"}],"langkah":[{"k":"c","l":"CTR","f":"j/t","tampil":"lebar jantung / lebar toraks"}],"hasil":{"l":"Tafsiran","f":"c > 0.5 ? 'Membesar' : 'Dalam batas'","catatan":"Hanya sahih pada proyeksi PA dengan inspirasi cukup."},"contoh":[{"nama":"Normal","nilai":{"j":13,"t":29}},{"nama":"Kardiomegali","nilai":{"j":18,"t":30}}]}
```

## Kelainan Tersering

### Konsolidasi (pneumonia)

Opasitas dengan **air bronchogram**, volume paru tetap.

![Pneumonia dengan konsolidasi pada lobus paru kanan (lingkaran).](https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/PneumonisWedge09.JPG/960px-PneumonisWedge09.JPG "PneumonisWedge09, James Heilman, MD, via Wikimedia Commons, CC BY-SA 3.0")

### Efusi pleura

Sudut kostofrenikus **tumpul**, batas melengkung (**meniskus**), bila masif mendorong mediastinum menjauh. **Lateral dekubitus** mendeteksi jumlah sedikit.

![Foto A dan B: efusi dan konsolidasi membuat bagian bawah paru putih.](https://upload.wikimedia.org/wikipedia/commons/a/a6/Pneumonia_x-ray.jpg "Pneumonia x-ray, penulis tidak disebut, via Wikimedia Commons, Public domain")

**Atelektasis** juga putih, tetapi **menarik** trakea dan diafragma **ke arah** lesi.

### Pneumotoraks

Area **hitam tanpa corakan vaskular** dengan **garis pleura viseral**. **Tension**: mediastinum terdorong, diafragma mendatar (didiagnosis klinis).

![Pneumotoraks: paru kolaps dan sisi yang sakit tampak hitam tanpa corakan.](https://upload.wikimedia.org/wikipedia/commons/2/2f/Pneumothorax_CXR.jpg "Pneumothorax CXR, Photographed by User Clinical Cases 00:42, 7 November 2006, via Wikimedia Commons, CC BY-SA 2.5")

### Jantung dan edema paru

![Kardiomegali dengan alat pacu jantung terpasang.](https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Cardiomegally.PNG/960px-Cardiomegally.PNG "Cardiomegally, James Heilman, MD, via Wikimedia Commons, CC BY-SA 3.0")

**Edema paru**: redistribusi vaskular ke atas, **garis Kerley B**, pola **bat wing**, efusi.

![Edema paru dengan bayangan difus di kedua paru.](https://upload.wikimedia.org/wikipedia/commons/7/75/Pulmonary_oedema.jpg "Pulmonary oedema, Frank Gaillard, via Wikimedia Commons, CC BY-SA 3.0")

### Tuberkulosis

Infiltrat dan **kavitas** di **lobus atas**; **milier** berupa bintik kecil merata.

![Tuberkulosis paru lanjut dengan infiltrat dan kavitas.](https://upload.wikimedia.org/wikipedia/commons/9/9c/Tuberculosis-x-ray-1.jpg "Tuberculosis-x-ray-1, Unknown authorUnknown author, via Wikimedia Commons, Public domain")

**Nodul** (sampai 3 cm) dan **massa** (lebih dari 3 cm) perlu evaluasi keganasan. **Emfisema**: hiperlusen, diafragma datar, jantung ramping.

```visual
{"jenis":"pohon","judul":"Lapang paru tampak putih","simpul":{"v":{"tanya":"Ke mana mediastinum tertarik atau terdorong?","opsi":[{"t":"Tertarik ke sisi putih","ke":"a"},{"t":"Terdorong menjauh","ke":"e"},{"t":"Tetap di tengah","ke":"k"}]},"a":{"hasil":"Atelektasis","alasan":"Volume paru hilang","nada":"warn"},"e":{"hasil":"Efusi masif","alasan":"Batas meniskus bila tidak masif","nada":"bad"},"k":{"hasil":"Konsolidasi","alasan":"Cari air bronchogram","nada":"info"}},"labelHasil":"Paling mungkin","mulai":"v"}
```

## High-Yield & Jebakan Ujian {highyield}

- AP membesarkan jantung.
- Meniskus: efusi.
- Atelektasis menarik, efusi mendorong.
- Lipatan kulit bisa menyerupai pneumotoraks: garisnya melewati batas paru.

## Flashcard {kartu}

- [Proyeksi] Mengapa jantung tampak besar pada foto AP? :: Jantung jauh dari detektor.
- [Inspirasi] Berapa iga posterior tampak pada inspirasi cukup? :: Sekitar 9 sampai 10.
- [CTR] Berapa batas normal rasio kardiotorasik? :: Kurang dari 0,5.
- [ETT] Di mana posisi ideal ujung pipa trakea? :: 3 sampai 5 cm di atas karina.
- [Konsolidasi] Apa tanda khas konsolidasi pada foto toraks? :: Air bronchogram.
- [Efusi] Apa gambaran paling awal efusi pada foto tegak? :: Sudut kostofrenikus tumpul.
- [Meniskus] Kelainan apa bergambaran batas cairan melengkung? :: Efusi pleura.
- [Atelektasis] Ke mana trakea bergeser pada atelektasis luas? :: Ke sisi yang sakit.
- [PTX] Sebutkan gambaran khas pneumotoraks pada foto. :: Hitam tanpa corakan, ada garis pleura.
- [Kerley] Kelainan apa ditandai garis Kerley B? :: Edema paru interstisial.
- [TB] Di lobus mana TB sekunder paling sering? :: Lobus atas.
- [Milier] Bagaimana gambaran tuberkulosis milier pada foto? :: Bintik kecil merata di paru.
- [Massa] Berapa ukuran lesi sehingga disebut massa paru? :: Lebih dari 3 cm.
- [Emfisema] Bagaimana diafragma pada penderita emfisema? :: Mendatar.
