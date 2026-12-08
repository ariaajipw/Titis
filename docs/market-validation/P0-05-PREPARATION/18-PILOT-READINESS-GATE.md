# Pilot Readiness Gate — Separate from OD-07 Validation Threshold

**TITIS — Integrated Business Website / Website Bisnis Terintegrasi**  
**Market Validation Phase 0 (P0-05)**  
**Template Version:** 1.0 — Per Owner amendment (recruitment/scheduling may begin; formal interviews require minimum safeguards)  
**Status:** Draft for Owner review — **NOT fieldwork authorization**

---

## 1. Konteks: Dua Gate Terpisah

> **Per Owner amendment (21 November 2026, diklarifikasi 28 November 2026):**
> - **Recruitment/scheduling boleh mulai** setelah OD-07 + K-09 approval
> - **Formal interviews (P0-05) TIDAK BOLEH dimulai** sebelum **minimum safeguards** terpenuhi
> - **Pilot Readiness** adalah gate terpisah dari **OD-07 Validation Threshold**

| Gate | Fokus | Kapan Diterapkan | Status |
|------|-------|------------------|--------|
| **OD-07 Validation Threshold** | Apakah bukti pasar cukup untuk Proceed/Iterate/Pivot/Stop | **Di P0-07 (G0)** — setelah 5 bisnis selesai | `Approved` (D1–D14 final) |
| **Pilot Readiness Gate** | Apakah persiapan operasional cukup untuk memulai wawancara formal | **Sebelum P0-05 dimulai** — prerequisites check | **Draft — butuh Owner sign-off** |

**Key Distinction:**
- OD-07 = **Outcome gate** (apakah validasi pasar berhasil?)
- Pilot Readiness = **Readiness gate** (apakah kita siap menjalankan validasi dengan bertanggung jawab?)

---

## 2. Pilot Readiness Checklist (Mandatory Before P0-05)

### 2.1 Documentation & Decisions (Prerequisites)

| # | Requirement | Status | Evidence | Verification |
|---|-------------|--------|----------|--------------|
| D1 | P0-01 Protocol Owner acceptance recorded | ✅ | TASK.md §10.1.14 (12 Nov 2026) | Documentary |
| D2 | OD-07 `Approved` (D1–D14 recorded) | ✅ | PRD.md §14, TASK.md §10.2.3.2 | Documentary |
| D3 | K-09 `Approved` (Single Provisional Segment SEG-01) | ⚠️ | **Awaiting Owner formal decision** | **Formal Decision Required** |
| D4 | P0-02 Rubrik finalized | ✅ | TASK.md §10.2 | Documentary |
| D5 | P0-03 Candidate Segments finalized | ✅ | P0-03-CANDIDATE-SEGMENTS.md | Documentary |
| D6 | P0-04 Interview Guide finalized (OD-07/K-09 aligned) | ✅ | P0-04-INTERVIEW-GUIDE.md (v2.0) | Documentary |

### 2.2 Preparation Artifacts (Drafts Created — Need Owner Review & Acceptance)

