# TITIS Security

| Atribut | Nilai |
|---|---|
| Status | **Approved** |
| Versi | 0.2 |
| Tanggal | 2026-12-06 |
| Cakupan | Kontrol keamanan, bukti verifikasi, dan pemetaan referensi untuk TITIS |
| Dokumen induk | `ARCHITECTURE.md` (§1A.13, §10), `PRD.md` (PD-17) |
| Snapshot referensi OWASP | `OWASP/CheatSheetSeries` commit `83c625b11adf15bcd6e4f4957ddc1fe013e6eeac` |

> Dokumen ini merupakan dokumen pendukung. Dokumen ini tidak menetapkan keputusan produk/teknis yang masih `Proposed` atau `Open`, tidak mengubah Decision Register, dan tidak memberi izin implementasi.

## 1. Tujuan dan otoritas

Dokumen ini merangkum kontrol keamanan TITIS, kapan kontrol berlaku, dan bukti yang diperlukan untuk memverifikasinya. Dokumen ini sengaja tidak menyalin isi OWASP Cheat Sheet.

Urutan otoritas:

1. Keputusan Owner dan status Decision Register di `PRD.md` menentukan ruang lingkup serta keputusan produk.
2. `ARCHITECTURE.md` menjadi sumber utama batas dan rancangan teknis TITIS. Di dalamnya, §1A.13 adalah security baseline provisional dari konteks eksperimen teknis, sedangkan §10 adalah rancangan security baseline berbasis risiko yang berstatus `Proposed` melalui PD-17. Keduanya tidak saling menggantikan dan belum boleh dianggap disetujui.
3. `SECURITY.md` menjabarkan kontrol keamanan, penerapan bersyarat, dan bukti verifikasi. Dokumen ini tidak boleh bertentangan dengan, atau menggantikan, dua sumber di atas.
4. OWASP dan dokumentasi resmi vendor adalah referensi teknis, bukan pengambil keputusan untuk TITIS.

Jika ditemukan konflik, asumsi, atau kebutuhan yang belum diputuskan, catat sebagai `NEEDS OWNER DECISION` atau `OPEN`; jangan menyelesaikannya sendiri.

## 2. Konteks dan batas penerapan

- TITIS adalah premium company profile website dengan satu operational feature yang dipilih sesuai kebutuhan klien. Kontrol harus mengikuti fitur yang benar-benar masuk scope.
- Company profile publik tidak memerlukan autentikasi. Dashboard privat memerlukan autentikasi dan authorization yang ditegakkan di server/data ketika dashboard tersebut masuk scope.
- PD-24 menetapkan Next.js App Router sebagai frontend framework. Strategi rendering, backend, jalur akses database, runtime, hosting, dan detail deployment yang masih `Open` harus diputuskan pada waktunya.
- Owner telah menyatakan Supabase dan Cloudflare sebagai arah teknologi. Pencatatan formal di Decision Register masih diperlukan. Pernyataan arah ini **belum** memilih jalur akses database, produk Cloudflare, atau seluruh komponen Supabase.
- Rekomendasi kerja untuk dievaluasi: Supabase PostgreSQL; Supabase Auth untuk dashboard privat; Supabase Storage hanya bila operational module membutuhkan file storage. Cakupan Auth dan Storage belum menjadi keputusan final.
- Jangan mengasumsikan RLS, Drizzle, akses langsung ke Data API, satu database per klien, shared database, atau model tenancy tertentu sebelum keputusan terkait dibuat.

## 3. Katalog kontrol TITIS

Kontrol di bawah adalah baseline yang diusulkan. Status keputusan penaung mengikuti `PRD.md`; daftar ini bukan persetujuan otomatis. Kolom "Berlaku" menunjukkan kapan kontrol mulai wajib dibuktikan.

