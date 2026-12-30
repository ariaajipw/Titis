# TITIS — Supporting Documentation Index

**Direktori ini adalah pusat dokumentasi pendukung proyek TITIS.** Semua dokumen di dalam `docs/` merupakan bukti pekerjaan, laporan audit, review, dan artefak pendukung — **bukan sumber keputusan utama**.

---

## A. Tujuan

Dokumentasi pendukung meliputi:
- Audit report dan verification report
- Market validation deliverables (rubrik, kandidat segmen, interview guide, review)
- Decision review dan decision worksheet
- Design brief, exploration, dan technical specification
- Technical review, deployment, dan handover documentation
- Laporan dan catatan pekerjaan pendukung lainnya

---

## B. Struktur Direktori

| Folder | Fungsi |
|---|---|
| `audits/` | Laporan audit konsistensi, verifikasi dokumentasi, quality gate |
| `market-validation/` | Artefak Phase 0: P0-02 rubrik review, P0-03 kandidat segmen, P0-04 interview guide + review, P0-05 preparation (18 draft, bukan fieldwork) |
| `decisions/` | Review keputusan Owner (OD-07), independent second opinion, decision worksheet, conflict resolution review |
| `legacy-reference/` | Arsip historis terbatas dari workspace legacy; bukan sumber keputusan aktif |
| `design/` | Design brief, exploration, visual specification (kosong saat ini) |
| `technical/` | Technical specification, architecture decision records, review |
| `operations/` | Deployment guide, handover docs, runbooks (kosong saat ini) |

Folder kategori mengikuti `AGENTS.md` §2.1. Subfolder tambahan dibuat hanya ketika sudah diperlukan; folder kategori kosong yang sudah ditetapkan tidak dihapus.

---

## C. Document Index

### Audits (`docs/audits/`)

| File | Task/Keputusan | Status | Jenis |
|---|---|---|---|
| `DOC-03-CONSOLIDATION-REPORT.md` | DOC-03 | Historis | Audit konsolidasi 6 dokumen utama |
| `DOC-03-VERIFICATION-REPORT.md` | DOC-03 | Historis | Verifikasi independen konsolidasi |
| `DOC-04-ORGANIZATION-REPORT.md` | DOC-04 | Historis | Laporan organisasi dokumentasi + hash pemindahan 9 file |
| `DOC-04-VERIFICATION-REPORT.md` | DOC-04-VERIFY | Historis | Verifikasi independen; 2 Critical, 8 Major, 6 Minor, 4 Observation |
| `DOC-04-REPAIR-REPORT.md` | DOC-04-REPAIR | Historis | Perbaikan objektif pasca-verifikasi V-03–V-16 |
| `DOC-04-INDEPENDENT-VERIFICATION-REPORT.md` | DOC-04-VERIFY | Historis | Verifikasi independen pasca-perbaikan; status PASS |
| `OD-07-DECISION-ANALYSIS.md` | OD-07 | Historis (pra-13 Nov) | Decision analysis 11 November 2026; snapshot sebelum keputusan Owner |
| `DOCUMENTATION-RECONCILIATION-REPORT.md` | Documentation Repair Phase 1 | Aktif — repair Phase 1 | Laporan rekonsiliasi dokumen dan keputusan; 21 November 2026 |

> **Status `Historis`:** snapshot pada tanggal laporan; bukan status keputusan terkini. OD-07 `Approved` 13 November 2026 (klarifikasi 21 November 2026); BD-01/BD-02 `CLOSED/RESOLVED`.

### Market Validation (`docs/market-validation/`)

| File | Task | Status | Jenis |
|---|---|---|---|
| `P0-02-OWNER-REVIEW.md` | P0-02 | Aktif | Independent review rubrik enam indikator + usulan OD-07 |
| `P0-03-CANDIDATE-SEGMENTS.md` | P0-03 | Aktif | Daftar 7 kandidat segmen + analisis matriks |
| `P0-04-INTERVIEW-GUIDE.md` | P0-04 | Aktif | Panduan wawancara lengkap (struktur A–I, 20 pertanyaan, 7 segmen) — **diperbarui 28 Nov 2026** untuk OD-07 D1–D14, K-09, SEG-01 (Studio A–E, Model A/B/C, Class+Facility Booking parallel) |
| `P0-04-OWNER-REVIEW.md` | P0-04-REVIEW | Aktif | Audit metodologis P0-04; PASS dengan 2 Blocker Dependencies |
| `P0-05-PREPARATION-REPORT.md` | P0-05 | Draft persiapan — bukan izin fieldwork | Laporan persiapan operasional P0-05 (21 November 2026; koreksi status 28 November 2026); mereferensikan 18 artefak draft |
| `P0-05-PREPARATION/AUDIT-REPORT.md` | P0-05 | Historis | Audit independen bahan persiapan: 0 Critical, 3 Major, 8 Minor, 12 Observasi; CONDITIONAL PASS |
| `P0-05-PREPARATION/INDEPENDENT-AUDIT-VERIFICATION-REPORT.md` | P0-05 | Historis | Verifikasi independen pasca-remediasi; CONDITIONAL PASS (1 Major baru: backup directory missing) |
| `P0-05-PREPARATION/REMEDIATION-REPORT.md` | P0-05 | Historis | Perbaikan temuan audit B-1, B-2, B-3, C-1; klaim backup dikoreksi 28 November 2026 |

