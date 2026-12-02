from vh import *
# ================= 13 OBAT GIT =================
B = "obat-git"
def parietal(state):
    e = [rect(8, 8, 664, 330, "surface2", "line", 14), text(340, 34, "Lumen lambung (asam, pH ±1–2)", 15, "red", "middle", 700), rect(110, 50, 460, 20, "red_s", "red", 6),
         ell(340, 190, 250, 105, "blue_s", "blue", 3, "Sel parietal: penghasil asam lambung (HCl)"), text(340, 205, "Sel parietal", 16, "blue", "middle", 700),
         kotak_label(255, 82, 170, 46, "Pompa proton\nH⁺/K⁺-ATPase", "surface", "red", 13, "fg", "Pompa terakhir: memompa H⁺ ke lumen (jalur akhir bersama)"),
         kotak_label(70, 268, 120, 46, "Reseptor H2\n(histamin)", "surface", "amber", 13, "fg", "Histamin dari sel ECL → reseptor H2"), kotak_label(280, 268, 120, 46, "Reseptor M3\n(asetilkolin)", "surface", "amber", 13, "fg", "ACh dari saraf vagus → reseptor M3"), kotak_label(490, 268, 120, 46, "Reseptor\ngastrin", "surface", "amber", 13, "fg", "Gastrin dari sel G → reseptor CCK2")]
    for x in (130, 340, 550): e.append(arrow(x, 268, 340 if x != 340 else 340, 130, "amber", 3, "7 5"))
    for x in (300, 340, 380): e.append(arrow(x, 82, x, 56, "red", 3))
    if state == "h2": e += [tolak(130, 291, 15), text(130, 332, "Ranitidin / simetidin", 13, "red", "middle", 700)]
    if state == "ppi": e += [tolak(340, 105, 18), text(560, 105, "Omeprazol: prodrug, menghambat", 12, "red", "middle", 700), text(560, 122, "pompa secara ireversibel", 12, "red", "middle", 700)]
    if state == "antasida": e += [text(340, 63, "Antasida (Mg(OH)₂, Al(OH)₃) menetralkan H⁺ di lumen", 13, "green", "middle", 700), rect(110, 50, 460, 20, "green_s", "green", 6)]
    return svg(680, 345, *e)
V("git-parietal", B, "obat-asam-lambung-dan-tukak-peptik", "skema", "Sel parietal: tiga pemicu asam, satu pompa terakhir",
  "Histamin, asetilkolin, dan gastrin merangsang sel parietal; semuanya bermuara pada pompa proton. Ganti tab untuk melihat di mana tiap obat memotong jalur.",
  cek=["omeprazole", "ranitidin"], luar="Skema fisiologi sekresi asam standar.", panel=[
   {"tab": "Normal", "judul": "Tiga pemicu → satu pompa", "nada": "info", "svg": parietal("normal"), "butir": ["Histamin (H2), ACh (M3), gastrin → pompa H⁺/K⁺-ATPase → HCl."]},
   {"tab": "Penghambat H2", "judul": "Ranitidin, simetidin", "nada": "warn", "svg": parietal("h2"), "butir": ["Hanya memblok satu jalur (histamin) sehingga kurang kuat dari PPI.", "Simetidin: ginekomastia, galaktorea, impotensi (antiandrogen), inhibitor CYP."]},
   {"tab": "PPI", "judul": "Omeprazol, lansoprazol", "nada": "bad", "svg": parietal("ppi"), "butir": ["Memblok pompa terakhir → penekanan asam paling kuat.", "Efek samping: hipergastrinemia, rebound hipersekresi asam, vitamin B12 turun, diare; menurunkan efektivitas klopidogrel."]},
   {"tab": "Antasida", "judul": "Magnesium/aluminium hidroksida", "nada": "good", "svg": parietal("antasida"), "butir": ["Menetralkan asam yang sudah ada (kerja cepat, singkat).", "Mg(OH)₂ basa; kalsium/aluminium mengkelasi tetrasiklin."]}])
V("git-pohon", B, "obat-asam-lambung-dan-tukak-peptik", "pohon", "Keluhan lambung: obat mana yang dipilih?",
  "Latihan penalaran dari gambaran klinis ke kelompok obat.", cek=["GERD", "H. pylori"], luar="", mulai="q",
  simpul={"q": {"tanya": "Gambaran klinis?", "opsi": [{"t": "Heartburn + regurgitasi + batuk malam hari (GERD)", "ke": "g"}, {"t": "Tukak kambuhan, tes napas urea positif", "ke": "t"}, {"t": "Mual-muntah akibat kemoterapi", "ke": "m"}, {"t": "Mual saat perjalanan (swamedikasi)", "ke": "p"}]},
    "g": {"hasil": "PPI (omeprazol) + antasida; tambah prokinetik bila mual", "nada": "good", "alasan": "Metoklopramid (D2 antagonis + 5-HT4 agonis) mempercepat pengosongan lambung; sisipkan juga cisapride (5-HT4 agonis) pada soal."},
    "t": {"hasil": "PPI + antibiotik (amoksisilin, klaritromisin, metronidazol, tinidazol)", "nada": "info", "alasan": "Eradikasi H. pylori membutuhkan penekan asam + dua antibiotik; lihat catatan QC soal #15 dan #24."},
    "m": {"hasil": "Ondansetron (antagonis 5-HT3)", "nada": "warn", "alasan": "Antiemetik kemoterapi; aprepitant (NK1) dan deksametason sebagai tambahan."},
    "p": {"hasil": "Dimenhidrinat (antihistamin H1, bebas)", "nada": "good", "alasan": "Skopolamin dan prometazin juga efektif tetapi bukan obat bebas utama."}})
