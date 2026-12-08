# OD-07 Scoring Rubric — Balanced Validation Threshold (D1–D14)

**TITIS — Integrated Business Website / Website Bisnis Terintegrasi**  
**Market Validation Phase 0 (P0-05 → P0-07)**  
**Template Version:** 1.0 — Exact D1–D14 definitions from OD-07-OWNER-DECISION-WORKSHEET §I.1 (Owner Decision 13 Nov 2026, clarified 21 Nov 2026)  
**Status:** Draft for Owner review — **NOT fieldwork authorization**

---

## 1. Authoritative Source: OD-07 D1–D14 (Exact Definitions)

> **Sumber:** `docs/decisions/OD-07-OWNER-DECISION-WORKSHEET.md` §I.1 — Owner Decision D1–D14 recorded 13 November 2026, clarified 21 November 2026. Alternatif B (Balanced) dipilih; seluruh komponen OD-07 final.

| ID | Keputusan | Definisi Resmi (OD-07 §I.1) |
|----|-----------|----------------------------|
| **D1** | **Target Bisnis** | 5 bisnis independen (studio yoga independen dengan lokasi fisik permanen & kegiatan yoga terjadwal rutin) |
| **D2** | **Responden Formal** | Minimal 1 formal respondent per bisnis (Owner/pengambil keputusan utama; G17) |
| **D3** | **WTP Threshold** | WTP T4/T5 = Bukti Komersial. Minimal **Bukti Perilaku** per D1 (Balanced) |
| **D4** | **Baseline Proceed** | Proceed requires **≥3 High indicators** pada tingkat agregat 5 bisnis |
| **D5** | **Revisi Terbatas** | Jika Proceed tidak tercapai: revisi terbatas P0-02 (hipotesis, rubrik, panduan wawancara) — **bukan** ulang wawancara |
| **D6** | **Timebox** | 4 minggu target + 2 minggu ekstensi = **6 minggu hard cap** dari BIZ-001 hingga BIZ-005 selesai |
| **D7** | **Development Feasibility (DF)** | DF = **Owner assessment** (solo developer), **terpisah** dari enam indikator validasi pasar |
| **D8** | **Threshold Agregat** | Ambang validasi diterapkan pada **agregat 5 bisnis** (bukan per-bisnis) |
| **D9** | **Evaluasi Final** | Evaluasi final **hanya setelah 5 bisnis selesai** |
| **D10** | **No Early Exit** | **Tidak ada early Proceed** (tidak ada early Proceed/Iterate/Pivot/Stop sebelum 5 bisnis) |
| **D11** | **DF Gate** | DF dikategorikan **Low / Medium / High**. **Proceed mensyaratkan DF minimal Medium** |
| **D12** | **Owner Confidence** | Owner Confidence 1–10 (catatan keyakinan, **bukan hard gate**) |
| **D13** | **Reusable Pattern** | Reusable Pattern = **pertimbangan dalam DF**, tidak wajib, **bukan hard gate** |
| **D14** | **Komposisi 3 High** | **Komposisi 3 High indikator tidak wajib mengandung RP & WTP** (RP = Recurring Problem, WTP = Willingness to Pay) |

---

## 2. Six Validation Indicators (P0-02 / PRD §9.2)

| Kode | Indikator | Deskripsi Singkat |
|------|-----------|-------------------|
| **I1** | **Recurring Problem (Masalah Bisnis Berulang)** | Ada masalah operasional nyata yang berulang dalam interaksi perusahaan–pelanggan (double booking, no-show, rekonsiliasi manual, dll) |
| **I2** | **Customer Interaction (Interaksi Pelanggan)** | Pola interaksi pelanggan/instruktur yang menunjukkan friksi, kebingungan, atau ketidakefisienan |
| **I3** | **Operational Workflow (Workflow Operasional)** | Kompleksitas workflow aktual, gap antara proses ideal dan realita, penanganan exception |
| **I4** | **Operational Impact (Dampak Operasional)** | Kerugian terukur: waktu terbuang, biaya opportunity, pendapatan hilang, overtime, denda, pelanggan/instruktur pergi |
| **I5** | **Willingness to Pay (Kesediaan Membayar)** | Perilaku komersial aktual: sudah bayar SaaS, minta proposal, budget verbal ke stakeholder, deposit/kontrak |
| **I6** | **Accessibility (Aksesibilitas)** | Kemudahan akses ke owner bisnis untuk validasi & deployment (logistik, bahasa, kesiapan teknis, izin) |