#### P0-05 Preparation (`docs/market-validation/P0-05-PREPARATION/`)

Draft persiapan operasional untuk P0-05. **Status: draft — bukan izin fieldwork.** `P0-05` tetap `Not Started`; **K-09 `Approved` (21 November 2026)** — Single Provisional Segment untuk SEG-01 Studio Yoga Independen (5 bisnis, Model A/B/C eligible, Class+Facility Booking parallel).

| File | Kategori |
|---|---|
| `01-FORMULIR-IZIN-GRANULAR-DIGITAL.md` | Consent |
| `02-FORMULIR-IZIN-GRANULAR-FISIK.md` | Consent |
| `03-REFUSAL-RECORD-TEMPLATE.md` | Admin |
| `04-BUSINESS-ANONYMIZATION-MAPPING.md` | Privacy |
| `05-OBSERVATION-CHECKLIST-SEG01.md` | Field Ops |
| `06-DOCUMENT-REQUEST-CHECKLIST.md` | Field Ops |
| `07-INTERVIEW-LOGISTICS-CHECKLIST.md` | Field Ops |
| `08-EVIDENCE-COLLECTION-CHECKLIST.md` | Field Ops |
| `09-DATA-WITHDRAWAL-PROCEDURE.md` | Privacy |
| `10-RETENTION-DELETION-CHECKLIST.md` | Privacy |
| `11-REIDENTIFICATION-CHECKLIST.md` | Privacy |
| `12-RESEARCH-COMPLETION-CHECKLIST.md` | Field Ops |
| `13-RECRUITMENT-FEASIBILITY-TRACKER.md` | Planning |
| `14-STORAGE-PREPARATION-PLAN.md` | Infrastructure |
| `15-SEG01-RESEARCH-DESIGN.md` | Design |
| `16-INTERVIEW-NOTES-TEMPLATE.md` | Field Ops — **new 28 Nov 2026** |
| `17-OD-07-SCORING-RUBRIC.md` | Evaluation — **new 28 Nov 2026** |
| `18-PILOT-READINESS-GATE.md` | Readiness Gate — **new 28 Nov 2026** |
| `TITIS-SEG01-Competitor-Desk-Research-Benchmark-2026-11-28.md` | Benchmark — **new 28 Nov 2026** |

### Decisions (`docs/decisions/`)

| File | Keputusan | Status | Jenis |
|---|---|---|---|
| `OD-07-OWNER-REVIEW.md` | OD-07 | Historis (pra-13 Nov) | Independent review alternatif OD-07 (Lean/Balanced/Conservative/Custom); snapshot sebelum keputusan Owner |
| `OD-07-INDEPENDENT-SECOND-OPINION.md` | OD-07 | Historis (pra-13 Nov) | Second opinion independen; snapshot sebelum keputusan Owner |
| `OD-07-OWNER-DECISION-WORKSHEET.md` | OD-07 | Historis (pra-13 Nov) | Lembar keputusan Owner: perbandingan alternatif; 15 komponen (13 wajib + 2 kondisional); 9 kelompok keputusan mikro (16 baris keputusan); snapshot sebelum keputusan Owner |
| `OD-07-CONFLICT-RESOLUTION-REVIEW.md` | OD-07 | Historis (pra-13 Nov) | Analisis konflik K-01–K-07; snapshot sebelum keputusan Owner |

> **Status OD-07:** **Approved** — Owner memilih **Alternatif B — Balanced Validation** pada 13 November 2026 (D1–D14), diklarifikasi 21 November 2026. Dokumen review/worksheet di atas adalah snapshot sebelum keputusan; `Custom-2` tetap tidak disetujui. Status keputusan terkini hanya ada di `PRD.md` §14.

### Legacy Reference (`docs/legacy-reference/`)

| File | Sumber | Status | Jenis |
|---|---|---|---|
| `HISTORICAL-LEGACY-SNAPSHOT.md` | Workspace legacy `/home/ariaajipw/Projects/projects/Titis/titis` | Historis — bukan keputusan aktif | Ringkasan DEC/design/status legacy sebelum direktori legacy dihapus (2026-11-11) |

> **Peringatan:** isi `docs/legacy-reference/` adalah arsip historis. Dokumen di sana tidak menggantikan `PRD.md` §14, tidak mengubah status keputusan, dan bukan hasil audit P1-07.

