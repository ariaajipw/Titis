# OD-07-INDEPENDENT-SECOND-OPINION
**Independent Market Research Methodologist & Product Strategy Reviewer — Read-Only Report**

**Tanggal:** 10 November 2026  
**Revisi repair:** 12 November 2026 — koreksi jumlah komponen, aturan adaptive, klasifikasi WTP T4/T5, batas per-bisnis vs agregat, dan rujukan. **Tidak ada keputusan OD-07 yang diambil.**  
**Model Role:** Independent Reviewer (bukan agent eksekusi)  
**Scope:** Second opinion independen terhadap OD-07-OWNER-REVIEW.md untuk keputusan Owner OD-07

---

## A. Executive Summary

Dokumen **OD-07-OWNER-REVIEW.md** merupakan audit metodologis yang **solid, terstruktur, dan jujur tentang keterbatasan heuristiknya**. Kerangka 12 kriteria + kesesuaian solo developer (kriteria ke-13) lengkap. Tabel perbandingan 4 alternatif (Lean/Balanced/Conservative/Custom) transparan dengan trade-off eksplisit. Decision matrix §F.1 actionable. Checklist **15 komponen §F.2 (13 wajib + 2 kondisional)** **wajib diisi Owner** sebelum P0-05 — ini kontribusi paling berharga.

**Temuan Utama (Challenge Points):**

1. **Kriteria "Jumlah minimum bisnis" ≠ "Jumlah responden" ≠ "Jumlah bukti"** — OD-07-OWNER-REVIEW.md §C.1 membedakan kolom 1 (bisnis) tapi analisis §D.3 masih mengeluhkan "akses 8 bisnis" tanpa memisahkan: 8 bisnis × 1 responden ≠ 8 bukti independen. Perlu eksplisit: *satu bisnis bisa menghasilkan bukti untuk 6 indikator*.

2. **Conservative (C) direkomendasikan untuk "solo developer yang tidak bisa salah bangun"** (§A, §D.3 pada versi awal) — tapi **false negative tinggi + 8–12 minggu + butuh 8 bisnis** menciptakan risiko *validation paralysis*. Solo developer tanpa jaringan rujukan kuat **tidak akan selesai Conservative**. Argumen "proteksi maksimum" valid, tapi **konteks eksekusi TITIS (belum ada akses bisnis tervalidasi)** membuat Conservative berisiko *tidak pernah mulai*.

3. **Balanced (B) sempat disebut "dilarang Owner", tetapi klaim itu tidak didukung keputusan Owner dan telah dikoreksi** — justru paling dekat dengan Custom-1 (Pragmatis Solo Dev). Perbedaan nyata hanya: B butuh 5 bisnis vs Custom-1 4; B butuh ≥3 Bukti Perilaku vs Custom-1 ≥4; B butuh ≥1 Bukti Komersial vs Custom-1 ≥2. **Owner boleh memilih B secara langsung** — tidak ada larangan substansi.

4. **Development Feasibility di A/B/C semua lemah** — §I M-02 benar: tidak ada Owner Confidence scale. Tapi §F.2 sudah memperbaikinya untuk Custom. **Ini bukan kelemahan OD-07-OWNER-REVIEW.md, tapi kelemahan definisi asli di TASK.md §10.2.3**.

5. **WTP evidence standards** — §D.1–D.3 masih mengacu "Bukti Perilaku/Komersial" tanpa memisahkan 7 tingkat bukti WTP (opini → pembayaran). §F.2 hanya "Tinggi + Bukti Komersial". Perlu granularitas §G.

6. **P0-01 acceptance gap (BD-01) benar-benar blocker** — tidak ada `P0-01-VERIFICATION-REPORT.md`, tidak ada catatan Owner di §10.1. P0-05 **tidak boleh mulai** sebelum ini terpecahkan.

**Kesimpulan analitis (tidak memutuskan):**  
Dokumen ini **tidak memilih** Lean, Balanced, Conservative, atau Custom. Conservative terlalu kaku untuk konteks "belum ada akses bisnis", Lean terlalu longgar untuk "solo developer tidak bisa salah bangun", Balanced substansial dan tidak dilarang; Custom memberi Owner kendali penuh tetapi parameternya belum final. §F.2 memuat **15 komponen (13 wajib + 2 kondisional)**, yang dapat diringkas menjadi **9 keputusan mikro** jika tabel 6×4 diisi penuh. Opsi dan konsekuensinya disajikan di §K.3 tanpa dipilih.

---

## B. Source Verification

| File | Status saat review (10 Nov) | Status verifikasi repair (12 Nov) |
|---|---|---|
| AGENTS.md | ✅ Read (245 lines) | Rev 7, 296 baris; rujukan memakai section |
| PRD.md | ✅ Read (745 lines) | Rev 7, 746 baris; rujukan memakai section |
| ARCHITECTURE.md | ✅ Read (731 lines) | Rev 6, 731 baris (tidak berubah) |
| DESIGN.md | ✅ Read (386 lines) | Rev 5, 386 baris (tidak berubah) |
| TASK.md | ✅ Read (722 lines) | Rev 14, 1148 baris; rujukan memakai section |
| OD-07-OWNER-REVIEW.md | ✅ Read (266 lines) | Direvisi 12 Nov; rujukan memakai section |
| P0-02-OWNER-REVIEW.md | ✅ Read (578 lines) | Tidak berubah; rujukan memakai section |
| P0-03-CANDIDATE-SEGMENTS.md | ✅ Read (566 lines) | Tidak berubah |
| P0-04-INTERVIEW-GUIDE.md | ✅ Read (505 lines) | Tidak berubah |
| P0-04-OWNER-REVIEW.md | ✅ Read (305 lines) | Tidak berubah |
| P0-01-VERIFICATION-REPORT.md | ❌ **NOT FOUND** | Tetap **NOT FOUND** — BD-01 |

**Catatan:** Nomor baris pada kolom "saat review" adalah status 10 November 2026; beberapa dokumen telah direvisi setelahnya. Rujukan di body laporan ini menggunakan **section**, bukan nomor baris, kecuali "baris worksheet" pada §L. Tidak ada path/file di luar `/tis` yang direferensikan sebagai wajib.

---

## C. Audit Empat Alternatif OD-07

### C.1 Kriteria 1: Jumlah Minimum Bisnis / Sumber Bukti Independen

| Alternatif | Nilai | Audit |
|---|---|---|
| A. Lean | 3 bisnis | **Heuristik** — tidak ada basis statistik. 3 memungkinkan triangulasi minimal tapi rapuh: 1 drop-out = 2 bisnis (tidak triangulasi). |
| B. Balanced | 5 bisnis | **Heuristik** — "professional standard" qualitative research (Creswell, Ritchie). 5 bisnis = 1 segment adequate per P0-03 3 Prioritas Tinggi → butuh 15 bisnis total kalau validasi per segmen. |
| C. Conservative | 8 bisnis | **Heuristik** — naik dari 5 tanpa justifikasi proporsional. 8 bisnis × 3 segmen = 24 bisnis (tidak realistis solo dev). |
| D. Custom | Owner tentukan | **Paling jujur** — Owner mengakui keterbatasan akses. |

**Temuan:** Jumlah bisnis **disamakan dengan jumlah sumber bukti** di §C.1. **Ini salah.** Satu bisnis bisa memberikan bukti untuk 6 indikator sekaligus (observasi + dokumen + wawancara pemilik/pengambil keputusan + invoice + kontrak; observasi staf terbatas sesuai G19). **Perlu pemisahan eksplisit:**
- Minimum bisnis (unit analisis)
- Minimum responden per bisnis (triangulasi internal)
- Minimum bukti per indikator (kualitas)

