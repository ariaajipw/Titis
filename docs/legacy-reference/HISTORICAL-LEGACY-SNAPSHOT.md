# HISTORICAL — Legacy TITIS Workspace Snapshot

> **Status: HISTORICAL / NOT ACTIVE / NOT A DECISION SOURCE.**
>
> Dokumen ini merangkum informasi unik dari workspace legacy `/home/ariaajipw/Projects/projects/Titis/titis` sebelum workspace tersebut dihapus pada 11 November 2026. Isinya **bukan** keputusan TITIS saat ini, **bukan** hasil audit P1-07, dan **tidak** boleh dipakai untuk menggantikan `PRD.md` §14, `ARCHITECTURE.md`, `DESIGN.md`, `TASK.md`, atau `AGENTS.md`.
>
> Enam dokumen di root `/tis` tetap menjadi satu-satunya sumber kebenaran. Jika ada pertentangan, dokumen TITIS yang berlaku.

| Atribut | Nilai |
|---|---|
| Jenis dokumen | Historical reference — arsip konsep lama |
| Tanggal kompilasi | 2026-11-11 |
| Sumber | `/home/ariaajipw/Projects/projects/Titis/titis` (read-only sebelum dihapus) |
| Alasan dibuat | Menyimpan keputusan, alasan, dan status historis yang tidak seluruhnya tercatat di `/tis` |
| Status keputusan | Tidak ada keputusan baru; semua status di bawah adalah catatan historis |
| Audit legacy | Bukan P1-07; P1-07 tetap `Not Started` |

---

## 1. Snapshot Workspace Legacy

| Aspek | Catatan historis |
|---|---|
| Path | `/home/ariaajipw/Projects/projects/Titis/titis` |
| Git | Repository Git, branch `main...origin/main`; commit terakhir yang terlihat `befd770` |
| Periode dokumen | 2026-10-10 sampai 2026-10-17 |
| Konsep produk | Satu instalasi untuk satu bisnis lokal: company profile + CMS sederhana + booking anti-bentrok + POS lunas + laporan operasional dasar |
| Model pengguna | Satu akun Owner; tanpa Staff; pengunjung tanpa akun; tanpa signup publik |
| Stack yang direncanakan | Vite + React + TypeScript + Tailwind CSS v4 + Supabase (PostgreSQL/Auth/Storage) + TanStack Query; hosting frontend Cloudflare Workers Static Assets |
| Status implementasi | Scaffold Vite/React dan smoke test `HomePage`; belum ada migration SQL, backend, authentication, RPC/API, RLS policy, atau business logic yang dapat diverifikasi |
| Blocker terakhir | `TITIS-103` — Supabase CLI belum terpasang; `TITIS-104` belum dimulai |
| Lisensi repository legacy | MIT License, Copyright (c) 2026 Aria Aji Perkasa Wibowo |

Dokumen root legacy: `AGENTS.md`, `ARCHITECTURE.md`, `DATABASE.md`, `DESIGN.md`, `PRD.md`, `README.md`, `REVIEW_KONSISTENSI.md`, `SECURITY.md`, `TASK.md`, `TESTING.md`, `TITIS_MASTER_BUILD_GUIDE_FINAL.md`, dan `LICENSE`. Dokumen pendukung: `docs/design/source/portfolio-design-system-v4.md`.

---

## 2. Register Keputusan Arsitektur Legacy (DEC-001–DEC-021)

Legacy `ARCHITECTURE.md` mencatat bahwa **seluruh 21 DEC disetujui Owner pada 2026-10-16**. Legacy `REVIEW_KONSISTENSI.md` juga mencatat 21/21 `Accepted` dan menyebut 8 `Proposed` berubah menjadi `Accepted` serta 5 `Accepted*` dipromosikan.

**Peringatan:** status `Accepted` di bawah adalah status historis konsep lama. Status itu tidak otomatis berlaku untuk TITIS sekarang, tidak mengubah `PRD.md` §14, dan tidak boleh dipakai sebagai dasar implementasi.

