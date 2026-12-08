import Link from 'next/link';
import { navItems, siteConfig } from '@/content/site-config';
import { Container } from '@/components/ui/container';

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-paper">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <p className="font-display text-lg font-bold text-ink">
              {siteConfig.shortName}
              <span aria-hidden="true" className="text-accent">
                .
              </span>
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-stone">
              {siteConfig.description}
            </p>
            <p className="mt-4 max-w-sm text-xs leading-relaxed text-stone-soft">
              {siteConfig.demoNotice}
            </p>
          </div>

          <nav aria-label="Navigasi footer">
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-stone-soft">
              Halaman
            </h2>
            <ul className="mt-4 space-y-2">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-stone transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-stone-soft">
              Kontak
            </h2>
            {siteConfig.contact.email ? (
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="mt-4 inline-block text-sm text-stone transition-colors hover:text-ink"
              >
                {siteConfig.contact.email}
              </a>
            ) : (
              <p className="mt-4 text-sm text-stone-soft">Kanal kontak belum tersedia.</p>
            )}
            {siteConfig.contact.address ? (
              <p className="mt-3 text-sm leading-relaxed text-stone-soft">
                {siteConfig.contact.address}
              </p>
            ) : null}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 text-xs text-stone-soft sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {siteConfig.name} (contoh).</p>
          <p>Dibuat sebagai demo TITIS Core. Konten fiktif.</p>
        </div>
      </Container>
    </footer>
  );
}
