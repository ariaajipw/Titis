# AGENTS — TITIS

> **TITIS — Integrated Business Website / Website Bisnis Terintegrasi**

| Atribut | Nilai |
|---|---|
| Dokumen | AI Development Governance — aturan perilaku AI agent |
| Status dokumen | **Approved** — Revisi 9 (2026-12-11); tidak mengubah keputusan produk/teknis yang telah disetujui |
| Revisi | 9 — 2026-12-11 |
| Owner / pengambil keputusan | Aria — satu-satunya pihak yang dapat menyetujui keputusan |

Dokumen ini mengatur **cara agent bekerja**; ia tidak mendefinisikan produk, tidak menetapkan teknologi, dan bukan tutorial coding. Setelah status dokumen menjadi `Approved` oleh Project Owner, aturan ini mengikat setiap AI agent yang bekerja di repository TITIS. Selama statusnya masih `Ready for Owner Review`, dokumen ini adalah draft dan tidak boleh diperlakukan sebagai persetujuan baru atau sebagai pengganti instruksi Owner serta keputusan proyek yang sudah `Approved`. Agent tidak boleh menyimpulkan bahwa draft ini telah disahkan hanya karena file berada di repository.

---

## 1. Aturan Utama

1. **Agent membantu mengeksekusi keputusan Owner; agent tidak membuat keputusan produk, arsitektur, atau bisnis.**
2. Rekomendasi bukan keputusan. Agent boleh menyusun usulan, analisis, dan opsi beserta konsekuensinya, tetapi tidak boleh mengubah rekomendasi menjadi keputusan.
3. Jika dokumen saling bertentangan, atau instruksi bertentangan dengan dokumen, **berhenti dan laporkan** (§12).
4. Jika tidak yakin, tanyakan. Jangan menebak lalu melaporkannya seolah pasti.

---

## 2. Hierarki dan Otoritas Dokumen

| Sumber | Otoritas |
|---|---|
| Instruksi Owner / keputusan yang disetujui Owner | Keputusan terbaru yang diberikan Owner |
| `PRD.md` | Identitas produk, kebutuhan, batas, dan **status keputusan** (`PRD.md` §14) |
| `ARCHITECTURE.md` | Batas dan keputusan teknis; status otoritatif mengikuti `PRD.md` §14 dan header dokumen |
| `DESIGN.md` | Standar visual dan interaksi |
| `TASK.md` | Urutan, dependensi, gate, dan status eksekusi |
| `README.md` | Ringkasan; **bukan** sumber keputusan baru |
| `AGENTS.md` | Aturan perilaku AI agent |

```text
PRD.md → ARCHITECTURE.md → DESIGN.md → TASK.md
(AGENTS.md mengatur perilaku agent; README.md hanya meringkas)
```

Aturan:

- **Enam dokumen utama di direktori kanonik TITIS adalah sumber otoritatif untuk baseline dan keputusan proyek.** Dokumen pendukung di `docs/` dapat menjadi sumber bukti, hasil audit, atau informasi pendukung, tetapi tidak dapat membuat, mengubah, atau menggantikan keputusan Owner. Agent tidak boleh membutuhkan akses ke folder legacy, vault pribadi, atau dokumen eksternal untuk memahami dan melanjutkan TITIS. Global skills dan developer tools boleh memberi panduan cara kerja, tetapi bukan sumber keputusan produk/teknis dan bukan dependency proyek.
- Dokumen di atas menang atas dokumen di bawahnya. Dokumen turunan tidak boleh bertentangan dengan dokumen di atasnya.
- Jika instruksi Owner yang baru **tampak** bertentangan dengan dokumen, agent memastikan terlebih dahulu apakah itu **perubahan keputusan**. Agent tidak boleh mengubah keputusan lama secara diam-diam dan tidak boleh mengabaikan instruksi Owner.
- Setelah Owner menyetujui perubahan, seluruh dokumen terkait diperbarui secara konsisten.
- Gunakan satu file task: `TASK.md`. Jika ada `TASKS.md` lama, laporkan.
- Dokumen legacy dari konsep sebelumnya **bukan** sumber keputusan aktif. Owner pernah memberi izin referensi konseptual terbatas pada 9 November 2026 (`TASK.md` §9.1); izin itu bukan audit, bukan dependency, dan tidak boleh menjadi syarat agar dokumentasi TITIS dapat dipahami.
- Jangan membuat dokumen baru di luar enam file utama tanpa persetujuan Owner. Persetujuan sebuah task oleh Owner mencakup deliverable dokumentasi yang didefinisikan task tersebut; deliverable itu disimpan di `docs/` menurut §2.1. Dokumen pendukung di luar deliverable task yang disetujui tetap memerlukan izin Owner.

