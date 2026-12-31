import "server-only";

import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";

export const bookingPath = "/local-demo/booking";
export const bookingConfirmationCookie = "titis-demo-booking-receipt";
export const bookingBrowserCookie = "titis-demo-booking-browser";
export const bookingConfirmationMaxAge = 60;
export const bookingAttemptHeader = "x-titis-booking-attempt";

const nonceFormat = /^[A-Za-z0-9_-]{43}$/;
export const bookingAttemptFormat = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const receiptFormat = /^v2\.(\d{1,12})\.([A-Za-z0-9_-]{43})\.([A-Za-z0-9_-]{43})$/;

export function bookingConfirmationSecret() {
  const secret = process.env.TITIS_DEMO_BOOKING_RECEIPT_SECRET;
  return secret && /^[a-fA-F0-9]{64}$/.test(secret) ? Buffer.from(secret, "hex") : null;
}

function attemptDigest(attempt: string) {
  return createHash("sha256").update(attempt).digest("base64url");
}

function signReceipt(secret: Buffer, browserNonce: string, expiry: string, digest: string) {
  return createHmac("sha256", secret).update(`titis-booking:v2:${expiry}:${browserNonce}:${digest}`).digest("base64url");
}

export function issueBookingConfirmation(secret: Buffer, existingNonce: string | undefined, attempt: string) {
  const browserNonce = existingNonce && nonceFormat.test(existingNonce)
    ? existingNonce
    : randomBytes(32).toString("base64url");
  const expiry = String(Math.floor(Date.now() / 1000) + bookingConfirmationMaxAge);
  const digest = attemptDigest(attempt);
  return { browserNonce, receipt: `v2.${expiry}.${digest}.${signReceipt(secret, browserNonce, expiry, digest)}` };
}

export function verifyBookingConfirmation(
  receipt: string | undefined,
  browserNonce: string | undefined,
  expectedAttempt?: string,
) {
  const secret = bookingConfirmationSecret();
  if (!secret || !receipt || !browserNonce || !nonceFormat.test(browserNonce)) return false;

  const parsed = receiptFormat.exec(receipt);
  if (!parsed) return false;
  const [, expiry, digest, signature] = parsed;
  if (expectedAttempt !== undefined && digest !== attemptDigest(expectedAttempt)) return false;
  const remaining = Number(expiry) - Math.floor(Date.now() / 1000);
  if (remaining <= 0 || remaining > bookingConfirmationMaxAge) return false;
  const expected = signReceipt(secret, browserNonce, expiry, digest);
  return timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
}
