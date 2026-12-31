# Laporan Task PD-27-01 — TITIS Local Database Foundation

| Atribut | Nilai |
|---|---|
| Dokumen | Laporan teknis pendukung — bukan sumber keputusan |
| Task ID | PD-27-01 |
| Status task | `Done` — Owner-confirmed, 24 Desember 2026 |
| Otorisasi Owner | 23 Desember 2026 (`TASK.md` §2.1) |
| Tanggal laporan | 24 Desember 2026 |
| Owner | Aria |
| Lingkup | Fondasi database lokal Class Booking untuk pembelajaran lokal, di luar fase implementasi produk dan gate |
| Dasar | [`TASK.md` §2.1](../../TASK.md); [`PRD.md` §14](../../PRD.md) (PD-27, OD-02, OD-04) |

## 1. Ringkasan dan Batas

Laporan ini mencatat penyelesaian PD-27-01 berdasarkan **bukti runtime yang dilaporkan Owner** dan **audit statis worktree**. Task ini adalah pembelajaran Class Booking lokal; penyelesaiannya bukan gate produk dan tidak mengubah status fase, gate, atau keputusan lain.

- Lingkup: konfigurasi Supabase lokal, migration `studios` dan `class_types`, RLS aktif tanpa policy, pencabutan privilege dari `anon` dan `authenticated`, serta seed satu studio fiktif Ruang Teduh.
- Batas: lokal saja. Tidak ada koneksi ke Supabase Cloud, deployment, atau implementasi produksi.
- OD-04 tetap `Provisional`; task ini tidak menetapkan isolasi produksi, multi-tenant, Staff, pembayaran, atau integrasi aplikasi.
- Status `Done` mengikuti konfirmasi Owner; tidak ada klaim pengujian runtime independen oleh agent.

## 2. Lingkup dan Environment

| Aspek | Nilai |
|---|---|
| Runtime database | Lokal saja |
| Container runtime | Docker Engine berjalan dan dapat diakses (bukan hanya Docker Desktop) |
| PostgreSQL | Major 17 sesuai `supabase/config.jsonc` (`db.major_version`) |
| Supabase CLI | Versi 3.8.0 tercatat eksak di `pnpm-lock.yaml` dan dikonfirmasi terpasang; `package.json` mendeklarasikan dependency `supabase` (`^3.8.0`). Tidak ada klaim bahwa versi CLI pada bukti runtime Owner terbukti secara independen |
| Invokasi perintah | `pnpm exec supabase ...` |
| Layanan lokal | Stack lokal hanya menjalankan PostgreSQL; layanan lain dikecualikan melalui `--exclude` pada perintah start |
| Jaringan/cloud | Tidak ada koneksi ke Supabase Cloud, deployment, atau implementasi produksi |

Konfigurasi lokal yang relevan (`supabase/config.jsonc`):

- `api.auto_expose_new_tables = false`
- `auth.enable_signup = false`
- Provider email (`auth.email.enabled = true`) tetap aktif dalam konfigurasi, sedangkan signup dinonaktifkan
- `--exclude` pada perintah start secara eksplisit mengecualikan Auth (`gotrue`)

## 3. File dan Urutan Implementasi

| Urutan | Path | Peran |
|---|---|---|
| 1 | `supabase/migrations/20261223153131_create_studios.sql` | Membuat `public.studios`; constraint slug unik dan format slug, nama/timezone tidak blank; mengaktifkan RLS; mencabut semua privilege dari `anon` dan `authenticated` |
| 2 | `supabase/migrations/20261224052938_create_class_types.sql` | Membuat `public.class_types` dengan `studio_id uuid not null references public.studios(id)`; unique index `class_types_studio_name_unique` pada `(studio_id, lower(btrim(name)))`; mengaktifkan RLS; mencabut semua privilege dari `anon` dan `authenticated` |
| 3 | `supabase/seed.sql` | Seed studio fiktif `Ruang Teduh` dan tiga class type |

**Konfirmasi Owner (24 Desember 2026):** Owner menyatakan kedua migration ditulis sendiri oleh Owner, dibaca, dan direview sebelum diterapkan.

Dependensi: `class_types` bergantung pada `studios`; migration `studios` harus diterapkan sebelum migration `class_types`, lalu seed dijalankan.

File pendukung:

- `supabase/config.jsonc` — konfigurasi Supabase lokal; perubahan worktree saat ini menetapkan `api.auto_expose_new_tables` ke `false`
- `supabase/README.md` — runbook lokal dan batas keamanan
- `package.json`, `pnpm-lock.yaml` — dependency Supabase CLI 3.8.0
- `TASK.md` — status task, otorisasi, dan kriteria selesai

## 4. Perintah Lokal dan Batas Aman

Perintah start di bawah ini dipertahankan byte-for-byte dari [`supabase/README.md`](../../supabase/README.md); provenance-nya adalah runbook lokal yang sudah ada sebelumnya. Daftar `--exclude` tidak diubah dan secara eksplisit mengecualikan Auth/`gotrue`. Perintah ini terdokumentasi sebagai prosedur validasi Owner dan tidak diamati sebagai invokasi runtime independen:

```bash
pnpm exec supabase start --exclude gotrue,realtime,storage-api,imgproxy,kong,mailpit,postgrest,postgres-meta,studio,edge-runtime,logflare,vector,supavisor
```

Periksa status lokal:

```bash
pnpm exec supabase status
```

Bangun ulang database lokal dari migration dan seed:

```bash
pnpm exec supabase db reset
```

Batas flag dan keamanan:

- Jangan gunakan `--remote`, `--yes`, `--linked`, atau `--db-url` untuk task ini.
- `supabase db reset` hanya diizinkan pada database lokal task ini setelah dipastikan seluruh data yang terkena reset sintetis dan dapat dibuang.
- Tidak ada koneksi ke Supabase Cloud, deployment, atau implementasi produksi.
- Semua perubahan skema melalui file migration di `supabase/migrations/`.

## 5. Bukti Penerimaan Enam Kriteria

**Pemisahan sumber bukti:** kolom "Bukti runtime (dilaporkan Owner)" berasal dari laporan Owner; kolom "Audit statis worktree" berasal dari pembacaan file aktual di worktree. Agent **tidak** menjalankan ulang perintah runtime atau `supabase db reset`; tidak ada verifikasi runtime independen.

| # | Kriteria selesai (`TASK.md` §2.1) | Bukti runtime (dilaporkan Owner) | Audit statis worktree | Status |
|---|---|---|---|---|
| 1 | `supabase db reset` berhasil membangun ulang database lokal dari migration dan seed | Owner melaporkan reset lokal berhasil dari migration dan seed | Kedua file migration dan `supabase/seed.sql` tersedia; urutan migration dan dependensi `studios` → `class_types` sesuai | Done — Owner-confirmed |
| 2 | RLS aktif pada `studios` dan `class_types` tanpa policy | Owner melaporkan RLS aktif pada kedua tabel tanpa policy | Kedua migration memuat `alter table ... enable row level security;`; tidak ada pernyataan `create policy` pada kedua file | Done — Owner-confirmed |
| 3 | `anon` dan `authenticated` tidak memiliki privilege pada kedua tabel | Owner melaporkan kedua role tidak memiliki privilege pada kedua tabel | Kedua migration memuat `revoke all on table ... from anon, authenticated;`; `api.auto_expose_new_tables = false` dukungan konfigurasi lokal | Done — Owner-confirmed |
| 4 | `class_types` tanpa `studio_id` atau dengan studio yang tidak valid ditolak | Owner melaporkan ID studio missing/NULL/invalid ditolak | `studio_id uuid not null references public.studios(id)` menegakkan wajib isi dan foreign key | Done — Owner-confirmed |
| 5 | Nama kelas duplikat dalam studio yang sama ditolak, termasuk variasi kapitalisasi dan spasi awal/akhir | Owner melaporkan nama duplikat dalam studio yang sama ditolak, termasuk variasi kapitalisasi dan spasi awal/akhir | Unique index `class_types_studio_name_unique` pada `(studio_id, lower(btrim(name)))` menormalkan kapitalisasi dan spasi awal/akhir | Done — Owner-confirmed |
| 6 | Seed menghasilkan tepat satu studio sintetis Ruang Teduh yang dapat diverifikasi setelah reset | Owner melaporkan hasil akhir 1 studio dan 3 class type; satu studio fiktif Ruang Teduh dengan Hatha, Vinyasa, dan Yin Yoga | `seed.sql` membuat studio `Ruang Teduh` dan tiga class type tanpa duplikasi berbasis `studio_id` dan `lower(btrim(name))` | Done — Owner-confirmed |

### Hasil akhir setelah reset (Owner-confirmed)

- **1 studio sintetis:** `Ruang Teduh` (slug `ruang-teduh`, timezone `Asia/Jakarta`)
- **3 class type:** `Hatha Yoga`, `Vinyasa Yoga`, `Yin Yoga`
- Tidak ada data nyata; tidak ada deployment atau koneksi cloud.

## 6. Provenance, Batas Verifikasi, dan Dampak

- Commit setup `948d847fc3d98a81c41d38399ea396e3146b56e4` (`chore(supabase): configure local Class Booking foundation`) memuat baseline konfigurasi dan tooling (`supabase/config.jsonc`, `package.json`, `pnpm-lock.yaml`, `supabase/.gitignore`).
- Migration, seed, README, dan perubahan konfigurasi saat ini direview dari **worktree**; laporan ini tidak menyiratkan bahwa reset dijalankan dari committed `HEAD` dan tidak mengaitkan hasil reset dengan checksum runtime yang tidak diberikan.
- Bukti runtime sepenuhnya berasal dari laporan Owner; tidak ada perintah runtime yang dijalankan oleh agent. Pemeriksaan CLI terbatas pada `supabase --version` dan `supabase start --help` yang dijalankan main agent di luar repository. Pengujian runtime independen, Supabase Cloud, deployment, dan implementasi produksi: **NOT RUN**.
- Laporan ini tidak mengklaim hasil review model independen; review model (jika ada) adalah proses terpisah dan bukan bukti runtime.
- Penyelesaian PD-27-01 tidak menyatakan gate G0–G6 `Lolos`, tidak memulai Phase 3/4, dan tidak mengubah status `Product Implementation`, status task/fase lain, status OD-04 (`Provisional`), atau keputusan `Open`/`Proposed` lainnya.

## 7. Referensi

- [`TASK.md` — §2.1 PD-27-01](../../TASK.md)
- [`supabase/README.md` — runbook lokal](../../supabase/README.md)
- [`docs/README.md` — indeks dokumentasi pendukung](../README.md)
