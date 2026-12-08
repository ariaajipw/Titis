import type { Metadata } from 'next';
import { instructors } from '@/content/instructors';
import { CtaSection } from '@/components/sections/cta-section';
import { PageHero } from '@/components/sections/page-hero';
import { Container } from '@/components/ui/container';
import { EmptyState } from '@/components/ui/empty-state';
import { InstructorCard } from '@/components/ui/instructor-card';

export const metadata: Metadata = {
  title: 'Instruktur',
  description:
    'Profil instruktur contoh Nadi Yoga Studio: Hatha, Vinyasa, meditasi, dan kelas prenatal.',
  alternates: {
    canonical: '/instructors',
  },
};

export default function InstructorsPage() {
  return (
    <>
      <PageHero
        eyebrow="Instruktur"
        title="Guru yang menemani, bukan sekadar memandu."
        description="Profil singkat untuk memperlihatkan bagaimana katalog instruktur dapat ditampilkan tanpa foto stok yang menyesatkan."
      />

      <section className="section-space">
        <Container>
          {instructors.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-3">
              {instructors.map((instructor) => (
                <InstructorCard key={instructor.slug} instructor={instructor} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="Belum ada profil instruktur"
              description="Profil instruktur belum tersedia. Silakan kembali lagi nanti."
            />
          )}

          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-stone-soft">
            Nama, peran, dan biografi di halaman ini adalah contoh fiktif. Tidak ada
            instruktur nyata yang terlibat dalam demo ini.
          </p>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
