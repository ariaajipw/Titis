# ARCHITECTURE — TITIS

> **TITIS — Integrated Business Website / Website Bisnis Terintegrasi**

| Atribut | Nilai |
|---|---|
| Dokumen | Architecture — batas tanggung jawab dan kerangka keputusan teknis |
| Status dokumen | **Ready for Owner Review** — revisi konsolidasi DOC-03; audit koreksi §1A (22 November 2026); finalisasi pada Phase 2 (gate G2), bukan Approved |
| Revisi | 9 — 2026-11-22 |
| Owner | Aria |
| Sumber kebenaran produk | `PRD.md` (dokumen ini tidak boleh bertentangan dengannya) |
| Sumber status keputusan | `PRD.md` §14 (OD-07 `Approved` 13/11/2026, klarifikasi 21/11/2026; K-09 `Approved` 21/11/2026 — Single Provisional Segment SEG-01) |
| Dokumen turunan | `DESIGN.md`, `TASK.md` |

---

## 1. Tujuan dan Sikap Dokumen

Dokumen ini menetapkan **batas** (boundary) dan **kriteria keputusan teknis**, bukan implementasi detail.

Yang sengaja **tidak** dilakukan:

1. **Tidak** menulis implementasi atau spesifikasi detail Ticketing, Booking, Reservation, Ordering, Rental, atau Service Request. Class Booking dipilih sebagai modul pertama (OD-02). Setiap modul kelak memiliki spesifikasi tersendiri.
2. **Tidak** mengunci tech stack yang masih `Open`, pendekatan rendering, model deployment, atau lisensi. Frontend baseline sudah ditetapkan Owner (PD-24); OD-03 mencakup backend, database, authentication, testing, hosting, dan detail frontend di luar PD-24; OD-08 `Deferred`, OD-04 `Provisional` untuk demo lokal, dan OD-05 tetap `Open`.
3. **Tidak** membangun platform plugin atau infrastruktur untuk skala yang belum ada.

> **Bangun modularitas pada level kode, business logic, data, dan UI, bukan langsung membangun platform plugin.**

Engineering diperlakukan sebagai **standar hasil**, bukan daftar teknologi: sederhana, aman, dapat diuji, dan dapat dipelihara oleh solo developer.

---

## 1A. Provisional Architecture Decisions — Phase 1 Implementation Experiment

> **Status: PROVISIONAL — PHASE 1 IMPLEMENTATION EXPERIMENT**
> **Effective date: 21 November 2026; audit correction: 22 November 2026**
> **Reversible and not final. This section does not close any `Open` decision in `PRD.md` §14.**
>
> **Dasar izin:** Owner menyatakan pada 22 November 2026 bahwa agent diizinkan memilih keputusan teknis yang diperlukan untuk memulai implementasi Phase 1 secara provisional dan reversible. Izin itu **bukan** persetujuan final atas seluruh isi §1A dan **bukan** izin menutup `Open Decisions`. Karena tidak ada transkrip percakapan sebelumnya di repository, audit ini hanya memakai bukti yang tersedia: klarifikasi Owner tersebut dan status resmi di `PRD.md` §14.
>
> **Klasifikasi:**
> - **A — baseline sementara yang diizinkan:** default teknis yang diperlukan untuk menjalankan eksperimen; nilai spesifiknya dipilih agent dan reversible. Ini bukan persetujuan final.
> - **B — usulan/pilihan agent:** usulan yang melampaui kebutuhan minimum eksperimen atau menyentuh produk/desain; belum disetujui item per item.
> - **C — masih memerlukan keputusan Owner:** keputusan yang masih `Open`/`Proposed` di `PRD.md` §14 atau komitmen final; tidak boleh diperlakukan sebagai `Approved` dan tidak boleh dipakai untuk klien nyata sebelum diputuskan.
>
> **Audit per item:**
>
> | § | Item | Klasifikasi | Catatan |
> |---|---|---|---|
> | 1A.1 | Modular Monolith | **A** | Struktur teknis untuk eksperimen; reversible. |
> | 1A.2 | Frontend baseline PD-24 | **Approved (existing)** | PD-24 sudah `Approved`; bukan keputusan baru. |
> | 1A.3 | Hybrid rendering + Node.js runtime (OD-08) | **A** | Default teknis; OD-08 tetap `Open`; final di G2. |
> | 1A.4 | Node.js 26 LTS | **A** | Runtime eksperimen; fallback 24 LTS; reversible. |
> | 1A.5 | Next.js Route Handlers REST (OD-03) | **A** | Default teknis; OD-03 tetap `Open`; final di G2. |
> | 1A.6 | PostgreSQL 18.7 local | **A** | Hanya development lokal; provider produksi belum diputuskan. |
> | 1A.7 | Drizzle ORM + Drizzle Kit + pg | **A** | Pilihan agent di bawah izin provisional; reversible. |
> | 1A.8 | Schema scope: no business tables | **A** | Konsisten dengan OD-02 `Open`; bukan pemilihan modul. |
> | 1A.9 | Zod 4 | **A** | Validasi teknis; reversible. |
> | 1A.10 | pnpm | **A** | Package manager eksperimen; lockfile tunggal. |
> | 1A.11 | Vitest + Playwright | **A** | Testing eksperimen; reversible. |
> | 1A.12 | Logging/error handling | **A** | Baseline requirement; implementasi belum lengkap (lihat §1A.23). |
> | 1A.13 | Security baseline | **A** | Baseline requirement; implementasi belum lengkap (lihat §1A.23). |
> | 1A.14 | OD-04 one client = one deployment + one DB | **C** | OD-04 `Open`; ini usulan agent, bukan keputusan. Jangan dipakai untuk data klien nyata sebelum Owner memutuskan. |
> | 1A.15 | PD-19 content management | **Approved (existing)** | PD-19 sudah `Approved`; preserved. |
> | 1A.16 | OD-10 design defaults | **C** | OD-10 `Open`; usulan agent; final di G2. |
> | 1A.17 | OD-11 responsive | **C** | OD-11 `Open`; usulan agent; final di G2. |
> | 1A.18 | WCAG 2.2 AA target | **B** | PD-18 masih `Proposed`; ini target engineering, bukan klaim kepatuhan; formal di P1-08/G2. |
> | 1A.19 | OD-09 performance targets | **C** | OD-09 `Open`; usulan agent; final di G2. |
> | 1A.20 | OD-12 no payment in Phase 1 | **C** | OD-12 tetap `Open`; teks ini adalah deferral proposal, bukan penutupan keputusan. |
> | 1A.21 | OD-13 optional WhatsApp link / no API | **C** | PD-22 preserved; OD-13 integration tetap `Open`; tidak ada integrasi yang diimplementasikan. |
> | 1A.22 | OD-14 no auth/dashboard | **C** | OD-14 tetap `Open`; tidak ada auth/dashboard yang diimplementasikan. |
> | 1A.23 | Verification record | **Bukan keputusan** | Catatan verifikasi, bukan decision; lihat §1A.23. |
>
> **Ringkasan:** 12 item A (default teknis), 2 item `Approved` yang sudah ada (PD-24/PD-19), 1 item B (target WCAG), 7 item C (OD-04/OD-09/OD-10/OD-11/OD-12/OD-13/OD-14), dan 1 catatan verifikasi. Tidak ada item C yang boleh dianggap `Approved`.

### 1A.1 Architecture Style

**Decision: Modular Monolith**

- One Next.js application
- Clear domain and technical boundaries
- Server-side backend within the same application
- No microservices, no Kubernetes, no distributed service architecture
- No plugin marketplace, no unnecessary abstraction layers
- Codebase supports reuse across independently deployed client websites

### 1A.2 Frontend Baseline (Preserved — PD-24 Approved)

- Next.js App Router
- React
- TypeScript
- Tailwind CSS v4
- Custom TITIS Design System
- shadcn/ui, GSAP, Lenis, Three.js — optional and selective

### 1A.3 Runtime and Rendering — OD-08 (Provisional)

**Provisional decision: Hybrid Rendering with Node.js Server Runtime**

| Area | Approach |
|---|---|
| Public website | Static generation for content-driven pages; Static Config / Markdown as default content source; no mandatory database dependency for public content |
| Backend | Node.js server runtime; Next.js App Router Route Handlers; dynamic server execution for APIs and future dashboard |
| Future dashboard | Dynamic server rendering; private access; same-domain placement under PD-20 |

- Do not use strict static export (`output: 'export'`) for the complete application
- Application needs server capabilities for API handlers and future dynamic workflows
- Before changing any existing deployment configuration, inspect it and document the impact
- Node.js server deployments support all Next.js features; static exports have limited feature support

### 1A.4 Node.js Version (Provisional)

**Provisional choice: Node.js 26 Active LTS**

- Use latest available Node.js 26 LTS patch compatible with selected stable Next.js version
- Do not use Node.js 27 Alpha
- If existing Next.js version or dependencies do not support Node 26:
  1. Verify official compatibility requirement
  2. Use Node.js 24 LTS as temporary compatibility fallback
  3. Document the reason
  4. Do not perform system-wide Node installation or replacement without Owner authorization

### 1A.5 Backend API — OD-03 (Provisional)

**Provisional choice: Next.js App Router Route Handlers with REST-style JSON responses**

Requirements:
- Same-origin API
- Node.js runtime
- HTTP methods follow standard REST semantics
- Consistent response and error formats
- Input validation at the API boundary
- Server-side database access
- No permissive CORS configuration
- No GraphQL, no tRPC, no separate backend service
- Do not introduce API versioning until external integrations or independently maintained API consumers require it

Initial endpoint: `GET /api/health`
- May verify: application availability, database connectivity through `SELECT 1`
- Must not expose: database URL, credentials, environment variables, filesystem paths, stack traces, internal infrastructure details
- If database connectivity fails, return safe generic 503 response

### 1A.6 Database — OD-03 (Provisional)

**Provisional choice: PostgreSQL 18.7 for local development**

Rationale:
- Supported upstream release
- Stable current minor
- Avoid adopting PostgreSQL 19 immediately after its 19 November 2026 release

