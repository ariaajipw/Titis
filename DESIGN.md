# DESIGN — TITIS

> **TITIS — Integrated Business Website / Website Bisnis Terintegrasi**

| Atribut | Nilai |
|---|---|
| Dokumen | Design — filosofi, standar premium, sistem desain, motion, dan proses review |
| Status dokumen | **Ready for Owner Review** — fondasi desain; finalisasi pada Phase 2 (gate G2), bukan Approved |
| Revisi | 5 — 2026-11-09 (penulisan ulang total) |
| Owner | Aria |
| Dasar | `DESIGN.md` Pholio sebagai standar dasar, dikembangkan menjadi sistem desain lintas jenis perusahaan |
| Sumber kebenaran produk | `PRD.md` |
| Batas teknis | `ARCHITECTURE.md` |
| Sumber status keputusan | `PRD.md` §14 |

**Catatan sumber.** `DESIGN.md` Pholio tidak tersedia dalam sesi penyusunan ini. Rujukan terhadap Pholio (empat tingkat motion, pembagian tugas teknologi, pengamanan) diringkas dari bahan yang dibahas bersama Owner dan **perlu dicocokkan Owner dengan file aslinya**. Usulan baru di dokumen ini berstatus `Proposed`; yang belum tercatat di `PRD.md` §14 ditandai di §22.

---

## 1. Design Philosophy

**Premium Design = Art Direction + Visual Quality + User Experience + Interaction + Technical Quality.**

Nilai jual TITIS adalah **Premium Digital Presence** (`PRD.md` §1.1). Karena kata *premium* subjektif, dokumen ini mengubahnya menjadi standar yang dapat diperiksa (§3).

Prinsip:

1. **Premium harus terukur**, dinilai lewat rubrik dan bukti, bukan selera.
2. **Premium bukan satu gaya untuk semua klien.** Standar kualitasnya sama; art direction-nya berbeda mengikuti karakter bisnis.
3. **Mulai dari komposisi, bukan dari kumpulan komponen.** Satu ide visual yang kuat per halaman; hindari tampilan generik berupa kumpulan card yang seragam.
4. **Setiap section punya satu tugas**, satu ide visual dominan, dan satu tindakan atau pesan utama. Whitespace, tipografi, dan imagery dipakai dengan sengaja.
5. **Teknologi punya tugas, batas penggunaan, fallback, dan kriteria penerimaan.** Kualitas Pholio tidak hanya berasal dari GSAP, Lenis, atau Three.js, tetapi dari disiplin penggunaannya (§17).
6. **Kompleksitas bukan kualitas.** Animasi memperkuat hierarki visual; animasi yang hanya hiasan dibuang.
7. **Kustomisasi menjaga konsistensi komponen dan aksesibilitas.**
8. **Desain frontend tetap custom dan tidak bergantung pada tampilan atau struktur bawaan CMS.** Konten dikelola sebagai data terstruktur; tata letak dan desain ditentukan oleh frontend TITIS, bukan oleh editor CMS (PD-19).

### 1.1 Multi-industry art direction (Proposed)

Pholio memiliki karakter yang jelas: editorial, foto sebagai fokus, dan scroll choreography. Itu tepat untuk portofolio fotografi, tetapi TITIS melayani banyak jenis perusahaan. Hasilnya tidak boleh seragam menyerupai portofolio fotografi atau template agency.

| Karakter bisnis | Arah art direction (ilustratif) |
|---|---|
| Konstruksi | Tegas, struktur kuat, foto proyek besar, bukti kemampuan teknis |
| Hospitality | Fotografi atmosferik, visual storytelling, jalur reservasi yang jelas |
| Konsultan profesional | Tipografi matang, informasi terstruktur, bukti keahlian |
| Creative studio | Komposisi eksperimental, visual berani, motion lebih ekspresif |

Contoh ini bukan penentuan segmen bisnis pertama (OD-01 tetap `Open`).

---

## 2. Design Workflow

Alur per proyek klien:

```text
Discovery → Brand brief → Art direction → Wireframe → Mockup → Review → Serah-terima
```

### 2.1 Discovery

| Aspek | Pertanyaan |
|---|---|
| Brand identity | Identitas apa yang sudah ada (logo, warna, nada, nilai)? |
| Target audience | Siapa pengunjung dan apa yang mereka cari? |
| Business positioning | Bagaimana bisnis memosisikan diri? |
| Brand personality | Karakter apa yang ingin tampil? |
| Kompetitor dan diferensiasi | Bagaimana kompetitor tampil dan apa pembedanya? |
| Tujuan website | Tindakan apa yang diharapkan dari pengunjung? |
| Konten | Konten apa yang ada, siapa menulisnya, dan bagaimana dikelola (Static Config / Markdown atau headless CMS)? |
| Aset visual | Foto, video, ilustrasi apa yang tersedia dan hak penggunaannya? |
| Conversion path | Jalur dari kedatangan sampai tindakan utama |
| Operational context | Bagaimana fitur pelanggan dan dashboard owner terhubung ke website? |
| Technical constraint | Batasan teknis, budget performa, dan integrasi |

### 2.2 Tiga pernyataan sebelum implementasi (Proposed)

Sebelum membuat layout atau kode, tulis tiga pernyataan singkat. Ketiganya menjadi titik koreksi bagi Owner:

| Pernyataan | Isi |
|---|---|
| **Visual thesis** | Satu kalimat tentang suasana, material, dan energi desain |
| **Content plan** | Urutan section dan tugas masing-masing (mis. hero, pendukung, detail, ajakan akhir) |
| **Interaction thesis** | Dua sampai tiga gagasan motion yang mengubah rasa halaman (bukan sekadar "tambah animasi") |

Contohnya ada di §19.

Jangan menerapkan satu desain default untuk semua jenis bisnis.

---

## 3. Premium Quality Criteria (Proposed — PD-18)

Tujuh kriteria menjadi standar penilaian di design review (§16).

| # | Kriteria | Ciri yang memenuhi standar | Cara verifikasi |
|---:|---|---|---|
| 1 | Brand Identity | Karakter visual sesuai identitas bisnis; bukan template yang sekadar diganti warna dan logo | Brand brief disetujui; token diturunkan dari brief; uji "ganti logo": desain tidak tetap sama |
| 2 | Visual Hierarchy | Pengunjung langsung memahami bidang bisnis, keunggulannya, dan apa yang harus dilakukan | Uji lima detik di layar pertama; satu aksi utama per section |
| 3 | Typography & Layout | Tipografi konsisten, komposisi rapi, jarak proporsional, whitespace disengaja | Skala tipografi terdefinisi; review mockup terhadap grid dan ritme section |
| 4 | Visual Storytelling | Foto, video, ilustrasi, dan portfolio berkualitas serta benar-benar menggambarkan bisnis | Aset ditinjau; alt text; register aset (§20) |
| 5 | Content & Trust | Informasi jelas, layanan mudah dipahami, ada bukti kredibilitas yang valid (proyek, pengalaman, sertifikasi, testimoni) | Setiap klaim dapat ditelusuri ke sumber; tidak ada testimoni, angka, atau logo klien yang dikarang |
| 6 | Interaction & Motion | Navigasi dan interaksi terasa natural; animasi membantu pengalaman, tidak mengganggu | Inventaris state (§9); level motion (§10); uji `prefers-reduced-motion` |
| 7 | Technical Quality | Responsif, cepat, aman, mudah digunakan, dan aksesibel | Metode di §12, §13, dan §14 |

### 3.1 Rubrik penilaian

Setiap kriteria dinilai dengan tiga tingkat dan **wajib disertai bukti**:

| Tingkat | Arti |
|---|---|
| Memenuhi | Ciri terpenuhi dan buktinya dilampirkan |
| Sebagian | Sebagian ciri terpenuhi; perbaikan dicatat |
| Belum | Ciri belum terpenuhi |

Ambang lulus (mis. berapa kriteria harus "Memenuhi") **belum ditetapkan** dan menunggu keputusan Owner (§22). Penilaian dilakukan terhadap acceptance criteria proyek, bukan preferensi pribadi.

---

## 4. Visual System

### 4.1 Identitas visual TITIS sendiri (Proposed)

Identitas pada mockup (§19) adalah **usulan baru**. Identitas warisan (krem, navy, hijau, koral; JetBrains Mono) tidak dilanjutkan otomatis dan nilai tokennya tetap `BELUM TERVERIFIKASI`; Owner memutuskan (§22).

**Gagasan:** *titis* berarti tepat sasaran. Motif yang diwariskan ke seluruh desain adalah **satu titik yang jatuh tepat pada tempatnya**, hadir sebagai tanda baca pada judul, bukan sebagai dekorasi tambahan.

| Peran | Nama | Hex | Pemakaian |
|---|---|---|---|
| Latar gelap | Nila Dalam | `#0F1A3F` | Hero dan penutup |
| Teks dan struktur | Nila | `#1B2A5E` | Teks utama dan garis di latar terang |
| Latar terang | Kapur | `#F4F5F2` | Latar section isi |
| Teks isi | Batu | `#3D4668` | Paragraf di latar terang |
| Penanda | Kunyit | `#F2B01E` | Titik, tombol utama, fokus di latar gelap (bentuk, **bukan teks di latar terang**) |

Kontras yang dihitung untuk pasangan yang dipakai pada mockup:

| Pasangan | Rasio |
|---|---|
| Nila di atas Kapur | 12,47 : 1 |
| Batu di atas Kapur | 8,44 : 1 |
| Teks terang `#E8EAF3` di atas Nila Dalam | 14,11 : 1 |
| Teks redup `#C3C8DE` di atas Nila Dalam | 10,19 : 1 |
| Nila Dalam di atas Kunyit (teks tombol) | 8,88 : 1 |
| Kunyit di atas Nila Dalam (titik, fokus) | 8,88 : 1 |
| Garis `#5A6699` di atas Nila Dalam (batas tombol) | 3,06 : 1 |
| Kunyit di atas Kapur | 1,74 : 1 — **tidak boleh untuk teks atau indikator fokus** |

Rasio dihitung dengan rumus kontras WCAG; hasil akhir tetap diperiksa pada render nyata.

### 4.2 Tipografi

| Peran | Keluarga (usulan) | Catatan |
|---|---|---|
| Display, judul, UI | Bricolage Grotesque | Berat 700–800 untuk judul, 500–600 untuk UI; letter-spacing negatif untuk judul besar |
| Isi editorial | Newsreader | Line-height lebih longgar daripada sans; panjang baris di bawah 80 karakter |

Lisensi kedua keluarga **belum diverifikasi** dari sumber resminya (§20). Jumlah keluarga dibatasi dua.

Skala (Proposed; nilai awal dari mockup, bukan hasil ekstraksi dari situs referensi):

