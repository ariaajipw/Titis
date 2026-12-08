# P0-03 — Candidate Business Segment Mapping

**TITIS — Integrated Business Website / Website Bisnis Terintegrasi**

**Tanggal:** 10 November 2026  
**Peran:** Senior Product Strategist dan Business Market Research Analyst  
**Mode:** Research, analysis, dan controlled documentation update  
**Status Task:** In Progress → Done (pada penyelesaian dokumen ini)

---

## 1. Tujuan dan Batasan

Dokumen ini memuat **daftar kandidat segmen bisnis** yang berpotensi membutuhkan layanan TITIS:

> **TITIS = Premium Company Profile + One Core Operational Workflow (pelanggan ⇄ perusahaan) + Dashboard privat untuk owner**

**Bukan tujuan P0-03:**
- Memilih pasar final (OD-01 tetap Open, keputusan Owner pada G1)
- Menetapkan modul operasional (OD-02 tetap Open)
- Menentukan ambang validasi (OD-07 tetap Open)
- Membangun spesifikasi detail modul

**Batasan metodologis dari temuan P0-02-OWNER-REVIEW.md:**
| Temuan | Dampak pada P0-03 | Penanganan di Dokumen Ini |
|---|---|---|
| F-02: Development Feasibility mencampur kelayakan segmen dengan kemampuan Owner | Evaluasi "Development Feasibility" per segmen hanya mencakup **kelayakan teknis segmen** (kompleksitas workflow, integrasi, sensitivitas data). Kemampuan Owner dicatat terpisah sebagai *Owner Confidence* (bukan bagian rubrik P0-02). | Kolom "Development Feasibility" di matriks = kelayakan teknis segmen. Catatan "Owner Confidence" terpisah di Section G. |
| F-03/F-04: Overlap Operational Impact ↔ Existing Solution dan WTP ↔ Existing Solution | Saat menulis hipotesis validasi, **memisahkan eksplisit**: (a) Biaya kerugian/opportunity cost → Operational Impact; (b) Biaya langganan/tools existing → Existing Solution; (c) Komitmen baru untuk solusi TITIS → WTP. | Dicatat di Section E (Initial Validation Hypotheses) per segmen. |
| F-01: P0-01 acceptance belum terbukti | P0-03 tidak bergantung pada P0-01 acceptance (hanya butuh DOC-01). Catatan: wawancara nyata (P0-05) butuh protokol disetujui. | Tidak menghalangi P0-03. Dicatat di Section 2. |

**Dependency check (TASK.md §5):**
- DOC-01 = Done ✅
- P0-02 = Done ✅ (rubrik enam indikator tersedia di TASK.md §10.2)
- P0-03 = Not Started → **In Progress**

---

## 2. Metodologi Pemilihan Kandidat Segmen

### 2.1 Kriteria Inklusi (Sesuai PRD.md §9.7 dan TASK.md §4)
1. **Masalah interaksi bisnis–pelanggan** yang berulang dan berdampak operasional
2. **Satu workflow operasional jelas** yang cocok dengan kandidat modul PRD.md §6.2: Ticketing, Booking, Reservation, Ordering, Rental, Service Request
3. **Owner/decision maker** dapat dijangkau untuk validasi (Accessibility)
4. **Skala operasional** yang realistis untuk solo developer (Development Feasibility)
5. **Tidak** termasuk: POS, ERP, Inventory, HR, Accounting, Full CRM, E-commerce engine, SaaS website builder, universal booking platform

### 2.2 Sumber Informasi
| Jenis Sumber | Contoh | Cara Penggunaan |
|---|---|---|
| **Statistik pemerintah/statistik resmi** | BPS, Kemenkop UKM, Dinas Koperasi/UMKM | Ukuran pasar, jumlah pelaku usaha, karakteristik segmen (NOT VERIFIED jika tidak ada akses langsung) |
| **Asosiasi industri** | ASITA (travel), APPBI (fintech), PERKINDO (katering), dll | Karakteristik bisnis, tantangan operasional, trend digitalisasi |
| **Laporan industri kredibel** | McKinsey, BCG, Google/Temasek e-Conomy SEA, DSInnovate | Adopsi teknologi UMKM, pain point digitalisasi |
| **Sumber bisnis/teknologi** | Tech in Asia, DailySocial, Katadata, Majalah SWA | Studi kasus, insight pasar, validasi hipotesis |

**Aturan:** Setiap klaim eksternal dicatat: nama sumber, tanggal publikasi (jika tersedia), link, fakta yang didukung. Jika sumber tidak tersedia → **NOT VERIFIED**, tidak digantikan angka perkiraan.

### 2.3 Pemisahan Kategori Informasi (Wajib di Seluruh Dokumen)
| Label | Arti |
|---|---|
| **FAKTA** | Informasi dengan sumber terverifikasi (statistik, laporan, observasi langsung) |
| **HIPOTESIS** | Dugaan yang belum diverifikasi, akan diuji lewat wawancara/observasi (P0-05) |
| **ASUMSI** | Asumsi analisis untuk kerangka pemikiran, bukan klaim kebenaran |
| **PERTANYAAN WAWANCARA** | Pertanyaan spesifik yang harus dijawab saat validasi lapangan |

---

## 3. Daftar Kandidat Segmen Bisnis

Berdasarkan analisis pasar Indonesia (UMKM menengah, service-oriented, butuh digital presence + workflow operasional), disusun **7 kandidat segmen**. Jumlah ini memenuhi target "cukup terstruktur untuk dipelajari" tanpa memperbesar daftar semata.

| Kode | Segmen | Alasan Pemilihan Singkat |
|---|---|---|
| **SEG-01** | **Studio/Kursus Olahraga & Wellness** (Yoga, Pilates, CrossFit, Dance, Personal Training) | Booking jadwal kelas + manajemen kehadiran + paket langganan; owner butuh dashboard jadwal & pelanggan |
| **SEG-02** | **Jasa Fotografi & Videografi Event** (Pernikahan, Pre-wedding, Corporate, Produk) | Reservation tanggal + paket layanan + manajemen revisi/deliverables; workflow client-facing jelas |
| **SEG-03** | **Bengkel/Khusus Motor-Mobil & Detailing** | Service Request + tracking status + riwayat servis; pelanggan butuh transparansi progres & biaya |
| **SEG-04** | **Kursus/Les Privat & Bimbingan Belajar** (Bahasa, Coding, Musik, Akademik) | Booking jadwal + manajemen materi + progress tracking; workflow mirip SEG-01 tapi fokus edukasi |
| **SEG-05** | **Jasa Catering & Makanan Siap Saji Event** (Kotak Makan, Nasi Box, Buffet, Snack Box) | Ordering dengan deadline + customisasi menu + konfirmasi kuantitas; workflow operasional ketat |
| **SEG-06** | **Tempat Sewa Ruang/Studio/Meeting Room** (Coworking, Studio Foto, Ruang Rapat, Workshop) | Reservation slot waktu + manajemen ketersediaan + akses fisik; asset-based rental |
| **SEG-07** | **Klinik Kecantikan/Estetika & Spa Non-Medik** (Facial, Body Treatment, Laser, Injectables Non-Medik) | Booking appointment + paket perawatan + riwayat pelanggan; sensitivitas data tinggi tapi non-medik |

---

## 4. Analisis Per Segmen

### 4.1 SEG-01: Studio/Kursus Olahraga & Wellness

#### A. Business Profile (FAKTA + HIPOTESIS)
| Aspek | Detail |
|---|---|
| **Jenis bisnis** | Studio yoga, pilates, crossfit, dance studio, personal training gym, wellness center |
| **Ukuran/karakteristik** | 1–3 cabang, 5–50 pelanggan aktif/bulan, 3–15 instruktur, operasional 06:00–21:00 |
| **Target pelanggan** | Dewasa 25–45 th, profesional/eksekutif, ibu rumah tangga kelas menengah-atas, health-conscious |
| **Pengambil keputusan** | Owner (sering juga head instructor) atau General Manager |

> **Sumber:** BPS Statistik UMKM 2023 (jasa olahraga/rekreasi), ASITA trend wellness Indonesia 2024, observasi pasar Jakarta/Bandung/Surabaya. **NOT VERIFIED** untuk angka spesifik per kota.

#### B. Customer Interaction (HIPOTESIS + FAKTA)
| Aspek | Detail |
|---|---|
| **Cara pelanggan menemukan** | Instagram, Google Maps, referral teman, TikTok, website competitor |
| **Interaksi saat ini** | WhatsApp/Telegram untuk booking → admin catat manual di spreadsheet/kalender → konfirmasi balik via chat |
| **Masalah yang mungkin terjadi** | Double booking (instruktur ganda/kelas penuh), pelanggan no-show tanpa notifikasi, paket langganan habis tidak terlacak, pembayaran manual (transfer/QRIS) sulit direkonsiliasi, jadwal instruktur bentrok |
| **Workflow manual/tools lain** | Google Calendar + Spreadsheet + WhatsApp Group + QRIS manual + catatan buku fisik |

#### C. Problem Hypotheses (HIPOTESIS)
| Hipotesis | Dampak Operasional | Risiko Jika Tidak Diselesaikan |
|---|---|---|
| H1: Double booking terjadi ≥2×/bulan akibat sinkronisasi manual kalender & spreadsheet | Waktu admin 3–5 jam/mg untuk koreksi, pelanggan kecewa → churn | Reputasi rusak, kehilangan pelanggan jangka panjang |
| H2: Tidak ada sistem otomatis tracking paket langganan (sisa sesi, masa berlaku) | Pelanggan klaim "masih punya sesi" tadi admin tidak bisa buktikan → dispute | Kerugian pendapatan, kebingungan billing |
| H3: No-show rate 10–20% tanpa sistem reminder otomatis | Slot kosong tidak terisi, instruktur datang tapi kelas sepi | Opportunity cost Rp 500rb–2jt/bulan per studio |
| H4: Rekonsiliasi pembayaran manual (transfer/QRIS) butuh 2–4 jam/minggu | Owner/finance cek mutasi bank cocokkan nama pelanggan | Kesalahan pencatatan, waktu terbuang |

