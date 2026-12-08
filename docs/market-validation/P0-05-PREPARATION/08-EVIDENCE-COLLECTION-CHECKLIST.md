# Checklist Pengumpulan Bukti — P0-05

**TITIS — Integrated Business Website / Website Bisnis Terintegrasi**
**Market Validation Phase 0 (P0-05)**
**Protokol: P0-01 Evidence Collection Protocol (TASK.md §10.1) & P0-02 Rubrik Evaluasi**

> **Tujuan:** Memastikan bukti untuk **enam indikator validasi** terkumpul lengkap, berkualitas, dan tercermin di Validation Evidence Log (P0-06). Satu checklist per `BIZ-XXX`.
>
> **Catatan Penting — Validasi Paralel (OD-02 UNSELECTED):** Class Booking (Model A) dan Facility Booking (Model B) divalidasi **paralel**. Model C (Hybrid) berkontribusi ke keduanya. Checklist ini memiliki **kolom terpisah per workflow** untuk memastikan coverage kedua alur. Owner menilai kekuatan bukti per workflow di P0-07.

---

## A. ENAM INDIKATOR VALIDASI & BUKTI YANG DIBUTUHKAN

| Indikator | Kode | Pertanyaan Evaluasi Inti (P0-02 §10.2.1) | Bukti Minimum (Balanced D1) |
|-----------|------|------------------------------------------|-----------------------------|
| **I1. Masalah Bisnis** | `business-problem` | Apakah masalah booking/jadwal/paket/pembayaran **benar-benar ada** dan **berulang**? (Kelas **dan/atau** Sewa Ruang) | **Behavioral** (proses, kejadian, dokumen teramati) |
| **I2. Interaksi Pelanggan** | `customer-interaction` | Bagaimana pelanggan **saat ini** menemukan, booking, bayar, hadir? (Member kelas **dan/atau** Instruktur sewa) | **Behavioral** (observasi alur, dokumen, screenshot) |
| **I3. Workflow Operasional** | `operational-workflow` | Apakah workflow **sama/serupa** antar bisnis di segmen ini? (Class Booking **dan/atau** Facility Booking) | **Behavioral** (observasi, dokumen, narasi pengalaman) |
| **I4. Dampak Operasional** | `operational-impact` | Berapa **waktu/uang/kesalahan** yang terbuang karena manual? (Kelas **dan/atau** Sewa Ruang) | **Behavioral** (waktu rekonsiliasi, % no-show, kerugian slot) + **Commercial** (sudah bayar SaaS) |
| **I5. Kesediaan Bayar (WTP)** | `wtp` | Apakah Owner **sudah bayar** / **minta proposal** / **komitmen beli** SaaS booking? (Class **dan/atau** Facility) | **Commercial** (invoice SaaS, proposal request, deposit) — **min. Behavioral** per D3 |
| **I6. Aksesibilitas** | `accessibility` | Seberapa **mudah** menemukan, menghubungi, mewawancarai, mengamati Owner bisnis ini? | **Experience** (catatan logistik: kontak, jadwal, lokasi, izin) |

> **Aturan Kualitas Bukti (PD-16):** Penilaian **Tinggi** tidak boleh hanya bersandar **Opini**. Harus ada **Behavioral** dan/atau **Commercial** Evidence.
> **Aturan Paralel:** Setiap indikator dinilai **terpisah untuk Class Booking dan Facility Booking** (jika bisnis Model C, bukti berlaku untuk keduanya).

---

## B. CHECKLIST PER BIZ-XXX — BUKTI PER INDIKATOR PER WORKFLOW

### BIZ-XXX: _______________  |  Model Bisnis: [ ] A (Class)  [ ] B (Facility)  [ ] C (Hybrid)  |  Tanggal: _______________

#### I1. MASALAH BISNIS (`business-problem`)

