# OD-07 — Conflict Resolution Review (K-01 s.d. K-07)

**Tanggal:** 10 November 2026  
**Revisi repair:** 12 November 2026 — sinkronisasi hitungan komponen, status BD-02, konflik WTP T4/T5, aturan adaptive, dan rujukan section. **Tidak ada keputusan OD-07 yang diambil.**  
**Peran:** Product Strategist & Market Validation Methodologist  
**Sumber:** PRD.md §14, TASK.md §10.2, P0-02-OWNER-REVIEW.md, OD-07-OWNER-REVIEW.md, OD-07-INDEPENDENT-SECOND-OPINION.md, OD-07-OWNER-DECISION-WORKSHEET.md

---

## 1. Executive Summary

Audit 7 konflik OD-07 (K-01–K-07) yang teridentifikasi di `OD-07-OWNER-DECISION-WORKSHEET.md` §J.2. Semua konflik diverifikasi dengan file aktual. **OD-07 tetap `Open`** — tidak ada keputusan yang ditetapkan dalam review ini. **K-08–K-10** (aturan setelah 5, klasifikasi WTP T4/T5, dan rekonsiliasi hitungan) dicatat di worksheet §J.2 dan dibahas pada bagian terkait di bawah; tidak diaudit ulang sebagai konflik baru.

**Temuan kunci:**
- **K-01 (Critical):** Klaim "Balanced prohibited" tidak didukung keputusan Owner — **Balanced sah**.
- **K-04 (Critical):** Custom-1 Enhanced aturan jumlah minimum kontradiktif (4 vs 3) dan tidak memiliki aturan setelah 5 — butuh keputusan Owner, bukan satu rekomendasi tunggal.
- **K-06 (Major):** Rekomendasi RP/WTP/DF tidak konsisten dengan rubric TASK.md §10.2.1 — butuh keputusan revisi P0-02 atau ikuti rubric apa adanya.
- **K-07 (Major):** Baseline Proceed `TASK.md` §10.2.4.1 butuh ≥3 indikator Tinggi; rekomendasi hanya RP+WTP+DF — butuh keputusan Owner.
- **K-08–K-10:** Aturan setelah 5, klasifikasi WTP T4/T5, dan hitungan 15 komponen/9 keputusan mikro/16 baris worksheet masih belum final.

**P0-05 Readiness:** 2 Hard Blocker (BD-01 P0-01 acceptance, BD-02 OD-07 decision) + setup minor. G0 **NOT SUBMITTED**.

---

## 2. K-01 — Balanced Prohibited

### 2.1 Lokasi Sumber
| File | Lokasi | Isu |
|---|---|---|
| `TASK.md` | §5 (task OD-07-REVIEW, historis) | "Owner must choose A/C/Custom **(B prohibited)**" — sudah dikoreksi |
| `OD-07-OWNER-REVIEW.md` | §A, §D.2 (versi awal) | "Owner melarang memilih B" — sudah dikoreksi |
| `P0-02-OWNER-REVIEW.md` | §E.3 | **Rekomendasikan "Balanced + 4 perbaikan minor" sebagai "Pilihan terbaik untuk TITIS sekarang"** |
| `PRD.md` | §14 Decision Register | Tidak ada keputusan melarang B |

> **Catatan rujukan:** nomor baris pada versi 10 November 2026 (TASK.md baris 200/203, OD-07-OWNER-REVIEW.md baris 18/87, P0-02-OWNER-REVIEW.md baris 263) tidak lagi dipakai karena dokumen telah direvisi; gunakan rujukan section.

### 2.2 Penyebab
Teks di `TASK.md` §5 (task OD-07-REVIEW, historis) dan `OD-07-OWNER-REVIEW.md` §A/§D.2 (versi awal) mengklaim Owner melarang B, tetapi **tidak ada catatan keputusan Owner** di PRD.md §14 atau TASK.md yang mendukung klaim ini. `P0-02-OWNER-REVIEW.md` justru merekomendasikan Balanced.

### 2.3 Dampak
- Menyesatkan Owner/agent: Balanced seolah tidak sah dipilih.
- `P0-02-OWNER-REVIEW.md` §E.3 rekomendasi Balanced bertentangan dengan klaim larangan.