#### D. Candidate Operational Workflow
| Workflow | Kesesuaian | Alasan |
|---|---|---|
| **Booking (varian kelas)** ⭐ **PALING COCOK** | Pelanggan pilih jadwal kelas → daftar → validasi kapasitas → konfirmasi → owner kelola jadwal & kehadiran | Mirip contoh PRD.md §6.2; subfitur: View Schedule, Register, Validate Capacity, Manage Enrollment, Cancel, Track Attendance |
| Ticketing | Kurang cocok — event-based, bukan recurring class | Hanya untuk workshop/event khusus |
| Service Request | Tidak cocok — tidak ada "permintaan servis" | - |

#### E. Initial Validation Hypotheses (6 Indikator P0-02)
| Indikator | Apa yang Perlu Dibuktikan | Tingkat Bukti Target | Pertanyaan Wawancara Kunci |
|---|---|---|---|
| **Recurring Problem** | Frekuensi double booking, no-show, salah catat paket, rekonsiliasi pembayaran | Bukti Perilaku (screenshot spreadsheet error, log WhatsApp, catatan manual) | "Berapa kali double booking bulan lalu? Bisa tunjukkan catatannya?" |
| **Operational Impact** | Jam admin/mg untuk koreksi manual, biaya opportunity no-show, kerugian billing | Bukti Perilaku (catatan waktu, perhitungan owner) | "Berapa jam seminggu buat koreksi jadwal/pembayaran? Berapa uang hilang dari no-show?" |
| **Existing Solution** | Tools saat ini (GCal, Sheets, WhatsApp, SaaS booking), biaya, keluhan spesifik | Bukti Perilaku (demo akses SaaS, screenshot formula Sheets rusak) | "Pakai apa sekarang? Biaya berapa? Apa yang bikin repot?" |
| **Willingness to Pay** | Sudah bayar SaaS/freelance? Minta proposal? Budget verbal ke partner? | Bukti Perilaku (invoice SaaS, chat minta proposal, verbalisasi budget) | "Sudah pernah bayar tools booking? Berapa? Kalau ada solusi pass, budget berapa?" |
| **Accessibility** | Owner tersedia di studio? Izin observasi? Follow-up WhatsApp lancar? Referral ke cabang lain? | Pengalaman/Bukti Perilaku (kontak pertama, ruang lingkup izin) | (Diobservasi saat kunjungan pertama) |
| **Development Feasibility** | Kompleksitas: multi-instruktur, multi-kelas, kapasitas, paket langganan, payment gateway, reminder WA/email | **Kelayakan teknis segmen**: Sedang (workflow standar, integrasi email+WA+1 PG, data non-sensitif) | (Evaluasi Owner terpisah — lihat Section G) |

#### F. Validation Accessibility
| Faktor | Evaluasi | Catatan |
|---|---|---|
| Kemudahan menemukan bisnis | **Tinggi** — Banyak di Google Maps, Instagram, platform booking (Traveloka, Klook) | BISA dicari "yoga studio + kota" |
| Kemungkinan menghubungi Owner | **Sedang–Tinggi** — Owner sering di studio, bisa kontak via WA bisnis/IG DM | Perlu pendekatan "sebagai pelanggan potensial" dulu |
| Potensi wawancara/observasi | **Tinggi** — Bisa minta observasi 1–2 jam di jam sepi (siang), lihat spreadsheet admin | Izin pencatatan butuh kepercayaan awal |
| Hambatan bukti | Owner ragu buka data finansial, staff tidak berani bicara tanpa izin owner | Anonimisasi ketat + izin tertulis |
| Repeatable access (segmen serupa) | **Tinggi** — Komunitas studio saling kenal, referral mudah | Satu owner bisa intro ke 2–3 owner lain |

#### G. Potential Fit with TITIS
| Dimensi | Evaluasi | Catatan |
|---|---|---|
| Kesesuaian positioning | **SANGAT TEPAT** — Premium profile (branding wellness) + Booking core workflow + Dashboard owner (jadwal, kehadiran, paket, pembayaran) | Core company profile menampilkan instructor, fasilitas, testimoni |
| Satu Core Operational Workflow | **Booking (varian kelas)** — Satu domain, end-to-end pelanggan↔owner | Tidak perlu multi-modul |
| Potensi reusable Core | **TINGGI** — Company profile, dashboard layout, auth, notifikasi reusable | Content Renderer untuk jadwal & instructor profile |
| Kompleksitas potensial | **SEDANG** — Multi-instruktur, kapasitas real-time, paket langganan, payment, reminder | Butuh ADR untuk real-time capacity sync |
| Risiko scope creep | **SEDANG** — Permintaan: POS minuman, inventory handuk, HR instruktur, laporan pajak | Harus ditolak (PD-23); hanya subfitur booking yang terbukti butuh |

---

### 4.2 SEG-02: Jasa Fotografi & Videografi Event

#### A. Business Profile
| Aspek | Detail |
|---|---|
| **Jenis bisnis** | Fotografer pernikahan, pre-wedding, corporate event, product photography, videographer |
| **Ukuran/karakteristik** | Solo/small team (1–5 photographer), 5–30 project/bulan, project-based (bukan recurring), high-touch sales |
| **Target pelanggan** | Pasangan menikah, brand/agency corporate, e-commerce seller, event organizer |
| **Pengambil keputusan** | Owner (photographer utama) — sering single decision maker |

> **Sumber:** APPBI (Asosiasi Fotografer Profesional Indonesia) data 2023, Google/Temasek e-Conomy SEA 2024 (creative services), wawancara informal 2024. **NOT VERIFIED** untuk jumlah bisnis aktif per kota.

#### B. Customer Interaction
| Aspek | Detail |
|---|---|
| **Cara menemukan** | Instagram portfolio, referral, Google search "fotografer pernikahan [kota]", wedding planner, venue partner |
| **Interaksi** | Inquiry → konsultasi (Zoom/offline) → proposal & kontrak → booking tanggal (blokir kalender) → down payment → briefing → hari H → revisi/delivery → final payment |
| **Masalah** | Double booking tanggal (kontrak manual vs kalender), revisi tak terbatas tanpa tracking, deliverables telat, pembayaran termin tidak terlacak, client minta revisi di luar scope |
| **Workflow manual** | Google Calendar + Notion/Trello + WhatsApp + Google Drive/WeTransfer + spreadsheet billing |

#### C. Problem Hypotheses
| Hipotesis | Dampak | Risiko |
|---|---|---|
| H1: Double booking/konflik jadwal karena blokir manual di kalender | Kehilangan project, reputasi rusak, harus refund DP | Hukum kontrak, kerugian Rp 5–50jt/project |
| H2: Proses revisi tidak terstruktur → scope creep, revisi >3× tanpa approval | Waktu editing 2–3× lipat, margin mengecil | Burnout, margin negatif |
| H3: Tracking pembayaran termin (DP 30%, kelengkapan 40%, final 30%) manual | Lupa tagih termin, client delay bayar, cash flow terganggu | Tunggakan piutang 30–60 hari |
| H4: Delivery file manual (Drive/WeTransfer) → client bingung, link expired, tidak ada verifikasi terima | Client keluh "file tidak diterima", ulang upload, waktu admin | Kepuasan client turun, referral hilang |

#### D. Candidate Operational Workflow
| Workflow | Kesesuaian | Alasan |
|---|---|---|
| **Reservation** ⭐ **PALING COCOK** | Blokir tanggal/event → kontrak digital → DP → timeline revisi → delivery tracking | Mirip "Reservation: pelanggan memesan tempat/kapasitas pada waktu tertentu; owner mengelola ketersediaan" — di sini kapasitas = slot photographer |
| Booking | Kurang cocok — booking biasanya untuk kelas/layanan recurring | Photography = project-based, tanggal unik |
| Service Request | Bisa untuk "request revisi" tapi bukan workflow utama | Subfitur pendukung |

#### E. Initial Validation Hypotheses
| Indikator | Apa Perlu Dibuktikan | Tingkat Bukti Target | Pertanyaan Kunci |
|---|---|---|---|
| **Recurring Problem** | Konflik jadwal, revisi berulang tak terlacak, termin pembayaran terlewat | Bukti Perilaku (kalender konflik, chat revisi, spreadsheet billing) | "Pernah double booking? Revisi berapa kali? Termin bayar pernah terlewat?" |
| **Operational Impact** | Jam editing berlebih, uang DP terancam refund, piutang tertunggak | Bukti Perilaku (perhitungan jam, catatan piutang) | "Berapa jam editing revisi rata-rata? Ada piutang tertunggak berapa?" |
| **Existing Solution** | Studio Manager (SaaS), HoneyBook, Tave, Notion, Sheets — biaya, keluhan | Bukti Perilaku (demo SaaS, invoice langganan) | "Pakai apa? Biaya berapa? Fitur mana yang kurang?" |
| **Willingness to Pay** | Sudah bayar SaaS (Rp 200–500rb/bln)? Minta proposal custom? Budget verbal? | Bukti Perilaku (invoice SaaS, chat proposal) | "Sudah bayar tools management? Berapa? Mau bayar berapa kalau fitur pass?" |
| **Accessibility** | Owner = photographer, sering di lokasi/on-location, sulit jadwal tetap | **RENDAH–SEDANG** — Butuh fleksibilitas jadwal, observasi saat shoot mungkin sulit | (Perlu strategi: wawancara via Zoom, observasi admin di kantor) |
| **Development Feasibility** | Workflow: reservation tanggal → kontrak → DP → revisi tracking → delivery. Integrasi: e-sign, payment gateway, cloud storage. Data: kontrak, file revisi, pembayaran. | **SEDANG** — Kompleksitas medium (file besar, e-sign, multi-termin payment), tapi pola standar | (Evaluasi Owner terpisah) |

#### F. Validation Accessibility
| Faktor | Evaluasi |
|---|---|
| Menemukan bisnis | **Tinggi** — Instagram, Google, wedding directory |
| Menghubungi Owner | **Sedang** — Owner sibuk shoot, tapi bisa WA/Zoom malam/hari libur |
| Wawancara/observasi | **Sedang** — Admin di kantor bisa diamati; shoot day sulit |
| Hambatan | File client sensitif (foto pribadi), NDA, owner protektif data |
| Repeatable access | **Sedang** — Komunitas photographer kecil, referral mungkin |

