# Naskah dan storyboard: "Lub-dub: S1, S2, dan bising jantung"
Teks narasi (dari pemesan; audio Google AI Studio asli, seluruhnya naskah edukasi, tanpa kalimat promosi):
> Saat stetoskop ditempelkan ke dada, kita mendengar "lub-dub". Apa yang terjadi di jantung pada masing-masing bunyi itu?
> Dalam satu siklus jantung, darah mengalir dari serambi ke bilik saat bilik sedang terisi. Katup mitral dan trikuspid terbuka untuk memungkinkan aliran itu. Ketika bilik mulai berkontraksi, tekanannya naik. Katup mitral dan trikuspid menutup agar darah tidak kembali ke serambi. Penutupan dan getaran struktur jantung serta darah di sekitarnya menghasilkan bunyi pertama, S1 atau "lub".
> Tekanan bilik kemudian cukup tinggi untuk membuka katup aorta dan pulmonal. Darah dipompa menuju tubuh dan paru-paru.
> Ketika bilik mulai relaksasi, tekanannya turun. Darah sempat cenderung bergerak kembali dari pembuluh besar, sehingga katup aorta dan pulmonal menutup. Getaran pada peristiwa ini menghasilkan bunyi kedua, S2 atau "dub".
> Urutannya penting: S1 menandai awal sistol bilik, sedangkan S2 menandai akhir sistol dan awal diastol. Karena itu, kita dapat mendengar apakah bunyi tambahan terjadi di antara S1 dan S2, atau setelah S2.
> Secara patologis, katup yang menyempit dapat mengganggu aliran maju, sedangkan katup yang bocor memungkinkan aliran balik. Aliran dan getaran yang berubah dapat menghasilkan bising jantung. Namun, satu bunyi tambahan saja belum cukup untuk menetapkan penyakit tertentu; waktu, lokasi, dan pemeriksaan lain tetap diperlukan.

Waktu kata = ASR (`audio/asr.json`; teks takarir mengikuti naskah pemesan). **SATU fase siklus bersama** (`stage/cycle.js`, kunci waktu di `cues.json`, dibuat `tools/build_cues.py`): satu siklus = 0,80 dtk, **S1 saat fase 0**, **S2 saat fase 0,33** (sistol = S1 → S2, diastol = S2 → S1; interval tidak sama panjang). Katup, tekanan (serambi kiri, bilik kiri, aorta; mmHg ilustratif), volume bilik, aliran, getaran, penanda waktu, dan SEMUA bunyi S1/S2 dihitung dari fase itu. **Urutan fase**: S1 (katup AV menutup) → kontraksi isovolumetrik (semua katup tertutup, tekanan bilik naik) → katup aorta/pulmonal terbuka (ejeksi) → aliran balik sesaat → S2 (katup semilunar menutup) → relaksasi isovolumetrik (semua katup tertutup) → katup AV terbuka (pengisian) → kontraksi serambi. **Orientasi tetap**: tampak depan; jantung kanan di kiri layar, jantung kiri di kanan layar (label sekali di 8,3 dtk). Warna darah: kiri merah, kanan biru (kode oksigenasi ilustratif).
**Adegan 2 - 5 dan 7 diperlambat** ("ILUSTRASI DIPERLAMBAT"); adegan 1, 6, dan 8 memakai kecepatan istirahat (±75 per menit, dengan variasi antar denyut). Bunyi tidak diperlambat: S1/S2 selalu pendek dan diputar pada saat penutupan katup selesai.

