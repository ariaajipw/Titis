# P0-04 — Market Validation Interview Guide (Updated for OD-07 D1–D14, K-09, SEG-01)

**TITIS — Integrated Business Website / Website Bisnis Terintegrasi**

**Tanggal awal:** 10 November 2026  
**Revisi OD-07/K-09 alignment:** 28 November 2026 — diselaraskan dengan OD-07 `Approved` (13 Nov 2026, klarifikasi 21 Nov 2026) D1–D14; K-09 `Approved` 21 Nov 2026 (Single Provisional Segment SEG-01); SEG-01 refinement (studio yoga independen, Model A/B/C eligible, Class+Facility Booking parallel)  
**Peran:** Senior UX Researcher, Market Research Analyst, Customer Discovery Specialist  
**Mode:** Controlled documentation update  
**Status Task:** In Progress → Done (pada penyelesaian dokumen ini)

---

## 1. Tujuan dan Batasan

Dokumen ini memuat **panduan wawancara praktis** untuk Market Validation TITIS Phase 0 (P0-05), disusun berdasarkan:

- **P0-01** — Evidence Collection Protocol (protokol pengumpulan bukti, izin, anonimisasi, retensi)
- **P0-02** — Market Validation Evaluation Rubric (enam indikator, empat tingkat bukti, usulan OD-07)
- **P0-03** — Candidate Business Segments (tujuh kandidat segmen dengan prioritas, hipotesis, pertanyaan kunci)
- **OD-07 D1–D14** — Ambang validasi `Approved` Owner 13/11/2026 (D1 target 5 bisnis, D2 min 1 responden formal, D3 WTP T4/T5 = Bukti Komersial, D4 baseline Proceed ≥3 High, D6 target 4 mgg max +2 ext hard cap 6 mgg, D8 agregat 5 bisnis, D9 evaluasi final pasca 5 bisnis, D10 no early exit, D11 DF Low/Medium/High, D12 Owner Confidence 1–10, D13 Reusable Pattern pertimbangan DF, D14 komposisi 3 High tidak wajib RP & WTP)
- **K-09** — Single Provisional Segment SEG-01 (Studio Yoga Independen, 5 bisnis, Model A/B/C eligible, Class Booking + Facility Booking parallel)
- **G17** — Formal respondent = Owner/pengambil keputusan utama saja
- **G19** — Batas observasi staf (tanpa identitas, foto/video, evaluasi performa)

**Fokus wawancara:** Memahami masalah dan perilaku aktual bisnis studio yoga independen (Model A: studio kelola kelas, Model B: ruang sewa ke instruktur, Model C: hybrid) — **bukan** menjual ide TITIS atau meminta responden menilai konsep website.

**Bukan tujuan P0-04:**
- Menentukan segmen final (OD-01 tetap `Open`, keputusan Owner pada G1)
- Menetapkan modul operasional (OD-02 tetap `Unselected` — Class Booking & Facility Booking divalidasi paralel)
- Menentukan ambang validasi (OD-07 sudah `Approved` dengan D1–D14)
- Membangun spesifikasi detail modul
- Melakukan wawancara aktual (dilakukan di P0-05 setelah persiapan operasional selesai)

---

## 2. Dependency Verification (Prasyarat)

| Prasyarat | Status | Verifikasi |
|---|---|---|
| DOC-01 (Project Charter) | Done | PRD.md Rev 5 "Approved as baseline charter" |
| DOC-02 (Architecture & Design Consolidation) | Done | ARCHITECTURE.md, DESIGN.md "Ready for Owner Review" |
| DOC-03 (AGENTS & TASK Consolidation) | Done | Diterima Owner 9 Nov 2026 |
| PD-15 (Decision Gates G0–G6) | Approved | 9 November 2026 |
| PD-16 (Market Validation Mechanism) | Approved | 9 November 2026 |
| P0-01 (Evidence Collection Protocol) | Done* | Protokol lengkap di TASK.md §10.1; **acceptance Owner tercatat 12 Nov 2026** |
| P0-02 (Evaluation Rubric) | Done | Rubrik final + usulan OD-07 di TASK.md §10.2 |
| P0-03 (Candidate Segments) | Done | 7 segmen, matriks, FAKTA/HIPOTESIS/ASUMSI/PERTANYAAN WAWANCARA terpisah |
| P0-04 (Interview Guide) | Done | **Dokumen ini — updated for OD-07 D1–D14, K-09, SEG-01** |
| P0-05 (Wawancara) | Not Started | Diblokir persiapan operasional (consent, encrypted storage, identity mapping) per §10.1.15 |

**Dependency P0-04 (per TASK.md §10.1.14 & §I):**
- P0-04 hanya butuh **P0-02 Done** (rubrik final tersedia) — **TERPENUHI**
- P0-04 **tidak butuh OD-07** — OD-07 sudah `Approved` D1–D14
- P0-04 **bisa berjalan paralel** dengan P0-03 dan keputusan OD-07

> **Catatan penting:** P0-01 acceptance **tercatat 12 Nov 2026**. OD-07 D1–D14 **disetujui Owner 13 Nov 2026, diklarifikasi 21 Nov 2026**. K-09 `Approved` 21 Nov 2026. Hard blocker P0-05 sekarang hanya persiapan operasional (consent form, folder enkripsi, privacy checklist, identity mapping, observation checklist).

---

## 3. Temuan P0-02-OWNER-REVIEW yang Harus Ditanangi di Panduan Ini

| Kode | Temuan | Penanganan di P0-04 |
|---|---|---|
| **F-02** | Development Feasibility mencampur kelayakan segmen dengan kemampuan Owner | Pisahkan: (a) pertanyaan wawancara hanya menggali **fakta operasional** (kompleksitas workflow, integrasi, sensitivitas data); (b) penilaian Development Feasibility = **Owner self-assessment terpisah** (skala Owner Confidence: Tinggi/Sedang/Rendah + referensi ADR/pola reusable) |
| **F-03** | Overlap biaya Operational Impact ↔ Existing Solution | Pertanyaan eksplisit memisahkan: **Operational Impact** = kerugian/opportunity cost (waktu terbuang, pendapatan hilang, overtime, denda); **Existing Solution** = biaya langganan/tools/freelance yang *sedang dibayar* |
| **F-04** | Overlap WTP ↔ Existing Solution (sudah bayar SaaS ≠ WTP untuk TITIS) | Pertanyaan WTP menanyakan **komitmen baru untuk solusi TITIS** (proposal TITIS diminta, budget TITIS dialokasikan), bukan hanya biaya existing |
| **F-05** | Bukti bertentangan tanpa enforcement follow-up | Template catatan wawancara menyertakan kolom "Bukti Bertentangan" + "Follow-up Wajib Sebelum P0-07" |
| **F-06/F-07** | OD-07 Balanced: WTP minimal Bukti Perilaku, tidak ada bobot kritis | Panduan menyediakan struktur bukti per **D1–D14**. Owner memutuskan Proceed/Iterate/Stop di P0-07. |
| **F-08** | Accessibility per segmen vs per bisnis inkonsisten | Instruksi: catat Accessibility per bisnis di log, tapi kesimpulan segmen pakai nilai terburuk/rerata segmen |

---

## 4. Struktur Wawancara (Target 30–40 Menit Core + Opsional Observasi 60 Menit)

Durasi usulan: **30–40 menit wawancara core** + **opsional observasi 60 menit off-peak** (area admin/resepsi saja, G19).

**Konsekuensi jika diperpanjang:**
- >40 menit core: Risiko kelelahan responden → kualitas jawaban turun. Jika butuh >40 menit, **jadwalkan sesi lanjutan** (follow-up 15–20 menit) daripada memaksa sekali jalan.
- <30 menit: Kemungkinan belum cukup menggali bukti perilaku/komersial. Catat sebagai "durasi singkat — butuh follow-up" di log.

### A. Persiapan Sebelum Wawancara