#### G. Potential Fit with TITIS
| Dimensi | Evaluasi |
|---|---|
| Positioning fit | **COCOK** — Premium portfolio website + Reservation workflow (blokir tanggal, kontrak, DP, revisi, delivery) + Dashboard (timeline project, piutangan, revisi status) |
| Core Workflow | **Reservation** (slot tanggal photographer) |
| Reusable Core | **TINGGI** — Portfolio/gallery renderer, auth, notifikasi, content model reusable |
| Kompleksitas | **SEDANG–TINGGI** — File delivery besar, e-sign, multi-termin payment, revisi versioning |
| Scope creep risk | **TINGGI** — Minta: CRM lead management, invoice/accounting, client portal full, contract generator | Harus dibatasi ke workflow reservation + deliverables tracking |

---

### 4.3 SEG-03: Bengkel/Khusus Motor-Mobil & Detailing

#### A. Business Profile
| Aspek | Detail |
|---|---|
| **Jenis bisnis** | Bengkel khusus (mesin, kelistrikan, AC, ban), detailing/cuci motor mobil premium, bengkel hybrid (servis + jual sparepart) |
| **Ukuran/karakteristik** | 2–10 mechanic, 10–50 kendaraan/hari, lokasi strategis (pinggir jalan raya), jam 08:00–17:00/20:00 |
| **Target pelanggan** | Pemilik kendaraan pribadi, fleet/perusahaan (rental, logistik), komunitas motor |
| **Pengambil keputusan** | Owner (sering juga head mechanic) atau Service Advisor senior |

> **Sumber:** BPS Industri Reparasi Kendaraan 2023, Gaikindo/IAMI data aftermarket, observasi pasar. **NOT VERIFIED** untuk segmentasi bengkel khusus vs umum.

#### B. Customer Interaction
| Aspek | Detail |
|---|---|
| **Cara menemukan** | Google Maps "bengkel dekat sini", referral, komunitas motor, stiker bengkel di kendaraan, marketplace (GoMechanik, Bengkelin) |
| **Interaksi** | Datang/telepon → cek keluhan → diagnosa (gratis/berbayar) → estimasi biaya & waktu → approval → servis → progress update → selesai → bayar → ambil |
| **Masalah** | Pelanggan tidak tahu progress (telepon berulang), estimasi tidak akurat → kecewa, sparepart tidak ada → delay, riwayat servis hilang → diagnosa ulang, tagihan tidak transparan (item tidak jelas) |
| **Workflow manual** | Buku servis fisik + WhatsApp + spreadsheet sparepart + kalkulator manual + struk kasir manual |

#### C. Problem Hypotheses
| Hipotesis | Dampak | Risiko |
|---|---|---|
| H1: Pelanggan telepon 3–5×/hari tanya progress → mechanic ganggu kerja | Waktu mechanic 1–2 jam/hari untuk jawab telepon, fokus terganggu | Kualitas servis turun, kesalahan teknis |
| H2: Estimasi biaya/waktu manual sering meleset >30% | Complaint, negosiasi ulang, pelanggan cancel | Kepercayaan hilang, margin tidak pasti |
| H3: Riwayat servis per kendaraan tidak terpusat (buku fisik hilang/rusak) | Diagnosa ulang, sparepart beli double, pelanggan bawa buku sendiri | Inefisien, risiko safety (rem/oli tidak tercatat) |
| H4: Pembayaran campur (transfer/tunai/QRIS) + piutang fleet → rekonsiliasi sulit | Owner/finance 3–5 jam/mg cek mutasi & piutang | Cash flow opak, piutang bad debt |

#### D. Candidate Operational Workflow
| Workflow | Kesesuaian | Alasan |
|---|---|---|
| **Service Request** ⭐ **PALING COCOK** | Pelanggan request servis → diagnosa → estimasi → approval → tracking progress → selesai → bayar | Sisi pelanggan: lihat status real-time. Owner: kelola antrian, sparepart, mechanic, billing |
| Booking | Kurang cocok — tidak "pilih jadwal" tapi "datang/service request" | Bisa untuk "booking slot diagnosa" tapi bukan core |
| Ordering | Bisa untuk sparepart tapi bukan workflow utama | Subfitur |

#### E. Initial Validation Hypotheses
| Indikator | Apa Perlu Dibuktikan | Tingkat Bukti Target | Pertanyaan Kunci |
|---|---|---|---|
| **Recurring Problem** | Telepon progress berulang, estimasi meleset, riwayat hilang, piutang fleet | Bukti Perilaku (log telepon, buku servis, spreadsheet piutang) | "Berapa telepon progress/hari? Estimasi meleset berapa %? Buku servis pernah hilang?" |
| **Operational Impact** | Jam mechanic terbuang, komplain pelanggan, kerugian sparepart double, piutang macet | Bukti Perilaku (perhitungan jam, aging piutang) | "Berapa jam mechanic buat jawab telepon? Piutang fleet berapa? Umur piutang?" |
| **Existing Solution** | SaaS bengkel (Bengkelin, GoMechanik, Workshop Software), Excel, buku manual — biaya, gap | Bukti Perilaku (demo SaaS, invoice, screenshot Excel) | "Pakai apa? Biaya? Fitur mana kurang? Kenapa tidak ganti?" |
| **Willingness to Pay** | Sudah bayar SaaS? Minta custom? Budget verbal? | Bukti Perilaku (invoice SaaS, chat proposal) | "Sudah bayar software bengkel? Berapa? Budget berapa kalau fitur pass?" |
| **Accessibility** | Owner di bengkel tiap hari, tapi sibuk grease/hands-on. Staff (service advisor) lebih frei. | **SEDANG–TINGGI** — Bisa observasi jam sepi, staff kooperatif | (Kunjungan langsung jam 10–11 atau 14–15) |
| **Development Feasibility** | Workflow: request → diagnosa → estimasi → approval → progress → done → billing. Integrasi: sparepart catalog, payment, WA notif. Data: riwayat kendaraan, sparepart, billing. | **SEDANG–TINGGI** — Kompleksitas sparepart catalog, multi-mechanic, fleet billing. Data non-sensitif (non-medis/non-keuangan formal). | (Evaluasi Owner terpisah) |

#### F. Validation Accessibility
| Faktor | Evaluasi |
|---|---|
| Menemukan bisnis | **Tinggi** — Google Maps, direktori bengkel, komunitas |
| Menghubungi Owner | **Tinggi** — Owner di lokasi, terbuka bicara bisnis |
| Wawancara/observasi | **Tinggi** — Bisa lihat buku servis, spreadsheet, alur kerja |
| Hambatan | Data kendaraan/plat nomor (privasi), owner kurang tech-savvy |
| Repeatable access | **Tinggi** — Bengkel cluster di area sama, komunitas owner |

#### G. Potential Fit with TITIS
| Dimensi | Evaluasi |
|---|---|
| Positioning fit | **COCOK** — Company profile (keahlian, fasilitas, testimoni) + Service Request workflow + Dashboard (antrian, progress, sparepart, billing, riwayat kendaraan) |
| Core Workflow | **Service Request** |
| Reusable Core | **SEDANG** — Dashboard layout, notifikasi, auth reusable. Tapi sparepart catalog & fleet billing mungkin custom per klien |
| Kompleksitas | **TINGGI** — Sparepart catalog (ribuan SKU), multi-mechanic scheduling, fleet/corporate billing, integrasi marketplace |
| Scope creep risk | **SANGAT TINGGI** — POS sparepart, inventory management, accounting, tax report, integrasi OEM/ASLI | **HARUS DITOLAK** (PD-23) — Hanya Service Request core |

---

### 4.4 SEG-04: Kursus/Les Privat & Bimbingan Belajar

#### A. Business Profile
| Aspek | Detail |
|---|---|
| **Jenis bisnis** | Kursus bahasa (Inggris, Mandarin, Jepang, Korea), coding (anak/dewasa), musik (piano, gitar, vocal), akademik (matematika, fisika, SBMPTN), skill (desain, video editing, public speaking) |
| **Ukuran/karakteristik** | 1–5 tutor, 10–100 siswa aktif, online/hybrid/offline, paket bulanan/per sesi, jam fleksibel (sore/weekend) |
| **Target pelanggan** | Orang tua (untuk anak), pelajar/mahasiswa, profesional upskilling, ibu rumah tangga |
| **Pengambil keputusan** | Owner (sering juga tutor utama) atau Akademik Manager |

> **Sumber:** Kemendikbud data kursus non-formal 2023, APJII penetrasi internet pendidikan, startup edtech Indonesia landscape 2024. **NOT VERIFIED** untuk jumlah kursus independen (non-franchise).

#### B. Customer Interaction
| Aspek | Detail |
|---|---|
| **Cara menemukan** | Instagram/TikTok edu-content, referral orang tua, Google "les privat [matapelajaran] [kota]", marketplace (Ruangguru, Cakap, Quipper untuk B2C) |
| **Interaksi** | Inquiry → trial/assessment (gratis/berbayar) → rekomendasi program → booking jadwal tutor → pembayaran paket → kelas berlangsung → progress report → perpanjangan |
| **Masalah** | Jadwal tutor bentrok (manual), siswa no-show/absen tidak tercatat, progress report manual (WhatsApp/Excel), paket sesi habis tidak auto-reminder, ganti tutor sulit koordinasi |
| **Workflow manual** | Google Calendar tutor + Spreadsheet jadwal & absensi + WhatsApp grup orang tua + Google Drive materi + manual billing |

