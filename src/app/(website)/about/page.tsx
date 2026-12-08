import type { Metadata } from 'next';
import { CtaSection } from '@/components/sections/cta-section';
import { PageHero } from '@/components/sections/page-hero';
import { Container } from '@/components/ui/container';

export const metadata: Metadata = {
  title: 'Tentang',
  description:
    'Tentang Nadi Yoga Studio, studio yoga fiktif dalam demo company profile TITIS Core.',
  alternates: {
    canonical: '/about',
  },
};

const principles = [
  {
    title: 'Gerak yang terarah',
    description:
      'Setiap kelas memiliki tujuan yang jelas, dari fondasi postur sampai latihan napas dan pemulihan.',
  },
  {
    title: 'Ruang yang tenang',
    description:
      'Kapasitas kelas dijaga terbatas agar peserta memiliki ruang dan perhatian yang cukup.',
  },
  {
    title: 'Guru yang menemani',
    description:
      'Instruktur memandu dengan pilihan intensitas yang dapat disesuaikan dengan kondisi peserta.',
  },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Tentang"
        title="Studio kecil dengan ritme yang sengaja dibuat tenang."
        description="Nadi Yoga Studio adalah contoh company profile untuk memperlihatkan bagaimana cerita, nilai, dan informasi studio dapat disusun sebagai halaman publik yang utuh."
      />

      <section className="section-space">
        <Container className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
          <div>
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.05] tracking-[-0.035em]">
              Latihan yang menyesuaikan tubuh, bukan sebaliknya.
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-stone">
              <p>
                Kami membayangkan sebuah studio tempat orang datang untuk bergerak dengan
                nyaman, bernapas lebih pelan, dan pulang dengan tubuh yang lebih ringan.
                Kelas disusun dalam kelompok kecil agar instruktur dapat memperhatikan
                setiap peserta.
              </p>
              <p>
                Katalog kelas mencakup Hatha, Vinyasa, Yin, pranayama, dan kelas prenatal.
                Setiap kelas memiliki level, durasi, dan fokus yang ditulis jelas supaya
                peserta dapat memilih dengan sadar.
              </p>
              <p>
                Informasi di halaman ini adalah konten fiktif untuk demonstrasi. Tidak ada
                bisnis nyata, data pelanggan, atau transaksi di baliknya.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-line bg-white p-6">
            <h2 className="text-xl">Yang kami jaga</h2>
            <ul className="mt-5 space-y-5">
              {principles.map((principle) => (
                <li key={principle.title}>
                  <h3 className="font-display text-base font-semibold text-ink">
                    {principle.title}
                  </h3>
                  <p className="mt-1 text-base leading-relaxed text-stone">
                    {principle.description}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section className="section-space border-y border-line bg-white/50">
        <Container>
          <div className="rounded-xl border border-line bg-paper p-8">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-stone-soft">
              Tentang demo ini
            </p>
            <h2 className="mt-3 text-2xl">Company profile TITIS Core, bukan produk jadi.</h2>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-stone">
              Halaman ini mendemonstrasikan struktur konten dan tampilan publik TITIS Core.
              Modul operasional belum dipilih, sehingga tidak ada pendaftaran, pembayaran,
              area privat, atau integrasi eksternal yang disertakan.
            </p>
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
