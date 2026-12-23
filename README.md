# TITIS

> **TITIS — Integrated Business Website / Website Bisnis Terintegrasi**

**TITIS — Integrated Business Website:** website company profile dengan satu solusi operasional berbasis web yang menghubungkan perusahaan dengan pelanggannya, dilengkapi dashboard privat bagi pemilik bisnis untuk mengelola aktivitas tersebut.

| Atribut | Nilai |
|---|---|
| Dokumen | Ringkasan proyek dan pintu masuk dokumentasi |
| Status dokumen | **Ready for Owner Review** — mengikuti [`TASK.md`](TASK.md) §2: `PRD.md` Revisi 5 `Approved` sebagai baseline charter; dokumen lain `Ready for Owner Review`; **bukan** sumber keputusan baru |
| Revisi | 11 — 2026-12-08 |

> **Status proyek: eksperimen teknis Phase 1.** Repository ini berisi dokumen produk, arsitektur, desain, dan rencana kerja, serta **implementasi eksperimen Phase 1 yang belum disetujui Owner** (lihat §9 dan [`ARCHITECTURE.md`](ARCHITECTURE.md) §1A). Demo publik TITIS Core berfungsi dengan konten sintetis fiktif. Sumber keputusan ada di [`PRD.md`](PRD.md).

---

## 1. Apa itu TITIS?

```text
Integrated Business Website
        =
Premium Company Profile
   +  One Core Operational Workflow (pelanggan ⇄ perusahaan)
   +  Dashboard privat untuk owner
```

> **Status istilah:** "One Core Operational Workflow" mengacu pada PD-09, yang masih `Proposed`. Konsep satu modul operasional per proyek didukung PD-02, PD-03, dan PD-05 yang sudah `Approved`.

TITIS **bukan** platform yang memiliki semua fitur untuk semua bisnis, bukan website builder self-service, bukan platform e-commerce, dan bukan sistem internal operasional karyawan (POS, inventory, HR). Satu proyek TITIS menghasilkan website company profile berkualitas tinggi dan satu alur kerja operasional yang dipilih berdasarkan kebutuhan nyata bisnis tersebut.

## 2. Nilai Jual

**Premium Digital Presence + Business-Specific Operational Utility.**

- **Premium Digital Presence** — website yang merepresentasikan identitas dan kualitas bisnis, dengan standar desain yang terukur (lihat [`DESIGN.md`](DESIGN.md)).
- **Business-Specific Operational Utility** — satu sistem operasional yang membantu pekerjaan nyata bisnis.

Nilai jualnya bukan teknologi yang dipakai. TITIS tidak menjanjikan peningkatan penjualan atau efisiensi tanpa bukti yang dapat diukur.

## 3. Struktur: TITIS Core + Satu Modul Terpilih

| Bagian | Isi |
|---|---|
| **TITIS Core** | Fondasi website: company profile, struktur dan penampil konten, responsive UI, SEO, accessibility, performance |
| **Operational Module** | Satu alur kerja yang menghubungkan perusahaan dengan pelanggan (satu modul terpilih per proyek awal), dengan business logic sendiri, sisi pelanggan, bagian dashboard privat untuk owner, dan notifikasi |
| **Client Config** | Konfigurasi per klien: konten, token desain, aset, pilihan kondisional |

"Satu fitur operasional" berarti **satu alur kerja bisnis yang selesai dari awal sampai akhir**, bukan satu tombol atau satu halaman. Autentikasi untuk fitur pelanggan mengikuti spesifikasi modul; dashboard privat wajib login (PD-20).

**Reusable Core dan proyek klien.** TITIS memakai satu baseline Core yang dapat digunakan kembali untuk proyek berikutnya. Setiap proyek tetap memiliki Client Project Scope, identitas visual, konten, Operational Module, business rules, dan acceptance criteria sendiri. Reusability **bukan** SaaS multi-tenant, bukan alasan semua proyek memakai modul atau desain yang sama, dan bukan alasan menggeneralisasi seluruh business rules sejak awal. Abstraksi hanya dibuat setelah kebutuhan terbukti berulang.

**Pengelolaan konten** memakai dua pendekatan: **Static Config / Markdown** sebagai default (perubahan konten oleh developer dari materi klien), atau **headless CMS pihak ketiga** (mis. Sanity atau Storyblok) bila klien membutuhkan pengelolaan mandiri. TITIS tidak membangun CMS sendiri, dan desain frontend tetap custom serta tidak bergantung pada tampilan CMS.

