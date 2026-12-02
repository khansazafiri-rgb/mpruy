from vh import *
# ================= 01 FARMAKOLOGI UMUM =================
B = "farmakologi-umum"
V("fu-ionisasi", B, "pengantar-permeasi-dan-absorpsi", "simulasi", "Ion trapping: kenapa obat asam mudah terserap di lambung?",
  "Geser pKa dan pH. Obat hanya menembus membran dalam bentuk tak terion (larut lemak); pH menentukan berapa persen obat yang tak terion.",
  cek=["ion trapping", "pKa"], luar="Nilai pH lambung 2 dan plasma 7,4 adalah angka umum fisiologi.", model="ionisasi")
V("fu-permeasi", B, "pengantar-permeasi-dan-absorpsi", "banding", "Empat cara molekul obat melewati membran",
  "Pembeda utama: butuh energi atau tidak, dan butuh pembawa atau tidak.",
  cek=["transpor aktif", "difusi"], luar="Contoh obat per mekanisme dari farmakologi baku.",
  baris=["Arah gradien", "Butuh energi (ATP)", "Butuh pembawa", "Contoh"],
  panel=[{"judul": "Difusi pasif (lipid)", "nada": "info", "nilai": ["Searah gradien (tinggi → rendah)", "Tidak", "Tidak; bentuk tak terion larut lemak", "Sebagian besar obat (aspirin, diazepam)"]},
         {"judul": "Difusi terfasilitasi", "nada": "good", "nilai": ["Searah gradien", "Tidak", "Ya (protein pembawa)", "Glukosa lewat GLUT"]},
         {"judul": "Transpor aktif", "nada": "warn", "nilai": ["Melawan gradien", "Ya", "Ya (pompa/simporter)", "Na⁺/I⁻ simporter tiroid (soal iodin radioaktif)"]},
         {"judul": "Endositosis", "nada": "bad", "nilai": ["Vesikel membran", "Ya", "Tidak (vesikel)", "Molekul sangat besar (mis. vitamin B12–faktor intrinsik)"]}])
V("fu-vd", B, "distribusi-dan-ikatan-protein", "kalkulator", "Hitung volume distribusi (Vd) langkah demi langkah",
  "Vd = dosis IV ÷ kadar plasma sesaat sesudah pemberian (sebelum ada eliminasi). Pilih contoh soal atau isi sendiri.",
  cek=["volume distribusi", "Vd"], input=[{"k": "D", "l": "Dosis IV", "v": 150, "u": "mg"}, {"k": "C", "l": "Kadar plasma", "v": 3, "u": "mg/L"}],
  langkah=[{"k": "vd", "l": "Vd = dosis ÷ kadar", "f": "D/C", "tampil": "D ÷ C", "u": "L"}, {"k": "bb", "l": "Bandingkan dengan tubuh 70 kg (±42 L air tubuh)", "f": "vd/70*100", "tampil": "Vd ÷ 70 kg × 100%", "u": "% berat badan"}],
  hasil={"l": "Volume distribusi", "f": "vd", "u": "L", "catatan": "Satuan Vd adalah LITER (bukan L/menit; itu satuan klirens). Vd besar → obat menyebar luas ke jaringan; Vd kecil (±3–8 L) → obat bertahan di plasma/terikat albumin."},
  contoh=[{"nama": "Tobramisin 150 mg, 3 mg/L", "nilai": {"D": 150, "C": 3}}, {"nama": "Obat terikat albumin (Vd 8 L)", "nilai": {"D": 80, "C": 10}}])
V("fu-peluruhan", B, "distribusi-dan-ikatan-protein", "simulasi", "Vd menentukan kadar awal: C₀ = dosis ÷ Vd",
  "Naikkan Vd dan lihat kadar awal turun; naikkan t½ dan lihat kurva melandai.",
  cek=["volume distribusi"], luar="", model="peluruhan")
V("fu-farmakogenomik", B, "metabolisme-dan-farmakogenomik", "pasangan", "Gen/enzim ↔ obat dan akibat klinisnya",
  "Latihan hafalan polimorfisme genetik yang sering muncul di soal. Ketuk satu kotak kiri, lalu pasangannya di kanan.",
  cek=["G6PD", "NAT2", "CYP2C9", "pseudokolinesterase"], luar="",
  pasangan=[{"a": "**G6PD** defisiensi + klorokuin/primakuin", "b": "Anemia hemolitik akut (sklera kuning, lemah)"},
            {"a": "**NAT2** slow acetylator + isoniazid", "b": "Hepatotoksisitas dan neuropati perifer"},
            {"a": "**CYP2C9** poor metabolizer + warfarin", "b": "Kadar warfarin naik → perdarahan, urin merah"},
            {"a": "**Pseudokolinesterase** atipikal + suksinilkolin", "b": "Apnea berkepanjangan"},
            {"a": "**CYP2D6** + kodein", "b": "Gagal efek analgesik (kodein tidak diubah jadi morfin)"}])
V("fu-infus", B, "ekskresi-klirens-dan-kinetika-eliminasi", "simulasi", "Infus konstan: berapa lama sampai steady state?",
  "Setiap t½ menutup separuh jarak ke Css. Empat t½ ≈ 94%, itulah alasan 'steady state ≈ 4–5 × t½'. Coba hentikan infus di tengah jalan.",
  cek=["steady state", "93,75"], luar="", model="infus")
