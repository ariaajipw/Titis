# Template Mapping Anonimisasi Bisnis (BIZ/RES) & Prosedur Kunci Identitas

**TITIS — Integrated Business Website / Website Bisnis Terintegrasi**
**Market Validation Phase 0 (P0-05)**
**Protokol: P0-01 Evidence Collection Protocol (TASK.md §10.1.6, §10.1.7)**

> **Prinsip:** Identitas bisnis dan responden **dipisahkan** dari bukti validasi. Hanya Owner TITIS yang memegang kunci mapping.

---

## A. TEMPLATE MAPPING BIZ / RES

### A.1 Tabel Mapping Utama (Hanya Owner Akses)

| Kode Sesi (BIZ) | Kode Responden (RES) | Nama Bisnis Asli | Nama Responden Asli | Peran Responden | Kontak Follow-up (jika diizinkan) | Segmen | Tanggal Wawancara | Status Izin (Granular) | Catatan |
|-----------------|----------------------|------------------|---------------------|-----------------|-----------------------------------|--------|-------------------|------------------------|---------|
| BIZ-001 | RES-001 | _______________ | _______________ | [ ] Pemilik / [ ] Pengambil Keputusan | _______________ | SEG-01 | _______________ | [Daftar no. yg disetujui] | _______________ |
| BIZ-002 | RES-002 | _______________ | _______________ | [ ] Pemilik / [ ] Pengambil Keputusan | _______________ | SEG-01 | _______________ | [Daftar no. yg disetujui] | _______________ |
| BIZ-003 | RES-003 | _______________ | _______________ | [ ] Pemilik / [ ] Pengambil Keputusan | _______________ | SEG-01 | _______________ | [Daftar no. yg disetujui] | _______________ |
| BIZ-004 | RES-004 | _______________ | _______________ | [ ] Pemilik / [ ] Pengambil Keputusan | _______________ | SEG-01 | _______________ | [Daftar no. yg disetujui] | _______________ |
| BIZ-005 | RES-005 | _______________ | _______________ | [ ] Pemilik / [ ] Pengambil Keputusan | _______________ | SEG-01 | _______________ | [Daftar no. yg disetujui] | _______________ |

> **Aturan Kode:**
> - `BIZ-XXX`: 3 digit, urutan rekrutmen (001–005 per siklus P0-05)
> - `RES-XXX`: 3 digit, sama dengan BIZ karena 1 responden formal per bisnis (D2)
> - Jika wawancara lanjutan dengan responden yang sama: tetap `RES-XXX`, catat di kolom Catatan
> - Reset per siklus validasi segmen baru (BIZ-001 baru)

---

### A.2 Tabel Referensi Cepat (Untuk Peneliti Saat Wawancara — Tanpa Identitas)

| BIZ | Segmen | Tanggal | Lokasi | Izin Rekam Audio | Izin Foto | Izin Dokumen | Izin Observasi | Status |
|-----|--------|---------|--------|------------------|-----------|--------------|----------------|--------|
| BIZ-001 | SEG-01 | _____ | _____ | Ya/Tidak | Ya/Tidak | Ya/Tidak | Ya/Tidak | [Terjadwal/Selesai/Batal] |
| BIZ-002 | SEG-01 | _____ | _____ | Ya/Tidak | Ya/Tidak | Ya/Tidak | Ya/Tidak | [Terjadwal/Selesai/Batal] |
| BIZ-003 | SEG-01 | _____ | _____ | Ya/Tidak | Ya/Tidak | Ya/Tidak | Ya/Tidak | [Terjadwal/Selesai/Batal] |
| BIZ-004 | SEG-01 | _____ | _____ | Ya/Tidak | Ya/Tidak | Ya/Tidak | Ya/Tidak | [Terjadwal/Selesai/Batal] |
| BIZ-005 | SEG-01 | _____ | _____ | Ya/Tidak | Ya/Tidak | Ya/Tidak | Ya/Tidak | [Terjadwal/Selesai/Batal] |

> Tabel ini **boleh** dibawa ke lapangan (tanpa kolom identitas asli). Disimpan di `research/log/mapping-quickref.md`.

---

## B. PROSEDUR PENGELOLAAN KUNCI IDENTITAS (SEPARATE IDENTITY-KEY HANDLING)

### B.1 Prinsip Pemisahan

