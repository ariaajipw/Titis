# Checklist Penyelesaian Penelitian P0-05 — Market Validation

**TITIS — Integrated Business Website / Website Bisnis Terintegrasi**
**Market Validation Phase 0 (P0-05)**

> **Tujuan:** Verifikasi lengkap bahwa **semua 5 bisnis (BIZ-001 s.d. BIZ-005)** telah melewati seluruh alur P0-05, bukti terkumpul sesuai OD-07 D1–D14, dan siap untuk P0-06 (Validation Evidence Log) → P0-07 (Evaluation) → G0 (Validation Review).
>
> **Catatan Penting — Validasi Paralel (OD-02 UNSELECTED):** Class Booking dan Facility Booking divalidasi paralel. **Tidak ada kuota per model bisnis** (Model A/B/C semua eligible). Owner menilai kekuatan bukti per workflow di P0-07. **Workflow gaps** (perbedaan signifikan antar bisnis) dicatat untuk DF assessment.

---

## A. PRASYARAT MASUK P0-05 (Sudah Dicek Sebelum Mulai)

| No | Prasyarat | Status | Bukti / Lokasi |
|----|-----------|--------|----------------|
| 1 | OD-07 `Approved` (D1–D14) | [ ] Ya | TASK.md §10.2.3.2 |
| 2 | P0-01 Protocol finalized & accepted (BD-01) | [ ] Ya | TASK.md §10.1.1 |
| 3 | P0-02 Rubrik Evaluasi finalized | [ ] Ya | TASK.md §10.2.1 |
| 4 | P0-03 Candidate Segments finalized | [ ] Ya | `docs/market-validation/P0-03-CANDIDATE-SEGMENTS.md` |
| 5 | P0-04 Interview Guide finalized | [ ] Ya | `docs/market-validation/P0-04-INTERVIEW-GUIDE.md` |
| 6 | **K-09 Resolution**: Single Provisional Segment — SEG-01 Studio Yoga Independen — **`Approved` (21 Nov 2026)** | [x] Ya | PRD.md §14; TASK.md §5 |
| 7 | **Recruitment Feasibility Verified**: ≥5 bisnis independen teridentifikasi & accessible (Model A/B/C all eligible, no quota per model) | [ ] Ya | `13-RECRUITMENT-FEASIBILITY-TRACKER.md` |
| 8 | Formulir Izin Granular (Digital & Fisik) v1.0 siap | [ ] Ya | `01-` & `02-FORMULIR-IZIN-GRANULAR-*.md` |
| 9 | REF Template siap | [ ] Ya | `03-REFUSAL-RECORD-TEMPLATE.md` |
| 10 | BIZ/RES Mapping Template & Identity Key Procedure siap | [ ] Ya | `04-BUSINESS-ANONYMIZATION-MAPPING.md` |
| 11 | Observation Checklist SEG-01 siap | [ ] Ya | `05-OBSERVATION-CHECKLIST-SEG01.md` |
| 12 | Document Request Checklist siap | [ ] Ya | `06-DOCUMENT-REQUEST-CHECKLIST.md` |
| 13 | Interview Logistics Checklist siap | [ ] Ya | `07-INTERVIEW-LOGISTICS-CHECKLIST.md` |
| 14 | Evidence Collection Checklist siap (parallel Class/Facility) | [ ] Ya | `08-EVIDENCE-COLLECTION-CHECKLIST.md` |
| 15 | Data Withdrawal Procedure siap | [ ] Ya | `09-DATA-WITHDRAWAL-PROCEDURE.md` |
| 16 | Retention & Deletion Checklist siap | [ ] Ya | `10-RETENTION-DELETION-CHECKLIST.md` |
| 17 | Re-identification Checklist siap | [ ] Ya | `11-REIDENTIFICATION-CHECKLIST.md` |
| 18 | Encrypted Storage (`research/`) **verified mounted & accessible** | [ ] Ya | `14-STORAGE-PREPARATION-PLAN.md` §F checklist all pass |
| 19 | Owner mengerti G19 (batas observasi staf) | [ ] Ya | Owner verbal confirmation |
| 20 | Owner mengerti prosedur pseudonymization, retention, withdrawal, Git policy | [ ] Ya | Owner verbal confirmation |
| 21 | External AI / Ollama policy diverifikasi (jika dipakai) | [ ] Ya | `11-REIDENTIFICATION-CHECKLIST.md` §C |
| 22 | `research/` di `.gitignore` & verified `git check-ignore` (if Git repo) | [ ] Ya | `.gitignore` check |

---

## B. CHECKLIST PER BIZ-XXX (5 Bisnis Harus Lengkap Semua)

### BIZ-001  |  BIZ-002  |  BIZ-003  |  BIZ-004  |  BIZ-005