V("git-antiemetik", B, "antiemetik", "pasangan", "Antiemetik ↔ target reseptornya",
  "Mual-muntah melibatkan beberapa reseptor; tiap obat memblok satu atau lebih.", cek=["metoclopramide", "ondansetron"], luar="",
  pasangan=[{"a": "**Metoklopramid**", "b": "Antagonis D2 sentral + agonis 5-HT4 (prokinetik); dapat menimbulkan sindrom ekstrapiramidal"}, {"a": "**Domperidon**", "b": "Antagonis D2 perifer (tidak menembus otak)"}, {"a": "**Ondansetron**", "b": "Antagonis 5-HT3 (mual kemoterapi)"}, {"a": "**Aprepitant**", "b": "Antagonis reseptor NK1"}, {"a": "**Skopolamin**", "b": "Antagonis muskarinik (mabuk perjalanan)"}, {"a": "**Dimenhidrinat**", "b": "Antihistamin H1; antiemetik bebas"}, {"a": "**Sisaprid**", "b": "Agonis 5-HT4 (GERD)"}])
V("git-laksatif", B, "laksatif-pencahar", "banding", "Empat jenis pencahar dan kapan dipilih",
  "Hanya satu dari kelompok ini yang TIDAK meningkatkan peristaltik: pelumas (minyak zaitun).", cek=["laktulosa", "bisakodil"], luar="", baris=["Mekanisme", "Contoh", "Catatan"],
  panel=[{"judul": "Osmotik", "nada": "info", "nilai": ["Menahan air di lumen", "Laktulosa, sorbitol, garam magnesium", "Laktulosa: ensefalopati hepatik (menurunkan amonia)"]},
         {"judul": "Perangsang", "nada": "warn", "nilai": ["Merangsang pleksus mienterikus", "Bisakodil, senna, dantron", "Peristaltik ↑; kram"]},
         {"judul": "Pembentuk massa", "nada": "good", "nilai": ["Mengembang, menambah volume tinja", "Metilselulosa, polycarbophil", "Polycarbophil (mengandung kalsium) mengkelasi tetrasiklin"]},
         {"judul": "Pelumas/emolien", "nada": "bad", "nilai": ["Melumasi tinja", "Minyak zaitun/mineral, docusate", "TIDAK meningkatkan peristaltik"]}])
V("git-antidiare", B, "antidiare-dan-adsorben", "banding", "Antidiare: menyerap racun atau menekan motilitas?",
  "Pilih menurut situasi: keracunan → arang aktif; diare umum → adsorben; loperamid = opioid yang tidak tembus otak.", cek=["kaolin", "loperamid"], luar="", baris=["Cara kerja", "Contoh", "Catatan"],
  panel=[{"judul": "Adsorben", "nada": "good", "nilai": ["Menyerap toksin, bakteri, gas", "Kaolin-pektin, atapulgit, bismut subsalisilat", "Aluminium hidroksida = antasida (konstipasi), bukan adsorben"]},
         {"judul": "Arang aktif (norit)", "nada": "warn", "nilai": ["Mengikat racun/obat", "Activated charcoal", "Pilihan gawat pada keracunan obat"]},
         {"judul": "Antimotilitas", "nada": "info", "nilai": ["Agonis opioid di usus", "Loperamid, difenoksilat", "Loperamid: ileus paralitik, tidak tembus sawar darah otak"]}])