---

## 3. Evidence Quality Levels (PD-16) — Per Indikator Per Bisnis

| Level | Label | Definisi | Contoh | Bobot untuk Penilaian Indikator |
|-------|-------|----------|--------|--------------------------------|
| **L1** | **Opini** | Pernyataan minat/pendapat tanpa bukti pendukung | "Fitur booking otomatis kelihatannya bagus" | **Tidak cukup** untuk penilaian Tinggi/Sedang |
| **L2** | **Pengalaman** | Narasi responden tentang kejadian nyata yang pernah dialami | "Bulan lalu dua pelanggan double-booked, kami refund manual" | Cukup untuk **Sedang** jika konsisten + ≥2 episode terpisah |
| **L3** | **Bukti Perilaku (Behavioral Evidence)** | Proses, kejadian, atau dokumen yang **benar-benar diamati/terlihat** | Spreadsheet log, screenshot sistem, foto alur kerja, observasi langsung, catatan manual | **Minimum untuk Tinggi** (OD-07 D3: WTP minimal Behavioral) |
| **L4** | **Bukti Komersial (Commercial Evidence)** | Indikasi kesediaan membayar: sudah bayar, minta proposal formal, berkomitmen beli | Invoice SaaS, deposit slip, email proposal request, kontrak existing vendor | **Wajib untuk WTP Tinggi** (OD-07 D3: WTP T4/T5 = Commercial Evidence) |

---

## 4. Per-Business Scoring Matrix (Kelas & Sewa Ruang Terpisah)

> **Aturan OD-07 D8:** Ambang validasi diterapkan pada **agregat 5 bisnis** (bukan per-bisnis).  
> **Aturan K-09:** Class Booking (Model A) **DAN** Facility Booking (Model B) divalidasi **paralel**. Model C berkontribusi ke keduanya.  
> **Aturan:** Setiap BIZ-XXX dinilai **dua kali** — sekali untuk workflow **Kelas**, sekali untuk workflow **Sewa Ruang**.

### 4.1 Scoring Per Indikator Per Workflow

