# PRD — TITIS

> **TITIS — Integrated Business Website / Website Bisnis Terintegrasi**

| Atribut | Nilai |
|---|---|
| Dokumen | Product Requirements Document (tingkat *Product Charter*) |
| Status dokumen | **Approved (Revisi 5 sebagai baseline charter)** — Revisi 8 menyelaraskan status OD-07, D4/D14, dan riwayat P0-01; Revisi 9 mencatat PD-26; Revisi 10 mencatat OD-02 dan PD-27; Revisi 11 mencatat PD-28; Revisi 12 mencatat PD-29; Revisi 13 mencatat PD-30; **Ready for Owner Review** untuk revisi penyelarasan |
| Revisi | 13 — 2026-12-25 |
| Owner | Aria — otoritas final atas keputusan produk, scope, desain, dan konflik |
| Menggantikan | Konsep lama: company profile + CMS + booking + POS + laporan keuangan sekaligus |
| Dokumen turunan | `ARCHITECTURE.md` → `DESIGN.md` → `TASK.md`; aturan agent di `AGENTS.md`; ringkasan di `README.md` |

---

## 0. Cara Membaca Dokumen Ini

Dokumen TITIS memakai **dua jenis status yang berbeda**. Keduanya tidak boleh dicampur.

### 0.1 Status dokumen (tingkat kematangan)

| Status | Arti |
|---|---|
| `Draft` | Masih disusun; isi belum siap ditinjau |
| `Ready for Owner Review` | Penyusun menilai isi siap ditinjau; hasil pemeriksaan konsistensi dicatat. **Bukan persetujuan** |
| `Approved` | Owner menyetujui dokumen sebagai baseline |

Sebuah dokumen boleh berstatus `Draft` atau `Ready for Owner Review` sambil memuat keputusan `Approved`. Sebaliknya, dokumen tidak otomatis final hanya karena sebagian keputusan di dalamnya `Approved`. Dokumen yang sudah `Approved` juga boleh tetap memuat keputusan `Proposed` atau `Open`; kedua jenis status itu terpisah.

**Resolusi DOC-01 (9 November 2026):** `PRD.md` Revisi 5 disetujui sebagai baseline charter. Persetujuan ini tidak mengubah status keputusan individual di §14; hanya keputusan yang secara eksplisit disetujui Owner yang berubah status. Revisi 6 mencatat keputusan tersebut dan memperjelas prinsip reusability tanpa mengubah positioning atau scope produk.

### 0.2 Status keputusan

| Status | Arti | Perilaku yang diharapkan |
|---|---|---|
| `Approved` | Sudah diputuskan Owner | Boleh dijadikan dasar pekerjaan |
| `Proposed` | Rekomendasi, belum disetujui Owner | Boleh didiskusikan; **jangan** diperlakukan sebagai keputusan final |
| `Open` | Belum ada keputusan | Jangan diisi atau diasumsikan; ajukan sebagai pertanyaan |
| `Provisional` | Arah sementara dalam lingkup eksplisit Owner | Tidak menetapkan keputusan final |
| `Deferred` | Keputusan final ditunda | Arah awal tidak menutup keputusan atau gate |
| `Superseded` | Keputusan lama yang tidak berlaku | Jangan dipakai; simpan hanya sebagai riwayat |

Hanya Owner yang dapat mengubah status keputusan. Daftar lengkap ada di **§14 Decision Register**, yang menjadi satu-satunya sumber status keputusan untuk seluruh dokumen.

---

## 1. Ringkasan Produk

**TITIS — Integrated Business Website: website company profile dengan satu solusi operasional berbasis web yang menghubungkan perusahaan dengan pelanggannya, dilengkapi dashboard privat bagi pemilik bisnis untuk mengelola aktivitas tersebut.**

TITIS adalah fondasi engineering untuk membangun website tersebut.

```text
Integrated Business Website
        =
Premium Company Profile
   +  One Core Operational Workflow (pelanggan ⇄ perusahaan)
   +  Dashboard privat untuk owner
```

> **Status istilah:** "One Core Operational Workflow" mengacu pada PD-09, yang masih `Proposed`. Konsep satu modul operasional per proyek didukung PD-02, PD-03, dan PD-05 yang sudah `Approved`.

TITIS bukan platform yang harus memiliki semua fitur untuk semua bisnis. Kualitas TITIS tidak diukur dari banyaknya modul atau teknologi, melainkan dari:

1. seberapa baik website dibangun,
2. seberapa tepat solusi operasional terhadap kebutuhan klien,
3. keamanan data klien, dan
4. kemampuan sistem untuk dipelihara oleh solo developer.

### 1.1 Nilai jual (Approved — PD-04)

**Premium Digital Presence + Business-Specific Operational Utility.**

| Komponen | Arti |
|---|---|
| Premium Digital Presence | Website merepresentasikan kualitas, identitas, dan karakter bisnis klien: visual identity, custom layout, typography, imagery, user experience, responsive design, accessibility, performance, SEO, dan conversion-oriented design. Tidak boleh terasa seperti company profile generik yang hanya mengganti warna, logo, dan teks |
| Business-Specific Operational Utility | Satu sistem operasional yang membantu pekerjaan nyata bisnis klien |

### 1.2 Prinsip komunikasi

- Nilai jual **bukan** teknologi. Jangan menjual framework, bahasa pemrograman, database, atau API sebagai nilai utama.
- Jual hasil yang diterima klien: website yang merepresentasikan bisnis secara profesional, informasi bisnis yang terstruktur, pengalaman pelanggan yang lebih baik, dan satu pekerjaan operasional yang dikelola lebih terorganisasi.
- Jangan menjanjikan peningkatan penjualan, konversi, efisiensi, atau keuntungan tanpa bukti yang dapat diukur (lihat §10).

---

## 2. Hipotesis Masalah

> Status: **hipotesis, belum tervalidasi.** Validasi dilakukan pada Phase 0 (lihat §9 dan `TASK.md`).

Banyak perusahaan memiliki website yang hanya berfungsi sebagai brosur, sementara interaksi nyata dengan pelanggan (pemesanan, reservasi, pendaftaran, pembelian tiket, penyewaan, permintaan layanan) berjalan terpisah lewat chat, telepon, spreadsheet, atau catatan manual. Akibatnya pelanggan sulit menyelesaikan urusannya sendiri, dan pemilik bisnis tidak memiliki satu tempat untuk melihat dan mengelola aktivitas tersebut.

Hipotesisnya: satu website yang menghubungkan perusahaan dengan pelanggan lewat satu alur kerja, dilengkapi dashboard privat bagi pemilik bisnis, memberi nilai lebih daripada website brosur dan alat manual yang berdiri sendiri.

Fokus masalah adalah **interaksi antara perusahaan dan pelanggan**, bukan operasional internal karyawan (PD-23).

Hipotesis ini harus dibuktikan dengan bukti kebutuhan nyata, bukan asumsi.

---

## 3. Product Definition vs Client Project Scope

Tiga istilah yang sebelumnya bercampur dipisahkan menjadi tiga lapisan. **Status ketiganya `Proposed` (PD-07, PD-08) dan tidak berubah tanpa persetujuan Owner.**

| Lapisan | Istilah | Arti |
|---|---|---|
| Fondasi internal | **Reusable Business Website Framework** | Kode, komponen, standar desain, pola engineering, dan business logic yang terbukti dapat digunakan kembali |
| Layanan kepada klien | **Custom Business Website Development** | Klien membayar hasil: website profesional dan satu solusi operasional sesuai kebutuhan bisnisnya |
| Model komersial jangka panjang | **Productized Service** | Paket layanan dengan cakupan, harga, proses, dan waktu pengerjaan terstandarisasi, hanya setelah pola proyek terbukti berulang |

```text
                     TITIS
                       |
              Reusable Framework
                       |
              Custom Development
                       |
              Business Client
                       |
           +-----------+-----------+
           |                       |
      Premium Website       Operational System
           |                       |
      Company Profile       One Selected Module
```

**Prinsip:** klien tidak membeli boilerplate atau kode reusable. Klien membeli hasil dan manfaat. Dalam komunikasi dengan calon klien gunakan istilah *Custom Business Website Development*; *Reusable Framework* hanya menjelaskan fondasi teknis internal.

**Aturan scope:**

- Dokumen ini mendefinisikan **produk TITIS** (kerangka dan batasannya).
- Setiap klien memiliki **Client Project Scope** sendiri (template di §13).
- Kebutuhan satu klien tidak otomatis menjadi kebutuhan Core.

### 3.1 Prinsip reusability lintas proyek (DOC-01; diperjelas DOC-03)

TITIS menggunakan satu baseline **Core** yang dapat digunakan kembali untuk proyek klien berikutnya. Setiap proyek tetap memiliki Client Project Scope, identitas visual, konten, Operational Module, business rules, dan acceptance criteria sendiri.

Reusability tidak berarti:

- SaaS multi-tenant;
- semua proyek memakai modul yang sama;
- semua klien memakai desain yang identik;
- seluruh business rules digeneralisasi sejak awal;
- semua klien harus menggunakan integrasi yang sama.

