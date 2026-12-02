from vh import *
# ================= 05 RESPIRASI =================
B = "respirasi"
V("res-beta2", B, "bronkodilator-beta2-agonis", "alur", "Bagaimana salbutamol melapangkan saluran napas?",
  "Dari reseptor sampai otot polos: semua jalan bermuara pada naiknya cAMP. Efek samping muncul dari 'bocornya' stimulasi ke jantung dan otot rangka.",
  cek=["cAMP", "salbutamol"], luar="Jalur Gs-cAMP dari farmakologi baku.", langkah=[n("Salbutamol/albuterol mengikat reseptor β2 di otot polos bronkus", "Agonis selektif β2 kerja singkat (SABA).", "info"), n("Protein Gs mengaktifkan adenilil siklase", "ATP diubah menjadi cAMP.", "info"),
     n("cAMP naik → otot polos bronkus relaksasi", "Bronkodilatasi: sesak berkurang dalam menit.", "good"), cab(n("Tremor otot", "Efek β2 di otot rangka", "warn"), n("Palpitasi/takikardia", "Selektivitas hilang pada dosis oral/tinggi + refleks vaskular", "warn"), n("Hipokalemia", "Kalium masuk sel", "warn"))])
V("res-tahap-asma", B, "antiinflamasi-asma-dan-gina", "tahap", "Naik tangga terapi asma: dari pelega ke pengontrol",
  "Prinsip: jika pelega (SABA) dipakai sering, tambahkan pengontrol antiinflamasi. Pelega hanya melapangkan, tidak meredakan peradangan.",
  cek=["kortikosteroid inhalasi", "SABA"], luar="Ringkasan tangga terapi dari pedoman GINA (disederhanakan).", tahap=[
    {"label": "Pelega", "judul": "Gejala jarang: SABA bila perlu", "nada": "good", "butir": ["Salbutamol/albuterol inhalasi saat gejala.", "Bila dipakai ≥ 3×/minggu → naik tangga."]},
    {"label": "Pengontrol", "judul": "Tambah kortikosteroid inhalasi dosis rendah", "nada": "info", "butir": ["Flutikason/budesonid/beklometason: mengurangi frekuensi serangan (soal: 'mengurangi frekuensi asthma attack')."]},
    {"label": "ICS + LABA", "judul": "Kortikosteroid inhalasi + β2 kerja panjang", "nada": "warn", "butir": ["Salmeterol/flutikason; formoterol/budesonid. LABA tidak boleh tanpa ICS."]},
    {"label": "Tambahan", "judul": "Antagonis muskarinik, antileukotrien, biologik", "nada": "bad", "butir": ["Tiotropium (LAMA), montelukast/zileuton, omalizumab (anti-IgE), steroid oral bila berat."]}])
V("res-serangan", B, "metilxantin-dan-antikolinergik", "pohon", "Serangan asma akut: apa yang diberikan?",
  "Latihan penalaran dari gambaran klinis ke obat.", cek=["ipratropium", "metilprednisolon"], luar="Alur penanganan disederhanakan dari pedoman umum.", mulai="q",
  simpul={"q": {"tanya": "Derajat serangan?", "opsi": [{"t": "Ringan–sedang, respons baik terhadap SABA", "ke": "r"}, {"t": "Berat (nadi 130, RR 32, gelisah)", "ke": "b"}, {"t": "Sudah toleran/tidak respons β2-agonis", "ke": "t"}]},
    "r": {"hasil": "Salbutamol (inhalasi) ± kortikosteroid oral", "nada": "good", "alasan": "SABA nebulizer/inhaler; pada anak kecil nebulizer lebih praktis."},
    "b": {"hasil": "Oksigen + SABA berulang + ipratropium + metilprednisolon sistemik", "nada": "bad", "alasan": "Kortikosteroid bukan bronkodilator langsung, tetapi menekan inflamasi (menghambat fosfolipase A2) dan menyelamatkan nyawa pada status asmatikus."},
    "t": {"hasil": "Ipratropium bromida (antagonis muskarinik)", "nada": "info", "alasan": "Bronkodilator lewat jalur berbeda (kolinergik), tidak bergantung reseptor β2."}})
V("res-batuk", B, "obat-batuk", "pohon", "Batuk: obat penekan atau pengencer?",
  "Kunci soal: jenis batuk menentukan golongan obat.", cek=["ambroxol", "antitusif"], luar="", mulai="q",
  simpul={"q": {"tanya": "Jenis batuk?", "opsi": [{"t": "Batuk kering, mengganggu", "ke": "k"}, {"t": "Batuk berdahak kental", "ke": "d"}, {"t": "Keracunan parasetamol (butuh antidot)", "ke": "p"}]},
    "k": {"hasil": "Antitusif: dekstrometorfan atau kodein", "nada": "info", "alasan": "Menekan pusat batuk di medula. Kodein (opioid) menyebabkan konstipasi dan tidak untuk batuk berdahak."},
    "d": {"hasil": "Ekspektoran/mukolitik: guaifenesin, ambroksol, bromheksin", "nada": "good", "alasan": "Mengencerkan dahak. Antitusif TIDAK diberikan pada batuk berdahak."},
    "p": {"hasil": "Asetilsistein", "nada": "warn", "alasan": "Mukolitik sekaligus antidot parasetamol; dapat memicu bronkospasme pada asma."}})
V("res-banding", B, "metilxantin-dan-antikolinergik", "banding", "Empat kelompok bronkodilator dibandingkan",
  "Jangan tertukar: SABA untuk pelega cepat, LABA butuh kortikosteroid, antikolinergik untuk alternatif, metilxantin indeks terapi sempit.",
  cek=["teofilin", "ipratropium"], luar="", baris=["Mekanisme", "Peran", "Efek samping khas"],
  panel=[{"judul": "SABA (salbutamol)", "nada": "good", "nilai": ["Agonis β2 → cAMP ↑", "Pelega serangan", "Tremor, takikardia, hipokalemia"]},
         {"judul": "LABA (salmeterol, formoterol)", "nada": "info", "nilai": ["Agonis β2 kerja panjang", "Pengontrol, bersama ICS", "Sama dengan SABA"]},
         {"judul": "Antikolinergik (ipratropium)", "nada": "warn", "nilai": ["Memblok reseptor muskarinik di bronkus", "Alternatif bila toleran β2", "Mulut kering, retensi urin"]},
         {"judul": "Metilxantin (teofilin, aminofilin)", "nada": "bad", "nilai": ["Menghambat fosfodiesterase (cAMP/cGMP ↑)", "Cadangan; indeks terapi sempit", "Insomnia, aritmia, kejang, diuresis"]}])