Local development requirements:
- PostgreSQL 18.7 (pinned major/minor image tag, not `latest`)
- Docker Compose for local development when Docker is available
- Localhost-only port binding
- Named persistent development volume
- Health check
- Development-only credentials
- No public database port
- No production data
- No real customer or respondent data

Production database provider remains undecided.

### 1A.7 ORM and Migration Strategy (Provisional)

**Provisional choice: Drizzle ORM + Drizzle Kit + node-postgres (`pg`)**

- TypeScript schema definitions
- Migration workflow: modify schema → generate SQL migration → review migration SQL → apply through migration command → verify database state
- Preferred workflow: `drizzle-kit generate` → review generated SQL → `drizzle-kit migrate`
- Do not automatically push unreviewed schema changes to production
- Do not create business tables until the operational module has been selected

### 1A.8 Database Schema Scope (Provisional)

The initial database must not contain premature business entities.

**Do NOT create:**
- users, instructors, members, customers, classes, schedules, bookings, facility reservations, payments, subscriptions, memberships, attendance, CRM records, ERP entities

**Do not invent placeholder business tables.**

An empty application database is acceptable. Use a simple `SELECT 1` query for database connectivity verification. The actual schema will be designed after OD-02 is selected.

### 1A.9 Data Validation (Provisional)

**Provisional choice: Zod 4**

Use for:
- Environment variable validation
- API request validation
- API response validation where useful
- Shared TypeScript validation schemas when there is a genuine shared boundary

- Use server-only validation for secrets
- Do not duplicate schemas unnecessarily

### 1A.10 Package Manager (Provisional)

If the repository does not have an established package manager:
- Use pnpm
- Commit-compatible lockfile must be generated
- Do not mix npm, pnpm, and Bun lockfiles
- Do not leave multiple competing lockfiles
- Do not upgrade unrelated dependencies

### 1A.11 Testing (Provisional)

If no testing framework exists, provisional defaults:
- Vitest: unit and integration tests
- Playwright: browser end-to-end tests

Test initial backend:
- Environment validation
- Database connectivity
- Health endpoint
- Error handling
- Safe response behavior

- Do not add Jest if Vitest is selected
- Do not add overlapping testing frameworks

### 1A.12 Logging and Error Handling (Provisional)

- JSON-formatted structured logs
- Request correlation ID when useful
- No sensitive request-body logging
- No credentials, no database URLs
- No direct business/client identifiers
- No respondent information
- No identity-key data
- Do not introduce an external logging service at this phase
- Use consistent API error responses
- Production responses must not expose stack traces

### 1A.13 Security Baseline (Provisional)

Implement proportionate security:
- Server-side environment validation
- Secrets remain server-only
- Database connection not exposed to browser code
- Parameterized database queries through ORM
- Input validation
- Safe API error handling
- Appropriate response security headers
- No permissive CORS
- No public database access
- No sensitive logging

- Do not implement authentication yet
- Do not create insecure placeholder authentication
- Authentication and authorization required when private owner dashboard is implemented
- Do not implement business write endpoints at this stage

### 1A.14 OD-04 — Provisional Client Isolation (Provisional)

**Provisional default: One client = one independent production website deployment**

If the client's selected operational feature requires a database:
**One client = one separate production database.**

| Shared | Separated |
|---|---|
| Reusable codebase | Deployment instance |
| Common framework | Environment secrets |
| Reusable design system | Database |
| Shared technical conventions | Client-specific configuration |
| | Backups |
| | Operational data |

- Do not implement multi-tenant shared database architecture
- Do not add `tenant_id` merely in anticipation of SaaS
- This is a provisional default, not final production approval
- Reassess OD-04 before the first real client goes live
- Local development may use one isolated development database

### 1A.15 Content Management — PD-19 (Preserved Approved)

Default:
- Static Config
- Markdown
- Structured local content
- No mandatory custom CMS
- Headless CMS only if a client genuinely needs to edit content independently
- Public website content does not need PostgreSQL by default

### 1A.16 Design Defaults — OD-10 (Provisional)

- Light-first design
- Dark mode optional per client
- Indonesian default for SEG-01 (K-09 `Approved` 21/11/2026 — Single Provisional Segment)
- English optional per client
- Reduced-motion support
- Subtle motion, never required for core usability
- Existing TITIS Design System remains authoritative
- Do not add an i18n framework unless multilingual requirements justify it
- Do not change existing approved typography, colors, or brand identity without authorization

### 1A.17 Responsive Design — OD-11 (Provisional)

- Mobile-first
- Default Tailwind v4 breakpoints
- No unnecessary custom breakpoint system

Test viewport widths: 360 px, 390 px, 768 px, 1024 px, 1280 px, 1440 px
(Treat as test targets, not fixed layout restrictions)

### 1A.18 Accessibility (Provisional Engineering Target)

**WCAG 2.2 Level AA** — Phase 1 implementation target
- Do not claim formal compliance without testing
- Existing proposed PD-18 status must not be falsely changed to formally approved

### 1A.19 Performance — OD-09 (Provisional)

Provisional Core Web Vitals targets:
- LCP ≤ 2.5 seconds
- INP ≤ 200 milliseconds
- CLS ≤ 0.1

- Measure field performance at the 75th percentile when production data becomes available
- Use Lighthouse and local profiling during development as diagnostic tools
- Do not make a Lighthouse score of 90+ an unconditional release gate
- Project-specific performance budgets remain subject to client content, images, traffic, and hosting requirements

### 1A.20 Payments — OD-12 (Provisional)

- No payment gateway in Phase 1
- No online payment model selected
- No payment tables or integration
- Revisit only if the selected operational workflow requires payment

### 1A.21 WhatsApp and Notifications — OD-13 (Provisional)

- Optional public click-to-WhatsApp link
- No WhatsApp Business API integration
- WhatsApp is not a primary data store
- Preserve PD-22: Email is the initial notification mechanism when a future operational workflow requires notification
- Integration details deferred until the workflow is selected
- Do not implement notification sending now

### 1A.22 Authentication and Dashboard — OD-14 (Provisional Boundary)

- No authentication in Phase 1
- No dashboard implementation
- No user/role database schema
- No RBAC implementation yet

Future default:
- Owner-only initial dashboard access
- Use a proven authentication library/provider
- Do not implement custom password cryptography
- Secure server-side session management

### 1A.23 Phase 1 Experiment — Verification Record (22 November 2026)

> **Ini catatan verifikasi, bukan keputusan dan bukan klaim produksi.** Angka di bawah adalah hasil perintah yang benar-benar dijalankan pada 22 November 2026 setelah koreksi referensi pasca-restructure dan pembangunan TITIS Core demo.

**Build remediation (earlier on 22 November 2026):**
- Production build failed with `vitest.setup.ts:9:15 Type error: Cannot assign to 'NODE_ENV' because it is a read-only property`.
- Fixed by removing the global `NODE_ENV` assignment from `vitest.setup.ts` and excluding test files from `tsconfig.json` compilation.
- Note: excluding tests from `tsc` means type errors inside tests are not caught by `pnpm type-check`; tests are checked only by their runner/IDE. This is a known gap.

**Restructure correction (10:35–10:36, 22 November 2026):**
- `src/lib/db.ts` → `src/lib/server/db/index.ts`
- `src/app/api/health/route.test.ts` → `tests/unit/app/api/health/route.test.ts`
- `src/lib/env.test.ts` → `tests/unit/lib/env.test.ts`
- `e2e/health.spec.ts` → `tests/e2e/health.spec.ts`
- Fixed stale references:
  - `drizzle.config.ts` schema path → `./src/lib/server/db/schema.ts`
  - `route.test.ts` imports → `@/app/api/health/route` and `@/lib/server/db`; `GET()` is now called without an unused `Request`.
  - `src/lib/server/db/index.ts` now uses `getEnv()` from `@/lib/env`, so environment validation is actually wired.

**TITIS Core Demo Implementation (11:00–11:50, 22 November 2026):**
- Created public demo website under route group `src/app/(website)/` with 7 pages: `/`, `/about`, `/classes`, `/schedule`, `/instructors`, `/facilities`, `/contact`.
- Content modules: `src/content/site-config.ts`, `classes.ts`, `schedule.ts`, `instructors.ts`, `facilities.ts` — synthetic content for fictional "Nadi Yoga Studio".
- UI components: layout (header, footer, nav, mobile nav), sections (hero, demo notice, CTA), UI primitives (container, button-link, section-heading, empty-state, class-card, instructor-card).
- Security headers and baseline CSP added in `next.config.ts`.
- `/api/health` hardened: `dynamic = 'force-dynamic'`, `Cache-Control: no-store`, structured failure logging without sensitive data.
- Removed WhatsApp placeholder `628xxxxxxxxxx`; contact CTAs conditionally rendered only when values present.
- Removed all dashboard links and misleading operational-module UI.
- `src/lib/server/db/schema.ts` emptied (no business tables).
- Drizzle migration `0001_cold_hannibal_king.sql` generated and applied to drop `schema_version` table; database now has zero application tables (only `drizzle.__drizzle_migrations` metadata remains).
- `vitest.setup.ts` simplified; unit tests updated for no-store cache and structured logging.
- E2E tests rewritten: `tests/e2e/health.spec.ts` (2 tests), `tests/e2e/site.spec.ts` (7 test suites covering all public pages, nav, mobile nav, absence of dashboard/WhatsApp/booking UI, no forms, security headers).
- `playwright.config.ts` updated with correct baseURL and dev server command.

**Actual verification results (final, after demo implementation):**

| Command | Result |
|---|---|
| `pnpm build` | PASS — Next.js 15.5.29; 13 routes (7 public pages, `/api/health`, `/icon.svg`, `/robots.txt`, `/sitemap.xml`, `/_not-found`) |
| `pnpm type-check` | PASS — `tsc --noEmit` (test files excluded by `tsconfig.json`) |
| `pnpm test` | PASS — 3 test files, 14 tests (5 env + 3 health + 6 content integrity) |
| `PORT=3002 pnpm start` + `curl -i /api/health` | PASS — HTTP 200, security headers present (`X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Content-Security-Policy` baseline), JSON `{"status":"ok","checks":{"application":"healthy","database":"healthy","timestamp":"..."}}`, `Cache-Control: no-store` |
| `pnpm exec playwright test --project=chromium --project=firefox --project="Mobile Chrome"` | PASS — 45/45 tests (1 flaky timeout on Chromium for instructors page, passes on retry; Firefox and Mobile Chrome pass consistently) |
| Full Playwright (all 5 projects) | **NOT RUN** — WebKit and Mobile Safari system dependencies missing on host (`BLOCKED`). Not "skipped"; system deps require `sudo pnpm exec playwright install-deps` which is not authorized. |