Abstraksi dan komponen reusable harus berasal dari kebutuhan yang terbukti berulang, bukan asumsi. Kode atau pola yang baru dipakai sekali tidak otomatis menjadi Core.

---

## 4. Konsep Produk

### 4.1 Konsep (Approved — PD-02, PD-03)

**Company Profile + 1 Operational Feature**, dengan struktur konseptual **TITIS Core + One Selected Operational Module**.

| Komponen | Isi |
|---|---|
| TITIS Core | Fondasi website yang dapat digunakan ulang (lihat §5) |
| Operational Module | Satu solusi operasional berbasis web yang menghubungkan perusahaan dengan pelanggan, beserta bagian dashboard privat untuk owner; domain dan business logic tersendiri (lihat §6) |

**Istilah:** PD-02 memakai istilah *Operational Feature* untuk satu kapabilitas operasional yang dipilih. Istilah struktural dalam dokumen ini adalah **Operational Module**, yang menjalankan satu **One Core Operational Workflow**. Ketiganya tidak merujuk pada tiga komponen yang berbeda.

### 4.2 Katalog modul vs modul terpilih

"Operational Modules" (jamak) adalah **katalog kemungkinan**, bukan daftar modul aktif.

- Katalog dapat memiliki banyak kandidat.
- Pada tahap awal, **satu proyek klien hanya memiliki satu modul operasional terpilih**.
- Kandidat di katalog bukan fitur yang sudah tersedia dan bukan modul final.

### 4.3 Perubahan dari konsep lama

| Konsep lama | Konsep sekarang | Rujukan keputusan |
|---|---|---|
| Company profile, CMS, booking, POS, dan laporan keuangan sekaligus dalam satu produk | Satu fondasi website + satu modul operasional terpilih per proyek | SD-01; PD-02, PD-03, PD-05 |
| CMS dan authentication sebagai komponen Core wajib | Content Model/Renderer tetap di Core; CMS opsional; authentication mengikuti kebutuhan dashboard/modul | SD-02; PD-10, PD-11, PD-19 |
| Custom CMS buatan TITIS sebagai salah satu pendekatan pengelolaan konten | Headless CMS pihak ketiga opsional; custom CMS tidak dibangun | SD-03; PD-19 |
| Aplikasi operasional untuk satu jenis bisnis | Fondasi yang dapat disesuaikan ke berbagai jenis bisnis | PD-02, PD-03; tidak memiliki SD tersendiri |
| Semua modul dibangun untuk menunjukkan jangkauan | **Selesaikan satu modul sebelum memperluas** (Approved — PD-05) | PD-05 |

### 4.4 Gambaran komponen sistem (Approved — PD-20, PD-21, PD-22)

| Komponen | Isi |
|---|---|
| Website publik dan pelanggan (mis. `domain.com`) | Company profile, informasi layanan, dan halaman fitur operasional (mis. booking, order, atau ticketing) |
| Dashboard privat (mis. `domain.com/manage`) | Khusus owner yang login untuk melihat dan mengelola data pesanan, reservasi, pendaftaran, atau permintaan pelanggan |
| Backend dan database | Menyimpan data aktivitas pelanggan; dashboard menjadi tempat utama owner mengelola data |
| Notifikasi | Email sebagai pilihan awal; WhatsApp sebagai integrasi opsional dan **bukan** tempat penyimpanan utama data |

Keputusan pengelolaan konten (PD-19) dan keputusan backend operasional dipisahkan: company profile boleh memakai konten statis, tetapi fitur operasional yang dinamis tetap membutuhkan backend dan database (PD-21). Rute dan bentuk dashboard (path atau subdomain) bersifat ilustratif dan diputuskan di arsitektur. Hubungan antarkomponen: `ARCHITECTURE.md` §3.

---

## 5. TITIS Core

### 5.1 Komponen inti TITIS Core (Proposed)

| Komponen | Keterangan |
|---|---|
| Content Model dan Company Profile Renderer | Struktur data konten dan sistem yang menampilkannya (lihat §5.2) |
| Struktur halaman | Model halaman dan section yang konsisten |
| Responsive UI | Konsisten pada desktop, tablet, mobile |
| SEO | Metadata, struktur semantik, dapat diindeks |
| Accessibility | Target WCAG 2.2 AA (PD-18) |
| Performance | Optimasi gambar, JavaScript, font, rendering; target per proyek (OD-09) |
| Media handling | Sesuai kebutuhan proyek |

Kata **wajib** pada tabel ini berarti TITIS Core harus menyediakan kemampuannya sebagai fondasi company profile. Ini tidak berarti setiap proyek harus mengaktifkan semua variasi atau fitur kondisional. Hubungannya dengan klasifikasi per proyek dijelaskan di §5.5; kualitas dasar (Content Model/Renderer, struktur halaman, responsive UI, SEO, accessibility, dan performance) tidak boleh dihapus dari proyek yang memiliki company profile publik.

Implementasi frontend mengikuti frontend baseline Next.js App Router (PD-24). Pemilihan rendering per halaman mengikuti `ARCHITECTURE.md` §11 dan OD-08; kebutuhan SEO dan performa pada tabel di atas tetap berlaku.

### 5.2 Content Model, Renderer, dan Pengelolaan Konten

Dua hal dibedakan dan tidak digabung menjadi satu kebutuhan universal.

| Konsep | Arti | Status dalam Core |
|---|---|---|
| **Content Model / Content Renderer** | Struktur data dan sistem yang menampilkan konten website | Kebutuhan dasar company profile — **wajib** (Proposed — PD-10) |
| **Content Management Interface** | Antarmuka untuk mengubah konten lewat dashboard tanpa mengubah kode | **Kondisional**, dan **disediakan layanan headless CMS pihak ketiga**; TITIS tidak membangunnya |

**Keputusan pengelolaan konten (Approved — PD-19):**

| Pendekatan | Keputusan | Isi |
|---|---|---|
| Static Config / Markdown | **Default dan pendekatan awal** | Konten disimpan di file konfigurasi atau Markdown; gambar dikelola sebagai aset proyek; perubahan dilakukan developer berdasarkan materi klien; tidak membutuhkan database khusus konten; cocok untuk konten yang jarang diperbarui |
| Headless CMS pihak ketiga | **Opsi sesuai kebutuhan klien** | Dipakai bila klien membutuhkan pengelolaan konten mandiri (mis. Sanity atau Storyblok; provider dipilih per proyek). Provider menyediakan dashboard, autentikasi, editor, dan media library. TITIS bertanggung jawab atas integrasi API, pemodelan konten, rendering frontend, serta konfigurasi akses dan publikasi |
| Custom CMS buatan TITIS | **Tidak dibangun** | Termasuk dashboard editor konten generik, media library sendiri, sistem draft dan publish generik, dan content editor buatan sendiri |

Aturan:

- Penggunaan headless CMS dan pilihan provider dicatat di Client Project Scope (§13). Biaya, batas paket, dan ketentuan provider **diperiksa saat proyek membutuhkannya**; jangan mengasumsikan seluruh kebutuhan akan gratis.
- Mengubah keputusan ini, mis. membangun CMS sendiri, membutuhkan keputusan baru dari Owner.
- Desain frontend tetap custom dan tidak bergantung pada tampilan CMS (`DESIGN.md` §1).
- Pengelolaan konten **berbeda** dari authentication fitur operasional. Autentikasi editor konten ditangani provider headless CMS; autentikasi modul operasional ditentukan oleh hak akses modul itu (lihat `ARCHITECTURE.md` §7).

### 5.3 Komponen kondisional (ditentukan per proyek — Proposed)

| Komponen | Kapan diperlukan |
|---|---|
| Pengelolaan konten mandiri (headless CMS pihak ketiga) | Klien rutin mengubah layanan, portofolio, atau informasi tanpa developer. Tanpa kebutuhan ini, Static Config / Markdown dipakai (§5.2) |
| Authentication dan authorization | Wajib untuk dashboard privat (PD-20) dan data operasional dengan akses terbatas (PD-11). Company profile publik tidak membutuhkannya |
| Kerangka dashboard privat (login, layout, navigasi) | Dibutuhkan bila proyek memiliki modul operasional; isi dashboard dimiliki modul (PD-20) |
| Multi-language | Klien melayani audiens multibahasa (OD-10) |
| Tema gelap | Sesuai identitas dan kebutuhan klien (OD-10) |
| Motion | Sesuai karakter bisnis; opsional (lihat `DESIGN.md` §10) |

### 5.4 Tiga lapisan dan aturan dependensi (Proposed — PD-12)

| Lapisan | Definisi |
|---|---|
| **Core** | Fondasi website yang tidak bergantung pada klien atau modul tertentu |
| **Module** | Satu domain operasional dengan business logic, data, dan acceptance criteria tersendiri |
| **Client Config** | Konfigurasi per klien: konten, token desain, aset, pilihan fitur kondisional, integrasi yang disetujui |

Aturan dependensi:

1. Core tidak bergantung pada Module maupun Client Config.
2. Module boleh menggunakan Core.
3. Client Config mengonfigurasi Core dan Module tanpa mencampur business logic keduanya.
4. Kode khusus klien tidak otomatis menjadi Core.
5. Tidak ada plugin architecture, dynamic registry, atau plugin loader.