V("res-pasangan", B, "antiinflamasi-asma-dan-gina", "pasangan", "Obat asma ↔ cara kerja",
  "Latihan hafalan mekanisme pengontrol asma.", cek=["zileuton", "kromolin"], luar="Mekanisme dari farmakologi baku.",
  pasangan=[{"a": "**Zileuton**", "b": "Menghambat 5-lipoksigenase (aspirin-induced asthma)"}, {"a": "**Montelukast / zafirlukast**", "b": "Antagonis reseptor leukotrien"}, {"a": "**Kromolin / nedokromil**", "b": "Menstabilkan sel mast; tidak efektif untuk serangan akut"},
            {"a": "**Omalizumab**", "b": "Antibodi anti-IgE"}, {"a": "**Kortikosteroid**", "b": "Menghambat fosfolipase A2 → mediator inflamasi turun"}, {"a": "**Ipratropium**", "b": "Antagonis muskarinik inhalasi"}])
# ================= 06 ANTIBIOTIK =================
B = "antibiotik"
V("ab-target", B, "ringkasan-beta-laktam-dan-dinding-sel", "hierarki", "Peta antibiotik menurut tempat kerjanya",
  "Ketuk untuk membuka. Mengetahui sasaran membantu menebak efek sampingnya (mis. 30S → ototoksik; 50S → kolitis/aplastik).",
  cek=["beta-laktam", "aminoglikosida"], luar="Pengelompokan standar farmakologi antimikroba.",
  akar=n("Antibiotik", "Berdasarkan sasaran kerja", "info") | {"anak": [
     n("Dinding sel", "Bakterisidal (waktu-dependen)", "good") | {"anak": [n("Beta-laktam", "Penisilin, sefalosporin, karbapenem, monobaktam", "info"), n("Glikopeptida", "Vankomisin (MRSA)", "info")]},
     n("Sintesis protein", "", "warn") | {"anak": [n("30S", "Tetrasiklin (bakteriostatik); aminoglikosida (bakterisidal, konsentrasi-dependen)", "info"), n("50S", "Makrolida, klindamisin, kloramfenikol, linezolid", "info")]},
     n("Metabolisme folat", "", "warn") | {"anak": [n("Sulfonamid + trimetoprim", "Blokade berurutan → bakterisidal sinergis", "info")]},
     n("DNA girase", "", "bad") | {"anak": [n("Fluorokuinolon", "Siprofloksasin, levofloksasin (konsentrasi-dependen)", "info")]}]})
V("ab-sefalosporin", B, "ringkasan-beta-laktam-dan-dinding-sel", "tahap", "Sefalosporin: makin tinggi generasi, makin ke Gram-negatif",
  "Geser dari generasi 1 sampai 4. Perhatikan satu-satunya sefalosporin oral yang disebut di soal: sefuroksim.",
  cek=["cefuroxime", "sefalosporin"], luar="", tahap=[
    {"label": "Gen 1", "judul": "Generasi 1 (cefadroxil, cefazolin)", "nada": "info", "butir": ["Paling kuat pada Gram-positif (stafilokokus, streptokokus).", "Cefazolin: profilaksis bedah."]},
    {"label": "Gen 2", "judul": "Generasi 2 (cefuroxime, cefoxitin)", "nada": "good", "butir": ["Perluasan ke Gram-negatif (H. influenzae). Cefuroxime axetil punya sediaan oral → switch IV ke oral pneumonia."]},
    {"label": "Gen 3", "judul": "Generasi 3 (ceftriaxone, cefotaxime, ceftazidime)", "nada": "warn", "butir": ["Gram-negatif luas, menembus sawar darah otak (ceftriaxone, cefotaxime).", "Ceftazidime dan cefoperazone aktif pada Pseudomonas. Ceftriaxone IM dosis tunggal = gonore."]},
    {"label": "Gen 4", "judul": "Generasi 4 (cefepime)", "nada": "bad", "butir": ["Tahan beta-laktamase kromosomal; infeksi nosokomial berat."]}])
V("ab-dindingsel", B, "ringkasan-beta-laktam-dan-dinding-sel", "skema", "Penisilin merusak dinding sel; klavulanat melindungi penisilin",
  "Tab 1: bakteri normal. Tab 2: penisilin memblok PBP sehingga dinding rapuh. Tab 3: bakteri penghasil beta-laktamase merusak penisilin; asam klavulanat mengikat enzim itu.",
  cek=["klavulanat", "beta-laktamase"], luar="Gambar disederhanakan.", panel=[
   {"tab": "Normal", "judul": "Dinding sel dibangun PBP", "nada": "info", "svg": svg(560, 260, rect(8, 8, 544, 244, "surface2", "line", 14), rect(60, 90, 440, 70, "green_s", "green", 30, 4, "Dinding peptidoglikan utuh melindungi sel dari tekanan osmotik"), text(280, 132, "Dinding sel utuh", 18, "green", "middle", 700), kotak_label(210, 30, 140, 40, "PBP (enzim\npembentuk ikatan silang)", "surface", "blue", 12, "fg", "Penicillin-binding protein: menyusun ikatan silang peptidoglikan"), arrow(280, 72, 280, 92, "blue", 3), text(280, 215, "Sel bakteri bertahan hidup", 15, "fg", "middle", 600)), "butir": ["PBP menyusun ikatan silang peptidoglikan."]},
   {"tab": "+ Penisilin", "judul": "PBP terkunci → dinding bocor → sel lisis", "nada": "bad", "svg": svg(560, 260, rect(8, 8, 544, 244, "surface2", "line", 14), path("M60 125 Q150 70 280 90 Q410 70 500 125", "none", "red", 5, "Dinding berlubang"), path("M60 125 Q150 175 280 160 Q410 175 500 125", "none", "red", 5), kotak_label(210, 30, 140, 40, "PBP\n(diblok penisilin)", "surface", "red", 12, "fg", "Penisilin berikatan kovalen dengan PBP"), tolak(280, 82, 12), text(280, 215, "Air masuk → lisis (bakterisidal)", 15, "red", "middle", 700)), "butir": ["Beta-laktam mengikat PBP → ikatan silang gagal → bakteri pecah (efek bakterisidal)."]},
   {"tab": "Beta-laktamase", "judul": "Enzim memotong cincin beta-laktam; klavulanat menjebaknya", "nada": "warn", "svg": svg(560, 260, rect(8, 8, 544, 244, "surface2", "line", 14), kotak_label(40, 40, 130, 44, "Amoksisilin", "blue_s", "blue", 14), kotak_label(250, 40, 140, 44, "Beta-laktamase\n(bakteri)", "surface", "red", 13, "fg", "Enzim bakteri yang memecah cincin beta-laktam"), arrow(170, 62, 250, 62, "blue", 4), tolak(210, 62, 10), kotak_label(250, 150, 140, 44, "Asam klavulanat", "green_s", "green", 14, "fg", "Inhibitor beta-laktamase: berikatan dengan enzim, potensi antibakteri sendiri kecil"), arrow(320, 150, 320, 88, "green", 4), text(280, 235, "Klavulanat menetralkan enzim → amoksisilin selamat", 14, "green", "middle", 700)), "butir": ["Kombinasi amoksisilin + klavulanat (ko-amoksiklav) mengatasi bakteri penghasil beta-laktamase."]}])