| Indikator | Penilaian | Kriteria (Draft — **OWNER CLARIFICATION REQUIRED** untuk High/Medium/Low threshold eksak) |
|-----------|-----------|------------------------------------------------------------------------------------------|
| **I1: Recurring Problem** | **Tinggi** | **OWNER CLARIFICATION REQUIRED** — Contoh kandidat: ≥3 episode terverifikasi (Bukti Perilaku) dalam 30 hari, ATAU ≥2 episode + dampak terukur (I4) |
| | **Sedang** | **OWNER CLARIFICATION REQUIRED** — Contoh kandidat: ≥2 episode (Pengalaman/Bukti Perilaku) dalam 30 hari, ATAU 1 episode terverifikasi + pola temporal jelas |
| | **Rendah** | **OWNER CLARIFICATION REQUIRED** — Contoh kandidat: ≤1 episode, atau hanya Opini, atau tidak ada bukti berulang |
| **I2: Customer Interaction** | **Tinggi** | **OWNER CLARIFICATION REQUIRED** — Contoh kandidat: Observasi langsung friksi ≥3 titik interaksi, ATAU dokumen keluhan ≥3 tema berbeda dari pelanggan/instruktur |
| | **Sedang** | **OWNER CLARIFICATION REQUIRED** — Contoh kandidat: Responden narasi friksi konsisten ≥2 titik, ATAU 1 keluhan terdokumen + narasi pendukung |
| | **Rendah** | **OWNER CLARIFICATION REQUIRED** — Contoh kandidat: Hanya Opini "pelanggan keluh", atau tidak ada bukti interaksi bermasalah |
| **I3: Operational Workflow** | **Tinggi** | **OWNER CLARIFICATION REQUIRED** — Contoh kandidat: Workflow ≥8 step dengan ≥3 cabang keputusan + ≥2 exception handling yang tidak terotomatisasi (Bukti Perilaku: screenshot/observasi alur) |
| | **Sedang** | **OWNER CLARIFICATION REQUIRED** — Contoh kandidat: Workflow 5–7 step dengan 1–2 cabang keputusan, exception handling manual tapi terdokumen |
| | **Rendah** | **OWNER CLARIFICATION REQUIRED** — Contoh kandidat: Workflow sederhana ≤4 step, sedikit exception, atau hanya narasi tanpa bukti visual |
| **I4: Operational Impact** | **Tinggi** | **OWNER CLARIFICATION REQUIRED** — Contoh kandidat: ≥5 jam/minggu waktu terbuang ATAU ≥Rp 1jt/bln kerugian terukur (Bukti Komersial/Perilaku: invoice overtime, log jam, hitungan piutang) |
| | **Sedang** | **OWNER CLARIFICATION REQUIRED** — Contoh kandidat: 2–4 jam/minggu ATAU Rp 500rb–1jt/bln (Pengalaman + estimasi berbasis catatan) |
| | **Rendah** | **OWNER CLARIFICATION REQUIRED** — Contoh kandidat: <2 jam/minggu, <Rp 500rb/bln, atau hanya perkiraan kasar tanpa dasar |
| **I5: Willingness to Pay** | **Tinggi** | **OD-07 D3: WTP T4/T5 = Bukti Komersial** — Deposit/kontrak existing vendor untuk solusi digital serupa, ATAU PO/anggaran resmi diverbalisasikan ke stakeholder, ATAU proposal custom TITIS diminta dengan budget range eksplisit |
| | **Sedang** | **OD-07 D1/D3: Minimal Bukti Perilaku** — Sudah bayar SaaS booking/reservasi parsial (invoice), ATAU minta proposal formal ≥1 vendor (email/dokumen), ATAU **budget verbal diverbalisasikan ke stakeholder** (partner/investor/tim) |
| | **Rendah** | Hanya Opini ("kalau fitur bagus saya pertimbangkan"), atau "budget siap" tanpa verbalisasi ke stakeholder, atau tidak pernah evaluasi SaaS |
| **I6: Accessibility** | **Tinggi** | **OWNER CLARIFICATION REQUIRED** — Contoh kandidat: Owner available ≤1 jam perjalanan, bahasa Indonesia, bersedia 30–45' wawancara + 60' observasi, izin minimal Catatan+Dokumen, sistem demoable |
| | **Sedang** | **OWNER CLARIFICATION REQUIRED** — Contoh kandidat: Zoom + screen share feasible, atau izin terbatas (hanya Catatan), atau jadwal terbatas tapi feasible dalam 4–6 minggu |
| | **Rendah** | **OWNER CLARIFICATION REQUIRED** — Contoh kandidat: >1 jam perjalanan tanpa Zoom, bahasa non-Indonesia, tolak observasi, jadwal tidak feasible dalam timebox |

---

## 5. Aggregate Scoring (5 Bisnis) — OD-07 D8, D14

### 5.1 Per-Workflow Aggregate (Class Booking DAN Facility Booking Terpisah)

| Workflow | Indikator Tinggi Count (dari 5 Bisnis) | Indikator Sedang Count | Indikator Rendah Count | Catatan |
|----------|----------------------------------------|------------------------|------------------------|---------|
| **Class Booking** (Model A/C) | I1: ___  I2: ___  I3: ___  I4: ___  I5: ___  I6: ___ | I1: ___  I2: ___  I3: ___  I4: ___  I5: ___  I6: ___ | I1: ___  I2: ___  I3: ___  I4: ___  I5: ___  I6: ___ | Minimal 3 bisnis Model A/C untuk validasi Class Booking |
| **Facility Booking** (Model B/C) | I1: ___  I2: ___  I3: ___  I4: ___  I5: ___  I6: ___ | I1: ___  I2: ___  I3: ___  I4: ___  I5: ___  I6: ___ | I1: ___  I2: ___  I3: ___  I4: ___  I5: ___  I6: ___ | Minimal 3 bisnis Model B/C untuk validasi Facility Booking |

> **OD-07 D14:** Komposisi **≥3 High indicators** untuk Proceed **tidak wajib mengandung RP (I1) & WTP (I5)**.  
> **Contoh valid Proceed:** I1 High, I3 High, I4 High (tanpa I5 High) — **SAH** per D14.  
> **Contoh valid Proceed:** I2 High, I4 High, I6 High — **SAH** per D14.

### 5.2 Decision Matrix (Per Workflow)

