from vh import *
# ================= 17 OBAT ENDOKRIN =================
B = "obat-endokrin"
V("end-kurva-insulin", B, "insulin-preparat-dan-terapi", "kurva", "Profil kerja empat golongan insulin (skema kualitatif)",
  "Geser waktu untuk membaca kadar relatif tiap insulin. Basal (glargin/detemir) tanpa puncak; rapid-acting puncak cepat; regular dipakai pada ketoasidosis (IV).", cek=["insulin", "detemir", "NPH"], luar="Skema kualitatif profil umum; bukan angka pengukuran.", kualitatif=True,
  x={"min": 0, "max": 24, "label": "Jam sesudah suntikan", "tanda": [{"x": 0, "t": "0"}, {"x": 6, "t": "6"}, {"x": 12, "t": "12"}, {"x": 18, "t": "18"}, {"x": 24, "t": "24"}]}, y={"min": 0, "max": 100, "label": "Efek insulin relatif", "kualitatif": True, "tanda": [{"y": 0, "t": "rendah"}, {"y": 50, "t": "sedang"}, {"y": 100, "t": "tinggi"}]},
  seri=[{"nama": "Rapid (lispro/aspart)", "nada": "bad", "titik": [[0, 0], [1, 85], [2, 60], [4, 15], [6, 4], [24, 0]]}, {"nama": "Regular", "nada": "warn", "titik": [[0, 0], [1, 25], [3, 70], [5, 50], [8, 10], [24, 0]]}, {"nama": "NPH", "nada": "info", "titik": [[0, 0], [2, 25], [6, 70], [10, 55], [16, 20], [24, 3]]}, {"nama": "Basal (glargin/detemir)", "nada": "good", "titik": [[0, 0], [3, 40], [6, 45], [12, 45], [20, 40], [24, 30]]}], mulai=4)
def betacell(state):
    e = [rect(8, 8, 604, 300, "surface2", "line", 14), ell(310, 160, 250, 110, "blue_s", "blue", 3, "Sel beta pankreas"), text(310, 90, "Sel beta pankreas", 15, "blue", "middle", 700),
         kotak_label(30, 130, 110, 44, "Glukosa\n(darah naik)", "amber_s", "amber", 13), arrow(140, 152, 200, 152, "amber", 4), kotak_label(200, 130, 100, 44, "ATP ↑", "surface", "amber", 14), arrow(300, 152, 340, 152, "amber", 4),
         kotak_label(340, 120, 120, 64, "Kanal K⁺-ATP\n(menutup)", "surface", "red", 13, "fg", "Kanal K⁺ peka-ATP: menutup bila ATP tinggi"), arrow(400, 184, 400, 215, "amber", 3), kotak_label(340, 215, 120, 40, "Depolarisasi → Ca²⁺ masuk", "surface", "amber", 11), arrow(460, 235, 505, 235, "amber", 3), kotak_label(505, 215, 90, 40, "INSULIN\ndilepas", "green_s", "green", 12)]
    if state == "su": e += [kotak_label(340, 25, 150, 44, "Sulfonilurea / glinid", "red_s", "red", 13, "fg", "Menutup kanal K⁺-ATP tanpa perlu glukosa tinggi → hipoglikemia"), arrow(415, 69, 400, 118, "red", 4), text(30, 280, "Rilis insulin ↑ walau glukosa rendah → risiko hipoglikemia (butuh sel beta berfungsi)", 12, "red", "start", 700)]
    if state == "met": e += [text(30, 280, "Metformin TIDAK bekerja di sel beta: menekan glukoneogenesis hati → tidak ada hipoglikemia", 12, "green", "start", 700), kotak_label(30, 25, 200, 44, "Metformin\n(bekerja di hati & jaringan)", "green_s", "green", 12)]
    return svg(620, 316, *e)