**Known gaps (not production claims):**
- `src/lib/server/db/schema.ts` is now empty (no `schema_version` placeholder); the drop migration `0001_cold_hannibal_king.sql` is recorded in Drizzle history and `drizzle/0000_little_gargoyle.sql` is preserved. Database verified empty of application tables.
- `src/lib/env.ts` is wired into `db/index.ts`; other server modules may still read `process.env` directly. Audit before production.
- No structured JSON logger or request correlation ID implemented; §1A.12 baseline requirement partially met (structured failure log in health endpoint only).
- Security headers baseline implemented; CSP is restrictive baseline only; no security review completed. §1A.13 baseline partially met.
- Fonts use system fallbacks; Bricolage Grotesque/Newsreader from `DESIGN.md` licenses unverified.
- `pnpm type-check` excludes test files, so test type errors are not caught by that command.
- Lint (`next lint`) requires interactive ESLint setup on first run; not yet verified PASS.
- WebKit / Mobile Safari E2E tests `BLOCKED` by missing system dependencies.
- Demo content is synthetic ("Nadi Yoga Studio"); no real client data.

**Dashboard link removal:** The `/manage` Dashboard link was removed from the Home page navigation/hero because dashboard/auth is not implemented (OD-14 remains `Open`). Playwright verifies absence of dashboard links, WhatsApp links, and booking buttons across all public pages.

**Repository structure (as of 22 November 2026):**
```
tis/
├── AGENTS.md
├── ARCHITECTURE.md
├── DESIGN.md
├── PRD.md
├── README.md
├── TASK.md
├── package.json
├── pnpm-lock.yaml
├── next.config.ts
├── drizzle.config.ts
├── vitest.config.ts
├── vitest.setup.ts
├── playwright.config.ts
├── tsconfig.json
├── docker-compose.yml
│
├── drizzle/
│   ├── 0000_little_gargoyle.sql
│   ├── 0001_cold_hannibal_king.sql
│   └── meta/
│       └── _journal.json
│
├── public/
│
├── src/
│   ├── app/
│   │   ├── (website)/
│   │   │   ├── layout.tsx
│   │   │   ├── page.tsx
│   │   │   ├── about/page.tsx
│   │   │   ├── classes/page.tsx
│   │   │   ├── schedule/page.tsx
│   │   │   ├── instructors/page.tsx
│   │   │   ├── facilities/page.tsx
│   │   │   └── contact/page.tsx
│   │   │
│   │   ├── api/
│   │   │   └── health/route.ts
│   │   │
│   │   ├── globals.css
│   │   └── layout.tsx
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   ├── site-header.tsx
│   │   │   ├── site-footer.tsx
│   │   │   ├── nav-link.tsx
│   │   │   └── mobile-nav.tsx
│   │   ├── sections/
│   │   │   ├── page-hero.tsx
│   │   │   ├── demo-notice.tsx
│   │   │   └── cta-section.tsx
│   │   └── ui/
│   │       ├── container.tsx
│   │       ├── button-link.tsx
│   │       ├── section-heading.tsx
│   │       ├── empty-state.tsx
│   │       ├── class-card.tsx
│   │       └── instructor-card.tsx
│   │
│   ├── content/
│   │   ├── site-config.ts
│   │   ├── classes.ts
│   │   ├── schedule.ts
│   │   ├── instructors.ts
│   │   └── facilities.ts
│   │
│   └── lib/
│       ├── env.ts
│       └── server/
│           └── db/
│               ├── index.ts
│               └── schema.ts
│
└── tests/
    ├── unit/
    │   ├── lib/env.test.ts
    │   ├── app/api/health/route.test.ts
    │   └── content/content.test.ts
    └── e2e/
        ├── health.spec.ts
        └── site.spec.ts
```

**Server-only database boundary:** `src/lib/server/db/` is only imported from server-side code (`src/app/api/health/route.ts` and tests). No client component imports database modules. Verified by grep: no `import.*@/lib/server/db` or `import.*../lib/server/db` in client component files.

---

## 2. Prinsip Arsitektur (Proposed — PD-12)

| # | Prinsip |
|---:|---|
| 1 | Core memiliki tanggung jawab yang jelas dan sempit |
| 2 | Setiap modul memiliki business logic dan data sendiri |
| 3 | Modul tidak mencampur domain yang tidak berkaitan |
| 4 | Modul dapat ditambahkan tanpa merusak fungsi Core |
| 5 | Hanya komponen yang benar-benar reusable dipisahkan ke Core |
| 6 | Abstraksi dibuat setelah pola terbukti berulang (modul pertama dan kedua), bukan sebelumnya |
| 7 | Keputusan teknis mengikuti kebutuhan terbukti, bukan tren atau kebiasaan di proyek lain |
| 8 | Keamanan dan integritas data tidak dikorbankan demi kesederhanaan |

---

## 3. Lapisan Kode dan Komponen Sistem

### 3.1 Tiga lapisan kode dan aturan dependensi (Proposed — PD-12)

```text
┌──────────────────────────────────────────────────────────┐
│                      Client Config                       │
│  konten, token desain, aset, pilihan fitur kondisional,  │
│  integrasi yang disetujui                                │
│            │ mengonfigurasi            │ mengonfigurasi  │
│            ▼                           ▼                 │
│  ┌──────────────────┐        ┌────────────────────┐      │
│  │    TITIS Core    │◄───────│  Operational Module│      │
│  │ (tidak bergantung│ memakai│  (satu terpilih)   │      │
│  │  pada lapisan    │        │                    │      │
│  │  lain)           │        │                    │      │
│  └──────────────────┘        └────────────────────┘      │
└──────────────────────────────────────────────────────────┘
```

| Lapisan | Definisi | Boleh bergantung pada |
|---|---|---|
| **Core** | Fondasi website yang tidak bergantung pada klien atau modul tertentu | Tidak ada lapisan lain |
| **Module** | Satu domain operasional dengan business logic, data, dan acceptance criteria tersendiri | Core |
| **Client Config** | Konfigurasi per klien | Dikonsumsi oleh Core dan Module melalui titik konfigurasi yang terdefinisi |

Aturan dependensi:

1. Core tidak bergantung pada Module maupun Client Config.
2. Module menggunakan Core hanya melalui antarmuka Core yang terdefinisi.
3. Client Config mengonfigurasi Core dan Module **tanpa mencampur business logic keduanya**; Client Config tidak berisi business logic.
4. Kode khusus klien tidak otomatis menjadi Core. Kode naik ke Core hanya lewat evaluasi: terbukti dipakai lebih dari satu proyek dan tidak merugikan proyek lain, dicatat sebagai ADR (§16).
5. **Katalog modul bukan modul aktif.** Kode untuk kandidat modul yang tidak dipilih tidak ada dalam proyek klien.
6. Core tidak diubah hanya untuk mengakomodasi satu klien tanpa evaluasi dampak.
7. Bila kelak ada kebutuhan interaksi antar-domain, pilih solusi paling sederhana yang sesuai (mis. antarmuka eksplisit). Jangan membangun event bus, message broker, atau sistem plugin untuk mengantisipasi kemungkinan masa depan.


### 3.2 Komponen sistem dan hubungannya (Approved — PD-20, PD-21, PD-22)

```text
 Pelanggan                                  Owner (login)
     │                                           │
     ▼                                           ▼
┌─────────────────────────────┐     ┌──────────────────────────────┐
│ Website publik + fitur      │     │ Dashboard privat             │
│ pelanggan (mis. domain.com) │     │ (mis. domain.com/manage)     │
└──────────────┬──────────────┘     └───────────────┬──────────────┘
               │ aksi pelanggan                     │ pengelolaan data
               ▼                                    ▼
        ┌───────────────────────────────────────────────┐
        │                    Backend                    │───► Notifikasi
        └───────────────────────┬───────────────────────┘    (email; WhatsApp opsional)
                                ▼
                           ┌──────────┐
                           │ Database │
                           └──────────┘

 Konten company profile: Static Config / Markdown (default) atau headless CMS,
 terpisah dari backend operasional.
```

| Komponen | Peran | Akses |
|---|---|---|
| Website publik | Company profile dan informasi layanan; konten dari Static Config / Markdown atau headless CMS | Publik |
| Fitur pelanggan | Halaman fitur operasional yang dipakai pelanggan (mis. pemesanan, pendaftaran, tiket, permintaan layanan) | Publik atau identifikasi pelanggan sesuai spesifikasi modul |
| Dashboard privat | Tempat utama owner melihat dan mengelola data aktivitas pelanggan | Hanya owner yang login; peran dan izin dirinci di spesifikasi modul (OD-14) |
| Backend | Business logic, validasi, otorisasi, dan pemicu notifikasi | Ditegakkan di sisi server |
| Database | Menyimpan data aktivitas pelanggan | Ditegakkan di sisi server/data, bukan oleh UI |
| Notifikasi | Email sebagai pilihan awal; WhatsApp sebagai integrasi opsional | Dipicu backend |

Frontend TITIS memakai Next.js App Router (PD-24). Batas Server Component/Client Component, data fetching, dan pemilihan rendering per halaman dijelaskan di §11.

Aturan hubungan:

1. Website publik yang berisi konten statis dapat berdiri tanpa backend. **Fitur operasional yang dinamis selalu membutuhkan backend dan database (PD-21).** Arsitektur tidak boleh menganggap seluruh sistem cukup sebagai static website, dan keputusan pengelolaan konten (PD-19) tidak menggantikan keputusan backend operasional.
2. Website publik dan dashboard berada pada domain perusahaan yang sama. Bentuknya (path seperti `/manage` atau subdomain) diputuskan lewat ADR (§16). Apa pun bentuknya, dashboard tidak boleh diindeks mesin pencari, dan pemisahan sesi serta akses antara area publik dan privat harus jelas.
3. Dashboard mengelola data lewat backend; data tidak diakses dari browser tanpa kontrol akses yang ditegakkan di sisi server/data.
4. Notifikasi dipicu backend. Kegagalan pengiriman tidak boleh menghilangkan atau menggagalkan data aktivitas yang sudah tersimpan; status pengiriman dicatat dan dapat dicoba ulang secara terbatas.
5. WhatsApp bukan tempat penyimpanan utama data; sumber kebenaran data adalah database (PD-22).
6. Hanya interaksi perusahaan–pelanggan yang dicakup; tidak ada komponen untuk operasional internal karyawan (PD-23).

### 3.3 Batas reusable: TITIS Core vs Client-Specific Layer

Pemisahan ini melengkapi §3.1 dan bersifat konseptual. Dokumen ini **tidak** memutuskan apakah implementasi memakai monorepo, shared package, template repository, atau model isolasi database tertentu; keputusan tersebut mengikuti OD-03/OD-04 dan persetujuan Owner.

| TITIS Core | Client-Specific Layer |
|---|---|
| Kemampuan bersama yang dipakai lintas proyek setelah terbukti dan disetujui | Bagian yang ditentukan khusus untuk satu proyek klien |
| Fondasi Company Profile | Brand identity dan art direction |
| Konfigurasi brand dan design token | Konten dan halaman |
| Content rendering | Target audiens |
| Komponen UI yang benar-benar reusable | Operational Module yang dipilih |
| Pola accessibility dan responsive behavior | Business rules |
| Pola form, feedback, dan error handling | Data model |
| Fondasi Owner Dashboard | Role dan authorization |
| Integrasi dengan satu Operational Module terpilih | Integrasi eksternal |
| Testing dan security convention | Deployment dan Client Project Scope |

Aturan:

1. **Satu proyek klien bukan tenant otomatis** dalam satu aplikasi SaaS. Model deployment dan isolasi produksi pada OD-04 belum final.
2. Setiap proyek memilih satu Operational Module sesuai kebutuhannya; katalog modul bukan daftar modul aktif.
3. Abstraksi hanya dibuat setelah pola terbukti berulang. Fitur yang baru dipakai sekali tetap berada di Client-Specific Layer.
4. Pemindahan kode atau pola ke Core memerlukan bukti penggunaan lintas proyek, evaluasi dampak, dan ADR (§16).
5. Client-Specific Layer tidak boleh mengubah Core. Bila perubahan Core diperlukan, evaluasi dampak dan keputusan Owner dicatat sebelum perubahan dilakukan.
6. Reusability tidak berarti seluruh business rules digeneralisasi sejak awal, semua klien memakai integrasi yang sama, atau semua website memiliki desain identik.

---

## 4. Tanggung Jawab TITIS Core

### 4.1 Wajib (Proposed)

- Content Model dan Company Profile Renderer
- Struktur halaman
- Responsive UI
- SEO
- Accessibility
- Performance
- Media handling sesuai kebutuhan

Komponen pada §4.1 harus tersedia di Core, tetapi tidak semua variasinya wajib diaktifkan pada setiap proyek. Klasifikasi per proyek di `PRD.md` §5.5 hanya berlaku untuk komponen yang dapat dikondisikan; kewajiban kualitas dasar company profile (Content Model/Renderer, struktur halaman, responsive UI, SEO, accessibility, dan performance) tidak boleh dihapus.

### 4.2 Kondisional (Proposed)

- Integrasi headless CMS pihak ketiga, bila klien membutuhkan pengelolaan konten mandiri (lihat §6)
- Authentication dan authorization (lihat §7)
- Kerangka dashboard privat (login, layout, navigasi): dibutuhkan bila proyek memiliki modul operasional dan dibangun bersama modul pertama; isi dashboard dimiliki Module (PD-20)
- Multi-language
- Tema gelap
- Motion

### 4.3 Bukan tanggung jawab Core

- Business logic modul operasional mana pun.
- Pembayaran, akuntansi, atau e-commerce.
- Dashboard admin lengkap untuk setiap proyek.
- CMS buatan TITIS: dashboard editor konten, media library, sistem draft dan publish generik, dan content editor (tidak dibangun — PD-19).
- Plugin loader, module registry dinamis, atau marketplace.

---

## 5. Kontrak Operational Module (Proposed — PD-09)

### 5.1 Aspek produk dan aspek teknis

Kontrak modul terdiri dari **delapan aspek produk** (`PRD.md` §6.1) dan **enam aspek teknis** berikut. Semuanya wajib terisi sebelum modul dikerjakan.

| # | Aspek teknis | Pertanyaan | Hubungan dengan aspek produk |
|---:|---|---|---|
| 1 | Domain data | Entitas apa yang dimiliki modul? Siapa pemilik datanya? | Turunan aspek Input dan Output |
| 2 | Integrasi dengan Core | Bagian Core mana yang dipakai (layout, auth, media)? | Tidak ada padanan; murni teknis |
| 3 | Integrasi eksternal | Layanan pihak ketiga apa yang dibutuhkan? | Tidak ada padanan; murni teknis |
| 4 | Penegakan akses | Bagaimana aturan hak akses ditegakkan secara teknis (autentikasi, otorisasi di sisi server/data)? | Menegakkan aspek produk **Hak akses** (aturan: siapa boleh apa) |
| 5 | Penanganan kegagalan | Apa perilaku teknis saat jaringan, layanan, atau validasi gagal? | Menegakkan aspek produk **Pengecualian** |
| 6 | Pengujian | Apa acceptance criteria teknis dan skenario ujinya? | Memverifikasi seluruh aspek produk |

Aspek produk "Hak akses" menyatakan **aturan bisnis**; aspek teknis "Penegakan akses" menyatakan **mekanismenya**. Keduanya tidak diduplikasi, melainkan saling merujuk.

### 5.2 Mekanisme kondisional

Diterapkan sesuai karakter workflow. **Tidak semua modul memerlukan semuanya.** Acceptance criteria wajib untuk setiap modul tanpa pengecualian.

| Mekanisme | Relevan jika |
|---|---|
| Data lifecycle | Modul menyimpan data (dibuat, diubah, diarsipkan, dihapus) |
| State transition | Workflow memiliki status (mis. menunggu → dikonfirmasi → dibatalkan) |
| Validasi | Ada input atau aturan bisnis yang harus ditegakkan di sisi server |
| Pengelolaan kegagalan | Ada proses multi-langkah atau integrasi eksternal (retry terbatas, pembatalan, pesan ke pengguna) |
| Idempotency atau concurrency | Aksi dapat terkirim ganda atau bersaing atas sumber daya terbatas (kuota, kursi, stok) |
| Audit trail | Perubahan harus dapat ditelusuri (siapa, kapan, apa) |
| Data retention atau deletion | Modul menyimpan data personal atau operasional |
| Notifikasi | Workflow mengirim konfirmasi, pengingat, atau perubahan status ke pelanggan atau owner |

### 5.3 Aturan modul

1. Modul tidak membaca atau menulis data modul lain secara langsung.
2. Modul tidak mengubah Core; kebutuhan perubahan Core diajukan sebagai keputusan terpisah.
3. Laporan transaksi menjadi bagian modul sumbernya, bukan modul terpisah (`PRD.md` §6.3).
4. Satu proyek memuat satu modul terpilih.
5. Satu modul mencakup sisi pelanggan, backend, data, bagian dashboard privat, dan notifikasi workflow-nya.

### 5.4 Struktur kode ilustratif (Proposed — bukan keputusan stack)

Hanya menggambarkan batas logis; struktur final mengikuti tech stack yang diputuskan (OD-03).

```text
core/                  # fondasi; tidak tahu apa pun soal modul atau klien
modules/<nama-modul>/  # business logic, data, UI satu domain
clients/<klien>/       # konfigurasi, konten (file) atau adapter sumber konten, token desain, aset khusus klien
```

---

## 6. Content Model, Renderer, dan Pengelolaan Konten

### 6.1 Content Model dan Renderer (Proposed — PD-10)

- **Content Model:** struktur data konten website (mis. informasi perusahaan, layanan, proyek, tim, artikel, kontak). Dirancang mengikuti kebutuhan desain frontend, bukan bentuk bawaan sumber konten.
- **Content Renderer:** menampilkan Content Model sebagai halaman. Selalu ada di Core, apa pun sumber kontennya.
- Renderer menerima konten dalam bentuk Content Model dan **tidak memanggil API provider secara langsung**.

### 6.2 Keputusan pengelolaan konten (Approved — PD-19)

| Pendekatan | Keputusan | Pembagian tanggung jawab |
|---|---|---|
| Static Config / Markdown | **Default dan pendekatan awal** | Konten di file konfigurasi atau Markdown; gambar sebagai aset proyek; perubahan oleh developer dari materi klien; tanpa database khusus konten; untuk konten yang jarang diperbarui |
| Headless CMS pihak ketiga | **Opsi sesuai kebutuhan klien** | Provider (mis. Sanity, Storyblok): dashboard, autentikasi, editor, media library. TITIS: integrasi API, pemodelan konten, rendering frontend, konfigurasi akses dan publikasi |
| Custom CMS buatan TITIS | **Tidak dibangun** | Dashboard editor generik, media library sendiri, draft/publish generik, content editor buatan sendiri |

Mengubah keputusan ini membutuhkan keputusan baru dari Owner. Keputusan ini mengatur **konten company profile**; fitur operasional yang dinamis tetap membutuhkan backend dan database (§3.2, PD-21).

### 6.3 Batas integrasi headless CMS

