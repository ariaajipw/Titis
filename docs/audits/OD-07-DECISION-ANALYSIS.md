# OD-07-DECISION-ANALYSIS
**Validation Threshold Decision Analysis for Market Validation (P0-05)**

**Tanggal:** 11 November 2026  
**Status:** Draft untuk Owner Review — **v4 Repair (Source-Conflict Transparency + Structural Correction)**  
**Tujuan:** Membantu Owner memutuskan OD-07 (Validation Threshold) sebelum P0-05 dimulai  
**Batas:** Dokumen ini adalah decision aid, bukan keputusan. Tidak ada status keputusan yang diubah.

---

## 1. Executive Summary

OD-07 (**Validation Threshold**) masih **OPEN** dan merupakan **hard blocker (BD-02)** untuk memulai P0-05 (wawancara validasi pasar pertama). Owner harus memilih salah satu dari empat alternatif: **Lean**, **Balanced**, **Conservative**, atau **Custom**.

Analisis ini mengaudit keempat alternatif berdasarkan dokumentasi yang tersedia (PRD.md, TASK.md, OD-07-OWNER-REVIEW.md, OD-07-INDEPENDENT-SECOND-OPINION.md) tanpa menambah asumsi. Temuan utama:

| Alternatif | Ringkasan | Kelayakan untuk TITIS (Solo Developer) |
|---|---|---|
| **Lean** | 3 bisnis; 2 indikator Bukti Perilaku, sisanya minimal Pengalaman; ~2–3 minggu (heuristik) | **Terlalu longgar** — risiko false positive tinggi; WTP minimal Pengalaman (Level 2), bukan bukti perilaku |
| **Balanced** | 5 bisnis; semua min Pengalaman, ≥3 Perilaku, ≥1 Komersial; ~4–6 minggu (heuristik) | **Substansial layak** tetapi butuh 4 perbaikan kritis (WTP realistis, DF = Owner Confidence, akses 5 bisnis, RP/WTP tidak "Sedang" saja) |
| **Conservative** | 8 bisnis; semua min Perilaku, ≥3 Komersial, RP & WTP wajib Tinggi; ~8–12 minggu (heuristik) | **Berisiko validation paralysis** — 8 bisnis sulit dicapai tanpa jaringan; WTP Komersial pre-product berisiko tidak realistis; DF kategori error |
| **Custom** | Owner tentukan parameter eksplisit (kerangka 15 komponen) | **Paling sesuai menurut analisis ini** — memberi kontrol penuh dengan kerangka yang sudah disiapkan; tetapi beberapa parameter belum final |

**Kesimpulan:** Tidak ada satu alternatif heuristik (A/B/C) yang siap pakai tanpa modifikasi. **Custom** direkomendasikan sebagai kerangka keputusan, dengan Owner mengisi **13 komponen wajib + 2 komponen kondisional** (total **15 komponen**), yang dapat disederhanakan menjadi **9 keputusan mikro** jika tabel 6×4 diisi penuh. Worksheet lengkap memiliki **16 baris**: 9 kelompok keputusan mikro, ditambah 5 baris ekspansi tabel 6×4, 1 baris pemisahan blocker Stop/Iterate, dan 1 baris tambahan minimum responden per bisnis. Rekonsiliasi lengkap ada di §3.4.1.

**Temuan koreksi v4 yang paling penting:**

1. **Jumlah:** 15 komponen, 9 keputusan mikro, dan 16 baris worksheet adalah tiga hal berbeda; baris 2 worksheet (minimum responden per bisnis) adalah item tambahan, bukan komponen 2 dan bukan salah satu dari 15 komponen.
2. **WTP vs PD-16 — dua konflik, bukan satu:** WTP memiliki 7 tingkat; PD-16 memiliki 4 level. **WTP Tingkat 4 (T4 — History Pembayaran Serupa)** dan **WTP Tingkat 5 (T5 — Minta Proposal)** sama-sama memiliki konflik klasifikasi:
   - **T4:** PRD.md §9.4 dan TASK.md §10.2.2 menempatkan "sudah membayar solusi" sebagai **Bukti Komersial**; Second Opinion §G.1 menempatkan *History Pembayaran Serupa* sebagai **Bukti Perilaku**.
   - **T5:** PRD.md §9.4 dan TASK.md §10.2.2 menempatkan "minta proposal formal" sebagai **Bukti Komersial**; Second Opinion §G.1 menempatkan *Minta Proposal / Bandingkan Penawaran* sebagai **Bukti Perilaku tingkat atas**.
   - Laporan ini **tidak memilih** klasifikasi untuk T4 maupun T5. **Custom-2 bergantung pada penyelesaian kedua konflik ini, bukan hanya T5.**
3. **Adaptive rule:** Rekomendasi "minimum 4 bisnis" bertentangan dengan aturan "mulai 3 bisnis; jika ≥2 memenuhi kriteria → Proceed". Aturan juga tidak memiliki aturan setelah 5 bisnis dan mencampur ambang per bisnis dengan hitungan bukti agregat. Aturan ini **belum final** dan tidak boleh dipakai sebagai aturan operasional P0-05. Opsi I–IV di §7.6 adalah interpretasi aturan adaptive, bukan alternatif pengganti Lean/Balanced/Conservative/Custom.
4. **Owner assessment:** Owner Confidence dan reusable pattern inventory berstatus **NOT RUN / NOT VERIFIED**. Development Feasibility adalah **self-assessment Owner**, bukan bukti yang dievaluasi responden.
5. **Heuristik:** Angka minimum bisnis, durasi, dan asumsi cold outreach **5–10%** (yang menghasilkan estimasi turunan **80–160 kontak**) adalah heuristik/estimasi, bukan data empiris. Inventaris lengkap ada di §6.5; angka dokumenter (15 komponen, 9 keputusan mikro, 16 baris worksheet) **bukan** estimasi empiris.
6. **Koreksi Balanced:** Klaim "Balanced dilarang Owner" tidak didukung keputusan Owner. Koreksi tercatat di **Second Opinion §A, Executive Summary, butir 3** dan **§E.3** serta **TASK.md Revisi 12** — bukan di section total evidence count.

> **Status ringkas (tidak berubah oleh laporan ini):** OD-07 **OPEN**; BD-01 **OPEN**; BD-02 **OPEN**; P0-05 **NOT STARTED**; Custom-2 **UNRESOLVED / UNVERIFIED**; G0 **NOT SUBMITTED**.

**Blocker terkait:** P0-01 acceptance **NOT RECORDED** (BD-01) — blocker terpisah yang juga harus diselesaikan sebelum P0-05. Laporan ini **tidak** memverifikasi penerimaan protokol P0-01 secara independen; isi lengkap §10.1 tetap **NOT READ / NOT VERIFIED** dalam task ini.

---

## 2. Sumber Dokumentasi

| Dokumen | Peran | Referensi Kunci |
|---|---|---|
| **PRD.md** | Product charter, Decision Register | §9.2 (6 indikator), §9.4 (4 tingkat bukti PD-16), §14 (OD-07 status Open), §15 (risiko utama) |
| **TASK.md** | Task definitions, rubrik validasi | §5 (blockers BD-01, BD-02), §10.1 (P0-01 protokol), §10.2.1 (6 indikator), §10.2.2 (klasifikasi bukti), §10.2.3 (3 alternatif heuristik + Custom), §10.2.3.1 butir 5 (fleksibilitas Proceed awal), §10.2.4 (decision rules), §12 (Riwayat Revisi 12) |
| **AGENTS.md** | Agent governance | §2.1 (organisasi dokumentasi), §3 (prasyarat task), §4 (status keputusan), §8 (format laporan), §9 (audit konsistensi) |
| **OD-07-OWNER-REVIEW.md** | Audit metodologis 4 alternatif | §A (executive summary dan koreksi klaim B), §C.1 (tabel 4 alternatif), §D (Conservative challenge), §D.4 (Custom-2), §F.1 (decision matrix), §F.2 (13 komponen wajib + 2 kondisional) |
| **OD-07-INDEPENDENT-SECOND-OPINION.md** | Second opinion independen | §A (Executive Summary, butir 3 — koreksi Balanced), §C.1 (sumber bukti dan responden), §C.11–C.13 (risiko dan waktu), §D (Conservative challenge detail), §E.1 (4 penyesuaian Balanced), §E.3 (kesimpulan Balanced), §F (15 komponen dan Catatan Penyederhanaan), §G.1 (7 tingkat WTP), §H.2 (decision matrix), §K.1 (Custom-1 + Custom-4), §K.2 (Custom-2), §L (worksheet 16 baris) |
| **P0-02-OWNER-REVIEW.md** | Rubrik evaluasi, Owner Confidence | §E.3 (4 perbaikan Balanced), finding F-02 (§J — DF = Owner Confidence + pattern) |
| **P0-03-CANDIDATE-SEGMENTS.md** | 7 kandidat segmen, 3 Prioritas Tinggi | Validasi per segmen, bukan per bisnis |
| **P0-04-INTERVIEW-GUIDE.md** | 20 pertanyaan inti, netral OD-07 | Siap pakai untuk pilihan apapun |
| **Laporan Verifikasi Independen (input Owner)** | Temuan yang harus diperbaiki | Tidak ada file terpisah di repository; temuan diverifikasi langsung terhadap PRD.md, TASK.md, OD-07-OWNER-REVIEW.md, dan Second Opinion. Laporan ini bukan sumber keputusan dan tidak menjadi dependency eksternal. |

**Catatan:** Tidak ada dokumen di luar direktori TITIS yang wajib tersedia untuk memahami laporan ini. Backup kerja di `/tmp/opencode/` hanya bukti proses, bukan dependency dokumen.

---

## 3. Definisi Empat Pilihan

### 3.1 Lean (Alternatif A)

**Sumber definisi:** TASK.md §10.2.3 baris 790–802; OD-07-OWNER-REVIEW.md §C.1; OD-07-INDEPENDENT-SECOND-OPINION.md §C.1–C.13

| Atribut | Nilai (per dokumen) |
|---|---|
| Minimum bisnis | 3 bisnis (BIZ-001 s.d. BIZ-003) |
| Kualitas bukti min per indikator | Min 2 indikator **Bukti Perilaku**; sisanya min **Pengalaman**; tidak ada indikator hanya Opini |
| Recurring Problem | Termasuk dalam "3 kritis" (harus terisi) — aturan umum min Pengalaman, tetapi tidak ada ketentuan khusus yang mewajibkan RP berlevel Perilaku |
| Operational Impact | Termasuk dalam "3 kritis" — sama seperti RP |
| Existing Solution | Tidak spesifik di ambang Lean |
| Willingness to Pay | Termasuk dalam "3 kritis" — minimal **Pengalaman (Level 2)**, bukan Opini; tidak wajib Bukti Perilaku |
| Accessibility | Dievaluasi per segmen; tidak di-ambang kan |
| Development Feasibility | Tidak di-ambang kan eksplisit; dievaluasi Owner |
| Waktu estimasi | ~2–3 minggu (3 bisnis × 1–2 kunjungan) — **heuristik**; realistis 4–6 minggu jika scheduling sulit — **estimasi turunan** |
| Cocok untuk | Owner ingin cepat validasi hipotesis awal; budget/tenaga terbatas; siap Iterate/Pivot cepat |

**Catatan dokumentasi:** "Jumlah minimum bisnis bukan syarat mutlak jika satu bisnis memberikan bukti komprehensif lintas indikator" (TASK.md §10.2.3 catatan penting). Development Feasibility dievaluasi oleh Owner.

**Kekurangan teridentifikasi:** WTP minimal Pengalaman (Level 2) = **berisiko untuk solo dev**; DF tidak di-ambang = celah besar; tidak ada blocker conditions eksplisit.

---

### 3.2 Balanced (Alternatif B)

**Sumber definisi:** TASK.md §10.2.3 baris 790–802; OD-07-OWNER-REVIEW.md §C.1; OD-07-INDEPENDENT-SECOND-OPINION.md §C.1–C.13, §E

| Atribut | Nilai (per dokumen) |
|---|---|
| Minimum bisnis | 5 bisnis |
| Kualitas bukti min per indikator | Semua 6 min **Pengalaman** (level 2); ≥3 **Bukti Perilaku** (level 3); ≥1 **Bukti Komersial** (level 4) |
| Recurring Problem | Semua 6 terisi; tidak ada "Rendah" >1 indikator — ambigu: "Rendah" = level 1 atau 2? |
| Operational Impact | Sama seperti RP (ambigu) |
| Existing Solution | Min ≥1 **Bukti Komersial** (WTP **atau** Existing Solution) — logika "atau" perlu diperjelas |
| Willingness to Pay | Min **Bukti Perilaku** (level 3) — wajar sebagai minimum |
| Accessibility | Minimal **Sedang** — ambigu: level 2 atau skor 2? |
| Development Feasibility | Minimal **Sedang** — **kategori error** (DF tidak punya "Sedang" alami; DF dievaluasi Owner) |
| Waktu estimasi | ~4–6 minggu (5 bisnis × 1–2 kunjungan + follow-up) — **heuristik** |
| Cocok untuk | Owner ingin keyakinan wajar sebelum bangun; resource memadai; standar profesional |

**Perbaikan yang direkomendasikan (Second Opinion §E.1; P0-02-OWNER-REVIEW.md §E.3; finding F-02):**
- A. RP & WTP minimal **Bukti Perilaku** (bukan "Sedang" yang bisa level 2)
- B. WTP butuh **5–7 tingkat granular** (bukan 4 tingkat P0-02)
- C. DF **dipisah** = Owner Confidence (1–10) + reusable pattern count
- D. Fleksibilitas: **3 bisnis bukti komprehensif ATAU 5 bisnis bukti standar**

**Catatan penting:** OD-07-OWNER-REVIEW.md §A mencatat bahwa klaim pada versi awal dokumen tersebut — yang menyebut Balanced dilarang Owner — **tidak didukung keputusan Owner dan telah dikoreksi**. Koreksi yang sama tercatat di **Second Opinion §A, Executive Summary, butir 3** dan **§E.3** serta **TASK.md Revisi 12** (catatan: "klaim 'B prohibited' dikoreksi"). Owner **boleh memilih B secara langsung** — tidak ada larangan substansi dari Owner. Dokumen ini tidak mengubah status B.

---

### 3.3 Conservative (Alternatif C)

**Sumber definisi:** TASK.md §10.2.3 baris 790–802; OD-07-OWNER-REVIEW.md §C.1, §D; OD-07-INDEPENDENT-SECOND-OPINION.md §C.1–C.13, §D

| Atribut | Nilai (per dokumen) |
|---|---|
| Minimum bisnis | 8 bisnis |
| Kualitas bukti min per indikator | Semua 6 min **Bukti Perilaku** (level 3); ≥3 **Bukti Komersial** (level 4) |
| Recurring Problem | **Wajib Tinggi** (bersama WTP) — ambigu: "Tinggi" = skor rubrik ≥3 atau level bukti ≥3? |
| Operational Impact | Minimal **Sedang** (semua 6) — ambigu: level 2 atau skor 2? |
| Existing Solution | **Wajib Bukti Komersial** (masuk 3 yang wajib komersial) — **kategori error** |
| Willingness to Pay | **Wajib Bukti Komersial** — deposit, kontrak, PO, budget resmi diverbalisasikan ke stakeholder |
| Accessibility | Minimal **Sedang** (kecuali dikecualikan eksplisit) — "dikecualikan" = loophole |
| Development Feasibility | Minimal **Bukti Perilaku** — **kategori error** (DF dievaluasi Owner, bukan responden) |
| Waktu estimasi | ~8–12 minggu (8 bisnis × 2–3 kunjungan + follow-up mendalam) → realistis 12–16 minggu — **heuristik dan estimasi turunan** |
| Cocok untuk | Owner risk-averse; modal/tenaga terbatas untuk salah bangun; butuh kepercayaan tinggi sebelum G1 |

