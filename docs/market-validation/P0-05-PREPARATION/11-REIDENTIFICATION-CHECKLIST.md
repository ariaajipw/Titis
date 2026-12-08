# Checklist Risiko Re-identifikasi — P0-05

**TITIS — Integrated Business Website / Website Bisnis Terintegrasi**
**Market Validation Phase 0 (P0-05)**
**Protokol: P0-01 Evidence Collection Protocol (TASK.md §10.1.8, §10.1.16)**

> **Tujuan:** Sebelum **apapun** data dikirim ke AI eksternal (DeepSeek, OpenRouter, API lain) atau dibagikan ke pihak lain, wajib menjalankan checklist ini. Hanya data **Kelas 3 (Agregat Anonim)** yang lolos checklist ini boleh dikirim.

---

## A. KLASIFIKASI DATA (Per P0-01 §10.1.3)

| Kelas | Deskripsi | Contoh | Boleh ke External AI? |
|-------|-----------|--------|----------------------|
| **Kelas 1: Identitas Langsung** | Nama, kontak, mapping BIZ/RES → identitas asli | `identity-key.enc`, Formulir Izin, kontak WA Owner bisnis | **TIDAK** |
| **Kelas 2: Identitas Tidak Langsung & Bukti Bisnis-Level** | Catatan wawancara, audio, foto, dokumen, log validasi per BIZ | `research/mentah/BIZ-XXX/`, `validation-evidence-log.md` (detail per BIZ) | **TIDAK** |
| **Kelas 3: Agregat Anonim (Kuantitatif/Kualitatif)** | Ringkasan indikator **tanpa BIZ-XXX**, pola lintas bisnis, statistik agregat | "3 dari 5 bisnis melaporkan double booking ≥2×/bln", "Rata-rata no-show 15%", "Semua 5 bisnis pakai spreadsheet" | **BOLEH** (jika lolos checklist) |

---

## B. CHECKLIST RE-IDENTIFIKASI (Wajib Dicentang Semua Sebelum Kirim)

### B.1 Persiapan Data Kelas 3

| No | Pemeriksaan | Ya/Tidak | Catatan / Bukti |
|----|-------------|----------|-----------------|
| 1 | **Tidak ada identitas langsung**: Nama bisnis asli, nama responden, kontak WA/email, alamat, NIK, NPWP | [ ] Ya [ ] Tidak | _______________ |
| 2 | **Tidak ada mapping BIZ/RES**: Kode `BIZ-XXX`, `RES-XXX`, `REF-XXX`, `WD-XXX`, `DEL-XXX` | [ ] Ya [ ] Tidak | _______________ |
| 3 | **Tidak ada identitas tidak langsung (quasi-identifier)**: Kombinasi unik yang bisa re-identifikasi (mis. "Studio yoga di Jakarta Selatan, 3 cabang, 15 instruktur, pakai Mindbody, owner juga head instructor" → bisa identify) | [ ] Ya [ ] Tidak | _______________ |
| 4 | **Generalisasi diterapkan**: Lokasi → "Area metropolitan Jawa Barat"; Ukuran → "Kecil/Sedang/Besar"; SaaS → "SaaS booking populer"; Peran owner → "Owner/General Manager" | [ ] Ya [ ] Tidak | _______________ |
| 5 | **Aggekasi minimum 3 bisnis**: Setiap statistik/klaim berbasis ≥3 BIZ (mencegah singling out) | [ ] Ya [ ] Tidak | _______________ |
| 6 | **Tidak ada kutipan unik**: Frase/kalimat yang khas satu orang (mis. "Saya pakai spreadsheet warna hijau buat jadwal") → digeneralisasi: "Beberapa responden menggunakan spreadsheet dengan pewarnaan untuk jadwal" | [ ] Ya [ ] Tidak | _______________ |
| 7 | **Tidak ada data pribadi pelanggan/staf/anak**: Nama member, data kesehatan, data anak, gaji staf, dll | [ ] Ya [ ] Tidak | _______________ |
| 8 | **Tidak ada data keuangan sensitif**: Nominal invoice SaaS exact, revenue bisnis, margin, dll | [ ] Ya [ ] Tidak | _______________ |
| 9 | **Tidak ada catatan mentah / Validation Evidence Log business-level lengkap** | [ ] Ya [ ] Tidak | _______________ |
| 10 | **Provider/model & tujuan analitis sudah benar**: External AI yang dipakai sesuai daftar terverifikasi, tujuan analitis jelas (mis. "summarize pola workflow", "identifikasi common pain points") | [ ] Ya [ ] Tidak | _______________ |

> **Jika SATU saja item = Tidak → JANGAN KIRIM. Revisi data hingga semua Ya.**

---

### B.2 Contoh Transformasi Kelas 2 → Kelas 3

