"""Daftar bab Catatan Farmakologi (SATU-SATUNYA sumber kebenaran; dipakai build.py, import_soal.py, buat_pdf_per_bab.py, ppt_tools.py).
22 bab = 12 kolom 'Tabulasi Farmakologi UTB 2026.xlsx' (ujian UTB, sudah dilaksanakan) + 10 kolom 'Tabulasi UAB faramako.xlsx' (ujian UAB).

Field:
  no       urutan bab (1..22) = awalan folder content/bab-NN-<id>
  ujian    "UTB" | "UAB"
  id       id bab (huruf kecil + tanda hubung)
  judul    judul bab
  kolom    nama kolom di tabulasi (persis, header Excel)
  kode     huruf topik di file skimming (QUESTIONS[].code)
  sumber   daftar (berkas, dari-halaman, sampai-halaman) yang DIGABUNG menjadi pdf-per-bab/NN-<id>.pdf; berkas di folder kuliah,
           atau KATZUNG (buku, halaman PDF). sampai=None = sampai halaman terakhir.
  wajib    jumlah halaman PERTAMA di PDF per bab yang berasal dari SLIDE DOSEN dan wajib tercakup (header bab.md: total=<wajib>).
           Halaman sesudahnya = buku Katzung (bahan rujukan; tidak wajib semua dipakai). wajib=0: bab TANPA slide dosen.
  mode     "slide" (sumber utama = slide dosen) | "campur" (slide + tambalan buku) | "buku" (tanpa slide; sumber = buku Katzung) | "soal" (tanpa sumber; dari soal + pengetahuan baku, semua ⚠️)
  catatan  hal yang perlu diketahui penulis bab
"""
KATZUNG = "/Users/kons/Desktop/Sumber Buku/Pharmacology/Basic _ Clinical Pharmacology 14th Edition.pdf"
K = KATZUNG
# nama berkas dosen (di folder kuliah)
UMUM = "2. FARMAKOLOGI UMUM_Baru.pdf"; PK = "PK AKRP PPDS 2026 SBRI.pdf"
DI = "Drug_Interactions_.pdf"; REV = "Rev.EFEK SAMPING OBAT INTERAKSI OBAT.pdf"
AUTO = "Autonomic Pharmacology .pdf"
HTN = "AKRP Antihypertensive agents S1 FKUA 2026 SBRI (1).pdf"; ANG = "AKRP antiangina, HF, Antiarrhythmics S1 FK 2026 SBRI.pdf"
LIPID = "dyslipidemiafk2020.pdf"; ATB = "Antitrombotik, HemostatikFK2021 2.pdf"
BRON = "Bronchodilators & asthma controller.pdf"; PULM = "Pulmonary pharmacology2026.pdf"; COUGH = "XRespiratory System [Autosaved] [Autosaved].pdf"; HIST = "S1 Maulana_Anti-Histamine_compressed 2.pdf"
AMR = "Antimicroba IUP .pdf"
SOLID = "2026_TK SOLID DOSAGE FORM.pdf"; SEMI = "2026_TK Semi Solid.pdf"; LIQ = "2026_TK Liquid Dosage Forms.pdf"
ROUTE = "2026_ ROUTE OF ADMINISTRATION.pdf"
DOSE = "DOSe in precribing.pdf"; DOSELAT = "2026 TK DOSE LAT SOAL.pdf"
POR = "3. Rational Drug Use.pdf"
RESEP = "Principles of prescription writing 2026.pdf"; RESEPLAT = "2026_LATIHAN MENULIS RESEP 3 BSO.pdf"
DRUG = "Drug 2026.pdf"
CNS = "pharmacology of central nerve system.pdf"; DEPR = "Antidepressants_2026.pdf"; PARK = "Antiparkinsonian_Drugs_2026.pdf"; PSY = "Antipsychotic Agents.pdf"; OPI = "OPIOID.pdf"
VIR = "Antivirus 2026.pdf"; FUNG = "Antifungal 2026.pdf"
ENDO = "15. Farmakologi Endokrin.pdf"

# berkas handout yang berisi 2 slide per halaman (gambar): dipecah jadi 1 slide per halaman oleh buat_pdf_per_bab.py
DUA_SLIDE = {HTN, ANG, PK, POR}