V("end-betacell", B, "obat-hipoglikemik-oral", "skema", "Sel beta: kenapa sulfonilurea menyebabkan hipoglikemia, metformin tidak?",
  "Sulfonilurea dan glinid menutup kanal K⁺-ATP sehingga insulin dilepas. Metformin tidak menyentuh sel beta.", cek=["sulfonilurea", "metformin"], luar="Skema fisiologi sel beta standar.", panel=[
   {"tab": "Normal", "judul": "Glukosa → insulin", "nada": "info", "svg": betacell("normal"), "butir": ["Glukosa tinggi → ATP ↑ → kanal K⁺-ATP menutup → depolarisasi → Ca²⁺ → insulin."]},
   {"tab": "Sulfonilurea", "judul": "Glipizid, glibenklamid, glimepirid", "nada": "bad", "svg": betacell("su"), "butir": ["Rilis insulin endogen ↑; hipoglikemia dan kenaikan berat badan."]},
   {"tab": "Metformin", "judul": "Biguanid", "nada": "good", "svg": betacell("met"), "butir": ["Lini pertama DM tipe 2 gemuk; efek samping: gangguan GI, asidosis laktat (bukan alkalosis)."]}])
V("end-oho", B, "obat-hipoglikemik-oral", "pohon", "Memilih obat diabetes menurut kondisi pasien",
  "Latihan penalaran dari soal tabulasi.", cek=["Metformin", "Repaglinide", "Insulin"], luar="", mulai="q",
  simpul={"q": {"tanya": "Kondisi pasien?", "opsi": [{"t": "DM tipe 2 gemuk, baru didiagnosis", "ke": "a"}, {"t": "Gangguan fungsi ginjal", "ke": "b"}, {"t": "Hamil (DM gestasional)", "ke": "c"}, {"t": "Luka kaki / ketoasidosis / gagal OHO + HbA1c 11%", "ke": "d"}, {"t": "Ingin menurunkan glukosa sesudah makan", "ke": "e"}]},
    "a": {"hasil": "Metformin", "nada": "good", "alasan": "Tidak menyebabkan hipoglikemia dan tidak menaikkan berat badan."}, "b": {"hasil": "Repaglinid (ekskresi ginjal minimal)", "nada": "info", "alasan": "Metformin dihindari bila gagal ginjal (asidosis laktat)."},
    "c": {"hasil": "Insulin", "nada": "bad", "alasan": "Tidak menembus plasenta; paling aman untuk janin."}, "d": {"hasil": "Insulin", "nada": "bad", "alasan": "Regular/rapid-acting pada ketoasidosis."}, "e": {"hasil": "Akarbosa / miglitol (penghambat α-glukosidase)", "nada": "warn", "alasan": "Diminum sesaat sebelum makan; kembung dan flatulens."}})
V("end-tiroid", B, "tiroid-dan-antitiroid", "alur", "Sintesis hormon tiroid dan tempat kerja tiap obat antitiroid",
  "Urutan: iodida masuk → oksidasi → iodinasi tirosin → kopling → pelepasan → T4 menjadi T3 di perifer. Tiap obat memotong satu tahap.", cek=["Methimazole", "Lugol", "Propranolol"], luar="", langkah=[
   n("Iodida ditangkap sel folikel", "Penghambat: tiosianat, perklorat (soal sebagai pengecoh).", "info"), n("Iodinasi residu tirosin pada tiroglobulin", "Metimazol dan PTU menghambat peroksidase tiroid (mencegah iodinasi); PTU juga T4→T3.", "warn"), n("Kopling MIT + DIT → T3/T4, disimpan", "Tioamida juga menghambat kopling.", "info"), n("Proteolisis tiroglobulin → pelepasan T3/T4", "Larutan Lugol (iodida dosis tinggi) menghambat pelepasan; onset 2–7 hari.", "warn"), n("T4 → T3 di jaringan", "PTU, propranolol, diatrizoate menghambat konversi perifer.", "bad")])
V("end-antitiroid", B, "tiroid-dan-antitiroid", "banding", "Tiga pilihan terapi hipertiroidisme",
  "Soal: sebelum operasi → Lugol; hamil → PTU; levotiroksin BUKAN terapi hipertiroid.", cek=["Propylthiouracil", "Lugol"], luar="", baris=["Onset", "Indikasi khas", "Catatan"],
  panel=[{"judul": "Tioamida (metimazol, PTU)", "nada": "info", "nilai": ["Lambat (3–4 minggu)", "Terapi jangka panjang; PTU pilihan pada kehamilan (trimester 1)", "Agranulositosis, hepatotoksik (PTU)"]},
         {"judul": "Iodida (Lugol)", "nada": "good", "nilai": ["Cepat (2–7 hari)", "Persiapan bedah, badai tiroid", "Mengecilkan vaskularisasi kelenjar"]},
         {"judul": "Iodium radioaktif (¹³¹I)", "nada": "bad", "nilai": ["Berbulan", "Menyembuhkan permanen tanpa operasi", "Kontraindikasi mutlak pada hamil dan menyusui"]}])
