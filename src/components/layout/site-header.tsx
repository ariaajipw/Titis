import Link from 'next/link';
import { navItems, siteConfig } from '@/content/site-config';
import { Container } from '@/components/ui/container';
import { MobileNav } from './mobile-nav';
import { NavLink } from './nav-link';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          className="flex items-center font-display text-lg font-bold tracking-tight text-ink"
        >
          {siteConfig.shortName}
          <span aria-hidden="true" className="text-accent">
            .
          </span>
          <span className="sr-only">{siteConfig.name}</span>
        </Link>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-6 lg:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.href}
              href={item.href}
              label={item.label}
              className="text-sm"
            />
          ))}
        </nav>

        <MobileNav items={navItems} />
      </Container>
    </header>
  );
}