V("fu-ordenol", B, "ekskresi-klirens-dan-kinetika-eliminasi", "simulasi", "Orde satu vs orde nol: siapa yang t½-nya berubah?",
  "Biru = orde satu (sebagian besar obat); merah = orde nol/jenuh (etanol, fenitoin, aspirin dosis tinggi). Geser kadar awal.",
  cek=["orde nol", "orde satu"], luar="", model="ordenol")
V("fu-klirens", B, "ekskresi-klirens-dan-kinetika-eliminasi", "kalkulator", "Klirens, persen eliminasi hepar, dan waktu mencapai steady state",
  "Dua jenis soal klirens: (1) persen oleh hepar = Cl hepar ÷ Cl total; (2) waktu infus mencapai 93,75% Css = 4 × t½ dengan t½ = 0,693 × Vd ÷ Cl.",
  cek=["klirens", "t½"], input=[{"k": "ch", "l": "Klirens hepar", "v": 4.86, "u": "L/jam"}, {"k": "cr", "l": "Klirens ginjal", "v": 0.54, "u": "L/jam"}, {"k": "vd", "l": "Vd", "v": 35, "u": "L"}, {"k": "cs", "l": "Klirens sistemik (soal infus)", "v": 2.88, "u": "L/jam"}],
  langkah=[{"k": "ct", "l": "Klirens total = hepar + ginjal", "f": "ch+cr", "tampil": "Cl hepar + Cl ginjal", "u": "L/jam"}, {"k": "e", "l": "Persen eliminasi oleh hepar", "f": "ch/ct*100", "tampil": "Cl hepar ÷ Cl total × 100%", "u": "%"},
          {"k": "th", "l": "Waktu paruh t½ = 0,693 × Vd ÷ Cl", "f": "0.693*vd/cs", "tampil": "0,693 × Vd ÷ Cl", "u": "jam"}, {"k": "ss", "l": "Waktu mencapai 93,75% Css = 4 × t½", "f": "4*th", "tampil": "4 × t½", "u": "jam"}],
  hasil={"l": "Eliminasi oleh hepar", "f": "e", "u": "%", "catatan": "Contoh soal: metronidazol (hepar 4,86; ginjal 0,54 L/jam) → 90%; teofilin (Vd 35 L, Cl 48 mL/menit = 2,88 L/jam) → ±32 jam."},
  contoh=[{"nama": "Metronidazol", "nilai": {"ch": 4.86, "cr": 0.54, "vd": 35, "cs": 2.88}}])
V("fu-dosisrespons", B, "farmakodinamik-kurva-dosis-respons", "simulasi", "Potensi vs efikasi: dua hal yang sering tertukar",
  "Geser EC50 untuk menggeser kurva ke kiri/kanan (potensi). Turunkan Emax untuk membuat agonis parsial. Aktifkan antagonis untuk melihat dua jenisnya.",
  cek=["potensi", "efikasi", "agonis parsial"], luar="", model="dosisrespons")
V("fu-ti", B, "farmakodinamik-kurva-dosis-respons", "simulasi", "Indeks terapi: rapatnya kurva efek dan kurva toksik",
  "TI = TD50 ÷ ED50. Rapatkan kedua kurva dan lihat berapa persen pasien yang terkena efek toksik pada dosis terapi.",
  cek=["indeks terapi"], luar="Daftar obat berindeks terapi sempit dari farmakologi baku.", model="indeksterapi")
V("fu-antagonis", B, "farmakodinamik-kurva-dosis-respons", "banding", "Jenis-jenis antagonisme dan contohnya",
  "Pembeda: antagonis bekerja di reseptor yang sama, reseptor lain, atau langsung pada obat.",
  cek=["antagonis kompetitif", "antagonis fisiologis", "antagonis kimia"], luar="Contoh dari farmakologi baku; soal: protamin-heparin, dimerkaprol-arsen, histamin-epinefrin.",
  baris=["Tempat kerja", "Efek pada kurva agonis", "Contoh"],
  panel=[{"judul": "Kompetitif", "nada": "info", "nilai": ["Reseptor yang sama (reversibel)", "Bergeser ke kanan, Emax tetap", "Naloxone–morfin; flumazenil–diazepam"]},
         {"judul": "Non-kompetitif", "nada": "warn", "nilai": ["Reseptor sama/pascareseptor (ireversibel)", "Emax turun", "Fenoksibenzamin"]},
         {"judul": "Fisiologis", "nada": "good", "nilai": ["Reseptor BERBEDA, efek berlawanan", "Efek diredam tanpa menghalangi reseptor", "Epinefrin vs histamin pada anafilaksis"]},
         {"judul": "Kimia", "nada": "bad", "nilai": ["Berikatan LANGSUNG dengan obat/racun", "Obat tak lagi aktif", "Protamin–heparin; dimerkaprol–arsen"]}])