| Kondisi Agregat 5 Bisnis | Keputusan Owner (G0) | Dasar OD-07 |
|--------------------------|---------------------|-------------|
| **≥3 High indicators** (komposisi bebas, D14) **DAN** DF ≥ Medium (D11) | **PROCEED** | D4, D8, D11, D14 |
| **<3 High indicators** ATAU DF = Low | **ITERATE** (revisi terbatas P0-02: hipotesis, rubrik, panduan wawancara — D5) | D5, D8, D11 |
| **Bukti fundamental tidak mendukung** (contoh: I1 Rendah di ≥4 bisnis, I4 Rendah di ≥4 bisnis) | **PIVOT** (revisi hipotesis PRD §2, ajukan ke Owner) | D8, D9 |
| **Tidak ada bukti layak diselesaikan** (semua indikator Rendah, atau aksesibilitas gagal total) | **STOP** (hentikan, catat alasan) | D8, D9 |

---

## 6. Development Feasibility (DF) Assessment — OD-07 D7, D11, D12, D13

> **OD-07 D7:** DF = **Owner assessment (solo developer)**, **terpisah** dari enam indikator validasi pasar.  
> **OD-07 D11:** Proceed mensyaratkan **DF minimal Medium**.  
> **OD-07 D12:** Owner Confidence 1–10 = **catatan keyakinan, bukan hard gate**.  
> **OD-07 D13:** Reusable Pattern = **pertimbangan dalam DF, tidak wajib, bukan hard gate**.

### 6.1 DF Criteria (Owner Self-Assessment — **OWNER CLARIFICATION REQUIRED** untuk threshold eksak)

| Kategori | Kriteria Operasional (Draft — **OWNER CLARIFICATION REQUIRED**) |
|----------|---------------------------------------------------------------|
| **High** | **OWNER CLARIFICATION REQUIRED** — Contoh: Workflow step ≤8, integrasi ringan (email/WA/payment gateway standar), data model standar, compliance PDP dasar, pola reusable ≥2 dari proyek sebelumnya, Owner Confidence ≥8 |
| **Medium** | **OWNER CLARIFICATION REQUIRED** — Contoh: Workflow step 9–12, integrasi standar + 1 integrasi berat (ERP/access control), data model kompleksitas sedang, compliance PDP + 1 regulasi tambahan, pola reusable ≥1, Owner Confidence 5–7 |
| **Low** | **OWNER CLARIFICATION REQUIRED** — Contoh: Workflow step >12, ≥2 integrasi berat, data model sangat kompleks, compliance multi-regulasi (HIPAA-adjacent/PCI-DSS/NDA ketat), tidak ada pola reusable, Owner Confidence ≤4 |

> **Catatan:** Jangan gunakan tingkat bukti PD-16 (Opini/Pengalaman/Perilaku/Komersial) untuk self-assessment ini — kategori error (F-02).

### 6.2 DF Assessment Template (Per Workflow)

```markdown
# DF Assessment — <Class Booking / Facility Booking>

## Workflow Complexity (dari Q17-Q22 wawancara 5 bisnis)
- Rata-rata step count: ___
- Maks step count: ___
- Jumlah cabang keputusan rata-rata: ___
- Exception handling variety: ___

## Integration Requirements
- Integrasi ringan (email/WA/kalender/payment gateway): [ ] Ya  [ ] Tidak — Detail: ___
- Integrasi standar (accounting/POS): [ ] Ya  [ ] Tidak — Detail: ___
- Integrasi berat (ERP/access control/bank/custom hardware): [ ] Ya  [ ] Tidak — Detail: ___

## Data Model & Privacy
- Entitas data utama: ___
- Volume estimasi per bulan: ___
- Sensitivitas: [ ] Standar PDP  [ ] Keuangan formal  [ ] Medis/Anak  [ ] NDA korporat  [ ] Lainnya: ___

## Reusable Pattern Inventory
- Pola reusable teridentifikasi: ___
- Referensi ADR/proyek sebelumnya: ___

## Owner Confidence (1–10)
- Skor: ___
- Alasan skor: ___
- Minimal 1 referensi pola reusable/ADR: ___

## DF Category
- [ ] High  [ ] Medium  [ ] Low
- Alasan kategori: ___

## Proceed Gate Check (OD-07 D11)
- DF ≥ Medium? [ ] Ya  [ ] Tidak
```

---

## 7. Owner Confidence & Reusable Pattern — OD-07 D12, D13

