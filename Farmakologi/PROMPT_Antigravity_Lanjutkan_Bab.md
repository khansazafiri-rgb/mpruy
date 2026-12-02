# PROMPT ANTIGRAVITY: Catatan Farmakologi (UTB + UAB), perintah "Lanjutkan"

> **Cara pakai**: buka Antigravity di folder `/Users/kons/Desktop/Farmakologi/` lalu ketik cukup:
> `Baca PROMPT_Antigravity_Lanjutkan_Bab.md. Lanjutkan.`
> Variasi: `Lanjutkan 2 bab` · `Kerjakan bab: obat-endokrin` · `Lanjutkan UTB` (hanya bab UTB).

---

## 0. PERINTAH "LANJUTKAN" (baca ini dulu)

Saat pengguna menulis **"Lanjutkan"**:
1. Baca `catatan-interaktif/STATUS_BAB.md`. Ambil **3 bab berstatus `siap` dari atas ke bawah** (atau jumlah yang diminta). Urutan tabel = **UAB dulu** (ujian berikutnya), lalu UTB; di dalam tiap ujian soal terbanyak dulu.
2. Kerjakan **satu per satu, berurutan**, dengan alur bagian 4. Setelah **setiap** bab: build harus lolos, lalu perbarui `STATUS_BAB.md` (status jadi `jadi`, tambah satu baris Riwayat) dan `LAPORAN.md` (satu blok pendek).
3. **Berhenti dan laporkan** bila: tiga bab selesai; ada bab yang build-nya tidak bisa kamu bereskan; atau tidak ada lagi bab `siap`. Jangan mengerjakan bab berstatus `butuh-...`.
4. Laporan akhir **singkat** (maks. 15 baris): tiap bab → jumlah bagian, gambar, soal terpetakan, daftar ⚠️; lalu bab berikutnya yang `siap`.

Kamu hanya mengedit `content/bab-NN-<id>/bab.md`, `STATUS_BAB.md`, dan `LAPORAN.md`. File lain dihasilkan otomatis (bagian 2).

## 1. KONTEKS

Pengguna: mahasiswa kedokteran FK UNAIR (kelas IUP) yang dasarnya belum kuat. Proyek ini = **Catatan Farmakologi Interaktif**, kembaran proyek Catatan Patologi Klinik (`/Users/kons/Desktop/Patologi Klinis/`) dan Patologi Anatomi (`/Users/kons/Desktop/Patologi anatomi/`). Tujuan tiap bab: **lengkap** (semua slide dosen tercakup), **dari nol** (istilah dasar dan sebab-akibat, *kenapa* bukan cuma *apa*), **bergambar**, dan **mencakup semua soal tabulasi bab itu**. Bahasa Indonesia yang hangat; nama obat dan istilah medis tetap Inggris.

**Dua ujian** (bab-bab dibedakan di aplikasi):
- **UTB** (12 bab, No 1-12): ujian yang SUDAH dilaksanakan. Materinya = kolom `Tabulasi Farmakologi UTB 2026.xlsx`. Catatan tetap dibuat untuk teman yang mengulang.
- **UAB** (10 bab, No 13-22): ujian berikutnya. Materinya = kolom `Tabulasi UAB faramako.xlsx` (soal tahun lalu, masih "bersih"). **Prioritas utama.**
Sumber soal dan kunci: `skimming_cepat_tabulasi_farmakologi_utb_2026.html` (memuat kedua tabulasi; 1000 entri, 850 soal unik setelah duplikat antar-tahun digabung). **Satu bab pilot sudah jadi: `content/bab-12-perihal-obat/bab.md`**: baca dulu sebagai contoh bentuk, gaya, dan cara menulis `@dicek` bila kunci soal bertentangan dengan slide. Contoh bab panjang: `/Users/kons/Desktop/Patologi Klinis/catatan-interaktif/content/bab-04-koagulasi-fibrinolisis/bab.md` dan `/Users/kons/Desktop/Patologi anatomi/catatan-interaktif/content/bab-13-breast/bab.md` (tiru kedalamannya).