| Peran | Ukuran | Line-height | Letter-spacing |
|---|---|---|---|
| Display (hero) | fluid 52 sampai 148 px | 0,92 | −0,045 em |
| H2 | fluid 34 sampai 64 px | 1,02 | −0,035 em |
| H3 | 22 sampai 24 px | 1,2 sampai 1,25 | normal |
| Isi | 19 sampai 21 px | 1,55 | normal |
| UI (tombol, navigasi) | 16 px | 1 | normal |
| Keterangan | 14 sampai 15 px | 1,5 | normal |

Ukuran isi di bawah 16 px tidak dipakai untuk teks yang harus dibaca. Hindari perlakuan generik: menonjolkan satu kata saja pada judul, label huruf kapital berjarak di atas setiap judul, dan penomoran yang bukan urutan sesungguhnya.

### 4.3 Layout, spacing, dan bentuk

| Aspek | Usulan |
|---|---|
| Container | Lebar maksimum 1200 px; gutter fluid `clamp(20px, 4vw, 48px)` |
| Grid | Grid 12 kolom untuk komposisi custom; pola `auto-fit` untuk deretan konten setara |
| Perataan | Rata kiri sebagai default; rata tengah hanya bila ada alasan komposisi |
| Spacing | Skala berbasis 4 px: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128 |
| Jarak antar-section | Fluid `clamp(72px, 9vw, 130px)` |
| Bentuk | Satu radius per peran: pil untuk tombol, 12 px untuk bingkai, 6 px untuk elemen kecil |
| Struktur visual | Garis, nomor, dan pembagi hanya dipakai bila menyampaikan informasi (mis. urutan nyata) |

### 4.4 Imagery

Imagery harus relevan, berkualitas, berlisensi jelas, dan dioptimasi. Fotografi dan video menyampaikan bisnis; ilustrasi dekoratif yang tidak menyampaikan apa pun dihindari. Gambar tidak menjadi satu-satunya pembawa informasi penting (§12, §15).

---

## 5. Design System

### 5.1 Template, system, dan pattern

| Konsep | Fungsi | Untuk TITIS |
|---|---|---|
| Design Template | Desain jadi yang tinggal mengganti konten | **Bukan** pendekatan utama |
| Design System | Fondasi warna, tipografi, spacing, komponen, konsistensi | **Dibutuhkan** |
| Design Patterns | Pola section, layout, navigasi, hero, galeri | **Dibutuhkan** sebagai referensi dan akselerator |

TITIS boleh memiliki *design starter* internal sebagai titik awal pengerjaan. Starter mempercepat kerja; ia **bukan** batas kreativitas desain akhir.

### 5.2 Arsitektur token (Proposed)

| Tingkat | Isi | Contoh |
|---|---|---|
| 1. Primitive | Nilai mentah | Palet, skala ukuran, keluarga font |
| 2. Semantic | Peran | `color-background`, `color-text`, `color-primary` |
| 3. Component | Pemakaian pada komponen | Warna tombol utama |

Cakupan minimum:

| Kategori | Peran |
|---|---|
| Color | `background`, `surface`, `text`, `text-muted`, `border`, `primary`, `accent`, `danger`, `success`, `warning` |
| Typography | `display`, `heading` (beberapa tingkat), `body`, `body-small`, `caption`, `ui` |
| Spacing | Skala tunggal |
| Radius dan border | `radius`, `border-width` |
| Elevation | Skala elevasi |
| Focus | `focus-ring` (warna, tebal, offset), terpisah untuk latar terang dan gelap |
| Interaction states | Nilai hover, active, disabled |
| Motion | `duration`, `easing`, level motion |

Aturan:

- Peran token tetap; **nilainya dapat diatur per klien**.
- `danger` dipisahkan dari `primary` dan `accent`.
- Token dinyatakan sebagai variabel CSS agar tidak mengikat framework (OD-03).
- Tidak ada theme engine dinamis atau editor tema runtime.
- Setiap nilai token baru diperiksa kontrasnya (target AA) sebelum dipakai.
- Perubahan tingkat komponen yang berlaku lintas proyek diperlakukan sebagai perubahan Core dan dievaluasi dampaknya.

### 5.3 Komponen fondasi (Proposed)

Typography system, color tokens, spacing, layout system (grid, container), tombol, formulir, navigasi, card (hanya bila menjadi wadah interaksi), galeri, section patterns, dan animation patterns. Komponen dipakai ulang; kombinasi pada tiap klien berbeda.

### 5.4 Kustomisasi per klien

| Boleh disesuaikan | Dievaluasi dampaknya lebih dulu | Tidak boleh |
|---|---|---|
| Nilai token (warna, tipografi, spasi, bentuk) | Pola section atau komponen baru | Menurunkan kontras di bawah target AA |
| Citra, konten, urutan section | Mengubah komponen Core yang dipakai proyek lain | Menghapus indikator fokus keyboard |
| Level motion (§10) | Fitur visual yang menambah beban performa signifikan | Mengabaikan `prefers-reduced-motion` |

### 5.5 Tema dan bahasa (OD-10)

| Keputusan warisan | Pertanyaan konfirmasi |
|---|---|
| Tema terang dan gelap tersedia | Wajib di Core atau opsi per klien? |
| Bahasa utama Inggris dengan Indonesia sebagai opsi | Default Core atau opsi per klien? Mockup (§19) memakai Bahasa Indonesia sebagai ilustrasi |
| Pencegahan kilatan tema (FOUC) lewat skrip inline sebelum render | Berlaku bila tema gelap dipakai |

