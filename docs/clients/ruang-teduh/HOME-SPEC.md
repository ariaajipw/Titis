# Ruang Teduh — Homepage Specification

- **Status:** Draft — Owner Review
- **Tanggal:** 2026-12-22
- **Project Owner: Aria**

## 1. Tujuan dan otoritas dokumen

Spesifikasi pendukung ini menerjemahkan [BRAND.md](BRAND.md) Revisi 2 ke dalam rancangan Beranda Public Ruang Teduh, sebuah demo studio yoga dan wellness fiktif. Beranda memperkenalkan konsep dan identitas visual, memberi gambaran jenis kelas, dan mengarahkan pengunjung ke halaman informasi terkait. Kebutuhan pengunjung di bawah adalah asumsi desain, bukan hasil validasi pasar.

Dokumen ini mengikuti [DESIGN.md](../../../DESIGN.md) §2.3 dan §6.1, [PRD.md](../../../PRD.md) §14 (PD-26), serta [AGENTS.md](../../../AGENTS.md) §3.1. Draft ini tidak menggantikan sumber tersebut atau memberikan izin implementasi.

## 2. Batas lingkup

Beranda bersifat informasional dan presentasional: gunakan konten statis dan isolasi interaksi lokal dalam komponen kecil, tanpa global state. Di luar lingkup:

- **Perform data fetching.** Batas pra-G2 berlaku untuk semua data fetching, termasuk data nonoperasional.
- Booking atau simulasinya, ketersediaan kelas nyata maupun simulasi, pembayaran, pengumpulan data pengunjung melalui formulir atau cara lain, dan otomasi operasional.
- Backend, database, autentikasi, integrasi layanan eksternal, dan deployment.
- Galeri, jadwal, dan harga pada iterasi awal Beranda. Jika dipertimbangkan kemudian untuk halaman terkait, contoh jadwal atau harga harus ditandai jelas sebagai simulasi dan tidak boleh menyiratkan ketersediaan atau transaksi.

## 3. Route Public dan navigasi

Lima route terpisah: **Home / Beranda**, **Classes / Kelas**, **How to Join / Cara Bergabung**, **About / Tentang**, dan **Contact / Kontak**. Beranda merangkum empat halaman informasi dan menautkan pengunjung ke halaman masing-masing. Slug, prefix locale, dan mekanisme teknis perpindahan bahasa tetap `Open`.

Header memuat wordmark yang menaut ke Beranda, navigasi lima route dengan penanda halaman aktif, language switch, dan theme toggle yang terlihat. Disclosure menu lokal adalah usulan untuk layar sempit. Tidak ada CTA booking atau WhatsApp aktif.

Sesuai keputusan Owner, halaman Public tidak menampilkan label `DEMO`. Konten tetap tidak boleh menyiratkan Ruang Teduh sebagai bisnis yang beroperasi atau studi kasus klien nyata; keterangan tentang konteks konsep fiktif boleh disampaikan melalui isi halaman.

## 4. Urutan dan isi Beranda

| Section | Tujuan / pertanyaan pengunjung | Isi | Tujuan CTA |
|---|---|---|---|
| Hero | Memperkenalkan konsep: “Apa itu Ruang Teduh?” | Satu H1, deskripsi singkat, visual ilustratif, dan keterangan bahwa ini konsep fiktif. | Utama: Classes. Usulan sekunder: How to Join. |
| About Preview | Mengenalkan karakter brand: “Seperti apa konsep studionya?” | Ringkasan konsep dan suasana yang tenang, hangat, dan inklusif; visual ilustratif jika diperlukan. | About |
| Classes Preview | Membantu eksplorasi: “Jenis kelas apa yang dicontohkan?” | Beberapa konsep kelas dengan deskripsi singkat; contoh ditandai sebagai ilustrasi. | Classes |
| How to Join Preview | Mengarahkan pengunjung: “Di mana saya bisa membaca panduan bergabung?” | Ringkasan isi panduan informasional; beri tahu bahwa booking tidak tersedia pada demo. | How to Join |
| Contact Preview | Menjawab: “Di mana informasi kontaknya?” | Usulan iterasi pertama: beri keterangan bahwa kanal kontak tidak tersedia dalam konsep ini. | Tautan internal ke Contact |
| Footer | Mengulang navigasi dan memperjelas identitas konsep fiktif. | Wordmark, tautan lima route, dan keterangan singkat bahwa Ruang Teduh adalah konsep fiktif. | Tidak ada CTA tersendiri; tautan navigasi menuju lima route Public. |