# ================= 14 OBAT CNS =================
B = "obat-cns"
def gaba(state):
    e = [rect(8, 8, 564, 300, "surface2", "line", 14), text(40, 32, "Celah sinaps", 14, "muted", "start", 700), rect(120, 150, 340, 20, "line", "line", 4), text(40, 292, "Di dalam neuron pascasinaps", 14, "muted", "start", 700)]
    ang = [0, 72, 144, 216, 288]; import math
    for i, a in enumerate(ang): e.append(circ(290 + 46 * math.cos(math.radians(a - 90)), 160 + 46 * math.sin(math.radians(a - 90)), 26, "blue_s", "blue", 3))
    e.append(circ(290, 160, 14, "surface", "line", 2, "Pori kanal klorida"))
    e += [kotak_label(30, 50, 130, 44, "GABA", "amber_s", "amber", 15, "fg", "Neurotransmiter inhibitorik utama SSP"), arrow(160, 80, 250, 130, "amber", 4)]
    if state != "flum": e.append(arrow(290, 120, 290, 235, "green", 5))
    e.append(text(330, 230, "Cl⁻ masuk → hiperpolarisasi → neuron dihambat", 13, "green", "start", 700))
    if state == "bzd": e += [kotak_label(420, 50, 140, 50, "Benzodiazepin\n(diazepam)", "green_s", "green", 13, "fg", "Meningkatkan FREKUENSI pembukaan kanal (modulator alosterik positif)"), arrow(480, 100, 335, 130, "green", 4), text(330, 258, "Frekuensi pembukaan ↑ (ada ceiling effect)", 13, "green", "start", 700)]
    if state == "barb": e += [kotak_label(420, 50, 140, 50, "Barbiturat\n(fenobarbital)", "red_s", "red", 13, "fg", "Meningkatkan DURASI pembukaan; dosis tinggi membuka kanal tanpa GABA"), arrow(480, 100, 335, 130, "red", 4), text(330, 258, "Durasi ↑; dosis tinggi → anestesi, depresi napas", 13, "red", "start", 700)]
    if state == "flum": e += [kotak_label(420, 50, 140, 50, "Flumazenil", "amber_s", "amber", 14, "fg", "Antagonis kompetitif di situs benzodiazepin"), tolak(335, 130, 14), text(330, 258, "Flumazenil memblok situs benzodiazepin: antidotum", 13, "red", "start", 700)]
    return svg(580, 316, *e)
V("cns-gaba", B, "pengantar-cns-dan-sedatif-hipnotik", "skema", "Reseptor GABA-A: tempat kerja benzodiazepin dan barbiturat",
  "Kanal klorida yang dibuka GABA. Benzodiazepin memperbanyak pembukaan; barbiturat memperlama. Itu sebabnya barbiturat jauh lebih berbahaya saat overdosis.",
  cek=["GABA", "flumazenil"], luar="Skema reseptor GABA-A standar.", panel=[
   {"tab": "GABA", "judul": "Kerja GABA", "nada": "info", "svg": gaba("normal"), "butir": ["GABA membuka kanal Cl⁻ → neuron lebih sulit dicetuskan."]},
   {"tab": "Benzodiazepin", "judul": "Menambah frekuensi pembukaan", "nada": "good", "svg": gaba("bzd"), "butir": ["Anxiolitik, hipnotik, antikonvulsan, relaksan otot.", "Efek plateau (ceiling) pada dosis tinggi."]},
   {"tab": "Barbiturat", "judul": "Memperlama pembukaan", "nada": "bad", "svg": gaba("barb"), "butir": ["Dosis tinggi membuka kanal sendiri → anestesi, depresi napas, koma."]},
   {"tab": "Flumazenil", "judul": "Antagonis benzodiazepin", "nada": "warn", "svg": gaba("flum"), "butir": ["Antidotum overdosis benzodiazepin (contoh flunitrazepam 'roofies')."]}])
V("cns-kurva-sedatif", B, "pengantar-cns-dan-sedatif-hipnotik", "kurva", "Benzodiazepin mendatar, barbiturat terus naik (skema kualitatif)",
  "Geser untuk membaca. Pada dosis tinggi benzodiazepin berhenti di sedasi-hipnosis, barbiturat terus ke anestesi dan henti napas.", cek=["barbiturat", "benzodiazepin"], luar="Skema kualitatif dari slide kurva dosis-efek.", kualitatif=True,
  x={"min": 0, "max": 10, "label": "Kadar obat dalam darah", "tanda": [{"x": 0, "t": "rendah"}, {"x": 5, "t": "sedang"}, {"x": 10, "t": "tinggi"}]}, y={"min": 0, "max": 100, "label": "Tingkat depresi SSP", "kualitatif": True, "tanda": [{"y": 20, "t": "ansiolitik"}, {"y": 50, "t": "hipnotik"}, {"y": 80, "t": "anestesi/paralisis"}]},
  seri=[{"nama": "Benzodiazepin", "nada": "good", "titik": [[0, 0], [2, 12], [4, 38], [6, 52], [8, 56], [10, 58]]}, {"nama": "Barbiturat", "nada": "bad", "titik": [[0, 0], [2, 10], [4, 40], [6, 75], [8, 92], [10, 98]]}], mulai=6)