| ID | Topik | Keputusan historis |
|---|---|---|
| DEC-001 | Frontend | Vite + React + TypeScript; SPA; versi package dikunci saat scaffold |
| DEC-002 | Routing | React Router v7; tidak mewajibkan prerender/SSR |
| DEC-003 | Form validation | HTML native + Valibot; validasi server tetap wajib |
| DEC-004 | Styling | Tailwind CSS v4 + design tokens |
| DEC-005 | Server state | TanStack Query; aturan cache/error mengikuti `ARCHITECTURE.md` legacy |
| DEC-006 | Public booking write path | Jalur publik terbatas melalui Edge Function dan operasi database internal; tidak memberi akses write luas ke `anon` |
| DEC-007 | Booking anti-bentrok | PostgreSQL exclusion constraint untuk booking `confirmed`; detail buffer diverifikasi bersama schema dan tes |
| DEC-008 | Atomic checkout + idempotency | Satu operasi terpercaya untuk order, items, dan payment |
| DEC-009 | Representasi uang | IDR integer rupiah (`bigint`/string di TypeScript); tanpa diskon, pajak, atau pembulatan khusus |
| DEC-010 | Database TypeScript types | Generate dari schema/migration, bukan ditulis manual |
| DEC-011 | SEO publik | Metadata dasar pada MVP; prerender/SSR lanjutan deferred |
| DEC-012 | Hosting dan environment | Cloudflare Workers Static Assets + Supabase; domain final tetap terbuka |
| DEC-013 | Tooling testing | Vitest/RTL dan tes database wajib; E2E tooling tambahan tidak boleh menghambat core MVP |
| DEC-014 | CMS content/rendering | Konten terstruktur dan rendering aman; tanpa HTML/script bebas |
| DEC-015 | Runtime/package manager/CI | npm, Node 24 LTS baseline, lockfile; CI mengikuti script nyata |
| DEC-016 | Authentication | Satu akun Owner, tanpa signup publik; Staff/role matrix dikeluarkan dari MVP |
| DEC-017 | Booking spam/abuse | Honeypot + request limiting; Turnstile tidak wajib |
| DEC-018 | Client state | Tanpa global state library tambahan; Context hanya bila diperlukan |
| DEC-019 | Error handling/observability | Error state konsisten; tanpa error-tracking pihak ketiga pada MVP |
| DEC-020 | Template vs custom UI/UX | Perubahan konten oleh Owner; custom layout oleh developer melalui kode |
| DEC-021 | Domain data/catalog | Katalog bersama publik/POS; tabel minimum dan relasi dijelaskan di `ARCHITECTURE.md` legacy |

### 2.1 Hubungan dengan keputusan TITIS sekarang

Catatan berikut hanya menunjukkan mengapa register di atas tidak boleh dipakai otomatis:

- **DEC-001 (Vite)** digantikan oleh **PD-24** (Next.js App Router).
- **DEC-002 (React Router)** terikat pada baseline Vite; pendekatan routing/rendering sekarang mengikuti PD-24 dan OD-08 yang masih `Open`.
- **DEC-006, DEC-007, DEC-008, DEC-009, DEC-017, dan DEC-021** terikat pada konsep Booking/POS/katalog lama. Modul pertama masih `Open` (OD-02), POS berada di luar fokus (PD-23), dan mekanisme pembayaran masih `Open` (OD-12).
- **DEC-012 (Cloudflare + Supabase)** hanya kandidat warisan; backend, database, authentication, testing, dan hosting masih `Open` (OD-03/OD-04).
- **DEC-016 (satu Owner, tanpa signup)** adalah batas konsep lama; detail peran dan izin dashboard sekarang `Open` (OD-14).
- **DEC-014 dan DEC-020** terkait CMS/konten lama; pengelolaan konten sekarang mengikuti PD-19 dan PD-10.
- **DEC-009 (uang integer)** tetap relevan sebagai prinsip presisi, tetapi bukan keputusan schema TITIS sampai OD-03 dan model data modul diputuskan.

### 2.2 Set keputusan Owner D-01–D-10 (2026-10-16)

Legacy `TASK.md`, `ARCHITECTURE.md`, dan `REVIEW_KONSISTENSI.md` merujuk **Owner decisions D-01 sampai D-10** tertanggal 2026-10-16. Tidak ditemukan satu tabel lengkap D-01–D-10 di dalam file legacy yang diperiksa; karena itu definisi yang tidak eksplisit **tidak direkonstruksi**.

Pemetaan yang eksplisit tercatat:

| Owner decision | Dipetakan ke | Subjek |
|---|---|---|
| D-03 | DEC-006 | Jalur write booking publik |
| D-04 | DEC-009 | Representasi uang IDR integer |
| D-05 | DEC-011 | SEO publik dasar |
| D-06 | DEC-013 | Tooling testing |
| D-07 | DEC-016 | Satu Owner, tanpa signup/Staff |
| D-08 | DEC-017 | Proteksi spam booking |
| D-09 | DEC-020 | Template vs custom UI/UX melalui kode |
| D-10 | DEC-021 | Katalog tunggal publik/POS |