| No | Item | BIZ-001 | BIZ-002 | BIZ-003 | BIZ-004 | BIZ-005 |
|----|------|---------|---------|---------|---------|---------|
| 1 | **Recluitment**: Bisnis independen, Owner/Decision-maker (G17) | [ ] | [ ] | [ ] | [ ] | [ ] |
| 2 | **Model Bisnis tercatat** (A: Class / B: Facility / C: Hybrid) — **semua eligible, no quota** | [ ] | [ ] | [ ] | [ ] | [ ] |
| 3 | **Formulir Izin Digital** terkirim & dikembalikan lengkap | [ ] | [ ] | [ ] | [ ] | [ ] |
| 4 | **Formulir Izin Fisik** ditandatangani 2 lembar | [ ] | [ ] | [ ] | [ ] | [ ] |
| 5 | **Ruang lingkup izin** tercatat (centangan No.1–10) | [ ] | [ ] | [ ] | [ ] | [ ] |
| 6 | **Wawancara** selesai 30–45 menit, ikuti P0-04 SEG-01 (parallel Class/Facility) | [ ] | [ ] | [ ] | [ ] | [ ] |
| 7 | **Catatan wawancara** tersimpan (`notes.md` / `audio/`) | [ ] | [ ] | [ ] | [ ] | [ ] |
| 8 | **Observasi** (jika izin No.6,7) selesai ≤60 menit, cek G19 | [ ] | [ ] | [ ] | [ ] | [ ] |
| 9 | **Checklist Observasi** lengkap & tersimpan | [ ] | [ ] | [ ] | [ ] | [ ] |
| 10 | **Dokumen** (jika izin No.5) dikumpulkan, redaksi, tersimpan | [ ] | [ ] | [ ] | [ ] | [ ] |
| 11 | **Checklist Dokumen** lengkap & tersimpan | [ ] | [ ] | [ ] | [ ] | [ ] |
| 12 | **Evidence Collection Checklist** 6 indikator lengkap **per workflow applicable** | [ ] | [ ] | [ ] | [ ] | [ ] |
| 13 | **Setiap indikator** punya minimal 1 bukti (Experience/Behavioral/Commercial) **per workflow** | [ ] | [ ] | [ ] | [ ] | [ ] |
| 14 | **Indikator Tinggi** punya minimal 1 Behavioral/Commercial (PD-16) **per workflow** | [ ] | [ ] | [ ] | [ ] | [ ] |
| 15 | **I5 (WTP)** punya minimal Behavioral Evidence (OD-07 D3) **per workflow** | [ ] | [ ] | [ ] | [ ] | [ ] |
| 16 | **File bukti** naming convention: `BIZ-XXX-doc-<jenis>-<n>.jpg` | [ ] | [ ] | [ ] | [ ] | [ ] |
| 17 | **Mapping BIZ/RES** diupdate di `identity-key.enc` & `mapping-quickref.md` | [ ] | [ ] | [ ] | [ ] | [ ] |
| 18 | **Validation Evidence Log** diupdate untuk BIZ ini | [ ] | [ ] | [ ] | [ ] | [ ] |
| 19 | **REF-log** diupdate (jika ada penolakan terkait BIZ ini) | [ ] | [ ] | [ ] | [ ] | [ ] |
| 20 | **Withdrawal log** diupdate (jika responden tarik izin) | [ ] | [ ] | [ ] | [ ] | [ ] |
| 21 | **Backup encrypted storage** diverifikasi H+24 pasca sesi | [ ] | [ ] | [ ] | [ ] | [ ] |
| 22 | **Workflow Gaps dicatat** (perbedaan signifikan vs bisnis lain: alur, sistem, pain point) | [ ] | [ ] | [ ] | [ ] | [ ] |

---

## C. CHECKLIST AGREGAT (Setelah 5 Bisnis Selesai)

