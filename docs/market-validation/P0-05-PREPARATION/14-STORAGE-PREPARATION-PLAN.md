# Rencana Penyimpanan Aman (Secure Storage Plan) — P0-05

**TITIS — Integrated Business Website / Website Bisnis Terintegrasi**
**Market Validation Phase 0 (P0-05)**
**Protokol: P0-01 Evidence Collection Protocol (TASK.md §10.1.9)**

> **Tujuan:** Merancang struktur penyimpanan terenkripsi di luar repository Git, di luar OpenCode workspace, di luar working directory, bukan cloud sync, bukan WhatsApp/email. **Dokumen ini adalah rencana — infrastruktur harus dibuat & diverifikasi Owner SEBELUM P0-05 mulai.**

---

## A. PRINSIP KEAMANAN

| Prinsip | Implementasi |
|---------|--------------|
| **Air-gapped dari Git** | Volume terenkripsi di-mount di **`/mnt/titis-research`** (di luar repo TITIS). `.gitignore` adalah **safeguard sekunder** untuk mencegah file `research/` *jika* secara tidak sengaja dibuat di dalam repo; **bukan** proteksi untuk data di luar repo. |
| **Air-gapped dari OpenCode** | Mount point `/mnt/titis-research` **bukan** subfolder working directory OpenCode; path terpisah di filesystem. |
| **Tidak cloud sync** | Bukan di Google Drive, Dropbox, iCloud, OneDrive, Nextcloud, Syncthing, dll. |
| **Tidak di messaging** | Bukan di WhatsApp, Telegram, Email, Slack, Discord. |
| **Enkripsi at-rest** | Volume/disk encryption (LUKS/Veracrypt/BitLocker/FileVault) — **wajib**. |
| **Akses terbatas** | Hanya Owner TITIS (Aria Aji) yang punya passphrase/key. |
| **Backup terenkripsi** | Backup ke drive terenkripsi terpisah (bukan cloud). |
| **Penghapusan aman** | `shred` / `wipe` / secure erase saat retention habis. |
| **Tidak ada symlink di repo** | **Dilarang** membuat symlink `research/` di dalam repo TITIS atau working directory OpenCode. Symlink `~/titis-research` (jika dipakai) harus di **home directory Owner**, bukan di repo. |
| **Lokasi kanonik** | **`/mnt/titis-research`** adalah mount point kanonik. Semua path absolut dalam dokumen ini mengacu ke `/mnt/titis-research/...`. |

---

## B. STRUKTUR DIREKTORI (`/mnt/titis-research/`)

```
Lokasi kanonik (mount point):  /mnt/titis-research/
Lokasi container image:        /home/ariaajipw/titis-research.img   (contoh; Owner tentukan)

/mnt/titis-research/           ← MOUNT POINT VOLUME TERENKRIPSI (KANONIK)
├── mentah/                    ← DATA MENTAH (Kelas 1 & 2) — PALING SENSITIF
│   ├── BIZ-001/
│   │   ├── notes.md           # Catatan wawancara (tangan/digital)
│   │   ├── audio/             # Rekaman audio (jika izin No.3)
│   │   │   └── interview-001.m4a
│   │   ├── photos/            # Foto layar, dokumen, observasi (jika izin No.4,5)
│   │   │   ├── BIZ-001-doc-schedule-001.jpg
│   │   │   ├── BIZ-001-doc-attendance-001.jpg
│   │   │   └── BIZ-001-obs-admin-001.jpg
│   │   ├── observation-checklist.md
│   │   ├── document-checklist.md
│   │   └── evidence-checklist.md
│   ├── BIZ-002/
│   │   └── ... (struktur sama)
│   ├── BIZ-003/
│   ├── BIZ-004/
│   └── BIZ-005/
│
├── log/                       ← LOG VALIDASI (Kelas 2) — AGREGAT PER BIZ
│   ├── validation-evidence-log.md  # 5 BIZ × 6 indikator + bukti referensi
│   ├── mapping-quickref.md         # Quick ref BIZ-XXX tanpa identitas (untuk lapangan)
│   ├── external-ai-log.md          # Log pengiriman ke AI eksternal
│   ├── external-ai-snapshot-*.md   # Snapshot data yang dikirim ke external AI
│   └── incident-log.md             # Insiden keamanan/privasi (jika ada)
│
└── administrasi/              ← ADMINISTRATIF (Kelas 1) — PALING SENSITIF
    ├── identity-key.enc            # Mapping BIZ/RES → identitas asli (TERENKRIPSI FILE-LEVEL)
    ├── consent-forms/              # Formulir Izin Digital (JSON/MD) per BIZ
    │   ├── BIZ-001-consent.json
    │   ├── BIZ-002-consent.json
    │   └── ...
    ├── REF-log.md                  # Catatan penolakan (anonim)
    ├── withdrawal-log.md           # Catatan penarikan izin
    ├── deletion-log.md             # Catatan penghapusan
    └── external-ai-log.md          # (duplicate untuk kemudahan akses)
```