D-01 dan D-02 tidak didefinisikan secara eksplisit dalam teks legacy yang diperiksa. Substansi keputusan yang tercatat sebagai bagian dari set ini meliputi: PRD 2026-10-15 sebagai baseline MVP, UI bilingual English default + Indonesian via selector, single dark theme, honeypot + request limiting, alasan penolakan booking opsional, tautan peta eksternal, katalog tunggal, tanpa page builder, tanpa library i18n, dan SEO dasar saja.

Register lama `OPEN-001..021` disebut di legacy `TASK.md` hanya sebagai daftar yang **tidak boleh dianggap aktif** kecuali masih ada di repository. Register itu tidak ditemukan sebagai register aktif di PRD legacy dan tidak dipreservasi.

---

## 3. Keputusan Desain Legacy (2026-10-16/17)

Legacy `DESIGN.md` mencatat keputusan desain berikut. Statusnya historis; `DESIGN.md` di `/tis` tetap berlaku dan menandai warisan ini sebagai acuan awal yang belum tentu berlaku.

| ID | Topik | Status historis |
|---|---|---|
| DQ-01 | Palet warna final | `Decided` 2026-10-17; nilai dark-only dicatat di legacy `DESIGN.md` §4.1 |
| DQ-02 | Mode gelap | **Dark-only tanpa toggle light/dark** (Owner 2026-10-16); `prefers-color-scheme` tidak dipakai untuk switching |
| DQ-03 | Tipografi dan lisensi | JetBrains Mono; skala final; lisensi SIL OFL 1.1 terverifikasi 2026-10-16; Roboto Flex tidak diadopsi |
| DQ-04 | Spasi, radius, border, elevasi, gerak | `Decided` 2026-10-17; spasi/radius native Tailwind v4; durasi 180/300/500 ms; easing `cubic-bezier(0.22, 1, 0.36, 1)` |
| DQ-05 | Urutan navigasi admin dan isi Ringkasan | `Open`; usulan ada di legacy `DESIGN.md` §6.2 |
| DQ-06 | Viewport uji responsif | `Decided`: 10 ukuran tetap + 3 pemeriksaan tambahan; belum diverifikasi melalui tes |
| DQ-07 | Target aksesibilitas | Target `WCAG 2.2 AA`; konformansi belum diverifikasi |
| DQ-08 | Bahasa antarmuka | **UI bilingual: English default + Indonesian via selector** (public + admin), Owner 2026-10-16; tanpa library i18n; konten CMS bilingual tetapi tidak diterjemahkan otomatis |
| DQ-09 | Dependency Lenis + GSAP | `Open`; niat Owner 2026-10-16, tetapi pencatatan, lisensi, ukuran bundle, dan pin versi belum selesai |
| DQ-10 | Playwright/axe | `Open`; tidak boleh menghambat core MVP |
| DQ-11 | Alasan penolakan/pembatalan booking | `Open`; PRD legacy tidak mewajibkan |
| DQ-12 | Peta di halaman Kontak | `Open`; usulan berupa tautan eksternal tanpa embed pihak ketiga |

### 3.1 Nilai identitas visual yang tercatat

Legacy `DESIGN.md` mencatat nilai token dark-only berikut. Nilai ini **belum diverifikasi ulang terhadap sumber Portfolio** dan **bukan token TITIS saat ini**; `DESIGN.md` di `/tis` §8 menyebut identitas warisan hanya untuk identitas TITIS sendiri, bukan klien.

| Peran | Nilai legacy |
|---|---|
| Latar halaman | `#1B3E5C` (navy) |
| Teks utama | `#EDDBB5` (cream) |
| Aksen utama | `#FA6B48` (coral) |
| Hijau identitas | `#2A5A44` |
| Emas/status | `#F2B138` |
| Font | JetBrains Mono dengan fallback monospace |
| Gerak UI | 180/300/500 ms; easing `cubic-bezier(0.22, 1, 0.36, 1)` |

### 3.2 Konflik yang ditemukan