| # | Artifact | File | Status | Owner Review |
|---|----------|------|--------|--------------|
| A1 | Formulir Izin Granular (Digital) | `01-FORMULIR-IZIN-GRANULAR-DIGITAL.md` | Draft v1.0 | ⏳ Pending |
| A2 | Formulir Izin Granular (Fisik) | `02-FORMULIR-IZIN-GRANULAR-FISIK.md` | Draft v1.0 | ⏳ Pending |
| A3 | REF Template (Administrative Refusal) | `03-REFUSAL-RECORD-TEMPLATE.md` | Draft v1.0 | ⏳ Pending |
| A4 | BIZ/RES Mapping + Identity Key Procedure | `04-BUSINESS-ANONYMIZATION-MAPPING.md` | Draft v1.0 | ⏳ Pending |
| A5 | Observation Checklist SEG-01 | `05-OBSERVATION-CHECKLIST-SEG01.md` | Draft v1.1 | ⏳ Pending |
| A6 | Document Request Checklist | `06-DOCUMENT-REQUEST-CHECKLIST.md` | Draft v1.0 | ⏳ Pending |
| A7 | Interview Logistics Checklist | `07-INTERVIEW-LOGISTICS-CHECKLIST.md` | Draft v1.0 | ⏳ Pending |
| A8 | Evidence Collection Checklist | `08-EVIDENCE-COLLECTION-CHECKLIST.md` | Draft v1.0 | ⏳ Pending |
| A9 | Data Withdrawal Procedure | `09-DATA-WITHDRAWAL-PROCEDURE.md` | Draft v1.0 | ⏳ Pending |
| A10 | Retention & Deletion Checklist | `10-RETENTION-DELETION-CHECKLIST.md` | Draft v1.0 | ⏳ Pending |
| A11 | Re-identification Checklist | `11-REIDENTIFICATION-CHECKLIST.md` | Draft v1.0 | ⏳ Pending |
| A12 | Research Completion Checklist | `12-RESEARCH-COMPLETION-CHECKLIST.md` | Draft v1.0 | ⏳ Pending |
| A13 | Recruitment Feasibility Tracker | `13-RECRUITMENT-FEASIBILITY-TRACKER.md` | Draft v1.1 | ⏳ Pending |
| A14 | Storage Preparation Plan | `14-STORAGE-PREPARATION-PLAN.md` | Plan v1.1 | ⏳ Pending |
| A15 | SEG-01 Research Design | `15-SEG01-RESEARCH-DESIGN.md` | Draft v1.1 | ⏳ Pending |
| A16 | Interview Notes Template | `16-INTERVIEW-NOTES-TEMPLATE.md` | Draft v1.0 | ⏳ Pending |
| A17 | OD-07 Scoring Rubric | `17-OD-07-SCORING-RUBRIC.md` | Draft v1.0 | ⏳ Pending |
| A18 | Pilot Readiness Gate (this doc) | `18-PILOT-READINESS-GATE.md` | Draft v1.0 | ⏳ Pending |

**Total: 18 artifacts** (15 original + 3 new: Interview Notes Template, OD-07 Scoring Rubric, Pilot Readiness Gate)

### 2.3 Infrastructure (Must Be Created & Verified)

| # | Requirement | File Reference | Verification Method | Status |
|---|-------------|----------------|---------------------|--------|
| I1 | Encrypted storage volume created (LUKS/Veracrypt) | `14-STORAGE-PREPARATION-PLAN.md` §B | `findmnt` + `cryptsetup status` | ❌ NOT DONE |
| I2 | Directory structure exists (`mentah/`, `log/`, `administrasi/`) | `14-STORAGE-PREPARATION-PLAN.md` §C | `ls -la /mnt/titis-research/` | ❌ NOT DONE |
| I3 | Mount/unmount scripts working | `14-STORAGE-PREPARATION-PLAN.md` §D | `~/mount-research.sh` / `~/unmount-research.sh` | ❌ NOT DONE |
| I4 | Backup encrypted drive ready & tested | `14-STORAGE-PREPARATION-PLAN.md` §E | Restore test successful | ❌ NOT DONE |
| I5 | Passphrase only in password manager (Bitwarden/1Password/KeePassXC) | `14-STORAGE-PREPARATION-PLAN.md` §F.10 | Owner confirmation | ❌ NOT DONE |
| I6 | `.gitignore` contains `research/` + `git check-ignore` verified (if Git repo) | `14-STORAGE-PREPARATION-PLAN.md` §F.6 | `git check-ignore research/` | ❌ NOT DONE |
| I7 | All 13-item Storage Plan verification checklist passed | `14-STORAGE-PREPARATION-PLAN.md` §F | All 13 items ✅ | ❌ NOT DONE |

### 2.4 Operational Understanding (Owner Confirmations Required — 10 Unique Areas)

> **Source:** P0-05-PREPARATION-REPORT.md §7.3 (10 unique confirmation areas covering TASK.md §10.1.15 items 11–18, 22)