**Rekomendasi:** Custom wajib mendefinisikan "minimal **2 sumber independen** per bisnis untuk indikator kritis". Sumber dapat berupa **responden formal (pemilik/pengambil keputusan)** ditambah **dokumen atau observasi**; manajer dan staf **bukan responden formal** dan hanya terlibat dalam observasi terbatas sesuai G17/G19 (`TASK.md` §10.1.3). Jumlah bisnis belum final (§K.3).

---

### C.2 Kriteria 2: Kualitas Bukti Minimum per Indikator

| Alternatif | Nilai | Audit |
|---|---|---|
| A. Lean | Min 2 indikator Bukti Perilaku; sisanya Pengalaman | **Terlalu longgar** — 4 indikator boleh "Pengalaman" (tingkat 2/4). Bisa Proceed dengan 0 Bukti Komersial. |
| B. Balanced | Semua 6 min Pengalaman; ≥3 Perilaku; ≥1 Komersial | **Standar wajar** — tapi "≥1 Komersial" bisa terpenuhi Existing Solution saja, WTP tetap Pengalaman. |
| C. Conservative | Semua 6 min Perilaku; ≥3 Komersial | **Ketat** — tapi "≥3 Komersial" ambigu: WTP Komersial + Existing Solution Komersial + Dev Feasibility Komersial? Dev Feasibility tidak punya "Komersial" secara alami. |
| D. Custom | Owner tentukan kombinasi | **Perlu eksplisit** — definisikan tabel 6×4 penuh. |

**Temuan:** Conservative §C.1 menyatakan "≥3 Bukti Komersial" tapi Development Feasibility (indikator ke-6) **tidak memiliki tingkat "Bukti Komersial" yang alami** — Owner Confidence dan reusable pattern bukan transaksi komersial. Ini *category error*.

**Rekomendasi:** Custom wajib redefinisi tingkat bukti untuk Dev Feasibility: "Owner Confidence ≥ 7/10 + ≥1 reusable pattern" = setara Bukti Perilaku (bukan Komersial).

---

### C.3 Kriteria 3: Jumlah Minimum Bukti (Total Evidence Count)

**Tidak terdefinisi eksplisit di §C.1** — hanya "kualitas minimum per indikator". §F.2 memperbaikinya: "Minimum total Bukti Komersial lintas indikator ≥2" dan "Minimum total Bukti Perilaku ≥4". **Ini harus jadi komponen wajib OD-07**, bukan opsional.

---

### C.4 Kriteria 4: Tingkat Kualitas Bukti (4 Tingkat)

Sumber: P0-02 rubrik 4 tingkat: **Opini (1) → Pengalaman (2) → Bukti Perilaku (3) → Bukti Komersial (4)**.

| Alternatif | Audit |
|---|---|
| A | Boleh 4 indikator tingkat 2 (Pengalaman) — **risiko opini berpura-pura perilaku** |
| B | Minimal tingkat 2 semua, ≥3 tingkat 3, ≥1 tingkat 4 — **seimbang** |
| C | Minimal tingkat 3 semua, ≥3 tingkat 4 — **ketat tapi Dev Feasibility level 4 tidak terdefinisi** |
| D | Owner definisikan mapping 6 indikator × 4 tingkat — **paling tepat** |

**Temuan:** Level 4 "Bukti Komersial" untuk **Existing Solution** = apa? Invoice kompetitor? Kontrak SaaS berlangganan? Perlu definisi operasional per indikator.

---

### C.5 Kriteria 5: Recurring Problem (RP)

| Alternatif | Ambang | Audit |
|---|---|---|
| A | Termasuk "3 kritis" (harus terisi) | Ambigu: "terisi" = tingkat berapa? |
| B | Semua 6 terisi; tidak ada "Rendah" >1 | Lebih jelas tapi "Rendah" = tingkat 1 (Opini) atau 2 (Pengalaman)? |
| C | **Wajib Tinggi** (bersama WTP) | **Paling jelas** — tapi "Tinggi" = tingkat 3 (Perilaku) atau 4 (Komersial)? §C.1 tidak spesifik. |
| D | Owner tentukan | Harus definisikan: "RP minimal Tinggi (tingkat 3/4) + bukti minimal Perilaku" |

**Temuan:** Conservative "Wajib Tinggi" baik, tapi **tidak terdefinisi apakah "Tinggi" = skor rubrik ≥3 atau tingkat bukti ≥3**. Dua skala berbeda.

---

### C.6 Kriteria 6: Operational Impact (OI)

| Alternatif | Ambang | Audit |
|---|---|---|
| A | Termasuk "3 kritis" | Sama ambigu |
| B | Sama B | Sama ambigu |
| C | Minimal **Sedang** (semua 6) | "Sedang" = tingkat 2 (Pengalaman) atau skor rubrik 2? |
| D | Owner tentukan | Perlu eksplisit |

---

### C.7 Kriteria 7: Existing Solution (ES)

| Alternatif | Ambang | Audit |
|---|---|---|
| A | Tidak spesifik | Celah — bisa Proceed tanpa tahu kompetisi |
| B | Min ≥1 Bukti Komersial (WTP atau ES) | **Logika aneh** — WTP *atau* ES? Bukan keduanya? |
| C | **Wajib Bukti Komersial** (ES masuk 3 yg wajib komersial) | **Kategori error** — ES "Bukti Komersial" = bukti bisnis *sudah bayar kompetitor* (invoice, kontrak). Bisa, tapi sulit didapatkan wawancara. |
| D | Owner tentukan (mis. ES = Bukti Perilaku minimal) | **Paling realistis** — observasi workflow manual/spreadsheet = Bukti Perilaku |

**Rekomendasi:** ES minimal **Bukti Perilaku** (observasi workflow ada, screenshot spreadsheet, demo manual process). "Bukti Komersial" untuk ES terlalu berat dan tidak diperlukan untuk validasi masalah.

---

### C.8 Kriteria 8: Willingness to Pay (WTP)

| Alternatif | Ambang | Audit |
|---|---|---|
| A | Termasuk "3 kritis" | Boleh Pengalaman — **berbahaya** |
| B | Min **Bukti Perilaku** | **Wajar minimum** — ada bukti perilaku bayar (langganan, proposal, freelance) |
| C | **Wajib Bukti Komersial** | **Deposit, kontrak, PO, budget resmi** — ideal tapi *sangat sulit* sebelum produk ada |
| D | Owner tentukan | Perlu 7 tingkat granular (lihat §G) |

**Temuan Krusial:** **WTP "Bukti Komersial" sebelum produk ada = kontradiksi**. Responden tidak bisa deposit untuk produk yang belum exist. Maksimal realistis: **verbal budget resmi ke stakeholder + history pembayaran solusi serupa + request proposal**. Ini **Bukti Perilaku tingkat atas**, bukan Komersial penuh.

**Rekomendasi:** WTP minimal **Bukti Perilaku tingkat 3+** (verbal budget resmi + history bayar serupa + minta proposal), **bukan** wajib deposit/kontrak.

---

### C.9 Kriteria 9: Accessibility

| Alternatif | Ambang | Audit |
|---|---|---|
| A | Dievaluasi, tidak di-ambang | Risiko lanjut segmen sulit dijangkau |
| B | Minimal Sedang | Wajar |
| C | Minimal Sedang (kecuali dikecualikan) | Wajar tapi "dikecualikan" = loophole |
| D | Owner tentukan (mis. Rendah = auto-Iterate) | **Paling cerdas** — Accessibility Rendah → Iterate (cari channel), bukan Stop |

**Rekomendasi:** Custom definisikan: Accessibility Rendah = **Iterate wajib** (cari referral/channel baru, max 2 minggu), bukan Stop.

---

### C.10 Kriteria 10: Development Feasibility (DF)

