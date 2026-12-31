export type Locale = "en" | "id";

export const pages = [
  { slug: "", en: "Home", id: "Beranda" },
  { slug: "classes", en: "Classes", id: "Kelas" },
  { slug: "about", en: "About", id: "Tentang" },
  { slug: "how-to-join", en: "How to Join", id: "Cara Bergabung" },
  { slug: "contact", en: "Contact", id: "Kontak" },
] as const;

export type PageSlug = (typeof pages)[number]["slug"];

export function publicPath(locale: Locale, slug: PageSlug = "") {
  const base = locale === "en" ? "/ruang-teduh" : "/id/ruang-teduh";
  return slug ? `${base}/${slug}` : base;
}

export const copy = {
  en: {
    skip: "Skip to main content",
    navigation: "Primary navigation",
    footerNavigation: "Footer navigation",
    language: "Language",
    menu: "Menu",
    theme: "Dark mode",
    footer: "A fictional yoga and wellness studio concept.",
    placeholder: "This page is part of a fictional studio concept. Classes, bookings, and visits are not available.",
    contactUnavailable: "Contact details and channels are unavailable.",
    hero: {
      title: "Ruang Teduh — A yoga & wellness studio concept",
      description: "Ruang Teduh is a fictional yoga and wellness studio concept exploring a calm, warm, editorial space.",
      eyebrow: "Yoga & wellness studio concept",
      heading: "Find your space to slow down.",
      lead: "Ruang Teduh is a fictional studio concept shaped by soft light, warm materials, and a quieter pace. Explore the ideas behind the space and the kinds of practice it imagines.",
      cta: "View Classes",
      note: "An illustrative concept, not an operating studio.",
      alt: "Illustrative studio interior with soft window light, a yoga mat, a cushion, and a plant.",
      caption: "Illustrative interior study",
    },
    classes: {
      eyebrow: "Class concepts",
      heading: "Class Selection",
      description: "A small, illustrative set of class concepts. Each one is an idea for the studio, not a live offer.",
      imageSlot: "Image placeholder",
      items: [
        { title: "Hatha Yoga", description: "Slow postures and steady breath, with time to find your own pace." },
        { title: "Vinyasa Yoga", description: "Flowing movement guided by the breath, one transition at a time." },
        { title: "Yin Yoga", description: "Longer holds and quieter moments, making room to soften." },
      ],
    },
    firstExperience: {
      heading: "Your First Experience",
      description: "Start by exploring the styles above to see how each one approaches movement and breath. Visit How to Join for information about classes and visits.",
    },
    homeFaq: {
      classDifferences: {
        question: "How are Hatha, Vinyasa, and Yin different?",
        answer: "Hatha focuses on steady movement and attention to posture. Vinyasa flows with the breath. Yin is quieter, with postures held longer.",
      },
      availability: "Can I book a class or visit the studio?",
    },
    homeContact: {
      description: "On a real studio's site, this button opens the studio's WhatsApp. It is intentionally disabled in this sample.",
      whatsappLabel: "Chat on WhatsApp",
      classesLink: "Explore Classes",
    },
    about: {
      eyebrow: "About the concept",
      lead: "Ruang Teduh is a fictional yoga and wellness studio concept shaped by soft light, warm materials, and a quieter pace.",
      body: "It is an exploration of how a welcoming studio space might feel, not an operating business. The class concepts on this site are illustrative ideas for that space.",
    },
    howToJoin: {
      eyebrow: "Joining the concept",
      lead: "Ruang Teduh is a fictional studio concept. There are no live classes, memberships, or registration to complete.",
      body: "Explore the class concepts to see how Hatha, Vinyasa, and Yin each approach movement and breath. Booking, visits, and contact channels are not available in this concept.",
      cta: "Explore Classes",
    },
    contact: {
      eyebrow: "Contact details",
      body: "Ruang Teduh is an illustrative studio concept, not an operating business. No phone number, email address, or messaging channel is available.",
    },
  },
  id: {
    skip: "Lewati ke konten utama",
    navigation: "Navigasi utama",
    footerNavigation: "Navigasi footer",
    language: "Bahasa",
    menu: "Menu",
    theme: "Tema gelap",
    footer: "Konsep studio yoga dan wellness fiktif.",
    placeholder: "Halaman ini bagian dari konsep studio fiktif. Kelas, pemesanan, dan kunjungan tidak tersedia.",
    contactUnavailable: "Detail dan kanal kontak tidak tersedia.",
    hero: {
      title: "Ruang Teduh — Konsep studio yoga & wellness",
      description: "Ruang Teduh adalah konsep studio yoga dan wellness fiktif yang mengeksplorasi ruang yang tenang, hangat, dan editorial.",
      eyebrow: "Konsep studio yoga & wellness",
      heading: "Temukan ruang untuk memperlambat langkah.",
      lead: "Ruang Teduh adalah konsep studio fiktif yang dibentuk oleh cahaya lembut, material hangat, dan ritme yang lebih tenang. Jelajahi gagasan di balik ruang ini dan jenis latihan yang dibayangkannya.",
      cta: "Lihat Kelas",
      note: "Sebuah konsep ilustratif, bukan studio yang beroperasi.",
      alt: "Ilustrasi interior studio dengan cahaya jendela lembut, matras yoga, bantal, dan tanaman.",
      caption: "Studi interior ilustratif",
    },
    classes: {
      eyebrow: "Konsep kelas",
      heading: "Pilihan Kelas",
      description: "Sejumlah kecil konsep kelas ilustratif. Masing-masing adalah gagasan untuk studio ini, bukan penawaran yang berjalan.",
      imageSlot: "Slot gambar",
      items: [
        { title: "Hatha Yoga", description: "Postur perlahan dan napas yang stabil, dengan waktu untuk menemukan ritme Anda sendiri." },
        { title: "Vinyasa Yoga", description: "Gerakan mengalir yang mengikuti napas, satu perpindahan demi satu perpindahan." },
        { title: "Yin Yoga", description: "Tahanan lebih lama dan momen yang lebih tenang, memberi ruang untuk melunak." },
      ],
    },
    firstExperience: {
      heading: "Pengalaman Pertama",
      description: "Mulailah dengan mengenal pilihan kelas di atas dan cara masing-masing memadukan gerak dan napas. Buka Cara Bergabung untuk mengetahui status kelas dan kunjungan.",
    },
    homeFaq: {
      classDifferences: {
        question: "Apa bedanya Hatha, Vinyasa, dan Yin?",
        answer: "Hatha berfokus pada gerakan yang mantap dan perhatian pada postur. Vinyasa mengalirkan gerak mengikuti napas. Yin lebih tenang, dengan postur yang ditahan lebih lama.",
      },
      availability: "Bisakah saya memesan kelas atau mengunjungi studio?",
    },
    homeContact: {
      description: "Di situs studio sungguhan, tombol ini membuka WhatsApp studio. Di contoh ini sengaja dinonaktifkan.",
      whatsappLabel: "Chat via WhatsApp",
      classesLink: "Jelajahi Kelas",
    },
    about: {
      eyebrow: "Tentang konsep",
      lead: "Ruang Teduh adalah konsep studio yoga dan wellness fiktif yang dibentuk oleh cahaya lembut, material hangat, dan ritme yang lebih tenang.",
      body: "Ini adalah eksplorasi tentang bagaimana sebuah ruang studio yang ramah dapat terasa, bukan bisnis yang beroperasi. Konsep kelas di situs ini adalah gagasan ilustratif untuk ruang tersebut.",
    },
    howToJoin: {
      eyebrow: "Bergabung dalam konsep",
      lead: "Ruang Teduh adalah konsep studio fiktif. Tidak ada kelas yang berjalan, keanggotaan, atau pendaftaran yang perlu diselesaikan.",
      body: "Jelajahi konsep kelas untuk melihat bagaimana Hatha, Vinyasa, dan Yin masing-masing mendekati gerak dan napas. Pemesanan, kunjungan, dan kanal kontak tidak tersedia dalam konsep ini.",
      cta: "Jelajahi Kelas",
    },
    contact: {
      eyebrow: "Detail kontak",
      body: "Ruang Teduh adalah konsep studio ilustratif, bukan bisnis yang beroperasi. Tidak ada nomor telepon, alamat email, atau kanal pesan yang tersedia.",
    },
  },
};

export function pageTitle(locale: Locale, slug: PageSlug) {
  return pages.find(page => page.slug === slug)![locale];
}

export function pageMetadata(locale: Locale, slug: PageSlug = "") {
  const text = copy[locale];
  if (slug === "") {
    return { title: text.hero.title, description: text.hero.description };
  }

  const description = {
    classes: text.classes.description,
    about: text.about.lead,
    "how-to-join": text.howToJoin.lead,
    contact: text.contactUnavailable,
  }[slug];

  return {
    title: `${pageTitle(locale, slug)} — Ruang Teduh`,
    description,
  };
}
