# Naskah: "Kenapa luka bisa berhenti berdarah?"
Narasi = audio Google AI Studio dari pemesan (`audio/sumber-asli.wav`, 88,29 dtk, 24 kHz mono, -18,4 LUFS; tidak diubah, bukan TTS pengganti, tidak dipercepat). Transkrip ASR (`audio/asr.json`, faster-whisper) cocok dengan naskah di bawah kalimat demi kalimat; tidak ada kalimat tambahan atau paragraf promosi. Narator selesai sekitar 88,2 dtk. (ASR salah dengar "pembulu", "phone wille brand", "vibrin", "perdaraan", "terhombosit"; teks takarir diambil dari naskah ini, bukan dari ASR.)

> Jari tergores. Darah keluar, lalu berhenti. Apa yang mencegah tubuh terus kehilangan darah?
>
> Saat pembuluh masih utuh, lapisan dalamnya membantu menjaga darah tetap mengalir tanpa membentuk bekuan sembarangan. Ketika dinding pembuluh terluka, jaringan di bawah lapisan itu terbuka. Pembuluh segera menyempit sehingga aliran yang keluar berkurang.
>
> Tahap berikutnya adalah hemostasis primer. Faktor von Willebrand membantu trombosit menempel pada area pembuluh yang cedera. Trombosit berubah bentuk, aktif, dan merekrut trombosit lain. Mereka saling berikatan membentuk sumbatan awal. Sumbatan ini cepat terbentuk, tetapi belum cukup kuat.
>
> Lalu hemostasis sekunder memperkuatnya. Rangkaian faktor pembekuan menghasilkan trombin. Trombin mengubah fibrinogen yang larut dalam darah menjadi benang fibrin. Fibrin membentuk jaring yang menstabilkan sumbatan trombosit dan menahan sel darah di lokasi luka.
>
> Setelah pembuluh diperbaiki, tubuh tidak membiarkan bekuan itu menetap selamanya. Sistem fibrinolisis membantu mengurai fibrin yang sudah tidak diperlukan.
>
> Mekanisme ini juga menjelaskan pola gangguan perdarahan. Jika trombosit bermasalah, sumbatan awal sulit terbentuk dan perdarahan dari kulit atau selaput lendir lebih mudah terjadi. Jika faktor pembekuan bermasalah, penguatan fibrin terganggu sehingga perdarahan bisa berlangsung lebih lama atau muncul di jaringan yang lebih dalam. Sebaliknya, pembekuan yang terjadi di dalam pembuluh tanpa cedera yang semestinya dapat menjadi trombosis.

Setelah narasi (88,29 dtk) ada **ekor 3,2 dtk tanpa suara (hanya musik)** sampai 91,5 dtk untuk ADEGAN 8 (rangkuman visual bersama Raka; naskah tidak punya kalimat penutup untuk adegan itu, jadi tidak ada narasi tambahan), lalu **master outro MEDCOEL utuh 16,20 dtk** (tidak diubah; suaranya sendiri: "Di MEDCOEL, jelajahi Atlas 3D dan Live 4D Lab. Lanjut belajar lewat materi, latihan soal, dan Simulasi Dokter. Gratis di medcoel.com."). Untuk langsung masuk outro tanpa ekor, ubah `EDU_DUR` di `tools/build_cues.py` dan `-t`/`-frames:v` di `encode.sh`.

