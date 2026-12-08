---
name: titis-doc-audit
description: "Audit TITIS documentation consistency and governance. Audit konsistensi dokumentasi, status keputusan, dan referensi TITIS."
metadata:
  opencode/autoinvoke: false
---

# TITIS Documentation Audit — Quick Audit (v1)

## Identitas

- Skill ID: `titis-doc-audit` (diturunkan dari nama folder).
- Invocation eksplisit: `@titis-doc-audit`.
- Mode v1: **Quick Audit** — satu-satunya mode yang diimplementasikan.
- Operasi: `read` dan `glob` saja.

## Batas read-only

- Jangan gunakan write/edit/patch, shell, grep, subagent, webfetch/websearch, filesystem eksternal, atau operasi Git yang menulis.
- Jangan membuat file laporan; hasil audit hanya di chat.
- Jangan memindahkan atau mengubah file apa pun.
- Jangan mengubah keputusan, status dokumen, atau status keputusan Owner.
- Jika informasi tidak dapat diverifikasi lewat `read`/`glob`, tulis `NOT VERIFIED`.
- Jangan mengklaim `PASS` bila sumber belum selesai diperiksa; pemeriksaan yang tidak dijalankan ditulis `NOT RUN`.

## Sumber dinamis

Baca ulang setiap audit; jangan hardcode revisi, status, nama file anomali, atau nomor baris.

- Status dokumen: `PRD.md` §0.1.
- Status keputusan: `PRD.md` §0.2 dan §14.
- `Provisional` adalah penanda eksperimental, bukan status keputusan.
- `Not Decided` bukan status tambahan.
- Jika bukti persetujuan Owner atas revisi `AGENTS.md` yang berlaku (termasuk Rev 7/8 bila masih dirujuk) tidak ditemukan, tandai `NOT VERIFIED`; jangan menganggap draft sebagai `Approved`.

## Urutan audit

1. Baca `AGENTS.md`, `README.md`, `PRD.md`, `ARCHITECTURE.md`, `DESIGN.md`, `TASK.md`, dan `docs/README.md`.
2. Jalankan `glob *.md` untuk inventaris Markdown root.
3. Jalankan `glob docs/**/*.md` untuk inventaris dokumentasi pendukung.
4. Jalankan Q01–Q08.
5. Susun laporan chat; jangan menulis file.

## Q01 — Canonical Document Structure

- Verifikasi keberadaan enam dokumen kanonis: `README.md`, `PRD.md`, `ARCHITECTURE.md`, `DESIGN.md`, `TASK.md`, `AGENTS.md`.
- Inventaris Markdown root dengan `glob *.md`.
- File tambahan dilaporkan sebagai **observasi**, bukan pelanggaran otomatis.
- Finding key: `Q01:<nama-file>`.

## Q02 — Document Status

- Baca status aktual dari header setiap dokumen kanonis.
- Pisahkan `Draft`, `Ready for Owner Review`, dan `Approved`.
- Jangan hardcode revisi atau menyimpulkan approval dari draft.
- Catat bukti file dan bagian header.
- Finding key: `Q02:<DOKUMEN>`.

## Q03 — Decision Status

- Gunakan `PRD.md` §14 sebagai satu-satunya sumber status keputusan.
- Periksa ID ganda/duplikat dan ID yang dirujuk tetapi tidak terdefinisi.
- Pisahkan `Approved`, `Proposed`, `Open`, dan `Superseded`.
- `Provisional` bukan status keputusan; `Not Decided` bukan status tambahan.
- Finding key: `Q03:<ID>`.

## Q04 — Cross-Document Status

- Periksa status yang dinyatakan `README.md`, `PRD.md`, `TASK.md`, dan dokumen relevan.
- Jangan menetapkan status jika ada kontradiksi; laporkan kontradiksinya.
- Gunakan `NOT VERIFIED` jika bukti belum cukup.
- Finding key: `Q04:<objek-status>`.

## Q05 — Supporting Documentation Index

- Bandingkan `docs/README.md` dengan hasil `glob docs/**/*.md`.
- Laporkan file yang tidak terindeks dan entri indeks tanpa file.
- Jangan membaca isi dokumen pendukung yang tidak diperlukan.
- Finding key: `Q05:<path>`.

## Q06 — Relative Links

- Periksa link relatif hanya pada isi file yang benar-benar dibaca.
- Jangan menyatakan seluruh project bebas broken link bila seluruh scope belum diperiksa.
- Link di luar scope ditandai `NOT VERIFIED`.
- Finding key: `Q06:<file>-><target>`.

## Q07 — Section References

- Periksa referensi section (`§`) yang berada dalam scope pembacaan.
- Bukti harus menunjuk heading yang benar pada file yang dirujuk.
- Jangan menganggap nomor section valid tanpa heading pendukung.
- Finding key: `Q07:<file>#<section>`.

## Q08 — Known Structure Anomalies

- Laporkan file Markdown root tambahan sebagai **observed anomaly**.
- Bedakan observed anomaly dari **confirmed policy violation**.
- Periksa keberadaan `FINAL-REPORT.md`, `STAGE-9-PLAN-v2.md`, dan dokumen pendukung tak terindeks melalui filesystem setiap audit; jangan hardcode bahwa file tersebut ada.
- Jangan memindahkan atau mengubah file tersebut.
- Jika status approval aturan tidak dapat dibuktikan, tulis `NOT VERIFIED`.
- Finding key: `Q08:<path>`.

## Model temuan

Setiap temuan memuat:

- **Finding Key** — `<check-id>:<normalized-object>` (contoh: `Q01:FINAL-REPORT.md`).
- **Severity** — Critical / Major / Minor / Observation.
- **Status** — PASS / FAIL / NOT VERIFIED / NOT RUN.
- **File dan line/section**.
- **Evidence**.
- **Problem**.
- **Impact**.
- **Recommendation**.
- **Owner decision required** — Yes/No.

Ordinal hanya berlaku di satu laporan. Jangan membuat audit database atau persistent state.

## Format laporan

Ikuti format laporan `AGENTS.md` §8 yang aktual:

- Task ID.
- Ringkasan perubahan — `tidak ada (read-only)`.
- File yang diubah — `tidak ada`.
- Perintah yang DIJALANKAN — daftar `read` dan `glob`.
- Hasil pengujian — Q01–Q08.
- Pengujian NOT RUN / NOT VERIFIED.
- Konflik atau ketidaksesuaian dokumen.
- Keputusan yang membutuhkan Owner.
- Status akhir — PASS / FAIL / NOT VERIFIED / NOT RUN.

Sertakan tabel temuan setelah field laporan. Gunakan `PASS`, `FAIL`, `NOT VERIFIED`, atau `NOT RUN`; jangan membuat file laporan.

## Batas v1

- Hanya Quick Audit yang tersedia.
- Full Audit belum diimplementasikan. Jika Owner meminta Full Audit, jelaskan bahwa pemeriksaan mendalam membutuhkan checklist tambahan yang belum menjadi bagian v1.
- Jangan berpura-pura menjalankan pemeriksaan Full Audit.