**Ciri khas Farmakologi** (ikuti):
- Banyak **nama obat, golongan, mekanisme, efek samping, kontraindikasi, interaksi, dosis**. Salin **akurat**; sajikan sebagai **tabel** (golongan | obat | mekanisme | indikasi | efek samping/kontraindikasi). Periksa dua kali.
- Soal berbentuk **kasus klinis** (pasien → obat/efek samping/mekanisme). Tiap bagian yang relevan beri `@kotak klinis:` atau `@kotak ujian:` berisi **cara menalar** dari kasus ke jawaban.
- **Kunci soal TIDAK punya pembahasan** (hanya huruf kunci + teks jawaban). Alasan kenapa kunci benar dan pengecoh salah harus kamu tulis di `@kotak ujian`, berdasarkan slide. Bila slide tidak mendukung kunci → `@dicek` (bagian 6 aturan 10).
- Tidak ada praktikum foto-preparat. Gambar = slide dosen (struktur kimia, skema jalur, kurva, tabel, algoritma).

## 2. FOLDER

```
Farmakologi/
  *.pdf / *.pptx / *.ppsx                ← berkas dosen asli (PPT sudah dibuatkan PDF rekonstruksi di sampingnya)
  pdf-per-bab/NN-<id>.pdf                ← PDF GABUNGAN per bab (dipakai bab.md); PETA_SLIDE.md = peta halaman -> berkas asal
  catatan-interaktif/
    STATUS_BAB.md                        ← daftar bab dan status (BACA & PERBARUI)
    LAPORAN.md                           ← laporan (PERBARUI)
    content/bab-NN-<id>/bab.md           ← YANG KAMU TULIS (satu file per bab; NN = kolom No di STATUS_BAB)
    content/soal/NN-<id>.json            ← soal per bab (SUDAH ADA; jangan diubah). Sudah di-QC kuncinya: field status_kunci + qcKunci
    content/soal/QC_KUNCI_LAPORAN.md     ← hasil QC kunci 850 soal (baca bagian bab yang kamu kerjakan)
    _ekstrak/<id>/teks-slide.md          ← TEKS TIAP SLIDE bab itu (baca ini, bukan PDF mentah)
    _ekstrak/gambar-ppt/<slug>/          ← SEMUA PPT sudah diubah jadi gambar: slide-001.png... (render tiap slide), media/ (gambar asli dalam slide), sheet-NN.png (lembar kontak)
    sumber/gambar-soal-utb/              ← gambar asli soal bergambar dari Excel UTB (+ INDEKS.json)
    build/bab_daftar.py                  ← daftar 22 bab (id, ujian, kolom, sumber); jangan diubah
    build/chapter.py · build.py          ← bab.md → JSON + gambar WebP → index.html (+validasi)
    build/lihat_slide.py                 ← lembar kontak slide (melihat slide sebagai gambar)
    build/tampil_soal.py · cari_slide.py ← cetak soal bab · cari kata di teks slide
    assets/<id>/                         ← gambar bab (otomatis)
```
**Jangan edit**: `.json` di `content/bab-*/`, `index.html`, `publish/`, `build/*.py`, `build/app.js`, `build/app.css`, `content/soal/*.json`. Bila `build.py` menurutmu salah, laporkan; jangan memperbaikinya sendiri.