BAB = [
 # ------------------------------------------------------------------ UTB (sudah diujikan; catatan untuk yang mengulang)
 dict(no=1, ujian="UTB", id="farmakologi-umum", judul="Farmakologi Umum (Farmakokinetik & Farmakodinamik)", kolom="A. FARMAKOLOGI UMUM", kode="A",
      sumber=[(UMUM, 1, None), (PK, 1, None)], wajib=87, mode="slide",
      catatan="hal 1-56 = kuliah Farmakologi Umum (teks); sesudahnya = 'PK AKRP PPDS' (farmakokinetik; 62 slide, SEMUA berupa GAMBAR tanpa teks: lihat dengan lihat_slide.py, tulis ulang, tandai ⚠️ dibaca dari gambar). Peta lengkap: pdf-per-bab/PETA_SLIDE.md. 2 soal bergambar (A11, A12) ada di assets/soal."),
 dict(no=2, ujian="UTB", id="interaksi-obat", judul="Interaksi Obat & Efek Samping Obat", kolom="B. INTERAKSI OBAT", kode="B",
      sumber=[(DI, 1, None), (REV, 1, None)], wajib=58, mode="slide",
      catatan="hal 1-33 = Clinical Pharmacology: Drug Interactions (Inggris); hal 34-58 = Efek Samping Obat & Interaksi Obat (Indonesia). Berbagi sumber dengan bab 19 (interaksi-obat-uab)."),
 dict(no=3, ujian="UTB", id="sistem-saraf-otonom", judul="Farmakologi Sistem Saraf Otonom (SSO)", kolom="C. FARMAKOLOGI SSO", kode="C",
      sumber=[(AUTO, 1, None)], wajib=62, mode="slide", catatan="148 soal (terbanyak kedua); 62 slide."),
 dict(no=4, ujian="UTB", id="kardiovaskular", judul="Farmakologi Kardiovaskular (Antihipertensi, Antiangina, Gagal Jantung, Antiaritmia, Hipolipidemik, Antitrombotik)", kolom="D. FARMAKOLOGI CVS", kode="D",
      sumber=[(HTN, 1, None), (ANG, 1, None), (LIPID, 1, None), (ATB, 1, None)], wajib=162, mode="slide",
      catatan="Urutan: AKRP Antihipertensi (62 slide) → AKRP Antiangina/Gagal jantung/Antiaritmia (48 slide) [kedua berkas AKRP hanya GAMBAR tanpa teks: lihat sebagai gambar, ⚠️ dibaca dari gambar] → Hipolipidemik (61) → Antikoagulan/antiplatelet/trombolitik/hemostatik (46; FK2021; hanya sedikit soal D yang menyentuhnya; tetap dicakup). Peta halaman: pdf-per-bab/PETA_SLIDE.md."),
 dict(no=5, ujian="UTB", id="respirasi", judul="Farmakologi Sistem Respirasi (Bronkodilator, Asma, Batuk, Antihistamin)", kolom="E. FARMAKOLOGI SISTEM RESPIRASI", kode="E",
      sumber=[(BRON, 1, None), (PULM, 1, None), (COUGH, 1, None), (HIST, 1, None)], wajib=138, mode="slide",
      catatan="hal 1-65 = Bronkodilator & asma; 66-85 = Pulmonary pharmacology; 86-107 = Obat batuk; 108-138 = Histamin/serotonin/ergot/antihistamin (hampir semua halaman GAMBAR: lihat sebagai gambar). Antihistamin juga muncul di soal UAB (bab 14 cns & git)."),
 dict(no=6, ujian="UTB", id="antibiotik", judul="Antibiotik & Kemoterapi (Antimikroba)", kolom="F. ANTIBIOTIK", kode="F",
      sumber=[(AMR, 1, None)], wajib=103, mode="slide",
      catatan="150 soal. Slide hanya antibiotik; soal kolom ini juga menyentuh antifungal, antivirus, antimalaria, TB, antikanker yang slide-nya ada di bab UAB 15/16/18 (tautkan, jangan tulis dua kali; konsep di luar slide bab ini diberi ⚠️). Berbagi sumber dengan bab 15."),
 dict(no=7, ujian="UTB", id="bentuk-sediaan-obat", judul="Bentuk Sediaan Obat (Padat, Setengah Padat, Cair)", kolom="G. BSO 1/2 PADAT, CAIR, & PADAT", kode="G",
      sumber=[(SOLID, 1, None), (SEMI, 1, None), (LIQ, 1, None)], wajib=129, mode="slide", catatan="hal 1-51 = padat; 52-90 = setengah padat; 91-129 = cair. 8 soal saja tetapi 129 slide."),
 dict(no=8, ujian="UTB", id="cara-waktu-pemberian", judul="Cara & Waktu Pemberian Obat (Route of Administration)", kolom="H. CARA & WAKTU PEMBERIAN OBAT", kode="H",
      sumber=[(ROUTE, 1, None)], wajib=82, mode="slide", catatan=""),
 dict(no=9, ujian="UTB", id="dosis", judul="Dosis dalam Peresepan", kolom="I. DOSIS", kode="I",
      sumber=[(DOSE, 1, None), (DOSELAT, 1, None)], wajib=35, mode="slide",
      catatan="hal 1-26 = kuliah dosis; 27-35 = latihan soal hitung dosis (tulis cara menghitungnya langkah demi langkah). Hanya 2 soal tabulasi."),
 dict(no=10, ujian="UTB", id="penggunaan-obat-rasional", judul="Penggunaan Obat Rasional (POR)", kolom="J. PENGGUNAAN OBAT RASIONAL", kode="J",
      sumber=[(POR, 1, None)], wajib=13, mode="slide",
      catatan="Handout 26 slide berupa GAMBAR (ada coretan tangan merah): lihat sebagai gambar, ⚠️ dibaca dari gambar. Hanya 1 soal bab ini; 17 soal gambar di Excel (kolom J) ternyata soal PENULISAN RESEP yang sudah ditranskrip di skimming sebagai soal bab 11 (gambar asli: sumber/gambar-soal-utb/)."),
 dict(no=11, ujian="UTB", id="penulisan-resep", judul="Penulisan Resep", kolom="K. PENULISAN RESEP", kode="K",
      sumber=[(RESEP, 1, None), (RESEPLAT, 1, None)], wajib=63, mode="slide", catatan="hal 1-58 = prinsip penulisan resep; 59-63 = latihan menulis resep BSO padat/cair/setengah padat. Soal K bergambar (K21) ada di sumber/gambar-soal."),
 dict(no=12, ujian="UTB", id="perihal-obat", judul="Perihal Obat (Introduction to Medicine)", kolom="L. PERIHAL OBAT", kode="L",
      sumber=[(DRUG, 1, None)], wajib=40, mode="slide", catatan="3 soal (OTC, narkotika, kedaluwarsa)."),
 # ------------------------------------------------------------------ UAB (ujian berikutnya; materi = kolom tabulasi UAB)
 dict(no=13, ujian="UAB", id="obat-git", judul="Obat Saluran Cerna (GIT)", kolom="Obat GIT (UAB)", kode="M",
      sumber=[(K, 1101, 1133)], wajib=0, mode="buku",
      catatan="TIDAK ADA slide dosen di folder. Sumber = Katzung 14e bab 62 (hal PDF 1-33 di PDF bab ini). Tulis dari bab itu + semua soal; setiap isi = ⚠️ 'dari buku (bukan slide)'. Tanyakan pengguna bila slide GIT ada."),
 dict(no=14, ujian="UAB", id="obat-cns", judul="Obat Sistem Saraf Pusat (CNS)", kolom="Obat CNS (UAB)", kode="N",
      sumber=[(CNS, 1, None), (DEPR, 1, None), (PARK, 1, None), (PSY, 1, None), (OPI, 1, None), (K, 395, 409), (K, 423, 453)], wajib=134, mode="campur",
      catatan="hal 1-55 = pengantar CNS; 56-73 = antidepresan; 74-96 = antiparkinson; 97-109 = antipsikotik; 110-134 = opioid; 135-149 = Katzung bab 22 sedatif-hipnotik; 150-180 = Katzung bab 24 antikejang (soal N banyak menanyakan benzodiazepin & antikejang yang TIDAK ada di slide: tulis dari buku, ⚠️)."),
 dict(no=15, ujian="UAB", id="antibiotik-antimikobakterial", judul="Antibiotik & Antimikobakterial (UAB)", kolom="Antibiotik & Antimikobakterial", kode="O",
      sumber=[(AMR, 1, None), (K, 856, 866)], wajib=103, mode="campur",
      catatan="hal 1-103 = slide Antimicroba IUP (SAMA dengan bab 6 UTB; jangan menyalin ulang dasar-dasarnya: ringkas + @tautan ke bab antibiotik, tetapi petakan semua soal O); hal 104-114 = Katzung bab 47 antimikobakterial/TB/kusta (tidak ada di slide; ⚠️)."),
 dict(no=16, ujian="UAB", id="antiviral-antiparasit-antijamur", judul="Antiviral, Antiparasit (Protozoa/Malaria), Antihelmintik & Antijamur", kolom="Antiviral, Antiparasitic, anti fungal, antihelminthic agents (UAB)", kode="P",
      sumber=[(VIR, 1, None), (FUNG, 1, None), (K, 931, 951), (K, 952, 961)], wajib=25, mode="campur",
      catatan="hal 1-17 = slide Antivirus; 18-25 = slide Antifungal (hampir semua teks panjang per halaman); 26-46 = Katzung bab 52 antiprotozoa/antimalaria; 47-56 = Katzung bab 53 antihelmintik (tidak ada slide untuk antiparasit: ⚠️)."),
 dict(no=17, ujian="UAB", id="obat-endokrin", judul="Obat Endokrin (Kortikosteroid, Antidiabetik, Tiroid, Hormon Gonad, Kontrasepsi)", kolom="Obat Endokrin", kode="Q",
      sumber=[(ENDO, 1, None)], wajib=98, mode="slide", catatan="65 soal; 98 slide (sebagian slide gambar/judul saja)."),
 dict(no=18, ujian="UAB", id="obat-antikanker", judul="Obat Antikanker (Kemoterapi)", kolom="Obat anti-kanker", kode="R",
      sumber=[(K, 962, 990)], wajib=0, mode="buku", catatan="TIDAK ADA slide dosen. Sumber = Katzung 14e bab 54 (hal PDF 1-29). 11 soal; tulis dari buku + soal, ⚠️."),
 dict(no=19, ujian="UAB", id="interaksi-obat-uab", judul="Interaksi Obat (UAB)", kolom="Interaksi Obat", kode="S",
      sumber=[(DI, 1, None), (REV, 1, None), (K, 1170, 1188)], wajib=58, mode="campur",
      catatan="hal 1-58 = slide yang SAMA dengan bab 2 (interaksi-obat): jangan menyalin ulang teori, ringkas + @tautan; fokus pada pasangan obat yang ditanyakan soal S. Hal 59-77 = Katzung bab 66 (tidak ada di slide; ⚠️)."),
 dict(no=20, ujian="UAB", id="farmakoekonomik", judul="Farmakoekonomik", kolom="Farmakoekonomik", kode="T",
      sumber=[], wajib=0, mode="soal", catatan="TIDAK ADA slide maupun bab Katzung. Hanya 2 soal (CUA/QALY-DALY, extended dominance). Tulis ringkas dari soal + pengetahuan baku, semua ⚠️; tandai butuh slide."),
 dict(no=21, ujian="UAB", id="farmakoimunologi", judul="Farmakoimunologi (Imunosupresan, IVIG)", kolom="Farmakoimunologi", kode="U",
      sumber=[(K, 991, 1016)], wajib=0, mode="buku", catatan="TIDAK ADA slide dosen. Sumber = Katzung 14e bab 55 Immunopharmacology (hal PDF 1-26). 3 soal."),
 dict(no=22, ujian="UAB", id="lain-lain-gtau", judul="Lain-lain (GTAU): Etanol, Vitamin D, Prostaglandin, Mineral, Toksikologi", kolom="GTAU", kode="V",
      sumber=[(K, 410, 422), (K, 335, 352), (K, 786, 806), (K, 1017, 1033)], wajib=0, mode="buku",
      catatan="TIDAK ADA slide dosen; 12 soal beragam. Hal 1-13 = Katzung bab 23 alkohol; 14-31 = bab 18 eikosanoid (dinoproston); 32-52 = bab 42 mineral tulang/vitamin D; 53-69 = bab 56 toksikologi (benzena). Mineral renik (trace mineral) tidak ada di buku ini: ⚠️."),
]

# ---- field turunan (jangan diubah manual)
for _b in BAB:
    _b["pdf"] = "pdf-per-bab/%02d-%s.pdf" % (_b["no"], _b["id"]) if _b["sumber"] else ""
    _b["asli"] = "%s%d" % (_b["ujian"], _b["no"] if _b["ujian"] == "UTB" else _b["no"] - 12)   # label pendek di UI, mis. UTB3 / UAB2
    _b["topik"] = _b["kolom"]

# jumlah halaman/slide dihitung otomatis oleh buat_pdf_per_bab.py (build/peta.json); menimpa angka `wajib` tulisan tangan di atas
import json as _json, os as _os
_pj = _os.path.join(_os.path.dirname(_os.path.abspath(__file__)), "peta.json")
if _os.path.exists(_pj):
    _P = _json.load(open(_pj))
    for _b in BAB:
        if _b["id"] in _P: _b["wajib"] = _P[_b["id"]]["wajib"]; _b["halaman"] = _P[_b["id"]]["halaman"]