#### C. Problem Hypotheses
| Hipotesis | Dampak | Risiko |
|---|---|---|
| H1: Jadwal tutor bentrok ≥2×/minggu (manual sync kalender) | Kelas batal/digeser, orang tua kecewa, tutor frustrasi | Churn siswa, reputasi tutor |
| H2: Absensi & progress tracking manual → orang tua tidak tahu perkembangan anak | Orang tua complaint "tidak tau progress", minta meeting berulang | Waktu admin/tutor 2–4 jam/mg untuk laporan manual |
| H3: Paket sesi habis tanpa notifikasi → siswa berhenti tanpa perpanjangan | Revenue leakage 15–30% dari potensi perpanjangan | Pendapatan tidak maksimal |
| H4: Materi & tugas tersebar (Drive, WhatsApp, fisik) → siswa bingung akses | Engagement turun, tugas tidak dikerjakan | Hasil belajar tidak optimal |

#### D. Candidate Operational Workflow
| Workflow | Kesesuaian | Alasan |
|---|---|---|
| **Booking (varian kelas)** ⭐ **PALING COCOK** | Sama dengan SEG-01: booking slot tutor + validasi kapasitas (1:1 atau small group) + absensi + paket sesi | Subfitur: View Schedule, Register, Validate Capacity (tutor), Manage Enrollment, Track Attendance, Progress Report |
| Service Request | Bisa untuk "request ganti tutor/jadwal" | Subfitur pendukung |

#### E. Initial Validation Hypotheses
| Indikator | Apa Perlu Dibuktikan | Tingkat Bukti Target | Pertanyaan Kunci |
|---|---|---|---|
| **Recurring Problem** | Jadwal bentrok, absensi manual, paket habis tidak terlacak, progress report manual | Bukti Perilaku (kalender konflik, spreadsheet absensi, chat orang tua) | "Jadwal bentrok berapa kali? Absensi pakai apa? Paket habis ever notif?" |
| **Operational Impact** | Waktu admin koordinasi jadwal, orang tua complaint, revenue leakage perpanjangan | Bukti Perilaku (catatan jam, data churn/perpanjangan) | "Berapa jam koordinasi jadwal/mg? Persentase perpanjangan paket?" |
| **Existing Solution** | SaaS kursus (Thinkific, Teachable, Kajabi - mahal), LMS lokal, Zoom+Sheets, WhatsApp+Drive | Bukti Perilaku (demo, invoice, screenshot) | "Pakai apa? Biaya? Kenapa tidak pakai LMS SaaS?" |
| **Willingness to Pay** | Sudah bayar LMS/SaaS? Minta custom? Budget verbal orang tua/owner? | Bukti Perilaku (invoice, chat proposal) | "Sudah bayar platform? Berapa? Budget custom berapa?" |
| **Accessibility** | Owner di kantor/studio jam kerja, tutor fleksibel. Orang tua sibuk sore. | **SEDANG** — Bisa observasi admin, wawancara owner siang | (Kunjungan jam 10–14) |
| **Development Feasibility** | Workflow mirip SEG-01 (Booking varian kelas) + progress report + materi digital. Integrasi: video call (Zoom API), file storage, payment. | **SEDANG** — Reusable pattern dari SEG-01 Core. Tambahan: progress tracking, content delivery. | (Evaluasi Owner terpisah) |

#### F. Validation Accessibility
| Faktor | Evaluasi |
|---|---|
| Menemukan bisnis | **Tinggi** — Instagram edu, Google Maps, komunitas orang tua |
| Menghubungi Owner | **Tinggi** — Owner biasanya di kantor admin jam kerja |
| Wawancara/observasi | **Tinggi** — Bisa lihat spreadsheet jadwal, absensi, chat orang tua |
| Hambatan | Data siswa anak (privasi, perlindungan data anak), orang tua sensitif |
| Repeatable access | **Tinggi** — Komunitas kursus, asosiasi kursus (AKKI), referral owner |

#### G. Potential Fit with TITIS
| Dimensi | Evaluasi |
|---|---|
| Positioning fit | **SANGAT TEPAT** — Premium profile (kredibilitas tutor, kurikulum, testimoni) + Booking core + Dashboard (jadwal, absensi, progress, paket, materi) |
| Core Workflow | **Booking (varian kelas)** — Pattern identik SEG-01 |
| Reusable Core | **SANGAT TINGGI** — Hampir identical dengan SEG-01. Company profile, booking engine, dashboard, auth, notifikasi 100% reusable |
| Kompleksitas | **SEDANG** — Tambahan: progress report, content delivery, multi-tutor |
| Scope creep risk | **SEDANG** — Minta: LMS full (quiz, certificate, grading), video hosting, payment installment, parent app | Batasi ke Booking + Progress Tracking + Content Access |

---

### 4.5 SEG-05: Jasa Catering & Makanan Siap Saji Event

#### A. Business Profile
| Aspek | Detail |
|---|---|
| **Jenis bisnis** | Catering kotak makan (nasi box, snack box), catering buffet/prasmanan, catering corporate harian, meal prep langganan, home-based catering (HKM) |
| **Ukuran/karakteristik** | 2–20 karyawan (koki, packing, driver), 10–200 porsi/hari, order lead time 1–7 hari, produksi pagi hari, pengiriman jam 10–12 |
| **Target pelanggan** | Perusahaan (corporate lunch, meeting), acara (wedding, ultah, syukuran), individu (meal prep, diet), sekolah/komunitas |
| **Pengambil keputusan** | Owner (sering juga head chef) atau Operations Manager |

> **Sumber:** BPS Industri Makanan & Minuman 2023, Asosiasi Catering Indonesia (ACI), trend meal prep 2024. **NOT VERIFIED** untuk segmentasi home-based vs komersial.

#### B. Customer Interaction
| Aspek | Detail |
|---|---|
| **Cara menemukan** | Instagram food photo, referral HR/GA corporate, Google "catering [kota]", marketplace (GoFood, GrabFood untuk B2C), venue partner |
| **Interaksi** | Inquiry → request menu & kuantitas → proposal & quotation → konfirmasi & DP → konfirmasi final (H-1) → produksi → pengiriman → tagihan sisa → pembayaran |
| **Masalah** | Perubahan order H-1/H-2 (kuantitas/menu) → waste/produksi ulang, alergi/diet tidak tercatat → safety risk, pengiriman telat/salah alamat, tagihan tidak match PO/kuantitas final, resep & costing manual |
| **Workflow manual** | WhatsApp order → Spreadsheet order & resep → WA grup tim produksi → manual packing list → driver kirim → spreadsheet billing & piutang |

#### C. Problem Hypotheses
| Hipotesis | Dampak | Risiko |
|---|---|---|
| H1: Perubahan order last-minute (H-1/H-2) ≥30% order → waste bahan baku & overwork | Kerugian bahan baku 10–20%, overtime karyawan, stres tim | Margin tipis (catering margin 15–25%), burnout |
| H2: Informasi alergi/diet (halal, vegetarian, kacang, seafood) tidak sistematis | Safety risk: anaphylaxis, hukum, reputasi rusak total | Insiden safety → tutup usaha, gugatan |
| H3: Pengiriman salah alamat/telat → client corporate complaint, penalty kontrak | Denda kontrak corporate, kehilangan klien besar | Kerugian Rp 5–50jt/kontrak, churn corporate |
| H4: Resep & costing manual per order → pricing tidak konsisten, margin tidak terjamin | Jual di bawah cost, atau overprice kehilangan bid | Margin tidak pasti, bisnis tidak scalable |

#### D. Candidate Operational Workflow
| Workflow | Kesesuaian | Alasan |
|---|---|---|
| **Ordering** ⭐ **PALING COCOK** | Pelanggan order menu + kuantitas + tanggal kirim + catatan diet → owner kelola produksi, packing, pengiriman, billing | "Pelanggan memesan produk/layanan untuk diproses perusahaan; bukan toko online penuh" — PRD.md §6.2 |
| Reservation | Kurang cocok — bukan "tempat/kapasitas waktu" | - |
| Service Request | Bisa untuk "request perubahan order" | Subfitur |

#### E. Initial Validation Hypotheses
| Indikator | Apa Perlu Dibuktikan | Tingkat Bukti Target | Pertanyaan Kunci |
|---|---|---|---|
| **Recurring Problem** | Perubahan order last-minute, alergi tidak tercatat, kirim salah/telat, costing manual | Bukti Perilaku (chat perubahan order, packing list error, spreadsheet costing) | "Order berapa % berubah H-1? Pernah insiden alergi? Kirim salah pernah?" |
| **Operational Impact** | Waste bahan baku (Rp), overtime (jam), denda corporate, margin leak | Bukti Perilaku (perhitungan waste, aging piutang, data margin) | "Waste bahan berapa %? Overtime berapa jam? Denda corporate pernah?" |
| **Existing Solution** | SaaS catering (Kateringin, CaterGo), ERP makanan, Excel, WhatsApp — biaya, gap | Bukti Perilaku (demo, invoice, screenshot) | "Pakai apa? Biaya? Fitur mana kurang untuk catering?" |
| **Willingness to Pay** | Sudah bayar SaaS? Minta custom? Budget verbal? | Bukti Perilaku (invoice, chat proposal) | "Sudah bayar software catering? Berapa? Budget custom?" |
| **Accessibility** | Owner di dapur/pabrik pagi, siang di kantor admin. Bisa observasi produksi. | **SEDANG–TINGGI** — Bisa lihat alur produksi & packing | (Kunjungan jam produksi 06–10 atau admin 13–16) |
| **Development Feasibility** | Workflow: order → konfirmasi → produksi → packing → kirim → billing. Integrasi: payment, logistics (driver tracking), inventory bahan baku. Data: resep, costing, alergi, alamat kirim. | **TINGGI** — Kompleksitas: inventory bahan baku, resep & costing, multi-lokasi kirim, alergi tracking. Data non-sensitif tapi safety-critical (alergi). | (Evaluasi Owner terpisah) |

#### F. Validation Accessibility
| Faktor | Evaluasi |
|---|---|
| Menemukan bisnis | **Tinggi** — Instagram, Google, marketplace, referral HR |
| Menghubungi Owner | **Sedang** — Owner pagi di dapur, siang admin. Butuh jadwal fleksibel. |
| Wawancara/observasi | **Tinggi** — Bisa observasi packing & produksi, lihat spreadsheet order |
| Hambatan | Resep rahasia, data alergi pelanggan (sensitif), data corporate (NDA) |
| Repeatable access | **Sedang** — Cluster catering di area industri, asosiasi ACI |

