import { randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { BookingForm } from "@/components/local-demo/booking-form";
import { requireBookingDemoPage } from "@/lib/local-demo/booking-access";
import {
  bookingAttemptHeader,
  bookingBrowserCookie,
  bookingConfirmationCookie,
  bookingPath,
  verifyBookingConfirmation,
} from "@/lib/local-demo/booking-confirmation";
import { demoSessions, formatDemoSession } from "@/lib/local-demo/booking-data";

export default async function LocalBookingPage({
  searchParams,
}: {
  searchParams: Promise<{ new?: string }>;
}) {
  await requireBookingDemoPage();
  const startNew = (await searchParams).new === "1";
  const cookieStore = await cookies();
  const submitted = !startNew && verifyBookingConfirmation(
    cookieStore.get(bookingConfirmationCookie)?.value,
    cookieStore.get(bookingBrowserCookie)?.value,
  );
  const sessions = await demoSessions().catch(() => null);
  const confirmation = (
    <div className="space-y-2">
      <p role="status" className="demo-notice rounded p-3">
        Permintaan simulasi tersimpan. Ini bukan konfirmasi kelas atau jaminan kursi.
      </p>
      <a className="underline" href={`${bookingPath}?new=1`}>Mulai booking baru</a>
    </div>
  );

  return (
    <>
      <header className="space-y-2">
        <p>Functional Demo Lokal · Ruang Teduh</p>
        <h1 className="text-3xl font-semibold">Booking kelas — simulasi</h1>
        <p>Jadwal ini hanya contoh. Isi formulir dengan nama fiktif dan alamat email sintetis.</p>
      </header>
      {submitted && confirmation}
      {sessions === null ? (
        <p role="alert" className="demo-notice rounded p-3">Database demo tidak tersedia saat ini.</p>
      ) : sessions.length === 0 ? (
        <p>Belum ada sesi contoh.</p>
      ) : (
        <>
          <section className="space-y-2" aria-labelledby="sample-schedule">
            <h2 id="sample-schedule" className="text-xl font-semibold">Jadwal contoh</h2>
            <p>Zona waktu studio: <span>{sessions[0].timezone}</span></p>
            <ul className="list-disc space-y-1 ps-5">
              {sessions.map((session) => (
                <li key={session.id}>
                  {session.class_name} — <time dateTime={session.starts_at.toISOString()}>
                    {formatDemoSession(session.starts_at, session.timezone)}
                  </time>
                </li>
              ))}
            </ul>
          </section>
          {!submitted && (
            <BookingForm
              attemptHeader={bookingAttemptHeader}
              bookingPath={bookingPath}
              confirmation={confirmation}
              idempotencyKey={randomUUID()}
              sessions={sessions.map((session) => ({
                id: session.id,
                label: `${session.class_name} — ${formatDemoSession(session.starts_at, session.timezone)}`,
              }))}
            />
          )}
        </>
      )}
    </>
  );
}