| Detik | Kata / bunyi | Layar | Teks layar |
|---|---|---|---|
| 0,0 | "Saat stetoskop ditempelkan ke dada" | Frame pertama: Raka sudah menempelkan stetoskop ke dada; S1/S2 pertama berbunyi (S1 0,20 dtk); tag LUB / DUB menyala tepat pada bunyi (pasangan jelas di jeda narasi 1,8 - 2,1 dan 4,2 - 4,5) | **APA YANG BUNYI "LUB-DUB"?** (0,3 - 7,3) |
| 5,6 - 7,9 | "Apa yang terjadi di jantung pada masing-masing bunyi itu?" | Kamera masuk dari kepala stetoskop; lensa membuka ke model jantung yang sedang berdenyut (6,9 - 7,9); kilat putih saat peralihan ke gerak lambat | |
| 8,1 | "Dalam satu siklus jantung, darah mengalir dari serambi ke bilik saat bilik sedang terisi" | Jantung tampak depan; label orientasi KANAN/KIRI, SERAMBI, BILIK; katup AV terbuka, darah mengalir ke bilik; batang tekanan: SERAMBI > BILIK | PENGISIAN: SERAMBI MENGALIRKAN DARAH KE BILIK · TAMPAK DEPAN |
| 14,18 | "Katup mitral dan trikuspid terbuka" | Sorot berurutan: MITRAL (14,44) lalu TRIKUSPID (15,02) | KATUP AV TERBUKA |
| 18,38 | "Ketika bilik mulai berkontraksi, tekanannya naik" | Panah gaya kontraksi; batang BILIK naik | BILIK BERKONTRAKSI: TEKANAN NAIK |
| 21,5 - 25,1 | "Katup mitral dan trikuspid menutup agar darah tidak kembali ke serambi" | Daun katup AV merapat perlahan, korda menegang; batang: BILIK MULAI > SERAMBI | KATUP AV MENUTUP |
| **25,10** | (jeda narasi) **S1** | Penutupan selesai: **S1 berbunyi**; gelombang getaran menyebar halus dari kedua katup AV (bukan "pintu bertabrakan") | **S1 — AWAL SISTOL** (25,12 - 33,0) · GETARAN MENYEBAR |
| 25,68 - 35,8 | "Penutupan dan getaran ... menghasilkan bunyi pertama" | Semua katup sesaat tertutup; tekanan bilik naik (batang); ejeksi BELUM mulai | SEMUA KATUP SESAAT TERTUTUP |
| 33,14 | "Tekanan bilik kemudian cukup tinggi untuk membuka katup aorta dan pulmonal" | Batang BILIK melampaui AORTA → katup aorta dan pulmonal membuka (35,9) | TEKANAN BILIK > PEMBULUH KELUAR → **EJEKSI** · KATUP AORTA · KATUP PULMONAL · KATUP AV TETAP TERTUTUP |
| 37,7 | "Darah dipompa menuju tubuh dan paru-paru" | Darah keluar lewat aorta (kiri/merah) dan arteri pulmonal (kanan/biru); bilik mengecil | |
| 40,82 | "Ketika bilik mulai relaksasi, tekanannya turun" | Batang BILIK turun | BILIK RELAKSASI: TEKANAN TURUN |
| 44,28 | "Darah sempat cenderung bergerak kembali dari pembuluh besar" | Partikel arah balik di pangkal aorta/arteri pulmonal; batang AORTA > BILIK | ALIRAN BALIK SESAAT → KATUP MENUTUP |
| 47,2 - 49,45 | "sehingga katup aorta dan pulmonal menutup" | Daun katup semilunar merapat | |
| **49,45** | (jeda narasi) **S2** | Penutupan selesai: **S2 berbunyi**; gelombang getaran dari katup aorta dan pulmonal | **S2 — AWAL DIASTOL** (49,47 - 52,6) |
| 52,6 | "Kemudian bilik relaksasi dan terisi kembali" | Katup AV membuka kembali; pengisian | BILIK TERISI KEMBALI |
| 54,3 - 69,2 | "Urutannya penting: S1 menandai awal sistol ... S2 menandai akhir sistol dan awal diastol" | **Kecepatan istirahat**, dua siklus normal (pasangan S1/S2 jelas di jeda 54,4 dan 68,8); garis waktu S1 → SISTOL → S2 → DIASTOL → S1; tiap bunyi menyalakan penanda waktu dan katup terkait (S1: TV + MV; S2: PV + AoV); S1–S2 ≠ S2–S1 | S1 → SISTOL → S2 → DIASTOL → S1 · KECEPATAN ISTIRAHAT |
| 62,7 | "kita dapat mendengar apakah bunyi tambahan terjadi di antara S1 dan S2, atau setelah S2" | Jendela sistol dan diastol pada garis waktu (tanpa bunyi tambahan apa pun) | BUNYI TAMBAHAN: ANTARA S1–S2 ATAU SETELAH S2 |
| 69,2 | "Secara patologis" | **A. Katup normal** (model dan skala sama): bukaan memadai, aliran terarah | A. KATUP NORMAL: BUKAAN MEMADAI |
| 70,7 | "katup yang menyempit dapat mengganggu aliran maju" | **B. CONTOH stenosis katup aorta**: bukaan sempit, daun kaku, jet cepat dan turbulen saat ejeksi; garis waktu: bising ejeksi di TENGAH sistol | B. CONTOH: STENOSIS KATUP AORTA · BUKAAN SEMPIT · JET CEPAT + TURBULEN |
| 73,35 | "katup yang bocor memungkinkan aliran balik" | **C. CONTOH regurgitasi mitral**: katup tidak menutup rapat; aliran balik bilik kiri → serambi kiri SAAT SISTOL; garis waktu: bising holosistolik (sepanjang sistol) | C. CONTOH: REGURGITASI KATUP MITRAL · KATUP TIDAK MENUTUP RAPAT · ALIRAN BALIK KE SERAMBI SAAT SISTOL |
| 76,6 | "Aliran dan getaran yang berubah dapat menghasilkan bising jantung" | Contoh C berlanjut dengan aliran turbulen (tanpa suara murmur) | ALIRAN + GETARAN BERUBAH → BISING JANTUNG |
| 79,9 | "Namun, satu bunyi tambahan saja belum cukup untuk menetapkan penyakit tertentu" | Kembali ke model normal | SATU BUNYI TAMBAHAN BELUM CUKUP UNTUK DIAGNOSIS |
| 84,2 - 84,9 | | Lensa kembali ke Raka | |
| 85,36 | "waktu, lokasi, dan pemeriksaan lain tetap diperlukan" | Raka mendengarkan lagi; model jantung kecil menyalakan katup terkait setiap S1/S2 (S1: AV, S2: semilunar) dan garis waktu | WAKTU · LOKASI · PEMERIKSAAN LAIN |
| 89,3 - 91,1 | (ekor senyap) | Dua pasangan S1/S2 terakhir; audio edukasi berakhir bersih | |
| 91,1 - 107,3 | master outro | Frame pertama master langsung; tidak ada logo/CTA buatan | milik master |