**Komponen sistem:** website publik dan fitur pelanggan (mis. `domain.com`), dashboard privat khusus owner (mis. `domain.com/manage`), backend dan database untuk data aktivitas pelanggan, serta notifikasi (email sebagai pilihan awal; WhatsApp opsional dan bukan tempat penyimpanan data). Konten company profile boleh statis, tetapi fitur operasional yang dinamis tetap membutuhkan backend dan database. Rincian di [`ARCHITECTURE.md`](ARCHITECTURE.md) §3.

## 4. Kandidat Modul

Daftar ini adalah **katalog kandidat bentuk interaksi perusahaan–pelanggan**, bukan fitur yang sudah tersedia dan bukan modul final. Satu proyek awal hanya memiliki satu modul terpilih; tidak semuanya dikerjakan.

| Kandidat | Status |
|---|---|
| Ticketing | Kandidat — belum dipilih |
| Booking | Class Booking dipilih (OD-02); varian lain belum dipilih |
| Reservation | Kandidat — belum dipilih |
| Ordering | Kandidat — belum dipilih |
| Rental | Kandidat — belum dipilih |
| Service Request | Kandidat — belum dipilih |

Segmen bisnis pertama (OD-01) tetap `Open`. Class Booking dipilih sebagai modul pertama (OD-02); pemilihan ini tidak menyatakan validasi pasar selesai. Sistem internal perusahaan (POS, inventory, HR, akuntansi) berada di luar fokus saat ini dan tidak ditambahkan tanpa keputusan eksplisit.

## 5. Model Pengembangan

Arah yang **diusulkan** (status `Proposed`, belum disetujui Owner): layanan *Custom Business Website Development* di atas fondasi internal *Reusable Business Website Framework*; *Productized Service* hanya sebagai kemungkinan jangka panjang setelah pola proyek terbukti berulang. Status tiap keputusan ada di [`PRD.md`](PRD.md) §14.

## 6. Batas: E-commerce dan Shopify

TITIS tidak membangun commerce engine atau toko online sendiri. Shopify adalah arah solusi yang diusulkan untuk kebutuhan toko online; bentuk integrasinya belum diputuskan.

## 7. Alur Kerja

1. **Phase 0 — Market Validation.** Validasi masalah dan segmen; hasilnya dinilai pada gate G0.
2. **Phase 1 — Product & Technical Decisions.** Pilih segmen dan satu Operational Module; siapkan keputusan teknis, isolasi data, lisensi, dan maintenance. Gate G1 untuk pemilihan produk; keputusan teknis menuju G2.
3. **Phase 2 — Core Design & Architecture.** Finalisasi lingkup Core, arsitektur, desain, dan acceptance criteria. Gate G2.
4. **Phase 3 — Core Implementation.** Bangun Company Profile Core. Gate G3.
5. **Phase 4 — First Operational Module.** Bangun satu modul terpilih beserta backend, database, dashboard, dan pengujiannya. Gate G4.
6. **Phase 5 — First Client Deployment.** Deploy dan serah terima. Gate G5.
7. **Phase 6 — Evaluation & Reusability.** Evaluasi hasil dan pola yang benar-benar berulang. Gate G6.

Phase 0 **belum dimulai**, dan tidak ada gate yang sudah dilalui. Backend, database, authentication, testing, dan hosting belum diputuskan. Rincian urutan, dependensi, dan gate ada di [`TASK.md`](TASK.md) §3–§7.

## 8. Status Proyek

| Aspek | Status |
|---|---|
| Dokumentasi | `PRD.md` Revisi 5 `Approved` sebagai baseline charter; dokumen lain `Ready for Owner Review`; Documentation Repair Phase 1 selesai 21 November 2026; **DOC-05 selesai 6 Desember 2026** (pencatatan PD-25 dan penyelarasan dokumen); penerimaan Owner atas DOC-04 belum tercatat |
| Market Validation | Not Started |
| Product Implementation | Not Started (P1-01–P1-08 `Not Started`) |
| Technical Experiment (Phase 1) | Working demo: TITIS Core public pages, health API, local PostgreSQL, unit & E2E tests |

Rincian task, fase, dan decision gate ada di [`TASK.md`](TASK.md) §2 dan §3.

## 9. Teknologi dan Implementasi Saat Ini

**Frontend baseline sudah disetujui Owner (PD-24):** Next.js 15 App Router, React, TypeScript, dan Tailwind CSS v4, dengan custom TITIS Design System. Arah rendering yang direkomendasikan adalah hybrid SSG / SSR / Client Components; strategi rendering per halaman (OD-08) belum final. shadcn/ui, GSAP, Lenis, dan Three.js bersifat opsional/selektif.