| Elemen | Peran | Aturan |
|--------|-------|--------|
| **Owner Confidence (1–10)** | Catatan keyakinan Owner pada keputusan Proceed/Iterate/Pivot/Stop | **Bukan hard gate** (D12). Dicatat sebagai konteks keputusan. Skor 1–10 + alasan + ≥1 referensi pola reusable/ADR. |
| **Reusable Pattern** | Pertimbangan dalam DF assessment | **Tidak wajib, bukan hard gate** (D13). Hanya memperkuat rationale DF Medium/High. Tidak boleh jadi alasan utama Proceed jika DF = Low. |

---

## 8. Timebox Enforcement — OD-07 D6, D9, D10

| Aturan | Detail |
|--------|--------|
| **Target** | 4 minggu dari BIZ-001 interview hingga BIZ-005 interview selesai |
| **Hard Cap** | 6 minggu total (4 + 2 ekstensi) — **tidak boleh dilampaui** |
| **No Early Proceed** | Owner **tidak menilai Proceed** sebelum BIZ-005 selesai (D9, D10) |
| **Week 3 Checkpoint** | Jika <3 bisnis selesai di minggu ke-3 → Owner review: extend / add candidates / Stop |
| **Evaluasi Final** | Hanya setelah 5 bisnis selesai (D9) |

---

## 9. Per-Business Evidence Checklist (Input ke Aggregate)

Untuk setiap BIZ-XXX (001–005), pewawancara mengisi checklist ini **per workflow (Kelas & Sewa)**:

```markdown
# Evidence Checklist — BIZ-<XXX> — <Class Booking / Facility Booking>

| Indikator | Bukti Tertinggi Terdapat | Tingkat Bukti (L1-L4) | Penilaian (Tinggi/Sedang/Rendah) | Catatan |
|-----------|--------------------------|----------------------|----------------------------------|---------|
| I1 Recurring Problem | [ ] Ya  [ ] Tidak | L1/L2/L3/L4 | | |
| I2 Customer Interaction | [ ] Ya  [ ] Tidak | L1/L2/L3/L4 | | |
| I3 Operational Workflow | [ ] Ya  [ ] Tidak | L1/L2/L3/L4 | | |
| I4 Operational Impact | [ ] Ya  [ ] Tidak | L1/L2/L3/L4 | | |
| I5 WTP | [ ] Ya  [ ] Tidak | L1/L2/L3/L4 | **D3: WTP Tinggi = L4 wajib** | |
| I6 Accessibility | [ ] Ya  [ ] Tidak | L1/L2/L3/L4 | | |

**Model Bisnis BIZ ini:** [ ] A  [ ] B  [ ] C
**Kontribusi ke:** [ ] Class Booking  [ ] Facility Booking  [ ] Keduanya (Model C)
```

---

## 10. Final Aggregate Scorecard (P0-07 Output)

> Diisi oleh Owner di P0-07 berdasarkan Validation Evidence Log (P0-06) dan DF Assessment.

```markdown
# OD-07 Final Scorecard — SEG-01 Studio Yoga Independen

## Class Booking (Model A/C) — <N> bisnis berkontribusi

| Indikator | High Count | Medium Count | Low Count | Total Bisnis |
|-----------|------------|--------------|-----------|--------------|
| I1 Recurring Problem | | | | |
| I2 Customer Interaction | | | | |
| I3 Operational Workflow | | | | |
| I4 Operational Impact | | | | |
| I5 WTP | | | | |
| I6 Accessibility | | | | |

**Total High Indicators (of 6):** ___ / 6
**≥3 High?** [ ] Ya  [ ] Tidak  → **PROCEED eligible** (per D4, D14)
**RP (I1) & WTP (I5) in High?** [ ] Ya  [ ] Tidak  → **Not required** (per D14)

## Facility Booking (Model B/C) — <N> bisnis berkontribusi

| Indikator | High Count | Medium Count | Low Count | Total Bisnis |
|-----------|------------|--------------|-----------|--------------|
| I1 Recurring Problem | | | | |
| I2 Customer Interaction | | | | |
| I3 Operational Workflow | | | | |
| I4 Operational Impact | | | | |
| I5 WTP | | | | |
| I6 Accessibility | | | | |

**Total High Indicators (of 6):** ___ / 6
**≥3 High?** [ ] Ya  [ ] Tidak  → **PROCEED eligible** (per D4, D14)
**RP (I1) & WTP (I5) in High?** [ ] Ya  [ ] Tidak  → **Not required** (per D14)

## Development Feasibility (Per Workflow)

| Workflow | DF Category | Owner Confidence (1–10) | Reusable Pattern Count | DF ≥ Medium? |
|----------|-------------|------------------------|------------------------|--------------|
| Class Booking | [ ] High [ ] Medium [ ] Low | ___ | ___ | [ ] Ya [ ] Tidak |
| Facility Booking | [ ] High [ ] Medium [ ] Low | ___ | ___ | [ ] Ya [ ] Tidak |

## Final Decision (G0) — Per Workflow

| Workflow | Market Validation (≥3 High) | DF ≥ Medium | Decision | Alasan |
|----------|----------------------------|-------------|----------|--------|
| Class Booking | [ ] Ya  [ ] Tidak | [ ] Ya  [ ] Tidak | [ ] PROCEED [ ] ITERATE [ ] PIVOT [ ] STOP | |
| Facility Booking | [ ] Ya  [ ] Tidak | [ ] Ya  [ ] Tidak | [ ] PROCEED [ ] ITERATE [ ] PIVOT [ ] STOP | |

**Catatan OD-02:** Keputusan modul (Class Booking SAJA / Facility Booking SAJA / KEDUANYA / Iterate / Pivot / Stop) diambil di **G1 setelah G0**. Hasil P0-07 hanya input validasi pasar.
```