| ID | Kontrol | Keputusan penaung / status | Berlaku dan bukti minimum |
|---|---|---|---|
| SEC-01 | Threat modeling berbasis aset, workflow, data flow, dan trust boundary. Gunakan brainstorming untuk memahami domain; gunakan STRIDE dan abuse cases sesuai risiko. | PD-17 `Proposed`; OD-02 `Approved` | **Sebelum desain operational feature disetujui.** Dokumentasikan aset, aktor, alur data, trust boundary, ancaman, respons (mitigate/eliminate/transfer/accept), dan risiko residual. Owner meninjau model yang relevan. |
| SEC-02 | Authentication dan session sesuai konteks. Company profile publik tidak memerlukan login; dashboard privat memerlukan autentikasi. | PD-11 `Proposed`; `ARCHITECTURE.md` §7; cakupan Supabase Auth belum diformalkan | **Sebelum dashboard privat dibangun.** Tentukan identity provider, session lifecycle, recovery, dan MFA bila diperlukan; uji login/logout dan akses tanpa sesi. Jangan membangun autentikasi placeholder. |
| SEC-03 | Authorization di sisi server/data: least privilege, deny by default, pemeriksaan pada setiap request, dan object-level access checks. UI hanya UX, bukan security boundary. | OD-14 `Deferred`; OD-03 `Open`; OD-04 `Provisional` | **Sebelum endpoint atau data privat dibuat.** Dokumentasikan aktor × resource × operation. Uji akses yang diizinkan dan yang ditolak. Pola RLS, server-side data access layer, DB grants, atau kombinasinya belum dipilih. |
| SEC-04 | Validasi input pada trust boundary: syntax, semantics, struktur, ukuran, format, dan transisi state workflow. | OD-02 `Approved`; PD-09 `Proposed` | **Per endpoint/modul.** Dokumentasikan kontrak input dan aturan bisnis. Uji malformed, missing, additional, nested, oversized, invalid-range, dan out-of-order requests sesuai fitur. Validasi client tidak menggantikan validasi server. |
| SEC-05 | Perlindungan data dan isolasi klien. Klasifikasikan data (publik, internal, pribadi, rahasia), batasi akses, dan buktikan pemisahan data. Data pribadi pelanggan studio (mis. nama, email, telepon) memerlukan dasar pemrosesan dan retensi yang jelas. | PD-17 `Proposed`; OD-04 `Provisional`; OD-06 `Open`; lihat juga §5 (regulasi data pribadi) | **Sebelum G4 / data klien sungguhan.** Dokumentasikan model isolasi dan jalankan negative tests: identitas/klien A tidak dapat membaca atau mengubah data B. Catat konfigurasi environment/secret dan hasil uji. Deployment pattern tidak otomatis menjamin isolasi. |
| SEC-06 | Query database aman dan privilege minimum. Gunakan parameterized queries untuk nilai; identifier/kolom/urutan berasal dari allowlist yang dikelola aplikasi. | OD-03 `Open`; OD-02 `Approved` | **Saat database dan query layer dipilih.** Review query construction, grants, migrations, constraints, dan pengujian injection. Dokumen ini tidak menetapkan ORM, schema, atau role database. |
| SEC-07 | Secret dan credential tidak berada di repository, browser bundle, URL, command history, atau log. Secret hanya tersedia pada komponen server/workload yang memerlukannya. | OD-03 `Open`; arah Supabase/Cloudflare menunggu pencatatan formal | **Sebelum environment pertama dibuat.** Verifikasi bundle build, konfigurasi environment, permission, rotasi/revocation, dan prosedur insiden sesuai platform. Supabase: publishable key hanya untuk komponen publik; secret key server-only karena melewati RLS, sebaiknya satu key bernama per komponen backend agar dapat dirotasi terpisah. Di Next.js, variabel ber-prefix publik masuk ke bundle browser; secret tidak boleh memakai prefix itu. Penolakan secret key dari browser oleh Supabase adalah lapisan tambahan, bukan pengganti pemisahan. Jangan memakai key legacy (`anon`/`service_role`) untuk pola baru tanpa alasan migrasi. |
| SEC-08 | Logging proporsional terhadap risiko. Catat event keamanan dan aktivitas penting; jangan mencatat password, token, session identifier, secret, connection string, atau data sensitif tanpa dasar dan perlindungan yang sah. | PD-17 `Proposed`; OD-06 `Open` | **Saat modul dan operasi dirancang.** Tentukan event, retensi, dan akses log. Verifikasi redaction, ketahanan terhadap log injection, akses log, dan perilaku saat logging gagal. Centralized logging bukan persyaratan otomatis. |
| SEC-09 | Kontrol browser dan respons HTTP: header, CSP, cookie/session attributes, CORS, cache, transport (TLS), serta risiko khusus Next.js. Skrip, font, dan embed pihak ketiga harus tercermin dalam kebijakan CSP. | PD-24 `Approved`; OD-03 `Open`; produk Cloudflare `Open` | **Saat target deployment ada.** Bukti harus berasal dari respons/runtime aktual, bukan konfigurasi yang belum diterapkan. Jangan menyalin `public/_headers` dari Blueprint lama sebelum platform dipilih. |
| SEC-10 | Backup, restore, migration, dan incident recovery untuk data operasional. | OD-06 `Open`; G4 pada `TASK.md` | **Sebelum menerima data klien sungguhan.** Dokumentasikan backup, retensi, pemilik, dan prosedur restore; lakukan restore drill di lingkungan non-production dan simpan hasilnya. Detail plan Supabase diverifikasi setelah produk/plan dipilih. |
| SEC-11 | Dependency dan supply chain: lockfile, versi terpasang yang dapat ditelusuri, review paket baru, dan pemantauan kerentanan. | Tidak bergantung pada keputusan Git/CI | **Berlaku sejak dependency pertama dipasang**, juga tanpa Git atau pipeline. Tanpa CI, lakukan manual dan catat hasilnya: lockfile ada dan konsisten, hasil audit dependency, alasan penambahan paket baru. |
| SEC-12 | Source control dan CI/CD: branch protection, review sebelum merge, pipeline identity, secret scanning, artifact integrity, dan persetujuan deployment. | Keputusan Git hosting dan pipeline `Open`; Owner decision terpisah | **Berlaku ketika repository Git dan pipeline tersedia.** Saat pemeriksaan terakhir, direktori TITIS bukan Git repository; kontrol branch/PR/CI belum aktif. |
| SEC-13 | Perlindungan penyalahgunaan dan ketersediaan untuk endpoint publik: rate limiting, pembatasan ukuran dan waktu request, serta perlindungan bot untuk form/booking bila ada. | OD-02 `Approved`; produk Cloudflare `Open` | **Sebelum endpoint publik yang menulis data atau mengirim notifikasi dibuka.** Mekanisme mengikuti platform yang dipilih. Bukti: uji pengiriman berulang/berlebihan dan batas yang terkonfigurasi. |
| SEC-14 | File upload dan object storage hanya bila operational feature membutuhkannya. | OD-02 `Approved`; keputusan storage per modul | **Hanya jika upload masuk scope.** Tetapkan validasi ukuran/tipe/isi, akses privat vs publik, pemeriksaan malware/konten bila relevan, kepemilikan objek, retensi, dan negative access tests. Supabase Storage bukan komponen default. |

