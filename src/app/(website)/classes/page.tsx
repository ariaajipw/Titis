import type { Metadata } from 'next';
import { classes } from '@/content/classes';
import { CtaSection } from '@/components/sections/cta-section';
import { PageHero } from '@/components/sections/page-hero';
import { ClassCard } from '@/components/ui/class-card';
import { Container } from '@/components/ui/container';
import { EmptyState } from '@/components/ui/empty-state';

export const metadata: Metadata = {
  title: 'Kelas',
  description:
    'Katalog kelas contoh di Nadi Yoga Studio: Hatha, Vinyasa, Yin, pranayama, dan kelas prenatal.',
  alternates: {
    canonical: '/classes',
  },
};

export default function ClassesPage() {
  return (
    <>
      <PageHero
        eyebrow="Kelas"
        title="Pilih latihan yang sesuai dengan tubuh dan waktu Anda."
        description="Katalog contoh ini menampilkan level, durasi, dan fokus tiap kelas. Tidak ada pendaftaran online di demo ini."
      />

      <section className="section-space">
        <Container>
          {classes.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {classes.map((yogaClass) => (
                <ClassCard key={yogaClass.slug} yogaClass={yogaClass} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="Belum ada kelas"
              description="Katalog kelas belum tersedia. Silakan kembali lagi nanti."
            />
          )}

          <div className="mt-10 rounded-xl border border-line bg-white p-6">
            <h2 className="text-xl">Catatan demo</h2>
            <p className="mt-2 max-w-3xl text-base leading-relaxed text-stone">
              Halaman ini hanya menampilkan informasi. Tidak ada tombol pendaftaran,
              pembayaran, atau penyimpanan data. Modul operasional belum dipilih.
            </p>
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