V("ab-ribosom", B, "ringkasan-penghambat-protein-30s-50s", "skema", "Ribosom bakteri: 30S dan 50S sebagai sasaran",
  "Ketuk tab untuk melihat kelompok obat pada tiap subunit. Ingat kesalahan umum soal: tetrasiklin bekerja pada 30S, bukan 50S.",
  cek=["30S", "50S", "tetrasiklin"], luar="Skema disederhanakan.", panel=[
   {"tab": "30S", "judul": "Subunit 30S", "nada": "info", "svg": svg(520, 280, rect(8, 8, 504, 264, "surface2", "line", 14), ell(260, 200, 120, 55, "blue_s", "blue", 3, "Subunit 50S"), ell(260, 130, 100, 42, "amber_s", "amber", 4, "Subunit 30S: pembacaan mRNA"), text(260, 205, "50S", 20, "blue", "middle", 700), text(260, 136, "30S", 20, "amber", "middle", 700), kotak_label(20, 20, 200, 52, "Tetrasiklin\nAminoglikosida (gentamisin)", "surface", "amber", 13, "fg", "Tetrasiklin: memblok tRNA masuk; aminoglikosida: salah baca kode, bakterisidal"), arrow(120, 72, 215, 112, "amber", 3)), "butir": ["Tetrasiklin (bakteriostatik, kelasi kalsium, gigi berubah warna).", "Aminoglikosida (bakterisidal; oto- dan nefrotoksik)."]},
   {"tab": "50S", "judul": "Subunit 50S", "nada": "warn", "svg": svg(520, 280, rect(8, 8, 504, 264, "surface2", "line", 14), ell(260, 200, 120, 55, "blue_s", "blue", 3, "Subunit 50S: pembentukan ikatan peptida"), ell(260, 130, 100, 42, "amber_s", "amber", 3), text(260, 205, "50S", 20, "blue", "middle", 700), text(260, 136, "30S", 20, "amber", "middle", 700), kotak_label(290, 20, 220, 52, "Makrolida · Klindamisin\nKloramfenikol · Linezolid", "surface", "blue", 13, "fg"), arrow(400, 72, 330, 170, "blue", 3)), "butir": ["Makrolida (eritromisin, azitromisin): inhibitor CYP, QT memanjang.", "Klindamisin: kolitis pseudomembran. Kloramfenikol: anemia aplastik, grey baby syndrome."]}])
V("ab-folat", B, "ringkasan-antifolat-dan-kuinolon", "alur", "Kotrimoksazol: dua blokade berurutan jalur folat",
  "Targetnya BERBEDA dan berurutan (bukan sama) — itu sebabnya sinergis dan bakterisidal, rasio TMP:SMX = 1:5.",
  cek=["trimetoprim", "sulfonamid"], luar="", langkah=[n("PABA", "Bahan baku bakteri.", "info"), n("Dihidropteroat sintase memasangkan PABA → asam dihidrofolat", "Sulfametoksazol bersaing dengan PABA (memblok langkah ini).", "warn"), n("Asam dihidrofolat → tetrahidrofolat oleh DHFR", "Trimetoprim memblok DHFR bakteri.", "warn"), n("Tetrahidrofolat → purin & DNA", "Terputus di dua titik berurutan → bakteri mati.", "bad")])
V("ab-alergi", B, "ringkasan-beta-laktam-dan-dinding-sel", "pohon", "Pasien alergi amoksisilin: antibiotik apa yang dipilih?",
  "Beberapa skenario yang berulang di soal tabulasi.", cek=["azithromycin", "spectinomycin"], luar="Pilihan disesuaikan dengan kunci soal; lihat catatan QC pada soal #38/#47.", mulai="q",
  simpul={"q": {"tanya": "Infeksi pasien?", "opsi": [{"t": "Pneumonia komunitas (batang/kokus Gram positif)", "ke": "p"}, {"t": "Gonore pada ibu hamil", "ke": "g"}, {"t": "Sifilis primer", "ke": "s"}, {"t": "ISK dengan riwayat anafilaksis penisilin", "ke": "i"}]},
    "p": {"hasil": "Azitromisin (makrolida)", "nada": "good", "alasan": "Hindari penisilin dan sefalosporin pada riwayat alergi; makrolida aman."},
    "g": {"hasil": "Spektinomisin (bila tersedia) atau seftriakson", "nada": "info", "alasan": "Tetrasiklin/kuinolon dihindari pada hamil. Kunci soal berbeda tergantung opsi yang tersedia."},
    "s": {"hasil": "Doksisiklin/tetrasiklin (alternatif penisilin G)", "nada": "info", "alasan": "Jangan diminum bersama antasid atau susu (kelasi)."},
    "i": {"hasil": "Siprofloksasin", "nada": "good", "alasan": "Hindari beta-laktam bila ada riwayat anafilaksis."}})
V("ab-efek", B, "ringkasan-penghambat-protein-30s-50s", "pasangan", "Antibiotik ↔ efek samping khas (hafalan ujian)",
  "Satu kunci sering muncul sebagai satu soal. Cocokkan.", cek=["kloramfenikol", "klindamisin"], luar="",
  pasangan=[{"a": "**Aminoglikosida**", "b": "Ototoksik dan nefrotoksik"}, {"a": "**Kloramfenikol**", "b": "Anemia aplastik; grey baby syndrome pada neonatus"}, {"a": "**Tetrasiklin**", "b": "Gigi berubah warna; kelasi kalsium; Fanconi bila kedaluwarsa"},
            {"a": "**Fluorokuinolon**", "b": "Tendinitis/ruptur tendon Achilles; kontraindikasi anak dan hamil"}, {"a": "**Klindamisin**", "b": "Kolitis pseudomembran (C. difficile)"}, {"a": "**Kotrimoksazol**", "b": "Sindrom Stevens-Johnson"}])
