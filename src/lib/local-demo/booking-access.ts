import "server-only";

import { headers } from "next/headers";
import { notFound } from "next/navigation";

export function bookingDemoOrigin() {
  if (process.env.NODE_ENV !== "development" || process.env.TITIS_LOCAL_BOOKING_DEMO !== "1") {
    return null;
  }

  // Next 16.5 sets these from the listening server, not request headers.
  // An unknown or changed listener configuration must leave the demo disabled.
  const port = process.env.PORT;
  const origin = `http://127.0.0.1:${port}`;
  return port && process.env.__NEXT_PRIVATE_ORIGIN === origin ? origin : null;
}

export async function requireBookingDemoPage() {
  const origin = bookingDemoOrigin();
  if (!origin || (await headers()).get("host") !== new URL(origin).host) notFound();
}
