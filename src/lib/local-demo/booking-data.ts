import "server-only";

import { Client, DatabaseError } from "pg";
import { z } from "zod";

const roles = {
  booking: { user: "titis_demo_booking", password: "TITIS_DEMO_BOOKING_DB_PASSWORD" },
  owner: { user: "titis_demo_owner", password: "TITIS_DEMO_OWNER_DB_PASSWORD" },
} as const;

async function query<Row extends Record<string, unknown>>(
  role: keyof typeof roles,
  sql: string,
  values: string[] = [],
) {
  const { user, password: passwordSetting } = roles[role];
  const password = process.env[passwordSetting];
  if (!password) throw new Error("Kredensial database demo belum tersedia.");

  const client = new Client({
    host: "127.0.0.1",
    port: 54322,
    database: "postgres",
    user,
    password,
    ssl: false,
    connectionTimeoutMillis: 2_000,
    statement_timeout: 3_000,
  });
  try {
    await client.connect();
    return await client.query<Row>(sql, values);
  } finally {
    await client.end();
  }
}

export const bookingInput = z.object({
  idempotencyKey: z.uuid(),
  sessionId: z.uuid(),
  name: z.string().trim().min(1).max(100).regex(/^[\p{L}\p{M}][\p{L}\p{M} .'’-]*$/u),
  email: z.string().trim().toLowerCase().max(254).pipe(z.email().endsWith("@example.test")),
});

type Session = {
  id: string;
  class_name: string;
  starts_at: Date;
  timezone: string;
};

type BookingRequest = Omit<Session, "id"> & {
  id: string;
  guest_name: string;
  guest_email: string;
};

export async function demoSessions() {
  const { rows } = await query<Session>("booking", `
    select s.id, c.name as class_name, s.starts_at, studio.timezone
    from public.class_sessions s
    join public.class_types c on c.id = s.class_type_id
    join public.studios studio on studio.id = c.studio_id
    order by s.starts_at, s.id
  `);
  return rows;
}

export async function submitBookingRequest(input: z.infer<typeof bookingInput>) {
  try {
    const { rows } = await query<{ status: string }>("booking", `
      select titis_demo_private.submit_booking($1, $2, $3, $4) as status
    `, [input.idempotencyKey, input.sessionId, input.name, input.email]);
    const status = rows[0]?.status;
    if (status === "inserted" || status === "already_saved" || status === "invalid_session" || status === "key_conflict") {
      return status;
    }
    throw new Error("Hasil penyimpanan demo tidak dapat diverifikasi.");
  } catch (error) {
    if (error instanceof DatabaseError && error.code === "23514" &&
      (error.constraint === "booking_requests_guest_name_format_check" ||
        error.constraint === "booking_requests_guest_email_format_check")) {
      return "invalid_guest";
    }
    throw error;
  }
}

export async function demoBookingRequests() {
  const { rows } = await query<BookingRequest>("owner", `
    select r.id, r.guest_name, r.guest_email, c.name as class_name, s.starts_at, studio.timezone
    from public.booking_requests r
    join public.class_sessions s on s.id = r.session_id
    join public.class_types c on c.id = s.class_type_id
    join public.studios studio on studio.id = c.studio_id
    order by r.created_at desc, r.id
  `);
  return rows;
}

export function formatDemoSession(startsAt: Date, timeZone: string) {
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone,
  }).format(startsAt);
}
