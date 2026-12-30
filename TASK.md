# TASK — TITIS

> **TITIS — Integrated Business Website / Website Bisnis Terintegrasi**

| Atribut | Nilai |
|---|---|
| Dokumen | Execution Roadmap — urutan eksekusi, gate, dan status task |
| Status dokumen | **Ready for Owner Review** — revisi konsolidasi DOC-03, perbaikan pasca-verifikasi DOC-04, amendment protokol P0-01 (D1–D8), dokumentasi Keputusan Owner G17/G19, pencatatan acceptance Owner P0-01, **Documentation Repair Phase 1 (OD-07/D4-D14, BD-02, revision metadata)**, dan **rekonsiliasi dokumentasi P0-05 (indeks, acceptance draft, koreksi backup, K-09)**, serta **pencatatan PD-26 (izin terbatas frontend publik)**; Phase 0–2 terperinci; Phase 3–6 berupa placeholder; bukan Approved |
| Revisi | 28 — 2026-12-24 |
| Owner | Aria |
| Sumber | `PRD.md` (keputusan dan status), `ARCHITECTURE.md`, `DESIGN.md`, `AGENTS.md` |

---

## 1. Aturan Dokumen Task

**Status task:** `Not Started` · `In Progress` · `Blocked` · `Done` · `Superseded`

**Skema ID:**

- `DOC-xx` — Track Dokumen (penyusunan dan review dokumentasi).
- `PD-27-xx` — task pembelajaran Class Booking lokal yang diotorisasi Owner, terpisah dari fase produk.
- `P{fase}-{nomor}` — task per fase (mis. `P0-03`). Awalan `P` mencegah tabrakan dengan ID legacy (`TITIS-xxx`).
- `G{n}` — decision gate di akhir fase n.

**Aturan:**

1. Satu file task: `TASK.md`. Jika `TASKS.md` lama ada, migrasikan yang masih relevan lalu arsipkan agar tidak ada dua sumber.
2. Dependensi ditulis **eksplisit** per task. Task boleh dimulai bila dependensi tertulisnya `Done`; gate fase hanya berlaku jika tertulis sebagai dependensi.
3. Task hanya berstatus `Done` bila **deliverable dan acceptance criteria** terpenuhi dan terbukti.
4. **Hanya Owner yang menyatakan gate lolos.** Checklist yang selesai bukan persetujuan gate.
5. Review dokumentasi **bukan** pelaksanaan market validation (lihat §2).
6. Penomoran fase di dokumen ini **menggantikan** penomoran legacy (Phase 0 lama = Product Contract & Architecture). Task legacy mempertahankan ID aslinya dan tidak dihapus sebelum diaudit (§9).
7. Phase 3–6 tidak dipecah menjadi task detail sebelum keputusan prasyaratnya diambil.
8. **Tidak ada task membangun custom CMS** (PD-19). Pengelolaan konten memakai Static Config / Markdown sebagai default, atau integrasi headless CMS pihak ketiga bila proyek membutuhkannya.
9. Kandidat fitur operasional bukan task. Tidak ada task untuk mengerjakan seluruh kandidat, dan tidak ada task membangun POS, inventory, HR, atau sistem internal perusahaan tanpa keputusan eksplisit Owner (PD-23).

---

## 2. Status Proyek

Tiga hal dibedakan agar tidak menimbulkan kesan keliru:

| Aspek | Status | Dasar |
|---|---|---|
| Penyusunan dan review dokumentasi | **Documentation Consolidation Complete; DOC-04 organization/repair complete** — `PRD.md` Revisi 5 `Approved` sebagai baseline charter; **DOC-03 diterima Owner**; organisasi dokumentasi DOC-04 dan perbaikan pasca-verifikasi selesai; semua enam dokumen `Ready for Owner Review`; **penerimaan Owner atas DOC-04 belum tercatat** | DOC-01, DOC-02, DOC-03, DOC-04 (§4) |
| Market Validation | **Not Started** (belum ada wawancara atau observasi) | Persiapan P0-01–P0-04 dan P0-04-REVIEW `Done`; P0-05–P0-07 `Not Started`; **OD-07 `Approved`** (Owner Decision 13 November 2026; klarifikasi 21 November 2026); **BD-01 CLOSED/RESOLVED**; **BD-02 CLOSED/RESOLVED**; P0-05 hanya menunggu operational readiness dan tetap `Not Started` |
| Product Implementation | **Not Started** | Dimulai paling cepat setelah G2, dengan pengecualian terbatas PD-26 untuk frontend Public. PD-27 mengatur jalur pembelajaran Class Booking lokal secara terpisah (`PRD.md` §14). |

Status Phase 0 berubah menjadi `In Progress` **hanya** ketika ada task `P0-xx` yang berstatus `In Progress`. Review dokumen tidak mengubahnya. `README.md` merujuk tabel ini dan tidak menetapkan status sendiri. Persetujuan PD-15/PD-16 dan penyelesaian DOC-01 **tidak** berarti Phase 0 sudah dimulai atau G0 sudah dilalui.

> **Pengecualian terbatas PD-26 (10 Desember 2026):** izin frontend publik diatur sepenuhnya di `PRD.md` §14. (1) Izin tersebut **tidak** mengubah status `Product Implementation`; (2) izin Owner **tidak** berarti pekerjaan sudah dimulai; (3) izin tersebut **tidak** memulai Phase 3; (4) izin tersebut **tidak** menggantikan atau melewati G2.

### 2.1 PD-27-01 — TITIS Local Database Foundation