- `DESIGN.md` di `/tis` §8 mencantumkan keputusan warisan **“Tema terang dan gelap tersedia”**. Legacy `DESIGN.md` justru mencatat keputusan final **dark-only tanpa toggle** sejak 2026-10-16. Ini adalah ketidaksesuaian historis; dokumen `/tis` tetap berlaku dan tidak diubah dalam task ini.
- Legacy `DESIGN.md` menyebut nilai token “final”, tetapi juga menyatakan bahwa sumber Portfolio tidak dibuka saat revisi dan beberapa klaim paritas masih `BELUM TERVERIFIKASI`. Karena itu nilai di atas tidak boleh disebut terverifikasi.
- Dokumen sumber `docs/design/source/portfolio-design-system-v4.md` mendeskripsikan portfolio dua mode (cream/navy) dengan theme toggle. Itu adalah referensi visual, bukan keputusan TITIS legacy yang dark-only.

---

## 4. Snapshot Produk dan Scope Legacy

Konsep lama adalah **satu instalasi untuk satu bisnis**, dengan contoh utama kafe yang memiliki ruang privat. Ringkasan scope:

- Company profile publik dengan template dasar dan kemungkinan custom UI/UX melalui kode.
- CMS sederhana untuk profil, konten tertentu, dan media dasar; konten terstruktur, tanpa HTML/script bebas.
- Satu katalog produk/layanan untuk website publik dan POS.
- Booking publik tanpa akun; status awal `pending`; hanya Owner yang memutuskan; hanya `confirmed` yang memblokir resource; anti-bentrok di database.
- POS hanya checkout **lunas** dengan metode manual tunai, transfer, atau QRIS; tanpa payment gateway.
- Riwayat transaksi dengan snapshot item/harga dan laporan operasional dasar.
- IDR integer rupiah; zona waktu `Asia/Jakarta`; retensi kontak pengunjung direncanakan maksimum 12 bulan.
- Di luar scope: Staff/permission matrix, page builder, DP/pelunasan, payment gateway, refund/void, diskon/pajak, inventaris/stok, POS offline, notifikasi otomatis, pembatalan/reschedule mandiri, multi-tenant SaaS, library i18n, SEO SSR/prerender lanjutan, workflow draft/publish, dan otomatisasi retensi.

Rencana lama menargetkan sekitar **satu bulan / 100–110 jam produktif** dengan lima fase (Phase 0–4): Phase 0 scope, Phase 1 foundation/auth/CMS, Phase 2 template/katalog/resource, Phase 3 booking, dan Phase 4 POS/laporan/hardening/release.

**Status sekarang:** konsep gabungan ini digantikan oleh **SD-01, SD-02, dan SD-03**; POS dan sistem internal berada di luar fokus (**PD-23**); frontend baseline diganti **PD-24**. Ringkasan ini hanya menjelaskan arah lama, bukan scope TITIS sekarang.

---

## 5. Status dan Klaim Audit Legacy

### 5.1 Klaim legacy

- `TASK.md` legacy, diperbarui 2026-10-17, menyatakan Phase 0 gate disetujui Owner, Phase 1 dimulai, `TITIS-101` selesai (scaffold Vite/React/TypeScript/Tailwind/React Router/TanStack Query/Supabase client), `TITIS-102` selesai (token dark-only), dan `TITIS-103` `Blocked` karena Supabase CLI belum terpasang.
- `REVIEW_KONSISTENSI.md` bertanggal 2026-10-16 menyatakan seluruh 21 DEC `Accepted`, sembilan dokumen Phase 0 konsisten, dan gate Phase 0 `PASS`.
- `TASK.md` legacy juga mencatat `TITIS-014` `Done` dan Phase 1 disetujui pada 2026-10-17.

### 5.2 Catatan kanonik yang lebih lama

`TASK.md` di `/tis` §9 menyimpan snapshot historis **per 2026-10-11**: `TITIS-012` `Open`, `TITIS-014` `Blocked`, `TITIS-101` dan seterusnya `Blocked`, DEC-001–DEC-008 `Approved`, serta DEC-009/DEC-010/DEC-016 belum disetujui. Snapshot ini lebih lama daripada dokumen legacy 2026-10-16/17.

`TASK.md` §9.2 mencatat pemeriksaan awal read-only: tidak ditemukan SQL, migration, RLS policy, backend, authentication, RPC/API, atau business logic; sumber legacy hanya scaffold Vite/React dengan satu smoke test `HomePage`.

### 5.3 Kesimpulan historis