V("cns-epilepsi", B, "antikejang-antiepilepsi", "pohon", "Memilih antikejang dari jenis bangkitan",
  "Kesalahan klasik: karbamazepin dan fenitoin memperburuk absence.", cek=["Ethosuximide", "Valproic"], luar="", mulai="q",
  simpul={"q": {"tanya": "Jenis kejang?", "opsi": [{"t": "Absence (anak menatap kosong 30 detik)", "ke": "a"}, {"t": "Epilepsi campuran (grand mal + psikomotor + absence)", "ke": "c"}, {"t": "Status epileptikus", "ke": "s"}, {"t": "Kejang demam sederhana pada anak", "ke": "d"}, {"t": "Tonik-klonik / fokal", "ke": "t"}]},
    "a": {"hasil": "Etosuksimid (DOC) atau valproat", "nada": "good", "alasan": "Karbamazepin dan fenitoin memperburuk absence (kontraindikasi)."},
    "c": {"hasil": "Asam valproat", "nada": "good", "alasan": "Spektrum terluas: tonik-klonik, fokal, absence, mioklonik."},
    "s": {"hasil": "Diazepam IV", "nada": "bad", "alasan": "Lini pertama; lorazepam IV juga dipakai."},
    "d": {"hasil": "Diazepam rektal (di rumah); pencegahan: diazepam intermiten / fenobarbital", "nada": "info", "alasan": "Rute rektal bisa diberikan ibu saat kejang."},
    "t": {"hasil": "Fenitoin atau karbamazepin", "nada": "info", "alasan": "Blok kanal Na⁺. Semua OAE bersifat teratogenik pada kehamilan."}})
V("cns-antidepresan", B, "antidepresan", "banding", "Lima kelompok antidepresan dan bahaya khasnya",
  "Pegang satu 'ciri khas' per golongan: SSRI → serotonin; SNRI → TD naik; TCA → antikolinergik & overdosis; MAOI → tiramin; NaSSA → sedasi.", cek=["SSRI", "tiramin"], luar="", baris=["Contoh", "Sasaran", "Bahaya/ciri khas"],
  panel=[{"judul": "SSRI", "nada": "good", "nilai": ["Fluoksetin, sertralin", "SERT", "Sindrom serotonin; disfungsi seksual; lini pertama"]},
         {"judul": "SNRI", "nada": "info", "nilai": ["Venlafaksin, duloksetin", "SERT + NET", "Tekanan darah naik"]},
         {"judul": "TCA", "nada": "bad", "nilai": ["Amitriptilin, imipramin", "SERT/NET + M, H1, α1", "Antikolinergik (midriasis, retensi urin), overdosis: koma, kejang, aritmia (bukan bradikardia)"]},
         {"judul": "MAOI", "nada": "warn", "nilai": ["Fenelzin, tranilsipromin", "MAO", "Krisis hipertensi dengan tiramin"]},
         {"judul": "NaSSA / NDRI", "nada": "neutral", "nilai": ["Mirtazapin; bupropion", "α2 / NET+DAT", "Sedasi, nafsu makan ↑; bupropion: membantu berhenti merokok, risiko kejang"]}])
def dopa(state):
    e = [rect(8, 8, 664, 300, "surface2", "line", 14), text(120, 34, "Darah / perifer", 14, "muted", "middle", 700), text(560, 34, "Otak (striatum)", 14, "muted", "middle", 700), rect(300, 40, 70, 250, "amber_s", "amber", 8, 2, "Sawar darah otak (BBB)"), text(335, 170, "BBB", 15, "amber", "middle", 700),
         kotak_label(30, 60, 130, 44, "Levodopa\n(prekursor)", "blue_s", "blue", 13, "fg", "Levodopa menembus BBB (dopamin sendiri tidak)"), kotak_label(30, 160, 130, 46, "Dopa dekarboksilase\n(perifer)", "surface", "red", 12, "fg", "Mengubah levodopa menjadi dopamin di luar otak → mual, hipotensi"), kotak_label(30, 244, 130, 40, "Dopamin perifer", "red_s", "red", 12, "fg"),
         kotak_label(410, 60, 130, 44, "Levodopa", "blue_s", "blue", 13), kotak_label(410, 160, 130, 46, "Dopa dekarboksilase\n(otak)", "surface", "green", 12, "fg"), kotak_label(550, 160, 100, 46, "DOPAMIN", "green_s", "green", 14, "fg", "Pengganti dopamin nigrostriatal"), kotak_label(550, 244, 100, 40, "Reseptor D2", "surface", "green", 12, "fg", "Target dopamin di striatum")]
    e += [arrow(95, 104, 95, 160, "blue", 3), arrow(95, 206, 95, 244, "red", 3), arrow(160, 80, 410, 80, "blue", 4), arrow(475, 104, 475, 160, "blue", 3), arrow(540, 183, 550, 183, "green", 3), arrow(600, 206, 600, 244, "green", 3)]
    if state == "carbidopa": e += [tolak(95, 183, 14), text(180, 190, "Karbidopa memblok DDC", 12, "red", "start", 700), text(180, 206, "di perifer (tidak tembus BBB)", 12, "red", "start", 700)]
    if state == "antipsikotik": e += [tolak(600, 266, 14), text(410, 292, "Haloperidol/antipsikotik memblok D2 → parkinsonisme (jalur nigrostriatal)", 12, "red", "start", 700)]
    if state == "mao": e += [text(410, 240, "Selegilin (MAO-B) & entakapon (COMT)", 12, "green", "start", 700), text(410, 256, "memperpanjang kerja dopamin/levodopa", 12, "green", "start", 700)]
    return svg(680, 316, *e)