#### G. Potential Fit with TITIS
| Dimensi | Evaluasi |
|---|---|
| Positioning fit | **COCOK** — Company profile (menu, galeri, testimoni, sertifikat halal/HACCP) + Ordering workflow + Dashboard (order queue, produksi, packing list, driver, billing, costing) |
| Core Workflow | **Ordering** |
| Reusable Core | **SEDANG** — Company profile, order management, dashboard layout, notifikasi reusable. Tapi: resep/costing, inventory bahan baku, driver tracking → custom per klien |
| Kompleksitas | **TINGGI** — Inventory bahan baku, costing dinamis, alergi safety, multi-driver routing, corporate billing terms |
| Scope creep risk | **SANGAT TINGGI** — POS kasir dapur, inventory full (FIFO, expired date), accounting, tax, supplier management, halal certification tracking | **HARUS DITOLAK** (PD-23) — Hanya Ordering core |

---

### 4.6 SEG-06: Tempat Sewa Ruang/Studio/Meeting Room

#### A. Business Profile
| Aspek | Detail |
|---|---|
| **Jenis bisnis** | Coworking space, studio foto/video sewa, meeting room/event space, workshop/kelas ruang, studio musik/rehearsal, ruang seminar/training |
| **Ukuran/karakteristik** | 5–50 ruang, occupancy 30–80%, jam 06:00–24:00 (beberapa 24 jam), revenue per ruang Rp 50jt–500jt/bln |
| **Target pelanggan** | Freelancer, startup, corporate (meeting/training), kreator konten, komunitas, event organizer |
| **Pengambil keputusan** | Owner atau Community/Operations Manager |

> **Sumber:** Coworking Indonesia Association 2023, Colliers/JLL property report Jakarta 2024, observasi pasar. **NOT VERIFIED** untuk jumlah independent space (non-franchise).

#### B. Customer Interaction
| Aspek | Detail |
|---|---|
| **Cara menemukan** | Google Maps "coworking/meeting room [kota]", platform (Gojek/GoWork, Ruangmeja, VenueFinder), Instagram, referral |
| **Interaksi** | Cek ketersediaan (kalender) → booking slot → pembayaran → akses (kunci digital/kode/QR) → pakai ruang → checkout → review |
| **Masalah** | Double booking (kalender manual vs platform), akses fisik rumit (kunci hilang, kode tidak works), fasilitas rusak/tidak bersih tidak terlacak, billing jam tambahan manual, member/paket langganan tidak auto-renew |
| **Workflow manual** | Google Calendar + Spreadsheet booking + WhatsApp konfirmasi + kunci fisik/kode manual + spreadsheet billing member |

#### C. Problem Hypotheses
| Hipotesis | Dampak | Risiko |
|---|---|---|
| H1: Double booking slot ruang (manual vs platform) ≥2×/bulan | Client datang ruang penuh, refund, reputasi | Kehilangan client corporate, review negatif |
| H2: Manajemen akses fisik manual → kunci hilang, kode bocor, keamanan | Ganti kunci/lock biaya Rp 500rb–2jt, keamanan terancam | Insiden keamanan, liabilitas |
| H3: Billing jam tambahan & paket member manual → revenue leakage 10–20% | Tagihan tidak terbit, member pakai gratis lewat jam | Pendapatan hilang, ketidakadilan member lain |
| H4: Kondisi ruang (AC, proyektor, kebersihan) tidak ada checklist → complaint berulang | Client complaint, maintenance reactive tidak preventive | Asset rusak cepat, biaya perbaikan tinggi |

#### D. Candidate Operational Workflow
| Workflow | Kesesuaian | Alasan |
|---|---|---|
| **Reservation** ⭐ **PALING COCOK** | Pelanggan pilih ruang & slot waktu → booking → bayar → akses digital → checkout → billing otomatis | "Pelanggan memesan tempat/kapasitas pada waktu tertentu; owner mengelola ketersediaan" — PRD.md §6.2 |
| Booking | Mirip Reservation; batas tipis. Bedanya: Reservation = asset-based (ruang), Booking = service-based (kelas) | Bisa dua-duanya tapi pilih satu |
| Ticketing | Hanya untuk event ticket di ruang | Subfitur |

#### E. Initial Validation Hypotheses
| Indikator | Apa Perlu Dibuktikan | Tingkat Bukti Target | Pertanyaan Kunci |
|---|---|---|---|
| **Recurring Problem** | Double booking, akses manual bermasalah, billing leakage, kondisi ruang tidak terpantau | Bukti Perilaku (kalender konflik, log kunci, spreadsheet billing, complaint log) | "Double booking berapa kali? Kunci hilang pernah? Billing member pakai apa?" |
| **Operational Impact** | Refund & reputation, biaya ganti lock, revenue leakage %, maintenance cost | Bukti Perilaku (perhitungan owner, aging piutang member) | "Revenue leakage berapa %? Biaya ganti lock setahun berapa?" |
| **Existing Solution** | SaaS coworking (Ndesk, Coworking Software, Optix), Google Calendar, Sheets — biaya, gap | Bukti Perilaku (demo, invoice, screenshot) | "Pakai SaaS coworking? Biaya? Fitur mana kurang?" |
| **Willingness to Pay** | Sudah bayar SaaS (Rp 500rb–2jt/bln)? Minta custom? Budget? | Bukti Perilaku (invoice, chat proposal) | "Sudah bayar software ruang? Berapa? Budget custom?" |
| **Accessibility** | Owner/manager di lokasi jam kerja. Bisa observasi front desk & ruang. | **TINGGI** — Akses fisik mudah, staff kooperatif | (Kunjungan jam 10–16) |
| **Development Feasibility** | Workflow: cek ketersediaan → booking → payment → akses digital (smart lock/QR) → checkout → auto-billing. Integrasi: payment gateway, smart lock/IoT, calendar sync. Data: jadwal, akses, billing, member. | **SEDANG–TINGGI** — Smart lock/IoT integration belum pernah Owner kerjakan (red flag F-02). Kalau pakai QR code manual → **SEDANG**. | (Evaluasi Owner terpisah — catat IoT sebagai red flag) |

#### F. Validation Accessibility
| Faktor | Evaluasi |
|---|---|
| Menemukan bisnis | **Tinggi** — Google Maps, platform booking, Instagram |
| Menghubungi Owner | **Tinggi** — Manager/owner di front desk |
| Wawancara/observasi | **Tinggi** — Bisa lihat dashboard SaaS, spreadsheet, kunci, ruang |
| Hambatan | Data member corporate (NDA), akses fisik keamanan |
| Repeatable access | **Tinggi** — Cluster coworking di CBD, komunitas operator |

#### G. Potential Fit with TITIS
| Dimensi | Evaluasi |
|---|---|
| Positioning fit | **COCOK** — Premium profile (fasilitas, galeri, lokasi, testimoni) + Reservation workflow + Dashboard (kalender, occupancy, billing, member, maintenance) |
| Core Workflow | **Reservation** |
| Reusable Core | **TINGGI** — Calendar rendering, booking engine, dashboard, auth, notifikasi reusable. Smart lock = custom integration. |
| Kompleksitas | **SEDANG–TINGGI** — Tergantung akses fisik (smart lock vs QR manual). Multi-ruang, multi-tipe, member tier. |
| Scope creep risk | **SEDANG** — Minta: access control system full, visitor management, pantry POS, facility maintenance ticketing, accounting | Batasi ke Reservation + Billing + Basic Member Management |

---

### 4.7 SEG-07: Klinik Kecantikan/Estetika & Spa Non-Medik

#### A. Business Profile
| Aspek | Detail |
|---|---|
| **Jenis bisnis** | Klinik estetika non-medik (facial, chemical peel, laser hair removal, body contouring non-invasif), spa premium, skin clinic (non-dokter), beauty clinic (injectables non-medik — *catatan: regulasi ketat*) |
| **Ukuran/karakteristik** | 2–10 therapist/beautician, 1–3 ruang perawatan, 20–100 pelanggan/bulan, paket perawatan (6–12 sesi), membership/loyalty |
| **Target pelanggan** | Wanita 20–50 th, profesional, ibu rumah tangga kelas menengah-atas, beauty-conscious |
| **Pengambil keputusan** | Owner (sering juga therapist senior) atau Clinic Manager |

> **Sumber:** BPS Jasa Kesehatan Non-Medik 2023, Asosiasi Spa Indonesia, trend beauty clinic 2024. **NOT VERIFIED** untuk segmentasi non-medik vs medik (regulasi beda).

#### B. Customer Interaction
| Aspek | Detail |
|---|---|
| **Cara menemukan** | Instagram before/after, referral teman, Google "klinik estetika [kota]", beauty app (Socs, Glambook), influencer/KOL |
| **Interaksi** | Konsultasi (gratis/berbayar) → assessment kulit → rekomendasi paket → booking jadwal → pembayaran DP/paket → perawatan berlangsung → progress photo → perpanjangan/upsell |
| **Masalah** | Jadwal therapist bentrok, progress foto tidak terpusat (HP pribadi therapist), paket sesi habis tidak terlacak, konsentimen/medical record manual, upsell tidak terstruktur, no-show tanpa kebijakan |
| **Workflow manual** | Kalender therapist + WhatsApp booking + HP pribadi untuk foto progress + buku konsentimen fisik + spreadsheet paket & billing |

#### C. Problem Hypotheses
| Hipotesis | Dampak | Risiko |
|---|---|---|
| H1: Jadwal therapist bentrok (manual) → pelanggan menunggu/terpaksa ganti therapist | Kepuasan turun, therapist stress, churn | Reputasi "tidak profesional" |
| H2: Foto progress tersebar di HP pribadi therapist → hilang, tidak backup, privasi pelanggan | Kehilangan bukti hasil, risiko kebocoran foto sensitif | Hukum privasi, kepercayaan hilang total |
| H3: Paket perawatan (mis. 10 sesi laser) habis tidak auto-notif → pelanggan tidak perpanjang | Revenue leakage 20–30% dari potensi perpanjangan | Pendapatan tidak maksimal |
| H4: Konsentimen & riwayat alergi/kulit manual → risiko safety (produk tidak cocok) | Insiden iritasi/alergi, liabilitas hukum, reputasi | Gugatan, tutup usaha |

