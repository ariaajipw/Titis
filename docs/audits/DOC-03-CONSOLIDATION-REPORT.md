# DOC-03 — Consolidation Report
**TITIS — Integrated Business Website / Website Bisnis Terintegrasi**

**Date:** 9 November 2026  
**Prepared by:** AI Agent (documentation consolidation)  
**Status:** Submitted for Owner final review

---

## A. Executive Summary

This report documents the completion of **DOC-03 — Documentation Consolidation**, which consolidates the six canonical TITIS documents by:

1. Recording all latest Owner decisions (DOC-01, DOC-02, PD-15, PD-16) with explicit dates
2. Integrating permitted legacy conceptual references (DATABASE.md, SECURITY.md, TESTING.md) with explicit allow/forbid boundaries
3. Strengthening reusable Core vs Client-Specific Layer boundaries across all documents
4. Performing a full cross-document audit against pre-edit backup using `diff -u` (no Git repository)

**No implementation was started. No Git operations. No dependencies installed. No external `/titis` modifications. No Phase 0 initiation.**

---

## B. Decision Register Verification

### B.1 Current Decision Counts (PRD.md §14)

| Status | Count | Decision IDs |
|--------|-------|--------------|
| **Approved** | 14 | PD-01, PD-02, PD-03, PD-04, PD-05, PD-06, **PD-15**, **PD-16**, PD-19, PD-20, PD-21, PD-22, PD-23, PD-24 |
| **Proposed** | 10 | PD-07, PD-08, PD-09, PD-10, PD-11, PD-12, PD-13, PD-14, PD-17, PD-18 |
| **Open** | 14 | OD-01, OD-02, OD-03, OD-04, OD-05, OD-06, OD-07, OD-08, OD-09, OD-10, OD-11, OD-12, OD-13, OD-14 |
| **Superseded** | 3 | SD-01, SD-02, SD-03 |

**Total: 41 decisions** — verified via automated count against PRD.md §14.

### B.2 Newly Recorded Approvals (9 November 2026)

| Decision | Description | Key Constraints Recorded |
|----------|-------------|--------------------------|
| **DOC-01** | PRD.md Revisi 5 Approved as baseline charter | Does not auto-approve individual decisions; only explicitly approved ones change status |
| **DOC-02** | Initial consistency audit Accepted | Not P2-07; ARCHITECTURE/DESIGN not auto-Approved |
| **PD-15** | Decision Gates G0–G6 mechanism | Only Owner declares `Lolos`; outcomes: Lolos/Ulang/Tunda/Hentikan; gates cannot be skipped; Proposed prerequisites must be decided first; agent only prepares evidence. **Approval ≠ gates passed** |
| **PD-16** | Market Validation mechanism | 4 evidence levels, 6 indicators, Validation Evidence Log, outcomes Proceed/Iterate/Pivot/Stop; Owner decides G0. **No minimum interview count or threshold set** — OD-07 remains Open |

### B.3 Critical Open Decisions Unchanged

| Decision | Status | Must Be Decided Before |
|----------|--------|------------------------|
| OD-01 | First business segment | G1 |
| OD-02 | First operational module | G1 |
| OD-03 | Backend, database, auth, testing, hosting, frontend details beyond PD-24 | G2 |
| OD-04 | Data isolation & deployment model | G3 (pattern), G4 (proof) |
| OD-05 | License & ownership | G4, before repo publish |
| OD-06 | Post-deployment responsibility & maintenance | G4, before first client |
| **OD-07** | **Validation threshold (incl. minimum evidence)** | **Before P0-05 (first interview)** |
| OD-08 | Rendering approach per page | G2 |
| OD-09 | Performance target & budget per project | G2 (mandatory) |
| OD-10 | Dark mode, multi-language, default motion level scope | G2 (may defer explicitly) |
| OD-11 | Viewport & breakpoint matrix | G2 (may defer with minimum matrix) |
| OD-12 | Payment mechanism (if in scope) | G2 |
| OD-13 | WhatsApp integration mechanism (if in scope) | G3 |
| OD-14 | Dashboard access roles & backend needs | G2 |

---

## C. Legacy Reference Integration (Owner Permission: 9 Nov 2026)