# ================= 07 BENTUK SEDIAAN OBAT =================
B = "bentuk-sediaan-obat"
V("bso-peta", B, "bso-padat", "hierarki", "Peta bentuk sediaan obat (BSO)",
  "Tiga kelompok besar menurut wujud. Ketuk untuk membuka contoh.", cek=["pulveres", "unguentum", "mikstura"], luar="",
  akar=n("BSO", "Bentuk sediaan obat", "info") | {"anak": [
    n("Padat", "", "good") | {"anak": [n("Pulvis / pulveres", "Serbuk tak terbagi / terbagi (puyer)", "info"), n("Tablet & kapsul", "Salut enterik jangan digerus", "info"), n("Supositoria", "Basis oleum cacao", "info")]},
    n("Setengah padat", "", "warn") | {"anak": [n("Unguentum (salep)", "Dermatosis kronik", "info"), n("Krim", "Subakut", "info"), n("Pasta", "Eksudatif ringan", "info"), n("Gel", "Bebas lemak", "info")]},
    n("Cair", "", "bad") | {"anak": [n("Solutio, suspensi, emulsi", "", "info"), n("Mikstura agitanda", "Kocok dahulu", "info"), n("Guttae, injeksi", "", "info")]}]})
V("bso-pohon", B, "bso-setengah-padat", "pohon", "Memilih sediaan topikal menurut stadium dermatosis",
  "Aturan emas: basah → dikeringkan; kering → dilembapkan.", cek=["dermatosis", "lotion"], luar="", mulai="q",
  simpul={"q": {"tanya": "Stadium lesi kulit?", "opsi": [{"t": "Akut, basah, bulosa", "ke": "a"}, {"t": "Subakut", "ke": "s"}, {"t": "Kronik, kering, likenifikasi", "ke": "k"}]},
    "a": {"hasil": "Kompres / lotion (mis. lotio calamine, larutan Burowi)", "nada": "info", "alasan": "Pendingin dan pengering; salep akan menutup dan memperburuk."},
    "s": {"hasil": "Krim atau pasta", "nada": "good", "alasan": "Krim mendinginkan; pasta menyerap eksudat dengan serbuk 40–60%."},
    "k": {"hasil": "Salep (unguentum)", "nada": "warn", "alasan": "Basis lemak mengunci kelembapan (efek emolien dan oklusif)."}})
V("bso-banding", B, "bso-setengah-padat", "banding", "Salep, krim, pasta, gel: empat BSO setengah padat",
  "Pembeda: kandungan air dan lemak, serta stadium lesi yang cocok.", cek=["salep", "krim", "pasta"], luar="", baris=["Basis", "Cocok untuk", "Catatan"],
  panel=[{"judul": "Salep (unguentum)", "nada": "warn", "nilai": ["Lemak anhidrat (vaselin)", "Kronik, kering", "Berminyak, sulit dicuci; Boorzalf 10% (% b/b)"]},
         {"judul": "Krim", "nada": "info", "nilai": ["Emulsi minyak-air (O/W atau W/O)", "Subakut", "O/W mudah dicuci"]},
         {"judul": "Pasta", "nada": "good", "nilai": ["Salep + serbuk 40–60%", "Eksudatif ringan", "Sawar pelindung"]},
         {"judul": "Gel / jelly", "nada": "neutral", "nilai": ["Koloid air + polimer 3D", "Topikal, mata, rektal, vagina", "Transparan, tidak berminyak"]}])
V("bso-persen", B, "bso-cair", "kalkulator", "Mengubah persen menjadi miligram (% b/v)",
  "1% b/v = 1 gram per 100 mL = 10 mg per mL. Isi persen dan volume ampul.", cek=["Lidocaine", "Morphine"], luar="",
  input=[{"k": "p", "l": "Konsentrasi", "v": 2, "u": "%"}, {"k": "v", "l": "Volume sediaan", "v": 2, "u": "mL"}],
  langkah=[{"k": "mgml", "l": "mg per mL = persen × 10", "f": "p*10", "tampil": "% × 10", "u": "mg/mL"}, {"k": "tot", "l": "mg total = mg/mL × volume", "f": "mgml*v", "tampil": "mg/mL × mL", "u": "mg"}],
  hasil={"l": "Zat aktif per sediaan", "f": "tot", "u": "mg"}, contoh=[{"nama": "Lidocaine 2% ampul 2 mL", "nilai": {"p": 2, "v": 2}}, {"nama": "Morphine 1% 1 mL", "nilai": {"p": 1, "v": 1}}, {"nama": "Adrenalin 0,1% 1 mL", "nilai": {"p": 0.1, "v": 1}}])
V("bso-injeksi", B, "hitung-dosis-sediaan-injeksi", "kalkulator", "Volume injeksi per kali: dari mg/kg/hari ke mL",
  "Empat langkah: dosis harian → dosis per kali → volume. Cocok untuk soal obat suntik anak dan gentamisin.", cek=["Gentamisin", "mg/kg"], luar="",
  input=[{"k": "d", "l": "Dosis", "v": 3.6, "u": "mg/kg/hari"}, {"k": "bb", "l": "Berat badan", "v": 50, "u": "kg"}, {"k": "f", "l": "Dibagi berapa kali", "v": 3, "u": "kali"}, {"k": "c", "l": "Konsentrasi sediaan", "v": 40, "u": "mg/mL"}],
  langkah=[{"k": "dh", "l": "Dosis harian", "f": "d*bb", "tampil": "dosis × BB", "u": "mg/hari"}, {"k": "dk", "l": "Dosis per kali", "f": "dh/f", "tampil": "dosis harian ÷ frekuensi", "u": "mg"}, {"k": "vk", "l": "Volume per kali", "f": "dk/c", "tampil": "dosis per kali ÷ konsentrasi", "u": "mL"}],
  hasil={"l": "Volume disuntikkan per kali", "f": "vk", "u": "mL"}, contoh=[{"nama": "Gentamisin 3,6 mg/kg, 50 kg", "nilai": {"d": 3.6, "bb": 50, "f": 3, "c": 40}}, {"nama": "Obat A 5 mg/kg, 4,5 kg, 75 mg/mL", "nilai": {"d": 5, "bb": 4.5, "f": 3, "c": 75}}])