| Langkah | Detail |
|---|---|
| **1. Identifikasi bisnis & responden** | Kode bisnis: `BIZ-<nomor urut kunjungan>` (BIZ-001 s.d. BIZ-005). Responden formal: `RES-<nomor per orang>` (RES-001 s.d. RES-005). Peran responden: **Owner/pengambil keputusan utama saja** (G17). Manajer/staf bukan responden formal. |
| **2. Pelajari profil bisnis** | Baca SEG-01 Research Design (§B.1 Profil Bisnis). Catat Model Bisnis kandidat (A/B/C) dari desk research. Siapkan pertanyaan khusus Class Booking (Model A) dan Facility Booking (Model B) — divalidasi paralel. |
| **3. Persiapkan formulir izin** | Gunakan template P0-01 §10.1.4 (7 item granular: catatan tangan/digital, audio, foto, dokumen, observasi kehadiran, catatan observasi tertulis, identitas bisnis, kontak follow-up, kutipan laporan) — cetak fisik & siapkan digital. |
| **4. Siapkan Validation Evidence Log** | Template P0-01 §10.1.11 (satu entri per bisnis/sumber), kolom anonimisasi (BIZ-XXX, RES-XXX). |
| **5. Siapkan daftar pertanyaan** | Pertanyaan inti (Section 5) + pertanyaan SEG-01 khusus Class Booking & Facility Booking (Section 6) + probing opsional. |
| **6. Pastikan aturan data** | Owner mengerti: penyimpanan terenkripsi offline (`research/`), anonimisasi BIZ/RES, retensi maks 30 hari pasca P0-07, tidak masuk repo Git, tidak dibagikan. |
| **7. Batas observasi staf (G19)** | Observasi hanya dengan izin pemilik; staf diberi pemberitahuan lisan singkat; klarifikasi informal terbatas pada proses; keberatan staf dihormati; identitas/foto/audio staf dilarang; observasi tidak untuk evaluasi performa. |

### B. Pembukaan (≈3–5 menit)

1. **Perkenalan singkat** — Nama, peran (peneliti independen, bukan sales), estimasi durasi (30–40 menit wawancara + opsional observasi 60 menit).
2. **Tujuan penelitian** — "Kami mempelajari cara studio yoga seperti Anda mengelola jadwal kelas **dan/atau** sewa ruang ke instruktur, dan tantangannya, untuk memahami apakah ada kebutuhan solusi yang benar-benar dibayar."
3. **Bukan penawaran penjualan** — "Ini bukan presentasi produk. Kami tidak menawarkan website atau aplikasi hari ini."
4. **Konfirmasi izin pencatatan** — Tunjukkan formulir izin, jelaskan 7 komponen, minta tanda tangan/konfirmasi WhatsApp **sebelum** memulai.
5. **Hak responden** — Boleh tidak menjawab pertanyaan manapun, boleh menarik izin kapan saja (data dihapus 7 hari kerja), boleh minta jeda.

> **Referensi:** P0-01 §10.1.4 (izin), §10.1.12 (prosedur tolak izin), §10.1.5 (data minimum/dilarang).

### C. Business Context (≈5 menit)

**Tujuan:** Memahami lanskap bisnis sebelum masuk ke masalah.

| Area | Pertanyaan Inti | Probing (pilih sesuai jawaban) |
|---|---|---|
| **Jenis layanan & Model** | "Ceritakan singkat layanan utama studio ini. Apakah studio mengelola kelas sendiri, menyewakan ruang ke instruktur eksternal, atau keduanya?" | "Apa variasi layanan/paket yang ditawarkan?" "Berapa instruktur internal vs eksternal?" |
| **Pelanggan utama** | "Siapa pelanggan paling sering? (individu/korporat, usia, lokasi)" | "Bagaimana pelanggan biasanya menemukan studio ini?" |
| | | **Probing opsional — pilih sesuai jawaban responden; bukan pertanyaan wajib:** "Pertanyaan apa yang paling sering diajukan calon pelanggan sebelum datang atau ikut kelas?" |
| **Cara kontak & booking/reservasi** | "Bagaimana pelanggan/instruktur menghubungi dan memesan/sewa saat ini?" | "Apakah pakai WhatsApp, telepon, form web, datang langsung, sistem booking SaaS?" |
| **Mengelola interaksi** | "Dari kontak awal sampai selesai (hadir/kelas/selesai sewa), seperti apa alurnya? Siapa yang handle tiap langkah?" | "Ada berapa orang terlibat? Ada staff/admin? Owner handle sendiri?" |
| **Peran responden** | "Peran Anda di proses ini apa? (pemilik/pengambil keputusan utama)" | "Sejak kapan Anda mengelola bagian ini?" |

> **Aturan:** Jangan arahkan ke modul tertentu. Biarkan responden menggambarkan workflow *sebenarnya* untuk **kedua workflow** (kelas & sewa ruang) jika Model C.

### D. Problem Discovery (≈10 menit) — **Indikator: Recurring Problem (I1)**

**Prinsip:** Pertanyaan berbasis **kejadian nyata** (behavioral event), bukan opini hipotetis.

| Kode | Pertanyaan Inti | Tujuan | Indikator | Jenis Bukti Target | Contoh Probing | Risiko Bias |
|---|---|---|---|---|---|---|
| **D1** | "Ceritakan **kejadian terakhir** ketika proses **booking kelas ATAU sewa ruang** mengalami masalah (double booking, overlap, no-show, salah jadwal). Kapan? Kronologisnya bagaimana?" | Mengambil episode konkret, bukan generalisasi | I1 | Pengalaman → Bukti Perilaku (jika ada catatan/log) | "Kapan tepatnya? Hari apa? Jam berapa?" "Apa yang terjadi pertama kali Anda sadar ada masalah?" "Kelas atau sewa ruang?" | Leading: "Apakah double booking sering terjadi?" → **Jangan tanyakan begini** |
| | | | | | **Probing opsional — pilih sesuai jawaban responden; bukan pertanyaan wajib:** "Bisa ceritakan langkah-langkah booking terakhir dari pelanggan menghubungi studio sampai booking dikonfirmasi?" | |
| **D2** | "Apa yang terjadi saat masalah itu muncul? Siapa yang terlibat? Bagaimana diselesaikan?" | Proses penanganan, pihak terlibat, resolusi | I1, I4 | Pengalaman / Bukti Perilaku | "Siapa yang tangani? Berapa lama sampai selesai?" "Apa langkah-langkahnya?" | Confirmation bias: mengasumsikan cara penyelesaian |
| **D3** | "Berapa kali kejadian serupa terjadi **bulan lalu**? Ada catatan/record-nya? Bisa ditunjukkan?" | Frekuensi terukur, bukti dokumentasi | I1 | Bukti Perilaku (spreadsheet, log, catatan manual) | "Bisa saya lihat catatannya? (jika diizinkan)" "Apakah dicatat manual atau otomatis?" "Kelas atau sewa ruang?" | Menghitung satu kejadian sebagai pola |
| **D4** | "Sejak kapan masalah ini mulai terasa? Apakah ada periode tertentu lebih parah?" | Pola temporal, musiman | I1 | Pengalaman / Bukti Perilaku | "Apakah naik di akhir pekan/bulan/lebih?" "Bedanya kelas vs sewa ruang?" | Generalisasi dari satu bulan |
| | | | | | **Probing opsional — pilih sesuai jawaban responden; bukan pertanyaan wajib:** "Bagaimana tim mengetahui jumlah peserta yang sudah terdaftar dan sisa tempat?" | |
| **D5** | "Apa yang **sudah dicoba** untuk mengatasi masalah ini? (checklist manual, lembar kerja, tools, SaaS, freelance)" | Upaya perbaikan internal (pisah dari Existing Solution I3) | I1 (catatan interpretasi) | Pengalaman / Bukti Perilaku / Bukti Komersial | "Kapan dicoba? Berapa lama? Hasilnya bagus?" "Untuk kelas atau sewa ruang?" | Mencampur upaya internal dengan solusi existing yang dievaluasi di I3 |

> **Catatan metodologis (F-02, F-03):** Upaya perbaikan internal (D5) dicatat di sini. **Existing Solution** (tools/SaaS yang *sedang dipakai sekarang*) dievaluasi di Section F terpisah. Jangan double-count.

### E. Operational Impact (≈5 menit) — **Indikator: Operational Impact (I4)**

**Fokus:** **Kerugian/opportunity cost** (bukan biaya tools — itu Section F). Pisahkan **Kelas** vs **Sewa Ruang**.

| Kode | Pertanyaan Inti | Tujuan | Indikator | Jenis Bukti Target | Contoh Probing | Risiko Bias |
|---|---|---|---|---|---|---|
| **E1** | "Berapa **jam per minggu** Anda/staff habis untuk koreksi, follow-up manual, atau handle ulang karena masalah **booking kelas DAN/ATAU sewa ruang**?" | Waktu terbuang (biaya opportunity) | I4 | Bukti Perilaku (observasi, catatan jam) | "Bisa dipecah: berapa jam owner, berapa jam staff?" "Kelas vs sewa ruang?" "Apakah jam ini di luar jam kerja normal?" | Estimasi kasar tanpa dasar |
| **E2** | "Berapa estimasi **uang keluar/hilang per bulan** karena masalah ini? (bahan waste, overtime, denda, piutang tak tertagih, pelanggan/instruktur pergi)" | Kerugian finansial terukur | I4 | Bukti Perilaku / Bukti Komersial | "Ada hitungan spesifik? Bisa ditunjukkan catatannya?" "Berapa pelanggan/instruktur yang pergi karena ini?" "Kelas vs sewa ruang?" | Angka emosional tanpa perhitungan |
| **E3** | "Ada **keluhan tertulis** (WhatsApp, email, review) soal masalah ini? Bisa ditunjukkan?" | Bukti dampak ke pelanggan/instruktur | I4 | Bukti Perilaku (screenshot WA, email) | "Berapa komplain per bulan? Tema keluhan apa?" "Dari member kelas atau instruktur sewa?" | Menganggap tidak ada komplain = tidak ada dampak |
| | | | | | **Probing opsional — pilih sesuai jawaban responden; bukan pertanyaan wajib:** "Bagaimana pelanggan atau instruktur diberi tahu jika kelas, jadwal, atau penggunaan ruang berubah atau dibatalkan? Kanal apa yang digunakan?" | |
| **E4** | "Apakah ada **pekerjaan tambahan** (hire freelance, bayar staff overtime, beli tools tambahan) khusus untuk handle masalah ini?" | Biaya mitigasi (bukan biaya tools utama) | I4 | Bukti Komersial (invoice freelance, kontrak) | "Berapa biayanya per bulan? Sejak kapan?" "Kelas vs sewa ruang?" | Mencampur dengan biaya Existing Solution (Section F) |