Rincian teknis ada di `ARCHITECTURE.md` §3.

### 5.5 Pengategorian komponen per proyek

Klasifikasi **Wajib / Kondisional / Tidak relevan** berlaku untuk komponen atau kemampuan Core yang dapat dikondisikan per proyek — misalnya Content Management Interface, multi-language, tema gelap, motion, dan media handling lanjutan. Komponen dasar yang tidak dapat dilepas dari company profile publik — Content Model/Renderer, struktur halaman, responsive UI, SEO, accessibility, dan performance — tetap wajib; klasifikasi per proyek mengatur cakupan penerapannya, bukan menghapus kewajiban kualitas dasar. Setiap keputusan dicatat di Client Project Scope (§13).

---

## 6. Operational Modules

### 6.1 Definisi: One Core Operational Workflow (Proposed — PD-09)

Satu **Operational Module** menjalankan satu **One Core Operational Workflow**, yaitu **satu alur kerja interaksi antara perusahaan dan pelanggan yang diselesaikan dari awal sampai akhir**, mencakup sisi pelanggan, penyimpanan data, dan pengelolaan oleh owner lewat dashboard privat — bukan satu tombol atau satu halaman. Istilah *Operational Feature* pada PD-02 dan PD-09 merujuk pada satu Operational Module terpilih; istilah itu tidak menunjukkan komponen terpisah.

Kontrak produk setiap modul terdiri dari **delapan aspek**. Semuanya wajib terisi sebelum modul dikerjakan:

| # | Aspek | Pertanyaan |
|---:|---|---|
| 1 | Masalah | Masalah operasional apa yang diselesaikan? |
| 2 | Pengguna | Siapa yang menggunakan fitur (pelanggan dan owner)? |
| 3 | Input | Data apa yang dimasukkan? |
| 4 | Proses | Apa yang dikerjakan sistem? |
| 5 | Output | Apa hasil yang diterima? |
| 6 | Aturan bisnis | Apa validasi dan batasannya? |
| 7 | Hak akses | Siapa **boleh** melakukan apa (aturan bisnis)? |
| 8 | Pengecualian | Apa yang terjadi saat proses gagal atau dibatalkan? |

Spesifikasi teknis tambahan (enam aspek teknis dan mekanisme kondisional) ada di `ARCHITECTURE.md` §5. Aspek hak akses di atas menyatakan **aturan**; bagaimana aturan itu **ditegakkan** dijelaskan di sana.

Contoh ilustratif — **Booking (varian kelas)**:

```text
Booking (varian kelas)
      |
      +-- View Class Schedule
      +-- Register Participant
      +-- Validate Capacity
      +-- Manage Enrollment
      +-- Cancel Registration
      +-- Track Attendance
```

Seluruh subfitur ini dapat dianggap satu modul **hanya jika** memang dibutuhkan untuk menyelesaikan masalah utama klien. Subfitur **tidak otomatis wajib**; kebutuhannya harus dibuktikan oleh Validation Evidence Log.

### 6.2 Katalog kandidat (bukan modul yang tersedia)

Kandidat berikut adalah **bentuk interaksi antara perusahaan dan pelanggan** yang dapat menjadi satu solusi operasional. Hanya Class Booking yang dipilih (OD-02); pemilihan ini tidak menyatakan validasi pasar selesai.

| Kandidat | Bentuk interaksi | Status |
|---|---|---|
| Ticketing | Pelanggan mendaftar atau membeli tiket acara atau layanan; owner mengelola tiket dan kehadiran. Pembayaran online dan QR check-in menambah kompleksitas (OD-12) | Kandidat — belum dipilih |
| Booking | Pelanggan memilih jadwal atau layanan (mis. kelas, appointment, fasilitas); owner mengelola jadwal dan pendaftar | Class Booking dipilih (OD-02); varian lain tidak dipilih |
| Reservation | Pelanggan memesan tempat atau kapasitas pada waktu tertentu (mis. meja, ruang); owner mengelola ketersediaan | Kandidat — belum dipilih |
| Ordering | Pelanggan memesan produk atau layanan untuk diproses perusahaan; bukan toko online penuh (lihat §7) | Kandidat — belum dipilih |
| Rental | Pelanggan menyewa aset, ruang, atau peralatan untuk periode tertentu; owner mengelola ketersediaan dan pesanan | Kandidat — belum dipilih |
| Service Request | Pelanggan mengirim permintaan layanan dan melihat statusnya; owner menindaklanjuti | Kandidat — belum dipilih |

Booking dan Reservation dapat tumpang tindih; batas keduanya ditentukan setelah validasi menunjukkan kebutuhan nyata.

**Segmen pertama (OD-01) tetap `Open`.** Class Booking adalah modul pertama (OD-02). Jangan menulis spesifikasi detail untuk kandidat yang belum dipilih.

### 6.3 Batas laporan dan sistem internal (Approved — PD-23; Proposed — PD-13)

Fokus TITIS adalah **interaksi antara perusahaan dan pelanggan**, bukan operasional internal karyawan.

- Laporan menjadi bagian dari domain modul sumbernya, mis. ringkasan reservasi, tiket terjual dan kehadiran, atau pesanan masuk, dan disajikan di dashboard privat (PD-13).
- Tidak ada modul laporan lintas domain yang berdiri sendiri.

**Di luar fokus saat ini** dan **tidak boleh ditambahkan tanpa keputusan eksplisit Owner**:

| Sistem | Alasan |
|---|---|
| POS | Sistem transaksi kasir internal |
| Inventory | Domain internal dengan kompleksitas tersendiri |
| HR / manajemen karyawan | Operasional internal karyawan |
| Financial Reporting dan akuntansi formal | Membutuhkan sumber data keuangan, definisi kategori, dan kompetensi akuntansi |
| CRM lengkap dan ERP | Berpotensi membuat TITIS melebar menjadi software manajemen bisnis |

Bila kelak ada keputusan eksplisit untuk salah satunya, ia dipertimbangkan hanya jika: (1) masalah bisnis terbukti, (2) sumber data dapat dipercaya, (3) definisi domainnya jelas, (4) batas cakupan ditentukan, dan (5) kemampuan implementasi serta risikonya dapat diterima. TITIS tidak boleh mengklaim menghasilkan laporan akuntansi resmi atau menjalankan fungsi perpajakan tanpa kebutuhan, kompetensi, dan scope yang disetujui eksplisit oleh Owner.

### 6.4 Aturan modul

1. Satu modul = satu domain bisnis; modul tidak mencampur domain yang tidak berkaitan.
2. Modul dapat ditambahkan tanpa merusak fungsi Core.
3. Satu proyek = satu modul. Perluasan hanya setelah modul pertama selesai dan teruji.
4. Setiap modul memiliki spesifikasi tersendiri; tidak ada spesifikasi detail untuk modul yang belum dipilih.
5. Setiap modul mencakup sisi pelanggan, backend, data, bagian dashboard privat, dan notifikasi terkait workflow-nya.

---

## 7. Batas E-commerce dan Shopify (Proposed — PD-14)

- TITIS **tidak** membangun commerce engine atau sistem toko online sendiri. E-commerce bukan fokus TITIS.
- Shopify adalah **arah solusi yang diusulkan** untuk kebutuhan toko online.
- Bentuk integrasi **belum diputuskan** dan baru dievaluasi bila ada klien yang membutuhkannya. Opsi yang tetap terbuka: tautan ke storefront Shopify, subdomain, embed, atau integrasi headless.
- Kandidat Ordering adalah pemesanan yang dikelola lewat dashboard privat, bukan commerce engine. Kebutuhan toko online penuh diarahkan ke Shopify; batas keduanya ditentukan setelah validasi.

---

## 8. Model Layanan dan Tanggung Jawab Pasca-Serah

### 8.1 Sumber pendapatan (konsep, belum ada harga)

| Pendapatan | Penjelasan |
|---|---|
| Project Development | Biaya pembuatan dan deployment awal |
| Maintenance | Pemeliharaan, monitoring, backup, dan dukungan sesuai kesepakatan |

Harga, kontrak, SLA, masa garansi, dan komitmen layanan **tidak** dimasukkan ke enam file engineering dan **tidak** ditetapkan otomatis. Itu membutuhkan keputusan bisnis tersendiri.

### 8.2 Post-Deployment Responsibility (Open — OD-06)

Website dan sistem operasional tidak berhenti saat deployment selesai. Area berikut **wajib disepakati sebelum proyek klien pertama**. Pemegang tanggung jawab (Owner TITIS atau klien) ditetapkan per proyek berdasarkan kesepakatan; di tingkat produk statusnya `Open`.

| Kelompok | Area yang harus disepakati | Pemegang |
|---|---|---|
| Akun dan biaya | Domain ownership, hosting ownership, cloud account ownership, billing, secret management, akun dan langganan layanan pihak ketiga (mis. headless CMS) | Open |
| Data dan pemulihan | Database management, backup frequency, backup retention, restore testing, data export | Open |
| Operasi | Dependency updates, monitoring, incident response, third-party service outage | Open |
| Perubahan | Bug fixing, feature change | Open |
| Siklus proyek | Handover, project termination | Open |