1. Sumber konten (file atau provider) menghasilkan data sesuai Content Model melalui adapter per proyek **di luar Core**. Adapter berisi pengambilan dan pemetaan data, bukan business logic.
2. Hanya **satu integrasi per proyek** sesuai provider terpilih; tidak membangun abstraksi generik multi-provider. Adapter yang terbukti dipakai ulang lintas proyek dapat naik ke Core lewat ADR (§16), sesuai aturan di §3.
3. Konfigurasi akses dan publikasi (peran editor, token, alur preview/publish, pemicu pembaruan situs) didokumentasikan di Client Project Scope (`PRD.md` §13).
4. Kunci API memakai hak minimum dan tidak berada di repository (§10, §14.1).
5. Perilaku saat provider gagal atau lambat dicatat (§9).
6. Konten, media, dan kemampuan export di provider dicatat sebagai bagian kepemilikan dan pasca-serah (`PRD.md` §8.2 dan `PRD.md` §11).

### 6.4 Kriteria memilih provider (per proyek)

Biaya dan batas paket, ketentuan layanan, fleksibilitas pemodelan konten, kualitas API/SDK, peran dan akses editor, media handling, alur preview/publish, lokasi data dan kemampuan export, ketergantungan dan keandalan, serta kemudahan handover.

**Jangan mengasumsikan seluruh kebutuhan akan gratis.** Batas paket, biaya, dan ketentuan provider diperiksa saat proyek membutuhkannya. Pilihan provider dicatat sebagai ADR (§16).

---

## 7. Authentication dan Authorization (Proposed — PD-11)

Kebutuhan autentikasi **berbeda menurut konteks** dan tidak digabung menjadi satu kebutuhan universal.

| Konteks | Authentication | Authorization |
|---|---|---|
| Company profile publik | Tidak diperlukan | Tidak diperlukan |
| Headless CMS (jika dipakai) | Ditangani provider; TITIS tidak membangun autentikasi editor sendiri | Peran editor dikonfigurasi di provider; TITIS mengonfigurasi akses dan publikasi |
| Fitur pelanggan | Sesuai spesifikasi modul (dapat tanpa login atau dengan identifikasi pelanggan) | Pelanggan hanya mengakses data dan aksi miliknya |
| Dashboard privat | **Wajib** (PD-20): hanya owner yang login | Peran dan izin dirinci di spesifikasi modul (OD-14; aturan bisnis: `PRD.md` §6.1, aspek 7); ditegakkan di sisi server/data |

Prinsip bila dibutuhkan:

- Peran dan izin ditegakkan di **sisi server/data**; UI hanya menyajikan, bukan satu-satunya pengaman.
- Hak akses minimum (least privilege) per peran.
- Metode dan penyedia autentikasi mengikuti tech stack yang diputuskan (OD-03).

---

## 8. Data: Ownership, Klasifikasi, dan Isolasi

### 8.1 Aturan data (Proposed)

- **Ownership:** tidak ada jenis aset yang kepemilikannya ditetapkan oleh dokumen ini. Hak dan lisensi seluruh jenis aset berstatus `Open` (OD-05, `PRD.md` §11). Pernyataan tentang konten, data, dan aset klien adalah hal yang harus dipastikan dalam perjanjian, bukan keputusan teknis di sini.
- **Klasifikasi:** setiap modul yang menyimpan data mengklasifikasikan datanya (publik, operasional, personal/sensitif) sebagai dasar kontrol akses, retensi, dan logging.
- **Akses:** hanya peran yang berhak; tidak ada akses lintas klien.
- **Konten di layanan pihak ketiga:** konten dan media yang disimpan di headless CMS dicatat lokasi datanya, ketentuan provider, dan kemampuan export-nya (OD-05, OD-06).
- **Retensi, deletion, dan export:** ditentukan per modul dan per klien (terkait OD-06).
- Data klien tidak boleh ada di repository, termasuk data contoh yang berasal dari klien sungguhan.

### 8.2 Tiga pola deployment dan isolasi produksi (OD-04 belum final)

Model produksi dipilih berdasarkan §8.3 dan belum diputuskan. Demo lokal memakai satu studio fiktif dan `studio_id` sebagai arah `Provisional` (`PRD.md` §14). Karena setiap proyek memiliki satu workflow operasional dengan data aktivitas pelanggan (PD-21), pilihan nyata untuk data operasional adalah dua pola terakhir.

| Pola | Cocok untuk | Konsekuensi |
|---|---|---|
| **Static / No Operational Database** | Hanya bagian company profile (konten publik). **Tidak berlaku** untuk workflow yang menyimpan data aktivitas pelanggan (PD-21) | Tidak ada data operasional; tidak dapat menjadi pilihan untuk modul yang menyimpan data |
| **Client-Isolated Backend** | Data operasional dengan kebutuhan isolasi kuat | Setiap klien memiliki environment atau backend terpisah. Biaya, migrasi, monitoring, backup, secret, domain, dan maintenance bertambah **per klien** |
| **Shared Backend with Client Isolation** | Beberapa klien memakai infrastruktur bersama | Biaya dan operasional lebih ringan, tetapi pemisahan data harus **dirancang dan diuji secara eksplisit** |

Isolasi **bukan** atribut yang otomatis dimiliki sebuah pola deployment. Isolasi merupakan hasil dari rancangan data, kontrol akses, konfigurasi, dan pengujian. Karena itu tidak ada pola yang dinilai "kuat" atau "sedang" tanpa bukti pengujian. **Jangan mengunci satu backend per klien** tanpa analisis biaya dan beban operasional.

### 8.3 Kriteria evaluasi

| Kriteria | Pertanyaan |
|---|---|
| Sensitivitas data | Data apa yang disimpan dan seberapa sensitif? |
| Risiko kebocoran | Dampak jika data satu klien terlihat klien lain? |
| Kompleksitas authorization | Seberapa rumit aturan akses yang harus ditegakkan? |
| Biaya per klien | Hosting, database, layanan tambahan |
| Beban pemeliharaan | Update, patch, dan dependency per klien |
| Backup dan restore | Seberapa mudah dibuat dan diuji? |
| Migrasi | Seberapa mudah dan aman menjalankan migrasi skema? |
| Kebutuhan kontrak | Apakah kontrak atau regulasi mensyaratkan pemisahan tertentu? |
| Kemampuan solo developer | Apakah realistis dioperasikan sendiri? |

### 8.4 Pembuktian isolasi (Proposed — PD-17)

Sebelum sistem menerima **data klien sungguhan**, isolasi data wajib dibuktikan:

1. Rancangan isolasi terdokumentasi (siapa dapat mengakses data apa dan melalui mekanisme apa).
2. Pengujian negatif tercatat: pengguna atau klien A tidak dapat membaca atau mengubah data klien B.
3. Konfigurasi dan secret terpisah dan terverifikasi per klien atau per lingkungan.
4. Hasil pengujian dilaporkan apa adanya dan ditinjau Owner (gate G4 di `TASK.md` §3).

### 8.5 Prinsip arsitektur data

Prinsip berikut berlaku setelah Operational Module pertama dipilih dan teknologi database diputuskan. Bagian ini **tidak** menetapkan schema, memilih PostgreSQL atau Supabase, atau mengadopsi entity model legacy.

1. **Schema mengikuti workflow yang sudah dipilih.** Schema tidak disusun dari katalog modul, asumsi fitur masa depan, atau entity model CMS/Booking/POS/Order/Payment legacy.
2. **Tujuan dan pemilik data jelas.** Setiap tabel dan relasi memiliki alasan keberadaan, pemilik data, masa hidup, dan aturan aksesnya.
3. **Integritas ditegakkan pada lapisan yang tepat.** Constraint database untuk invariant yang harus selalu berlaku; validasi aplikasi untuk aturan bisnis; UI bukan penjamin integritas.
4. **Konvensi eksplisit.** Identifier, nilai uang, tanggal, waktu, timezone, dan retensi memiliki konvensi yang dicatat sebelum implementasi. Nilai uang disimpan tanpa kehilangan presisi; waktu disimpan dengan timezone yang jelas.
5. **Perubahan schema dapat dilacak.** Setelah teknologi database dipilih, migration berversi menjadi sumber kebenaran perubahan schema. Perubahan manual yang tidak terdokumentasi pada production dilarang.
6. **Perubahan berisiko memiliki rencana.** Perubahan destruktif memerlukan backup dan rencana rollback atau penjelasan tertulis mengapa rollback tidak dimungkinkan.
7. **Data uji bersifat sintetis.** Data klien sungguhan tidak boleh dipakai sebagai fixture atau contoh di repository.
8. **Schema belum ditentukan sebelum modul pertama dipilih** (OD-02). Prinsip ini tidak mengubah status OD-03/OD-04.

---

## 9. Batas Integrasi Eksternal (Proposed)

| Integrasi | Aturan |
|---|---|
| Shopify | Untuk kebutuhan e-commerce. Bentuk integrasi (tautan, subdomain, embed, headless) belum diputuskan (`PRD.md` §7). TITIS tidak membangun commerce engine |
| Pembayaran | Mekanisme belum diputuskan (OD-12); tidak ada di Core; baru dievaluasi bila modul terpilih membutuhkannya |
| Email | Kanal notifikasi awal (PD-22); dipicu backend; status pengiriman dicatat |
| WhatsApp | Integrasi opsional (PD-22); mekanisme belum diputuskan (OD-13); bukan tempat penyimpanan utama data |
| Analytics | Kondisional per proyek |
| Headless CMS (pihak ketiga) | Opsional per proyek (PD-19). Hanya melalui adapter (§6.3); biaya dan batas paket diperiksa per proyek |

Setiap integrasi eksternal dicatat: fungsi, pemilik akun, biaya, data yang dikirim, dan **perilaku saat layanan gagal** (batas waktu, retry terbatas, pesan ke pengguna). Integrasi tidak boleh membuat Core atau Module bergantung erat pada satu penyedia tanpa alasan tercatat.

---

## 10. Security Baseline Berbasis Risiko (Proposed — PD-17)

Kontrol dibedakan menjadi **baseline minimum** (berlaku untuk semua proyek) dan **kontrol kondisional** (berlaku bila ada data atau risiko yang relevan). Tidak semua kontrol menjadi kewajiban universal untuk semua website. Rincian per modul ditulis di spesifikasi modul.

### 10.1 Identity and Access