| Alternatif | Ambang | Audit |
|---|---|---|
| A | Tidak di-ambang | **Celak besar** — bisa lanjut modul kompleks tanpa evaluasi solo feasible |
| B | Minimal Sedang | "Sedang" ambigu tanpa Owner Confidence |
| C | Minimal **Bukti Perilaku** | **Kategori error** — DF tidak punya "Bukti Perilaku" alami |
| D | Owner tentukan (Owner Confidence ≥ 7/10 + reusable pattern ≥ 1) | **Satu-satunya yang benar** — DF = Owner self-assessment, bukan responden |

**Temuan:** **Semua A/B/C salah mengategorikan DF**. DF dievaluasi **Owner**, bukan responden (TASK.md §10.2.1.6, P0-02-OWNER-REVIEW.md F-02). P0-02-OWNER-REVIEW.md F-02 sudah merekomendasikan **Owner Confidence scale (1–10) + reusable pattern count** sebagai bukti DF. Custom **wajib** pakai ini.

---

### C.11 Kriteria 11: Risiko False Positive / False Negative

| Alternatif | FP | FN | Audit |
|---|---|---|---|
| A | Tinggi | Rendah | Benar — screening cepat |
| B | Sedang | Sedang | Benar — trade-off standar |
| C | Rendah | **Tinggi** | **Benar tapi understated** — FN tidak cuma "banyak peluang terbuang", tapi **validasi tidak selesai** karena 8 bisnis tidak tercapai |
| D | Owner tentukan | Owner tentukan | Owner harus pilih: toleransi FP (salah bangun) vs FN (tidak pernah bangun) |

**Tambahan:** Untuk solo developer, **False Negative = tidak pernah launch** (karena validasi berlarut). **False Positive = bangun salah, belajar, pivot** (4–8 minggu dev). **FP lebih murah dari FN** jika Owner siap Iterate. Conservative terbalik: menghindari FP tapi menciptakan FN sistemik.

---

### C.12 Kriteria 12: Waktu dan Biaya Validasi

| Alternatif | Estimasi | Audit |
|---|---|---|
| A | ~2–3 minggu (3 bisnis × 1–2 kunjungan) | **Heuristik** — asumsi akses mudah, 1 kunjungan cukup. Realistis: 4–6 minggu kalau scheduling sulit. |
| B | ~4–6 minggu (5 bisnis × 1–2 kunjungan + follow-up) | **Heuristik** — follow-up untuk naikkan bukti butuh waktu. |
| C | ~8–12 minggu (8 bisnis × 2–3 kunjungan + follow-up mendalam) | **Heuristik** — 2–3 kunjungan/bisnis = 16–24 kunjungan total. Solo dev: **2–3 bulan kalender**. |
| D | Owner tentukan (mis. 4 minggu hard deadline, max 6 bisnis) | **Paling realistis** — Owner mengenal kapasitas mingguannya. |

**Catatan:** Semua angka **heuristik/estimasi**, bukan data. Harus dilabeli sebagai tali.

---

### C.13 Kriteria 13: Kesesuaian untuk Solo Developer TITIS

| Alternatif | Kesimpulan OD-07-OWNER-REVIEW.md | Audit Independen |
|---|---|---|
| A | Cocok jika siap Iterate/Pivot cepat | **Benar** — tapi Phase 0 diulang 2–3 kali = 2–3 bulan total. Bisa lebih lama dari Conservative sekali jalan. |
| B | Cocok jika ingin keyakinan wajar | **Benar** — tidak ada larangan Owner. Substansi: Custom-1 ≈ B. |
| C | **Paling cocok** (solo dev risk-averse, modal terbatas) | **Disputable** — "paling cocok" asumsi akses 8 bisnis feasible. **Tanpa jaringan rujukan, Conservative = validation paralysis.** |
| D | Paling fleksibel | **Benar** — tapi butuh keputusan eksplisit atas 15 komponen (9 keputusan mikro). |

**Kesimpulan Audit:** **Klaim "Conservative paling cocok untuk profil solo developer TITIS" (§A, §D.3 pada versi awal) TIDAK TEPAT tanpa syarat**. Benar hanya jika: (1) Owner punya akses ≥8 bisnis dalam 2 bulan, (2) Owner toleran validasi 2–3 bulan sebelum bangun, (3) Owner menerima FN tinggi. Jika salah satu tidak terpenuhi → Conservative **berbahaya**.

---

### C.14 Kriteria 14: Kesesuaian Metodologis (Tambahan)

**Independence of evidence sources** — Tidak ada alternatif yang eksplisit mensyaratkan **triangulasi sumber** (mis. minimal 2 sumber independen: responden formal + dokumen/observasi). Lean 3 bisnis × 1 responden = 3 sumber (rapuh). Conservative 8 bisnis × 1 responden = 8 sumber (lebih baik tapi tidak dijamin independen). **Custom wajib mendefinisikan: minimal 2 sumber per bisnis per indikator kritis (RP, WTP, ES).** Manajer dan staf bukan responden formal (G17); keterlibatan mereka hanya observasi terbatas (G19).

---

## D. Conservative Recommendation Challenge

### D.1 Argumentasi Mendukung Conservative (Dari OD-07-OWNER-REVIEW.md)

1. **Proteksi maksimum false positive** — ≥3 Bukti Komersial, RP & WTP wajib Tinggi. Solo developer tidak punya buffer untuk salah bangun (4–8 minggu dev + maintenance). **Valid.**
2. **WTP wajib Bukti Komersial** — memaksa bukti uang nyata (deposit, kontrak, PO). **Valid secara prinsip.**
3. **Semua 6 indikator minimal Bukti Perilaku** — tidak ada celah "Opini only". **Valid.**
4. **Selaras PRD.md §1.1 & §15** — "kemampuan sistem dipelihara solo developer", risiko "beban maintenance melebihi kapasitas". **Valid.**

### D.2 Argumentasi Menentang Conservative (Realitas Eksekusi TITIS)

| Faktor | Realitas TITIS (P0-03, P0-04, TASK.md) | Dampak ke Conservative |
|---|---|---|
| **Akses bisnis** | Belum divalidasi (P0-05 belum mulai). Tidak ada jaringan rujukan terstruktur. | **8 bisnis independen sangat sulit dicapai** tanpa referral chain. Cold outreach success rate ~5–10% → butuh 80–160 kontak. |
| **Waktu validasi** | 8–12 minggu *estimasi*; realistisch 12–16 minggu (scheduling, follow-up, deep-dive). | **Phase 0 = 3–4 bulan** sebelum G1. Tidak ada deadline eksternal tapi *opportunity cost* tinggi. |
| **False Negative** | Tinggi — segmen dengan bukti parsial (mis. RP Tinggi, WTP Sedang tapi verbal budget resmi, ES Perilaku) **terfilter Stop**. | **Peluang bagus dibuang** karena ambang terlalu kaku. |
| **Dev Feasibility kategori error** | Conservative butuh "Bukti Perilaku" untuk DF — tidak terdefinisi. | **Tidak bisa dievaluasi** per aturan Conservative sendiri. |
| **WTP Komersial pre-product** | Responden tidak bisa deposit untuk produk belum ada. Maksimal: verbal budget + history bayar serupa + minta proposal. | **Ambang tidak realistis** — akan memaksa Owner turunkan standar *ad-hoc* saat eksekusi (inkonsisten). |
| **Iterasi Cost** | Jika Conservative gagal (tidak dapet 8 bisnis), Owner harus *restart* dengan ambang lebih rendah → **waktu terbuang**. | **Adaptive (Custom-4) lebih efisien** — mulai Lean, naikkan kalau bukti lemah. |

### D.3 Kesimpulan Challenge

**Conservative "paling cocok" HANYA JIKA:**
- Owner sudah mapping 8+ bisnis target dengan referral warm intro
- Owner komit 12–16 minggu validasi full-time
- Owner menerima FN tinggi (banyak segmen potensial terbuang)
- Owner punya definisi operasional "Bukti Komersial WTP pre-product" yang realistis