Ikuti batas konten [BRAND.md](BRAND.md) §1: tanpa profil instruktur, kredensial, afiliasi, dukungan personal, atau testimoni karangan, termasuk contoh fiktif. Jangan mengarang alamat, kontak, jam buka, atau klaim operasional; jangan membuat klaim medis, terapeutik, atau jaminan hasil kesehatan.

## 5. Bahasa, visual, dan aset

- **Bahasa:** Default English, dengan opsi Bahasa Indonesia yang terlihat. Pilihan bahasa tetap konsisten saat berpindah antarhalaman Public. Kedua versi setara untuk navigasi, heading, deskripsi, label kontrol, CTA, pemberitahuan konsep fiktif, dan metadata. Gunakan sapaan “Anda” untuk Bahasa Indonesia. Copy final kedua bahasa **Pending**; gunakan placeholder yang jelas saat review.
- **Tipografi dan tema:** Gunakan Gloock untuk display dan heading, Figtree untuk body dan UI, serta palet dan pemetaan semantik Light Mode di [BRAND.md](BRAND.md) §2–§3. Penuhi ketentuan lisensi dan pemberitahuan jika font didistribusikan kembali. Light dan Dark Mode wajib untuk Ruang Teduh, dengan toggle yang terlihat. Palet dan pasangan kontras Dark Mode **Pending**; jangan mengarang atau menurunkan nilai dari palet Light Mode.
- **Imagery:** Usulan visual editorial dengan cahaya alami lembut, suasana hangat, dan komposisi lapang. Ikuti [BRAND.md](BRAND.md) §5 dan [DESIGN.md](../../../DESIGN.md) §20. Jangan gunakan wajah instruktur AI yang realistis atau visual yang menyiratkan studio sungguhan. Aset produksi **Pending**; catat sumber, kreator atau pemilik, ID aset, bukti lisensi, dan model release bila relevan.

## 6. Responsivitas, motion, aksesibilitas, dan SEO

- **Responsivitas:** Jaga urutan baca Hero dan keterbacaan teks saat layout menumpuk. Sesuaikan grid dan gambar tanpa distorsi; navigasi dan kontrol harus tetap terjangkau pada layar sempit atau pendek. Gunakan acuan review [DESIGN.md](../../../DESIGN.md) §14; breakpoint mockup tidak menjadi baseline. Matriks viewport dan breakpoint tetap `Open` (OD-11).
- **Motion:** Native scrolling adalah baseline. Usulan awal memakai feedback CSS sederhana untuk hover, focus, dan active. Lenis hanya dapat dipertimbangkan untuk halaman Public yang punya kebutuhan scrolling jelas; jangan gunakan pada formulir atau antarmuka operasional, dan nonaktifkan saat `prefers-reduced-motion` aktif. GSAP, ScrollTrigger, Lenis, dan Three.js tetap kandidat opsional. Usulan motion tambahan harus menjelaskan tujuan, batas, fallback native, perilaku reduced motion dan navigasi keyboard, dampak performa, serta lisensi ([DESIGN.md](../../../DESIGN.md) §10 dan §17).
- **Aksesibilitas dan SEO:** Gunakan semantic landmark, satu H1, hierarki heading, skip link, label tautan deskriptif, dan alt text untuk gambar informatif. Konten utama dan tautan penting tetap tersedia tanpa JavaScript. Pastikan kontrol dapat digunakan dengan keyboard dan indikator fokus terlihat serta tidak tertutup. Terapkan minimum kontras 4.5:1 untuk teks normal dan 3:1 untuk UI non-teks yang relevan. Sediakan judul, meta description, dan penandaan bahasa per versi; jangan memakai structured data yang menyiratkan bisnis nyata. WCAG 2.2 AA tetap target `Proposed` (PD-18; [DESIGN.md](../../../DESIGN.md) §12 dan §15).

