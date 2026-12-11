# BRAND — Ruang Teduh

**Client Brand Identity · Demo Fiktif**

| Metadata           | Nilai                                                          |
|--------------------|----------------------------------------------------------------|
| Status             | Proposed — Waiting for Owner Review                            |
| Revisi             | 2                                                              |
| Tanggal            | 2026-12-11                                                     |
| Acuan desain utama | `DESIGN.md` — commit `e0fa04c`; status: Ready for Owner Review |
| Tipe merek         | Konsep yoga dan wellness fiktif                                |

## 1. Identitas Merek & Batas Demo

Ruang Teduh adalah konsep studio yoga dan wellness fiktif yang dibuat untuk mendemonstrasikan kemampuan website Public TITIS. Ruang Teduh bukan bisnis yang beroperasi dan bukan klien nyata.

**Karakter merek:** tenang, hangat, membumi, ramah, dan inklusif.

Website publik wajib menandai dirinya sebagai demo. Tampilkan label `DEMO` yang kecil, tidak dominan, tetapi tetap terbaca pada setiap halaman publik. Jangan menampilkan konsep ini sebagai studio yang benar-benar beroperasi atau sebagai studi kasus klien nyata.

**Batas konten:**
- Jangan menampilkan profil instruktur, testimoni, kredensial, afiliasi, atau dukungan personal yang dikarang, termasuk contoh fiktif berlabel DEMO.
- Jangan mengarang alamat bisnis, detail kontak, klaim operasional, atau ketersediaan.
- Contoh jadwal kelas dan harga diperbolehkan selama ditandai jelas sebagai contoh simulasi. Nilai tersebut tidak boleh menyiratkan ketersediaan, transaksi, atau layanan yang benar-benar beroperasi.
- Setiap informasi bisnis simulasi lainnya wajib ditandai secara eksplisit sebagai ilustrasi.
- Jangan membuat klaim medis, terapeutik, atau jaminan hasil kesehatan.

**WhatsApp:** CTA WhatsApp tidak boleh muncul sebagai tombol aktif atau dapat diklik pada demo fiktif ini. Untuk demo, CTA boleh dihilangkan, ditampilkan sebagai elemen antarmuka terencana yang terlihat nonaktif dan tidak dapat diklik, atau diganti dengan keterangan jelas bahwa kanal tersebut belum tersedia. Jangan mengarang nomor telepon, tujuan, atau detail kontak nyata. Untuk klien nyata, CTA aktif wajib menautkan langsung ke kanal WhatsApp resmi yang diotorisasi, tanpa formulir perantara atau alur intake.

Demo tetap presentasional sesuai PD-26. Demo tidak mencakup booking, pembayaran, pengumpulan data pengunjung, autentikasi, layanan backend, operasi database, integrasi eksternal, atau otomasi operasional.

## 2. Palet Warna & Pemetaan Semantik

### Palet Light Mode

| Token / peran          | Warna                                 | Nilai     |
|------------------------|---------------------------------------|-----------|
| Ivory                  | Latar utama                           | `#F4F0E6` |
| Sage Wash              | Permukaan                             | `#E4E8DA` |
| Sage                   | Permukaan lembut sekunder             | `#C5CDB9` |
| Moss                   | Teks muted                            | `#435446` |
| Forest                 | Teks utama dan aksi utama             | `#1D3328` |
| Forest Deep            | State pressed aksi utama              | `#14251C` |
| Moss Border            | Border pada permukaan terang          | `#6F8069` |
| Dark Background Border | Border pada Forest                    | `#8C9A85` |
| Sage Background Border | Border pada Sage                      | `#5C6F58` |
| Clay                   | Indikator fokus pada permukaan terang | `#8F4229` |

### Penggunaan Semantik