**Jika tidak → Conservative berisiko VALIDATION PARALYSIS.**  
**Rekomendasi:** Conservative murni hanya layak dipertimbangkan jika ketiga syarat di atas terpenuhi; jika tidak, risikonya adalah *validation paralysis*. **Custom-1 atau Custom-4 adalah opsi yang dapat dipertimbangkan**, bukan pilihan yang ditetapkan dokumen ini; parameternya masih belum final (§K.3). Owner tetap pemutus.

---

## E. Balanced Recommendation Challenge

### E.1 Empat Penyesuaian Balanced (dari P0-02-OWNER-REVIEW.md §F)

| Penyesuaian | Isi | Audit Layak/Tidak |
|---|---|---|
| **A. RP & WTP minimal Sedang** | Bukan wajib Tinggi; Sedang cukup untuk Proceed | **Layak tapi berisiko** — "Sedang" = tingkat 2 (Pengalaman) atau skor 2? Jika Pengalaman → WTP "sedang" = opini bayar. **Perlu: WTP minimal Bukti Perilaku (tingkat 3), RP minimal Tinggi (tingkat 3/4).** |
| **B. Pembedaan WTP 5 tingkat** | Verbal budget, anggaran verbal, minta proposal, bayar aktual, komitmen beli | **Sangat layak** — tapi P0-02 hanya 4 tingkat (Opini/Pengalaman/Perilaku/Komersial). **Perlu expand ke 5–7 tingkat** (lihat §G). |
| **C. DF dipisah dari Owner Confidence** | DF = technical feasibility (pattern reusable, complexity); Owner Confidence = self-assessment terpisah | **Wajib** — DF bukan indikator pasar. P0-02-OWNER-REVIEW.md F-02 sudah benar. Custom **harus** pisahkan. |
| **D. Min 3 bisnis bukti komprehensif ATAU 5 bisnis bukti standar** | Fleksibilitas kuantitas vs kualitas | **Layak & cerdas** — "quality over quantity" untuk akses terbatas. **Perlu definisikan "komprehensif" = 6 indikator semua ≥ Perilaku + ≥2 Komersial.** |

### E.2 Evaluasi Kekerasan Aturan Balanced

| Aturan | Terlalu Kaku? | Rekomendasi |
|---|---|---|
| 5 bisnis minimum | **Ya** — jika akses sulit, 5 bisnis = 3 bulan. | Custom: 4 bisnis + referral strategy, atau 3 deep-dive + 2 observasi. |
| ≥3 Bukti Perilaku | **Wajar** — tapi butuh definisi per indikator. | Tetap, tapi definisikan tabel 6×4. |
| ≥1 Bukti Komersial | **Wajar** — tapi WTP Komersial pre-product tidak realistis. | Ubah: ≥1 Bukti Perilaku tingkat atas (verbal budget resmi + history) **ATAU** ≥1 Bukti Komersial Existing Solution. |
| Semua 6 min Pengalaman | **Wajar** — baseline. | Tetap. |
| RP & WTP tidak wajib Tinggi | **Berisiko** — "Sedang" bisa Pengalaman. | **Wajib: RP Tinggi (≥ Perilaku), WTP minimal Perilaku tingkat atas.** |

### E.3 Kesimpulan Balanced Challenge

**Balanced (B) substansial layak** tapi **butuh 4 perbaikan kritis** (di atas) agar realistis untuk TITIS.  
**Custom-1 (Pragmatis Solo Dev) ≈ Balanced + 4 perbaikan + Owner Confidence + deadline.**  
**Owner sebenarnya BISA memilih substansi Balanced dengan nama Custom** — larangan "jangan pilih B" adalah label, bukan larangan substansi.

---

## F. Audit 15 Komponen OD-07 (13 Wajib + 2 Kondisional)

| # | Komponen | Kategori | Tujuan | Alasan Penting | Pilihan Tersedia | Rekomendasi | Dampak Jika Tidak Diputuskan |
|---|---|---|---|---|---|---|---|
| 1 | Minimum bisnis/sumber bukti independen | **Mandatory** | Menetapkan unit analisis minimum | Menghindari n=1 atau n=2 yang tidak triangulasi | 3–8 bisnis; Custom: 4 bisnis + 2 observasi sekunder | **4 bisnis independen minimal** (cukup triangulasi, realistis solo dev) | Ambigu → P0-05 tidak tahu kapan stop rekrutmen |
| 2 | Kualitas bukti minimum per indikator (6×4 tabel) | **Mandatory** | Standar bukti per indikator | Menghindari "Opini only" lolos Proceed | Tabel 6 indikator × 4 tingkat (Opini–Komersial) | **Isi tabel penuh** — jangan kosongkan sel | Setiap indikator default ke terendah → false positive |
| 3 | Recurring Problem: ambang + tingkat bukti min | **Mandatory** | Masalah benar-benar berulang | Core validation: no recurring problem = no market | Tinggi/Sedang/Rendah + tingkat bukti | **Tinggi + minimal Bukti Perilaku (tingkat 3)** | RP "Sedang" (Pengalaman) lolos → bangun untuk masalah tidak nyata |
| 4 | Operational Impact: ambang + tingkat bukti min | **Mandatory** | Masalah cukup sakit perlu solusi | Filter "nice to have" vs "must solve" | Sedang/Tinggi + tingkat bukti | **Sedang + minimal Bukti Perilaku** | OI Rendah lolos → bangun fitur tidak dipakai |
| 5 | Existing Solution: ambang + tingkat bukti min | **Mandatory** | Kompetisi & workaround ada | Validasi pasar terlayani & budget ada | Sedang/Tinggi + tingkat bukti | **Sedang + minimal Bukti Perilaku** (observasi workflow manual) | ES tidak dicek → bangun di pasar jenuh tanpa diferensiasi |
| 6 | Willingness to Pay: ambang + tingkat bukti min | **Mandatory** | Ada uang nyata di meja | **Kritis untuk solo dev cashflow** | Tinggi/Sedang + tingkat bukti | **Tinggi + minimal Bukti Perilaku tingkat atas** (verbal budget resmi + history bayar serupa + minta proposal) — **BUKAN wajib deposit/kontrak** | WTP "Pengalaman" lolos → bangun tapi tidak ada yang bayar |
| 7 | Accessibility: ambang + tingkat bukti min (per segmen) | **Mandatory** | Bisa menjual & mengimplementasikan | Solo dev tidak punya sales team | Sedang/Tinggi + tingkat bukti | **Sedang + Bukti Perilaku**; **Rendah = Iterate wajib (cari channel 2 minggu), bukan Stop** | Accessibility Rendah = Stop → lewatkan segmen bagus yg cuma butuh channel baru |
| 8 | Development Feasibility: ambang + tingkat bukti min | **Mandatory** | Solo developer bisa bangun & maintain | PRD.md §1.1 & §15 risiko utama | **Owner Confidence (1–10) + reusable pattern count** — **BUKAN** tingkat bukti pasar | **Owner Confidence ≥ 7/10 + ≥1 reusable pattern dari Core/legacy** | DF tidak dicek → bangun modul kompleks > kapasitas → abandoned project |
| 9 | Kombinasi indikator wajib (RP & WTP wajib Tinggi, dll) | **Mandatory** | Hard gate: keduanya harus kuat | Mencegah satu indikator lemah tertutup yang lain | Daftar kombinasi wajib | **RP Tinggi, WTP Tinggi (min Perilaku tingkat atas), DF ≥ 7/10** | Tanpa kombinasi wajib → skor total menutupi kelemahan kritis |
| 10 | Minimum total Bukti Komersial lintas indikator | **Mandatory** | Bukti uang nyata agregat | Solo dev butuh cashflow evidence | ≥1, ≥2, ≥3 | **≥2 Bukti Komersial** (WTP tingkat atas **ATAU** Existing Solution Komersial + 1 lain) | 0 Komersial → Proceed tanpa bukti pasar bayar |
| 11 | Minimum total Bukti Perilaku lintas indikator | **Mandatory** | Bukti perilaku agregat | Mencegah terlalu banyak "Pengalaman" | ≥3, ≥4, ≥5 | **≥4 Bukti Perilaku** (6 indikator, max 2 di tingkat Pengalaman) | Terlalu banyak Pengalaman → false positive |
| 12 | Blocker conditions (Stop/Iterate otomatis) | **Mandatory** | Hard stop tanpa diskusi subjektif | Menghindari "mungkin nanti jadi baik" | Daftar kondisi Stop/Iterate | **Stop: RP Rendah (Opini), WTP Rendah + ES Rendah, DF < 5/10. Iterate: Accessibility Rendah (cari channel 2 minggu), bukti parsial tapi RP/WTP Tinggi.** | Tanpa blocker → Owner justify lanjut meski bukti lemah |
| 13 | Prosedur contradictory evidence | **Mandatory** | Transparansi bukti bertentangan | Integritas validasi | Catat keduanya, penilaian = Sedang, wajib follow-up | **Catat keduanya, rating = Sedang, wajib follow-up observasi 1× dalam 1 minggu** | Bukti bertentangan disembunyikan → bias konfirmasi |
| 14 | Adaptive/sequential rule | **Conditional** (opsional tapi direkomendasikan) | Efisiensi validasi | Kalau 3 bisnis pertama sudah kuat, jangan tambah beban | Custom-4 adaptive: mulai 3, naikkan ambang kalau lemah | **Belum final — Opsi A (hard floor 4), B (early-exit 3), C (fixed 5), ditambah aturan setelah 5 (§K.3).** | Tanpa adaptive → validasi fixed cost meski bukti sudah kuat/lemah; tanpa aturan setelah 5 → tidak tahu kapan berhenti |
| 15 | Hard deadline validasi | **Conditional** (opsional tapi direkomendasikan) | Mencegah validation paralysis | Solo dev butuh timebox | 4–8 minggu kalender | **Maks 6 minggu kalender dari P0-05 start** (extension 2 minggu Owner approval) | Tanpa deadline → validasi berlarut, Phase 0 tidak kelar |

