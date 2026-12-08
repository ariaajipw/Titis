# OD-07-OWNER-DECISION-WORKSHEET
**Lembar Keputusan Owner — OD-07 Validation Threshold**

**Tanggal:** 10 November 2026  
**Revisi repair:** 12 November 2026 — koreksi konsistensi jumlah bisnis, aturan adaptive, batas per-bisnis vs agregat, klasifikasi WTP T4/T5, hitungan komponen, dan rujukan. **Tidak ada keputusan OD-07 yang diambil.**  
**Revisi decision:** 13 November 2026 — **Owner Decision D1–D14 dicatat** (Alternatif B Balanced dipilih; seluruh komponen OD-07 final).  
**Peran:** Independent Product Strategy Analyst & Market Validation Advisor  
**Mode:** Read-only (worksheet) + Decision Recording (this revision)  
**Scope:** Membantu Owner memilih ambang validasi OD-07 berdasarkan dua review metodologi sebelumnya, tanpa menetapkan keputusan. **Revisi ini mencatat keputusan Owner D1–D14.**

> **Catatan angka:** Semua jumlah bisnis, jumlah sesi, dan durasi di dokumen ini adalah **heuristik/estimasi**, bukan hasil penelitian statistik. Tidak ada angka yang boleh diperlakukan sebagai fakta ilmiah.

---

## A. Ringkasan Posisi TITIS

### A.1 Apa yang sedang diputuskan

**OD-07 adalah ambang kelulusan validasi pasar**: berapa bisnis, berapa bukti, seberapa kuat bukti, dan kapan hasilnya disebut Proceed / Iterate / Pivot / Stop.

| Sumber | Isi | Rujukan |
|---|---|---|
| PRD.md | OD-07 **Open**; wajib diputuskan sebelum wawancara pertama (P0-05) | PRD.md §14 (OD-07) |
| TASK.md | OD-07 wajib diputuskan Owner sebelum P0-05; tanpa ambang, P0-05 tidak boleh dimulai | TASK.md §5 (urutan butir 3); §10.1.14 |
| P0-02 | Rubrik dan usulan A/B/C sudah selesai; P0-02 **tidak** menetapkan OD-07 | TASK.md §5 (P0-02) |

### A.2 Posisi task saat ini

| Task | Status | Bukti |
|---|---|---|
| P0-01 Protokol Bukti | `Done` — tetapi **acceptance Owner belum tercatat** | TASK.md §5 (P0-01); §10.1 |
| P0-02 Rubrik + Usulan OD-07 | `Done` | TASK.md §5 (P0-02); §10.2 |
| P0-03 Kandidat Segmen | `Done` — 7 segmen, 3 Prioritas Tinggi | TASK.md §5 (P0-03) |
| P0-04 Interview Guide | `Done` — PASS metodologis | TASK.md §5 (P0-04); P0-04-OWNER-REVIEW.md |
| P0-05 Wawancara | `Not Started` — diblokir | TASK.md §5 (P0-05) |
| Phase 0 | `Not Started` | TASK.md §2 |

### A.2.1 Status keputusan dan blocker

| Item | Status | Bukti |
|---|---|---|
| **OD-07** (Validation Threshold) | **CLOSED/RESOLVED** — D1–D14 recorded; all components decided | PRD.md §14 (OD-07 → Approved); TASK.md §10.2.3.2; TASK.md §5 (urutan butir 3) |
| **BD-01** (P0-01 acceptance) | **CLOSED/RESOLVED** — acceptance recorded 12 Nov 2026 | TASK.md §5 (P0-01); §10.1; §10.1.14 |
| **BD-02** (OD-07 decision) | **CLOSED/RESOLVED** — semua 14 keputusan OD-07 disetujui | PRD.md §14 (OD-07); TASK.md §5 (P0-05, urutan butir 3); §10.2.3.3 |
| **P0-05** | **NOT STARTED** — operational prep needed (consent, encryption, checklists per §10.1.15) | TASK.md §5 (P0-05) |
| **G0** | **NOT SUBMITTED** | TASK.md §3.2 (G0) |

### A.3 Dua hard blocker P0-05 (Status: 13 Nov 2026)

1. **BD-01 — P0-01 acceptance** — **CLOSED/RESOLVED** (12 Nov 2026). Owner menyatakan: "Setuju. Saya menyetujui protokol P0-01 pada TASK.md §10.1 untuk digunakan dalam pelaksanaan validasi P0-05."
2. **BD-02 — OD-07 decision** — **CLOSED/RESOLVED** (13 Nov 2026). **Semua 14 komponen keputusan OD-07 (D1–D14) telah disetujui Owner dan dicatat.** Tidak ada lagi keputusan OD-07 yang OPEN. P0-05 tetap `Not Started` karena memerlukan persiapan operasional (consent form, folder enkripsi, privacy checklist, identity mapping, observation checklist) per checklist kesiapan §10.1.15.

### A.4 Koreksi penting: Balanced tidak pernah dilarang

Tidak ada keputusan Owner yang tercatat di `PRD.md` §14 atau `TASK.md` yang melarang **Balanced Validation**.

- **Catatan historis:** klaim "Owner melarang memilih B" pernah muncul di versi awal `OD-07-OWNER-REVIEW.md` §A/§D.2 dan di `TASK.md` §5 (baris task `OD-07-REVIEW`). Klaim itu **tidak didukung catatan keputusan Owner** dan sudah dikoreksi pada DOC-04-REPAIR; versi dokumen saat ini menyatakan tidak ada alternatif yang dilarang.
- `P0-02-OWNER-REVIEW.md` §E.3 justru merekomendasikan **Balanced + 4 perbaikan**.
- Karena itu, **Lean, Balanced, Conservative, dan Custom semuanya sah dipertimbangkan.** Worksheet ini tidak menganggap salah satu alternatif dilarang.
- Worksheet ini **read-only** dan tidak mengubah status alternatif mana pun.

### A.5 Batasan worksheet

- Tidak memilih OD-07 dan tidak menetapkan ambang.
- Tidak mengubah status P0-01, P0-05, atau Phase 0.
- Tidak memulai wawancara atau pengumpulan bukti.
- Hanya menyajikan pilihan, konsekuensi, dan kerangka keputusan.

---

## B. Perbandingan Empat Alternatif

### B.1 Tabel ringkas

| Dimensi | **A. Lean** | **B. Balanced** | **C. Conservative** | **D. Custom-1 Enhanced** |
|---|---|---|---|---|
| **Filosofi** | Cepat, screening, siap iterasi | Seimbang, standar profesional | Ketat, minim false positive | Adaptif: gerbang kritis + early exit |
| **Minimum bisnis** | 3 | 5 | 8 | **Belum final** — opsi kuantitas ada di §C.7 (3/4/5) |
| **Beban wawancara (heuristik)** | 3–6 sesi | 5–10 sesi | 16–24 sesi | 3–10 sesi (contoh Custom-1; belum final) |
| **Kualitas bukti** | 2 indikator Perilaku; sisanya Pengalaman | Semua min Pengalaman; ≥3 Perilaku; ≥1 Komersial | Semua min Perilaku; ≥3 Komersial | Contoh Custom-1: RP Tinggi/Perilaku; WTP Level 4/5; DF Owner Confidence; ≥4 Perilaku; ≥2 Komersial. **Klasifikasi WTP T4/T5 belum final (§D.1).** |
| **WTP** | Boleh opini/pengalaman | Min Perilaku | Wajib Komersial | Level 4/5 (history/proposal) — **klasifikasi T4/T5 belum final (§D.1)** |
| **Development Feasibility** | Tidak diambang | Min Sedang (kategori error) | Min Perilaku (kategori error) | Owner Confidence ≥7/10 + pola reusable |
| **Risiko false positive** | Tinggi | Sedang | Rendah | Rendah–sedang |
| **Risiko false negative** | Rendah | Sedang | Tinggi | Rendah–sedang |
| **Waktu (heuristik)** | 2–3 minggu | 4–6 minggu | 8–12 minggu (realistis 12–16) | 4–6 minggu + extension 2 minggu |
| **Cocok untuk solo developer** | Hanya jika siap iterasi 2–3× | Baik; **tidak dilarang** | Hanya jika akses 8 bisnis + 3 bulan | Paling fit jika disiplin mengisi **9 keputusan mikro** (16 baris worksheet) |
| **Konsekuensi jika validasi gagal** | Bangun salah / ulang validasi | Validasi stall / FN parsial | Validasi tidak selesai / opportunity cost | Eskalasi ke 4–5; keputusan Iterate/Stop |

> **Catatan:** Kolom D adalah **contoh Custom-1 Enhanced**, bukan definisi final. Angka 3/4/5, klasifikasi WTP T4/T5, dan aturan adaptive masih membutuhkan keputusan Owner; lihat §C.7 dan §D.1.

### B.2 Penjelasan sederhana per alternatif