### 2.4 Alternatif Penyelesaian
| Opsi | Deskripsi | Kelebihan | Kekurangan |
|---|---|---|---|
| **A. Koreksi teks (Direkomendasikan)** | Hapus "(B prohibited)" dari `TASK.md` §5 (historis); koreksi OD-07-OWNER-REVIEW.md §A/§D.2 | Menyelaraskan dengan realita keputusan; Balanced sah kembali | Perlu edit dua file historis |
| **B. Biarkan, catat sebagai error** | Tambah catatan di worksheet bahwa klaim tidak valid | Tidak mengubah history | Klaim tetap ada di sumber |

### 2.5 Rekomendasi
**Opsi A** — Koreksi teks pada task terpisah. Worksheet read-only tidak mengubahnya.

**Status implementasi:** Opsi A telah dijalankan pada DOC-04-REPAIR; teks di `TASK.md` §5 (task OD-07-REVIEW) dan `OD-07-OWNER-REVIEW.md` §A/§D.2 telah dikoreksi. Balanced dinyatakan sah; tidak ada alternatif yang dipilih dan OD-07 tetap `Open`.

---

## 3. K-02 — OD-07 Diputuskan "di G1"

### 3.1 Lokasi Sumber
| File | Lokasi | Isu |
|---|---|---|
| `P0-04-OWNER-REVIEW.md` | §F.2 (BD-02) | "OD-07 disetujui Owner (G1 input)" |
| `TASK.md` | §5 | "OD-07 wajib diputuskan Owner **sebelum P0-05**" |
| `PRD.md` | §14 (OD-07) | "OD-07... Wawancara pertama dijalankan (P0-05)" |

### 3.2 Penyebab
`P0-04-OWNER-REVIEW.md` menyebut G1 sebagai titik keputusan OD-07, tapi TASK.md §5 dan PRD.md §14 jelas: **sebelum P0-05**. G1 adalah gate pemilihan segmen (OD-01), bukan ambang validasi (OD-07).

### 3.3 Dampak
Ambiguitas kapan OD-07 harus diputuskan. Kebutuhan sebenarnya: **sebelum P0-05**.

### 3.4 Alternatif Penyelesaian
Gunakan `TASK.md` §5 dan `PRD.md` §14 (OD-07) sebagai acuan utama (lebih spesifik dan konsisten).

### 3.5 Rekomendasi
Tidak perlu edit file; gunakan acuan yang benar saat eksekusi.

---

## 4. K-03 — P0-01 Acceptance Tidak Terbukti

### 4.1 Lokasi Sumber
| File | Lokasi | Isu |
|---|---|---|
| `TASK.md` | §10.1 (heading) | "P0-01 — **Disetujui Owner**" (heading saja) |
| `TASK.md` | §5 (P0-01) | Acceptance criteria: "Protokol (§10.1) **disetujui Owner**"; status acceptance `NOT RECORDED` |
| `P0-04-OWNER-REVIEW.md` | §H.1, §I | File `P0-01-VERIFICATION-REPORT.md` **NOT FOUND** |
| Glob | — | File tidak ada di repositori |

### 4.2 Penyebab
P0-01 status `Done` di TASK.md tapi acceptance criteria "disetujui Owner" tidak terdokumentasi. Tidak ada file verifikasi, tidak ada catatan bertanggal/tanda tangan di §10.1.

### 4.3 Dampak
**HARD BLOCKER BD-01** — P0-05 tidak boleh dimulai (AGENTS.md §3: dependensi harus Done + gate lolos Owner).

### 4.4 Alternatif Penyelesaian
| Opsi | Deskripsi |
|---|---|
| **A. Owner catat acceptance di §10.1** | Tulis "Disetujui Owner [tanggal]" di akhir §10.1 (paling cepat) |
| **B. Buat `P0-01-VERIFICATION-REPORT.md`** | File 1 halaman: protokol disetujui, siap pakai P0-05 |

### 4.5 Rekomendasi
**Opsi A** — paling cepat. Template tersedia di `OD-07-OWNER-DECISION-WORKSHEET.md` §G.3.

---

## 5. K-04 — Custom-1 Enhanced: Minimum 4 vs Early-Exit 3

### 5.1 Lokasi Sumber
| File | Lokasi | Isu |
|---|---|---|
| `OD-07-INDEPENDENT-SECOND-OPINION.md` | §L baris worksheet 1 | "Minimum **4 bisnis independen**" |
| `OD-07-INDEPENDENT-SECOND-OPINION.md` | §L baris worksheet 15 | "Mulai **3**; jika ≥2 kuat → Proceed; jika tidak → lanjut 5" |

