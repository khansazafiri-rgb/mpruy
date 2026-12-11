# Skimming dan latihan satu halaman

Skimming ada di dalam masing-masing mata kuliah (ubin **Skimming** di halaman mata kuliah), di balik gerbang akses FK UNAIR yang sama.

| Mata kuliah | Rute | Soal |
| --- | --- | ---: |
| Patologi Anatomi | `/catatan-pa/patologi-anatomi/skimming` | 460 |
| Patologi Anatomi · Ujian Praktikum | `/catatan-pa/patologi-anatomi/skimming/praktikum` | 156 |
| Patologi Klinik | `/catatan-pa/patologi-klinik/skimming` | 529 |
| Farmakologi (pilih ujian) | `/catatan-pa/farmakologi/skimming` | - |
| Farmakologi UTB | `/catatan-pa/farmakologi/skimming/utb` | 591 |
| Farmakologi UAB | `/catatan-pa/farmakologi/skimming/uab` | 545 |

PA dan PK langsung membuka paketnya. Farmakologi punya satu layar pilihan UTB/UAB; tidak ada daftar gabungan. Alamat sementara `/catatan-pa/skimming/...` (PR #350) dialihkan ke rute di atas. Data per paket (`/api/medcoel/catatan/{mk}/skimming/{paket}`): `pa`/`pk` memakai `semua`; `fk` memakai `utb` atau `uab`.

### Paket Ujian Praktikum PA (`praktikum`)

Kumpulan soal ujian praktikum Patologi Anatomi dengan foto lesi: Clavicle 2021 (60 soal, kunci dari opsi yang di-stabilo di PDF), Neuron UAB 2025 (74 sub-soal dari 25 kasus; PDF aslinya tanpa kunci dan banyak opsi hilang, jadi opsi kosong dan kuncinya dilengkapi Claude mengikuti pola Clavicle), dan P2–P6 (22 soal). Data: `content/catatan-pa/skimming/praktikum.json` (id berawalan `prak-`; `CL-`/`NE-`/`P2-…` di kolom `code`); foto: `content/catatan-pa/assets/ujian-praktikum/*.webp` lewat jalur `/aset/` yang sama. Soal dengan lebih dari satu foto memakai `images[]`. Ubin "Ujian praktikum" ada di halaman Patologi Anatomi.

Catatan kualitas: `prak-c34` dan `prak-c48` berstatus `meragukan` (kunci PDF diragukan; tidak dihitung benar/salah). Delapan soal lain membawa `note` "perlu dicek ke dosen". Opsi buatan Claude disebut di pembahasan soalnya. Opsi kunci tidak boleh satu-satunya yang berkurung (dites).

Each packet renders all matching questions in one document. Practice mode reveals feedback and explanation immediately on selection. Skimming mode reveals all keys, with optional explanations and compact display. Search, topic/source/status filters, bookmarks, and per-question retries are available. Reset requires an inline confirmation and affects only the current packet.

Progress is stored in this browser and separated by account ID and packet ID. It does not change existing server-side chapter progress. Restricted storage leaves the current session usable and displays a persistence notice.

## Content and provenance

The three supplied HTML files contribute all 460 PA, 427 PK, and 1,000 Farmakologi entries, including duplicate-source pharmacology entries and the N85 question whose diagram is missing. Original pharmacology codes A–L belong to UTB; M–V belong to UAB. Reusing an explanation from another chapter never changes the exam classification.

The supplied three-page PK PDF was extracted column by column with PDFKit. All 883 question entries across 32 columns are represented in `pdfCoverage` and linked to their displayed question. The 427 original HTML questions are the base of the packet: they stay first, keep their numbering and their keys. A tabulation question is added only when the same question is not already there. Matching is by meaning, not exact text: the same stem with reworded wording or reshuffled options counts as the same question, and the tabulation entry is folded into the HTML question (its source label is added, its coverage row points to it). Repetitions of one question across several exam files are folded into a single entry as well. This leaves 102 genuinely new tabulation questions (numbers 428-529), so the packet has 529 questions, not 852. A few tabulation entries that were off-topic, ill-formed or missing their figure were dropped; their `pdfCoverage` rows have `questionId: null`. Where the tabulation offers a different key or different options for a question the HTML bank already has (for example the manual leukocyte dilution, `HbA1c` false-low causes, `HIV` routine diagnosis), the HTML version is kept.

Explanations combine the supplied rationales, existing repository chapter content, and question-specific editorial paragraphs. Provenance and key status are retained on every entry. Additional PDF keys are inferred rather than presented as official keys. Ambiguous keys, unavailable answer combinations, missing essential images, and selected outdated clinical premises are excluded from right/wrong scoring. Existing chapter question files are unchanged.

Focused references are attached to relevant questions: CDC for typhoid/gonorrhea/syphilis, WHO for TB and malaria, NIDDK for cystatin C, NGSP for HbA1c, and KDIGO for AKI. This is a learning-bank update, not a complete independent clinical audit of every inherited question.

## Access and deployment

Question snapshots stay under private PocketBase content directories, not `apps/web/public`. The new route `/api/medcoel/catatan/{mk}/skimming/{paket}` uses the existing `pa.handle` authorization wrapper, private caching, and `Vary: Authorization`. A fixed subject/packet allowlist prevents path traversal. Existing protected image endpoints serve question figures.

Deploy both the web build and the updated PocketBase hooks/content. No database migration is required. A GitHub push alone does not update the running website.

## Paket UNER (pemberitahuan akses eksklusif)

Untuk akun mahasiswa FK Universitas Airlangga **semester 3**, setelah tutorial dilewati atau selesai muncul kartu "Kamu dapat akses eksklusif!" (Paket UNER), lalu dua langkah: apa isinya dan cara membukanya (Kampusmu → Akses eksklusif kampusmu → mata kuliah → Skimming). Tombol "Buka sekarang" membawa ke Kampusmu. Hanya tampil sekali per akun (`localStorage` `medcoel.uner.v1.<id>`). Syarat: peran pengguna, `semester = 3`, dan `catatan-pa/akses` OK (server yang memutuskan kampus/prodi); bukan di halaman tutorial/ujian. Kode: `features/onboarding/UnerNotice.jsx`, dipasang di `TutorialGate.jsx`. Untuk membatasi hanya ke semester lain, ubah `UNER_SEMESTER`.

## Bahasa Indonesia / English

Skimming (soal, opsi, kunci, pembahasan) dan seluruh paket eksklusif bisa diganti ke English lewat tombol **ID | EN**. Terjemahan berupa berkas `*.en.json` di samping sumber; `?lang=en` pada endpoint memuatnya. Rincian, cara membuat ulang terjemahan, dan batasannya: [PAKET_UNER_BAHASA.md](PAKET_UNER_BAHASA.md).

## Validation

```sh
node --test apps/web/src/features/catatan-pa/skimmingCore.test.mjs apps/pocketbase/test/skimming.test.mjs
npm run test:skimming --prefix apps/pocketbase   # tes HTTP: 401/403/404, allowlist, jumlah soal
```

Uji browser (Chromium, 390 px dan 1280 px): jumlah soal tiap paket, UTB dan UAB terpisah, Coba jawab (kunci + alasan, tersimpan setelah muat ulang), filter/cari/tandai/Ulangi paket, mode Skimming (kunci dan alasan semua, tampilan ringkas), gambar PA, tanpa scroll horizontal dan tanpa galat konsol; pemberitahuan UNER muncul hanya untuk FK UNAIR semester 3 (tidak untuk semester lain atau kampus lain).

## Kunci final, tanpa label "perlu ditinjau"

Semua kunci di lima paket (PA, praktikum PA, PK, Farmakologi UTB, UAB) sudah ditetapkan. Tidak ada soal berstatus `meragukan` atau `belum-dipastikan`, tidak ada `note` penelaah, dan UI Skimming tidak lagi menampilkan peringatan, filter, atau hitungan "kunci perlu ditinjau". Aturan yang dipakai:

- Kunci dari pengguna dipertahankan selama masih bisa dipertanggungjawabkan secara ilmiah; diganti hanya bila jelas keliru (misalnya kunci KB suntik pada pasien TB, malaria trimester 2, enterobiasis).
- Soal yang pernyataan atau pilihannya terpotong, kosong, atau saling bertentangan diperbaiki seperlunya agar tepat satu jawaban benar (misalnya pernyataan ke-2 yang kosong, opsi ganda yang sama-sama benar, stem "segera" yang seharusnya "lambat").
- Soal tanpa pilihan di sumber diberi pilihan yang direkonstruksi, atau (untuk soal isian) bidang `answerText` yang ditampilkan sebagai "Jawaban: ...".
- Soal yang bergantung pada gambar atau tabel yang tidak ada dikeluarkan (FK UAB N29, N40, N41, N85, P27), sehingga UAB berisi 404 soal.
- `status` soal yang kuncinya ditetapkan ulang menjadi `disimpulkan` (hanya penanda data; tidak ada lencana di UI).
- Terjemahan Inggris yang sumbernya berubah dihapus dari overlay `.en.json`; tampilan Inggris untuk soal itu jatuh kembali ke bahasa Indonesia sampai diterjemahkan ulang.


## Tambahan UAB dari "Tabulasi Farmakologi UAB 2026" (Google Sheet)

Sheet tabulasi UAB (11 kolom topik, 745 soal tanpa kunci; sumber: UAB 1 Farmakologi 2016-2021, Neuron, Cranium, Sternum, Oculus, dan tambahan Salah Arsir) dibandingkan dengan paket UAB dan UTB yang sudah ada. Paket lama tidak diubah; hanya soal yang belum ada ditambahkan di akhir paket UAB (nomor 1001 dan seterusnya), sehingga UAB menjadi 595 soal (404 + 191); setelah pembersihan duplikat di bawah menjadi 545.

- 745 soal sheet digabung per topik menjadi 486 soal unik (parafrase dalam sheet disatukan; `frequency` = jumlah kemunculan).
- Yang sudah punya padanan di skimming (UAB maupun UTB) tidak ditambahkan lagi. Soal yang sama pokok tetapi beda sudut pandang atau beda pilihan tetap dimasukkan.
- Soal cacat sumber (pilihan tidak lengkap, dua pernyataan salah, tidak ada pilihan yang cocok) dikeluarkan, bukan ditebak.
- Sheet tidak menyediakan kunci, jadi seluruh kunci dan pembahasan disimpulkan dari konsep (`status: disimpulkan`, sumber berjenis `pdf` berlabel "Tabulasi Farmakologi UAB 2026 · topik · berkas").
- Urutan opsi diacak untuk soal pilihan lepas (bukan soal bertingkat "(1)(2)(3)" atau "semua benar") agar kunci tidak menumpuk di opsi A.
- Kelompok baru: W Antitrombotik, Hemostatik & Dislipidemia (21), X Histamin, Serotonin & Ergot (14), Y NSAID & Gout (23), Z Toksikologi (13). Tambahan di kelompok lama: M 12, N 19, O 10, P 38, Q 26, R 3, U 12.
- Soal latihan per bab (`content/soal`) tidak ditambah; hanya Skimming.
- Overlay Inggris tidak ada untuk soal baru (jatuh kembali ke bahasa Indonesia).

## Pembersihan soal ganda (UAB)

Soal yang sama muncul dua sampai empat kali karena berasal dari beberapa tahun atau berkas sumber (misalnya Cefuroxime pasca-pneumonia 4×, Pak Gendut/azithromycin 3×, antiemetik dopamin 2×). Di Skimming UAB 45 kelompok soal kembar digabung menjadi satu soal (50 salinan dihapus), jadi UAB 595 → **545 soal**. Soal yang memakai kasus sama tetapi menanyakan hal lain (kunci berbeda, misalnya Pak Gendut "Macrolides" vs "Azithromycin", kejang anak "Diazepam" vs "Rektal") dipertahankan.

- Salinan dengan kode terkecil dipertahankan (kecuali bila salinan lain ejaannya benar: N67, O89, S21); `frequency` memakai nilai terbesar.
- Soal latihan per bab (`content/soal`) yang kembar ikut dihapus (24 soal, 846 → 822), nomornya dicabut dari daftar `soal` bagian terkait, dan overlay Inggris `*.en.json` disesuaikan urutannya. Kemajuan pengguna pada soal yang dihapus tidak terbawa.
- Skimming UTB belum dibersihkan (lihat laporan terpisah).
