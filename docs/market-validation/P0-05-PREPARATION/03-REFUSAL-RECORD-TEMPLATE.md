# Template Catatan Penolakan (REF) — Administratif

**TITIS — Integrated Business Website / Website Bisnis Terintegrasi**
**Market Validation Phase 0 (P0-05)**
**Protokol: P0-01 Evidence Collection Protocol (TASK.md §10.1.10)**

> **Tujuan:** Mencatat setiap kali calon responden **ditolak** atau **menolak** partisipasi, tanpa mencatat identitas pribadi mereka. Hanya metadata administratif untuk audit trail.

---

## STRUKTUR TEMPLATE REF

| Field | Deskripsi | Contoh / Aturan |
|-------|-----------|-----------------|
| **REF-ID** | Kode unik administratif | `REF-001`, `REF-002`, ... (urutan berjalan) |
| **Tanggal** | Tanggal percobaan kontak / penolakan | `YYYY-MM-DD` |
| **Segmen Target** | Segmen yang dicoba rekrut | `SEG-01` |
| **Metode Kontak** | Cara menghubungi | `WhatsApp` / `Telepon` / `Email` / `Datang langsung` / `Referral` |
| **Hasil** | Kategori penolakan | `Ditolak owner` / `Tidak memenuhi kriteria` / `Tidak dapat dihubungi` / `Bentrok jadwal` / `Lainnya` |
| **Alasan Singkat** | Ringkasan alasan (tanpa identitas) | `"Owner sibuk, tidak sempat 45 menit"` / `"Bukan pemilik, hanya manajer"` / `"Tidak merespons setelah 3× percobaan"` |
| **Apakah Wawancara Terjadwal?** | Ya/Tidak | `Ya` = sudah jadwal tapi batal; `Tidak` = tidak sampai tahap jadwal |
| **Catatan Peneliti** | Catatan internal (tidak untuk responden) | `_` |

---

## CONTOH ENTRI (KOSONG — UNTUK DIISI SAAT P0-05)

| REF-ID | Tanggal | Segmen | Metode Kontak | Hasil | Alasan Singkat | Wawancara Terjadwal? | Catatan Peneliti |
|--------|---------|--------|---------------|-------|----------------|---------------------|------------------|
| REF-001 | 2026-XX-XX | SEG-01 | WhatsApp | Ditolak owner | Owner tidak mau diwawancarai | Tidak | _ |
| REF-002 | 2026-XX-XX | SEG-01 | Datang langsung | Tidak memenuhi kriteria | Hanya manajer operasional, bukan pemilik | Tidak | _ |
| REF-003 | 2026-XX-XX | SEG-01 | Telepon | Tidak dapat dihubungi | 3× percobaan, tidak diangkat | Tidak | _ |
| REF-004 | 2026-XX-XX | SEG-01 | Email | Bentrok jadwal | Sudah jadwal tapi owner batal mendadak | Ya (batal) | _ |
| REF-005 | 2026-XX-XX | SEG-01 | Referral | Lainnya | Bisnis tutup permanen | Tidak | _ |

---

## ATURAN PENGISIAN

1. **Setiap percobaan rekrutmen yang tidak menghasilkan wawancara selesai wajib dicatat** sebagai REF.
2. **Tidak boleh mencatat nama, nomor telepon, email, alamat, atau identitas apapun** dari pihak yang menolak.
3. **REF-ID berurutan** mulai dari REF-001 untuk setiap siklus P0-05 (reset per siklus validasi segmen baru).
4. Disimpan di: `research/administrasi/REF-log.md` (atau spreadsheet terenkripsi).
5. **Bukan bukti validasi** — hanya audit trail administrasi.
6. Tidak masuk ke Validation Evidence Log (P0-06) dan tidak dikirim ke AI eksternal.

---

## PENYIMPANAN DAN RETENSI

| Tahap | Retensi |
|-------|---------|
| Selama P0-05–P0-07 | Disimpan |
| Setelah P0-07 selesai | Arsipkan maksimal **6 bulan** setelah keputusan G0 final |
| Jika Owner putuskan Stop | Arsipkan maksimal **6 bulan** |
| Jika siklus validasi baru dimulai (segmen berbeda) | Log REF sebelumnya diarsipkan, mulai REF-001 baru |

---

## VERSI
**Versi:** 1.0 — Siap pakai P0-05
**Berdasarkan:** P0-01 §10.1.10
**Tidak mengubah keputusan OD-07, G17, G19**