/**
 * Static site configuration for the TITIS Core demo.
 *
 * This is synthetic content for a fictional yoga studio. Do not replace it
 * with real client data. Contact channels are optional: a channel is shown
 * only when a value is present.
 */

export type NavItem = {
  href: string;
  label: string;
};

export type SiteContact = {
  email: string;
  whatsapp: string;
  phone: string;
  address: string;
  instagram: string;
};

export const siteConfig = {
  name: 'Nadi Yoga Studio',
  shortName: 'Nadi',
  demoLabel: 'Demo TITIS Core',
  description:
    'Studio yoga fiktif untuk mendemonstrasikan company profile TITIS Core: identitas, kelas, jadwal, instruktur, fasilitas, dan kontak.',
  url: process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000',
  locale: 'id_ID',
  contact: {
    email: 'halo@nadiyoga.example',
    // Intentionally empty. No real WhatsApp number exists for this demo.
    whatsapp: '',
    phone: '',
    address: 'Jl. Contoh No. 12, Kota Contoh',
    instagram: '',
  } satisfies SiteContact,
  demoNotice:
    'Situs ini adalah demo TITIS Core dengan konten fiktif. Tidak ada pendaftaran, pembayaran, atau penyimpanan data pelanggan.',
};

export const navItems: readonly NavItem[] = [
  { href: '/', label: 'Beranda' },
  { href: '/about', label: 'Tentang' },
  { href: '/classes', label: 'Kelas' },
  { href: '/schedule', label: 'Jadwal' },
  { href: '/instructors', label: 'Instruktur' },
  { href: '/facilities', label: 'Fasilitas' },
  { href: '/contact', label: 'Kontak' },
];
