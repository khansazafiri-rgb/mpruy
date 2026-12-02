# Naskah dan storyboard: "Berdiri cepat, kok berkunang-kunang?"
Teks narasi (dari pemesan; audio Google AI Studio asli, seluruhnya naskah edukasi, tanpa kalimat promosi):
> Dari duduk langsung berdiri, lalu pandangan sesaat berkunang-kunang. Apa yang berubah dalam beberapa detik itu?
> Saat duduk, darah masih dapat kembali ke jantung dengan relatif mudah. Ketika kita berdiri, gravitasi menggeser sebagian darah ke tungkai dan perut. Darah yang kembali melalui vena berkurang sementara. Bilik jantung terisi lebih sedikit, sehingga volume darah yang dipompa tiap denyut dapat turun. Tekanan darah pun bisa ikut turun sesaat.
> Jika aliran darah ke otak menurun cukup besar sebelum tubuh menyesuaikan diri, muncul rasa melayang, pandangan menggelap, atau berkunang-kunang.
> Tubuh punya mekanisme kompensasi. Reseptor regang di sinus karotis dan lengkung aorta mendeteksi penurunan tekanan. Sinyal diteruskan ke pusat pengatur sirkulasi di batang otak. Aktivitas saraf simpatik meningkat: denyut dan kekuatan pompa jantung naik, sementara pembuluh darah menyempit. Dengan begitu, tekanan dan aliran darah ke otak biasanya kembali terjaga.
> Pada keadaan patologis, kompensasi ini bisa tidak mencukupi. Misalnya ketika volume cairan tubuh berkurang, ada pengaruh obat tertentu, atau sistem saraf otonom terganggu. Tekanan darah dapat tetap rendah saat berdiri; ini disebut hipotensi ortostatik bila memenuhi kriteria pemeriksaan.
> Jadi, rasa berkunang-kunang bukan semata-mata karena "darah turun ke kaki". Gejalanya muncul ketika perpindahan darah terjadi lebih cepat daripada kemampuan sirkulasi menjaga aliran ke otak.

Waktu kata = ASR (`audio/asr.json`; teks takarir mengikuti naskah pemesan). **Satu model hemodinamik** (`stage/model.js`, nilai relatif tanpa angka pasien) menggerakkan semua adegan; **satu model tubuh** (Raka resmi + pembuluh) dan **satu skala indikator** (TEKANAN, ALIRAN OTAK; garis putus = nilai sebelum berdiri) di seluruh adegan. Arteri = merah, panah segitiga penuh; vena = biru, panah chevron berongga (biru hanya kode); impuls aferen = teal; keluaran simpatik = jingga, vagal = ungu. Gravitasi selalu ke bawah layar.