Identitas klien selalu diturunkan dari brand brief klien, bukan dari identitas TITIS.

---

## 6. Page & Content Design

### 6.1 Pola halaman dan section (kandidat)

Halaman: beranda, tentang, layanan atau produk (katalog informasi, tanpa commerce engine), portofolio dan studi kasus, tim, mitra dan klien, testimoni, berita atau artikel, acara, karier, FAQ, dan kontak. **Tidak semua perusahaan membutuhkan semuanya**; halaman dipilih dan diurutkan per klien. Pola section baru diajukan sebagai komponen Core hanya jika terbukti dipakai lebih dari satu proyek.

### 6.2 Aturan konten dan hero

- **Hero** membuka dengan hal paling khas dari dunia bisnis klien (judul, gambar, interaksi) dan menetapkan identitas serta janji.
- Setiap section memiliki satu tugas, satu ide visual dominan, dan satu tindakan atau pesan utama.
- Portofolio dan studi kasus adalah alat kepercayaan: tampilkan masalah, proses, dan hasil yang benar-benar terjadi.
- **Jangan mengarang** testimoni, angka, logo klien, atau studi kasus. Konten yang belum ada ditulis sebagai placeholder bertanda kurung siku, mis. `[EMAIL TITIS]`.
- Teks ditulis dari sudut pandang pengunjung, memakai kata kerja aktif, dan CTA menyebut apa yang terjadi ("Diskusikan kebutuhan", bukan "Kirim").
- Jangan menjanjikan peningkatan penjualan atau konversi tanpa pengukuran (`PRD.md` §10).

---

## 7. User Experience

| Area | Standar |
|---|---|
| Navigasi | Mudah menemukan informasi utama; struktur sederhana; posisi saat ini jelas |
| Conversion path | Satu aksi utama per halaman; jalur dari kedatangan sampai tindakan pendek |
| Formulir | Seminimal mungkin; label jelas; validasi dan pesan error yang spesifik; konfirmasi setelah dikirim |
| Usability | Informasi penting tidak tersembunyi di balik interaksi; konten tetap dapat dipakai tanpa JavaScript (§10) |

**Pengujian UX (Proposed):** uji perjalanan pengunjung berbasis tugas, mis. "temukan layanan X" dan "hubungi perusahaan", pada HP dan desktop. Jumlah penguji dan kriteria lulus ditetapkan per proyek.

---

## 8. Customer & Dashboard UI

Tiga pengalaman dibedakan. Ketiganya berada pada domain perusahaan yang sama (`ARCHITECTURE.md` §3) dan **harus nyaman digunakan di HP maupun desktop**.

| Permukaan | Karakter | Prinsip |
|---|---|---|
| **Public Company Profile UI** | Boleh editorial dan ekspresif | Identitas kuat; motion sesuai level (§10) |
| **Customer-Facing Operational UI** (pemesanan, pendaftaran, tiket, permintaan layanan) | Jelas dan efisien, selaras dengan brand klien | Alur pendek yang mudah diselesaikan di HP; formulir, validasi, konfirmasi, dan status yang jelas; **tanpa smooth scroll dan parallax** |
| **Owner Dashboard** (privat, khusus owner yang login) | Fungsional, padat informasi seperlunya | Keterbacaan, kecepatan, aksi utama (konfirmasi, ubah status) yang mudah dijangkau; token brand terbatas; **tanpa smooth scroll, parallax, atau motion berat** |

Dashboard owner bukan CMS. Dashboard editor konten (bila ada) disediakan provider headless CMS dan **tidak** didesain oleh TITIS (PD-19).

Desain layar fitur pelanggan dan dashboard owner ditulis **setelah modul pertama dipilih** (OD-02) dan hak akses dirinci (OD-14). Dokumen ini tidak merancang layar Ticketing, Booking, Reservation, Ordering, Rental, atau Service Request.

---

## 9. Interaction Design

Setiap komponen interaktif memiliki state terdefinisi: default, hover, focus, active, disabled.

| State | Keterangan |
|---|---|
| Loading | Indikasi proses berjalan |
| Empty | Tidak ada data, disertai arahan tindakan |
| Error | Pesan jelas tentang apa yang salah dan cara memperbaikinya; tidak meminta maaf berlebihan atau samar |
| Permission denied | Akses ditolak dan dijelaskan |
| Network error | Kegagalan jaringan, dapat dicoba ulang |
| Success | Konfirmasi hasil tindakan memakai kata yang sama dengan tombolnya |
| Session expired | Sesi dashboard berakhir; arahkan masuk kembali dengan pesan yang jelas |

Aturan: interaksi menjawab tindakan pengguna (membuka, memperluas, mengonfirmasi) dan menunjukkan apa yang berubah. Satu momen orkestrasi (mis. satu urutan saat halaman dimuat) lebih baik daripada efek tersebar pada setiap section.

---

## 10. Motion System (Proposed)

Motion **opsional**; level dipilih per klien pada design review. Level default `Open` (OD-10).

| Level | Teknologi | Pengalaman |
|---|---|---|
| M0 | CSS | Interaksi native dan transisi sederhana; tanpa animasi kompleks. Selalu tersedia, termasuk untuk reduced motion |
| M1 | GSAP | Hero entrance, reveal, stagger, dan transisi |
| M2 | GSAP + ScrollTrigger + Lenis | Scroll choreography, parallax, pinned section, dan storytelling |
| M3 | M2 + Three.js | Pengalaman 3D/WebGL yang terintegrasi dengan scroll |