> **Catatan:** Path `~/titis-research` (symlink di home directory Owner) **boleh** dibuat untuk kemudahan akses (`ln -s /mnt/titis-research ~/titis-research`), tetapi **bukan** lokasi kanonik. Semua prosedur verifikasi dan operasi di bawah menggunakan `/mnt/titis-research` sebagai referensi absolut. Symlink **tidak** dibuat di dalam repo TITIS atau working directory OpenCode.

---

## C. IMPLEMENTASI ENKRIPSI (Pilih Satu — Wajib Satu Aktif)

### Opsi 1: LUKS (Linux Native) — **Direkomendasikan untuk Linux**

**Ukuran container:** 4–5 GB direkomendasikan (bukan 2 GB) untuk mengakomodasi rekaman audio 5 bisnis. Owner menyesuaikan `count=4096` (4GB) atau `count=5120` (5GB).

```bash
# 1. Buat file container (contoh 4GB)
sudo dd if=/dev/zero of=/home/ariaajipw/titis-research.img bs=1M count=4096

# 2. Format LUKS2
sudo cryptsetup luksFormat --type luks2 /home/ariaajipw/titis-research.img
# → Masukkan passphrase KUAT (simpan di password manager)

# 3. Buka container (membuat device mapper)
sudo cryptsetup open /home/ariaajipw/titis-research.img titis-research
# → Device mapper: /dev/mapper/titis-research

# 4. Format filesystem
sudo mkfs.ext4 /dev/mapper/titis-research

# 5. Mount (memerlukan sudo)
sudo mkdir -p /mnt/titis-research
sudo mount /dev/mapper/titis-research /mnt/titis-research
sudo chown ariaajipw:ariaajipw /mnt/titis-research

# 6. Buat struktur direktori (tidak perlu sudo setelah chown)
mkdir -p /mnt/titis-research/{mentah,log,administrasi}
mkdir -p /mnt/titis-research/mentah/BIZ-{001..005}/{audio,photos}
mkdir -p /mnt/titis-research/administrasi/consent-forms

# 7. Symlink opsional di home Owner (DI LUAR REPO)
ln -s /mnt/titis-research ~/titis-research

# 8. Unmount saat selesai
sudo umount /mnt/titis-research
sudo cryptsetup close titis-research
```

> **Operasi yang memerlukan `sudo`:** `cryptsetup open`, `cryptsetup close`, `mount`, `umount`, `mkdir -p /mnt/titis-research`, `chown`. Operasi di dalam `/mnt/titis-research` (setelah mount + chown) **tidak** memerlukan sudo.

**Daily mount script** (simpan di `~/mount-research.sh` — **hanya Owner yang bisa eksekusi**):
```bash
#!/bin/bash
# mount-research.sh — Daily start procedure
# Requires: sudo privileges, passphrase in password manager

set -euo pipefail

CONTAINER="/home/ariaajipw/titis-research.img"
MAPPER="titis-research"
MOUNTPOINT="/mnt/titis-research"

echo "[1/4] Opening LUKS container..."
sudo cryptsetup open "$CONTAINER" "$MAPPER"

echo "[2/4] Mounting filesystem..."
sudo mount /dev/mapper/"$MAPPER" "$MOUNTPOINT"

echo "[3/4] Verifying mount..."
if mountpoint -q "$MOUNTPOINT"; then
    echo "    OK: $MOUNTPOINT is mounted"
    findmnt -n -o SOURCE,FSTYPE,OPTIONS "$MOUNTPOINT"
else
    echo "    FAIL: $MOUNTPOINT not mounted"
    exit 1
fi

echo "[4/4] Verifying encryption layer..."
if lsblk -no FSTYPE /dev/mapper/"$MAPPER" | grep -q crypto_LUKS; then
    echo "    OK: LUKS encryption active"
else
    echo "    WARNING: Could not verify LUKS layer on mapper"
fi

echo "Research volume ready at $MOUNTPOINT"
```