### 2.1 Tentang sumber (PENTING)
- Banyak PPT dosen berbentuk `.pptx`/`.ppsx`. PDF-nya = **rekonstruksi Python** (`build/ppt_tools.py`): teks, tabel, grafik, dan gambar ada; **warna/latar tidak dirender**; gambar WMF/EMF muncul sebagai `[gambar WMF]` (tulis `@dicek` bila slide penting). Untuk melihat slide-nya sebagai gambar: `_ekstrak/gambar-ppt/<slug>/slide-NNN.png` atau `lihat_slide.py`.
- **PDF gambar tanpa teks**: AKRP Antihipertensi, AKRP Antiangina/HF/Antiaritmia, PK AKRP (di bab 1 dan 4), Rational Drug Use (bab 10), dan Antihistamin (bab 5). Teks-slide kosong; **lihat sebagai gambar** (`lihat_slide.py <id> <halaman>`, `--dpi=110` untuk teks kecil), tulis ulang isinya, beri `⚠️ dibaca dari gambar`. Handout 2 slide/halaman sudah dipecah menjadi 1 slide/halaman di `pdf-per-bab/`.
- `pdf-per-bab/NN-<id>.pdf` menggabungkan beberapa berkas; **nomor halaman PDF = nomor slide bab itu**. Pemetaan ke berkas asal: `pdf-per-bab/PETA_SLIDE.md` (sebut berkas/slide asli di caption bila perlu).
- Bab yang berbagi satu sumber: bab 2 dan 19 (interaksi obat), bab 6 dan 15 (antibiotik). **Jangan menulis teori yang sama dua kali**: di bab kedua ringkas dan `@tautan` ke bab pertama, tetapi tetap petakan SEMUA soal bab itu ke bagian di bab itu.
- Bila pengguna kemudian mengganti PDF dengan hasil ekspor PowerPoint/Keynote asli, pakai saja.

## 3. PERSIAPAN (cek dulu, jangan ulang bila sudah ada)

```bash
cd "/Users/kons/Desktop/Farmakologi/catatan-interaktif"
PY=build/.venv/bin/python
$PY -c "import fitz,PIL,openpyxl;print('ok')"     # venv sudah ada; bila gagal: python3 -m venv build/.venv && build/.venv/bin/pip install pymupdf pillow openpyxl python-pptx olefile fonttools
python3 build/build.py | head -5                  # baseline: "error": []
```

## 4. ALUR SATU BAB

1. **Baca teks slide**: `_ekstrak/<id>/teks-slide.md` (jangan menempel PDF mentah ke chat). Halaman bertanda `(⚠️ teks sedikit...)` = slide gambar: **lihat sebagai gambar**:
   ```bash
   $PY build/lihat_slide.py <id> 2-9 14        # lembar kontak → _ekstrak/_lihat/<id>-1.png (buka dengan tool baca gambar)
   $PY build/lihat_slide.py <id> 14 --dpi=110  # satu slide agar teks kecil terbaca
   ```
2. **Ambil soal bab itu**: `$PY build/tampil_soal.py <id>` (nomor, tipe, stem, opsi, kunci). Perhatikan field `status_kunci`, `catatanSoal`, `freq` (berapa kali soal muncul di tabulasi), dan `gambar` di `content/soal/NN-<id>.json`.
3. **Petakan setiap soal ke satu bagian** lewat `q=` di baris `##`. **Nomor soal = `nomorAsli` di bab itu** (nomor tabulasi; unik per bab, bukan global). **Semua soal bab itu wajib terpetakan.** Konsep yang ditanya soal tetapi tidak ada di slide tetap ditulis, diberi `@dicek ⚠️ Dari soal tabulasi/textbook (bukan slide)`.
4. **Tulis `content/bab-NN-<id>/bab.md`** (sintaks bagian 5). Header persis: `pdf=` = kolom PDF di STATUS_BAB; `total=` = kolom **Slide wajib**; `kolom=` = nama kolom tabulasi (`build/bab_daftar.py`, field `kolom`).
5. **Jalankan**:
   ```bash
   $PY build/chapter.py content/bab-NN-<id>      # bab.md → JSON + gambar
   python3 build/build.py                        # validasi + index.html
   ```
   Harus: `"error": []` dan `belumTercakup: []` untuk bab itu. Tautan hanya ke id bab di `bab_daftar.py`; `bab#bagian` hanya bila bab itu sudah jadi dan bagiannya ada, selain itu tautkan ke bab saja.
