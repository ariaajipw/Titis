# Checklist Retensi & Penghapusan Data — P0-05

**TITIS — Integrated Business Website / Website Bisnis Terintegrasi**
**Market Validation Phase 0 (P0-05)**
**Protokol: P0-01 Evidence Collection Protocol (TASK.md §10.1.8, §10.1.14, §10.1.15)**

> **Tujuan:** Menjamin data dihapus sesuai jadwal, tidak tersisa di tempat tak terduga (Git, cloud, backup lama, AI logs), dan penghapusan diverifikasi.

---

## A. JADWAL RETENSI & PENGHAPUSAN (Per OD-07 D1–D14 & P0-01)

| Kategori Data | Lokasi | Selama P0-05–P0-06 | Setelah P0-07 Selesai | Jika Responden Tarik Izin | Jika Owner Putuskan Stop |
|---------------|--------|-------------------|----------------------|--------------------------|-------------------------|
| **Data Mentah** (Catatan, Audio, Foto, Mapping, Dokumen) | `research/mentah/BIZ-XXX/` | Disimpan terenkripsi | **Hapus maks 30 hari** | **Hapus 7 hari kerja** | **Hapus maks 14 hari** |
| **Validation Evidence Log** (Kelas 2, per BIZ) | `research/log/validation-evidence-log.md` | Dibangun & diupdate | **Hapus maks 30 hari** | **Hapus entri 7 hari kerja** | **Hapus maks 14 hari** |
| **Mapping Identitas** (`identity-key.enc`, `mapping-quickref.md`) | `research/administrasi/`, `research/log/` | Disimpan terenkripsi | **Hapus maks 30 hari** | **Hapus entry 7 hari kerja** | **Hapus maks 14 hari** |
| **Agregat Laporan** (Kelas 3, anon, untuk P0-07 & G0) | `docs/market-validation/P0-07-EVALUATION.md` (atau file terpisah) | Dibangun | **Arsipkan maks 6 bulan** pasca G0 final | Perbarui/hapus bagian identifikasi | **Arsipkan maks 6 bulan** |
| **REF Log** (Administratif) | `research/administrasi/REF-log.md` | Dicatat | **Arsipkan maks 6 bulan** | Tetap (anonim) | **Arsipkan maks 6 bulan** |
| **Withdrawal Log** | `research/administrasi/withdrawal-log.md` | Dicatat | **Arsipkan maks 6 bulan** | Tetap | **Arsipkan maks 6 bulan** |
| **Formulir Izin** (Fisik & Digital) | `research/administrasi/consent-forms/` | Disimpan | **Hapus maks 30 hari** | **Hapus 7 hari kerja** | **Hapus maks 14 hari** |

> **Catatan:** "Hapus" = **penghapusan aman** (secure delete / shred), bukan hanya `rm` atau pindah trash.

---

## B. CHECKLIST PELAKSANAAN PENGHAPUSAN (Per Event)

### B.1 Setelah P0-07 Selesai (Normal Completion) — **Deadline: T+30 hari**

| No | Aksi | Target | Verifikasi | Status |
|----|------|--------|------------|--------|
| 1 | Hapus folder `research/mentah/` **seluruhnya** | `research/mentah/` | `ls research/mentah/` → kosong / folder tidak ada | [ ] |
| 2 | Hapus `research/log/validation-evidence-log.md` | File log | File tidak ada / kosong | [ ] |
| 3 | Hapus `research/administrasi/identity-key.enc` | File kunci | File tidak ada | [ ] |
| 4 | Hapus `research/log/mapping-quickref.md` | File mapping | File tidak ada | [ ] |
| 5 | Hapus `research/administrasi/consent-forms/` (digital) | Folder formulir | Folder tidak ada | [ ] |
| 6 | Shred formulir fisik (2 lembar per BIZ × 5 = 10 lembar) | Arsip fisik | Bukti shredder / foto sisa kertas hancur | [ ] |
| 7 | Arsipkan laporan final P0-07 (Kelas 3) ke `docs/market-validation/` | File laporan | File ada, tidak ada identitas BIZ/RES | [ ] |
| 8 | Set reminder kalender: **Hapus arsip laporan T+6 bulan** | Kalender Owner | Reminder tersetel | [ ] |
| 9 | Verifikasi **tidak ada sisa di Git** | `git status` / `git log --all --full-history -- research/` | Tidak ada file `research/` di history | [ ] |
| 10 | Verifikasi **tidak ada sisa di cloud/sync** | Cek Google Drive, Dropbox, iCloud, OneDrive, dll | Tidak ada folder `research/` | [ ] |
| 11 | Verifikasi **tidak ada sisa di AI logs** | Cek Ollama logs, external AI chat history (jika dipakai) | Tidak ada data mentah/log BIZ-XXX | [ ] |
| 12 | Catat completion di `research/administrasi/deletion-log.md` | Log penghapusan | Entry lengkap dengan tanggal & verifikasi | [ ] |