| Detik | Kata / bunyi | Layar | Teks layar |
|---|---|---|---|
| 0,0 | "Dari duduk langsung berdiri" | Frame pertama: Raka sudah bangkit dari kursi (condong ke depan, kaki mulai lurus) | |
| 1,64 - 3,6 | "lalu pandangan sesaat berkunang-kunang" | Raka berdiri; vignette ringan + bintik kecil (pandangan subjektif; layar tidak berputar) | **BERDIRI, KOK BERKUNANG?** (2,2 - 6,3) |
| 3,8 | "Apa yang berubah ... ?" | Raka menatap bingung; vignette memudar | |
| 6,2 - 6,9 | | Lensa membuka ke model tubuh | |
| 6,46 | "Saat duduk, darah masih dapat kembali ke jantung dengan relatif mudah" | Raka duduk (tembus pandang) dengan sirkulasi sederhana: arteri keluar jantung, vena kembali; partikel bergerak lancar; legenda bentuk panah | DUDUK: DARAH KEMBALI KE JANTUNG LANCAR · ARTERI / VENA |
| 10,96 | "Ketika kita berdiri, gravitasi menggeser sebagian darah ke tungkai dan perut" | Raka berdiri (11,1 - 12,3; badan tetap tersambung); panah GRAVITASI ke bawah; vena tungkai menebal dan gelembung darah bertambah bertahap (bukan seluruh darah) | **DARAH BERGESER KE BAWAH** · TUNGKAI · PERUT |
| 15,62 | "Darah yang kembali melalui vena berkurang sementara" | Aliran vena menuju jantung melambat; kamera mendekat ke dada | VENOUS RETURN ↓ |
| 18,0 - 18,6 | | Lensa ke bilik jantung besar (sudut dan skala tetap); garis putus = pengisian sebelum berdiri | |
| 18,58 | "Bilik jantung terisi lebih sedikit" | Pengisian bilik tidak lagi mencapai garis putus (turun, bukan nol) | PENGISIAN BILIK ↓ |
| 20,9 | "volume darah yang dipompa tiap denyut dapat turun" | Pancaran aorta lebih kecil (stroke volume turun moderat) | STROKE VOLUME ↓ |
| 23,9 | "Tekanan darah pun bisa ikut turun sesaat" | Indikator TEKANAN turun moderat; ALIRAN OTAK masih normal | TEKANAN DARAH ↓ |
| 25,7 - 26,4 | | Lensa ke otak | |
| 26,0 - 35,0 | "Jika aliran darah ke otak menurun cukup besar sebelum tubuh menyesuaikan diri" | Arteri ke otak menipis dan melambat; indikator ALIRAN OTAK turun RELATIF (tidak ke nol; tanpa kerusakan neuron); inset PANDANGAN RAKA | **PERFUSI DAPAT TURUN SESAAT** · relatif turun, bukan berhenti |
| 30,86 / 32,34 / 33,72 | "melayang" / "menggelap" / "berkunang-kunang" | Inset pandangan: vignette ringan makin jelas lalu bintik | MELAYANG · PANDANGAN MENGGELAP · BERKUNANG-KUNANG |
| 35,16 | "Tubuh punya mekanisme kompensasi" | Lensa ke leher dan dada | TUBUH PUNYA KOMPENSASI |
| 37,78 | "Reseptor regang di sinus karotis dan lengkung aorta mendeteksi penurunan tekanan" | Dinding sinus dan lengkung aorta kurang teregang (menyempit); ujung reseptor; **impuls aferen makin JARANG** (panel NORMAL vs SEKARANG, skala sama) | RESEPTOR REGANG · SINUS KAROTIS · LENGKUNG AORTA · IMPULS AFEREN ↓ |
| 42,66 | "Sinyal diteruskan ke pusat pengatur sirkulasi di batang otak" | Serat aferen menuju batang otak | KE BATANG OTAK · IX / X → NTS (jalur disederhanakan) |
| 45,9 - 46,5 | | Lensa kembali ke tubuh yang sama | |
| 46,22 | "Aktivitas saraf simpatik meningkat" | Panel KELUARAN (EFEREN) terpisah dari aferen: simpatik naik, vagal turun | KOMPENSASI BAROREFLEKS |
| 48,38 | "denyut dan kekuatan pompa jantung naik" | Jantung berdenyut sedikit lebih cepat dan kontraksi menguat (tidak ekstrem) | DENYUT SEDIKIT LEBIH CEPAT, KONTRAKSI MENGUAT |
| 50,48 | "sementara pembuluh darah menyempit" | Pembuluh tungkai dan perut menyempit | PEMBULUH TERTENTU MENYEMPIT |
| 51,82 | "Dengan begitu, tekanan dan aliran darah ke otak biasanya kembali terjaga" | TEKANAN dan ALIRAN OTAK pulih (setelah kompensasi, 50 - 56 dtk); vignette memudar, Raka lega | TEKANAN DAN ALIRAN OTAK BIASANYA KEMBALI TERJAGA · PULIH |
| 56,4 - 57,0 | | Lensa ke model yang sama | |
| 56,9 | "Pada keadaan patologis, kompensasi ini bisa tidak mencukupi" | Panel kurva TEKANAN SETELAH BERDIRI: respons normal (putus-putus) | KOMPENSASI BISA TIDAK MENCUKUPI |
| 60,86 | "volume cairan tubuh berkurang" | **A**: vena kurang terisi; pemulihan kurva parsial | A. VOLUME CAIRAN TUBUH BERKURANG |
| 63,64 | "pengaruh obat tertentu" | **B**: penyempitan pembuluh lemah walau sinyal simpatik ada; kurva pulih parsial | B. PENGARUH OBAT TERTENTU |
| 65,24 | "sistem saraf otonom terganggu" | **C**: keluaran eferen lemah | C. SISTEM SARAF OTONOM TERGANGGU |
| 67,64 | "Tekanan darah dapat tetap rendah saat berdiri" | Kurva C: tekanan lebih menetap rendah | TEKANAN LEBIH MENETAP RENDAH SAAT BERDIRI |
| 70,0 | "disebut hipotensi ortostatik bila memenuhi kriteria pemeriksaan" | Tanpa angka ambang di layar (tidak mencampur bentuk awal/klasik) | HIPOTENSI ORTOSTATIK BILA MEMENUHI KRITERIA · **GEJALA ≠ DIAGNOSIS** (72,85) |
| 74,2 - 74,8 | | Lensa kembali ke Raka | |
| 74,24 | "bukan semata-mata karena 'darah turun ke kaki'" | Raka berdiri tenang | BUKAN SEMATA-MATA "DARAH TURUN KE KAKI" |
| 77,98 | "perpindahan darah terjadi lebih cepat daripada kemampuan sirkulasi menjaga aliran ke otak" | Rantai bergerak: REDISTRIBUSI DARAH (tungkai/perut) → POMPA / TEKANAN (jantung) → KOMPENSASI (leher) → PERFUSI (otak); sorot bergilir pada tubuh | PERPINDAHAN DARAH LEBIH CEPAT DARIPADA KOMPENSASI |
| 84,3 - 86,3 | (ekor senyap) | Tenang; musik berakhir bersih | |
| 86,3 - 102,5 | master outro | Frame pertama master langsung; tidak ada logo/CTA buatan | milik master |
