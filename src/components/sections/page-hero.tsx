import type { ReactNode } from 'react';
import { Container } from '@/components/ui/container';

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  children?: ReactNode;
};

export function PageHero({ eyebrow, title, description, children }: PageHeroProps) {
  return (
    <section className="on-dark bg-ink text-mist">
      <Container className="py-20 sm:py-28">
        <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          {eyebrow}
        </p>
        <h1 className="mt-5 max-w-4xl text-[clamp(2.5rem,6vw,4.75rem)] leading-[0.98] tracking-[-0.045em] text-paper">
          {title}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist-soft sm:text-xl">
          {description}
        </p>
        {children ? <div className="mt-8">{children}</div> : null}
      </Container>
    </section>
  );
}
