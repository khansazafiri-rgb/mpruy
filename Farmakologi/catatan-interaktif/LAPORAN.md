# LAPORAN: Catatan Farmakologi Interaktif (setup + 1 bab pilot)

Dibuat dengan meniru proyek Catatan Patologi Klinik (`/Users/kons/Desktop/Patologi Klinis/catatan-interaktif/`) dan Patologi Anatomi. Status: **kerangka lengkap + 1 bab pilot (perihal-obat, UTB 12)**. 21 bab lain berstatus `siap` di `STATUS_BAB.md`, dikerjakan lewat `../PROMPT_Antigravity_Lanjutkan_Bab.md`.

## Asumsi yang diambil
- Permintaan "catatan untuk patologi klinik" dibaca sebagai **Farmakologi**: hanya folder Farmakologi yang punya tabulasi UTB dan UAB; folder Patologi Anatomi dan Patologi Klinis dipakai sebagai contoh alur.
- 22 bab = 12 kolom tabulasi UTB (A-L) + 10 kolom tabulasi UAB. Bab berbagi sumber: 2 & 19 (interaksi obat), 6 & 15 (antibiotik).
- "Ubah PPT jadi Python/gambar" = Python murni (`build/ppt_tools.py`, `build/ppt_ke_gambar.py`): tiap PPT/PPTX/PPSX → PDF rekonstruksi + gambar PNG per slide + gambar asli tertanam (`_ekstrak/gambar-ppt/`). Otomasi Keynote ditolak macOS (-1743), jadi warna/latar slide tidak dirender (teks, tabel, grafik, foto ikut). Bila ingin tampilan penuh: ekspor PDF dari PowerPoint/Keynote lalu timpa berkas PDF-nya.

## Isi
- 15 PPT/PPSX dikonversi; 21 PDF per bab di `../pdf-per-bab/` (PETA_SLIDE.md = peta halaman). Handout 2 slide/halaman yang berupa gambar (AKRP, PK AKRP, Rational Drug Use) dipecah jadi 1 slide/halaman.
- 850 soal unik (1000 entri; 150 duplikat antar-tahun digabung, `freq` mencatat kemunculan) → `content/soal/NN-<id>.json`. Kunci dari file skimming pengguna; **tidak ada pembahasan** (Antigravity menulis alasannya dari slide). 21 soal berkunci meragukan / tanpa pilihan lengkap (tipe `short`).
- Aplikasi: bab dikelompokkan **UTB** vs **UAB**; dropdown Latihan diberi label [UTB]/[UAB]; penekanan 🔴🟡🟢 relatif terhadap rata-rata bab.

## Bab tanpa slide dosen (sumber = buku Katzung 14e, atau tidak ada)
GIT (13), antikanker (18), farmakoimunologi (21), GTAU (22): potongan bab Katzung di PDF bab. Farmakoekonomik (20): tidak ada sumber sama sekali. Antiparasit/antihelmintik (bagian bab 16), antimikobakterial/TB (bagian bab 15), sedatif-hipnotik dan antikejang (bagian bab 14): slide tidak ada, ditambal bab Katzung.