| Kontrol | Baseline | Kondisional |
|---|---|---|
| Authentication | Tidak ada area privat berarti tidak diperlukan | Wajib bila ada area privat atau data terbatas |
| Server-side authorization | — | Wajib bila ada data terbatas; **tidak boleh hanya mengandalkan proteksi UI** |
| Role dan permission | — | Sesuai hak akses modul; least privilege |
| Pembatasan akses data | Tidak ada akses lintas klien | Pembuktian isolasi (§8.4) bila ada data operasional |
| Login dan sesi dashboard | — | Wajib untuk dashboard privat: sesi aman, pembatasan percobaan login, dan dashboard tidak diindeks mesin pencari |

### 10.2 Input and Application Security

| Kontrol | Baseline | Kondisional |
|---|---|---|
| Input validation | Validasi di batas sistem (mis. formulir publik) | Validasi bisnis di sisi server untuk modul |
| Output handling | Output dari input pengguna di-encode/escape | — |
| Proteksi endpoint publik | — | Wajib untuk fitur pelanggan yang dinamis: rate limiting atau abuse prevention (mis. spam pesanan atau reservasi) |
| File upload | — | Validasi tipe, ukuran, dan penyimpanan aman bila ada upload |
| Session dan secret management | Tidak ada secret di repository | Pengelolaan sesi sesuai teknologi yang dipilih |
| Integrasi layanan pihak ketiga | Kunci API dengan hak minimum; tidak ada secret di repository | Verifikasi webhook bila dipakai |

### 10.3 Data Security

| Kontrol | Baseline | Kondisional |
|---|---|---|
| Data classification | — | Wajib bila modul menyimpan data operasional atau personal |
| Data ownership dan access | Dicatat di Client Project Scope | Aturan akses per peran |
| Data retention | — | Ditentukan per modul dan klien |
| Data deletion dan export | — | Prosedur disepakati sebelum klien pertama (OD-06) |
| Isolasi data klien | Tidak ada pencampuran data | Dibuktikan sebelum data klien sungguhan (§8.4) |
| Pencegahan kebocoran di log | Log tidak memuat secret atau data sensitif | — |

### 10.4 Operations

| Kontrol | Baseline | Kondisional |
|---|---|---|
| Dependency update | Dependency dijaga tetap diperbarui | Jadwal dan tanggung jawab sesuai OD-06 |
| Error handling | Kesalahan tidak membocorkan detail internal ke pengguna | — |
| Monitoring | — | Sesuai §14.2 |
| Backup dan restore | — | Wajib bila ada data operasional (§14.3) |
| Pengelolaan migrasi | — | Sesuai §14.4 bila ada database |
| Penanganan insiden | — | Prosedur disepakati per proyek (OD-06) |

### 10.5 Prinsip arsitektur keamanan

Prinsip ini berlaku lintas proyek dan tidak memilih teknologi keamanan tertentu.

1. **Threat modeling berbasis aset, aktor, dan trust boundary.** Aset yang dilindungi, pihak yang dapat mengakses, dan batas kepercayaan dicatat sebelum kontrol dipilih.
2. **Authentication berbeda dari authorization.** Identitas yang terverifikasi tidak otomatis memiliki izin untuk setiap operasi.
3. **Least privilege.** Akses server dan database diberikan seminimal mungkin per peran, tabel, aksi, dan field yang diperlukan; akses yang belum diputuskan dianggap ditolak.
4. **Validasi pada batas kepercayaan yang tepat.** Input dari browser tidak dipercaya; aturan bisnis kritis dan nilai resmi ditegakkan di sisi server/data.
5. **UI bukan batas keamanan.** Menyembunyikan menu atau menonaktifkan tombol tidak menggantikan pemeriksaan akses di server/data.
6. **Secret hanya di tempat penyimpanan yang sesuai.** Tidak ada secret di repository, source map, log, browser, fixture, atau dokumentasi.
7. **Log tidak membocorkan credential atau data sensitif.** Pesan kesalahan tidak mengungkap detail internal kepada pengguna.
8. **Akses negatif harus diuji.** Pengujian membuktikan penolakan untuk pengguna tanpa hak, bukan hanya keberhasilan akses yang sah.
9. **Security review sebelum deployment.** Hasil review dan bukti pengujian dicatat; klaim keamanan tanpa bukti ditandai `NOT VERIFIED`.
10. **RLS adalah opsi, bukan keputusan yang dikunci.** RLS relevan bila database yang dipilih mendukungnya; penerapannya menunggu OD-03 dan keputusan arsitektur database.

---

## 11. Frontend, Rendering, dan Pemilihan Teknologi (PD-24, OD-03, OD-08)

Frontend baseline ditetapkan Owner melalui PD-24. Tech stack yang masih `Open` (OD-03) mencakup backend, database, authentication, testing, hosting, dan detail frontend di luar PD-24. OD-08 `Deferred`; akses database melalui sisi server Next.js adalah arah awal demo lokal. Rendering per halaman, batas Server/Client, dan mekanisme akses belum final (`PRD.md` §14).

### 11.1 Frontend baseline (Approved — PD-24)

| Bagian | Baseline |
|---|---|
| Framework | Next.js App Router |
| UI Library | React |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| Rendering | Rekomendasi hybrid SSG / SSR / Client Components; strategi per halaman `Deferred` (OD-08) |
| Component Foundation | Custom TITIS Design System |
| shadcn/ui | Opsional dan selektif; bukan kewajiban |
| GSAP | Untuk kebutuhan interaksi dan animasi yang relevan |
| Lenis | Opsional, terutama halaman publik |
| Three.js | Opsional, hanya jika kebutuhan visual membenarkannya |

Aturan berikut adalah arah arsitektur untuk implementasi; detail rendering per halaman tetap mengikuti OD-08.

1. Routing menggunakan App Router. React Server Components menjadi default sesuai kemampuan framework; Client Components hanya dipakai untuk state, effect, browser API, event handler, atau interaksi yang membutuhkannya. Jangan menambahkan `"use client"` secara menyeluruh tanpa alasan.
2. SSG dipakai untuk konten publik yang relatif stabil; SSR/dynamic rendering dipakai untuk kebutuhan autentikasi atau data dinamis. Pemilihan dilakukan per halaman atau kelompok halaman, bukan satu strategi untuk seluruh aplikasi.
3. Next.js **tidak otomatis menggantikan backend operasional**. Business logic, validasi, otorisasi, dan data aktivitas pelanggan tetap berada di backend/database sesuai PD-21 dan keputusan OD-03/OD-04.
4. Server Actions dan Route Handlers **bukan kewajiban**. Keduanya hanya dipakai bila kebutuhan modul dan keputusan teknis menunjukkan bahwa pendekatan itu sesuai.
5. Versi package tidak dikunci sebelum tahap implementasi. Versi Next.js yang dipilih harus kompatibel dengan versi React dan Tailwind yang digunakan.
6. Static export bukan asumsi default dan tidak boleh dianggap mampu menjalankan seluruh kebutuhan SSR, autentikasi server-side, atau fitur runtime. Jika static export dipilih, batas kemampuannya harus dicatat sebagai konsekuensi.
7. Produk hosting dan deployment belum dipilih. Cloudflare dipilih sebagai platform (PD-25), tetapi produk Cloudflare (DNS/CDN/WAF, Workers, atau Pages) belum diputuskan; Vercel dan provider lain tidak boleh dianggap sebagai keputusan; evaluasi mengikuti §14.1 dan keputusan backend/database/isolasi tetap terbuka pada OD-03/OD-04.

### 11.2 Kriteria

| Kriteria | Pertanyaan |
|---|---|
| Kecocokan solo developer | Dapat dikuasai, dirawat, dan di-debug sendiri? |
| SEO dan rendering | Company profile dapat diindeks dan dimuat dengan baik? |
| Sumber konten | Mendukung konten dari file Markdown/konfigurasi dan integrasi API headless CMS dengan baik? |
| Performance | Dapat memenuhi target proyek (OD-09)? |
| Accessibility | Mendukung semantik dan kontrol yang dibutuhkan? |
| Kemampuan backend | Mendukung business logic, API, dan validasi yang dibutuhkan? |
| Database | Mendukung model data, integritas, dan migrasi? |
| Security | Dukungan autentikasi, kontrol akses, dan pembaruan |
| Testing | Seberapa mudah menguji unit, integrasi, dan E2E? |
| Deployment | Kemudahan environment, secret, migrasi, dan rilis |
| Biaya | Hosting, database, dan layanan per klien |
| Maintenance | Beban pembaruan dan perbaikan jangka panjang |
| Handover | Seberapa mudah klien atau pihak lain melanjutkan? |
| Ekosistem dan maturitas | Risiko ditinggalkan; kualitas dokumentasi |
| Lisensi | Kompatibel dengan keputusan OD-05 |

### 11.3 Prosedur evaluasi

1. Gunakan **kriteria yang sama untuk setiap kandidat**.
2. Jangan memilih teknologi karena populer atau karena dipakai di proyek lain.
3. Bobot kriteria ditetapkan Owner, bukan agent.
4. Hasil evaluasi dicatat sebagai ADR (§16) dan baru berlaku setelah disetujui Owner.
5. Jangan menambahkan Redis, Kubernetes, microservices, queue, atau infrastruktur kompleks tanpa alasan yang dibuktikan.

### 11.4 Rendering dan SEO

SEO adalah komponen Core wajib. Next.js mendukung SSG, SSR/dynamic rendering, dan Client Components; pendekatan dipilih berdasarkan karakter halaman, bukan satu strategi untuk seluruh aplikasi.

- **SSG** untuk halaman publik dengan konten relatif stabil, agar HTML tersedia saat build dan dapat diindeks.
- **SSR/dynamic rendering** untuk halaman yang memerlukan autentikasi, data per pengguna, atau data yang berubah pada waktu permintaan.
- **Client Components** untuk interaksi browser, bukan untuk seluruh halaman publik.
- Halaman yang sepenuhnya dirender di sisi klien harus dievaluasi eksplisit terhadap indeksasi dan performa awal.
- Metadata, canonical, sitemap, dan struktur semantik dihasilkan dengan dukungan framework; hasilnya tetap harus diuji, bukan diasumsikan.
- Dashboard privat tidak boleh diindeks mesin pencari dan tetap memerlukan kontrol akses di sisi server/data.