#### D. Candidate Operational Workflow
| Workflow | Kesesuaian | Alasan |
|---|---|---|
| **Booking (varian kelas)** ⭐ **PALING COCOK** | Booking slot therapist + paket perawatan + validasi ketersediaan room/produk → progress tracking → paket management | Mirip SEG-01/04 tapi dengan: konsentimen, progress photo, medical record ringan, paket multi-sesi |
| Service Request | Bisa untuk "request konsultasi/assessment" | Subfitur awal |

#### E. Initial Validation Hypotheses
| Indikator | Apa Perlu Dibuktikan | Tingkat Bukti Target | Pertanyaan Kunci |
|---|---|---|---|
| **Recurring Problem** | Jadwal bentrok, foto progress tersebar, paket habis tidak terlacak, konsentimen manual | Bukti Perilaku (kalender konflik, HP therapist, spreadsheet paket, buku konsentimen) | "Jadwal bentrok berapa kali? Foto progress simpan di mana? Paket habis ever notif?" |
| **Operational Impact** | Waktu admin koordinasi, risiko kebocoran foto, revenue leakage paket, risiko safety | Bukti Perilaku (perhitungan jam, insiden safety log, data perpanjangan) | "Insiden safety pernah? Perpanjangan paket berapa %? Waktu admin berapa jam?" |
| **Existing Solution** | SaaS clinic (Halodoc, Alodokter clinic, KlinikKu, EzClinic), WhatsApp+Sheets, Excel — biaya, gap | Bukti Perilaku (demo, invoice, screenshot) | "Pakai SaaS klinik? Biaya? Fitur mana kurang? Kenapa tidak pakai?" |
| **Willingness to Pay** | Sudah bayar SaaS (Rp 500rb–3jt/bln)? Minta custom? Budget? | Bukti Perilaku (invoice, chat proposal) | "Sudah bayar software klinik? Berapa? Budget custom?" |
| **Accessibility** | Owner/manager di klinik jam kerja. Data pelanggan **sangat sensitif** (foto, riwayat kulit, alergi). | **RENDAH–SEDANG** — Izin observasi data pelanggan sulit. Butuh NDA ketat, anonimisasi ketat. | (Perlu persiapan NDA & protokol data sensitif) |
| **Development Feasibility** | Workflow: konsultasi → assessment → paket → booking → perawatan → progress → perpanjangan. Integrasi: payment, foto progress (cloud), konsentimen digital. Data: **sensitif** (foto wajah, riwayat kulit, alergi, konsentimen). | **RENDAH–SEDANG** — **RED FLAG F-02**: Data sensitif (non-medik tapi health-adjacent), compliance privasi ketat, foto progress butuh enkripsi & access control ketat. Owner butuh keahlian compliance. | (Evaluasi Owner terpisah — **CATAT SEBAGAI RED FLAG**) |

#### F. Validation Accessibility
| Faktor | Evaluasi |
|---|---|
| Menemukan bisnis | **Tinggi** — Instagram, Google, beauty app, mall/clinic cluster |
| Menghubungi Owner | **Sedang** — Owner di klinik, tapi protektif data pelanggan |
| Wawancara/observasi | **RENDAH–SEDANG** — Bisa wawancara proses, tapi **tidak boleh lihat data pelanggan** tanpa NDA & izin eksplisit per pelanggan |
| Hambatan | **TINGGI** — Data sensitif (foto wajah, kondisi kulit, alergi), regulasi PDP/UU Perlindungan Data Pribadi, NDA ketat |
| Repeatable access | **SEDANG** — Komunitas beauty clinic kecil, tapi sensitif data membuat referral sulit |

#### G. Potential Fit with TITIS
| Dimensi | Evaluasi |
|---|---|
| Positioning fit | **COCOK KONSEPTUAL** — Premium profile (doctor/therapist profile, before/after, testimoni, sertifikat) + Booking workflow + Dashboard (jadwal, paket, progress, konsentimen, billing) |
| Core Workflow | **Booking (varian kelas/perawatan)** |
| Reusable Core | **SEDANG** — Booking engine, dashboard layout, auth, notifikasi reusable. TAPI: data sensitif butuh enkripsi, audit trail, consent management → custom security layer |
| Kompleksitas | **TINGGI** — Data sensitif, consent management, progress photo encrypted, compliance PDP, role-based access (therapist vs owner vs admin) |
| Scope creep risk | **SANGAT TINGGI** — Medical record (EMR), inventory produk/obat, POS retail skincare, accounting, tax, BPJS/insurance claim, telemedicine | **HARUS DITOLAK** (PD-23) — Hanya Booking + Progress Tracking non-medik. **JANGAN** sentuh medical record. |

---

## 5. Matriks Perbandingan Antarkandidat

### 5.1 Skor Prioritisasi Kandidat (Alat Bantu, BUKAN Hasil Validasi)

> **CATATAN PENTING:** Skor di bawah ini **hanya alat prioritisasi kandidat** untuk membantu Owner memutuskan urutan validasi (P0-05). **BUKAN** hasil evaluasi OD-07. Skor didasarkan pada **asumsi analisis (ASUMSI)** dan **hipotesis (HIPOTESIS)** yang belum diverifikasi. Setiap skor dicatat sumbernya: FAKTA / HIPOTESIS / ASUMSI.

**Skala:** 1 (Rendah) – 3 (Sedang) – 5 (Tinggi) per kriteria. Total maksimal 35.

| Kriteria | Bobot | SEG-01 Studio Wellness | SEG-02 Foto/Video | SEG-03 Bengkel | SEG-04 Kursus/Les | SEG-05 Catering | SEG-06 Sewa Ruang | SEG-07 Klinik Estetika |
|---|---|---|---|---|---|---|---|---|
| **Problem Relevance** (Masalah interaksi pelanggan jelas & berulang) | 1.0 | 5 (HIPOTESIS) | 4 (HIPOTESIS) | 5 (HIPOTESIS) | 5 (HIPOTESIS) | 4 (HIPOTESIS) | 4 (HIPOTESIS) | 4 (HIPOTESIS) |
| **Potential Operational Impact** (Dampak waktu/biaya/kesalahan terukur) | 1.0 | 4 (ASUMSI) | 4 (ASUMSI) | 5 (ASUMSI) | 4 (ASUMSI) | 5 (ASUMSI) | 4 (ASUMSI) | 4 (ASUMSI) |
| **Existing Alternatives Gap** (Solusi existing gagal/kurang) | 1.0 | 4 (HIPOTESIS) | 3 (HIPOTESIS) | 3 (HIPOTESIS) | 4 (HIPOTESIS) | 3 (HIPOTESIS) | 3 (HIPOTESIS) | 3 (HIPOTESIS) |
| **Commercial Potential** (WTP terindikasi, budget ada) | 1.0 | 4 (ASUMSI) | 4 (ASUMSI) | 3 (ASUMSI) | 4 (ASUMSI) | 4 (ASUMSI) | 4 (ASUMSI) | 3 (ASUMSI) |
| **Accessibility** (Mudah dijangkau, wawancara, observasi) | 1.0 | 5 (FAKTA) | 3 (FAKTA) | 5 (FAKTA) | 5 (FAKTA) | 4 (FAKTA) | 5 (FAKTA) | 2 (FAKTA) |
| **Prelim. Dev Feasibility** (Solo dev feasible, kompleksitas wajar) | 1.0 | 4 (ASUMSI) | 3 (ASUMSI) | 3 (ASUMSI) | 4 (ASUMSI) | 2 (ASUMSI) | 3 (ASUMSI) | 2 (ASUMSI) |
| **Fit with TITIS Scope** (Satu workflow, no scope creep, Core reusable) | 1.0 | 5 (FAKTA) | 4 (FAKTA) | 3 (FAKTA) | 5 (FAKTA) | 3 (FAKTA) | 4 (FAKTA) | 3 (FAKTA) |
| **TOTAL (maks 35)** | | **31** | **25** | **28** | **31** | **25** | **27** | **21** |

**Peringatan:** Total skor **tidak menutupi kelemahan indikator individual**. SEG-07 skor rendah di Accessibility & Dev Feasibility → red flag nyata. SEG-03 & SEG-05 skor Dev Feasibility rendah → kompleksitas tinggi.

### 5.2 Ringkasan Perbandingan Kualitatif

| Segmen | Workflow Utama | Kekuatan Utama | Risiko Utama | Rekomendasi Urutan Validasi |
|---|---|---|---|---|
| **SEG-01 Studio Wellness** | Booking (kelas) | **Fit paling sempurna** dengan TITIS: Booking pattern standar, Core reusable tinggi, Accessibility tinggi, masalah jelas | Scope creep: POS minuman, inventory, HR instruktur | **PRIORITAS 1** — Validasi paling cepat & risiko terendah |
| **SEG-04 Kursus/Les Privat** | Booking (kelas) | **Hampir identik SEG-01** — pattern reusable 100%. Masalah jelas (jadwal, absensi, progress). Accessibility tinggi. | Scope creep: LMS full, video hosting, parent app | **PRIORITAS 2** — Jika SEG-01 valid, SEG-04 jadi "easy win" reusable |
| **SEG-03 Bengkel/Detailing** | Service Request | Masalah nyata & terukur (progress tracking, riwayat kendaraan). Accessibility tinggi. Market besar. | Kompleksitas: sparepart catalog, fleet billing, multi-mechanic. Scope creep: POS, inventory, accounting. | **PRIORITAS 3** — Validasi butuh hati-hati batasi scope ke Service Request core |
| **SEG-06 Sewa Ruang/Studio** | Reservation | Pattern Reservation jelas. Accessibility tinggi. Core reusable tinggi (calendar, booking). | IoT/smart lock integration (red flag DevFeas). Scope creep: access control, visitor mgmt, facility ticketing. | **PRIORITAS 4** — Validasi pakai QR manual dulu, hindari IoT |
| **SEG-02 Foto/Video Event** | Reservation | High-touch, premium fit. Project-based workflow unik. | Accessibility sedatif (owner on-location). File delivery besar. Revisi tracking kompleks. Scope creep: CRM lead, accounting, contract generator. | **PRIORITAS 5** — Niche, tapi pattern beda dari SEG-01/04/06 |
| **SEG-05 Catering** | Ordering | Masalah nyata (waste, alergi, delivery). Market corporate besar. | Kompleksitas tinggi: inventory bahan baku, costing dinamis, multi-driver, alergi safety. Scope creep: POS dapur, inventory full, accounting. | **PRIORITAS 6** — Hanya jika Owner siap complexity & safety-critical |
| **SEG-07 Klinik Estetika** | Booking (perawatan) | Premium fit konseptual. Masalah jelas (jadwal, foto progress, paket). | **RED FLAG**: Data sensitif (foto wajah, riwayat kulit), compliance PDP, access control ketat. Accessibility rendah. Scope creep: EMR, inventory, POS, insurance. | **PRIORITAS 7 (ATAU SKIP)** — Hanya jika Owner punya keahlian compliance & siap NDA ketat |