# ================= 08 CARA & WAKTU PEMBERIAN =================
B = "cara-waktu-pemberian"
def tubuh(rute):
    e = [rect(8, 8, 664, 250, "surface2", "line", 14), kotak_label(30, 100, 100, 48, "Usus", "amber_s", "amber", 14, "fg", "Obat oral diserap di usus"), kotak_label(190, 100, 110, 48, "Vena porta", "surface", "blue", 14, "fg", "Darah dari usus ke hati lebih dulu"), kotak_label(360, 100, 90, 48, "HATI", "red_s", "red", 15, "fg", "Metabolisme lintas pertama (first-pass)"), kotak_label(520, 100, 130, 48, "Sirkulasi\nsistemik", "green_s", "green", 14, "fg", "Darah yang membawa obat ke seluruh tubuh dan tempat kerja")]
    if rute == "oral":
        e += [arrow(130, 124, 190, 124, "amber", 4), arrow(300, 124, 360, 124, "blue", 4), arrow(450, 124, 520, 124, "green", 3, "6 5"), text(340, 205, "Sebagian obat dimetabolisme di hati sebelum sampai ke sirkulasi", 14, "red", "middle", 700), text(340, 228, "(first-pass effect → bioavailabilitas turun)", 13, "muted", "middle", 600)]
    if rute == "sublingual":
        e += [kotak_label(30, 20, 120, 40, "Bawah lidah", "green_s", "green", 14), arrow(150, 40, 520, 100, "green", 4), text(340, 205, "Pembuluh bawah lidah langsung ke sirkulasi sistemik", 14, "green", "middle", 700), text(340, 228, "(melewati hati: onset cepat, nitrogliserin untuk angina)", 13, "muted", "middle", 600)]
    if rute == "iv":
        e += [kotak_label(30, 20, 120, 40, "Suntik IV", "blue_s", "blue", 14), arrow(150, 40, 520, 100, "blue", 4), text(340, 205, "Langsung masuk darah: bioavailabilitas 100%, onset tercepat", 14, "blue", "middle", 700)]
    return svg(680, 270, *e)
V("rute-firstpass", B, "rute-oral-sublingual-dan-parenteral", "skema", "Mengapa nitrogliserin diletakkan di bawah lidah?",
  "Bandingkan jalur oral dengan sublingual dan intravena. Tujuan: menghindari first-pass effect dan mempercepat mula kerja.",
  cek=["first-pass", "sublingual"], luar="", panel=[
   {"tab": "Oral", "judul": "Oral: melewati hati dulu", "nada": "warn", "svg": tubuh("oral"), "butir": ["Absorpsi di usus → vena porta → hati (first-pass) → sirkulasi sistemik."]},
   {"tab": "Sublingual", "judul": "Sublingual: melewati hati", "nada": "good", "svg": tubuh("sublingual"), "butir": ["Contoh: isosorbid dinitrat dan nitrogliserin untuk serangan angina."]},
   {"tab": "Intravena", "judul": "IV: langsung ke darah", "nada": "info", "svg": tubuh("iv"), "butir": ["Dipakai pada kegawatan; epinefrin untuk anafilaksis diberikan IM."]}])
V("rute-pohon", B, "rute-oral-sublingual-dan-parenteral", "pohon", "Memilih rute pemberian dari kasus",
  "Latihan: kasus klinis → rute paling tepat.", cek=["sublingual", "intramuskular", "rektal"], luar="", mulai="q",
  simpul={"q": {"tanya": "Situasi pasien?", "opsi": [{"t": "Nyeri dada angina saat naik tangga", "ke": "a"}, {"t": "Syok anafilaktik setelah suntikan", "ke": "b"}, {"t": "Anak kejang demam di rumah", "ke": "c"}, {"t": "Anak 2 tahun asma akut", "ke": "d"}]},
    "a": {"hasil": "Sublingual (nitrogliserin / ISDN)", "nada": "good", "alasan": "Menghindari first-pass dan mempercepat mula kerja."},
    "b": {"hasil": "Intramuskular (epinefrin)", "nada": "bad", "alasan": "Penyerapan cepat dan andal pada syok."},
    "c": {"hasil": "Rektal (diazepam)", "nada": "info", "alasan": "Ibu dapat memberikan saat kejang; tidak perlu akses vena."},
    "d": {"hasil": "Inhalasi (nebulizer salbutamol)", "nada": "good", "alasan": "Langsung ke saluran napas; dosis kecil, efek sistemik minimal."}})
V("rute-kurva", B, "rute-oral-sublingual-dan-parenteral", "kurva", "Kecepatan mula kerja menurut rute (skema kualitatif)",
  "Geser untuk membandingkan kadar relatif tiap rute pada waktu yang sama. Bentuk kurva menggambarkan tren, bukan angka pengukuran.",
  cek=["onset"], luar="Skema kualitatif umum.", kualitatif=True, x={"min": 0, "max": 6, "label": "Waktu sesudah pemberian (jam, skematis)", "tanda": [{"x": 0, "t": "0"}, {"x": 2, "t": "2"}, {"x": 4, "t": "4"}, {"x": 6, "t": "6"}]}, y={"min": 0, "max": 100, "label": "Kadar plasma relatif", "kualitatif": True, "tanda": [{"y": 0, "t": "rendah"}, {"y": 50, "t": "sedang"}, {"y": 100, "t": "tinggi"}]},
  seri=[{"nama": "IV", "nada": "bad", "titik": [[0, 100], [1, 55], [2, 30], [4, 12], [6, 5]]}, {"nama": "IM", "nada": "warn", "titik": [[0, 0], [.4, 70], [1, 80], [2, 55], [4, 25], [6, 10]]}, {"nama": "Oral", "nada": "info", "titik": [[0, 0], [1, 25], [2, 45], [3, 40], [4, 30], [6, 15]]}], mulai=1)
V("rute-banding", B, "rute-topikal-transdermal-telinga-mata", "banding", "Tiga rute 'khusus' dan alasan memilihnya",
  "Pilih rute dengan menimbang tempat kerja yang dituju dan efek sistemik yang diinginkan.", cek=["transdermal", "inhalasi"], luar="", baris=["Tujuan", "Keuntungan", "Catatan"],
  panel=[{"judul": "Transdermal (patch)", "nada": "info", "nilai": ["Efek sistemik, kadar stabil", "Menghindari first-pass; dosis kecil", "Contoh: nitrat, fentanil, skopolamin, estradiol, klonidin"]},
         {"judul": "Inhalasi", "nada": "good", "nilai": ["Efek lokal di saluran napas", "Dosis kecil, efek sistemik minimal, onset cepat", "Anak kecil: nebulizer/spacer"]},
         {"judul": "Tetes telinga/mata", "nada": "warn", "nilai": ["Efek lokal", "Konsentrasi tinggi di tempat radang", "Neomisin tetes telinga: kontraindikasi bila membran timpani perforasi"]}])