> **Pemisahan eksplisit (F-03):** 
> - **Operational Impact** = *kerugian* (waktu terbuang, pendapatan hilang, overtime, denda, waste, pelanggan/instruktur pergi)
> - **Existing Solution** = *biaya langganan/tools/freelance yang sedang dibayar saat ini untuk menjalankan workflow*
> - Jangan masukkan biaya SaaS/Tools ke Operational Impact. Itu domain Existing Solution.

### F. Existing Solution (≈5 menit) — **Indikator: Existing Solution (I3)**

**Fokus:** Cara kerja **saat ini**, tools, **biaya langganan/tools**, kekurangan, alasan mempertahankan/ganti. Pisahkan **Kelas** vs **Sewa Ruang**.

| Kode | Pertanyaan Inti | Tujuan | Indikator | Jenis Bukti Target | Contoh Probing | Risiko Bias |
|---|---|---|---|---|---|---|
| **F1** | "Saat ini pakai **apa** untuk handle **booking kelas DAN/ATAU sewa ruang**? (Tools, SaaS, manual, campuran — sebutkan semua)" | Inventarisasi tools/proses aktual | I3 | Bukti Perilaku (observasi, screenshot) | "Bisa saya lihat tampilannya? (jika diizinkan)" "Ada berapa tools yang dipakai paralel?" "Kelas vs sewa ruang?" | Menganggap WhatsApp/Spreadsheet = sistem terintegrasi |
| **F2** | "**Biaya bulanan** tools/SaaS/freelance untuk ini berapa? (direntang kalau sensitif)" | Biaya tools existing (pisah dari kerugian) | I3 | Bukti Komersial (invoice, tagihan) | "Termasuk apa saja biayanya? Setup fee ada?" "Bayar ke vendor mana?" "Kelas vs sewa ruang?" | Owner tidak tahu biaya total |
| **F3** | "Apa yang **bikin repot** dari tools/proses sekarang? Fitur mana yang **kurang**?" | Gap workflow vs kemampuan tools | I3 | Pengalaman / Bukti Perilaku | "Contoh konkret: fitur apa yang tidak ada tapi butuh?" "Error apa yang sering muncul?" "Kelas vs sewa ruang?" | Mengumpulkan keluhan tanpa evaluasi apakah benar gap kritis |
| **F4** | "Pernah **coba solusi lain**? (Trial, demo, minta proposal ke vendor) Apa alasannya **tidak pakai**?" | Usaha evaluasi alternatif (indikator "sudah cari alternatif") | I3 | Bukti Perilaku / Bukti Komersial (proposal, email) | "Vendor apa? Kapan? Fitur apa yang tidak fit?" "Budget yang dibicarakan berapa?" | Tidak pernah evaluasi = tidak berarti tidak butuh solusi baru |
| **F5** | "Alasan **mempertahankan** solusi saat ini apa? (biaya, kebiasaan, tidak punya waktu evaluasi, kontrak terkunci)" | Hambatan switching | I3 | Pengalaman | "Apa yang bisa bikin Anda ganti kalau ada solusi yang pass?" | Asumsi "mahal" tanpa angka |

> **Pemisahan eksplisit (F-04):** 
> - **Existing Solution Tinggi** = sudah bayar SaaS/trial/minta proposal custom tapi **belum terselesaikan**.
> - **Willingness to Pay (Section G)** = **komitmen baru untuk solusi TITIS** (proposal TITIS diminta, budget TITIS dialokasikan).
> - Jika Existing Solution sudah Bukti Komersial (bayar SaaS Rp 700rb/bln), **jangan** otomatis naikkan WTP ke Tinggi. WTP butuh bukti komitmen *baru* untuk TITIS.

### G. Willingness to Pay (≈5–8 menit) — **Indikator: Willingness to Pay (I5)**

**Fokus:** Perilaku komersial **aktual** (bukan hipotetis "mau bayar berapa"). **OD-07 D3: WTP T4/T5 = Bukti Komersial**. Minimal **Behavioral Evidence** per D1 (Balanced). Pisahkan **Kelas** vs **Sewa Ruang**.

| Kode | Pertanyaan Inti | Tujuan | Indikator | Jenis Bukti Target | Contoh Probing | Risiko Bias |
|---|---|---|---|---|---|---|
| **G1** | "Sudah pernah **bayar** solusi untuk masalah **booking kelas ATAU sewa ruang**? (langganan SaaS, freelance, custom development, tools) Berapa? Selama berapa lama?" | Perilaku bayar existing (Bukti Perilaku/Komersial) | I5, I3 | Bukti Komersial (invoice, kontrak) | "Bayar ke siapa? Pakai rekening apa? Bisa ditunjukkan invoice-nya?" "Kelas atau sewa ruang?" | "Budget siap" tanpa dokumen/verbalisasi |
| **G2** | "Pernah **minta proposal/penawaran** ke vendor custom untuk ini? Kapan? Budget yang dibicarakan berapa?" | Proposal formal = Bukti Perilaku kuat | I5 | Bukti Perilaku / Bukti Komersial (email proposal, dokumen) | "Vendor apa? Masih punya file proposalnya?" "Apakah proposal itu untuk solusi seperti apa?" "Kelas atau sewa ruang?" | Minta proposal tapi tidak serius (hanya comparison shopping) |
| **G3** | "Bagaimana **keputusan pembelian** dibuat? Siapa yang **punya anggaran**? Perlu persetujuan siapa?" | Proses & otoritas budget | I5 | Pengalaman | "Owner sendirian? Ada partner/investor? Timeline keputusan berapa lama?" | Budget "belum disetujui atasan" tanpa timeline |
| **G4** | "Kalau ada solusi yang **pass sama workflow Anda** (booking kelas DAN/ATAU sewa ruang), **budget range** berapa yang realistis? Siapa yang approve?" | Range budget realistis (bukan angka fantasi) | I5 | Pengalaman / Bukti Perilaku (verbalisasi ke stakeholder) | "Angka itu dari mana? Perkiraan ROI? Sudah dibahas dengan partner?" | Angka fantasi tanpa dasar bisnis |
| **G5** | "Apakah sudah pernah **berkomitmen komersial** (deposit, kontrak, PO, alokasi budget resmi yang diverbalisasikan ke tim/partner) untuk solusi digital serupa?" | Bukti Komersial tertinggi | I5 | Bukti Komersial (deposit slip, kontrak, PO, anggaran resmi) | "Bisa ditunjukkan dokumennya? (jika diizinkan)" "Kapan timeline pembayaran?" | Verbal "siap bayar" tanpa follow-through |

> **Pemisahan tingkat bukti (PD-16, F-04, F-06, OD-07 D3):**
> - **Opini:** "Kalau ada fitur X, saya pertimbangkan" → **WTP Rendah**
> - **Bukti Perilaku (minimal per D1 Balanced):** Sudah bayar SaaS parsial/minta proposal ≥1 vendor / **budget verbal diverbalisasikan ke stakeholder** → **WTP Sedang**
> - **Bukti Komersial (per D3: WTP T4/T5 = Commercial Evidence):** Deposit, kontrak existing vendor, PO, anggaran resmi diverbalisasikan → **WTP Tinggi**
> - **Aturan:** WTP Bukti Perilaku **harus** berupa *budget verbal diverbalisasikan ke stakeholder* ATAU *proposal formal diminta* — tidak cukup hanya "minta proposal 1 vendor biasa".

### H. Development Feasibility Evidence (≈3–5 menit) — **Hanya Fakta Operasional dari Responden**

**Penting (OD-07 D7, D11, F-02):** Penilaian **kelayakan teknis = analisis internal Owner (solo developer)**. Responden **hanya** menyediakan fakta operasional. **Jangan** tanyakan arsitektur/teknologi ke responden.