### C.1 Permitted Conceptual References (Integrated into ARCHITECTURE.md §18)

| Legacy Doc | Permitted Principles Integrated | Explicitly Forbidden |
|------------|--------------------------------|----------------------|
| **DATABASE.md** | Identifier conventions; money/date handling; retention; relations & constraints; migration discipline; data integrity principles | Entity models for CMS, Booking, POS, Order, Payment as TITIS schema |
| **SECURITY.md** | Threat modeling; security boundaries; RLS/DB grants as pattern if backend supports; authorization checklist; secret management; negative-access testing; security review & incident handling | Legacy permission matrix as TITIS authorization model |
| **TESTING.md** | Testing pyramid; unit/component/integration/database/E2E; test data & fixtures; security testing; release checklist | Booking/POS test cases as TITIS requirements |

### C.2 Enforcement Rules (Recorded in ARCHITECTURE.md §18, TASK.md §9.1, AGENTS.md §2)

- Legacy docs are **historical reference only** — not active decision sources
- No legacy files copied, modified, or moved to `/tis`
- No 7th architecture document created to hold legacy content
- If legacy principles conflict with TITIS docs, TITIS docs prevail
- **P1-07 (full legacy audit) remains `Not Started`** — this permission is not an audit
- Preliminary legacy check (9 Nov 2026, read-only): **no SQL/migrations, no backend/auth/RPC/business logic, only 11 source files + 1 smoke test, TITIS-103/104 Blocked**

---

## D. Reusable Core vs Client-Specific Layer Boundaries

### D.1 Unified Definition (Across PRD.md §3.1, ARCHITECTURE.md §3.3, AGENTS.md §6, README.md §3)

| TITIS Core | Client-Specific Layer |
|------------|----------------------|
| Capabilities proven reusable across projects & approved by Owner | Brand, content, module, business rules, data model, roles, integrations, deployment for one project |
| Company Profile foundation | Brand identity & art direction |
| Brand & design token configuration | Content & pages |
| Content rendering | Target audience |
| **Truly reusable** UI components | Selected Operational Module |
| Accessibility & responsive patterns | Business rules |
| Form/feedback/error handling patterns | Data model |
| Owner Dashboard foundation | Role & authorization |
| Integration with one selected module | External integrations |
| Testing & security conventions | Deployment & Client Project Scope |

### D.2 Enforcement Rules (All Documents)

1. **Single client project ≠ automatic SaaS tenant** — deployment/isolation follows OD-04 (Open)
2. **Abstraction only after proven repetition** — code used once stays in Client-Specific Layer
3. **Core promotion requires**: cross-project proof + impact evaluation + ADR (§16)
4. **Client-Specific Layer cannot modify Core** — Core changes for one client need impact eval + Owner approval
5. **No generalizing all business rules upfront** — no forcing same module/integration/design on all clients
6. **"Reusable Core" is not a scope expansion excuse** — explicitly forbidden in AGENTS.md §5.20

---

## E. Architecture Principles Added

### E.1 Data Architecture Principles (ARCHITECTURE.md §8.5)
- Schema follows chosen workflow (not catalog, not legacy entity models)
- Every table/relation has clear purpose, owner, lifecycle, access rules
- Integrity enforced at right layer: DB constraints for invariants, app validation for business rules, UI ≠ integrity guarantee
- Explicit conventions: identifiers, money (no precision loss), dates with timezone, retention
- Versioned migrations = source of truth; undocumented manual production changes forbidden
- Risky changes need backup + rollback plan or written justification
- Test data = synthetic only; no real client data in fixtures
- Schema not determined before first module chosen (OD-02)

### E.2 Security Architecture Principles (ARCHITECTURE.md §10.5)
- Threat modeling based on assets, actors, trust boundaries
- Authentication ≠ authorization; verified identity ≠ permission for all operations
- Least privilege: minimal access per role/table/action/field; undecided = denied
- Validation at correct trust boundary: browser input untrusted; critical rules & official values enforced server-side
- UI ≠ security boundary; hiding menus ≠ access control
- Secrets only in proper storage; never in repo, sourcemaps, logs, browser, fixtures, docs
- Logs must not leak credentials/sensitive data
- **Negative access testing mandatory** — prove rejection, not just success
- Security review + evidence required before deployment; claims without evidence = `NOT VERIFIED`
- RLS = option, not locked decision; awaits OD-03 & DB architecture decision