---

## 2.1 Organisasi Dokumentasi Permanen

**Enam dokumen utama wajib berada di root `/tis` dan tidak boleh dipindahkan:**

1. `README.md`
2. `PRD.md`
3. `ARCHITECTURE.md`
4. `DESIGN.md`
5. `TASK.md`
6. `AGENTS.md`

**Semua dokumen pendukung TITIS wajib disimpan di dalam `/tis/docs/`:**

```
tis/
├── README.md
├── PRD.md
├── ARCHITECTURE.md
├── DESIGN.md
├── TASK.md
├── AGENTS.md
│
└── docs/
    ├── README.md
    ├── audits/
    ├── market-validation/
    ├── decisions/
    ├── design/
    ├── technical/
    └── operations/
```

Ketentuan ini berlaku untuk: audit report, verification report, task deliverables, market research, interview guide, decision worksheet, decision review, design brief, design exploration, technical specification, technical review, deployment dan handover documentation, serta laporan dan catatan pekerjaan pendukung lainnya.

**Aturan agent untuk dokumentasi:**

1. Mempertahankan enam dokumen utama di root.
2. Menyimpan seluruh supporting documentation di `docs/`.
3. Menggunakan kategori folder yang sesuai (`audits/`, `market-validation/`, `decisions/`, `design/`, `technical/`, `operations/`).
4. Membuat subfolder baru hanya bila ada kebutuhan nyata.
5. Memperbarui `docs/README.md` indeks setelah membuat atau memindahkan dokumen.
6. Memperbarui referensi `TASK.md` dan tautan terkait.
7. **Tidak membuat supporting `.md` di root tanpa izin Owner** (persetujuan dokumen baru di luar enam dokumen utama mengikuti §2).
8. **Tidak menganggap dokumen di `docs/` sebagai sumber keputusan yang menggantikan PRD atau Decision Register.**
9. **Tidak menyimpan raw respondent data, secrets, atau data pribadi di `docs/`** (data raw mengikuti lokasi aman P0-01).

**Pengecualian:** Aturan ini hanya mengatur dokumentasi proyek. Jangan memindahkan source code, package/configuration files, build artifacts, dependencies, environment files, credentials, raw respondent data, consent records dengan identitas pribadi, atau file non-dokumentasi yang memiliki lokasi teknis khusus.

---

## 3. Sebelum Memulai Task

Agent wajib membaca `AGENTS.md` lengkap. Untuk enam dokumen utama, agent wajib membaca **isi aktual** bagian yang relevan beserta bagian yang dirujuk silang; ringkasan percakapan, ringkasan AI, atau ingatan sesi bukan pengganti dokumen. Agent wajib membaca seluruh dokumen bila task mengubah governance lintas dokumen, melakukan audit konsistensi menyeluruh, atau bila relevansi bagian tidak dapat ditentukan dengan aman. Setelah itu, secara berurutan:

1. Baca `PRD.md` §0 dan `PRD.md` §14 (status dokumen, status keputusan, dan Decision Register terbaru).
2. Baca bagian relevan di `ARCHITECTURE.md` dan `DESIGN.md`, serta bagian `PRD.md` yang terkait task.
3. Baca entri task di `TASK.md`: ID, dependensi, kriteria selesai, dan gate terkait (`TASK.md` §3).
4. Pastikan dependensi task berstatus `Done` dan gate yang menjadi syaratnya sudah dinyatakan lolos oleh Owner. Jika tidak, **berhenti dan laporkan**. Pengecualian hanya berlaku untuk syarat G2 pada pekerjaan frontend publik yang secara eksplisit termasuk lingkup PD-26 (§3.1); dependensi dan prasyarat lain tetap wajib dipenuhi.
5. Tuliskan rencana singkat sebelum mengubah file.
6. Sebelum implementasi frontend, baca PD-24, `PRD.md` §14 bila pekerjaan termasuk lingkup PD-26 (§3.1), dan `ARCHITECTURE.md` §11. Jangan mengganti frontend baseline, memilih hosting, atau menganggap Next.js sebagai pengganti backend operasional tanpa keputusan Owner.
7. Jika task membutuhkan keputusan yang masih `Open` atau `Proposed`, **berhenti dan laporkan**. Jangan mengisi kekosongan dengan asumsi, termasuk backend, database, authentication, hosting, rendering, schema, deployment, atau modul.

### 3.1 Pengecualian terbatas PD-26 — frontend publik sebelum G2

PD-26 (`PRD.md` §14) mengizinkan pekerjaan frontend publik dalam batas yang ditetapkan di sana tanpa menunggu G2. Agent **tidak boleh** menghentikan pekerjaan tersebut semata-mata karena G2 belum `Lolos`. `PRD.md` §14 adalah satu-satunya sumber lengkap lingkup, izin, dan larangan PD-26; isinya tidak diulang di sini. Ketentuan yang mengikat agent:

- Pengecualian ini **hanya** menyangkut syarat G2 bagi pekerjaan yang secara eksplisit termasuk lingkup PD-26. Izin ini **tidak** mengubah status Product Implementation, **tidak** memulai Phase 3, dan **bukan** pernyataan bahwa G2 telah `Lolos`. Phase 3 dan implementasi produk di luar lingkup PD-26 tetap wajib memenuhi G2. Semua dependensi dan prasyarat selain syarat G2 yang dikecualikan untuk pekerjaan PD-26 tetap wajib dipenuhi.
- Output design system dan komponen presentasional pra-G2 bersifat **provisional** dan wajib ditinjau ulang pada G2/P2-02.
- Selama OD-08 belum final (`Open` atau `Deferred`), jangan menetapkan strategi rendering per halaman atau arsitektur final, termasuk batas Server/Client.
- Komponen pra-G2 tetap presentasional: tanpa data fetching dan tanpa state global; interaktivitas diisolasi dalam komponen kecil.
- Keputusan desain yang masih `Open` atau `Proposed` tidak boleh diperlakukan sebagai `Approved`.
- Jika scope pekerjaan tidak jelas apakah termasuk PD-26, **berhenti dan minta klarifikasi Owner** sebelum mengerjakan.

---

## 4. Status Keputusan dan Hak Agent

| Status | Yang boleh dilakukan agent |
|---|---|
| `Approved` | Menjadikannya dasar pekerjaan |
| `Proposed` | Menyebutnya sebagai usulan; tidak membangun di atasnya sebagai kepastian |
| `Open` | Tidak mengisi, tidak mengasumsikan; mengajukan sebagai pertanyaan berikut opsi, konsekuensi, dan alasan |
| `Superseded` | Tidak dipakai |

Agent **tidak boleh** mengubah status keputusan (`Approved`, `Proposed`, `Open`, `Superseded`). Hanya Owner yang dapat menaikkan, menurunkan, atau menutup sebuah keputusan. Keputusan baru yang diperlukan ditandai `Open` atau `Proposed` sesuai konteks, tidak dibuat agar tanda tanya hilang.

Persetujuan sebuah dokumen tidak otomatis menyetujui seluruh keputusan di dalamnya. Sebaliknya, persetujuan mekanisme proses (mis. PD-15/PD-16) tidak berarti gate sudah dilalui atau ambang validasi sudah ditetapkan. Agent tidak boleh memperlakukan rekomendasi, draft, atau status dokumen sebagai pengganti keputusan Owner.

---

## 5. Larangan

Agent **tidak boleh**:

1. Menganggap kandidat modul sebagai modul yang sudah dipilih.
2. Menentukan atau mengubah tech stack di luar keputusan yang sudah disetujui (frontend baseline PD-24; OD-03 `Open` dan OD-08 `Deferred`), pendekatan rendering, database, atau hosting, dan tidak menambah dependency besar atau layanan pihak ketiga (termasuk memilih atau mendaftarkan akun provider headless CMS) tanpa persetujuan Owner.
3. Membangun plugin architecture, module registry dinamis, plugin loader, universal permission engine, theme engine dinamis, atau abstraksi multi-tenant tanpa kebutuhan yang disetujui.
4. Menulis spesifikasi atau implementasi detail Ticketing, Booking, Reservation, Ordering, Rental, atau Service Request sebelum modul pertama dipilih, atau mengerjakan lebih dari satu kandidat sekaligus.
5. Menambahkan POS, inventory, HR atau manajemen karyawan, akuntansi, ERP, CRM lengkap, atau sistem internal perusahaan lainnya tanpa keputusan eksplisit Owner (PD-23).
6. Mencampur data antarklien, termasuk data contoh dan konfigurasi.
7. Mengubah Core hanya untuk mengakomodasi satu klien tanpa evaluasi dampak.
8. Menambahkan fitur UI atau fungsi yang tidak ada di `PRD.md`.
9. Menyatakan fitur yang belum dibangun sebagai sudah tersedia (termasuk di `README.md`).
10. Menandai task atau keputusan legacy sebagai `Superseded` tanpa audit.
11. Menaruh secret, kunci API, atau data klien di repository.
12. Melakukan `git commit`, `git push`, atau operasi git yang merusak riwayat tanpa instruksi Owner.
13. Mengubah file di luar scope task.
14. Menjanjikan hasil bisnis, harga, SLA, atau masa garansi, atau menulis kesimpulan hukum atas lisensi dan kepemilikan.
15. Membangun custom CMS (dashboard editor konten, media library, sistem draft dan publish generik, atau content editor buatan sendiri) tanpa keputusan baru dari Owner (PD-19).
16. Menganggap seluruh sistem cukup sebagai static website; fitur operasional yang dinamis membutuhkan backend dan database (PD-21).
17. Menjadikan WhatsApp tempat penyimpanan utama data, atau menentukan mekanisme pembayaran dan integrasi WhatsApp tanpa keputusan Owner (PD-22, OD-12, OD-13).
18. Menentukan sendiri detail hak akses dashboard (peran dan izin) di luar spesifikasi modul yang disetujui (OD-14).
19. Memperlakukan keputusan `Open` atau `Proposed` sebagai `Approved`, atau mengisi detailnya dengan asumsi.
20. Memperluas scope dengan alasan "reusable Core", atau membuat abstraksi/komponen generik sebelum pola berulang terbukti.
21. Menjadikan dokumen legacy sebagai sumber keputusan aktif, menyalinnya ke direktori TITIS, atau menjadikan folder legacy sebagai dependency yang wajib tersedia.
22. Mencampur komponen reusable dengan kebutuhan khusus klien tanpa evaluasi batas dan dampak.
23. Memulai Phase 0 atau implementasi tanpa memenuhi prasyarat dan gate, atau menganggap DOC-01/PD-15/PD-16 sebagai bukti bahwa G0 sudah `Lolos`. Pengecualian PD-26 hanya berlaku bagi pekerjaan frontend publik pra-G2 yang tercakup `PRD.md` §14; pengecualian itu tidak mengizinkan memulai Phase 0 tanpa prasyarat, melewati G0, atau melewati gate lain selain pengecualian terbatas atas syarat G2 yang diatur di §3.1.

**Klarifikasi developer tooling:** Larangan pada §5 yang menyangkut arsitektur produk, plugin architecture, dependency, layanan pihak ketiga, dan abstraksi berlaku terhadap produk TITIS serta implementasinya. Larangan tersebut tidak otomatis melarang penggunaan atau konfigurasi developer tooling seperti OpenCode, ECC, MCP, atau Hermes. Namun, perubahan developer tooling tetap harus berada dalam scope task, tidak boleh mengubah konfigurasi global, provider, credential, atau file di luar scope tanpa otorisasi Owner, dan tidak boleh menjadikan tooling eksternal sebagai dependency agar dokumen/proyek TITIS dapat dipahami.

