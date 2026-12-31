"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";

type FormStatus = "idle" | "sending" | "invalid" | "conflict" | "unknown" | "confirmed";

const formMessage = {
  idle: "",
  sending: "Mengirim permintaan simulasi…",
  invalid: "Periksa sesi contoh, nama fiktif, dan email dengan domain example.test.",
  conflict: "Percobaan ini sudah tersimpan dengan isian yang berbeda.",
  unknown: "Hasil penyimpanan belum dapat dipastikan. Coba lagi dengan isian yang sama.",
  confirmed: "",
} satisfies Record<FormStatus, string>;

export function BookingForm({ attemptHeader, bookingPath, confirmation, idempotencyKey, sessions }: {
  attemptHeader: string;
  bookingPath: string;
  confirmation: ReactNode;
  idempotencyKey: string;
  sessions: { id: string; label: string }[];
}) {
  const [status, setStatus] = useState<FormStatus>("idle");
  const attemptBody = useRef<URLSearchParams | null>(null);
  const inFlight = useRef(false);
  const sending = status === "sending";
  const fieldsLocked = sending || status === "unknown" || status === "conflict";

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (inFlight.current || status === "conflict") return;
    const form = event.currentTarget;
    if (!attemptBody.current) {
      const body = new URLSearchParams();
      new FormData(form).forEach((value, key) => {
        if (typeof value === "string") body.append(key, value);
      });
      attemptBody.current = body;
    }

    inFlight.current = true;
    setStatus("sending");
    try {
      const response = await fetch(form.action, {
        method: "POST",
        headers: { [attemptHeader]: crypto.randomUUID() },
        credentials: "same-origin",
        cache: "no-store",
        body: attemptBody.current,
      });
      if (response.redirected && response.url === form.action && response.status === 204) {
        window.history.replaceState(null, "", bookingPath);
        attemptBody.current = null;
        setStatus("confirmed");
      } else if (!response.redirected && response.status === 400) {
        attemptBody.current = null;
        setStatus("invalid");
      } else {
        setStatus(response.status === 409 ? "conflict" : "unknown");
      }
    } catch {
      setStatus("unknown");
    } finally {
      inFlight.current = false;
    }
  }

  if (status === "confirmed") return confirmation;

  return (
    <form method="post" action={`${bookingPath}/request`} onSubmit={submit}
      aria-busy={sending} className="demo-form grid gap-4 pt-5">
      <input type="hidden" name="idempotencyKey" value={idempotencyKey} />
      <fieldset disabled={fieldsLocked} className="grid gap-4">
        <label className="grid gap-1">
          Sesi contoh
          <select name="sessionId" required defaultValue="" className="demo-input w-full rounded px-3 py-2">
            <option value="" disabled>Pilih sesi contoh</option>
            {sessions.map((session) => (
              <option key={session.id} value={session.id}>{session.label}</option>
            ))}
          </select>
        </label>
        <label className="grid gap-1">
          Nama fiktif
          <input name="name" required maxLength={100} autoComplete="off" className="demo-input rounded px-3 py-2" />
        </label>
        <div className="grid gap-1">
          <label htmlFor="demo-email">Email sintetis</label>
          <input id="demo-email" name="email" type="email" required maxLength={254} autoComplete="off"
            aria-describedby="demo-email-hint" className="demo-input rounded px-3 py-2" />
          <p id="demo-email-hint">Gunakan domain <code>example.test</code>.</p>
        </div>
      </fieldset>
      <p role="status">{formMessage[status]}</p>
      {status === "conflict" ? (
        <a className="underline" href={`${bookingPath}?new=1`}>Mulai booking baru</a>
      ) : (
        <button type="submit" disabled={sending} className="demo-button w-fit px-4 py-2 font-semibold">
          {status === "unknown" ? "Coba lagi" : "Kirim permintaan simulasi"}
        </button>
      )}
    </form>
  );
}