**Tantangan fundamental (Second Opinion §D.2):**

| Faktor | Realitas TITIS | Dampak |
|---|---|---|
| Akses bisnis | Belum divalidasi, tidak ada jaringan rujukan terstruktur | 8 bisnis berisiko sangat sulit; **asumsi heuristik** cold outreach 5–10% → estimasi turunan **80–160 kontak** (8 ÷ 5–10%), tanpa data empiris |
| Waktu validasi | 12–16 minggu adalah estimasi turunan | Phase 0 berisiko 3–4 bulan sebelum G1 — **estimasi** |
| False Negative | Tinggi — bukti parsial (RP Tinggi, WTP Sedang verbal budget, ES Perilaku) berisiko terfilter Stop | Peluang bagus berisiko dibuang |
| Dev Feasibility | Kategori error — tidak terdefinisi "Bukti Perilaku" untuk DF | Tidak dapat dievaluasi per aturan C sendiri |
| WTP Komersial pre-product | Responden tidak dapat deposit untuk produk yang belum ada | Ambang berisiko tidak realistis → Owner berisiko menurunkan standar ad-hoc |

**Kesimpulan Second Opinion:** Conservative "paling cocok" **HANYA JIKA**: (1) Owner punya akses ≥8 bisnis warm intro, (2) Owner komit 12–16 minggu full-time, (3) Owner toleran FN tinggi, (4) Owner punya definisi WTP Komersial pre-product yang realistis. **Jika tidak → berisiko validation paralysis.** Ini adalah penilaian Second Opinion, bukan keputusan Owner.

---

### 3.4 Custom (Alternatif D)

**Sumber definisi:** TASK.md §10.2.3 ("Custom: Owner-defined threshold, weights, minimum score"); OD-07-OWNER-REVIEW.md §D.4, §F.2 (13 komponen wajib + 2 kondisional); OD-07-INDEPENDENT-SECOND-OPINION.md §F (audit 15 komponen), §G (7 tingkat WTP), §H (decision rules), §K.1 (Custom-1 Enhanced + Custom-4 Adaptive), §K.2 (Custom-2)

**Definisi per dokumen:** "Owner tentukan" — tidak ada parameter tetap. OD-07-OWNER-REVIEW.md §F.2 menyediakan **13 komponen wajib + 2 kondisional** yang harus diisi Owner:

| # | Komponen | Kategori | Status di Dokumen |
|---|---|---|---|
| 1 | Minimum bisnis/sumber bukti independen | Mandatory | Belum diisi |
| 2 | Kualitas bukti minimum per indikator (tabel 6×4) | Mandatory | Belum diisi |
| 3 | RP: ambang + tingkat bukti min | Mandatory | Belum diisi; rincian dari komponen 2 |
| 4 | OI: ambang + tingkat bukti min | Mandatory | Belum diisi; rincian dari komponen 2 |
| 5 | ES: ambang + tingkat bukti min | Mandatory | Belum diisi; rincian dari komponen 2 |
| 6 | WTP: ambang + tingkat bukti min | Mandatory | **Konflik Custom-2 dan T4/T5:** WTP Bukti Komersial (PD-16 Level 4) vs WTP Tingkat 4/5 (skala WTP); T4 dan T5 belum final — lihat §7.7 |
| 7 | ACC: ambang + tingkat bukti min (per segmen) | Mandatory | Belum diisi; rincian dari komponen 2 |
| 8 | DF: ambang + tingkat bukti min | Mandatory | **Bukan tingkat bukti pasar** — harus Owner Confidence + reusable pattern; status NOT RUN / NOT VERIFIED |
| 9 | Kombinasi indikator wajib | Mandatory | Belum diisi |
| 10 | Min total Bukti Komersial lintas indikator | Mandatory | Belum diisi; komposisi bergantung pada klasifikasi WTP T4 dan T5 |
| 11 | Min total Bukti Perilaku lintas indikator | Mandatory | Belum diisi |
| 12 | Blocker conditions (Stop/Iterate otomatis) | Mandatory | Belum diisi |
| 13 | Prosedur contradictory evidence | Mandatory | Belum diisi |
| 14 | Adaptive/sequential rule | Conditional | **Belum final dan inkonsisten** — lihat §7.6 |
| 15 | Hard deadline validasi | Conditional | Belum diisi; rekomendasi 6 minggu + extension 2 minggu |

**Catatan skala:** "Tinggi/Sedang/Rendah" adalah penilaian indikator; "Level 1–4 PD-16" adalah tingkat bukti. Keduanya skala berbeda dan tidak boleh disamakan. WTP memiliki skala tambahan 1–7 yang juga berbeda dari PD-16. Untuk menghindari ambiguitas, laporan ini memakai **"Level"** hanya untuk PD-16 dan **"Tingkat"** untuk WTP.

#### 3.4.1 Rekonsiliasi Jumlah: 15 Komponen, 9 Keputusan Mikro, 16 Baris Worksheet

| Objek | Jumlah | Isi | Sumber |
|---|---|---|---|
| Komponen OD-07 | **15** | 13 mandatory (komponen 1–13) + 2 conditional (komponen 14–15) | OD-07-OWNER-REVIEW.md §F.2 |
| Keputusan mikro | **9** | Komponen **1, 2, 9, 10, 11, 12, 13, 14, 15** | Second Opinion §F, Catatan Penyederhanaan |
| Baris worksheet | **16** | Baris 1–16 pada worksheet §L | Second Opinion §L |

**Aritmetika 16 baris worksheet:**

- Mulai dari **9 keputusan mikro**.
- Komponen 2 (tabel 6×4) dijabarkan menjadi **6 baris indikator** (baris 3–8): **+5** baris.
- Komponen 12 (blocker conditions) dipisahkan menjadi **2 baris** (Stop dan Iterate, baris 12–13): **+1** baris.
- Ditambah **1 baris tambahan** yang bukan bagian dari 15 komponen, yaitu **minimum responden per bisnis** (baris 2): **+1** baris.
- **9 + 5 + 1 + 1 = 16 baris.**

**Yang bukan bagian dari 15 komponen:**

1. **Baris 2 worksheet — minimum responden per bisnis** — adalah item tambahan dari Second Opinion §C.1 dan §L. Ini **bukan komponen 2** dan bukan salah satu dari 15 komponen. Komponen 2 adalah tabel kualitas bukti 6×4, yang di worksheet direpresentasikan oleh baris 3–8.
2. **Baris 16 worksheet — hard deadline** — adalah **komponen 15**, bukan komponen ke-16. Tidak ada komponen ke-16.
3. **Komponen 3–8** — adalah enam indikator yang dirinci di dalam tabel 6×4 (komponen 2). Mereka bukan keputusan mikro tambahan di luar 9; jika tabel 6×4 diisi, komponen 3–8 terisi.
4. **Angka 16 pada "worksheet 16 baris"** tidak boleh dimasukkan ke daftar komponen atau daftar 9 keputusan mikro. V2 melakukan kesalahan ini dan telah dikoreksi.

#### 3.4.2 Variasi Custom

- **Custom-1 Enhanced (Pragmatis Solo Dev):** 4 bisnis; WTP minimal **T4/T5** belum dipetakan final — keduanya merupakan konflik sumber (PRD §9.4/TASK §10.2.2 vs Second Opinion §G.1), lihat §7.7; DF = Owner Confidence ≥7/10 + ≥1 reusable pattern (status NOT RUN / NOT VERIFIED); adaptive rule (belum final); deadline 6 minggu menurut Second Opinion §K.1 (OD-07-OWNER-REVIEW §D.4 menyebut 5 minggu — lihat §6.5).
- **Custom-2 (Bukti Uang Fokus):** 5 bisnis; **WTP wajib Bukti Komersial** menurut OD-07-OWNER-REVIEW.md §D.4, tetapi Second Opinion §K.2 mensyaratkan **WTP Tingkat 4/5**. Kedua rumusan tidak konsisten dan bergantung pada **dua konflik**: T4 (History Pembayaran Serupa) dan T5 (Minta Proposal). Menurut PRD §9.4/TASK §10.2.2, "sudah membayar solusi" (T4) dan "minta proposal formal" (T5) = **Bukti Komersial**; menurut Second Opinion §G.1, T4 = **Bukti Perilaku** dan T5 = **Bukti Perilaku tingkat atas**. **Custom-2 berstatus UNRESOLVED / UNVERIFIED** sampai Owner memutuskan kedua klasifikasi, bukan hanya T5.
- **Custom-4 (Adaptive):** Mulai 3 bisnis; jika ≥2 memenuhi kriteria → Proceed; else lanjut ke 5 bisnis. **Tidak konsisten** dengan minimum 4 dan **belum final** — lihat §7.6.

---

## 4. Analisis Konsekuensi

### 4.1 Konsekuensi Lean (A)

| Dimensi | Konsekuensi |
|---|---|
| **Waktu** | ~2–3 minggu estimasi (**heuristik**); realistis 4–6 minggu kalau scheduling sulit (**estimasi turunan**) |
| **Biaya** | Rendah (sedikit kunjungan, tidak follow-up mendalam) |
| **Beban validasi** | Ringan — 3 bisnis × 1–2 kunjungan |
| **Tingkat keyakinan** | **Rendah** — bukti mayoritas level Pengalaman (2/4), 0 Bukti Komersial diperlukan |
| **False Positive** | **Tinggi (risiko)** — bisa Proceed dengan WTP level Pengalaman, ES tidak dicek, DF tidak dievaluasi |
| **False Negative** | Rendah — jarang melewatkan peluang bagus (ambang rendah) |
| **Kecocokan solo dev** | Hanya jika Owner **benar-benar siap Iterate/Pivot 2–3 kali**; Phase 0 diulang = 2–3 bulan total (**estimasi**), bisa lebih lama dari Conservative sekali jalan |

**Jika terlalu longgar:** Berisiko membangun modul untuk masalah yang tidak nyata, WTP hanya opini, tidak ada yang bayar → 4–8 minggu dev berisiko terbuang (**estimasi**) + maintenance beban.

**Jika terlalu ketat:** Tidak relevan — Lean definisinya longgar.

---

### 4.2 Konsekuensi Balanced (B)

| Dimensi | Konsekuensi |
|---|---|
| **Waktu** | ~4–6 minggu estimasi (**heuristik**); follow-up untuk naikkan bukti butuh waktu |
| **Biaya** | Sedang — 5 bisnis + follow-up |
| **Beban validasi** | Sedang — butuh akses 5 bisnis independen |
| **Tingkat keyakinan** | **Sedang-Wajar** — baseline semua level 2, ≥3 level 3, ≥1 level 4 |
| **False Positive** | Sedang — trade-off standar |
| **False Negative** | Sedang — bisa melewatkan segmen potensial dengan bukti parsial |
| **Kecocokan solo dev** | Baik **jika 4 perbaikan diterapkan** (Second Opinion §E.1; P0-02 §E.3); tidak ada larangan Owner |

**Jika terlalu longgar (tanpa perbaikan):** WTP "Sedang" = level 2 Pengalaman (opini bayar); DF "Sedang" kategori error; 5 bisnis minimum bisa jadi bottleneck akses.

**Jika terlalu ketat:** Tidak terlalu ketat secara inheren, tapi 5 bisnis minimum bisa jadi bottleneck akses.

---

### 4.3 Konsekuensi Conservative (C)

| Dimensi | Konsekuensi |
|---|---|
| **Waktu** | ~8–12 minggu estimasi (**heuristik**); **realistis 12–16 minggu** (2–3 kunjungan/bisnis = 16–24 kunjungan total) — **estimasi turunan** |
| **Biaya** | Tinggi — waktu lama, follow-up mendalam, butuh banyak bisnis |
| **Beban validasi** | **Sangat berat** — 8 bisnis independen, 2–3 kunjungan masing-masing |
| **Tingkat keyakinan** | **Tinggi (teoritis)** — tetapi DF tidak dapat dievaluasi dan WTP Komersial pre-product berisiko tidak realistis |
| **False Positive** | Rendah — proteksi maksimum |
| **False Negative** | **Tinggi + sistemik (risiko)** — banyak peluang bagus berisiko terbuang; **berisiko tinggi mengalami validation paralysis** karena 8 bisnis tidak tercapai |
| **Kecocokan solo dev** | **Hanya jika 4 syarat terpenuhi** (akses 8 bisnis warm, 12–16 minggu, toleran FN, definisi WTP realistis). Tanpa itu → **berisiko validation paralysis** |

**Jika terlalu longgar:** Tidak relevan — Conservative definisinya ketat.

**Jika terlalu ketat (as-is):**
- Owner **berisiko tidak menyelesaikan validasi** (8 bisnis tidak tercapai).
- WTP Komersial pre-product berisiko memaksa standar tidak realistis → inkonsistensi ad-hoc.
- DF kategori error → tidak dapat dinilai.
- False Negative → **berisiko tidak pernah launch** (Phase 0 berlarut 3–4 bulan — **estimasi**).
- Opportunity cost tinggi; tidak ada deadline eksternal tetapi opportunity cost nyata.

---

### 4.4 Konsekuensi Custom (D)

| Dimensi | Konsekuensi |
|---|---|
| **Waktu** | Owner tentukan (rekomendasi: 4–6 minggu dengan deadline 6 minggu) — **belum diputuskan** |
| **Biaya** | Owner tentukan (rekomendasi: 4 bisnis + referral strategy) — **belum diputuskan** |
| **Beban validasi** | Owner tentukan (rekomendasi: adaptive — mulai 3, lanjut ke 5 kalau perlu; **aturan belum final**, lihat §7.6) |
| **Tingkat keyakinan** | Owner tentukan (rekomendasi: RP Tinggi/Perilaku, WTP minimal T4/T5 — **keduanya konflik klasifikasi**, DF ≥7/10) — **belum diputuskan** |
| **False Positive** | Terkontrol via blocker conditions wajib **jika parameter diisi** (RP Opini=Stop, WTP ≤T2+ES Rendah=Stop, DF<5=Stop) |
| **False Negative** | Rendah–Sedang (dapat dikontrol via adaptive rule & Iterate untuk Accessibility Rendah) — **jika aturan final** |
| **Kecocokan solo dev** | **Paling sesuai menurut analisis ini** — Owner kontrol penuh, parameter realistis, deadline mencegah paralysis; tetapi adaptive rule dan klasifikasi WTP T4/T5 belum final |

**Jika terlalu longgar:** Owner isi parameter longgar → sama risikonya Lean. **Mitigasi:** 13 komponen wajib memaksa eksplisititas.

**Jika terlalu ketat:** Owner isi parameter ketat → sama risikonya Conservative. **Mitigasi:** Adaptive rule + hard deadline + Iterate (bukan Stop) untuk Accessibility Rendah — **jika aturan final**.

**Beban keputusan Owner:** **9 keputusan mikro terstruktur** (komponen 1, 2, 9, 10, 11, 12, 13, 14, 15) — estimasi 30–60 menit dengan worksheet §L Second Opinion (**estimasi**). Worksheet lengkap = **16 baris** (lihat §3.4.1).

---

## 5. Tabel Perbandingan