V("fu-reseptor", B, "transduksi-sinyal-regulasi-reseptor", "banding", "Empat famili reseptor: dari cepat sampai lambat",
  "Makin ke kanan, makin lambat tetapi makin lama efeknya.",
  cek=["GPCR", "tirosin kinase"], luar="Kecepatan respons dan contoh dari farmakologi baku.",
  baris=["Lokasi", "Kecepatan", "Contoh"],
  panel=[{"judul": "Kanal ion berpintu ligan", "nada": "good", "nilai": ["Membran", "Milidetik", "Reseptor nikotinik, GABA-A"]},
         {"judul": "GPCR", "nada": "info", "nilai": ["Membran (Gs, Gi, Gq)", "Detik", "Muskarinik, adrenergik, opioid"]},
         {"judul": "Enzim (tirosin kinase)", "nada": "warn", "nilai": ["Membran", "Menit", "Reseptor insulin"]},
         {"judul": "Intraseluler (inti)", "nada": "bad", "nilai": ["Sitoplasma/inti", "Jam–hari (mengubah transkripsi gen)", "Steroid, hormon tiroid"]}])
V("fu-upregulasi", B, "transduksi-sinyal-regulasi-reseptor", "alur", "Mengapa beta-blocker tidak boleh dihentikan mendadak?",
  "Pemakaian antagonis jangka panjang membuat tubuh menambah reseptor (up-regulation). Saat antagonis hilang, reseptor berlebih dirangsang katekolamin.",
  cek=["up-regulation", "takiaritmia"], luar="", langkah=[n("Atenolol dipakai lama", "Reseptor beta terus diblok.", "info"), n("Sel menambah jumlah reseptor beta (up-regulation)", "Kompensasi terhadap blokade yang berkepanjangan.", "warn"),
     n("Obat dihentikan mendadak", "Blokade hilang, reseptor yang sudah banyak terpapar epinefrin/norepinefrin.", "warn"), n("Takiaritmia hebat (rebound)", "Respons berlebihan: nadi cepat, aritmia, bahkan serangan angina.", "bad"), n("Cegah: turunkan dosis bertahap (tapering)", "Beri waktu reseptor kembali normal.", "good")])
# ================= 02 INTERAKSI OBAT =================
B = "interaksi-obat"
V("io-jenis", B, "konsep-dan-interaksi-absorpsi", "hierarki", "Peta jenis interaksi obat",
  "Ketuk untuk membuka. Pikirkan dulu: interaksi terjadi di mana — di luar tubuh, di jalur PK, atau di efek?",
  cek=["interaksi"], luar="Pengelompokan umum dari farmakologi klinik.",
  akar=n("Interaksi obat", "Satu obat mengubah efek obat lain", "info") | {"anak": [
     n("Farmasetik", "Terjadi di luar tubuh", "warn") | {"anak": [n("Fenitoin + NaCl 0,9%", "Mengendap/inkompatibel di cairan infus", "bad")]},
     n("Farmakokinetik", "Mengubah ADME", "warn") | {"anak": [n("Absorpsi", "Kelasi (tetrasiklin/levofloksasin + kalsium, antasida); resin (kolestiramin)", "info"), n("Metabolisme", "Inhibitor/induser CYP450", "info"), n("Ekskresi", "Kompetisi sekresi tubulus", "info")]},
     n("Farmakodinamik", "Mengubah efek di reseptor/organ", "warn") | {"anak": [n("Sinergis", "Aspirin + kortikosteroid → perdarahan lambung", "bad"), n("Antagonis", "Aspirin menurunkan efek antihipertensi β-blocker/tiazid", "info")]}]})
V("io-cyp", B, "interaksi-metabolisme-cyp450", "banding", "Inhibitor vs induser CYP450: arah kadar substrat berlawanan",
  "Inhibitor bekerja cepat dan menaikkan kadar substrat (toksik). Induser bekerja lambat dan menurunkan kadar substrat (gagal terapi).",
  cek=["inhibitor", "induser"], luar="Kecepatan onset dan contoh obat dari farmakologi baku.",
  baris=["Efek pada enzim", "Kadar obat substrat", "Risiko klinis", "Contoh"],
  panel=[{"judul": "Inhibitor CYP", "nada": "bad", "nilai": ["Menghambat metabolisme (cepat, hari)", "NAIK", "Toksisitas", "Ketokonazol, eritromisin, simetidin, amiodaron"]},
         {"judul": "Induser CYP", "nada": "info", "nilai": ["Menambah sintesis enzim (lambat, minggu)", "TURUN", "Gagal terapi (mis. kontrasepsi gagal)", "Rifampisin, fenobarbital, fenitoin, karbamazepin"]}])
V("io-ketokonazol", B, "interaksi-metabolisme-cyp450", "alur", "Ketokonazol + aminofilin: dari asma kambuh ke takiaritmia",
  "Kunci jawaban soal klasik ini: ketokonazol menghambat metabolisme aminofilin di hepar.",
  cek=["ketoconazole", "aminophylline"], luar="", langkah=[n("Pasien minum ketokonazol 2 × 200 mg", "Ketokonazol menghambat CYP450.", "info"), n("Asma kambuh → aminofilin IV", "Teofilin diuraikan oleh CYP hepar.", "info"),
     n("Metabolisme aminofilin terhambat", "Klirens turun, kadar plasma menumpuk.", "warn"), n("Kadar teofilin toksik", "Indeks terapi sempit.", "bad"), n("Takiaritmia hebat, kejang", "Terapi: arang aktif, propranolol, fenobarbital/benzodiazepin, hemodialisis bila berat.", "bad")])