**A. Lean.** Paling cepat dan murah: 3 bisnis, 2 indikator perilaku, sisanya pengalaman. Cocok hanya jika Owner memang berencana mengulang validasi beberapa kali dan menerima risiko membangun segmen yang lemah. Jika validasi gagal, biayanya bukan hanya wawancara, tetapi **4–8 minggu pembangunan yang salah** (heuristik PRD.md §1.1/§15).

**B. Balanced.** Titik tengah: 5 bisnis, semua indikator minimal pengalaman, ≥3 perilaku, ≥1 komersial, WTP minimal perilaku. Ini standar yang wajar dan **tidak pernah dilarang Owner**. Kelemahannya: WTP masih bisa lolos di tingkat Pengalaman, dan Development Feasibility masih memakai kategori bukti pasar yang tidak cocok.

**C. Conservative.** Paling ketat: 8 bisnis, semua indikator minimal perilaku, ≥3 komersial, WTP wajib komersial, RP & WTP wajib Tinggi. Proteksi terhadap false positive tinggi, tetapi untuk solo developer tanpa jaringan 8 bisnis, validasi bisa **berhenti di tengah jalan**. WTP komersial (deposit/kontrak) sebelum produk ada juga tidak realistis.

**D. Custom-1 Enhanced.** Menggabungkan gerbang kritis Conservative (RP, WTP, DF) dengan jumlah bisnis yang realistis (target 4, early-exit 3), WTP Level 4/5, dan DF Owner Confidence. Kelemahannya: **16 baris worksheet (9 keputusan mikro)**, aturan jumlah minimum yang masih kontradiktif (lihat §C.7), dan klasifikasi WTP T4/T5 yang belum final (lihat §D.1).

### B.3 Mengapa Balanced tetap layak

Balanced adalah alternatif yang paling dekat dengan standar validasi kualitatif profesional: semua indikator terisi, ada bukti perilaku, dan ada minimal satu bukti komersial. Jika Owner ingin proses yang lebih sederhana daripada **9 keputusan mikro (16 baris worksheet)**, **Balanced + 4 perbaikan** dari `P0-02-OWNER-REVIEW.md` §E.3 adalah jalur yang sah. Tidak ada dasar keputusan untuk melarangnya.

---

## C. Audit Custom-1 Enhanced

### C.0 Definisi yang dipakai

Custom-1 Enhanced dari `OD-07-INDEPENDENT-SECOND-OPINION.md` §K.1:

1. Minimum **4 bisnis independen** (minimal 2 sumber per bisnis).
2. Tabel 6×4: RP Tinggi/Perilaku; OI Sedang/Perilaku; ES Sedang/Perilaku; WTP Tinggi/Level 4–5; ACC Sedang/Perilaku; DF Owner Confidence ≥7/10 + ≥1 pola reusable.
3. Kombinasi wajib: RP Tinggi, WTP Level 4/5, DF ≥7/10.
4. Minimum total: ≥2 Bukti Komersial + ≥4 Bukti Perilaku.
5. Blocker: RP Opini = Stop; WTP ≤Level 2 + ES Rendah = Stop; DF <5/10 = Stop; ACC Rendah = Iterate 2 minggu.
6. Adaptive: mulai 3 bisnis; jika ≥2 kuat → Proceed; jika tidak → lanjut ke 5.
7. Deadline: maksimum 6 minggu + extension 2 minggu atas persetujuan Owner.

> **Peringatan konsistensi:** butir 1 (minimum 4) dan butir 6 (mulai 3, Proceed dengan ≥2) **tidak dapat dipakai bersamaan sebagai satu aturan**. Butir 4 juga bergantung pada klasifikasi WTP T4/T5 yang belum final. Lihat §C.7 dan §D.1. Daftar ini adalah **contoh kerangka**, bukan keputusan.

### C.1 Elemen A — Minimum empat bisnis

- **Maksud:** empat entitas bisnis independen sebagai unit analisis. Bukan empat responden, bukan empat bukti.
- **Kelebihan:** cukup untuk triangulasi; lebih realistis daripada 5 atau 8; memberi ruang 2 sumber per bisnis; sejalan dengan prinsip "bukti, bukan hitungan kepala" (`TASK.md` §10.2.3, catatan).
- **Risiko:** satu bisnis drop-out → tinggal 3; jika empat bisnis berasal dari satu klaster referral, independensi dipertanyakan; segmen yang heterogen mungkin butuh lebih dari 4.
- **Pilihan Owner:** (a) pertahankan 4 sebagai hard floor; (b) jadikan 4 sebagai target dengan early-exit 3; (c) turunkan minimum ke 3; (d) hapus minimum dan gunakan aturan bukti sepenuhnya. Konsekuensi masing-masing ada di §C.7.
- **Catatan:** Dokumen ini **tidak memilih** salah satu opsi. Menulis "minimum 4" tanpa pengecualian akan bertentangan dengan aturan "mulai 3; ≥2 → Proceed" di C.2.

### C.2 Elemen B — Mulai tiga, Proceed jika minimal dua kuat

- **Maksud:** adaptive early exit. Mulai 3 bisnis; jika ≥2 memenuhi seluruh kriteria kuat, ajukan Proceed; jika tidak, lanjut ke 5.
- **Kelebihan:** menghemat waktu; menghindari wawancara yang tidak perlu; cocok untuk solo developer; memberi sinyal cepat.
- **Risiko:** n=2 kuat bisa idiosinkratik; dua bisnis bisa berasal dari klaster yang sama; "kuat" harus didefinisikan ketat; early exit bisa melewatkan bukti yang bertentangan.
- **Pilihan Owner:** (a) hard floor 4 — 3 hanya screening; (b) early-exit 3 dengan syarat 2 kuat independen + 1 pendukung; (c) fixed minimum 5 tanpa early exit. Definisi lengkap dan konsekuensi ada di §C.7.
- **Catatan:** Dokumen ini **tidak memilih** salah satu opsi. Jika early-exit dipilih, syarat minimum harus mencakup: (a) dua bisnis kuat independen (kepemilikan/rantai berbeda, bukan satu klaster referral); (b) minimal satu upaya mencari bukti yang bertentangan; (c) bisnis ketiga memberi bukti pendukung, bukan hanya opini.

### C.3 Elemen C — WTP Tingkat 4 atau 5

- **Maksud:** WTP dinilai dari perilaku/komitmen, bukan opini. Level 4 = history pembayaran serupa; Level 5 = minta proposal/bandingkan vendor.
- **Kelebihan:** realistis sebelum produk ada; membedakan budget verbal dari perilaku; lebih kuat dari Level 3.
- **Risiko:** Level 4 bisa untuk masalah yang berbeda (mis. bayar iklan, bukan software); Level 5 bisa sekadar permintaan sopan tanpa budget/timeline; riwayat self-reported sulit diverifikasi.
- **Pertahankan / ubah / hapus:** **Pertahankan, dengan uji relevansi dan spesifisitas.** Level 4 harus untuk masalah yang sama (bukan kategori lain); Level 5 harus menyebut budget range/timeline/decision-maker, bukan hanya "kirim proposal". Minta bukti (invoice/receipt/email) bila memungkinkan; jika tidak, turunkan ke Level 3.
- **Rekomendasi paling realistis:** "Minimal 2 dari 4 bisnis di Level 4/5; sisanya minimal Level 3. Level 4/5 harus relevan dan spesifik. Jangan wajibkan deposit/kontrak sebelum produk."

### C.4 Elemen D — Owner Confidence 1–10

- **Maksud:** memisahkan kapasitas delivery internal dari bukti pasar; menggantikan kategori error Development Feasibility di A/B/C.
- **Kelebihan:** menjawab temuan F-02 `P0-02-OWNER-REVIEW.md` §J; memberi nuansa; bisa di-anchor; membuat DF eksplisit.
- **Risiko:** subjektif; overconfidence/underconfidence; tidak ada kalibrasi; bisa dipakai untuk membenarkan Proceed meski pasar lemah.
- **Pertahankan / ubah / hapus:** **Pertahankan, dengan anchor dan bukti pendukung.** DF bukan bukti pasar; tidak boleh menutupi RP/WTP yang lemah.
- **Rekomendasi paling realistis:** "Gunakan 1–10 dengan anchor di C.9. Wajib catat alasan skor + ≥1 referensi pola reusable. DF adalah penilaian kapasitas, bukan bukti permintaan pasar."

### C.5 Elemen E — Owner Confidence minimal 7/10

- **Maksud:** ambang Proceed untuk Development Feasibility.
- **Kelebihan:** memaksa kejujuran kapasitas; 7 = pola kuat, stack familiar, scope jelas.
- **Risiko:** angka arbitrer; 7 bisa terlalu tinggi untuk modul pertama; bisa menyebabkan false negative; atau terlalu rendah jika Owner overconfident.
- **Pertahankan / ubah / hapus:** **Pertahankan 7 untuk Proceed penuh; beri jalur 5–6 = Iterate dengan pengurangan scope/prototipe; <5 = Stop/Pivot.** 7 adalah heuristik, bukan angka ilmiah.
- **Rekomendasi paling realistis:** "7/10 untuk Proceed penuh. 5–6/10 hanya boleh Iterate dengan scope reduction dan prototipe kecil. <5/10 Stop/Pivot. Catat alasan skor."

