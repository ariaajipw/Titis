# Prosedur Penarikan Data (Withdrawal) — P0-05

**TITIS — Integrated Business Website / Website Bisnis Terintegrasi**
**Market Validation Phase 0 (P0-05)**
**Protokol: P0-01 Evidence Collection Protocol (TASK.md §10.1.8, §10.1.14, §10.1.15)**

> **Prinsip:** Responden (Owner bisnis) berhak menarik izin **kapan saja** tanpa sanksi. Penarikan berlaku untuk **ruang lingkup tertentu** atau **seluruh partisipasi**. Prosedur ini mengatur penghapusan data yang sesuai.

---

## A. HAK PENARIKAN

| Aspek | Detail |
|-------|--------|
| **Siapa** | Responden formal (Pemilik/Pengambil Keputusan Utama — G17) |
| **Kapan** | Kapan saja: saat wawancara, setelah wawancara, hari/hari/bulan berikutnya |
| **Ruang lingkup** | Bisa menarik: (1) Seluruh partisipasi, (2) Ruang lingkup tertentu (mis. "hapus audio saja", "hapus foto dokumen saja") |
| **Cara** | WA/Email/Telepon ke Owner TITIS (Aria Aji) dengan menyebut: `BIZ-XXX` (jika diketahui) atau nama bisnis/tanggal wawancara |
| **Waktu respon** | Owner TITIS memproses **maksimal 7 hari kerja** setelah menerima permintaan |
| **Konfirmasi** | Owner TITIS balas konfirmasi: "Data ruang lingkup X untuk BIZ-XXX telah dihapus pada [tanggal]" |

---

## B. PROSEDUR PENARIKAN (Step-by-Step)

### B.1 Responden Mengajukan Penarikan

```
Responden → Owner TITIS (WA/Email):
"Saya [Nama/Nama Bisnis] wawancara tanggal [XX], ingin menarik izin untuk:
[ ] Seluruh partisipasi (hapus semua data saya)
[ ] Ruang lingkup tertentu:
    [ ] Catatan tulisan tangan
    [ ] Catatan digital
    [ ] Rekaman audio
    [ ] Foto/foto layar
    [ ] Tinjauan dokumen/screenshot
    [ ] Catatan observasi
    [ ] Identitas bisnis saya
    [ ] Kontak follow-up saya
    [ ] Kutipan saya dalam laporan
Alasan (opsional): _______________"
```

### B.2 Owner TITIS Memproses (Maks 7 Hari Kerja)

| Langkah | Aksi | Detail |
|---------|------|--------|
| 1 | Identifikasi `BIZ-XXX` | Dari nama bisnis/tanggal → cari di `identity-key.enc` |
| 2 | Dekripsi `identity-key.enc` | Buka mapping, catat `BIZ-XXX` dan ruang lingkup yang ditarik |
| 3 | Hapus data mentah (`research/mentah/BIZ-XXX/`) | **Sesuai ruang lingkup:**<br>- Seluruh: hapus folder `BIZ-XXX/`<br>- Parsial: hapus file spesifik di `notes.md`, `audio/`, `photos/`, `observation-checklist.md`, `document-checklist.md` |
| 4 | Update Validation Evidence Log | Hapus/anonimkan entri `BIZ-XXX` di `research/log/validation-evidence-log.md` — ganti dengan `[WITHDRAWN: BIZ-XXX]` |
| 5 | Update `mapping-quickref.md` | Status `BIZ-XXX` → `WITHDRAWN` + tanggal + ruang lingkup |
| 6 | Update `identity-key.enc` | Hapus entry `BIZ-XXX` dari mapping JSON → enkripsi ulang → timpa file |
| 7 | Hapus Formulir Izin (Digital & Fisik) | Arsip fisik: shredder. Digital: hapus record. |
| 8 | Konfirmasi ke Responden | WA/Email: "Data [ruang lingkup] untuk BIZ-XXX telah dihapus pada [tanggal]. Terima kasih telah berpartisipasi." |
| 9 | Catat di Admin Log | `research/administrasi/withdrawal-log.md`: `BIZ-XXX`, tanggal permintaan, ruang lingkup, tanggal selesai, konfirmasi terkirim |

---

## C. PENARIKAN SELURUH PARTISIPASI vs PARSIAL