| Bukti | Tipe | **Class Booking** | **Facility Booking** | File Referensi | Catatan |
|-------|------|-------------------|----------------------|----------------|---------|
| Narasi Owner: "Bulan lalu double booking 2×" | Experience | [ ] Ya [ ] Tidak [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `notes.md` line ___ | __________ |
| Spreadsheet/kalender: kolom double booking tercatat | Behavioral | [ ] Ya [ ] Tidak [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `photos/BIZ-XXX-doc-schedule-001.jpg` | __________ |
| Catatan manual: "Double booking tgl X, resolusi Y" | Behavioral | [ ] Ya [ ] Tidak [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `photos/BIZ-XXX-doc-manual-001.jpg` | __________ |
| Owner sebut no-show 10–20% tanpa reminder | Experience | [ ] Ya [ ] Tidak [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `notes.md` line ___ | __________ |
| Log absen: hitungan no-show / bulan | Behavioral | [ ] Ya [ ] Tidak [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `photos/BIZ-XXX-doc-attendance-001.jpg` | __________ |
| Owner sebut rekonsiliasi manual 2–4 jam/minggu | Experience | [ ] Ya [ ] Tidak [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `notes.md` line ___ | __________ |
| Catatan Owner: waktu rekonsiliasi per minggu | Behavioral | [ ] Ya [ ] Tidak [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `photos/BIZ-XXX-doc-recon-001.jpg` | __________ |

**Penilaian I1 — Class Booking:** [ ] Rendah  [ ] Sedang  [ ] Tinggi → **Wajib:** Minimal 1 Behavioral/Commercial untuk Tinggi  
**Penilaian I1 — Facility Booking:** [ ] Rendah  [ ] Sedang  [ ] Tinggi → **Wajib:** Minimal 1 Behavioral/Commercial untuk Tinggi

---

#### I2. INTERAKSI PELANGGAN (`customer-interaction`)

| Bukti | Tipe | **Class Booking** | **Facility Booking** | File Referensi | Catatan |
|-------|------|-------------------|----------------------|----------------|---------|
| Owner jelaskan alur: WA → admin catat spreadsheet → konfirmasi | Experience | [ ] Ya [ ] Tidak [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `notes.md` line ___ | __________ |
| Observasi: admin terlihat catat booking di spreadsheet | Behavioral | [ ] Ya [ ] Tidak [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `observation-checklist.md` | __________ |
| Screenshot WA broadcast/reminder ke member | Behavioral | [ ] Ya [ ] Tidak [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `photos/BIZ-XXX-doc-wa-001.jpg` | __________ |
| Owner sebut channel: Instagram, Google Maps, referral, TikTok | Experience | [ ] Ya [ ] Tidak [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `notes.md` line ___ | __________ |
| Waitlist process: Owner jelaskan / terlihat di spreadsheet | Experience/Behavioral | [ ] Ya [ ] Tidak [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `notes.md` / `photos/...` | __________ |
| **Facility:** Instruktur cek ketersediaan ruang → booking slot → konfirmasi | Experience | [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `notes.md` line ___ | __________ |
| **Facility:** Screenshot sistem sewa ruang (Skedda/Calendar/Spreadsheet) | Behavioral | [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `photos/BIZ-XXX-doc-facility-001.jpg` | __________ |

**Penilaian I2 — Class Booking:** [ ] Rendah  [ ] Sedang  [ ] Tinggi  
**Penilaian I2 — Facility Booking:** [ ] Rendah  [ ] Sedang  [ ] Tinggi

---

#### I3. WORKFLOW OPERASIONAL (`operational-workflow`)

| Bukti | Tipe | **Class Booking** | **Facility Booking** | File Referensi | Catatan |
|-------|------|-------------------|----------------------|----------------|---------|
| Observasi: workflow booking end-to-end teramati | Behavioral | [ ] Ya [ ] Tidak [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `observation-checklist.md` | __________ |
| Owner jelaskan step-by-step: daftar → cek kapasitas → konfirmasi → check-in | Experience | [ ] Ya [ ] Tidak [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `notes.md` line ___ | __________ |
| Dokumen SOP/cheat sheet admin (jika ada) | Behavioral | [ ] Ya [ ] Tidak [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `photos/BIZ-XXX-doc-sop-001.jpg` | __________ |
| Perbandingan dengan BIZ sebelumnya: workflow sama/serupa? | Experience (cross-ref) | [ ] Ya [ ] Tidak [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `validation-evidence-log.md` | __________ |
| **Facility:** Owner jelaskan: cek kalender ruang → confirm sewa → check-in ruang → tracking jam | Experience | [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `notes.md` line ___ | __________ |

**Penilaian I3 — Class Booking:** [ ] Rendah  [ ] Sedang  [ ] Tinggi  
**Penilaian I3 — Facility Booking:** [ ] Rendah  [ ] Sedang  [ ] Tinggi

---

#### I4. DAMPAK OPERASIONAL (`operational-impact`)

| Bukti | Tipe | **Class Booking** | **Facility Booking** | File Referensi | Catatan |
|-------|------|-------------------|----------------------|----------------|---------|
| Owner sebut: "___ jam/minggu untuk koreksi jadwal & pembayaran" | Experience | [ ] Ya [ ] Tidak [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `notes.md` line ___ | __________ |
| Catatan manual Owner: waktu rekonsiliasi per minggu | Behavioral | [ ] Ya [ ] Tidak [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `photos/BIZ-XXX-doc-recon-time-001.jpg` | __________ |
| Owner hitung: kerugian no-show = slot kosong × harga × frekuensi | Experience | [ ] Ya [ ] Tidak [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `notes.md` line ___ | __________ |
| Komplain member/instruktur tertulis (screenshot WA/email, redaksi nama) | Behavioral | [ ] Ya [ ] Tidak [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `photos/BIZ-XXX-doc-complaint-001.jpg` | __________ |
| Instruktur idle karena no-show (Owner estimasi jam/bulan) | Experience | [ ] Ya [ ] Tidak [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `notes.md` line ___ | __________ |
| **Facility:** Kerugian jam ruang kosong karena no-show instruktur | Experience | [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `notes.md` line ___ | __________ |
| **Facility:** Waktu rekonsiliasi pembayaran sewa manual | Experience | [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `notes.md` line ___ | __________ |

**Penilaian I4 — Class Booking:** [ ] Rendah  [ ] Sedang  [ ] Tinggi  
**Penilaian I4 — Facility Booking:** [ ] Rendah  [ ] Sedang  [ ] Tinggi

---

#### I5. KESIAPAN BAYAR / WTP (`wtp`) — **MIN. BEHAVIORAL PER D3**

| Bukti | Tipe | **Class Booking** | **Facility Booking** | File Referensi | Catatan |
|-------|------|-------------------|----------------------|----------------|---------|
| **Commercial:** Invoice SaaS booking saat ini (Mindbody/Glofox/Momoyoga) | Commercial | [ ] Ya [ ] Tidak [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `photos/BIZ-XXX-doc-saas-invoice-001.jpg` | **KUAT** |
| **Commercial:** Invoice SaaS facility booking (Skedda/BookingKit/Calendly) | Commercial | [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `photos/BIZ-XXX-doc-saas-facility-001.jpg` | **KUAT** |
| **Commercial:** Email/WA minta proposal ke vendor SaaS lain | Commercial | [ ] Ya [ ] Tidak [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `photos/BIZ-XXX-doc-proposal-request-001.jpg` | **KUAT** |
| **Commercial:** Deposit/kontrak existing vendor booking | Commercial | [ ] Ya [ ] Tidak [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `photos/BIZ-XXX-doc-deposit-001.jpg` | **KUAT** |
| **Behavioral:** Owner sebut: "Saya sudah bayar SaaS tapi fitur kurang: ___" | Behavioral | [ ] Ya [ ] Tidak [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `notes.md` line ___ | **MINIMUM** per D3 |
| **Behavioral:** Owner bandingkan fitur SaaS A vs B (catatan/notes) | Behavioral | [ ] Ya [ ] Tidak [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `photos/BIZ-XXX-doc-comparison-001.jpg` | **MINIMUM** per D3 |
| **Opinion ONLY:** "Fitur booking otomatis kelihatannya bagus" | Opinion | [ ] Ya [ ] Tidak [ ] N/A | [ ] Ya [ ] Tidak [ ] N/A | `notes.md` line ___ | **TIDAK CUKUP** untuk Tinggi |

**Penilaian I5 — Class Booking:** [ ] Rendah  [ ] Sedang  [ ] Tinggi → **WAJIB:** Minimal 1 Behavioral/Commercial (D3)  
**Penilaian I5 — Facility Booking:** [ ] Rendah  [ ] Sedang  [ ] Tinggi → **WAJIB:** Minimal 1 Behavioral/Commercial (D3)

---

#### I6. AKSESBILITAS (`accessibility`) — *Sama untuk kedua workflow (logistik owner bisnis)*

| Bukti | Tipe | Terkumpul? | File Referensi | Catatan |
|-------|------|------------|----------------|---------|
| Logistik: Mudah ditemukan (Google Maps/IG/Referral) | Experience | [ ] Ya [ ] Tidak | `REF-log.md` / `notes.md` | __________ |
| Logistik: Owner responsif WA/Telepon, jadwal fleksibel | Experience | [ ] Ya [ ] Tidak | `notes.md` line ___ | __________ |
| Lokasi: Studio accessible, area observasi OK, parkir OK | Experience | [ ] Ya [ ] Tidak | `observation-checklist.md` | __________ |
| Izin granular: Owner setujui ruang lingkup yang memadai | Experience | [ ] Ya [ ] Tidak | Formulir Izin (Digital/Fisik) | __________ |
| Waktu total wawancara + observasi ≤ 2 jam | Experience | [ ] Ya [ ] Tidak | `interview-logistics-checklist.md` | __________ |

**Penilaian I6:** [ ] Rendah  [ ] Sedang  [ ] Tinggi

---

## B.1 COVERAGE OBJECTIVES — TARGET MINIMUM PER WORKFLOW (Agregat 5 Bisnis)

> **Tujuan:** Memastikan setiap workflow memiliki bukti cukup untuk keputusan OD-02 di G1.

| Workflow | Indikator | Target Minimum Agregat (5 Bisnis) |
|----------|-----------|-----------------------------------|
| **Class Booking** | I1–I4 | Minimal **3 bisnis** dengan ≥1 Behavioral/Commercial per indikator |
| **Class Booking** | I5 (WTP) | Minimal **3 bisnis** dengan ≥1 Behavioral/Commercial (D3) |
| **Facility Booking** | I1–I4 | Minimal **3 bisnis** dengan ≥1 Behavioral/Commercial per indikator |
| **Facility Booking** | I5 (WTP) | Minimal **3 bisnis** dengan ≥1 Behavioral/Commercial (D3) |
| **Kedua Workflow** | I6 | 5 bisnis (logistik sama) |

> **Catatan:** Jika bisnis Model C (Hybrid), bukti dari bisnis itu dihitung untuk **kedua** workflow. Owner menilai apakah target tercapai di P0-07.

---

## C. RINGKASAN PENILAIAN PER BIZ-XXX

| Indikator | Kode | **Class Booking** | **Facility Booking** | Bukti Pendukung Utama (File/Line) | Catatan Kualitas |
|-----------|------|-------------------|----------------------|-----------------------------------|------------------|
| Masalah Bisnis | I1 | [ ] Rendah [ ] Sedang [ ] Tinggi [ ] N/A | [ ] Rendah [ ] Sedang [ ] Tinggi [ ] N/A | _______________ | _______________ |
| Interaksi Pelanggan | I2 | [ ] Rendah [ ] Sedang [ ] Tinggi [ ] N/A | [ ] Rendah [ ] Sedang [ ] Tinggi [ ] N/A | _______________ | _______________ |
| Workflow Operasional | I3 | [ ] Rendah [ ] Sedang [ ] Tinggi [ ] N/A | [ ] Rendah [ ] Sedang [ ] Tinggi [ ] N/A | _______________ | _______________ |
| Dampak Operasional | I4 | [ ] Rendah [ ] Sedang [ ] Tinggi [ ] N/A | [ ] Rendah [ ] Sedang [ ] Tinggi [ ] N/A | _______________ | _______________ |
| Kesediaan Bayar (WTP) | I5 | [ ] Rendah [ ] Sedang [ ] Tinggi [ ] N/A | [ ] Rendah [ ] Sedang [ ] Tinggi [ ] N/A | _______________ | _______________ |
| Aksesibilitas | I6 | [ ] Rendah [ ] Sedang [ ] Tinggi | [ ] Rendah [ ] Sedang [ ] Tinggi | _______________ | _______________ |

**Total Indikator Tinggi (Class):** ____ / 6  
**Total Indikator Tinggi (Facility):** ____ / 6

---

## D. VALIDASI LENGKAP CHECKLIST (Wajib Dicentang Sebelum BIZ-XXX Dinyatakan Selesai)

- [ ] Semua 6 indikator memiliki **minimal 1 bukti** (Experience/Behavioral/Commercial) **per workflow yang applicable**
- [ ] Indikator yang dinilai **Tinggi** memiliki **minimal 1 Behavioral/Commercial Evidence** (bukan hanya Opinion/Experience) — **PD-16** (per workflow)
- [ ] I5 (WTP) memiliki **minimal Behavioral Evidence** — **OD-07 D3** (per workflow)
- [ ] Semua file bukti tersimpan di `research/mentah/BIZ-XXX/` dengan naming convention benar
- [ ] Validation Evidence Log (`research/log/validation-evidence-log.md`) diupdate untuk BIZ-XXX ini
- [ ] Formulir Izin Granular (Digital & Fisik) lengkap & tertandatangani
- [ ] Observation Checklist lengkap (jika izin observasi)
- [ ] Document Request Checklist lengkap (jika izin dokumen)
- [ ] Mapping BIZ/RES diupdate di `identity-key.enc` & `mapping-quickref.md`
- [ ] REF-log diupdate (jika ada penolakan terkait BIZ ini)

---

## E. CATATAN PENELITI

BIZ-XXX: _______________
Model Bisnis: [ ] A  [ ] B  [ ] C
Tanggal Selesai: _______________
Penilaian Owner (DF, Confidence, Reusable Pattern): _______________ (diisi pasca P0-05, sebelum P0-07)
**Catatan Workflow Gaps (jika ada):** _______________________________________________

---

**Versi:** 1.1 — Pemisahan evidence mapping Class Booking vs Facility Booking, coverage objectives, workflow gaps disclosure
**Berdasarkan:** P0-01 §10.1.2, §10.1.3; P0-02 §10.2.1; PD-16; OD-07 D1–D14; OD-02 UNSELECTED (parallel validation)
**Tidak mengubah keputusan OD-07, G17, G19, OD-02**