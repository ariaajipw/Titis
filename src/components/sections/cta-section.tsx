import { siteConfig } from '@/content/site-config';
import { ButtonLink } from '@/components/ui/button-link';
import { Container } from '@/components/ui/container';

export function CtaSection() {
  return (
    <section className="on-dark bg-ink text-mist">
      <Container className="flex flex-col gap-8 py-16 sm:py-20 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-accent">
            Kontak
          </p>
          <h2 className="mt-4 text-[clamp(2rem,4vw,3.25rem)] leading-[1.05] tracking-[-0.035em] text-paper">
            Ingin mengenal studio lebih dekat?
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-mist-soft">
            Halaman kontak menampilkan kanal yang tersedia. Tidak ada formulir atau
            pengiriman data pada demo ini.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/contact" variant="primary">
            Buka halaman kontak
          </ButtonLink>
          {siteConfig.contact.email ? (
            <ButtonLink href={`mailto:${siteConfig.contact.email}`} variant="dark" external>
              Kirim email
            </ButtonLink>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