V("cns-parkinson", B, "antiparkinson", "skema", "Levodopa + karbidopa: kenapa harus berpasangan?",
  "Tanpa karbidopa, sebagian besar levodopa diubah menjadi dopamin di luar otak. Antipsikotik bekerja sebaliknya: memblok D2 dan menimbulkan parkinsonisme.", cek=["carbidopa", "levodopa"], luar="Skema disederhanakan.", panel=[
   {"tab": "Levodopa saja", "judul": "Banyak hilang di perifer", "nada": "warn", "svg": dopa("ld"), "butir": ["Dopamin perifer menyebabkan mual, muntah, hipotensi ortostatik."]},
   {"tab": "+ Karbidopa", "judul": "DDC perifer diblok", "nada": "good", "svg": dopa("carbidopa"), "butir": ["Soal: tujuan kombinasi = menghambat perubahan levodopa menjadi dopamin di perifer."]},
   {"tab": "MAO-B / COMT", "judul": "Memperpanjang efek", "nada": "info", "svg": dopa("mao"), "butir": ["Selegilin: inhibitor MAO-B; entakapon/tolkapon: inhibitor COMT (tolkapon hepatotoksik)."]},
   {"tab": "Antipsikotik", "judul": "Blokade D2 = parkinsonisme", "nada": "bad", "svg": dopa("antipsikotik"), "butir": ["Parkinsonisme akibat obat diterapi dengan antikolinergik (triheksifenidil)."]}])
V("cns-jalur-dopamin", B, "antipsikotik", "zona", "Empat jalur dopamin: efek terapi dan efek samping antipsikotik",
  "Satu obat memblok D2 di semua jalur sekaligus — itulah sumber efek terapi sekaligus efek sampingnya.", cek=["mesolimbik", "nigrostriatal", "hiperprolaktinemia"], luar="Peta jalur dopamin dari farmakologi baku (slide hanya menyebut nigrostriatal).", zona=[
   {"t": "Mesolimbik", "sub": "Gejala positif", "nada": "good", "butir": ["Blokade D2 di sini menurunkan halusinasi dan waham (efek terapi)."]},
   {"t": "Mesokortikal", "sub": "Gejala negatif", "nada": "info", "butir": ["Atipikal (risperidon, olanzapin) memperbaiki gejala negatif lewat blokade 5-HT2A."]},
   {"t": "Nigrostriatal", "sub": "Gerak", "nada": "bad", "butir": ["Blokade → parkinsonisme, distonia akut, akatisia, diskinesia tardif (EPS)."]},
   {"t": "Tuberoinfundibular", "sub": "Prolaktin", "nada": "warn", "butir": ["Blokade → hiperprolaktinemia: galaktorea, amenore, impotensi."]}])
V("cns-opioid", B, "analgesik-opioid", "banding", "Tiga reseptor opioid dan efeknya",
  "Efek psikotomimetik diperantarai kappa (soal). Reseptor mu bertanggung jawab atas analgesia, depresi napas, dan konstipasi.", cek=["kappa", "mu"], luar="", baris=["Efek", "Ligan endogen"],
  panel=[{"judul": "μ (mu)", "nada": "bad", "nilai": ["Analgesia supraspinal-spinal, sedasi, depresi napas, konstipasi", "Endorfin"]},
         {"judul": "δ (delta)", "nada": "info", "nilai": ["Analgesia; modulasi pelepasan hormon dan neurotransmiter", "Enkefalin"]},
         {"judul": "κ (kappa)", "nada": "warn", "nilai": ["Analgesia spinal, efek psikotomimetik, transit GI melambat", "Dinorfin"]}])
V("cns-antidot", B, "toksikologi-napza-dan-alkohol", "pasangan", "Racun ↔ antidotum",
  "Pasangan klasik yang diujikan.", cek=["Nalokson", "Flumazenil", "Fomepizole"], luar="",
  pasangan=[{"a": "Overdosis **morfin/heroin**", "b": "Nalokson"}, {"a": "Overdosis **benzodiazepin** (flunitrazepam)", "b": "Flumazenil"}, {"a": "Keracunan **antikolinergik/trihexyphenidyl**", "b": "Fisostigmin"}, {"a": "Keracunan **organofosfat**", "b": "Atropin + pralidoksim"}, {"a": "Keracunan **metanol**", "b": "Fomepizol (± etanol, hemodialisis)"}, {"a": "Keracunan **parasetamol**", "b": "Asetilsistein"}, {"a": "Kejang akibat **stimulan** (amfetamin/MDMA)", "b": "Lorazepam (antagonis fisiologis)"}])