## Riwayat pilot
- perihal-obat: 6 bagian, 3 gambar, 3/3 soal terpetakan, 39/40 slide. Build bersih; uji browser lolos (0 galat konsol). Dua kunci soal (#2 halusinogen, #3 kedaluwarsa) tidak cocok dengan slide dan ditandai `@dicek`.
- antibiotik-antimikobakterial (UAB 15): 11 bagian, 4 gambar, 88/88 soal terpetakan, 100/103 slide wajib + 11 hal Katzung bab 47 (TB/kusta). Build bersih. ⚠️: bagian TB/kusta dari Katzung (bukan slide dosen), soal #16/#17 short/meragukan, slide 9 keliru cetak vankomisin di aminoglikosida, beberapa detail (cilastatin, spektinomisin, Fanconi, tendinitis, antijamur lintas bab) dari buku teks/tabulasi.
- obat-cns (UAB 14): 10 bagian, 12 gambar, 87/87 soal terpetakan, 126/134 slide wajib + 46 hal Katzung bab 22 & 24. Build bersih. ⚠️: slide 7/29/31 WMF hilang, slide 34 keliru tulis eritromisin menginduksi karbamazepin, soal #29/#40/#41 short/meragukan (tabel/skema hilang di tabulasi), topik anestesi/toksikologi/migrain-vertigo dari buku teks/tabulasi.
- obat-endokrin (UAB 17): 7 bagian, 7 gambar, 60/60 soal terpetakan, 96/98 slide wajib. Build bersih. ⚠️: soal #2/#7/#9/#10/#11 short/meragukan; soal #8 kunci (2),(4) meski Pegvisomant ada di slide 6; soal #21 salah ketik "Phenylthiouracil" (PTU); beda angka potensi T3 vs T4 (10× di slide vs 4× di soal #30).
- antiviral-antiparasit-antijamur (UAB 16): 7 bagian, 3 gambar, 56/56 soal terpetakan, 25/25 slide wajib + 31 hal Katzung bab 52-53. Build bersih. ⚠️: antimalaria/antihelmintik dari Katzung (bukan slide), antiskabies/pedikulosis dari tabulasi/textbook, soal #27 short/meragukan (gambar hilang), soal #21/#31 meragukan.
- obat-git (UAB 13): 6 bagian, 2 gambar, 44/44 soal terpetakan, 0 slide wajib (seluruh isi dari Katzung 14e bab 62 + tabulasi). Build bersih. ⚠️: tidak ada slide dosen GIT (butuh slide bila ada), soal #15 meragukan, 4 soal lintas bab (#14/#26/#31/#33).
- interaksi-obat-uab (UAB 19): 5 bagian, 2 gambar, 20/20 soal terpetakan, 52/58 slide wajib + 19 hal Katzung bab 66. Build bersih. ⚠️: pasangan obat (teofilin/digoksin/aspirin/siklosporin) dari Katzung bab 66, catatan soal #18 (fenitoin + NaCl 0,9%), 6 soal lintas bab (#3/#4/#6/#9/#11/#16).
- lain-lain-gtau (UAB 22): 2 bagian, 0 gambar, 12/12 soal terpetakan, 0 slide wajib (Katzung bab 18/23/42/56 + tabulasi). Build bersih. ⚠️: tidak ada slide dosen, soal #4 & #6 meragukan (#6 kemungkinan salah ketik etanol→metanol).
- obat-antikanker (UAB 18): 2 bagian, 1 gambar, 10/10 soal terpetakan, 0 slide wajib (Katzung 14e bab 54). Build bersih. ⚠️: tidak ada slide dosen antikanker, catatan soal #7 (Vincristine vs 6-MP sama-sama CCS di Katzung Table 54-1).
- farmakoimunologi (UAB 21): 1 bagian, 1 gambar, 3/3 soal terpetakan, 0 slide wajib (Katzung 14e bab 55). Build bersih. ⚠️: tidak ada slide dosen farmakoimunologi (dari Katzung bab 55 + tabulasi).
- farmakoekonomik (UAB 20): 1 bagian, 0 gambar, 2/2 soal terpetakan, 0 slide wajib (tanpa berkas). Build bersih. ⚠️: butuh slide dosen (CUA/QALY-DALY & extended dominance dari soal + pengetahuan baku).
- antibiotik (UTB 6): 8 bagian, 0 gambar, 133/133 soal terpetakan, 100/103 slide wajib (ringkasan + tautan ke bab 15/16/18/21). Build bersih. ⚠️: topik non-antibiotik di luar slide bab 6, soal #30/#42/#88/#146 meragukan, soal #45/#46/#47/#104 short.
- sistem-saraf-otonom (UTB 3): 6 bagian, 3 gambar, 91/91 soal terpetakan, 61/62 slide wajib. Build bersih. ⚠️: soal #2 & #3 meragukan (intoksikasi atropin).
- kardiovaskular (UTB 4): 7 bagian, 8 gambar, 56/56 soal terpetakan, 206/215 slide wajib. Build bersih. ⚠️: slide AKRP (hal 2–107) & tabel/diagram lipid/koagulasi dibaca dari gambar; catatan pelengkap di luar slide (losartan urikosurik, aspirin 300 mg SKA, lysine-binding site asam traneksamat, kontradiksi nifedipine hal 60).
- farmakologi-umum (UTB 1): 6 bagian, 6 gambar, 48/48 soal terpetakan (termasuk 2 soal bergambar #11 & #12), 105/118 slide wajib. Build bersih. ⚠️: slide PK AKRP PPDS (hal 57–118) dibaca dari gambar; salah ketik slide hal 15 (first-order → zero-order); pelengkap farmakodinamik dari Katzung.
- respirasi (UTB 5): 6 bagian, 4 gambar, 46/46 soal terpetakan, 129/138 slide wajib. Build bersih. ⚠️: slide histamin/serotonin/ergot (hal 110–137) dibaca dari gambar; soal #15 meragukan/short (opsi tidak memuat kortikosteroid); pelengkap obat batuk dari farmakologi baku.
- penulisan-resep (UTB 11): 4 bagian, 2 gambar, 43/43 soal terpetakan (termasuk #21 bergambar), 60/63 slide wajib. Build bersih. ⚠️: soal #21 meragukan (Iter 2x = 3 bulan, bukan 2 bulan; kunci tabulasi B (1, 3)).
- interaksi-obat (UTB 2): 4 bagian, 0 gambar, 27/27 soal terpetakan, 52/58 slide wajib (ditautkan ke Bab 19). Build bersih. ⚠️: soal #16 & #17 (short) meragukan; pelengkap MAOI–tiramin & ketokonazol–terfenadine dari Katzung.
- cara-waktu-pemberian (UTB 8): 4 bagian, 2 gambar, 10/10 soal terpetakan, 77/82 slide wajib. Build bersih. ⚠️: soal #6 (Diphenhydramine) soal lintas bab (Bab 5).
- bentuk-sediaan-obat (UTB 7): 4 bagian, 0 gambar, 8/8 soal terpetakan, 123/129 slide wajib. Build bersih. ⚠️: soal #4 meragukan (hitungan tepat 0,15 mL tidak ada di opsi; kunci tabulasi 0,07 mL).
- dosis (UTB 9): 3 bagian, 0 gambar, 2/2 soal terpetakan, 32/35 slide wajib + latihan hitung dosis Exercise 1–9. Build bersih. ⚠️: rentang dosis dopamin (5 µg/kg/mnt) dari farmakologi baku.
- penggunaan-obat-rasional (UTB 10): 2 bagian, 2 gambar, 1/1 soal terpetakan, 23/25 slide wajib. Build bersih. ⚠️: seluruh 25 slide handout AKRP dibaca dari gambar.

## QC kunci soal (2026-12-02)
Semua 850 soal unik (22 bab) diperiksa satu per satu: kunci dinilai dengan penalaran farmakologi baku, dihitung ulang bila berupa perhitungan, dicocokkan dengan slide bila memungkinkan, dan 2 soal bergambar dilihat gambarnya. Hasil di `content/soal/QC_KUNCI_LAPORAN.md`; per soal di field `qcKunci` dan `status_kunci`. Kunci tidak diubah.

## Visual interaktif dan perapian (2026-12-02)
- 129 visual di 22 bab: simulasi PK/PD (ion trapping, steady state, orde nol/satu, dosis-respons, indeks terapi, dosis berulang), skema SVG interaktif (tab + ketuk bagian), kalkulator langkah demi langkah, permainan pasangan, ditambah alur/banding/tahap/kurva/pohon/hierarki/zona. Kode: `build/vdata/p1-p4.py`, renderer di `build/app.js`.
- Glosarium bertambah jadi 127 istilah (sebelumnya 40); 9 soal bermasalah menurut QC kunci kini tercatat di `@dicek`.
- Uji browser: semua visual dirender tanpa galat konsol dan tanpa scroll horizontal di 390 px; gambar skema bisa digeser ke samping di layar kecil.