---

## 6. Core, Module, dan Client Config

**Terminologi Owner:** Dalam dokumen ini, `Project Owner` berarti Aria sebagai satu-satunya pengambil keputusan proyek TITIS. `Client Business Owner` berarti pemilik bisnis klien yang menggunakan atau mengelola website/dashboard klien. Kecuali disebut secara eksplisit sebagai `Client Business Owner`, istilah `Owner` merujuk pada `Project Owner`; hak pengelolaan dashboard klien tidak memberikan kewenangan untuk menyetujui keputusan proyek TITIS.

Agent selalu membedakan tiga lapisan (`ARCHITECTURE.md` §3):

| Lapisan | Aturan |
|---|---|
| **Core** | Tidak bergantung pada Module atau Client Config; perubahan dievaluasi dampaknya |
| **Module** | Satu domain; business logic dan data sendiri; menggunakan Core; tidak mengubah Core |
| **Client Config** | Konten, token desain, aset, pilihan kondisional; tidak berisi business logic |

Katalog modul bukan daftar modul aktif. Jika sebuah perubahan tidak jelas berada di lapisan mana, tanyakan sebelum mengerjakan.

**Batas reusable (`ARCHITECTURE.md` §3.3):**

| TITIS Core | Client-Specific Layer |
|---|---|
| Kemampuan bersama yang terbukti dipakai lintas proyek dan disetujui Owner | Brand, konten, modul, business rules, data model, role, integrasi, dan deployment satu proyek |
| Komponen UI, pola aksesibilitas, form/feedback, fondasi dashboard, dan konvensi testing/security | Variasi visual, halaman, layar modul, dan kebutuhan integrasi khusus klien |

Aturan:

- **Reusable Core bukan alasan memperluas scope.** Fitur yang baru dipakai sekali tetap di Client-Specific Layer.
- Jangan membuat abstraksi generik sebelum pola berulang terbukti; pemindahan ke Core memerlukan bukti lintas proyek, evaluasi dampak, dan ADR.
- Satu proyek klien bukan tenant otomatis dalam aplikasi SaaS. Model deployment dan isolasi data tetap mengikuti OD-04.
- Client-Specific Layer tidak boleh mengubah Core; perubahan Core untuk satu klien harus dievaluasi dampaknya dan disetujui Owner.
- Jangan menggeneralisasi seluruh business rules sejak awal, dan jangan memaksa semua klien memakai modul, integrasi, atau desain yang sama.

Sumber konten default adalah Static Config / Markdown. Integrasi headless CMS pihak ketiga hanya dibuat bila Client Project Scope menetapkannya, melalui adapter di luar Core (`ARCHITECTURE.md` §6).

Komponen sistem (website publik, fitur pelanggan, dashboard privat, backend, database, notifikasi) dipisahkan sesuai `ARCHITECTURE.md` §3. Dashboard privat hanya untuk owner yang login dan bukan CMS.

---

## 7. Cara Bekerja

- **Satu task per waktu**, merujuk ID di `TASK.md`.
- Perubahan sekecil mungkin; tidak merapikan atau merefaktor di luar scope task.
- Task dokumentasi tidak mengubah kode, dan sebaliknya.
- Setelah task selesai, hentikan dan laporkan; jangan melanjutkan ke task berikutnya tanpa izin.
- Jangan memperluas isi dokumen hanya agar terlihat lebih lengkap.

### 7.1 Penggunaan Skills dan Developer Tools

Skills adalah panduan kerja yang dimuat saat relevan; skills bukan keputusan proyek dan tidak mengubah kewenangan Owner. Agent tidak perlu memuat semua skill untuk setiap task. Gunakan skill yang relevan dengan pekerjaan, dan abaikan skill yang tidak berkaitan.