| Kode | Pertanyaan Inti (ke Responden) | Fakta yang Digali | Untuk Analisis Owner (Self-Assessment Terpisah) |
|---|---|---|---|
| **H1** | "Bagaimana alur kerja dari mulai pelanggan/instruktur kontak sampai selesai? **Langkah-langkahnya apa saja?** (bisa dituliskan/digambarkan)" | Jumlah step, cabang keputusan, variasi alur (kelas & sewa ruang) | Kompleksitas workflow: step ≤ 5 (sederhana), 6–10 (standar), >10 (kompleks) |
| **H2** | "Berapa **orang/pihak** yang terlibat dalam proses ini? (pelanggan, staff, owner, instruktur eksternal, vendor, kurir, dsb)" | Jumlah aktor, handoff | Integrasi multi-aktor, notifikasi, role-based access |
| **H3** | "Ada **variasi/pengecualian** workflow yang sering terjadi? (mis. booking batal, reschedule, paket custom, diskon, pembayaran di tempat, instruktur ganti, ruang tidak siap)" | Exception handling, edge cases | Logika bisnis kompleksitas, state machine |
| **H4** | "Tools/sistem apa yang **perlu terhubung**? (email, WhatsApp, payment gateway, kalender, accounting, POS, ERP, access control)" | Integrasi wajib vs opsional | Integrasi: email/WA (ringan), Midtrans/Xendit (standar), ERP/bank/access control (berat) |
| **H5** | "Jenis **informasi** apa yang perlu dikelola? (data pelanggan/instruktur, jadwal, pesanan/sewa, pembayaran, progress, foto, dokumen, riwayat)" | Entitas data, volume, sensitivitas | Data model, privacy, compliance |
| **H6** | "Ada **batasan privasi/keamanan** khusus? (data anak, medis, keuangan formal, identitas, NDA pelanggan korporat, foto wajah member)" | Sensitivitas data, regulasi | Compliance: PDP, HIPAA-adjacent, PCI-DSS, NDA ketat |

> **Probing opsional — pilih sesuai jawaban responden; bukan pertanyaan wajib:**
> - **H1/H2:** "Siapa yang mengelola jadwal dan booking sehari-hari? Informasi apa yang perlu mereka lihat untuk menjalankan pekerjaan?"
> - **H5:** "Apakah studio menawarkan paket atau membership? Bagaimana jumlah kunjungan dan masa berlaku dicatat?"
> - **H3:** "Bagaimana jadwal dan ketersediaan dikelola bila ada lebih dari satu lokasi?" *(Hanya digunakan jika responden menyebut lebih dari satu lokasi.)*

> **Owner Self-Assessment (dilakukan TERPISAH setelah wawancara, tidak di depan responden) — OD-07 D11, D12, D13:**
> - Skala **Owner Confidence**: 1–10 (catat alasan skor + ≥1 referensi pola reusable/ADR)
> - Kategori **DF**: Low / Medium / High dengan kriteria operasional
> - **Proceed mensyaratkan DF minimal Medium** (D11)
> - **Owner Confidence: catatan keyakinan, bukan hard gate** (D12)
> - **Reusable Pattern: pertimbangan dalam DF, tidak wajib, bukan hard gate** (D13)
> - **Jangan** gunakan tingkat bukti PD-16 (Opini/Pengalaman/Perilaku/Komersial) untuk self-assessment ini — kategori error (F-02).

### I. Penutup (≈3–5 menit)

1. **Ringkas masalah** — "Dari percakapan kita, masalah utama yang saya tangkap: [sebutkan 2–3 poin untuk kelas & sewa ruang]. Benar?"
2. **Konfirmasi interpretasi** — "Apakah ada yang salah atau terlewat dari cara saya memahami alur kerja Anda?"
3. **Informasi terlewat** — "Ada informasi penting yang belum kita bahas?"
4. **Tindak lanjut (tanpa janji produk)** — "Kami mungkin butuh follow-up singkat (15–20 menit) via WhatsApp/email untuk klarifikasi, atau observasi singkat proses Anda. Bisa?"
5. **Prosedur izin & pencatatan** — Pastikan formulir izin lengkap, catat kode BIZ/RES, jelaskan retensi & anonimisasi.

---

## 5. Pertanyaan Inti Konsisten (Untuk Semua 5 Bisnis SEG-01)

Setiap pertanyaan wajib mencantumkan: **Tujuan**, **Indikator (I1–I6)**, **Jenis Bukti Diharapkan**, **Contoh Probing**, **Risiko Bias**.

> **Aturan probing:** Probing **tidak wajib** ditanyakan semua. Pewawancara **memilih** probing sesuai jawaban responden. Jangan baca daftar probing sebagai skrip.

| Kode | Pertanyaan Inti | Tujuan | Indikator | Jenis Bukti Diharapkan | Contoh Probing (Pilih Sesuai Jawaban) | Risiko Bias / Catatan |
|---|---|---|---|---|---|---|
| **Q1** | Ceritakan kejadian terakhir proses booking kelas/sewa ruang mengalami masalah. Kapan? Kronologisnya? | Episode konkret, bukan generalisasi | I1 | Pengalaman → Bukti Perilaku | Kapan tepatnya? Apa trigger pertama kali sadar? Siapa yang tanggap? Kelas/sewa? | JANGAN: "Apakah double booking sering terjadi?" |
| **Q2** | Berapa kali masalah serupa terjadi bulan lalu? Ada catatan/record? Bisa ditunjukkan? | Frekuensi terukur + bukti dokumentasi | I1 | Bukti Perilaku | Bisa lihat catatannya? Dicatat manual/otomatis? Pola hari/minggu/bulan apa? Kelas/sewa? | Satu kejadian ≠ pola. Butuh ≥2 kejadian terpisah untuk Sedang. |
| **Q3** | Apa yang sudah dicoba untuk atasi masalah ini? (checklist, tools, SaaS, freelance) Hasilnya? | Upaya perbaikan internal (pisah dari Existing Solution) | I1 (catatan interpretasi) | Pengalaman / Bukti Perilaku / Bukti Komersial | Kapan dicoba? Berapa lama? Biayanya? Kenapa dihentikan/lanjut? Kelas/sewa? | Jangan double-count dengan Existing Solution (Section F). |
| **Q4** | Berapa jam/minggu Anda/staff habis untuk koreksi/follow-up manual karena masalah ini? | Waktu terbuang (opportunity cost) | I4 | Bukti Perilaku | Pecah: jam owner vs staff? Di luar jam kerja? Bisa ditunjukkan catatan jam? Kelas/sewa? | Estimasi kasar tanpa dasar → turunkan ke Pengalaman. |
| **Q5** | Berapa estimasi uang keluar/hilang per bulan? (waste, overtime, denda, piutang, pelanggan/instruktur pergi) | Kerugian finansial terukur | I4 | Bukti Perilaku / Bukti Komersial | Ada hitungan spesifik? Bisa ditunjukkan? Berapa pelanggan/instruktur pergi? Kelas/sewa? | Angka emosional tanpa perhitungan → turunkan ke Pengalaman. |
| **Q6** | Saat ini pakai apa untuk handle booking kelas/sewa ruang? (Tools, SaaS, manual, campuran — sebutkan semua) | Inventarisasi tools/proses aktual | I3 | Bukti Perilaku | Bisa lihat tampilannya? Berapa tools paralel? Siapa setup? Kelas vs sewa? | WhatsApp/Spreadsheet ≠ sistem terintegrasi. Evaluasi gap workflow. |
| **Q7** | Biaya bulanan tools/SaaS/freelance untuk ini berapa? (direntang kalau sensitif) | Biaya tools existing (pisah dari kerugian) | I3 | Bukti Komersial | Termasuk apa? Setup fee? Bayar ke vendor mana? Kontrak berapa lama? Kelas vs sewa? | Owner tidak tahu biaya total → catat sebagai gap informasi. |
| **Q8** | Apa yang bikin repot dari tools sekarang? Fitur mana yang kurang? | Gap workflow vs kemampuan tools | I3 | Pengalaman / Bukti Perilaku | Contoh konkret fitur tidak ada tapi butuh? Error apa sering? Kelas vs sewa? | Keluhan tanpa evaluasi gap kritis → catat tapi jangan naikkan penilaian sendiri. |
| **Q9** | Pernah coba solusi lain? (Trial, demo, minta proposal) Alasan tidak pakai? | Usaha evaluasi alternatif | I3 | Bukti Perilaku / Bukti Komersial | Vendor apa? Kapan? Fitur apa tidak fit? Budget dibicarakan berapa? Kelas vs sewa? | Tidak pernah evaluasi ≠ tidak butuh solusi. Catat sebagai fakta. |
| **Q10** | Sudah pernah bayar solusi untuk masalah ini? Berapa? Selama berapa lama? | Perilaku bayar existing | I5, I3 | Bukti Komersial | Bayar ke siapa? Rekening apa? Bisa lihat invoice? Kelas vs sewa? | "Budget siap" tanpa dokumen/verbalisasi → Opini. |
| **Q11** | Pernah minta proposal ke vendor custom? Kapan? Budget yang dibicarakan? | Proposal formal = Bukti Perilaku kuat | I5 | Bukti Perilaku / Bukti Komersial | Vendor apa? Masih punya file? Solusi seperti apa? Kelas vs sewa? | Comparison shopping tanpa niat beli → catat konteks. |
| **Q12** | Bagaimana keputusan pembelian dibuat? Siapa punya anggaran? Perlu persetujuan siapa? | Proses & otoritas budget | I5 | Pengalaman | Owner sendirian? Partner/investor? Timeline keputusan? | Budget "belum disetujui atasan" tanpa timeline → Opini. |
| **Q13** | Kalau ada solusi pass workflow Anda, budget range realistis berapa? Siapa approve? | Range budget realistis | I5 | Pengalaman / Bukti Perilaku | Angka dari mana? Perkiraan ROI? Sudah dibahas partner? Kelas vs sewa? | Angka fantasi tanpa dasar bisnis → turunkan ke Opini. |
| **Q14** | Pernah berkomitmen komersial (deposit, kontrak, PO, budget resmi diverbalisasikan ke tim) untuk solusi digital serupa? | Bukti Komersial tertinggi | I5 | Bukti Komersial | Bisa lihat dokumen? Kapan timeline pembayaran? Kelas vs sewa? | Verbal tanpa follow-through → Bukti Perilaku, bukan Komersial. |
| **Q15** | Bagaimana alur kerja dari kontak pelanggan/instruktur sampai selesai? Langkah-langkahnya apa? (bisa digambar/ditulis) | Kompleksitas workflow (untuk Owner self-assessment) | I3 (fakta operasional) | Bukti Perilaku (observasi alur) | Ada berapa step? Cabang keputusan di mana? Variasi alur? Kelas vs sewa? | Responden tidak menentukan arsitektur/teknologi. Hanya fakta. |
| **Q16** | Berapa orang/pihak terlibat? (pelanggan, staff, owner, instruktur, vendor, kurir) | Jumlah aktor, handoff | I3 (fakta operasional) | Bukti Perilaku | Siapa handoff ke siapa? Notifikasi ke mana? Kelas vs sewa? | Hanya fakta operasional. |
| **Q17** | Ada variasi/pengecualian workflow yang sering terjadi? (batal, reschedule, custom, diskon, bayar di tempat, ganti instruktur, ruang tidak siap) | Exception handling, edge cases | I3 (fakta operasional) | Pengalaman / Bukti Perilaku | Seberapa sering? Bagaimana handle sekarang? Kelas vs sewa? | Logika bisnis kompleksitas. |
| **Q18** | Tools/sistem apa yang perlu terhubung? (email, WA, payment gateway, kalender, accounting, POS, ERP, access control) | Integrasi wajib vs opsional | I3 (fakta operasional) | Bukti Perilaku | Sudah terhubung? Manual/otomatis? Vendor apa? Kelas vs sewa? | Integrasi berat = red flag DevFeas. |
| **Q19** | Jenis informasi apa yang perlu dikelola? (pelanggan, instruktur, jadwal, pesanan/sewa, pembayaran, progress, foto, dokumen, riwayat) | Entitas data, volume, sensitivitas | I3 (fakta operasional) | Bukti Perilaku | Volume per bulan? Retensi berapa lama? Kelas vs sewa? | Data model, privacy. |
| **Q20** | Ada batasan privasi/keamanan khusus? (data anak, medis, keuangan formal, identitas, NDA korporat, foto wajah) | Sensitivitas data, regulasi | I3 (fakta operasional) | Pengalaman / Bukti Perilaku | Compliance apa yang wajib? Sudah ada sertifikasi? | Compliance tanpa keahlian Owner = red flag DevFeas. |