| # | Confirmation Area | TASK.md Items | Verification Type | Status |
|---|-------------------|---------------|-------------------|--------|
| U1 | **G17:** Only Owner/Decision Maker = formal respondent (not manager/staff) | Implicit in consent forms | Owner Verbal/Written | ❓ UNKNOWN |
| U2 | **G19:** Staff observation boundaries — no identity, no photo/video/audio, no performance eval | #11, #19 | Owner Verbal/Written | ❓ UNKNOWN |
| U3 | **Pseudonymization:** BIZ/RES codes only in evidence; identity key separate & encrypted | #12, #20 | Owner Verbal/Written | ❓ UNKNOWN |
| U4 | **Retention:** Raw data 30 days post-P0-07; logs 30 days; aggregates 6 months | #12, #20 | Owner Verbal/Written | ❓ UNKNOWN |
| U5 | **Withdrawal:** 7 working days to delete scope; partial withdrawal allowed | #12, #16, #20 | Owner Verbal/Written | ❓ UNKNOWN |
| U6 | **Git Policy:** ONLY decision records + Class 3 aggregates in repo; `research/` never in Git | #13, #20, #22 | Owner Verbal/Written | ❓ UNKNOWN |
| U7 | **External AI:** Only Class 3 after Re-identification Checklist (File 11); no auto cloud fallback | #14, #21 | Owner Verbal/Written | ❓ UNKNOWN |
| U8 | **Ollama Local:** Endpoint verified local; no API fallback; only Class 2 logs if used | #15, #21 | Technical Evidence + Owner Verbal | ❓ UNKNOWN |
| U9 | **No Prohibited Data:** No child data, no customer PII, no credentials, no NDA docs (SEG-01 context) | #17 | Owner Verbal/Written | ⚠️ SEGMENT-DEPENDENT |
| U10 | **OD-07 D1–D14:** 5 businesses, no early Proceed, aggregate threshold, 3 High for Proceed (RP/WTP not mandatory), DF ≥ Medium, 4–6 week timebox | Context for all | Owner Verbal/Written | ❓ UNKNOWN |

### 2.5 Recruitment Feasibility (Owner Execution + Sign-off)

| # | Requirement | File | Minimum | Status |
|---|-------------|------|---------|--------|
| R1 | Recruitment Feasibility Tracker completed | `13-RECRUITMENT-FEASIBILITY-TRACKER.md` | ≥5 "Siap Rekrut" candidates | ❌ NOT DONE |
| R2 | Model A/B/C all eligible, no quota per model | Tracker Model column | All 5 have Model recorded | ❌ NOT DONE |
| R3 | Independence verified (different owners, addresses, brands) | Tracker §D | Owner verification | ❌ NOT DONE |
| R4 | Owner sign-off on Tracker | Tracker §F | Signed by Owner | ❌ NOT DONE |

### 2.6 Explicit Authorization

| # | Requirement | Type | Status |
|---|-------------|------|--------|
| X1 | **Explicit Owner authorization to begin P0-05 fieldwork** | Formal Authorization | ⏸ BLOCKED |

---

## 3. Pilot Readiness Gate Decision Matrix

| Condition | Pilot Readiness Result | Action |
|-----------|------------------------|--------|
| **All D1–D6 ✅** AND **All A1–A18 ✅ (Owner reviewed & accepted)** AND **All I1–I7 ✅ (technically verified)** AND **All U1–U10 ✅ (Owner confirmed)** AND **R1–R4 ✅ (Tracker completed & signed)** | **READY** | Owner gives explicit authorization (X1) → P0-05 may start |
| Any **D** item ❌ | **BLOCKED — Decision Prerequisite Missing** | Complete missing decision/documentation first |
| Any **A** item ❌ | **BLOCKED — Artifact Not Ready** | Owner review & accept missing artifacts |
| Any **I** item ❌ | **BLOCKED — Infrastructure Not Verified** | Execute & verify storage plan (File 14 §F) |
| Any **U** item ❌ | **BLOCKED — Owner Understanding Not Confirmed** | Owner provides missing confirmations |
| **R1** ❌ (<5 "Siap Rekrut") | **BLOCKED — Insufficient Candidates** | Add candidates / extend recruitment / reconsider segment |
| **X1** not given | **BLOCKED — No Authorization** | Owner must explicitly authorize |