> **Catatan:** nomor baris lama (474/488) tidak dipakai; yang dimaksud adalah **baris worksheet** pada tabel §L, bukan nomor baris file.

### 5.2 Penyebab
Dua aturan numerik kontradiktif dalam Custom-1 Enhanced: minimum 4 tapi early-exit bisa Proceed dengan 3.

### 5.3 Dampak
Owner bingung: berapa minimum bisnis sebenarnya? Aturan tidak deterministik.

### 5.4 Alternatif Penyelesaian
| Opsi | Deskripsi | Konsekuensi |
|---|---|---|
| **A. Hard floor 4** | Minimum 4; 3 hanya screening | Paling konsisten dengan triangulasi; memperlambat Proceed; tidak ada Proceed di 3 |
| **B. Early-exit 3** | Target 4; early-exit 3 hanya jika 2 kuat + 1 pendukung | Lebih cepat; risiko n=2 idiosinkratik; butuh definisi "kuat" dan independensi |
| **C. Fixed minimum 5** | Minimum 5; tidak ada early-exit | Paling ketat; konsisten dengan Balanced; lebih lambat |

**Aturan setelah 5 bisnis (belum diputuskan):** (1) Iterate +2 bisnis fokus WTP maks 2 minggu; (2) Stop/Pivot; (3) extension deadline 2 minggu; (4) Owner-defined.

### 5.5 Status
**Tidak ada opsi yang dipilih.** Worksheet §C.7 dan Second Opinion §K.3 menyajikan opsi A/B/C beserta konsekuensinya; Owner harus memilih bersama aturan setelah 5. Rumusan lama "target 4; early-exit 3; cap 5" adalah salah satu opsi (B), bukan resolusi final.

---

## 6. K-05 — Rekomendasi P0-02 (Balanced) vs Teks "B Prohibited"

**Definisi sumber:** `OD-07-OWNER-DECISION-WORKSHEET.md` §J.2 mendefinisikan K-05 sebagai: "P0-02 merekomendasikan Balanced, tetapi `TASK.md` menyebut B prohibited." Nomor baris 200/476/263 adalah lokasi historis versi 10 November 2026; setelah DOC-04-REPAIR, teks status berada di `TASK.md` §5 (task OD-07-REVIEW) dan sudah dikoreksi.

**Analisis:** K-05 adalah konflik antara rekomendasi P0-02 (`P0-02-OWNER-REVIEW.md` §E.3) dan teks status OD-07-REVIEW di `TASK.md` §5 (historis). Teks "B prohibited" tidak didukung keputusan Owner. Dokumen ini sebelumnya salah menyatakan K-05 merujuk pada M-01–M-04; koreksi ini mengikuti definisi worksheet.

**Status:** Konflik dokumentasi telah dikoreksi pada DOC-04-REPAIR (`TASK.md` §5 tidak lagi menyatakan B prohibited). Ini tidak menetapkan OD-07 dan tidak memilih alternatif; OD-07 tetap `Open`.

---

## 7. K-06 — Willingness to Pay: Rubric vs Rekomendasi

### 7.1 Lokasi Sumber
| Sumber | RP Tinggi | WTP Tinggi | DF (Tinggi/Sedang) |
|---|---|---|---|
| `TASK.md` §10.2.1.1 | **Bukti Komersial** | — | — |
| `TASK.md` §10.2.1.4 | — | **Bukti Komersial** | — |
| `TASK.md` §10.2.1.6 | — | — | **Bukti Komersial** |
| `OD-07-INDEPENDENT-SECOND-OPINION.md` / Worksheet | Tinggi + **Bukti Perilaku** | Tinggi + **Level 4/5** (klasifikasi T4/T5 belum final) | **Owner Confidence ≥7/10** |

### 7.2 Penyebab
Rubric P0-02 (§10.2.1) mengikat skor **Tinggi** ke **Bukti Komersial** untuk RP, WTP, DF. Second opinion dan worksheet merekomendasikan **Bukti Perilaku / Level 4–5 / Owner Confidence** — **tidak konsisten dengan rubric yang akan dipakai P0-05**.