## 7. Performa

Target Owner untuk Public Ruang Teduh adalah **PageSpeed ≥ 90 per route** ([DESIGN.md](../../../DESIGN.md) §13). Usulan pengukuran: kategori Performance dengan profil mobile. Optimalkan ukuran gambar sesuai viewport, cadangkan ruang gambar untuk mencegah layout shift, dan rencanakan pemuatan font agar teks tetap terbaca. Laporkan Lighthouse lokal pra-G2 sebagai diagnostik terpisah dari PageSpeed Insights pada URL yang diotorisasi. Budget dan protokol final tetap `Open` (OD-09).

## 8. Keputusan terbuka untuk Owner Review

| Topik | Status |
|---|---|
| Palet dan pasangan kontras Dark Mode; copy final EN/ID; aset produksi dan bukti izin | Pending |
| Cara menyampaikan kanal kontak tidak tersedia dan CTA sekunder Hero | Usulan untuk Owner Review |
| Slug, prefix locale, mekanisme perpindahan bahasa, default dan persistensi tema | Open |
| Token komponen di luar pemetaan brand yang disetujui, motion per halaman dan adopsi library, ambang lulus design review | Open; [DESIGN.md](../../../DESIGN.md) §5, §10, §17, dan §22 |
| Rendering dan batas Server/Client (OD-08) | Deferred; [PRD.md](../../../PRD.md) §14 |
| Budget dan protokol performa (OD-09), default tema/bahasa/motion Core (OD-10), matriks viewport dan breakpoint (OD-11) | Open; [PRD.md](../../../PRD.md) §14 |

## 9. Kriteria review dan verifikasi

**Kelengkapan draft untuk Owner Review**

- Lima route dan urutan Beranda tercatat. Setiap section punya tujuan dan garis besar konten; setiap CTA, bila digunakan, punya tujuan informasional yang jelas.
- Batas PD-26, kejujuran konteks konsep fiktif, kesetaraan EN/ID, dan persyaratan kedua tema tercatat. Draft tidak memuat data bisnis karangan atau nilai Dark Mode yang belum disetujui.
- Target performa, persyaratan aset, dan keputusan yang masih terbuka atau Pending dapat ditelusuri ke sumbernya. Draft tidak mengklaim hasil pengujian atau memberi izin implementasi.

**Pengujian setelah ada desain atau halaman yang dapat diuji**

- Periksa keyboard, urutan dan visibilitas fokus, kontras pada kedua tema setelah nilai Dark Mode disetujui, serta reduced motion dan fallback tanpa JavaScript jika dapat diuji. Laporkan pemeriksaan manual dan otomatis secara terpisah.
- Periksa reflow di 320 CSS px tanpa scroll horizontal; di 390 CSS px periksa keterbacaan Hero, CTA, dan menu tanpa kontrol terpotong. Periksa juga zoom 200%.
- Saat tersedia halaman yang dapat diukur, catat kondisi dan hasil uji performa terhadap target §7. Jangan laporkan target tercapai sebelum ada hasil pengujian.

## 10. Batas persetujuan

Status fase dan gate mengikuti [TASK.md](../../../TASK.md) §2–§3 dan §7.

Approval of HOME-SPEC does not authorize implementation or change any phase, gate, or Product Implementation status. Separately authorized Public frontend work within PD-26 may proceed before G2 once all other applicable prerequisites are met. Pre-G2 design-system outputs, tokens, and presentational components remain provisional and are reviewed at G2/P2-02. OD-08 is Deferred. PD-27 does not change this Public Home scope.
