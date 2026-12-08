import Link from 'next/link';
import type { ReactNode } from 'react';

type ButtonVariant = 'primary' | 'secondary' | 'dark' | 'ghost';

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    'border border-transparent bg-accent text-ink hover:bg-[#e3a414] active:bg-[#d99b0d]',
  secondary:
    'border border-ink/20 bg-transparent text-ink hover:border-ink/50 hover:bg-white/60',
  dark: 'border border-line-dark bg-transparent text-mist hover:border-accent hover:text-paper',
  ghost: 'border border-transparent text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-ink-soft',
};

type ButtonLinkProps = {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  className?: string;
  external?: boolean;
};

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  className = '',
  external = false,
}: ButtonLinkProps) {
  const classes = `inline-flex min-h-11 items-center justify-center rounded-full px-6 py-3 font-display text-base font-semibold transition-colors ${variantStyles[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
