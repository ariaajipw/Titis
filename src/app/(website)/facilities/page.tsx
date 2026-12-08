import type { Metadata } from 'next';
import { facilities, spaceRental } from '@/content/facilities';
import { CtaSection } from '@/components/sections/cta-section';
import { PageHero } from '@/components/sections/page-hero';
import { ButtonLink } from '@/components/ui/button-link';
import { Container } from '@/components/ui/container';
import { EmptyState } from '@/components/ui/empty-state';

export const metadata: Metadata = {
  title: 'Fasilitas',
  description:
    'Informasi fasilitas contoh Nadi Yoga Studio, termasuk studio utama, ruang meditasi, dan area pendukung.',
  alternates: {
    canonical: '/facilities',
  },
};

export default function FacilitiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Fasilitas"
        title="Ruang yang mendukung latihan."
        description="Informasi fasilitas disampaikan sebagai konten publik. Tidak ada sistem reservasi atau penyewaan di demo ini."
      />

      <section className="section-space">
        <Container>
          {facilities.length > 0 ? (
            <div className="grid gap-5 md:grid-cols-2">
              {facilities.map((facility) => (
                <article key={facility.name} className="rounded-xl border border-line bg-white p-6">
                  <h2 className="text-xl">{facility.name}</h2>
                  <p className="mt-3 text-base leading-relaxed text-stone">
                    {facility.description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-2" aria-label={`Fitur ${facility.name}`}>
                    {facility.features.map((feature) => (
                      <li
                        key={feature}
                        className="rounded-full border border-line px-3 py-1 text-xs text-stone-soft"
                      >
                        {feature}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          ) : (
            <EmptyState
              title="Informasi fasilitas belum tersedia"
              description="Detail fasilitas belum dipublikasikan. Silakan kembali lagi nanti."
            />
          )}

          <div className="on-dark mt-12 rounded-xl bg-ink p-8 text-mist">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Space rental
            </p>
            <h2 className="mt-3 text-2xl text-paper">{spaceRental.title}</h2>
            <p className="mt-3 max-w-3xl text-base leading-relaxed text-mist-soft">
              {spaceRental.description}
            </p>
            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-mist-soft">
              {spaceRental.note}
            </p>
            <ButtonLink href="/contact" variant="dark" className="mt-6">
              Tanyakan ketersediaan
            </ButtonLink>
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