**Backend, database, authentication, testing, dan hosting belum diputuskan** (OD-03, OD-09–OD-13 tetap `Open`; OD-04 `Provisional` untuk demo lokal; OD-08 dan OD-14 `Deferred`). Hosting harus dievaluasi ulang untuk kebutuhan runtime Next.js; Cloudflare dipilih sebagai platform (PD-25), tetapi produk Cloudflare belum diputuskan; Vercel atau provider lain tidak otomatis dipilih. Static export tidak diasumsikan mampu memenuhi seluruh kebutuhan SSR, autentikasi server-side, atau fitur runtime.

**Implementasi eksperimen Phase 1 (belum disetujui sebagai produk):**
- Public demo website TITIS Core dengan 7 halaman (Home, About, Classes, Schedule, Instructors, Facilities, Contact) menggunakan konten sintetis fiktif (studio yoga "Nadi Yoga Studio").
- API `/api/health` dengan security headers, `Cache-Control: no-store`, structured logging tanpa PII/secret.
- Local PostgreSQL 18.7 via Docker (`titis-postgres-dev` di port 5433); Drizzle ORM untuk schema/migrasi.
- Migration history terjaga: `drizzle/0000_little_gargoyle.sql` (created `schema_version`), `drizzle/0001_cold_hannibal_king.sql` (dropped `schema_version`).
- Unit tests (Vitest): 14 passing (env, health route, content integrity).
- E2E tests (Playwright): 45 tests, 44 passed / 1 flaky timeout on Chromium (retries pass).
- Security headers: `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, `Content-Security-Policy` baseline.
- Server-only database boundary: `src/lib/server/db/` tidak diimpor dari client components.
- Fonts: system fallbacks (Bricolage Grotesque/Newsreader licenses unverified).
- No WhatsApp placeholder, no dashboard links, no booking UI, no forms.

> **Scaffold eksperimen Phase 1 bukan fitur yang disetujui, bukan deliverable `TASK.md`, dan tidak boleh dianggap siap produksi.** Keputusan `Open` di `PRD.md` §14 tetap `Open`; audit eksperimen ada di [`ARCHITECTURE.md`](ARCHITECTURE.md) §1A. Rincian arsitektur ada di §11.

## 10. Cara Menjalankan

### Prasyarat
- Node.js 20+ (disarankan via `fnm`/`nvm`)
- pnpm 9+
- Docker & Docker Compose (untuk PostgreSQL lokal)

### Instalasi
```bash
pnpm install
```

### Database Lokal
```bash
docker compose up -d
# PostgreSQL tersedia di 127.0.0.1:5433 (user: titis_dev, db: titis_dev)
# Health check: docker compose ps
```

### Migrasi Database
```bash
pnpm db:generate   # generate migration dari schema
pnpm db:migrate    # jalankan migration
```

### Development Server
```bash
pnpm dev
# http://localhost:3000
```

### Production Build & Start
```bash
pnpm build
pnpm start
# http://localhost:3000
```

### API Health Check
```bash
curl -i http://localhost:3000/api/health
# Expected: 200 OK, JSON {status:"ok", checks:{application:"healthy", database:"healthy", timestamp:"..."}}
# Security headers: X-Content-Type-Options, X-Frame-Options, Referrer-Policy, CSP
```

### Testing
```bash
pnpm test              # unit tests (Vitest)
pnpm type-check        # TypeScript type checking
pnpm exec playwright test --project=chromium --project=firefox --project="Mobile Chrome"  # E2E
```

### Lint
```bash
pnpm lint              # next lint (interactive setup required on first run)
```

## 11. Batasan Saat Ini

- **Belum ada modul operasional yang diimplementasikan** — Class Booking dipilih (OD-02); PD-27 adalah demo lokal dengan data sintetis dan pembayaran simulasi saja.
- **Belum ada dashboard privat** — autentikasi, RBAC, dan dashboard owner belum diimplementasikan (PD-20, OD-14 `Deferred`).
- **Belum ada autentikasi/otorisasi** — cakupan final mengikuti OD-03 dan OD-14.
- **Belum ada integrasi WhatsApp/pembayaran/notifikasi** — OD-12, OD-13 `Open`.
- **Belum ada CMS** — konten menggunakan Static Config/TypeScript di `src/content/` (PD-19 `Proposed`).
- **Belum ada security audit / accessibility audit** — security headers baseline saja; WCAG 2.2 AA dan Core Web Vitals belum diuji.
- **Database kosong dari tabel bisnis** — hanya metadata migrasi Drizzle (`drizzle.__drizzle_migrations`); `schema_version` placeholder sudah dihapus via migration.
- **Font licenses unverified** — menggunakan system font stack; Bricolage Grotesque/Newsreader dari `DESIGN.md` belum diverifikasi lisensinya.
- **WebKit / Mobile Safari E2E** — system dependencies tidak tersedia; test diblokir (`BLOCKED`), bukan `SKIPPED` palsu.
- **Lint config** — `next lint` memerlukan setup interaktif pertama kali; belum diverifikasi lolos.
- **Eksperimen Phase 1** — semua implementasi di atas bersifat provisional/reversible; bukan keputusan arsitektur final.

## 12. Fitur yang Belum Diimplementasikan

- Modul operasional apa pun (Booking, Ticketing, Reservation, Ordering, Rental, Service Request)
- Dashboard privat / autentikasi owner
- RBAC / peran dan izin dashboard
- Integrasi WhatsApp, pembayaran, notifikasi email
- Custom CMS / content editor
- Multi-tenant architecture / SaaS
- POS, inventory, HR, akuntansi, CRM, ERP
- Real client data / production deployment

## 13. Peta Dokumentasi

| Dokumen | Isi |
|---|---|
| [`PRD.md`](PRD.md) | Identitas produk, batas, validasi pasar, Decision Register |
| [`ARCHITECTURE.md`](ARCHITECTURE.md) | Batas Core/Module/Client Config, reusable Core vs Client-Specific Layer, data, keamanan, testing, kriteria teknologi, audit §1A |
| [`DESIGN.md`](DESIGN.md) | Standar premium design, identitas TITIS vs art direction klien, token, aksesibilitas, performa |
| [`TASK.md`](TASK.md) | Fase, decision gate, task, status, dan audit legacy |
| [`AGENTS.md`](AGENTS.md) | Aturan pengembangan berbantuan AI agent |

Urutan otoritas: `PRD.md` → `ARCHITECTURE.md` → `DESIGN.md` → `TASK.md`. `README.md` hanya meringkas dan `AGENTS.md` mengatur perilaku agent.

**Dokumentasi pendukung** berada di [`docs/`](docs/) dengan indeks di [`docs/README.md`](docs/README.md).

Dokumentasi ini dapat dipahami tanpa membuka proyek legacy. Referensi konseptual legacy yang pernah diizinkan Owner tercatat sebagai provenance di [`TASK.md`](TASK.md) §9.1 dan tidak menjadi dependency.

## 14. Lisensi dan Kontribusi

- **Lisensi:** belum ditentukan. Kepemilikan kode custom, konten, dan data klien diatur terpisah dari lisensi source code.
- **Kontribusi:** pedoman kontribusi belum tersedia.
- **Keamanan:** kebijakan pelaporan kerentanan akan ditambahkan sebelum repository dipublikasikan sebagai rilis.

## 15. Riwayat Revisi

| Revisi | Tanggal | Perubahan |
|---|---|---|
| 6 | 2026-11-09 | Konsolidasi DOC-03: menyelaraskan status dokumentasi dan aplikasi, menambahkan prinsip reusable Core vs proyek klien, alur kerja, peta dokumen, dan pernyataan bahwa dokumentasi dapat berdiri sendiri tanpa proyek legacy. |
| 7 | 2026-11-10 | DOC-04: Tambah referensi `docs/` folder untuk dokumentasi pendukung; update revisi ke 7. |
| 8 | 2026-11-21 | Documentation Repair Phase 1: memberi label `Proposed` pada istilah One Core Operational Workflow; menyelaraskan ringkasan status dokumentasi dengan `TASK.md` dan `PRD.md` Revisi 8; tidak mengubah scope produk atau status keputusan. |
| 9 | 2026-11-22 | Menambahkan catatan eksperimen Phase 1 yang belum disetujui; menyelaraskan pernyataan "aplikasi belum diimplementasikan" dengan keberadaan scaffold eksperimen; tidak mengubah status keputusan atau scope produk. |
| 10 | 2026-11-22 | Rewrite lengkap: dokumentasikan demo TITIS Core yang berfungsi, perintah install/run/test, batasan aktual, status database/migrasi, security headers, E2E results, dan known issues. Tidak mengubah status keputusan `PRD.md`. |

Riwayat revisi README sebelum Revisi 6 tidak tercatat di dalam dokumen ini dan tidak direkonstruksi.

---

*Dokumen ini hanya menjelaskan apa yang direncanakan dan apa yang berfungsi dalam eksperimen teknis. Fitur yang belum dibangun tidak diklaim sebagai tersedia. Eksperimen Phase 1 bersifat provisional dan reversible.*
