<!-- materi:v2 -->

![Struktur dan transmisi pada chemical synapse.](https://lh3.googleusercontent.com/d/1tjo9Sdqco8jurVj75GLDCiK3ukolIMem "OpenStax/Wikimedia Commons (CC BY 4.0)")

## Peta Besar Elektrofisiologi → Kontraksi

Urutan paling penting pada skeletal muscle: gradien ion → resting membrane potential → stimulus → graded potential/end-plate potential → threshold → action potential → propagasi di sarcolemma/T-tubule → Ca2+ release dari sarcoplasmic reticulum → Ca2+ binds troponin C → tropomyosin bergeser → actin–myosin cross-bridge cycling → force/shortening → Ca2+ dipompa kembali → relaxation.

Kalau alur ini dikuasai, sebagian besar soal elektrofisiologi dan kontraksi dapat diturunkan dengan logika, bukan hafalan.

## Depolarization, Repolarization, Hyperpolarization

**Depolarization**: membrane potential menjadi kurang negatif / lebih positif.

**Repolarization**: kembali menuju resting value setelah depolarization.

**Hyperpolarization**: membrane potential menjadi lebih negatif daripada resting level.

Jangan memakai istilah “depolarization = selalu positif”; perubahan dari −90 ke −70 mV sudah merupakan depolarization.

## Graded Potential

Graded potential adalah perubahan lokal membrane potential yang amplitudonya bergantung pada kekuatan stimulus.

Karakteristik:

- dapat depolarizing atau hyperpolarizing;
- amplitudo bervariasi;
- decremental—melemah dengan jarak;
- dapat mengalami temporal dan spatial summation;
- tidak mengikuti hukum all-or-none;
- tidak memiliki absolute refractory period seperti action potential.

## EPSP dan IPSP

Excitatory postsynaptic potential (EPSP) membuat membrane potential lebih dekat ke threshold, biasanya melalui net inward positive current.

Inhibitory postsynaptic potential (IPSP) membuat firing lebih sulit, misalnya melalui Cl− influx atau K+ efflux.

Net effect pada trigger zone ditentukan oleh integrasi seluruh input excitatory dan inhibitory.

## Temporal dan Spatial Summation

**Temporal summation**: stimulus berulang cepat dari input yang sama bertumpuk sebelum respons sebelumnya hilang.

**Spatial summation**: input dari beberapa lokasi/sinaps aktif hampir bersamaan dan dijumlahkan.

Jika net depolarization mencapai threshold pada trigger region, action potential dapat terbentuk.

## Threshold

Threshold adalah membrane potential kritis saat inward regenerative current menjadi cukup besar untuk memicu action potential.

Begitu threshold tercapai, pembukaan voltage-gated channels menjadi self-reinforcing.

Stimulus subthreshold tidak menghasilkan action potential penuh; stimulus suprathreshold tidak membuat action potential “lebih tinggi” secara proporsional.

## Action Potential: Prinsip All-or-None

Action potential adalah perubahan membrane potential cepat, stereotyped, dan propagatif.

Karakteristik:

- all-or-none pada satu excitable membrane;
- amplitudo relatif tetap setelah threshold tercapai;
- tidak decremental selama propagasi normal;
- memiliki refractory periods.

Kekuatan stimulus dikodekan terutama melalui firing frequency dan recruitment, bukan amplitudo action potential individual.

## Fase Depolarisasi Action Potential

Pada neuron dan skeletal muscle, depolarisasi cepat terutama disebabkan pembukaan voltage-gated Na+ channels.

Na+ masuk mengikuti electrochemical gradient sehingga membrane potential bergerak cepat ke arah positif.

**Proses bersifat regenerative**: depolarization → lebih banyak Na+ channels terbuka → lebih banyak Na+ influx.

![Fase-fase potensial aksi, ambang, dan periode refrakter.](https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Action_potential.svg/960px-Action_potential.svg.png "Action potential, Original by en:User:Chris 73 , updated by en:User:Diberri , , via Wikimedia Commons, CC BY-SA 3.0")

```visual
{"jenis":"kurva","judul":"Potensial aksi neuron","seri":[{"nama":"Vm","nada":"info","titik":[[0,-70],[0.6,-70],[1,-55],[1.4,30],[2,-20],[2.4,-75],[2.8,-80],[3.6,-70],[4,-70]]}],"x":{"label":"Waktu (ms)","min":0,"max":4,"tanda":[{"x":0,"t":"0"},{"x":1,"t":"1"},{"x":2,"t":"2"},{"x":3,"t":"3"},{"x":4,"t":"4"}]},"y":{"label":"Potensial membran (mV)","min":-90,"max":40,"tanda":[{"y":-90,"t":"-90"},{"y":-70,"t":"-70"},{"y":-55,"t":"-55"},{"y":0,"t":"0"},{"y":30,"t":"30"}]},"sorot":[{"x":1,"t":"Ambang"},{"x":1.4,"t":"Puncak"}],"kualitatif":true}
```

## Voltage-Gated Na+ Channel: Activation dan Inactivation

Voltage-gated Na+ channel memiliki gating behavior penting:

- activation gate membuka sangat cepat saat depolarization;
- inactivation gate menutup segera sesudahnya.

Inactivation menyebabkan Na+ current berhenti walaupun membran masih depolarized.

Channel baru kembali siap setelah membrane repolarizes.

## Repolarization

Repolarization terutama terjadi karena:

- Na+ channels mengalami inactivation;
- voltage-gated K+ channels terbuka lebih lambat;
- K+ keluar dari sel.

Karena K+ conductance dapat tetap tinggi sesaat, membrane potential dapat melewati resting level dan menghasilkan after-hyperpolarization.

## Absolute Refractory Period

Pada absolute refractory period, action potential baru tidak dapat dibangkitkan berapa pun kuat stimulusnya.

Penyebab utama adalah banyak voltage-gated Na+ channels masih berada dalam keadaan inactivated dan belum reset.

Fungsi:

- membatasi maximal firing frequency;
- membantu menjaga propagasi efektif satu arah di axon.

```visual
{"jenis":"banding","judul":"Periode refrakter","panel":[{"judul":"Absolut","nilai":["Terbuka atau inaktif","Tidak bisa"],"nada":"bad"},{"judul":"Relatif","nilai":["Sebagian sudah pulih, kalium masih keluar","Bisa, dengan rangsang lebih kuat"],"nada":"warn"}],"baris":["Kanal natrium","Bisa dipicu lagi"]}
```

## Relative Refractory Period

Pada relative refractory period, action potential masih dapat terjadi tetapi membutuhkan stimulus lebih kuat.

Penyebab:

- sebagian Na+ channels sudah pulih;
- K+ conductance masih tinggi;
- membrane sering masih hyperpolarized.

## Propagasi Action Potential

Local current dari area yang depolarized mendepolarisasi membran di sebelahnya sampai threshold.

Action potential baru kemudian terbentuk di segmen berikutnya.

Karena setiap segmen meregenerasi action potential, sinyal tidak kehilangan amplitudo sepanjang membran yang sehat.

## Myelin dan Saltatory Conduction

Pada myelinated axon, myelin:

- meningkatkan membrane resistance;
- menurunkan membrane capacitance;
- meminimalkan current leak.

Action potential diregenerasi terutama di nodes of Ranvier sehingga impuls tampak “melompat” node ke node—saltatory conduction.

**Hasilnya**: conduction lebih cepat dan hemat energi.

![Perambatan potensial aksi pada akson bermielin.](https://thumb.wikimedia.org/wikipedia/commons/thumb/6/68/Propagation_of_action_potential_along_myelinated_nerve_fiber_en.svg/960px-Propagation_of_action_potential_along_myelinated_nerve_fiber_en.svg.png "Propagation of action potential along myelinated nerve fiber en, Helixitta, via Wikimedia Commons, CC BY-SA 4.0")

## Faktor yang Mempengaruhi Conduction Velocity

Kecepatan konduksi meningkat dengan:

- diameter axon lebih besar;
- myelination;
- kondisi membrane/channel yang baik.

Demyelination memperlambat atau bahkan memblok propagasi karena current bocor sebelum mencapai threshold pada node berikutnya.

## Electrical Recording: ECG, EEG, EMG

ECG merekam aktivitas listrik jantung dari permukaan tubuh.

EEG merekam summed electrical activity otak.

EMG menilai electrical activity skeletal muscle dan dapat membantu evaluasi neuromuscular disorders.

Alat-alat ini merekam perubahan potensial ekstraseluler/populasi, bukan action potential satu sel secara langsung seperti intracellular microelectrode.

## Clinical Correlation: Electrolytes dan Excitability

Perubahan extracellular K+ sangat memengaruhi RMP.

Hyperkalemia ringan dapat membuat RMP kurang negatif, tetapi hyperkalemia berat dapat menginaktivasi Na+ channels dan justru menurunkan excitability/conduction.

Hypokalemia cenderung membuat membrane lebih hyperpolarized dan dapat mengganggu excitability.

Perubahan Ca2+ juga memengaruhi threshold dan neuromuscular excitability.

## Master Flow Elektrofisiologi

Ion gradients + selective permeability → resting membrane potential → graded depolarization → threshold → voltage-gated Na+ activation → action potential → Na+ inactivation + K+ efflux → repolarization → refractory period → propagation.

## Peta Besar Fisiologi Sensorimotor

Sistem saraf bekerja sebagai rangkaian: stimulus → receptor → afferent/sensory neuron → CNS integration → efferent/motor neuron → effector → response.

Tiga fungsi besar:

- **sensory input**: mendeteksi perubahan internal dan eksternal;
- **integration**: memproses dan memilih respons;
- **motor output**: menghasilkan respons melalui otot atau kelenjar.

## Organisasi Sistem Saraf

**Central nervous system (CNS)**: otak dan medula spinalis.

**Peripheral nervous system (PNS)**: saraf dan ganglia di luar CNS.

Divisi aferen membawa informasi menuju CNS.

Divisi eferen membawa perintah dari CNS menuju efektor.

Eferen dibagi menjadi:

- somatic motor → skeletal muscle;
- autonomic motor → smooth muscle, cardiac muscle, glands.

## Tiga Tingkat Fungsional CNS

Spinal cord level:

- jalur naik sensorik dan turun motorik;
- pusat banyak refleks cepat.

**Lower brain level**: medulla, pons, midbrain, hypothalamus, thalamus, cerebellum, basal ganglia.

Mengatur banyak fungsi otomatis seperti respirasi, tekanan darah, postur, dan keseimbangan.

**Higher brain/cortex**: kesadaran, analisis, bahasa, planning, memori, dan voluntary behavior.

## Neuron: Unit Fungsional

Dendrite menerima input.

Soma mengintegrasikan input.

Axon hillock/initial segment adalah trigger zone utama action potential.

Axon menghantarkan impuls.

Terminal presinaptik melepaskan neurotransmitter.

**Klasifikasi struktural**: multipolar, bipolar, pseudounipolar.

Neuron sensorik primer somatosensorik umumnya pseudounipolar dengan badan sel di dorsal root ganglion.

## Glial Cells

**Astrocytes**: dukungan metabolik, regulasi K+, neurotransmitter uptake, kontribusi blood-brain barrier.

**Oligodendrocytes**: membentuk myelin di CNS; satu sel dapat memielinisasi beberapa segmen akson.

**Schwann cells**: membentuk myelin di PNS; satu sel memielinisasi satu segmen akson.

**Microglia**: sel imun/fagosit CNS.

**Ependymal cells**: melapisi ventrikel dan central canal; berkaitan dengan produksi dan sirkulasi CSF.

## Cerebrospinal Fluid (CSF)

CSF terutama diproduksi oleh choroid plexus.

**Alur klasik**: lateral ventricles → foramen Monro → third ventricle → aqueduct of Sylvius → fourth ventricle → foramina Luschka/Magendie → subarachnoid space → arachnoid granulations → dural venous sinuses.

Fungsi:

- buoyancy/proteksi mekanik;
- lingkungan kimia stabil;
- pembuangan metabolit.

Gangguan aliran atau absorpsi dapat menyebabkan hydrocephalus.

## Gray Matter vs White Matter

Gray matter kaya badan sel, dendrit, dan sinaps.

White matter kaya akson bermielin.

**Di otak**: cortex umumnya gray matter superfisial dengan white matter lebih dalam.

**Di spinal cord**: gray matter lebih sentral berbentuk H; white matter lebih perifer.

## Electrical vs Chemical Synapse

Electrical synapse:

- melalui gap junction;
- delay minimal;
- sering bidirectional;
- baik untuk sinkronisasi.

Chemical synapse:

- neurotransmitter melalui synaptic cleft;
- memiliki synaptic delay;
- secara fisiologis unidirectional dari presinaptik ke postsinaptik;
- jauh lebih mudah dimodulasi.

## Chemical Synaptic Transmission

AP mencapai terminal presinaptik → voltage-gated Ca2+ channels terbuka → Ca2+ masuk → vesicle fusion → neurotransmitter dilepas → receptor postsinaptik teraktivasi → perubahan ion conductance/second messenger.

Terminasi neurotransmitter melalui:

- reuptake;
- enzymatic degradation;
- diffusion.

![Susunan sinaps kimiawi.](https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/1225_Chemical_Synapse.jpg/960px-1225_Chemical_Synapse.jpg "1225 Chemical Synapse, Young, KA., Wise, JA., DeSaix, P., Kruse, DH., Poe, B., John, via Wikimedia Commons, CC BY 4.0")

```visual
{"jenis":"alur","judul":"Transmisi sinaps kimia","langkah":[{"t":"Potensial aksi tiba di terminal","nada":"info"},{"t":"Kalsium masuk","nada":"warn"},{"t":"Vesikel melepas neurotransmiter","nada":"warn"},{"t":"Terikat reseptor pascasinaps","nada":"good"},{"t":"Dihentikan: diurai, diserap kembali, atau berdifusi","nada":"info"}]}
```

## Integrasi Postsinaptik: Temporal dan Spatial Summation

**Temporal summation**: satu input presinaptik firing berulang dengan interval pendek sehingga postsynaptic potentials menumpuk.

**Spatial summation**: beberapa input presinaptik aktif hampir bersamaan dan efeknya dijumlahkan.

Keputusan firing neuron ditentukan oleh net balance seluruh EPSP dan IPSP di trigger zone.

## Presynaptic dan Postsynaptic Modulation

**Presynaptic inhibition**: mengurangi Ca2+ entry atau transmitter release dari terminal presinaptik.

**Presynaptic facilitation**: meningkatkan transmitter release.

**Postsynaptic inhibition**: menurunkan excitability neuron target melalui IPSP atau shunting.

Modulasi ini penting pada pain gating dan pengaturan gain jaringan saraf.

## Sistem Motorik: Peta Besar

Motor control melibatkan:

- **cerebral cortex**: voluntary command/planning;
- **basal ganglia**: selection/initiation dan suppression gerakan;
- **cerebellum**: coordination, timing, error correction;
- **brainstem**: posture dan automatic motor patterns;
- **spinal cord**: final common pathways dan reflexes;
- **lower motor neuron**: langsung menuju skeletal muscle.

## Upper vs Lower Motor Neuron

**UMN**: berasal dari cortex/brainstem dan memengaruhi LMN.

**LMN**: anterior horn cell atau motor cranial nucleus → peripheral nerve → skeletal muscle.

LMN adalah final common pathway untuk kontraksi skeletal muscle.

## Tanda Lesi UMN

Pola klasik setelah fase akut:

- weakness;
- spasticity;
- hyperreflexia;
- increased tone;
- Babinski positive;
- mild disuse atrophy.

## Tanda Lesi LMN

- weakness/paralysis;
- hypotonia/flaccidity;
- hyporeflexia/areflexia;
- marked muscle atrophy;
- fasciculation dapat muncul;
- Babinski tidak menjadi pola khas.

## Motor Cortex

Primary motor cortex = precentral gyrus, Brodmann area 4.

Menghasilkan execution voluntary movement.

Premotor dan supplementary motor areas, terutama area 6: berperan dalam planning, sequencing, dan preparation movement.

Motor homunculus juga bersifat somatotopic.

## Corticospinal Tract

**Lateral corticospinal tract**: penting untuk skilled distal limb movement.

Mayoritas serabut menyilang di pyramidal decussation medulla.

**Anterior corticospinal tract**: lebih terkait axial/proximal muscles dan banyak memiliki bilateral influence.

## Brainstem / Extrapyramidal Motor Pathways

**Vestibulospinal**: posture dan balance; terutama extensor tone.

**Reticulospinal**: posture, locomotion, muscle tone, autonomic-motor integration.

**Rubrospinal**: lebih menonjol pada beberapa spesies; pada manusia perannya lebih kecil dibanding corticospinal.

## Reflex Arc

**Komponen**: receptor → afferent neuron → integration center → efferent neuron → effector.

Reflex dapat:

- monosynaptic;
- polysynaptic.

Refleks memberi respons cepat tanpa memerlukan conscious cortical processing terlebih dahulu.

## Stretch Reflex

Muscle stretch → muscle spindle activated → Ia afferent → monosynaptic excitation alpha motor neuron otot yang sama → contraction.

Fungsi:

- mempertahankan muscle length;
- posture;
- muscle tone.

> [!klinis] Contoh klinis
> Patellar reflex.

![Lengkung refleks patella.](https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Patellar_tendon_reflex_arc.png/960px-Patellar_tendon_reflex_arc.png "Patellar tendon reflex arc, Amiya Sarkar, via Wikimedia Commons, CC BY-SA 4.0")

## Muscle Spindle

Muscle spindle terletak parallel dengan extrafusal muscle fibers.

Mengukur:

- muscle length;
- rate of change length.

Intrafusal fibers mendapat sensory afferents dan gamma motor innervation.

Gamma activation mempertahankan sensitivitas spindle saat muscle memendek.

## Alpha–Gamma Coactivation

**Saat voluntary contraction**: alpha motor neurons mengontraksikan extrafusal fibers.

Gamma motor neurons mengontraksikan ujung intrafusal fibers.

**Tujuan**: mencegah spindle menjadi slack sehingga feedback proprioceptive tetap aktif selama gerakan.

## Golgi Tendon Organ

GTO terletak serial dengan muscle fibers di musculotendinous junction.

Mengukur terutama muscle tension.

Ib afferent mengaktifkan interneuronal circuits yang dapat mengurangi aktivitas alpha motor neuron otot yang sama.

Ini berkontribusi pada inverse myotatic/autogenic inhibition.

## Reciprocal Inhibition

Saat agonist berkontraksi, antagonist dihambat melalui inhibitory interneuron.

**Contoh stretch reflex**: quadriceps excitation disertai inhibition hamstrings.

**Tujuan**: gerakan menjadi efisien dan tidak saling melawan.

## Withdrawal Reflex

Noxious stimulus → flexor muscles ipsilateral diaktifkan → limb ditarik menjauh.

Merupakan polysynaptic reflex.

Sering disertai reciprocal inhibition extensor ipsilateral.

## Crossed Extensor Reflex

**Pada lower limb**: withdrawal ipsilateral disertai extension kontralateral untuk menopang berat badan.

Menunjukkan koordinasi interneuron spinal lintas beberapa segmen dan sisi.

## Cerebellum

Fungsi utama:

- koordinasi;
- timing;
- balance;
- error correction;
- motor learning.

Cerebellum membandingkan intended movement dengan actual sensory feedback lalu melakukan koreksi.

Lesi cerebellum dapat menimbulkan ataxia, dysmetria, intention tremor, dan gangguan koordinasi tanpa primary paralysis.

## Basal Ganglia

Berperan dalam:

- pemilihan dan initiation movement;
- suppression gerakan yang tidak diinginkan;
- scaling movement;
- habit/procedural learning.

Direct pathway secara umum memfasilitasi movement.

Indirect pathway secara umum menghambat movement yang tidak diinginkan.

Dopamine substantia nigra pars compacta cenderung memfasilitasi gerakan melalui D1 dan D2 pathway effects.

## Parkinsonism dan Basal Ganglia

Kehilangan dopaminergic neurons substantia nigra → bradykinesia, rigidity, resting tremor, postural instability.

> [!highyield] High-yield
> Basal ganglia tidak langsung mengirim LMN ke otot; efeknya dimediasi melalui thalamocortical dan brainstem motor circuits.

## Higher Brain Function

Korteks serebri mendukung:

- perception;
- planning;
- language;
- executive function;
- attention;
- consciousness;
- memory.

Fungsi tinggi muncul dari network luas, bukan satu area yang bekerja terisolasi.

## Memory: Declarative vs Nondeclarative

**Declarative/explicit memory**: fakta dan kejadian; sangat bergantung pada medial temporal structures untuk pembentukan.

**Nondeclarative/implicit memory**: skills, habits, conditioning, procedural learning; melibatkan basal ganglia, cerebellum, dan sistem lain tergantung jenisnya.

## Short-Term vs Long-Term Memory

**Short-term/working memory**: detik–menit, sangat bergantung pada sustained neural activity dan short-lived synaptic changes.

**Long-term memory**: memerlukan consolidation, perubahan synaptic strength, gene expression, dan structural remodeling.

Long-term potentiation (LTP) adalah salah satu model penting synaptic plasticity.

## Hippocampus dan Amnesia

Hippocampus penting untuk consolidation declarative memory baru.

Kerusakan bilateral hippocampus dapat menyebabkan anterograde amnesia: sulit membentuk memori deklaratif baru.

Retrograde amnesia adalah kehilangan memori yang sudah terbentuk sebelum injury dan pola anatominya lebih kompleks; jangan menghafal thalamus sebagai satu-satunya “pusat retrograde memory”.

## Limbic System dan Hypothalamus

Limbic circuits terkait:

- emotion;
- motivation;
- reward;
- memory.

Amygdala penting pada fear/emotional salience.

Hippocampus pada memory.

Hypothalamus menghubungkan emotional state dengan autonomic dan endocrine responses.

## Sleep: NREM vs REM

**NREM**: terdiri dari N1, N2, N3; N3 = slow-wave/deep sleep.

Heart rate, blood pressure, dan metabolic activity umumnya menurun.

**REM**: rapid eye movements, vivid dreaming, cortical activity relatif tinggi, skeletal muscle atonia, autonomic variability.

Siklus NREM–REM berulang sekitar 90 menit dengan REM makin panjang menjelang pagi.

## Clinical Correlations High-Yield {klinis}

**Multiple sclerosis**: CNS demyelination → conduction terganggu.

**Peripheral neuropathy**: dapat memengaruhi sensory dan motor fibers.

**Spinal cord hemisection**: menghasilkan pola defisit ipsilateral DCML/UMN di bawah lesi dan contralateral pain-temperature setelah beberapa segmen.

**Parkinson disease**: dopamine nigrostriatal berkurang.

**Cerebellar lesion**: ataxia/dysmetria tanpa classic UMN paralysis.

## Exam Traps yang Sering Salah

- EPSP = depolarizing/excitatory; IPSP = inhibitory, sering hyperpolarizing atau shunting.
- Dendrit biasanya membawa graded potentials, bukan AP propagatif klasik.
- Na+/K+ pump mempertahankan gradien; bukan penyebab langsung repolarisasi AP.
- DCML menyilang di medulla; spinothalamic menyilang di spinal cord.
- Muscle spindle mengukur length; GTO mengukur tension.
- UMN lesion → hyperreflexia/spasticity; LMN → hyporeflexia/flaccidity.
- Semua autonomic preganglionic neurons menggunakan ACh.
- Sympathetic sweat gland postganglionic fiber juga menggunakan ACh.
- Photoreceptor hyperpolarizes in light.
- Basilar membrane base = high frequency; apex = low frequency.
- Olfaction tidak memerlukan thalamic relay pertama sebelum primary olfactory cortex.
- Cerebellar lesion ≠ primary muscle weakness.

## Master Flow Sensorimotor

Stimulus → receptor transduction → graded receptor potential → AP in afferent neuron → ascending pathway → thalamic/cortical integration → motor planning → descending pathway → LMN → skeletal muscle response.

Parallel modulators:

- spinal reflex circuits;
- cerebellum for error correction;
- basal ganglia for movement selection;
- ANS for visceral adaptation;
- limbic/hypothalamic networks for emotional-autonomic integration.

## Sambungan Neuromuskular (NMJ)

1. Potensial aksi tiba di terminal saraf motorik.
2. Kanal **Ca2+** berpintu tegangan terbuka, Ca2+ masuk.
3. Vesikel berisi **asetilkolin** berfusi dan melepaskan isinya (eksositosis).
4. ACh mengikat **reseptor nikotinik** di motor end plate; kanal kation terbuka.
5. Muncul **end-plate potential** (graded, sebanding jumlah ACh) yang normalnya cukup untuk memicu potensial aksi otot.
6. **Asetilkolinesterase** di celah sinaps memecah ACh menjadi asetat dan kolin; kolin diambil kembali secara aktif untuk membuat ACh baru.

Seluruh urutan berlangsung sekitar 5–10 milidetik. Pelepasan terjadi dalam paket vesikel (**kuantal**); satu vesikel spontan menimbulkan *miniature end-plate potential*. Bila amplitudonya normal tetapi jumlahnya berkurang, gangguannya di presinaps. Membran vesikel didaur ulang lalu diisi ulang oleh protein pengangkut; cadangan di terminal cukup untuk beberapa ribu impuls.

> [!klinis] Obat dan toksin
> - **Botulinum**: menghambat pelepasan ACh → lumpuh flaksid.
> - **Tetanus**: menghambat pelepasan GABA dan glisin dari interneuron → spasme.
> - **Penyekat nikotinik kompetitif** (mis. pankuronium): end-plate potential mengecil.
> - **Penghambat asetilkolinesterase**: kerja ACh memanjang.
> - **Anestetik lokal**: memblok kanal Na+ berpintu tegangan sehingga potensial aksi tidak merambat.
> - Toksin yang mencegah inaktivasi kanal Na+ membuat depolarisasi berkepanjangan.

## Neurotransmiter dan Reseptor

- **Glutamat**: eksitatorik utama SSP, termasuk banyak jaras sensorik ke korteks. Reseptor **NMDA** meloloskan Ca2+ saat membran cukup terdepolarisasi, penting untuk plastisitas (LTP).
- **GABA**: inhibitorik utama otak. GABA-A membuka kanal Cl− (cepat); GABA-B lewat protein G (lambat).
- **Glisin**: inhibitorik penting di medula spinalis.
- **Asetilkolin**: NMJ dan sistem otonom.
- **Dopamin**: gerakan, motivasi, reward. Berkurangnya jalur nigrostriatal → parkinsonisme.
- **Norepinefrin**: kewaspadaan, perhatian, respons stres.
- **Serotonin**: dari nukleus raphe median batang otak ke otak (termasuk hipotalamus) dan kornu dorsalis medula spinalis; mood, tidur, nyeri. **SSRI** menghambat reuptake-nya.

**Sifat eksitatorik atau inhibitorik ditentukan reseptornya**, bukan semata-mata neurotransmiternya.

- **Ionotropik**: reseptornya sendiri kanal ion, cepat (contoh nikotinik).
- **Metabotropik**: lewat protein G dan second messenger, lebih lambat dan lama.

## Plastisitas dan Modulasi di Sinaps

- **Keterlambatan sinaptik**: waktu untuk melepas, mendifusikan, dan mengikat neurotransmiter.
- **Fasilitasi**: sisa Ca2+ di terminal setelah rangsang beruntun memperbesar pelepasan berikutnya. Ca2+ ekstrasel tinggi menaikkan peluang fusi vesikel; Ca2+ rendah menurunkan pelepasan.
- **Kelelahan sinaps**: cadangan vesikel siap lepas menipis; ini membatasi eksitasi berlebihan.
- **Inhibisi presinaps**: Ca2+ yang masuk ke terminal berkurang (misalnya konduktansi K+ terminal naik).
- **Shunting inhibition**: kanal Cl− terbuka, arus eksitatorik "bocor" sehingga EPSP gagal mencapai ambang. Paling efektif bila dekat axon hillock.

## Mengapa Potensial Aksi Satu Arah

Segmen yang baru dilewati masih **refrakter**. Bila akson dirangsang di tengah secara buatan, impuls merambat ke dua arah karena kedua sisinya belum refrakter.

Mielin juga **menghemat energi**: pertukaran ion hanya di nodus Ranvier, sehingga pompa Na+/K+ bekerja lebih ringan. Suhu dingin memperlambat konduksi.

## EEG High-Yield {highyield}

- **Awake relaxed eyes closed**: alpha rhythm.
- **Alert/active thinking**: beta activity.
- **NREM deep sleep**: delta waves dominan.
- REM menunjukkan low-amplitude mixed-frequency EEG yang dapat menyerupai keadaan terjaga meski skeletal muscle mengalami atonia.

## Flashcard {kartu}

- [Potensial] Apa beda graded potential dengan potensial aksi? :: Graded: amplitudo sesuai rangsang dan meluruh; aksi: all-or-none dan merambat tanpa meluruh.
- [Potensial] Ion apa penyebab depolarisasi cepat potensial aksi? :: Na+ masuk lewat kanal berpintu tegangan.
- [Potensial] Apa dua hal yang menyebabkan repolarisasi neuron? :: Inaktivasi kanal Na+ dan keluarnya K+.
- [Potensial] Mengapa terjadi hiperpolarisasi setelah potensial aksi? :: Kanal K+ berpintu tegangan menutup lambat.
- [Potensial] Apa penyebab periode refrakter absolut pada akson? :: Kanal Na+ masih dalam keadaan inaktif.
- [Potensial] Bagaimana intensitas rangsang disandikan oleh saraf? :: Lewat frekuensi potensial aksi dan rekrutmen.
- [Potensial] Di mana potensial aksi neuron biasanya dimulai? :: Axon hillock atau segmen awal akson.
- [Potensial] Apa dua faktor yang mempercepat konduksi saraf? :: Diameter akson besar dan mielinisasi.
- [Potensial] Apa fungsi mielin terhadap sifat listrik membran? :: Menaikkan resistensi dan menurunkan kapasitans membran.
- [Potensial] Mengapa hiperkalemia berat justru menurunkan eksitabilitas? :: Depolarisasi menetap menginaktivasi kanal Na+.
- [Sinaps] Apa pemicu langsung fusi vesikel neurotransmiter? :: Masuknya Ca2+ ke terminal presinaps.
- [Sinaps] Apa keunggulan sinaps listrik lewat gap junction? :: Transmisi sangat cepat dan bisa dua arah.
- [Sinaps] Bagaimana IPSP lewat reseptor GABA-A terjadi? :: Cl- masuk ke neuron postsinaps.
- [Sinaps] Apa beda penjumlahan spasial dan temporal neuron? :: Spasial dari beberapa sinaps; temporal dari satu sinaps berulang cepat.
- [Sinaps] Apa beda reseptor ionotropik dan metabotropik? :: Ionotropik berupa kanal (cepat); metabotropik lewat protein G (lambat).
- [Sinaps] Apa yang menentukan efek eksitatorik suatu neurotransmiter? :: Jenis reseptor di membran postsinaps.
- [Sinaps] Apa neurotransmiter eksitatorik utama di otak? :: Glutamat.
- [NMJ] Reseptor apa yang ada di motor end plate? :: Reseptor nikotinik asetilkolin.
- [NMJ] Enzim apa yang mengakhiri kerja asetilkolin di NMJ? :: Asetilkolinesterase (menjadi asetat dan kolin).
- [NMJ] Bagaimana toksin botulinum menimbulkan kelemahan otot? :: Menghambat pelepasan asetilkolin presinaps.
- [NMJ] Mengapa toksin tetanus menyebabkan spasme otot? :: Pelepasan GABA dan glisin terhambat sehingga motor neuron tidak diinhibisi.
- [Motorik dan refleks] Apa beda muscle spindle dan Golgi tendon organ? :: Spindle mendeteksi panjang (Ia); GTO mendeteksi tegangan (Ib).
- [Motorik dan refleks] Apa tujuan koaktivasi motor neuron alfa dan gamma? :: Menjaga spindle tetap peka saat otot memendek.
- [Motorik dan refleks] Sebutkan tanda khas lesi upper motor neuron. :: Spastisitas, hiperrefleksia, dan Babinski positif.
- [Motorik dan refleks] Sebutkan tanda khas lesi lower motor neuron. :: Flaksid, arefleksia, atrofi, dan fasikulasi.
- [Motorik dan refleks] Apa akibat utama lesi pada serebelum? :: Ataksia, dismetria, dan tremor intensi tanpa kelumpuhan.
- [Fungsi luhur dan tidur] Struktur apa penting untuk membentuk memori deklaratif? :: Hipokampus.
- [Fungsi luhur dan tidur] Sel glia apa pembentuk mielin di SSP dan SST? :: Oligodendrosit di SSP; sel Schwann di saraf tepi.
- [Fungsi luhur dan tidur] Apa gelombang EEG dominan pada tidur dalam? :: Gelombang delta (NREM N3).
- [Fungsi luhur dan tidur] Apa ciri khas fase tidur REM? :: Mimpi jelas, mata bergerak cepat, atonia otot rangka.
