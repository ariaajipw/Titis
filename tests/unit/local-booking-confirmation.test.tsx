import { DatabaseError } from "pg";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import LocalBookingPage from "@/app/local-demo/booking/page";
import { GET, POST } from "@/app/local-demo/booking/request/route";
import LocalBookingRequestsPage from "@/app/local-demo/owner/requests/page";

const origin = "http://127.0.0.1:3195";
const bookingPath = "/local-demo/booking";
const sessionId = "aabbccdd-0000-4000-8000-000000000001";
const idempotencyKey = "aabbccdd-0000-4000-8000-000000000002";
const attempt = "aabbccdd-0000-4000-8000-000000000003";
const success = "Permintaan simulasi tersimpan.";

const db = vi.hoisted(() => ({ query: vi.fn() }));
const cookie = vi.hoisted(() => ({ get: vi.fn() }));

vi.mock("server-only", () => ({}));
vi.mock("next/headers", () => ({
  headers: async () => new Headers({ host: new URL(origin).host }),
  cookies: async () => cookie,
}));
vi.mock("next/navigation", () => ({
  notFound: () => { throw new Error("Not found"); },
}));
vi.mock("pg", async (importOriginal) => ({
  ...await importOriginal<typeof import("pg")>(),
  Client: class {
    query = db.query;
    async connect() {}
    async end() {}
  },
}));

async function getBooking(url: string) {
  const searchParams = Object.fromEntries(new URL(url).searchParams);
  return renderToStaticMarkup(await LocalBookingPage({ searchParams: Promise.resolve(searchParams) }));
}

function postBooking(accept = "text/plain", marker?: string) {
  const body = new URLSearchParams({ idempotencyKey, sessionId, name: "Peserta Uji", email: "peserta@example.test" });
  const headers = new Headers({ host: new URL(origin).host, origin, accept, "content-length": String(body.toString().length) });
  if (marker) headers.set("x-titis-booking-attempt", marker);
  return POST(new Request(`${origin}${bookingPath}/request`, {
    method: "POST",
    headers,
    body,
  }));
}

function getProof(marker: string) {
  return GET(new Request(`${origin}${bookingPath}/request`, {
    headers: { host: new URL(origin).host, "x-titis-booking-attempt": marker },
  }));
}

function acceptReceipt(response: Response) {
  const received = new Map<string, string>();
  for (const header of response.headers.getSetCookie()) {
    expect(header).toContain("HttpOnly");
    expect(header).toContain("SameSite=strict");
    expect(header).toContain(`Path=${bookingPath}`);
    expect(header).not.toContain("peserta");
    expect(header).not.toContain(idempotencyKey);
    expect(header).not.toContain(attempt);
    const [name, value] = header.split(";")[0].split("=");
    received.set(name, value);
  }
  expect(received.has("titis-demo-booking-receipt")).toBe(true);
  expect(received.has("titis-demo-booking-browser")).toBe(true);
  cookie.get.mockImplementation((key: string) => received.has(key) ? { value: received.get(key) } : undefined);
  return received;
}