# ================= 09 DOSIS =================
B = "dosis"
V("dos-sirup", B, "latihan-hitung-dosis", "kalkulator", "Menghitung sirup/suspensi: dari mg/kg sampai jumlah botol",
  "Lima langkah berurutan. Ganti angka untuk berlatih berbagai latihan soal.", cek=["mg/kg", "cth"], luar="",
  input=[{"k": "d", "l": "Dosis harian", "v": 30, "u": "mg/kg/hari"}, {"k": "bb", "l": "Berat badan", "v": 20, "u": "kg"}, {"k": "k", "l": "Konsentrasi sediaan", "v": 200, "u": "mg/5 mL"}, {"k": "f", "l": "Sehari berapa kali", "v": 3, "u": "kali"}, {"k": "h", "l": "Lama terapi", "v": 7, "u": "hari"}, {"k": "bot", "l": "Isi 1 botol", "v": 60, "u": "mL"}],
  langkah=[{"k": "dh", "l": "Dosis harian", "f": "d*bb", "tampil": "dosis × BB", "u": "mg/hari"}, {"k": "dk", "l": "Dosis per kali", "f": "dh/f", "tampil": "dosis harian ÷ frekuensi", "u": "mg"}, {"k": "vk", "l": "Volume per kali", "f": "dk/(k/5)", "tampil": "dosis per kali ÷ (mg per mL)", "u": "mL"}, {"k": "vt", "l": "Volume total", "f": "vk*f*h", "tampil": "volume/kali × frekuensi × hari", "u": "mL"}],
  hasil={"l": "Jumlah botol (dibulatkan ke atas)", "f": "Math.ceil(vt/bot)", "u": "botol", "catatan": "Contoh: eritromisin 200 mg/5 mL untuk anak 20 kg: 600 mg/hari = 3 sendok takar 5 mL × 7 hari = 105 mL → 2 botol."},
  contoh=[{"nama": "Eritromisin 20 kg", "nilai": {"d": 30, "bb": 20, "k": 200, "f": 3, "h": 7, "bot": 60}}])
V("dos-ginjal", B, "dosis-populasi-khusus", "kalkulator", "Menyesuaikan dosis pada gangguan fungsi ginjal",
  "Untuk obat yang hampir seluruhnya dibersihkan ginjal (mis. gentamisin), dosis diturunkan sebanding dengan penurunan klirens.", cek=["ginjal", "klirens"], luar="Penyederhanaan 'proporsional' dari farmakokinetik baku.",
  input=[{"k": "d", "l": "Dosis normal", "v": 100, "u": "mg"}, {"k": "p", "l": "Fungsi ginjal pasien", "v": 33, "u": "% normal (CrCl)"}],
  langkah=[{"k": "r", "l": "Rasio fungsi ginjal", "f": "p/100", "tampil": "% ÷ 100", "u": ""}, {"k": "dn", "l": "Dosis baru = dosis normal × rasio", "f": "d*r", "tampil": "dosis × rasio", "u": "mg"}],
  hasil={"l": "Dosis yang disarankan (interval tetap)", "f": "dn", "u": "mg", "catatan": "Soal: gentamisin 100 mg 3×/hari dengan klirens kreatinin sepertiga normal → 33 mg 3×/hari."},
  contoh=[{"nama": "Gentamisin, ginjal 1/3", "nilai": {"d": 100, "p": 33}}])
V("dos-bb", B, "dosis-populasi-khusus", "pasangan", "Berat badan mana yang dipakai menghitung dosis?",
  "Obat hidrofilik menyebar di cairan ekstraseluler (BB ideal); obat lipofilik menembus jaringan lemak (BB nyata).", cek=["berat badan", "obesitas"], luar="Prinsip hidrofilik/lipofilik dari farmakologi baku.",
  pasangan=[{"a": "**Gentamisin, kanamisin, streptomisin**", "b": "Berat badan IDEAL (hidrofilik)"}, {"a": "**Digoksin**", "b": "Berat badan IDEAL"}, {"a": "**Diazepam / benzodiazepin**", "b": "Berat badan NYATA (lipofilik)"}, {"a": "**Obat pediatrik mg/kg**", "b": "Berat badan anak ditimbang saat itu"}])
# ================= 10 POR =================
B = "penggunaan-obat-rasional"
V("por-langkah", B, "konsep-pdrug-dan-6-langkah-who", "alur", "Enam langkah WHO memilih obat pribadi (P-drug)",
  "Ketuk kartu untuk detail. Urutan ini bisa dipakai pada kasus apa pun.", cek=["P-drug", "monitor"], luar="", langkah=[
   n("1. Tetapkan masalah pasien", "Diagnosis, gejala, karakteristik pasien.", "info"), n("2. Tentukan tujuan terapi", "Pencegahan, simtomatik, kuratif, rehabilitasi.", "info"), n("3. Verifikasi kecocokan P-drug", "Efikasi, keamanan, kesesuaian (kontraindikasi, interaksi, obat penyerta), biaya.", "warn"),
   n("4. Tulis resep", "Sesuai kaidah penulisan resep.", "good"), n("5. Beri informasi, instruksi, peringatan", "Pasien paham cara dan efek samping.", "good"), n("6. Pantau (dan hentikan) terapi", "Evaluasi hasil.", "good")])
V("por-skor", B, "konsep-pdrug-dan-6-langkah-who", "kalkulator", "Skoring berbobot memilih P-drug: Efikasi, Keamanan, Kecocokan, Biaya",
  "Bobot × nilai (1–10) dijumlahkan. Ubah bobot untuk melihat bagaimana prioritas mengubah obat pilihan.", cek=["Efficacy", "Safety", "Suitability"], luar="",
  input=[{"k": "we", "l": "Bobot Efikasi", "v": 50, "u": "%"}, {"k": "ws", "l": "Bobot Keamanan", "v": 20, "u": "%"}, {"k": "wu", "l": "Bobot Kecocokan", "v": 20, "u": "%"}, {"k": "wc", "l": "Bobot Biaya", "v": 10, "u": "%"},
         {"k": "ae", "l": "Obat A: nilai Efikasi", "v": 8, "u": "/10"}, {"k": "as", "l": "Obat A: Keamanan", "v": 6, "u": "/10"}, {"k": "au", "l": "Obat A: Kecocokan", "v": 7, "u": "/10"}, {"k": "ac", "l": "Obat A: Biaya", "v": 5, "u": "/10"},
         {"k": "be", "l": "Obat B: Efikasi", "v": 6, "u": "/10"}, {"k": "bs", "l": "Obat B: Keamanan", "v": 9, "u": "/10"}, {"k": "bu", "l": "Obat B: Kecocokan", "v": 8, "u": "/10"}, {"k": "bc", "l": "Obat B: Biaya", "v": 9, "u": "/10"}],
  langkah=[{"k": "ta", "l": "Total Obat A", "f": "(we*ae+ws*as+wu*au+wc*ac)/100", "tampil": "Σ bobot × nilai ÷ 100", "u": "poin"}, {"k": "tb", "l": "Total Obat B", "f": "(we*be+ws*bs+wu*bu+wc*bc)/100", "tampil": "Σ bobot × nilai ÷ 100", "u": "poin"}],
  hasil={"l": "Selisih (A − B)", "f": "ta-tb", "u": "poin", "catatan": "Positif → A unggul; negatif → B unggul. Lihat bagaimana bobot Biaya yang dinaikkan membalikkan pilihan."})