### 7.3 Bedah 7 Tingkat WTP (Worksheet §D.1)
| Level | Label | Kategori P0-02 | Cukup Proceed? |
|---|---|---|---|
| 1 | Opini | Opini | ❌ |
| 2 | Budget verbal tanpa konteks | Pengalaman | ❌ |
| 3 | Budget verbal resmi (stakeholder) | Pengalaman/Bukti Perilaku (bersyarat) | ⚠️ Pendukung |
| 4 | History pembayaran serupa | **KONFLIK:** PRD/TASK = Bukti Komersial; Second Opinion §G.1 = Bukti Perilaku | ⚠️ Tergantung klasifikasi |
| 5 | Minta proposal / bandingkan vendor | **KONFLIK:** PRD/TASK = Bukti Komersial; Second Opinion §G.1 = Bukti Perilaku tingkat atas | ⚠️ Tergantung klasifikasi |
| 6 | Komitmen komersial non-bayar | Bukti Komersial | ✅ Kuat (tidak wajib) |
| 7 | Pembayaran aktual | Bukti Komersial | ✅ Paling kuat (tidak wajib) |

> **Konflik klasifikasi T4/T5 (belum diselesaikan):** `PRD.md` §9.4 dan `TASK.md` §10.2.2 menempatkan T4 dan T5 sebagai **Bukti Komersial**; `OD-07-INDEPENDENT-SECOND-OPINION.md` §G.1 menempatkannya sebagai **Bukti Perilaku**. Tidak ada keputusan Owner yang menyelesaikan konflik ini. Karena itu **T4/T5 tidak dapat dipakai sebagai dasar final kuota Komersial** sampai Owner memutuskan. Pilihan: (1) ikuti PRD/TASK; (2) ikuti Second Opinion §G.1 dengan amendemen PD-16; (3) definisi kontekstual berbasis bukti yang dapat dilihat; (4) putuskan T4 dan T5 terpisah.

**Kunci:** Level 4/5 adalah **tingkat WTP**, bukan otomatis bucket Komersial atau Perilaku. Deposit/kontrak (Level 6/7) tidak realistis pre-product.

### 7.4 Alternatif Penyelesaian
| Opsi | Deskripsi | Konsekuensi |
|---|---|---|
| **1. Ikuti rubric apa adanya** | RP/WTP Tinggi = Komersial; DF = Komersial | Lebih ketat; mendekati Conservative; mungkin tidak realistis pre-product |
| **2. Revisi rubric P0-02** | Turunkan RP Tinggi→Perilaku, WTP Tinggi→Level 4/5, DF→Owner Confidence | **Butuh keputusan Owner revisi P0-02** (bukan cuma OD-07) |
| **3. Pisahkan skor & tingkat bukti** | Skor = severity; tingkat bukti = floor terpisah | Perlu tulis ulang rubric agar tidak kontradiktif |

### 7.5 Status Opsi
Tiga opsi di atas **tidak dipilih** oleh dokumen ini. Opsi 2/3 memerlukan keputusan Owner untuk merevisi P0-02; Opsi 1 mempertahankan rubric apa adanya. Apa pun pilihannya, ambang OD-07 harus konsisten dengan rubric yang berlaku saat P0-05.

---

## 8. K-07 — Proceed Minimum Three High Indicators

### 8.1 Lokasi Sumber
| Sumber | Aturan Proceed |
|---|---|
| `TASK.md` §10.2.4.1 | **Baseline Balanced**: semua 6 indikator minimal Sedang; **≥3 indikator Tinggi termasuk RP & WTP**; ≥1 Komersial (WTP/ES); DF minimal Sedang; ACC minimal Sedang |
| Worksheet §E.1 (Rekomendasi) | RP Tinggi; WTP Tinggi/Level 4–5; OI/ES/ACC Sedang; DF ≥7/10; ≥2 Komersial; ≥4 Perilaku |
| Worksheet §F #9 | "RP Tinggi ∧ WTP Tinggi/Level 4/5 ∧ **≥3 Tinggi total** ∧ DF ≥7/10" |

### 8.2 Kontradiksi
- Baseline TASK.md butuh **≥3 indikator Tinggi** (RP, WTP, +1 dari OI/ES/ACC/DF).
- Rekomendasi awal worksheet hanya RP+WTP+DF (2 indikator Tinggi eksplisit, DF pakai Owner Confidence bukan skor indikator).
- Worksheet §F #9 sudah diperbaiki menambah "≥3 Tinggi total" tapi ini **mengubah baseline tanpa keputusan eksplisit**.

### 8.3 Peran Owner Confidence
**Owner Confidence = penilaian kapasitas delivery internal** (bisa bangun & maintain), **bukan bukti market demand**. Skor tinggi tidak boleh menutupi RP/WTP yang lemah.