### C.6 Elemen F — Batas waktu enam minggu

- **Maksud:** timebox validasi; mencegah validation paralysis.
- **Kelebihan:** cocok untuk solo developer; memberi urgency; membatasi opportunity cost.
- **Risiko:** jadwal responden bisa molor; 6 minggu mungkin kurang untuk 4–5 bisnis dengan 2 sumber; bisa menekan Owner menurunkan standar.
- **Pertahankan / ubah / hapus:** **Pertahankan sebagai default, dengan extension 2 minggu atas persetujuan Owner dan alasan tertulis.** Bedakan deadline pengumpulan data vs deadline keputusan. Jika deadline tercapai tanpa ambang, keputusan harus eksplisit: Iterate (extend) atau Stop, bukan perpanjangan diam-diam.
- **Rekomendasi paling realistis:** "6 minggu + extension 2 minggu. Evaluasi progres minggu ke-4; jika baru 1–2 bisnis, reassess akses dan pertimbangkan Iterate/Stop."

### C.7 Kontradiksi aturan jumlah minimum dan aturan adaptive

| Aturan | Isi | Sumber |
|---|---|---|
| **#1** | Minimum **4** bisnis independen | Second Opinion §K.1; §L baris worksheet 1 |
| **#15** | Mulai **3**; jika ≥2 memenuhi kriteria → Proceed; jika tidak → lanjut 5 | Second Opinion §K.1; §L baris worksheet 15 |
| **Kontradiksi** | 3 < 4; early-exit dapat Proceed dengan 3 bisnis, di bawah minimum 4 | — |
| **Celah** | Tidak ada aturan setelah 5 bisnis jika kriteria belum terpenuhi | Second Opinion §H.2; §L baris worksheet 15 |

**Tiga opsi keputusan — tidak ada yang dipilih di sini:**

| Opsi | Aturan jumlah bisnis | Kapan Proceed | Setelah batas | Konsekuensi |
|---|---|---|---|---|
| **A. Hard floor 4** | Minimum 4; 3 hanya screening, bukan dasar Proceed | Setelah ≥4 bisnis dan semua gerbang terpenuhi | Jika 4 belum memenuhi → lanjut 5; setelah 5 → Iterate/Stop/Pivot | Paling konsisten dengan triangulasi; memperlambat Proceed; tidak ada Proceed di 3 |
| **B. Early-exit 3** | Target 4; early-exit 3 hanya jika 2 kuat + 1 pendukung | Setelah 3 bisnis jika 2 kuat independen + 1 pendukung dan gerbang per-bisnis + agregat terpenuhi | Jika syarat tidak terpenuhi → lanjut 4 → 5; setelah 5 → Iterate/Stop/Pivot | Lebih cepat; risiko n=2 idiosinkratik; butuh definisi "kuat" dan independensi |
| **C. Fixed minimum 5** | Minimum 5; tidak ada early-exit | Setelah 5 bisnis dan semua gerbang terpenuhi | Setelah 5 jika belum memenuhi → Iterate/Stop/Pivot | Paling ketat dari tiga opsi; konsisten dengan Balanced; lebih lambat |

**Aturan setelah 5 bisnis — opsi yang belum diputuskan:**

1. **Iterate:** tambah 2 bisnis fokus WTP, maksimum 2 minggu (Second Opinion §H.2).
2. **Stop/Pivot:** jika RP Sedang, WTP ≤ Tingkat 2, atau DF <5/10 (Second Opinion §H.2).
3. **Extension:** perpanjang deadline 2 minggu, lalu putuskan Iterate/Stop.
4. **Owner-defined:** aturan lain yang ditulis Owner.

Tidak ada opsi yang dipilih. Tanpa keputusan ini, baris 1 dan 15 worksheet tidak dapat diisi secara konsisten.

**Ambiguitas per-bisnis vs agregat (harus dijawab Owner):**

| Jenis ambang | Contoh | Sifat |
|---|---|---|
| **Per bisnis** | RP Tinggi + Perilaku; WTP T4/T5; OI/ES/ACC Sedang + Perilaku | Dinilai untuk setiap bisnis; **DF adalah penilaian Owner**, bukan per bisnis |
| **Agregat** | ≥2 Bukti Komersial; ≥4 Bukti Perilaku lintas semua bisnis | Dihitung dari seluruh bukti yang terkumpul, bukan per bisnis |

Frasa "≥2 memenuhi semua kriteria" memiliki tiga pembacaan:

1. **Per bisnis ketat:** masing-masing dari 2 bisnis memenuhi gerbang per-bisnis **dan** kuota agregat. Sangat sulit; DF tidak masuk akal per bisnis.
2. **Agregat:** 2 bisnis secara kolektif menghasilkan kuota agregat; gerbang per-bisnis hanya RP/WTP/DF.
3. **Campuran:** gerbang per-bisnis untuk 2 bisnis, kuota agregat dihitung dari semua bisnis yang diwawancarai. Paling dekat praktik lapangan, tetapi harus dinyatakan eksplisit.

Dokumen ini **tidak memilih** pembacaan. Owner harus menuliskan pilihannya bersama Opsi A/B/C.

### C.8 Bisnis, responden, dan bukti: tiga hal berbeda

| Konsep | Definisi | Contoh | Catatan |
|---|---|---|---|
| **Bisnis independen** | Entitas usaha berbeda kepemilikan/rantai | BIZ-001, BIZ-002 | Cabang dari bisnis yang sama **bukan** bisnis independen |
| **Responden** | Orang yang diwawancarai formal | Pemilik bisnis / pengambil keputusan | Manajer dan staf **bukan responden formal** (G17); satu bisnis dapat memiliki lebih dari satu pengambil keputusan |
| **Bukti** | Item yang diamati/didokumentasikan | Invoice, screenshot, observasi, proposal | Satu bisnis bisa menghasilkan banyak bukti |

**Aturan:**

- 4 bisnis ≠ 4 responden ≠ 4 bukti.
- Untuk penilaian **Tinggi**, minimal **2 sumber independen per bisnis** (`TASK.md` §10.2.2 aturan 6). Kombinasi yang sah: **wawancara pemilik/pengambil keputusan + observasi**, **wawancara + dokumen**, atau **observasi + dokumen**. Manajer/staf hanya terlibat dalam observasi terbatas sesuai G19 dan tidak dihitung sebagai responden.
- Jangan menghitung satu bisnis sebagai beberapa "bukti independen" hanya karena beberapa indikator.
- Jangan menghitung cabang dari bisnis yang sama sebagai bisnis independen.

### C.9 Owner Confidence bukan bukti pasar

**Development Feasibility adalah penilaian kapasitas delivery internal**, bukan bukti permintaan pasar. Skor tinggi tidak boleh menutupi Recurring Problem atau WTP yang lemah.

| Skor | Arti | Contoh |
|---|---|---|
| **1–3** | Tidak ada pola relevan; kompleks; >8 minggu; maintenance tinggi | Integrasi baru, compliance, butuh tim |
| **4–6** | Pola sebagian; 4–8 minggu; risiko manageable | Workflow mirip, stack familiar sebagian |
| **7–8** | Pola kuat; 2–4 minggu; scope jelas | Modul mirip, reusable component |
| **9–10** | Hampir siap; <2 minggu; maintenance minimal | Modul existing, config |

**Wajib:** catat alasan skor + ≥1 referensi pola reusable. Angka 7/10 adalah heuristik, bukan hasil statistik.

---

## D. Standar Willingness to Pay

### D.1 Tujuh tingkat bukti WTP

| Level | Label | Definisi | Contoh | Kategori P0-02 | Cukup untuk Proceed? |
|---|---|---|---|---|---|
| **1** | Opini | "Saya pikir saya akan bayar" tanpa detail | "Ya, saya bayar untuk ini" | Opini | ❌ Tidak |
| **2** | Budget verbal tanpa konteks | Angka budget tanpa kaitan masalah/stakeholder | "Mungkin 5 juta" saat ditanya harga | Pengalaman | ❌ Tidak |
| **3** | Budget verbal resmi | Budget sudah diverbalisasikan ke stakeholder, ada nama/peran | "Saya sudah bilang ke owner, dia setuju 10 juta" | Pengalaman / Bukti Perilaku (bersyarat) | ⚠️ Pendukung, bukan utama |
| **4** | History pembayaran serupa | Sudah bayar solusi untuk masalah yang sama | Invoice SaaS Rp 700rb/bln untuk booking | **KONFLIK:** PRD §9.4/TASK §10.2.2 = Bukti Komersial; Second Opinion §G.1 = Bukti Perilaku | ⚠️ Tergantung klasifikasi |
| **5** | Minta proposal / bandingkan vendor | Aktif minta proposal, compare vendor, minta demo | "Kirim proposal; kami bandingkan dengan 2 vendor" | **KONFLIK:** PRD §9.4/TASK §10.2.2 = Bukti Komersial; Second Opinion §G.1 = Bukti Perilaku tingkat atas | ⚠️ Tergantung klasifikasi |
| **6** | Komitmen komersial non-bayar | MOU, LOI, signed term sheet, komitmen ke vendor spesifik | "Kami mau lanjut, kirim kontrak" | Bukti Komersial | ✅ Kuat, tidak wajib |
| **7** | Pembayaran aktual | Transfer, DP, full payment | Invoice paid, DP 50% | Bukti Komersial | ✅ Paling kuat, tidak wajib |