V("por-isu", B, "kriteria-penggunaan-obat-rasional", "pasangan", "Isu ketidakrasionalan ↔ contoh",
  "Latihan mengenali jenis ketidaktepatan.", cek=["ketokonazol", "kandidiasis"], luar="Contoh dari soal kandidiasis vulvovaginal.",
  pasangan=[{"a": "Tidak tepat **indikasi**", "b": "Antibiotik untuk infeksi virus"}, {"a": "Tidak tepat **lama pengobatan**", "b": "Ketokonazol 14 hari untuk kandidiasis vulvovaginal (cukup beberapa hari)"}, {"a": "Tidak tepat **dosis**", "b": "Dosis di bawah/atas rentang terapi"}, {"a": "Tidak tepat **interval**", "b": "Obat 3×/hari diberi 1×/hari"}, {"a": "Tidak tepat **waktu**", "b": "Obat harus sebelum makan diberikan sesudah makan"}])
# ================= 11 PENULISAN RESEP =================
B = "penulisan-resep"
V("rsp-anatomi", B, "struktur-resep-dan-pedoman", "skema", "Anatomi sebuah resep: empat bagian",
  "Ketuk bagian bergaris putus-putus untuk membaca fungsinya. Urutan: Inscriptio → Praescriptio → Signatura → Subscriptio.", cek=["inscriptio", "signatura", "subscriptio"], luar="Gambar disederhanakan dari struktur resep di slide.", panel=[
   {"tab": "Resep", "judul": "Empat bagian resep", "nada": "info", "svg": svg(520, 360, rect(8, 8, 504, 344, "surface", "line", 12),
      rect(24, 20, 472, 60, "blue_s", "blue", 8, 2, "INSCRIPTIO: nama, alamat, SIP dokter, tempat dan tanggal penulisan, lambang R/"), text(40, 44, "dr. Ani, SIP 00001/2026   Surabaya, 2 Des 2026", 14, "fg", "start", 700), text(40, 66, "R/", 22, "blue", "start", 700),
      rect(24, 92, 472, 90, "green_s", "green", 8, 2, "PRAESCRIPTIO / INVOCATIO: nama obat, kekuatan, jumlah, bentuk sediaan (remedium cardinale, adjuvans, corrigens, constituens)"), text(40, 118, "Paracetamol 500 mg  No. XV", 14, "fg", "start", 700), text(40, 142, "Ibuprofen 200 mg  No. XV", 14, "fg", "start", 700), text(40, 166, "m.f. pulv. dtd No. XV", 14, "fg", "start", 700),
      rect(24, 194, 472, 56, "amber_s", "amber", 8, 2, "SIGNATURA: aturan pakai (cara dan waktu minum)"), text(40, 228, "S 3 d.d. pulv. I p.c.", 15, "fg", "start", 700),
      rect(24, 262, 472, 56, "red_s", "red", 8, 2, "SUBSCRIPTIO: tanda tangan/paraf dokter (tanda tangan untuk narkotika); di bawahnya Pro: nama, umur, alamat pasien"), text(40, 296, "paraf    Pro: Ny. Kema, 30 th, Jl. Moop 3", 14, "fg", "start", 700)), "butir": ["Soal tabulasi: paraf dokter ditulis di Subscriptio; cara dan waktu pemberian di Signatura."]}])
V("rsp-singkatan", B, "singkatan-latin-utama", "pasangan", "Singkatan Latin ↔ artinya",
  "Singkatan yang tertulis di soal tabulasi.", cek=["p.r.n.", "u.c."], luar="",
  pasangan=[{"a": "**a.c.**", "b": "ante cibum (sebelum makan)"}, {"a": "**p.c.**", "b": "post cibum (sesudah makan)"}, {"a": "**a.n.**", "b": "ante noctem (sebelum tidur malam)"}, {"a": "**p.r.n. / s.n.s.**", "b": "bila perlu (pro re nata / si necesse sit)"}, {"a": "**u.c.**", "b": "usus cognitus (pemakaian sudah diketahui)"}, {"a": "**a.u.p.**", "b": "ad usum proprium (untuk dipakai sendiri)"}, {"a": "**N.I.**", "b": "ne iteretur (tidak boleh diulang)"}, {"a": "**q.s. / ad lib.**", "b": "secukupnya"}])
V("rsp-iter", B, "iter-ne-iter-dan-apograph", "kalkulator", "Berapa kali iter agar obat cukup untuk 3 bulan?",
  "Iter n kali = resep dapat diambil (n + 1) kali. Isi jumlah obat per resep dan lama terapi.", cek=["iter", "glibenklamid"], luar="",
  input=[{"k": "no", "l": "Jumlah tablet pada resep (No.)", "v": 30, "u": "tablet"}, {"k": "pd", "l": "Dipakai per hari", "v": 1, "u": "tablet/hari"}, {"k": "tot", "l": "Lama terapi yang dikehendaki", "v": 90, "u": "hari"}],
  langkah=[{"k": "hp", "l": "Obat cukup untuk berapa hari per pengambilan", "f": "no/pd", "tampil": "No. ÷ tablet per hari", "u": "hari"}, {"k": "kali", "l": "Berapa kali pengambilan dibutuhkan", "f": "Math.ceil(tot/hp)", "tampil": "lama terapi ÷ hari per pengambilan (dibulatkan ke atas)", "u": "kali"}],
  hasil={"l": "Iter yang ditulis", "f": "kali-1", "u": "kali", "catatan": "Contoh soal: glibenklamid 30 tablet untuk 1 bulan, kontrol 3 bulan lagi → iter 2×. Obat sekali ambil → N.I."},
  contoh=[{"nama": "Glibenklamid 1 bulan → 3 bulan", "nilai": {"no": 30, "pd": 1, "tot": 90}}])