V("end-gnrh", B, "hormon-gonad-dan-antiandrogen", "alur", "Leuprolid pada kanker prostat: lonjakan dulu, lalu penekanan",
  "Pemberian GnRH agonis yang kontinu menurunkan (down-regulation) reseptor GnRH. Karena ada lonjakan awal testosteron, ditambahkan flutamid.", cek=["Leuprolide", "Flutamide"], luar="", langkah=[
   n("Leuprolid (agonis GnRH) diberikan kontinu", "Berbeda dengan GnRH pulsatil fisiologis.", "info"), n("Mula-mula LH/FSH dan testosteron naik (tumor flare)", "Tumor bisa memburuk sementara; flutamid (antagonis reseptor androgen) ditambahkan.", "warn"), n("Reseptor GnRH di hipofisis down-regulation", "Hipofisis tidak lagi merespons.", "warn"), n("Testosteron turun (kastrasi medis)", "Kanker prostat yang bergantung androgen mereda.", "good")])
V("end-kontrasepsi", B, "kontrasepsi-jenis-dan-efek-samping", "pohon", "Memilih kontrasepsi dari situasi pasien",
  "Latihan penalaran: perhatikan interaksi dan kontraindikasi estrogen.", cek=["Levonorgestrel", "Rifampicin", "migrain"], luar="Pemilihan disederhanakan; lihat catatan QC soal bab antibiotik (#18).", mulai="q",
  simpul={"q": {"tanya": "Situasi?", "opsi": [{"t": "Hubungan tanpa pelindung < 72 jam lalu", "ke": "a"}, {"t": "Migrain", "ke": "b"}, {"t": "Sedang minum rifampisin atau antikonvulsan", "ke": "c"}, {"t": "Sehat, ingin KB jangka panjang yang reversibel", "ke": "d"}]},
    "a": {"hasil": "Levonorgestrel oral 0,75 mg", "nada": "good", "alasan": "Kontrasepsi darurat paskasanggama; efektif bila ≤ 72 jam."}, "b": {"hasil": "Hindari pil kombinasi (estrogen)", "nada": "bad", "alasan": "Estrogen dapat memicu migrain; pilih metode progestin saja."},
    "c": {"hasil": "Pil kombinasi dapat gagal (induser enzim)", "nada": "warn", "alasan": "Rifampisin dan antikonvulsan menurunkan kadar hormon; pertimbangkan metode non-oral atau non-hormonal."}, "d": {"hasil": "Implan levonorgestrel (3 tahun) atau IUD hormonal (5 tahun)", "nada": "info", "alasan": "LARC; semua metode pada soal #14 dapat dipakai pada wanita sehat."}})
V("end-steroid", B, "kortikosteroid-pemilihan-klinis", "banding", "Kortikosteroid: tiga kelompok dengan karakter berbeda",
  "Pilih menurut kebutuhan: efek antiinflamasi tanpa retensi cairan atau justru retensi garam.", cek=["Hidrokortison", "Fludrocortisone", "Deksametason"], luar="", baris=["Karakter", "Kegunaan", "Catatan"],
  panel=[{"judul": "Hidrokortison (kortisol)", "nada": "info", "nilai": ["Glukokortikoid + mineralokortikoid", "Terapi sulih Addison; IV pada syok", "Dikombinasi fludrokortison pada insufisiensi adrenal akut"]},
         {"judul": "Prednison, metilprednisolon", "nada": "good", "nilai": ["Glukokortikoid sedang", "Inflamasi/alergi luas; status asmatikus", "Efek samping: ulkus, osteoporosis, hipertensi, hiperlipidemia"]},
         {"judul": "Deksametason, betametason", "nada": "warn", "nilai": ["Sangat poten, TANPA retensi garam/air", "Edema serebri; maturasi paru janin", "Penekanan aksis HPA bila dihentikan mendadak"]},
         {"judul": "Fludrokortison", "nada": "bad", "nilai": ["Mineralokortikoid poten", "Addison, hipotensi ortostatik", "Retensi Na⁺/air, hipokalemia"]}])