V("io-pasangan", B, "interaksi-metabolisme-cyp450", "pasangan", "Pasangan interaksi yang sering keluar",
  "Cocokkan kombinasi obat dengan mekanisme/akibatnya.",
  cek=["allopurinol", "metronidazole"], luar="",
  pasangan=[{"a": "Allopurinol + azathioprine", "b": "Xantin oksidase terhambat → toksisitas azatioprin naik"},
            {"a": "Metronidazol + alkohol", "b": "Reaksi mirip disulfiram (mual, muntah, sakit kepala)"},
            {"a": "Eritromisin + teofilin", "b": "CYP terhambat → intoksikasi teofilin"},
            {"a": "Simvastatin + gemfibrozil", "b": "Risiko miopati/rabdomiolisis naik"},
            {"a": "Digoksin + antibiotik oral", "b": "Flora usus berkurang → toksisitas digoksin naik"},
            {"a": "Levofloksasin + suplemen kalsium", "b": "Kelasi → absorpsi levofloksasin turun"}])
V("io-tiramin", B, "interaksi-farmakodinamik-dan-tyramine", "alur", "MAOI + makanan kaya tiramin: krisis hipertensi",
  "Tiramin (keju tua, anggur merah) biasanya dipecah MAO di usus. Bila MAO diblok, tiramin membanjiri saraf simpatis.",
  cek=["tiramin", "MAOI"], luar="", langkah=[n("Pasien memakai MAOI (fenelzin/tranilsipromin)", "MAO usus dan hati terhambat.", "info"), n("Makan keju tua/anggur merah", "Mengandung tiramin.", "info"),
     n("Tiramin tidak terurai, masuk sirkulasi", "Biasanya dipecah MAO di dinding usus.", "warn"), n("Tiramin melepas norepinefrin dari ujung saraf simpatis", "Pelepasan masif.", "warn"), n("Krisis hipertensi (TD 190/135), sakit kepala, nyeri dada", "Kedaruratan; hindari makanan pemicu.", "bad")])
# ================= 03 SSO =================
B = "sistem-saraf-otonom"
def kolin(state):
    e = [rect(10, 10, 740, 330, "surface2", "line", 14),
         text(40, 40, "Ujung saraf kolinergik (prasinaps)", 15, "muted", "start", 700), text(30, 332, "Sel target (otot polos / kelenjar / otot rangka)", 14, "muted", "start", 700),
         ell(185, 95, 140, 48, "blue_s", "blue", 2, "Neuron prasinaps: kolin + asetil-KoA → ACh (kolin asetiltransferase)"), ell(95, 95, 16, 16, "amber_s", "amber"), ell(145, 80, 16, 16, "amber_s", "amber"), ell(205, 100, 16, 16, "amber_s", "amber"), text(100, 130, "vesikel ACh", 12, "fg"),
         rect(30, 255, 700, 60, "green_s", "green", 10, 2, "Membran sel target"),
         kotak_label(110, 240, 130, 38, "Reseptor\nmuskarinik (M)", "surface", "green", 12, "fg", "Reseptor M (GPCR): M3 otot polos & kelenjar; M2 jantung"), kotak_label(540, 240, 140, 38, "Reseptor\nnikotinik (N)", "surface", "green", 12, "fg", "Reseptor N: kanal ion di ganglion dan otot rangka"),
         kotak_label(470, 135, 160, 46, "AChE\n(asetilkolinesterase)", "surface", "red", 12, "fg", "AChE menghidrolisis ACh menjadi kolin + asetat dalam hitungan milidetik")]
    if state != "botulinum":
        e += [arrow(205, 140, 180, 236, "amber", 3), arrow(205, 140, 600, 236, "amber", 3), text(345, 112, "ACh dilepas ke celah sinaps", 13, "amber", "start", 700)]
    else:
        e += [tolak(205, 150), text(345, 112, "Pelepasan ACh diblok toksin botulinum", 13, "red", "start", 700)]
    if state == "ache":
        e += [tolak(550, 158, 14), text(440, 210, "AChE diblok → ACh menumpuk", 13, "red", "start", 700)]
    if state == "atropin":
        e += [tolak(175, 259, 14), text(250, 300, "Atropin menempati M → ACh tidak dapat bekerja", 13, "red", "start", 700)]
    if state == "agonis":
        e += [kotak_label(20, 175, 160, 40, "Pilokarpin / bethanechol\n(agonis langsung)", "green_s", "green", 12, "fg"), arrow(100, 215, 160, 240, "green", 4)]
    return svg(760, 350, *e)