**Status:** `Done`. **Persetujuan:** Owner mengotorisasi task ini pada 23 Desember 2026 berdasarkan [PD-27 dan OD-02](PRD.md#14-decision-register). Pekerjaan ini khusus pembelajaran Class Booking lokal, di luar fase implementasi produk dan gate produksi. OD-04 tetap `Provisional`; persetujuan ini tidak menetapkan isolasi produksi, multi-tenant, Staff, pembayaran, atau integrasi aplikasi.

**Lingkup:** konfigurasi Supabase lokal; migration `studios` dan `class_types` dengan foreign key, constraints, dan unique index; RLS aktif tanpa policy; pencabutan privilege dari `anon` dan `authenticated`; dan seed untuk satu studio fiktif Ruang Teduh. Signup publik dinonaktifkan, dengan provider email tetap aktif.

**Urutan dan dependensi:** review konfigurasi dan buat commit setup lokal terpisah. Buat file `create_studios` untuk diisi Owner. Owner menulis SQL migration `studios` dan `class_types`; review masing-masing sebelum penerapan. `class_types` bergantung pada `studios`. Setelah migration direview dan seed tersedia, uji reproduksibilitas pada stack lokal yang hanya menjalankan PostgreSQL. Semua perubahan skema melalui migration.

**Batas eksekusi:** tanpa deployment atau koneksi ke Supabase Cloud; jangan gunakan `--remote`, `--yes`, `--linked`, atau `--db-url`. `supabase db reset` hanya diizinkan pada database lokal task ini setelah dipastikan seluruh data yang terkena reset sintetis.

**Kriteria selesai:**

1. `supabase db reset` berhasil membangun ulang database lokal dari migration dan seed.
2. RLS aktif pada `studios` dan `class_types` tanpa policy.
3. `anon` dan `authenticated` tidak memiliki privilege pada kedua tabel.
4. `class_types` tanpa `studio_id` atau dengan studio yang tidak valid ditolak.
5. Nama kelas duplikat dalam studio yang sama ditolak, termasuk variasi kapitalisasi dan spasi di awal atau akhir.
6. Seed menghasilkan tepat satu studio sintetis Ruang Teduh yang dapat diverifikasi setelah reset.

**Konfirmasi penyelesaian Owner (24 Desember 2026):** kedua migration ditulis sendiri oleh Owner, dibaca, dan direview sebelum diterapkan; reset database lokal berhasil; keenam kriteria selesai terkonfirmasi; hasil akhir tepat 1 studio sintetis Ruang Teduh dan 3 class type. Laporan: [`docs/technical/PD-27-01-REPORT.md`](docs/technical/PD-27-01-REPORT.md). Status task menjadi `Done`; status fase produk, gate, dan keputusan lain tidak berubah.

---

## 3. Decision Gates

Gate `G{n}` berada di akhir Phase n (PD-15). Tiga jenis kesiapan dibedakan: **Product Selection Readiness** (G1), **Technical Readiness** (G2), dan **Client Deployment Readiness** (bagian G4).

### 3.1 Aturan gate

- Hanya Owner yang menyatakan gate lolos.
- Hasil gate: **Lolos**, **Ulang** (perbaiki dan ajukan kembali), **Tunda**, atau **Hentikan**.
- Setiap keputusan gate dicatat dengan tanggal dan alasannya.
- Gate yang gagal tidak boleh dilewati; pekerjaan fase berikutnya tidak dimulai.
- Keputusan `Proposed` yang menjadi prasyarat acceptance criteria sebuah gate harus diputuskan sebelum gate diajukan. Jika masih `Proposed` atau ditunda, gate berstatus **Tunda** dan acceptance criteria tidak boleh dinilai seolah keputusan itu final.

### 3.2 Ringkasan

| Gate | Akhir fase | Fokus | Keputusan atau prasyarat yang wajib dituntaskan |
|---|---|---|---|
| G0 | Phase 0 | Validation Review | — (OD-07 `Approved`; ambangnya diterapkan pada P0-05–P0-07) |
| G1 | Phase 1 | Product Selection Readiness | OD-01; spesifikasi workflow untuk Class Booking (OD-02) masih diperlukan |
| G2 | Phase 2 | Technical Readiness | OD-03, OD-08, OD-09, OD-14; OD-10 dan OD-11 diputuskan atau ditunda eksplisit; OD-12 bila pembayaran dalam scope |
| G3 | Phase 3 | Core Acceptance | OD-04 (pola); OD-13 bila WhatsApp dalam scope |
| G4 | Phase 4 | Module Acceptance + Client Deployment Readiness | OD-05, OD-06; isolasi data dibuktikan |
| G5 | Phase 5 | Client Handover Acceptance | — |
| G6 | Phase 6 | Evaluation Review | — |

OD-12 (pembayaran) dan OD-13 (WhatsApp) hanya berlaku bila termasuk scope modul terpilih.

OD-09 wajib diputuskan pada G2 karena budget performa dipakai untuk evaluasi G3. OD-10 dan OD-11 boleh ditunda eksplisit dengan alasan dan dampak yang dicatat hanya bila penundaan itu tidak memengaruhi acceptance criteria G3. Penundaan OD-11 wajib menyertakan matriks viewport minimum yang tetap dipakai untuk pengujian responsif G3; bila tidak, OD-11 harus diputuskan.

Keputusan lisensi, maintenance, dan detail komersial **tidak** menghambat pemilihan segmen dan modul (G1), tetapi wajib selesai sebelum sistem menerima data klien sungguhan atau klien pertama menyepakati proyek (G4).

#### G0 — Validation Review

| Elemen | Isi |
|---|---|
| Tujuan | Menilai apakah bukti kebutuhan cukup untuk memutuskan Proceed, Iterate, Pivot, atau Stop |
| Prasyarat | P0-01 sampai P0-07 `Done`; OD-07 `Approved` (Owner Decision 13 November 2026; klarifikasi 21 November 2026) dan ambangnya diterapkan pada P0-05–P0-07; PD-15 dan PD-16 sudah `Approved` (9 November 2026). Persetujuan mekanisme tidak berarti gate G0 sudah `Lolos` |
| Deliverable | Protokol bukti, rubrik evaluasi, Validation Evidence Log, laporan evaluasi segmen |
| Acceptance criteria | Setiap indikator pada setiap segmen memiliki bukti dengan tingkat kualitas dicantumkan; tidak ada penilaian tinggi yang hanya bersandar pada opini; ambang OD-07 diterapkan sebagaimana disetujui; kesimpulan menyebut Proceed / Iterate / Pivot / Stop beserta alasan |
| Bukti wajib | Entri log yang dapat ditelusuri (satu bisnis atau sumber per entri); rubrik terisi; catatan izin pencatatan |
| Penyetuju | Owner |
| Jika gagal | **Iterate:** kembali ke P0-05. **Pivot:** revisi hipotesis (`PRD.md` §2) dan ajukan ke Owner. **Stop:** hentikan dan catat alasannya. Phase 1 tidak dimulai tanpa Proceed |

#### G1 — Product Selection Readiness

| Elemen | Isi |
|---|---|
| Tujuan | Segmen dan workflow pertama terpilih berdasarkan bukti; keputusan produk yang diperlukan untuk merancang Core jelas |
| Prasyarat | G0 = Proceed; P1-01, P1-02, P1-08 `Done` |
| Deliverable | Keputusan segmen dan modul; spesifikasi workflow delapan aspek (`PRD.md` §6.1); hasil tinjauan keputusan `Proposed` |
| Acceptance criteria | Delapan aspek terisi (mencakup sisi pelanggan, dashboard owner, data yang disimpan, dan notifikasi); setiap subfitur wajib merujuk entri log yang membuktikan kebutuhannya; subfitur lain ditandai ditunda; tidak ada spesifikasi untuk modul yang tidak dipilih |
| Bukti wajib | Tautan ke entri log; OD-01 dan OD-02 diperbarui Owner di `PRD.md` §14 |
| Penyetuju | Owner |
| Jika gagal | Revisi spesifikasi; bila bukti tidak mendukung subfitur, kembali ke G0 (Iterate) |

#### G2 — Technical Readiness

| Elemen | Isi |
|---|---|
| Tujuan | Fondasi Core, batas arsitektur, dan standar desain cukup jelas untuk dibangun |
| Prasyarat | G1; P1-03 `Done` (OD-03, OD-08); P2-01 sampai P2-07 `Done`; PD-09, PD-10, PD-17, dan PD-18 yang menjadi prasyarat acceptance criteria sudah diputuskan |
| Deliverable | `ARCHITECTURE.md`, `DESIGN.md`, `AGENTS.md`, `README.md` final untuk lingkup Core; acceptance criteria Core; mockup disetujui |
| Acceptance criteria | (a) ARCHITECTURE memuat aturan dependensi, pemisahan komponen sistem (`ARCHITECTURE.md` §3), batas integrasi headless CMS dan Content Renderer, security baseline, strategi testing, dan operasi, serta keputusan stack (OD-03) dan pendekatan rendering (OD-08) tercatat sebagai ADR; (b) DESIGN memuat standar premium, token, metode audit aksesibilitas, dan proses design review; OD-09 wajib diputuskan; OD-10 dan OD-11 diputuskan atau ditunda eksplisit dengan alasan dan dampak terhadap G3, dan penundaan OD-11 wajib menyertakan matriks viewport minimum untuk G3; (c) audit konsistensi lintas dokumen lulus; (d) tidak ada keputusan `Proposed` yang diperlakukan sebagai `Approved`; (e) seluruh PD yang menjadi prasyarat acceptance criteria gate ini sudah diputuskan |
| Bukti wajib | ADR stack; hasil audit lintas dokumen (P2-07); acceptance criteria Core tertulis |
| Penyetuju | Owner |
| Jika gagal | Revisi dokumen terkait; gate diajukan ulang; implementasi tidak dimulai |

#### G3 — Core Acceptance

| Elemen | Isi |
|---|---|
| Tujuan | Company Profile Core memenuhi acceptance criteria sebelum modul dibangun di atasnya |
| Prasyarat | G2; seluruh task Phase 3 `Done`; pola isolasi data (OD-04) sudah diputuskan |
| Deliverable | Core berjalan beserta laporan pengujian |
| Acceptance criteria | Acceptance criteria Core (P2-05) terpenuhi: aksesibilitas terhadap target yang disetujui (otomatis dan manual dilaporkan terpisah), performa terhadap budget (OD-09), SEO/metadata, responsif terhadap matriks viewport yang diputuskan pada G2 (OD-11) atau matriks interim yang disetujui sebagai bagian dari penundaan OD-11, konten ter-render dari Static Config / Markdown melalui Content Model dan Renderer (PD-10); tidak ada fitur di luar PRD (termasuk CMS buatan sendiri) |
| Bukti wajib | Laporan pengujian berisi perintah dan hasil apa adanya; pengujian yang tidak dijalankan dinyatakan `NOT RUN` |
| Penyetuju | Owner |
| Jika gagal | Perbaiki dan uji ulang; Phase 4 tidak dimulai |

#### G4 — Module Acceptance dan Client Deployment Readiness

| Elemen | Isi |
|---|---|
| Tujuan | Modul teruji **dan** sistem siap menerima data serta bisnis nyata |
| Prasyarat | G3; seluruh task Phase 4 `Done` |
| Deliverable | Modul terpilih beserta pengujian; bukti isolasi data; hasil restore test; Client Project Scope yang disepakati |
| Acceptance criteria | (a) Modul memenuhi kontrak delapan aspek produk + enam aspek teknis dan acceptance criteria-nya, termasuk sisi pelanggan, dashboard privat (akses diuji), backend dan database, serta notifikasi; (b) isolasi data dibuktikan (`ARCHITECTURE.md` §8.4); (c) security baseline `ARCHITECTURE.md` §10 diterapkan sesuai risiko; (d) backup dan restore teruji; (e) OD-05 dan OD-06 sudah diputuskan; (f) Client Project Scope (`PRD.md` §13) disepakati dengan sign-off; (g) baseline pengukuran tercatat |
| Bukti wajib | Hasil uji termasuk uji negatif lintas klien; catatan restore test; dokumen lisensi/kepemilikan dan tanggung jawab pasca-serah; scope bertanda sign-off |
| Penyetuju | Owner |
| Jika gagal | **Tidak ada data klien sungguhan diterima.** Perbaiki dan ulang, tunda, atau hentikan bila risiko tidak dapat diterima |

#### G5 — Client Handover Acceptance

| Elemen | Isi |
|---|---|
| Tujuan | Sistem berjalan pada bisnis nyata dan diserahkan sesuai scope |
| Prasyarat | G4; deployment selesai |
| Deliverable | Sistem produksi; handover; sign-off technical acceptance |
| Acceptance criteria | Technical acceptance sesuai kriteria yang disepakati; seluruh item handover di Client Project Scope selesai; baseline dan pengukuran awal terdokumentasi; **belum ada klaim hasil bisnis** |
| Bukti wajib | Sign-off; daftar handover; hasil smoke test pasca-deployment |
| Penyetuju | Owner (dan klien untuk sign-off technical acceptance) |
| Jika gagal | Perbaikan diperlakukan sebagai Bug Fix; perubahan scope sebagai Change Request (`PRD.md` §8.3) |

#### G6 — Evaluation Review

| Elemen | Isi |
|---|---|
| Tujuan | Menilai hasil bisnis dan pola yang benar-benar reusable |
| Prasyarat | G5; periode pengukuran yang disepakati selesai |
| Deliverable | Evaluasi hasil terhadap baseline; daftar pola berulang; rekomendasi |
| Acceptance criteria | Evaluasi memakai metrik dan periode yang disepakati beserta keterbatasannya; pola reusable terbukti berulang; tidak ada abstraksi dari pola tunggal |
| Bukti wajib | Data pengukuran dan catatan keterbatasan |
| Penyetuju | Owner |
| Jika gagal | Perpanjang pengukuran atau tunda abstraksi. Productized Service tetap `Proposed` sampai Owner memutuskan |

---

## 4. Track Dokumen

Penyusunan dan review dokumentasi dipisahkan dari fase produk.

| ID | Task | Deliverable | Dependensi | Status |
|---|---|---|---|---|
| DOC-01 | Owner meninjau `PRD.md` tingkat charter dan memperbarui status keputusan di `PRD.md` §14 | PRD disetujui sebagai baseline charter | — | Done — 9 November 2026; Revisi 5 `Approved` sebagai baseline charter; status keputusan individual hanya berubah bila disetujui eksplisit |
| DOC-02 | Owner meninjau `ARCHITECTURE.md`, `DESIGN.md`, `TASK.md`, `AGENTS.md`, `README.md` | Umpan balik dan daftar konflik; **tidak memblokir Phase 0** | — | Done — 9 November 2026; audit konsistensi awal diterima; B-01–B-11 ditangani atau diberi guard; bukan pengganti P2-07 |
| DOC-03 | Konsolidasi dokumentasi: keputusan Owner, izin referensi legacy, prinsip reusable Core, dan audit lintas dokumen | Enam dokumen konsisten dan dapat berdiri sendiri | DOC-01, DOC-02 | Done — 9 November 2026: konsolidasi diterapkan, diaudit (`docs/audits/DOC-03-VERIFICATION-REPORT.md` PASS), dan **diterima Owner** |
| DOC-04 | Organisasi dokumentasi permanen: pindahkan seluruh supporting docs ke `docs/`, buat indeks, tetapkan aturan `AGENTS.md` §2.1 | `docs/README.md`, struktur `docs/`, `AGENTS.md` §2.1 | DOC-01, DOC-03 | Done — 10 November 2026: 9 dokumen dipindahkan dengan hash identik; `docs/README.md` dibuat; `AGENTS.md` §2.1 ditambahkan; audit K-01–K-07. **Owner acceptance belum tercatat**; temuan verifikasi diperbaiki pada DOC-04-REPAIR. Diverifikasi ulang 28 November 2026: tetap tidak ditemukan catatan acceptance Owner; status tetap **belum tercatat** |
| DOC-04-VERIFY | Verifikasi independen hasil organisasi dokumentasi DOC-04 | `docs/audits/DOC-04-VERIFICATION-REPORT.md` | DOC-04 | Done — 10 November 2026: 18 file Markdown, 16 Markdown link (0 broken), 9/9 hash cocok; 2 Critical, 8 Major, 6 Minor, 4 Observation; status NEEDS OWNER DECISION |
| DOC-04-REPAIR | Perbaikan objektif temuan DOC-04-VERIFY V-03–V-16 tanpa mengubah keputusan Owner | `docs/audits/DOC-04-REPAIR-REPORT.md` | DOC-04-VERIFY | Done — 10 November 2026: V-03–V-16 diselesaikan; struktur, link, indeks, dan status tervalidasi; status PASS. Catatan historis 10 November 2026: OD-07 saat itu `Open`, BD-01/BD-02 terbuka, P0-05 `Not Started`. Status terkini: OD-07 `Approved` (13 November 2026), BD-01/BD-02 `CLOSED/RESOLVED`, P0-05 tetap `Not Started` menunggu operational readiness |
| DOC-05 | Catat PD-25 (arah platform Supabase + Cloudflare) di Decision Register dan selaraskan dokumen terkait tanpa menetapkan komponen/produk yang masih Open | PRD.md §14, ARCHITECTURE.md, README.md, TASK.md | DOC-04 | Done — 6 Desember 2026: backup di ~/titis-backups/pd25-20261206-205214/; sha256 sebelum PRD.md d7f332dd…, ARCHITECTURE.md 8bfb7c18…, README.md 4d57681b…, TASK.md 8a6e1fe5…; AGENTS.md/docs/SECURITY.md/docs/README.md tetap identik; diff -u backup vs current diverifikasi. |
| DOC-06 | Selaraskan docs/SECURITY.md dengan PD-25 (baris 32, 48, 97, 165) dan tambahkan status FAIL di bagian 4; dokumen Approved, revisi memerlukan persetujuan Owner | docs/SECURITY.md, TASK.md | DOC-05 | Not Started |

DOC-02 boleh berjalan paralel dengan DOC-01. Hasil review DOC-02 tidak menggantikan persetujuan PRD pada DOC-01. Audit awal DOC-02 juga **bukan** P2-07; P2-07 tetap `Not Started` sampai Phase 2. `ARCHITECTURE.md` dan `DESIGN.md` tidak otomatis menjadi `Approved` karena DOC-01 atau DOC-02.

Urutan finalisasi dokumen: PRD (charter) → TASK untuk validasi → validasi calon klien → pilih segmen dan modul → evaluasi tech stack → ARCHITECTURE → DESIGN → AGENTS → README. ARCHITECTURE dan DESIGN tidak difinalisasi sebelum kebutuhan bisnis dan modul pertama diketahui (P2-01 sampai P2-04).

---

## 5. Phase 0 — Market Validation

**Tujuan:** membuktikan ada masalah operasional nyata yang layak diselesaikan sebelum membangun apa pun (PD-06). Validasi berfokus pada **interaksi antara perusahaan dan pelanggan**; kandidat fitur (`PRD.md` §6.2) tidak dikerjakan sebelum divalidasi.

**Expected outcome:** Validation Evidence Log dan laporan evaluasi segmen yang cukup bagi Owner untuk memutuskan Proceed, Iterate, Pivot, atau Stop.

**Prasyarat sebelum P0-01:** DOC-01 `Done`; PD-15 (decision gate) dan PD-16 (mekanisme validasi pasar) `Approved` pada 9 November 2026. Prasyarat ini telah terpenuhi. Phase 0 tetap `Not Started` sampai ada task `P0-xx` yang benar-benar dimulai; G0 belum diajukan dan belum `Lolos`.

| ID | Task | Deliverable | Dependensi | Status |
|---|---|---|---|---|
| P0-01 | Tetapkan protokol pengumpulan bukti: izin pencatatan, data minimum, penyimpanan | Protokol (§10.1) disetujui Owner | DOC-01 | Done (protokol) — 9 November 2026: protokol lengkap operasional disusun di §10.1. **Owner acceptance: RECORDED** — 12 November 2026, Owner menyatakan: "Setuju. Saya menyetujui protokol P0-01 pada TASK.md §10.1 untuk digunakan dalam pelaksanaan validasi P0-05."; **BD-01 CLOSED/RESOLVED**. Amendment protokol D1–D8 diterapkan 11 November 2026 (Revisi 13); Keputusan Owner G17 (Alternatif A) dan G19 (observasi staf) didokumentasikan 12 November 2026 (Revisi 14); penerapan amendment dan keputusan tersebut **bukan** acceptance |
| P0-02 | Tetapkan rubrik evaluasi enam indikator dan **usulkan** ambang kelulusan untuk keputusan Owner (OD-07) | Rubrik (§10.2); usulan OD-07 (Alternatif A/B/C + rekomendasi B); aturan Proceed/Iterate/Pivot/Stop; **OD-07 Owner Decision D1–D14 recorded (13 Nov 2026)** | DOC-01 | Done — 9 November 2026: rubrik lengkap di §10.2; usulan OD-07 diserahkan; **Owner Decision D1–D14 dicatat 13 November 2026 (§10.2.3.2); seluruh komponen OD-07 keputusan final; BD-02 status → lihat rekonsiliasi §10.2.3.3** |
| P0-03 | Susun daftar kandidat segmen bisnis | Daftar kandidat segmen (`docs/market-validation/P0-03-CANDIDATE-SEGMENTS.md`) | DOC-01 | Done — 10 November 2026: daftar 7 kandidat segmen dengan analisis lengkap, matriks perbandingan, FAKTA/HIPOTESIS/ASUMSI/PERTANYAAN WAWANCARA terpisah |
| P0-04 | Finalisasi panduan wawancara berbasis perilaku nyata | Interview guide final (`docs/market-validation/P0-04-INTERVIEW-GUIDE.md`; dasar: §10.2) | P0-02 | Done — 28 November 2026: panduan wawancara lengkap diperbarui untuk OD-07 D1–D14, K-09, SEG-01 (Studio A–E, Model A/B/C, Class+Facility Booking parallel, 30-40 menit, netral/perilaku) |
| P0-04-REVIEW | Independent review of P0-04 Interview Guide | Review report (`docs/market-validation/P0-04-OWNER-REVIEW.md`) | P0-04 | Done — 10 November 2026: audit metodologis 7 areas completed; 2 Blocker Dependencies (P0-01 acceptance, OD-07), 4 Minor, 4 Observation; P0-04 passes methodologically, P0-05 blocked pending OD-07 + P0-01 verification. Catatan historis: status blocker tersebut berlaku 10 November 2026; OD-07 `Approved` 13 November 2026 dan BD-01/BD-02 `CLOSED/RESOLVED` |
| OD-07-REVIEW | Independent review of OD-07 alternatives for Owner decision | Review report (`docs/decisions/OD-07-OWNER-REVIEW.md`) | P0-02, P0-04-REVIEW | Done — 10 November 2026: audit 4 alternatives (Lean/Balanced/Conservative/Custom) against 12 criteria; 2 Blocker Dependencies (P0-01 acceptance, OD-07 decision), 4 Minor; decision matrix + 13 mandatory dan 2 conditional OD-07 components provided (15 komponen total; 9 kelompok keputusan mikro; 16 baris keputusan); Owner must choose among Lean/Balanced/Conservative/Custom; belum ada alternatif yang dipilih; **tidak ada alternatif yang dilarang**. Catatan historis: Owner memilih Alternatif B — Balanced pada 13 November 2026 |
| P0-05 | Lakukan wawancara dan observasi | Catatan mentah per bisnis | P0-01, P0-03, P0-04; OD-07 `Approved` (13 November 2026) | Not Started — **BD-01 CLOSED/RESOLVED**; **BD-02 CLOSED/RESOLVED**; **K-09 `Approved` (21 November 2026)**; tidak lagi diblokir OD-07/BD-02/K-09; hanya menunggu operational readiness (§10.1.15) + Pilot Readiness Gate (File 18) |
| P0-06 | Isi Validation Evidence Log | Log terisi (template §10.1.11) | P0-05 | Not Started |
| P0-07 | Evaluasi segmen terhadap enam indikator dan identifikasi masalah interaksi perusahaan–pelanggan yang paling terbukti; rekomendasikan Proceed / Iterate / Pivot / Stop | Laporan evaluasi segmen | P0-02, P0-06 | Not Started |

Urutan dan definisi selesai:

1. **P0-01, P0-02, P0-03** dapat berjalan paralel setelah DOC-01. P0-01 selesai ketika protokol bukti disetujui Owner. P0-02 selesai ketika rubrik enam indikator tersedia dan usulan OD-07 diserahkan; P0-02 **tidak** menetapkan OD-07. P0-03 selesai ketika daftar kandidat segmen tersedia.
2. **P0-04** selesai ketika panduan wawancara final berbasis perilaku nyata tersedia, setelah rubrik P0-02.
3. **OD-07 sudah diputuskan Owner (13 November 2026; klarifikasi 21 November 2026).** Ambangnya wajib diterapkan pada P0-05–P0-07. P0-05 tetap `Not Started` sampai operational readiness terpenuhi.
4. **P0-05** selesai ketika catatan mentah per bisnis tersedia dengan izin pencatatan. **P0-06** selesai ketika Validation Evidence Log terisi untuk setiap entri. **P0-07** selesai ketika laporan evaluasi segmen memuat enam indikator, tingkat bukti, keterbatasan, dan rekomendasi.
5. Hasil P0-05 sampai P0-07 diserahkan ke Owner pada G0; hanya Owner yang menyatakan `Lolos`, `Ulang`, `Tunda`, atau `Hentikan`.

> **Catatan rekonsiliasi 28 November 2026 (persiapan P0-05 — Tahap 1):** 15 dokumen draft di `docs/market-validation/P0-05-PREPARATION/` dicatat Owner sebagai **draft persiapan** — **bukan** izin fieldwork dan **bukan** perubahan status task. `P0-05` tetap `Not Started`. (Laporan P0-05 menyebut acceptance 21 November 2026; tidak ada catatan acceptance lain, sehingga rekonsiliasi ini mencatatnya kembali pada 28 November 2026.) Status **K-09: `Approved` (21 November 2026)** — Single Provisional Segment untuk SEG-01 Studio Yoga Independen (5 bisnis, Model A/B/C eligible, Class+Facility Booking parallel). Keputusan K-09 dicatat oleh Owner 21 November 2026; klaim sebelumnya "PROPOSED/unresolved" dikoreksi.
>
> **Catatan rekonsiliasi 28 November 2026 (persiapan P0-05 — Tahap 2):** 3 dokumen tambahan dibuat di `docs/market-validation/P0-05-PREPARATION/`: (16) Interview Notes Template (Studio A–E pseudonymous, FAKTA/HIPOTESIS/INTERPRETASI/TIDAK TERJAWAB columns), (17) OD-07 Scoring Rubric (exact D1–D14, High/Medium/Low gaps marked `OWNER CLARIFICATION REQUIRED`), (18) Pilot Readiness Gate (separate from OD-07 threshold). Semua **draft persiapan**, bukan izin fieldwork. `P0-05` tetap `Not Started`.

Phase 0 **tidak** menunggu DOC-02 maupun audit legacy (P1-07). **Gate: G0** (§3).

Aturan: jangan memilih segmen karena modulnya menarik dibuat; jangan memilih modul karena bagus untuk portofolio.

---

## 6. Phase 1 — Product & Technical Decisions

**Tujuan:** mengubah keputusan `Open` menjadi keputusan berdasarkan bukti Phase 0.

**Expected outcome:** segmen dan workflow pertama terpilih; keputusan teknis, lisensi, dan tanggung jawab pasca-serah diambil **pada waktunya** (kolom "Wajib selesai sebelum").

| ID | Task | Menutup | Dependensi | Wajib selesai sebelum | Status |
|---|---|---|---|---|---|
| P1-01 | Putuskan segmen bisnis pertama | OD-01 | G0 (Proceed) | G1 | Not Started |
| P1-02 | Dokumentasikan pemilihan Class Booking (OD-02) dan lengkapi spesifikasi One Core Operational Workflow (delapan aspek; mencakup sisi pelanggan, dashboard owner, data, dan notifikasi) | — | P1-01 | G1 | Not Started |
| P1-03 | Evaluasi tech stack yang masih `Open` (backend, database, authentication, testing, hosting) dan pendekatan rendering memakai kriteria `ARCHITECTURE.md` §11. Frontend baseline PD-24 tidak dievaluasi ulang tanpa keputusan Owner | OD-03, OD-08 | P1-02 | G2 | Not Started |
| P1-04 | Putuskan pola isolasi data dan model deployment (kriteria `ARCHITECTURE.md` §8.3) | OD-04 | P1-02 | G3 (pola); G4 (pembuktian) | Not Started |
| P1-05 | Putuskan lisensi dan kepemilikan per jenis aset (`PRD.md` §11) | OD-05 | DOC-01 | G4, dan sebelum repository dipublikasikan | Not Started |
| P1-06 | Tentukan Post-Deployment Responsibility dan model maintenance (`PRD.md` §8.2) | OD-06 | P1-04 | G4, dan sebelum proyek klien pertama disepakati | Not Started |
| P1-07 | Audit task dan keputusan legacy (§9) | — | — | Sebelum reuse kode atau keputusan lama | Not Started |
| P1-08 | Tinjau status keputusan `Proposed` (PD-07–PD-14, PD-17, PD-18): setujui, ubah, tolak, atau tunda. PD yang ditunda tidak boleh menjadi prasyarat gate yang bergantung padanya (`§3.1`) | PD-07–PD-14, PD-17, PD-18 | G0 (Proceed) | G1 | Not Started |
| P1-09 | **Telaah Regulasi Perlindungan Data Pribadi.** Penanggung jawab: Owner. Identifikasi regulasi yang berlaku dan implikasinya terhadap pengumpulan, penggunaan, penyimpanan, retensi, penghapusan, serta pemrosesan data pribadi dalam layanan TITIS. Telaah substansi hukum melibatkan pihak yang kompeten di bidang hukum. | — | — | G4, dan sebelum pemrosesan data klien sungguhan | Not Started |

> **Dokumen input keamanan (P1-08):** `docs/SECURITY.md` v0.2 (Draft — for Owner Review; not Approved), berisi katalog SEC-01 sampai SEC-14. Gunakan sebagai bahan review PD-17 dan periksa konsistensinya terhadap `ARCHITECTURE.md` §1A.13, §7, §8.4, §10, serta gate G4. Keberadaan dokumen ini tidak mengubah status PD-17 atau keputusan Open lainnya.

> **Status terkini SECURITY.md (2026-12-06):** `docs/SECURITY.md` v0.2 kini **Approved** (versi tetap 0.2); status ini menggantikan `Draft — for Owner Review; not Approved` pada catatan input P1-08 di atas. Persetujuan ini tidak mengubah status PD-17 (`Proposed`) atau keputusan Open lainnya. Tindak lanjut: evaluasi penambahan status `FAIL` pada §4 SECURITY.md dilakukan pada revisi berikutnya, sebelum verifikasi keamanan formal dimulai; §4 tidak diubah pada persetujuan v0.2.

> **Catatan eksperimen (22 November 2026):** Repository berisi **implementasi eksperimen Phase 1 yang lengkap** (TITIS Core demo website, health API, local PostgreSQL, unit & E2E tests, security headers, database migration cleanup), tetapi implementasi itu **bukan** task `P1-xx` dan **tidak mengubah status** di tabel ini. `P1-01`–`P1-08` tetap `Not Started`; `OD-03`, `OD-04`, `OD-08`, `OD-09`, `OD-10`, `OD-11`, `OD-12`, `OD-13`, `OD-14` dan keputusan `Open`/`Proposed` lain tetap tidak berubah. Audit lengkap ada di `ARCHITECTURE.md` §1A dan §1A.23. Eksperimen bersifat **provisional dan reversible**; tidak boleh dianggap deliverable task, tidak boleh menjadi dasar untuk menerima data klien, dan tidak boleh diperlakukan sebagai keputusan arsitektur final tanpa persetujuan Owner melalui gate G1/G2.

Catatan dependensi:

- P1-05 tidak bergantung pada G0 dan dapat berjalan paralel dengan Phase 0.
- P1-07 tidak memblokir market validation.
- Keputusan keamanan, isolasi, data, dan deployment (P1-04, P1-06) wajib selesai sebelum sistem menerima data klien sungguhan.
- Telaah regulasi perlindungan data pribadi (P1-09) wajib selesai sebelum G4 dan sebelum TITIS memproses data klien sungguhan.

**Gate: G1** (§3).

---

## 7. Phase 2 — Core Design & Architecture

**Tujuan:** menetapkan fondasi dan batas berdasarkan keputusan Phase 1.

**Expected outcome:** arsitektur, fondasi desain, dan acceptance criteria Core yang disetujui Owner.

| ID | Task | Menutup | Dependensi | Status |
|---|---|---|---|---|
| P2-01 | Finalisasi `ARCHITECTURE.md`: aturan dependensi, pemisahan komponen sistem, kontrak modul, batas integrasi headless CMS dan Content Renderer, hak akses dashboard dan kebutuhan backend, frontend baseline PD-24/ADR-001, serta ADR stack yang masih `Open` | OD-12, OD-13, OD-14 (bila berlaku) | G1, P1-03 | Not Started |
| P2-02 | Finalisasi fondasi `DESIGN.md`: token, standar premium, metode audit aksesibilitas, budget performa, cakupan tema/bahasa/motion | OD-09, OD-10 | G1 | Not Started |
| P2-03 | Finalisasi `AGENTS.md` sesuai keputusan teknis | — | P2-01 | Not Started |
| P2-04 | Finalisasi `README.md` | — | P2-01, P2-02 | Not Started |
| P2-05 | Tetapkan acceptance criteria Core (termasuk render konten dari Static Config / Markdown melalui Content Model/Renderer dengan Next.js App Router, serta batas Server/Client) | — | P2-01, P2-02 | Not Started |
| P2-06 | Mockup company profile, fitur pelanggan, dan dashboard owner (HP dan desktop) untuk modul terpilih; tetapkan matriks viewport | OD-11 | P2-02, G1 | Not Started |
| P2-07 | Audit konsistensi lintas dokumen dan catat hasilnya | — | P2-01 sampai P2-06 | Not Started |

Catatan: fondasi design system dan standar Core (P2-02) dapat disiapkan tanpa menunggu detail layar modul; layar fitur pelanggan dan dashboard owner hanya untuk modul yang sudah dipilih. **Gate: G2** (§3).

---

## 8. Phase 3–6 (Placeholder)

Belum dipecah menjadi task detail. Dipecah ketika kriteria "mulai dipecah" terpenuhi.

### Phase 3 — Core Implementation

- **Tujuan:** Company Profile Core berjalan sesuai arsitektur dan desain yang disetujui, menggunakan Next.js App Router (PD-24). Sumber konten default adalah Static Config / Markdown; integrasi headless CMS hanya jika proyek membutuhkannya; tidak ada task membangun custom CMS (PD-19).
- **Expected outcome:** Core lolos acceptance criteria Core (P2-05).
- **Acceptance gate:** G3.
- **Dependensi:** G2.
- **Mulai dipecah ketika:** G2 lolos dan acceptance criteria Core tertulis.

### Phase 4 — First Operational Module

- **Tujuan:** satu workflow operasional terpilih selesai dan teruji, mencakup sisi pelanggan, dashboard privat (termasuk kerangka login, layout, dan navigasi) dengan Next.js App Router, backend dan database, serta notifikasi.
- **Expected outcome:** modul memenuhi kontrak delapan aspek produk + enam aspek teknis.
- **Acceptance gate:** G4.
- **Dependensi:** G3; pola isolasi data (OD-04) sudah diputuskan.
- **Mulai dipecah ketika:** G3 lolos dan spesifikasi modul final.

### Phase 5 — First Client Deployment

- **Tujuan:** sistem berjalan pada bisnis nyata dan diserahkan sesuai scope.
- **Expected outcome:** technical acceptance ditandatangani; baseline pengukuran tercatat.
- **Acceptance gate:** G5.
- **Dependensi:** G4 (termasuk Client Deployment Readiness).
- **Mulai dipecah ketika:** G4 lolos dan Client Project Scope disepakati.

### Phase 6 — Evaluation & Reusability

- **Tujuan:** menilai hasil bisnis dan pola yang terbukti dapat dipakai ulang.
- **Expected outcome:** evaluasi terhadap baseline dan daftar pola berulang.
- **Acceptance gate:** G6.
- **Dependensi:** G5; periode pengukuran selesai.
- **Mulai dipecah ketika:** G5 lolos.

---

## 9. Audit Task dan Keputusan Legacy

Task dan keputusan dari konsep sebelumnya **tidak dihapus dan tidak otomatis `Superseded`**. Status lama adalah **catatan historis per 2026-10-11** dari catatan proyek; belum diverifikasi ulang terhadap repository dan tidak otomatis berlaku untuk konsep sekarang. Setiap item diaudit lalu diklasifikasikan:

| Klasifikasi | Arti |
|---|---|
| Reusable | Masih berlaku dan dapat dipakai apa adanya |
| Revise | Relevan, tetapi perlu disesuaikan dengan konsep baru |
| Superseded | Tidak berlaku lagi (dengan alasan) |

| Kelompok legacy | Status historis | Hasil audit |
|---|---|---|
| TITIS-001 sampai TITIS-008, TITIS-010, TITIS-011, TITIS-013 | Done | Belum diaudit |
| TITIS-009 (review desain) | Needs revision | Belum diaudit |
| TITIS-012 (rekonsiliasi dokumen) | Open | Belum diaudit |
| TITIS-014 (gate kesiapan Phase 0 lama) | Blocked | Belum diaudit |
| TITIS-101 dan seterusnya (scaffold, implementasi) | Blocked | Belum diaudit |
| Keputusan DEC-001 sampai DEC-008 | Approved | Belum diaudit |
| Keputusan DEC-009, DEC-010, DEC-016 | Belum disetujui | Belum diaudit |
| Keputusan desain Owner (bahasa, tema, WCAG 2.2 AA, target Lighthouse) | Tercatat | Dibawa ke `DESIGN.md` sebagai `Proposed` (OD-09, OD-10, PD-18); belum diaudit |
| Dokumen legacy (`DATABASE.md`, `SECURITY.md`, `TESTING.md`, bila ada) | Dokumen konsep lama | Belum diaudit; bukan sumber kebenaran |

Sebagian item kemungkinan berklasifikasi Revise atau Superseded karena khusus untuk konsep lama (mis. POS atau operasional bisnis tertentu). Task legacy yang membangun CMS atau dashboard editor konten sendiri kemungkinan berklasifikasi Superseded karena PD-19; yang membangun POS atau modul internal perusahaan kemungkinan Superseded atau Revise karena PD-23. Klasifikasi bergantung pada audit (P1-07), bukan asumsi. Dokumen legacy tidak digunakan sebagai sumber keputusan baru tanpa audit.

### 9.1 Izin referensi legacy (9 November 2026)

Owner memberi izin penggunaan **konseptual** atas `DATABASE.md`, `SECURITY.md`, dan `TESTING.md` dari proyek legacy. Izin ini bersifat historis: dokumen legacy bukan sumber keputusan aktif, tidak boleh disalin ke `/tis`, dan tidak boleh menjadi dependency yang wajib tersedia. Dokumen utama TITIS harus dapat berdiri sendiri.

| Dokumen | Boleh dijadikan referensi | Tidak boleh |
|---|---|---|
| `DATABASE.md` | Konvensi identifier; penanganan uang dan tanggal; retensi; relasi dan constraints; disiplin migration; prinsip integritas data | Entity model CMS, Booking, POS, Order, atau Payment sebagai schema TITIS baru |
| `SECURITY.md` | Threat modeling; security boundary; RLS dan database grants sebagai pola bila backend mendukung; authorization checklist; secret management; negative-access testing; security review dan incident handling | Matriks izin legacy sebagai authorization model TITIS baru |
| `TESTING.md` | Testing pyramid; unit, component, integration, database, dan E2E testing; test data dan fixtures; pengujian keamanan; release checklist | Test case Booking/POS sebagai kebutuhan testing TITIS baru |

Batas umum:

1. Keputusan legacy tidak menjadi `Approved` hanya karena izin ini.
2. Tidak ada file legacy yang diubah, disalin, dipindahkan, atau digabungkan.
3. Bila prinsip legacy bertentangan dengan dokumen TITIS, dokumen TITIS yang berlaku.
4. Izin ini **bukan** audit. `P1-07` tetap `Not Started` dan hanya berlaku sebelum reuse kode atau keputusan lama.
5. Rincian integrasi arsitektur ada di `ARCHITECTURE.md` §18.

### 9.2 Audit awal legacy (bukan P1-07)

Pemeriksaan awal pada 9 November 2026 dilakukan read-only terhadap proyek legacy, tanpa membaca `.env`, secret, `node_modules`, `dist`, cache, atau build output. Hasil:

- Tidak ditemukan file SQL, migration, atau RLS policy.
- Tidak ditemukan implementasi backend, authentication, RPC/API, atau business logic.
- Tidak ditemukan database test; sumber legacy berupa scaffold Vite/React dengan satu smoke test `HomePage`.
- `TITIS-103` dan `TITIS-104` berstatus `Blocked`.
- Klaim dokumen legacy tentang migration dan RLS belum memiliki artifact implementasi yang dapat diverifikasi.

Konsekuensi: tidak ada artifact implementasi legacy yang diadopsi. Yang diintegrasikan hanya prinsip konseptual yang tercatat di `ARCHITECTURE.md` §8.5, §10.5, dan §13.1. Pemeriksaan ini **bukan** P1-07; audit penuh dan keputusan reuse tetap `Not Started`.

---

## 10. Panduan Wawancara dan Validation Evidence Log

### 10.1 Protokol Pengumpulan Bukti (P0-01 — protokol disusun; acceptance Owner tercatat 12 November 2026)

Protokol ini mengatur pengumpulan bukti untuk Market Validation Phase 0. Protokol bersifat **operasional** dan dapat digunakan langsung oleh Owner untuk menjalankan validasi pasar secara konsisten dan bertanggung jawab.

> **Status acceptance:** Protokol ini adalah deliverable P0-01 dan sudah disusun. **Acceptance Owner tercatat 12 November 2026**: "Setuju. Saya menyetujui protokol P0-01 pada TASK.md §10.1 untuk digunakan dalam pelaksanaan validasi P0-05." **BD-01 CLOSED/RESOLVED**. **OD-07 `Approved`** (13 November 2026; klarifikasi 21 November 2026); **BD-02 CLOSED/RESOLVED**. P0-05 tetap `Not Started` sampai operational readiness terpenuhi.

---

#### 10.1.1 Tujuan Pengumpulan Bukti

1. **Membuktikan adanya masalah operasional nyata** dalam interaksi antara perusahaan dan pelanggan (bukan asumsi atau opini).
2. **Mengumpulkan bukti berkualitas** (Pengalaman, Bukti Perilaku, Bukti Komersial) untuk enam indikator evaluasi segmen (`PRD.md` §9.2).
3. **Menghasilkan Validation Evidence Log** yang dapat ditelusuri (traceable) per bisnis/sumber bukti.
4. **Menyediakan dasar bagi Owner** untuk memutuskan Proceed / Iterate / Pivot / Stop pada Gate G0.

> **Batasan:** Protokol ini **tidak** mengumpulkan data responden aktual pada task P0-01. Pengumpulan data nyata dilakukan pada P0-05 setelah OD-07 diterapkan dan operational readiness terpenuhi.

---

#### 10.1.2 Jenis Bukti yang Dikumpulkan

| Kategori | Deskripsi | Contoh |
|---|---|---|
| **Bukti Perilaku (Behavioral Evidence)** | Proses, kejadian, atau dokumen yang benar-benar diamati atau terlihat | Catatan manual, spreadsheet, screenshot sistem, foto alur kerja, observasi langsung |
| **Bukti Komersial (Commercial Evidence)** | Indikasi kesediaan membayar: sudah membayar solusi, meminta proposal, berkomitmen beli | Invoice langganan SaaS, tanda terima deposit, email permintaan penawaran, kontrak existing vendor |
| **Pengalaman (Experience)** | Narasi responden tentang masalah yang pernah terjadi | "Bulan lalu dua pelanggan double-booked, kami harus refund manual" |
| **Opini (Opinion)** | Pernyataan minat tanpa bukti pendukung | "Fitur booking otomatis kelihatannya bagus" |

**Aturan wajib:** Penilaian tinggi pada indikator **tidak boleh** hanya bersandar pada tingkat bukti "Opini" (`PRD.md` §9.4). Setiap penilaian indikator **wajib** mencantumkan tingkat buktinya.

---

#### 10.1.3 Cara Memperoleh Bukti

**Ruang lingkup responden (D8; Keputusan Owner G17):** Wawancara formal P0-05 hanya dilakukan dengan **pemilik bisnis / pengambil keputusan**. **Manajer dan staf bukan responden formal.** Jangan mewawancarai siswa, pelanggan, pasien, anak, atau end user lain, dan jangan mengumpulkan data pribadi mereka. Observasi operasional hanya dengan izin pemilik bisnis dan tanpa mengidentifikasi staf, pelanggan, siswa, atau individu lain. Jangan menyalin dokumen NDA atau mencatat isi catatan bisnis yang dilindungi.

**Observasi staf dan klarifikasi informal (Keputusan Owner G19):**

1. Observasi proses kerja hanya boleh dilakukan dengan izin pemilik bisnis.
2. Sebelum observasi, staf yang terlibat diberi **pemberitahuan lisan singkat**. Pemberitahuan ini bukan consent formal, tidak memerlukan formulir, dan tidak menjadikan staf sebagai responden.
3. Pertanyaan klarifikasi informal diperbolehkan secara terbatas, hanya untuk memahami langkah atau proses kerja yang sedang diamati.
4. Pertanyaan klarifikasi tidak boleh membahas pendapat pribadi, performa, kebiasaan, atau penilaian terhadap staf.
5. Jawaban klarifikasi **tidak direkam, tidak dikutip, dan tidak dicatat sebagai data responden**.
6. Keberatan staf cukup disampaikan tanpa perlu memberikan alasan. Keberatan wajib dihormati dengan menghentikan atau menyesuaikan observasi terhadap aktivitas yang bersangkutan.
7. Izin pemilik bisnis tidak dapat mengesampingkan keberatan staf. Jika aktivitas yang keberatan tidak dapat dipisahkan dari observasi, sesi observasi dihentikan.
8. Nama dan identitas staf tidak boleh dicatat, termasuk identitas yang tidak sengaja terlihat atau terdengar pada nota, layar, jadwal, atau materi lain.
9. Jangan memotret wajah atau merekam audio staf.
10. Jika identitas staf telanjur masuk ke catatan, identitas tersebut harus segera dihapus atau disamarkan dan tidak boleh disalin ke materi lain.
11. Catatan observasi hanya membahas proses dan alur kerja, bukan individu.
12. Observasi tidak boleh digunakan untuk penilaian atau evaluasi performa staf.

Gunakan kombinasi metode sesuai akses yang tersedia (`PRD.md` §9.3):

| Metode | Deskripsi | Persiapan |
|---|---|---|
| **Wawancara terstruktur** | Pertanyaan terbuka berbasis perilaku nyata (§10.2) | Panduan wawancara final (P0-04), formulir izin pencatatan |
| **Observasi proses kerja** | Mengamati langsung alur operasional (dengan izin) | Checklist observasi, izin tertulis dari pemilik bisnis |
| **Tinjauan dokumen operasional** | Melihat catatan manual, spreadsheet, sistem existing (dengan izin) | Daftar dokumen yang diminta, formulir izin akses dokumen |
| **Pemeriksaan solusi existing** | Mengevaluasi tools/SaaS yang sedang dipakai | Akses demo/trial, screenshot, dokumentasi vendor |

**Larangan:** Jangan memulai dengan menjelaskan ide TITIS. Jangan mengajukan pertanyaan yang mengarahkan (leading questions).

---

#### 10.1.4 Izin Pencatatan dari Responden

**Prinsip:** *default deny*. Izin **harus** dicatat **sebelum** menyimpan catatan, rekaman, foto, dokumen, atau ringkasan apa pun. Izin untuk satu metode **tidak** berarti izin untuk metode lain. Ruang lingkup yang tidak dipilih **tidak diizinkan**.

**Ruang lingkup izin (dipilih terpisah):**

| No | Ruang lingkup | Catatan |
|---|---|---|
| 1 | **Catatan tulisan tangan** | Opsi pencatatan paling tidak intrusif; harus tersedia dan boleh ditawarkan lebih dulu |
| 2 | **Catatan diketik/digital** | Termasuk mengetik di laptop/tablet |
| 3 | **Rekaman audio** | Transkripsi adalah turunan audio dan juga memerlukan izin catatan |
| 4 | **Fotografi** | Termasuk foto layar/dokumen; jangan memotret orang tanpa izin terpisah |
| 5 | **Tinjauan dokumen/screenshot** | Melihat dan menyalin dokumen/screenshot yang diizinkan |
| 6 | **Observasi (kehadiran)** | Hadir mengamati area yang diizinkan |
| 7 | **Catatan observasi tertulis** | Menulis hasil observasi; berbeda dari izin kehadiran |
| 8 | **Identitas bisnis** | Mencatat nama bisnis; tanpa izin ini gunakan kode |
| 9 | **Kontak follow-up** | Menyimpan kontak untuk pertanyaan lanjutan |
| 10 | **Kutipan dalam laporan** | Mengutip pernyataan, dipersamarkan dan tanpa detail unik |

**Aturan wajib:**

1. Izin dicatat sebelum wawancara/observasi dimulai dan sebelum menyimpan apa pun.
2. Setiap ruang lingkup dicentang terpisah; tidak ada centang otomatis; diam bukan izin.
3. Ruang lingkup yang tidak dicentang tidak boleh dilakukan, termasuk menafsirkan izin catatan sebagai izin audio/foto/dokumen.
4. Ringkasan dari memori adalah pencatatan dan memerlukan izin. Jika semua pencatatan ditolak, tidak ada ringkasan substantif (§10.1.12).
5. Izin dapat ditarik kapan saja; data ruang lingkup yang ditarik dihapus dalam 7 hari kerja.
6. Data tanpa izin tidak boleh masuk Validation Evidence Log.
7. Catatan penolakan/penarikan adalah catatan administrasi, bukan bukti validasi, dan bukan bukti negatif.
8. Jangan mewawancarai anak atau orang dewasa rentan; jangan mengumpulkan data pribadi pelanggan/siswa/pasien.
9. Jangan menyalin dokumen yang dilarang NDA; catat hanya fakta turunan yang diizinkan.

| Komponen Izin | Wajib Dicatat |
|---|---|
| Identitas sesi | Tanggal, waktu, lokasi umum, peran responden (pemilik/pengambil keputusan; manajer/staf bukan responden formal). Tanpa nama pelanggan/end user. |
| Ruang lingkup izin | Sepuluh pilihan pada tabel di atas, masing-masing dicentang atau tidak |
| Batas | Tidak mencakup data pelanggan/siswa/pasien/anak, data kesehatan, kredensial, atau dokumen NDA |
| Durasi | Kelas 1/2 dihapus maksimal 30 hari setelah P0-07; penarikan 7 hari kerja; Stop 14 hari; arsip Kelas 3 maksimal 6 bulan setelah keputusan G0 final (§10.1.10) |
| Akses | Owner TITIS; AI hanya sesuai §10.1.8 (Kelas 2 lokal; Kelas 3 eksternal) |
| Penarikan izin | Dapat ditarik kapan saja; pencatatan berhenti; data ruang lingkup yang ditarik dihapus dalam 7 hari kerja |
| Tanda tangan / konfirmasi | Tanda tangan fisik atau konfirmasi tertulis (WhatsApp/email) dengan timestamp dan ruang lingkup yang disetujui |
| Konsekuensi menolak | Tidak ada sanksi; wawancara tanpa pencatatan tetap boleh; isinya tidak menjadi bukti |

**Format pencatatan izin (contoh):**
```markdown
### Izin Pencatatan — Entri #<nomor>
- Tanggal: 2026-11-XX
- Responden: <peran> — <nama bisnis hanya jika izin identitas; jika tidak, kode sesi>
- Ruang lingkup: [ ] Catatan tulisan tangan  [ ] Catatan diketik/digital  [ ] Rekaman audio
  [ ] Fotografi  [ ] Tinjauan dokumen/screenshot  [ ] Observasi (kehadiran)
  [ ] Catatan observasi tertulis  [ ] Identitas bisnis  [ ] Kontak follow-up  [ ] Kutipan
- Batas: Tidak mencakup data pelanggan/siswa/pasien/anak, data kesehatan, kredensial, atau dokumen NDA
- Durasi penyimpanan: maksimal 30 hari setelah P0-07; penarikan 7 hari kerja; Stop 14 hari
- Akses: Owner TITIS (Aria); AI hanya sesuai §10.1.8
- Penarikan izin: Dapat ditarik kapan saja; data dihapus dalam 7 hari kerja
- Konfirmasi: <tanda tangan / "Ya, saya setuju untuk catatan tulisan tangan dan observasi via WhatsApp 2026-11-XX 14:30">
```

**Catatan:** Ruang lingkup yang tidak dicentang = tidak diizinkan. Jika responden menolak semua pencatatan, tidak ada opsi pencatatan yang dicentang dan tidak ada ringkasan dari memori.

---

#### 10.1.5 Data Minimum yang Boleh Dicatatkan

**Prinsip:** *Data minimization* — catat hanya yang diperlukan untuk enam indikator evaluasi. Jika suatu detail tidak diperlukan, gunakan rentang/agregat, bukan angka atau identitas pasti.

| Data Wajib (Minimum Viable) | Data Opsional (Jika Relevan & Diizinkan) | Data Dilarang |
|---|---|---|
| Segmen bisnis | Nama responden — hanya dengan izin identitas terpisah | NIK, NPWP, nomor rekening, KTP |
| Peran responden (pemilik/pengambil keputusan; manajer dan staf bukan responden formal) | Kontak follow-up — hanya dengan izin kontak terpisah | Data kartu kredit, password, secret, kredensial |
| Proses aktual (narasi singkat) | Foto/bukti visual alur kerja — hanya dengan izin foto | Data pribadi pelanggan, siswa, pasien, anak, atau end user lain |
| Kejadian terakhir masalah | Tinjauan screenshot/dokumen — hanya dengan izin | Data kesehatan, biometrik, keuangan pribadi |
| Frekuensi & dampak (waktu/biaya/kesalahan) | Biaya solusi existing (angka kasar/rentang) | Dokumen NDA atau catatan bisnis yang dilindungi |
| Alternatif/solusi saat ini | Nama tools/SaaS (digeneralisasi di Kelas 3) | Data sensitif non-operasional |
| Bukti perilaku yang diamati | Nama bisnis — hanya di raw/mapping, bukan di log | |
| Tingkat bukti per indikator | | |

**Aturan:**

1. Jika responden memberikan informasi di luar ruang lingkup, **jangan catat** dan arahkan kembali ke topik validasi.
2. Jika izin suatu data tidak jelas, **jangan catat**.
3. Nama bisnis hanya di raw/mapping; Validation Evidence Log memakai kode `BIZ-`.
4. Sebelum melihat dokumen, tanyakan apakah ada NDA atau kewajiban kerahasiaan; jangan salin isi yang dilarang.
5. Jangan mewawancarai anak di bawah umur atau orang dewasa rentan; jika responden termasuk kelompok tersebut, hentikan dan eskalasi ke Owner.
6. Jangan mengumpulkan data pribadi pelanggan/siswa/pasien; gunakan agregat atau rentang.
7. Data yang tidak diperlukan untuk enam indikator tidak boleh dicatat hanya karena "mungkin berguna".

---

#### 10.1.6 Perlindungan Data dan Privasi Responden

Mengacu pada prinsip di §10.1.13 (dokumen legacy hanya provenance; bukan dependency) dan `AGENTS.md` §10 (tidak ada secret/data klien di repository; akses ditegakkan di sisi data). Protokol ini menetapkan aturan tambahan untuk data validasi.

**Klasifikasi data:**

| Kelas | Definisi | Contoh | Perlakuan default |
|---|---|---|---|
| **Kelas 1 — Raw/teridentifikasi** | Data yang langsung mengidentifikasi atau dapat digabungkan kembali | Nama/kontak responden; nama bisnis; mapping identitas; catatan tulisan tangan/diketik mentah; audio; foto; dokumen asli; formulir izin; REF administratif; data pelanggan/siswa/pasien/anak; kredensial | Penyimpanan lokal terenkripsi di luar repository TITIS dan di luar working directory OpenCode; tidak di Git; tidak ke AI; akses Owner |
| **Kelas 2 — Pseudonymized/berpotensi re-identifikasi** | Kode dan data yang masih dapat mengidentifikasi melalui kombinasi | `BIZ`/`RES`; tanggal spesifik; lokasi spesifik; nominal pasti; insiden unik; nama vendor/SaaS; kutipan dengan detail unik; Validation Evidence Log lengkap | Penyimpanan lokal terenkripsi di luar repository; tidak di Git; AI hanya lokal (Ollama) dengan kondisi §10.1.8; akses Owner |
| **Kelas 3 — Minimized analytical** | Data yang telah digeneralisasi dan lolos checklist re-identifikasi §10.1.9 | Kategori bisnis umum; rentang bulan/kuartal; rentang biaya; temuan agregat; kutipan tanpa detail unik | Boleh masuk Git hanya sebagai **hasil agregat** yang lolos checklist; boleh ke external AI hanya dengan checklist §10.1.8; tetap minimization |

**Catatan penting:** Kode `BIZ`/`RES` **bukan** anonimisasi; itu pseudonymization. Data tetap Kelas 2 sampai lolos checklist re-identifikasi §10.1.9. Jangan menyebut data "anonim" hanya karena kode identitas diganti.

**Aturan:**

1. **Penyimpanan Kelas 1/2:** lokal terenkripsi di perangkat Owner; enkripsi at-rest (volume/full-disk), bukan hanya permission OS; di luar repository TITIS dan di luar working directory OpenCode; tidak di cloud/shared sync; tidak di aplikasi catatan sinkron; bukan WhatsApp/email sebagai tempat penyimpanan utama.
2. **Mapping identitas:** file terpisah `_mapping.enc`, kunci terpisah dari file, hanya Owner; tidak di Git; tidak ke AI; dihapus sesuai §10.1.10.
3. **REF administratif:** terpisah dari mapping dan dari Validation Evidence Log; tidak di Git; tidak ke AI.
4. **Akses:** Owner penuh untuk Kelas 1/2; AI hanya sesuai §10.1.8; klien/pihak ketiga tidak mendapat data mentah.
5. **Log akses:** catat tanggal, waktu, data yang diakses, dan tujuan; log akses tidak memuat isi data; simpan terenkripsi.
6. **Insiden:** hentikan akses, catat kronologi/dampak/tindakan, dan beri tahu responden yang dapat diidentifikasi. Jika data pernah masuk Git, ikuti §10.1.7 (commit history).
7. **Data minimization:** hanya catat yang diperlukan untuk enam indikator; data di luar ruang lingkup tidak dicatat.
8. **Larangan data:** lihat §10.1.5 (data pelanggan/siswa/pasien/anak, kredensial, dokumen NDA).

---

#### 10.1.7 Lokasi Penyimpanan Hasil Validasi

**Prinsip:** default-nya **lokal terenkripsi di luar repository**. Git bukan tempat penyimpanan default dan bukan jaminan keamanan.

| Data | Kelas | Lokasi default | Boleh di Git? | Boleh ke AI? |
|---|---|---|---|---|
| **Catatan tulisan tangan/diketik mentah, audio, foto, dokumen asli, formulir izin** | 1 | `~/Private/TITIS-Validation/mentah/` — terenkripsi, di luar repository dan working directory OpenCode | **Tidak** | **Tidak** |
| **Mapping identitas–kode** | 1 | `~/Private/TITIS-Validation/mentah/_mapping.enc` — file dan kunci terpisah | **Tidak** | **Tidak** |
| **REF administratif (penolakan/penarikan)** | 1 | `~/Private/TITIS-Validation/administrasi/` — tanpa isi wawancara | **Tidak** | **Tidak** |
| **Validation Evidence Log lengkap** | 2 | `~/Private/TITIS-Validation/log/` — terenkripsi | **Tidak** | Hanya AI lokal (Ollama) dengan kondisi §10.1.8; tidak ke external AI |
| **Extract agregat Kelas 3** | 3 | `~/Private/TITIS-Validation/log/aggregate/` | **Boleh**, hanya hasil agregat yang lolos checklist §10.1.9 | **Boleh**, hanya dengan checklist §10.1.8 |
| **Laporan evaluasi segmen (P0-07)** | 2/3 sesuai isi | `~/Private/TITIS-Validation/laporan/` | Hanya versi agregat Kelas 3 | Hanya versi agregat Kelas 3 |

**Batas Git (D3):**

1. Semua data tingkat peserta tetap **di luar repository proyek TITIS dan di luar working directory OpenCode**. Ini mencakup catatan mentah, catatan tulisan tangan, audio, foto, dokumen asli, formulir izin, mapping identitas, `BIZ`/`RES`, REF administratif, Validation Evidence Log lengkap, dan extract individual business-level.
2. Hanya dua jenis materi yang boleh masuk Git: (a) **Owner decision records** yang tidak memuat informasi responden; (b) **hasil validasi agregat** yang telah lolos checklist re-identifikasi §10.1.9.
3. Data individual business-level **tidak boleh** masuk Git meskipun sudah dipseudonymized. **Private repository bukan pengecualian.**
4. Lokasi eksternal yang diusulkan adalah `~/Private/TITIS-Validation/`. Ini **usulan lokasi**, bukan instruksi membuat folder pada task dokumentasi. Folder harus dilindungi enkripsi dan **tidak** otomatis disinkronkan ke shared/cloud storage.
5. Folder di luar `Projects` **bukan** boundary keamanan OS. Untuk sesi external AI, gunakan encrypted volume yang di-unmount atau tidak dapat diakses oleh proses agent.

**Jika hasil agregat tetap disimpan di Git:** repository private, hanya Owner, 2FA, tanpa collaborator, tanpa CI/CD atau integrasi pihak ketiga, tanpa fork/mirror, tanpa auto-backup ke storage bersama. Jika salah satu tidak dapat dipenuhi, jangan memakai Git.

**Commit history:** menghapus file dari commit terbaru **tidak** menghapusnya dari Git history. Commit lama, clone, fork, backup, cache, dan layanan terhubung dapat menyimpan data. Jika data sensitif pernah di-commit: hentikan penggunaan repo, cabut akses, purge history (rewrite atau hapus dan buat ulang repo bersih), dan catat sebagai insiden. `git rm` saja tidak cukup. Karena purge mahal, jangan commit data yang mungkin perlu dihapus; jika izin ditarik setelah data ter-commit, purge history atau dokumentasikan risiko residual dan hentikan penggunaan.

**Aturan umum:** data mentah **tidak pernah** masuk repository TITIS (`/tis`) atau repo lain. Log lengkap Kelas 2 tidak disimpan di Git. Template log ada di §10.1.11. Jangan menaruh data validasi di issue, pull request, komentar commit, atau artifact CI.

---

#### 10.1.8 Siapa yang Boleh Mengakses Hasil

| Peran | Kelas 1 (raw) | Kelas 2 (log lengkap) | Kelas 3 (agregat) |
|---|---|---|---|
| **Owner TITIS (Aria)** | ✅ Penuh | ✅ Penuh | ✅ Penuh |
| **AI lokal (Ollama di perangkat Owner)** | ❌ Tidak | ⚠️ Hanya dengan kondisi D5 di bawah | ✅ Ya |
| **External AI (DeepSeek, OpenRouter, API lain)** | ❌ Tidak | ❌ Tidak | ⚠️ Hanya setelah checklist D4 di bawah |
| **Calon klien / pihak ketiga** | ❌ Tidak | ❌ Tidak | Hanya ringkasan agregat non-identifying yang disetujui Owner |

**Local AI (D5) — Kelas 2:**

Kelas 2 boleh diproses memakai Ollama local models, termasuk `qwen2.5-coder:7b-instruct-q4_K_M`.

Tugas yang diizinkan: menyusun catatan; mengelompokkan tema berulang; memformat dan merangkum catatan yang sudah dipseudonymized; mengidentifikasi kemungkinan duplikasi observasi; menyiapkan draft untuk ditinjau Owner.

Kondisi wajib:

- Inference benar-benar terjadi secara lokal.
- Tidak ada external API fallback.
- Tidak ada cloud model routing.
- Tidak ada upload Kelas 2 ke luar perangkat.
- Local endpoint dan execution path diverifikasi.
- Jika operasi local-only tidak dapat diverifikasi, perlakukan tool sebagai external AI.
- Kelas 1 tidak boleh diberikan kepada AI.

**External AI (D4) — hanya Kelas 3:**

External AI providers, termasuk DeepSeek, OpenRouter, dan layanan API lain, hanya boleh menerima **Kelas 3**. Jangan mengirim Kelas 1/2, nama/kontak, mapping identitas, mapping `BIZ`/`RES`/sesi, kredensial, catatan mentah/audio/foto/dokumen, atau kutipan unik yang dapat mereidentifikasi.

**Checklist sebelum setiap pengiriman eksternal (dijalankan Owner):**

- [ ] Hanya data Kelas 3 yang disertakan.
- [ ] Identitas langsung telah dihapus.
- [ ] Identitas tidak langsung dan kombinasi unik telah digeneralisasi.
- [ ] Tidak ada mapping `BIZ`/`RES`/sesi yang disertakan.
- [ ] Tidak ada data pribadi, keuangan, pelanggan, siswa, atau anak.
- [ ] Tidak ada catatan mentah atau Validation Evidence Log business-level lengkap.
- [ ] Data telah lolos review risiko re-identifikasi.
- [ ] Provider/model dan tujuan analitis sudah benar.

Jika satu item tidak dapat dicentang, **jangan kirim data**. Checklist ini menggantikan dokumentasi persetujuan formal per penggunaan.

**Jangan mengklaim** bahwa provider eksternal mana pun telah diverifikasi untuk kebijakan privacy, retention, atau training. Jika kebijakan provider tidak diketahui, hanya Kelas 3 yang boleh dikirim.

**AI boleh mengusulkan; Owner memutuskan:** tingkat bukti PD-16, klasifikasi WTP T1–T7, behavioral versus commercial evidence, kesimpulan validasi, dan Proceed / Iterate / Pivot / Stop.

**Akses repo:** AI tidak diberi akses ke repository Git atau history; hanya extract Kelas 3 yang disiapkan Owner.

---

#### 10.1.9 Penyamaran Identitas (Pseudonymization) dan Checklist Re-identifikasi

`BIZ`/`RES` adalah **pseudonymization**, bukan anonimisasi. Data tetap Kelas 2 sampai lolos checklist di bawah dan dipromosikan ke Kelas 3.

1. **Kode bisnis:** `BIZ-001`, `BIZ-002`, ... (urutan kunjungan)
2. **Kode responden:** `RES-001`, `RES-002`, ... (per orang)
3. **Nama bisnis asli:** Hanya di file mapping terenkripsi
4. **Lokasi spesifik:** Digeneralisasi (mis. "Kota Bandung" → "Kota metropolitan Jawa Barat")
5. **Nama tools/SaaS:** Boleh asli di log lokal Kelas 2; untuk Kelas 3 digeneralisasi (mis. "SaaS booking") atau dihapus jika mengidentifikasi
6. **Angka finansial:** Di log lokal boleh angka pasti jika disetujui; di Kelas 3 selalu dibulatkan/direntang
7. **Kutipan langsung:** Dipersamarkan; detail unik dihapus; untuk Kelas 3 diparafrase
8. **Kombinasi data:** Review apakah kombinasi segmen+kota+peran+tanggal+nominal+insiden dapat mengidentifikasi; jika ya, generalisasi lebih lanjut
9. **Tidak ada klaim anonim tanpa review.** Jika ragu, tetap Kelas 2 dan jangan masukkan ke Git/external AI.

**Checklist re-identifikasi (wajib sebelum data menjadi Kelas 3):**

- [ ] Nama dan kontak langsung dihapus.
- [ ] Kode `BIZ`/`RES`/sesi dan mapping identitas dikeluarkan.
- [ ] Tanggal dan timestamp digeneralisasi.
- [ ] Lokasi digeneralisasi.
- [ ] Nominal pasti diganti rentang yang sesuai.
- [ ] Nama vendor/tool yang mengidentifikasi digeneralisasi atau dihapus.
- [ ] Insiden dan workflow unik digeneralisasi.
- [ ] Kutipan diparafrase dan detail identitas dihapus.
- [ ] Tidak ada data pelanggan/siswa/pasien/anak.
- [ ] Nama file, metadata, komentar, dan metadata gambar diperiksa.
- [ ] Kombinasi detail yang tampak harmless tidak mengidentifikasi bisnis.
- [ ] Perbandingan dengan informasi publik yang mudah diakses tidak mengungkap sumber.
- [ ] Review Owner selesai.

Jika satu item gagal atau meragukan, **tetap Kelas 2**. Jangan membuat ambang numerik anonimitas.

**Contoh sebelum/sesudah penyamaran:**
- Sebelum: "Budi di Warung Makmur di Bandung pakai Google Sheets, bayar Rp 800rb/bln ke SaaS X"
- Kelas 2: "RES-003 di BIZ-007 (kuliner, kota metropolitan) pakai spreadsheet, bayar Rp 500rb–1jt/bln ke SaaS booking"
- Kelas 3 (agregat): "3 dari 5 bisnis kuliner di kota metropolitan memakai spreadsheet; rentang biaya SaaS Rp 500rb–1jt/bln"

**Catatan:** Contoh Kelas 2 masih memuat kode dan kombinasi detail; jangan memasukkannya ke Git atau external AI. Hanya bentuk agregat Kelas 3 yang boleh.

---

#### 10.1.10 Retensi dan Penghapusan Data

| Tahap | Data Mentah (Kelas 1) | Mapping Identitas (Kelas 1) | Log Lengkap (Kelas 2) | Agregat/Laporan (Kelas 3) |
|---|---|---|---|---|
| **Selama P0-05–P0-06** | Simpan terenkripsi | Simpan terenkripsi | Bangun & update | Bangun |
| **Setelah P0-07 selesai** | Hapus **maksimal 30 hari** | Hapus **maksimal 30 hari** | Hapus **maksimal 30 hari**, atau promosikan ke Kelas 3 jika lolos checklist | Arsipkan maksimal **6 bulan** setelah keputusan G0 final |
| **Jika responden tarik izin** | Hapus dalam **7 hari kerja** | Hapus dalam **7 hari kerja** | Hapus entri terkait dalam **7 hari kerja**; jika di Git, purge history | Perbarui/hapus bagian yang dapat diidentifikasi |
| **Jika Owner putuskan Stop (G0)** | Hapus **maksimal 14 hari** | Hapus **maksimal 14 hari** | Hapus **maksimal 14 hari**, atau promosikan ke Kelas 3 jika lolos checklist | Arsipkan hanya jika masih dalam batas 6 bulan |

**Aturan:**

1. **Batas lebih pendek berlaku.** Semua tenggat di atas tunduk pada periode consent yang lebih pendek. Jangan menyimpan lebih lama dari yang disetujui.
2. **Batas Kelas 3.** Kelas 3 boleh diarsipkan maksimal **6 bulan setelah keputusan validasi G0 final** Owner. Setelah 6 bulan, hapus.
3. **Perpanjangan.** Hanya bila benar-benar diperlukan, dengan keputusan Owner eksplisit, alasan terdokumentasi, dan tanggal penghapusan baru. **Tidak ada retensi tanpa batas.**
4. **Prosedur penghapusan.** Hapus file dan salinan; untuk SSD/cloud, overwrite ruang **tidak selalu menjamin** penghapusan karena wear leveling/backup. Gunakan enkripsi volume dan hancurkan kunci, atau secure erase yang tersedia; catat metode dan tanggal di log administrasi.
5. **Git history.** Jika data pernah di-commit, hapus dari working tree saja tidak cukup; lihat §10.1.7.
6. **Log administrasi.** Catat tanggal, metode, dan ruang lingkup penghapusan; jangan simpan isi data di log administrasi.
7. **Arsip.** Arsip hanya untuk data Kelas 3 yang telah lolos checklist re-identifikasi §10.1.9; arsip bukan alasan menyimpan Kelas 1/2 tanpa batas.
8. **Penarikan bukan bukti negatif.** Entri yang dihapus karena penarikan dicatat sebagai penarikan, bukan sebagai tidak adanya masalah.

---

#### 10.1.11 Format Pencatatan Validation Evidence Log

Gunakan template §10.1.11 di bawah ini (log lengkap = Kelas 2; extract Kelas 3 dibuat terpisah). **Satu entri = satu bisnis atau satu sumber bukti yang dapat ditelusuri.**

```markdown
### Entri <nomor> — BIZ-<kode> (<segmen>)
- Tanggal kunjungan/wawancara:
- Kode responden: RES-<kode> (peran: pemilik/pengambil keputusan; manajer/staf bukan responden formal)
- Cara memperoleh bukti: wawancara / observasi / dokumen / solusi existing
- Izin pencatatan: ya untuk [catatan tulisan tangan / catatan diketik / audio / foto / dokumen-screenshot / observasi / catatan observasi / identitas / kontak / kutipan]; tidak untuk [scope]. Entri tidak dibuat jika tidak ada izin.
- Proses aktual (cara kerja sekarang, narasi ringkas):
- Kejadian terakhir masalah muncul (tanggal perkiraan & kronologi singkat):
- Frekuensi (harian/mingguan/bulanan + estimasi volume):
- Dampak (waktu/jam, biaya/Rp, kesalahan/jumlah):
- Alternatif/solusi yang digunakan saat ini:
- Biaya saat ini (uang/usaha, direntang jika sensitif):
- Bukti perilaku (yang benar-benar diamati/dilihat: catatan, foto, screenshot, observasi):
- Kualitas bukti per indikator:
  - Recurring Problem: [Opini / Pengalaman / Bukti Perilaku / Bukti Komersial]
  - Operational Impact: [Opini / Pengalaman / Bukti Perilaku / Bukti Komersial]
  - Existing Solution: [Opini / Pengalaman / Bukti Perilaku / Bukti Komersial]
  - Willingness to Pay: [Opini / Pengalaman / Bukti Perilaku / Bukti Komersial]
  - Accessibility: [Opini / Pengalaman / Bukti Perilaku / Bukti Komersial]
  - Development Feasibility: [Opini / Pengalaman / Bukti Perilaku / Bukti Komersial]
- Penilaian enam indikator (skala/penilaian kualitatif + alasan):
  | Indikator | Penilaian | Tingkat Bukti | Catatan |
  |---|---|---|---|
  | Recurring Problem | | | |
  | Operational Impact | | | |
  | Existing Solution | | | |
  | Willingness to Pay | | | |
  | Accessibility | | | |
  | Development Feasibility | | | |
- Kesimpulan (layak diselesaikan? alasan berbasis bukti):
- Follow-up yang dibutuhkan (wawancara lanjutan, observasi, dokumen tambahan):
```

**Catatan:** Jangan lampirkan foto, screenshot, dokumen, atau audio mentah ke log; simpan di folder Kelas 1 dan rujuk nama file. Log lengkap adalah Kelas 2 dan tidak disimpan di Git; extract Kelas 3 dibuat terpisah dan hanya boleh masuk Git sebagai agregat yang lolos checklist §10.1.9. Tanggal lengkap hanya di log lokal; extract Kelas 3 memakai bulan/kuartal. Entri tanpa consent tidak boleh dibuat.

---

#### 10.1.12 Prosedur Jika Responden Tidak Memberikan Izin

**Prinsip:** Penolakan atau penarikan izin **bukan** bukti negatif tentang bisnis dan **tidak boleh** menurunkan indikator validasi mana pun.

**Definisi:** `REF-<kode>` adalah **administrative refusal-event code**, bukan kode identitas responden. REF tidak boleh dihubungkan ke nama, kontak, atau mapping `BIZ`/`RES`.

| Situasi | Tindakan |
|---|---|
| **Tolak total** (tidak mau diwawancarai/diamati) | Ucapkan terima kasih. Catat hanya: `REF-<kode> — TOLAK TOTAL — <tanggal> — <segmen> — wawancara: tidak`. Jangan membuat `BIZ`/mapping. Jangan catat alasan penolakan. Jangan masukkan ke Validation Evidence Log. |
| **Setuju wawancara, tolak semua pencatatan** | Lakukan wawancara **verbal**. Jangan buat catatan, audio, foto, dokumen, atau **ringkasan substantif dari memori**. Jangan buat entri Validation Evidence Log. Catat hanya: `REF-<kode> — WAWANCARA TANPA PENCATATAN — <tanggal> — <segmen> — wawancara: ya`. Jangan catat identitas atau alasan penolakan. |
| **Setuju catatan tulisan tangan, tolak metode lain** | Catat hanya dengan tulisan tangan. Jangan mengetik, merekam audio, memotret, atau menyalin dokumen. |
| **Setuju catatan diketik, tolak audio/foto/dokumen** | Catat hanya catatan digital yang diizinkan. Jangan merekam, memotret, atau menyalin dokumen. |
| **Setuju observasi, tolak foto** | Observasi hanya pada area yang diizinkan. Catatan observasi hanya jika catatan observasi disetujui. Jangan memotret orang, layar, atau dokumen; jangan mencatat data pelanggan. |
| **Izin parsial/ambigu** | Anggap ruang lingkup yang tidak disetujui sebagai **tidak diizinkan**. Jika ragu, tanyakan dan catat jawabannya. Jangan menafsirkan diam sebagai izin. |
| **Menarik izin saat atau setelah wawancara** | Hentikan pencatatan dan penggunaan data. Hapus data untuk ruang lingkup yang ditarik dalam **7 hari kerja**; jika penarikan penuh, hapus raw, mapping, dan entri log terkait; perbarui laporan. Gunakan **protected session reference** internal untuk menemukan data yang harus dihapus; jangan mengekspos reference itu di Git atau external AI. Catat administrasi: `REF-<kode> — TARIK IZIN — <tanggal> — <segmen> — ruang lingkup — data dihapus <tanggal>`. |
| **Responden ragu/butuh waktu** | Beri waktu, jangan menekan. Jadwalkan ulang atau tawarkan pertanyaan tertulis; jawaban tertulis hanya dicatat jika ada izin pencatatan tertulis. |
| **Responden anak/rentan** | Hentikan. Jangan mewawancarai tanpa kebijakan khusus yang disetujui Owner dan, jika relevan, izin wali. Jangan mengumpulkan data pribadi mereka. |
| **Dokumen NDA/rahasia** | Jangan salin atau catat isi yang dilarang. Catat hanya fakta turunan yang diizinkan; jika tidak yakin, lewati dokumen. |

**Aturan wajib:**

1. **REF bukan identitas.** REF tidak boleh dihubungkan ke nama, kontak, atau mapping `BIZ`/`RES`.
2. **Data minimum REF:** hanya tanggal, kode REF, segmen bisnis, dan apakah wawancara terjadi. Tidak ada nama, kontak, alasan rinci, atau isi wawancara.
3. **Lokasi REF:** `~/Private/TITIS-Validation/administrasi/` terenkripsi, di luar Git dan di luar external AI.
4. **Bukan bukti.** REF tidak pernah masuk Validation Evidence Log dan tidak boleh menjadi bukti negatif atau menurunkan Accessibility/indikator lain.
5. **Tidak ada pencatatan tersembunyi.** Tidak ada data yang "diam-diam" dicatat tanpa izin.
6. **Withdrawal reference** disimpan terpisah dan terenkripsi; tidak diekspos di Git atau external AI.
7. **Sample limitation.** Jumlah penolakan/penarikan dicatat sebagai keterbatasan sample di laporan P0-07; jangan menafsirkannya sebagai tidak adanya masalah.
8. **Daftar "jangan hubungi"** (jika diperlukan) disimpan terpisah terenkripsi sebagai Kelas 1; jangan dicampur dengan log validasi.

---

#### 10.1.13 Referensi Konseptual (Legacy)

| Dokumen Legacy | Prinsip yang Diadopsi | Batas |
|---|---|---|
| `SECURITY.md` | Threat modeling untuk data validasi; secret management (enkripsi file mapping); negative-access testing (hanya Owner akses data mentah) | Matriks izin legacy **tidak** dipakai sebagai model akses TITIS |
| `TESTING.md` | Prinsip data uji sintetis (data validasi = data nyata responden, **bukan** test fixture); release checklist adaptasi untuk checklist akhir P0-07 | Test case Booking/POS **tidak** dipakai |

---

#### 10.1.14 Status Keputusan Validasi

| Keputusan | Status | Diperlukan Sebelum | Dampak Jika Belum Diputuskan |
|---|---|---|---|
| **P0-01 acceptance** (persetujuan eksplisit atas protokol §10.1 yang telah diamandemen) | **RECORDED** — 12 November 2026, Owner menyatakan: "Setuju. Saya menyetujui protokol P0-01 pada TASK.md §10.1 untuk digunakan dalam pelaksanaan validasi P0-05."; **BD-01 CLOSED/RESOLVED** | **P0-05 (wawancara pertama)** | Acceptance sudah dicatat dan tidak lagi menjadi blocker. Persetujuan Owner ini terpisah dari verifikasi independen. |
| **OD-07: Ambang kelulusan validasi** (jumlah minimum bukti dan tingkat bukti; tidak ada skor tunggal) | **Approved** — Owner Decision 13 November 2026; klarifikasi 21 November 2026 | **P0-05 (wawancara pertama)** | Ambang tersedia dan wajib diterapkan. Tidak ada blocker OD-07/BD-02. |
| OD-01: Segmen bisnis pertama | Open | G1 | P0-03 (daftar kandidat segmen) bisa disiapkan, tapi pemilihan final menunggu G0. |
| OD-02: Operational Module pertama | Approved — Class Booking | G1 | Pemilihan sudah dikonfirmasi; spesifikasi dan prasyarat G1 tetap berlaku. |

> **Catatan:** Protokol ini sudah siap dipakai: (a) acceptance Owner atas P0-01 tercatat 12 November 2026 dan (b) OD-07 `Approved` 13 November 2026 (klarifikasi 21 November 2026). P0-05 tetap `Not Started` sampai operational readiness terpenuhi. Penerapan amendment D1–D8 (Revisi 13) **bukan** acceptance. P0-02 dan P0-03 sudah selesai dan tidak menggantikan acceptance P0-01.

> **Keputusan Owner 12 November 2026:** G17 — Alternatif A: responden formal hanya pemilik bisnis atau pengambil keputusan; manajer dan staf bukan responden formal; D8 tidak diubah; PRD §9.3 dan P0-04 diselaraskan. G19 — batas observasi staf dan klarifikasi informal ditetapkan pada §10.1.3. G18 tetap task terpisah. Keputusan ini **bukan** acceptance P0-01. **P0-01 acceptance dicatat 12 November 2026 (BD-01 CLOSED/RESOLVED)**; **OD-07 Approved (13 November 2026; klarifikasi 21 November 2026)**; **BD-02 CLOSED/RESOLVED**; P0-05 tetap **NOT STARTED** menunggu operational readiness.

---

#### 10.1.15 Checklist Kesiapan P0-05 (Untuk Owner)

Sebelum memulai wawancara pertama (P0-05), pastikan:

- [x] **Acceptance Owner atas P0-01 dicatat eksplisit (BD-01)** — 12 November 2026: "Setuju. Saya menyetujui protokol P0-01 pada TASK.md §10.1 untuk digunakan dalam pelaksanaan validasi P0-05."; **BD-01 CLOSED/RESOLVED** (penerapan amendment bukan acceptance)
- [x] OD-07 `Approved` — ambang validasi dan tingkat bukti; tidak ada skor tunggal (Owner Decision 13 November 2026; klarifikasi 21 November 2026)
- [x] P0-02 selesai: rubrik enam indikator final; OD-07 sudah diputuskan
- [x] P0-03 selesai: daftar kandidat segmen dengan alasan pemilihan
- [x] P0-04 selesai: panduan wawancara final (berbasis rubrik P0-02) — **Updated 28 Nov 2026 for OD-07 D1–D14, K-09, SEG-01**
- [ ] Formulir izin granular siap (fisik & digital), termasuk **catatan tulisan tangan** dan opsi "wawancara tanpa pencatatan" — **Files 01, 02 (P0-05-PREPARATION/)**
- [ ] Folder penyimpanan terenkripsi di luar repository dan working directory OpenCode siap: `mentah/`, `log/`, `administrasi/` — **File 14 (Storage Plan) + infra execution**
- [ ] Mapping identitas–kode dan kunci terpisah siap — **File 04 (Business Anonymization Mapping)**
- [ ] Template REF administratif siap (tanggal, REF, segmen, apakah wawancara terjadi) — **File 03 (Refusal Record Template)**
- [ ] Checklist observasi & daftar dokumen diminta siap — **Files 05, 06 (Observation Checklist, Document Request Checklist)**
- [ ] Batas observasi staf dan klarifikasi informal (G19) dipahami: pemberitahuan lisan, keberatan staf, larangan identitas/foto/audio, dan larangan penggunaan untuk evaluasi performa
- [ ] Owner mengerti prosedur penyamaran, checklist re-identifikasi, retensi, penarikan, dan penghapusan
- [ ] Jika memakai Git: hanya Owner decision records dan hasil agregat Kelas 3 yang masuk; private repo bukan pengecualian untuk data peserta
- [ ] Jika memakai external AI: checklist D4 siap; hanya Kelas 3 yang dikirim — **File 11 (Re-identification Checklist)**
- [ ] Jika memakai Ollama: endpoint lokal dan execution path diverifikasi; tidak ada API fallback/cloud routing
- [ ] Prosedur penarikan/penghapusan termasuk Git history dipahami — **Files 09, 10 (Withdrawal Procedure, Retention & Deletion Checklist)**
- [ ] Tidak ada data anak/pelanggan/pasien, kredensial, atau dokumen NDA yang akan dikumpulkan
- [ ] **Interview Notes Template siap** (Studio A–E pseudonymous, FAKTA/HIPOTESIS/INTERPRETASI/TIDAK TERJAWAB) — **File 16**
- [ ] **OD-07 Scoring Rubric siap** (exact D1–D14, High/Medium/Low gaps marked `OWNER CLARIFICATION REQUIRED`) — **File 17**
- [ ] **Pilot Readiness Gate siap** (separate from OD-07 threshold, recruitment vs formal interview distinction) — **File 18**

---

## 10.2 Rubrik Evaluasi Market Validation (P0-02)

Bagian ini menyediakan rubrik evaluasi untuk enam indikator validasi pasar (`PRD.md` §9.2), metode klasifikasi kualitas bukti (empat tingkat per PD-16), alternatif ambang kelulusan OD-07, serta aturan keputusan Proceed / Iterate / Pivot / Stop. OD-07 sudah diputuskan Owner (13 November 2026; klarifikasi 21 November 2026); rubrik ini menerapkan **Alternatif B — Balanced Validation**.

### 10.2.1 Enam Indikator — Rubrik Penilaian

Setiap indikator dievaluasi dengan:
- **Pertanyaan evaluasi** — pertanyaan inti yang harus dijawab bukti.
- **Kriteria penilaian** — deskripsi perilaku/keadaan untuk penilaian Rendah, Sedang, Tinggi.
- **Bukti minimum** — tingkat bukti minimum yang diperlukan (tidak boleh hanya Opini).
- **Contoh penilaian** — ilustrasi konkret.
- **Red flags** — tanda peringatan yang menurunkan keyakinan.
- **Catatan interpretasi** — panduan agar penilaian konsisten.

> **Aturan metodologis:** Nilai indikator, kualitas bukti, dan tingkat keyakinan **dicatat terpisah** (tidak digabung jadi satu skor). Skor tinggi pada satu indikator **tidak menutupi** kelemahan kritis pada indikator lain.

---

#### 10.2.1.1 Indikator 1: Recurring Problem (Masalah Berulang)

**Pertanyaan evaluasi:** Apakah masalah operasional terjadi berulang dengan pola yang konsisten, bukan kejadian insidental?

| Penilaian | Kriteria | Tingkat Bukti Minimum | Contoh |
|---|---|---|---|
| **Rendah** | Masalah terjadi < 2× dalam 3 bulan terakhir; tidak ada pola jelas; responden hanya mengingat "kadang terjadi" | Pengalaman | "Kadang ada pelanggan double-book, tapi jarang" (tanpa catatan) |
| **Sedang** | Masalah terjadi ≥ 2×/bulan dengan pola mingguan/bulanan; ada catatan/observasi minimal 2 kejadian terpisah | Bukti Perilaku | Spreadsheet menunjukkan 3 double-booking bulan lalu, 2 bulan ini; owner menunjukkan catatan manual |
| **Tinggi** | Masalah terjadi rutin (≥ 1×/minggu), terdokumentasi berulang, dampak terukur, dan bisnis sudah mencoba mengatasinya | Bukti Komersial | Invoice langganan SaaS anti-double-booking Rp 500rb/bln; log error sistem existing menunjukkan 12 insiden/bulan |

**Red flags:**
- Responden tidak bisa menyebutkan kejadian spesifik terakhir.
- "Masalahnya cuma pas ramai" tanpa definisi "ramai" yang terukur.
- Tidak ada bukti upaya perbaikan internal (mis. checklist manual, lembar kerja).

**Catatan interpretasi:**
- Frekuhari harian/mingguan/bulanan harus dikonfirmasi dengan bukti (catatan, log, observasi), bukan estimasi kasar.
- Jika bukti hanya Opini → penilaian **wajib** Rendah, terlepas dari keyakinan responden.

---

#### 10.2.1.2 Indikator 2: Operational Impact (Dampak Operasional)

**Pertanyaan evaluasi:** Seberapa besar dampak masalah terhadap waktu, biaya, kesalahan, dan pelayanan pelanggan?

| Penilaian | Kriteria | Tingkat Bukti Minimum | Contoh |
|---|---|---|---|
| **Rendah** | Dampak < 1 jam/minggu atau < Rp 100rb/bulan; kesalahan jarang dan mudah diperbaiki; pelanggan tidak keluh | Pengalaman | "Kadang salah catat, tapi cepet dibenerin, pelanggan nggeluh" |
| **Sedang** | Dampak 1–5 jam/minggu atau Rp 100rb–1jt/bulan; kesalahan rutin butuh perbaikan manual; ada keluhan pelanggan terdokumentasi | Bukti Perilaku | Catatan menunjukkan 3 jam/minggu untuk koreksi manual; 2 komplain pelanggan/bulan di WhatsApp |
| **Tinggi** | Dampak > 5 jam/minggu atau > Rp 1jt/bulan; kesalahan berulang menyebabkan kehilangan pesanan/pendapatan; pelanggan pergi ke kompetitor | Bukti Komersial | Owner menghitung kerugian Rp 3jt/bulan dari booking hilang; sudah bayar freelance Rp 2jt/bln untuk bantu admin |

**Red flags:**
- Angka dampak hanya "perkiraan kasar" tanpa dasar perhitungan.
- Owner tidak tahu berapa biaya solusi existing (mis. langganan SaaS, jam karyawan).
- Dampak dijelaskan secara emosional tanpa data pendukung.

**Catatan interpretasi:**
- Waktu = jam owner/staff yang terbuang untuk kerja manual, koreksi, follow-up.
- Biaya = uang keluar (SaaS, freelance, kerugian pendapatan) + biaya opportunity.
- Kesalahan = double booking, data hilang, salah kirim, salah tagih, dsb.
- Harus membedakan "dampak dirasakan" (subjektif) vs "dampak terukur" (bukti perilaku/komersial).

---

#### 10.2.1.3 Indikator 3: Existing Solution (Solusi Saat Ini)

**Pertanyaan evaluasi:** Bagaimana bisnis menangani masalah sekarang, apa kekurangannya, dan apakah masalah benar-benar belum terselesaikan?

| Penilaian | Kriteria | Tingkat Bukti Minimum | Contoh |
|---|---|---|---|
| **Rendah** | Masalah sudah terselesaikan dengan baik oleh tools/proses existing; tidak ada keluhan signifikan; biaya maintenance rendah | Pengalaman | "Pakai Google Calendar + Sheets, lancar, gratis, nggak repot" (teramati lancar) |
| **Sedang** | Solusi existing jalan tapi rapuh: butuh intervensi manual berulang, error sering, tidak skalabel, biaya/usaha tinggi | Bukti Perilaku | Spreadsheet butuh update manual tiap jam; formula sering rusak; staff bingung; owner cek tiap malam |
| **Tinggi** | Solusi existing **gagal** menyelesaikan masalah inti: data tidak terintegrasi, tidak ada visibilitas real-time, kehilangan pelanggan, owner sudah cari alternatif & siap bayar | Bukti Komersial | Sudah trial 2 SaaS (Rp 300rb & 700rb/bln), keduanya tidak fit workflow; minta proposal custom ke 2 vendor; siap bayar Rp 5jt setup + Rp 1jt/bln |

**Red flags:**
- Owner bilang "sudah pakai sistem" tapi observasi menunjukkan masih manual dominant.
- Menganggap WhatsApp/Spreadsheet = sistem terintegrasi tanpa evaluasi keterbatasan.
- Tidak ada upaya evaluasi solusi lain (tidak pernah trial, tidak minta proposal).

**Catatan interpretasi:**
- **Jangan** otomatis menyimpulkan pakai Spreadsheet/WhatsApp = butuh sistem baru. Evaluasi: apakah *benar* menyelesaikan workflow end-to-end?
- Catat: tools yang dipakai, biaya bulanan, jam manual/bulan, keluhan spesifik, alasan tidak ganti.
- "Belum terselesaikan" = ada gap antara kebutuhan workflow dan kemampuan tools saat ini.

---

#### 10.2.1.4 Indikator 4: Willingness to Pay (Kesediaan Membayar)

**Pertanyaan evaluasi:** Apakah bukti nyata menunjukkan bisnis bersedia mengeluarkan uang untuk solusi, bukan hanya menyatakan minat?

| Penilaian | Kriteria | Tingkat Bukti Minimum | Contoh |
|---|---|---|---|
| **Rendah** | Hanya opini: "Kalau ada fitur X, saya pertimbangkan"; tidak ada biaya existing untuk masalah ini; tidak pernah minta proposal | Opini | "Booking online kelihatannya bagus, nanti saya pikirkan" |
| **Sedang** | Sudah mengeluarkan biaya untuk solusi parsial/kurang pas (langganan SaaS, freelance, tools); atau sudah minta proposal ke ≥ 1 vendor | Bukti Perilaku | Bayar SaaS Rp 400rb/bln tapi fitur kurang; sudah minta penawaran ke 1 vendor custom; catat: "Budget Rp 3–5jt setup" |
| **Tinggi** | Sudah berkomitmen komersial: deposit, kontrak existing vendor, PO, atau alokasi budget resmi yang diverbalisasikan ke tim/partner | Bukti Komersial | Sudah bayar deposit Rp 2,5jt ke vendor custom; atau kontrak SaaS enterprise Rp 2jt/bln; atau owner menunjukkan anggaran tahunan "IT Improvement Rp 15jt" |

**Red flags:**
- "Bersedia bayar" tapi tidak bisa menyebutkan range angka atau sumber dana.
- Hanya tertarik fitur gratis/trial; menolak pembicaraan harga.
- Budget "belum disetujui atasan/partner" tanpa timeline keputusan.

**Catatan interpretasi:**
- **Bedakan ketat:** Opini "mau bayar" ≠ Perilaku "sudah bayar/minta proposal" ≠ Komersial "kontrak/deposit/budget resmi".
- Biaya existing untuk *workaround* (freelance, SaaS tidak pas, jam owner) = bukti perilaku kuat.
- Catat: jumlah uang, bentuk komitmen (deposit/PO/kontrak/langganan), timeline keputusan.

---

#### 10.2.1.5 Indikator 5: Accessibility (Aksesibilitas Validasi)

**Pertanyaan evaluasi:** Seberapa mudah menjangkau pengambil keputusan, melakukan wawancara/observasi, dan mengumpulkan bukti berulang?

| Penilaian | Kriteria | Tingkat Bukti Minimum | Contoh |
|---|---|---|---|
| **Rendah** | Sulit akses: owner jarang di lokasi, butuh perantara banyak, observasi tidak tersedia karena jadwal/lokasi (bukan karena penolakan privasi), lokasi jauh/akses terbatas; < 2 kontak dalam 4 minggu | Opini | "Owner cuma di cabang akhir pekan, manager nggak berani entscheiden, lokasi 3 jam jalan" |
| **Sedang** | Akses wajar: owner/pengambil keputusan tersedia 1–2×/minggu, izinkan wawancara 45–60 menit, izinkan observasi terbatas, follow-up via WhatsApp lancar | Pengalaman | Wawancara 1 jam di kantor; izinkan lihat spreadsheet; follow-up jawab pertanyaan lanjutan via WA |
| **Tinggi** | Akses sangat baik: owner aktif mengajak observasi, buka sistem existing, siapkan dokumen, jadwal fleksibel, potensi referensi ke bisnis sejenis | Bukti Perilaku | Owner ajak observasi 2 jam, buka backend SaaS, kasih akses demo, intro ke 2 owner cabang lain |

**Red flags:**
- Hanya bisa bicara ke staff, tidak ke decision maker.
- Tidak ada jalur follow-up setelah wawancara pertama.

**Catatan interpretasi:**
- Accessibility mengacu pada **kemudahan validasi**, bukan lokasi geografis semata.
- **Definisi:** Accessibility adalah akses ke pemilik bisnis/pengambil keputusan dan kemampuan praktis mengatur kontak atau observasi riset yang sah. Ini **bukan** aksesibilitas web.
- **Penolakan pencatatan bukan penurunan Accessibility.** Penolakan catatan, foto, dokumen, atau penarikan izin tidak boleh menurunkan penilaian; wawancara tanpa pencatatan tetap dapat dilakukan, tetapi isinya tidak menjadi bukti.
- Potensi "repeatable access" = bisa kembali untuk validasi tambahan, atau rujukan ke segmen serupa.
- Catat: jumlah kontak, durasi wawancara, ketersediaan waktu, saluran follow-up, referral potential.

---

#### 10.2.1.6 Indikator 6: Development Feasibility (Kelayakan Pengembangan)

**Pertanyaan evaluasi:** Apakah masalah realistis diselesaikan oleh solo developer dengan kemampuan TITIS (Custom Business Website Development), mengingat kompleksitas workflow, integrasi, risiko keamanan, dan maintenance?

| Penilaian | Kriteria | Tingkat Bukti Minimum | Contoh |
|---|---|---|---|
| **Rendah** | Workflow kompleks butuh integrasi banyak (payment gateway, POS, ERP, multi-cabang, real-time sync), butuh tim > 1 orang, risiko keamanan tinggi (data sensitif, regulasi), maintenance berat | Pengalaman | "Butuh integrasi ke 3 bank, POS existing, dan sistem akuntansi pajak; compliance PCI-DSS; tim 3 orang minimal" |
| **Sedang** | Workflow standar (booking/ordering/ticketing/service request varian kelas), integrasi terbatas (email, WA opsional, 1 payment gateway), solo developer feasible, risiko managed, maintenance wajar | Bukti Perilaku | Alur: pelanggan pilih jadwal → isi form → konfirmasi email → owner kelola di dashboard; integrasi: email + Midtrans; data: peserta, jadwal, pembayaran |
| **Tinggi** | Workflow sederhana, minimal integrasi, data tidak sensitif (non-keuangan/non-kesehatan), pola sudah terbukti di proyek serupa/legacy, estimation < 4 minggu dev, maintenance ringan | Bukti Komersial | Sudah pernah bangun sistem serupa untuk klien lain (bukti portfolio); estimasi 2 minggu; pattern reusable dari Core;Owner siap jadi pilot dengan SLA maintenance terdefinisi |

**Red flags:**
- Butuh integrasi yang belum pernah Owner kerjakan (mis. hardware fiscal printer, ERP specific).
- Data sensitif (medis, keuangan formal, anak) tanpa keahlian compliance Owner.
- Workflow ambigu: "seperti Gojek tapi untuk laundry" tanpa spec jelas.
- Owner minta fitur di luar kandidat modul (`PRD.md` §6.2) tanpa validasi kebutuhan.

**Catatan interpretasi:**
- Evaluasi berdasarkan **kemampuan TITIS saat ini** (solo developer, Core + 1 Module, PD-24 frontend, backend OD-03 Open).
- Jangan memilih teknologi atau membangun backend sekarang — evaluasi *kelayakan konseptual*.
- Catat: kompleksitas workflow (jumlah step, cabang keputusan), integrasi wajib/opsional, sensitivitas data, estimasi usaha, reusable pattern dari Core/legacy.

---

### 10.2.2 Metode Klasifikasi Kualitas Bukti (Empat Tingkat PD-16)

Mengacu `PRD.md` §9.4 dan `TASK.md` §10.1.2. Setiap bukti yang dikumpulkan **wajib** diklasifikasikan ke salah satu tingkat:

| Tingkat | Label | Definisi Operasional | Kekuatan | Contoh Memenuhi | Contoh TIDAK Memenuhi |
|---|---|---|---|---|---|
| **1** | **Opini** | Pernyataan minat, preferensi, atau keyakinan tanpa bukti pendukung perilaku/komersial | Tidak cukup sendirian | "Fitur booking kelihatannya bagus"; "Saya mau bayar kalau ada" | — |
| **2** | **Pengalaman** | Narasi responden tentang masalah/kejadian yang **pernah terjadi**, bisa dijabarkan kronologis | Pendukung | "Bulan lalu 2 pelanggan double-book, kami refund manual Rp 500rb"; "Owner melaporkan staff bingung karena formula Sheets rusak" | "Serasa sering double-book" (tanpa kejadian spesifik) |
| **3** | **Bukti Perilaku** | Proses, kejadian, atau dokumen yang **benar-benar diamati/dilihat** oleh validator (observasi, foto, screenshot, catatan fisik, log sistem) | Kuat | Screenshot spreadsheet error; foto lembar kerja manual; observasi alur telepon 15 menit; export log SaaS | "Owner bilang spreadsheet error" (tanpa lihat buktinya) |
| **4** | **Bukti Komersial** | Transaksi/komitmen uang nyata: sudah bayar solusi, deposit, kontrak, PO, minta proposal formal, alokasi budget resmi | Paling kuat | Invoice SaaS Rp 700rb/bln; deposit Rp 2,5jt ke vendor custom; PO berlogo perusahaan; anggaran tahunan "IT Rp 15jt" | "Budget siap" tanpa dokumen/verbalisasi ke stakeholder |
| **4 (WTP T4/T5)** | **Bukti Komersial — WTP T4/T5** | Khusus untuk Willingness to Pay: **T4 = sudah meminta proposal formal / alokasi budget resmi**; **T5 = sudah bayar deposit / kontrak / PO** | Paling kuat (WTP) | Owner minta proposal ke vendor (T4); Owner bayar deposit Rp 2,5jt / kontrak SaaS enterprise (T5) | "Mau bayar kalau fitur lengkap" (tanpa proposal/budget) — ini Pengalaman, bukan T4/T5 |

**Aturan klasifikasi wajib:**
1. **Setiap penilaian indikator wajib mencantumkan tingkat buktinya** (kolom "Tingkat Bukti" di Validation Evidence Log §10.1.11).
2. **Penilaian Tinggi tidak boleh hanya bersandar pada Opini** (meski banyak responden menyetujui).
3. Jika bukti bercampur (mis. Pengalaman + Bukti Perilaku), catat **tingkat tertinggi** yang terpenuhi, tapi sebutkan semua tingkat yang ada.
4. **Bukti ambigu** (mis. "Owner bilang sudah bayar tapi tidak mau tunjuk invoice") → klasifikasikan ke tingkat **di bawahnya** (di sini: Pengalaman), catat alasan di kolom Catatan.
5. **Bukti bertentangan** (mis. Owner bilang "masalah besar", catatan operasional menunjukkan penanganan rutin) → catat keduanya, penilaian indikator = **Sedang** dengan catatan "Bukti bertentangan, perlu follow-up".
6. **Satu responden tidak boleh mendominasi** — minimal 2 sumber bukti independen (wawancara owner + observasi, atau wawancara owner + dokumen, atau observasi + dokumen) untuk penilaian Tinggi.
7. **Sumber bukti ≠ jumlah responden.** Wawancara owner, observasi yang diizinkan, dan dokumen operasional adalah sumber bukti terpisah; jumlah responden wawancara tetap hanya pemilik bisnis/pengambil keputusan.
8. **WTP T4/T5 = Bukti Komersial** (Keputusan Owner D3, 13 November 2026). T4 = proposal formal / budget resmi; T5 = deposit / kontrak / PO. Di bawah T4 = Pengalaman (bukan Bukti Perilaku/Komersial).

---

### 10.2.3 Alternatif Ambang Kelulusan dan Keputusan OD-07

OD-07 (`PRD.md` §14) sudah **Approved** (Owner Decision 13 November 2026; klarifikasi 21 November 2026) dengan **Alternatif B — Balanced**. Tiga alternatif di bawah dipertahankan sebagai catatan perbandingan. Angka minimum **bukan hasil penelitian statistik**; merupakan **pilihan heuristik** yang disajikan dengan konsekuensinya.

| Dimensi | **A. Lean Validation** | **B. Balanced Validation** | **C. Conservative Validation** |
|---|---|---|---|
| **Filosofi** | Cepat ke keputusan; terima risiko false positive; iterasi cepat via P0-07 | Seimbang: bukti cukup kuat sebelum commit resource; risiko false pos/neg ditekan | Bukti sangat ketat; minim false positive; terima false negative & waktu lebih lama |
| **Minimum bisnis/sumber bukti** | 3 bisnis (BIZ-001 s.d. BIZ-003) | 5 bisnis | 8 bisnis |
| **Cakupan bukti per indikator** | Minimal 2 dari 6 indikator punya **Bukti Perilaku**; sisanya minimal **Pengalaman** | Semua 6 indikator minimal **Pengalaman**; ≥ 3 indikator **Bukti Perilaku**; ≥ 1 indikator **Bukti Komersial** | Semua 6 indikator minimal **Bukti Perilaku**; ≥ 3 indikator **Bukti Komersial** |
| **Kualitas minimum bukti** | Tidak ada indikator hanya Opini | Tidak ada indikator hanya Opini; Willingness to Pay minimal **Bukti Perilaku** (T4/T5 = **Bukti Komersial** per D3) | Willingness to Pay **wajib** Bukti Komersial; Development Feasibility minimal Bukti Perilaku |
| **Kebutuhan Bukti Perilaku** | ≥ 2 indikator | ≥ 3 indikator | ≥ 5 indikator (kecuali Accessibility) |
| **Kebutuhan Bukti Komersial** | 0 (diperlukan hanya untuk Proceed kuat) | ≥ 1 indikator (Willingness to Pay atau Existing Solution) | ≥ 3 indikator (Willingness to Pay, Existing Solution, Development Feasibility) |
| **Kombinasi indikator** | Recurring Problem + Operational Impact + Willingness to Pay (3 kritis) | Semua 6 indikator terisi; tidak ada "Rendah" pada > 1 indikator | Semua 6 indikator minimal Sedang; Recurring Problem & Willingness to Pay **wajib Tinggi** |
| **Risiko False Positive** | **Tinggi** — bisa lanjut pada segmen lemah | **Sedang** — filter cukup ketat | **Rendah** — sangat selektif |
| **Risiko False Negative** | **Rendah** — jarang melewatkan peluang bagus | **Sedang** — bisa melewatkan segmen potensial dengan bukti parsial | **Tinggi** — banyak peluang bagus terfilter karena bukti kurang sempurna |
| **Waktu & biaya validasi** | ~2–3 minggu (3 bisnis × 1–2 kunjungan) | ~4–6 minggu (5 bisnis × 1–2 kunjungan + follow-up) | ~8–12 minggu (8 bisnis × 2–3 kunjungan + follow-up mendalam) |
| **Cocok untuk** | Owner ingin cepat validasi hipotesis awal; budget/tenaga terbatas; siap Iterate/Pivot cepat | Owner ingin keyakinan wajar sebelum bangun; resource memadai; standar profesional | Owner risk-averse; modal/tenaga terbatas untuk salah bangun; butuh kepercayaan tinggi sebelum G1 |

**Catatan penting:**
- Jumlah minimum bisnis adalah **5 bisnis independen** dan **tidak ada early exit** (D9–D10). Prinsip bukti, bukan hitungan kepala, tetap berlaku di dalam kelima bisnis; satu bisnis yang kuat **tidak** menggantikan kelima bisnis.
- Accessibility dievaluasi **per segmen**, bukan per bisnis. Jika segmen sulit dijangkau → pertimbangkan Pivot/Stop meski indikator lain kuat. Evaluasi per segmen tidak boleh menetapkan Proceed lebih awal; distribusi lima bisnis terhadap segmen mengikuti K-09 (Single Provisional Segment — SEG-01).
- Development Feasibility dievaluasi **oleh Owner (solo developer)**, bukan responden bisnis. Bukti = estimasi Owner + referensi pola reusable.

---

#### 10.2.3.2 Keputusan Owner OD-07 (13 November 2026)

Owner memilih **Alternatif B — Balanced Validation** dengan parameter berikut (D1–D14):

| Kode | Keputusan | Detail |
|---|---|---|
| **D1** | Balanced dipilih | Target 5 bisnis independen; semua indikator minimum Bukti Pengalaman; ≥3 indikator Bukti Perilaku; ≥1 indikator Bukti Komersial; WTP minimum Bukti Perilaku; estimasi 4–6 minggu |
| **D2** | Responden formal | Minimal 1 responden formal per bisnis (pemilik/pengambil keputusan); manajer/staf **bukan** responden formal; G17/G19 tidak berubah |
| **D3** | WTP T4/T5 = Commercial Evidence | Klasifikasi **WTP T4/T5 = Bukti Komersial** (selaras PRD/TASK; mengatasi konflik Second Opinion) |
| **D4** | Baseline Proceed | **≥3 indikator Tinggi**; RP dan WTP **tidak wajib** termasuk dalam tiga indikator High, tetapi keduanya tetap wajib memenuhi bukti minimum Balanced (WTP minimum Bukti Perilaku per D3); DF **tidak** dihitung sebagai indikator High; DF **tidak** menggantikan bukti responden |
| **D5** | Revisi terbatas P0-02 | Hanya menyelaraskan: (a) klasifikasi T4/T5, (b) ambang Balanced, (c) baseline Proceed — **tidak** menulis ulang seluruh rubrik |
| **D6** | Timebox | **Target 4 minggu**, maksimal perpanjangan 2 minggu, **batas keras 6 minggu** (bukan 5+2 atau 6+2) |
| **D7** | Development Feasibility | DF = penilaian Owner, terpisah dari bukti responden, **bukan** indikator High, tidak menggantikan Experience/Behavioral/Commercial — **threshold DF ditetapkan pada D11, Owner Confidence pada D12, Reusable Pattern pada D13** |
| **D8** | Penerapan threshold | **Threshold Balanced diterapkan agregat pada 5 bisnis**; bukti tetap tercatat per bisnis; minimal 1 formal respondent per bisnis |
| **D9** | Evaluasi setelah 5 bisnis | Evaluasi final setelah 5 bisnis selesai; jika Proceed tidak tercapai → Iterate/Stop berdasarkan bukti; **tidak ada aturan tambahan** |
| **D10** | Early exit | **Proceed tidak ditetapkan sebelum 5 bisnis selesai**; tidak ada mekanisme early exit |
| **D11** | DF numeric threshold | **Low / Medium / High** dengan kriteria operasional; **Proceed mensyaratkan DF minimal Medium**; Low = hambatan material; Medium = realistis, risiko terkelola; High = risiko material rendah |
| **D12** | Owner Confidence | **Skala 1–10**; catatan keyakinan Owner, **bukan hard gate** |
| **D13** | Reusable Pattern | **Pertimbangan dalam DF**, tidak wajib untuk DF Medium, **bukan hard gate** |
| **D14** | Komposisi 3 High indicators | **Minimum 3 High untuk Proceed; tidak wajib RP & WTP termasuk di dalamnya** |

**Status OD-07:** **Semua komponen keputusan final sudah dicatat (D1–D14).** Seluruh keputusan OD-07 telah disetujui Owner. BD-02 rekonsiliasi → lihat §10.2.3.3.

---

#### 10.2.3.3 Rekonsiliasi BD-02 (Status: 13 November 2026)

Seluruh 14 komponen keputusan OD-07 (D1–D14) telah disetujui Owner dan dicatat. Tidak ada lagi keputusan OD-07 yang OPEN.

| Komponen OD-07 | Status | Referensi |
|---|---|---|
| D1–D7 (Alternatif Balanced, respondent, WTP T4/T5, baseline Proceed, revisi terbatas, timebox, DF dasar) | ✅ **DECIDED** | §10.2.3.2 |
| D8 (Threshold agregat, 5 bisnis, formal respondent) | ✅ **DECIDED** | §10.2.3.2 |
| D9 (Evaluasi final setelah 5 bisnis, Iterate/Stop) | ✅ **DECIDED** | §10.2.3.2 |
| D10 (No early exit) | ✅ **DECIDED** | §10.2.3.2 |
| D11 (DF Low/Medium/High, Proceed → Medium) | ✅ **DECIDED** | §10.2.3.2 |
| D12 (Owner Confidence 1–10, bukan hard gate) | ✅ **DECIDED** | §10.2.3.2 |
| D13 (Reusable Pattern pertimbangan, bukan hard gate) | ✅ **DECIDED** | §10.2.3.2 |
| D14 (3 High minimum, tidak wajib RP & WTP) | ✅ **DECIDED** | §10.2.3.2 |

> **Klarifikasi Owner 21 November 2026:** D14 adalah aturan final. D4 diselaraskan: minimum 3 indikator High untuk Proceed, RP dan WTP tidak wajib termasuk di dalamnya, tetapi keduanya tetap wajib memenuhi bukti minimum Balanced (WTP minimum Bukti Perilaku per D3). DF minimal Medium; Owner Confidence dan Reusable Pattern bukan hard gate. Tidak ada early exit; Proceed hanya setelah lima bisnis selesai. Klarifikasi ini tidak membuka kembali D1–D3 atau D5–D13.

**BD-02 Status:** **CLOSED/RESOLVED** — Semua hard blocker OD-07 telah diselesaikan.

> **Catatan:** BD-02 closure berarti OD-07 tidak lagi menghalangi P0-05. Namun P0-05 tetap `Not Started` karena memerlukan persiapan operasional (consent form, folder enkripsi, privacy checklist, identity mapping, observation checklist) per checklist kesiapan §10.1.15. G0 tetap `NOT SUBMITTED`.

---

#### 10.2.3.1 Alternatif Terpilih: **B — Balanced Validation** (Owner Decision 13 November 2026)

**Alasan pemilihan:**
1. **Proporsional** untuk Phase 0: cukup ketat untuk memfilter segmen lemah, cukup longgar untuk tidak melewatkan peluang nyata.
2. **Mengakomodasi realitas validasi lapangan:** sulit mendapatkan Bukti Komersial di semua indikator sebelum wawancara; ≥ 1 Bukti Komersial (biasanya Willingness to Pay atau Existing Solution) adalah target realistis.
3. **Sejalan dengan PD-16:** mekanisme 4 tingkat bukti + 6 indikator + Validation Evidence Log dirancang untuk evaluasi kualitatif, bukan kuantitatif murni. Alternatif B menghormati desain tersebut.
4. **Waktu wajar:** 4–6 minggu memungkinkan Owner menjalankan validasi sambil aktivitas lain, tanpa terlalu lama menunggu G0.
5. **Kepatuhan pada D10:** Tidak ada early exit. Evaluasi final dan keputusan Proceed hanya dilakukan setelah lima bisnis selesai; bukti kuat pada sebagian bisnis dicatat sebagai dasar Iterate/Stop, bukan Proceed.

**Alternatif A dan C tidak berlaku:** Owner telah memilih B pada 13 November 2026. Rubrik dan aturan keputusan di bawah mengikuti parameter B; perubahan ambang hanya dapat dilakukan melalui keputusan Owner baru.

---

### 10.2.4 Aturan Keputusan Validasi: Proceed / Iterate / Pivot / Stop

Mengacu `PRD.md` §9.6 dan PD-16. Keputusan akhir **di tangan Owner**; rubrik ini menyediakan kerangka interpretasi.

#### 10.2.4.1 Definisi Hasil

| Hasil | Arti | Kondisi Pendukung (menggunakan Alternatif B sebagai baseline) |
|---|---|---|
| **Proceed** | Bukti cukup kuat untuk melanjutkan ke Phase 1 (pilih segmen & modul, spesifikasi workflow) | - Semua 6 indikator terisi minimal **Sedang**<br>- ≥ 3 indikator **Tinggi** (tidak wajib termasuk Recurring Problem & Willingness to Pay — per D14)<br>- Recurring Problem & Willingness to Pay tetap memenuhi bukti minimum Balanced; WTP minimum **Bukti Perilaku** — per D3<br>- ≥ 1 **Bukti Komersial** (Willingness to Pay / Existing Solution)<br>- Tidak ada **Red flags** yang tidak terjawab<br>- Development Feasibility minimal **Medium** (Owner assessment: realistis, risiko terkelola — per D11)<br>- Accessibility minimal **Sedang**<br>- Owner Confidence dicatat 1–10 (catatan, bukan hard gate — per D12)<br>- Reusable Pattern pertimbangan dalam DF (bukan hard gate — per D13) |
| **Iterate** | Perlu penggalian bukti tambahan pada indikator/spesifik segmen sebelum bisa memutuskan | - 1–2 indikator **Rendah** tapi sisanya **Sedang/Tinggi**<br>- Bukti bertentangan pada indikator kunci (Recurring Problem / Willingness to Pay)<br>- Accessibility **Rendah** tapi potensi referral ada<br>- Butuh follow-up wawancara/observasi untuk naikkan tingkat bukti (mis. Opini → Pengalaman/Perilaku) |
| **Pivot** | Masalah yang ditemukan **berbeda** dari hipotesis awal (`PRD.md` §2); perlu revisi hipotesis & validasi ulang | - Masalah utama bukan interaksi perusahaan–pelanggan tapi operasional internal (POS, inventory, HR) → **di luar fokus TITIS** (PD-23)<br>- Segmen target tidak punya Recurring Problem tapi segmen lain di area yang sama punya<br>- Workflow yang dibutuhkan bukan kandidat modul `PRD.md` §6.2 (mis. butuh POS/ERP)<br>- Owner putuskan revisi `PRD.md` §2 dan ajukan ulang ke G0 |
| **Stop** | Belum ditemukan kebutuhan yang layak diselesaikan TITIS; hentikan validasi segmen ini | - ≥ 3 indikator **Rendah** (termasuk Recurring Problem ATAU Willingness to Pay)<br>- Tidak ada **Bukti Perilaku** pada indikator manapun<br>- Development Feasibility **Low** (kompleksitas > kemampuan solo developer)<br>- Accessibility **Rendah** tanpa prospek perbaikan<br>- Owner putuskan tidak lanjutkan segmen ini |

#### 10.2.4.2 Blocker Conditions (Harus Dianggap Stop/Iterate Tanpa Eskalasi)

| Blocker | Penanganan |
|---|---|
| **Recurring Problem = Rendah (hanya Opini)** | **Stop** — tanpa masalah berulang, tidak ada fondasi validasi. |
| **Willingness to Pay = Rendah (hanya Opini) DAN Existing Solution = Rendah (sudah terselesaikan)** | **Stop** — tidak ada dorongan komersial DAN masalah sudah terhandle. |
| **Development Feasibility = Low (butuh tim/integrasi kompleks/kompliance)** | **Stop** — di luar kapasitas TITIS solo developer. |
| **Accessibility = Rendah (decision-maker tidak dapat dijangkau setelah upaya wajar)** | **Iterate** (coba referral/segmen lain) → **Stop** jika tetap tidak bisa akses. |
| **Bukti Komersial = 0 pada SEMUA indikator** | **Iterate** (kumpulkan bukti perilaku/komersial) → **Stop** jika setelah follow-up tetap 0. |

**Catatan:** Penolakan pencatatan, foto, atau dokumen **bukan** Accessibility Rendah dan bukan blocker. Wawancara tanpa pencatatan tetap dapat dilakukan, tetapi isinya tidak menjadi bukti dan tidak boleh menurunkan indikator.

#### 10.2.4.3 Penanganan Indikator Bertentangan

| Situasi | Aturan |
|---|---|
| Owner bilang "masalah besar", tetapi catatan operasional menunjukkan penanganan rutin tanpa eskalasi | Catat keduanya. Penilaian = **Sedang** dengan catatan "Bukti bertentangan; butuh observasi". Jika observasi mendukung Owner → naik ke Tinggi. |
| Wawancara menunjukkan Willingness to Pay Tinggi, tapi tidak ada bukti komersial/perilaku | Penilaian = **Sedang** (tingkat bukti = Pengalaman). **Wajib** follow-up: minta proposal, cek budget, tanya timeline keputusan. |
| Satu bisnis (BIZ-001) skor Tinggi semua indikator, tapi BIZ-002/003 Rendah | Evaluasi **per segmen** tetap dicatat untuk analisis, tetapi **tidak boleh** menetapkan Proceed sebelum lima bisnis selesai (D9–D10). Catat keterbatasan sample; distribusi lima bisnis terhadap segmen mengikuti K-09 (Single Provisional Segment — SEG-01). |
| Indikator kritis (Recurring Problem, Willingness to Pay) Tinggi, tapi Development Feasibility Low | **Stop** untuk segmen ini. **Pivot** ke segmen serupa dengan workflow lebih sederhana, atau revisi scope modul. |

#### 10.2.4.4 Beda: Peluang Menarik vs Layak Dikerjakan TITIS

| Peluang Menarik | Layak Dikerjakan TITIS (Proceed) |
|---|---|
| Banyak orang bilang "fitur X keren" | Bukti masalah berulang + dampak terukur + kesediaan bayar nyata |
| Market size besar (data pasar macro) | Validasi mikro: bisnis nyata, owner nyata, bukti nyata |
| Kompetitor ada → berarti ada pasar | Kompetitor ada tapi **gap** yang TITIS bisa isi (bukti: existing solution gagal) |
| Owner antusias di wawancara pertama | Owner antusias **diikuti** komitmen komersial (deposit/proposal/budget) |

---

### 10.2.5 Integrasi dengan Validation Evidence Log (§10.1.11)

Rubrik ini dirancang **kompatibel penuh** dengan template Validation Evidence Log di §10.1.11. Setiap hasil evaluasi indikator pada sebuah entri log (satu bisnis/sumber) mencatat:

| Kolom Log (§10.1.11) | Sumber dari Rubrik Ini |
|---|---|
| `Kualitas bukti per indikator` | §10.2.2 — klasifikasi 4 tingkat (Opini/Pengalaman/Bukti Perilaku/Bukti Komersial) |
| `Penilaian enam indikator` | §10.2.1 — tabel penilaian Rendah/Sedang/Tinggi + alasan |
| `Tingkat keyakinan` | Baru: **Tinggi / Sedang / Rendah** — seberapa yakin evaluator pada penilaian tsb (berdasarkan konsistensi bukti, jumlah sumber, keberadaan red flags) |
| `Kesimpulan` | §10.2.4 — Proceed / Iterate / Pivot / Stop per segmen (bukan per bisnis) |
| `Follow-up` | §10.2.4.3 — tindakan spesifik untuk indikator bertentangan/lemah |

**Contoh baris terisi di log (per §10.1.11):**

```markdown
- Kualitas bukti per indikator:
  - Recurring Problem: [Bukti Perilaku]
  - Operational Impact: [Bukti Perilaku]
  - Existing Solution: [Bukti Komersial]
  - Willingness to Pay: [Pengalaman]
  - Accessibility: [Bukti Perilaku]
  - Development Feasibility: [Pengalaman]
- Penilaian enam indikator (skala/penilaian kualitatif + alasan):
  | Indikator | Penilaian | Tingkat Bukti | Catatan |
  |---|---|---|---|
  | Recurring Problem | Tinggi | Bukti Perilaku | 3 double-booking/bln terdokumen spreadsheet |
  | Operational Impact | Tinggi | Bukti Perilaku | 4 jam/minggu koreksi; 2 komplain/bln |
  | Existing Solution | Tinggi | Bukti Komersial | SaaS Rp 700rb/bln + trial 2 vendor custom |
  | Willingness to Pay | Sedang | Pengalaman | Sudah minta proposal 1 vendor; budget verbal Rp 3–5jt |
  | Accessibility | Tinggi | Bukti Perilaku | Owner buka sistem, izinkan observasi 2 jam, referral 2 cabang |
  | Development Feasibility | Medium | Pengalaman | Workflow booking kelas; integrasi email+Midtrans; estimasi 3 minggu |
- Tingkat keyakinan: Tinggi (bukti konsisten multi-sumber, tidak ada red flags)
- Kesimpulan: Proceed (segmen kuliner kelas/kursus layak divalidasi lanjut)
- Follow-up: Konfirmasi budget resmi ke owner BIZ-001; wawancara BIZ-002/003 untuk triangulasi
```

**Aturan tambahan:**
- Data pribadi **tidak** masuk log (mengikuti penyamaran/minimisasi §10.1.9); log lengkap adalah Kelas 2 dan tidak disimpan di Git.
- Log **tidak** menggunakan data responden aktual pada task P0-02 (data nyata di P0-05).
- Setiap entri log = satu bisnis/sumber yang **dapat ditelusuri** (traceable) ke Evidence ID, tanggal, metode.

---

### 10.2.6 Pemeriksaan Kualitas Rubrik (Self-Audit)

| Pemeriksaan | Hasil | Catatan |
|---|---|---|
| Konsistensi 6 indikator dengan PRD.md §9.2 | ✅ PASS | Nama, urutan, definisi sama persis |
| Kesesuaian 4 tingkat bukti dengan PD-16 / PRD.md §9.4 | ✅ PASS | Label, definisi, kekuatan, aturan "tidak cukup sendirian" identik |
| Kompatibilitas dengan P0-01 (§10.1.11 template log) | ✅ PASS | Kolom log dipetakan 1–1; tidak ada kolom tambahan yang wajib |
| Ketergantungan OD-07 jelas & eksplisit | ✅ PASS | **Semua 14 keputusan OD-07 (D1–D14) disetujui Owner 13 Nov 2026**; tidak ada keputusan terbuka tersisa |
| Kriteria dapat digunakan tanpa interpretasi beda-beda | ✅ PASS | Kriteria terukur (frekuensi, jam, rupiah, jumlah bukti); red flags eksplisit |
| Tidak bias pada satu jenis bisnis | ✅ PASS | Contoh mencakup booking, ordering, service request; kriteria berbasis workflow bukan vertikal |
| Tidak menjanjikan representasi statistik dari sampel kecil | ✅ PASS | Catatan eksplisit: "prinsip bukti, bukan hitungan kepala"; "tidak hasil penelitian statistik" |
| Ambang sudah diputuskan Owner dan diterapkan konsisten | ✅ PASS | OD-07 `Approved` (13 November 2026; klarifikasi 21 November 2026); §10.2.4 mengikuti Alternatif B dan D14 |

---

## 11. Pertanyaan Terbuka untuk Owner

1. ~~Seberapa kuat bukti yang dianggap cukup untuk meloloskan segmen (ambang validasi, diputuskan di P0-02)?~~ **Terjawab:** OD-07 `Approved` 13 November 2026 (klarifikasi 21 November 2026). K-09 `Approved` 21 November 2026 — Single Provisional Segment untuk SEG-01; distribusi 5 bisnis ke SEG-01.
2. Apakah skema ID `DOC-xx` dan `P{fase}-{nomor}` disetujui?
3. Apakah `TASKS.md` lama masih ada di repository dan perlu diarsipkan?
4. Apakah P1-07 tetap dilanjutkan sebagai audit penuh sebelum reuse kode, atau hasil audit awal §9.2 dianggap cukup untuk menutup pertanyaan reuse pada tahap ini? P1-07 tetap `Not Started` sampai Owner memutuskan.

---

## 12. Riwayat Revisi

> Entri di bawah adalah catatan historis pada tanggal masing-masing. Untuk status terkini, gunakan §2, §5, dan §10.2.3.

| Revisi | Tanggal | Perubahan |
|---|---|---|
| 5 | 2026-11-09 | Revisi baseline yang ditinjau pada DOC-02; memuat Phase 0–2, gate G0–G6, track dokumen, dan placeholder Phase 3–6. |
| 6 | 2026-11-09 | Konsolidasi DOC-03: mencatat DOC-01/DOC-02 `Done`, menambahkan DOC-03, memperbarui status proyek dan prasyarat Phase 0, mencatat izin referensi legacy (§9.1) dan audit awal (§9.2), serta memperjelas urutan P0-01–P0-07. Tidak memulai Phase 0 dan tidak menutup P1-07/P2-07. |
| 7 | 2026-11-09 | **DOC-03 diterima Owner**; P0-01 diselesaikan: protokol pengumpulan bukti lengkap operasional disusun di §10.1 (mencakup izin pencatatan, data minimum, perlindungan privasi, anonimisasi, retensi, format log, prosedur penolakan izin, checklist kesiapan P0-05); status DOC-03 dan P0-01 diperbarui. |
| 8 | 2026-11-10 | P0-03 selesai: daftar 7 kandidat segmen (`docs/market-validation/P0-03-CANDIDATE-SEGMENTS.md`) dengan analisis lengkap, matriks, FAKTA/HIPOTESIS/ASUMSI/PERTANYAAN WAWANCARA. P0-04 selesai: panduan wawancara (`docs/market-validation/P0-04-INTERVIEW-GUIDE.md`) dengan struktur A–I, 20 pertanyaan inti, 7 segmen khusus, metode pencatatan & klasifikasi bukti, bias & quality control, netral terhadap OD-07. Phase 0 tetap Not Started (belum ada P0-xx In Progress). |
| 9 | 2026-11-10 | **P0-04-OWNER-REVIEW.md** selesai: independent audit metodologis P0-04 Interview Guide (7 audit areas: structure, 6 indicators, 7 segments, bias/quality, privacy/consent, OD-07 neutrality, P0-05 readiness). Temuan: PASS metodologis; 2 Blocker Dependencies (P0-01 acceptance unverified, OD-07 Open), 4 Minor, 4 Observation. P0-05 tetap Not Started menunggu OD-07 decision + P0-01 verification. |
| 10 | 2026-11-10 | **OD-07-OWNER-REVIEW.md** selesai: independent audit 4 alternatif OD-07 (Lean/Balanced/Conservative/Custom) terhadap 12 kriteria; decision matrix, mapping realitas TITIS solo developer, 13 komponen OD-07 wajib dan 2 komponen kondisional (15 komponen; 9 kelompok keputusan mikro; 16 baris keputusan) untuk diisi Owner; belum ada alternatif yang dipilih. Temuan: 2 Blocker Dependencies (P0-01 acceptance unverified, OD-07 Open), 4 Minor. Owner harus memilih di antara Lean/Balanced/Conservative/Custom; klaim "B dilarang" pada versi awal entri ini tidak didukung keputusan Owner dan dikoreksi pada Revisi 12. Verifikasi P0-01 tetap diperlukan sebelum P0-05. |
| 11 | 2026-11-10 | **DOC-04**: Organisasi dokumentasi permanen — pemindahan semua supporting docs ke `docs/` (audits, market-validation, decisions), pembuatan `docs/README.md`, update `AGENTS.md` §2.1, update referensi TASK.md, audit OD-07 konflik K-01–K-07. |
| 12 | 2026-11-10 | **DOC-04-REPAIR**: perbaikan objektif temuan DOC-04-VERIFY V-03–V-16 — `docs/README.md` dilengkapi seluruh dokumen aktual; header `AGENTS.md` diselaraskan ke Revisi 7 dan hubungan §2/§2.1 diperjelas; status P0-01 dipisahkan dari acceptance Owner; task DOC-04/DOC-04-VERIFY/DOC-04-REPAIR dicatat; klaim "B prohibited" dikoreksi; K-05 diperbaiki; Custom-2 ditandai belum disetujui; angka folder laporan DOC-04 dikoreksi. OD-07 tetap `Open`; BD-01/BD-02 tetap terbuka; P0-05 tetap `Not Started`. |
| 13 | 2026-11-11 | **P0-01 protocol amendment (D1–D8)**: consent granular per metode termasuk catatan tulisan tangan; penolakan semua pencatatan tanpa ringkasan memori dan hanya REF administratif; klasifikasi data Kelas 1/2/3 dan checklist re-identifikasi; batas Git (hanya Owner decision records dan agregat Kelas 3), lokasi eksternal terenkripsi, dan commit history; external AI hanya Kelas 3 dengan checklist, Ollama lokal untuk Kelas 2 dengan kondisi; retensi 7 hari kerja/14 hari/30 hari dan arsip Kelas 3 maksimal 6 bulan; koreksi referensi template log ke §10.1.11; refusal bukan Accessibility rendah/blocker. **Acceptance P0-01 tetap NOT RECORDED (BD-01); OD-07 tetap OPEN; BD-02 tetap OPEN; P0-05 tetap NOT STARTED; Custom-2 UNRESOLVED/UNVERIFIED; G0 NOT SUBMITTED.** |
| 14 | 2026-11-12 | **Dokumentasi Keputusan Owner G17/G19**: G17 Alternatif A — responden formal hanya pemilik/pengambil keputusan, manajer/staf bukan responden formal, D8 tidak diubah, PRD §9.3 dan P0-04 diselaraskan. G19 — batas observasi staf, pemberitahuan lisan, klarifikasi informal terbatas, keberatan staf, larangan identitas/foto/audio, dan larangan penggunaan untuk evaluasi performa. G18 tetap task terpisah. **P0-01 acceptance tetap NOT RECORDED (BD-01); OD-07 tetap OPEN; BD-02 tetap OPEN; P0-05 tetap NOT STARTED; Custom-2 UNRESOLVED/UNVERIFIED; G0 NOT SUBMITTED.** |
| 15 | 2026-11-12 | **P0-01 Owner acceptance dicatat**: Owner menyatakan "Setuju. Saya menyetujui protokol P0-01 pada TASK.md §10.1 untuk digunakan dalam pelaksanaan validasi P0-05." pada 12 November 2026. **BD-01 CLOSED/RESOLVED**. Catatan ini terpisah dari verifikasi independen. OD-07 tetap **OPEN** (BD-02 terbuka); P0-05 tetap **NOT STARTED** (diblokir BD-02); Custom-2 UNRESOLVED/UNVERIFIED; G0 NOT SUBMITTED. |
| 16 | 2026-11-21 | **Documentation Repair Phase 1**: OD-07 dikonsistenkan sebagai `Approved` (13 November 2026); klarifikasi Owner 21 November 2026 diterapkan — D14 final, D4 diselaraskan, D7 dirujuk ke D11–D13, RP/WTP tetap wajib memenuhi bukti minimum Balanced, DF minimal Medium, Owner Confidence/Reusable Pattern bukan hard gate; lima bisnis dan no early exit ditegaskan; BD-02 `CLOSED/RESOLVED`; P0-05 tetap `Not Started` menunggu operational readiness; P1-08 dipersempit ke PD-07–PD-14, PD-17, PD-18; metadata revisi diperbarui. K-08 dan K-09 tetap unresolved. |
| 17 | 2026-11-22 | Menambahkan catatan bahwa scaffold eksperimen Phase 1 ada di repository tetapi bukan task `P1-xx`; status `P1-01`–`P1-08` tetap `Not Started` dan seluruh keputusan `Open` tetap `Open`. Tidak ada status task atau keputusan yang diubah. |
| 18 | 2026-11-22 | **Technical cleanup & TITIS Core demo implementation**: baseline backup verified (70 files, SHA256 manifest OK, cmp identical); database backup taken and verified; `schema_version` dropped via migration `0001_cold_hannibal_king.sql` (history preserved); public demo website with 7 pages built under `src/app/(website)/` using synthetic content ("Nadi Yoga Studio"); security headers and baseline CSP added; `/api/health` hardened with no-store cache and structured logging; WhatsApp placeholder removed; dashboard links and misleading booking UI removed; unit tests 14/14 PASS; type-check PASS; build PASS; production health check PASS with security headers; E2E tests 45/45 PASS (1 flaky timeout on Chromium, passes on retry); WebKit/Mobile Safari BLOCKED (system deps missing); lint not verified (interactive setup required); documentation updated (README.md Rev 10, ARCHITECTURE.md Rev 9). No task status or decision status changed; P1-01–P1-08 remain Not Started; OD-03/OD-04/OD-08/OD-09/OD-10/OD-11/OD-12/OD-13/OD-14 remain Open. |

| 19 | 2026-11-28 | **Rekonsiliasi dokumentasi P0-05 (Tahap 1)**: (a) `docs/README.md` kini mengindeks laporan dan 15 artefak `P0-05-PREPARATION/`; (b) 15 draft dicatat sebagai draft persiapan, bukan izin fieldwork; (c) status acceptance DOC-04 dicatat akurat (tetap belum tercatat); (d) klaim backup `/tmp/opencode/titis-remediation-backup-20261121/` di `REMEDIATION-REPORT.md` dikoreksi karena folder tidak ditemukan, sedangkan baseline `/home/ariaajipw/Backups/TITIS/P0-05-baselines/20261121-160959/` terverifikasi; (e) klaim "K-09 APPROVED" di `P0-05-PREPARATION-REPORT.md` dikoreksi menjadi `PROPOSED`/unresolved sesuai `TASK.md`. Tidak ada status task, gate, atau keputusan `Open` yang diubah; `P0-05` tetap `Not Started`. |
| 20 | 2026-11-28 | **K-09 status reconciled**: K-09 `Approved` (21 November 2026) — Single Provisional Segment untuk SEG-01 Studio Yoga Independen (5 bisnis independen, Model A/B/C eligible, Class Booking + Facility Booking parallel). Canonical docs updated: PRD.md §14, ARCHITECTURE.md, TASK.md. K-09 no longer "unresolved". **Entri ini membatalkan butir (e) Revisi 19** — koreksi ke `PROPOSED` pada 28 November 2026 adalah keliru; K-09 memang `Approved` sejak 21 November 2026. |
| 21 | 2026-11-28 | **P0-05 Preparation Phase 2 Complete**: (a) P0-04 Interview Guide updated for OD-07 D1–D14, K-09, SEG-01 (Studio A–E, Model A/B/C, Class+Facility parallel); (b) Interview Notes Template created (File 16: pseudonymous Studio A–E, FAKTA/HIPOTESIS/INTERPRETASI/TIDAK TERJAWAB columns); (c) OD-07 Scoring Rubric created (File 17: exact D1–D14 definitions, 8 High/Medium/Low gaps marked `OWNER CLARIFICATION REQUIRED`); (d) Pilot Readiness Gate documented (File 18: separate from OD-07 threshold, recruitment vs formal interview distinction); (e) TASK.md §10.1.15 checklist updated with new artifacts; (f) docs/README.md index updated; (g) P0-05-PREPARATION-REPORT.md updated. All drafts for preparation — NOT fieldwork authorization. `P0-05` remains `Not Started`. |
| 22 | 2026-12-06 | Menambahkan referensi `docs/SECURITY.md` v0.2 (Draft — for Owner Review; not Approved) sebagai dokumen input P1-08 untuk review PD-17. Tidak ada status task, gate, atau keputusan `Proposed`/`Open` yang diubah. |
| 23 | 2026-12-06 | **Persetujuan SECURITY.md v0.2 dan task P1-09**: Owner menyetujui `docs/SECURITY.md` v0.2 (status `Approved`; versi tetap 0.2); menambahkan P1-09 Telaah Regulasi Perlindungan Data Pribadi (Not Started; sebelum G4 dan sebelum pemrosesan data klien sungguhan); mencatat tindak lanjut evaluasi status `FAIL` pada §4. Tidak mengubah PD-17, keputusan `Open`, P0-05, P1-08, atau gate G0–G4. |
| 24 | 2026-12-06 | **Pencatatan PD-25 (arah platform)**: Owner memilih Supabase dan Cloudflare sebagai platform TITIS (PD-25 Approved); komponen Supabase, produk Cloudflare, jalur akses database, rendering (OD-08), backend, authentication, testing, isolasi data (OD-04), dan model deployment tetap mengikuti OD-03/OD-04. Menambahkan DOC-05 (pencatatan PD-25 dan penyelarasan dokumen; selesai) dan DOC-06 (penyelarasan docs/SECURITY.md; Not Started). Tidak mengubah status OD-03/OD-04 atau gate. |
| 25 | 2026-12-10 | **Pencatatan PD-26 (izin terbatas frontend publik)**: menambahkan pengecualian terbatas pada §2 yang merujuk `PRD.md` §14; status `Product Implementation` tetap `Not Started`, izin tidak berarti pekerjaan sudah dimulai, Phase 3 tidak dimulai, dan G2 tidak digantikan atau dilewati. Tidak mengubah G0, G2, status Phase 0/P0-05, dependensi Phase 3, maupun gate lainnya. |
| 26 | 2026-12-23 | Merujuk OD-02 dan PD-27; pemilihan modul tidak menyelesaikan task atau gate. |
| 27 | 2026-12-23 | Mencatat otorisasi Owner dan kriteria selesai PD-27-01 untuk fondasi database Class Booking lokal; status fase produk dan gate tidak berubah. |
| 28 | 2026-12-24 | Mencatat status selesai PD-27-01 berdasarkan konfirmasi Owner: kedua migration ditulis sendiri oleh Owner, dibaca, dan direview sebelum diterapkan; reset lokal berhasil; enam kriteria terkonfirmasi; hasil akhir 1 studio sintetis Ruang Teduh dan 3 class type; laporan di `docs/technical/PD-27-01-REPORT.md`. Status fase produk, gate, dan keputusan lain tidak berubah. |

> **Catatan riwayat:** path `docs/...` pada entri 8–10 mencerminkan lokasi final setelah DOC-04 (Revisi 11); pada saat entri tersebut dibuat, file masih berada di root. Isi dan tanggal entri tidak diubah.

> **Catatan status historis:** penyebutan OD-07 `Open`/`OPEN`, BD-01/BD-02 terbuka, P0-01 `NOT RECORDED`, dan P0-05 diblokir pada entri 9–15 adalah status pada tanggal entri tersebut. Status terkini: OD-07 `Approved` (13 November 2026; klarifikasi 21 November 2026), BD-01/BD-02 `CLOSED/RESOLVED`, P0-01 acceptance `RECORDED` (12 November 2026), P0-05 `Not Started` menunggu operational readiness.

Riwayat revisi 1–4 tidak tersedia di dalam dokumen ini dan tidak direkonstruksi.
