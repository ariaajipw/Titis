import type { Metadata } from 'next';
import { siteConfig } from '@/content/site-config';
import { CtaSection } from '@/components/sections/cta-section';
import { PageHero } from '@/components/sections/page-hero';
import { Container } from '@/components/ui/container';
import { EmptyState } from '@/components/ui/empty-state';

export const metadata: Metadata = {
  title: 'Kontak',
  description:
    'Kanal kontak contoh Nadi Yoga Studio. Tidak ada formulir atau pengiriman data pada demo ini.',
  alternates: {
    canonical: '/contact',
  },
};

type ContactChannel = {
  label: string;
  value: string;
  href: string;
};

function getContactChannels(): ContactChannel[] {
  const channels: ContactChannel[] = [];

  if (siteConfig.contact.email) {
    channels.push({
      label: 'Email',
      value: siteConfig.contact.email,
      href: `mailto:${siteConfig.contact.email}`,
    });
  }

  if (siteConfig.contact.whatsapp) {
    const digits = siteConfig.contact.whatsapp.replace(/[^\d]/g, '');
    channels.push({
      label: 'WhatsApp',
      value: siteConfig.contact.whatsapp,
      href: `https://wa.me/${digits}`,
    });
  }

  if (siteConfig.contact.phone) {
    channels.push({
      label: 'Telepon',
      value: siteConfig.contact.phone,
      href: `tel:${siteConfig.contact.phone.replace(/[^\d+]/g, '')}`,
    });
  }

  return channels;
}

export default function ContactPage() {
  const channels = getContactChannels();
  const hasAddress = Boolean(siteConfig.contact.address);

  return (
    <>
      <PageHero
        eyebrow="Kontak"
        title="Hubungi studio melalui kanal yang tersedia."
        description="Halaman ini hanya menampilkan informasi kontak. Tidak ada formulir, pengiriman pesan, atau penyimpanan data pada demo ini."
      />

      <section className="section-space">
        <Container className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] leading-[1.05] tracking-[-0.035em]">
              Kontak
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-stone">
              Kanal di bawah adalah contoh. Nomor WhatsApp sengaja tidak diisi karena demo
              ini tidak memiliki nomor nyata; CTA WhatsApp hanya akan muncul jika nilainya
              tersedia.
            </p>
          </div>

          <div className="space-y-6">
            {channels.length > 0 ? (
              <ul className="grid gap-4 sm:grid-cols-2">
                {channels.map((channel) => (
                  <li key={channel.label} className="rounded-xl border border-line bg-white p-6">
                    <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-stone-soft">
                      {channel.label}
                    </p>
                    <a
                      href={channel.href}
                      className="mt-3 inline-block break-all text-base text-ink underline decoration-accent decoration-2 underline-offset-4 hover:text-ink-soft"
                    >
                      {channel.value}
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <EmptyState
                title="Kanal kontak belum tersedia"
                description="Email, telepon, dan WhatsApp belum diisi pada konfigurasi demo ini."
              />
            )}

            {hasAddress ? (
              <div className="rounded-xl border border-line bg-white p-6">
                <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-stone-soft">
                  Alamat contoh
                </p>
                <p className="mt-3 text-base leading-relaxed text-stone">
                  {siteConfig.contact.address}
                </p>
              </div>
            ) : null}

            <div className="rounded-xl border border-dashed border-line bg-white/60 p-6">
              <h2 className="text-xl">Formulir kontak</h2>
              <p className="mt-2 text-base leading-relaxed text-stone">
                Formulir kontak belum tersedia di demo ini. Halaman ini tidak mengirim atau
                menyimpan data apa pun.
              </p>
            </div>
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