V("end-pasangan", B, "hipotalamus-hipofisis", "pasangan", "Hormon/penyakit ↔ obat",
  "Pasangan yang berulang di soal tabulasi.", cek=["Oxytocin", "Octreotide"], luar="",
  pasangan=[{"a": "**Akromegali**", "b": "Oktreotid, bromokriptin (pegvisomant juga)"}, {"a": "**Perdarahan pascapersalinan (atonia uteri)**", "b": "Oksitosin"}, {"a": "**Diabetes insipidus sentral**", "b": "Desmopresin"}, {"a": "**Induksi ovulasi**", "b": "Klomifen (SERM)"}, {"a": "**Sindrom Cushing karena tumor adrenal**", "b": "Ketokonazol (hambat sintesis steroid)"}, {"a": "**Kanker prostat**", "b": "Leuprolid + flutamid"}])
# ================= 18 ANTIKANKER =================
B = "obat-antikanker"
V("kan-siklus", B, "sikluss-sel-dan-sitotoksik-klasik", "zona", "Siklus sel dan obat spesifik fasenya",
  "Ketuk fase. Obat spesifik fase (vinkristin) hanya bekerja pada satu fase; obat nonspesifik (siklofosfamid, doksorubisin) bekerja di semua fase.", cek=["Vincristine", "Methotrexate"], luar="Peta fase siklus sel dari farmakologi baku.", zona=[
   {"t": "G1", "sub": "Persiapan", "nada": "info", "butir": ["Sel membuat protein untuk replikasi; kortikosteroid dapat bekerja pada fase ini."]},
   {"t": "S", "sub": "Sintesis DNA", "nada": "warn", "butir": ["Antimetabolit: metotreksat (menghambat DHFR), merkaptopurin, sitarabin.", "Aktif hanya pada fase S."]},
   {"t": "G2", "sub": "Persiapan mitosis", "nada": "info", "butir": ["Bleomisin bekerja pada fase G2."]},
   {"t": "M", "sub": "Mitosis", "nada": "bad", "butir": ["Vinkristin, vinblastin, vinorelbin: menghambat polimerisasi tubulin → gelendong mitosis gagal → sel mati."]}])
V("kan-pasangan", B, "sikluss-sel-dan-sitotoksik-klasik", "pasangan", "Obat antikanker ↔ cara kerja dan efek samping khas",
  "Pola soal: sebut efek samping khas lalu cari obatnya.", cek=["Cisplatin", "Methotrexate"], luar="Efek samping doksorubisin dari farmakologi baku.",
  pasangan=[{"a": "**Cisplatin**", "b": "Nefrotoksik (hidrasi agresif; karboplatin lebih ringan)"}, {"a": "**Bleomisin**", "b": "Fibrosis paru"}, {"a": "**Metotreksat**", "b": "Menghambat DHFR; depresi sumsum tulang dan mukositis"}, {"a": "**Vinkristin**", "b": "Menghambat polimerisasi tubulin; spesifik fase"}, {"a": "**Tamoksifen**", "b": "SERM: antagonis estrogen di payudara"}, {"a": "**Trastuzumab**", "b": "Antibodi anti-HER2"}, {"a": "**Doksorubisin**", "b": "Interkalasi DNA; kardiotoksik"}])
V("kan-mtx", B, "sikluss-sel-dan-sitotoksik-klasik", "alur", "Metotreksat: dari DHFR ke kematian sel kanker",
  "Satu enzim diblokir → rantai pembentukan DNA terhenti. Dosis rendah dipakai untuk artritis reumatoid dan psoriasis.", cek=["Methotrexate", "dihydrofolate"], luar="", langkah=[
   n("Metotreksat menghambat dihidrofolat reduktase (DHFR)", "Mirip substrat folat.", "warn"), n("Tetrahidrofolat habis", "Kofaktor sintesis purin dan timidilat.", "warn"), n("Sintesis DNA/RNA terhenti (fase S)", "Sel yang membelah cepat paling terpengaruh.", "bad"), n("Efek samping pada jaringan membelah cepat", "Depresi sumsum tulang, mukositis, rambut rontok.", "bad")])