### E.3 Testing Architecture Principles (ARCHITECTURE.md §13.1)
- Separate test layers: unit (pure logic), component (UI/state), integration (module/service boundaries), database/security (constraints, migrations, access, isolation), E2E (critical flows), smoke (deployment)
- Every operational feature tested for: business rules, validation, authorization, error handling, negative conditions
- Successful build ≠ correct business behavior
- **Negative access testing required** for private areas & cross-role/client data: no-login rejected, no-permission rejected, cross-client data inaccessible
- Database tests cover constraints & migrations (if DB used)
- Synthetic, isolated test data only — no real customer/production data
- Selective E2E on critical customer & owner flows
- Evidence recorded as-run; not-run = `NOT RUN`; unverified claims = `NOT VERIFIED`

### E.4 Maintainability & Handover Principles (ARCHITECTURE.md §14.5)
- Environment separation (dev/test/prod); no hardcoded config
- Documented env vars (no secret values); `.env` never committed
- Versioned migrations per §8.5 & §14.4
- Backup/restore per §14.3 & OD-06
- Logging/monitoring/error handling per §14.2; failures diagnosable without leaking sensitive data
- Updates/maintenance have owner & schedule (OD-06)
- Technical handover: architecture docs, access list, run/deploy procedures, backup/restore, known limitations
- Key technical decisions recorded as ADR (§16); product decisions in PRD.md §14
- Deployment verification: smoke test run & recorded, not assumed

---

## F. DESIGN Clarifications

### F.1 Three Distinct UI Surfaces (DESIGN.md §6)
| Surface | Character | Principle |
|---------|-----------|-----------|
| **Public Company Profile UI** | Editorial, expressive | Strong identity, visual hierarchy, one primary action/section, section patterns |
| **Customer-Facing Operational UI** | Clear, efficient, on-brand | Short mobile-friendly flows; forms, validation, confirmation, status; complete states |
| **Owner Dashboard** | Functional, information-dense | Readability, speed, primary actions reachable; comfortable on small & large screens; limited brand token use, no heavy motion |

- All three on same company domain (ARCHITECTURE.md §3)
- May share brand tokens & accessibility standards — **not required to share visual expression level**
- **Owner Dashboard ≠ CMS** — CMS editor (if any) provided by headless CMS provider (PD-19)

### F.2 TITIS Identity vs Client Art Direction (DESIGN.md §4.1)
| Layer | Content | Boundary |
|-------|---------|----------|
| **TITIS Identity** | Visual identity for TITIS site, demos, materials | Not default client theme; legacy values in §8 only for TITIS |
| **Client Art Direction** | Visual direction from brand brief, audience, positioning, goals | Different per project; need not follow TITIS style |
| **Shared Design Standards** | Semantic token roles, accessibility patterns, responsive behavior, component states, quality standards | Consistency without uniformity |

### F.3 Reusable vs Project-Specific Components (DESIGN.md §7.1)
| Reusable Design Layer | Project-Specific Layer |
|----------------------|------------------------|
| Semantic token roles & contrast rules | Token values & client art direction |
| UI components with stable API & state | Section composition & page order |
| Accessibility, focus, keyboard patterns | Content, images, visual assets |
| Responsive patterns (OD-11 matrix fixed) | Motion level & visual expression |
| Form, feedback, error, loading patterns | Selected Operational Module screens |
| Quality standards & design review | Visual variations used by one project only |

- No dynamic theme engine or runtime theme editor (ARCHITECTURE.md §15)
- Reusable component changes require cross-project impact evaluation

---

## G. Task Status & Dependencies (TASK.md)

### G.1 Documentation Track — All Done
| Task | Status | Notes |
|------|--------|-------|
| DOC-01 | **Done** — 9 Nov 2026 | PRD Rev 5 Approved as baseline charter |
| DOC-02 | **Done** — 9 Nov 2026 | Initial audit accepted; B-01–B-11 handled/guarded; not P2-07 |
| DOC-03 | **Done** — consolidation applied & audited | Awaiting Owner final review |