---

## 11. OWNER CLARIFICATION REQUIRED — Summary

> **Item berikut memerlukan keputusan eksplisit Owner sebelum P0-05 dimulai** untuk mengisi threshold High/Medium/Low yang pasti. Tanpa ini, penilaian bersifat subjektif dan tidak konsisten.

| Area | Item Butuh Klarifikasi | Prioritas |
|------|------------------------|-----------|
| **I1 Recurring Problem** | Threshold episode/jangka waktu untuk High vs Medium vs Low (contoh: ≥3 episode/30 hari = High?) | **Critical** |
| **I2 Customer Interaction** | Threshold titik friksi/keluhan untuk High vs Medium vs Low | **Critical** |
| **I3 Operational Workflow** | Threshold step count, cabang keputusan, exception handling untuk High vs Medium vs Low | **Critical** |
| **I4 Operational Impact** | Threshold jam/minggu & Rp/bulan untuk High vs Medium vs Low (angka pasti) | **Critical** |
| **I5 WTP** | Definisi "budget verbal diverbalisasikan ke stakeholder" — format & bukti minimalnya apa? | **Critical** |
| **I6 Accessibility** | Threshold logistik/waktu/izin untuk High vs Medium vs Low | **High** |
| **DF Assessment** | Kriteria operasional pasti untuk DF High/Medium/Low (step count, integrasi, compliance, reusable pattern count, Owner Confidence threshold) | **Critical** |
| **Reusable Pattern** | Apa yang qualify sebagai "pola reusable"? Minimal berapa proyek sebelumnya? Harus ADR? | **High** |

**Total: 8 Critical/High clarification items.**

> **Instruksi:** Owner mengisi threshold angka/definisi pasti di atas **sebelum** P0-05 dimulai. Agent **tidak boleh** mengisi dengan asumsi. Jika Owner menunda, catat sebagai `OWNER CLARIFICATION REQUIRED` dan penilaian di P0-07 akan memerlukan keputusan ad-hoc Owner.

---

## 12. NOT VERIFIED / NOT RUN

| Item | Status | Alasan |
|------|--------|--------|
| Actual scoring of 5 businesses | **NOT RUN** | P0-05 belum dimulai |
| DF Assessment by Owner | **NOT ASSESSED** | Owner belum diminta (dilakukan di P0-07) |
| Reusable Pattern inventory audit | **NOT VERIFIED** | Belum diaudit |
| Threshold angka High/Medium/Low final | **OWNER CLARIFICATION REQUIRED** | 8 items butuh keputusan Owner |
| Statistical basis for thresholds | **NOT VERIFIED** | Semua angka heuristik (OD-07 D1–D14) |

---

**Versi:** 1.0  
**Berdasarkan:** OD-07-OWNER-DECISION-WORKSHEET §I.1 (D1–D14 exact), P0-02 Rubrik, P0-04 Interview Guide, PD-16 Evidence Levels, K-09, G17, G19  
**Status:** Draft for Owner review — **NOT fieldwork authorization**  
**Tidak mengubah keputusan:** OD-07 D1–D14, K-09, OD-02, G17, G19