# ================= 19 INTERAKSI UAB =================
B = "interaksi-obat-uab"
V("iu-teofilin", B, "interaksi-metabolisme-cyp-dan-teofilin", "alur", "Intoksikasi teofilin: sebab dan terapinya",
  "Teofilin memiliki indeks terapi sempit; obat yang menghambat CYP1A2 (siprofloksasin) atau CYP lain (eritromisin, ketokonazol) menaikkan kadarnya.", cek=["Theophylline", "Erythromycin"], luar="", langkah=[
   n("Teofilin + eritromisin/siprofloksasin/ketokonazol", "Metabolisme di hepar terhambat.", "info"), n("Kadar plasma naik", "Indeks terapi sempit.", "warn"), n("Kejang, takikardia sinus, hipotensi", "Intoksikasi akut.", "bad"), n("Terapi: arang aktif dosis ganda, propranolol, fenobarbital, hemodialisis", "Bukan karena metabolit toksik; hemodialisis efektif.", "good")])
V("iu-warfarin", B, "interaksi-warfarin-aspirin-dan-digoksin", "banding", "Warfarin: siapa menaikkan, siapa menurunkan efeknya",
  "Pembeda: penghambat CYP2C9/ikatan protein menaikkan efek (perdarahan); induser CYP dan penghambat absorpsi menurunkan efek (trombosis).", cek=["Warfarin", "Phenobarbital"], luar="", baris=["Contoh", "Akibat"],
  panel=[{"judul": "Efek warfarin ↑", "nada": "bad", "nilai": ["Amiodaron, fenilbutazon, aspirin, eritromisin, simetidin", "Perdarahan, hematuria"]},
         {"judul": "Efek warfarin ↓", "nada": "info", "nilai": ["Fenobarbital, rifampisin, karbamazepin (induser); kolestiramin (↓ absorpsi)", "Antikoagulasi tidak adekuat"]}])
V("iu-digoksin", B, "interaksi-warfarin-aspirin-dan-digoksin", "alur", "Digoksin dan antibiotik oral: peran flora usus",
  "Sebagian digoksin diinaktivasi oleh bakteri usus. Antibiotik oral mengurangi bakteri itu sehingga kadar digoksin naik.", cek=["digoksin", "mikrobiota"], luar="", langkah=[
   n("Pasien rutin minum digoksin", "Sebagian kecil diinaktivasi flora usus.", "info"), n("Antibiotik oral (infeksi gigi) dimulai", "Flora usus berkurang.", "warn"), n("Inaktivasi digoksin menurun", "Bioavailabilitas naik.", "warn"), n("Kadar digoksin naik → toksisitas", "Mual, aritmia, gangguan penglihatan. Kuinidin dan itrakonazol juga menaikkan kadar; rifampisin menurunkan.", "bad")])
V("iu-pasangan", B, "konsep-interaksi-dan-absorpsi", "pasangan", "Interaksi absorpsi dan farmakodinamik: pasangan klasik",
  "Cocokkan kombinasi dengan akibatnya.", cek=["Levofloxacin", "Kalsium"], luar="",
  pasangan=[{"a": "Levofloksasin + **kalsium**", "b": "Kalsium mengganggu absorpsi levofloksasin"}, {"a": "Tetrasiklin + **antasida / susu**", "b": "Kelasi: absorpsi turun"}, {"a": "Aspirin + **propranolol / tiazid**", "b": "Efek antihipertensi berkurang"}, {"a": "Aspirin + **kortikosteroid**", "b": "Risiko perdarahan lambung naik"}, {"a": "Fenitoin + **NaCl 0,9%**", "b": "Interaksi farmasetik (mengendap)"}])
