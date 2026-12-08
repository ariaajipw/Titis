'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import type { NavItem } from '@/content/site-config';
import { NavLink } from './nav-link';

type MobileNavProps = {
  items: readonly NavItem[];
};

export function MobileNav({ items }: MobileNavProps) {
  const pathname = usePathname();
  const detailsRef = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    if (detailsRef.current) {
      detailsRef.current.open = false;
    }
  }, [pathname]);

  return (
    <details ref={detailsRef} className="relative lg:hidden">
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-full border border-line px-4 py-2 font-display text-sm font-semibold text-ink [&::-webkit-details-marker]:hidden">
        Menu
        <span aria-hidden="true" className="text-xs">
          ▾
        </span>
      </summary>
      <nav
        aria-label="Navigasi seluler"
        className="absolute right-0 z-50 mt-3 w-64 rounded-xl border border-line bg-paper p-2 shadow-xl"
      >
        <ul className="flex flex-col">
          {items.map((item) => (
            <li key={item.href}>
              <NavLink
                href={item.href}
                label={item.label}
                className="block rounded-lg px-4 py-3 text-base"
              />
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