---

## 4. Recruitment vs. Formal Interview Distinction

> **Critical distinction per Owner amendment:**

| Activity | Allowed After | Requires |
|----------|---------------|----------|
| **Recruitment / Scheduling** (identifying candidates, initial contact, sending consent forms, scheduling) | OD-07 `Approved` + K-09 `Approved` | D1–D3 ✅ |
| **Formal Interviews / Observations / Data Collection** (P0-05 actual fieldwork) | **Pilot Readiness Gate = READY** + Explicit Authorization (X1) | **All checklist items ✅** |

**Timeline:**
```
Week 0: OD-07 Approved (13 Nov) + K-09 Approved (21 Nov) ──────► Recruitment MAY BEGIN
        │
        ▼
Week 0–X: Owner completes Pilot Readiness checklist (this doc)
        │
        ▼
Week X: Pilot Readiness = READY ──────────────────────────────► Owner explicit authorization
        │
        ▼
Week X: P0-05 Formal Interviews BEGIN (within 4–6 week timebox per OD-07 D6)
```

---

## 5. Pilot Readiness Sign-off Template

```markdown
# PILOT READINESS SIGN-OFF

**TITIS — P0-05 Market Validation**
**Owner: Aria Aji**
**Date: ___________**

## Decision Prerequisites
[ ] D1  P0-01 Acceptance recorded          [ ] D4  P0-02 Rubrik finalized
[ ] D2  OD-07 Approved (D1–D14)            [ ] D5  P0-03 Segments finalized
[ ] D3  K-09 Approved (SEG-01)             [ ] D6  P0-04 Guide finalized

## Preparation Artifacts (All 18 reviewed & accepted)
[ ] A1  Consent Digital          [ ] A7  Interview Logistics       [ ] A13  Recruitment Tracker
[ ] A2  Consent Fisik            [ ] A8  Evidence Collection       [ ] A14  Storage Plan
[ ] A3  REF Template             [ ] A9  Data Withdrawal           [ ] A15  Research Design
[ ] A4  Mapping + Key            [ ] A10 Retention & Deletion      [ ] A16  Interview Notes Template
[ ] A5  Observation Checklist    [ ] A11 Re-identification         [ ] A17  OD-07 Scoring Rubric
[ ] A6  Document Request         [ ] A12 Research Completion       [ ] A18  Pilot Readiness Gate

## Infrastructure (All 7 technically verified)
[ ] I1  Encrypted volume created      [ ] I4  Backup drive tested     [ ] I7  All 13 checks passed
[ ] I2  Directory structure exists    [ ] I5  Passphrase in pw mgr
[ ] I3  Mount scripts working         [ ] I6  .gitignore verified

## Owner Confirmations (All 10 confirmed)
[ ] U1  G17 respondent rule       [ ] U4  Retention schedule       [ ] U7  External AI policy
[ ] U2  G19 staff boundaries      [ ] U5  Withdrawal procedure     [ ] U8  Ollama local verified
[ ] U3  Pseudonymization          [ ] U6  Git policy               [ ] U9  No prohibited data (SEG-01)
                                              [ ] U10 OD-07 D1–D14 understood

## Recruitment Feasibility
[ ] R1  ≥5 "Siap Rekrut"          [ ] R3  Independence verified
[ ] R2  Model A/B/C recorded      [ ] R4  Owner sign-off on Tracker

## EXPLICIT AUTHORIZATION
**I, Aria Aji, authorize the start of P0-05 formal interviews and observations.**

Signature: _________________________    Date: ________________

## Notes / Conditions
________________________________________________________________________
________________________________________________________________________
```

---