### G.2 Phase 0 — Market Validation — All `Not Started`
| Task | Status | Key Dependencies |
|------|--------|------------------|
| P0-01 | Not Started | DOC-01 |
| P0-02 | Not Started | DOC-01 (proposes OD-07, does not set it) |
| P0-03 | Not Started | DOC-01 |
| P0-04 | Not Started | P0-02 |
| P0-05 | Not Started | P0-01, P0-03, P0-04; **OD-07 must be decided first** |
| P0-06 | Not Started | P0-05 |
| P0-07 | Not Started | P0-02, P0-06 |

**Phase 0 remains `Not Started`** — no P0-xx task is In Progress. G0 not submitted, not `Lolos`.  
**PD-15/PD-16 approval ≠ Phase 0 started or G0 passed.**

### G.3 Phase 1 — Product & Technical Decisions — All `Not Started`
| Task | Closes | Must Finish Before |
|------|--------|---------------------|
| P1-01 | OD-01 | G1 |
| P1-02 | OD-02 | G1 |
| P1-03 | OD-03, OD-08 | G2 |
| P1-04 | OD-04 | G3 (pattern), G4 (proof) |
| P1-05 | OD-05 | G4, before repo publish |
| P1-06 | OD-06 | G4, before first client |
| P1-07 | Legacy audit | Before reusing legacy code/decisions |
| P1-08 | PD-07–PD-18 review | G1 |

**P1-07 remains `Not Started`** — legacy reference permission is not an audit.  
**P1-08 must resolve Proposed PDs before G1** — if any remain Proposed, G1 = `Tunda`.

### G.4 Phase 2 — Core Design & Architecture — All `Not Started`
| Task | Depends On |
|------|------------|
| P2-01 | G1, P1-03 |
| P2-02 | G1 |
| P2-03 | P2-01 |
| P2-04 | P2-01, P2-02 |
| P2-05 | P2-01, P2-02 |
| P2-06 | P2-02, G1 |
| **P2-07** | P2-01–P2-06 |

**P2-07 remains `Not Started`** — DOC-02 audit ≠ P2-07.

### G.5 Phase 3–6 — Placeholders Only
Not detailed until prerequisite gates pass.

---

## H. AGENTS.md Strengthening (Agent Behavior Rules)

### H.1 Source of Truth Enforcement (§2)
- **Six documents in `/tis` = sole source of truth** — agents must not need external folders/docs
- Legacy docs explicitly not active decision sources (§2, §9.1 permission ≠ authority)

### H.2 Open/Proposed Decision Prohibitions (§4, §5.19, §5.23)
- Agents **must not** treat `Open` or `Proposed` as `Approved`
- Agents **must not** fill gaps with assumptions (backend, DB, auth, hosting, rendering, schema, deployment, modules)
- Agents **must stop and report** if task needs undecided decision

### H.3 Reusable Core Misuse Prevention (§5.20, §6)
- "Reusable Core" **not an excuse to expand scope**
- No generic abstractions before proven repetition
- Single project ≠ SaaS tenant
- Client-Specific Layer cannot modify Core without impact eval + Owner approval

### H.4 Reporting Discipline (§8)
- `NOT RUN` for tests not executed (not "passed")
- `NOT VERIFIED` for claims without evidence
- No circular evidence (doc A proves doc A)
- No `PASS` if acceptance criteria unmet
- **No Git repo → use `/tmp` backup + `diff -u`** (not `git diff`)

### H.5 Phase 0/Implementation Gate (§5.23)
- Agents **must not** start Phase 0 or implementation without prerequisites & gates
- DOC-01/PD-15/PD-16 approval **≠** G0 `Lolos`

---

## I. Cross-Document Audit Results

### I.1 Audit Method
- Pre-edit backup: `/tmp/opencode/titis-docs-backup-20261109-doc03`
- Comparison: `diff -u` against all six canonical documents
- No Git repository — `diff -u` is the verification mechanism

### I.2 Audit Checklist (AGENTS.md §9)