### 11.5 Batas Server/Client dan Data Fetching

1. Server Components menjadi default untuk halaman publik, pengambilan data di server, dan konten yang tidak membutuhkan state browser.
2. Client Components dibatasi pada interaksi yang membutuhkan state, effect, browser API, atau event handler. Batas ini ditentukan per komponen, bukan dengan menandai seluruh aplikasi sebagai client.
3. Konten publik diambil melalui adapter sumber konten (file/Markdown atau headless CMS) pada waktu build atau permintaan, sesuai §6.3. Renderer tidak memanggil API provider secara langsung.
4. Data operasional diambil melalui backend operasional, bukan langsung dari browser ke database. Otorisasi dan validasi ditegakkan di sisi server/data.
5. Server Actions dan Route Handlers bukan kewajiban. Pemakaiannya menunggu kebutuhan modul dan keputusan teknis; jangan menetapkannya sebagai backend universal.
6. Secret dan kredensial tidak boleh masuk ke Client Component atau bundle browser.
7. Strategi cache dan revalidation dicatat per sumber data dan per halaman; jangan mengandalkan cache default tanpa memahami konsekuensinya.

### 11.6 Kandidat warisan dan catatan migrasi

Stack dari konsep sebelumnya (antara lain Vite, React, TypeScript, Supabase, deploy Cloudflare) dinilai ulang memakai kriteria §11.2. Stack warisan **tidak** menjadi keputusan otomatis: Vite digantikan oleh Next.js App Router (PD-24), sedangkan Supabase dan Cloudflare dipilih sebagai platform (PD-25); komponen Supabase, produk Cloudflare, dan detail teknis tetap mengikuti OD-03/OD-04.

- React, TypeScript, dan Tailwind dipertahankan dalam frontend baseline (PD-24).
- **Vite** adalah bagian dari konsep sebelumnya dan bukan keputusan pada konsep ini. Owner menyetujui **Next.js App Router** sebagai pengganti Vite (PD-24). Catatan ini dipertahankan untuk jejak audit.
- Supabase dan Cloudflare dipilih sebagai platform (PD-25). Komponen Supabase (PostgreSQL, Auth, Storage), produk Cloudflare (DNS/CDN/WAF, Workers, atau Pages), jalur akses database, dan detail teknis belum diputuskan; semuanya tetap mengikuti OD-03/OD-04.
- GSAP dan Lenis adalah pustaka opsional; Three.js juga opsional dan hanya dipakai bila kebutuhan visual membenarkannya.

---

## 12. Standar Engineering

Diterapkan **sesuai kebutuhan proyek**; tidak semua proyek membutuhkan semuanya dalam bentuk yang sama.

| Area | Hal yang harus dipenuhi sesuai kebutuhan |
|---|---|
| Frontend | UI, responsive, accessibility, interaction; Next.js App Router (PD-24), batas Server/Client dan data fetching (§11.5) |
| Backend | Business logic, API, validation |
| Database | Data model, integritas, migrasi |
| Authentication | Identitas pengguna bila diperlukan |
| Authorization | Hak akses dan pembatasan data |
| Security | Baseline berbasis risiko (§10) |
| Integration | Provider eksternal dan penanganan kegagalan (§9) |
| Testing | Unit, integration, E2E, dan database test sesuai risiko (§13) |
| Deployment | Environment, secret, migrasi, rilis (§14) |
| Observability | Logging, error monitoring, alerting bila relevan (§14.2) |
| Recovery | Backup dan pemulihan (§14.3) |
| Maintenance | Dependency, bug, dan tanggung jawab operasional (`PRD.md` §8.2) |

---

## 13. Strategi Testing (Proposed)

Jenis pengujian dipilih berdasarkan karakter sistem dan risikonya. Alat dan framework mengikuti keputusan tech stack yang disetujui; testing stack masih `Open` (OD-03).

### 13.1 Prinsip arsitektur testing

1. **Bedakan lapisan pengujian.** Unit test untuk logika murni; component test untuk UI dan state; integration test untuk batas antarmodul/layanan; database dan security test untuk constraint, migrasi, akses, dan isolasi; end-to-end test untuk alur utama; smoke test untuk verifikasi deployment.
2. **Setiap fitur operasional memiliki pengujian** untuk business rules, validasi, authorization, error handling, dan kondisi negatif yang relevan.
3. **Build yang berhasil bukan bukti fitur bisnis benar.** Keberhasilan kompilasi tidak menggantikan pengujian perilaku dan acceptance criteria.
4. **Pengujian akses negatif wajib** untuk area privat dan data lintas peran/klien: tanpa login ditolak, peran tanpa izin ditolak, dan data klien lain tidak dapat diakses.
5. **Database test mencakup constraint dan migrasi** bila proyek memakai database; migration diuji pada lingkungan non-produksi.
6. **Data uji sintetis dan terisolasi.** Pengujian tidak memakai data pelanggan sungguhan atau production.
7. **E2E selektif.** Fokus pada alur kritis pelanggan dan owner, bukan setiap kombinasi.
8. **Bukti dicatat apa adanya.** Perintah dan hasil pengujian dilaporkan; pengujian yang tidak dijalankan ditandai `NOT RUN` dan klaim tanpa bukti ditandai `NOT VERIFIED` (`AGENTS.md` §8).

Matriks penerapan:

| Area | Jenis pengujian | Catatan |
|---|---|---|
| Company Profile Core | Aksesibilitas otomatis dan manual, performa (lab), metadata/SEO, responsif, pemeriksaan tautan | Detail metode di `DESIGN.md` §12 dan §13 |
| Business logic modul | Unit test untuk aturan bisnis dan validasi | Termasuk kasus pengecualian |
| Data layer | Integration test dan database test (constraint, migrasi) | Bila ada database |
| Authorization dan isolasi | Pengujian negatif lintas peran dan lintas klien | Bukti untuk §8.4 |
| Workflow kritis | End-to-end pada alur utama pelanggan dan alur pengelolaan owner | Bukan untuk setiap kombinasi |
| Dashboard privat | Pengujian akses: tanpa login ditolak, peran tanpa izin ditolak, sesi berakhir | Bukti penegakan akses di sisi server |
| Notifikasi | Pengiriman, kegagalan, dan percobaan ulang; data tetap tersimpan saat notifikasi gagal | Sesuai §3.2 aturan 4 |
| Integrasi eksternal | Pengujian dengan sandbox atau simulasi dan skenario kegagalan | Sesuai §9 |
| Rilis | Smoke test pasca-deployment | Sesuai §14 |

Aturan: pengujian yang dijalankan dicatat dengan perintah dan hasil apa adanya; yang tidak dijalankan dilaporkan `NOT RUN` (`AGENTS.md` §8).

---

## 14. Operasi dan Deployment

Tanggung jawab kepemilikan akun, biaya, dan pemulihan per klien diatur di `PRD.md` §8.2 (OD-06).

Produk hosting dan runtime **belum dipilih**. Migrasi ke Next.js App Router mengubah kebutuhan runtime: SSG dapat memakai static hosting, sedangkan SSR, autentikasi server-side, atau fitur runtime membutuhkan runtime server/serverless yang sesuai. Cloudflare dipilih sebagai platform (PD-25), tetapi produk Cloudflare (DNS/CDN/WAF, Workers, atau Pages) dan runtime belum diputuskan; Vercel dan provider lain tidak boleh dianggap sebagai keputusan; keputusan backend, database, dan isolasi data tetap mengikuti OD-03/OD-04. Provider dievaluasi memakai kriteria §11.2 setelah karakter halaman dan kebutuhan modul diketahui.

### 14.1 Environment dan secret

- Environment dipisahkan sesuai kebutuhan (minimal pengembangan dan produksi bila ada backend).
- Secret hanya melalui mekanisme pengelolaan secret platform atau variabel lingkungan; tidak pernah di repository.
- Model deployment per klien mengikuti keputusan OD-04.
- Static export hanya boleh dipilih bila seluruh halaman dan kebutuhan autentikasi/runtime yang masuk scope dapat dipenuhi tanpanya; batas tersebut dicatat sebagai konsekuensi.

### 14.2 Logging dan monitoring

| Item | Baseline | Kondisional |
|---|---|---|
| Logging | Kesalahan tercatat; status pengiriman notifikasi dicatat; tidak memuat secret atau data sensitif | Log aksi penting modul bila audit trail dibutuhkan |
| Error monitoring | — | Bila ada modul dengan data atau proses bisnis |
| Uptime/alerting | — | Sesuai kesepakatan pasca-serah |

### 14.3 Backup dan recovery

- Berlaku karena fitur operasional menyimpan data aktivitas pelanggan (PD-21).
- Frekuensi, retensi, dan pengujian restore disepakati per proyek (OD-06).
- **Prosedur restore harus diuji sebelum data klien sungguhan diterima** (gate G4).
- Konten Static Config / Markdown berada di version control; konten di headless CMS mengikuti kemampuan backup dan export provider yang diperiksa per proyek.

### 14.4 Migrasi dan rollback

- Migrasi skema dilakukan dengan versi terurut dan terdokumentasi.
- Backup dibuat sebelum migrasi pada data sungguhan.
- Setiap migrasi memiliki rencana rollback atau penjelasan mengapa tidak dapat di-rollback.
- Migrasi diuji pada salinan non-produksi lebih dulu.

### 14.5 Maintainability dan technical handover

1. **Environment separation.** Pengembangan, pengujian, dan produksi dipisahkan sesuai kebutuhan; konfigurasi tidak dihardcode.
2. **Environment variable management.** Nama variabel dan tujuannya didokumentasikan tanpa nilai secret; `.env` tidak pernah di-commit.
3. **Versioned migrations.** Perubahan schema mengikuti §8.5 dan §14.4.
4. **Backup dan recovery.** Prosedur, frekuensi, retensi, dan pengujian restore mengikuti §14.3 dan OD-06.
5. **Logging, monitoring, dan error handling.** Mengikuti §14.2; kegagalan harus dapat didiagnosis tanpa membocorkan data sensitif.
6. **Update dan maintenance.** Dependency, patch keamanan, dan penanganan bug memiliki pemilik dan jadwal yang disepakati (OD-06).
7. **Technical handover.** Sebelum serah terima, disiapkan dokumentasi arsitektur, daftar akses dan pemilik akun, cara menjalankan dan men-deploy, prosedur backup/restore, serta batasan yang diketahui.
8. **Dokumentasi keputusan.** Keputusan teknis penting dicatat sebagai ADR (§16); keputusan produk tetap di `PRD.md` §14.
9. **Verifikasi deployment.** Smoke test dijalankan setelah deployment; hasilnya dicatat, bukan diasumsikan.