6. **Periksa gambar**: `ls assets/<id>/` lalu lembar kontak dari `assets/<id>/*.webp` dan LIHAT. **Hapus `@img`** bila slide hanya teks, crop memuat potongan teks/dekorasi, atau tidak kamu lihat jelasnya. Perbaiki crop dengan `@img <slide>:x0,y0,x1,y1` (pecahan 0-1 dari halaman).
7. **Uji browser** (opsional tapi diharapkan): sajikan `catatan-interaktif/` lewat server statis lokal; buka `index.html#bab-<id>`. Pastikan bagian, tabel, gambar tampil, tanpa galat konsol, tanpa scroll horizontal di 390 px, dan halaman **Latihan soal** bab itu menampilkan **semua** soalnya.
8. Perbarui `STATUS_BAB.md` dan `LAPORAN.md` (blok pendek: bagian, gambar, soal terpetakan, ⚠️).

## 5. BAB TANPA SLIDE DOSEN (kolom Slide wajib = 0, atau slide tidak mencakup soal)

Bab 13 (GIT), 18 (antikanker), 20 (farmakoekonomik), 21 (farmakoimunologi), 22 (GTAU) **tidak punya slide dosen**; bab 14, 15, 16, 19 punya slide **dan** halaman buku tambahan; bab 6 dan 2 punya soal yang menyentuh topik di luar slide.
- Sumber bab tanpa slide = **buku Katzung & Trevor Basic & Clinical Pharmacology 14e** (potongan bab ada di `pdf-per-bab/NN-<id>.pdf`; peta di `PETA_SLIDE.md`). Header `total=0`; semua halaman buku boleh dipakai di `s=` sebagai rujukan (tidak wajib semua tercakup). Fokus: **semua soal bab itu** + konteks dari-nol yang dibutuhkan untuk memahaminya. Jangan menyalin seluruh bab buku.
- **Setiap bagian yang bersumber dari buku atau dari soal saja wajib memuat `@dicek ⚠️ Dari buku Katzung 14e hal. X (bukan slide dosen)`** (atau `Dari soal tabulasi + pengetahuan farmakologi baku (tidak ada di slide maupun di buku)` untuk bab 20). Dosen mungkin mengajarkan hal berbeda; sampaikan itu di `@kotak ujian`.
- Bab 20 (farmakoekonomik) tidak punya sumber berkas sama sekali: tulis ringkas dari soal (CUA, QALY/DALY, extended dominance) + pengetahuan baku, semua ⚠️, dan di laporan akhir sebut "butuh slide dosen".
- Bila bab tanpa slide terlalu tidak pasti untuk ditulis jujur, **lewati dan laporkan** (bagian 8). Dilarang mengarang.

## 6. SINTAKS `bab.md` (satu baris = satu perintah)

```
# id=<id> | no=<No> | judul=<judul> | judulId=<Indonesia> | pdf=<path PDF persis seperti di STATUS_BAB> | total=<Slide wajib> | skip=1:judul;2:daftar topik | kolom=<nama kolom tabulasi> [| layout=2up]
@pembuka <idBagianJawaban> | <kasus pembuka yang membuat penasaran, 2-3 kalimat>

## <idBagian> | <Judul bagian> | s=3-7,9 | q=72,73        ← s=halaman/slide tercakup, q=nomor soal (nomorAsli) di bab ini
? pemicu rasa penasaran (1 kalimat tanya)
~ paragraf "Dari nol": definisi dasar, fisiologi normal yang relevan, 1 analogi      ← HARUS sebelum isi lain
(baris biasa = isi utama, markdown: **tebal**, *miring*, "- " daftar, "### " sub-judul)
@img <slide> | caption | lihat      atau  @img <slide>:x0,y0,x1,y1 | caption | lihat
@rantai                            ← rantai sebab-akibat bertahap (MEKANISME kerja obat / patofisiologi efek samping)
- langkah awal | kenapa
- pertanyaan pemancing ?? langkah berikutnya | kenapa
@tabel Judul                       ← baris 1 = header, kolom dipisah " | "
a | b | c
@kotak ujian: teks                 (jenis: intuisi | mikroskop | klinis | ujian | cek)
@r poin ringkas                    (2-5 per bagian)
@cek pertanyaan || jawaban         (1-2 per bagian)
@kartu depan || belakang           (2-3 per bagian)
@g kunci-kecil | Istilah | arti    (istilah baru → tooltip otomatis)
@tautan bab-id, bab-id#bagian-id
@dicek teks perlu diverifikasi
```