### Ruang Teduh (`docs/clients/ruang-teduh/`)

| File | Status | Jenis |
|---|---|---|
| [`HOME-SPEC.md`](clients/ruang-teduh/HOME-SPEC.md) | Draft — Owner Review | Spesifikasi Beranda Public Ruang Teduh |

### Security (`docs/`)

| File | Task/Keputusan | Status | Jenis |
|---|---|---|---|
| [`SECURITY.md`](SECURITY.md) | P1-08 / PD-17 | Draft — for Owner Review; not Approved | Dokumen pendukung: katalog kontrol SEC-01–SEC-14, bukti verifikasi, keputusan terbuka, dan referensi OWASP; tidak menggantikan `ARCHITECTURE.md` atau Decision Register |

### Technical (`docs/technical/`)

| File | Task/Keputusan | Status | Jenis |
|---|---|---|---|
| [`PD-27-01-REPORT.md`](technical/PD-27-01-REPORT.md) | PD-27-01 | Selesai — Owner-confirmed (24 Desember 2026) | Laporan teknis fondasi database lokal Class Booking; bukti runtime Owner dan audit statis worktree |

*(Design dan Operations folders kosong — akan diisi saat diperlukan)*

---

## D. Source of Truth

**Enam dokumen di root `/tis` adalah sumber kebenaran proyek; keputusan mengikuti hierarki otoritas di bawah ini:**

| Dokumen | Peran |
|---|---|
| `PRD.md` | Identitas produk, kebutuhan, batas, Decision Register (§14) |
| `ARCHITECTURE.md` | Batas dan keputusan teknis |
| `DESIGN.md` | Standar visual dan interaksi |
| `TASK.md` | Urutan, dependensi, gate, status eksekusi |
| `AGENTS.md` | Aturan perilaku AI agent |
| `README.md` | Ringkasan (bukan sumber keputusan baru) |

**Hierarki otoritas:**

```text
PRD.md → ARCHITECTURE.md → DESIGN.md → TASK.md
(AGENTS.md mengatur perilaku agent; README.md hanya meringkas)
```

> **Jika terjadi konflik**, dokumen di `docs/` **tidak** menggantikan keputusan Owner yang tercatat pada enam dokumen utama. Laporan historis tidak boleh digunakan untuk menggantikan keputusan Owner.

---

## E. Aturan Dokumen Masa Depan

Setiap task yang membuat dokumen tambahan wajib:

1. **Menentukan lokasi** di `docs/` sebelum menulis (pilih folder kategori yang sesuai).
2. **Menggunakan nama file unik** (format: `TASK-ID-DESCRIPTION.md` atau `DECISION-ID-DESCRIPTION.md`).
3. **Memperbarui `docs/README.md`** (tambahkan entri ke Document Index).
4. **Memperbarui `TASK.md`** (catat lokasi deliverable, status, revision history).
5. **Memperbarui tautan terkait** di dokumen yang merujuk file tersebut.
6. **Tidak membuat supporting `.md` di root** tanpa izin Owner.
7. **Tidak menyimpan raw respondent data, secrets, atau data pribadi** di `docs/` (data raw mengikuti lokasi aman P0-01).
8. **Mendapatkan persetujuan Owner** untuk dokumen baru di luar enam dokumen utama; persetujuan task mencakup deliverable dokumentasi yang didefinisikan task tersebut (`AGENTS.md` §2).

---

## F. Referensi Cepat

- `AGENTS.md` §2.1 — Aturan permanen organisasi dokumentasi
- `TASK.md` §9.1 — Izin referensi legacy (read-only, bukan dependency)
- `PRD.md` §14 — Decision Register (OD-07 status)
- `TASK.md` §5 — Phase 0 task status
- `TASK.md` §10.1 — P0-01 Protokol Bukti
- `TASK.md` §10.2 — P0-02 Rubrik + Usulan OD-07
- `docs/market-validation/P0-05-PREPARATION-REPORT.md` — Laporan persiapan P0-05 (draft, bukan izin fieldwork)
- `docs/market-validation/P0-05-PREPARATION/18-PILOT-READINESS-GATE.md` — Gate kesiapan pilot (terpisah dari OD-07 threshold)
- `docs/audits/DOC-04-VERIFICATION-REPORT.md` — Verifikasi independen DOC-04
- `docs/audits/DOC-04-REPAIR-REPORT.md` — Perbaikan objektif pasca-verifikasi
- `docs/audits/DOC-04-INDEPENDENT-VERIFICATION-REPORT.md` — Verifikasi independen pasca-perbaikan
- `docs/audits/DOCUMENTATION-RECONCILIATION-REPORT.md` — Laporan Documentation Repair Phase 1 (21 November 2026)