V("sso-sinaps", B, "parasimpatomimetik-langsung-dan-tidak-langsung", "skema", "Sinaps kolinergik: di mana tiap obat bekerja",
  "Ganti tab untuk melihat satu obat/situasi pada gambar yang sama. Ketuk bagian bergaris putus-putus untuk keterangan.",
  cek=["kolinesterase", "muskarinik"], luar="Gambar disederhanakan dari skema sinaps kolinergik standar.",
  panel=[{"tab": "Normal", "judul": "Transmisi normal", "nada": "info", "svg": kolin("normal"), "butir": ["ACh dilepas, mengikat M/N, lalu cepat dipecah AChE."]},
         {"tab": "Penghambat AChE", "judul": "Neostigmin, fisostigmin, organofosfat", "nada": "warn", "svg": kolin("ache"), "butir": ["ACh menumpuk → efek muskarinik (miosis, diare, bradikardia, saliva) DAN nikotinik (fasikulasi, paralisis).", "Neostigmin untuk miastenia gravis; organofosfat = racun insektisida; karbamat reversibel."]},
         {"tab": "Atropin (blok M)", "judul": "Antagonis muskarinik", "nada": "bad", "svg": kolin("atropin"), "butir": ["Mulut kering, midriasis, takikardia, konstipasi, retensi urin. Antidot keracunan organofosfat."]},
         {"tab": "Agonis langsung", "judul": "Pilokarpin, betanekol, karbakol", "nada": "good", "svg": kolin("agonis"), "butir": ["Langsung mengaktifkan reseptor muskarinik: betanekol untuk retensi urin pasca-bedah, pilokarpin untuk glaukoma dan mulut kering pascaradiasi."]},
         {"tab": "Toksin botulinum", "judul": "Menghambat pelepasan ACh", "nada": "bad", "svg": kolin("botulinum"), "butir": ["Memotong SNAP-25 sehingga vesikel tidak berfusi: kelumpuhan otot (dipakai terapeutik pada spastisitas dan distonia)."]}])
def mata(mode):
    r = {"normal": 34, "miosis": 14, "midriasis": 60}[mode]
    e = [rect(10, 10, 440, 300, "surface2", "line", 14), circ(230, 160, 120, "blue_s", "blue", 3, "Iris (warna mata): memuat dua otot yang mengatur lebar pupil"), circ(230, 160, r, "fg", "fg", 2, "Pupil: lubang di tengah iris")]
    if mode == "miosis":
        e += [text(230, 300, "Otot sfingter pupil berkontraksi (M3) → pupil mengecil", 14, "green", "middle", 700), line(230, 160, 230, 62, "green", 3, "5 4"), line(230, 160, 128, 160, "green", 3, "5 4")]
    if mode == "midriasis":
        e += [text(230, 300, "Otot radialis berkontraksi (α1) → pupil melebar", 14, "red", "middle", 700), line(230, 160, 230, 52, "red", 3, "5 4"), line(230, 160, 340, 160, "red", 3, "5 4"), line(230, 160, 160, 232, "red", 3, "5 4")]
    return svg(460, 320, *e)
V("sso-pupil", B, "parasimpatomimetik-langsung-dan-tidak-langsung", "skema", "Pupil: dua otot, dua reseptor",
  "Parasimpatis (M3) menyempitkan pupil lewat otot sfingter; simpatis (α1) melebarkan pupil lewat otot radialis. Obat tinggal 'menyalakan' atau 'memblok' salah satunya.",
  cek=["pilocarpine", "phenylephrine", "midriasis"], luar="", panel=[
    {"tab": "Normal", "judul": "Pupil normal", "nada": "info", "svg": mata("normal"), "butir": ["Keseimbangan tonus parasimpatis dan simpatis."]},
    {"tab": "Pilokarpin / kolinergik", "judul": "Miosis (M3 diaktifkan)", "nada": "good", "svg": mata("miosis"), "butir": ["Pilokarpin: miosis, membuka sudut drainase; dipakai pada glaukoma sudut tertutup.", "Atropin dan homatropin melakukan sebaliknya."]},
    {"tab": "Fenilefrin / atropin", "judul": "Midriasis", "nada": "warn", "svg": mata("midriasis"), "butir": ["Fenilefrin: agonis α1 → otot radialis berkontraksi → midriasis (periksa fundus).", "Atropin/antikolinergik: sfingter lumpuh → midriasis + sikloplegia (penglihatan dekat kabur)."]}])
V("sso-glaukoma", B, "parasimpatomimetik-langsung-dan-tidak-langsung", "skema", "Glaukoma sudut tertutup dan pilokarpin",
  "Pilokarpin menyempitkan pupil, iris tertarik menjauh dari sudut drainase sehingga cairan mata (humor aquos) bisa keluar dan tekanan intraokular turun.",
  cek=["glaukoma", "pilokarpin"], luar="Gambar disederhanakan.", panel=[
    {"tab": "Sudut tertutup", "judul": "Aliran cairan terhambat", "nada": "bad", "svg": svg(520, 300, rect(8, 8, 504, 284, "surface2", "line", 14), path("M60 60 Q40 150 60 240 Q150 280 320 270 L320 40 Q150 30 60 60 Z", "blue_s", "blue", 4, "Bilik depan berisi cairan mata"), text(150, 160, "Cairan", 22, "blue", "middle", 600),
        path("M100 70 Q150 60 250 75 Q220 100 200 130", "none", "amber", 14, "Iris menempel menutup sudut drainase"), path("M100 240 Q150 250 250 240 Q220 210 200 190", "none", "amber", 14), ell(330, 155, 55, 105, "surface", "blue", 4, "Lensa"), circ(88, 70, 22, "none", "red", 4, "Sudut drainase tertutup"), tolak(88, 70, 14), text(260, 285, "Tekanan intraokular NAIK", 15, "red", "middle", 700)), "butir": ["Iris menutup sudut drainase: cairan tidak keluar, tekanan naik, mata sangat nyeri."]},
    {"tab": "Setelah pilokarpin", "judul": "Aliran cairan meningkat", "nada": "good", "svg": svg(520, 300, rect(8, 8, 504, 284, "surface2", "line", 14), path("M60 60 Q40 150 60 240 Q150 280 320 270 L320 40 Q150 30 60 60 Z", "blue_s", "blue", 4), text(150, 160, "Cairan", 22, "blue", "middle", 600),
        path("M130 55 Q200 60 250 90 Q240 110 230 125", "none", "amber", 14, "Iris tertarik menjauh dari sudut"), path("M130 255 Q200 250 250 225 Q240 205 230 190", "none", "amber", 14), ell(330, 155, 55, 105, "surface", "blue", 4), arrow(150, 150, 82, 68, "green", 5), text(260, 285, "Tekanan intraokular TURUN", 15, "green", "middle", 700)), "butir": ["Pilokarpin (agonis M3): sfingter pupil dan otot siliaris berkontraksi → sudut terbuka → aliran meningkat.", "Pada glaukoma sudut tertutup akut, pilokarpin diberikan sambil menunggu operasi."]}])