describe("local booking confirmation", () => {
  const calls: unknown[][] = [];

  beforeEach(() => {
    vi.stubEnv("NODE_ENV", "development");
    vi.stubEnv("TITIS_LOCAL_BOOKING_DEMO", "1");
    vi.stubEnv("PORT", "3195");
    vi.stubEnv("__NEXT_PRIVATE_ORIGIN", origin);
    vi.stubEnv("TITIS_DEMO_BOOKING_DB_PASSWORD", "test-only");
    vi.stubEnv("TITIS_DEMO_OWNER_DB_PASSWORD", "test-only");
    vi.stubEnv("TITIS_DEMO_BOOKING_RECEIPT_SECRET", "ab".repeat(32));
    cookie.get.mockReset();
    calls.length = 0;
    db.query.mockReset();
    db.query.mockImplementation(async (sql: string, args: unknown[]) => {
      if (sql.includes("titis_demo_private.submit_booking")) {
        calls.push(args);
        return { rows: [{ status: "inserted" }] };
      }
      return { rowCount: 0, rows: [] };
    });
  });

  afterEach(() => {
    vi.unstubAllEnvs();
    vi.useRealTimers();
  });

  it("does not confirm a direct GET with submitted=1", async () => {
    expect(await getBooking(`${origin}${bookingPath}?submitted=1`)).not.toContain(success);
    expect(calls).toHaveLength(0);
  });

  it("does not trust a cookie that the server did not issue", async () => {
    cookie.get.mockReturnValue({ value: "not-issued" });
    expect(await getBooking(`${origin}${bookingPath}`)).not.toContain(success);
    expect(calls).toHaveLength(0);
  });

  it("issues a browser-bound receipt after a valid database outcome and redirects with 303", async () => {
    const response = await postBooking();
    expect(response.status).toBe(303);
    expect(response.headers.get("location")).toBe(`${origin}${bookingPath}`);
    expect(calls).toEqual([[idempotencyKey, sessionId, "Peserta Uji", "peserta@example.test"]]);
    acceptReceipt(response);
    expect(await getBooking(`${origin}${bookingPath}`)).toContain(success);
  });

  it("does not claim failure or emit a receipt when the write outcome is unknown", async () => {
    db.query.mockRejectedValueOnce(new Error("INSERT failed"));
    const response = await postBooking();
    expect(response.status).toBe(503);
    expect(await response.text()).toMatch(/hasil penyimpanan belum dapat dipastikan/i);
    expect(response.headers.get("location")).toBeNull();
    expect(response.headers.get("set-cookie")).toBeNull();
    expect(await getBooking(`${origin}${bookingPath}?submitted=1`)).not.toContain(success);
  });

  it("confirms only the matching attempt after the browser returns an intact receipt", async () => {
    const response = await postBooking("text/plain", attempt);
    expect(response.status).toBe(303);
    expect(response.headers.get("location")).toBe(`${origin}${bookingPath}/request`);
    expect((await getProof(attempt)).status).toBe(200);
    const received = acceptReceipt(response);
    expect((await getProof(sessionId)).status).toBe(200);
    const confirmed = await getProof(attempt);
    expect(confirmed.status).toBe(204);
    expect(confirmed.headers.get("cache-control")).toBe("no-store");
    const signed = received.get("titis-demo-booking-receipt")!;
    received.set("titis-demo-booking-receipt", signed.slice(0, -1) + (signed.endsWith("a") ? "b" : "a"));
    expect((await getProof(attempt)).status).toBe(200);
    expect(calls).toHaveLength(1);
  });

  it("returns a native retry form with the original key and fields after a 503", async () => {
    db.query.mockRejectedValueOnce(new Error("Lost result"));
    const response = await postBooking("text/html");
    expect(response.status).toBe(503);
    expect(response.headers.get("cache-control")).toBe("no-store");
    const html = await response.text();
    expect(html).toContain(`name="idempotencyKey" value="${idempotencyKey}"`);
    expect(html).toContain(`name="sessionId" value="${sessionId}"`);
    expect(html).toContain('name="name" value="Peserta Uji"');
    expect(html).toContain('name="email" value="peserta@example.test"');
  });

  it("returns 409 without a receipt when the same key conflicts with the stored payload", async () => {
    db.query.mockResolvedValueOnce({ rows: [{ status: "key_conflict" }] });
    const response = await postBooking();
    expect(response.status).toBe(409);
    expect(response.headers.get("set-cookie")).toBeNull();
  });

  it("maps a named guest format constraint to 400 without issuing a receipt", async () => {
    const error = new DatabaseError("Invalid guest format", 0, "error");
    error.code = "23514";
    error.constraint = "booking_requests_guest_name_format_check";
    db.query.mockRejectedValueOnce(error);
    const response = await postBooking();
    expect(response.status).toBe(400);
    expect(response.headers.get("set-cookie")).toBeNull();
  });

  it("confirms an already stored retry using the original browser nonce", async () => {
    const nonce = "x".repeat(43);
    cookie.get.mockImplementation((key: string) => key === "titis-demo-booking-browser" ? { value: nonce } : undefined);
    db.query.mockResolvedValueOnce({ rows: [{ status: "already_saved" }] });
    const response = await postBooking();
    expect(response.status).toBe(303);
    expect(acceptReceipt(response).get("titis-demo-booking-browser")).toBe(nonce);
    expect(await getBooking(`${origin}${bookingPath}`)).toContain(success);
  });

  it("keeps confirmation on refresh before expiration, without an additional write", async () => {
    const now = new Date("2030-01-01T00:00:00Z");
    vi.useFakeTimers({ now });
    const response = await postBooking();
    acceptReceipt(response);
    const redirect = response.headers.get("location")!;
    expect(await getBooking(redirect)).toContain(success);
    vi.setSystemTime(now.getTime() + 59_000);
    expect(await getBooking(redirect)).toContain(success);
    vi.setSystemTime(now.getTime() + 60_000);
    expect(await getBooking(redirect)).not.toContain(success);
    expect(calls).toHaveLength(1);
  });

  it("rejects a real receipt in a different browser or after tampering", async () => {
    const receipt = acceptReceipt(await postBooking());
    const originalNonce = receipt.get("titis-demo-booking-browser")!;
    receipt.set("titis-demo-booking-browser", "y".repeat(43));
    expect(await getBooking(`${origin}${bookingPath}`)).not.toContain(success);
    receipt.set("titis-demo-booking-browser", originalNonce);
    const signed = receipt.get("titis-demo-booking-receipt")!;
    receipt.set("titis-demo-booking-receipt", signed.slice(0, -1) + (signed.endsWith("a") ? "b" : "a"));
    expect(await getBooking(`${origin}${bookingPath}`)).not.toContain(success);
  });

  it("fails closed before writing if the receipt secret is missing", async () => {
    vi.stubEnv("TITIS_DEMO_BOOKING_RECEIPT_SECRET", undefined);
    const response = await postBooking();
    expect(response.status).toBe(503);
    expect(response.headers.get("set-cookie")).toBeNull();
    expect(db.query).not.toHaveBeenCalled();
  });

  it("rejects both pages and POST before database access if Next's private origin is missing", async () => {
    vi.stubEnv("__NEXT_PRIVATE_ORIGIN", undefined);
    await expect(getBooking(`${origin}${bookingPath}`)).rejects.toThrow("Not found");
    await expect(LocalBookingRequestsPage()).rejects.toThrow("Not found");
    expect((await postBooking()).status).toBe(404);
    expect((await getProof(attempt)).status).toBe(404);
    expect(db.query).not.toHaveBeenCalled();
  });
});