**Catatan Penyederhanaan:** Komponen 2 (tabel 6×4) **mencakup** komponen 3–8 secara detail. Jika Owner isi tabel 6×4 penuh, komponen 3–8 **tidak perlu diisi terpisah** (redundan). Rekomendasi: **Hanya isi Komponen 1, 2 (tabel penuh), 9, 10, 11, 12, 13, 14, 15** — total **9 keputusan mikro**, bukan 15 komponen. Ini tidak menghapus komponen 3–8; mereka terisi melalui tabel 6×4.

---

## G. Willingness to Pay Evidence Standards

### G.1 7 Tingkat Bukti WTP (Hierarki Keterbukuan)

| Tingkat | Label | Deskripsi | Contoh Nyata | Kategori P0-02 |
|---|---|---|---|---|
| 1 | **Opini** | "Saya pikir saya akan bayar" / "Ini bagus, worth it" | "Ya, saya bayar untuk ini" tanpa detail | Opini |
| 2 | **Verbal Budget Tanpa Konteks** | "Budget kami sekitar 5–10 juta" tapi tidak tau untuk apa, tidak diverbalisasikan ke atasan | "Mungkin 5 juta" saat ditanya harga | Pengalaman |
| 3 | **Verbal Budget Resmi** | Budget diverbalisasikan ke stakeholder/atasan, ada nama & peran | "Saya sudah bilang ke owner, dia setuju 10 juta untuk solusi ini" | **Bukti Perilaku** (dengan catatan: jika hanya narasi tanpa bukti komunikasi, turun ke Pengalaman) |
| 4 | **History Pembayaran Serupa** | Sudah bayar SaaS/freelance/agen untuk masalah serupa (invoice, receipt, kontrak) | "Kami bayar 3 juta/bulan ke [SaaS competitor] untuk booking" | **KONFLIK:** PRD/TASK = Bukti Komersial; dokumen ini = Bukti Perilaku |
| 5 | **Minta Proposal / Bandingkan Penawaran** | Aktif minta proposal, compare vendor, request demo | "Bisa kirim proposal? Kami bandingin sama 2 vendor lain" | **KONFLIK:** PRD/TASK = Bukti Komersial; dokumen ini = Bukti Perilaku tingkat atas |
| 6 | **Komitmen Komersial (Non-Bayar)** | MOU, LOI, signed term sheet, verbal commitment ke vendor spesifik | "Kami mau lanjut dengan Anda, kirim kontrak" | **Bukti Komersial (pre-bayar)** |
| 7 | **Pembayaran Aktual** | Transfer, DP, full payment | Invoice paid, DP 50% diterima | **Bukti Komersial** |

> **Konflik klasifikasi T4/T5 (belum diselesaikan):** `PRD.md` §9.4 dan `TASK.md` §10.2.2 menempatkan "sudah membayar solusi" (T4) dan "minta proposal formal" (T5) sebagai **Bukti Komersial**. Tabel di atas mengikuti klasifikasi Second Opinion §G.1 (**Bukti Perilaku**; T5 tingkat atas). Tidak ada keputusan Owner yang menyelesaikan konflik ini.
>
> **Opsi Owner:** (1) ikuti PRD/TASK — T4/T5 = Komersial; (2) ikuti tabel ini — T4/T5 = Perilaku, dengan amendemen eksplisit PD-16; (3) definisi kontekstual — Komersial hanya jika ada bukti pembayaran/proposal/budget yang dapat dilihat; (4) putuskan T4 dan T5 secara terpisah.
>
> **Konsekuensi:** pilihan ini menentukan apakah T4/T5 dapat memenuhi kuota "≥2 Bukti Komersial", kombinasi wajib, dan definisi Custom-2. Sampai diputuskan, rekomendasi "WTP minimal T4/T5" tetap berlaku sebagai **tingkat WTP**, tetapi klasifikasi bucket-nya belum final.

### G.2 Audit Standar OD-07-OWNER-REVIEW.md

- **Lean (A):** WTP "termasuk 3 kritis" → boleh Tingkat 1–2 (Opini/Pengalaman) — **BERBAHAYA**
- **Balanced (B):** WTP min Bukti Perilaku → Tingkat 3–5 — **WAJAR MINIMUM**
- **Conservative (C):** WTP wajib Bukti Komersial → Tingkat 6–7 — **TIDAK REALISTIS PRE-PRODUCT**
- **Custom (D):** Owner tentukan — **HARUS DEFINISIKAN GRANULAR**

### G.3 Rekomendasi Tingkat Minimum Realistis untuk Proceed

**WTP Minimum untuk Proceed = Tingkat 4 (History Pembayaran Serupa) ATAU Tingkat 5 (Minta Proposal/Bandingkan).**

**Alasan:**
- Tingkat 3 (Verbal Budget Resmi) **sah tapi rapuh** — budget bisa dipindah/dibatalkan.
- Tingkat 4 **bukti nyata** uang keluar untuk masalah serupa — strongest pre-product signal.
- Tingkat 5 **perilaku aktif beli** — strongest intent signal pre-product.
- Tingkat 6–7 **tidak realistis** sebelum MVP/demo ada.

**Tidak mewajibkan setiap bisnis Tingkat 4/5.** Cukup: **≥2 bisnis menunjukkan Tingkat 4/5**, sisanya minimal Tingkat 3. Jumlah total bisnis mengikuti opsi A/B/C di §K.3. Ini rekomendasi, bukan keputusan Owner.

> **Catatan klasifikasi:** Rekomendasi ini menetapkan **tingkat WTP minimum**, bukan bucket Bukti Komersial/Perilaku. Apakah T4/T5 dihitung Komersial bergantung pada keputusan Owner di §G.1. Jika Owner mengikuti PRD/TASK, T4/T5 dapat memenuhi kuota Komersial; jika mengikuti tabel §G.1, T4/T5 tetap Perilaku.