### B.2 Jika Responden Tarik Izin — **Deadline: T+7 hari kerja**

| No | Aksi | Target | Verifikasi | Status |
|----|------|--------|------------|--------|
| 1 | Hapus data mentah BIZ-XXX (sesuai ruang lingkup) | `research/mentah/BIZ-XXX/` (parsial/full) | Folder/file tidak ada | [ ] |
| 2 | Anonimkan/hapus entri BIZ-XXX di Validation Evidence Log | `research/log/validation-evidence-log.md` | Entry → `[WITHDRAWN: BIZ-XXX]` | [ ] |
| 3 | Update `mapping-quickref.md` status → `WITHDRAWN` | File mapping | Status terupdate | [ ] |
| 4 | Hapus entry BIZ-XXX dari `identity-key.enc` (dekripsi → hapus → enkripsi ulang) | File kunci | Entry hilang, file valid | [ ] |
| 5 | Hapus formulir izin BIZ-XXX (fisik shred, digital delete) | `research/administrasi/consent-forms/` | Tidak ada | [ ] |
| 6 | Kirim konfirmasi ke responden (WA/Email) | Responden | Screenshot konfirmasi tersimpan di `withdrawal-log.md` | [ ] |
| 7 | Catat di `withdrawal-log.md` | Log penarikan | Entry lengkap | [ ] |

### B.3 Jika Owner Putuskan Stop — **Deadline: T+14 hari**

| No | Aksi | Target | Verifikasi | Status |
|----|------|--------|------------|--------|
| 1 | Hapus `research/mentah/` seluruhnya | Folder mentah | Tidak ada | [ ] |
| 2 | Hapus `research/log/validation-evidence-log.md` | File log | Tidak ada | [ ] |
| 3 | Hapus `identity-key.enc` & `mapping-quickref.md` | File mapping | Tidak ada | [ ] |
| 4 | Hapus `consent-forms/` digital + shred fisik | Formulir izin | Tidak ada | [ ] |
| 5 | Arsipkan laporan P0-07 (Kelas 3) maks 6 bulan | `docs/market-validation/` | File ada, anon | [ ] |
| 6 | Arsipkan `REF-log.md` & `withdrawal-log.md` maks 6 bulan | `research/administrasi/` | File ada, anon | [ ] |
| 7 | Verifikasi Git, cloud, AI logs bersih | Seperti B.1 #9–11 | Bersih | [ ] |
| 8 | Catat di `deletion-log.md` | Log penghapusan | Entry lengkap | [ ] |

---

## C. METODE PENGHAPUSAN AMAN (Secure Deletion)

| Media | Metode | Alat/Perintah |
|-------|--------|---------------|
| **SSD/NVMe (Linux)** | `shred -vfz -n 3 <file>` atau `wipe -f <file>` | `shred`, `wipe`, `nwipe` |
| **HDD (Linux)** | `shred -vfz -n 7 <file>` | `shred` |
| **File sistem terenkripsi (LUKS/Veracrypt)** | Hapus file biasa (sudah terenkripsi at rest) + `shred` keyfile jika ada | `rm` + `shred` keyfile |
| **Folder seluruhnya** | `find <folder> -type f -exec shred -vfz -n 3 {} \;` lalu `rm -rf <folder>` | `find` + `shred` + `rm` |
| **Kertas (formulir fisik)** | **Cross-cut shredder** (P-4 / DIN 66399 Security Level 4) | Mesin shredder silang |
| **Git history** | **Jangan commit data mentah sama sekali** (prevention). Jika sudah tercommit: **`git-filter-repo` saja** (bukan `filter-branch`, bukan BFG) → **force push** (hanya Owner boleh, dengan hati-hati) | `git-filter-repo` |
| **Cloud/sync** | Hapus di web UI → Hapus di "Trash/Bin" → Hapus di "Deleted permanently" | Web UI provider |
| **AI logs (Ollama)** | Hapus chat history: `rm -rf ~/.ollama/logs/` (atau lokasi log) | `rm` |
| **AI logs (External)** | Hapus chat di web UI provider; minta penghapusan data via privacy request jika perlu | Web UI / Email DPO |