- Klaim “Phase 1 dimulai” dan “scaffold selesai” konsisten dengan adanya scaffold di repository legacy, tetapi **bukan** bukti bahwa aplikasi TITIS sekarang sudah diimplementasikan.
- Klaim “Phase 0 gate PASS” adalah **hasil audit legacy**, bukan verifikasi TITIS sekarang.
- Selisih status antara `TASK.md` `/tis` §9 dan `TASK.md` legacy adalah selisih waktu dan belum direkonsiliasi. Ini **bukan** P1-07 dan tidak mengubah status task mana pun.
- `P1-07` tetap `Not Started`; audit penuh atas keputusan/task legacy belum dilakukan.

---

## 6. Lisensi Legacy

Repository legacy memiliki `LICENSE` berisi **MIT License**, Copyright (c) 2026 Aria Aji Perkasa Wibowo.

Catatan ini **bukan** keputusan lisensi TITIS sekarang. `PRD.md` §14 menetapkan **OD-05 (lisensi dan kepemilikan) masih `Open`**. Teks MIT tidak disalin sebagai lisensi proyek saat ini dan tidak boleh dianggap berlaku untuk kode atau konten TITIS baru tanpa keputusan Owner.

---

## 7. Informasi yang Sengaja Tidak Dipreservasi

| Sumber legacy | Alasan tidak disalin |
|---|---|
| `README.md`, `AGENTS.md` | Instruksi setup dan aturan agent untuk konsep lama; sudah digantikan dokumen `/tis` |
| `ARCHITECTURE.md` | Stack Vite/Supabase/Cloudflare bukan keputusan sekarang; hanya register DEC yang diringkas di sini |
| `DATABASE.md`, `SECURITY.md`, `TESTING.md` | Prinsip konseptualnya sudah diintegrasikan ke `ARCHITECTURE.md` §8.5, §10.5, §13.1, dan §18; entity model/test case CMS, Booking, POS, Order, dan Payment tidak boleh diadopsi tanpa validasi produk dan keputusan Owner |
| `TASK.md` | Riwayat task dan evidence implementasi lama tidak relevan untuk status TITIS sekarang; hanya snapshot status dan selisihnya yang dicatat |
| `DESIGN.md` | Spesifikasi desain 58 KB untuk konsep lama; hanya keputusan Owner dan nilai identitas utama yang diringkas |
| `TITIS_MASTER_BUILD_GUIDE_FINAL.md` | Rencana satu bulan dan gate Phase 0–4 lama; hanya ringkasan yang dicatat |
| `REVIEW_KONSISTENSI.md` | Hasil audit historis; klaimnya dicatat, tetapi tidak dijadikan verifikasi sekarang |
| `docs/design/source/portfolio-design-system-v4.md` | Referensi desain portfolio dua mode; bukan identitas TITIS legacy yang dark-only dan bukan standar TITIS sekarang |
| `src/`, `dist/`, `node_modules/`, `package.json`, `package-lock.json`, konfigurasi Vite/TypeScript/ESLint | Implementasi, dependency, build artifact, dan konfigurasi konsep lama; tidak relevan untuk baseline Next.js dan tidak boleh dijadikan dependency |
| `.env.example`, `.git`, secrets/credentials | Tidak dibaca isinya; tidak ada secret yang disalin |

---

## 8. Provenance

Dokumen ini disusun dari pembacaan read-only file berikut di workspace legacy:

- `AGENTS.md`, `ARCHITECTURE.md`, `DATABASE.md`, `DESIGN.md`, `PRD.md`, `README.md`, `REVIEW_KONSISTENSI.md`, `SECURITY.md`, `TASK.md`, `TESTING.md`, `TITIS_MASTER_BUILD_GUIDE_FINAL.md`, `LICENSE`.
- `docs/design/source/portfolio-design-system-v4.md`.
- Inventaris `src/`, `package.json`, `.nvmrc`, dan `.git` metadata.

Tidak ada `.env`, secret, token, private key, `node_modules`, atau `dist` yang dibaca. Tidak ada file legacy yang diubah. Workspace legacy dihapus setelah backup dan verifikasi Phase 4 selesai; dokumen ini adalah satu-satunya arsip historical reference yang dibuat untuk tujuan tersebut.

Path legacy di atas hanya dicatat sebagai **provenance**. Dokumen ini dan seluruh dokumentasi TITIS di `/tis` tidak memerlukan akses ke path tersebut untuk dipahami atau dilanjutkan.