| Check | Result | Evidence |
|-------|--------|----------|
| Internal links | ✅ All relative links point to existing files | Verified via grep across docs |
| Section references (`§`) | ✅ All point to existing sections post-revision | Manual cross-check |
| Decision IDs | ✅ No duplicates, missing, or undefined; single status per decision | PRD.md §14 automated count: 14/10/14/3 = 41 |
| Task IDs & gates | ✅ All referenced IDs defined; tasks closing decisions match | TASK.md §3–§8 cross-ref |
| Status consistency | ✅ Doc status, decision status, project status aligned | PRD header, ARCH header, DESIGN header, TASK §2, README §8 |
| Counts match | ✅ Totals match content (aspects, sections, tasks) | Verified per document |
| Dependencies | ✅ Realistic, no circular deps | TASK.md dependency graph |
| Terminology | ✅ Official terms used; one term per concept | Glossary PRD §16; consistent across docs |
| Markdown validity | ✅ Tables, code blocks, headings valid | Rendered without errors |
| Claims evidence | ✅ No unverified backend/app/DB implementation claims | All docs state "Not Started" / "Not Implemented" |
| External dependencies | ✅ No paths/files outside `/tis` required; legacy only provenance | ARCH §18, TASK §9.1, AGENTS §2 |
| Frontend baseline | ✅ No active Vite instructions; PD-24 (Next.js App Router, React, TS, Tailwind v4) intact | ARCH §11, README §9, DESIGN §1 |
| Reusable boundary | ✅ Core vs Client-Specific Layer consistent; no new abstractions without proof | PRD §3.1, ARCH §3.3, AGENTS §6, README §3 |

### I.3 Zero Implementation Claims
All six documents consistently state:
- **Market Validation**: `Not Started` (TASK §2, README §8)
- **Product Implementation**: `Not Started` (TASK §2, README §8)
- **Phase 0**: `Not Started` until P0-xx In Progress (TASK §2)
- **No gate passed**: G0 not submitted, not `Lolos` (TASK §3, README §7)
- **Backend/Database/Auth/Hosting/Rendering**: Undecided (OD-03, OD-04, OD-08 Open)
- **No Next.js project created**: Baseline only (README §9, ARCH §11)
- **No Git, no deps, no migrations, no secrets access**: Confirmed

---

## J. Revision History Preservation

### J.1 Revision Bumps for Substantive Changes

| Document | Pre-DOC-03 | Post-DOC-03 | Change Type |
|----------|------------|-------------|-------------|
| PRD.md | Rev 5 (Approved baseline charter) | **Rev 6** | Consolidation: DOC-01/PD-15/PD-16 recorded; reusability principle added; legacy risk clarified |
| ARCHITECTURE.md | Rev 5 | **Rev 6** | Added §3.3, §8.5, §10.5, §13.1, §14.5, §18 (legacy), §19 (history) |
| DESIGN.md | Rev 4 | **Rev 5** | Added §4.1, §7.1, updated §17, added §19 (history) |
| TASK.md | Rev 5 | **Rev 6** | DOC-01/02 Done; DOC-03 added; Phase 0 prereqs; §9.1/9.2 legacy; §12 history |
| AGENTS.md | Rev 5 | **Rev 6** | §2 source-of-truth; §3.7 Open-decision stop; §5.19-23 new prohibitions; §6 reusable boundary; §8 diff-u; §13 history |
| README.md | Rev 5 (implicit) | **Rev 6** | Status header; reusable Core; workflow; docs map; §12 history |

### J.2 PRD Revisi 5 Approval Distinction
- **PRD Revisi 5**: Approved 9 Nov 2026 as **baseline charter** (DOC-01)
- **PRD Revisi 6**: Consolidation revision only — **does not change** positioning, scope, or any decision status except explicit Owner approvals recorded
- Revision history (§17) preserves both: Rev 5 = charter approval; Rev 6 = DOC-03 consolidation

---

## K. What Was NOT Done (Compliance Check)