## Storyboard berdasarkan waktu kata (ASR) dan aksi layar
| Detik | Kalimat / kata (waktu ASR) | Aksi layar | Teks layar |
|---|---|---|---|
| 0,0 - 6,2 | "Jari tergores" 0,00; "Darah keluar, lalu berhenti" 1,30 - 3,2; "Apa yang mencegah ... darah?" 4,12 - 6,3 | Frame pertama: goresan kecil dan tetes darah pada jari telunjuk kanan-layar Raka; Raka kaget lalu khawatir; kamera masuk ke goresan | KENAPA DARAHNYA BISA BERHENTI? |
| 5,55 - 8,5 | lensa masuk | Penampang di bawah goresan (kulit di atas, jaringan, pembuluh horizontal, darah kiri -> kanan) | PERBESARAN EDUKATIF |
| 7,7 - 14,4 | "Saat pembuluh masih utuh ... bekuan sembarangan" 7,74 - 14,0 | Endotel utuh; eritrosit koral dan trombosit ungu lewat tanpa menempel | PEMBULUH UTUH; SEBELUM LUKA; ENDOTEL UTUH; ALIRAN KIRI -> KANAN; TANPA BEKUAN SEMBARANGAN |
| 14,5 - 18,4 | "Ketika dinding pembuluh terluka" 14,56; "jaringan di bawah lapisan itu terbuka" 16,32 | Celah pada dinding ATAS pembuluh dan lorong goresan ke jari; sel endotel di sekitar celah terlepas; kolagen subendotel terbuka; darah keluar | DINDING TERLUKA; SUBENDOTEL TERBUKA; DARAH KELUAR |
| 18,5 - 22,3 | "Pembuluh segera menyempit" 18,46 - 21,4 | Lumen menyempit di sekitar luka (panah koral); kebocoran berkurang tetapi belum berhenti | PEMBULUH MENYEMPIT; KEBOCORAN BERKURANG; BELUM BERHENTI |
| 22,3 - 24,7 | "hemostasis primer" 23,32 | Penanda tahap | HEMOSTASIS PRIMER |
| 24,7 - 32,9 | "Faktor von Willebrand membantu trombosit menempel" 24,74 - 28,5; "berubah bentuk, aktif, merekrut" 28,54 - 32,5 | Perbesar tepi luka: rantai vWF pada kolagen, trombosit menempel lewat GPIb, lalu berubah bentuk (tonjolan) dan merekrut trombosit lain | ADHESI -> AKTIVASI; vWF; KOLAGEN; GPIb; TONJOLAN; PERBESARAN: RESEPTOR DAN PROTEIN |
| 32,9 - 38,9 | "saling berikatan membentuk sumbatan awal" 33,02 - 35,3; "cepat terbentuk, tetapi belum cukup kuat" 35,80 - 38,4 | Trombosit teragregasi menjadi sumbatan DI lokasi luka sementara lumen lain tetap mengalir; inset reseptor: fibrinogen (batang biru) menjembatani GPIIb/IIIa; sumbatan bergoyang dan tiga trombosit di tepi lepas | HEMOSTASIS PRIMER; AGREGASI; SUMBATAN AWAL; LUMEN LAIN MASIH MENGALIR; FIBRINOGEN; GPIIb/IIIa; BELUM STABIL |
| 38,96 - 48,6 | "hemostasis sekunder" 39,84; "Rangkaian faktor pembekuan menghasilkan trombin" 41,74 - 44,0; "Trombin mengubah fibrinogen ... benang fibrin" 44,32 - 48,1 | Lensa molekul pada permukaan trombosit aktif (jalur DISEDERHANAKAN): faktor teraktivasi -> Xa/Va -> trombin; trombin memotong fibrinogen larut (biru) menjadi benang fibrin (emas) | HEMOSTASIS SEKUNDER; PERBESARAN MOLEKUL: PERMUKAAN TROMBOSIT; AKTIVASI FAKTOR; Xa / Va; TROMBIN; FIBRINOGEN (LARUT); FIBRIN (BENANG) |
| 48,6 - 54,2 | "Fibrin membentuk jaring ... menahan sel darah" 48,62 - 53,5 | Kembali ke penampang: benang fibrin menjalin sumbatan yang sudah ada; sel darah merah tertahan; sebagian trombosit masih bergabung (tumpang tindih) | JARING FIBRIN; SEL DARAH TERTAHAN; PRIMER + SEKUNDER SALING MENDUKUNG |
| 54,2 - 59,4 | "Setelah pembuluh diperbaiki ..." 54,52 - 58,8 | Tabir WAKTU BERLALU; sel endotel baru menutup celah dan pembuluh melebar kembali; bekuan masih utuh | WAKTU BERLALU; PEMBULUH DIPERBAIKI; ENDOTEL BARU |
| 59,4 - 62,9 | "Sistem fibrinolisis membantu mengurai fibrin" 59,42 - 62,8 | Plasmin memotong benang fibrin bertahap SESUDAH kebocoran tertutup; trombosit ikut menipis | FIBRINOLISIS; PLASMIN |
| 62,3 - 64,5 | (akhir kalimat fibrinolisis; jeda) | Lensa keluar ke jari Raka: goresan memudar bertahap | PULIH BERTAHAP |
| 64,0 - 67,4 | "Mekanisme ini juga menjelaskan pola gangguan perdarahan" 63,96 - 66,9 | Kartu tiga pola (A, B, C) | POLA GANGGUAN PERDARAHAN; POLA UMUM, BUKAN DIAGNOSIS PASTI |
| 67,4 - 74,0 | "Jika trombosit bermasalah ... kulit atau selaput lendir" 67,42 - 73,5 | Model dan sudut yang sama: sedikit trombosit menempel lalu lepas, sumbatan awal tidak terbentuk, darah terus keluar; ikon kulit / selaput lendir | A - TROMBOSIT BERMASALAH; SUMBATAN AWAL GAGAL; DARAH TERUS KELUAR |
| 74,0 - 81,5 | "Jika faktor pembekuan bermasalah ... jaringan yang lebih dalam" 74,12 - 81,5 | Sumbatan trombosit terbentuk tetapi fibrin sedikit dan longgar; darah meresap ke jaringan lebih dalam; ikon jaringan dalam | B - FAKTOR PEMBEKUAN BERMASALAH; SUMBATAN ADA; FIBRIN KURANG; PERDARAHAN MERESAP DALAM |
| 81,5 - 88,3 | "Sebaliknya, pembekuan yang terjadi di dalam pembuluh tanpa cedera ... trombosis" 81,50 - 88,2 | Dinding utuh tanpa luka; bekuan (trombosit + fibrin + eritrosit) tumbuh di dalam lumen; aliran melambat dan terhambat; ikon aliran terhambat | C - TROMBOSIS; TANPA LUKA; BEKUAN DI DALAM PEMBULUH; BUKAN SUMBATAN PENUTUP LUKA |
| 88,0 - 91,5 | (tanpa narasi; hanya musik) | Raka dan jari yang sama; rangkaian muncul berurutan | SATU GORESAN, EMPAT LANGKAH; BATASI KEBOCORAN -> TUTUP DENGAN TROMBOSIT -> KUATKAN DENGAN FIBRIN -> PULIHKAN JARINGAN |
| 91,5 - 107,7 | master outro | Potongan keras ke frame Atlas 3D | (milik master) |