## 4. Bukti dan verifikasi

Pernyataan desain, checklist yang belum diuji, atau pembacaan dokumentasi saja bukan bukti bahwa kontrol sudah bekerja.

Bukti yang dapat diterima, sesuai tahap:

- **Design evidence:** keputusan dan spesifikasi yang disetujui, klasifikasi data, model data-flow/trust-boundary, threat register, serta pemetaan aktor-resource-operation.
- **Configuration evidence:** konfigurasi aktual dari environment yang dituju, permission/grant/policy, penanganan secret, pengaturan deployment/runtime, dan header respons.
- **Test evidence:** hasil unit/integration/security/E2E test, negative test, identitas/role uji, environment, versi/commit yang diuji, tanggal, dan hasil aktual.
- **Operational evidence:** backup/restore drill, verifikasi log/alert, latihan runbook insiden, serta review akses.

Setiap temuan menggunakan status `PASS`, `NEEDS OWNER DECISION`, atau `NOT VERIFIED`, disertai bukti `file:baris`, konfigurasi, atau artefak tes yang dapat diperiksa. Jangan menyatakan `PASS` jika bukti hanya berupa niat atau rekomendasi.

### Bukti isolasi data

Sebelum data klien sungguhan diterima, bukti minimum mengikuti `ARCHITECTURE.md` §8.4 dan gate G4:

1. Model isolasi terdokumentasi: siapa dapat membaca/mengubah data apa dan melalui lapisan mana.
2. Negative test dengan data sintetis dan dua identitas/tenant uji terpisah: A mencoba membaca data B dan mengubah data B; keduanya harus ditolak.
3. Konfigurasi dan secret per klien/environment diverifikasi sesuai model yang dipilih.
4. Hasil, keterbatasan, dan risiko residual ditinjau Owner.

Jika OD-04 memilih model yang bukan multi-tenant, dokumentasikan alasan dan tes isolasi yang sesuai dengan model itu; jangan memaksakan kolom `tenant_id` atau asumsi shared database.

### Bukti menurut jalur akses database

Bukti yang diperlukan bergantung pada jalur akses yang nanti dipilih (lihat §5):

- **Browser → Supabase Data API.** Setiap tabel yang diekspos diuji untuk setiap role yang relevan, dan harus memiliki **grant dan policy RLS** yang sesuai. Kegagalan grant menghasilkan error izin, sedangkan policy yang tidak cocok menghasilkan hasil kosong; keduanya perlu diperiksa. Secret key melewati RLS sehingga tidak boleh dipakai untuk menguji perilaku pengguna.
- **Next.js server → PostgreSQL langsung.** Uji authorization di server/data layer dan privilege database. Jangan menganggap RLS otomatis melindungi koneksi dengan role yang melewati RLS.
- **Hybrid.** Kedua jalur diuji, termasuk kemungkinan satu jalur membuka data yang dikunci jalur lain.

## 5. Keputusan terbuka

Status terkini mengikuti `PRD.md` §14; status yang dikutip dalam katalog kontrol tidak menetapkan ulang keputusan Owner. Arah lokal tidak menyetujui kontrol final.

| Item | Status | Yang perlu ditentukan |
|---|---|---|
| PD-17 | `Proposed` | Persetujuan security baseline berbasis risiko dan pembuktian isolasi data. |
| OD-02 | `Approved` | Class Booking dipilih; spesifikasi workflow dan kontrol akses masih harus dirinci. |
| OD-03 | `Open` | Backend, database detail, authentication, testing, hosting, dan runtime. Arah Supabase/Cloudflare dari Owner perlu dicatat formal; komponen dan produk spesifik tetap dirinci. |
| OD-04 | `Provisional` | Satu studio fiktif dengan `studio_id`; isolasi produksi belum final. |
| OD-06 | `Open` | Tanggung jawab pasca-deployment, backup, recovery, dan maintenance. |
| OD-14 | `Deferred` | Owner studio dan Client pada demo; Staff dan izin final ditunda. Email yang belum diverifikasi tidak memberi otorisasi atas booking. |
| Jalur akses database | Arah awal PD-27; final belum diputuskan | Akses melalui server Next.js untuk dievaluasi; grants, RLS, dan trust boundary mengikuti jalur yang disetujui. |
| Supabase Auth | `Open / needs formal recording` | Apakah Auth menjadi identity provider dashboard privat, beserta session, recovery, dan MFA. Rekomendasi kerja adalah mengevaluasinya, bukan menganggapnya disetujui. |
| Supabase Storage | `Conditional / Open per module` | Diputuskan hanya bila upload/file storage masuk spesifikasi operational module. |
| Produk Cloudflare | `Open` | Hanya DNS/CDN/WAF; atau hosting Next.js di Workers (jalur yang direkomendasikan vendor saat ini memakai `vinext`, status beta; jalur lain yang didokumentasikan adalah adapter OpenNext); atau Pages untuk static export. Runtime, pengiriman secret, caching, dan konfigurasi header mengikuti pilihan ini. |
| Git hosting dan CI/CD | `Open` | Kapan repository diinisialisasi sebagai Git repository, di-host di mana, dan kapan pipeline dibuat. Task/keputusan Owner terpisah. |
| Regulasi data pribadi | `NEEDS OWNER DECISION` | TITIS dapat memproses data pribadi pelanggan klien. Kewajiban hukum yang berlaku (mis. UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi) perlu ditelaah oleh pihak yang berkompeten. Dokumen ini bukan nasihat hukum dan tidak menyatakan kepatuhan apa pun. |

