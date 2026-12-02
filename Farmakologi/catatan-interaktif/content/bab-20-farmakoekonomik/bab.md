# id=farmakoekonomik | no=20 | judul=Farmakoekonomik | judulId=Jenis evaluasi farmakoekonomi (CMA, CEA, CUA, CBA), QALY/DALY, dan konsep extended dominance | pdf= | total=0 | skip= | kolom=Farmakoekonomik
@pembuka evaluasi-farmakoekonomi | Jika ada lima pilihan terapi dengan biaya dan QALY berbeda, mengapa satu pilihan yang tidak paling mahal dan bukan yang paling sedikit manfaatnya tetap harus dicoret karena *extended dominance*?

## evaluasi-farmakoekonomi | Jenis evaluasi farmakoekonomi (CUA, QALY/DALY) dan *extended dominance* | s= | q=1,2
? Apa bedanya Cost-Effectiveness Analysis (CEA) dengan Cost-Utility Analysis (CUA), dan bagaimana menghitung terapi mana yang mengalami *extended dominance*?
~ **Farmakoekonomik** adalah cabang ilmu yang membandingkan **biaya (*cost*)** dan **luaran klinis/ekonomi (*outcome*)** dari dua atau lebih intervensi obat agar sumber daya kesehatan terbatas dipakai seefisien mungkin.

@viz eko-icer
@viz eko-jenis
@dicek ⚠️ **Tidak ada slide dosen maupun bab Katzung untuk Farmakoekonomik** (butuh slide dosen). Seluruh isi bab ini disusun ringkas dari soal tabulasi (#1, #2) dan pengetahuan farmakoekonomi baku.

### 1. Empat Metode Utama Evaluasi Farmakoekonomi (soal #2)
@tabel Perbandingan metode evaluasi farmakoekonomi (pengetahuan baku)
Metode | Satuan Biaya | Satuan Luaran (*Outcome*) | Kapan dipakai?
**CMA** (*Cost-Minimization Analysis*) | Uang (Rp/USD) | Dianggap **sama/setara** secara klinis | Memilih obat termurah di antara terapi dengan efektivitas identik.
**CEA** (*Cost-Effectiveness Analysis*) | Uang | **Unit klinis alami** (mmHg turun, tahun hidup terselamatkan, mg/dL turun) | Membandingkan terapi yang luaran klinisnya sama jenisnya tetapi beda besarnya.
**CUA** (*Cost-Utility Analysis*) | Uang | **QALY** (*Quality-Adjusted Life Year*) atau **DALY** (*Disability-Adjusted Life Year*) | Membandingkan terapi yang memengaruhi kualitas sekaligus lama hidup (soal #2).
**CBA** (*Cost-Benefit Analysis*) | Uang | **Uang** (manfaat klinis dikonversi ke nilai rupiah/dolar) | Membandingkan program kesehatan dengan program sektor lain.

### 2. Menghitung *Extended Dominance* langkah demi langkah (soal #1)
Suatu pilihan terapi disebut mengalami ***strict dominance*** bila lebih mahal sekaligus lebih rendah QALY-nya dibanding pilihan lain. Sebaliknya, terapi mengalami ***extended dominance*** bila **ICER (*Incremental Cost-Effectiveness Ratio*)**-nya lebih buruk (lebih mahal per tambahan 1 QALY) dibandingkan terapi berikutnya yang lebih efektif—artinya kombinasi terapi sebelumnya dan sesudahnya jauh lebih hemat.

Rumus: `ICER = (Biaya₂ − Biaya₁) ÷ (QALY₂ − QALY₁)`
Mari hitung soal #1 (urutan dari QALY terendah ke tertinggi):
1. **Opsi A**: Biaya `30.000`, QALY `25` (patokan awal).
2. **Opsi B vs A**: `(56.000 − 30.000) ÷ (40 − 25) = 26.000 ÷ 15 = 1.733 / QALY`.
3. **Opsi C vs B**: `(78.000 − 56.000) ÷ (42 − 40) = 22.000 ÷ 2 = 11.000 / QALY` (**melonjak sangat mahal!**).
4. **Opsi D vs C**: `(115.000 − 78.000) ÷ (62 − 42) = 37.000 ÷ 20 = 1.850 / QALY` (dan **D vs B** = `59.000 ÷ 22 = 2.682 / QALY`, jauh lebih murah dari `11.000 / QALY`).
5. **Opsi E vs D**: `(150.000 − 115.000) ÷ (74 − 62) = 35.000 ÷ 12 = 2.917 / QALY`.

Karena ICER **C (`11.000 / QALY`)** jauh lebih tinggi daripada ICER **D (`1.850 / QALY` terhadap C atau `2.682 / QALY` terhadap B)**, maka **opsi C (78.000 – 42)** mengalami ***extended dominance*** dan disingkirkan!

@kotak ujian: Pola soal Farmakoekonomik (2 soal):
- **Soal #1** (mana yang *extended dominated*): hitung ICER berurutan → **C (78.000 – 42)** karena tambahan 2 QALY butuh biaya 22.000 (`11.000/QALY`), jauh lebih boros daripada melompat langsung ke D (`2.682/QALY`).
- **Soal #2** (analisis yang menggunakan **QALY dan DALY**): **Cost utility analysis (CUA)**.
@g qaly | QALY (Quality-Adjusted Life Year) | Ukuran luaran kesehatan dalam Cost-Utility Analysis yang menggabungkan lama hidup dan kualitas hidup (1 QALY = 1 tahun hidup sehat sempurna).
@g extended-dominance | Extended dominance | Kondisi ketika suatu alternatif memiliki ICER lebih tinggi (kurang efisien) dibandingkan alternatif berikutnya yang lebih efektif, sehingga tersingkir oleh kombinasi alternatif sebelum dan sesudahnya.
@r **CUA (*Cost-Utility Analysis*)** menggunakan satuan luaran **QALY** dan **DALY**.
@r ***Extended dominance*** dikenali dari **ICER yang tiba-tiba melonjak lebih tinggi** dibanding ICER alternatif berikutnya yang lebih efektif (**C: 78.000 – 42**).
@cek Analisis farmakoekonomi mana yang menggunakan QALY dan DALY? || Cost-Utility Analysis (CUA).
@kartu Analisis farmakoekonomi dengan luaran QALY & DALY || Cost-Utility Analysis (CUA)
@kartu Ciri alternatif yang mengalami extended dominance || Memiliki ICER lebih tinggi (lebih mahal per QALY) daripada alternatif berikutnya yang lebih efektif
@g icer | ICER | Rasio selisih biaya terhadap selisih efek antara dua opsi.