> **Konflik klasifikasi T4/T5 (belum diselesaikan):** `PRD.md` §9.4 dan `TASK.md` §10.2.2 menempatkan "sudah membayar solusi" (T4) dan "minta proposal formal" (T5) sebagai **Bukti Komersial**. `OD-07-INDEPENDENT-SECOND-OPINION.md` §G.1 menempatkannya sebagai **Bukti Perilaku** (T5: tingkat atas). Tidak ada keputusan Owner yang menyelesaikan konflik ini.
>
> **Opsi Owner:** (1) ikuti PRD/TASK — T4 dan T5 dihitung Komersial; (2) ikuti Second Opinion §G.1 — T4/T5 dihitung Perilaku, dengan amendemen eksplisit PD-16; (3) definisi kontekstual — Komersial hanya jika ada bukti pembayaran/proposal/budget yang dapat dilihat; (4) putuskan T4 dan T5 secara terpisah.
>
> **Konsekuensi:** pilihan ini menentukan apakah T4/T5 dapat memenuhi kuota "≥2 Bukti Komersial", kombinasi wajib, dan definisi Custom-2. Sampai diputuskan, baris 6 dan 10 worksheet belum final.

> **Catatan Level 3:** Budget verbal resmi baru dihitung sebagai **Bukti Perilaku** jika ada konfirmasi spesifik dari stakeholder (nama, peran, komitmen tertulis/verbal yang jelas). Jika hanya "katanya ada budget" tanpa konfirmasi, tetap **Pengalaman**. Budget verbal tidak otomatis menjadi bukti perilaku.

> **Catatan Level 5:** Level 5 mencakup dua perilaku yang berbeda: **(5a) meminta proposal/demo** dan **(5b) membandingkan penawaran/vendor**. 5b lebih kuat karena menunjukkan proses seleksi aktif. **Bucket klasifikasi T4/T5 belum final** (lihat catatan konflik di atas); yang final hanyalah bahwa keduanya berada pada Level 5 skala WTP.

### D.2 Rekomendasi minimum untuk Proceed

1. **Minimal 2 bisnis menunjukkan Level 4 atau 5.** Jumlah total bisnis mengikuti opsi A/B/C di §C.7 (bukan otomatis 4 atau 3).
2. Sisanya minimal **Level 3** (budget verbal resmi), bukan Level 1–2.
3. **Level 4 harus relevan**: pembayaran untuk masalah yang sama, bukan kategori lain (mis. iklan, sewa, bukan software operasional).
4. **Level 5 harus spesifik**: ada budget range, timeline, dan decision-maker; bukan sekadar "kirim proposal".
5. Minta bukti pendukung (invoice, receipt, email proposal). Jika tidak bisa diverifikasi, turunkan ke Level 3.
6. **Jangan wajibkan deposit atau kontrak sebelum TITIS mempunyai produk.** Level 6–7 tidak realistis pada Phase 0.
7. **Budget verbal (Level 2/3) bukan bukti perilaku otomatis.** Level 3 hanya pendukung; keputusan Proceed tetap membutuhkan Level 4/5 pada minimal 2 bisnis.
8. **Klasifikasi T4/T5 belum final (§D.1).** Rekomendasi "minimal 2 bisnis di Level 4/5" tidak menentukan apakah T4/T5 dihitung sebagai Bukti Komersial atau Bukti Perilaku; Owner harus memutuskan klasifikasinya.

### D.3 Konsekuensi jika WTP hanya Level 3

- **Bukan Proceed.** Status = **Iterate**: minta proposal, cek budget resmi, tanyakan timeline keputusan, atau cari bisnis lain dengan history pembayaran serupa.
- WTP adalah indikator **wajib**; skor tinggi pada indikator lain tidak boleh mengompensasi WTP yang hanya Level 1–3.

---

## E. Enam Indikator dan Blocker

### E.1 Peran setiap indikator

| Indikator | Peran | Ambang Proceed (rekomendasi) | Blocker | Sumber bukti |
|---|---|---|---|---|
| **Recurring Problem (RP)** | **Wajib** | Tinggi + Bukti Perilaku | Rendah/Opini → **Stop** | Wawancara + observasi/dokumen |
| **Willingness to Pay (WTP)** | **Wajib** | Tinggi + Level 4/5 | ≤Level 2 + ES Rendah → **Stop**; hanya Level 3 → **Iterate** | Wawancara + invoice/proposal |
| **Operational Impact (OI)** | **Penguat** | Sedang + Bukti Perilaku | Rendah → **Iterate**, bukan Stop otomatis | Wawancara + observasi |
| **Existing Solution (ES)** | **Penguat** | Sedang + Bukti Perilaku | ES Rendah + WTP Rendah → **Stop** | Observasi workflow, screenshot |
| **Accessibility (ACC)** | **Penguat** | Sedang + Bukti Perilaku | Rendah → **Iterate** 2 minggu cari channel | Wawancara, referral |
| **Development Feasibility (DF)** | **Kapasitas internal** | Owner Confidence ≥7/10 + ≥1 pola | <5 → **Stop/Pivot**; 5–6 → **Iterate** | Self-assessment + pattern inventory |

> **Catatan:** Ambang RP dan WTP di atas mengasumsikan **revisi rubric P0-02**. Tanpa revisi itu, "RP Tinggi + Perilaku" dan "WTP Tinggi + Level 4/5" tidak konsisten dengan `TASK.md` §10.2.1. Lihat E.3.

### E.2 Aturan agregasi: skor total tidak boleh menutupi kelemahan kritis

1. **Tidak ada weighted sum atau rata-rata** yang bisa menutupi indikator kritis.
2. **Urutan gate:** (a) cek blocker RP dan WTP; (b) cek penguat OI, ES, ACC; (c) cek DF.
3. Jika **RP atau WTP** gagal → **Stop/Iterate** tanpa memandang skor indikator lain.
4. Jika **DF <5/10** → **Stop/Pivot**; jika 5–6/10 → **Iterate** dengan scope reduction.
5. Jika **ACC Rendah** → **Iterate** (cari channel 2 minggu), bukan Stop otomatis.
6. **Total score hanya untuk pelaporan**, bukan dasar keputusan.
7. **Bukti bertentangan:** catat keduanya, rating = Sedang, wajib follow-up observasi 1× dalam 1 minggu.
8. **Sampel kecil:** n=3–5, bukan statistik. Keputusan berbasis pola dan bukti, bukan estimasi prevalensi.
9. **Accessibility ≠ market demand.** Sulit dijangkau bukan berarti tidak ada pasar.
10. **DF ≠ validasi masalah.** Kapasitas membangun tidak membuktikan kebutuhan pasar.

### E.3 Penting: skor indikator vs tingkat bukti

`TASK.md` §10.2.1 mengikat skor **Rendah/Sedang/Tinggi** ke tingkat bukti minimum. Rekomendasi di E.1 mengubah beberapa ikatan itu. Owner perlu melihat perbedaannya sebelum memutuskan.

| Indikator | `TASK.md`: **Tinggi** butuh | `TASK.md`: **Sedang** butuh | Rekomendasi E.1 | Status |
|---|---|---|---|---|
| **RP** | Bukti Komersial (§10.2.1.1) | Bukti Perilaku (§10.2.1.1) | Tinggi + Bukti Perilaku | ⚠️ Konflik: jika hanya Perilaku, rubric menyebutnya **Sedang** |
| **OI** | Bukti Komersial (§10.2.1.2) | Bukti Perilaku (§10.2.1.2) | Sedang + Bukti Perilaku | ✅ Konsisten |
| **ES** | Bukti Komersial (§10.2.1.3) | Bukti Perilaku (§10.2.1.3) | Sedang + Bukti Perilaku | ✅ Konsisten |
| **WTP** | Bukti Komersial (§10.2.1.4) | Bukti Perilaku (§10.2.1.4) | Tinggi + Level 4/5 | ⚠️ Konflik: klasifikasi T4/T5 belum final (§D.1); jika T4/T5 = Komersial, rekomendasi "Level 4/5" tidak otomatis sama dengan "Perilaku" |
| **ACC** | Bukti Perilaku (§10.2.1.5) | Pengalaman (§10.2.1.5) | Sedang + Bukti Perilaku | ✅ Lebih ketat dari rubric |
| **DF** | Bukti Komersial (§10.2.1.6) | Bukti Perilaku (§10.2.1.6) | Owner Confidence ≥7/10 | ⚠️ Kategori error; butuh revisi rubric (F-02) |