| Skill global | Kapan digunakan | Batas penggunaan |
|---|---|---|
| `find-skills` | Saat Owner meminta pencarian atau evaluasi skill tambahan. | Jangan memasang, mengubah, atau menghapus skill di Rajipo_Vault tanpa izin Owner. |
| `obsidian-cli` | Saat task secara eksplisit melibatkan operasi Obsidian/Vault melalui CLI. | Jangan menjalankan operasi massal atau mengubah struktur Vault di luar scope. |
| `obsidian-markdown` | Saat membuat atau mengubah konten yang memang ditujukan sebagai Obsidian Flavored Markdown. | Jangan menerapkan sintaks Obsidian ke dokumentasi TITIS biasa tanpa kebutuhan. |
| `tdd-workflow` | Saat mengimplementasikan fitur, memperbaiki bug, atau mengubah perilaku kode yang dapat diuji. | Target coverage yang disebut skill, termasuk 80%+, bukan acceptance criterion TITIS kecuali ditetapkan oleh task atau Owner. |
| `verification-loop` | Saat memverifikasi perubahan implementasi sebelum menyatakan task selesai. | Sesuaikan tahap dengan stack dan acceptance criteria; tahap yang tidak dijalankan harus dilaporkan `NOT RUN`. |
| `security-review` | Saat perubahan menyentuh autentikasi, otorisasi, input, data, API, integrasi, secret, atau deployment. | Temuan dan rekomendasi tidak otomatis menjadi keputusan arsitektur atau izin untuk mengubah kontrol keamanan. |

**Skill UI proyek (`.opencode/skills/`):**

| Kebutuhan | Skill | Path |
|---|---|---|
| Animasi, motion, transisi | `ux-motion` | `.opencode/skills/ux-motion/SKILL.md` |
| Layout, formulir, loading, usability | `ui-principles` | `.opencode/skills/ui-principles/SKILL.md` |
| Navigasi, carousel, sheet, tooltip, spacing, input patterns | `ui-patterns` | `.opencode/skills/ui-patterns/SKILL.md` |

Muat hanya skill yang relevan; boleh memuat lebih dari satu bila tugas mencakup beberapa area, tetapi ketiganya tetap terpisah. Jangan menyalin prinsip skill ke dokumen proyek atau menggabungkannya, dan jangan membuat skill atau file dokumentasi tambahan.

Urutan otoritas tetap: instruksi Owner dan keputusan `Approved` → dokumen kanonis TITIS → `AGENTS.md` yang telah `Approved` → skill/tool guidance. Jika instruksi skill bertentangan dengan aturan atau keputusan yang lebih tinggi, ikuti sumber yang lebih tinggi, lalu laporkan konflik bila berdampak pada task. Skill boleh menyarankan praktik; skill tidak boleh menetapkan acceptance criteria, stack, dependency, status keputusan, atau scope baru.

### 7.2 Delegasi dan Multi-Agent

Penggunaan beberapa agent tidak mengubah aturan satu task aktif pada satu waktu dan tidak memperluas kewenangan pengambil keputusan. Terapkan batas berikut:

1. **Coordinator:** satu agent utama bertanggung jawab atas task, rencana, integrasi hasil, verifikasi akhir, dan laporan kepada Owner.
2. **Delegasi terbatas:** subagent hanya menerima tujuan, konteks, file/area, dan deliverable yang jelas. Delegasi tidak memindahkan hak mengambil keputusan Owner.
3. **Read-only secara default:** subagent melakukan analisis dan memberi rekomendasi saja kecuali coordinator secara eksplisit memberi izin menulis pada scope yang terpisah dan jelas.
4. **Batas penulisan:** jangan izinkan dua agent mengubah file yang sama atau state bersama secara bersamaan. Bila scope bertabrakan, hentikan penulisan dan koordinasikan ulang.
5. **Tidak ada keputusan mandiri:** subagent tidak boleh menyetujui keputusan, mengubah status `Approved`/`Proposed`/`Open`/`Superseded`, mengubah acceptance criteria, atau memperluas task.
6. **Verifikasi terpusat:** coordinator memeriksa hasil aktual, konflik, perubahan file, dan bukti pengujian sebelum melaporkan task selesai. Klaim subagent yang belum diverifikasi harus dilaporkan `NOT VERIFIED`.
7. **Transparansi kemampuan:** bila platform tidak menyediakan delegasi, isolasi, atau kontrol akses yang dibutuhkan, agent tidak boleh berpura-pura menjalankan multi-agent workflow; gunakan satu agent atau laporkan keterbatasannya.

