# LAPORAN QC SOAL (460 soal)

## Hasil singkat
- **Tidak ditemukan kunci yang jelas salah.** Dua kunci kutandai **meragukan** dan lima lainnya **disimpulkan** (dari bab Cell Injury; bukan dari filemu).
- **16 soal bertanda [Soal Gambar] sudah kuberi gambar pendamping dari PPT/sheet praktikum; 9 soal masih tanpa gambar** (stem sudah mendeskripsikannya). Lihat bagian E.
- 2 pembahasan dikoreksi (kesalahan istilah), 5 soal diberi catatan QC.
- 50 soal punya opsi benar yang jauh lebih panjang dari distraktor (petunjuk jawaban).

## Cara QC
1. **Otomatis** (`build/qc_soal.py`): opsi kembar, kunci di luar opsi, pembahasan terlalu pendek, pembahasan lebih cocok ke opsi lain daripada ke kunci, opsi benar jauh lebih panjang (cueing), stem mirip, bias huruf kunci.
2. **Manual**: aku membaca ke-460 soal bersama kunci dan pembahasannya dan menilai akurasi medisnya terhadap Robbins dan materi dosen yang sudah kubaca; soal yang ditandai otomatis kubaca lengkap dengan semua opsinya.
3. Batas QC ini: soal bergambar tidak bisa dinilai gambarnya; aku bukan pengganti dosen. Anggap ini saringan pertama, bukan verifikasi akhir.

## Temuan
### A. Kunci meragukan (status_kunci = meragukan, tampil lencana di aplikasi)
- **#118**: Keparahan hiperkolesterolemia familial terutama ditentukan dosis gen/jenis mutasi reseptor LDL (homozigot lebih berat dari heterozigot), baru dipengaruhi gaya hidup. Opsi D tetap yang paling mendekati, tetapi frasa ‘multifaktorial’ diragukan. Konfirmasi ke dosen.
- **#308**: Stem menyebut bilirubin ‘tidak terkonjugasi’, sedangkan sindrom Dubin-Johnson menyebabkan hiperbilirubinemia TERKONJUGASI. Opsi D tetap satu-satunya kelainan ekskresi bilirubin herediter di antara pilihan; sebaiknya stem diperbaiki.

### B. Catatan (kunci tetap, ada penjelasan tambahan)
- **#190**: Fenol di asap rokok umumnya dikelompokkan sebagai tumor promoter/ko-karsinogen, bukan karsinogen inisiator; ‘KECUALI’ benar dalam pengertian itu.
- **#208**: Model kolon klasik memakai AOM/DMH; PhIP (amina heterosiklik) memang menginduksi karsinoma kolon pada tikus. Pastikan sesuai materi dosen.
- **#221**: Aktivator klasik sel NK adalah IL-12, IL-15, dan IFN tipe I; IFN-γ terutama dihasilkan sel NK tetapi juga meningkatkan aktivitas sitotoksik. Dari pilihan yang ada, IFN-γ adalah yang paling tepat.

### C. Pembahasan yang kuperbaiki
- **#183**: ‘ribonuklease’ → ‘pirimidin 5'-nukleotidase (penyebab basophilic stippling)’
- **#322**: ‘non-inflamasi akut’ → ‘non-inflamasi kronik progresif’

### D. Kunci ‘disimpulkan’ (bab Cell Injury, bukan dari filemu)
#20, #22, #34, #35, #36: konsepnya tidak ada di slide dosen; kunci dari penalaran/Robbins dan cocok dengan kunci di filemu.

### E. Soal bertanda [Soal Gambar]
- Soal yang gambar aslinya ikut di file sumber: #15, #105, #179.
- **16 soal kupasangkan gambar pendamping** dari materi yang sudah ada (PPT dosen dan sheet praktikum; tanpa internet). Aplikasi menulis jelas bahwa itu *bukan gambar asli soal*:
  - #17 (sesuai): PPT K3 (Cell Injury) slide 69: nekrosis kaseosa, makroskopis (atas) dan mikroskopis (bawah)
  - #32 (sesuai): Praktikum P2: fatty change hepar (macrovesicular dan microvesicular)
  - #77 (sesuai): PPT K5 (Tissue Repair) slide 40: keloid, makroskopis dan mikroskopis
  - #90 (sesuai): Praktikum P3: edema paru, alveoli terisi cairan merah muda
  - #131 (ilustrasi): PPT K7 slide 91: retinoblastoma pada bola mata (gambar ilustrasi; bukan foto leukokoria)
  - #135 (ilustrasi): PPT K7 slide 99: tumor Wilms makroskopis (gambar ilustrasi; soal menyebut gambaran mikroskopis)
  - #144 (sesuai): PPT K23 (CNS) slide 44: ensefalokel di regio oksipital
  - #172 (sesuai): Praktikum P4: adenokarsinoma kolon, makroskopis
  - #269 (sesuai): Praktikum P4: karsinoma duktal invasif payudara (IDC), mikroskopis
  - #290 (sesuai): Praktikum P3: amoebic colitis, trofozoit Entamoeba (keterangan sheet; belum dikonfirmasi bentuk ulkus botol)
  - #298 (sesuai): Praktikum P2: fatty change hepar, pembesaran lemah
  - #358 (sesuai): Praktikum P4: karsinoma sel skuamosa serviks, makroskopis
  - #362 (sesuai): Praktikum P2: hiperplasia endometrium
  - #373 (sesuai): PPT K8 (Neoplasia) slide 22: kistadenoma papiler ovarium (A) dan kistadenokarsinoma papiler (B)
  - #394 (sesuai): Praktikum P3: bronkopneumonia, konsolidasi berbercak (kiri) dibanding pneumonia lobaris (kanan)
  - #396 (sesuai): Praktikum P4: papiloma skuamosa laring, mikroskopis