| Dimensi | **A. Lean** | **B. Balanced** | **C. Conservative** | **D. Custom (Rekomendasi)** |
|---|---|---|---|---|
| **Minimum bisnis** | 3 | 5 | 8 | **4 (rekomendasi; belum diputuskan)** |
| **Min responden/bisnis** | Tidak terdefinisi | Tidak terdefinisi | Tidak terdefinisi | **2 (item tambahan, bukan komponen 1–15)** |
| **Kualitas bukti baseline** | 2 indikator level 3, sisanya level 2 | Semua level 2, ≥3 level 3, ≥1 level 4 | Semua level 3, ≥3 level 4 | **Tabel 6×4 penuh (Owner isi)** |
| **RP ambang** | "3 kritis" (ambigu) | Semua terisi, tidak >1 Rendah (ambigu) | **Wajib Tinggi** (ambigu level/skor) | **Tinggi + min Bukti Perilaku** |
| **OI ambang** | "3 kritis" (ambigu) | Sama RP (ambigu) | Minimal Sedang (ambigu) | **Sedang + min Bukti Perilaku** |
| **ES ambang** | Tidak spesifik | Min ≥1 Komersial (WTP **atau** ES) | **Wajib Komersial** (kategori error) | **Sedang + Bukti Perilaku (observasi workflow)** |
| **WTP ambang** | "3 kritis" (min Pengalaman; bukan Opini) | **Min Bukti Perilaku (level 3)** | **Wajib Komersial (level 4)** — berisiko tidak realistis pre-product | **Tinggi + minimal T4/T5; klasifikasi T4 dan T5 unresolved (§7.7)** |
| **ACC ambang** | Dievaluasi, tidak di-ambang | Minimal Sedang (ambigu) | Minimal Sedang (loophole "dikecualikan") | **Sedang + Bukti Perilaku; Rendah = Iterate 2 mgg cari channel** |
| **DF ambang** | Tidak di-ambang (celah besar) | Minimal Sedang (kategori error) | Minimal Bukti Perilaku (kategori error) | **Owner Confidence ≥ 7/10 + ≥1 reusable pattern (NOT RUN / NOT VERIFIED)** |
| **Kombinasi wajib** | Tidak ada | Tidak eksplisit | RP & WTP wajib Tinggi | **RP Tinggi ∧ WTP ≥ T4/T5 (klasifikasi unresolved) ∧ DF ≥ 7/10** |
| **Min total Bukti Komersial** | 0 | ≥1 (WTP **atau** ES) | ≥3 | **≥2; komposisi bergantung klasifikasi T4 dan T5 (§7.7)** |
| **Min total Bukti Perilaku** | ≥2 | ≥3 | ≥6 (semua) | **≥4 (dari 6 indikator, max 2 level 2)** |
| **Blocker Stop** | Tidak ada | Tidak eksplisit | Tidak eksplisit | **RP Opini; WTP ≤T2 + ES Rendah; DF < 5/10** |
| **Blocker Iterate** | Tidak ada | Tidak eksplisit | Tidak eksplisit | **ACC Rendah (cari channel 2 mgg); bukti parsial tapi RP/WTP Tinggi** |
| **Contradictory evidence** | Tidak diatur | Tidak diatur | Tidak diatur | **Catat keduanya, rating Sedang, follow-up obs 1× 1 mgg** |
| **Adaptive rule** | Tidak | Tidak | Tidak | **Mulai 3; ≥2 → Proceed — TIDAK KONSISTEN dengan minimum 4; lihat §7.6; BELUM FINAL** |
| **Hard deadline** | Tidak | Tidak | Tidak | **Maks 6 mgg kalender dari P0-05 start (ext 2 mgg Owner approval) — rekomendasi** |
| **Waktu validasi (est.)** | 2–3 mgg (heuristik) | 4–6 mgg (heuristik) | 8–12 mgg (→ 12–16 estimasi) | **4–6 mgg dengan deadline 6 mgg (rekomendasi)** |
| **Akses bisnis butuh** | 3 (mudah) | 5 (sedang) | 8 (sulit) | **4 + referral strategy** |
| **WTP realistis pre-product** | ❌ Terlalu longgar (min level 2) | ⚠️ Perlu perbaiki ke Perilaku tingkat atas | ❌ Berisiko terlalu ketat (Komersial) | **T4 dan T5 unresolved (PRD §9.4/TASK §10.2.2 vs Second Opinion §G.1)** |
| **Dev Feasibility benar** | ❌ Tidak di-ambang | ❌ Kategori error | ❌ Kategori error | **Owner Confidence + Pattern (belum diukur)** |
| **Proteksi False Positive** | Rendah | Sedang | **Tinggi** | **Tinggi (Custom-1) / Adaptif (Custom-4)** |
| **Risiko False Negative** | Rendah | Sedang | **Tinggi** | **Rendah–Sedang (terkontrol jika aturan final)** |
| **Kesesuaian Solo Dev TITIS** | Hanya kalau siap Iterate 2–3× | Baik; **tidak ada larangan Owner** | Hanya kalau 4 syarat terpenuhi | **Paling sesuai menurut analisis ini — rekomendasi, bukan keputusan** |
| **Kompleksitas keputusan** | Rendah (pilih label) | Rendah (tidak ada larangan Owner) | Rendah (pilih label) | **Sedang (9 keputusan mikro terstruktur)** |
| **Status definisi** | Lengkap (heuristik) | Lengkap (heuristik, butuh 4 perbaikan) | Lengkap (heuristik, kategori error DF/ES, WTP berisiko tidak realistis) | **Kerangka 15 komponen; adaptive & WTP T4/T5 unresolved** |

**Catatan tabel:** Semua angka minimum dan durasi adalah heuristik/estimasi, bukan data empiris; daftar lengkap ada di §6.5. Kolom Custom adalah rekomendasi, bukan keputusan Owner. Baris adaptive dan WTP T4/T5 sengaja ditandai belum final.

---

## 6. Risiko dan Evidence Gaps

### 6.1 Risiko per Alternatif

| Alternatif | Risiko Utama | Mitigasi (jika dipilih) |
|---|---|---|
| **Lean** | False positive tinggi → bangun salah modul, tidak ada yang bayar | Tambah: WTP min Perilaku, ES min Perilaku, DF min Owner Confidence, blocker conditions |
| **Balanced** | 5 bisnis minimum kaku; WTP "Sedang" ambigu; DF kategori error | Terapkan 4 perbaikan §E.1; definisikan tabel 6×4; pisahkan DF = Owner Confidence |
| **Conservative** | **Berisiko validation paralysis** (8 bisnis tidak tercapai, 3–4 bulan Phase 0 — estimasi); WTP Komersial pre-product berisiko tidak realistis; DF tidak dievaluasi | Jangan pilih murni; gunakan Custom lean Conservative dengan parameter realistis |
| **Custom** | Owner tidak mengisi 15 komponen → ambiguitas kembali; parameter terlalu longgar/ketat; **adaptive rule dan klasifikasi WTP T4/T5 belum final** | Worksheet §L Second Opinion memandu 9 keputusan mikro; selesaikan §7.6 dan §7.7; deadline mencegah ekstrem |

### 6.2 Evidence Gaps (Informasi yang Belum Tersedia)