---

## H. Proceed / Iterate / Pivot / Stop Decision Rules

### H.1 Uji Ketat Aturan Keputusan (dari §9 instruksi)

| Syarat | OD-07-OWNER-REVIEW.md Coverage | Audit |
|---|---|---|
| **Skor total tidak menutupi kelemahan kritis** | §F.2 "Blocker conditions" — Stop otomatis | **PASS** — jika Owner mengisi blocker conditions |
| **Recurring Problem benar-benar terbukti** | §F.2 "RP wajib Tinggi + Bukti Perilaku" | **PASS** — jika Owner menetapkan RP Tinggi + min Perilaku |
| **WTP tidak dari opini semata** | §F.2 "WTP Tinggi + Bukti Komersial" (Conservative) / Custom perlu perbaiki ke Level 4/5 | **CONDITIONAL PASS** — Conservative terlalu ketat, Custom harus diperbaiki |
| **Accessibility ≠ market demand** | §F.2 "Accessibility Sedang + Bukti Perilaku" | **PASS** — terpisah dari RP/WTP |
| **Dev Feasibility tidak mengalahkan validasi masalah** | §F.2 "DF = Owner Confidence + pattern" terpisah | **PASS** — jika Custom dipertimbangkan |
| **Bukti bertentangan dicatat** | §F.2 "Catat keduanya, rating Sedang, follow-up" | **PASS** |
| **Keterbatasan sampel kecil dijelaskan** | Tidak eksplisit di §F.2 | **GAP** — Custom perlu tambah: "Catatan: n=4, confidence interval lebar, keputusan berbasis pattern bukan statistik" |
| **Keputusan final di Owner** | §J, §M disclaimer | **PASS** |

### H.2 Decision Matrix yang Direkomendasikan (Custom)

| Kondisi | Keputusan | Alasan |
|---|---|---|
| RP **Tinggi** (≥ Perilaku) **DAN** WTP **≥ Perilaku tingkat atas (Tingkat 4/5)** **DAN** DF **≥ 7/10** | **PROCEED** ke G1 (pilih segmen & modul) | Masalah nyata, uang nyata, feasible bangun |
| RP Tinggi **TETAPI** WTP hanya Tingkat 3 (Verbal Budget Resmi) **DAN** DF ≥ 7/10 | **ITERATE** — lanjut validasi 2 bisnis lagi fokus WTP, max 2 minggu | Masalah nyata, intent ada, butuh bukti WTP lebih kuat |
| RP Sedang (Pengalaman) **ATAU** WTP ≤ Tingkat 2 **ATAU** DF < 5/10 | **STOP** segmen ini — **PIVOT** ke segmen lain (P0-03 Prioritas Tinggi lain) | Fundamental lemah, jangan bangun |
| Accessibility Rendah (sulit dijangkau) **TETAPI** RP/WTP/DF kuat | **ITERATE** — cari channel/referral 2 minggu, jangan Stop | Masalah bagus, cuma butuh akses |
| Bukti bertentangan (mis. Owner bilang bayar, staff bilang tidak) | **ITERATE** — follow-up observasi 1× dalam 1 minggu | Resolve contradiction sebelum keputusan |

**Penting:** Tidak ada "Pivot" ke modul lain di Phase 0 — Pivot = **ganti segmen** (OD-01). Modul (OD-02) dipilih **setelah** G1 dengan segmen sudah ditetapkan.

---

## I. P0-01 Acceptance

### I.1 Status Protokol P0-01

| Status | Bukti | Kesimpulan |
|---|---|---|
| **Protokol selesai (draft)** | P0-01 diklaim `Done` di TASK.md §5 (P0-01) | ✅ Ya — dokumen ada (asumsi, tidak dibaca full) |
| **Protokol diverifikasi** | Tidak ada `P0-01-VERIFICATION-REPORT.md` (glob NOT FOUND) | ❌ **TIDAK** |
| **Protokol disetujui Owner** | Tidak ada catatan persetujuan di §10.1 (per OD-07-OWNER-REVIEW.md BD-01) | ❌ **TIDAK** |

### I.2 Analisis Gap

**AGENTS.md §3:** "Pastikan dependensi task berstatus `Done` dan gate yang menjadi syaratnya sudah dinyatakan lolos oleh Owner."

**TASK.md §10.1** (P0-01 acceptance criteria): "Protokol bukti disetujui Owner" — **belum terpenuhi**.

**Konsekuensi:** P0-05 **tidak boleh dimulai** (AGENTS.md §3, §7) sebelum:
1. Owner membaca P0-01 protokol bukti (§10.1)
2. Owner **menyetujui eksplisit** (buat `P0-01-VERIFICATION-REPORT.md` 1 halaman: "Protokol §10.1 disetujui Owner tanggal X, siap pakai untuk P0-05" ATAU catat di §10.1: "Disetujui Owner [tanggal]")

**Ini keputusan Owner yang diperlukan (BD-01).** Agent tidak boleh mengubah status P0-01.

---

## J. P0-05 Readiness

### J.1 Checklist Kesiapan P0-05

| Prasyarat | Status | Blocker? |
|---|---|---|
| **P0-01 Protokol buksi disetujui Owner** | ❌ Belum (BD-01) | **YES — HARD BLOCKER** |
| **P0-02 Rubrik + OD-07 alternatives** | ✅ Done | No |
| **P0-03 Kandidat segmen (7 segmen, 3 Prioritas Tinggi)** | ✅ Done | No |
| **P0-04 Interview Guide (PASS metodologis)** | ✅ Done | No |
| **OD-07 Validation Threshold diputuskan** | ❌ Open (BD-02) | **YES — HARD BLOCKER** |
| **Consent form siap** | ⚠️ P0-04 §H template ada, tapi belum di-customisasi per P0-01 | Minor — butuh review P0-01 approved |
| **Data storage & encryption folder** | ⚠️ P0-04 §H disebutkan, tadi belum implementasi teknis | Minor — butuh setup sebelum wawancara 1 |
| **Privacy checklist** | ⚠️ P0-04 §H ada, tapi belum divalidasi vs P0-01 | Minor — butuh review P0-01 approved |

### J.2 Apa yang Benar-Benar Menghalangi Wawancara Pertama?

**DUA HARD BLOCKER (keduanya keputusan Owner):**

1. **BD-01: P0-01 acceptance** — Owner harus approve protokol bukti (1 keputusan, 5 menit baca + approve)
2. **BD-02: OD-07 decision** — Owner harus memilih **Lean / Balanced / Conservative / Custom** dan mengisi **9 keputusan mikro (16 baris worksheet)**; parameter kuantitas belum final (§K.3) — 30–60 menit

**SEMUA LAIN SIAP.** P0-04 Interview Guide netral OD-07, siap pakai untuk *apapun* yang dipilih. Consent form, privacy, encryption — implementasi teknis 1–2 jam setelah P0-01 approved.

**Owner bisa mulai P0-05 HARI INI** jika keputusan BD-01 & BD-02 dibuat sekarang.

---

## K. Comparative Final Recommendation

> **Catatan:** kolom D adalah **penilaian reviewer**, bukan keputusan Owner. Parameter kuantitas Custom-1 (jumlah bisnis, aturan adaptive, batas per-bisnis vs agregat) belum final; lihat §K.3. Dokumen ini tidak memilih alternatif untuk Owner.