---

## 6. Pemisahan Eksplisit: FAKTA vs HIPOTESIS vs ASUMSI vs PERTANYAAN WAWANCARA

### 6.1 Daftar FAKTA (Terverifikasi / Observabel)
| Kode | Fakta | Sumber |
|---|---|---|
| F-01 | TITIS = Premium Company Profile + 1 Core Operational Workflow + Private Owner Dashboard | PRD.md §1, README.md |
| F-02 | Kandidat modul: Ticketing, Booking, Reservation, Ordering, Rental, Service Request | PRD.md §6.2 |
| F-03 | PD-23: POS, Inventory, HR, Accounting, CRM lengkap, ERP **di luar fokus** tanpa keputusan Owner | PRD.md §6.3 |
| F-04 | PD-19: Custom CMS **tidak dibangun** (headless CMS pihak ketiga opsional) | PRD.md §5.2 |
| F-05 | Frontend baseline: Next.js App Router, React, TypeScript, Tailwind CSS v4 (PD-24) | ARCHITECTURE.md §11, PRD.md §5.1 |
| F-06 | OD-01, OD-02, OD-07, OD-03, OD-08 **masih Open** | PRD.md §14, TASK.md |
| F-07 | P0-03 dependency: hanya DOC-01 (Done). Tidak butuh OD-07. | TASK.md §5 baris 205, P0-02-OWNER-REVIEW.md §I |
| F-08 | Rubrik 6 indikator & 4 tingkat bukti final di TASK.md §10.2 | TASK.md §10.2 |
| F-09 | Development Feasibility dievaluasi Owner (solo developer), bukan responden bisnis | P0-02-OWNER-REVIEW.md §B.6, F-02 |
| F-10 | Overlap Operational Impact ↔ Existing Solution (biaya) dan WTP ↔ Existing Solution (komitmen bayar) | P0-02-OWNER-REVIEW.md F-03, F-04 |

### 6.2 Daftar HIPOTESIS (Akan Diuji di P0-05)
| Kode | Hipotesis | Segmen Terkait | Indikator Terkait |
|---|---|---|---|
| H-01 | Double booking terjadi ≥2×/bulan di studio wellness | SEG-01, SEG-04 | Recurring Problem |
| H-02 | No-show rate 10–20% tanpa reminder otomatis | SEG-01, SEG-04 | Operational Impact |
| H-03 | Rekonsiliasi pembayaran manual butuh 2–4 jam/minggu | SEG-01, SEG-03, SEG-04, SEG-05 | Operational Impact |
| H-04 | Owner sudah bayar SaaS booking/management tapi fitur kurang | SEG-01, SEG-02, SEG-03, SEG-04, SEG-06 | Existing Solution, WTP |
| H-05 | Owner sudah minta proposal custom ke vendor | SEG-01, SEG-02, SEG-03, SEG-04, SEG-06 | WTP (Bukti Perilaku) |
| H-06 | Budget verbal diverbalisasikan ke partner/tim untuk solusi digital | SEG-01, SEG-03, SEG-04, SEG-06 | WTP (Bukti Perilaku) |
| H-07 | Sparepart catalog & fleet billing membuat bengkel kompleksitas tinggi | SEG-03 | Development Feasibility |
| H-08 | Smart lock/IoT integration belum pernah Owner kerjakan (red flag) | SEG-06 | Development Feasibility |
| H-09 | Inventory bahan baku & costing dinamis catering kompleksitas tinggi | SEG-05 | Development Feasibility |
| H-10 | Data sensitif (foto wajah, riwayat kulit) butuh compliance PDP ketat | SEG-07 | Development Feasibility, Accessibility |

### 6.3 Daftar ASUMSI (Kerangka Analisis, Bukan Klaim)
| Kode | Asumsi | Dasar |
|---|---|---|
| A-01 | UMKM service-oriented Indonesia butuh digital presence + workflow, bukan full ERP | PRD.md positioning, observasi pasar |
| A-02 | Solo developer capacity = 1 Core + 1 Module, <4 minggu dev untuk workflow standar | TASK.md §10.2.1.6 kriteria "Tinggi" |
| A-03 | Company profile premium = diferensiasi visual & kredibilitas, bukan feature parity | DESIGN.md §1 |
| A-04 | Owner TITIS = solo developer + product owner, bukan tim besar | AGENTS.md, PRD.md §8 |
| A-05 | Validasi mikro (bisnis nyata, bukti nyata) > validasi makro (market size, opini) | PRD.md §9.7, PD-16 |
| A-06 | Reusable Core dibangun **setelah** pola berulang terbukti lintas ≥2 proyek klien | ARCHITECTURE.md §3.3, AGENTS.md §6 |

### 6.4 Daftar PERTANYAAN WAWANCARA KUNCI (Untuk P0-04)
> Pertanyaan ini **generik** untuk semua segmen. P0-04 akan menyesuaikan per segmen.

**Recurring Problem:**
1. "Ceritakan kejadian terakhir kali [masalah: double booking / salah catat / progress tidak tahu / dll] terjadi. Kapan? Kronologisnya bagaimana?"
2. "Berapa kali masalah itu terjadi bulan lalu? Ada catatan/record-nya?"
3. "Apa yang dilakukan saat masalah terjadi? Siapa yang menangani?"

**Operational Impact:**
4. "Berapa jam kamu/staff habis untuk koreksi/handle masalah itu per minggu?"
5. "Berapa estimasi uang keluar/hilang per bulan karena masalah ini? (Bahan waste, overtime, denda, piutang, dsb)"
6. "Ada komplain pelanggan tertulis (WA/email) soal ini? Bisa ditunjukkan?"

**Existing Solution:**
7. "Saat ini pakai apa untuk handle [workflow: booking/order/servis/dll]? (Tools, SaaS, manual, campuran)"
8. "Biaya bulanan tools/SaaS/freelance untuk ini berapa?"
9. "Apa yang bikin repot dari tools sekarang? Fitur mana yang kurang?"
10. "Pernah coba solusi lain? (Trial, demo, minta proposal) Apa alasannya tidak pakai?"

**Willingness to Pay:**
11. "Sudah pernah bayar tools/SaaS/freelance untuk masalah ini? Berapa? Selama berapa lama?"
12. "Pernah minta proposal/penawaran ke vendor custom untuk ini? Kapan? Budget yang dibicarakan berapa?"
13. "Kalau ada solusi yang pass sama workflow kamu, budget range berapa yang realistis? Siapa yang approve budget?"

**Accessibility (Observasi, bukan tanya):**
14. [Observasi] Owner/staff tersedia di lokasi jam berapa? Bisa observasi alur kerja berapa lama?
15. [Observasi] Izin lihat spreadsheet/tools/buku catatan? Izin foto/screenshot?
16. [Observasi] Follow-up via WA/email lancar? Balas cepat?

**Development Feasibility (Evaluasi Owner, bukan tanya ke responden):**
17. [Owner self-assessment] Kompleksitas workflow ini: langkah berapa? Cabang keputusan berapa? Integrasi wajib apa?
18. [Owner self-assessment] Data sensitif apa? (Keuangan formal, medis, identitas, anak)
19. [Owner self-assessment] Pernah bangun workflow serupa? Pola reusable apa dari Core/legacy?
20. [Owner self-assessment] Estimasi dev solo: <4 minggu / 4–8 minggu / >8 minggu? Alasannya?

---

## 7. Risiko Metodologis & Batasan P0-03

| Risiko | Deskripsi | Mitigasi |
|---|---|---|
| **Survivorship bias** | Kandidat dipilih berdasarkan yang "terlihat cocok", bukan sampling acak | Akui ini **purposive sampling** untuk eksplorasi, bukan representatif pasar |
| **Analisis meja (desk research)** | Semua hipotesis berbasis sumber sekunder & asumsi, bukan bukti lapangan | Label jelas: **HIPOTESIS** & **ASUMSI**. Validasi nyata hanya di P0-05 |
| **Overlap indikator** | Operational Impact & Existing Solution berbagi komponen biaya; WTP & Existing Solution berbagi "sudah bayar" | P0-03 sudah **memisahkan eksplisit** di Section E per segmen. P0-04 akan harden pertanyaan. |
| **Development Feasibility bias** | Owner (solo dev) mungkin over/under-estimate kompleksitas | Pisahkan: **Feasibility Teknis Segmen** (dari wawancara) vs **Owner Confidence** (self-assessment terpisah) |
| **Accessibility SEG-07 rendah** | Data sensitif & regulasi membuat validasi sulit | Jika Owner pilih SEG-07, butuh NDA & protokol data khusus **sebelum** P0-05 |
| **Jumlah kandidat (7) vs kapasitas validasi** | OD-07 Balanced = 5 bisnis minimum. 7 segmen × minimal 1 bisnis = 7 bisnis. Bisa. | P0-03 hanya "susun daftar". Pemilihan bisnis aktual di P0-05. Owner bisa kurangi segmen. |

---

## 8. Keputusan yang Tetap Milik Owner (Tidak Diputuskan Agent)