# ================= 15 ANTIBIOTIK UAB =================
B = "antibiotik-antimikobakterial"
V("ab2-tb", B, "antimikobakterial-tb-kusta", "tahap", "Pengobatan TB: fase intensif, lanjutan, dan infeksi laten",
  "Geser dari fase intensif ke lanjutan. Pirazinamid hanya dipakai di fase intensif; tiga obat selalu ada: isoniazid dan rifampisin.", cek=["RHZE", "pirazinamid"], luar="", tahap=[
   {"label": "Intensif", "judul": "Fase intensif: 2 bulan, harian", "nada": "bad", "butir": ["RHZE: rifampisin, isoniazid, pirazinamid, etambutol.", "Pirazinamid memperpendek durasi terapi total; bila dihentikan karena hepatotoksik, terapi memanjang."]},
   {"label": "Lanjutan", "judul": "Fase lanjutan: 4 bulan, harian", "nada": "warn", "butir": ["RH (rifampisin + isoniazid)."]},
   {"label": "LTBI", "judul": "Infeksi laten (tanpa gejala)", "nada": "good", "butir": ["Isoniazid + rifampisin harian 3 bulan (soal); BTA positif tanpa gejala bisa LTBI."]}])
V("ab2-tb-es", B, "antimikobakterial-tb-kusta", "pasangan", "Obat TB ↔ efek samping dan catatan khasnya",
  "Pola soal: kesemutan → isoniazid; gangguan penglihatan → etambutol; urin merah → rifampisin.", cek=["Isoniazid", "Rifampin", "Ethambutol"], luar="Piridoksin mencegah neuropati isoniazid.",
  pasangan=[{"a": "**Isoniazid (H)**", "b": "Neuropati perifer (kesemutan) dan hepatotoksik; slow acetylator; beri piridoksin"}, {"a": "**Rifampisin (R)**", "b": "Urin/air mata merah; induser CYP → kegagalan pil KB"}, {"a": "**Pirazinamid (Z)**", "b": "Hepatotoksik terbesar; hiperurisemia"}, {"a": "**Etambutol (E)**", "b": "Neuritis optik (gangguan penglihatan)"}, {"a": "**Streptomisin (S)**", "b": "Vestibular/oto-toksik; dihindari pada kehamilan"}])
V("ab2-kusta", B, "antimikobakterial-tb-kusta", "banding", "Lepra PB vs MB: pilihan obat",
  "Lepra multibasiler (MB) menambah klofazimin. Obat 'dibawa pulang' diminum harian oleh pasien.", cek=["Clofazimine", "Dapsone"], luar="Dosis rejimen dari soal tabulasi (rujukan: pedoman kusta nasional).", baris=["Obat bulanan (diawasi)", "Obat harian (dibawa pulang)", "Catatan"],
  panel=[{"judul": "Pausibasiler (PB)", "nada": "good", "nilai": ["Rifampisin 600 mg", "Dapson 100 mg", "Soal: Rifampin 2 × 300 mg + Dapson 100 mg"]},
         {"judul": "Multibasiler (MB)", "nada": "bad", "nilai": ["Rifampisin 600 mg + klofazimin 300 mg", "Dapson 100 mg + klofazimin 50 mg", "Soal: klofazimin 50 mg + dapson 100 mg dibawa pulang; ENL bukan efek samping klofazimin"]}])
V("ab2-pmc", B, "prinsip-dasar-antibiotik", "alur", "Kolitis pseudomembran: dari antibiotik ke diare berlendir",
  "Mekanismenya superinfeksi (bukan alergi, bukan resistensi). Klindamisin penyebab tersering.", cek=["pseudomembran", "superinfeksi"], luar="Terapi dari farmakologi baku.", langkah=[
   n("Antibiotik spektrum luas dipakai lama (10–14 hari)", "Klindamisin paling sering; juga sefalosporin, fluorokuinolon.", "info"), n("Flora normal usus terbunuh", "Pelindung alami hilang.", "warn"), n("Clostridioides difficile tumbuh (superinfeksi)", "Spora resisten, mengisi relung kosong.", "warn"), n("Toksin merusak mukosa kolon", "Pseudomembran.", "bad"), n("Diare cair dengan pus dan lendir", "Terapi: hentikan antibiotik pencetus; metronidazol/vankomisin oral.", "bad")])
V("ab2-hamil", B, "sulfonamid-kotrimoksazol", "banding", "Antibiotik pada kehamilan: aman vs dihindari",
  "Sumber soal: gonore pada ibu hamil dengan alergi amoksisilin.", cek=["hamil", "aminoglikosida"], luar="Pengelompokan keamanan dari farmakologi baku.", baris=["Contoh", "Alasan"],
  panel=[{"judul": "Relatif aman", "nada": "good", "nilai": ["Penisilin, sefalosporin, eritromisin/azitromisin, fosfomisin", "Tidak teratogenik pada dosis terapi"]},
         {"judul": "Dihindari", "nada": "bad", "nilai": ["Tetrasiklin, aminoglikosida (streptomisin), fluorokuinolon, kloramfenikol, kotrimoksazol", "Gigi/tulang janin, tuli kongenital, kartilago, sindrom grey baby, antifolat"]}])
