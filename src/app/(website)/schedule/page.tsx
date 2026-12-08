import type { Metadata } from 'next';
import { weeklySchedule } from '@/content/schedule';
import { CtaSection } from '@/components/sections/cta-section';
import { PageHero } from '@/components/sections/page-hero';
import { Container } from '@/components/ui/container';
import { EmptyState } from '@/components/ui/empty-state';

export const metadata: Metadata = {
  title: 'Jadwal',
  description:
    'Jadwal mingguan contoh Nadi Yoga Studio, disusun sebagai informasi publik tanpa pemesanan online.',
  alternates: {
    canonical: '/schedule',
  },
};

export default function SchedulePage() {
  const hasSchedule = weeklySchedule.some((day) => day.entries.length > 0);

  return (
    <>
      <PageHero
        eyebrow="Jadwal"
        title="Ritme mingguan yang mudah dibaca."
        description="Jadwal contoh untuk memperlihatkan bagaimana waktu, kelas, instruktur, dan ruang disusun. Tidak ada pemesanan kelas di demo ini."
      />

      <section className="section-space">
        <Container>
          {hasSchedule ? (
            <div className="grid gap-4 md:grid-cols-2">
              {weeklySchedule.map((day) => (
                <article key={day.day} className="rounded-xl border border-line bg-white p-6">
                  <h2 className="font-display text-xl">{day.day}</h2>
                  {day.entries.length > 0 ? (
                    <ul className="mt-4 divide-y divide-line">
                      {day.entries.map((entry) => (
                        <li
                          key={`${day.day}-${entry.time}-${entry.className}`}
                          className="flex gap-4 py-3 first:pt-0 last:pb-0"
                        >
                          <span className="w-14 shrink-0 font-display text-sm font-semibold text-ink">
                            {entry.time}
                          </span>
                          <div>
                            <p className="font-display text-base font-semibold text-ink">
                              {entry.className}
                            </p>
                            <p className="mt-1 text-sm text-stone">
                              {entry.instructor} · {entry.room} · {entry.duration}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-4 text-sm text-stone-soft">Belum ada jadwal untuk hari ini.</p>
                  )}
                </article>
              ))}
            </div>
          ) : (
            <EmptyState
              title="Jadwal belum tersedia"
              description="Jadwal kelas belum dipublikasikan. Silakan kembali lagi nanti."
            />
          )}

          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-stone-soft">
            Jadwal ini adalah contoh fiktif. Perubahan jadwal, ketersediaan tempat, dan
            konfirmasi kehadiran tidak dikelola oleh sistem pada demo ini.
          </p>
        </Container>
      </section>

      <CtaSection />
    </>
  );
}