- `background` → Ivory.
- `surface` → Sage Wash.
- `text` → Forest.
- `text-muted` → Moss.
- `primary` → Forest; state pressed → Forest Deep.
- `accent` tidak digunakan sebagai peran semantik tersendiri.
- Ivory menjadi foreground untuk komponen berlatar Forest atau Forest Deep. Ini pasangan foreground tingkat komponen, bukan token Core baru.
- Nilai border bergantung pada permukaan; jangan menganggapnya dapat dipertukarkan.
- Indikator fokus: Clay pada Ivory dan Sage pada Forest. Ketebalan dan offset indikator berada pada spesifikasi komponen atau halaman terkait.

Jangan menggunakan palet marketing TITIS sebagai default atau fallback klien. Nilai khusus klien harus tetap berada di lapisan Client Brand Identity dan tidak boleh dipromosikan menjadi token Product Design System Core tanpa keputusan tersendiri.

### Dark Mode

Ruang Teduh Public **wajib** mendukung Light Mode dan Dark Mode dengan theme toggle yang terlihat oleh pengguna. Ini persyaratan khusus Ruang Teduh, bukan enhancement opsional.

**Nilai warna Dark Mode: Pending.** Tidak ada nilai palet atau rasio kontras Dark Mode yang disetujui pada revisi ini. Nilai tersebut harus ditentukan dan diuji secara terpisah sebelum implementasi Dark Mode. Jangan menurunkan atau mengarang nilai Dark Mode dari palet light.

Cakupan tema untuk seluruh produk/Core tetap menjadi keputusan OD-10 dan tidak ditetapkan oleh BRAND.md ini. Kewajiban Dark Mode untuk semua proyek klien memerlukan keputusan Owner dan amendment `DESIGN.md` tersendiri.

### Referensi Kontras

Rasio di bawah dihitung menggunakan luminansi relatif sRGB. Gunakan minimal 4.5:1 untuk teks normal dan 3:1 untuk komponen UI non-teks yang relevan. Setiap pasangan hanya berlaku untuk foreground dan background yang dinyatakan; rasio yang lulus tidak mengizinkan kombinasi lain.

| Foreground             | Background  | Rasio   |
|------------------------|-------------|--------:|
| Forest                 | Ivory       | 11.86:1 |
| Moss                   | Ivory       | 7.11:1  |
| Moss                   | Sage Wash   | 6.49:1  |
| Moss                   | Sage        | 4.93:1  |
| Ivory                  | Forest      | 11.86:1 |
| Ivory                  | Forest Deep | 14.07:1 |
| Moss Border            | Ivory       | 3.71:1  |
| Moss Border            | Sage Wash   | 3.39:1  |
| Dark Background Border | Forest      | 4.55:1  |
| Sage Background Border | Sage        | 3.31:1  |
| Clay                   | Ivory       | 6.19:1  |
| Clay                   | Sage Wash   | 5.66:1  |
| Clay                   | Sage        | 4.30:1  |
| Sage                   | Forest      | 8.23:1  |

**Batasan yang diketahui — jangan gunakan pasangan berikut untuk teks normal:**

| Foreground               | Background | Rasio  |
|--------------------------|------------|-------:|
| Sage                     | Ivory      | 1.44:1 |
| Clay                     | Forest     | 1.91:1 |
| `#B9C2AE` (nilai legacy) | Ivory      | 1.62:1 |
| `#4D5F52` (nilai legacy) | Sage       | 4.17:1 |

Nilai ini adalah bukti referensi, bukan audit WCAG lengkap. WCAG 2.2 SC 1.4.11 dan SC 2.4.7 adalah Level AA; SC 2.4.13 adalah Level AAA. Rasio kontras HEX saja tidak membuktikan kepatuhan indikator fokus.

Pengujian browser, keyboard, screen reader, zoom/reflow, reduced-motion, dan state komponen pada kedua tema: **NOT RUN**.

## 3. Tipografi

| Peran               | Typeface | Penggunaan                         |
|---------------------|----------|------------------------------------|
| Display dan heading | Gloock   | Karakter editorial, heading utama  |
| Body dan UI         | Figtree  | Paragraf, navigasi, label, kontrol |

Kedua typeface didistribusikan di bawah SIL Open Font License 1.1:

- Gloock — Duarte Pinto. Copyright 2022 The Gloock Project Authors. https://raw.githubusercontent.com/google/fonts/main/ofl/gloock/OFL.txt
- Figtree — Erik Kennedy. Copyright 2022 The Figtree Project Authors. https://raw.githubusercontent.com/google/fonts/main/ofl/figtree/OFL.txt

Sertakan berkas lisensi terkait serta pemberitahuan hak cipta dan lisensi tersebut ketika font didistribusikan kembali. Implementasi tipografi, ukuran responsif, dan hierarki komponen harus mengikuti spesifikasi desain yang disetujui.

## 4. Voice, Tone & Bahasa Website

**Voice merek:** gunakan karakter merek pada §1. Komunikasi harus terasa menyambut dan menenangkan tanpa berlebihan promosi, mendesak, atau membuat klaim wellness yang tidak didukung.

**Bahasa website publik:**
- English adalah bahasa default.
- Bahasa Indonesia tersedia melalui language switch yang terlihat.
- Seluruh konten publik wajib memiliki cakupan setara dalam kedua bahasa: navigasi, heading, deskripsi, label, pemberitahuan, dan CTA.
- Pilihan bahasa harus konsisten saat pengunjung berpindah antarhalaman publik.
- Copy Bahasa Indonesia menggunakan sapaan “Anda”.
- Jangan membiarkan konten penting tidak diterjemahkan atau mencampur bahasa tanpa sengaja.

Contoh arah copy:

| English                           | Bahasa Indonesia                               |
|-----------------------------------|------------------------------------------------|
| Find your space to slow down.     | Temukan ruang untuk memperlambat langkah.      |
| Explore our classes.              | Jelajahi kelas kami.                           |
| A little more space for yourself. | Sedikit lebih banyak ruang untuk diri sendiri. |

Copy halaman final tetap mengikuti review dan persetujuan konten tersendiri.

## 5. Imagery & Art Direction

**Arah visual:** cahaya alami yang lembut, lingkungan netral yang hangat, aksen Forest dan Sage yang terkendali, material taktil seperti kayu dan kain, serta komposisi yang lapang.

- Utamakan stock imagery berlisensi komersial.
- Catat sumber, kreator, ID aset, lisensi, serta informasi model release atau izin bila relevan.
- Tampilkan keberagaman usia, bentuk tubuh, warna kulit, gender, dan kemampuan tanpa mengandalkan stereotip.
- Jangan membuat atau menggunakan wajah instruktur hasil AI yang realistis.
- Aset pendukung non-manusia hasil AI dapat dipertimbangkan bila asal dan provenance-nya terdokumentasi.
- Jangan menggunakan imagery untuk menyiratkan instruktur, testimoni, kredensial, atau studio yang benar-benar beroperasi.
- Aset mockup bersifat eksplorasi dan tidak otomatis disetujui untuk produksi atau penggunaan komersial.

Pemilihan aset, cropping, optimasi, dan penempatan akhir pada halaman memerlukan review tersendiri.

## 6. Motion, Accessibility & Batas Implementasi

Motion harus memperkuat orientasi, hierarki, dan umpan balik interaksi tanpa mengalihkan perhatian dari konten. Utamakan transisi yang terkendali dan gerakan yang bertujuan.

- Hormati preferensi reduced-motion.
- Pertahankan navigasi keyboard, fokus yang terlihat, dan state interaksi yang aksesibel.
- Jaga teks tetap terbaca dan batas komponen tetap dapat dibedakan.
- Hindari motion yang mengganggu pembacaan atau navigasi esensial.
- Ikuti standar tingkat produk serta spesifikasi halaman dan komponen yang disetujui di `DESIGN.md`.

---

**Batas persetujuan**

Revisi ini adalah dokumen Client Brand Identity yang diusulkan untuk demo fiktif Ruang Teduh. Persetujuan dokumen ini tidak otomatis menyetujui spesifikasi halaman, copy final, aset produksi, nilai dark theme, integrasi, atau implementasi.

**Status: Proposed — Waiting for Owner Review.**