- **9 soal masih tanpa gambar**: [28, 71, 165, 305, 307, 338, 405, 406, 407]. Stem soal-soal ini sudah mendeskripsikan gambarnya dengan kata-kata sehingga tetap bisa dijawab. Gambar belum ada di PPT/sheet (mis. foto leukokoria, foto rontgen jantung, angiografi string-of-beads, histologi meningioma/schwannoma/glioblastoma, foto ulkus kaki diabetes, nodul *cannonball* paru, foto pasien ensefalopati hepatik).

### F. Opsi benar jauh lebih panjang dari distraktor (50)
[48, 52, 71, 79, 81, 118, 130, 132, 151, 157, 178, 181, 182, 188, 189, 211, 218, 222, 234, 300, 307, 308, 311, 318, 320, 329, 338, 343, 346, 347, 353, 372, 373, 381, 392, 395, 398, 399, 400, 403, 412, 422, 423, 426, 431, 432, 436, 440, 450, 459]
Bukan kesalahan kunci, tetapi peserta bisa menebak dari panjang opsi.

### G. Lain-lain
- Distribusi huruf kunci: {'A': 126, 'B': 110, 'C': 77, 'D': 84, 'E': 63}. A dan B lebih sering (A 126, E 63); hati-hati bila kamu menghafal pola huruf.
- Stem kembar disengaja: #43/#44 (dua pertanyaan dari satu kasus), #340/#341 (hipospadia vs epispadia).
- Soal #82 dan #374 (infark miokard 4 minggu → parut) dan #168 dengan #167 saling menguatkan; tidak ada pertentangan antar-soal yang kutemukan.

## File soal per bab (`content/soal/`)
| File | Bab | Jumlah |
|---|---|---|
| 01-anatomical-pathology-introduction.json | Anatomical Pathology Introduction | 5 |
| 02-cell-injury.json | Cell Injury, Cell Death & Adaptation | 31 |
| 03-inflammation.json | Inflammation | 35 |
| 04-tissue-repair.json | Tissue Repair | 11 |
| 05-hemodynamic.json | Hemodynamic Disorder, Thromboembolism & Shock | 30 |
| 06-genetic-pediatric.json | Genetic and Pediatric Diseases | 34 |
| 07-neoplasia.json | Neoplasia | 33 |
| 08-environmental-disease.json | Environmental Disease | 19 |
| 09-experimental-pathology.json | Experimental Pathology | 10 |
| 10-exfoliative-cytology.json | Exfoliative Cytology | 10 |
| 11-immune-system.json | Disease of the Immune System | 20 |
| 12-pathology-of-infection.json | Pathology of Infection | 23 |
| 13-breast.json | Breast Pathology | 10 |
| 14-gastrointestinal.json | Gastrointestinal Tract Pathology | 24 |
| 15-liver.json | Liver Pathology | 20 |
| 16-bone-joint-soft-tissue.json | Bone, Joint & Soft Tissue Pathology | 13 |
| 17-kidney.json | Kidney Pathology | 11 |
| 18-urogenital.json | Urogenital Tract Pathology | 11 |
| 19-female-reproduction.json | Female Reproduction System Pathology | 23 |
| 20-heart-pathology.json | Heart Pathology | 11 |
| 21-respiratory.json | Respiratory Tract Pathology | 12 |
| 22-cns-eye.json | Central Nervous System & Eye Pathology | 13 |
| 23-skin.json | Skin Pathology | 18 |
| 24-endocrine.json | Endocrine Pathology (tambahan) | 9 |
| 25-farmakologi.json | Farmakologi (Compile UAB 2 PA) | 24 |

Setiap file: `{bab, judul, jumlah, qcRingkas, soal:[...]}`. Field per soal: `id, nomorAsli, stem, opsi{A-E}, kunci, status_kunci, sumberKunci, pembahasan{benar, opsi}, subtopik, tautanBagian, gambar?, catatanGambar?, qc?`. `subtopik/tautanBagian` terisi otomatis oleh `build/build.py` untuk bab yang sudah punya catatan.