| No | Item | Status | Bukti / Catatan |
|----|------|--------|-----------------|
| 1 | **Total 5 bisnis independen** (BIZ-001 s.d. BIZ-005) selesai wawancara | [ ] | `mapping-quickref.md` = 5 rows `Selesai` |
| 2 | **Tidak ada early Proceed** — evaluasi hanya setelah BIZ-005 (OD-07 D9, D10) | [ ] | Konfirmasi Owner: "Belum menilai Proceed sebelum 5 selesai" |
| 3 | **Validation Evidence Log** lengkap: 5 BIZ × 6 indikator × 2 workflow = 60+ entri (Model C berkontribusi ke keduanya) | [ ] | `research/log/validation-evidence-log.md` |
| 4 | **Agregat indikator** dihitung per OD-07 D8 (threshold Balanced pada 5 bisnis) **per workflow** | [ ] | Perhitungan di P0-07 draft |
| 5 | **≥3 indikator Tinggi** pada agregat 5 bisnis (OD-07 D14) **per workflow** | [ ] | Class: I1___ I2___ I3___ I4___ I5___ I6___ → Total Tinggi: ___ / Facility: I1___ I2___ I3___ I4___ I5___ I6___ → Total Tinggi: ___ |
| 6 | **RP & WTP tidak wajib di antara 3 High** (D14 klarifikasi 21 Nov) | [ ] | Dicatat: RP=___, WTP=___ |
| 7 | **DF (Development Feasibility)** Owner assessment ≥ Medium (OD-07 D11) **per workflow** | [ ] | Class DF: [ ] Low [ ] Medium [ ] High / Facility DF: [ ] Low [ ] Medium [ ] High |
| 8 | **Owner Confidence** 1–10 tercatat (OD-07 D12) **per workflow** | [ ] | Class: ___/10 / Facility: ___/10 |
| 9 | **Reusable Pattern** tercatat (OD-07 D13) **per workflow** | [ ] | Class: [ ] Ya [ ] Tidak — Catatan: ____ / Facility: [ ] Ya [ ] Tidak — Catatan: ____ |
| 10 | **Accessibility per segmen** dicatat (OD-07 D8 note) | [ ] | SEG-01: [ ] Tinggi [ ] Sedang [ ] Rendah |
| 11 | **Tidak ada data anak/pelanggan/pasien/kredensial/NDA** terkumpul (P0-01 §10.1.15 item 17) | [ ] | Verifikasi Owner: "Tidak ada" |
| 12 | **Semua file** di `research/mentah/` & `research/log/` & `research/administrasi/` accounted for | [ ] | `find research/ -type f | wc -l` = ___ files |
| 13 | **Git clean**: `git status` & `git log --all --full-history -- research/` bersih | [ ] | Verifikasi: `git check-ignore research/mentah/BIZ-001/notes.md` OK |
| 14 | **Cloud/sync clean**: Tidak ada `research/` di Google Drive, Dropbox, dll | [ ] | Verifikasi manual |
| 15 | **AI logs clean**: Ollama logs & external AI chat history tidak ada data mentah | [ ] | Verifikasi manual |
| 16 | **Workflow Gaps Summary** terdokumentasi: perbedaan signifikan antar 5 bisnis per workflow | [ ] | Catatan: _________________________________ (masuk ke P0-07 DF assessment) |

---

## D. TRANSISI KE P0-06 & P0-07

| No | Item | Status | Penanggung Jawab | Deadline |
|----|------|--------|------------------|----------|
| 1 | P0-06: Validation Evidence Log finalize (sudah lengkap di C.3) | [ ] | Owner | H+0 pasca BIZ-005 |
| 2 | P0-07: Market Validation Evaluation draft | [ ] | Owner | H+7 |
| 3 | P0-07: Perhitungan agregat indikator (D8), Proceed/Iterate/Pivot/Stop **per workflow** | [ ] | Owner | H+7 |
| 4 | P0-07: DF, Owner Confidence, Reusable Pattern, Accessibility note **per workflow** | [ ] | Owner | H+7 |
| 5 | P0-07: Draft laporan final (Kelas 3, anon) | [ ] | Owner | H+14 |
| 6 | G0: Validation Review — Owner review laporan P0-07 | [ ] | Owner | H+21 |
| 7 | G0 Decision: **Proceed / Iterate / Pivot / Stop** | [ ] | Owner | H+21 |
| 8 | Jika **Proceed** → OD-01 (Segment) & OD-02 (Module: Class/Facility/Both) decision at G1 | [ ] | Owner | Per TASK.md gate |
| 9 | Jika **Iterate/Pivot** → Owner putuskan: validasi segmen lain (new P0-05) / Stop | [ ] | Owner | Per TASK.md gate |
| 10 | Jika **Stop** → Eksekusi Retention & Deletion Checklist (B.3 di `10-RETENTION-DELETION-CHECKLIST.md`) | [ ] | Owner | T+14 hari |

---

## E. CATATAN AKHIR P0-05

| Field | Isian |
|-------|-------|
| Tanggal Mulai P0-05 (BIZ-001 wawancara) | _______________ |
| Tanggal Selesai P0-05 (BIZ-005 wawancara) | _______________ |
| Total Durasi | ____ minggu (Target OD-07 D6: 4–6 minggu) |
| Apakah Timebox Terlampaui? | [ ] Tidak [ ] Ya (maks 6 minggu, D6 batas keras) |
| Jumlah REF (penolakan) | REF-001 s.d. REF-___ |
| Jumlah Withdrawal | WD-001 s.d. WD-___ |
| Apakah Ada Insiden Keamanan/Privasi? | [ ] Tidak [ ] Ya (detail di `incident-log.md`) |
| Owner Sign-off P0-05 Complete | _______________ (Tanda tangan / "Selesai" via WA + timestamp) |
| **Workflow Gaps Disclosure** (Owner catatan untuk DF) | _______________________________________________ |

---

## F. STATUS AKHIR

**P0-05 STATUS:** [ ] **COMPLETE** — Siap untuk P0-06/P0-07  
**P0-05 STATUS:** [ ] **INCOMPLETE** — Blocker: _______________  
**P0-05 STATUS:** [ ] **STOPPED** — Alasan: _______________

---

**Versi:** 1.1 — Klarifikasi: 5 bisnis, no per-model quota, parallel workflow evidence, workflow gaps disclosure, DF/Confidence/Reusable Pattern per workflow
**Berdasarkan:** OD-07 D1–D14; P0-01; P0-02; P0-03; P0-04; G17; G19; TASK.md §10.1.15; OD-02 UNSELECTED
**Tidak mengubah keputusan OD-07, G17, G19, OD-02**