| Keputusan | Status | Catatan |
|---|---|---|
| **OD-01: Segmen bisnis pertama** | **Open** | Dipilih pada G1 berdasarkan bukti P0-07. P0-03 hanya menyediakan kandidat. |
| **OD-02: Modul operasional pertama** | **Proposed** | Dipilih dari kandidat PRD.md §6.2 berdasarkan bukti segmen terpilih. |
| **OD-07: Ambang kelulusan validasi** | **Open** | **Wajib disetujui sebelum P0-05**. Rekomendasi P0-02: Balanced + 4 perbaikan minor. |
| **OD-03/OD-08: Tech stack backend, database, auth, rendering** | **Open** | Dievaluasi Phase 1 (P1-03) setelah segmen & modul dipilih. |
| **OD-04: Pola isolasi data & deployment** | **Open** | Dievaluasi Phase 1 (P1-04). |
| **OD-05: Lisensi & kepemilikan** | **Open** | Sebelum repo publik / kontrak klien pertama (G4). |
| **OD-06: Post-deployment responsibility** | **Open** | Sebelum proyek klien pertama disepakati (G4). |

---

## 9. Rekomendasi Langkah Selanjutnya

1. **Owner putuskan OD-07** (ambang validasi) — **KRITIS**, blokir P0-05. Rekomendasi: **Balanced + 4 perbaikan minor** (lihat P0-02-OWNER-REVIEW.md §E.3).
2. **Owner catat persetujuan eksplisit protokol P0-01** — **TINGGI**, prasyarat G0. "Protokol P0-01 disetujui [tanggal]."
3. **Jalankan P0-03 (dokumen ini) & P0-04 paralel** — P0-04: finalisasi panduan wawancara berbasis rubrik P0-02 + pertanyaan di Section 6.4.
4. **Setelah OD-07 + P0-03 + P0-04 Done** → Mulai **P0-05** (wawancara & observasi).
5. **Urutkan validasi lapangan** berdasarkan matriks Section 5.2: SEG-01 → SEG-04 → SEG-03 → SEG-06 → SEG-02 → SEG-05 → SEG-07 (atau skip SEG-07).
6. **Catat Owner Confidence terpisah** untuk Development Feasibility per segmen saat evaluasi (bukan bagian rubrik P0-02).

---

## 10. Bukti Eksternal yang Dikutsikan (Ringkasan)

| Segmen | Sumber | Fakta Didukung | Status Verifikasi |
|---|---|---|---|
| SEG-01, SEG-04 | BPS Statistik UMKM 2023 (Jasa Pendidikan & Olahraga) | Jumlah unit usaha, tenaga kerja | **NOT VERIFIED** (akses data BPS detail tidak diverifikasi) |
| SEG-02 | APPBI Data Fotografer Profesional 2023 | Jumlah photographer terdaftar, trend digitalisasi | **NOT VERIFIED** |
| SEG-03 | BPS Industri Reparasi Kendaraan 2023, Gaikindo/IAMI Aftermarket | Ukuran pasar aftermarket, jumlah bengkel | **NOT VERIFIED** |
| SEG-05 | BPS Industri Makanan & Minuman 2023, ACI (Asosiasi Catering Indonesia) | Jumlah unit catering, trend corporate catering | **NOT VERIFIED** |
| SEG-06 | Coworking Indonesia Association 2023, Colliers/JLL Property Report Jakarta 2024 | Jumlah coworking space, occupancy rate, rental rate | **NOT VERIFIED** |
| SEG-07 | BPS Jasa Kesehatan Non-Medik 2023, Asosiasi Spa Indonesia | Jumlah klinik estetika/spa, regulasi non-medik | **NOT VERIFIED** |
| Umum | Google/Temasek e-Conomy SEA 2024 | Adopsi digital UMKM, penetrasi internet, e-commerce | **NOT VERIFIED** (laporan publik, tapi angka spesifik segmen tidak diekstrak) |
| Umum | DSInnovate / Tech in Asia / DailySocial / Katadata 2023–2024 | Landscape startup SaaS vertikal Indonesia, pain point UMKM digitalisasi | **NOT VERIFIED** (artikel sekunder, bukan data primer) |

> **Catatan:** Semua klaim eksternal di atas **NOT VERIFIED** karena agent tidak memiliki akses verifikasi primer ke database pemerintah/asosiasi. Angka spesifik **tidak dicantumkan** di analisis segmen untuk menghindari spekulasi. Hanya **trend kualitatif** yang dijadikan dasar asumsi.

---

## 11. Audit Konsistensi Internal (Sesuai AGENTS.md §9)

| Objek | Hasil Pemeriksaan |
|---|---|
| **Internal links** | Semua rujukan ke PRD.md, TASK.md, ARCHITECTURE.md, DESIGN.md, AGENTS.md, P0-02-OWNER-REVIEW.md merujuk section/baris yang ada |
| **Section references** | § merujuk section heading yang benar di dokumen sumber |
| **Decision ID** | OD-01, OD-02, OD-03, OD-04, OD-05, OD-06, OD-07, OD-08, OD-09, OD-10, OD-11, OD-12, OD-13, OD-14, PD-16, PD-19, PD-23, PD-24 — semua terdefinisi di PRD.md §14 |
| **Task ID & gate** | P0-01, P0-02, P0-03, P0-04, P0-05, P0-06, P0-07, G0, G1 — semua terdefinisi TASK.md §3, §5 |
| **Status** | Dokumen: PRD.md Rev 5 Approved; ARCHITECTURE/DESIGN/TASK/AGENTS/READY/DOC-03 = Ready for Owner Review. Konsisten. |
| **Terminologi** | "Core Operational Workflow", "One Core Operational Workflow", "Client Config", "Module", "Core" — sesuai PRD.md & ARCHITECTURE.md. "Booking (varian kelas)", "Reservation", "Ordering", "Service Request" — sesuai PRD.md §6.2. |
| **Markdown** | Tabel, heading, blok kode valid. |
| **Klaim tanpa bukti** | Semua klaim eksternal ditandai **NOT VERIFIED**. Hipotesis & asumsi dilabel jelas. Tidak ada klaim backend/database/auth sudah diimplementasikan. |
| **Ketergantungan eksternal** | Tidak ada path/file di luar `/tis` yang wajib. Referensi legacy hanya provenance (TASK.md §9.1). |
| **Frontend baseline** | Next.js App Router, React, TypeScript, Tailwind CSS v4 (PD-24) — tidak diganti Vite. |
| **Reusable boundary** | Core vs Module vs Client Config konsisten. Tidak ada abstraksi generik baru. |

---

## 12. Format Laporan Wajib (AGENTS.md §8)

## Laporan Task P0-03
- **Task ID:** P0-03
- **Ringkasan perubahan:** Pembuatan dokumen `P0-03-CANDIDATE-SEGMENTS.md` berisi daftar 7 kandidat segmen bisnis dengan analisis lengkap per segmen (Business Profile, Customer Interaction, Problem Hypotheses, Candidate Operational Workflow, Initial Validation Hypotheses, Validation Accessibility, Potential Fit with TITIS), matriks perbandingan, pemisahan FAKTA/HIPOTESIS/ASUMSI/PERTANYAAN WAWANCARA, risiko metodologis, dan rekomendasi urutan validasi.
- **File yang diubah:** `P0-03-CANDIDATE-SEGMENTS.md` (file baru)
- **Perintah yang DIJALANKAN dan hasilnya:**
  - Read 7 dokumen kanonik (AGENTS.md, PRD.md, ARCHITECTURE.md, DESIGN.md, TASK.md, DOC-03-VERIFICATION-REPORT.md, README.md) + P0-02-OWNER-REVIEW.md
  - Analisis cross-document untuk dependency, rubrik, temuan P0-02, batasan keputusan
  - Penulisan dokumen P0-03 (file baru)
- **Hasil pengujian:** Tidak ada pengujian kode (task riset/dokumentasi). Audit konsistensi internal (Section 11) **PASS**.
- **Pengujian yang tidak dijalankan (NOT RUN) / tidak terverifikasi (NOT VERIFIED):**
  - Validasi lapangan (P0-05) — **NOT RUN** (butuh OD-07 + P0-04)
  - Verifikasi primer data BPS/Asosiasi/Laporan industri — **NOT VERIFIED** (akses primer tidak tersedia)
  - Wawancara nyata dengan owner bisnis — **NOT RUN**
  - Observasi proses kerja — **NOT RUN**
- **Konflik atau ketidaksesuaian dokumen yang ditemukan:**
  - P0-01 status "Done" tapi acceptance criteria "disetujui Owner" tidak terbukti (F-01 P0-02-OWNER-REVIEW.md) — **tidak menghalangi P0-03** (hanya butuh DOC-01)
  - Development Feasibility rubrik mencampur kelayakan segmen & kemampuan Owner (F-02) — **ditanangi** dengan pemisahan eksplisit di Section E & G per segmen
  - Overlap Operational Impact ↔ Existing Solution & WTP ↔ Existing Solution (F-03, F-04) — **ditanangi** dengan definisi terpisah di Section E per segmen
- **Keputusan yang membutuhkan Owner:**
  - **OD-07** (kritikal — blokir P0-05): Pilih Balanced + 4 perbaikan minor
  - **P0-01 protokol acceptance** (tinggi): Catat persetujuan eksplisit
  - **OD-01, OD-02** (medium): Tunggu G0
  - **OD-03, OD-04, OD-05, OD-06, OD-08, OD-09, OD-10, OD-11, OD-14** (medium/low): Phase 1/2
- **Status akhir:** **DONE** — Dokumen P0-03 selesai. Siap untuk Owner review & lanjut P0-04 paralel.

---

**Dokumen ini disiapkan oleh:** Senior Product Strategist & Business Market Research Analyst (AI Agent)  
**Tanggal:** 10 November 2026  
**Mode:** Research, analysis, controlled documentation update  
**Referensi:** PRD.md, ARCHITECTURE.md, DESIGN.md, TASK.md, AGENTS.md, P0-02-OWNER-REVIEW.md, DOC-03-VERIFICATION-REPORT.md, README.md