```
┌─────────────────────────────────────────────────────────────┐
│                    OWNER TITIS (Aria Aji)                   │
│  ┌─────────────────────┐   ┌─────────────────────────────┐  │
│  │  FILE KUNCI UTAMA   │   │  FILE BUKTI VALIDASI        │  │
│  │  (Identity Key)     │   │  (Evidence Files)           │  │
│  │                     │   │                             │  │
│  │  BIZ-001 → Nama     │   │  research/mentah/           │  │
│  │  RES-001 → Nama     │   │    BIZ-001/                 │  │
│  │  Kontak WA          │   │      notes.md               │  │
│  │  Izin Granular      │   │      audio/ (jika diizinkan)│  │
│  │                     │   │      photos/ (jika diizinkan)│ │
│  │  Lokasi:            │   │      docs/ (jika diizinkan) │  │
│  │  research/administrasi/    │   │  research/log/             │  │
│  │  identity-key.enc         │   │    validation-evidence-log.md│ │
│  │  (TERENKRIPSI, TERPISAH)  │   │                             │  │
│  └─────────────────────┘   └─────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

### B.2 File Kunci Identitas (`identity-key.enc`)

**Format:** JSON terenkripsi (AES-256 / age / GPG)

```json
{
  "version": "1.0",
  "cycle": "P0-05-SEG-01-2026-XX-XX",
  "created": "2026-XX-XXTXX:XX:XX",
  "updated": "2026-XX-XXTXX:XX:XX",
  "mapping": [
    {
      "biz": "BIZ-001",
      "res": "RES-001",
      "business_name": "Nama Bisnis Asli",
      "respondent_name": "Nama Responden Asli",
      "role": "Pemilik",
      "contact_followup": "08xx-xxxx-xxxx (WA)",
      "segment": "SEG-01",
      "interview_date": "2026-XX-XX",
      "consent_scope": [1,2,5,8,10],
      "notes": "Catatan khusus"
    }
  ],
  "retention": {
    "raw_data_delete_after": "30_days_post_P0-07",
    "log_delete_after": "30_days_post_P0-07",
    "aggregate_archive_after": "6_months_post_G0"
  }
}
```

### B.3 Prosedur Operasional

| Langkah | Aksi | Siapa | Kapan |
|---------|------|-------|-------|
| 1 | Buat `identity-key.json` kosong dengan struktur di atas | Owner | Sebelum P0-05 mulai |
| 2 | Enkripsi file → `identity-key.enc` | Owner | Sebelum P0-05 mulai |
| 3 | Simpan `identity-key.enc` di `research/administrasi/` (volume terenkripsi) | Owner | Sebelum P0-05 mulai |
| 4 | Simpan **passphrase/key dekripsi** di password manager Owner (Bitwarden/1Password/KeePassXC) — **tidak di file teks** | Owner | Selalu |
| 5 | Saat wawancara selesai: update `identity-key.json` → enkripsi ulang → timpa `identity-key.enc` | Owner | Setelah setiap wawancara |
| 6 | File bukti (`research/mentah/BIZ-XXX/`) hanya pakai kode `BIZ-XXX`, **tanpa nama asli** | Peneliti | Selama P0-05 |
| 7 | Validation Evidence Log (`research/log/validation-evidence-log.md`) hanya pakai `BIZ-XXX` | Peneliti | Selama P0-05–P0-06 |
| 8 | Setelah P0-07: hapus `identity-key.enc` (prosedur penghapusan aman) | Owner | Maks 30 hari pasca P0-07 |

### B.4 Larangan Keras

- ❌ **Tidak** menyimpan mapping identitas di repository Git
- ❌ **Tidak** menyimpan mapping identitas di working directory OpenCode
- ❌ **Tidak** mengirim mapping identitas ke AI eksternal
- ❌ **Tidak** menyimpan passphrase di file teks, catatan, atau chat
- ❌ **Tidak** membagikan mapping ke pihak lain (termasuk collaborator)
- ❌ **Tidak** menggunakan nama bisnis asli di file bukti, log, atau laporan

---

## C. PENYIMPANAN DAN RETENSI

| File | Lokasi | Enkripsi | Retensi |
|------|--------|----------|---------|
| `identity-key.enc` | `research/administrasi/` (volume terenkripsi) | Ya (AES-256/age/GPG) | Hapus maks 30 hari pasca P0-07 |
| `mapping-quickref.md` | `research/log/` (volume terenkripsi) | Ya (volume-level) | Hapus maks 30 hari pasca P0-07 |
| File bukti per BIZ | `research/mentah/BIZ-XXX/` | Ya (volume-level) | Hapus maks 30 hari pasca P0-07 |
| Validation Evidence Log | `research/log/validation-evidence-log.md` | Ya (volume-level) | Hapus maks 30 hari pasca P0-07 |

---

## D. PENCATATAN KE KECUALIAN

Jika terjadi insiden (mis. file tertukar, identitas tertulis di catatan mentah):
1. Catat di `research/administrasi/incident-log.md` (tanpa identitas, hanya: `BIZ-XXX`, jenis insiden, tindakan koreksi, tanggal)
2. Lakukan pemeriksaan risiko re-identifikasi
3. Laporkan ke Owner segera

---

**Versi:** 1.0 — Siap pakai P0-05
**Berdasarkan:** P0-01 §10.1.6, §10.1.7, §10.1.8
**Tidak mengubah keputusan OD-07, G17, G19**