---

## 6. Pertanyaan Khusus SEG-01 — Studio Yoga Independen (Model A/B/C, Class+Facility Booking Parallel)

> **Konteks:** SEG-01 = Studio Yoga Independen (K-09 Approved). 5 bisnis independen. Model A (studio kelola kelas), Model B (ruang sewa ke instruktur eksternal), Model C (hybrid) — semua eligible, dicatat terpisah. Class Booking & Facility Booking divalidasi paralel (OD-02 Unselected).

### SEG-01 — Studio Yoga Independen
**Modul kandidat:** Class Booking (Model A) + Facility Booking (Model B) **parallel**  
**Prioritas:** 1 (SEG-01 provisional research segment per K-09)

| Item | Detail |
|---|---|
| **Tujuan wawancara khusus** | Memvalidasi double booking/overlap, no-show, rekonsiliasi pembayaran, dan kesediaan bayar SaaS untuk **kedua workflow** (kelas studio & sewa ruang) di studio yoga independen |
| **Hipotesis diuji (P0-03 §4.1C + FB-01)** | H-01: Double booking/overlap ≥2×/bln (kelas **dan/atau** sewa ruang). H-02: No-show 10–20% tanpa reminder (kelas **dan/atau** sewa). H-03: Rekonsiliasi manual 2–4 jam/mg (kelas **dan/atau** sewa). H-04: Sudah bayar SaaS booking/reservasi tapi fitur kurang **ATAU** sudah survey SaaS & siap bayar tapi belum commit. FB-01: Model B menghadapi double booking ruang, no-show instruktur, rekonsiliasi sewa manual. |
| **Pertanyaan workflow** | "Bagaimana alur pendaftaran **kelas** dari member daftar sampai hadir? Ada waitlist? Bagaimana handle kelas penuh?" **DAN** "Ada sewa ruang ke instruktur eksternal? Bagaimana kelola jadwal ruang? Instruktur bawa murid sendiri?" |
| **Masalah berulang** | "Kejadian terakhir double booking/overlap **kelas**: kapan, kronologis, siapa tanggap, resolusi?" **DAN** "Kejadian terakhir double booking/overlap **sewa ruang**: kapan, kronologis?" "Berapa no-show **kelas** bulan lalu? **Sewa ruang**? Ada catatan?" "Pakai reminder apa? (WA manual/otomatis/tidak ada)" |
| **Dampak operasional** | "Jam/minggu untuk koreksi jadwal & pembayaran (**kelas & sewa**)?" "Kerugian dari no-show **kelas** (slot kosong, instructor idle) **DAN** no-show **sewa** (ruang kosong, instruktur tidak datang)?" "Komplain **member** tertulis? Komplain **instruktur**?" |
| **Solusi saat ini** | "**Kelas**: Pakai apa untuk jadwal & booking? (Google Calendar, Mindbody, Glofox, BookingKit, Momoyoga, manual, campuran) Biaya bulanan? Fitur apa yang kurang? (waitlist otomatis, reminder, paket kelas, multi-instructor)" **DAN** "**Sewa ruang**: Pakai apa? (Skedda, Calendly, Google Calendar, spreadsheet, manual) Biaya bulanan? Fitur kurang apa? (auto-invoice, tracking jam pakai, kalender publik, integrasi payment)" |
| **Perilaku komersial** | "**Kelas**: Sudah bayar SaaS booking? Berapa? Trial vendor lain? Minta proposal custom? Budget verbal ke partner?" **DAN** "**Sewa ruang**: Sudah bayar SaaS facility? Berapa? Survey SaaS facility? Siap bayar berapa?" |
| **Kompleksitas & pengecualian** | "**Kelas**: Variasi: trial class, drop-in vs paket, freeze membership, ganti instructor, kelas online/offline hybrid? Integrasi: payment gateway, WhatsApp reminder, kalender instructor?" **DAN** "**Sewa ruang**: Variasi: sewa per jam/sesi, paket bulanan instruktur, jam peak/off-peak? Integrasi: access control (smart lock), accounting, payment gateway?" |
| **Red flags khusus** | Owner tidak di lokasi (aksesibilitas rendah). Multi-cabang tanpa sistem terpusat. Instructor freelance jadwal acak. **IoT/smart lock integration (Model B) = red flag DevFeas** — Owner belum pernah kerjakan. Scope creep: access control, visitor mgmt, facility ticketing. |
| **Bukti konfirmasi/penyangkal** | **Konfirmasi:** Spreadsheet/log ≥3 double-booking/bln (kelas &/atau sewa), invoice SaaS Rp 300rb–1jt/bln, proposal custom vendor, budget verbal diverbalisasikan. **Penyangkal:** "Lancar pakai Google Calendar", no-show <5%, tidak pernah evaluasi SaaS, sewa ruang manual lancar. |

---

## 7. Metode Pencatatan dan Klasifikasi Bukti (Aligned OD-07 D1–D14)