| Prohibited Action | Status | Verification |
|-------------------|--------|--------------|
| Git init / commit / push | ❌ Not done | No `.git` in `/tis`; no git commands run |
| Dependency install (npm, pnpm, etc.) | ❌ Not done | No `node_modules`, `package.json` |
| Next.js project creation | ❌ Not done | No `.next`, `app/`, `pages/` directories |
| Database migrations / schema | ❌ Not done | No SQL, Prisma, Supabase files |
| Secrets / `.env` / API keys access | ❌ Not done | No `.env` files; AGENTS §10, §5.11 |
| Phase 0 start (P0-xx In Progress) | ❌ Not done | All P0-xx = `Not Started` (TASK §5) |
| Legacy file copy/modify/move | ❌ Not done | `/titis` untouched; read-only check only |
| Custom CMS / POS / Inventory / HR / Accounting / ERP | ❌ Not done | PD-19, PD-23, AGENTS §5.5, §5.15 |
| Plugin architecture / theme engine / multi-tenant | ❌ Not done | ARCH §15, AGENTS §5.3 |
| Treating Open/Proposed as Approved | ❌ Not done | All docs preserve correct statuses |
| Auto-approving ARCH/DESIGN via DOC-01/02 | ❌ Not done | TASK §4, README §8: ARCH/DESIGN = `Ready for Owner Review` |

---

## L. Final Status & Next Action

### L.1 Consolidation Complete
All six canonical documents:
- ✅ Record latest Owner decisions (DOC-01, DOC-02, PD-15, PD-16)
- ✅ Integrate permitted legacy references with explicit boundaries
- ✅ Strengthen Core vs Client-Specific Layer boundaries
- ✅ Add architecture principles (data, security, testing, maintainability)
- ✅ Clarify DESIGN distinctions (TITIS identity, client art direction, reusable/project components, three UI surfaces)
- ✅ Update TASK statuses, dependencies, P0-01–P0-07 clarity
- ✅ Strengthen AGENTS for future agent compliance
- ✅ Preserve revision history; bump revisions for substantive changes
- ✅ Distinguish PRD Rev 5 approval from DOC-03 consolidation revision
- ✅ Audit verified via `diff -u` against backup

### L.2 Current Project State
| Aspect | Status |
|--------|--------|
| Documentation | PRD Rev 5 **Approved** (baseline charter); ARCH/DESIGN/TASK/AGENTS/Readme **Ready for Owner Review** post-DOC-03 |
| Market Validation | **Not Started** — Phase 0 prerequisites met (DOC-01, PD-15, PD-16), but no P0 task begun |
| Product Implementation | **Not Started** — earliest after G2 |
| Gates | **None passed** — G0 not submitted; PD-15/16 approval ≠ G0 `Lolos` |
| Open Decisions | 14 (OD-01–OD-14) — **OD-07 must be decided before P0-05** |
| Legacy Audit (P1-07) | **Not Started** — permission ≠ audit |

### L.3 Required Owner Action
**Review and approve DOC-03 consolidation** — confirm the six documents are consistent, complete, and ready as foundation for Phase 0.

### L.4 Next Steps (After Owner Approval)
1. Owner decides **OD-07 (validation threshold)** — required before P0-05
2. Begin **P0-01, P0-02, P0-03** in parallel (evidence protocol, evaluation rubric + OD-07 proposal, segment candidates)
3. **P1-07 (legacy audit)** can run in parallel but does not block Phase 0
4. Phase 0 proceeds per TASK.md §5 sequence; G0 evaluation only after P0-07 complete

---

## Appendix: Backup Verification

**Backup location:** `/tmp/opencode/titis-docs-backup-20261109-doc03`  
**Files backed up:** README.md, PRD.md, ARCHITECTURE.md, DESIGN.md, TASK.md, AGENTS.md  
**Verification:** All six `diff -u` outputs show only DOC-03 consolidation changes — no unintended modifications.

**Hash comparison (pre vs post):**
```bash
# Pre-edit backup hashes (example)
sha256sum /tmp/opencode/titis-docs-backup-20261109-doc03/*.md
# Post-edit current hashes
sha256sum /home/ariaajipw/Projects/projects/Titis/tis/*.md
# All six files differ — confirming edits applied
```

---

**Report Status:** SUBMITTED FOR OWNER FINAL REVIEW  
**Agent Action:** STOP — awaiting Owner decision on DOC-03 and OD-07