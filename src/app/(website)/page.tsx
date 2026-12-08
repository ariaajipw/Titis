import type { Metadata } from 'next';
import { classes } from '@/content/classes';
import { facilities, spaceRental } from '@/content/facilities';
import { instructors } from '@/content/instructors';
import { weeklySchedule } from '@/content/schedule';
import { ButtonLink } from '@/components/ui/button-link';
import { ClassCard } from '@/components/ui/class-card';
import { Container } from '@/components/ui/container';
import { InstructorCard } from '@/components/ui/instructor-card';
import { SectionHeading } from '@/components/ui/section-heading';
import { CtaSection } from '@/components/sections/cta-section';

export const metadata: Metadata = {
  title: 'Beranda',
  description:
    'Demo company profile TITIS Core untuk studio yoga fiktif: kelas, jadwal, instruktur, fasilitas, dan kontak dalam satu website publik.',
  alternates: {
    canonical: '/',
  },
};

const demoPillars = [
  {
    title: 'Struktur halaman',
    description:
      'Beranda, tentang, kelas, jadwal, instruktur, fasilitas, dan kontak tersusun sebagai halaman publik yang dapat dibuka langsung.',
  },
  {
    title: 'Konten statis',
    description:
      'Konten berasal dari konfigurasi TypeScript di src/content. Tidak ada CMS atau database konten pada demo ini.',
  },
  {
    title: 'Batas yang jelas',
    description:
      'Modul operasional belum dipilih. Demo tidak menampilkan pendaftaran, pembayaran, atau area privat.',
  },
];

export default function HomePage() {
  const featuredClasses = classes.slice(0, 3);
  const featuredInstructors = instructors.slice(0, 3);
  const schedulePreview = weeklySchedule.slice(0, 3);
  const featuredFacilities = facilities.slice(0, 2);

  return (
    <>
      <section className="on-dark relative overflow-hidden bg-ink text-mist">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 size-72 rounded-full bg-accent/10 blur-3xl"
        />
        <Container className="relative grid gap-12 py-20 sm:py-28 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Demo company profile · TITIS Core
            </p>
            <h1 className="mt-5 max-w-3xl text-[clamp(2.75rem,7vw,5.5rem)] leading-[0.95] tracking-[-0.045em] text-paper">
              Ruang latihan yang tenang, untuk tubuh yang siap bergerak
              <span aria-hidden="true" className="text-accent">
                .
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-mist-soft sm:text-xl">
              Nadi Yoga Studio adalah contoh company profile untuk memperlihatkan bagaimana
              TITIS Core menyusun identitas, kelas, jadwal, instruktur, fasilitas, dan kontak
              dalam satu website publik.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/schedule" variant="primary">
                Lihat jadwal
              </ButtonLink>
              <ButtonLink href="/about" variant="dark">
                Kenali studio
              </ButtonLink>
            </div>
            <p className="mt-6 text-sm text-mist-soft">
              Konten fiktif. Tidak ada pendaftaran atau pembayaran di demo ini.
            </p>
          </div>

          <div className="rounded-xl border border-line-dark bg-white/[0.04] p-6">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Jadwal contoh
            </p>
            <ul className="mt-4 divide-y divide-line-dark">
              {schedulePreview.map((day) => (
                <li key={day.day} className="py-3 first:pt-0 last:pb-0">
                  <p className="font-display text-sm font-semibold text-paper">{day.day}</p>
                  <p className="mt-1 text-sm text-mist-soft">
                    {day.entries[0]?.time} · {day.entries[0]?.className}
                  </p>
                </li>
              ))}
            </ul>
            <ButtonLink href="/schedule" variant="dark" className="mt-5 w-full">
              Jadwal lengkap
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section className="section-space">
        <Container>
          <SectionHeading
            eyebrow="Tentang demo"
            title="Company profile yang utuh, tanpa fitur operasional yang dipaksakan."
            description="Demo ini hanya menampilkan TITIS Core. Modul operasional belum dipilih, sehingga tidak ada pendaftaran, pembayaran, atau area privat."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {demoPillars.map((pillar) => (
              <article key={pillar.title} className="rounded-xl border border-line bg-white p-6">
                <h3 className="text-xl">{pillar.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-stone">{pillar.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="section-space border-y border-line bg-white/50">
        <Container>
          <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow="Kelas"
              title="Latihan yang punya arah."
              description="Contoh katalog kelas dengan level, durasi, dan fokus yang jelas."
            />
            <ButtonLink href="/classes" variant="secondary">
              Semua kelas
            </ButtonLink>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {featuredClasses.map((yogaClass) => (
              <ClassCard key={yogaClass.slug} yogaClass={yogaClass} />
            ))}
          </div>
        </Container>
      </section>

      <section className="section-space">
        <Container>
          <SectionHeading
            eyebrow="Jadwal"
            title="Ritme mingguan yang mudah dibaca."
            description="Jadwal contoh untuk memperlihatkan bagaimana informasi waktu, kelas, dan instruktur disusun."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {schedulePreview.map((day) => (
              <article key={day.day} className="rounded-xl border border-line bg-white p-6">
                <h3 className="font-display text-xl">{day.day}</h3>
                <ul className="mt-4 divide-y divide-line">
                  {day.entries.map((entry) => (
                    <li key={`${day.day}-${entry.time}-${entry.className}`} className="py-3 first:pt-0 last:pb-0">
                      <p className="font-display text-sm font-semibold text-ink">{entry.time}</p>
                      <p className="mt-1 text-sm text-stone">{entry.className}</p>
                      <p className="mt-1 text-xs text-stone-soft">
                        {entry.instructor} · {entry.duration}
                      </p>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div className="mt-8">
            <ButtonLink href="/schedule" variant="secondary">
              Lihat jadwal lengkap
            </ButtonLink>
          </div>
        </Container>
      </section>

      <section className="section-space border-y border-line bg-white/50">
        <Container>
          <SectionHeading
            eyebrow="Instruktur"
            title="Guru yang menemani, bukan sekadar memandu."
            description="Profil singkat untuk memperlihatkan bagaimana katalog instruktur dapat ditampilkan tanpa foto stok yang menyesatkan."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {featuredInstructors.map((instructor) => (
              <InstructorCard key={instructor.slug} instructor={instructor} />
            ))}
          </div>
        </Container>
      </section>

      <section className="section-space">
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeading
              eyebrow="Fasilitas"
              title="Ruang yang mendukung latihan."
              description="Informasi fasilitas disampaikan sebagai konten publik, bukan sebagai sistem reservasi."
            />
            <ul className="mt-8 space-y-5">
              {featuredFacilities.map((facility) => (
                <li key={facility.name} className="border-l-2 border-accent pl-4">
                  <h3 className="text-lg">{facility.name}</h3>
                  <p className="mt-1 text-base leading-relaxed text-stone">
                    {facility.description}
                  </p>
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <ButtonLink href="/facilities" variant="secondary">
                Lihat fasilitas
              </ButtonLink>
            </div>
          </div>

          <div className="on-dark rounded-xl bg-ink p-8 text-mist">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-accent">
              Space rental
            </p>
            <h3 className="mt-3 text-2xl text-paper">{spaceRental.title}</h3>
            <p className="mt-3 text-base leading-relaxed text-mist-soft">
              {spaceRental.description}
            </p>
            <p className="mt-5 text-sm leading-relaxed text-mist-soft">{spaceRental.note}</p>
            <ButtonLink href="/contact" variant="dark" className="mt-6">
              Tanyakan ketersediaan
            </ButtonLink>
          </div>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