**Tiga cara menyelesaikan — tidak ada yang dipilih di sini:**

1. **Ikuti rubric apa adanya:** RP Tinggi = Komersial; WTP Tinggi = Komersial. Ini lebih ketat dan mendekati Conservative; mungkin tidak realistis pre-product.
2. **Revisi rubric P0-02:** turunkan RP Tinggi ke Perilaku, WTP Tinggi ke Level 4/5, DF ke Owner Confidence. Ini **bukan** keputusan OD-07 saja; perlu keputusan Owner untuk merevisi P0-02.
3. **Pisahkan skor dan tingkat bukti:** skor = tingkat keparahan; tingkat bukti = batas minimum terpisah. Tetap perlu menulis ulang rubric agar tidak kontradiktif.

**Konsekuensi:** Opsi 1 paling ketat; Opsi 2/3 membutuhkan revisi P0-02 sebelum P0-05. Tidak ada opsi yang dipilih oleh dokumen ini.

### E.4 Proceed baseline `TASK.md` vs rekomendasi

`TASK.md` §10.2.4.1 menetapkan Proceed (baseline Balanced):

- semua 6 indikator minimal **Sedang**;
- **≥3 indikator Tinggi**, termasuk RP & WTP;
- ≥1 Bukti Komersial (WTP/ES);
- DF minimal Sedang;
- ACC minimal Sedang.

Rekomendasi E.1: RP Tinggi; WTP Tinggi/Level 4–5; OI/ES/ACC Sedang; DF ≥7/10; ≥2 Komersial; ≥4 Perilaku.

**Perbedaan:** `TASK.md` meminta **indikator Tinggi ketiga**; rekomendasi E.1 tidak. Dua pilihan:

1. **Pertahankan ≥3 Tinggi** — misalnya RP, WTP, dan salah satu OI/ES/ACC. Ini lebih aman dan konsisten dengan baseline.
2. **Ganti dengan gerbang RP + WTP + DF** — lebih sederhana, tetapi menurunkan jumlah indikator Tinggi dari 3 menjadi 2.

**Konsekuensi:** Opsi 1 mempertahankan standar baseline; Opsi 2 menurunkan jumlah indikator Tinggi dari 3 menjadi 2 dan harus ditulis sebagai perubahan eksplisit terhadap §10.2.4.1. Tidak ada opsi yang dipilih oleh dokumen ini.

---

## F. Enam Belas Baris Worksheet (9 Keputusan Mikro)