Posisi tiap level:

- **M1** tersedia sebagai tingkat ringan.
- **M2** adalah **target pengalaman premium** untuk website yang karakter dan tujuannya cocok, **bukan kewajiban** semua proyek.
- **M3** adalah opsi lanjutan, bukan kewajiban.
- **M0** dan reduced motion selalu didukung.

### 10.1 Pembagian tugas teknologi

| Teknologi | Tugas |
|---|---|
| CSS | Hover, focus, active, dan transisi sederhana |
| GSAP | Mengatur animasi, timeline, dan urutan gerakan |
| ScrollTrigger | Animasi yang mengikuti posisi atau progres scroll |
| Lenis | Rasa scrolling, terutama wheel/trackpad desktop |
| Three.js | Pengalaman 3D yang memang membutuhkan WebGL (§11) |

### 10.2 Pengamanan

1. Native touch scrolling tidak diganggu.
2. Konten tetap tersedia tanpa JavaScript.
3. `prefers-reduced-motion` dihormati; M0 dipakai sebagai gantinya.
4. Fitur motion dimuat secara kondisional sesuai level, tidak dimuat bila tidak dipakai.
5. Customer-Facing Operational UI dan Owner Dashboard tidak memakai smooth scroll atau parallax (§8).
6. Motion yang hanya dekoratif dibuang; setiap motion harus memperkuat hierarki visual.
7. Dampak motion terhadap performa dan aksesibilitas dievaluasi sebelum disetujui.

### 10.3 Lisensi GSAP

GSAP, termasuk plugin yang dahulu berbayar (mis. SplitText, MorphSVG), tersedia **tanpa biaya termasuk untuk penggunaan komersial** di bawah *Standard "No Charge" License* yang berlaku sejak 30 April 2025 (sumber: `gsap.com/standard-license` dan `webflow.com/blog/gsap-becomes-free`). Lisensi memuat larangan penggunaan di alat yang memungkinkan pengguna membuat animasi visual tanpa kode dan bersaing dengan kemampuan Webflow, serta dapat diperbarui. TITIS bukan alat semacam itu, tetapi **ketentuan lisensi diperiksa ulang saat GSAP diadopsi pada sebuah proyek**.

---

## 11. Three.js & WebGL (opsional)

Three.js bukan syarat setiap proyek.

| Aspek | Aturan |
|---|---|
| Lingkup | Satu scene utama pada hero sebagai titik fokus visual |
| Kapan dipakai | Hanya bila karakter bisnis dan tujuan website membenarkannya (level M3) |
| Fallback | Gambar statis atau poster saat WebGL tidak tersedia, perangkat lemah, atau reduced motion |
| Pemuatan | Dimuat secara kondisional dan malas; tidak memblokir konten utama |
| Sumber daya | Geometry, material, dan texture dibersihkan (dispose) saat scene tidak dipakai (acuan: manual Three.js, bagian cleanup) |
| Jeda | Render dihentikan saat scene tidak terlihat |
| Aksesibilitas | Informasi penting tidak hanya berada di dalam scene |
| Acceptance | Fallback teruji; tidak ada kebocoran sumber daya pada navigasi berulang; budget performa terpenuhi (§13) |

---

## 12. Accessibility — target WCAG 2.2 AA (Proposed — PD-18)

WCAG 2.2 AA adalah **target kualitas yang diusulkan**. Metode pemeriksaan:

| Area | Metode | Jenis |
|---|---|---|
| Semantic HTML | Struktur heading, landmark, elemen asli | Manual + otomatis |
| Keyboard navigation | Seluruh fungsi dapat dijalankan dengan keyboard; urutan fokus logis | Manual |
| Focus management | Indikator fokus terlihat dan tidak tertutup; fokus dikelola pada dialog dan perpindahan rute | Manual |
| Color contrast | Teks dan komponen UI; palet dihitung (§4.1) lalu diperiksa pada render nyata | Otomatis + manual |
| Screen reader | Uji alur utama dengan screen reader | Manual |
| Forms and error messages | Label, petunjuk, dan pesan error terhubung ke field | Manual |
| Responsive reflow | Zoom dan lebar sempit (§14) | Manual |
| Reduced motion | Uji `prefers-reduced-motion` pada setiap level motion | Manual |
| Automated testing | Alat audit otomatis pada halaman kunci | Otomatis |
| Manual review | Tinjauan kriteria yang tidak terdeteksi alat | Manual |

**Hasil audit otomatis tidak boleh menjadi satu-satunya bukti aksesibilitas.** Pemeriksaan manual dilaporkan terpisah. Elemen dekoratif disembunyikan dari teknologi bantu; elemen interaktif memakai elemen HTML asli.

---

## 13. Performa (Open — OD-09)

Skor Lighthouse ≥ 90 pada semua kategori adalah **target warisan** yang dipakai sebagai titik awal diskusi, **bukan target universal**.

- Tetapkan **performance budget per proyek** (OD-09), dengan kondisi pengujian yang konsisten (profil perangkat, jaringan, jumlah pengulangan).
- **Budget motion:** pustaka motion dimuat sesuai level; M2 dan M3 menambah JavaScript dan harus masuk budget. Three.js dimuat hanya bila scene dipakai.
- Optimalkan gambar (ukuran, format, pemuatan); minimalkan JavaScript; strategi pemuatan font dan batas jumlah keluarga.
- Evaluasi strategi pengambilan konten (Static Config / Markdown atau API headless CMS; saat build atau saat permintaan) terhadap performa dan SEO.
- **Bedakan skor lab dengan pengalaman pengguna di lapangan**; gunakan field metrics bila tersedia dan relevan.
- Jangan mengklaim skor tertentu sebelum diuji; laporkan hasil apa adanya.