**Jebakan sintaks yang pernah menimbulkan error**
- `~` hanya untuk lapisan "Dari nol" di **awal** bagian; `~` setelah isi utama dianggap isi utama.
- Baris tabel harus berisi ` | ` dan **tidak boleh diawali `@`**; jangan taruh `|` di dalam sel. Tabel selesai di baris pertama yang bukan baris tabel.
- Jangan `@img` untuk slide yang hanya teks: hasilnya gambar kosong.
- `@tautan` ke bagian **bab yang sama** ditulis lengkap: `id-bab#id-bagian`.
- Id bagian huruf kecil + tanda hubung; id bab persis seperti di `bab_daftar.py`. Tulis `@dicek` (bukan `⚠️` polos) agar peringatan terkumpul di laporan.
- `s=` memakai nomor halaman PDF bab itu (`pdf-per-bab/...`), bukan nomor slide asli.

## 7. ATURAN ISI

1. **Lengkap**: setiap slide wajib masuk `s=` suatu bagian, kecuali yang di-`skip` (judul, daftar topik, referensi, penutup, duplikat). Tabel/daftar di slide tetap jadi **tabel/daftar**. Nama obat, golongan, angka, dosis, interval, klasifikasi disalin akurat.
2. **Dari nol**: tiap bagian dibuka `?` dan `~` (apa itu, istilah kunci, analogi). Jelaskan *kenapa*: **mekanisme kerja → efek terapi → efek samping → kontraindikasi** dengan `@rantai`. Ingat pola ujian: nama obat → golongan → mekanisme → efek samping khas.
3. **Soal**: penekanan 🔴🟡🟢 dihitung otomatis relatif terhadap rata-rata bab, jadi pemetaan `q=` harus jujur. Kunci sudah ada (tanpa pembahasan) dan sudah di-QC (`status_kunci`, `qcKunci.catatan`, `qcKunci.usulan`); jangan diubah. Rangkum pola soal di `@kotak ujian`. Soal `status_kunci` = `meragukan` atau bertipe `short` (kunci teks bebas, pilihan tidak lengkap): sebut di `@dicek`.
4. **Format soal Farmakologi**: banyak soal **kasus klinis** (cari obat/mekanisme/efek samping) dan soal **"(1)(2)(3)(4)"** dengan pilihan berupa kombinasi nomor (mis. `(1), (3)`). Untuk tipe `1234` nilai tiap pernyataan satu per satu dulu, baru cocokkan dengan kombinasi di pilihan. Untuk tipe `sebab_akibat` jelaskan hubungan pernyataan dan alasan.
5. **Kejujuran**: konsep dari soal yang tidak ada di slide → `@dicek ⚠️ Dari soal tabulasi/textbook (bukan slide)`. Slide dibaca dari gambar → `⚠️ dibaca dari gambar`. **Dilarang mengarang** nama obat, dosis, angka, studi, gambar, atau kunci. **Dilarang** mengambil gambar dari internet. Jangan mengutip sumber (judul buku, tahun) yang tidak ada di slide atau di buku yang kamu baca.
6. **Gambar** hanya dari slide dosen (atau halaman buku Katzung di `pdf-per-bab` untuk bab tanpa slide, dengan caption menyebut "Katzung 14e hal ..."). Caption bermakna, **hanya menyebut apa yang benar-benar tampak**; kamu harus sudah melihatnya. Jangan pasang gambar yang tidak kamu lihat atau yang cropnya membawa potongan teks slide.
7. **Hemat token**: jangan menampilkan isi PDF mentah panjang di chat; baca `teks-slide.md`; tulis `bab.md` sekali jadi lalu perbaiki lewat pesan error build; satu lembar kontak gambar per bab; tanpa screenshot berulang.
8. **Kedalaman**: jangan lebih ringkas dari pilot dan `bab-04-koagulasi-fibrinolisis` (Patkli). Bab pendek (≤30 slide) cukup 5-8 bagian; bab 60-150 slide 9-14 bagian; bab 200+ slide (kardiovaskular) 14-20 bagian.
9. **Dilarang LaTeX.** Aplikasi tidak punya renderer matematika; `$\frac{a}{b}$` tampil MENTAH. Rumus dengan teks biasa dan Unicode: `Cl = Dosis × F ÷ AUC`, `t½ = 0,693 × Vd ÷ Cl`, `Vd = D ÷ C₀`, `≥ ≤ ± × ÷ µ`. `build.py` menolak bab yang memakai LaTeX. Contoh hitungan (dosis, klirens) tulis **langkah demi langkah**.
10. **Klaim dari soal yang kuncinya bermasalah.** Sebelum menulis klaim dari sebuah soal, lihat `status_kunci`. Bila `meragukan`, tulis klaimnya sebagai **"menurut kunci soal, belum terverifikasi"** (di `@kotak ujian`, `@r`, `@kartu` juga). **Cocokkan kunci dengan slide**: bila slide jelas bertentangan, tulis `@dicek ⚠️ kunci soal #N bertentangan dengan slide X ...` seperti di bab pilot; jangan menutup-nutupi dan jangan menciptakan alasan sendiri untuk membenarkan kunci.
11. **Kutip soal persis.** Kalau menulis ulang stem di `@kotak ujian`, jangan menambah kata yang tidak ada di soal.
12. **Satuan dan angka janggal di slide** (mg vs mcg, ambang tidak lazim) tetap disalin sesuai slide, tetapi beri `@dicek` yang menyebut kemungkinan salah ketik.
13. **Isi di luar slide harus berlabel** (penjabaran yang bukan kutipan slide, mekanisme dari textbook). Judul tabel jangan menulis "di slide" untuk baris yang bukan dari slide.
14. **Soal bergambar** (`gambar` terisi): lihat gambarnya di `assets/soal/` dan jelaskan cara membacanya di `@kotak ujian`. Soal #? yang stem-nya berawalan `[Soal Resep #..]` / `[GAMBAR: ...]` = soal yang gambarnya sudah ditranskrip; gambar asli ada di `sumber/gambar-soal-utb/`.
15. **Tumpang tindih UTB/UAB**: banyak soal sama muncul di bab UTB dan UAB (antibiotik, interaksi obat). Tidak masalah; ikuti aturan bagian 2.1.