### 8.3 Bug Fix vs Change Request

| Istilah | Definisi |
|---|---|
| **Bug Fix** | Perbaikan terhadap fungsi yang tidak bekerja sesuai acceptance criteria yang disepakati |
| **Change Request** | Permintaan fungsi baru atau perubahan scope setelah persetujuan proyek |

Perbedaan ini harus tertulis di Client Project Scope (§13) sebelum proyek dimulai.

---

## 9. Validasi Pasar

Urutan kerja produk: **validasi target bisnis → pilih satu segmen → pilih satu operational module.** Validasi harus menggali perilaku nyata, bukan menanyakan apakah klien "mau" sebuah fitur. Mekanisme di bagian ini disetujui Owner (PD-16, 9 November 2026); ambang kelulusan ditetapkan melalui OD-07 (Owner Decision 13 November 2026, klarifikasi 21 November 2026) dan wajib diterapkan sebelum P0-05.

### 9.1 Apa yang harus dibuktikan

1. Masalah benar-benar terjadi dalam interaksi antara perusahaan dan pelanggan.
2. Masalah terjadi berulang.
3. Ada dampak yang dapat dijelaskan.
4. Bisnis memiliki cara tertentu untuk mengatasinya sekarang.
5. Solusi yang ada belum memuaskan, atau ada alasan bisnis untuk menggantinya.
6. Ada indikasi kesediaan membayar.
7. Masalah realistis diselesaikan oleh solo developer.

### 9.2 Enam indikator evaluasi segmen

| Indikator | Hal yang harus diketahui |
|---|---|
| Recurring Problem | Apakah masalahnya terjadi berulang? |
| Operational Impact | Seberapa besar dampaknya terhadap pekerjaan bisnis? |
| Existing Solution | Bagaimana bisnis mengatasi masalah sekarang? |
| Willingness to Pay | Apakah bisnis bersedia membayar untuk solusi? |
| Accessibility | Apakah pengambil keputusan dapat dijangkau? |
| Development Feasibility | Apakah realistis diselesaikan oleh solo developer? |

### 9.3 Cara mengumpulkan bukti

Gunakan kombinasi sesuai akses yang tersedia:

- Wawancara formal dengan **pemilik bisnis atau pengambil keputusan**. Manajer dan staf bukan responden formal (Keputusan Owner G17, 12 November 2026; lihat `TASK.md` §10.1.3 D8).
- Observasi proses kerja dengan izin pemilik bisnis; klarifikasi informal dari staf hanya untuk memahami langkah/proses yang diamati dan tidak menjadikan staf responden (Keputusan Owner G19; batas lengkap di `TASK.md` §10.1.3).
- Dokumentasi atau contoh catatan operasional yang diizinkan untuk dilihat.
- Pemeriksaan solusi yang sudah digunakan.
- Pembicaraan mengenai biaya dan keputusan pembelian.

### 9.4 Kualitas bukti

| Tingkat | Definisi | Kekuatan |
|---|---|---|
| Opini | Calon pengguna mengatakan fitur menarik | Tidak cukup sendirian |
| Pengalaman | Pengguna menceritakan masalah yang pernah terjadi | Pendukung |
| Bukti perilaku | Proses atau kejadian benar-benar dapat diamati atau dokumennya terlihat | Kuat |
| Bukti komersial | Sudah membayar solusi, meminta proposal, atau berkomitmen membeli secara relevan | Paling kuat |

Aturan: **jangan memberi penilaian tinggi pada sebuah indikator hanya karena responden mengatakan tertarik.** Setiap penilaian indikator mencantumkan tingkat buktinya. Penilaian tidak digabung menjadi satu skor tunggal; ambang kelulusan ditetapkan melalui OD-07 dan diterapkan pada indikator serta tingkat bukti.

### 9.5 Cara bertanya

Gunakan pertanyaan terbuka yang menggali proses, kejadian terakhir, frekuensi, dampak, cara mengatasi, alat yang dipakai, biaya, solusi lain yang pernah dicoba, dan pengambil keputusan pembelian. Hindari pertanyaan yang mengarahkan responden menyetujui ide TITIS. Contoh panduan ada di `TASK.md` §10.

### 9.6 Hasil validasi

Hasil akhir tidak harus berupa satu segmen terpilih. Empat kemungkinan:

| Hasil | Arti |
|---|---|
| Proceed | Bukti cukup kuat untuk melanjutkan |
| Iterate | Perlu penggalian lebih lanjut |
| Pivot | Masalah yang ditemukan berbeda dari hipotesis awal |
| Stop | Belum ditemukan kebutuhan yang layak diselesaikan |

**Owner yang memutuskan hasil akhir.** PD-16 tidak menetapkan jumlah minimum wawancara atau ambang kelulusan; ambang tersebut ditetapkan melalui OD-07 (Owner Decision 13 November 2026, klarifikasi 21 November 2026) dan wajib diterapkan sebelum P0-05.

### 9.7 Aturan pemilihan

- Jangan memilih segmen hanya karena modulnya menarik dibuat.
- Jangan memilih modul hanya karena terlihat bagus untuk portofolio.
- **Validasi kebutuhan lebih penting daripada validasi ide fitur.**

### 9.8 Deliverable: Validation Evidence Log

Bukan sekadar daftar bisnis yang diwawancarai, melainkan bukti masalah, pola yang ditemukan, solusi saat ini, tingkat bukti, dan kesimpulan. Satu entri mewakili satu bisnis atau satu sumber bukti yang dapat ditelusuri. Template ada di `TASK.md` §10.

---

## 10. Success Metrics

### 10.1 Keberhasilan teknis vs hasil bisnis

| Jenis | Arti | Dinyatakan oleh |
|---|---|---|
| **Technical acceptance** | Sistem memenuhi persyaratan dan lulus pengujian yang disepakati | Pengujian dan sign-off sesuai Client Project Scope |
| **Business outcome** | Pekerjaan bisnis menjadi lebih baik berdasarkan pengukuran yang relevan | Pengukuran terhadap baseline |

Keberhasilan bisnis **tidak boleh** dinyatakan hanya karena website berhasil di-deploy.

### 10.2 Kerangka pengukuran per proyek

| Elemen | Yang harus ditetapkan |
|---|---|
| Baseline | Nilai sebelum implementasi |
| Definisi metrik | Apa yang dihitung, satuannya, dan batasnya |
| Sumber data | Dari mana data diambil (catatan manual, sistem, observasi) |
| Periode pengukuran | Kapan dan berapa lama |
| Pihak yang mengukur | Owner TITIS, klien, atau keduanya |
| Persetujuan penggunaan data | Izin klien untuk memakai data pengukuran |
| Target | Disepakati per klien setelah ada baseline; tidak ditetapkan tanpa data |
| Keterbatasan | Faktor lain yang memengaruhi hasil dan keterbatasan pengukuran |

### 10.3 Contoh ilustratif

| Metrik | Baseline | Setelah implementasi |
|---|---|---|
| Waktu mengelola pendaftaran | Diukur sebelum | Diukur sesudah |
| Jumlah kesalahan pencatatan | Diukur sebelum | Diukur sesudah |
| Aktivitas yang tercatat di sistem | Diukur sebelum | Diukur sesudah |

### 10.4 Kualitas produk

Standar premium design, aksesibilitas, dan performa diperiksa memakai kriteria di `DESIGN.md` §3, §12, dan §13. Acceptance criteria Core dan modul harus terpenuhi sebelum gate fase terkait (`TASK.md` §3).

---

## 11. Ownership dan Lisensi (Open — OD-05)

Setiap jenis aset dipisahkan agar kepemilikan tidak tercampur. Semua baris berstatus `Open`. Dokumen ini **bukan** kesimpulan hukum; peninjauan hukum diperlukan sebelum perjanjian dibuat.

| Aset | Hal yang harus dipastikan |
|---|---|
| TITIS framework | Lisensi dan hak penggunaan |
| Shared components | Pemeliharaan dan penggunaan kembali |
| Client-specific code | Kepemilikan dan hak penggunaan |
| Client content | Hak klien; bila disimpan di layanan headless CMS: ketentuan provider, lokasi data, dan kemampuan export |
| Client data | Kepemilikan, akses, export, dan deletion |
| Client media assets | Hak penggunaan dan lisensi |
| Third-party assets | Ketentuan lisensi pihak ketiga |
| Fonts and libraries | Kepatuhan lisensi |

Catatan:

- Lisensi source code TITIS: MIT dan AGPL-3.0 masih dipertimbangkan; **tidak ada yang dipilih**.
- Status open-source framework dan kepemilikan hasil proyek klien adalah dua hal berbeda.
- Repository publik dan perjanjian proyek klien tidak boleh saling bertentangan dalam hal hak penggunaan kode.
- Keputusan harus jelas sebelum repository dipublikasikan atau perjanjian klien dibuat (`TASK.md` §3, G4).
- Dokumen lain tidak boleh menyatakan kepemilikan salah satu jenis aset sebagai keputusan sebelum OD-05 ditetapkan.