V("ab2-penisilin", B, "penisilin", "pasangan", "Penisilin: golongan ↔ ciri",
  "Latihan membedakan kelompok penisilin.", cek=["Dicloxacillin", "Piperacillin"], luar="",
  pasangan=[{"a": "**Penisilin G**", "b": "Tidak diberikan oral (rusak asam); sifilis"}, {"a": "**Oksasilin / dikloksasilin**", "b": "Tahan penisilinase (stafilokokus penghasil beta-laktamase)"}, {"a": "**Amoksisilin / ampisilin**", "b": "Spektrum luas, rusak beta-laktamase"}, {"a": "**Piperasilin / tikarsilin**", "b": "Antipseudomonas"}, {"a": "**Asam klavulanat**", "b": "Inhibitor beta-laktamase (bukan antibiotik kuat)"}])
# ================= 16 ANTIVIRAL, ANTIPARASIT, ANTIJAMUR =================
B = "antiviral-antiparasit-antijamur"
V("av-siklus", B, "antivirus-herpes-influenza-covid", "alur", "Siklus replikasi virus: setiap obat memotong satu tahap",
  "Hafalkan urutan dan satu obat per tahap. HIV menambah dua tahap khas: reverse transcriptase dan integrase.", cek=["asiklovir", "oseltamivir"], luar="Peta tahap replikasi dari farmakologi baku.", langkah=[
   n("Masuk ke sel", "Enfuvirtid, maraviroc (HIV).", "info"), n("Pelepasan selubung (uncoating)", "Amantadin (influenza A, protein M2).", "info"), n("Replikasi materi genetik", "Asiklovir (DNA polimerase herpes); zidovudin (reverse transcriptase HIV); efavirenz (NNRTI).", "warn"), n("Integrasi (HIV)", "Penghambat integrase.", "info"), n("Perakitan/pematangan", "Ritonavir: penghambat protease HIV.", "warn"), n("Pelepasan virus baru", "Oseltamivir, zanamivir: penghambat neuraminidase (influenza A dan B).", "bad")])
V("av-asiklovir", B, "antivirus-herpes-influenza-covid", "alur", "Mengapa asiklovir selektif terhadap sel yang terinfeksi herpes?",
  "Obat baru aktif di sel yang memiliki enzim viral; sel sehat nyaris tidak mengaktifkannya.", cek=["asiklovir", "DNA polimerase"], luar="Aktivasi bertahap dari farmakologi baku.", langkah=[
   n("Asiklovir (analog guanosin) masuk sel", "Masih prodrug.", "info"), n("Timidin kinase VIRUS mengubahnya menjadi monofosfat", "Enzim sel sehat hampir tidak melakukannya → selektif.", "warn"), n("Enzim sel menjadi trifosfat", "Bentuk aktif.", "warn"), n("Menghambat DNA polimerase virus & menghentikan rantai DNA", "Replikasi virus berhenti.", "good"), n("Resisten asiklovir (mutasi timidin kinase)", "Alternatif: foscarnet, cidofovir (tidak butuh aktivasi timidin kinase).", "bad")])
V("av-jamur", B, "antijamur", "zona", "Sasaran antijamur: membran, ergosterol, dinding sel, DNA",
  "Ketuk tiap sasaran. Amfoterisin B + flusitosin bersinergi; ketokonazol berisiko gangguan hormon dan interaksi obat.", cek=["amphotericin", "terbinafine", "ergosterol"], luar="Sasaran obat dari farmakologi baku.", zona=[
   {"t": "Membran: ergosterol", "sub": "Amfoterisin B · nistatin", "nada": "bad", "butir": ["Berikatan dengan ergosterol, membuat lubang → isi sel bocor.", "Amfoterisin B IV: hipomagnesemia/hipokalemia (nefrotoksik); nistatin topikal."]},
   {"t": "Sintesis ergosterol", "sub": "Azol · terbinafin", "nada": "warn", "butir": ["Azol (ketokonazol, flukonazol, itrakonazol, vorikonazol): menghambat CYP51; terbinafin: menghambat skualen epoksidase.", "Terbinafin oral: onikomikosis. Ketokonazol: inhibitor CYP, hormon."]},
   {"t": "Dinding sel", "sub": "Ekinokandin (mikafungin, kaspofungin)", "nada": "info", "butir": ["Menghambat sintesis β-glukan; IV; aktif terhadap Candida dan Aspergillus."]},
   {"t": "DNA / mitosis", "sub": "Flusitosin · griseofulvin", "nada": "good", "butir": ["Flusitosin: mengganggu sintesis DNA (sinergis dengan amfoterisin B).", "Griseofulvin oral: tinea kapitis (gray patch)."]}])