## 6. Relationship to OD-07 & G0

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         MARKET VALIDATION FLOW                              │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                             │
│  OD-07 Approved (13/21 Nov) ──► K-09 Approved (21 Nov) ──►                │
│       │                                                │                    │
│       ▼                                                ▼                    │
│  ┌─────────────────┐                            ┌─────────────────┐        │
│  │ RECRUITMENT     │                            │ PILOT READINESS │        │
│  │ MAY BEGIN       │                            │ GATE            │        │
│  │ (contact,       │                            │ (infrastructure,│        │
│  │  scheduling,    │                            │  understanding, │        │
│  │  consent forms) │                            │  artifacts)     │        │
│  └────────┬────────┘                            └────────┬────────┘        │
│           │                                            │                    │
│           ▼                                            ▼                    │
│  ┌─────────────────────────────────────────────────────────────────┐      │
│  │           EXPLICIT OWNER AUTHORIZATION (X1)                     │      │
│  └─────────────────────────────────────────────────────────────────┘      │
│                                │                                           │
│                                ▼                                           │
│  ┌─────────────────────────────────────────────────────────────────┐      │
│  │                    P0-05 FIELDWORK STARTS                       │      │
│  │  (Interviews + Observations, 4–6 week timebox, OD-07 D6)       │      │
│  └─────────────────────────────────────────────────────────────────┘      │
│                                │                                           │
│                                ▼                                           │
│  ┌─────────────────────────────────────────────────────────────────┐      │
│  │  P0-06 Evidence Log Compilation  ──►  P0-07 Evaluation          │      │
│  └─────────────────────────────────────────────────────────────────┘      │
│                                │                                           │
│                                ▼                                           │
│  ┌─────────────────────────────────────────────────────────────────┐      │
│  │              G0 — VALIDATION REVIEW (OD-07 Threshold)           │      │
│  │  Owner decides: PROCEED / ITERATE / PIVOT / STOP                │      │
│  └─────────────────────────────────────────────────────────────────┘      │
│                                                                             │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 7. Status Tracking

| Item | Status | Last Updated | Evidence |
|------|--------|--------------|----------|
| D1–D6 | ✅ COMPLETE | 2026-11-28 | TASK.md, PRD.md |
| K-09 | ⚠️ AWAITING OWNER DECISION | 2026-11-28 | TASK.md §5 (corrected 28 Nov) |
| A1–A18 | 🟡 DRAFTS CREATED | 2026-11-28 | P0-05-PREPARATION/ |
| A1–A18 Owner Review | ⏳ PENDING | — | — |
| I1–I7 | ❌ NOT DONE | — | File 14 §F checklist |
| U1–U10 | ❓ UNKNOWN | — | Awaits Owner |
| R1–R4 | ❌ NOT DONE | — | File 13 Tracker |
| X1 Authorization | ⏸ BLOCKED | — | All above must be ✅ |

---

## 8. NOT VERIFIED / NOT RUN

| Item | Status | Alasan |
|------|--------|--------|
| Storage infrastructure creation | **NOT RUN** | Plan only (File 14); requires Owner execution |
| Backup drive test | **NOT RUN** | Requires infrastructure first |
| Owner confirmations (U1–U10) | **NOT VERIFIED** | Belum diminta |
| Recruitment tracker completion | **NOT RUN** | Belum diisi Owner |
| Explicit authorization (X1) | **NOT RUN** | Gate not reached |
| OD-07 Scoring Rubric thresholds | **OWNER CLARIFICATION REQUIRED** | 8 items butuh keputusan Owner (lihat File 17) |
| K-09 formal decision record | **NOT RECORDED** | Awaiting Owner |

---

**Versi:** 1.0  
**Berdasarkan:** Owner amendment (recruitment vs formal interview distinction), P0-05-PREPARATION-REPORT.md §7–9, TASK.md §10.1.15, OD-07 D1–D14, K-09, G17, G19  
**Status:** Draft for Owner review — **NOT fieldwork authorization**  
**Tidak mengubah keputusan:** OD-07 D1–D14, K-09, OD-02, G17, G19