Konsisten dengan **P0-01** (protokol), **P0-02** (rubrik + 4 tingkat bukti PD-16), **OD-07 D1–D14**.

### 7.1 Prosedur Pencatatan per Wawancara

| Langkah | Aturan Wajib |
|---|---|
| **1. Izin terlebih dahulu** | Catat izin **sebelum** simpan catatan/rekaman/foto/dokumen apapun (template P0-01 §10.1.4). |
| **2. Kode identitas** | Bisnis: `BIZ-<nomor urut kunjungan>` (BIZ-001, BIZ-002... BIZ-005). Responden formal: `RES-<nomor per orang>` (RES-001... RES-005). Staf yang memberi klarifikasi informal tidak diberi kode `RES`. |
| **3. Catat pertanyaan & jawaban** | Tanpa memasukkan data dilarang (NIK, NPWP, rekening, KTP, kartu kredit, password, data pelanggan end-user, data kesehatan, keuangan pribadi, data sensitif non-operasional). |
| **4. Identifikasi kejadian konkret** | Setiap klaim "sering terjadi" → minta kejadian terakhir (tanggal, kronologis). Catat sebagai **episode terpisah** untuk **kelas** dan **sewa ruang** terpisah. |
| **5. Bedakan FAKTA / HIPOTESIS / INTERPRETASI / TIDAK TERJAWAB** | Gunakan label eksplisit di catatan: `[FAKTA]` (teramati/terdokumen), `[HIPOTESIS]` (perlu verifikasi), `[INTERPRETASI]` (analisis pewawancara), `[TIDAK TERJAWAB]` (responden tidak menjawab/tidak tahu). |
| **6. Klasifikasikan tingkat bukti** | Setiap poin bukti → label: **Opini / Pengalaman / Bukti Perilaku / Bukti Komersial** (per PD-16). **OD-07 D3: WTP T4/T5 = Bukti Komersial**. |
| **7. Catat kualitas bukti per indikator** | Isi kolom "Kualitas bukti per indikator" di Validation Evidence Log (§10.1.11) untuk 6 indikator (I1–I6). |
| **8. Tandai informasi NOT VERIFIED** | Angka/estimasi tanpa bukti pendukung → tandai `NOT VERIFIED` di catatan & log. |
| **9. Catat bukti bertentangan** | Wawancara vs observasi, dokumen vs observasi, kelas vs sewa ruang → kolom "Bukti Bertentangan" + "Follow-up Wajib Sebelum P0-07" (F-05). |
| **10. Satu entri log = satu bisnis/sumber** | Jangan gabungkan multi-bisnis jadi satu entri. Jangan hitung satu bukti berulang sebagai bukti independen (F-07). |
| **11. Catat Model Bisnis per Bisnis** | Setiap BIZ-XXX: catat Model A / B / C (bisa dikonfirmasi saat wawancara). Buktinya berkontribusi ke **kedua** workflow jika Model C. |

> **Batas observasi staf (Keputusan Owner G19):** Observasi proses kerja hanya dengan izin pemilik bisnis. Sebelum observasi, staf diberi pemberitahuan lisan singkat; ini bukan consent formal dan tidak menjadikan staf responden. Klarifikasi informal hanya untuk memahami langkah/proses yang diamati; tidak boleh menanyakan pendapat pribadi, performa, kebiasaan, atau penilaian terhadap staf. Jawaban tidak direkam, dikutip, atau dicatat sebagai data responden. Keberatan staf cukup disampaikan tanpa alasan dan wajib dihormati; izin pemilik tidak mengesampingkan keberatan. Jika aktivitas yang keberatan tidak dapat dipisahkan, observasi dihentikan. Nama/identitas staf tidak dicatat; jangan memotret wajah atau merekam audio; catatan hanya proses/alur, bukan individu; observasi tidak untuk evaluasi performa.

### 7.2 Template Catatan Wawancara (Raw Notes) — Pseudonymized (Studio A–E)

```markdown
# Wawancara Raw Notes — BIZ-<kode> (SEG-01 Studio Yoga)
- Tanggal: 2026-11-XX
- Waktu: HH:MM–HH:MM (wawancara) + HH:MM–HH:MM (observasi opsional)
- Lokasi: <kota/area generalisasi, e.g., "Kota Bandung area utara">
- Responden: RES-<kode> (peran: Pemilik/Pengambil Keputusan Utama; manajer/staf bukan responden formal)
- Model Bisnis: [ ] A (Studio Kelola Kelas)  [ ] B (Ruang Sewa ke Instruktur)  [ ] C (Hybrid)
- Izin pencatatan: [ ] Catatan tulisan tangan  [ ] Catatan diketik/digital  [ ] Rekaman audio  [ ] Fotografi  [ ] Tinjauan dokumen/screenshot  [ ] Observasi (kehadiran)  [ ] Catatan observasi tertulis  [ ] Identitas bisnis  [ ] Kontak follow-up  [ ] Kutipan dalam laporan
- Konfirmasi: <tanda tangan / "Ya via WA 2026-11-XX HH:MM">
- Durasi penyimpanan: Hingga analisis P0-07 selesai + 30 hari

## Business Context
[FAKTA] ...
[HIPOTESIS] ...
[TIDAK TERJAWAB] ...

## Problem Discovery (I1: Recurring Problem) — Kelas & Sewa Ruang Terpisah
Q1 (Kelas): ... → [JAWABAN] → [Klasifikasi bukti: Pengalaman/Bukti Perilaku/...]
Q1 (Sewa): ... → [JAWABAN] → [Klasifikasi bukti: ...]
Q2 (Kelas): ... → [JAWABAN] → [Klasifikasi bukti: ...]
Q2 (Sewa): ... → [JAWABAN] → [Klasifikasi bukti: ...]
[Bukti Bertentangan] Owner: "Masalah besar kelas", observasi: "Alur kelas berjalan tanpa kendala" → Follow-up wajib observasi.
[Bukti Bertentangan] Owner: "Sewa ruang lancar", dokumen: "Log overlap ruang 3×/bln" → Follow-up wajib dokumen.

## Operational Impact (I4) — Kelas & Sewa Ruang Terpisah
Q4 (Kelas): ... → [JAWABAN] → [Klasifikasi bukti: ...]
Q4 (Sewa): ... → [JAWABAN] → [Klasifikasi bukti: ...]
Q5 (Kelas): ... → [JAWABAN] → [Klasifikasi bukti: ...]
Q5 (Sewa): ... → [JAWABAN] → [Klasifikasi bukti: ...]

## Existing Solution (I3) — Kelas & Sewa Ruang Terpisah
Q6–Q9 (Kelas): ... → [Klasifikasi bukti per poin]
Q6–Q9 (Sewa): ... → [Klasifikasi bukti per poin]
[CATATAN F-03] Operational Impact (kerugian) ≠ Existing Solution (biaya tools). Pisahkan eksplisit.

## Willingness to Pay (I5) — Kelas & Sewa Ruang Terpisah
Q10–Q14 (Kelas): ... → [Klasifikasi bukti per poin]
Q10–Q14 (Sewa): ... → [Klasifikasi bukti per poin]
[CATATAN F-04 + OD-07 D3] Existing Solution Bukti Komersial (bayar SaaS) ≠ WTP Bukti Komersial otomatis.
WTP butuh komitmen BARU untuk TITIS (proposal TITIS diminta / budget TITIS dialokasikan).
**OD-07 D3: WTP T4/T5 = Bukti Komersial.** Minimal Behavioral Evidence per D1 (Balanced).

## Development Feasibility Evidence (Fakta Operasional dari Responden)
Q15–Q20: ... → [Klasifikasi bukti per poin]
[CATATAN F-02 + OD-07 D7, D11, D12, D13] Penilaian DevFeas = Owner Self-Assessment TERPISAH:
- Owner Confidence: 1–10 (catat alasan + ≥1 referensi pola reusable/ADR)
- DF Category: Low / Medium / High (kriteria operasional)
- Proceed mensyaratkan DF minimal Medium (D11)
- Owner Confidence bukan hard gate (D12)
- Reusable Pattern pertimbangan DF, tidak wajib (D13)

## Penutup
Ringkasan masalah (Kelas & Sewa): ...
Konfirmasi interpretasi: ...
Follow-up needed: ...
```

### 7.3 Validation Evidence Log Entry (Teranonimkan)

Gunakan template **P0-01 §10.1.11** dengan kolom tambahan per OD-07 D1–D14:

```markdown
### Entri <nomor> — BIZ-<kode> (SEG-01 Studio Yoga)
- Tanggal kunjungan/wawancara:
- Kode responden: RES-<kode> (peran: Pemilik/Pengambil Keputusan Utama; manajer/staf bukan responden formal)
- Model Bisnis: [ ] A  [ ] B  [ ] C
- Cara memperoleh bukti: wawancara / observasi / dokumen / solusi existing
- Izin pencatatan: ya / tidak (ruang lingkup: catatan tulisan tangan / catatan diketik/digital / rekaman audio / fotografi / tinjauan dokumen-screenshot / observasi kehadiran / catatan observasi tertulis / identitas bisnis / kontak follow-up / kutipan dalam laporan)
- Proses aktual (cara kerja sekarang, narasi ringkas — Kelas & Sewa Ruang):
- Kejadian terakhir masalah muncul (tanggal perkiraan & kronologi singkat — Kelas & Sewa terpisah):
- Frekuensi (harian/mingguan/bulanan + estimasi volume — Kelas & Sewa terpisah):
- Dampak (waktu/jam, biaya/Rp, kesalahan/jumlah) — **HANYA kerugian/opportunity cost (Kelas & Sewa terpisah)**:
- Alternatif/solusi yang digunakan saat ini (Kelas & Sewa terpisah):
- Biaya saat ini (uang/usaha, direntang jika sensitif) — **HANYA biaya langganan/tools (Kelas & Sewa terpisah)**:
- Bukti perilaku (yang benar-benar diamati/dilihat: catatan, foto, screenshot, observasi — Kelas & Sewa terpisah):
- Kualitas bukti per indikator:
  - I1 Masalah Bisnis: [Opini / Pengalaman / Bukti Perilaku / Bukti Komersial] — Kelas: ___  Sewa: ___
  - I2 Interaksi Pelanggan: [Opini / Pengalaman / Bukti Perilaku / Bukti Komersial] — Kelas: ___  Sewa: ___
  - I3 Workflow Operasional: [Opini / Pengalaman / Bukti Perilaku / Bukti Komersial] — Kelas: ___  Sewa: ___
  - I4 Dampak Operasional: [Opini / Pengalaman / Bukti Perilaku / Bukti Komersial] — Kelas: ___  Sewa: ___
  - I5 WTP: [Opini / Pengalaman / Bukti Perilaku / Bukti Komersial] — Kelas: ___  Sewa: ___  **D3: T4/T5 = Komersial**
  - I6 Aksesibilitas: [Opini / Pengalaman / Bukti Perilaku / Bukti Komersial]
- Penilaian enam indikator (skala/penilaian kualitatif + alasan):
  | Indikator | Penilaian (Rendah/Sedang/Tinggi) | Tingkat Bukti | Catatan (Kelas/Sewa) |
  |---|---|---|---|
  | I1 Masalah Bisnis | | | Kelas: ___  Sewa: ___ |
  | I2 Interaksi Pelanggan | | | Kelas: ___  Sewa: ___ |
  | I3 Workflow Operasional | | | Kelas: ___  Sewa: ___ |
  | I4 Dampak Operasional | | | Kelas: ___  Sewa: ___ |
  | I5 WTP | | | Kelas: ___  Sewa: ___ |
  | I6 Aksesibilitas | | | |
- Tingkat keyakinan: [Tinggi / Sedang / Rendah] — berdasarkan konsistensi bukti, jumlah sumber, red flags
- Bukti Bertentangan: [Ya/Tidak] — Jika ya, deskripsi + Follow-up Wajib Sebelum P0-07
- Kesimpulan (layak diselesaikan? alasan berbasis bukti):
```

---

## 8. Kriteria Keberhasilan P0-05 (SEG-01) — OD-07 D1–D14 Compliant

| Kriteria | Target | Verifikasi |
|---|---|---|
| **5 Bisnis Independen** | BIZ-001 s.d. BIZ-005 semua `Selesai` (OD-07 D1) | `mapping-quickref.md` = 5 rows |
| **Responden Formal** | 1 per bisnis, Owner/Decision Maker (G17, OD-07 D2) | Formulir Izin: peran = Pemilik/Pengambil Keputusan |
| **Model Bisnis Terklasifikasi** | Setiap BIZ punya Model A/B/C (semua eligible, dicatat terpisah, K-09) | `mapping-quickref.md` Model column filled |
| **Bukti 6 Indikator** | Setiap BIZ punya ≥1 bukti per indikator (Kelas & Sewa terpisah) | `evidence-checklist.md` per BIZ all checked |
| **Kualitas Bukti** | Indikator Tinggi → min 1 Behavioral/Commercial (PD-16, OD-07 D3) | `evidence-checklist.md` quality check |
| **WTP Evidence** | Setiap BIZ punya min 1 Behavioral untuk I5 (D1, D3) | `evidence-checklist.md` I5 row |
| **Timebox** | 5 bisnis selesai ≤ 6 minggu (D6 batas keras) | Tanggal BIZ-001 vs BIZ-005 |
| **No Early Proceed** | Owner belum menilai Proceed sebelum BIZ-005 (D9, D10) | Owner confirmation |
| **G19 Compliance** | Zero pelanggaran observasi staf | `incident-log.md` = 0 G19 violations |
| **Data Privacy** | Zero data pelanggan/staf/anak/kredensial/NDA terkumpul | Owner verification |
| **Storage Secure** | Semua file di `research/` terenkripsi, tidak di Git/cloud | Verifikasi checklist F (Storage Plan) |

---

## 9. Risiko & Mitigasi (SEG-01 Specific)

| Risiko | Probabilitas | Dampak | Mitigasi |
|---|---|---|---|
| **R1: Owner studio sibuk, sulit jadwal** | Tinggi | Delay rekrutmen > 6 minggu | Target off-peak (10–14), offer Zoom, buffer 10 kandidat di tracker |
| **R2: Owner tolak observasi/izin granular** | Sedang | Kurang bukti Behavioral | Minimal izinkan: Catatan + Dokumen (sudah cukup untuk Behavioral via dokumen) |
| **R3: Data sensitif terbawa (nama member di spreadsheet)** | Sedang | Pelanggaran privacy | Minta Owner redaksi (blokir hitam) sebelum foto; validasi di tempat |
| **R4: Workflow beda signifikan antar studio (bukan seragam)** | Rendah | I3 (Workflow) score rendah | Catat variasi; DF assessment capture complexity; reusable pattern may be lower |
| **R5: Tidak ada SaaS existing (semua manual) → WTP Commercial evidence lemah** | Sedang | I5 (WTP) Commercial evidence tidak ada | Behavioral WTP: "Sudah survey SaaS, bandingkan fitur, siap bayar Rp X" = valid per D3 |
| **R6: Owner TITIS sakit/emergency di tengah P0-05** | Rendah | Delay/stop | Solo researcher risk accepted; buffer timebox 6 minggu sudah include buffer |
| **R7: Model B (sewa ruang) tidak ditemukan di 5 bisnis** | Sedang | Facility Booking evidence lemah | Rekrut minimal 2 Model B/C di tracker; jika tidak ada, catat sebagai gap evidence |

---

## 10. Transisi ke P0-06 & P0-07

| Output P0-05 | Dipakai di P0-06 | Dipakai di P0-07 |
|---|---|---|
| `validation-evidence-log.md` (30+ entri, Kelas & Sewa terpisah) | **Primary input** | **Primary input** |
| Per-BIZ `evidence-checklist.md` (Kelas & Sewa) | Verifikasi kelengkapan | Penilaian per BIZ → Agregat |
| `mapping-quickref.md` (5 BIZ, Model A/B/C) | Referensi anonim | Referensi anonim |
| `observation-checklist.md` (5x) | Bukti Behavioral I1–I4 | Bukti Behavioral I1–I4 |
| `document-checklist.md` (5x) | Bukti Behavioral/Commercial | Bukti Behavioral/Commercial |
| `identity-key.enc` | **Tidak** (hanya Owner) | **Tidak** (hanya Owner) |
| DF, Owner Confidence, Reusable Pattern (per workflow) | — | **Owner assessment** di P0-07 (D11, D12, D13) |
| Agregat indikator (5 BIZ, Kelas & Sewa terpisah) | — | **Threshold Balanced D8** → Proceed/Iterate/Pivot/Stop per workflow |

---

## 11. Metodologi Paralel: Class Booking dan Facility Booking (OD-02 Unselected)

> **Keputusan Owner (21 Nov 2026):** OD-02 **UNSELECTED** — tidak ada pemilihan modul. Kedua workflow divalidasi **paralel** di P0-05. Pemilihan modul (OD-02) tetap di G1 setelah G0.

### 11.1 Dua Alur Validasi Terpisah Tapi Sejajar