## 8. KRITERIA SELESAI (satu bab)

- `python3 build/build.py` → `"error": []` dan `belumTercakup: []` untuk bab itu.
- Jumlah soal terpetakan = jumlah soal bab itu (halaman Latihan menampilkan semuanya).
- Tidak ada gambar rusak, tidak ada galat konsol, tidak ada scroll horizontal di 390 px, tidak ada LaTeX.
- Setiap soal `meragukan`/bertipe `short` di bab itu disebut di `@dicek`; kunci yang bertentangan dengan slide ditandai.
- `STATUS_BAB.md` dan `LAPORAN.md` diperbarui.

## 9. BILA ADA YANG TIDAK BISA DIKERJAKAN

Lewati bab itu, jangan menebak. Tulis di laporan akhir: nama bab, penyebab, dan apa yang dibutuhkan dari pengguna (mis. slide dosen untuk GIT/antikanker/farmakoekonomik, PDF asli hasil ekspor PowerPoint untuk slide yang gambarnya WMF, atau keputusan soal yang kuncinya bertentangan dengan slide).

## 10. GITHUB / WEB MEDCOEL

Seluruh isi berupa file: `content/**/*.json` (+ `bab.md` sebagai sumber), `content/soal/*.json`, `assets/**/*.webp`. Folder `catatan-interaktif/` siap di-commit (`.gitignore` mengecualikan `build/.venv/`, `sumber/`, `_ekstrak/`). Skema data sama dengan paket PA/Patkli (tambahan di soal: `ujian`, `freq`, `tipe` = `mcq|1234|sebab_akibat|short`). Bila pengguna meminta paket MEDCOEL, tiru `build/buat_paket_medcoel.py` proyek Patkli (jangan menulis ulang dari nol).