# ================= 20 FARMAKOEKONOMIK =================
B = "farmakoekonomik"
V("eko-icer", B, "evaluasi-farmakoekonomi", "kalkulator", "Menemukan opsi 'extended dominated' dengan ICER",
  "ICER = Δ biaya ÷ Δ efek (QALY). Opsi C di soal 'extended dominated' bila ICER C vs B lebih besar daripada ICER D vs B: ada opsi lain yang menambah efek dengan biaya per QALY lebih rendah.", cek=["QALY", "extended"], luar="Konsep dominasi dari ekonomi kesehatan baku.",
  input=[{"k": "cA", "l": "Biaya A", "v": 30000, "u": "Rp"}, {"k": "qA", "l": "QALY A", "v": 25, "u": ""}, {"k": "cB", "l": "Biaya B", "v": 56000, "u": "Rp"}, {"k": "qB", "l": "QALY B", "v": 40, "u": ""}, {"k": "cC", "l": "Biaya C", "v": 78000, "u": "Rp"}, {"k": "qC", "l": "QALY C", "v": 42, "u": ""}, {"k": "cD", "l": "Biaya D", "v": 115000, "u": "Rp"}, {"k": "qD", "l": "QALY D", "v": 62, "u": ""}],
  langkah=[{"k": "iAB", "l": "ICER B vs A", "f": "(cB-cA)/(qB-qA)", "tampil": "Δ biaya ÷ Δ QALY", "u": "Rp/QALY"}, {"k": "iBC", "l": "ICER C vs B", "f": "(cC-cB)/(qC-qB)", "tampil": "Δ biaya ÷ Δ QALY", "u": "Rp/QALY"}, {"k": "iBD", "l": "ICER D vs B (melompati C)", "f": "(cD-cB)/(qD-qB)", "tampil": "Δ biaya ÷ Δ QALY", "u": "Rp/QALY"}],
  hasil={"l": "Apakah C extended dominated?", "f": "iBC>iBD ? 'YA: C extended dominated (ICER C vs B lebih besar daripada D vs B)' : 'Tidak'", "u": "", "catatan": "Analisis yang memakai QALY/DALY = cost-utility analysis (CUA)."})
V("eko-jenis", B, "evaluasi-farmakoekonomi", "banding", "Empat jenis analisis farmakoekonomi",
  "Pembeda: bagaimana efek diukur. QALY/DALY → utilitas.", cek=["cost utility"], luar="Pengelompokan standar farmakoekonomi.", baris=["Satuan hasil", "Kapan dipakai"],
  panel=[{"judul": "Cost minimization (CMA)", "nada": "info", "nilai": ["Hanya biaya (efek dianggap sama)", "Dua obat efektivitas setara"]}, {"judul": "Cost effectiveness (CEA)", "nada": "good", "nilai": ["Unit klinis (mmHg, kasus sembuh)", "Obat berbeda efek dengan satuan sama"]}, {"judul": "Cost utility (CUA)", "nada": "warn", "nilai": ["QALY atau DALY", "Kualitas hidup penting"]}, {"judul": "Cost benefit (CBA)", "nada": "bad", "nilai": ["Rupiah (manfaat dimoneter)", "Membandingkan program berbeda bidang"]}])
# ================= 21 FARMAKOIMUNOLOGI =================
B = "farmakoimunologi"
V("imun-ildua", B, "imunosupresan-dan-ivig", "alur", "Aktivasi sel T dan tempat kerja imunosupresan",
  "Siklosporin/takrolimus memblok kalsineurin; sirolimus memblok mTOR; basiliksimab memblok reseptor IL-2; mikofenolat/azatioprin memblok sintesis purin.", cek=["Tacrolimus", "IL-2"], luar="Skema aktivasi sel T dari imunofarmakologi baku (Katzung bab 55).", langkah=[
   n("Antigen dikenali sel T", "Sinyal kalsium → kalsineurin aktif.", "info"), n("Kalsineurin → NFAT → transkripsi gen IL-2", "Takrolimus dan siklosporin menghambat langkah ini (nefrotoksik, neurotoksik).", "warn"), n("IL-2 disekresi dan berikatan reseptornya", "Basiliksimab memblok reseptor IL-2.", "warn"), cab(n("Sinyal mTOR", "Sirolimus menghambat (mielosupresi).", "warn"), n("Sintesis purin", "Mikofenolat, azatioprin (azatioprin + allopurinol → toksik).", "warn")), n("Proliferasi sel T berhenti", "Dipakai pada transplantasi dan penyakit autoimun.", "good")])
V("imun-banding", B, "imunosupresan-dan-ivig", "banding", "Imunosupresan utama dan masalah khasnya",
  "Tacrolimus topikal untuk dermatitis atopik; IVIG untuk Stevens-Johnson (kunci soal).", cek=["Tacrolimus", "IVIG"], luar="", baris=["Mekanisme", "Masalah khas"],
  panel=[{"judul": "Siklosporin / takrolimus", "nada": "bad", "nilai": ["Penghambat kalsineurin → IL-2 turun", "Nefrotoksik (jangan bersama aminoglikosida/amfoterisin B); takrolimus: neurotoksik"]}, {"judul": "Sirolimus / mikofenolat / azatioprin", "nada": "warn", "nilai": ["mTOR / sintesis purin", "Mielosupresi; azatioprin + allopurinol berbahaya"]}, {"judul": "IVIG", "nada": "good", "nilai": ["Imunomodulator", "Stevens-Johnson, penyakit autoimun"]}])