V("sso-efek-organ", B, "konsep-dasar-sso-dan-reseptor", "banding", "Simpatis vs parasimpatis: efek pada organ",
  "Hafalkan sebagai 'fight or flight' versus 'rest and digest'. Hampir semua organ menerima keduanya dengan efek berlawanan.",
  cek=["simpatis", "parasimpatis"], luar="Ringkasan fisiologi standar.",
  baris=["Jantung", "Pupil", "Bronkus", "Usus", "Kandung kemih", "Kelenjar saliva"],
  panel=[{"judul": "Simpatis (adrenergik)", "nada": "warn", "nilai": ["Nadi dan kontraktilitas ↑ (β1)", "Midriasis (α1)", "Bronkodilatasi (β2)", "Motilitas ↓", "Retensi urin (sfingter ↑)", "Sedikit, kental"]},
         {"judul": "Parasimpatis (kolinergik)", "nada": "good", "nilai": ["Nadi ↓", "Miosis (M3)", "Bronkokonstriksi", "Motilitas ↑ (diare)", "Berkemih (detrusor ↑)", "Banyak, encer"]}])
V("sso-reseptor-adrenergik", B, "simpatomimetik-langsung", "zona", "Peta reseptor adrenergik: ketuk satu reseptor",
  "Setiap reseptor punya jaringan dan efek khas. Epinefrin menyalakan semuanya — itu sebabnya ia obat anafilaksis.",
  cek=["alfa", "beta"], luar="Ringkasan farmakologi baku.", zona=[
    {"t": "α1", "sub": "Gq → IP₃/DAG", "nada": "warn", "butir": ["Vasokonstriksi (TD ↑), midriasis, sfingter kandung kemih/prostat berkontraksi.", "Agonis: fenilefrin. Penghambat: prazosin, doksazosin, tamsulosin (BPH, hipertensi)."]},
    {"t": "α2", "sub": "Gi → cAMP ↓", "nada": "info", "butir": ["Prasinaps: menekan pelepasan NE; di batang otak menurunkan tonus simpatis.", "Agonis: klonidin; tizanidin (relaksan otot)."]},
    {"t": "β1", "sub": "Gs → cAMP ↑", "nada": "bad", "butir": ["Jantung: nadi, kontraktilitas, pelepasan renin ↑.", "Agonis: dobutamin. Penghambat: atenolol, metoprolol, bisoprolol."]},
    {"t": "β2", "sub": "Gs → cAMP ↑", "nada": "good", "butir": ["Bronkodilatasi, vasodilatasi otot rangka, relaksasi uterus, glikogenolisis.", "Agonis: salbutamol/albuterol, salmeterol, formoterol."]},
    {"t": "β3", "sub": "Gs", "nada": "neutral", "butir": ["Sel lemak: lipolisis."]}])
V("sso-organofosfat", B, "parasimpatomimetik-langsung-dan-tidak-langsung", "alur", "Keracunan organofosfat: dari semprot kebun ke gagal napas",
  "Satu penyebab (AChE diblok), tiga kelompok gejala. Pengobatan: atropin (gejala muskarinik) + pralidoksim (mengaktifkan kembali enzim).",
  cek=["organofosfat", "pralidoksim"], luar="", langkah=[n("Terpapar organofosfat (parathion/malathion)", "Kulit, paru, atau tertelan. Parathion diaktifkan jadi paraoxon.", "info"), n("AChE terikat dan dilumpuhkan", "Enzim tidak lagi memecah ACh.", "warn"),
     cab(n("Muskarinik", "Air liur, air mata, bradikardia, bronkospasme, diare, miosis", "warn"), n("Nikotinik", "Fasikulasi lalu paralisis otot (termasuk otot napas)", "bad"), n("SSP", "Agitasi, kejang, koma", "bad")), n("Gagal napas: bronkokonstriksi + kelumpuhan otot napas", "Penyebab kematian utama.", "bad"), n("Terapi: atropin + pralidoksim", "Pralidoksim mengaktifkan AChE bila diberikan dini (sebelum 'aging'); karbamat: atropin saja.", "good")])