---

## 14. Responsive Design

Pendekatan responsive dipertahankan; matriks viewport pengujian **belum dikunci** (OD-11) sampai desain proyek pertama diketahui. Jangan menulis angka turunan (jumlah viewport, varian, kasus uji) sebelum matriks final.

| Aspek | Yang dijelaskan per proyek |
|---|---|
| Breakpoint | Titik dan alasan perubahan |
| Layout changes | Perubahan tata letak per breakpoint |
| Content reflow | Urutan dan prioritas konten saat ruang menyempit |
| Mobile navigation | Pola navigasi pada layar kecil |
| Interaction | Perbedaan hover dan sentuh beserta alternatifnya |
| Zoom | Perilaku pada zoom 200% |
| Touch target | Ukuran target sentuh memadai (minimal 44 px pada mockup) |
| Owner Dashboard | Data tetap terbaca di layar kecil; aksi utama mudah dijangkau; tidak ada fungsi yang hanya tersedia di desktop |

Reflow: konten teks dapat dipakai pada lebar 320 CSS px tanpa scroll horizontal (acuan WCAG).

---

## 15. SEO & AI Discoverability (Proposed)

SEO adalah komponen Core wajib (`PRD.md` §5.1). Pendekatan rendering dipilih di OD-08.

| Area | Standar |
|---|---|
| Semantic HTML | Struktur heading hierarkis, landmark, dan teks asli untuk konten penting |
| Metadata | Judul, deskripsi, canonical, dan metadata berbagi per halaman |
| Sitemap dan indeksasi | Sitemap; area privat (dashboard) tidak diindeks |
| Multi-bahasa | Penandaan bahasa dan relasi antar-versi bila ada lebih dari satu bahasa |
| Data terstruktur | Dipakai bila sesuai jenis bisnis dan hanya memuat fakta yang benar |
| Konten untuk mesin | Layanan, profil, dan FAQ ditulis sebagai teks yang jelas dan faktual, **tidak hanya di dalam gambar atau scene WebGL** |
| Akses crawler | Kebijakan akses crawler, termasuk crawler AI, ditetapkan Owner per klien |
| Tanpa JavaScript | Konten utama tersedia tanpa JavaScript (§10.2) |

Kesiapan AI Search di sini berarti konten yang jelas, terstruktur, dan dapat diakses; **tidak ada janji peringkat atau kutipan**.

---

## 16. Design Review

### 16.1 Tahapan

| Tahap | Pemeriksaan |
|---|---|
| Discovery | Seluruh aspek §2.1 tercatat |
| Brand brief | Identitas, audiens, nada, referensi disetujui |
| Art direction | Visual thesis, content plan, dan interaction thesis disetujui |
| Proposal token | Nilai token diperiksa kontrasnya |
| Mockup | Disetujui Owner dan klien sebelum implementasi |
| Penilaian rubrik | Tujuh kriteria §3 dinilai dengan bukti |
| Aksesibilitas | Metode §12; manual dan otomatis dilaporkan terpisah |
| Performa | Pengujian terhadap budget §13 |
| Aset | Register aset lengkap (§20) |
| Serah-terima | Panduan penggunaan token dan konten untuk klien |

### 16.2 Persetujuan

- Hanya Owner yang menyetujui desain sebagai baseline; klien menyetujui mockup proyeknya.
- Acceptance criteria desain mengikuti rubrik §3 dan standar teknis §12 sampai §14.
- Kriteria kesiapan desain untuk gate ada di `TASK.md` §3 (G2).

---

## 17. Skill, Library, dan Framework Desain (Proposed)

Seluruh isi bagian ini adalah **kandidat**. Tech stack web (OD-03) dan pendekatan rendering (OD-08) tetap `Open`; pustaka motion di bawah bersifat framework-agnostic dan harus kompatibel dengan stack yang kelak dipilih. Menambah library atau skill baru membutuhkan persetujuan Owner.

### 17.1 Skill AI agent

**Kebijakan:** gunakan **satu skill desain frontend sebagai fondasi**, dengan standar TITIS di dokumen ini sebagai aturan utama. Jangan memasang banyak skill yang fungsinya tumpang tindih. Bila skill menyarankan library yang berbeda dari §17.2, aturan TITIS yang berlaku.