**Daily unmount script** (simpan di `~/unmount-research.sh`):
```bash
#!/bin/bash
# unmount-research.sh — Daily shutdown procedure

set -euo pipefail

MAPPER="titis-research"
MOUNTPOINT="/mnt/titis-research"

echo "[1/3] Syncing filesystem..."
sync

echo "[2/3] Unmounting..."
sudo umount "$MOUNTPOINT"

echo "[3/3] Closing LUKS container..."
sudo cryptsetup close "$MAPPER"

echo "Verifying cleanup..."
if mountpoint -q "$MOUNTPOINT"; then
    echo "    WARNING: $MOUNTPOINT still mounted!"
    exit 1
else
    echo "    OK: $MOUNTPOINT unmounted"
fi

if [ -e /dev/mapper/"$MAPPER" ]; then
    echo "    WARNING: /dev/mapper/$MAPPER still exists!"
    exit 1
else
    echo "    OK: LUKS container closed"
fi

echo "Research volume securely locked."
```

> **Failure handling:** Jika `mount` gagal, jangan lanjutkan; cek `dmesg | tail` dan `cryptsetup status titis-research`. Jika sistem crash saat volume mounted: saat boot berikutnya, container **tidak** auto-mount (by design). Jalankan `mount-research.sh` manual. Jika `umount` gagal (device busy): `lsof /mnt/titis-research` → tutup aplikasi → coba lagi. **Jangan paksa `umount -l`** kecuali darurat; catat di incident-log.

---

### Opsi 2: Veracrypt (Cross-platform)

```bash
# GUI atau CLI
veracrypt --text --create /home/ariaajipw/titis-research.hc \
  --size 2048M --encryption AES --hash sha-512 \
  --filesystem exfat --password <dari-password-manager> \
  --pim 0 --keyfiles "" --random-source /dev/urandom

# Mount
veracrypt --text --mount /home/ariaajipw/titis-research.hc /mnt/titis-research \
  --password <dari-password-manager> --pim 0 --keyfiles ""

# Unmount
veracrypt --text --dismount /mnt/titis-research
```

---

### Opsi 3: Encrypted Disk Image (macOS) / BitLocker (Windows Pro)

- **macOS:** `hdiutil create -size 2g -encryption AES-256 -fs APFS -volname "TITIS Research" ~/titis-research.dmg`
- **Windows:** BitLocker pada VHDX atau drive terpisah

---

## D. KUNCI ENKRIPSI & PASSWORD MANAGEMENT

| Item | Aturan |
|------|--------|
| **Passphrase LUKS/Veracrypt** | ≥ 20 karakter, random, **hanya di password manager** (Bitwarden/1Password/KeePassXC) |
| **Tidak** di file teks, catatan fisik, clipboard history, environment variable |
| **Keyfile** (jika dipakai) | Simpan di USB hardware token (YubiKey/Nitrokey) atau password manager |
| **Backup passphrase** | Simpan di **password manager kedua** (mis. Bitwarden + KeePassXC) / physical backup di safe |
| **Rotasi** | Tidak perlu rotasi selama P0-05–P0-07; baru generate baru untuk siklus validasi berikutnya |

---

## E. BACKUP STRATEGY

| Aspek | Detail |
|-------|--------|
| **Frekuensi** | Harian (setelah setiap hari wawancara) / Mingguan minimal |
| **Tujuan** | Drive eksternal terenkripsi (LUKS/Veracrypt/BitLocker) **terpisah** dari primary |
| **Lokasi backup** | Fisik terpisah (mis. USB drive di safe, atau drive eksternal di lokasi lain) |
| **Metode** | `rsync -av --delete /mnt/titis-research/ /mnt/backup-titis-research/` (kedua volume mounted) |
| **Verifikasi** | `diff -r /mnt/titis-research /mnt/backup-titis-research` setelah sync |
| **Retensi backup** | Sama dengan primary: hapus 30 hari pasca P0-07 / 14 hari Stop / 7 hari withdrawal |
| **Tidak** backup ke cloud, NAS non-encrypted, Google Drive, dll |