> **Prinsip:** Prevention > Cure. **Jangan pernah** taruh data mentah/log BIZ-XXX di Git, cloud, atau AI external.

---

## D. TEMPLATE LOG PENGHAPUSAN (`research/administrasi/deletion-log.md`)

| DELETION-ID | Event | Tanggal Mulai | Tanggal Selesai | Target | Metode | Verifikasi Oleh | Catatan |
|-------------|-------|---------------|-----------------|--------|--------|-----------------|---------|
| DEL-001 | Post-P0-07 Normal | 2026-XX-XX | 2026-XX-XX | `research/mentah/`, `validation-evidence-log.md`, `identity-key.enc`, `mapping-quickref.md`, `consent-forms/` | `shred -vfz -n 3` + `rm -rf` + shred fisik | Owner TITIS | Semua terverifikasi bersih; Git/cloud/AI logs checked |
| DEL-002 | Withdrawal BIZ-003 | 2026-XX-XX | 2026-XX-XX | `research/mentah/BIZ-003/`, log entries, mapping entry | `shred` file + update log + re-encrypt key | Owner TITIS | Konfirmasi terkirim ke responden |

---

## E. PENGECEKAN MENYELURUH (Comprehensive Sweep) — **Wajib Sebelum Menutup P0-05**

| Lokasi | Yang Dicari | Aksi Jika Ditemukan |
|--------|-------------|---------------------|
| Repository Git (`git log --all --full-history -- research/`, `git grep BIZ-`) | File `research/`, kode `BIZ-XXX`, `RES-XXX`, nama bisnis asli | `git-filter-repo` → force push (Owner only) |
| Working directory OpenCode | Folder `research/` tidak sengaja di working dir | `rm -rf` + `shred` |
| `/tmp/`, `/var/tmp/`, `~/tmp/` | File temporer catatan, audio, foto | `shred` + `rm` |
| Browser downloads | Foto/screenshot dokumen yang di-download | `shred` + `rm` |
| Clipboard history (GPaste, CopyQ, dll) | Teks identitas, mapping | Clear clipboard history |
| Editor temp files (`.swp`, `~`, `.bak`, `.tmp`) | Catatan mentah | `find` + `shred` + `rm` |
| Ollama / Local AI | Chat logs mengandung data BIZ-XXX | Hapus logs, restart service |
| External AI chat history (DeepSeek, OpenRouter, dll) | Percakapan dengan data Kelas 1/2 | Hapus chat, ajukan privacy deletion request |
| Email / WA sent items | File terkirim ke Owner/Responden | Hapus attachment, hapus pesan |
| Backup drive (jika ada) | Folder `research/` di backup | `shred` + `rm` di backup drive |

---

## F. CATATAN KHUSUS: GIT HISTORY

**Larangan keras:** Data mentah, log BIZ-XXX, mapping, formulir izin **TIDAK BOLEH** masuk ke Git repository.

Jika **terjadi kecelakaan** (sudah di-commit):
1. **Segera** hentikan push ke remote
2. Gunakan `git-filter-repo` (bukan `filter-branch`) untuk rewrite history:
   ```bash
   git filter-repo --path research/ --invert-paths
   git filter-repo --replace-text <(echo "BIZ-001==[REDACTED]" ...)
   ```
3. **Force push** ke remote (Owner only, dengan risiko broken clones)
4. Catat insiden di `deletion-log.md` + `incident-log.md`
5. Verifikasi remote bersih: `git clone --mirror <remote> && git grep BIZ-`

**Prevention:** Tambahkan `research/` ke `.gitignore` **sebelum P0-05 mulai**. Verifikasi: `git check-ignore research/mentah/BIZ-001/notes.md` → harus output path.

---

**Versi:** 1.1 — Siap pakai P0-05 — **Remediated per Audit B-3**
**Berdasarkan:** P0-01 §10.1.8, §10.1.14, §10.1.15; OD-07 D1–D14
**Tidak mengubah keputusan OD-07, G17, G19**

> **Perubahan v1.1:** Daftar metode Git history di §C dikoreksi: hanya `git-filter-repo` (sesuai §F), hapus referensi `git filter-branch` dan `BFG Repo-Cleaner`.