| Dimensi | **A. Lean** | **B. Balanced** | **C. Conservative** | **D. Custom (Opsi)** |
|---|---|---|---|---|
| **Proteksi False Positive** | Rendah | Sedang | **Tinggi** | Tinggi (Custom-1/2) atau Adaptif (Custom-4) |
| **Risiko False Negative** | Rendah | Sedang | **Tinggi** | Rendah–Sedang (dapat dikontrol) |
| **Waktu Validasi** | 2–3 mgg (heuristik) | 4–6 mgg | 8–12 mgg (→ 12–16 real) | **4–6 mgg dengan deadline 6 mgg** |
| **Akses Bisnis Butuh** | 3 (mudah) | 5 (sedang) | 8 (sulit) | **4 + referral strategy** |
| **WTP Realistis Pre-Product** | ❌ Terlalu longgar | ⚠️ Perlu perbaiki ke Perilaku tingkat atas | ❌ Terlalu ketat (Komersial) | ✅ **Tingkat 4/5 (History/Proposal)** |
| **Dev Feasibility Benar** | ❌ Tidak di-ambang | ❌ Kategori error | ❌ Kategori error | ✅ **Owner Confidence + Pattern** |
| **Kesesuaian Solo Dev TITIS** | Hanya kalau siap Iterate 2–3× | Baik; tidak ada larangan Owner | Hanya kalau akses 8 bisnis + 3 bln waktu | **Paling fleksibel** — Owner kontrol penuh, tetapi parameter harus difinalkan |
| **Kompleksitas Keputusan** | Rendah (pilih label) | Rendah (tidak ada larangan Owner) | Rendah (pilih label) | **Sedang (9 keputusan mikro terstruktur)** |

### K.1 Kerangka Custom-1 Enhanced — parameter kuantitas masih terbuka

> **Catatan repair:** Kerangka ini adalah **usulan reviewer**, bukan keputusan Owner. Tiga parameter tidak boleh diperlakukan sebagai satu paket final: jumlah minimum bisnis, aturan adaptive, dan batas per-bisnis vs agregat. Opsi dan konsekuensinya ada di §K.3.

**Kerangka dasar Custom-1 Enhanced:**
- Tabel 6×4 bukti penuh: **RP Tinggi/Perilaku, OI Sedang/Perilaku, ES Sedang/Perilaku, WTP Tinggi/Level 4–5, ACC Sedang/Perilaku, DF Owner Confidence ≥7/10 + ≥1 pattern**
- **Kombinasi wajib:** RP Tinggi, WTP ≥ Level 4/5, DF ≥ 7/10
- **Minimum total:** ≥2 Bukti Komersial + ≥4 Bukti Perilaku — **komposisinya bergantung pada klasifikasi WTP T4/T5 (§G.1)**
- **Blocker:** RP Rendah (Opini) = Stop; WTP ≤ Tingkat 2 + ES Rendah = Stop; DF < 5/10 = Stop; Accessibility Rendah = Iterate (cari channel 2 mgg)
- **Deadline:** Maks 6 minggu kalender dari P0-05 start (extension 2 mgg Owner approval) — rekomendasi, belum final

**Parameter yang belum final:**
- **Jumlah minimum bisnis:** 3/4/5 — lihat §K.3 Opsi A/B/C.
- **Aturan adaptive dan aturan setelah 5:** lihat §K.3.
- **Batas per-bisnis vs agregat:** lihat §K.3.
- **Klasifikasi WTP T4/T5:** lihat §G.1.

**Alasan kerangka ini dipertimbangkan:** menggabungkan proteksi Conservative (RP/WTP/DF wajib kuat) dengan kelayakan Balanced (WTP Level 4/5 bukan deposit, DF = Owner self-assessment) dan hard deadline. Kerangka ini **tidak otomatis lebih unggul** dari Lean, Balanced, atau Conservative; pemilihan tetap keputusan Owner.

### K.2 Jika Owner Ingin Lebih Sederhana: **Custom-2 (Bukti Uang Fokus)**

- 5 bisnis, **WTP wajib Tingkat 4/5**, ES wajib Perilaku, RP wajib Tinggi, DF ≥ 7/10
- Tidak ambang jumlah bisnis kalau 3 bisnis pertama sudah punya 3 Bukti Komersial (WTP Tingkat 4/5 + ES Komersial + 1 lain)
- Cocok jika Owner *sudah* punya 3+ warm lead dengan history bayar serupa.

> **Status:** Custom-2 **UNRESOLVED / UNVERIFIED** dan belum disetujui. Definisinya bergantung pada klasifikasi WTP Tingkat 4/5: `PRD.md` §9.4 dan `TASK.md` §10.2.2 menempatkannya sebagai **Bukti Komersial**, sedangkan tabel §G.1 dokumen ini menempatkannya sebagai **Bukti Perilaku**. Tidak ada keputusan Owner yang menyelesaikan konflik ini. Jangan gunakan Custom-2 sebagai alternatif final sampai Owner memutuskan definisinya.

### K.3 Opsi Kuantitas dan Aturan yang Belum Diputuskan

**Opsi jumlah minimum bisnis:**

| Opsi | Aturan | Kapan Proceed | Setelah batas | Konsekuensi |
|---|---|---|---|---|
| **A. Hard floor 4** | Minimum 4; 3 hanya screening | Setelah ≥4 bisnis dan semua gerbang terpenuhi | Jika 4 belum memenuhi → lanjut 5; setelah 5 → Iterate/Stop/Pivot | Paling konsisten dengan triangulasi; memperlambat Proceed; tidak ada Proceed di 3 |
| **B. Early-exit 3** | Target 4; early-exit 3 hanya jika 2 kuat + 1 pendukung | Setelah 3 bisnis jika 2 kuat independen + 1 pendukung dan gerbang per-bisnis + agregat terpenuhi | Jika syarat tidak terpenuhi → lanjut 4 → 5; setelah 5 → Iterate/Stop/Pivot | Lebih cepat; risiko n=2 idiosinkratik; butuh definisi "kuat" dan independensi |
| **C. Fixed minimum 5** | Minimum 5; tidak ada early-exit | Setelah 5 bisnis dan semua gerbang terpenuhi | Setelah 5 jika belum memenuhi → Iterate/Stop/Pivot | Paling ketat dari tiga opsi; konsisten dengan Balanced; lebih lambat |

**Aturan setelah 5 bisnis — opsi yang belum diputuskan:**

1. **Iterate:** tambah 2 bisnis fokus WTP, maksimum 2 minggu (rekomendasi §H.2).
2. **Stop/Pivot:** jika RP Sedang, WTP ≤ Tingkat 2, atau DF <5/10 (rekomendasi §H.2).
3. **Extension:** perpanjang deadline 2 minggu, lalu putuskan Iterate/Stop.
4. **Owner-defined:** aturan lain yang ditulis Owner.

**Batas per-bisnis vs agregat:**

| Jenis ambang | Contoh | Sifat |
|---|---|---|
| **Per bisnis** | RP Tinggi + Perilaku; WTP T4/T5; OI/ES/ACC Sedang + Perilaku | Dinilai untuk setiap bisnis; **DF adalah penilaian Owner**, bukan per bisnis |
| **Agregat** | ≥2 Bukti Komersial; ≥4 Bukti Perilaku lintas semua bisnis | Dihitung dari seluruh bukti yang terkumpul, bukan per bisnis |

Frasa "≥2 memenuhi semua kriteria" memiliki tiga pembacaan:

1. **Per bisnis ketat:** masing-masing dari 2 bisnis memenuhi gerbang per-bisnis **dan** kuota agregat.
2. **Agregat:** 2 bisnis secara kolektif menghasilkan kuota agregat; gerbang per-bisnis hanya RP/WTP/DF.
3. **Campuran:** gerbang per-bisnis untuk 2 bisnis, kuota agregat dihitung dari semua bisnis yang diwawancarai.

**Klasifikasi WTP T4/T5:** lihat §G.1. Pilihan ini menentukan apakah T4/T5 dapat memenuhi kuota Bukti Komersial dan definisi Custom-2.

**Tidak ada opsi yang dipilih di sini.** Owner harus menuliskan pilihannya bersama alternatif OD-07.

---

## L. Owner Decision Worksheet