V("sso-pasangan", B, "parasimpatomimetik-langsung-dan-tidak-langsung", "pasangan", "Obat ↔ indikasi klasik di soal",
  "Latihan cepat sebelum ujian.", cek=["neostigmin", "bethanechol"], luar="",
  pasangan=[{"a": "**Bethanechol**", "b": "Retensi urin pasca-bedah"}, {"a": "**Neostigmin**", "b": "Miastenia gravis"}, {"a": "**Pilokarpin**", "b": "Glaukoma sudut tertutup; mulut kering pascaradiasi"},
            {"a": "**Fisostigmin**", "b": "Toksisitas antikolinergik sentral (menembus sawar darah otak)"}, {"a": "**Pralidoksim**", "b": "Mengaktifkan kembali AChE pada organofosfat"}, {"a": "**Prazosin / doksazosin**", "b": "Hipertensi + BPH; risiko hipotensi postural"}, {"a": "**Epinefrin**", "b": "Syok anafilaksis (antagonis fisiologis histamin)"}])
# ================= 04 KARDIOVASKULAR =================
B = "kardiovaskular"
V("cvs-nefron", B, "hipertensi-dan-diuretik", "zona", "Peta nefron: di mana tiap diuretik bekerja",
  "Ketuk segmen untuk melihat obat, mekanisme, dan efek elektrolit khasnya. Semakin ke hilir, semakin ringan efek diuresisnya tetapi kalium bisa berubah.",
  cek=["furosemid", "HCT", "spironolactone"], luar="Urutan segmen dan efek elektrolit dari fisiologi ginjal baku.", tegak=False, zona=[
    {"t": "Tubulus proksimal", "sub": "Asetazolamid · manitol", "nada": "info", "butir": ["Asetazolamid: penghambat karbonat anhidrase → bikarbonat dan Na⁺ keluar (asidosis metabolik).", "Manitol: diuretik osmotik; dipakai pada edema serebri."]},
    {"t": "Lengkung Henle asenden tebal", "sub": "Furosemid", "nada": "bad", "butir": ["Memblok kotransporter Na⁺-K⁺-2Cl⁻ → diuresis paling kuat (loop).", "Hipokalemia; ekskresi Ca²⁺ dan Mg²⁺ meningkat; ototoksik pada dosis tinggi."]},
    {"t": "Tubulus distal awal", "sub": "Hidroklorotiazid (HCT)", "nada": "warn", "butir": ["Memblok kotransporter Na⁺-Cl⁻.", "Hipokalemia, hiperurisemia, hiperglikemia, hiperkolesterolemia; MENURUNKAN ekskresi kalsium (cegah batu kalsium)."]},
    {"t": "Duktus koligentes", "sub": "Spironolakton · amilorid · triamteren", "nada": "good", "butir": ["Hemat kalium: hiperkalemia.", "Spironolakton: antagonis aldosteron → ginekomastia; amilorid/triamteren memblok kanal Na⁺ (ENaC)."]}])
V("cvs-raas", B, "hipertensi-dan-diuretik", "alur", "Sistem renin-angiotensin-aldosteron: tempat kerja obat",
  "Telusuri dari hilir: tiap obat memotong satu mata rantai. ACE inhibitor juga menaikkan bradikinin sehingga menyebabkan batuk kering.",
  cek=["ACE inhibitor", "angiotensin"], luar="Skema RAAS standar; bradikinin dan batuk ACEi dari farmakologi baku.",
  langkah=[n("Tekanan darah/volume turun → ginjal melepas renin", "Penghambat beta-1 mengurangi pelepasan renin.", "info"), n("Angiotensinogen → angiotensin I", "Dikatalisis renin.", "info"), n("Angiotensin I → angiotensin II oleh ACE", "ACE inhibitor (captopril, lisinopril) memblok langkah ini.", "warn"),
     cab(n("AT1 → vasokonstriksi", "ARB (losartan, candesartan) memblok reseptor AT1.", "warn"), n("Aldosteron → retensi Na⁺ & air", "Spironolakton memblok reseptor aldosteron.", "warn")), n("Tekanan darah naik", "Penurunan lewat obat: ACEi/ARB/penghambat aldosteron.", "bad")])
V("cvs-pilih", B, "antihipertensi-lain", "pohon", "Memilih antihipertensi: komorbid menentukan pilihan",
  "Latihan penalaran klinis: dari penyakit penyerta ke obat yang paling menguntungkan (atau yang harus dihindari).",
  cek=["losartan", "antihipertensi"], luar="Pilihan berdasarkan komorbid dari farmakologi klinik baku (bukan pedoman terbaru lengkap).", mulai="q",
  simpul={"q": {"tanya": "Penyakit penyerta pasien hipertensi?", "opsi": [{"t": "Hiperurisemia / gout", "ke": "u"}, {"t": "Pembesaran prostat (BPH)", "ke": "b"}, {"t": "Asma", "ke": "a"}, {"t": "Gagal jantung / edema", "ke": "h"}]},
    "u": {"hasil": "Losartan (ARB) — hindari tiazid", "nada": "good", "alasan": "Losartan bersifat urikosurik (meningkatkan ekskresi asam urat); tiazid menaikkan asam urat."},
    "b": {"hasil": "Alfa-blocker (doksazosin, prazosin)", "nada": "good", "alasan": "Menurunkan tonus otot polos prostat dan pembuluh darah sekaligus; waspadai hipotensi postural (dosis pertama malam hari)."},
    "a": {"hasil": "Hindari beta-blocker non-selektif", "nada": "bad", "alasan": "Blokade β2 memicu bronkokonstriksi; gunakan ACEi/ARB/CCB."},
    "h": {"hasil": "Diuretik loop + antagonis aldosteron + ACEi/ARB", "nada": "info", "alasan": "Mengurangi preload/afterload dan retensi cairan; pantau kalium."}})