# ================= 22 GTAU =================
B = "lain-lain-gtau"
V("gtau-metanol", B, "toksikologi-alkohol-dan-uji-klinis", "alur", "Keracunan metanol: kenapa etanol dan fomepizol menjadi antidot",
  "Alkohol dehidrogenase mengubah metanol menjadi racun. Antidot memblok enzim itu atau bersaing dengan substrat.", cek=["metanol", "fomepizole"], luar="", langkah=[
   n("Minum miras mengandung metanol", "Metanol sendiri tidak terlalu toksik.", "info"), n("Alkohol dehidrogenase mengubahnya menjadi formaldehid → asam format", "Metabolit inilah racunnya.", "warn"), n("Asidosis metabolik + kerusakan saraf optik", "Gangguan penglihatan, hiperemi diskus optikus, sesak.", "bad"), n("Terapi: fomepizol (blok ADH), etanol (bersaing sebagai substrat), hemodialisis", "Lorazepam hanya untuk kejang, bukan terapi spesifik.", "good")])
V("gtau-uji", B, "toksikologi-alkohol-dan-uji-klinis", "tahap", "Empat fase uji klinis",
  "Fase 2 = pertama kali obat diberikan kepada PASIEN (bukan sukarelawan sehat).", cek=["fase 2"], luar="Urutan fase uji klinis baku.", tahap=[
   {"label": "Fase 1", "judul": "Fase 1: sukarelawan sehat", "nada": "info", "butir": ["Pertama kali obat diberikan kepada manusia; keamanan dan farmakokinetik."]},
   {"label": "Fase 2", "judul": "Fase 2: pasien", "nada": "good", "butir": ["Pertama kali diberikan kepada pasien; efektivitas awal dan dosis."]},
   {"label": "Fase 3", "judul": "Fase 3: uji besar", "nada": "warn", "butir": ["Uji acak terkontrol pada banyak pasien; dibandingkan dengan terapi standar."]},
   {"label": "Fase 4", "judul": "Fase 4: pascapemasaran", "nada": "bad", "butir": ["Surveilans: efek samping jarang terdeteksi."]}])
V("gtau-vitd", B, "prostaglandin-vitamin-mineral", "alur", "Dari 7-dehidrokolesterol di kulit sampai kalsitriol",
  "Provitamin D pada manusia = 7-dehidrokolesterol (ergosterol adalah provitamin D2 dari jamur/tumbuhan).", cek=["7-dehydrocholesterol"], luar="Jalur aktivasi vitamin D dari biokimia baku.", langkah=[
   n("7-dehidrokolesterol di kulit", "Provitamin D3.", "info"), n("Sinar UVB → kolekalsiferol (D3)", "Pra-vitamin menjadi vitamin D.", "info"), n("Hati: 25-hidroksilasi → kalsidiol", "Bentuk simpanan.", "warn"), n("Ginjal: 1α-hidroksilasi → kalsitriol", "Bentuk aktif; gangguan ginjal mengganggu langkah ini.", "good")])
V("gtau-pasangan", B, "prostaglandin-vitamin-mineral", "pasangan", "Soal beragam GTAU: pasangan cepat",
  "Mengulang jawaban soal yang beragam.", cek=["Dinoproston"], luar="",
  pasangan=[{"a": "Terminasi kehamilan trimester 2 (rubella)", "b": "Dinoproston (PGE2)"}, {"a": "Vitamin pembentuk kolagen", "b": "Vitamin C"}, {"a": "Magnesium sulfat", "b": "Pre-eklamsia; TIDAK efektif untuk absence seizure"}, {"a": "Benzena", "b": "Menekan sumsum tulang; leukemogenik"}, {"a": "Karbon monoksida (macet)", "b": "Sakit kepala berdenyut dan nadi naik"}, {"a": "Trace mineral", "b": "Cu, Mn, Zn (fosfor BUKAN trace mineral)"}])