| Gap | Deskripsi | Dampak ke OD-07 | Status / Cara Mengisi |
|---|---|---|---|
| **P0-01 Owner Acceptance** | Protokol bukti §10.1 **belum disetujui Owner** (BD-01) | **Hard blocker P0-05** — terpisah dari OD-07 tetapi harus selesai lebih dulu | **OPEN** — Owner membaca §10.1 dan menyetujui eksplisit (buat `P0-01-VERIFICATION-REPORT.md` atau catat di §10.1) |
| **Akses bisnis aktual** | Belum ada cold/warm outreach; tidak tahu berapa bisnis yang dapat dijangkau | Menentukan minimum bisnis realistis (3 vs 4 vs 5 vs 8) | **NOT RUN** — Owner mapping jaringan; uji outreach 1 minggu sebelum P0-05 |
| **Owner Confidence self-assessment** | Belum diminta Owner menilai feasibility per kandidat modul | Menentukan DF threshold (≥7/10?) | **NOT RUN / NOT VERIFIED** — Owner isi skala 1–10 per modul kandidat (OD-02) |
| **Reusable pattern inventory** | Belum di-audit Core/legacy untuk pattern reusable | Menentukan DF "≥1 reusable pattern" | **NOT RUN / NOT VERIFIED** — audit codebase existing; daftar pattern yang dapat dipakai |
| **Klasifikasi WTP Tingkat 4** | PRD.md §9.4/TASK.md §10.2.2 menempatkan "sudah membayar solusi" di **Bukti Komersial**; Second Opinion §G.1 menempatkan *History Pembayaran Serupa* di **Bukti Perilaku** | Menentukan apakah T4 dapat dihitung sebagai Bukti Komersial; memengaruhi min total Komersial, kombinasi wajib, dan Custom-2 | **UNRESOLVED** — Owner harus memutuskan; lihat §7.7 |
| **Klasifikasi WTP Tingkat 5** | PRD.md §9.4/TASK.md §10.2.2 menempatkan "minta proposal formal" di **Bukti Komersial**; Second Opinion §G.1 menempatkannya di **Bukti Perilaku tingkat atas** | Menentukan apakah T5 dapat dihitung sebagai Bukti Komersial; memengaruhi min total Komersial, kombinasi wajib, dan Custom-2 | **UNRESOLVED** — Owner harus memutuskan; lihat §7.7 |
| **Definisi WTP Custom-2** | **Konflik:** OD-07-OWNER-REVIEW.md §D.4 = "Bukti Komersial" vs Second Opinion §K.2 = "WTP Tingkat 4/5" | Custom-2 **UNRESOLVED / UNVERIFIED** — tidak dapat dipakai sampai Owner memutuskan T4 dan T5 | **UNRESOLVED / UNVERIFIED** — Owner putuskan definisi WTP |
| **Adaptive rule** | Minimum 4 bisnis bertentangan dengan mulai 3/≥2 Proceed; aturan setelah 5 tidak ada; ambang per bisnis vs agregat ambigu | Proceed/Iterate/Stop tidak dapat dioperasionalkan secara konsisten | **UNRESOLVED** — lihat §7.6; Owner memilih Opsi I–IV dan aturan setelah 5 |
| **Statistical validation heuristics** | Semua angka (3/5/8 bisnis, 2–3/4–6/8–12 minggu, 5–10% cold outreach) adalah heuristik/estimasi; tidak ada data empiris | Tidak ada basis objektif untuk angka; semua adalah "tali" | **NOT VERIFIED** — label estimasi; jangan klaim validasi statistik |
| **Segment-level validation** | P0-03: 7 kandidat, 3 Prioritas Tinggi — validasi per segmen, bukan per bisnis | Minimum bisnis × 3 segmen = 9/15/24 bisnis (estimasi; berisiko tidak realistis) | **NOT RUN** — Custom: validasi 1 segmen dulu (Prioritas Tinggi #1), lalu lanjut jika perlu |

### 6.3 Konflik Dokumen yang Ditemukan

| Konflik | Lokasi | Status |
|---|---|---|
| **Custom-2 WTP definition** | OD-07-OWNER-REVIEW.md §D.4: "WTP wajib Bukti Komersial" vs Second Opinion §K.2: "WTP Tingkat 4/5"; bergantung pada klasifikasi T4 dan T5 | **UNRESOLVED / UNVERIFIED** — Second Opinion §K.2: "Jangan gunakan Custom-2 sampai Owner memutuskan definisinya" |
| **"Balanced dilarang Owner"** | OD-07-OWNER-REVIEW.md §A mencatat klaim versi awal | **Dikoreksi** — Second Opinion §A, Executive Summary, butir 3, dan §E.3 serta TASK.md Revisi 12: "klaim 'B prohibited' dikoreksi"; tidak ada keputusan Owner yang melarang B |
| **Conservative "paling cocok"** | OD-07-OWNER-REVIEW.md §A baris 18, §D.3 baris 100 | **Disputable** — Second Opinion §D.3: hanya benar jika 4 syarat terpenuhi; jika tidak → berisiko validation paralysis |
| **DF kategori error di A/B/C** | TASK.md §10.2.3 semua alternatif | **Diakui** — Second Opinion §C.10 dan §E.1 baris tabel C: DF dievaluasi Owner, bukan responden; harus Owner Confidence + pattern |
| **Klasifikasi WTP Tingkat 4** | PRD.md §9.4/TASK.md §10.2.2: "sudah membayar solusi" = Bukti Komersial; Second Opinion §G.1: History Pembayaran Serupa = Bukti Perilaku | **UNRESOLVED** — laporan ini tidak memilih; lihat §7.7 |
| **Klasifikasi WTP Tingkat 5** | PRD.md §9.4/TASK.md §10.2.2: "minta proposal formal" = Bukti Komersial; Second Opinion §G.1: Minta Proposal = Bukti Perilaku tingkat atas | **UNRESOLVED** — laporan ini tidak memilih; lihat §7.7 |
| **Adaptive rule: minimum 4 vs mulai 3/≥2 Proceed** | Rekomendasi Custom-1/Custom-4 di Second Opinion §K.1 dan §L baris worksheet 15 | **UNRESOLVED** — inkonsistensi internal rekomendasi; lihat §7.6 |
| **Ambiguitas ambang per bisnis vs agregat** | "≥2 memenuhi semua kriteria" mencampur RP/WTP/DF per bisnis dengan ≥2 Komersial/≥4 Perilaku agregat | **UNRESOLVED** — tiga pembacaan; lihat §7.6 |
| **Aturan setelah 5 bisnis** | Second Opinion §L baris worksheet 15 berhenti di "lanjut ke 5"; §H.2 memiliki cabang Iterate/Stop tetapi tidak terikat pada "setelah 5" | **UNRESOLVED** — belum ada aturan Owner; lihat §7.6 |
| **Hard deadline Custom-1** | OD-07-OWNER-REVIEW.md §D.4: "deadline 5 minggu" vs OD-07-OWNER-REVIEW.md §F.2: "Maks 6 minggu kalender" vs Second Opinion §K.1/§F komponen 15: "Maks 6 minggu + extension 2 minggu" | **UNRESOLVED (rekomendasi)** — laporan memakai 6+2 sebagai rekomendasi, bukan keputusan Owner; lihat §6.5 |

### 6.4 Status Penilaian Owner

| Item | Status | Catatan |
|---|---|---|
| **Owner Confidence** | **NOT RUN / NOT VERIFIED** | Owner belum memberikan skor 1–10; ini self-assessment Owner, bukan bukti responden |
| **Reusable pattern inventory** | **NOT RUN / NOT VERIFIED** | Core/legacy belum diaudit untuk pattern reusable |
| **Development Feasibility** | **Owner self-assessment** | TASK.md §10.2.1.6: DF dievaluasi Owner (solo developer), bukan responden bisnis; bukan "Bukti Perilaku/Komersial" pasar |
| **Business access feasibility** | **NOT RUN** | Belum ada cold/warm outreach |
| **Empirical validation of heuristics** | **NOT RUN** | Tidak ada data empiris untuk angka minimum, durasi, atau conversion outreach |

### 6.5 Daftar Estimasi dan Parameter Kuantitatif

**Prinsip:** Tabel ini membedakan **estimasi empiris/proyeksi** dari **parameter operasional** dan **angka dokumenter**. Tidak ada angka di tabel ini yang diverifikasi secara empiris kecuali dinyatakan lain.

| # | Estimasi / Parameter | Nilai | Jenis | Sumber / Perhitungan | Status |
|---|---|---|---|---|---|
| 1 | Minimum bisnis Lean/Balanced/Conservative | 3 / 5 / 8 | Heuristik sumber | TASK.md §10.2.3 | **NOT VERIFIED** |
| 2 | Rekomendasi minimum bisnis Custom-1 | 4 | Rekomendasi | Second Opinion §K.1; OD-07-OWNER-REVIEW §D.4 | **Belum diputuskan** |
| 3 | Minimum responden per bisnis | 2 | Rekomendasi | Second Opinion §K.1, §L baris worksheet 2 | **Belum diputuskan** |
| 4 | Kunjungan per bisnis Lean/Balanced | 1–2 | Asumsi perencanaan | TASK.md §10.2.3 | **NOT VERIFIED** |
| 5 | Kunjungan per bisnis Conservative | 2–3 | Asumsi perencanaan | TASK.md §10.2.3 | **NOT VERIFIED** |
| 6 | Durasi Lean | 2–3 minggu | Heuristik | TASK.md §10.2.3; Second Opinion §C.12 | **NOT VERIFIED** |
| 7 | Durasi Balanced | 4–6 minggu | Heuristik | TASK.md §10.2.3; Second Opinion §C.12 | **NOT VERIFIED** |
| 8 | Durasi Conservative | 8–12 minggu | Heuristik | TASK.md §10.2.3; Second Opinion §C.12 | **NOT VERIFIED** |
| 9 | Durasi realistis Lean | 4–6 minggu | Estimasi turunan | Second Opinion §C.12 (scheduling sulit) | **NOT VERIFIED** |
| 10 | Durasi realistis Conservative | 12–16 minggu | Estimasi turunan | Second Opinion §C.12, §D.2 | **NOT VERIFIED** |
| 11 | Total kunjungan Conservative | 16–24 kunjungan | Estimasi turunan | Second Opinion §C.12: 8 bisnis × 2–3 kunjungan | **NOT VERIFIED** |
| 12 | Phase 0 Conservative | 3–4 bulan | Estimasi turunan | Second Opinion §D.2: 12–16 minggu | **NOT VERIFIED** |
| 13 | Lean diulang 2–3 kali | 2–3 bulan total | Estimasi | Second Opinion §C.13 | **NOT VERIFIED** |
| 14 | Cold outreach success rate | 5–10% | Asumsi heuristik | Second Opinion §D.2 | **NOT VERIFIED** |
| 15 | Kontak yang dibutuhkan untuk 8 bisnis | 80–160 kontak | Estimasi turunan | Second Opinion §D.2: 8 ÷ 5–10% = 80–160 | **NOT VERIFIED** |
| 16 | Validasi 3 segmen Prioritas Tinggi | 9/15/24 bisnis | Estimasi turunan | Second Opinion §C.1; P0-03: 3 × 3/5/8 | **NOT VERIFIED** |
| 17 | Biaya salah bangun | 4–8 minggu dev | Estimasi sumber | OD-07-OWNER-REVIEW §D.3; Second Opinion §C.11, §D.1 | **NOT VERIFIED** |
| 18 | Waktu keputusan Owner | 30–60 menit | Estimasi laporan | Tidak ada sumber eksternal; asumsi penulis | **NOT VERIFIED** |
| 19 | Jendela Iterate WTP | 2 minggu | Rekomendasi | Second Opinion §H.2 | **Belum diputuskan** |
| 20 | Pencarian channel Accessibility | 2 minggu | Rekomendasi | Second Opinion §F komponen 12, §H.2 | **Belum diputuskan** |
| 21 | Follow-up contradictory evidence | 1× observasi dalam 1 minggu | Rekomendasi | Second Opinion §F komponen 13 | **Belum diputuskan** |
| 22 | Tambahan bisnis saat Iterate | 2 bisnis | Rekomendasi | Second Opinion §H.2 | **Belum diputuskan** |
| 23 | Hard deadline | 6 minggu + extension 2 minggu | Rekomendasi | Second Opinion §F komponen 15, §K.1; OD-07-OWNER-REVIEW §D.4 menyebut 5 minggu; OD-07-OWNER-REVIEW §F.2 menyebut maks 6 minggu | **Belum diputuskan; sumber tidak konsisten (termasuk internal OD-07-OWNER-REVIEW)** |
| 24 | Iterate/Pivot Lean | 2–3 kali | Asumsi | Second Opinion §C.13; OD-07-OWNER-REVIEW §D.1 | **NOT VERIFIED** |

**Angka dokumenter yang bukan estimasi empiris:** 15 komponen (13+2), 9 keputusan mikro, 16 baris worksheet, 6 indikator, 4 level PD-16, 7 tingkat WTP, 13 baris pada §11, 20 pertanyaan inti P0-04, dan 3 Prioritas Tinggi dari 7 kandidat segmen. Angka-angka ini adalah hasil hitung dokumen, bukan proyeksi empiris.

**Ambang keputusan yang bukan estimasi:** ≥2 Bukti Komersial, ≥4 Bukti Perilaku, ≥3 indikator Tinggi, DF ≥7/10, skala 1–10, dan maksimum 2 indikator di level Pengalaman adalah parameter keputusan/rekomendasi, bukan proyeksi empiris.

**Catatan:** Label "heuristik" bukan bukti. Semua angka pada tabel ini berstatus **NOT VERIFIED** atau **Belum diputuskan**. Laporan ini tidak mengklaim bahwa angka-angka tersebut telah divalidasi secara statistik. Inkonsistensi deadline 5 vs 6 minggu juga belum diselesaikan dan tidak dipilih oleh laporan ini.

### 6.6 Graf Dependensi Phase 0

Graf berikut menggantikan klaim lama yang menyebut rantai linear `P0-01 → P0-02 → P0-03 → P0-04 → P0-05`. Klaim itu **tidak sesuai** dengan TASK.md §5.

| Dari | Ke | Sumber |
|---|---|---|
| **DOC-01** | P0-01, P0-02, P0-03 (paralel) | TASK.md §5 tabel; §5 urutan butir 1 |
| **P0-02** | P0-04 | TASK.md §5 tabel; §5 urutan butir 2 |
| **P0-04** | P0-04-REVIEW | TASK.md §5 tabel |
| **P0-02, P0-04-REVIEW** | OD-07-REVIEW | TASK.md §5 tabel |
| **P0-01, P0-03, P0-04, OD-07 (BD-02)** | P0-05 | TASK.md §5 tabel; §5 urutan butir 3 |
| **P0-05** | P0-06 | TASK.md §5 tabel |
| **P0-06** | P0-07 | TASK.md §5 tabel |
| **P0-02** | P0-07 | TASK.md §5 tabel |

**Catatan:** P0-01, P0-02, dan P0-03 **tidak** berurutan; ketiganya dapat berjalan paralel setelah DOC-01. P0-04 bergantung pada P0-02. P0-05 bergantung pada P0-01, P0-03, P0-04, dan keputusan OD-07. P0-07 juga bergantung pada P0-02, bukan hanya pada P0-06. P0-04-REVIEW dan OD-07-REVIEW adalah task review; keduanya bukan prasyarat langsung P0-05.

---

## 7. Rekomendasi

> **Penting:** Seluruh bagian ini adalah **rekomendasi**, bukan keputusan Owner. OD-07 tetap **OPEN**. Beberapa parameter di bawah belum final dan ditandai secara eksplisit.

### 7.1 Rekomendasi Utama: Custom-1 Enhanced (Pragmatis Solo Dev) dengan Custom-4 Adaptive Fallback

**Parameter yang direkomendasikan (berdasarkan Second Opinion §K.1, dengan koreksi klasifikasi WTP):**

| No. | Komponen / Fokus | Rekomendasi | Status |
|---|---|---|---|
| 1 | Komponen 1 — Minimum bisnis independen | **4** | Rekomendasi; belum diputuskan |
| 2 | **Item tambahan** — Min responden per bisnis | **2 (owner + staff/operasional)** | Bukan salah satu 15 komponen; belum diputuskan |
| 3 | Komponen 2 / indikator RP | **Tinggi + minimal Bukti Perilaku (level 3)** | Rekomendasi |
| 4 | Komponen 2 / indikator OI | **Sedang + minimal Bukti Perilaku** | Rekomendasi |
| 5 | Komponen 2 / indikator ES | **Sedang + minimal Bukti Perilaku (observasi workflow manual/spreadsheet)** | Rekomendasi |
| 6 | Komponen 2 / indikator WTP | **Tinggi + minimal WTP Tingkat 4/5; klasifikasi T4 dan T5 belum final (§7.7)** | Sebagian rekomendasi; T4/T5 unresolved |
| 7 | Komponen 2 / indikator ACC | **Sedang + Bukti Perilaku; Rendah = Iterate wajib (cari channel/referral 2 minggu), bukan Stop** | Rekomendasi |
| 8 | Komponen 2 / indikator DF | **Owner Confidence ≥ 7/10 + ≥1 reusable pattern dari Core/legacy** | **NOT RUN / NOT VERIFIED** |
| 9 | Komponen 9 — Kombinasi wajib | **RP Tinggi ∧ WTP ≥ T4/T5 ∧ DF ≥ 7/10; klasifikasi T4/T5 harus diputuskan lebih dulu** | Rekomendasi; T4/T5 unresolved |
| 10 | Komponen 10 — Min total Bukti Komersial | **≥2; komposisi bergantung klasifikasi T4 dan T5: jika PRD/TASK dipakai, T4/T5/T6/T7 atau ES Komersial; jika Second Opinion §G.1 dipakai, T6/T7 atau ES Komersial** | Rekomendasi; T4/T5 unresolved |
| 11 | Komponen 11 — Min total Bukti Perilaku | **≥4 (dari 6 indikator, max 2 di level Pengalaman)** | Rekomendasi |
| 12 | Komponen 12 — Blocker Stop | **RP Opini (level 1); WTP ≤ Tingkat 2 + ES Rendah; DF < 5/10** | Rekomendasi |
| 13 | Komponen 12 — Blocker Iterate | **Accessibility Rendah (cari channel 2 minggu); bukti parsial tetapi RP/WTP Tinggi** | Rekomendasi |
| 14 | Komponen 13 — Contradictory evidence | **Catat keduanya, rating = Sedang, wajib follow-up observasi 1× dalam 1 minggu** | Rekomendasi |
| 15 | Komponen 14 — Adaptive rule | **BELUM FINAL — lihat §7.6; jangan diisi sebagai aturan operasional** | **UNRESOLVED** |
| 16 | Komponen 15 — Hard deadline | **Maks 6 minggu kalender dari P0-05 start (extension 2 minggu dengan approval Owner)** | Rekomendasi; belum diputuskan |

**Catatan pemetaan:** Baris 1 adalah komponen 1; baris 2 adalah item tambahan; baris 3–8 adalah tabel 6×4 (komponen 2, yang merinci komponen 3–8); baris 9–11 adalah komponen 9–11; baris 12–13 adalah komponen 12 yang dipisah; baris 14–16 adalah komponen 13–15. Ini konsisten dengan §3.4.1.

### 7.2 Alasan Rekomendasi

1. **Menggabungkan proteksi Conservative** (RP/WTP/DF wajib kuat) **dengan realistisnya Balanced** (4 bisnis, WTP minimal T4/T5 — klasifikasi belum final — bukan deposit, DF = Owner self-assessment) — menurut analisis ini.
2. **Adaptive efficiency** — mulai 3, lanjut ke 5 kalau perlu; **namun aturan ini belum final dan tidak konsisten dengan minimum 4** (lihat §7.6).
3. **Hard deadline** — mencegah validation paralysis, risiko terbesar Conservative (rekomendasi, belum diputuskan).
4. **Iterate untuk Accessibility Rendah** — tidak Stop segmen bagus yang hanya butuh channel baru.
5. **Owner kontrol penuh** — 9 keputusan mikro terstruktur via worksheet, bukan memilih label heuristik.
6. **Sesuai PRD.md §1.1 dan §15** — risiko utama "beban maintenance melebihi kapasitas solo developer" ditangani via DF ≥7/10 + reusable pattern, **tetapi kedua nilai itu belum diukur**.

### 7.3 Trade-off yang Harus Diterima Owner

| Trade-off | Penjelasan |
|---|---|
| **Beban keputusan upfront** | Owner harus mengisi 9 keputusan mikro (estimasi 30–60 menit) vs memilih label A/B/C (1 menit). Investasi kecil untuk mengurangi ambiguitas. |
| **Tidak ada "standar industri"** | Custom = Owner-defined. Tidak dapat merujuk "kita pakai standar Balanced". Ini keuntungan jika parameter cocok dengan realitas TITIS. |
| **WTP tidak wajib deposit/kontrak** | Conservative menghendaki deposit. Rekomendasi menggunakan minimal T4/T5; **klasifikasi T4 dan T5 belum final**. **Risiko: intent tidak selalu menjadi transaksi.** Mitigasi: butuh ≥2 bisnis dengan T4/T5 atau lebih tinggi, sesuai klasifikasi yang diputuskan Owner. |
| **4 bisnis minimum** | Bisa terlalu sedikit untuk generalisasi statistik. **Mitigasi:** validasi kualitatif berbasis pattern, bukan statistik; tabel 6×4 + blocker conditions + adaptive rule (jika final) mengompensasi. |
| **Deadline 6 minggu** | Bisa memaksa keputusan dengan bukti tidak sempurna. **Mitigasi:** extension 2 minggu dengan approval Owner; adaptive rule (jika final) menghemat waktu. |
| **Owner Confidence & Pattern belum diukur** | DF threshold ≥7/10 dan ≥1 pattern **belum diverifikasi** — Owner harus menilai sendiri sebelum P0-05. Status: **NOT RUN / NOT VERIFIED**. |

### 7.4 Kondisi yang Dapat Mengubah Rekomendasi

| Kondisi | Rekomendasi Berubah Menjadi |
|---|---|
| Owner **sudah memiliki akses ≥8 bisnis warm intro** DAN **komit 12–16 minggu full-time** DAN **mau toleran FN tinggi** | **Conservative** (atau Custom lean Conservative dengan 6–8 bisnis, deadline 10–12 minggu) — **estimasi, belum diputuskan** |
| Owner **ingin paling sederhana, tidak mau mengisi 9 parameter**, DAN **menerima risiko false positive sedang** | **Balanced (B) dengan 4 perbaikan wajib** (WTP min Perilaku, DF = Owner Confidence, fleksibilitas 3/5 bisnis, RP/WTP tidak "Sedang" saja) — **bukan B as-is** |
| Owner **sudah punya 3+ warm lead dengan history bayar serupa (T4)** DAN **mau fokus WTP** | **Custom-2 (Bukti Uang Fokus)** — **hanya setelah Owner memutuskan klasifikasi T4 dan T5**. Jika T4 = Perilaku, T4 tidak memenuhi "WTP wajib Bukti Komersial"; jika T4 = Komersial, T4 dapat memenuhi. Status: **UNRESOLVED / UNVERIFIED** |
| Owner **benar-benar siap Iterate 2–3 kali Phase 0** DAN **budget/waktu sangat terbatas** | **Lean (A) DENGAN tambahan wajib:** WTP min Perilaku, ES min Perilaku, DF min Owner Confidence, blocker conditions, deadline 4 minggu — **bukan A as-is** |

### 7.5 Jika Belum Cukup Bukti untuk Merekomendasikan Satu Pilihan

**Kondisi saat ini:** Berdasarkan dokumen yang tersedia, ada cukup bukti untuk merekomendasikan **Custom sebagai kerangka** (bukan label heuristik), dengan parameter spesifik Custom-1 Enhanced + Custom-4 Adaptive. **Tidak cukup bukti** untuk merekomendasikan A, B, atau C **as-is** tanpa modifikasi substansial.

**Alasan:** Keempat alternatif heuristik memiliki *category errors* (DF), ambiguitas (RP/WTP/ES/ACC "Tinggi/Sedang/Rendah" tanpa definisi level/skor), dan parameter yang berisiko tidak realistis untuk konteks TITIS (akses bisnis, WTP pre-product, kapasitas solo dev). Custom memaksa Owner mengeksplisitkan parameter — yang menurut analisis ini lebih aman untuk proyek solo developer tanpa buffer. Namun, rekomendasi ini sendiri masih memiliki isu terbuka (adaptive rule dan klasifikasi WTP T4/T5) yang harus diselesaikan Owner.

---

### 7.6 Adaptive Rule — Inkonsistensi dan Keputusan yang Belum Diambil

Rekomendasi Custom-1/Custom-4 memuat aturan adaptive yang, jika dibaca harfiah, bertentangan dengan parameter minimum bisnis. Aturan ini **belum lengkap dan belum final**. Laporan ini tidak memilih interpretasi dan tidak menetapkan aturan operasional.

**A. Teks aturan yang direkomendasikan**

Second Opinion §K.1:

> "Mulai 3 bisnis. Jika ≥2 memenuhi kriteria di atas → Proceed. Else lanjut ke 5 bisnis total."

Second Opinion §L baris worksheet 15 menambahkan kata "semua":

> "Mulai 3 bisnis. Jika ≥2 memenuhi semua kriteria di atas → Proceed. Else lanjut ke 5 bisnis."

**B. Pertentangan dengan minimum 4**

- Komponen 1 direkomendasikan minimum **4 bisnis independen**.
- Aturan adaptive memulai **3** dan memungkinkan **Proceed** jika **≥2** memenuhi kriteria.
- Proceed pada 3 bisnis dengan 2 yang memenuhi berarti 3 bisnis divalidasi dan 2 memenuhi — berada di bawah minimum 4.
- Ini menurunkan ambang minimum secara implisit, bukan sekadar efisiensi.
- Kedua angka adalah rekomendasi, bukan keputusan Owner. Tidak ada keputusan Owner yang menetapkan 4 atau aturan adaptive ini.

**C. Ambiguitas "≥2 memenuhi semua kriteria di atas"**

Kriteria di §7.1 mencakup ambang per bisnis (RP, WTP, DF) dan hitungan agregat (≥2 Komersial, ≥4 Perilaku). Ada tiga pembacaan:

1. **Per bisnis** — masing-masing dari 2 bisnis harus memenuhi semua kriteria, termasuk ≥2 Komersial dan ≥4 Perilaku. Ini sangat ketat dan sulit karena DF dievaluasi Owner, bukan per bisnis.
2. **Agregat** — 2 bisnis secara kolektif menghasilkan ≥2 Komersial dan ≥4 Perilaku; ambang per bisnis hanya RP/WTP/DF. Lebih mungkin, tetapi "2 bisnis" menjadi hitungan unit, bukan hitungan bukti.
3. **Campuran** — RP/WTP/DF per bisnis untuk 2 bisnis, sementara Komersial/Perilaku diagregasi dari semua bisnis yang diwawancarai. Paling dekat praktik lapangan, tetapi tidak dinyatakan.

Laporan ini **tidak memilih** salah satu pembacaan.

**D. Aturan setelah 5 bisnis tidak ada**

Aturan berhenti pada "lanjut ke 5" tanpa mengatakan apa yang terjadi setelah 5 jika kriteria belum terpenuhi. Second Opinion §H.2 menyediakan cabang Iterate/Stop, tetapi itu **rekomendasi**, bukan keputusan Owner, dan tidak secara eksplisit terikat pada "setelah 5".

| Kondisi (Second Opinion §H.2) | Keputusan yang direkomendasikan | Alasan |
|---|---|---|
| RP **Tinggi** (≥ Perilaku) **DAN** WTP **≥ Perilaku tingkat atas (Tingkat 4/5)** **DAN** DF **≥ 7/10** | **PROCEED** ke G1 | Masalah nyata, uang nyata, feasible dibangun — rekomendasi |
| RP Tinggi **TETAPI** WTP hanya Tingkat 3 (Verbal Budget Resmi) **DAN** DF ≥ 7/10 | **ITERATE** — lanjut validasi 2 bisnis lagi fokus WTP, maks 2 minggu | Masalah nyata, intent ada, butuh bukti WTP lebih kuat |
| RP Sedang (Pengalaman) **ATAU** WTP ≤ Tingkat 2 **ATAU** DF < 5/10 | **STOP** segmen ini — **PIVOT** ke segmen lain (P0-03 Prioritas Tinggi lain) | Fundamental lemah, jangan bangun |
| Accessibility Rendah (sulit dijangkau) **TETAPI** RP/WTP/DF kuat | **ITERATE** — cari channel/referral 2 minggu, jangan Stop | Masalah bagus, hanya butuh akses |
| Bukti bertentangan (mis. Owner bilang bayar, staff bilang tidak) | **ITERATE** — follow-up observasi 1× dalam 1 minggu | Resolve contradiction sebelum keputusan |

**Penting:** Tabel di atas memakai WTP "Tingkat 4/5" sebagai satu kelompok, mengikuti Second Opinion §H.2. Karena **T4 dan T5 sama-sama masih konflik** (PRD/TASK vs Second Opinion §G.1), baris Proceed dan Iterate di atas **tidak dapat dioperasionalkan secara final** sampai §7.7 diputuskan.

**Perbedaan dengan TASK.md §10.2.4:**

- TASK.md §10.2.4.1 Proceed baseline B: semua 6 indikator minimal Sedang; ≥3 Tinggi termasuk RP & WTP; ≥1 Bukti Komersial; DF minimal Sedang; ACC minimal Sedang; tidak ada red flags.
- Second Opinion §H.2 Proceed: RP Tinggi + WTP ≥ Tingkat 4/5 + DF ≥7/10 — tidak mensyaratkan semua 6 minimal Sedang.
- TASK.md §10.2.4.1 Stop: ≥3 indikator Rendah termasuk RP atau WTP.
- Second Opinion §H.2 Stop: RP Sedang **ATAU** WTP ≤ Tingkat 2 **ATAU** DF <5/10.
- Ini adalah **dua set aturan dari sumber berbeda**. Laporan ini tidak menggabungkannya menjadi satu aturan final; Owner harus memilih aturan mana yang berlaku atau menulis aturan baru.

**E. Opsi interpretasi aturan adaptive (belum diputuskan)**

> **Penting:** Opsi I–IV di bawah adalah **interpretasi aturan adaptive**, bukan alternatif pengganti Lean/Balanced/Conservative/Custom. Tidak ada opsi yang dipilih oleh laporan ini.

| Opsi | Isi | Hubungan dengan sumber | Konsekuensi | Status |
|---|---|---|---|---|
| **I — Minimum 4 sebagai hard floor** | Tidak ada Proceed di bawah 4 bisnis; 3 bisnis hanya screening | Paling dekat dengan **rekomendasi minimum 4 bisnis Custom-1** (Second Opinion §K.1; OD-07-OWNER-REVIEW §D.4). Bukan Lean (3) dan bukan Conservative (8). Tidak otomatis mengambil seluruh paket bukti Custom-1. | Menghilangkan kontradiksi; memperlambat Proceed; 3 bisnis tidak dapat menghasilkan Proceed | **Belum diputuskan; bukan keputusan Owner** |
| **II — Pengecualian Proceed dini** | 3 bisnis boleh Proceed jika bukti komprehensif; target default tetap 4/5 | Mengacu **TASK.md §10.2.3.1 butir 5** ("Jika bukti kuat muncul cepat (mis. 3 bisnis sudah memenuhi), Owner bisa memutuskan Proceed lebih awal tanpa menunggu kuota 5 bisnis penuh") dan **Second Opinion §E.1 baris tabel D** (definisi "komprehensif" = 6 indikator ≥ Perilaku + ≥2 Komersial). Kualitas/evidence standard tetap terpisah dari jumlah bisnis. | Memungkinkan Proceed lebih awal; tidak menghapus kebutuhan bukti komprehensif; tidak menyelesaikan konflik minimum 4 | **Belum diputuskan; tidak mengklaim konflik minimum 4 selesai** |
| **III — Dua tahap** | 3 bisnis screening; jika ada "sinyal kuat" → lanjut ke 4/5, bukan Proceed; Proceed hanya setelah 4/5 | **BARU — tidak didukung sumber.** "Sinyal kuat" tidak didefinisikan oleh TASK.md, Second Opinion, atau OD-07-OWNER-REVIEW. Tidak dapat dioperasionalkan tanpa ambang yang ditetapkan Owner. | Tidak ada Proceed dini; adaptive hanya mempercepat Stop/Iterate; membutuhkan definisi "sinyal kuat" yang belum ada | **Belum diputuskan; proposal baru non-source-supported** |
| **IV — Minimum 3** | Minimum bisnis diturunkan ke 3 | **Kuantitas 3 = Lean** (TASK.md §10.2.3). Standar bukti Lean: minimal 2 dari 6 indikator Bukti Perilaku, sisanya minimal Pengalaman, tidak ada indikator hanya Opini, 3 kritis (RP/OI/WTP) terisi. Jika 3 bisnis digabung dengan standar bukti Custom-1 yang lebih ketat (RP Tinggi/Perilaku, WTP T4/T5, DF ≥7/10, ≥2 Komersial, ≥4 Perilaku), itu **kombinasi baru**, bukan Lean dan bukan Custom-1. | Proteksi lebih rendah jika hanya standar Lean; kombinasi 3 + standar Custom-1 adalah proposal hibrida yang belum diputuskan | **Belum diputuskan; kombinasi 3 + standar Custom-1 = unresolved Owner proposal** |

**Tabel pemetaan approx Opsi I–IV terhadap alternatif asli:**

| Opsi | Paling dekat dengan | Hubungan approx | Bukan |
|---|---|---|---|
| **I — Minimum 4 hard floor** | **Custom-1** (minimum 4) | Mengambil kuantitas minimum 4 dari Custom-1; tidak otomatis mengambil seluruh paket bukti Custom-1 | Bukan Lean (3), Balanced (5), atau Conservative (8) |
| **II — Early Proceed exception** | **Balanced + fleksibilitas** (Second Opinion §E.1 baris tabel D; TASK §10.2.3.1 butir 5) | Mengizinkan Proceed sebelum kuota 5 jika bukti komprehensif; target default 4/5 tetap ada | Bukan penghapusan minimum; bukan keputusan Owner |
| **III — Two-stage** | **Tidak ada padanan sumber** | Proposal baru; "sinyal kuat" belum didefinisikan | Bukan Lean, Balanced, Conservative, atau Custom |
| **IV — Minimum 3** | **Lean** (kuantitas) | Mengambil kuantitas 3 dari Lean; standar bukti hanya Lean jika standar Lean diterapkan | Bukan Custom-1; jika digabung dengan standar bukti Custom-1, itu hibrida baru yang belum diputuskan |

**Kesimpulan pemetaan:** Opsi I–IV tidak dapat disebut "Lean", "Balanced", "Conservative", atau "Custom" secara otomatis. Hubungannya **approx** dan bergantung pada paket bukti yang dipakai. Opsi III adalah satu-satunya opsi yang **tidak didukung sumber** dan tidak dapat dioperasionalkan tanpa definisi Owner.

**F. Aturan setelah 5 — opsi yang belum diputuskan**

- **Iterate:** 2 bisnis tambahan fokus WTP, maks 2 minggu (Second Opinion §H.2) — rekomendasi, belum diputuskan.
- **Stop/Pivot:** jika RP Sedang atau WTP ≤ Tingkat 2 atau DF <5/10 (Second Opinion §H.2) — rekomendasi, belum diputuskan.
- **Extension:** perpanjangan deadline 2 minggu (rekomendasi §7.1) — belum diputuskan.
- **Tidak ada aturan otomatis.** Owner harus memutuskan; laporan ini tidak mengisi kekosongan dengan asumsi.

**G. Status aturan adaptive**

**Aturan adaptive: TIDAK FINAL.** Baris 15 pada §7.1 dan pertanyaan 15 pada §8 adalah placeholder, bukan keputusan. Jangan gunakan aturan ini untuk P0-05 sampai Owner memilih interpretasi (Opsi I, II, atau IV; Opsi III hanya jika Owner mendefinisikan "sinyal kuat") dan menetapkan aturan setelah 5 bisnis. Opsi III tidak boleh diperlakukan sebagai bagian dari alternatif asli.

---

### 7.7 WTP Tingkat 4 dan 5 — Dua Konflik Definisi yang Belum Diselesaikan

**Sumber yang bertentangan:**

- **PRD.md §9.4 (PD-16, Approved):** "Bukti komersial: Sudah membayar solusi, **meminta proposal**, atau berkomitmen membeli secara relevan." TASK.md §10.2.2 memperjelas: "Transaksi/komitmen uang nyata: sudah bayar solusi, deposit, kontrak, PO, **minta proposal formal**, alokasi budget resmi."
- **Second Opinion §G.1:** *History Pembayaran Serupa* (T4) = **Bukti Perilaku**; *Minta Proposal / Bandingkan Penawaran* (T5) = **Bukti Perilaku tingkat atas**.

**Dua konflik yang harus dipisahkan:**

| WTP | PRD.md §9.4 / TASK.md §10.2.2 | Second Opinion §G.1 | Status |
|---|---|---|---|
| **T4 — History Pembayaran Serupa** | **Bukti Komersial (PD-16 Level 4)** — "sudah membayar solusi" | **Bukti Perilaku (PD-16 Level 3)** | **KONFLIK — belum diselesaikan** |
| **T5 — Minta Proposal / Bandingkan Penawaran** | **Bukti Komersial (PD-16 Level 4)** — "minta proposal formal" | **Bukti Perilaku tingkat atas (PD-16 Level 3)** | **KONFLIK — belum diselesaikan** |

Ini dua konflik langsung yang independen: perilaku yang sama ditempatkan pada dua level berbeda. Laporan ini **tidak menyelesaikan** keduanya dan **tidak memilih** PRD/TASK atau Second Opinion sebagai governing classification.

**Mengapa penting:**

| Sumber | Klasifikasi T4 | Klasifikasi T5 | Implikasi min total Bukti Komersial | Implikasi Custom-2 |
|---|---|---|---|---|
| **PRD.md §9.4 / TASK.md §10.2.2** | Bukti Komersial (Level 4) | Bukti Komersial (Level 4) | T4 dan T5 dapat dihitung Komersial; T6/7 juga Komersial; ES Komersial tetap berlaku | "WTP wajib Bukti Komersial" dapat dipenuhi oleh T4/T5; "WTP Tingkat 4/5" menjadi Komersial |
| **Second Opinion §G.1** | Bukti Perilaku (Level 3) | Bukti Perilaku tingkat atas (Level 3) | T4/T5 tidak dihitung Komersial; butuh T6/7 atau ES Komersial | "WTP Tingkat 4/5" = Perilaku; bertentangan dengan "WTP wajib Bukti Komersial" di §D.4 |
| **Definisi kontekstual (belum ada)** | Komersial hanya jika ada bukti pembayaran yang dapat dilihat; jika tidak, Perilaku | Komersial hanya jika ada proposal/budget/decision-maker; jika tidak, Perilaku | Tergantung kriteria | Perlu definisi baru dan keputusan Owner |

**Dampak ke rekomendasi:**

- Rekomendasi "WTP minimal T4/5" **tidak final untuk T4 maupun T5**. V3 menyebut T4 sebagai Perilaku dan menganggapnya selaras dengan kedua sumber; itu **tidak benar**: T4 juga konflik.
- Rekomendasi "min total Komersial ≥2 (ES Komersial atau WTP T6/7)" hanya konsisten dengan Second Opinion §G.1. Jika PRD/TASK dipakai, T4 dan T5 juga dapat dihitung Komersial.
- **Custom-2 tetap UNRESOLVED / UNVERIFIED** karena definisinya bergantung pada keputusan **T4 dan T5**, bukan hanya T5.

**Opsi Owner (tidak dipilih oleh laporan ini):**

1. **Ikuti PRD.md §9.4/TASK.md §10.2.2:** T4 dan T5 = Bukti Komersial; sesuaikan min total Komersial, kombinasi wajib, dan Custom-2.
2. **Ikuti Second Opinion §G.1:** T4 dan T5 = Bukti Perilaku (T5 tingkat atas); ini memerlukan keputusan eksplisit karena berbeda dari teks PD-16 yang sudah Approved.
3. **Definisi kontekstual:** T4/T5 = Komersial hanya jika disertai bukti pembayaran/proposal/budget yang dapat dilihat; jika tidak, Perilaku. Perlu kriteria operasional baru.
4. **Putuskan T4 dan T5 secara terpisah:** Owner dapat memilih klasifikasi berbeda untuk T4 dan T5; ini juga keputusan eksplisit dan tidak diisi oleh laporan ini.

**Status:** **UNRESOLVED untuk T4 dan T5** — tidak ada keputusan Owner; jangan menganggap salah satu tingkat sebagai Perilaku atau Komersial secara final.

---

## 8. Pertanyaan yang Harus Diputuskan Owner

> **15 komponen = 13 mandatory + 2 conditional.**
> **9 keputusan mikro = komponen 1, 2, 9, 10, 11, 12, 13, 14, 15.**
> **16 baris worksheet = 9 kelompok + 5 baris ekspansi komponen 2 + 1 baris pemisahan komponen 12 + 1 baris tambahan (minimum responden per bisnis).**
> **Baris 2 bukan komponen 2 dan bukan salah satu dari 15 komponen.**

| No. | Pertanyaan / Keputusan | Opsi / Rentang | Rekomendasi Default | Pemetaan Komponen |
|---|---|---|---|---|
| **1** | **Minimum bisnis independen** untuk validasi satu segmen? | 3–8 (integer) | **4** | Komponen 1 |
| **2** | **Minimum responden per bisnis** (triangulasi internal)? | 1–3 | **2 (owner + staff/operasional)** | **Item tambahan — bukan komponen 1–15** |
| **3** | **Recurring Problem:** ambang minimum + tingkat bukti minimum? | Tinggi/Sedang/Rendah + Level 1–4 | **Tinggi + Bukti Perilaku (level 3)** | Komponen 2 / indikator RP |
| **4** | **Operational Impact:** ambang minimum + tingkat bukti minimum? | Tinggi/Sedang/Rendah + Level 1–4 | **Sedang + Bukti Perilaku (level 3)** | Komponen 2 / indikator OI |
| **5** | **Existing Solution:** ambang minimum + tingkat bukti minimum? | Tinggi/Sedang/Rendah + Level 1–4 | **Sedang + Bukti Perilaku (observasi workflow)** | Komponen 2 / indikator ES |
| **6** | **Willingness to Pay:** ambang minimum + tingkat bukti minimum? **KRITIS** | Tinggi/Sedang/Rendah + WTP Tingkat 1–7 (lihat §G.1 Second Opinion) | **Tinggi + minimal WTP T4/T5; klasifikasi T4 dan T5 unresolved (§7.7)** | Komponen 2 / indikator WTP |
| **7** | **Accessibility:** ambang minimum + tingkat bukti minimum (per segmen)? | Tinggi/Sedang/Rendah + Level 1–4 | **Sedang + Bukti Perilaku; Rendah = Iterate 2 mgg cari channel** | Komponen 2 / indikator ACC |
| **8** | **Development Feasibility:** ambang minimum + bukti minimum? **HARUS Owner Confidence** | Skala 1–10 + pattern count | **Owner Confidence ≥ 7/10 + ≥1 reusable pattern (NOT RUN / NOT VERIFIED)** | Komponen 2 / indikator DF |
| **9** | **Kombinasi indikator wajib** (hard gate: keduanya harus kuat)? | Contoh: RP ∧ WTP ∧ DF | **RP Tinggi ∧ WTP ≥ T4/T5 ∧ DF ≥ 7/10; T4/T5 unresolved** | Komponen 9 |
| **10** | **Minimum total Bukti Komersial** lintas 6 indikator? | 0–6 | **≥2; komposisi bergantung klasifikasi T4 dan T5 (§7.7)** | Komponen 10 |
| **11** | **Minimum total Bukti Perilaku** lintas 6 indikator? | 0–6 | **≥4 (max 2 indikator level 2/Pengalaman)** | Komponen 11 |
| **12** | **Blocker Stop conditions** (otomatis Stop tanpa diskusi)? | Daftar kondisi | **RP Opini; WTP ≤T2 + ES Rendah; DF < 5/10** | Komponen 12 (bagian Stop) |
| **13** | **Blocker Iterate conditions** (otomatis Iterate, bukan Stop)? | Daftar kondisi | **ACC Rendah (cari channel 2 mgg); bukti parsial tapi RP/WTP Tinggi** | Komponen 12 (bagian Iterate) |
| **14** | **Prosedur bukti bertentangan** (mis. owner bilang bayar, staff bilang tidak)? | Prosedur | **Catat keduanya, rating Sedang, follow-up obs 1× 1 mgg** | Komponen 13 |
| **15** | **Adaptive/sequential rule** (opsional tapi direkomendasikan)? | Ya/Tidak + parameter | **BELUM FINAL — lihat §7.6; placeholder, jangan dipakai** | Komponen 14 |
| **16** | **Hard deadline validasi** (opsional tapi direkomendasikan)? | Ya/Tidak + minggu | **Ya: Maks 6 mgg kalender dari P0-05 start (ext 2 mgg Owner approval)** | Komponen 15 |

**Catatan pemetaan (koreksi v2):**

- Pertanyaan 3–8 adalah **rincian tabel 6×4 (komponen 2)**, bukan keputusan mikro tambahan. Jika Owner mengisi keenam baris, komponen 2 terisi. V2 menyebut pertanyaan 3–8 tercakup oleh pertanyaan tentang tabel 6×4, padahal nomor 2 adalah minimum responden — itu salah dan telah dikoreksi.
- **9 keputusan mikro** adalah komponen 1 (baris 1), 2 (baris 3–8), 9 (baris 9), 10 (baris 10), 11 (baris 11), 12 (baris 12–13), 13 (baris 14), 14 (baris 15), 15 (baris 16).
- **Baris 2** adalah item tambahan minimum responden dari Second Opinion §C.1 dan §L; ia **bukan** komponen 2 dan **bukan** salah satu dari 15 komponen.
- **Baris 16** adalah komponen 15 (hard deadline), **bukan** komponen ke-16. Tidak ada komponen ke-16.
- **16 baris worksheet** = 9 kelompok + 5 baris ekspansi komponen 2 + 1 baris pemisahan komponen 12 + 1 baris tambahan. Aritmetika: 9 + 5 + 1 + 1 = 16.

### 8.1 Keputusan Tambahan yang Belum Tercakup Worksheet

| # | Keputusan Tambahan | Opsi | Status |
|---|---|---|---|
| **T-1** | **Adaptive rule** — pilih interpretasi dan aturan setelah 5 bisnis | Opsi I–IV pada §7.6; aturan Iterate/Stop/Pivot setelah 5 | **UNRESOLVED** |
| **T-2** | **Klasifikasi WTP Tingkat 4 dan 5** | PRD/TASK (keduanya Komersial) / Second Opinion §G.1 (keduanya Perilaku) / definisi kontekstual / keputusan terpisah T4 dan T5 | **UNRESOLVED (dua konflik)** |
| **T-3** | **Definisi Custom-2** | WTP Bukti Komersial (PD-16 Level 4) / WTP Tingkat 4/5 / definisi lain; bergantung pada T-2 | **UNRESOLVED / UNVERIFIED** |
| **T-4** | **Owner Confidence dan reusable pattern** | Isi skor 1–10 dan daftar pattern | **NOT RUN / NOT VERIFIED** |
| **T-5** | **BD-01 P0-01 acceptance** | Approve / perlu revisi / tunda | **OPEN** |

---

## 9. Status Keputusan

| Decision ID | Status | Catatan |
|---|---|---|
| **OD-07** | **OPEN — Pending Owner Decision** | Hard blocker BD-02 untuk P0-05. Owner harus memilih A/B/C/Custom + mengisi parameter (jika Custom). |
| **BD-01 (P0-01 Acceptance)** | **OPEN — Pending Owner Acceptance** | Hard blocker terpisah. Owner harus menyetujui protokol bukti §10.1 sebelum P0-05. Laporan ini tidak memverifikasi acceptance. |
| **BD-02 (OD-07 Decision)** | **OPEN — Pending Owner Decision** | BD-02 adalah OD-07; keputusan Owner diperlukan sebelum P0-05. |
| **P0-05** | **NOT STARTED — Blocked by BD-01 & BD-02** | Tidak boleh dimulai sampai BD-01 dan BD-02 diselesaikan. |
| **Custom-2** | **UNRESOLVED / UNVERIFIED** | Konflik definisi WTP: "Bukti Komersial" (OD-07-OWNER-REVIEW §D.4) vs "WTP Tingkat 4/5" (Second Opinion §K.2); bergantung pada klasifikasi T4 dan T5; lihat §7.7. Jangan gunakan sampai Owner memutuskan. |
| **G0 (Phase 0 Gate)** | **NOT SUBMITTED** | Phase 0 belum boleh dianggap selesai. G0 belum diajukan dan belum `Lolos`. |

**Catatan status:**

- Status di atas **tidak diubah oleh laporan ini**. Laporan ini tidak menyetujui P0-01, tidak memilih alternatif OD-07, dan tidak menutup BD-01/BD-02.
- **Adaptive rule** dan **klasifikasi WTP T4/T5** bukan decision ID; keduanya adalah isu terbuka yang harus diselesaikan sebelum OD-07 dapat ditutup.
- **P0-05 tetap NOT STARTED**; tidak ada implementasi atau wawancara yang dimulai.

---

## 10. Mapping Skala Bukti: PD-16 (4 Level) vs WTP (7 Tingkat)

**Sumber:** PRD.md §9.4 (PD-16), TASK.md §10.2.2 (definisi operasional), dan OD-07-INDEPENDENT-SECOND-OPINION.md §G.1.

**Peringatan skala:** PD-16 memiliki **4 level** (Opini, Pengalaman, Bukti Perilaku, Bukti Komersial). WTP memiliki **7 tingkat** (Opini sampai Pembayaran Aktual). Angka "Level 4/5" pada WTP **bukan** level PD-16; PD-16 tidak memiliki Level 5. Pemetaan di bawah adalah pemetaan analitis, bukan kesamaan skala. **T4 = WTP Tingkat 4; T5 = WTP Tingkat 5.**

| WTP Tingkat | Label WTP | Pemetaan ke PD-16 | Kategori Second Opinion §G.1 | Status |
|---|---|---|---|---|
| **1** | **Opini** | PD-16 Level 1 — Opini | Opini | **Selaras** |
| **2** | **Verbal Budget Tanpa Konteks** | PD-16 Level 2 — Pengalaman | Pengalaman | **Selaras** |
| **3** | **Verbal Budget Resmi** | PD-16 Level 3 — Bukti Perilaku (label Second Opinion); PD-16 tidak memiliki label "Verbal Budget Resmi" yang identik | Bukti Perilaku | **Selaras dengan catatan operasional:** jika hanya narasi tanpa bukti komunikasi yang dapat dilihat, klasifikasikan sebagai Pengalaman |
| **4** | **History Pembayaran Serupa** | **Tidak final:** PRD §9.4/TASK §10.2.2 menempatkan "sudah membayar solusi" di **PD-16 Level 4 — Bukti Komersial**; Second Opinion §G.1 menempatkannya di **PD-16 Level 3 — Bukti Perilaku** | Bukti Perilaku | **KONFLIK — belum diselesaikan (§7.7)** |
| **5** | **Minta Proposal / Bandingkan Penawaran** | **Tidak final:** PRD §9.4/TASK §10.2.2 menempatkan "minta proposal formal" di **PD-16 Level 4 — Bukti Komersial**; Second Opinion §G.1 menempatkannya di **PD-16 Level 3 — Bukti Perilaku tingkat atas** | Bukti Perilaku tingkat atas | **KONFLIK — belum diselesaikan (§7.7)** |
| **6** | **Komitmen Komersial (Non-Bayar)** | PD-16 Level 4 — Bukti Komersial | Bukti Komersial (pre-bayar) | **Selaras** |
| **7** | **Pembayaran Aktual** | PD-16 Level 4 — Bukti Komersial | Bukti Komersial | **Selaras** |

**Kesimpulan pemetaan:**

- WTP Tingkat 1–2 = **Opini / Pengalaman** (PD-16 Level 1–2) — selaras.
- WTP Tingkat 3 = **Bukti Perilaku** menurut Second Opinion §G.1, dengan catatan operasional: PD-16 tidak memiliki label "Verbal Budget Resmi"; jika hanya narasi, turun ke Pengalaman.
- **WTP Tingkat 4 = KONFLIK:** PRD/TASK (Approved PD-16) menyebut "sudah membayar solusi" sebagai **Bukti Komersial**; Second Opinion §G.1 menyebut *History Pembayaran Serupa* sebagai **Bukti Perilaku**. Tidak ada keputusan Owner yang menyelesaikan konflik ini.
- **WTP Tingkat 5 = KONFLIK:** PRD/TASK menyebut "minta proposal formal" sebagai **Bukti Komersial**; Second Opinion §G.1 menyebut *Minta Proposal* sebagai **Bukti Perilaku tingkat atas**. Tidak ada keputusan Owner yang menyelesaikan konflik ini.
- WTP Tingkat 6–7 = **Bukti Komersial** (PD-16 Level 4) — selaras.

**Koreksi terhadap laporan sebelumnya:**

- V1 menghitung WTP Tingkat 4/5 sebagai **Bukti Komersial**. Itu tidak tepat untuk T4 dan tidak final untuk T5.
- V2 menghitung WTP Tingkat 4/5 sebagai **Bukti Perilaku**. Itu tidak final untuk T4 dan mengabaikan konflik pada T5 dengan PRD §9.4.
- V3 memisahkan T4 sebagai Perilaku dan T5 sebagai konflik. Itu masih salah untuk T4: T4 juga merupakan konflik sumber.
- **V4 menetapkan T4 dan T5 sebagai dua konflik yang belum diselesaikan.** Laporan ini tidak memilih klasifikasi untuk keduanya.

**Implikasi operasional:**

1. Jika Owner mengikuti **PRD §9.4/TASK §10.2.2**, T4 dan T5 dapat dihitung sebagai Bukti Komersial; min total Komersial dapat mencakup T4/T5/T6/T7 atau ES Komersial.
2. Jika Owner mengikuti **Second Opinion §G.1**, T4 dan T5 tetap Bukti Perilaku; min total Komersial membutuhkan T6/T7 atau ES Komersial.
3. Jika Owner memilih **definisi kontekstual atau keputusan terpisah**, T4 dan T5 dapat memiliki klasifikasi berbeda; ini memerlukan kriteria operasional baru.
4. **Custom-2 tidak dapat dipakai** sampai Owner memutuskan T4 dan T5.

---

## 11. Validasi Laporan (AGENTS.md §9 Audit Konsistensi)

| Objek Pemeriksaan | Hasil | Bukti |
|---|---|---|
| **Internal links** | ✅ PASS | Semua file yang dirujuk ada di `/tis` atau `/tis/docs/`: PRD.md, TASK.md, AGENTS.md, OD-07-OWNER-REVIEW.md, OD-07-INDEPENDENT-SECOND-OPINION.md, P0-02-OWNER-REVIEW.md, P0-03-CANDIDATE-SEGMENTS.md, P0-04-INTERVIEW-GUIDE.md. `P0-01-VERIFICATION-REPORT.md` secara eksplisit dicatat **tidak ditemukan** (BD-01), bukan diklaim ada |
| **Section references** | ✅ PASS | Semua rujukan `§` diperiksa terhadap heading aktual. Rujukan lama ke subsection A.3 (yang tidak ada) tidak lagi digunakan; koreksi Balanced memakai `§A, Executive Summary, butir 3` dan `§E.3`. `§E.1 baris tabel C/D` dan `§L baris worksheet 15` dinyatakan sebagai baris tabel/worksheet, bukan heading. `F-02` dinyatakan sebagai finding §J, bukan section |
| **Decision ID** | ✅ PASS | OD-07, PD-15, PD-16, OD-01, OD-02 terdefinisi di PRD §14; BD-01/BD-02 terdefinisi sebagai blocker dependency di TASK §5 dan OD-07-OWNER-REVIEW; tidak ada Decision ID baru. T-1..T-5 adalah label keputusan tambahan, bukan Decision ID |
| **Task ID dan gate** | ✅ PASS | P0-01, P0-02, P0-03, P0-04, P0-04-REVIEW, OD-07-REVIEW, P0-05, P0-06, P0-07, dan G0 terdefinisi di TASK.md §3/§5; tidak ada task ID yang tidak terdefinisi |
| **Status** | ✅ PASS | OD-07 **OPEN**, BD-01 **OPEN**, BD-02 **OPEN**, P0-05 **NOT STARTED**, Custom-2 **UNRESOLVED / UNVERIFIED**, G0 **NOT SUBMITTED** — konsisten di §1, §9, §12, dan §13 |
| **Jumlah** | ✅ PASS | 4 alternatif; 6 indikator; 4 level PD-16; 7 tingkat WTP; **15 komponen (13+2)**; **9 keputusan mikro (komponen 1,2,9,10,11,12,13,14,15)**; **16 baris worksheet (9+5+1+1)**; 13 baris §11. Tidak ada baris 16 yang diperlakukan sebagai komponen |
| **Dependency** | ✅ PASS | Graf aktual: DOC-01 → P0-01/P0-02/P0-03 (paralel); P0-02 → P0-04; P0-04 → P0-04-REVIEW; P0-02 + P0-04-REVIEW → OD-07-REVIEW; P0-01 + P0-03 + P0-04 + OD-07 → P0-05; P0-05 → P0-06 → P0-07; P0-02 → P0-07. Tidak ada rantai linear `P0-01 → P0-02 → P0-03 → P0-04 → P0-05` |
| **Terminologi** | ✅ PASS | "Level" hanya untuk PD-16; "Tingkat" untuk WTP; T4/T5 didefinisikan; "Bukti Perilaku", "Bukti Komersial", "Owner Confidence", "Validation Threshold" konsisten; label "Non-Bayar" benar; T4 dan T5 dicatat sebagai dua konflik unresolved, bukan "selaras" |
| **Markdown** | ✅ PASS | 36 blok tabel; 0 blok dengan jumlah pipe tidak konsisten; heading dan blok kode valid |
| **Klaim tanpa bukti** | ⚠️ PARTIAL | Klaim dokumen dirujuk ke section/file; estimasi diberi label dan diinventarisasi di §6.5; klaim empiris, Owner Confidence, dan reusable pattern tetap **NOT VERIFIED / NOT RUN**; laporan tidak mengklaim adaptive rule final atau T4/T5 selesai |
| **Ketergantungan eksternal** | ✅ PASS | Tidak ada path/file di luar `/tis` yang wajib; backup `/tmp/opencode/` hanya bukti proses, bukan dependency |
| **Frontend baseline** | ✅ PASS | Tidak ada instruksi Vite; Next.js App Router, React, TypeScript, Tailwind CSS v4 tetap PD-24 (tidak relevan task ini) |
| **Reusable boundary** | ✅ PASS | Core/Module/Client Config tidak dicampur; tidak ada abstraksi baru |

**Hasil:** Tabel ini memiliki **13 baris**. Setelah penilaian ulang v4: **12 PASS, 1 PARTIAL**. Baris "Klaim tanpa bukti" tetap PARTIAL karena klaim empiris dan penilaian Owner belum diverifikasi. Dua PASS yang sebelumnya tidak sah — **Section references** dan **Dependency** — baru diberikan setelah koreksi v4; tidak ada PASS yang dipertahankan tanpa bukti. Jumlah ini adalah hasil penilaian ulang, bukan target.

---

## 12. Change Log

### 12.1 Change Log v3 (status dikoreksi pada v4)

| # | Koreksi | Sebelum (v2) | Sesudah (v3) | Sumber | Status |
|---|---|---|---|---|---|
| **1** | **Rekonsiliasi jumlah** | 15 komponen, 9 keputusan mikro, dan 16 baris worksheet disebut tanpa aritmetika yang jelas | Ditambahkan §3.4.1: 15 = 13+2; 9 = komponen 1,2,9,10,11,12,13,14,15; 16 = 9+5+1+1 | OD-07-OWNER-REVIEW §F.2; Second Opinion §F Catatan Penyederhanaan dan §L | Selesai |
| **2** | **Baris 2 worksheet** | Baris 2 disamakan dengan komponen 2 | Baris 2 adalah **item tambahan minimum responden per bisnis** dari Second Opinion §C.1/§L; bukan komponen 2 dan bukan salah satu dari 15 komponen | Second Opinion §C.1, §L | Selesai |
| **3** | **Rujukan subsection Second Opinion yang tidak ada** | V2 merujuk subsection §F yang tidak memiliki nomor tersebut | Diganti menjadi **§F, Catatan Penyederhanaan** | Second Opinion §F | Selesai |
| **4** | **Pertanyaan 3–8 dan "Pertanyaan 2"** | V2 menyebut pertanyaan 3–8 sudah tercakup oleh pertanyaan nomor 2, padahal pertanyaan nomor 2 adalah minimum responden | Dinyatakan bahwa pertanyaan 3–8 adalah rincian tabel 6×4 (komponen 2); Pertanyaan 2 adalah item tambahan | Second Opinion §F, §L; TASK §10.2.3 | Selesai |
| **5** | **Daftar 9 keputusan mikro** | V2 menulis 9 keputusan mikro tetapi mencantumkan 10 angka, termasuk baris 16 | Daftar dikoreksi menjadi komponen **1, 2, 9, 10, 11, 12, 13, 14, 15**; baris 16 adalah komponen 15, bukan komponen ke-16 | Second Opinion §F Catatan Penyederhanaan | Selesai |
| **6** | **Frasa yang menyamakan WTP Tingkat 4/5 dengan level PD-16** | V2 memakai frasa yang tidak valid karena PD-16 hanya memiliki 4 level | Skala WTP 1–7 dan PD-16 1–4 dipisahkan, tetapi **T4 masih diperlakukan sebagai Perilaku** dan T5 sebagai satu-satunya konflik | PRD §9.4; TASK §10.2.2; Second Opinion §G.1 | **Selesai sebagian** — pemisahan skala benar, tetapi klasifikasi T4 belum; lihat V4-2 |
| **7** | **WTP Tingkat 5 "Sama"** | V2 menandai WTP Tingkat 5 sebagai sama dengan Bukti Perilaku | Ditandai **KONFLIK**: PRD §9.4 = Bukti Komersial; Second Opinion §G.1 = Bukti Perilaku tingkat atas; tidak diselesaikan | PRD §9.4; TASK §10.2.2; Second Opinion §G.1 | **Menunggu keputusan Owner** |
| **8** | **Adaptive rule minimum 4 vs mulai 3/≥2 Proceed** | V2 menyebut aturan selesai tanpa menjelaskan kontradiksi | §7.6 menjelaskan kontradiksi, tiga pembacaan ambang per bisnis vs agregat, dan empat opsi interpretasi; aturan dinyatakan **belum final** | Second Opinion §K.1, §L baris worksheet 15; TASK §10.2.3 catatan | **Menunggu keputusan Owner** |
| **9** | **Aturan setelah 5 bisnis dan cabang Iterate/Stop** | V2 tidak memiliki aturan setelah 5 dan tidak memuat cabang §H.2 | §7.6 menambahkan tabel cabang Second Opinion §H.2 dan opsi setelah 5; tetap berlabel rekomendasi, bukan keputusan | Second Opinion §H.2 | **Menunggu keputusan Owner** |
| **10** | **Ambiguitas ambang per bisnis vs agregat** | Tidak dijelaskan | §7.6.C menjelaskan tiga pembacaan: per bisnis, agregat, campuran; tidak memilih | Analisis laporan; Second Opinion §H.2 | **Menunggu keputusan Owner** |
| **11** | **Owner Confidence dan pattern** | V2 menyebutnya sebagai kriteria, tetapi statusnya tidak konsisten | Ditambahkan §6.4 dan penandaan berulang: **NOT RUN / NOT VERIFIED**; DF = Owner self-assessment, bukan bukti responden | TASK §10.2.1.6; P0-02 finding F-02 | Selesai (status tidak berubah) |
| **12** | **Label heuristik dan cold outreach** | Angka 5–10% dan 80–160 kontak tidak diberi label yang memadai | §6.5 ditambahkan, tetapi inventaris v3 belum lengkap (3–4 bulan, 9/15/24 bisnis, 16–24 kunjungan, 2–3 bulan, dan parameter operasional belum masuk) | Second Opinion §C.12, §D.2 | **Selesai sebagian** — dilengkapi di V4-9 |
| **13** | **Klaim kepastian** | V2 menyatakan validasi tidak akan selesai sebagai kepastian | Diganti dengan bahasa risiko: "berisiko validation paralysis", "berisiko tidak menyelesaikan validasi", "berisiko tidak pernah launch" | Second Opinion §D.3 | Selesai |
| **14** | **Rujukan koreksi Balanced** | V2 merujuk section Second Opinion yang membahas total evidence count | Temuan dipertahankan, tetapi rujukan yang dipakai adalah subsection A.3, yang **tidak ada** | Second Opinion §A, Executive Summary, butir 3; §E.3; TASK Rev 12 | **Belum selesai (v3)** — rujukan salah; diperbaiki di V4-1 |
| **15** | **Self-audit 13 baris** | V2 memiliki 13 baris tetapi menyatakan 12 pemeriksaan lulus | §11 menyatakan **13 baris** dan **12 PASS, 1 PARTIAL**, tetapi dua PASS (Section references dan Dependency) tidak didukung | AGENTS §9; tabel §11 | **Selesai sebagian** — struktur 13 baris benar, status PASS salah; dinilai ulang di V4-7 |
| **16** | **BD-02 standalone** | BD-02 hanya disebut di dalam baris OD-07 | Ditambahkan baris **BD-02 (OD-07 Decision)** tersendiri di §9 dengan status **OPEN** | TASK §5; OD-07-OWNER-REVIEW §B, §I | Selesai |
| **17** | **Rujukan PRD evidence level** | V2 mencampur §14 (Decision Register) dengan level bukti PD-16 | Rujukan level bukti diarahkan ke **PRD.md §9.4**; §14 tetap untuk status OD-07 | PRD §9.4, §14 | Selesai |
| **18** | **Label komitmen komersial** | V2 memiliki typo pada label komitmen komersial | Diperbaiki menjadi **"Komitmen Komersial (Non-Bayar)"** | PRD §9.4; Second Opinion §G.1 | Selesai |
| **19** | **Rujukan P0-02** | V2 merujuk §F untuk 4 penyesuaian Balanced | Diarahkan ke **P0-02 §E.3** (4 perbaikan) dan **finding F-02 §J** (DF = Owner Confidence) | P0-02 §E.3, §J | Selesai |
| **20** | **Status Custom-2** | V2 memakai label status yang tidak sesuai (belum memakai UNVERIFIED) | Diganti menjadi **UNRESOLVED / UNVERIFIED** sesuai status yang dilindungi | Instruksi task; §9 laporan ini | Selesai |
| **21** | **Minimum WTP Lean** | V2 menyebut Lean boleh WTP Opini/Pengalaman | Dikoreksi: TASK §10.2.3 melarang indikator hanya Opini; WTP Lean minimal **Pengalaman (Level 2)**, tidak wajib Perilaku | TASK §10.2.3 | Selesai |

### 12.2 Change Log v4 (Repair terhadap v3)

| # | Koreksi | Sebelum (v3) | Sesudah (v4) | Sumber | Status |
|---|---|---|---|---|---|
| **V4-1** | **Rujukan koreksi Balanced** | `Second Opinion` subsection A.3 (section tidak ada) di 8 tempat | `Second Opinion §A, Executive Summary, butir 3` dan/atau `§E.3`; temuan "Balanced prohibited bukan keputusan Owner" dipertahankan | Second Opinion §A butir 3, §E.3; TASK.md Revisi 12; OD-07-OWNER-REVIEW §A | Selesai |
| **V4-2** | **Klasifikasi WTP T4** | T4 disebut Perilaku dan "selaras" dengan kedua sumber | T4 = **konflik belum diselesaikan**: PRD/TASK = Bukti Komersial; Second Opinion §G.1 = Bukti Perilaku | PRD §9.4; TASK §10.2.2; Second Opinion §G.1 | **Selesai sebagian** — konflik tetap menunggu keputusan Owner |
| **V4-3** | **Klasifikasi WTP T5** | T5 = konflik, tetapi dipisahkan dari T4 | T5 tetap konflik; sekarang dipasangkan dengan T4 sebagai dua konflik independen | PRD §9.4; TASK §10.2.2; Second Opinion §G.1 | **Selesai sebagian** — konflik tetap menunggu keputusan Owner |
| **V4-4** | **Custom-2** | Dinyatakan bergantung pada T5 saja | Dinyatakan bergantung pada **T4 dan T5**; status tetap **UNRESOLVED / UNVERIFIED** | OD-07-OWNER-REVIEW §D.4; Second Opinion §K.2; PRD §9.4; TASK §10.2.2 | **Selesai sebagian** — status tetap, menunggu keputusan Owner |
| **V4-5** | **Opsi I–IV adaptive** | Opsi II tanpa TASK §10.2.3.1 butir 5; Opsi III tanpa label; Opsi IV mencampur kuantitas Lean dengan standar Custom-1 | Opsi II ditambah rujukan butir 5; Opsi III dilabeli **BARU/non-source-supported**; Opsi IV memisahkan kuantitas Lean dari standar bukti; ditambah tabel pemetaan approx | Second Opinion §E.1 baris tabel C/D, §F, §H.2, §K.1, §L baris worksheet 15; TASK §10.2.3, §10.2.3.1 butir 5, §10.2.4.1 | **Selesai sebagian** — usulan tersusun; keputusan Owner belum ada |
| **V4-6** | **Dependency** | Rantai linear `P0-01 → P0-02 → P0-03 → P0-04 → P0-05` | Graf aktual: DOC-01 → P0-01/P0-02/P0-03 paralel; P0-02 → P0-04; P0-01/P0-03/P0-04/OD-07 → P0-05; P0-05 → P0-06 → P0-07; P0-02 → P0-07 | TASK.md §5 tabel dan §5 urutan butir 1–4 | Selesai |
| **V4-7** | **Self-audit §11** | 12 PASS / 1 PARTIAL, dengan PASS palsu pada Section references dan Dependency | Dinilai ulang: **12 PASS, 1 PARTIAL**; dua PASS baru sah setelah koreksi; tidak ada PASS tanpa bukti | AGENTS §9; verifikasi v4 | Selesai |
| **V4-8** | **Status Change Log lama** | Baris 6, 12, 14, 15 berstatus "Selesai" | Baris 6, 12, 15 = **Selesai sebagian**; baris 14 = **Belum selesai (v3)**; alasan dan sumber dicantumkan | Dokumen ini; sumber terkait | Selesai |
| **V4-9** | **Inventaris estimasi** | Tidak lengkap; beberapa angka (3–4 bulan, 9/15/24 bisnis, 16–24 kunjungan, 2–3 bulan, parameter operasional) tidak masuk | §6.5 diperluas menjadi 24 baris; angka dokumenter dan ambang keputusan dipisahkan dari estimasi empiris | Second Opinion §C.11–C.13, §D.2; OD-07-OWNER-REVIEW §D.3; TASK §10.2.3 | Selesai |
| **V4-10** | **Struktur dan rujukan baris** | v3 melaporkan 799 baris, 12 H2, 23 H3; `§E.1.C/D` dan `§L baris 15` bisa disalahartikan sebagai heading/line file | Struktur dihitung ulang pada v4; `§E.1 baris tabel C/D` dan `§L baris worksheet 15` dinyatakan eksplisit | `wc`, `grep`, dan pemeriksaan heading | Selesai |
| **V4-11** | **P0-01/BD-01** | Tidak ada klaim acceptance, tetapi perlu penegasan | Dinyatakan eksplisit: protokol §10.1 tidak dibaca penuh; acceptance **NOT VERIFIED**; BD-01 tetap **OPEN** | TASK §5; P0-02 §G | Selesai (status dipertahankan) |
| **V4-12** | **Konflik deadline** | Tidak dicatat | Dicatat: OD-07-OWNER-REVIEW §D.4 menyebut 5 minggu, §F.2 menyebut maks 6 minggu; Second Opinion §K.1/§F menyebut 6+2 minggu; tidak dipilih | OD-07-OWNER-REVIEW §D.4, §F.2; Second Opinion §K.1, §F komponen 15 | **Menunggu keputusan Owner** — rekomendasi belum dipilih |

**Catatan v4:** v4 **tidak** menyelesaikan konflik T4/T5, adaptive rule, Custom-2, atau deadline 5 vs 6 minggu. v4 hanya membuat konflik tersebut eksplisit, memperbaiki rujukan, dan menilai ulang struktur. Status yang dilindungi tidak berubah: OD-07 **OPEN**; BD-01 **OPEN**; BD-02 **OPEN**; P0-05 **NOT STARTED**; Custom-2 **UNRESOLVED / UNVERIFIED**; G0 **NOT SUBMITTED**.

### 12.3 Isu yang Sengaja Dibiarkan Terbuka

| Isu | Mengapa Belum Diselesaikan | Keputusan / Verifikasi yang Diperlukan |
|---|---|---|
| **Pemilihan alternatif OD-07** | Hanya Owner yang dapat memutuskan | **BD-02** — pilih A/B/C/Custom dan isi parameter |
| **BD-01 P0-01 acceptance** | Hanya Owner yang dapat menyetujui protokol | **BD-01** — approve/revisi/tunda |
| **Adaptive rule** | Bertentangan secara internal dan belum ada aturan setelah 5 | Owner memilih interpretasi (§7.6) dan aturan setelah 5 |
| **Klasifikasi WTP T4** | PRD/TASK dan Second Opinion §G.1 bertentangan | Owner memilih klasifikasi atau definisi kontekstual (§7.7) |
| **Klasifikasi WTP T5** | PRD/TASK dan Second Opinion §G.1 bertentangan | Owner memilih klasifikasi atau definisi kontekstual (§7.7) |
| **Definisi Custom-2** | Bergantung pada klasifikasi T4 dan T5 | Owner memutuskan definisi; status tetap **UNRESOLVED / UNVERIFIED** |
| **Deadline 5 vs 6 minggu** | Dua sumber merekomendasikan angka berbeda | Owner memutuskan deadline final |
| **Owner Confidence dan reusable pattern** | Belum dijalankan | Owner mengisi skor 1–10 dan daftar pattern; status **NOT RUN / NOT VERIFIED** |
| **Validasi empiris heuristik** | Tidak ada data empiris | Tidak dapat diselesaikan oleh laporan dokumentasi; perlu outreach/validasi nyata |
| **P0-05** | Diblokir BD-01 dan BD-02 | Tidak dimulai sampai kedua blocker selesai |

### 12.4 Temuan yang Tidak Dapat Diverifikasi

| Temuan | Alasan Tidak Dapat Diverifikasi |
|---|---|
| **Laporan Verifikasi Independen sebagai file** | Tidak ada file terpisah di repository; temuan diverifikasi langsung terhadap PRD/TASK/OD-07 docs, bukan terhadap file laporan itu |
| **Isi lengkap protokol P0-01** | Laporan hanya memeriksa status acceptance; protokol §10.1 tidak dibaca penuh dalam task ini — **NOT VERIFIED** |
| **Akses bisnis aktual** | Belum ada cold/warm outreach — **NOT RUN** |
| **Owner Confidence** | Belum diminta — **NOT RUN / NOT VERIFIED** |
| **Reusable pattern inventory** | Core/legacy belum diaudit — **NOT RUN / NOT VERIFIED** |
| **Basis empiris angka heuristik** | Tidak ada data; semua angka adalah estimasi — **NOT VERIFIED** |
| **Klasifikasi final WTP T4 dan T5** | Sumber saling bertentangan; tidak ada keputusan Owner — **UNRESOLVED** |
| **Kelayakan aturan adaptive** | Aturan belum final; tidak dapat diuji tanpa keputusan Owner — **UNRESOLVED** |

---

## 13. Laporan Task (AGENTS.md §8 Format)

### Laporan Task

- **Task ID:** OD-07 Decision Analysis Report — v4 Repair
- **Ringkasan perubahan:** Memperbaiki `docs/audits/OD-07-DECISION-ANALYSIS.md` berdasarkan temuan verifikasi independen dan verifikasi ulang terhadap sumber:
  1. Mengganti seluruh rujukan `Second Opinion` subsection A.3 yang tidak ada dengan `§A, Executive Summary, butir 3` dan/atau `§E.3`, serta mempertahankan temuan bahwa "Balanced prohibited" bukan keputusan Owner.
  2. Menetapkan **T4 dan T5** sebagai dua konflik sumber yang belum diselesaikan; memperbaiki WTP mapping, tabel PD-16, matriks adaptive, Custom-2, executive summary, dan Change Log.
  3. Memperbaiki Opsi I–IV: menambahkan TASK §10.2.3.1 butir 5 pada Opsi II; melabeli Opsi III sebagai proposal baru non-source-supported; memisahkan kuantitas Lean dari standar bukti pada Opsi IV; menambahkan tabel pemetaan approx ke Lean/Balanced/Conservative/Custom; menegaskan Opsi I–IV adalah interpretasi aturan adaptive, bukan alternatif pengganti.
  4. Mengganti klaim rantai linear dependency dengan graf aktual dari TASK.md §5, termasuk P0-04-REVIEW, OD-07-REVIEW, dan cabang P0-02 → P0-07.
  5. Menilai ulang seluruh 13 baris §11 dan menghitung ulang PASS/PARTIAL.
  6. Mengoreksi status Change Log lama baris 6, 12, 14, dan 15; menambahkan Change Log v4.
  7. Melengkapi inventaris estimasi di §6.5, memisahkan angka dokumenter dan ambang keputusan dari estimasi empiris.
  8. Menghitung ulang struktur akhir dan memperjelas `§E.1 baris tabel C/D` serta `§L baris worksheet 15`.
  9. Menegaskan P0-01 §10.1 tidak dibaca penuh; acceptance **NOT VERIFIED**; BD-01 tetap **OPEN**.
  10. Menambahkan Change Log v4 yang mencatat koreksi, sumber, temuan yang tidak terverifikasi, isu yang sengaja terbuka, dan keputusan Owner yang masih pending.
- **File yang diubah:** Hanya `docs/audits/OD-07-DECISION-ANALYSIS.md`. Repository ini **bukan Git repository**, sehingga bukti menggunakan backup dan `diff -u`, bukan `git diff`.
  - Backup v3: `/tmp/opencode/od07-v3-backup-v4/OD-07-DECISION-ANALYSIS.md`
  - `diff -u` terhadap backup: **768 baris diff** (lihat hasil verifikasi).
  - `find . -type f -newer /tmp/opencode/od07-v4-start-marker` hanya menampilkan `./docs/audits/OD-07-DECISION-ANALYSIS.md`; enam dokumen utama tidak muncul.
- **Perintah yang DIJALANKAN dan hasilnya:**
  - `wc -l docs/audits/OD-07-DECISION-ANALYSIS.md` — **894 baris** (v4).
  - `grep -n '§A\\.3' docs/audits/OD-07-DECISION-ANALYSIS.md` — **tidak ada output**.
  - `grep -nE` untuk pola klaim T4 selaras/Perilaku — **tidak ada klaim positif yang tersisa**; frasa yang ada hanya catatan koreksi historis.
  - `grep -nE 'OD-07.*OPEN|BD-01.*OPEN|BD-02.*OPEN|P0-05.*NOT STARTED|Custom-2.*UNRESOLVED / UNVERIFIED|G0.*NOT SUBMITTED'` — keenam status ditemukan; lihat §9.
  - `find . -type f -newer /tmp/opencode/od07-v4-start-marker -printf '%p\\n' | sort` — hanya `./docs/audits/OD-07-DECISION-ANALYSIS.md`.
  - `find README.md PRD.md ARCHITECTURE.md DESIGN.md TASK.md AGENTS.md -newer /tmp/opencode/od07-v4-start-marker` — **tidak ada output** (enam dokumen utama tidak berubah).
  - `python3` table checker — **36 blok tabel, 0 blok dengan jumlah pipe tidak konsisten**.
  - `grep -c '^|'` — **395 baris tabel**; `grep -c '^## '` — **13 heading H2**; `grep -c '^### '` — **27 heading H3**.
  - `grep -oE '§[A-Z0-9]+(\\.[0-9]+)*' ... | sort -u` — daftar rujukan `§` diperiksa terhadap heading aktual PRD.md, TASK.md, AGENTS.md, OD-07-OWNER-REVIEW.md, Second Opinion, dan P0-02-OWNER-REVIEW.md; tidak ada rujukan yang tidak terdefinisi.
- **Hasil pengujian:**
  - Audit konsistensi §11: **13 baris** — **12 PASS, 1 PARTIAL, 0 FAIL** (Klaim tanpa bukti = PARTIAL).
  - Status: OD-07 **OPEN**, BD-01 **OPEN**, BD-02 **OPEN**, P0-05 **NOT STARTED**, Custom-2 **UNRESOLVED / UNVERIFIED**, G0 **NOT SUBMITTED** — tidak berubah.
  - Markdown: **36 blok tabel**, tidak ada baris tabel yang cacat.
  - File scope: hanya file target yang berubah; enam dokumen utama tidak berubah.
  - Tidak ada pengujian kode; task ini adalah perbaikan dokumen.
- **Pengujian yang tidak dijalankan (NOT RUN) / tidak terverifikasi (NOT VERIFIED):**
  - P0-01 protokol bukti full read — **NOT RUN** (hanya status acceptance yang diperiksa; isi §10.1 tidak dibaca penuh).
  - P0-01 acceptance — **NOT VERIFIED** (BD-01 tetap OPEN).
  - Actual interview execution (P0-05) — **NOT RUN** (blocked by BD-01 & BD-02).
  - Business access feasibility test — **NOT RUN** (belum ada outreach).
  - Owner Confidence self-assessment — **NOT RUN / NOT VERIFIED** (belum diminta Owner).
  - Reusable pattern inventory — **NOT RUN / NOT VERIFIED** (belum diaudit).
  - Statistical validation of heuristics — **NOT RUN** (semua angka heuristik, tidak ada data empiris).
  - Klasifikasi WTP T4 dan T5 — **UNRESOLVED** (PRD/TASK vs Second Opinion §G.1).
  - Adaptive rule — **UNRESOLVED** (minimum 4 vs mulai 3/≥2; aturan setelah 5 belum ada).
  - OD-07 decision — **NOT RUN** (keputusan Owner; BD-02).
- **Konflik atau ketidaksesuaian dokumen yang ditemukan:**
  1. **WTP T4:** PRD/TASK menempatkan "sudah membayar solusi" di Bukti Komersial; Second Opinion §G.1 menempatkan History Pembayaran Serupa di Bukti Perilaku — **UNRESOLVED**.
  2. **WTP T5:** PRD/TASK menempatkan "minta proposal formal" di Bukti Komersial; Second Opinion §G.1 menempatkannya di Bukti Perilaku tingkat atas — **UNRESOLVED**.
  3. **Adaptive rule:** minimum 4 bisnis vs mulai 3/≥2 Proceed; tidak ada aturan setelah 5; ambang per bisnis vs agregat ambigu — **UNRESOLVED**.
  4. **Custom-2:** WTP wajib Bukti Komersial (Owner Review §D.4) vs WTP Tingkat 4/5 (Second Opinion §K.2); bergantung pada T4 dan T5 — **UNRESOLVED / UNVERIFIED**.
  5. **Conservative "paling cocok":** hanya berlaku jika 4 syarat terpenuhi; jika tidak, berisiko validation paralysis — **disputable**, bukan keputusan Owner.
  6. **DF kategori error di A/B/C:** DF dievaluasi Owner, bukan responden; harus Owner Confidence + pattern — **diakui**.
  7. **"Balanced dilarang Owner":** tidak didukung keputusan Owner; dikoreksi di Second Opinion §A, Executive Summary, butir 3, §E.3, dan TASK.md Revisi 12 — **selesai sebagai koreksi dokumentasi**, bukan keputusan baru.
  8. **Hard deadline Custom-1:** 5 minggu (OD-07-OWNER-REVIEW §D.4) vs 6+2 minggu (Second Opinion §K.1/§F) — **UNRESOLVED (rekomendasi)**.
- **Keputusan yang membutuhkan Owner:**
  1. **BD-01:** Approve/revisi/tunda protokol bukti P0-01 §10.1.
  2. **BD-02 (OD-07):** Pilih alternatif A/B/C/Custom dan isi parameter.
  3. **Adaptive rule:** Pilih interpretasi di §7.6 dan tetapkan aturan setelah 5 bisnis.
  4. **WTP T4:** Pilih klasifikasi PRD/TASK, Second Opinion §G.1, atau definisi kontekstual.
  5. **WTP T5:** Pilih klasifikasi PRD/TASK, Second Opinion §G.1, atau definisi kontekstual.
  6. **Custom-2:** Putuskan definisi WTP setelah T4 dan T5; status tetap **UNRESOLVED / UNVERIFIED** sampai diputuskan.
  7. **Hard deadline:** Putuskan 5 minggu, 6 minggu, atau 6+2 minggu.
  8. **Owner Confidence dan reusable pattern:** Isi skor 1–10 dan daftar pattern sebelum DF threshold dapat diterapkan.
- **Status akhir:** **NEEDS OWNER DECISION** — OD-07 tetap **OPEN**; BD-01 tetap **OPEN**; BD-02 tetap **OPEN**; P0-05 tetap **NOT STARTED**; Custom-2 tetap **UNRESOLVED / UNVERIFIED**; G0 tetap **NOT SUBMITTED**. Tidak ada perubahan pada enam dokumen utama, tidak ada persetujuan P0-01, tidak ada pemilihan alternatif/Opsi I–IV, dan tidak ada implementasi/P0-05 yang dimulai.

---

**End of OD-07-DECISION-ANALYSIS.md**