| Kandidat | Isi singkat | Catatan |
|---|---|---|
| Frontend Skill (OpenAI, repositori `openai/skills`) | Mewajibkan *visual thesis*, *content plan*, dan *interaction thesis* sebelum kode; komposisi terkendali dan hierarki berbasis imagery | Menyarankan Framer Motion untuk animasi; TITIS memakai GSAP sehingga saran itu tidak diikuti |
| `frontend-design` (tersedia di lingkungan Claude) | Arah estetika, tipografi, dan menghindari tampilan templated; alur rencana, tinjauan terhadap brief, bangun, kritik | Dibaca dalam sesi penyusunan mockup ini |
| `gsap-skills` resmi GreenSock (`gsap-core`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-react`) | Panduan implementasi GSAP | Pelengkap untuk tugas motion, bukan pengganti skill fondasi |

Pilihan skill fondasi ditetapkan Owner (§22). Isi dan versi skill dapat berubah; periksa saat diadopsi.

### 17.2 Library motion dan 3D

Setiap library memiliki tugas, batas, fallback, dan kriteria penerimaan:

| Library | Tugas | Batas penggunaan | Fallback | Kriteria penerimaan |
|---|---|---|---|---|
| CSS (M0) | Hover, focus, transisi sederhana | Tidak untuk koreksi urutan kompleks | — | Interaksi tetap berfungsi tanpa JS |
| GSAP (M1) | Hero entrance, reveal, stagger, transisi | Hanya untuk gerak yang memperkuat hierarki | CSS atau tanpa animasi | Reduced motion dihormati; budget performa terpenuhi |
| ScrollTrigger (M2) | Animasi berbasis scroll | Hanya pada halaman profil, bukan formulir atau dashboard | Konten statis berurutan | Tidak merusak scroll native sentuh; tidak ada loncatan layout |
| Lenis (M2) | Rasa scrolling desktop | Hanya wheel/trackpad desktop; tidak di dashboard dan formulir | Scroll native | Fokus keyboard dan anchor tetap benar; mati saat reduced motion |
| Three.js (M3) | Satu scene 3D pada hero | Satu scene utama; bukan syarat proyek | Gambar statis atau poster | Fallback teruji; dispose benar; budget terpenuhi |

Integrasi Lenis dengan ScrollTrigger didukung oleh dokumentasi Lenis. Bila React dipilih sebagai bagian stack, integrasi GSAP ke React dievaluasi saat itu.

### 17.3 Framework dan tooling

| Area | Status |
|---|---|
| Framework web | `Open` (OD-03, OD-08); token berupa variabel CSS agar tidak terikat framework CSS tertentu |
| Alat audit aksesibilitas dan performa otomatis | Kandidat; hasil otomatis tidak menjadi satu-satunya bukti (§12) |
| Pengujian visual dan interaksi dengan browser otomatis (mis. Playwright) | Kandidat untuk memverifikasi mockup dan implementasi |

### 17.4 Aturan adopsi

1. Setiap library baru dicatat: tugas, batas, fallback, kriteria penerimaan, dan lisensi.
2. Dampak ukuran bundle dan performa dievaluasi sebelum disetujui.
3. Agent tidak menambah library atau skill tanpa persetujuan Owner (`AGENTS.md` §5).

---

## 18. Studi Referensi dan Token

Referensi dipakai untuk **belajar prinsip, rasio, dan pola**, bukan untuk disalin.

### 18.1 Aturan

- Ambil prinsip desain dan rasio tata letak; **jangan menyalin komposisi, teks, identitas, aset, atau font berlisensi**.
- Jangan meniru satu website sepenuhnya; sesuaikan prinsip dengan karakter dan kebutuhan setiap perusahaan.
- Setiap token yang diambil dari referensi dicatat sumbernya dan tanggal pengukurannya, lalu dibulatkan ke skala TITIS.

### 18.2 Referensi studi

Observasi di bawah bersifat **sekunder**, dari bahan yang diberikan Owner, dan belum diverifikasi langsung dalam sesi ini.

| Referensi | Pendekatan | Yang dipelajari untuk TITIS |
|---|---|---|
| YODEZEEN (luxury, arsitektur) | Foto proyek besar dan dominan; portofolio menjadi pusat pengalaman; penjelajahan kategori | Portofolio sebagai alat kepercayaan; rasio imagery terhadap teks |
| Snøhetta (minimalis, editorial) | Whitespace luas; tipografi sederhana tetapi kuat; proyek dikategorikan menurut disiplin, lokasi, jenis | Ritme whitespace dan hierarki tipografi |
| Pentagram (kreatif, tipografi) | Identitas tipografi kuat; portofolio menurut industri dan disiplin | Tipografi sebagai identitas; navigasi menuju karya yang relevan |
| Maesarta (korporat B2B Indonesia; studi kasus oleh SAB) | Minimal dan elegan; cerita perusahaan; dukungan bahasa Indonesia–Inggris; jalur inquiry | Struktur korporat Indonesia dua bahasa dan jalur inquiry |

### 18.3 Tabel ekstraksi token

Token tipografi dan layout diukur dari render nyata (alat pengembang peramban) pada viewport desktop dan mobile. **Dalam sesi penyusunan ini nilai dari situs referensi belum bisa diukur**, sehingga seluruh sel hasil `BELUM DIUKUR`. Nilai awal TITIS di §4 berasal dari gagasan desain TITIS sendiri, bukan dari pengukuran referensi.

| Token | Cara mengukur | Hasil per referensi |
|---|---|---|
| Keluarga font dan peran | Computed style per elemen | BELUM DIUKUR |
| Ukuran teks hero, H2, isi | Computed style pada desktop dan mobile | BELUM DIUKUR |
| Line-height dan letter-spacing | Computed style | BELUM DIUKUR |
| Panjang baris isi (karakter per baris) | Hitung pada paragraf | BELUM DIUKUR |
| Lebar container maksimum | Lebar elemen pembungkus | BELUM DIUKUR |
| Kolom grid dan gutter | Overlay grid | BELUM DIUKUR |
| Jarak vertikal antar-section | Padding/margin section | BELUM DIUKUR |
| Rasio imagery terhadap teks | Proporsi area layar pertama | BELUM DIUKUR |

---

## 19. Mockup Awal Company Profile TITIS (Proposed)

Mockup beranda desktop: [TITIS — Mockup awal company profile](https://claude.ai/artifact/TsfZTHxErigKL63fSrwEKN). Status **Proposed**; belum disetujui Owner.

| Pernyataan | Isi |
|---|---|
| Visual thesis | Presisi yang tenang: tipografi besar yang tegas di atas nila gelap, dengan satu titik kunyit sebagai tanda baca yang jatuh tepat pada tempatnya |
| Content plan | Hero (janji dan ajakan) → gambaran sistem: website publik dan dashboard privat → cara kerja dengan validasi lebih dulu → ajakan akhir dan kontak |
| Interaction thesis | Satu momen masuk pada hero (judul lalu titik); fokus dan hover yang menjawab tindakan; tidak ada motion tersebar pada section lain |

Yang dipakai dari desain di atas: palet dan tipografi §4, motif titik sebagai tanda baca, perataan kiri, ritme section dan jarak §4.3.

Batasan mockup:

- Hanya beranda desktop; tampilan mobile, dashboard, dan halaman lain belum dirancang.
- Tidak ada portofolio karena TITIS belum memiliki studi kasus nyata; konten yang belum ada ditulis sebagai placeholder (`[EMAIL TITIS]`, `[NOMOR WHATSAPP TITIS]`, `[KOTA]`).
- Bahasa Indonesia dipakai sebagai ilustrasi; bahasa default tetap `Open` (OD-10).
- Penggambaran website publik dan dashboard memakai kerangka sederhana yang bukan desain layar final.
- Tampilan **belum diuji di peramban atau viewport**; kontras palet dihitung (§4.1), tetapi aksesibilitas dan performa belum diaudit.

---

## 20. Aset dan Lisensi

Jangan memakai aset hanya karena tersedia gratis; ketentuan penggunaannya diperiksa dan dicatat.

| Jenis aset | Hal yang dipastikan |
|---|---|
| Foto dan video | Pemilik; izin penggunaan untuk situs dan materi turunan |
| Font | Lisensi dari sumber resmi font, terpisah dari lisensi proyek. Lisensi Bricolage Grotesque dan Newsreader **belum diverifikasi** |
| Icon | Lisensi dan kewajiban atribusi |
| Ilustrasi | Lisensi dan hak modifikasi |
| Media dari klien | Klien menyatakan hak atas media tersebut |
| Media dari pihak ketiga | Ketentuan lisensi dan atribusi dipenuhi |
| Media di layanan headless CMS | Ketentuan provider, lokasi data, dan kemampuan export dicatat di register aset |
| Library dan skill | Lisensi dicatat saat diadopsi (§17.4) |

Setiap aset yang dipakai dicatat di register aset proyek (sumber, pemilik, lisensi, bukti izin). Kerangka kepemilikan lebih luas ada di `PRD.md` §11.

---

## 21. Kebersihan Dokumen Desain

1. Jangan menyatakan sesuatu "sudah diverifikasi" atau "sudah direkonsiliasi" tanpa bukti yang dapat diperiksa.
2. Nilai yang berasal dari sumber yang tidak dibaca ditulis `BELUM TERVERIFIKASI` atau `BELUM DIUKUR`.
3. Periksa konsistensi angka (viewport, varian, kasus uji) di semua tempat sebelum menulis totalnya.
4. Jangan menambahkan fitur UI yang tidak ada di `PRD.md`.
5. Pisahkan lisensi proyek dari lisensi font, library, dan skill.
6. Tidak ada teks rusak atau catatan riwayat revisi di badan dokumen.
7. Rujukan ke Pholio dan referensi eksternal dicocokkan dengan sumber aslinya oleh Owner sebelum menjadi `Approved`.

---

## 22. Keputusan Terbuka dan Usulan

Status keputusan resmi ada di `PRD.md` §14.

### 22.1 Keputusan terbuka yang berkaitan dengan desain

| Topik | Rujukan | Dikerjakan di |
|---|---|---|
| Target dan budget performa | OD-09 | Phase 2 (`TASK.md` §7) |
| Tema gelap, multi-bahasa, level motion default | OD-10 | Phase 2 |
| Matriks viewport dan breakpoint | OD-11 | Phase 2, setelah desain proyek pertama diketahui |
| Desain layar fitur pelanggan dan dashboard owner | OD-02, OD-14 | Setelah modul pertama dipilih dan hak akses dirinci |

### 22.2 Usulan yang belum tercatat di `PRD.md` §14

Dicatat ke Decision Register hanya setelah Owner menyetujui; sampai saat itu berstatus `Proposed` dan tidak boleh diperlakukan sebagai keputusan oleh agent.

| Usulan | Status | Catatan |
|---|---|---|
| Rumus Premium Design dan tujuh kriteria penilaian (§1, §3) | Proposed | Memperluas PD-18 |
| Standar motion M0 sampai M3; M2 sebagai target premium bila cocok (§10) | Proposed | Level default tetap OD-10 |
| GSAP, ScrollTrigger, Lenis, dan Three.js sebagai kandidat library motion (§17.2) | Proposed | Tidak mengikat OD-03 dan OD-08 |
| Kebijakan satu skill desain fondasi dan pilihan skill (§17.1) | Proposed | Pilihan skill diputuskan Owner |
| Identitas visual TITIS sendiri: nila, kapur, kunyit; Bricolage Grotesque dan Newsreader (§4.1) | Proposed | Menggantikan identitas warisan hanya bila Owner setuju |
| Ambang lulus design review (§3.1) | Open | Ditetapkan Owner |
| Kebijakan pengambilan token dari referensi (§18) | Proposed | Hanya prinsip dan rasio |