| Data Kelas 2 (TIDAK BOLEH KIRIM) | Transformasi ke Kelas 3 (BOLEH KIRIM) |
|----------------------------------|--------------------------------------|
| "BIZ-001 (Studio ABC, Jakarta) pakai Mindbody, bayar Rp 2.5jt/bln, keluhan: tidak ada waitlist otomatis" | "2 dari 5 bisnis menggunakan SaaS booking berbayar; keluhan umum: kurangnya fitur waitlist otomatis" |
| "BIZ-003 owner bilang: 'No-show 20% bulan lalu, rugi Rp 5jt'" | "Beberapa bisnis melaporkan no-show 15–20%/bln dengan dampak finansial signifikan" |
| "BIZ-005 pakai spreadsheet Google Sheets warna hijau-biru, kolom: Nama, Kelas, Jam, Status, Paket" | "Semua 5 bisnis menggunakan spreadsheet manual untuk jadwal & kehadiran; struktur kolom serupa" |
| "RES-002 (Ibu Sari, 42 th, owner Studio XYZ) bilang kesulitan rekonsiliasi 3 jam/minggu" | "Rata-rata waktu rekonsiliasi manual: 2–4 jam/minggu per bisnis" |

---

### B.3 Prosedur Eksternal AI (External AI Checklist — P0-01 §10.1.16)

**Dijalankan Owner SEBELUM setiap pengiriman:**

| Step | Aksi | Done? |
|------|------|-------|
| 1 | Siapkan data kandidat (hanya yang sudah transformasi ke Kelas 3) | [ ] |
| 2 | Jalankan **Checklist Re-identifikasi (B.1)** item 1–10 | [ ] |
| 3 | Jika semua **Ya** → Simpan snapshot data yang akan dikirim ke `research/administrasi/external-ai-snapshot-<timestamp>.md` | [ ] |
| 4 | Catat di `research/administrasi/external-ai-log.md`: Timestamp, Provider/Model, Tujuan, Jumlah record, Checklist passed | [ ] |
| 5 | Kirim ke External AI | [ ] |
| 6 | **Jangan** gunakan response untuk keputusan bisnis kritis tanpa verifikasi manual | [ ] |
| 7 | **Jangan** mengasumsikan provider external sudah compliant privacy/retention/training | [ ] |

---

### B.4 Template Log External AI (`research/administrasi/external-ai-log.md`)

| LOG-ID | Tanggal | Provider/Model | Tujuan Analitis | Data Dikirim (Ringkasan) | Checklist Passed | Catatan |
|--------|---------|----------------|-----------------|--------------------------|------------------|---------|
| EXT-001 | 2026-XX-XX | DeepSeek-V3 / OpenRouter | Ringkasan pola workflow 5 bisnis | Agregat 6 indikator, 5 bisnis, anon | Ya (10/10) | Hasil dipakai untuk draft P0-07 |
| EXT-002 | 2026-XX-XX | Ollama (local) — **bukan external** | N/A | N/A | N/A | Local only |

---

## C. KHUSUS: OLLAMA LOKAL (Local AI)

| Aturan | Detail |
|--------|--------|
| **Endpoint** | `http://localhost:11434` (default) — **harus diverifikasi** tidak ada proxy/cloud routing |
| **Execution path** | Binary Ollama di perangkat Owner, model di `~/.ollama/models/` — **tidak** di container/cloud |
| **Data yang boleh dikirim** | Hanya **Kelas 2 (Log Validasi)** dengan ketentuan ketat — **TIDAK** data mentah (Kelas 1) |
| **Checklist sebelum kirim ke Ollama** | [ ] Endpoint lokal diverifikasi `curl http://localhost:11434/api/version` → response lokal<br>[ ] Tidak ada env var `OLLAMA_HOST` ke cloud<br>[ ] Model yang dipakai: `llama3.1:8b` / `qwen2.5:7b` / dll (lokal)<br>[ ] Data: hanya `validation-evidence-log.md` (Kelas 2) yang sudah dicek quasi-identifier<br>[ ] Output: hanya analisis, tidak disimpan ke cloud |
| **Larangan** | ❌ Tidak kirim `identity-key.enc`, `notes.md`, `audio/`, `photos/`, formulir izin<br>❌ Tidak pakai `ollama serve` dengan `--host 0.0.0.0` tanpa firewall<br>❌ Tidak pakai ngrok/tunnel ke Ollama lokal |

---

## D. VERIFIKASI BERKALA (Periodic Re-identification Review)

| Kapan | Aksi |
|-------|------|
| **Setiap kali** akan kirim ke External AI | Jalankan Checklist B.1 penuh |
| **Mingguan selama P0-05–P0-06** | Spot-check 1 data Kelas 3 yang dikirim: apakah masih aman? |
| **Sebelum P0-07 final** | Review semua data Kelas 3 yang pernah dikirim: apakah agregat laporan final aman? |
| **Jika ada insiden** (data bocor, mapping tertulis di catatan, dll) | Jalankan full sweep checklist B.1 pada semua data yang pernah keluar |

---

**Versi:** 1.0 — Siap pakai P0-05
**Berdasarkan:** P0-01 §10.1.3, §10.1.8, §10.1.16; OD-07 D1–D14
**Tidak mengubah keputusan OD-07, G17, G19**