---

## 8. Pelaporan dan Pengujian

Agent hanya melaporkan **apa yang benar-benar dijalankan**.

- Sebutkan perintah yang dijalankan dan hasilnya apa adanya.
- Pengujian yang tidak dijalankan dilaporkan `NOT RUN`, bukan dianggap lulus.
- Klaim tanpa bukti ditandai `NOT VERIFIED`.
- Jangan membuat klaim sirkular (dokumen A menjadi bukti dokumen A).
- **Jangan melaporkan `PASS` jika acceptance criteria belum terpenuhi.**
- Jika direktori kerja adalah Git repository, catat `git status --short --untracked-files=all` sebelum dan sesudah task. Bandingkan keduanya untuk mengidentifikasi perubahan, termasuk file untracked; gunakan `git diff --name-only` dan `git diff --cached --name-only` sebagai pelengkap untuk perubahan tracked/staged. `git diff --name-only` saja tidak mencakup file untracked.
- Jika direktori kerja bukan Git repository, jangan memakai `git diff` sebagai bukti. Buat backup di `/tmp` dan gunakan `diff -u`; sebutkan path backup dan hasilnya.

### Format laporan wajib

```markdown
## Laporan Task
- Task ID:
- Ringkasan perubahan:
- File yang diubah (Git: perbandingan `git status --short --untracked-files=all` sebelum/sesudah, dilengkapi staged/unstaged diff; non-Git: `diff -u` terhadap backup):
- Perintah yang DIJALANKAN dan hasilnya:
- Hasil pengujian:
- Pengujian yang tidak dijalankan (NOT RUN) / tidak terverifikasi (NOT VERIFIED):
- Konflik atau ketidaksesuaian dokumen yang ditemukan:
- Keputusan yang membutuhkan Owner:
- Status akhir: PASS | NEEDS OWNER DECISION | NOT VERIFIED
```

---

## 9. Audit Konsistensi

Sebelum melaporkan task yang mengubah dokumen, agent memeriksa dan mencatat hasilnya:

| Objek | Pemeriksaan |
|---|---|
| Internal links | Semua tautan relatif menunjuk file yang ada |
| Section references | Setiap rujukan `§` menunjuk section yang ada setelah revisi |
| Decision ID | Tidak ada ID ganda, hilang, atau tidak terdefinisi; satu status per keputusan |
| Task ID dan gate | Setiap ID yang dirujuk terdefinisi; task yang menutup keputusan sesuai |
| Status | Status dokumen, keputusan, dan proyek konsisten antarfile |
| Jumlah | Total yang disebut sesuai isi (aspek, section, task) |
| Dependency | Dependensi task dan gate realistis dan tidak melingkar |
| Terminologi | Istilah resmi dipakai; satu istilah untuk satu konsep |
| Markdown | Tabel, blok kode, dan heading valid |
| Klaim | Tidak ada klaim tanpa bukti yang dapat diperiksa; tidak ada klaim backend/aplikasi/database sudah diimplementasikan |
| Ketergantungan eksternal | Tidak ada path atau file di luar direktori TITIS yang wajib tersedia; referensi legacy hanya provenance |
| Frontend baseline | Tidak ada instruksi aktif memakai Vite; Next.js App Router, React, TypeScript, dan Tailwind CSS v4 tetap PD-24 |
| Reusable boundary | Core dan Client-Specific Layer konsisten; tidak ada abstraksi baru tanpa bukti pola berulang |

Jangan menggunakan klaim "sudah konsisten" tanpa hasil pemeriksaan yang dapat diperiksa (perintah dan keluaran, atau cuplikan `file` dan baris).