Provider hosting dan detail deployment tetap belum diputuskan (OD-03).

---

## 15. Anti-Pattern: Dilarang Sebelum Ada Kebutuhan Terbukti

- SaaS multi-tenancy dan abstraksi multi-tenant.
- Plugin marketplace, dynamic module loader, module registry dinamis, module discovery.
- Universal permission engine dan universal module configuration.
- Theme engine dinamis dan generic CMS framework.
- Custom CMS: dashboard editor konten, media library, sistem draft dan publish generik, atau content editor buatan sendiri (PD-19), serta abstraksi multi-provider CMS.
- Sistem internal perusahaan: POS, inventory, HR atau manajemen karyawan, akuntansi, atau ERP tanpa keputusan eksplisit Owner (PD-23).
- Menganggap seluruh sistem cukup sebagai static website, atau menjadikan WhatsApp tempat penyimpanan utama data (PD-21, PD-22).
- Microservices, Kubernetes, Redis, message broker, event bus.
- Financial accounting engine dan enterprise-level reporting.
- Infrastruktur untuk skala yang belum diperlukan.
- Mengabstraksikan pola yang baru muncul sekali.

Evaluasi abstraksi dilakukan setelah modul pertama dan kedua selesai, berdasarkan pola yang benar-benar berulang.

---

## 16. Architecture Decision Record (ADR)

### 16.1 Aturan

- ADR mencatat keputusan teknis penting beserta alasannya.
- ADR **tidak** mengubah status keputusan di `PRD.md` §14; hanya Owner yang menyetujui.
- Status ADR: `Proposed`, `Approved`, atau `Superseded`.
- Setiap ADR merujuk ID keputusan terkait (PD/OD) bila ada.

### 16.2 Template

```markdown
### ADR-XXX — <judul>
- Status: Proposed | Approved | Superseded
- Tanggal:
- Mengacu ke keputusan: (PD-xx / OD-xx)
- Konteks:
- Opsi yang dipertimbangkan (dengan kriteria yang sama):
- Keputusan yang diusulkan:
- Konsekuensi (biaya, risiko, hal yang dikorbankan):
- Disetujui Owner: ya / belum (tanggal)
```

### 16.3 Log

### ADR-001 — Frontend baseline Next.js App Router
- Status: Approved
- Tanggal: 2026-11-09
- Mengacu ke keputusan: PD-24; OD-03 `Open` dan OD-08 `Deferred`
- Konteks: Konsep sebelumnya memakai Vite. Owner menyetujui Next.js App Router sebagai frontend framework pengganti.
- Opsi yang dipertimbangkan (dengan kriteria yang sama): Vite (stack konsep sebelumnya) dan Next.js App Router (disetujui Owner). Perbandingan terperinci tidak tersedia di repository; keputusan Owner dicatat sebagai dasar.
- Keputusan: Frontend baseline mengikuti PD-24: Next.js App Router, React, TypeScript, Tailwind CSS v4, custom TITIS Design System; shadcn/ui, GSAP, Lenis, dan Three.js opsional/selektif. ADR ini tidak menetapkan rendering per halaman; OD-08 `Deferred`.
- Konsekuensi (biaya, risiko, hal yang dikorbankan): hosting dan runtime harus dievaluasi ulang; static export tidak diasumsikan cukup untuk SSR/autentikasi server-side; versi package belum dikunci; OD-08 tetap menentukan rendering per halaman.
- Disetujui Owner: ya (2026-11-09)

---

## 17. Keputusan Terbuka Terkait Arsitektur

Status dan syarat waktu ada di `PRD.md` §14. Daftar ini hanya penunjuk untuk keputusan berstatus `Open`, `Provisional`, atau `Deferred`; frontend baseline PD-24 sudah `Approved` dan dicatat di `ARCHITECTURE.md` §11.1 serta ADR-001.

| Topik | Rujukan | Dikerjakan di |
|---|---|---|
| Tech stack backend, database, authentication, testing, dan hosting | OD-03 | Phase 1 (`TASK.md` §6) |
| Pendekatan rendering | OD-08 | Phase 1 |
| Data isolation dan model deployment | OD-04 | Phase 1; dibuktikan sebelum data klien sungguhan |
| Lisensi dan kepemilikan | OD-05 | Phase 1 |
| Post-Deployment Responsibility | OD-06 | Phase 1 |
| Target performa | OD-09 | Phase 2 |
| Mekanisme pembayaran (jika dalam scope) | OD-12 | Phase 2 |
| Mekanisme integrasi WhatsApp (jika dalam scope) | OD-13 | Phase 2; dibutuhkan sebelum G3 |
| Hak akses dashboard dan kebutuhan backend | OD-14 | Phase 2 |

---

## 18. Dokumen Legacy

Pada 9 November 2026 Owner memberi izin penggunaan **konseptual** atas tiga dokumen dari konsep sebelumnya: `DATABASE.md`, `SECURITY.md`, dan `TESTING.md`. Izin ini bersifat historis dan tidak menjadikan dokumen legacy sebagai sumber keputusan aktif. Dokumen TITIS di `/tis` harus dapat berdiri sendiri; akses ke folder legacy tidak diperlukan untuk memahami atau melanjutkan TITIS.

Prinsip yang relevan telah diintegrasikan ke dokumen ini: data (§8.5), keamanan (§10.5), testing (§13.1), dan operasi (§14). Tidak ada file legacy yang disalin, diubah, atau dijadikan dependency.

| Dokumen | Boleh dijadikan referensi konseptual | Tidak boleh |
|---|---|---|
| `DATABASE.md` | Konvensi identifier; penanganan uang dan tanggal; retensi; relasi dan constraints; disiplin migration; prinsip integritas data | Entity model CMS, Booking, POS, Order, atau Payment sebagai schema TITIS baru tanpa validasi produk dan keputusan Owner |
| `SECURITY.md` | Threat modeling; security boundary; RLS dan database grants sebagai pola bila backend mendukung; authorization checklist; secret management; negative-access testing; security review dan incident handling | Matriks izin legacy sebagai authorization model TITIS baru |
| `TESTING.md` | Testing pyramid; unit, component, integration, database, dan E2E testing; test data dan fixtures; pengujian keamanan; release checklist | Test case Booking/POS sebagai kebutuhan testing TITIS baru |

Aturan:

1. Izin ini **bukan** audit legacy. `P1-07` tetap `Not Started` (`TASK.md` §9.1).
2. Dokumen legacy bukan sumber keputusan `Approved`, tidak otomatis `Superseded`, dan tidak boleh dikutip sebagai pengganti keputusan TITIS.
3. Bila prinsip legacy bertentangan dengan `PRD.md`, `ARCHITECTURE.md`, `DESIGN.md`, atau `TASK.md`, dokumen TITIS yang berlaku.
4. Tidak ada dokumen arsitektur ketujuh yang dibuat untuk memindahkan isi legacy.

---

## 19. Riwayat Revisi

| Revisi | Tanggal | Perubahan |
|---|---|---|
| 5 | 2026-11-09 | Revisi baseline yang ditinjau pada DOC-02; memuat batas Core/Module/Client Config, security baseline, frontend baseline PD-24, dan open decision. |
| 6 | 2026-11-09 | Konsolidasi DOC-03: menambahkan batas reusable Core vs Client-Specific Layer (§3.3), prinsip arsitektur data (§8.5), keamanan (§10.5), testing (§13.1), maintainability dan handover (§14.5), serta memperjelas penggunaan referensi legacy (§18). Tidak menetapkan teknologi, schema, hosting, atau status keputusan baru. |
| 7 | 2026-11-21 | Mencatat keputusan arsitektur provisional Phase 1 (§1A) sebagai implementation baseline: Modular Monolith, Hybrid Rendering dengan Node.js Server Runtime (OD-08), Node.js 26 LTS, Next.js Route Handlers REST API (OD-03), PostgreSQL 18.7 local (OD-03), Drizzle ORM + Drizzle Kit + pg, Zod 4, pnpm, Vitest + Playwright, structured logging, security baseline, OD-04 provisional client isolation (one client = one deployment + one database), PD-19 preserved, OD-10/OD-11/OD-09 provisional design/performance defaults, OD-12/OD-13/OD-14 provisional deferred decisions. Semua keputusan provisional, reversible, dan tidak mengubah status formal di `PRD.md` §14. |
| 8 | 2026-11-22 | **Audit koreksi §1A**: memisahkan (A) baseline sementara yang diizinkan Owner, (B) usulan/pilihan agent, dan (C) keputusan yang masih memerlukan Owner; menegaskan §1A adalah eksperimen, bukan decision register, dan tidak menutup `Open Decisions`; mengoreksi klaim verifikasi §1A.23 dengan hasil aktual (termasuk Playwright 25/35, bukan 25/25); mencatat perbaikan referensi pasca-restructure dan known gaps. Status dokumen tetap `Ready for Owner Review`; tidak ada status keputusan di `PRD.md` §14 yang diubah. |
| 9 | 2026-11-22 | **TITIS Core demo implementation & database cleanup**: dokumentasi struktur repository aktual, hasil verifikasi lengkap (build, type-check, unit test, production health, E2E 45/45), security headers, baseline CSP, server-only DB boundary, migration history (schema_version dropped via 0001_cold_hannibal_king.sql), known gaps, dan E2E BLOCKED status untuk WebKit/Mobile Safari. README.md Revisi 10 dan TASK.md Revisi 18 diselaraskan. Tidak mengubah status keputusan `PRD.md` §14. |

Riwayat revisi 1–4 tidak tersedia di dalam dokumen ini dan tidak direkonstruksi.
