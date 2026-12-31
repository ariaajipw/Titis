import { randomUUID } from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { bookingDemoOrigin } from "@/lib/local-demo/booking-access";
import {
  bookingAttemptFormat,
  bookingAttemptHeader,
  bookingBrowserCookie,
  bookingConfirmationCookie,
  bookingConfirmationMaxAge,
  bookingConfirmationSecret,
  bookingPath,
  issueBookingConfirmation,
  verifyBookingConfirmation,
} from "@/lib/local-demo/booking-confirmation";
import { bookingInput, submitBookingRequest } from "@/lib/local-demo/booking-data";

const maxFormBytes = 4_096;
const unknownResult = "Hasil penyimpanan belum dapat dipastikan. Coba lagi dengan isian yang sama.";
const invalidForm = "Periksa pilihan sesi, nama fiktif, dan email dengan domain example.test.";

async function hasMatchingReceipt(attempt: string) {
  const cookieStore = await cookies();
  return verifyBookingConfirmation(
    cookieStore.get(bookingConfirmationCookie)?.value,
    cookieStore.get(bookingBrowserCookie)?.value,
    attempt,
  );
}

export async function GET(request: Request) {
  const origin = bookingDemoOrigin();
  const attempt = request.headers.get(bookingAttemptHeader);
  if (!origin || request.headers.get("host") !== new URL(origin).host || !attempt || !bookingAttemptFormat.test(attempt)) {
    return new Response(null, { status: 404 });
  }

  // A redirected POST is only confirmed if the browser actually sends back its signed receipt.
  return new Response(null, {
    status: await hasMatchingReceipt(attempt) ? 204 : 200,
    headers: { "Cache-Control": "no-store" },
  });
}

function retryResponse(request: Request, fields: URLSearchParams, message: string) {
  const headers = { "Cache-Control": "no-store" };
  if (!request.headers.get("accept")?.includes("text/html")) {
    return new Response(message, { status: 503, headers });
  }

  const inputs = Array.from(fields, ([name, value]) =>
    `<input type="hidden" name="${name}" value="${value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")}">`,
  ).join("");
  return new Response(
    `<!doctype html><html lang="id"><meta charset="utf-8"><title>Booking simulasi</title><main>` +
    `<h1>Booking simulasi</h1><p>${message}</p>` +
    `<form method="post" action="${bookingPath}/request">${inputs}<button>Coba lagi</button></form></main></html>`,
    { status: 503, headers: { ...headers, "Content-Type": "text/html; charset=utf-8" } },
  );
}

export async function POST(request: Request) {
  const origin = bookingDemoOrigin();
  if (!origin || request.headers.get("host") !== new URL(origin).host) {
    return new Response(null, { status: 404 });
  }
  if (request.headers.get("origin") !== origin) {
    return new Response("Kirim permintaan dari halaman demo lokal.", { status: 403 });
  }
  if (request.headers.get("content-type")?.split(";")[0] !== "application/x-www-form-urlencoded") {
    return new Response("Format formulir tidak didukung.", { status: 415 });
  }
  const length = Number(request.headers.get("content-length"));
  if (!Number.isSafeInteger(length) || length < 1) {
    return new Response("Formulir kosong atau tidak valid.", { status: 400 });
  }
  if (length > maxFormBytes) {
    return new Response("Formulir terlalu besar.", { status: 413 });
  }
  const form = new URLSearchParams(await request.text());
  const fields = ["idempotencyKey", "sessionId", "name", "email"] as const;
  const valid = bookingInput.safeParse(Object.fromEntries(form));
  const attempt = request.headers.get(bookingAttemptHeader);
  if (form.size !== fields.length || fields.some((field) => form.getAll(field).length !== 1) || !valid.success) {
    return new Response(invalidForm, { status: 400 });
  }
  if (attempt !== null && !bookingAttemptFormat.test(attempt)) {
    return new Response("Penanda percobaan tidak valid.", { status: 400 });
  }

  const secret = bookingConfirmationSecret();
  if (!secret) {
    return retryResponse(request, form, "Demo belum siap menyimpan. Coba lagi dengan isian yang sama.");
  }

  const existingNonce = (await cookies()).get(bookingBrowserCookie)?.value;
  try {
    const status = await submitBookingRequest(valid.data);
    if (status === "invalid_session") {
      return new Response("Sesi contoh tidak ditemukan.", { status: 400 });
    }
    if (status === "invalid_guest") {
      return new Response(invalidForm, { status: 400 });
    }
    if (status === "key_conflict") {
      return new Response("Percobaan ini sudah tersimpan dengan isian yang berbeda.", { status: 409 });
    }
  } catch {
    return retryResponse(request, form, unknownResult);
  }

  const confirmation = issueBookingConfirmation(secret, existingNonce, attempt ?? randomUUID());
  const response = NextResponse.redirect(new URL(attempt ? `${bookingPath}/request` : bookingPath, origin), 303);
  response.headers.set("Cache-Control", "no-store");
  const cookieScope = {
    httpOnly: true,
    sameSite: "strict" as const,
    path: bookingPath,
  };
  response.cookies.set(bookingBrowserCookie, confirmation.browserNonce, cookieScope);
  response.cookies.set(bookingConfirmationCookie, confirmation.receipt, {
    ...cookieScope,
    maxAge: bookingConfirmationMaxAge,
  });
  return response;
}
