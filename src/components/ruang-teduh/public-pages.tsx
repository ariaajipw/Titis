import Image from "next/image";
import type { ReactNode } from "react";
import { MobileMenu, ThemeToggle } from "./controls";
import { copy, pages, pageTitle, publicPath, type Locale, type PageSlug } from "./content";
import { themeBootstrap } from "./theme";

export function PublicDocument({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html lang={locale}>
      <body data-rt-shell="" suppressHydrationWarning>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
        {children}
      </body>
    </html>
  );
}

function PublicNav({ locale, slug, label }: { locale: Locale; slug: PageSlug; label: string }) {
  return (
    <nav aria-label={label}>
      <ul role="list">
        {pages.map(page => (
          <li key={page.slug}>
            <a href={publicPath(locale, page.slug)} aria-current={page.slug === slug ? "page" : undefined}>
              {page[locale]}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function PublicControls({ locale, slug }: { locale: Locale; slug: PageSlug }) {
  return (
    <div className="rt-controls">
      <div className="rt-locales" role="group" aria-label={copy[locale].language}>
        <a href={publicPath("en", slug)} lang="en" hrefLang="en" aria-label="English" aria-current={locale === "en" ? "true" : undefined}>EN</a>
        <a href={publicPath("id", slug)} lang="id" hrefLang="id" aria-label="Bahasa Indonesia" aria-current={locale === "id" ? "true" : undefined}>ID</a>
      </div>
      <ThemeToggle label={copy[locale].theme} />
    </div>
  );
}

function PublicShell({ locale, slug = "", children }: { locale: Locale; slug?: PageSlug; children: ReactNode }) {
  const text = copy[locale];
  const home = publicPath(locale);
  return (
    <>
      <a className="rt-skip rt-action" href="#main">{text.skip}</a>
      <header className="rt-header">
        <div className="rt-header-inner">
          <a className="rt-brand" href={home} aria-label={`Ruang Teduh — ${pageTitle(locale, "")}`}>Ruang Teduh</a>
          <div className="rt-desktop-nav">
            <PublicNav locale={locale} slug={slug} label={text.navigation} />
          </div>
          <PublicControls locale={locale} slug={slug} />
          <MobileMenu label={text.menu}>
            <PublicNav locale={locale} slug={slug} label={text.navigation} />
          </MobileMenu>
        </div>
      </header>
      <main className="rt-main" id="main" tabIndex={-1}>{children}</main>
      <footer className="rt-footer">
        <div className="rt-container rt-footer-inner">
          <a className="rt-brand" href={home}>Ruang Teduh</a>
          <p>{text.footer}</p>
          <div className="rt-footer-links">
            <PublicNav locale={locale} slug={slug} label={text.footerNavigation} />
            <PublicControls locale={locale} slug={slug} />
          </div>
        </div>
      </footer>
    </>
  );
}

export function PublicHome({ locale }: { locale: Locale }) {
  const { hero, classes, firstExperience, homeFaq, homeContact, placeholder } = copy[locale];
  const howToJoin = publicPath(locale, "how-to-join");
  const howToJoinLabel = pageTitle(locale, "how-to-join");

  return (
    <PublicShell locale={locale}>
      <section className="rt-hero" aria-labelledby="hero-title">
        <div className="rt-hero-copy">
          <p className="rt-eyebrow">{hero.eyebrow}</p>
          <h1 id="hero-title">{hero.heading}</h1>
          <p className="rt-lead">{hero.lead}</p>
          <div className="rt-hero-actions">
            <a className="rt-action" href="#classes-preview">{hero.cta}</a>
            <a className="rt-action rt-action-outline" href={howToJoin}>{howToJoinLabel}</a>
          </div>
          <p className="rt-note">{hero.note}</p>
        </div>
        <figure className="rt-hero-image">
          <div className="rt-hero-art">
            <Image
              src="/assets/ruang-teduh/hero-placeholder.svg"
              width={800}
              height={1000}
              unoptimized
              loading="eager"
              alt={hero.alt}
            />
          </div>
          <figcaption>{hero.caption}</figcaption>
        </figure>
      </section>
      <section className="rt-home-section rt-preview" aria-labelledby="classes-preview">
        <div className="rt-container">
          <h2 id="classes-preview" tabIndex={-1}>{classes.heading}</h2>
          <p className="rt-lead">{classes.description}</p>
          <ul className="rt-class-list">
            {classes.items.map(item => (
              <li key={item.title}>
                <div className="rt-class-image" aria-hidden="true">{classes.imageSlot}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="rt-home-section rt-first-experience" aria-labelledby="first-experience-title">
        <div className="rt-container rt-home-split">
          <h2 id="first-experience-title">{firstExperience.heading}</h2>
          <div>
            <p className="rt-lead">{firstExperience.description}</p>
            <a className="rt-action" href={howToJoin}>{howToJoinLabel}</a>
          </div>
        </div>
      </section>
      <section className="rt-home-section" aria-labelledby="faq-title">
        <div className="rt-container rt-home-split">
          <h2 id="faq-title">FAQ</h2>
          <div className="rt-home-faq">
            <details>
              <summary>{homeFaq.classDifferences.question}</summary>
              <p>{homeFaq.classDifferences.answer}</p>
            </details>
            <details>
              <summary>{homeFaq.availability}</summary>
              <p>{placeholder}</p>
            </details>
          </div>
        </div>
      </section>
      <section className="rt-home-section rt-home-contact" aria-labelledby="contact-title">
        <div className="rt-container rt-home-split">
          <h2 id="contact-title">{pageTitle(locale, "contact")}</h2>
          <div>
            <p className="rt-lead" id="home-contact-whatsapp-description">{homeContact.description}</p>
            <div className="rt-home-contact-actions">
              <button className="rt-action" type="button" disabled aria-describedby="home-contact-whatsapp-description">
                {homeContact.whatsappLabel}
              </button>
              <a href={publicPath(locale, "classes")}>{homeContact.classesLink}</a>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}

export function PublicPlaceholder({ locale, slug }: { locale: Locale; slug: Exclude<PageSlug, ""> }) {
  const text = copy[locale];
  return (
    <PublicShell locale={locale} slug={slug}>
      <section className="rt-container rt-placeholder" aria-labelledby="placeholder-title">
        <p className="rt-eyebrow">{text.provisional}</p>
        <h1 id="placeholder-title">{pageTitle(locale, slug)}</h1>
        <p className="rt-lead">{text.placeholder}</p>
        {slug === "contact" && <p className="rt-lead">{text.contactUnavailable}</p>}
      </section>
    </PublicShell>
  );
}