---

## 12. Non-Goals

TITIS **bukan**:

- SaaS self-service website builder — **tidak termasuk cakupan saat ini**. TITIS adalah layanan custom development, bukan layanan berlangganan yang memungkinkan pelanggan membangun website sendiri.
- Platform e-commerce.
- Sistem internal perusahaan: POS, inventory, HR atau manajemen karyawan, software akuntansi, atau ERP (PD-23).
- Booking platform universal.
- Pembuat CMS sendiri: dashboard editor konten, media library, sistem draft dan publish generik, atau content editor buatan sendiri (PD-19).
- Plugin ecosystem atau marketplace modul.

Tidak dilakukan sebelum ada kebutuhan terbukti: membangun semua modul sekaligus, plugin system, theme engine dinamis, multi-tenancy SaaS, dan menjanjikan fitur atau hasil bisnis yang belum terbukti.

---

## 13. Client Project Scope Template

Salin per klien. Bagian ini bukan bagian produk TITIS. Template **tidak memuat harga atau kontrak lengkap**; fungsinya membatasi scope teknis dan produk per klien.

```markdown
# Client Project Scope — <nama klien>

## A. Business Context
- Profil bisnis:
- Audiens:
- Tujuan website:
- Masalah utama:
- Pihak yang mengambil keputusan:
- Referensi Validation Evidence Log:

## B. Website Scope
- Halaman dan section yang disepakati:
- Konten yang disediakan klien / penulisan konten oleh siapa:
- Foto dan aset (sumber dan lisensi):
- Domain:
- Hosting:
- SEO:
- Integrasi:
- Bahasa:
- Analytics (jika diperlukan):
- Komponen Core: Wajib / Kondisional / Tidak relevan (per komponen):

## C. Operational Module
- Workflow yang dipilih:
- Spesifikasi delapan aspek (tautan):
- Sisi pelanggan, bagian dashboard owner, data yang disimpan, dan notifikasi:
- Subfitur WAJIB (dengan referensi bukti):
- Subfitur DITUNDA:
- Business rules:
- Acceptance criteria:
- Exception handling:

## D. Technical Scope
- Pengelolaan konten (Static Config / Markdown sebagai default, atau headless CMS pihak ketiga beserta provider, paket, biaya, dan pemilik akun; custom CMS tidak dibangun):
- Authentication dashboard privat, peran, dan hak akses (OD-14):
- Backend dan database (data aktivitas pelanggan):
- Data isolation:
- Deployment:
- Notifikasi (email; WhatsApp bila termasuk scope; OD-13):
- Pembayaran (bila termasuk scope; OD-12):
- Security (kontrol baseline dan kondisional yang berlaku):
- Testing:
- Backup dan restore:
- Monitoring:

## E. Commercial and Handover Boundary
- Deliverable:
- Exclusions:
- Ownership (kode custom, konten, data, aset):
- Maintenance responsibility (lihat PRD §8.2):
- Handover:
- Change request (lihat PRD §8.3):
- Acceptance sign-off:

## F. Pengukuran Keberhasilan
- Baseline, definisi metrik, sumber data, periode, pihak pengukur, persetujuan penggunaan data, target, keterbatasan (PRD §10.2):
```

---

## 14. Decision Register

Sumber tunggal status keputusan. Dokumen lain hanya merujuk ID.

### Approved