### 8.4 Alternatif Penyelesaian
| Opsi | Deskripsi |
|---|---|
| **1. Pertahankan ≥3 Tinggi (Direkomendasikan)** | RP, WTP, dan salah satu OI/ES/ACC = Tinggi. Lebih aman, konsisten baseline. |
| **2. Ubah eksplisit jadi gerbang RP+WTP+DF** | 2 indikator wajib + DF. Menurunkan standar; butuh keputusan Owner. |

### 8.5 Status
**Tidak ada opsi yang dipilih.** Opsi 1 mempertahankan **≥3 indikator Tinggi** dan konsisten dengan baseline; Opsi 2 menurunkannya menjadi RP+WTP+DF dan harus ditulis sebagai perubahan eksplisit terhadap §10.2.4.1. Keputusan ada pada Owner.

---

## 9. Keputusan Owner yang Diperlukan

| # | Keputusan | Urgensi | Catatan |
|---|---|---|---|
| **1** | **P0-01 acceptance** (BD-01) | KRITIS | Catat di §10.1 atau buat verifikasi report; unblock BD-01 |
| **2** | **Pilih OD-07** (Lean / Balanced / Conservative / Custom-1 Enhanced; Custom-2 belum disetujui) | KRITIS | Isi **9 keputusan mikro (16 baris worksheet)**; unblock BD-02 |
| **3** | **Aturan jumlah bisnis dan aturan setelah 5** (K-04/K-08) | TINGGI | Pilih Opsi A/B/C + aturan setelah 5 |
| **4** | **Klasifikasi WTP T4/T5** (K-06/K-09) | TINGGI | Menentukan kuota Komersial dan Custom-2 |
| **5** | **Batas per-bisnis vs agregat** (K-08) | TINGGI | Pilih per-bisnis ketat / agregat / campuran |
| **6** | ~~Koreksi teks "B prohibited"~~ | — | **Selesai pada DOC-04-REPAIR**; tidak ada alternatif yang dipilih |
| **7** | **Revisi P0-02 rubric?** (Opsi 1/2/3 K-06) | TINGGI | Jika memilih Perilaku/Level 4–5/Owner Confidence untuk RP/WTP/DF Tinggi |
| **8** | **Baseline Proceed: pertahankan ≥3 Tinggi atau ubah?** (K-07) | TINGGI | Opsi 1 = baseline; Opsi 2 = butuh keputusan eksplisit |

---

## 10. P0-05 Readiness (Post-OD-07 Decision)

| Prasyarat | Status | Blocker? |
|---|---|---|
| **BD-01 — P0-01 acceptance** | ❌ `NOT RECORDED` | **HARD** |
| **BD-02 — OD-07 decision** | ❌ `OPEN` | **HARD** |
| P0-02 rubrik final | ⚠️ `Done` — revisi rubric (RP/WTP/DF) belum diputuskan | TINGGI (bukan blocker administratif) |
| P0-03 kandidat segmen | ✅ `Done` | — |
| P0-04 interview guide | ✅ `Done` (PASS) | — |
| Consent form final | ⚠️ Template | Minor (1–2 jam) |
| Encrypted storage | ⚠️ Belum | Minor (1–2 jam) |
| Privacy checklist | ⚠️ Template | Minor (1–2 jam) |
| Identity mapping | ⚠️ Belum | Minor (1–2 jam) |
| Observation checklist | ⚠️ Belum | Minor (1–2 jam) |
| **G0 — Validation Review** | ❌ `NOT SUBMITTED` | Gate setelah P0-05 |

**Estimasi setup setelah 2 hard blocker: 1–2 jam.**

---

## 11. NOT RUN / NOT VERIFIED

| Item | Status | Alasan |
|---|---|---|
| P0-01 acceptance | NOT VERIFIED | File tidak ada; tidak ada catatan bertanggal; acceptance `NOT RECORDED` |
| OD-07 decision | NOT VERIFIED | Masih `OPEN` (BD-02) |
| Actual interviews (P0-05) | NOT RUN | Diblokir BD-01 + BD-02 |
| Business access feasibility | NOT VERIFIED | Belum outreach |
| Owner Confidence self-assessment | NOT ASSESSED | Owner belum diminta |
| Reusable pattern inventory | NOT VERIFIED | Belum diaudit |
| Statistical basis for thresholds | NOT VERIFIED | Semua angka heuristik |
| Adaptive rule (minimum bisnis; aturan setelah 5) | UNRESOLVED | Opsi A/B/C belum dipilih Owner |
| Klasifikasi WTP T4/T5 | UNRESOLVED | PRD/TASK vs Second Opinion §G.1 |
| Batas per-bisnis vs agregat | UNRESOLVED | Tiga pembacaan; belum dipilih |
| Hitungan 15 komponen / 9 keputusan mikro / 16 baris | VERIFIED (dokumen) | Rekonsiliasi audit §3.4.1; bukan estimasi empiris |

