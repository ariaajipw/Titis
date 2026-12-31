import { requireBookingDemoPage } from "@/lib/local-demo/booking-access";
import { demoBookingRequests, formatDemoSession } from "@/lib/local-demo/booking-data";

export default async function LocalBookingRequestsPage() {
  await requireBookingDemoPage();
  const requests = await demoBookingRequests().catch(() => null);

  return (
    <>
      <header className="space-y-2">
        <p>Functional Demo Lokal · Ruang Teduh</p>
        <h1 className="text-3xl font-semibold">Daftar permintaan — demo lokal</h1>
        <p>Daftar baca-saja untuk demonstrasi kepada Owner. Siapa pun yang bisa menjangkau demo lokal ini dapat melihat data sintetis di bawah.</p>
      </header>
      {requests === null ? (
        <p role="alert">Database demo tidak tersedia saat ini.</p>
      ) : requests.length === 0 ? (
        <p>Belum ada permintaan simulasi yang tersimpan.</p>
      ) : (
        <ul className="divide-y border-y">
          {requests.map((request) => (
            <li key={request.id} className="space-y-1 py-3">
              <p className="font-semibold">{request.class_name}</p>
              <p><time dateTime={request.starts_at.toISOString()}>
                {formatDemoSession(request.starts_at, request.timezone)}
              </time> ({request.timezone})</p>
              <p>{request.guest_name} · <span className="break-all">{request.guest_email}</span></p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