| Ruang Lingkup | Data yang Dihapus | Data yang Tetap (Jika Parsial) |
|---------------|-------------------|--------------------------------|
| **Seluruh** | Semua: `mentah/BIZ-XXX/`, log entries, mapping, formulir izin | — (semua hilang) |
| **Catatan tulisan tangan** | `notes.md` (bagian yang dari catatan tangan) | Catatan digital, audio, foto, observasi, dokumen |
| **Catatan digital** | `notes.md` (bagian yang diketik) | Catatan tangan, audio, foto, observasi, dokumen |
| **Rekaman audio** | `audio/` folder | Catatan, foto, observasi, dokumen |
| **Foto/foto layar** | `photos/` folder | Catatan, audio, observasi, dokumen |
| **Tinjauan dokumen** | Entri dokumen di `document-checklist.md` + file foto dokumen | Catatan, audio, foto lain, observasi |
| **Catatan observasi** | `observation-checklist.md` + `observation-notes.md` | Catatan wawancara, audio, foto, dokumen |
| **Identitas bisnis** | Nama bisnis dari `identity-key.enc`, `mapping-quickref.md` | Kode `BIZ-XXX` tetap (anonim), data mentah lain |
| **Kontak follow-up** | Nomor WA/email dari `identity-key.enc` | Identitas bisnis, data mentah lain |
| **Kutipan laporan** | Hapus kutipan dari draft laporan P0-07 | Data mentah, log, mapping |

> **Catatan:** Jika **Seluruh** ditarik → `BIZ-XXX` dihapus total. Jumlah bisnis valid berkurang (mis. dari 5 jadi 4). **OD-07 D1 tetap: target 5 bisnis.** Jika < 5, Owner putuskan: rekrut ganti / lanjut dengan < 5 / Stop.

---

## D. PENARIKAN SETELAH P0-07 (Laporan Final)

| Situasi | Penanganan |
|---------|------------|
| Responden tarik izin **setelah P0-07 selesai & laporan final** | Laporan final sudah mengandung agregat (Kelas 3) tanpa identitas. **Tidak bisa hapus dari laporan final.** Bisa: hapus data mentah & log (maks 30 hari), hapus mapping. Anonimisasi agregat sudah tidak bisa di-reverse. |
| Responden tarik izin **saat P0-06/P0-07 berlangsung** | Hapus data mentah & log entries BIZ-XXX. Rekalculasi agregat indikator tanpa BIZ-XXX. Update laporan draft. |

---

## E. PENARIKAN OLEH OWNER TITIS (Stop Decision)

Jika Owner TITIS memutuskan **Stop** di G0 (setelah P0-07):
- Semua data mentah (`research/mentah/`) → hapus maks **14 hari**
- Validation Evidence Log (`research/log/`) → hapus maks **14 hari**
- Mapping (`identity-key.enc`, `mapping-quickref.md`) → hapus maks **14 hari**
- Agregat laporan (Kelas 3) → arsipkan maks **6 bulan** setelah keputusan Stop final
- REF-log → arsipkan maks **6 bulan**

---

## F. TEMPLATE LOG PENARIKAN (`research/administrasi/withdrawal-log.md`)

| WITHDRAWAL-ID | BIZ-XXX | Tanggal Permintaan | Ruang Lingkup | Tanggal Selesai | Konfirmasi Terkirim | Catatan |
|---------------|---------|-------------------|---------------|-----------------|---------------------|---------|
| WD-001 | BIZ-003 | 2026-XX-XX | Seluruh partisipasi | 2026-XX-XX | Ya (WA) | Responden sibuk, tidak lanjut |
| WD-002 | BIZ-001 | 2026-XX-XX | Audio + Foto | 2026-XX-XX | Ya (Email) | Responden tidak nyaman direkam |

---

## G. PENGECEKAN PENARIKAN (Verification Checklist)

Setelah proses penarikan, Owner TITIS wajib verifikasi:

- [ ] Folder `research/mentah/BIZ-XXX/` dihapus / file spesifik dihapus
- [ ] Entri `BIZ-XXX` di `validation-evidence-log.md` dianonimkan/dihapus
- [ ] `mapping-quickref.md` status → `WITHDRAWN`
- [ ] `identity-key.enc` diupdate (entry dihapus, enkripsi ulang)
- [ ] Formulir Izin (fisik & digital) dihapus/arsipkan
- [ ] Konfirmasi terkirim ke responden (bukti: screenshot WA/email)
- [ ] `withdrawal-log.md` diupdate
- [ ] Backup encrypted storage ter-update (hapus data yang sama di backup)

---

**Versi:** 1.0 — Siap pakai P0-05
**Berdasarkan:** P0-01 §10.1.8, §10.1.14, §10.1.15; G17
**Tidak mengubah keputusan OD-07, G17, G19**