---

## F. VERIFIKASI SEBELUM P0-05 MULAI (Wajib Dicentang)

> **Catatan penting:** Verifikasi di bawah membedakan:
> - **Planned configuration** — sesuai rencana di dokumen ini
> - **Actual infrastructure** — yang sudah dibuat Owner di sistem
> - **Verified infrastructure** — yang sudah diverifikasi lolos tes di bawah
>
> Jangan mengklaim "verified" sebelum Owner menjalankan dan mencentang setiap item.

| No | Verifikasi | Cara Cek (Read-only / Owner Operations) | Status |
|----|------------|------------------------------------------|--------|
| 1 | Volume terenkripsi bisa di-mount & unmount | Jalankan `~/mount-research.sh` → `mount | grep /mnt/titis-research` → muncul. Lalu jalankan `~/unmount-research.sh` → verifikasi `mountpoint -q /mnt/titis-research` → **false** | [ ] |
| 2 | Struktur direktori `mentah/`, `log/`, `administrasi/` ada di mount point kanonik | `ls -la /mnt/titis-research/` → menunjukkan 3 folder | [ ] |
| 3 | Subfolder `BIZ-001` s.d. `BIZ-005` dapat dibuat (write test) | `mkdir -p /mnt/titis-research/mentah/BIZ-TEST && rmdir /mnt/titis-research/mentah/BIZ-TEST` → sukses | [ ] |
| 4 | Filesystem terenkripsi & aktif saat mounted | `findmnt -n -o SOURCE,FSTYPE,OPTIONS /mnt/titis-research` → SOURCE menunjukkan `/dev/mapper/titis-research`, FSTYPE `ext4` (atau sesuai), OPTIONS mengandung `rw` | [ ] |
| 5 | Layer enkripsi LUKS terverifikasi | `cryptsetup status titis-research` → output mengandung `cipher: aes-xts-plain64` (atau sesuai), `device: /home/ariaajipw/titis-research.img` | [ ] |
| 6 | `.gitignore` di repo TITIS mengandung `research/` (safeguard sekunder) | `grep -q '^research/$' /home/ariaajipw/Projects/projects/Titis/tis/.gitignore && echo "OK"` → prints OK | [ ] |
| 7 | **Git repository check** — hanya jika repo TITIS **adalah** Git repo | `cd /home/ariaajipw/Projects/projects/Titis/tis && git rev-parse --is-inside-work-tree 2>/dev/null && git check-ignore /mnt/titis-research/mentah/BIZ-001/notes.md 2>&1 || echo "Not a Git repo or path not ignored (expected for external path)"` | [ ] |
| 8 | Working directory OpenCode **bukan** parent dari `/mnt/titis-research` | `pwd` (di session OpenCode) → output **tidak** mengandung `/mnt/titis-research` | [ ] |
| 9 | Backup drive terenkripsi siap & bisa mount + write test | Mount backup drive → `mkdir -p /mnt/backup-titis-research/test && rmdir /mnt/backup-titis-research/test` → sukses | [ ] |
| 10 | `shred` / `wipe` / `nwipe` tersedia | `which shred` / `which wipe` / `which nwipe` → minimal satu ada | [ ] |
| 11 | Password manager punya passphrase LUKS/Veracrypt | Buka password manager, cek entry → passphrase ≥ 20 char, random | [ ] |
| 12 | Owner mengerti: **tidak pernah** copy data `research/` ke repo, cloud, WhatsApp, email | Verbal confirmation (Owner states understanding) | [ ] |
| 13 | Owner mengerti: `.gitignore` **hanya** safeguard sekunder untuk file yang *secara tidak sengaja* dibuat di dalam repo; **bukan** proteksi untuk data di `/mnt/titis-research` | Verbal confirmation | [ ] |

---

## G. OPERASIONAL HARIAN (During P0-05)

