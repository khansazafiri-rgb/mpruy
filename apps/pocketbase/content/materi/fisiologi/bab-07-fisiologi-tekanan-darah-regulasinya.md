<!-- materi:v2 -->

![Baroreceptor reflex dalam regulasi tekanan darah.](https://lh3.googleusercontent.com/d/1v2DU35vt03G7TRGGN12NkNb0eYx66aEY "OpenStax/Wikimedia Commons (CC BY 3.0)")

## Flow, Pressure, dan Resistance

Aliran darah terjadi karena adanya pressure gradient.

**Konsep dasar**: Flow (Q) = ΔP / R.

Maka:

- ΔP naik → flow cenderung naik;
- resistance naik → flow cenderung turun.

Dalam sirkulasi sistemik, mean arterial pressure terutama dipertahankan oleh interaksi cardiac output dan systemic vascular resistance.

## Analogi Hukum Ohm pada Sirkulasi

**Bentuk yang sering dipakai**: ΔP = Q × R.

**Untuk sirkulasi sistemik**: MAP − right atrial pressure ≈ CO × TPR.

Pada soal dasar, right atrial pressure sering dianggap kecil sehingga: MAP ≈ CO × TPR.

## Hukum Poiseuille

Resistance pembuluh sangat sensitif terhadap radius.

**Secara konseptual**: R ∝ 1/r⁴

dan

Q ∝ r⁴.

Artinya perubahan kecil radius arteriol dapat menyebabkan perubahan besar pada resistance dan blood flow.

```visual
{"jenis":"kalkulator","judul":"Pengaruh jari-jari pada aliran","input":[{"k":"r","l":"Jari-jari dibanding semula","v":0.5,"u":"kali"}],"langkah":[{"k":"f","l":"Aliran dibanding semula","f":"Math.pow(r,4)","u":"kali"}],"hasil":{"l":"Tahanan dibanding semula","f":"1/f","u":"kali","catatan":"Hukum Poiseuille: aliran sebanding pangkat empat jari-jari."},"contoh":[{"nama":"Menyempit separuh","nilai":{"r":0.5}},{"nama":"Melebar 20 persen","nilai":{"r":1.2}}]}
```

## Radius adalah Faktor Hemodinamik yang Sangat Kuat

Contoh pola soal dari sumber:

jika radius menjadi 1/2 nilai awal, flow teoritis menjadi: (1/2)⁴ = 1/16.

> [!highyield] High-yield
> Arteriol adalah resistance vessels karena perubahan tonusnya sangat efektif mengubah resistance.

## Compliance

Compliance menggambarkan perubahan volume akibat perubahan pressure: C = ΔV / ΔP.

Pembuluh dengan compliance tinggi dapat menampung perubahan volume besar dengan kenaikan tekanan relatif kecil.

## Arteri vs Vena

Arteri:

- tekanan lebih tinggi;
- compliance lebih rendah;
- berfungsi mendistribusikan darah dari jantung.

Vena:

- tekanan lebih rendah;
- compliance lebih tinggi;
- menampung porsi besar volume darah;
- berfungsi sebagai capacitance/reservoir vessels.

## Pulse Pressure

**Rumus**: Pulse Pressure = systolic pressure − diastolic pressure.

**Contoh sumber**: 124 − 82 = 42 mmHg.

## Mean Arterial Pressure

Untuk resting normal heart rate: MAP ≈ DBP + 1/3(Pulse Pressure).

**Contoh sumber**: 124/82 mmHg → PP = 42 mmHg → MAP ≈ 82 + 14 = 96 mmHg.

```visual
{"jenis":"kalkulator","judul":"Tekanan arteri rata-rata","input":[{"k":"s","l":"Sistolik","v":120,"u":"mmHg"},{"k":"d","l":"Diastolik","v":80,"u":"mmHg"}],"langkah":[{"k":"p","l":"Tekanan nadi","f":"s-d","u":"mmHg"}],"hasil":{"l":"MAP","f":"d+p/3","u":"mmHg","catatan":"MAP juga sama dengan curah jantung dikali tahanan perifer total."},"contoh":[{"nama":"Syok","nilai":{"s":80,"d":50}},{"nama":"Hipertensi","nilai":{"s":180,"d":110}}]}
```

## Total Peripheral Resistance

TPR terutama ditentukan oleh arteriolar tone.

**Vasoconstriction**: radius ↓ → resistance ↑ → pada kondisi lain sama, pressure cenderung ↑ dan flow ke bed tersebut cenderung ↓.

## Arteriol sebagai Resistance Vessels

Arteriol adalah titik regulasi penting distribusi blood flow.

Perubahan kecil diameter arteriol menghasilkan perubahan besar resistance karena hubungan r⁴.

![Tekanan darah di berbagai bagian sirkulasi sistemik.](https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/2109_Systemic_Blood_Pressure.jpg/960px-2109_Systemic_Blood_Pressure.jpg "2109 Systemic Blood Pressure, OpenStax College, via Wikimedia Commons, CC BY 3.0")

## Capillary Exchange

Dinding kapiler memisahkan plasma dan interstitial fluid.

Perpindahan cairan dipengaruhi hydrostatic pressure dan colloid osmotic/oncotic pressure.

![Gaya Starling di sepanjang kapiler.](https://thumb.wikimedia.org/wikipedia/commons/thumb/0/08/2108_Capillary_Exchange.jpg/960px-2108_Capillary_Exchange.jpg "2108 Capillary Exchange, OpenStax College, via Wikimedia Commons, CC BY 3.0")

## Starling Forces

Gaya utama:

- capillary hydrostatic pressure mendorong cairan keluar;
- plasma oncotic pressure menarik cairan masuk;
- interstitial hydrostatic pressure dan interstitial oncotic pressure ikut memengaruhi net movement.

## Contoh Hitung Net Filtration

**Sumber memberi pola**: Pc 35 mmHg,

Pi 0,

πc 25,

πi 1.

**Net outward force**: (35 + 1) − (25 + 0) = 11 mmHg keluar kapiler.

## Shear Stress dan Endothelium

**Poin yang ditekankan**: shear stress dapat menyebabkan vasodilation melalui respons endothelium, termasuk pelepasan nitric oxide.

> [!highyield] High-yield
> Bukan sekadar “dilatasi mekanis langsung” smooth muscle.

## Local Regulation of Blood Flow

Perfusi jaringan dipengaruhi kebutuhan metabolik lokal.

Peningkatan kebutuhan metabolik atau penurunan local oxygen availability dapat mendorong vasodilation sehingga flow meningkat ke jaringan aktif.

## Vasomotion

Sumber menekankan bahwa capillary perfusion tidak selalu seragam kontinu pada setiap kapiler individual.

Perubahan tone precapillary vessels menyebabkan pola intermittent flow yang dapat disebut vasomotion.

## Pulmonary vs Systemic Circulation

Kedua sirkulasi tersusun seri sehingga dalam steady state flow rata-ratanya harus sama.

**Perbedaannya terutama**: pulmonary circuit beroperasi pada pressure/resistance lebih rendah dibanding systemic circuit.

## Distribusi Cardiac Output saat Istirahat

Sumber pembahasan soal menempatkan splanchnic/hepatic circulation sebagai salah satu penerima flow absolut terbesar saat rest, dengan renal circulation juga menerima proporsi besar.

> [!highyield] High-yield
> Organ dengan flow total tertinggi tidak selalu sama dengan organ dengan flow per gram jaringan tertinggi.

## Venous Reservoir

Vena memiliki compliance tinggi dan menyimpan volume darah besar.

Karena itu perubahan venous tone dapat memobilisasi darah menuju central circulation tanpa harus menambah total blood volume.

## Faktor yang Meningkatkan Venous Return

Faktor penting:

- blood volume;
- venous tone;
- skeletal muscle pump;
- respiratory pump;
- pressure gradient menuju right atrium;
- one-way venous valves.

## Respiratory Pump

**Saat inspiration**: intrathoracic pressure menjadi lebih negatif.

**Poin yang ditekankan**: right atrial pressure menjadi lebih negatif → gradient dari peripheral veins menuju thorax meningkat → venous return meningkat.

## Skeletal Muscle Pump

Kontraksi skeletal muscle menekan vena.

**Dengan bantuan one-way valves**: darah terdorong menuju jantung dan backward flow diminimalkan.

![Pompa otot rangka dan katup vena.](https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3f/2114_Skeletal_Muscle_Vein_Pump.jpg/960px-2114_Skeletal_Muscle_Vein_Pump.jpg "2114 Skeletal Muscle Vein Pump, OpenStax College, via Wikimedia Commons, CC BY 3.0")

## Venoconstriction

Sympathetic venoconstriction menurunkan venous capacitance dan memobilisasi darah dari reservoir vena menuju central circulation.

**Efek**: venous return dan preload dapat meningkat.

## Berdiri Mendadak: Perubahan Awal

Saat dari supine menjadi standing: gravity → venous pooling di lower extremity → venous return turun terlebih dahulu.

**Lalu**: EDV/preload ↓ → SV ↓ → CO ↓ → arterial pressure cenderung ↓.

## Baroreceptor Reflex

Penurunan arterial pressure/stretch menyebabkan baroreceptor firing menurun.

**Respons pusat**: sympathetic ↑ dan parasympathetic ↓.

**Hasil**: HR ↑,

contractility ↑,

arteriolar vasoconstriction ↑,

venoconstriction ↑.

## Respons pada Orthostatic Stress

Tujuan respons baroreflex saat berdiri: mempertahankan cerebral perfusion dan arterial pressure.

> [!warning] Exam trap
> Yang turun paling awal adalah venous return; sympathetic activity justru meningkat sebagai kompensasi.

## Efek Simpatis pada Sistem Kardiovaskular

Sumber menekankan sympathetic stimulation dapat meningkatkan:

- heart rate;
- contractility;
- venous return melalui venoconstriction;
- arteriolar tone pada banyak vascular beds.

Tetapi stimulasi simpatis tidak secara akut “menciptakan” tambahan total blood volume.

## Efek Parasimpatis

Parasympathetic influence terutama kuat pada SA dan AV node.

**Efek utama**: heart rate ↓ dan AV nodal conduction ↓.

Pengaruh langsung parasimpatis terhadap ventricular contractility jauh lebih kecil dibanding sympathetic control.

## Respons terhadap Kehilangan Volume

**Pada dehydration/hemorrhage**: effective circulating volume ↓ → venous return ↓ → preload ↓ → CO cenderung ↓.

**Kompensasi cepat**: sympathetic ↑ → tachycardia + vasoconstriction + venoconstriction.

Sumber juga menyoroti kulit/perifer menjadi lebih dingin akibat reduced cutaneous flow.

## Distribusi Blood Flow saat Exercise

Saat exercise, blood flow diretribusi sesuai kebutuhan jaringan.

Skeletal muscle menerima peningkatan flow besar, sementara sympathetic vasoconstriction dapat mengurangi flow ke vascular beds yang kurang prioritas.

## Pregnancy: Adaptasi Sirkulasi

Sumber soal menekankan bahwa pregnancy normal disertai peningkatan blood volume dan cardiac output.

Pada saat yang sama systemic vascular resistance/afterload tidak digambarkan meningkat; perubahan vascular tone membantu mengakomodasi kebutuhan uteroplacental circulation.

## Common Calculation Set

**Rumus wajib**: SV = EDV − ESV.

EF = SV/EDV × 100%.

CO = HR × SV.

PP = SBP − DBP.

MAP ≈ DBP + 1/3 PP.

Flow = ΔP/R.

Resistance sangat dipengaruhi 1/r⁴.

## Common Exam Traps

- SA node = pacemaker utama.
- AV node = delay, bukan site conduction tercepat.
- Purkinje = conduction sangat cepat.
- Ventricular phase 0 = Na+ influx.
- Plateau = L-type Ca2+ influx.
- Cardiac muscle tidak dapat tetanus fisiologis karena refractory period panjang.
- Valve movement ditentukan pressure gradient.
- Chordae/papillary muscle untuk AV valves, bukan semilunar valves.
- SV = EDV − ESV.
- CO = HR × SV.
- Standing paling awal → venous return ↓.
- Baroreceptor firing turun saat arterial stretch turun.
- Sympathetic response terhadap hypotension meningkat.
- Vena = high compliance reservoir.
- Radius kecil berubah sedikit dapat mengubah resistance sangat besar.
- Shear stress → endothelial vasodilator response, bukan dilatasi mekanis langsung smooth muscle.

## Master Flow: Pressure Regulation saat Berdiri

Standing → venous pooling → venous return ↓ → EDV ↓ → SV ↓ → CO ↓ → MAP/stretch ↓ → baroreceptor firing ↓ → sympathetic ↑ → HR + contractility + vasoconstriction + venoconstriction ↑ → MAP dan cerebral perfusion dipertahankan.

```visual
{"jenis":"alur","judul":"Saat berdiri mendadak","langkah":[{"t":"Darah berkumpul di tungkai","nada":"warn"},{"t":"Venous return dan curah jantung turun","nada":"bad"},{"t":"Baroreseptor mengurangi sinyal","nada":"info"},{"t":"Simpatis naik: denyut dan tahanan naik","nada":"good"},{"t":"Tekanan pulih","nada":"good"}]}
```

## Regulasi Jangka Pendek: Refleks Saraf

Bekerja dalam hitungan detik lewat **baroreseptor**:

- **Sinus karotis** → aferen **n. glossopharyngeus (IX)**.
- **Arkus aorta** → aferen **n. vagus (X)**.

Tekanan naik → firing naik → simpatis turun dan parasimpatis naik. Tekanan turun → sebaliknya: HR, kontraktilitas, vasokonstriksi arteriol (alfa-1), dan venokonstriksi naik. Pada percobaan hewan, denervasi baroreseptor arteri membuat tekanan arteri naik dan sangat berubah-ubah.

**Reseptor tekanan rendah** di atrium dan arteri pulmonalis mendeteksi perubahan volume; reseptor ini tidak mendeteksi tekanan arteri sistemik.

## Sistem Renin-Angiotensin-Aldosteron

1. **Renin** dilepas sel **jukstaglomerular** saat perfusi ginjal turun, simpatis (beta-1) aktif, atau **makula densa** mendeteksi NaCl tubulus distal yang rendah.
2. Renin memecah **angiotensinogen** (dari hati) menjadi **angiotensin I**.
3. **ACE** (terutama di paru) mengubahnya menjadi **angiotensin II**.
4. **Angiotensin II**: vasokonstriksi kuat, merangsang haus dan ADH, menahan Na+ di ginjal, dan memicu **aldosteron** (reabsorpsi Na+ di nefron distal).

**ADH** menambah reabsorpsi air (penting saat hipovolemia). Aldosteron mulai naik dalam hitungan menit.

**ANP** dilepas saat atrium teregang: natriuresis meningkat dan RAAS ditekan, melawan retensi volume.

![Alur renin, angiotensin, dan aldosteron.](https://thumb.wikimedia.org/wikipedia/commons/thumb/3/32/2626_Renin_Aldosterone_Angiotensin.jpg/960px-2626_Renin_Aldosterone_Angiotensin.jpg "2626 Renin Aldosterone Angiotensin, OpenStax College, via Wikimedia Commons, CC BY 3.0")

## Regulasi Jangka Panjang: Ginjal dan Cairan Tubuh

Penentu utama tekanan jangka panjang adalah **keseimbangan garam dan air oleh ginjal**, berlangsung beberapa jam sampai hari.

- **Pressure natriuresis**: tekanan naik → ekskresi Na+ dan air naik → volume ECF turun → tekanan kembali turun.
- Keseimbangan tercapai pada tekanan saat **keluaran garam dan air sama dengan asupan**.
- Bila pengaturan angiotensin II normal, kurva natriuresis **curam**: asupan garam berubah banyak, tekanan hanya berubah sedikit.
- Angiotensin II berlebih tidak membuat volume ECF membengkak besar, karena kenaikan tekanan menambah ekskresi Na+ (tekanan tetap tinggi).
- Tekanan naik lama → baroreseptor menurunkan simpatis ginjal → ekskresi Na+ dan air naik → volume darah berkurang bertahap.

> [!klinis] Hipertensi kronik
> Gangguan kemampuan ginjal mengekskresikan garam menggeser titik tekanan ke angka lebih tinggi. Karena itu diuretik, penghambat ACE, dan ARB menjadi bagian terapi.

## Ringkasan Super High-Yield {highyield}

**Dual pump**: right heart → pulmonary circulation; left heart → systemic circulation.

**Hemodynamics**: Q = ΔP/R.

- R sangat dipengaruhi 1/r⁴.
- Vena = high compliance reservoir.
- Arteriol = resistance vessels.

**Electrical**: SA → AV → His → bundle branches → Purkinje.

- SA node = automaticity/funny current.
- AV node = delay.
- Ventricle phase 0 = Na+.
- Phase 2 = Ca2+ plateau.
- Phase 3 = K+.
- Long refractory period → no tetanus.

**Mechanical**: SV = EDV − ESV.

- EF = SV/EDV × 100%.
- CO = HR × SV.
- Preload ↑ → SV cenderung ↑.
- Afterload ↑ → ESV ↑, SV ↓.
- Contractility ↑ → ESV ↓, SV ↑.

**Pressure**: PP = SBP − DBP.

- MAP ≈ DBP + 1/3 PP.

**Standing**: venous return ↓ first.

- Baroreceptor firing ↓.
- Sympathetic ↑.

**Venous return**: blood volume + venous tone + muscle pump + respiratory pump + valves.

**Exam anchor**: electrical event comes first, then mechanical response.

## Flashcard {kartu}

- [Hemodinamik] Bagaimana rumus hubungan aliran, tekanan, dan resistensi? :: Aliran = beda tekanan / resistensi.
- [Hemodinamik] Bagaimana pengaruh jari-jari pembuluh terhadap resistensi aliran? :: Resistensi berbanding terbalik dengan jari-jari pangkat empat.
- [Hemodinamik] Bagaimana cara menghitung mean arterial pressure istirahat? :: Diastolik + 1/3 tekanan nadi.
- [Hemodinamik] Pembuluh apa yang menjadi penentu utama resistensi perifer? :: Arteriol.
- [Hemodinamik] Mengapa vena disebut pembuluh penampung darah? :: Compliance tinggi sehingga menampung banyak volume.
- [Hemodinamik] Apa saja faktor yang meningkatkan venous return? :: Volume darah, tonus vena, pompa otot, pompa napas, dan katup.
- [Refleks] Di mana letak baroreseptor arteri pada tubuh? :: Sinus karotis dan arkus aorta.
- [Refleks] Saraf apa membawa sinyal dari arkus aorta? :: Nervus vagus.
- [Refleks] Apa yang terjadi pada baroreseptor saat tekanan naik? :: Firing meningkat sehingga simpatis turun.
- [Refleks] Apa perubahan pertama saat seseorang berdiri mendadak? :: Darah terkumpul di tungkai sehingga venous return turun.
- [RAAS] Sel apa di ginjal yang melepaskan renin? :: Sel jukstaglomerular.
- [RAAS] Apa yang dideteksi oleh makula densa ginjal? :: Kadar NaCl cairan tubulus distal.
- [RAAS] Apa substrat enzim renin dalam darah? :: Angiotensinogen dari hati.
- [RAAS] Apa fungsi enzim ACE dalam RAAS? :: Mengubah angiotensin I menjadi angiotensin II.
- [RAAS] Sebutkan efek utama angiotensin II pada tubuh. :: Vasokonstriksi, haus, ADH, aldosteron, retensi Na+.
- [RAAS] Apa efek aldosteron pada tubulus ginjal distal? :: Meningkatkan reabsorpsi Na+.
- [RAAS] Apa efek ANP pada natrium dan RAAS? :: Meningkatkan natriuresis dan menekan RAAS.
- [Jangka panjang] Organ apa penentu tekanan darah jangka panjang? :: Ginjal lewat keseimbangan garam dan air.
- [Jangka panjang] Apa yang dimaksud dengan pressure natriuresis? :: Kenaikan tekanan arteri menambah ekskresi Na+ dan air.
- [Jangka panjang] Mengapa angiotensin II berlebih tidak menimbun banyak cairan? :: Tekanan yang naik menambah ekskresi natrium oleh ginjal.
- [Jangka panjang] Mana lebih cepat, refleks saraf atau mekanisme ginjal? :: Refleks saraf dalam detik; ginjal dalam jam sampai hari.