V("rsp-suspensi", B, "hitung-resep-dan-bso", "kalkulator", "Membaca resep suspensi: berapa mg total dan berapa hari habis?",
  "Dua pertanyaan yang sering ditanyakan dari resep eritromisin/sefadroksil An. Rani.", cek=["suspensi", "cth"], luar="",
  input=[{"k": "d", "l": "Dosis", "v": 30, "u": "mg/kg/hari"}, {"k": "bb", "l": "Berat badan", "v": 20, "u": "kg"}, {"k": "tv", "l": "Volume total sediaan (aqua ad)", "v": 140, "u": "mL"}, {"k": "ck", "l": "Sendok takar per kali", "v": 5, "u": "mL"}, {"k": "f", "l": "Berapa kali sehari (d.d.)", "v": 4, "u": "kali"}],
  langkah=[{"k": "vh", "l": "Volume per hari", "f": "ck*f", "tampil": "mL per kali × d.d.", "u": "mL/hari"}, {"k": "hari", "l": "Habis dalam", "f": "tv/vh", "tampil": "volume total ÷ volume per hari", "u": "hari"}, {"k": "mgh", "l": "Dosis harian", "f": "d*bb", "tampil": "mg/kg × BB", "u": "mg/hari"}],
  hasil={"l": "Jumlah zat aktif yang ditulis di resep", "f": "mgh*hari", "u": "mg", "catatan": "Eritromisin 140 mL → 7 hari → 4200 mg; sefadroksil 60 mL, 2 d.d. → 6 hari → 3600 mg."},
  contoh=[{"nama": "Eritromisin 140 mL, 4 d.d.", "nilai": {"d": 30, "bb": 20, "tv": 140, "ck": 5, "f": 4}}, {"nama": "Sefadroksil 60 mL, 2 d.d.", "nilai": {"d": 30, "bb": 20, "tv": 60, "ck": 5, "f": 2}}])
# ================= 12 PERIHAL OBAT =================
B = "perihal-obat"
V("po-lingkaran", B, "penggolongan-obat", "skema", "Tanda lingkaran pada kemasan obat",
  "Warna lingkaran menunjukkan cara memperoleh obat. Ketuk lingkaran untuk keterangannya.", cek=["lingkaran", "hijau"], luar="", panel=[
   {"tab": "Tiga tanda", "judul": "Bebas, bebas terbatas, keras", "nada": "info", "svg": svg(600, 220, rect(8, 8, 584, 204, "surface2", "line", 14), circ(110, 100, 52, "#35d04a", "fg", 4, "OBAT BEBAS (OTC): lingkaran hijau, dapat dibeli tanpa resep"), text(110, 185, "Obat bebas", 15, "fg", "middle", 700), circ(300, 100, 52, "#1b2a91", "fg", 4, "OBAT BEBAS TERBATAS (daftar W): lingkaran biru tua bergaris tepi hitam; wajib kemasan asli dan tanda peringatan P"), text(300, 185, "Bebas terbatas", 15, "fg", "middle", 700), circ(490, 100, 52, "#e11d2a", "fg", 4, "OBAT KERAS (daftar G): lingkaran merah bergaris tepi hitam dengan huruf K; hanya dengan resep"), text(490, 112, "K", 56, "fg", "middle", 800), text(490, 185, "Obat keras (G)", 15, "fg", "middle", 700)), "tip": "Ketuk satu lingkaran.", "butir": ["Obat bebas: tanpa resep. Bebas terbatas: tanpa resep, dijual dalam bungkus asli dengan tanda P.", "Obat keras: hanya dengan resep dokter dan resepnya tidak boleh diulang."]}])
V("po-pohon", B, "penggolongan-obat", "pohon", "Bisakah obat ini dibeli tanpa resep?",
  "Latihan cepat penggolongan obat.", cek=["narkotika", "obat keras", "OTC"], luar="", mulai="q",
  simpul={"q": {"tanya": "Golongan obatnya?", "opsi": [{"t": "Obat bebas (OTC) / bebas terbatas", "ke": "a"}, {"t": "Obat wajib apotek (OWA)", "ke": "b"}, {"t": "Obat keras (daftar G)", "ke": "c"}, {"t": "Narkotika (daftar O)", "ke": "d"}]},
    "a": {"hasil": "Boleh tanpa resep", "nada": "good", "alasan": "Bebas terbatas hanya dalam bungkus asli dengan tanda P; dijual di toko berlisensi dan apotek."},
    "b": {"hasil": "Tanpa resep, tetapi hanya dari apoteker", "nada": "info", "alasan": "Apoteker mencatat data pasien dan memberi informasi (mis. oksitetrasiklin salep 1 tube)."},
    "c": {"hasil": "Hanya dengan resep dokter; resep TIDAK boleh diulang", "nada": "warn", "alasan": "Semua obat baru masuk daftar G kecuali dinyatakan tidak berbahaya."},
    "d": {"hasil": "Hanya dengan resep; tidak boleh diulang; golongan I bukan untuk terapi", "nada": "bad", "alasan": "Morfin (gol. II) masih dipakai untuk terapi paliatif kanker."}})
V("po-shelf", B, "kedaluwarsa", "kalkulator", "Suhu simpan dan umur obat: setiap naik 10 °C, waktu paruh simpan separuhnya",
  "Aturan di slide: kenaikan suhu penyimpanan 10 °C menurunkan waktu paruh simpan menjadi separuh.", cek=["waktu paruh"], luar="",
  input=[{"k": "t0", "l": "Waktu paruh simpan pada suhu awal", "v": 24, "u": "bulan"}, {"k": "dt", "l": "Kenaikan suhu penyimpanan", "v": 20, "u": "°C"}],
  langkah=[{"k": "n", "l": "Berapa kali kelipatan 10 °C", "f": "dt/10", "tampil": "ΔT ÷ 10", "u": "kali"}, {"k": "t1", "l": "Waktu paruh baru = awal ÷ 2^n", "f": "t0/Math.pow(2,n)", "tampil": "awal ÷ 2ⁿ", "u": "bulan"}],
  hasil={"l": "Waktu paruh simpan pada suhu lebih tinggi", "f": "t1", "u": "bulan", "catatan": "Obat bisa rusak jauh sebelum tanggal kedaluwarsa tercetak bila disimpan panas."})
V("po-golongan", B, "psikotropika-narkotika", "tahap", "Narkotika golongan I → III: manfaat terapi naik, risiko ketergantungan turun",
  "Geser untuk melihat tiga golongan narkotika menurut slide.", cek=["narkotika", "kokain"], luar="", tahap=[
    {"label": "Gol. I", "judul": "Golongan I", "nada": "bad", "butir": ["Hanya ilmu pengetahuan, bukan terapi.", "Potensi ketergantungan tinggi. Contoh: kokain, ganja."]},
    {"label": "Gol. II", "judul": "Golongan II", "nada": "warn", "butir": ["Terapi dan ilmu pengetahuan; potensi tinggi.", "Contoh: morfin, hidrokodon."]},
    {"label": "Gol. III", "judul": "Golongan III", "nada": "good", "butir": ["Banyak untuk terapi; potensi ketergantungan ringan."]}])
