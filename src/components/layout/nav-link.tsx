'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

type NavLinkProps = {
  href: string;
  label: string;
  className?: string;
};

export function NavLink({ href, label, className = '' }: NavLinkProps) {
  const pathname = usePathname();
  const isActive =
    href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      aria-current={isActive ? 'page' : undefined}
      className={`${className} ${
        isActive
          ? 'font-semibold text-ink underline decoration-accent decoration-2 underline-offset-8'
          : 'text-stone hover:text-ink'
      } transition-colors`}
    >
      {label}
    </Link>
  );
}