| Aspek | **Class Booking** (Model A) | **Facility Booking** (Model B) | **Hybrid** (Model C) |
|---|---|---|---|
| **Definisi** | Studio mengelola jadwal kelas sendiri, assign instruktur internal, member booking ke kelas | Studio menyewakan ruang/jam ke instruktur eksternal (instruktur bawa murid sendiri, bayar sewa ke studio) | Kombinasi: kelas studio + ruang sewa |
| **Pelanggan/Client** | Member (drop-in, paket, langganan) | Instruktur penyewa (bayar sewa ruang/jam) | Member + instruktur penyewa |
| **Booking/Reservasi** | Class schedule → member booking → check-in | Resource calendar → instruktur booking slot → check-in ruang | Keduanya |
| **Pembayaran** | Transfer, tunai, QRIS, link SaaS; rekonsiliasi member | Transfer sewa ruang (mingguan/bulanan), tunai; rekonsiliasi sewa | Kombinasi keduanya |
| **Pain Points Kunci** | Double booking kelas, no-show member, rekonsiliasi 2–4 jam/minggu, waitlist manual, paket expired tidak ter-track | Double booking ruang, no-show instruktur, rekonsiliasi sewa manual, tracking jam pakai ruang | Kombinasi pain points A & B |
| **Hipotesis P0-03** | H-01, H-02, H-03, H-04 (kelas) | FB-01 (sewa ruang) | H-01..H-04 + FB-01 |
| **Indikator Validasi** | I1–I6 (fokus kelas) | I1–I6 (fokus sewa ruang) | I1–I6 (keduanya) |
| **WTP Evidence** | Invoice SaaS class booking (Mindbody, Glofox, Momoyoga) | Invoice SaaS facility booking (Skedda, BookingKit) / "sudah survey facility SaaS" | Keduanya |

### 11.2 Pemetaan Pertanyaan Wawancara ke Dua Workflow

| Indikator | Class Booking Questions | Facility Booking Questions |
|---|---|---|
| **I1: Masalah Bisnis** | Double booking kelas, no-show member, rekonsiliasi manual kelas | Double booking ruang, no-show instruktur, rekonsiliasi manual sewa |
| **I2: Interaksi Pelanggan** | Member: cari kelas → booking → bayar → hadir → ulang | Instruktur: cari ruang → booking slot → bayar sewa → bawa murid → ulang |
| **I3: Workflow Operasional** | Admin: cek kapasitas → confirm → check-in → waitlist → cancel/refund | Admin: cek ketersediaan ruang → confirm sewa → check-in ruang → tracking jam |
| **I4: Dampak Operasional** | Waktu rekonsiliasi kelas, % no-show kelas, kerugian slot kelas, komplain member | Waktu rekonsiliasi sewa, % no-show instruktur, kerugian jam ruang kosong, komplain instruktur |
| **I5: WTP** | SaaS class booking existing/fitur kurang/siap bayar berapa | SaaS facility booking existing/fitur kurang/siap bayar berapa |
| **I6: Aksesibilitas** | Sama (logistik owner bisnis) | Sama (logistik owner bisnis) |

### 11.3 Kriteria Keberhasilan Paralel

| Kriteria | Class Booking | Facility Booking |
|---|---|---|
| **Bukti per workflow dievaluasi dalam sampel agregat 5 bisnis independen** | Ya | Ya |
| **Setiap workflow** punya ≥1 Behavioral/Commercial evidence per indikator Tinggi | PD-16 berlaku per workflow | PD-16 berlaku per workflow |
| **Agregat 5 bisnis** → Owner menilai DF, Confidence, Reusable Pattern **per workflow** | OD-07 D11, D12, D13 per workflow | OD-07 D11, D12, D13 per workflow |
| **Keputusan OD-02** | Owner memilih: Class Booking SAJA / Facility Booking SAJA / KEDUANYA / Iterate / Pivot / Stop | Di G1 setelah G0 |

> **Catatan:** Jika sebuah bisnis Model C (hybrid), bukti dari bisnis itu berkontribusi ke **kedua** workflow. Owner menilai kekuatan bukti per workflow secara terpisah di P0-07.
>
> **Prinsip pengumpulan bukti:** Target agregat adalah 5 bisnis independen. Model A berkontribusi bukti ke Class Booking, Model B ke Facility Booking, dan Model C ke keduanya. Panduan ini tidak menetapkan jumlah minimum bisnis per model maupun per workflow; penilaian mengikuti OD-07 D1–D14 dan PD-16.

---

## 12. Pilot Readiness Gate (Terpisah dari OD-07 Threshold)

> **Per Owner amendment:** Recruitment/scheduling boleh mulai; formal interviews require minimum safeguards. **Pilot Readiness** adalah gate terpisah dari OD-07 validation threshold.

| Pilot Readiness Checklist | Status | Bukti |
|---|---|---|
| P0-01 acceptance tercatat | ✅ 12 Nov 2026 | TASK.md §10.1 |
| OD-07 D1–D14 disetujui | ✅ 13/11/2026 (klarifikasi 21/11) | PRD.md §14, TASK.md §10.2.3 |
| K-09 Approved (SEG-01) | ✅ 21 Nov 2026 | PRD.md §14 |
| Consent form final (7 item granular) | ⚠️ Template ada, perlu finalisasi | P0-05-PREPARATION/01-FORMULIR-IZIN-GRANULAR-DIGITAL.md |
| Encrypted storage `research/` ready + `.gitignore` | ⚠️ Belum dikonfirmasi | P0-05-PREPARATION/14-STORAGE-PREPARATION-PLAN.md |
| Privacy checklist validated vs P0-01 | ⚠️ Template ada, belum divalidasi | P0-05-PREPARATION/ |
| Identity mapping (BIZ/RES ↔ real identity) | ⚠️ Belum dikonfirmasi | TASK.md §10.1.15 |
| Observation checklist + document checklist | ⚠️ Belum dikonfirmasi | TASK.md §10.1.15 |
| Owner read-through: anonimisasi, retensi, penarikan izin | ⚠️ Belum dikonfirmasi | TASK.md §10.1.15 |
| Recruitment tracker ≥5 "Siap Rekrut" | ⚠️ Belum diisi Owner | P0-05-PREPARATION/13-RECRUITMENT-FEASIBILITY-TRACKER.md |

**Formal interviews (P0-05) TIDAK BOLEH dimulai sebelum semua item di atas ✅.** Recruitment/scheduling (initial contact, sending consent form) boleh dimulai setelah OD-07 + K-09 approval.

---

## 13. Status Keputusan (Decision Register — SEG-01 Context)

| Decision | Status | Implikasi untuk P0-05 SEG-01 |
|---|---|---|
| **K-09** | **Approved** (21 Nov 2026) | Single Provisional Segment — SEG-01 Studio Yoga Independen, 5 bisnis, Model A/B/C eligible, Class+Facility parallel |
| **OD-02** | **Unselected** | Class Booking & Facility Booking divalidasi paralel — **tidak ada pemilihan modul** |
| **OD-01** | **Open** | Segment final tetap di G1 setelah G0 |
| **OD-07** | **Approved** (13 Nov 2026, klarifikasi 21 Nov) | D1–D14 final; baseline Proceed ≥3 High; WTP T4/T5 = Commercial; no early exit; DF Medium min |
| **PD-02** | **Approved** | TITIS = Company Profile + ONE feature (validasi via P0-05) |
| **PD-19** | **Approved** | **Tidak** membangun custom CMS — default Static Config/Markdown |
| **PD-24** | **Approved** | Frontend baseline: Next.js App Router, React, TypeScript, Tailwind CSS v4 |
| **G17** | **In force** | Formal respondent = Owner/Decision Maker only |
| **G19** | **In force** | Staff observation boundaries enforced |

---

## 14. NOT VERIFIED / NOT RUN

| Item | Status | Alasan |
|---|---|---|
| Actual interviews (P0-05) | **NOT RUN** | Diblokir persiapan operasional (consent, encrypted storage, identity mapping) |
| Business access feasibility (5 bisnis) | **NOT VERIFIED** | Belum ada outreach formal; tracker desk research belum diisi Owner |
| Owner Confidence self-assessment | **NOT ASSESSED** | Owner belum diminta (dilakukan di P0-07) |
| Reusable pattern inventory | **NOT VERIFIED** | Belum diaudit |
| Consent form final | **NOT VERIFIED** | Baru template di P0-05-PREPARATION/01 |
| Encrypted storage setup | **NOT VERIFIED** | Belum dikonfirmasi |
| Privacy checklist validation | **NOT VERIFIED** | Belum divalidasi vs P0-01 |
| Statistical basis for thresholds | **NOT VERIFIED** | Semua angka heuristik (OD-07 D1–D14) |

---

**Versi:** 2.0 — Updated for OD-07 D1–D14 Approved, K-09 Approved, SEG-01 refinement, Class+Facility Booking parallel, Model A/B/C, Pilot Readiness gate separate from OD-07  
**Berdasarkan:** OD-07 D1–D14; P0-01; P0-03 §4.1; P0-04 (original); G17; G19; K-09 Resolution; PD-02; PD-19; PD-24  
**Tidak mengubah keputusan:** OD-07, G17, G19, K-09, OD-02, PD-02, PD-19, PD-24