> **Isi worksheet ini untuk memutuskan OD-07. Setiap baris adalah satu parameter; 16 baris ini merepresentasikan 9 keputusan mikro (lihat §F).** Baris 1, 6, 10, 15, dan 16 **belum final** karena bergantung pada keputusan yang belum diambil (§K.3 dan §G.1). Pengisian final menunggu keputusan Owner.

| # | Keputusan | Pilihan Direkomendasikan | Isi Owner (tulis di sini) |
|---|---|---|---|
| 1 | Minimum bisnis independen | **Belum final** — Opsi A/B/C (§K.3) | |
| 2 | Min sumber per bisnis | `2 sumber independen (responden formal + dokumen/observasi; staf bukan responden formal — G17/G19)` | |
| 3 | RP: Ambang + bukti min | `Tinggi + Bukti Perilaku` | |
| 4 | OI: Ambang + bukti min | `Sedang + Bukti Perilaku` | |
| 5 | ES: Ambang + bukti min | `Sedang + Bukti Perilaku (observasi workflow)` | |
| 6 | WTP: Ambang + bukti min | `Tinggi + Level 4/5; klasifikasi T4/T5 belum final (§G.1)` | |
| 7 | ACC: Ambang + bukti min | `Sedang + Bukti Perilaku; Rendah = Iterate 2 mgg cari channel` | |
| 8 | DF: Ambang + bukti min | `Owner Confidence ≥ 7/10 + ≥1 reusable pattern` | |
| 9 | Kombinasi wajib | `RP Tinggi ∧ WTP ≥ Level 4/5 ∧ DF ≥ 7/10` | |
| 10 | Min total Bukti Komersial | `≥2 — komposisi bergantung klasifikasi T4/T5 (§G.1)` | |
| 11 | Min total Bukti Perilaku | `≥4 (dari 6 indikator)` | |
| 12 | Blocker Stop | `RP Opini; WTP ≤ Tingkat 2 + ES Rendah; DF < 5/10` | |
| 13 | Blocker Iterate | `Accessibility Rendah (cari channel 2 mgg); Bukti parsial tapi RP/WTP Tinggi` | |
| 14 | Contradictory evidence | `Catat keduanya, rating Sedang, follow-up observasi 1× 1 mgg` | |
| 15 | Adaptive rule | **Belum final** — Opsi A/B/C + aturan setelah 5 (§K.3) | |
| 16 | Hard deadline | `6 minggu + extension 2 minggu (rekomendasi); sumber lain menyebut 5 minggu — Owner putuskan` | |

**Setelah diisi → Update PRD.md §14 Decision Register: OD-07 → `Approved` dengan detail di atas ATAU TASK.md §10.2.3 tambah baris "OD-07 Owner Decision: [ringkasan di atas]".** Pengisian ini **baru boleh** dilakukan setelah Opsi A/B/C, aturan setelah 5, batas per-bisnis vs agregat, dan klasifikasi T4/T5 diputuskan.

---

## M. NOT RUN / NOT VERIFIED

| Item | Status | Alasan |
|---|---|---|
| P0-01 protokol bukti full read | NOT RUN | Hanya cek acceptance status; isi detail tidak diverifikasi |
| Actual interview execution (P0-05) | NOT RUN | Blocked by BD-01 & BD-02 |
| Business access feasibility test | NOT RUN | Belum ada cold/warm outreach |
| Owner Confidence self-assessment | NOT RUN | Belum diminta Owner |
| Reusable pattern inventory | NOT RUN | Belum di-audit Core/legacy |
| Statistical validation of heuristics | NOT RUN | Semua angka heuristik/estimasi, tidak ada data empiris |
| P0-01-VERIFICATION-REPORT.md creation | NOT RUN | Owner decision required (BD-01) |
| OD-07 decision registration | NOT RUN | Owner decision required (BD-02) |

---

## N. Evidence and Execution Log

### N.1 Commands Executed

```bash
# Source verification
read AGENTS.md (245 lines)
read PRD.md (745 lines)  
read ARCHITECTURE.md (731 lines)
read DESIGN.md (386 lines)
read TASK.md (722 lines)
read OD-07-OWNER-REVIEW.md (266 lines)
read P0-02-OWNER-REVIEW.md (578 lines)
read P0-03-CANDIDATE-SEGMENTS.md (566 lines)
read P0-04-INTERVIEW-GUIDE.md (505 lines)
read P0-04-OWNER-REVIEW.md (305 lines)
glob P0-01-VERIFICATION-REPORT.md → NOT FOUND
```

### N.2 Files Created

- `docs/decisions/OD-07-INDEPENDENT-SECOND-OPINION.md` (this file; sebelum DOC-04 berada di root)

### N.3 No Modifications Made (status saat dokumen awal dibuat)

Pada saat dokumen ini pertama dibuat (10 November 2026), tidak ada file lain yang diubah (OD-07-OWNER-REVIEW.md, TASK.md, PRD.md, dll. tetap utuh). **Revisi repair 12 November 2026** hanya mengubah dokumen ini dan dokumen keputusan OD-07 lain; lihat §P.

---

## O. Disclaimer

Laporan ini adalah **second opinion independen read-only**. Tidak ada keputusan produk, arsitektur, atau bisnis yang dibuat. Semua rekomendasi bersifat usulan untuk pertimbangan Owner. **Agent tidak memilih alternatif OD-07 — Owner memutuskan.**

---

## P. Repair Log 12 November 2026

| # | Koreksi | Sebelum | Sesudah | Sumber |
|---|---|---|---|---|
| R-1 | Hitungan komponen | 13 komponen / 9 komponen mikro tertukar | 15 komponen (13 wajib + 2 kondisional); 9 keputusan mikro; 16 baris worksheet | Audit OD-07 v4 §3.4.1/§8 |
| R-2 | Aturan adaptive | "Minimum 4" + "mulai 3; ≥2 → Proceed; lanjut ke 5" sebagai satu paket | Opsi A (hard floor 4), B (early-exit 3), C (fixed 5) + aturan setelah 5 (§K.3); tidak ada yang dipilih | Audit §7.6; worksheet §C.7 |
| R-3 | Batas per-bisnis vs agregat | "≥2 memenuhi semua kriteria" ambigu | Tabel per-bisnis vs agregat + tiga pembacaan (§K.3) | Audit §7.6.C |
| R-4 | Klasifikasi WTP T4/T5 | Disebut "Bukti Perilaku" sebagai fakta | Ditandai KONFLIK: PRD/TASK = Komersial; §G.1 = Perilaku; empat opsi; Custom-2 tetap UNRESOLVED | PRD §9.4; TASK §10.2.2; §G.1 |
| R-5 | Opsi Owner | BD-02 menyebut "A/C/Custom" tanpa B | "Lean / Balanced / Conservative / Custom" | Audit temuan 5 |
| R-6 | Responden | "owner + staff/operasional" sebagai 2 responden | 2 sumber independen; staf bukan responden formal; observasi terbatas G19 | TASK §10.1.3; G17/G19 |
| R-7 | Rujukan baris | Nomor baris usang | Rujukan section; nomor baris hanya untuk baris worksheet | Verifikasi aktual |
| R-8 | Worksheet §L | Nilai tunggal untuk baris 1/6/10/15/16 | Ditandai belum final + rujukan §K.3/§G.1; pengisian menunggu keputusan | Audit temuan 1–4 |

**Status yang dipertahankan:** OD-07 **OPEN**; BD-01 **OPEN** (P0-01 acceptance `NOT RECORDED`); BD-02 **OPEN**; P0-05 **NOT STARTED**; G0 **NOT SUBMITTED**; Custom-2 **UNRESOLVED / UNVERIFIED**. Tidak ada alternatif yang dipilih dan tidak ada acceptance P0-01 yang dicatat.

---

**End of OD-07-INDEPENDENT-SECOND-OPINION.md**