---

## 12. Agent Execution Log

> **Catatan:** log di bawah adalah log historis 10 November 2026 (organisasi DOC-04). Perubahan repair 12 November 2026 dicatat di §14.

```text
# Read phase (all successful):
read AGENTS.md, PRD.md, TASK.md, P0-02-OWNER-REVIEW.md, OD-07-OWNER-REVIEW.md,
     OD-07-INDEPENDENT-SECOND-OPINION.md, OD-07-OWNER-DECISION-WORKSHEET.md,
     P0-04-OWNER-REVIEW.md, P0-03-CANDIDATE-SEGMENTS.md, P0-04-INTERVIEW-GUIDE.md

# Verification:
glob P0-01-VERIFICATION-REPORT.md → NOT FOUND
grep TASK.md "10.1 / 10.2 / 10.2.4.1"
grep PRD.md "14. Decision Register"
grep docs/ for cross-references

# File operations (DOC-04 organization):
mkdir docs/ subfolders
backup 9 files to /tmp/tis-backup-20261110-212013/
sha256sum verification: 9/9 MATCH
mv 9 files to docs/{audits,market-validation,decisions}/
create docs/README.md
edit AGENTS.md: add §2.1, rev 6→7
edit TASK.md: update paths, rev 7→11, add Rev 11
edit README.md: add docs/ ref, rev 6→7, add Rev 7

# Reports created:
docs/audits/DOC-04-ORGANIZATION-REPORT.md
docs/decisions/OD-07-CONFLICT-RESOLUTION-REVIEW.md (this file)
```

---

## 13. Kesimpulan

**OD-07 tetap `Open`**. Konflik K-01–K-07 diaudit dan terdokumentasi dengan bukti lokasi aktual; K-08–K-10 dicatat sebagai isu yang belum final. **Tujuh keputusan Owner** diperlukan sebelum P0-05 bisa dimulai: P0-01 acceptance, pilihan OD-07, aturan kuantitas/adaptive, klasifikasi WTP T4/T5, batas per-bisnis vs agregat, revisi P0-02, dan baseline ≥3 Tinggi. Koreksi dokumentasi "B prohibited" sudah selesai dan tidak dihitung. Dokumentasi pendukung sudah terorganisir di `docs/`.

**Agent Action:** STOP — awaiting Owner decisions on P0-01 acceptance and OD-07. Tidak ada alternatif yang dipilih; P0-05 tetap `NOT STARTED`; G0 tetap `NOT SUBMITTED`.

---

## 14. Repair Log 12 November 2026

| # | Koreksi | Sebelum | Sesudah | Sumber |
|---|---|---|---|---|
| R-1 | Hitungan worksheet | "16 micro-decisions" | "9 keputusan mikro (16 baris worksheet)" | Audit §3.4.1/§8 |
| R-2 | K-04/K-08 | Satu rekomendasi "target 4; early-exit 3; cap 5" | Opsi A/B/C + aturan setelah 5; tidak ada yang dipilih | Worksheet §C.7; Second Opinion §K.3 |
| R-3 | K-06 WTP | T4/T5 disebut "Bukti Perilaku" sebagai fakta | Ditandai KONFLIK PRD/TASK vs Second Opinion §G.1; empat opsi | PRD §9.4; TASK §10.2.2 |
| R-4 | K-07 | Rekomendasi Opsi 1 | Opsi 1/2 disajikan netral; keputusan Owner | Worksheet §E.4 |
| R-5 | Status BD-02 | Tidak ada baris terpisah di readiness | Baris BD-02 `OPEN` ditambahkan | Temuan audit |
| R-6 | Rujukan baris | Banyak nomor baris usang | Rujukan section; nomor baris hanya untuk baris worksheet | Verifikasi aktual |

**Status yang dipertahankan:** OD-07 **OPEN**; BD-01 **OPEN** (P0-01 acceptance `NOT RECORDED`); BD-02 **OPEN**; P0-05 **NOT STARTED**; G0 **NOT SUBMITTED**; Custom-2 **UNRESOLVED / UNVERIFIED**. Tidak ada alternatif yang dipilih.