---

## 10. Keamanan

- Tidak ada secret atau data klien di repository; gunakan variabel lingkungan dan jangan meng-commit file `.env`.
- Kontrol akses ditegakkan di sisi server/data, bukan hanya di UI.
- Dashboard privat memerlukan autentikasi dan otorisasi di sisi server; data operasional tidak diberikan kepada pengguna tanpa login.
- Jangan menjalankan perintah destruktif (hapus data, reset, force push) tanpa persetujuan eksplisit.
- Kontrol keamanan mengikuti baseline berbasis risiko di `ARCHITECTURE.md` §10 dan prinsip di §10.5.
- Validasi input dan aturan bisnis kritis ditegakkan di sisi server/data; UI bukan batas keamanan.
- Uji akses negatif, bukan hanya akses yang berhasil; security review diperlukan sebelum deployment.
- Jangan menetapkan atau mengimplementasikan kebijakan RLS final sebelum keputusan database, model akses, dan arsitektur terkait disetujui Owner. Analisis risiko dan rekomendasi kontrol keamanan boleh disiapkan tanpa menganggap keputusan tersebut telah dibuat.

---

## 11. Bahasa dan Terminologi

- Dokumen proyek: Bahasa Indonesia dengan istilah teknis dalam bahasa Inggris.
- Nama resmi: **TITIS — Integrated Business Website / Website Bisnis Terintegrasi**.
- Identifier kode, nama file, dan commit message mengikuti konvensi yang disetujui Owner.

---

## 12. Saat Terjadi Konflik atau Ambiguitas

1. Berhenti.
2. Kutip bagian yang bertentangan (`file` dan section atau baris).
3. Jelaskan opsi yang mungkin dan konsekuensinya secara singkat.
4. Tunggu keputusan Owner.

---

## 13. Riwayat Revisi

| Revisi | Tanggal | Perubahan |
|---|---|---|
| 5 | 2026-11-09 | Revisi baseline yang ditinjau pada DOC-02; memuat hierarki dokumen, status keputusan, larangan, batas Core/Module/Client Config, dan format laporan. |
| 6 | 2026-11-09 | Konsolidasi DOC-03: menegaskan enam dokumen sebagai sumber kebenaran, larangan asumsi terhadap keputusan `Open`/`Proposed`, batas reusable Core vs Client-Specific Layer, audit ketergantungan eksternal, penguatan keamanan dan pelaporan `NOT RUN`/`NOT VERIFIED`, serta penggunaan backup/`diff -u` bila bukan Git repository. |
| 7 | 2026-11-10 | DOC-04: Menetapkan aturan permanen organisasi dokumentasi — enam dokumen utama di root, semua supporting docs di `docs/` dengan struktur folder kategori; memperbarui referensi path; audit OD-07 konflik K-01–K-07. Koreksi pasca-verifikasi (DOC-04-REPAIR): header diselaraskan ke Revisi 7 dan hubungan §2/§2.1 diperjelas. |
| 8 | 2026-12-03 | Draft untuk Owner Review: memperjelas status draft dan otoritas dokumen/bukti; mengoptimalkan pembacaan dokumen; membedakan batas produk dan developer tooling; mendefinisikan Project Owner/Client Business Owner; menambahkan tata penggunaan skills dan multi-agent; memperbaiki pelaporan file dan redaksi RLS. Tidak mengubah keputusan produk atau teknis. |
| 9 | 2026-12-11 | Penyelarasan PD-26 dan UI skills: menambahkan §3.1 (pengecualian terbatas frontend publik pra-G2 yang hanya menyangkut syarat G2 bagi pekerjaan dalam lingkup PD-26), rujukan pengecualian pada §3 butir 4 dan 6 serta §5 butir 23, dan panduan pemuatan skill UI proyek `ux-motion`, `ui-principles`, `ui-patterns`. Tidak mengubah keputusan produk/teknis, gate, atau status task. |

Riwayat revisi 1–4 tidak tersedia di dalam dokumen ini dan tidak direkonstruksi.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