V("av-pohon-jamur", B, "antijamur", "pohon", "Memilih antijamur menurut infeksi",
  "Latihan kasus: lokasi dan jenis jamur menentukan pilihan.", cek=["Nystatin", "Voriconazole", "Terbinafine"], luar="", mulai="q",
  simpul={"q": {"tanya": "Infeksi?", "opsi": [{"t": "Kandidiasis vagina saat hamil", "ke": "a"}, {"t": "Kandidiasis esofagus (oral)", "ke": "b"}, {"t": "Aspergilosis invasif", "ke": "c"}, {"t": "Tinea unguium / onikomikosis", "ke": "d"}, {"t": "Tinea kapitis (gray patch)", "ke": "e"}]},
    "a": {"hasil": "Nistatin topikal", "nada": "good", "alasan": "Azol sistemik dihindari pada kehamilan."}, "b": {"hasil": "Itrakonazol / flukonazol oral", "nada": "info", "alasan": "Kaspofungin hanya IV."},
    "c": {"hasil": "Vorikonazol (atau itrakonazol, posakonazol)", "nada": "bad", "alasan": "Ketokonazol dan flukonazol tidak aktif terhadap Aspergillus."}, "d": {"hasil": "Terbinafin oral", "nada": "good", "alasan": "Tolnaftat/mikonazol topikal tidak menembus kuku."}, "e": {"hasil": "Griseofulvin oral", "nada": "warn", "alasan": "Menembus keratin pada rambut."}})
V("av-malaria", B, "antimalaria", "pohon", "Malaria: spesies dan situasi menentukan obat",
  "Primakuin satu-satunya yang membunuh hipnozoit (relaps P. vivax).", cek=["Primaquine", "Chloroquine", "Doxycycline"], luar="", mulai="q",
  simpul={"q": {"tanya": "Situasi?", "opsi": [{"t": "Malaria falsiparum", "ke": "f"}, {"t": "Malaria vivaks", "ke": "v"}, {"t": "Falsiparum resisten klorokuin", "ke": "r"}, {"t": "Profilaksis ke daerah resisten klorokuin (Flores)", "ke": "p"}]},
    "f": {"hasil": "ACT (dihidroartemisinin-piperakuin) + primakuin", "nada": "good", "alasan": "Primakuin membunuh gametosit."}, "v": {"hasil": "Klorokuin + primakuin", "nada": "info", "alasan": "Primakuin membunuh hipnozoit di hati (mencegah relaps)."},
    "r": {"hasil": "ACT (Artemisinin Combination Therapy)", "nada": "bad", "alasan": "Monoterapi kina atau klorokuin dosis tinggi tidak tepat."}, "p": {"hasil": "Doksisiklin harian (2 hari sebelum – 4 minggu sesudah)", "nada": "warn", "alasan": "Alternatif: atovakuon-proguanil, meflokuin. Hamil: hindari doksisiklin dan primakuin."}})
V("av-cacing", B, "antihelmintik", "pasangan", "Cacing ↔ obat pilihan",
  "Hafalkan pasangan paling sering diujikan.", cek=["Praziquantel", "Pyrantel", "Ivermectin"], luar="Beberapa pasangan dari farmakologi baku (Katzung bab 53).",
  pasangan=[{"a": "**Schistosoma**", "b": "Praziquantel (oksamniquine juga untuk S. mansoni)"}, {"a": "**Taenia (taeniasis)**", "b": "Niclosamide, praziquantel"}, {"a": "**Enterobius (cacing kremi)**", "b": "Pirantel pamoat, mebendazol, albendazol, piperazin"}, {"a": "**Onchocerca**", "b": "Ivermectin (DEC dikontraindikasikan)"}, {"a": "**Filariasis (POMP)**", "b": "Dietilkarbamazin + albendazol"}])
V("av-skabies", B, "ektoparasit-skabies-pedikulosis", "banding", "Obat topikal skabies dan pedikulosis",
  "Perhatikan lindane: neurotoksik, kulit hangat/basah meningkatkan penyerapan.", cek=["Permethrin", "Lindane"], luar="Aturan pakai permetrin dari resep soal.", baris=["Cara pakai", "Catatan"],
  panel=[{"judul": "Permetrin 5% krim", "nada": "good", "nilai": ["Dioleskan ke seluruh tubuh, dibilas ≥ 8 jam kemudian", "Pilihan utama; aman"]}, {"judul": "Lindane", "nada": "bad", "nilai": ["Topikal singkat", "Neurotoksik; hindari anak dan hamil"]}, {"judul": "Sulfur 2% / benzil benzoat", "nada": "info", "nilai": ["Topikal berulang", "Alternatif"]}, {"judul": "Ivermectin", "nada": "warn", "nilai": ["Oral (atau topikal untuk kutu)", "Albendazol bukan obat skabies"]}])