### G.1 Ringkasan Privilege

| Operasi | Perlu `sudo`? | Catatan |
|---------|---------------|---------|
| `cryptsetup open` (buka container LUKS) | **YA** | Membutuhkan akses ke `/dev/mapper/` |
| `cryptsetup close` (tutup container LUKS) | **YA** | Membutuhkan akses ke `/dev/mapper/` |
| `mount /dev/mapper/... /mnt/titis-research` | **YA** | Mount ke system directory |
| `umount /mnt/titis-research` | **YA** | Unmount system directory |
| `mkdir -p /mnt/titis-research` (pembuatan mount point awal) | **YA** | Hanya sekali saat setup pertama |
| `chown` (pemilik mount point) | **YA** | Hanya sekali saat setup pertama |
| Operasi di dalam `/mnt/titis-research/` (read/write file, mkdir BIZ-XXX) | **TIDAK** | Setelah `chown` ke Owner |
| `rsync` backup (kedua volume mounted) | **TIDAK** | Jika backup drive owned by Owner |

> **Praktik:** Owner menjalankan `~/mount-research.sh` dan `~/unmount-research.sh` (keduanya memakai `sudo` internal). Selama sesi, Owner bekerja sebagai user biasa di `/mnt/titis-research/`.

### G.2 Prosedur Harian Lengkap

**DAILY START — Sebelum Wawancara Pertama Hari Itu:**

1. Jalankan `~/mount-research.sh` (meminta passphrase dari password manager via `sudo`)
2. Verifikasi output script: mount OK, encryption layer OK
3. Buka file `log/validation-evidence-log.md` (read-only) untuk review konteks BIZ sebelumnya
4. Siapkan `mapping-quickref.md` untuk referensi lapangan

**DURING INTERVIEW / OBSERVASI:**

- Simpan **semua** file mentah langsung ke `/mnt/titis-research/mentah/BIZ-XXX/`
- Nama file: `BIZ-XXX-doc-<jenis>-<n>.jpg` / `BIZ-XXX-obs-<area>-<n>.jpg` / `interview-<n>.m4a`
- Catat timestamp di `notes.md` per BIZ

**DAILY SHUTDOWN — Setelah Wawancara Terakhir Hari Itu:**

1. Update `identity-key.enc` (file-level encrypt) dengan mapping BIZ/RES baru
2. Update `validation-evidence-log.md` dengan entri baru (Kelas 2)
3. Update `mapping-quickref.md` (quick ref tanpa identitas)
4. Jalankan backup harian:
   ```bash
   rsync -av --delete /mnt/titis-research/ /mnt/backup-titis-research/
   diff -r /mnt/titis-research /mnt/backup-titis-research
   ```
5. Jalankan `~/unmount-research.sh`
6. Verifikasi output: unmount OK, LUKS container closed OK

### G.3 Failure Handling

| Skenario | Tindakan |
|----------|----------|
| `mount-research.sh` gagal di `cryptsetup open` | Cek passphrase di password manager; cek file container exists; `dmesg | tail` |
| `mount-research.sh` gagal di `mount` | Cek `/dev/mapper/titis-research` exists; `fsck` jika perlu (volume unmounted) |
| `umount` gagal: "target is busy" | `lsof /mnt/titis-research` → tutup editor/terminal di folder tersebut → coba lagi |
| Sistem crash / power loss saat volume mounted | Saat reboot: container **tidak** auto-mount. Jalankan `mount-research.sh` manual. Cek `fsck` otomatis saat mount. |
| `cryptsetup status` menunjukkan mapper tidak ada tapi mount point masih ada | `sudo umount /mnt/titis-research` (force jika perlu) → `sudo cryptsetup close titis-research` (jika mapper ada) → catat di `incident-log.md` |
| Backup `diff` menunjukkan perbedaan | **Jangan** hapus data primary. Investigasi: file mana beda? Apakah rsync gagal partial? Re-run `rsync` → `diff` ulang. |

### G.4 Verifikasi Pasca-Shutdown (Wajib Setiap Hari)

Setelah `unmount-research.sh` selesai, Owner **wajib** memverifikasi:

```bash
# 1. Mount point benar-benar unmounted
mountpoint -q /mnt/titis-research && echo "STILL MOUNTED - FAIL" || echo "UNMOUNTED - OK"

# 2. LUKS container benar-benar closed
[ -e /dev/mapper/titis-research ] && echo "MAPPER EXISTS - FAIL" || echo "CLOSED - OK"

# 3. File container tidak terbuka oleh proses lain
lsof /home/ariaajipw/titis-research.img && echo "STILL OPEN - FAIL" || echo "FREE - OK"
```

**Hanya jika ketiga cek di atas "OK", sesi hari itu dianggap securely closed.** Catat di `log/incident-log.md` jika ada anomali.

---

## H. LARANGAN KERAS (Security Violations)

| Larangan | Konsekuensi Jika Dilanggar |
|----------|---------------------------|
| ❌ Copy `research/` ke repo Git | Data bocor ke history → **Incident response wajib** (git-filter-repo, force push, notifikasi) |
| ❌ Upload `research/` ke cloud/Google Drive/Dropbox | Data di server pihak ketiga → **Incident response** |
| ❌ Kirim file `research/mentah/` via WhatsApp/Email | Data di server messaging → **Incident response** |
| ❌ Buka `identity-key.enc` di perangkat non-Owner | Mapping identitas terbuka → **Incident response** |
| ❌ Share passphrase ke siapapun | Kehilangan kontrol enkripsi → **Rotate passphrase immediately** |
| ❌ Simpan passphrase di file teks / catatan / clipboard | Bisa dibaca malware/shoulder surf → **Rotate passphrase** |
| ❌ Biarkan volume mounted unattended | Risiko akses tidak sah → **Auto-unmount script / timeout** |

---

## I. INCIDENT RESPONSE (Jika Pelanggaran Terjadi)

1. **Segera** unmount volume research: jalankan `~/unmount-research.sh` (atau manual `sudo umount /mnt/titis-research && sudo cryptsetup close titis-research`)
2. **Catat** di `/mnt/titis-research/administrasi/incident-log.md` (jika volume masih mounted) atau `~/incident-log-emergency.md` (jika volume sudah unmounted): waktu, jenis pelanggaran, data terekspos, siapa tahu
3. **Evaluasi** risiko re-identifikasi (cek `11-REIDENTIFICATION-CHECKLIST.md`)
4. **Jika Git**: `git-filter-repo` → force push (Owner only)
5. **Jika Cloud**: Hapus file + empty trash + ajukan data deletion request ke provider
6. **Jika WhatsApp/Email**: Hapus pesan + minta penerima hapus (best effort)
7. **Rotate** passphrase LUKS/Veracrypt → re-encrypt volume → update password manager
8. **Laporkan** ke Owner TITIS (jika bukan Owner yang menemukan)
9. **Review** prosedur & perbaiki kebocoran
10. **Verifikasi pasca-insiden**: Jalankan `~/mount-research.sh` → cek integritas data → `~/unmount-research.sh` → verifikasi pasca-shutdown (G.4)

---

**Versi:** 1.1 — Rencana (belum diverifikasi infrastruktur) — **Remediated per Audit B-1, B-2**
**Berdasarkan:** P0-01 §10.1.9; OD-07 D1–D14; G17; G19
**Tidak mengubah keputusan OD-07, G17, G19**

> **CATATAN PENTING:** Dokumen ini adalah **rencana**. Infrastructure `research/` **belum dibuat**. Owner **harus** membuat & memverifikasi (bagian F) **sebelum** P0-05 dimulai. Jangan klaim "encrypted storage exists" sebelum diverifikasi independen.
>
> **Perubahan v1.1:** (1) Lokasi kanonik ditetapkan ke `/mnt/titis-research`; symlink `~/titis-research` opsional di home Owner, bukan di repo. (2) Verifikasi §F diperbaiki: gunakan path absolut `/mnt/titis-research`, `git check-ignore` hanya jika repo adalah Git repo, tambah verifikasi layer enkripsi (`cryptsetup status`, `findmnt`). (3) Operasional harian §G diperjelas: `sudo` hanya untuk mount/unmount/container ops; script `mount-research.sh`/`unmount-research.sh` disediakan; failure handling & verifikasi pasca-shutdown ditambahkan. (4) Container size diperbesar ke 4–5 GB.