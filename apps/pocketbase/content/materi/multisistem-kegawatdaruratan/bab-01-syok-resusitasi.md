<!-- materi:v2 -->

## Tujuan Belajar {tujuan}

Setelah mempelajari bab ini, mahasiswa diharapkan mampu:

- menjelaskan mekanisme syok;
- membedakan empat jenis syok di samping tempat tidur;
- memberikan resusitasi sesuai penyebab;
- menilai respons terapi.

## Gambaran Besar

**Syok** adalah kegagalan sirkulasi sehingga **pasokan oksigen jaringan tidak cukup**. Tekanan darah bisa masih normal pada awalnya.

Rumus kunci: **tekanan darah = curah jantung × tahanan pembuluh**; **curah jantung = denyut × isi sekuncup**.

Tanda hipoperfusi: **gelisah atau bingung, urine sedikit** (kurang dari 0,5 mL/kg/jam), akral dingin, **pengisian kapiler lambat**, **laktat naik**, MAP kurang dari 65. **Indeks syok** (nadi dibagi sistolik) lebih dari 1 mencurigakan.

```visual
{"jenis":"kalkulator","judul":"Tekanan arteri rata-rata","input":[{"k":"s","l":"Sistolik","v":90,"u":"mmHg"},{"k":"d","l":"Diastolik","v":50,"u":"mmHg"}],"langkah":[{"k":"m","l":"MAP","f":"(s+2*d)/3","u":"mmHg","tampil":"(sistolik + 2 x diastolik) / 3"}],"hasil":{"l":"Tafsiran","f":"m >= 65 ? 'Mencapai target 65' : 'Di bawah target 65'","catatan":"Nilai bersama urine, kesadaran, dan laktat."},"contoh":[{"nama":"120/80","nilai":{"s":120,"d":80}},{"nama":"75/40","nilai":{"s":75,"d":40}}]}
```

## Empat Jenis {klinis}

- **Hipovolemik** (perdarahan, diare, luka bakar): vena leher **kempis**, akral **dingin**.
- **Kardiogenik** (infark, aritmia): vena leher **melebar**, **ronki**, akral dingin.
- **Obstruktif** (tension pneumothorax, tamponade, emboli paru): vena leher melebar, paru bisa bersih.
- **Distributif** (sepsis, anafilaksis, neurogenik): pembuluh melebar; akral sering **hangat** pada awal.

![Pneumotoraks tension adalah penyebab syok obstruktif yang harus segera dikenali.](https://thumb.wikimedia.org/wikipedia/commons/thumb/4/46/Blausen_0742_Pneumothorax.png/960px-Blausen_0742_Pneumothorax.png "Blausen 0742 Pneumothorax, BruceBlaus, via Wikimedia Commons, CC BY 3.0")

```visual
{"jenis":"pohon","judul":"Jenis syok yang mana?","simpul":{"v":{"tanya":"Vena leher?","opsi":[{"t":"Kempis atau normal","ke":"k"},{"t":"Melebar","ke":"m"}]},"k":{"tanya":"Akral?","opsi":[{"t":"Dingin","ke":"hipo"},{"t":"Hangat atau ada sumber infeksi, alergi, cedera medula","ke":"dist"}]},"m":{"tanya":"Temuan paru dan jantung?","opsi":[{"t":"Ronki, riwayat infark atau aritmia","ke":"kardio"},{"t":"Suara napas hilang satu sisi atau bunyi jantung jauh","ke":"obs"}]},"hipo":{"hasil":"Hipovolemik","alasan":"Ganti volume; hentikan sumber perdarahan","nada":"warn"},"dist":{"hasil":"Distributif","alasan":"Septik, anafilaktik, atau neurogenik","nada":"warn"},"kardio":{"hasil":"Kardiogenik","alasan":"Hati-hati cairan; obati penyebab jantung","nada":"bad"},"obs":{"hasil":"Obstruktif","alasan":"Dekompresi atau perikardiosentesis segera","nada":"bad"}},"labelHasil":"Jenis syok","mulai":"v"}
```

## Resusitasi Awal

**ABC**, oksigen, **dua jalur intravena besar**, monitor, gula darah, EKG, sampel darah. USG di samping tempat tidur sangat membantu.

## Terapi Sesuai Penyebab

- **Hipovolemik**: kristaloid; pada perdarahan **darah** lebih awal dan **hentikan sumbernya**.
- **Kardiogenik**: **hati-hati cairan**; **norepinefrin**, **dobutamin**; obati infark atau aritmia.
- **Obstruktif**: **dekompresi jarum**, perikardiosentesis, trombolisis emboli paru.
- **Septik**: antibiotik, kristaloid 30 mL/kg, **norepinefrin**.
- **Anafilaktik**: **adrenalin 0,5 mg IM** di paha, cairan.
- **Neurogenik**: hipotensi dengan **bradikardia**; cairan lalu vasopresor, atropin bila perlu.

![Struktur norepinefrin, vasopresor pilihan pada syok septik.](https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Norepinephrine.svg/960px-Norepinephrine.svg.png "Norepinephrine, Vaccinationist, via Wikimedia Commons, Public domain")

## Menilai Respons

Target: **MAP 65 atau lebih**, urine cukup, kesadaran membaik, kapiler cepat, **laktat turun**. Uji **passive leg raise** menilai apakah curah jantung masih naik dengan cairan. **Nilai ulang berulang**: bila tidak membaik, diagnosisnya mungkin keliru atau syoknya **campuran**.

> [!warning] Jangan asal guyur
> Ronki, sesak bertambah, dan vena leher melebar berarti cairan sudah berlebih atau masalahnya di jantung.

## High-Yield & Jebakan Ujian {highyield}

- Vena leher melebar: kardiogenik atau obstruktif.
- Hipotensi dan bradikardia pada trauma tulang belakang: neurogenik.
- Norepinefrin: vasopresor pertama syok septik.
- Tekanan darah normal belum berarti tidak syok.

## Flashcard {kartu}

- [Definisi] Apa definisi fisiologis syok pada pasien? :: Pasokan oksigen jaringan tidak cukup.
- [Rumus] Bagaimana rumus curah jantung pada sirkulasi? :: Denyut jantung kali isi sekuncup.
- [Urine] Berapa produksi urine yang menandakan hipoperfusi? :: Kurang dari 0,5 mL/kg/jam.
- [Indeks] Bagaimana cara menghitung indeks syok? :: Nadi dibagi tekanan sistolik.
- [Hipovolemik] Bagaimana vena leher pada syok hipovolemik? :: Kempis atau kolaps.
- [Kardiogenik] Sebutkan temuan khas pada syok kardiogenik. :: Vena leher melebar dan ronki.
- [Obstruktif] Sebutkan contoh penyebab syok obstruktif. :: Tension pneumothorax, tamponade, emboli paru.
- [Distributif] Sebutkan tiga bentuk syok distributif. :: Septik, anafilaktik, dan neurogenik.
- [Neurogenik] Bagaimana denyut nadi pada syok neurogenik? :: Lambat atau bradikardia.
- [Septik] Apa vasopresor lini pertama syok septik? :: Norepinefrin.
- [Inotropik] Obat apa menaikkan kontraktilitas pada syok kardiogenik? :: Dobutamin.
- [Anafilaksis] Berapa dosis adrenalin intramuskular dewasa? :: 0,5 mg.
- [PLR] Untuk apa uji passive leg raise dilakukan? :: Menilai respons terhadap cairan.
- [Target] Berapa target MAP awal resusitasi syok? :: Minimal 65 mmHg.