| ID | Keputusan |
|---|---|
| PD-01 | Identitas: **TITIS — Integrated Business Website / Website Bisnis Terintegrasi** |
| PD-02 | Konsep produk: Company Profile + 1 Operational Feature |
| PD-03 | Struktur: TITIS Core + Operational Modules (satu modul terpilih per proyek awal) |
| PD-04 | Nilai jual: premium visual + operational utility |
| PD-05 | Selesaikan satu modul sebelum memperluas |
| PD-06 | Validasi kebutuhan sebelum pembangunan |
| PD-15 | Decision gate G0–G6 dengan tiga jenis kesiapan (Product Selection Readiness, Technical Readiness, Client Deployment Readiness) — disetujui Owner 9 November 2026. Hanya Owner yang dapat menyatakan gate `Lolos`; hasil gate `Lolos`, `Ulang`, `Tunda`, atau `Hentikan`; gate yang belum memenuhi syarat tidak boleh dilewati; keputusan `Proposed` yang menjadi prasyarat harus diputuskan sebelum gate diajukan; agent hanya menyiapkan bukti, analisis, dan rekomendasi. Persetujuan ini tidak berarti gate sudah dilalui |
| PD-16 | Mekanisme validasi pasar — disetujui Owner 9 November 2026: empat tingkat bukti (Opini, Pengalaman, Bukti Perilaku, Bukti Komersial); enam indikator validasi; Validation Evidence Log; hasil Proceed / Iterate / Pivot / Stop; keputusan akhir G0 pada Owner. Tidak menetapkan jumlah minimum wawancara atau ambang kelulusan; ambang tersebut ditetapkan melalui OD-07 (Owner Decision 13 November 2026; klarifikasi 21 November 2026) dan harus diterapkan sebelum P0-05 |
| PD-19 | Pengelolaan konten (disetujui Owner): Static Config / Markdown sebagai default dan pendekatan awal; headless CMS pihak ketiga (mis. Sanity, Storyblok) sebagai opsi sesuai kebutuhan klien; Custom CMS buatan TITIS tidak dibangun |
| PD-20 | Dashboard privat (khusus owner yang login, pada domain perusahaan yang sama) sebagai tempat pengelolaan fitur operasional |
| PD-21 | Fitur operasional dinamis memakai backend dan database untuk menyimpan data aktivitas pelanggan; dashboard menjadi tempat utama owner mengelola data; sistem tidak boleh dianggap cukup sebagai static website |
| PD-22 | Notifikasi: email sebagai pilihan awal, WhatsApp sebagai integrasi opsional; WhatsApp bukan tempat penyimpanan utama data |
| PD-23 | Fokus solusi pada interaksi antara perusahaan dan pelanggan, bukan operasional internal karyawan |
| PD-24 | Frontend baseline (disetujui Owner 9 November 2026): Next.js App Router sebagai framework frontend, React, TypeScript, Tailwind CSS v4, custom TITIS Design System; shadcn/ui, GSAP, Lenis, dan Three.js opsional/selektif. PD-24 tidak menetapkan pendekatan rendering per halaman (OD-08), hosting/runtime, backend, database, authentication, atau testing; versi package belum dikunci |
| PD-25 | Arah platform (disetujui Owner 6 Desember 2026): Supabase dan Cloudflare dipilih sebagai platform TITIS. PD-25 tidak menetapkan komponen Supabase yang dipakai (PostgreSQL, Auth, Storage), jalur akses database, produk Cloudflare (DNS/CDN/WAF, Workers, atau Pages), pendekatan rendering (OD-08), backend, authentication, testing, isolasi data (OD-04), maupun model deployment per klien; semuanya tetap mengikuti OD-03 dan OD-04 |
| PD-26 | **Izin terbatas implementasi frontend publik** (disetujui Owner 10 Desember 2026; dasar: keputusan Owner 8 Desember 2026 untuk menyelesaikan produk lebih dulu sebelum menawarkannya ke klien): pembangunan frontend publik TITIS (Home, Services, How it works, About, Contact) di atas baseline PD-24 diizinkan tanpa menunggu G2, terbatas pada design system, token, komponen UI/presentasional, halaman publik, konten statis, responsivitas, animasi, aksesibilitas, frontend tests, serta skill dan instruksi agent yang terkait UI. PD-26 **tidak** mengizinkan database, backend, autentikasi, integrasi layanan eksternal, deployment, atau fitur operasional (termasuk Class Booking dan Facility Booking); Stage 9 tetap ditunda; kontak awal hanya berupa tautan email atau WhatsApp tanpa pemrosesan data di server. PD-26 tidak mengubah G0, G2, OD-01, OD-02, OD-03, OD-04, PD-24, PD-25, status Phase 0, maupun P0-05, dan tidak mengubah ketentuan bahwa implementasi produk di luar lingkup PD-26 dimulai paling cepat setelah G2. **Penegasan batas:** PD-26 (a) tidak menetapkan strategi rendering per halaman dan tidak menyelesaikan OD-08; (b) tidak menetapkan arsitektur implementasi final halaman maupun batas Server/Client; (c) tidak mengizinkan integrasi data atau implementasi fitur Phase 3; (d) tidak mengubah keputusan desain yang masih `Open` atau `Proposed`; (e) tidak menjadikan hasil pra-G2 sebagai desain final. Output design system, token, dan komponen presentasional yang dibuat sebelum G2 berstatus **provisional** dan wajib ditinjau ulang pada G2/P2-02. Selama OD-08 masih `Open`, pekerjaan pra-G2 dibatasi pada komponen presentasional, tanpa data fetching, tanpa state global, dengan interaktivitas yang diisolasi dalam komponen kecil; strategi rendering dan arsitektur final tidak boleh ditetapkan sepihak |
| PD-27 | **Functional Demo Environment — Opsi C** (konfirmasi Owner 23 Desember 2026; tanggal persetujuan awal belum terverifikasi): pembelajaran memakai Class Booking, yaitu modul pertama TITIS. Implementasi awal sepenuhnya lokal, data fiktif/sintetis saja, pembayaran hanya simulasi, tanpa kredensial pembayaran live atau transaksi nyata. Bukan izin deployment atau penggunaan data nyata. Eksekusi memerlukan otorisasi task tersendiri; status gate dan Phase 3/4 tidak berubah. |
| PD-28 | **Ruang Teduh Public Design Alignment** (keputusan Owner, 24 Desember 2026): `docs/clients/ruang-teduh/design/public/` adalah satu-satunya acuan visual Public, mencakup Beranda, header, footer, navigasi, tipografi, warna, spacing, tombol, kartu, dan komponen visual bersama. `docs/clients/ruang-teduh/design/prototype/` hanya menjadi acuan struktur informasi dan isi halaman internal yang belum tersedia di mockup resmi; gaya visualnya tidak menjadi acuan implementasi. EN/ID, Dark Mode, dan menu responsif yang sudah berjalan dipertahankan; palet Dark provisional tidak menjadi final. Batas fitur PD-26 tetap berlaku: keberadaan elemen di mockup tidak mengizinkan implementasi fiturnya. Instruktur, testimoni, dan informasi bisnis fiktif memerlukan persetujuan Owner. Owner Dashboard dan motion berada di luar lingkup alignment ini; implementasi motion dan perubahan library motion merupakan pekerjaan terpisah. Keputusan ini tidak mengubah status fase atau gate dan bukan otorisasi implementasi. |
| PD-29 | **Ruang Teduh Public — Hero entrance (M01)** (keputusan Owner, 24 Desember 2026): hanya M01 pada Beranda Public Ruang Teduh yang disetujui sebagai pengecualian terbatas dari PD-28. Implementasi hanya boleh dimulai setelah Shell, Hero, section Beranda, dan tipografi selesai serta diterima Owner. Gunakan CSS tanpa dependency baru: `opacity` dari `0` ke `1` dan `translateY` dari `40px` ke `0`, durasi 1 detik per elemen, stagger 0,1 detik antarelemen, dan easing `cubic-bezier(0.165, 0.84, 0.44, 1)`. Pertahankan urutan relatif elemen yang memiliki padanan di Hero mockup resmi. Konten tetap terlihat jika JavaScript gagal; pada `prefers-reduced-motion: reduce` seluruh konten langsung tampil tanpa animasi. M07 (pin kartu kelas) dan M08 (hover baris harga) tidak diadopsi sekarang. Perilaku navigasi anchor dan fokus yang sudah berjalan dipertahankan (M10). Motion lain, termasuk M05, M06, dan M09, ditunda dan tidak diimplementasikan dalam pekerjaan ini. PD-28, batas fitur PD-26, serta status fase dan gate tidak berubah. |
| PD-30 | **Ruang Teduh Public — Content & Visual Asset Direction** (disetujui Owner, 25 Desember 2026): selesaikan lima halaman company profile demo dalam EN/ID dengan copy yang layak dipresentasikan dan foto ilustratif lokal sesuai BRAND dan mockup resmi. Target awal tujuh foto dengan sumber dan izin penggunaan terdokumentasi. [Detail lingkup, urutan, dan penerimaan](#detail-pd-30-konten-dan-aset-visual-ruang-teduh-public). PD-26, PD-28, PD-29, fase, dan gate tetap berlaku. |
| OD-02 | **Class Booking** dipilih sebagai Operational Module pertama (konfirmasi Owner 23 Desember 2026; tanggal persetujuan awal belum terverifikasi). |
| OD-07 | **Ambang kelulusan validasi pasar (Owner Decision 13 November 2026)** — Alternatif **B. Balanced** dipilih dengan parameter: (D1) target 5 bisnis independen, semua indikator minimum Bukti Pengalaman, ≥3 indikator Bukti Perilaku, ≥1 indikator Bukti Komersial, WTP minimum Bukti Perilaku, estimasi 4–6 minggu; (D2) minimal 1 responden formal per bisnis (pemilik/pengambil keputusan), manajer/staf bukan responden formal, G17/G19 tidak berubah; (D3) **WTP T4/T5 = Bukti Komersial** (selaras PRD/TASK, mengatasi konflik Second Opinion); (D4) baseline Proceed **≥3 indikator Tinggi**; RP dan WTP **tidak wajib** termasuk dalam tiga indikator High tersebut, tetapi keduanya tetap wajib memenuhi persyaratan bukti minimum Balanced (WTP minimum Bukti Perilaku per D3); DF tidak dihitung sebagai indikator High dan tidak menggantikan bukti responden; (D5) revisi terbatas P0-02 hanya untuk menyelaraskan klasifikasi T4/T5, ambang Balanced, dan baseline Proceed; (D6) timebox **target 4 minggu, maksimal perpanjangan 2 minggu, batas keras 6 minggu** (bukan 5+2 atau 6+2); (D7) DF = penilaian Owner, terpisah dari bukti responden, bukan indikator High, tidak menggantikan Experience/Behavioral/Commercial — **threshold DF ditetapkan pada D11, Owner Confidence pada D12, dan Reusable Pattern pada D13**; (D8) **Threshold Balanced diterapkan agregat pada 5 bisnis**, bukti tetap tercatat per bisnis, minimal 1 formal respondent per bisnis; (D9) **Evaluasi final setelah 5 bisnis** — jika Proceed tidak tercapai → Iterate/Stop berdasarkan bukti, tanpa aturan tambahan; (D10) **No early exit** — Proceed tidak ditetapkan sebelum 5 bisnis selesai divalidasi; (D11) **DF: Low/Medium/High** dengan kriteria operasional, Proceed mensyaratkan DF minimal Medium; (D12) **Owner Confidence: skala 1–10**, catatan keyakinan, bukan hard gate; (D13) **Reusable Pattern: pertimbangan dalam DF**, tidak wajib, bukan hard gate; (D14) **Komposisi 3 High indicators** — minimum 3 High untuk Proceed, **tidak wajib RP & WTP termasuk di dalamnya**. |
| K-09 | **Sampling methodology: Single Provisional Segment (Owner Decision 21 November 2026)** — SEG-01 Studio Yoga Independen (Lokasi Fisik, Kegiatan Terjadwal) dipilih sebagai single provisional segment untuk Phase 0 Market Validation. 5 bisnis independen; Model A (studio mengelola kelas sendiri), Model B (ruang sewa ke instruktur eksternal), Model C (hybrid) — semua tiga eligible, dicatat terpisah; Class Booking + Facility Booking divalidasi parallel. K-09 menetapkan unit evaluasi dan distribusi 5 bisnis ke satu segmen provisional; OD-01 (segmen final) tetap di G1 setelah G0. |

> **Klarifikasi OD-07 (21 November 2026):** D14 adalah aturan final untuk komposisi tiga indikator High. Minimum 3 indikator High diperlukan untuk Proceed; RP dan WTP tidak wajib termasuk di dalamnya, tetapi keduanya tetap harus memenuhi persyaratan bukti minimum Balanced. DF tidak dihitung sebagai indikator High; DF minimal Medium; Owner Confidence adalah catatan pendukung; Reusable Pattern adalah pertimbangan DF. Tidak ada early exit: Proceed hanya setelah lima bisnis selesai.

> PD-24 menetapkan framework frontend, bukan strategi rendering. Arah hybrid SSG/SSR/Client Components adalah rekomendasi untuk OD-08; OD-08 kini `Deferred`. Penyebutan status `Open` pada PD-26 mencerminkan status saat PD-26 disetujui. PD-27 adalah lingkup demo lokal terpisah; batas Public pada PD-26 tetap berlaku.

> PD-15 dan PD-16 disetujui Owner pada 9 November 2026 sebagai keputusan proses. Persetujuan tersebut tidak berarti gate G0–G6 sudah dilalui dan tidak menetapkan ambang OD-07.

#### Detail PD-30: Konten dan aset visual Ruang Teduh Public

**Hierarki acuan.** Keputusan Owner dan dokumen kanonis → [BRAND.md](docs/clients/ruang-teduh/BRAND.md) untuk identitas dan aset → [mockup resmi Public](docs/clients/ruang-teduh/design/public/Ruang%20Teduh%2C%20studio%20yoga%20%28demo%29.html) untuk visual, layout, dan komposisi → [prototype Public](docs/clients/ruang-teduh/design/prototype/) hanya untuk struktur dan informasi halaman internal jika diperlukan. Implementasi Next.js adalah objek yang diperiksa. Pertahankan proporsi, whitespace, tipografi, dan ritme mockup; halaman internal dapat memakai komposisi editorial berbeda sesuai kebutuhan dalam sistem desain yang sama.

**Konten dan target foto.** EN sebagai bahasa utama dan ID setara kualitas serta makna. Gunakan bahasa yang tenang, hangat, dan sederhana, tanpa filler, placeholder sebagai konten final, klaim medis atau hasil kesehatan, testimoni, klaim profesional yang tidak terbukti, atau fakta operasional fiktif.

| Halaman | Konten yang disetujui | Target foto |
|---|---|---:|
| Beranda | Hero, Pilihan Kelas, Pengalaman Pertama, FAQ, dan Kontak. | 1 foto Hero |
| Kelas | Pengenalan Hatha Yoga, Vinyasa Yoga, dan Yin Yoga, dengan perbedaan karakter, pendekatan, dan pengalaman setiap konsep. | 3, satu per kelas |
| Tentang | Gagasan Ruang Teduh, filosofi dan pendekatan praktik, suasana ruang, cahaya, material, dan ketenangan. Tanpa pendiri, sejarah bisnis, profil instruktur, sertifikasi, atau pengalaman pelanggan rekaan. | 2, interior atau detail ruang |
| Cara Bergabung | Pengalaman pertama, panduan konseptual memilih praktik, persiapan, dan gambaran pengalaman. Tanpa prosedur pendaftaran, jadwal, harga, kapasitas, atau ketersediaan rekaan. | 1, perlengkapan atau persiapan |
| Kontak | Identitas singkat konsep dan keterangan bahwa detail kontak serta kanal komunikasi belum tersedia. | 0 |

**Kurasi dan penyajian.** Gunakan satu art direction: interior yoga minimalis, cahaya alami lembut, kayu dan tekstur alami, tanaman, matras, dan perlengkapan yoga dalam komposisi editorial arsitektural dengan tone yang selaras dengan Forest, Sage, dan Ivory. Utamakan foto stok berlisensi komersial, terutama Unsplash atau Pexels setelah pemeriksaan lisensi. Aset pendukung nonmanusia dari AI dapat dipertimbangkan jika sumber dan prosesnya terdokumentasi. Jangan gunakan Google Images sebagai sumber, foto studio lain tanpa izin, atau wajah instruktur AI yang realistis. Beri keterangan ilustrasi pada setiap foto; jangan menyiratkan orang atau studio nyata.

Simpan gambar secara lokal dan sajikan dengan `next/image`, dimensi intrinsik, ukuran responsif, optimasi, crop dan focal point desktop/mobile, serta alt text deskriptif tanpa layout shift saat gambar dimuat. Simpan satu catatan aset di `docs/` sesuai organisasi dokumen: nama file, halaman/section, sumber atau metode pembuatan, URL stok, kreator/penyedia jika tersedia, lisensi dan tanggal pemeriksaan, izin komersial, alt text, dimensi, format, dan ukuran file. Tujuh foto adalah target awal; jangan menambahkan foto dekoratif tanpa kebutuhan desain.

**Batas.** Pertahankan Gloock/Figtree, token BRAND, Light/Dark, EN/ID, responsivitas, aksesibilitas, dan reduced motion. Batas presentasional PD-26 tetap berlaku: tidak ada booking, jadwal atau ketersediaan nyata, pembayaran, formulir pengumpulan data, akun, autentikasi, database/backend, kanal komunikasi aktif, deployment, atau integrasi layanan eksternal. Dashboard dan homepage TITIS `/` di luar cakupan. Keputusan ini tidak menggantikan PD-28 atau PD-29.

**Urutan.** (1) Audit mockup dan lima halaman; (2) susun struktur konten dan copy EN/ID; (3) kurasi serta dokumentasikan aset; (4) sempurnakan Beranda; (5) minta penerimaan visual Owner atas Beranda; (6) implementasikan M01 hanya setelah prasyarat PD-29 dipenuhi; (7) bangun empat halaman internal; (8) bandingkan visual dengan mockup dan periksa responsivitas; (9) uji regresi seluruh route Public dan TITIS `/`.

**Penerimaan.** Kelima halaman layak dipresentasikan dalam EN/ID, target tujuh foto memiliki dokumentasi sumber dan lisensi, dan slot yang direncanakan memakai foto tidak lagi berupa placeholder. Visual mendekati mockup dan mengikuti BRAND. Desktop/mobile, Light/Dark, dan EN/ID berfungsi, tanpa informasi operasional rekaan atau regresi pada TITIS `/`. Lint, type-check, production build, dan pemeriksaan browser lulus serta penerimaan visual Owner dicatat terpisah.

### Proposed

PD-07 sampai PD-14, PD-17, dan PD-18 ditinjau Owner pada P1-08 sebelum G1. PD yang menjadi prasyarat acceptance criteria sebuah gate harus diputuskan sebelum gate tersebut diajukan; jika masih `Proposed` atau ditunda, gate berstatus `Tunda` (`TASK.md` §3.1). PD-15 dan PD-16 sudah disetujui Owner 9 November 2026.

| ID | Rekomendasi |
|---|---|
| PD-07 | Custom Business Website Development sebagai model awal |
| PD-08 | Pemisahan tiga lapisan: Reusable Business Website Framework (fondasi internal), Custom Business Website Development (layanan), Productized Service (jangka panjang) |
| PD-09 | Satu operational feature = One Core Operational Workflow dengan kontrak modul (delapan aspek produk + enam aspek teknis) |
| PD-10 | Content Model dan Content Renderer berada di Core dan tetap ada apa pun pendekatan pengelolaan kontennya (pengelolaan konten: lihat PD-19) |
| PD-11 | Authentication dan authorization tidak diperlukan untuk company profile publik; wajib untuk dashboard privat (PD-20); peran dan izin ditentukan spesifikasi modul |
| PD-12 | Modularitas pada boundary kode, business logic, data, dan UI; aturan dependensi Core/Module/Client Config; tanpa plugin architecture |
| PD-13 | Laporan menjadi bagian domain modul sumbernya dan disajikan di dashboard privat; Financial Reporting dan sistem internal lain di luar fokus saat ini (§6.3) |
| PD-14 | Shopify sebagai arah solusi e-commerce; TITIS tidak membangun commerce engine; bentuk integrasi belum diputuskan |
| PD-17 | Security baseline berbasis risiko; isolasi data wajib dibuktikan sebelum menerima data klien sungguhan |
| PD-18 | Standar premium design yang terukur dan target aksesibilitas WCAG 2.2 AA sebagai target kualitas yang diusulkan |

### Open

| ID | Keputusan yang belum diambil | Wajib diputuskan sebelum |
|---|---|---|
| OD-01 | Segmen bisnis pertama | G1 |
| OD-03 | Tech stack backend, database, authentication, testing, hosting, dan detail frontend di luar PD-24 | G2 |
| OD-05 | Lisensi dan kepemilikan (kode, konten, data, aset) | G4, dan sebelum repository dipublikasikan |
| OD-06 | Post-Deployment Responsibility dan model maintenance | G4, dan sebelum proyek klien pertama disepakati |
| OD-09 | Target dan budget performa per proyek | G2 — wajib; budget dipakai pada G3 |
| OD-10 | Cakupan fondasi desain Core: tema gelap, multi-bahasa, level motion default | G2 — boleh ditunda eksplisit bila tidak memengaruhi G3 |
| OD-11 | Matriks viewport dan breakpoint | G2 — boleh ditunda eksplisit bila tidak memengaruhi G3 |
| OD-12 | Mekanisme pembayaran (hanya jika modul terpilih membutuhkannya) | G2 |
| OD-13 | Mekanisme integrasi WhatsApp (hanya jika termasuk scope proyek) | G3 |

### Provisional dan Deferred

| ID | Status | Arah awal dan batas |
|---|---|---|
| OD-04 | `Provisional` | Demo dimulai dengan satu studio fiktif dan `studio_id`. Model deployment dan isolasi produksi belum diputuskan; pola di G3, pembuktian di G4. |
| OD-08 | `Deferred` | Arah awal demo: akses database melalui sisi server Next.js. Mekanisme akses, rendering per halaman dan batas Server/Client belum difinalisasi; G2 tetap berlaku. |
| OD-14 | `Deferred` | Demo dimulai dengan `Client Business Owner` (Owner studio) dan `Client` (pelanggan); Staff ditunda. Dashboard privat tetap memerlukan login (PD-20); detail peran dan izin belum final untuk G2. |

**Arah awal Class Booking (PD-27):** *Guest booking* dengan nama dan email sintetis; akun Client ditunda. Email yang belum diverifikasi tidak membuktikan kepemilikan booking atau memberi izin untuk membaca, mengubah, atau membatalkannya. Kapasitas disimpan pada `class_sessions`.

### Superseded

| ID | Keputusan lama | Alasan |
|---|---|---|
| SD-01 | Konsep produk "company profile + CMS + booking + POS + laporan keuangan sekaligus" | Digantikan PD-02, PD-03, dan PD-05 |
| SD-02 | CMS dan authentication sebagai komponen Core wajib | Digantikan PD-10, PD-11, dan PD-19 |
| SD-03 | Custom CMS buatan TITIS sebagai salah satu pendekatan pengelolaan konten | Ditiadakan oleh PD-19 |

> Task dan keputusan teknis dari konsep lama (`TITIS-xxx`, `DEC-xxx`) **tidak** otomatis `Superseded`. Keduanya diaudit lebih dulu (`TASK.md` §9). Tidak ada keputusan di register ini yang boleh diubah statusnya oleh agent.
>
> **Catatan migrasi frontend:** Vite adalah bagian dari konsep sebelumnya dan bukan keputusan pada register ini. Owner menyetujui Next.js App Router sebagai frontend baseline penggantinya (PD-24); jejak historis dipertahankan di `ARCHITECTURE.md` §11.

---

## 15. Risiko Utama

| Risiko | Mitigasi |
|---|---|
| Scope melebar menjadi sistem internal perusahaan (POS, inventory, HR, akuntansi, ERP) | PD-23, batas di §6.3, dan Non-Goals (§12) |
| Sistem dianggap cukup sebagai static website padahal fitur operasional membutuhkan backend dan database | PD-21; `ARCHITECTURE.md` §3 |
| Overengineering (plugin system, theme engine, multi-tenancy) | PD-12; anti-pattern di `ARCHITECTURE.md` §15 |
| Memilih segmen atau modul tanpa bukti | Validasi pasar dan kualitas bukti (§9) |
| Penilaian bertumpu pada opini calon pengguna | Aturan kualitas bukti (§9.4) |
| Kebocoran data antarklien | PD-17; pembuktian isolasi sebelum G4 |
| Ketergantungan, biaya, dan batas paket layanan headless CMS | Periksa ketentuan provider saat proyek membutuhkannya; akun dan billing disepakati (§8.2); Static Config / Markdown sebagai default |
| Beban maintenance melebihi kapasitas solo developer | OD-04 dan OD-06 diputuskan sebelum klien pertama |
| Rekomendasi dianggap keputusan final | Status keputusan yang tegas (§0.2) dan aturan di `AGENTS.md` |
| Dokumen legacy dianggap masih berlaku atau entity model-nya diadopsi sebagai schema TITIS | Dokumen legacy hanya boleh dipakai sebagai referensi konseptual sesuai izin Owner 9 November 2026 dan batas di `TASK.md` §9.1; audit tetap `P1-07` (`Not Started`); entity model CMS, Booking, POS, Order, dan Payment tidak boleh diadopsi tanpa validasi produk dan keputusan Owner |
| Dokumen saling bertentangan | Satu sumber status (§14) dan audit konsistensi (`AGENTS.md` §9) |

---

## 16. Glosarium

| Istilah | Arti |
|---|---|
| Integrated Business Website | Identitas TITIS: website bisnis profesional dengan satu solusi operasional |
| TITIS Core | Kemampuan bersama yang dipakai lintas proyek setelah terbukti berulang dan disetujui; bukan alasan memperluas scope proyek tunggal |
| Client-Specific Layer | Bagian yang ditentukan per proyek klien: brand, konten, modul, business rules, data model, role, integrasi, dan deployment |
| Client Project Scope | Batas pekerjaan, acceptance criteria, dan tanggung jawab untuk satu proyek klien |
| Operational Feature | Istilah pada PD-02 untuk satu kapabilitas operasional terpilih; dalam dokumen ini diwujudkan sebagai satu Operational Module |
| Operational Module | Satu domain operasional dengan business logic sendiri yang menjalankan satu One Core Operational Workflow |
| One Core Operational Workflow | Satu alur kerja interaksi perusahaan–pelanggan yang utuh dari awal sampai akhir, termasuk sisi pelanggan, data, dashboard owner, dan notifikasi |
| Katalog modul | Daftar kandidat modul; bukan daftar modul aktif |
| Frontend baseline | Keputusan frontend yang disetujui Owner (PD-24): Next.js App Router, React, TypeScript, dan Tailwind CSS v4; detail rendering per halaman |
| Next.js App Router | Framework dan model routing frontend TITIS; bukan pengganti backend operasional |
| Dashboard privat | Area khusus owner yang login untuk mengelola data aktivitas pelanggan; bukan CMS |
| Fitur pelanggan | Halaman fitur operasional yang dipakai pelanggan di website publik |
| Notifikasi | Pemberitahuan ke pelanggan atau owner; email sebagai pilihan awal, WhatsApp opsional |
| Client Config | Konfigurasi per klien (konten, token desain, aset, pilihan kondisional) |
| Content Model / Renderer | Struktur data dan penampil konten website |
| Content Management Interface | Antarmuka pengubah konten tanpa mengubah kode; disediakan layanan headless CMS pihak ketiga, tidak dibangun TITIS |
| Static Config / Markdown | Konten disimpan di file konfigurasi atau Markdown; pendekatan default |
| Headless CMS | Layanan CMS pihak ketiga yang menyediakan dashboard, autentikasi, editor, dan media library |
| Reusable Business Website Framework | Fondasi internal berupa kode, komponen, dan standar engineering |
| Custom Business Website Development | Layanan yang dibeli klien |
| Productized Service | Paket layanan terstandarisasi (jangka panjang) |
| Validation Evidence Log | Catatan bukti kebutuhan hasil validasi pasar |
| Technical acceptance | Pemenuhan persyaratan dan pengujian yang disepakati |
| Business outcome | Perbaikan pekerjaan bisnis berdasarkan pengukuran |
| Bug Fix | Perbaikan fungsi yang menyimpang dari acceptance criteria |
| Change Request | Permintaan fungsi baru atau perubahan scope |
| Decision Gate | Syarat yang harus dipenuhi dan disetujui Owner sebelum melanjutkan |

---

## 17. Riwayat Revisi

> Entri di bawah adalah catatan historis pada tanggal masing-masing. Untuk status keputusan terkini, gunakan §14.

| Revisi | Tanggal | Perubahan |
|---|---|---|
| 5 | 2026-11-09 | Baseline charter: identitas produk, satu Operational Module, batas e-commerce dan sistem internal, Decision Register, dan PD-24 sebagai frontend baseline. Disetujui Owner sebagai baseline charter (DOC-01). |
| 6 | 2026-11-09 | Konsolidasi dokumentasi DOC-03: mencatat DOC-01, PD-15, dan PD-16; menambahkan prinsip reusability lintas proyek (§3.1); memperjelas risiko adopsi legacy (§15) dan glosarium Core/Client-Specific Layer (§16). Tidak mengubah positioning, scope, atau status keputusan lain. |
| 7 | 2026-11-12 | Menyelaraskan §9.3 dengan Keputusan Owner G17 (responden formal hanya pemilik/pengambil keputusan; manajer/staf bukan responden formal) dan G19 (batas observasi staf dan klarifikasi informal). Tidak mengubah positioning, scope, atau status keputusan lain; OD-07 tetap `Open`; P0-01 acceptance tetap `NOT RECORDED`. |
| 8 | 2026-11-21 | Dokumentasi repair Phase 1: menyelaraskan status OD-07 sebagai `Approved` sesuai §14; menyelaraskan D4 dengan D14 (tiga indikator High tidak wajib mencakup RP & WTP, tetapi keduanya tetap wajib memenuhi bukti minimum Balanced); menyelaraskan D7 dengan D11–D13; menegaskan lima bisnis dan no early exit; memperbaiki riwayat P0-01 acceptance; memberi label `Proposed` pada istilah One Core Operational Workflow. Tidak mengubah scope produk atau keputusan `Open`/`Proposed` lain. |
| 9 | 2026-12-10 | Mencatat PD-26 (izin terbatas implementasi frontend publik di atas baseline PD-24 tanpa menunggu G2; dasar keputusan Owner 8 Desember 2026) beserta penegasan batasnya: strategi rendering per halaman (OD-08) dan arsitektur implementasi final tidak ditetapkan; hasil design system, token, dan komponen presentasional pra-G2 berstatus provisional dan wajib ditinjau ulang pada G2/P2-02; integrasi data dan fitur Phase 3 tetap di luar izin. Tidak mengubah G0, G2, OD-01–OD-04, PD-24, PD-25, status Phase 0/P0-05, maupun ketentuan implementasi produk paling cepat setelah G2 di luar lingkup PD-26. |
| 10 | 2026-12-23 | Mencatat OD-02, PD-27 dan arah awal demo lokal; tidak mengubah status gate, OD-03, atau OD-12. |
| 11 | 2026-12-24 | Mencatat PD-28: acuan visual Ruang Teduh Public, batas penggunaan prototype, dan fungsi Public yang dipertahankan. Tidak mengubah lingkup fitur, status fase, atau gate. |
| 12 | 2026-12-24 | Mencatat PD-29: persetujuan terbatas untuk Hero entrance (M01) pada Beranda Public Ruang Teduh, dengan prasyarat penerimaan Owner. Tidak mengubah PD-28, lingkup fitur, status fase, atau gate. |
| 13 | 2026-12-25 | Mencatat PD-30: arah konten EN/ID, aset ilustratif, urutan pelaksanaan, dan kriteria penerimaan lima halaman Public Ruang Teduh. Tidak mengubah PD-26, PD-28, PD-29, status fase, atau gate. |

> **Catatan status historis:** penyebutan OD-07 `Open` dan P0-01 `NOT RECORDED` pada entri Revisi 7 adalah status pada 12 November 2026. Status terkini: OD-07 `Approved` (13 November 2026; klarifikasi 21 November 2026) dan P0-01 acceptance `RECORDED` (12 November 2026).