V("cvs-angina", B, "antiangina", "banding", "Tiga pilar terapi angina: menurunkan kebutuhan oksigen",
  "Angina = kebutuhan oksigen > suplai. Tiap kelas menurunkan kebutuhan lewat jalan berbeda; kombinasi dipilih agar efek sampingnya saling meredam.",
  cek=["angina", "nitrat"], luar="Ringkasan farmakologi baku.", baris=["Sasaran utama", "Efek pada nadi", "Efek samping khas", "Kapan cocok"],
  panel=[{"judul": "Nitrat (nitrogliserin, ISDN)", "nada": "good", "nilai": ["Venodilatasi → preload turun; dilatasi koroner", "Naik (refleks)", "Sakit kepala, hipotensi; toleransi", "Serangan akut (sublingual, hindari first-pass)"]},
         {"judul": "Beta-blocker", "nada": "info", "nilai": ["Nadi dan kontraktilitas turun", "Turun", "Bradikardia, bronkospasme, lelah", "Profilaksis; pasca-infark"]},
         {"judul": "CCB (amlodipin / verapamil)", "nada": "warn", "nilai": ["Vasodilatasi arteri (dihidropiridin) atau ↓ nadi (verapamil)", "Tidak turun (amlodipin) / turun (verapamil)", "Edema; verapamil: konstipasi", "Amlodipin: angina dengan bradikardia"]}])
V("cvs-statin", B, "hipolipidemik", "tahap", "Intensitas terapi statin: dari moderat ke tinggi",
  "Geser untuk membandingkan. Pilihan intensitas bergantung pada risiko kardiovaskular pasien.",
  cek=["atorvastatin", "intensitas"], luar="Persentase penurunan LDL-C mengikuti tabel di bab ini.", tahap=[
    {"label": "Moderat", "judul": "Moderate-intensity (LDL-C turun 30% sampai < 50%)", "nada": "warn", "butir": ["Atorvastatin 10–20 mg, rosuvastatin 5–10 mg, simvastatin 20–40 mg.", "Contoh soal: atorvastatin 20 mg pada pasien 76 tahun termasuk intensitas moderat."]},
    {"label": "Tinggi", "judul": "High-intensity (LDL-C turun ≥ 50%)", "nada": "bad", "butir": ["Atorvastatin 40–80 mg, rosuvastatin 20–40 mg.", "Contoh soal: stroke iskemik dengan atorvastatin 40 mg → high-intensity."]}])
V("cvs-lipid", B, "hipolipidemik", "pasangan", "Obat hipolipidemik ↔ mekanisme",
  "Ketuk obat di kiri lalu mekanismenya.", cek=["ezetimibe", "fenofibrate", "evolocumab"], luar="",
  pasangan=[{"a": "**Simvastatin / atorvastatin**", "b": "Menghambat HMG-CoA reduktase → LDL-C turun"}, {"a": "**Ezetimibe**", "b": "Menghambat protein NPC1L1 di enterosit"}, {"a": "**Fenofibrat / gemfibrozil**", "b": "Mengaktifkan PPAR-α → trigliserida turun paling besar"},
            {"a": "**Kolestiramin / kolesevelam**", "b": "Mengikat asam empedu di usus (juga menghambat absorpsi warfarin & furosemid)"}, {"a": "**Evolocumab**", "b": "Menghambat PCSK9 → reseptor LDL bertahan lebih banyak"}, {"a": "**Niasin**", "b": "Menurunkan sintesis VLDL, menaikkan HDL"}])
V("cvs-hemostasis", B, "antikoagulan-dan-trombolitik", "zona", "Peta hemostasis: platelet, koagulasi, fibrinolisis dan obatnya",
  "Tiga lapisan pertahanan terhadap perdarahan, tiga target obat. Ketuk lapisan untuk melihat obat dan efek samping utamanya.",
  cek=["warfarin", "heparin", "alteplase"], luar="Skema hemostasis standar; rivaroksaban dan dabigatran dari farmakologi baku.", zona=[
    {"t": "Platelet (sumbat awal)", "sub": "Aspirin · klopidogrel · dipiridamol", "nada": "info", "butir": ["Aspirin: menghambat COX-1 → tromboksan A2 turun (ireversibel); dosis loading SKA 300 mg.", "Klopidogrel/prasugrel/tikagrelor: antagonis reseptor ADP; dipiridamol: menghambat ambilan adenosin."]},
    {"t": "Kaskade koagulasi (fibrin)", "sub": "Heparin · warfarin · rivaroksaban · dabigatran", "nada": "warn", "butir": ["Heparin: mengikat antitrombin-III; warfarin: menghambat vitamin K epoksida reduktase (faktor II, VII, IX, X).", "Rivaroksaban: penghambat langsung faktor Xa; dabigatran: penghambat langsung trombin (IIa)."]},
    {"t": "Fibrinolisis", "sub": "Alteplase · asam traneksamat", "nada": "bad", "butir": ["Alteplase/streptokinase: mengaktifkan plasminogen (melarutkan bekuan).", "Asam traneksamat: menempati lysine-binding site plasminogen → menghentikan perdarahan (menorrhagia)."]}])