### Catatan vendor yang harus diverifikasi saat implementasi

Dokumentasi vendor dapat berubah. Ambil ulang dokumentasi resmi pada saat keputusan dan implementasi dibuat.

- **Supabase API keys.** Gunakan nomenklatur `publishable` untuk kode publik dan `secret` untuk server-side. Secret key melewati RLS dan tidak boleh berada di browser. Dokumentasi vendor yang diperiksa pada 6 Desember 2026 menyatakan key `anon` dan `service_role` akan didepresiasi pada awal 2027; verifikasi lagi sebelum implementasi/migrasi.
- **Supabase Auth SSR.** Panduan Next.js memakai sesi berbasis cookie melalui `@supabase/ssr`. Beberapa halaman dokumentasi vendor menyebut package ini masih beta dan API-nya dapat berubah. Pin versi, baca changelog, dan verifikasi panduan terkini sebelum memilihnya. Perhatikan juga bahwa file proxy/middleware yang dipakai untuk refresh sesi bergantung pada versi Next.js.
- **Cloudflare dan Next.js.** Dokumentasi Workers yang diperiksa pada 6 Desember 2026 merekomendasikan `vinext` untuk Next.js di Workers dan menyebutnya beta. `vinext` adalah Vite plugin yang mengimplementasikan ulang API surface Next.js dan memakai toolchain Vite; evaluasi kompatibilitas dan konsekuensi toolchain secara eksplisit sebelum Owner memilihnya. Dokumentasi menyebut adapter OpenNext dan Pages (static export) sebagai jalur lain. Jangan menyimpulkan bahwa Pages menyediakan runtime Next.js penuh dari panduan static export.
- **Supabase Storage.** Jika dipilih, periksa policy pada `storage.objects`; URL bucket publik dan signed URL memiliki perilaku pemeriksaan policy khusus. Bucket publik tidak setara bucket privat.
- **Dokumentasi vendor yang diperiksa:** [Supabase SSR](https://supabase.com/docs/guides/auth/server-side), [Supabase API keys](https://supabase.com/docs/guides/getting-started/api-keys), [Supabase RLS](https://supabase.com/docs/guides/database/postgres/row-level-security), [Supabase Securing your API](https://supabase.com/docs/guides/api/securing-your-api), [Supabase Storage access control](https://supabase.com/docs/guides/storage/security/access-control), [Cloudflare Workers — Next.js](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/), [Cloudflare Workers — OpenNext](https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/), dan [Cloudflare Pages — Next.js static export](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/).

## 6. Referensi OWASP

Referensi lokal dipatok pada commit `83c625b11adf15bcd6e4f4957ddc1fe013e6eeac` di `~/ref/owasp-cheatsheets/` dan dipelihara read-only. Gunakan halaman resmi berikut untuk sitasi eksternal; jangan menyalin isi Markdown lokal ke dokumen TITIS.

| Area | Cheat Sheet | Tautan resmi |
|---|---|---|
| Threat modeling | Threat Modeling | https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html |
| Authentication | Authentication | https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html |
| Authorization | Authorization | https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html |
| Next.js | Nextjs Security | https://cheatsheetseries.owasp.org/cheatsheets/Nextjs_Security_Cheat_Sheet.html |
| Input | Input Validation | https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html |
| API | REST Security | https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html |
| Database | Database Security | https://cheatsheetseries.owasp.org/cheatsheets/Database_Security_Cheat_Sheet.html |
| Database query | SQL Injection Prevention | https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html |
| Secrets | Secrets Management | https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html |
| Logging | Logging | https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html |
| Browser response | HTTP Security Response Headers | https://cheatsheetseries.owasp.org/cheatsheets/HTTP_Headers_Cheat_Sheet.html |
| CI/CD (ketika pipeline ada) | CI/CD Security | https://cheatsheetseries.owasp.org/cheatsheets/CI_CD_Security_Cheat_Sheet.html |

Referensi kondisional, dibaca hanya bila tugas membutuhkannya:

| Kondisi | Cheat Sheet | Tautan resmi |
|---|---|---|
| Dashboard privat dan session | Session Management | https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html |
| Dashboard privat dan session | Cross-Site Request Forgery Prevention | https://cheatsheetseries.owasp.org/cheatsheets/Cross-Site_Request_Forgery_Prevention_Cheat_Sheet.html |
| Konten tidak tepercaya di halaman | Cross Site Scripting Prevention | https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html |
| Shared backend atau multi-client | Multi Tenant Security | https://cheatsheetseries.owasp.org/cheatsheets/Multi_Tenant_Security_Cheat_Sheet.html |
| Dependency (berlaku sejak dependency pertama) | Vulnerable Dependency Management | https://cheatsheetseries.owasp.org/cheatsheets/Vulnerable_Dependency_Management_Cheat_Sheet.html |
| Upload file | File Upload | https://cheatsheetseries.owasp.org/cheatsheets/File_Upload_Cheat_Sheet.html |
| Webhook | Webhook Security | https://cheatsheetseries.owasp.org/cheatsheets/Webhook_Security_Cheat_Sheet.html |
| Integrasi OAuth | OAuth2 | https://cheatsheetseries.owasp.org/cheatsheets/OAuth2_Cheat_Sheet.html |

Nama file lokal harus dicocokkan dengan commit pin sebelum dipakai oleh agent, dan setiap tautan resmi diperiksa sebelum dokumen ini diajukan untuk persetujuan.

`Access_Control_Cheat_Sheet.md` tidak digunakan sebagai referensi aktif karena file pada snapshot yang diperiksa berstatus deprecated. `Backend_as_a_Service_Security_Cheat_Sheet.md` berada di `cheatsheets_draft/`; jika dibaca, perlakukan hanya sebagai bahan draft non-normatif, bukan baseline.

## 7. Batas dokumen

Dokumen ini tidak memilih jalur akses database, tenancy, role model, cakupan Supabase Auth/Storage, produk Cloudflare, hosting, deployment, atau penyedia CI/CD. Dokumen ini juga tidak memberi izin menulis kode, menjalankan migration, mengaktifkan layanan, atau menerima data klien. Semua perubahan implementasi mengikuti task, gate, dan persetujuan Owner yang berlaku.

## 8. Riwayat revisi

| Versi | Tanggal | Perubahan |
|---|---|---|
| 0.1 | 2026-12-06 | Draft awal. |
| 0.2 | 2026-12-06 | Dependency dipisah dari CI/CD (SEC-11/SEC-12); tambah SEC-13 (penyalahgunaan endpoint publik); catatan regulasi data pribadi; perincian bukti per jalur akses database; opsi Cloudflare dilengkapi; Database Security dan tautan referensi kondisional ditambahkan; catatan vendor ganda digabung. |

> **Catatan persetujuan Owner (2026-12-06):** Versi **0.2** — Status: **Approved**. Owner menerima hierarki otoritas §1, arah Supabase §2 sebagai rekomendasi kerja (bukan keputusan final; Supabase Storage tetap kondisional), serta SEC-11, SEC-12, dan SEC-13. Persetujuan ini tidak mengubah status PD-17 (`Proposed`) atau keputusan teknis yang masih `Proposed`/`Open`, dan tidak memberi izin implementasi atau fieldwork. Tindak lanjut: evaluasi penambahan status `FAIL` pada §4 dilakukan pada revisi berikutnya, sebelum verifikasi keamanan formal dimulai; §4 tidak diubah pada persetujuan v0.2.