> Daftar ini mengikuti `OD-07-INDEPENDENT-SECOND-OPINION.md` §L, baris worksheet 1–16. **Owner tidak boleh diwakili** — kolom "Isi Owner" sengaja tidak diisi. Kolom "Rekomendasi" adalah **usulan analis, bukan keputusan**; Owner bebas memilih nilai lain. Beberapa rekomendasi (#3, #6, #8, #9) mengasumsikan **revisi rubric P0-02**; lihat E.3. Baris 1, 6, 10, dan 15 masih bergantung pada keputusan yang belum diambil (lihat C.7 dan D.1).

| ID | Pertanyaan | Pilihan | Rekomendasi | **Keputusan Owner (13 Nov 2026)** | Dampak jika tidak diputuskan | Wajib/Kondisional |
|---|---|---|---|---|---|---|
| **1** | Berapa minimum bisnis independen? | 3 / 4 / 5 / 8 / custom | **Belum final** — pilih Opsi A/B/C di §C.7 | **D1: 5 bisnis** (Balanced target) | Tidak tahu kapan berhenti rekrutmen | **Wajib** |
| **2** | Berapa minimum sumber per bisnis? | 1 sumber / 2 sumber (responden + dokumen/observasi) / 2 pengambil keputusan | **2 sumber independen** untuk indikator kritis | **D2: Min 1 responden formal (pemilik/decision-maker); manajer/staf bukan responden formal** | Penilaian Tinggi bersandar pada 1 sumber | **Wajib** |
| **3** | Recurring Problem: ambang + bukti minimum? | Rendah / Sedang / Tinggi × Opini / Pengalaman / Perilaku / Komersial | **Tinggi + Bukti Perilaku** | **D4: Tinggi + Bukti Perilaku** (termasuk RP di ≥3 High) | Masalah tidak berulang bisa lolos | **Wajib** |
| **4** | Operational Impact: ambang + bukti minimum? | Sama seperti #3 | **Sedang + Bukti Perilaku** | **D4: Sedang + Bukti Perilaku** | Fitur tidak dipakai bisa lolos | **Wajib** |
| **5** | Existing Solution: ambang + bukti minimum? | Sama seperti #3 | **Sedang + Bukti Perilaku** | **D4: Sedang + Bukti Perilaku** | Pasar jenuh/tanpa gap bisa lolos | **Wajib** |
| **6** | Willingness to Pay: ambang + bukti minimum? | Sama seperti #3 + Level WTP 1–7 | **Tinggi + Level 4/5; minimal 2 bisnis.** Klasifikasi T4/T5 belum final (§D.1) | **D3/D4: Tinggi + T4/T5 = Bukti Komersial** (WTP T4/T5 = Commercial Evidence); RP & WTP wajib di ≥3 High | Bangun tanpa bukti bayar | **Wajib** |
| **7** | Accessibility: ambang + bukti minimum? | Sama seperti #3 | **Sedang + Bukti Perilaku; Rendah = Iterate** | **D4: Sedang + Bukti Perilaku** | Segmen sulit dijangkau bisa lolos/Stop salah | **Wajib** |
| **8** | Development Feasibility: ambang + bukti minimum? | Owner Confidence 1–10 + pola reusable | **≥7/10 + ≥1 pola; 5–6 Iterate; <5 Stop** | **D11/D12/D13: DF Low/Medium/High dengan kriteria operasional; Proceed mensyaratkan DF minimal Medium; Owner Confidence 1–10 (catatan, bukan hard gate); Reusable Pattern pertimbangan dalam DF (bukan hard gate)** | Bangun di luar kapasitas | **Wajib** |
| **9** | Kombinasi indikator wajib? | RP / WTP / DF harus kuat? | **RP Tinggi ∧ WTP Tinggi/Level 4/5 ∧ ≥3 Tinggi total ∧ DF ≥7/10** (baseline ≥3 Tinggi masih diperdebatkan; lihat E.4) | **D4/D14: ≥3 indikator Tinggi (tidak wajib RP & WTP termasuk); DF tidak menggantikan; DF bukan High indicator** | Satu indikator lemah tertutup skor total | **Wajib** |
| **10** | Minimum total Bukti Komersial? | 0 / 1 / 2 / 3 | **≥2** — komposisi bergantung klasifikasi T4/T5 (§D.1) | **D1/D4: ≥1 Bukti Komersial (WTP atau Existing Solution)**; baseline Proceed = ≥3 High (tidak wajib RP & WTP — D14) | Proceed tanpa bukti uang | **Wajib** |
| **11** | Minimum total Bukti Perilaku? | 2 / 3 / 4 / 5 | **≥4** dari 6 indikator | **D1: ≥3 indikator Bukti Perilaku** (Balanced); Proceed baseline ≥3 High (bukan agregat Behavioral); **D8: Threshold Balanced diterapkan agregat pada 5 bisnis, bukti tercatat per bisnis** | Terlalu banyak opini/pengalaman | **Wajib** |
| **12** | Blocker Stop? | Daftar kondisi | **RP Opini; WTP ≤Level 2 + ES Rendah; DF <5** | **D4: RP Opini = Stop; WTP Opini + ES Rendah = Stop; DF Rendah = Stop** (per Blocker Conditions §10.2.4.2) | Owner bisa justify lanjut meski lemah | **Wajib** |
| **13** | Blocker Iterate? | Daftar kondisi | **ACC Rendah (2 minggu); bukti parsial tapi RP/WTP kuat** | **D4: ACC Rendah = Iterate→Stop; Bukti Komersial = 0 = Iterate→Stop** (per §10.2.4.2) | Iterate/Stop tidak konsisten | **Wajib** |
| **14** | Contradictory evidence? | Catat keduanya / rating / follow-up | **Catat keduanya, rating Sedang, follow-up 1 minggu** | **D4: Catat keduanya, rating Sedang, follow-up wajib** (per §10.2.4.3) | Bias konfirmasi | **Wajib** |
| **15** | Adaptive rule? | Ya / tidak; mulai 3/4/5 | **Belum final** — pilih Opsi A/B/C di §C.7 dan tetapkan aturan setelah 5 | **D6/D9/D10: Target 4 minggu, max +2 minggu extension, hard cap 6 minggu; Evaluasi final setelah 5 bisnis — jika Proceed tidak tercapai → Iterate/Stop berdasarkan bukti, tanpa aturan tambahan; No early exit — Proceed tidak ditetapkan sebelum 5 bisnis selesai** | Validasi fixed cost/berlarut | **Kondisional** (direkomendasikan) |
| **16** | Hard deadline? | 4 / 5 / 6 / 8 minggu / none | **6 minggu + extension 2 minggu (rekomendasi); sumber lain menyebut 5 minggu — Owner putuskan** | **D6: Target 4 minggu, max extension 2 minggu, hard cap 6 minggu** | Validation paralysis | **Kondisional** (direkomendasikan) |

> **Catatan penyelarasan:** #2 diperluas dari "2 responden" (Section L) menjadi **"2 sumber"** agar konsisten dengan `TASK.md` §10.2.2 aturan 6. #1 dan #15 **belum diselaraskan** — keduanya masih memuat opsi yang saling bertentangan dan harus diputuskan Owner (lihat §C.7). Ini adalah **rekomendasi/opsi analis**, bukan keputusan Owner. Hitungan: **15 komponen** (13 wajib + 2 kondisional), **9 keputusan mikro**, **16 baris worksheet**; lihat §F.2.

### F.1 Tumpang tindih dan penyederhanaan

| Kelompok | Keputusan | Catatan |
|---|---|---|
| **Tabel 6×4** | #3–#8 | Jika Owner mengisi satu tabel 6 indikator × 4 tingkat bukti, #3–#8 dapat diturunkan dari tabel itu. Tetap dicantumkan karena Section L memerlukannya. |
| **Gerbang agregat** | #9–#11 | #9 adalah kombinasi wajib; #10–#11 adalah cek total. Tidak sepenuhnya berulang karena #9 mengikat indikator tertentu, sedangkan #10–#11 menghitung agregat. |
| **Blocker** | #12–#13 | Berasal dari #3–#8, tetapi tetap perlu ditulis eksplisit sebagai aturan Stop/Iterate. |
| **Adaptive vs minimum** | #1 dan #15 | **Sudah diselaraskan** (D1, D6, D8, D9, D10) — tidak lagi kontradiktif. |
| **Deadline** | #16 | Kondisional; tidak wajib, tetapi sangat disarankan untuk solo developer. |

**Jika Owner ingin lebih sedikit keputusan:** isi #1, satu tabel 6×4 untuk #3–#8, lalu #9–#14; putuskan #15–#16 secara opsional. Itu **9 keputusan mikro** (komponen 1, 2, 9, 10, 11, 12, 13, 14, 15) yang direpresentasikan dalam **16 baris worksheet**, bukan 16 keputusan mikro.

### F.2 Rekonsiliasi hitungan

| Angka | Arti | Komposisi |
|---|---|---|
| **15 komponen** | Seluruh komponen keputusan OD-07 | 13 wajib (1–13) + 2 kondisional (14–15) |
| **9 keputusan mikro** | Komponen yang perlu keputusan Owner jika tabel 6×4 diisi penuh | Komponen 1, 2, 9, 10, 11, 12, 13, 14, 15 |
| **16 baris worksheet** | Representasi operasional di §F dan Second Opinion §L | 9 keputusan mikro + **net +5** dari ekspansi komponen 2 menjadi enam baris (#3–#8) + **net +1** dari pemisahan komponen 12 (Stop/Iterate) + 1 baris tambahan minimum sumber (#2) → 9 + 5 + 1 + 1 = 16 |

**Catatan:** baris #2 (minimum sumber per bisnis) adalah item tambahan, bukan komponen 2 dan bukan salah satu dari 15 komponen. Komponen 3–8 adalah rincian tabel 6×4 (komponen 2); jika tabel itu diisi, komponen 3–8 tidak perlu diisi terpisah. **Seluruh 15 komponen OD-07 (D1–D14 + 1) kini sudah diputuskan.**

---

## G. P0-01 Acceptance

### G.1 Tiga status yang berbeda

| Status | Apakah tercatat? | Bukti | Catatan |
|---|---|---|---|
| **Done** | ✅ Ya | `TASK.md` §5 (P0-01): "Done (protokol) — 9 November 2026 ... Owner acceptance: NOT RECORDED" | Ini status **task**, bukan acceptance Owner |
| **Verified** | ❌ Tidak | `P0-01-VERIFICATION-REPORT.md` — **NOT FOUND** | Tidak ada laporan verifikasi independen |
| **Accepted by Owner** | ❌ Tidak | Tidak ada tanggal/tanda tangan/keputusan Owner di §10.1 | Heading §10.1 "Disetujui Owner" adalah judul, bukan bukti acceptance |

### G.2 Gap

- `AGENTS.md` §3 mewajibkan dependensi task berstatus `Done` **dan** gate yang menjadi syaratnya sudah dinyatakan lolos oleh Owner.
- Acceptance criteria P0-01 di `TASK.md` §5 (P0-01): **"Protokol (§10.1) disetujui Owner"**.
- Status saat ini: **belum terpenuhi secara terdokumentasi.** Karena itu P0-05 **tidak boleh dimulai** (TASK.md §5, urutan butir 3; §10.1.14).

### G.3 Teks keputusan yang perlu diberikan Owner

Owner dapat menulis teks berikut di `P0-01-VERIFICATION-REPORT.md` (file baru) **atau** sebagai catatan bertanggal di akhir `TASK.md` §10.1:

```markdown
## P0-01 OWNER ACCEPTANCE

Saya, Aria, Owner TITIS, menyatakan telah meninjau Protokol Pengumpulan Bukti P0-01
pada TASK.md §10.1 (termasuk §10.1.1–§10.1.15) dan menyetujuinya untuk digunakan
pada P0-05.

Tanggal: [YYYY-MM-DD]
Keputusan:
  [ ] Disetujui tanpa perubahan
  [ ] Disetujui dengan catatan: ______________________
  [ ] Perlu revisi: ______________________
Catatan: ________________________________________________
Nama: Aria
```

**Catatan:** Worksheet ini **tidak mengubah status P0-01**. Hanya Owner yang dapat menyatakan acceptance.

---

## H. P0-05 Readiness

### H.1 Checklist prasyarat

| Prasyarat | Status | Bukti | Blocker? |
|---|---|---|---|
| **P0-01 acceptance** | ✅ **RECORDED** (12 Nov 2026) | §10.1; TASK.md §5 (P0-01); Owner statement recorded | ~~HARD BLOCKER~~ **RESOLVED** |
| **P0-02 rubrik + usulan OD-07** | ✅ Done | `TASK.md` §5 (P0-02); §10.2 | Tidak |
| **P0-03 kandidat segmen** | ✅ Done | `TASK.md` §5 (P0-03) | Tidak |
| **P0-04 interview guide** | ✅ Done — PASS metodologis | `TASK.md` §5 (P0-04); P0-04-OWNER-REVIEW.md | Tidak |
| **OD-07 status** | ✅ **CLOSED/RESOLVED** — D1–D14 recorded; all components decided | `PRD.md` §14 (OD-07 → Approved); `TASK.md` §10.2.3.2–3 | Tidak |
| **BD-02 (OD-07 decision)** | ✅ **CLOSED/RESOLVED** — semua 14 keputusan OD-07 resolved | `PRD.md` §14 (OD-07); `TASK.md` §5 (P0-05, urutan butir 3); §10.2.3.3 | Tidak |
| **Consent form** | ⚠️ Template ada, belum final | `P0-04-INTERVIEW-GUIDE.md` §H | Minor — finalisasi setelah P0-01 |
| **Data storage terenkripsi** | ⚠️ Belum dikonfirmasi | `TASK.md` §10.1.15 | Minor — setup sebelum wawancara |
| **Privacy checklist** | ⚠️ Template ada, belum divalidasi | `P0-04-INTERVIEW-GUIDE.md` §H | Minor — validasi vs P0-01 |
| **Identity mapping** | ⚠️ Belum dikonfirmasi | `TASK.md` §10.1.15 | Minor — setup |
| **Observation checklist + daftar dokumen** | ⚠️ Belum dikonfirmasi | `TASK.md` §10.1.15 | Minor — setup |
| **Pemahaman Owner: anonimisasi, retensi, penarikan izin** | ⚠️ Belum dikonfirmasi | `TASK.md` §10.1.15 | Minor — read-through |

### H.2 Apa yang benar-benar menghalangi wawancara pertama

**Hard blocker OD-07: RESOLVED** (13 Nov 2026).

- **BD-01 — P0-01 acceptance** — **CLOSED/RESOLVED** (12 Nov 2026).
- **BD-02 — OD-07 decision** — **CLOSED/RESOLVED** (13 Nov 2026). Semua 14 komponen OD-07 (D1–D14) disetujui Owner.

**P0-05 tetap `Not Started`** karena memerlukan persiapan operasional sebelum wawancara pertama (consent form, folder enkripsi, privacy checklist, identity mapping, observation checklist) per checklist kesiapan §10.1.15. Item-item ini dapat diselesaikan dalam **1–2 jam** (heuristik) setelah keputusan OD-07 tercatat.

**Tidak ada wawancara yang boleh dimulai sebelum persiapan operasional §10.1.15 selesai.** Worksheet ini **tidak memulai P0-05**.

---

## I. Rekomendasi Akhir

> **Dokumen ini tidak memilih Lean, Balanced, Conservative, atau Custom, dan tidak memilih Opsi A/B/C pada §C.7.** Owner tetap pemutus.

### I.1 Yang sudah diputuskan Owner (Status: 13 Nov 2026 — SELESAI)

**Semua 14 komponen OD-07 (D1–D14) telah disetujui:**

- ✅ **D1** Alternatif OD-07: **Balanced** (B); target 5 bisnis independen
- ✅ **D2** Minimum sumber per bisnis: **1 responden formal (pemilik/decision-maker)**; manajer/staf bukan responden formal
- ✅ **D3** WTP T4/T5 = **Bukti Komersial** (Commercial Evidence)
- ✅ **D4** Baseline Proceed: **≥3 indikator Tinggi** (termasuk RP & WTP); DF bukan High, tidak menggantikan bukti responden
- ✅ **D5** Revisi P0-02: **Terbatas** (klasifikasi T4/T5, ambang Balanced, baseline Proceed)
- ✅ **D6** Timebox: **Target 4 minggu, max extension 2 minggu, hard cap 6 minggu**
- ✅ **D7** Development Feasibility: DF = penilaian Owner, terpisah dari bukti responden, bukan High indicator
- ✅ **D8** Threshold Balanced: **diterapkan agregat pada 5 bisnis**; bukti tetap tercatat per bisnis; minimal 1 formal respondent per bisnis
- ✅ **D9** Evaluasi final: **setelah 5 bisnis selesai**; jika Proceed tidak tercapai → Iterate/Stop berdasarkan bukti; tidak ada aturan tambahan
- ✅ **D10** Early exit: **tidak ada** — Proceed tidak ditetapkan sebelum 5 bisnis selesai divalidasi
- ✅ **D11** DF numeric threshold: **Low / Medium / High** dengan kriteria operasional; **Proceed mensyaratkan DF minimal Medium**
- ✅ **D12** Owner Confidence: **skala 1–10**; catatan keyakinan, **bukan hard gate**
- ✅ **D13** Reusable Pattern: **pertimbangan dalam DF**, tidak wajib untuk DF Medium, **bukan hard gate**
- ✅ **D14** Komposisi 3 High indicators: **minimum 3 High untuk Proceed; tidak wajib RP & WTP termasuk di dalamnya**

**BD-02 Status:** **CLOSED/RESOLVED** — Semua hard blocker OD-07 telah diselesaikan.

> **Catatan:** BD-02 closure berarti OD-07 tidak lagi menghalangi P0-05. Namun P0-05 tetap `Not Started` karena memerlukan persiapan operasional (consent form, folder enkripsi, privacy checklist, identity mapping, observation checklist) per checklist kesiapan §10.1.15. G0 tetap `NOT SUBMITTED`.

### I.2 Catatan analitis (bukan keputusan)

- **Custom-1 Enhanced** adalah kerangka paling rinci, tetapi parameter kuantitas dan aturan adaptive-nya belum final; ia tidak "siap pakai" tanpa keputusan Owner.
- **Balanced** adalah alternatif yang sah dan tidak pernah dilarang; ia membutuhkan lebih sedikit keputusan, tetapi tetap memerlukan perbaikan WTP/DF.
- **Lean** dan **Conservative** memiliki konsekuensi yang sudah dicatat di §B; tidak ada yang otomatis cocok tanpa mengecek akses bisnis dan toleransi risiko Owner.

### I.3 Langkah berikutnya setelah Owner memutuskan

1. **Catat P0-01 acceptance** — gunakan template G.3.
2. **Pilih OD-07 dan isi keputusan** — gunakan tabel F; selesaikan C.7 dan D.1 lebih dulu.
3. **Catat keputusan** di `PRD.md` §14 (OD-07 → `Approved` dengan detail) **atau** `TASK.md` §10.2.3 (baris "OD-07 Owner Decision").
4. **Update status** P0-05 → `In Progress` dan Phase 0 → `In Progress` hanya setelah keputusan tercatat.
5. **Mulai P0-05** hanya setelah P0-01 acceptance dan OD-07 tercatat; siapkan consent, folder enkripsi, privacy checklist, identity mapping, dan observation checklist.

---

## J. NOT VERIFIED

### J.1 Item yang belum terverifikasi

| Item | Status | Alasan |
|---|---|---|
| P0-01 acceptance | **NOT VERIFIED** | Tidak ada file verifikasi; tidak ada catatan bertanggal di §10.1 |
| OD-07 decision | **NOT VERIFIED** | Masih `Open` di `PRD.md` §14 |
| Actual interviews (P0-05) | **NOT RUN** | Diblokir BD-01 + BD-02 |
| Business access feasibility | **NOT VERIFIED** | Belum ada outreach |
| Owner Confidence self-assessment | **NOT ASSESSED** | Owner belum diminta |
| Reusable pattern inventory | **NOT VERIFIED** | Belum diaudit |
| Consent form final | **NOT VERIFIED** | Baru template di P0-04 §H |
| Encrypted storage setup | **NOT VERIFIED** | Belum dikonfirmasi |
| Privacy checklist validation | **NOT VERIFIED** | Belum divalidasi vs P0-01 |
| Statistical basis for thresholds | **NOT VERIFIED** | Semua angka heuristik |
| Klaim "Balanced dilarang" | **NOT VERIFIED** | Tidak ada keputusan Owner; klaim historis sudah dikoreksi |
| Adaptive rule (minimum 4 vs mulai 3; aturan setelah 5) | **UNRESOLVED** | Belum ada keputusan Owner; lihat C.7 |
| Klasifikasi WTP T4 dan T5 | **UNRESOLVED** | PRD/TASK dan Second Opinion §G.1 berbeda; lihat D.1 |
| Batas per-bisnis vs agregat | **UNRESOLVED** | Tiga pembacaan; lihat C.7 |

### J.2 Konflik / ketidaksesuaian yang ditemukan

| # | Konflik | Lokasi | Dampak | Tindakan |
|---|---|---|---|---|
| **K-01** | "B prohibited" / "Owner melarang B" tidak didukung keputusan Owner | `TASK.md` §5 (OD-07-REVIEW, historis); `OD-07-OWNER-REVIEW.md` §A/§D.2 versi awal | Menyesatkan; Balanced seolah tidak sah | Sudah dikoreksi pada DOC-04-REPAIR; tidak ada alternatif yang dilarang |
| **K-02** | `P0-04-OWNER-REVIEW.md` menyebut OD-07 diputuskan "di G1" | `P0-04-OWNER-REVIEW.md` §H.1/§I (BD-02) | Ambigu; kebutuhan sebenarnya **sebelum P0-05** | Gunakan `TASK.md` §5 dan `PRD.md` §14 (OD-07) sebagai acuan |
| **K-03** | Heading §10.1 "Disetujui Owner" tanpa tanggal/tanda tangan | `TASK.md` §10.1 | Acceptance tidak terbukti | Isi template G.3 |
| **K-04** | Custom-1 Enhanced: minimum 4 vs early-exit 3 | `OD-07-INDEPENDENT-SECOND-OPINION.md` §K.1; §L baris worksheet 1 dan 15 | Aturan jumlah minimum kontradiktif | Pilih Opsi A/B/C di C.7 |
| **K-05** | P0-02 merekomendasikan Balanced, tetapi teks historis `TASK.md` menyebut B prohibited | `P0-02-OWNER-REVIEW.md` §E.3; `TASK.md` §5 (historis) | Rekomendasi dan catatan task bertentangan | Sudah dikoreksi pada DOC-04-REPAIR |
| **K-06** | Rekomendasi RP/WTP/DF di second opinion tidak konsisten dengan rubric `TASK.md` §10.2.1: RP/WTP "Tinggi" di rubric butuh Bukti Komersial, sedangkan rekomendasi memakai Perilaku/Level 4–5; DF butuh revisi rubric | `TASK.md` §10.2.1.1, §10.2.1.4, §10.2.1.6; `OD-07-INDEPENDENT-SECOND-OPINION.md` §F | Threshold bisa kontradiktif dengan rubric yang dipakai P0-05 | Putuskan apakah P0-02 direvisi (Opsi 2/3 E.3) atau ikuti rubric apa adanya (Opsi 1) |
| **K-07** | Rekomendasi kombinasi #9 tidak memasukkan syarat "≥3 indikator Tinggi" dari baseline Proceed `TASK.md` §10.2.4.1 | `TASK.md` §10.2.4.1; `OD-07-INDEPENDENT-SECOND-OPINION.md` §F | Proceed bisa lebih longgar dari baseline tanpa keputusan eksplisit | Pertahankan ≥3 Tinggi (E.4 Opsi 1) atau tulis perubahan eksplisit (Opsi 2) |
| **K-08** | Tidak ada aturan setelah 5 bisnis; ambang per-bisnis vs agregat ambigu | `OD-07-INDEPENDENT-SECOND-OPINION.md` §K.1, §L baris worksheet 15 | Proceed/Iterate/Stop tidak dapat dioperasionalkan | Pilih Opsi A/B/C dan aturan setelah 5 di C.7 |
| **K-09** | Klasifikasi WTP T4/T5 berbeda antara PRD/TASK dan Second Opinion §G.1 | `PRD.md` §9.4; `TASK.md` §10.2.2; `OD-07-INDEPENDENT-SECOND-OPINION.md` §G.1 | Min total Komersial, kombinasi wajib, dan Custom-2 berubah | Pilih klasifikasi di D.1 |
| **K-10** | Hitungan 15 komponen / 9 keputusan mikro / 16 baris worksheet sering tertukar | `OD-07-OWNER-REVIEW.md` §F.2; `OD-07-INDEPENDENT-SECOND-OPINION.md` §F/§L; worksheet §F | Owner salah mengira harus mengisi 16 keputusan | Gunakan rekonsiliasi F.2: 15 = 13+2; 9 = komponen 1,2,9–15; 16 = 9+5+1+1 |

---

## K. Execution Log

### K.1 Sumber yang dibaca

| File | Status | Bagian yang dipakai |
|---|---|---|
| `AGENTS.md` | ✅ Dibaca | §1–§12 (aturan perilaku, larangan, pelaporan) |
| `PRD.md` | ✅ Dibaca | §1.1, §9, §14 (Decision Register), §15 |
| `TASK.md` | ✅ Dibaca | §5 (Phase 0), §10.1 (P0-01), §10.2 (P0-02), §10.1.14–§10.1.15 |
| `P0-02-OWNER-REVIEW.md` | ✅ Dibaca | F-02, §E.3, rekomendasi Balanced |
| `OD-07-OWNER-REVIEW.md` | ✅ Dibaca | §A, §C, §D, §F.2, §I, §J |
| `OD-07-INDEPENDENT-SECOND-OPINION.md` | ✅ Dibaca | §C, §D, §E, §F, §G, §H, §I, §J, §K, §L |
| `P0-04-OWNER-REVIEW.md` | ✅ Dibaca | §F.2, BD-01, BD-02, readiness |
| `P0-01-VERIFICATION-REPORT.md` | ❌ **NOT FOUND** | Glob di `/tis` tidak menemukan file |
| `P0-03-CANDIDATE-SEGMENTS.md` | ✅ Dibaca (sebelumnya) | 7 segmen, 3 Prioritas Tinggi |
| `P0-04-INTERVIEW-GUIDE.md` | ✅ Dibaca (sebelumnya) | 20 pertanyaan, §H consent/privacy |

### K.2 Perintah yang dijalankan

```text
read AGENTS.md
read PRD.md
read TASK.md
read P0-02-OWNER-REVIEW.md
read OD-07-OWNER-REVIEW.md
read OD-07-INDEPENDENT-SECOND-OPINION.md
read P0-04-OWNER-REVIEW.md
read P0-03-CANDIDATE-SEGMENTS.md
read P0-04-INTERVIEW-GUIDE.md
grep TASK.md "10.1 / 10.2"
grep PRD.md "14. Decision Register"
glob P0-01-VERIFICATION-REPORT.md → NOT FOUND
```

### K.3 File yang dibuat

- `docs/decisions/OD-07-OWNER-DECISION-WORKSHEET.md` (file ini; sebelum DOC-04 berada di root)

### K.4 Tidak ada modifikasi (status saat dokumen awal dibuat)

Tidak ada perubahan pada `PRD.md`, `TASK.md`, `OD-07-OWNER-REVIEW.md`, `OD-07-INDEPENDENT-SECOND-OPINION.md`, atau file lain pada saat dokumen ini pertama dibuat. Tidak ada wawancara, tidak ada pengumpulan bukti, tidak ada perubahan status task. **Revisi repair 12 November 2026** mengubah dokumen ini dan tiga dokumen OD-07 lain; lihat K.6.

### K.5 Laporan Task Awal (AGENTS.md §8) — historis

> **Catatan:** Ini adalah log task awal. Angka dan rujukan di dalamnya sudah dikoreksi pada revisi repair 12 November 2026; lihat K.6.

```markdown
## Laporan Task
- Task ID: OD-07-DECISION-BRIEF
- Ringkasan perubahan: Lembar keputusan Owner dibuat (OD-07-OWNER-DECISION-WORKSHEET.md) — perbandingan 4 alternatif, audit Custom-1 Enhanced (6 elemen + kontradiksi jumlah minimum), standar WTP 7 tingkat, 6 indikator + blocker, 16 baris worksheet (9 keputusan mikro), status P0-01 acceptance, kesiapan P0-05, opsi keputusan.
- File yang diubah: OD-07-OWNER-DECISION-WORKSHEET.md (baru)
- Perintah yang DIJALANKAN dan hasilnya:
  - read AGENTS.md, PRD.md, TASK.md, P0-02-OWNER-REVIEW.md, OD-07-OWNER-REVIEW.md, OD-07-INDEPENDENT-SECOND-OPINION.md, P0-04-OWNER-REVIEW.md, P0-03-CANDIDATE-SEGMENTS.md, P0-04-INTERVIEW-GUIDE.md — berhasil
  - glob P0-01-VERIFICATION-REPORT.md — NOT FOUND
- Hasil pengujian: Audit konsistensi internal (referensi §, status task, decision ID) — PASS dengan 10 konflik dicatat di §J.2
- Pengujian yang tidak dijalankan (NOT RUN) / tidak terverifikasi (NOT VERIFIED):
  - P0-01 acceptance — NOT VERIFIED (file tidak ada, tidak ada catatan bertanggal)
  - OD-07 decision — NOT VERIFIED (masih Open)
  - Wawancara P0-05 — NOT RUN (diblokir)
  - Business access, Owner Confidence, reusable pattern inventory — NOT VERIFIED
- Konflik atau ketidaksesuaian dokumen yang ditemukan: K-01 s.d. K-10 (§J.2)
- Keputusan yang membutuhkan Owner: (1) P0-01 acceptance; (2) pilihan OD-07 + 9 keputusan mikro (16 baris worksheet); (3) Opsi kuantitas A/B/C dan aturan setelah 5; (4) klasifikasi WTP T4/T5; (5) revisi P0-02 jika memilih Opsi 2/3 E.3; (6) baseline "≥3 Tinggi" (E.4); (7) deadline.
- Status akhir: NEEDS OWNER DECISION
```

### K.6 Repair Log 12 November 2026

| # | Koreksi | Sebelum | Sesudah | Sumber |
|---|---|---|---|---|
| R-1 | Aturan minimum bisnis vs adaptive | "Target 4; early-exit 3" disajikan sebagai satu rekomendasi | Opsi A (hard floor 4), B (early-exit 3), C (fixed 5) dengan konsekuensi; tidak ada yang dipilih | Audit OD-07 v4 §7.6; Second Opinion §K.1/§L |
| R-2 | Aturan setelah 5 bisnis | Tidak ada | Empat opsi setelah 5 (Iterate/Stop/Extension/Owner-defined), belum diputuskan | Audit §7.6.D–F |
| R-3 | Per-bisnis vs agregat | "≥2 memenuhi semua kriteria" ambigu | Tabel per-bisnis vs agregat + tiga pembacaan; Owner harus memilih | Audit §7.6.C |
| R-4 | Klasifikasi WTP T4/T5 | T4/T5 disebut Bukti Perilaku | Ditandai KONFLIK: PRD/TASK = Komersial; Second Opinion §G.1 = Perilaku; empat opsi | PRD §9.4; TASK §10.2.2; Second Opinion §G.1 |
| R-5 | Hitungan komponen | 13/16/12 keputusan mikro tertukar | 15 komponen (13+2), 9 keputusan mikro, 16 baris worksheet | Audit §3.4.1/§8 |
| R-6 | Rujukan baris | Banyak nomor baris usang | Diganti rujukan section; nomor baris hanya untuk baris worksheet | Verifikasi aktual |
| R-7 | BD-02 | Tidak ada baris terpisah di tabel status | Baris BD-02 terpisah di §A.2.1 dan §H.1 | Temuan audit |
| R-8 | Klaim "Balanced dilarang" | Seolah masih menjadi konflik aktif | Ditandai historis dan sudah dikoreksi | DOC-04-REPAIR; Owner Review §A/§D.2 |

**Status yang dipertahankan:** OD-07 **OPEN**; BD-01 **OPEN**; BD-02 **OPEN**; P0-05 **NOT STARTED**; G0 **NOT SUBMITTED**; Custom-2 **UNRESOLVED / UNVERIFIED**. Tidak ada alternatif yang dipilih dan tidak ada acceptance P0-01 yang dicatat.

---

**End of OD-07-OWNER-DECISION-WORKSHEET.md**
