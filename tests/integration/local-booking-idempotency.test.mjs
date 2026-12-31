import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { setTimeout as delay } from "node:timers/promises";
import { test } from "node:test";
import { Client } from "pg";

const port = Number(process.env.TITIS_DISPOSABLE_DB_PORT);
const bookingPassword = process.env.TITIS_DEMO_BOOKING_DB_PASSWORD;
const ownerPassword = process.env.TITIS_DEMO_OWNER_DB_PASSWORD;

function connect(user, password) {
  return new Client({ host: "127.0.0.1", port, database: "postgres", user, password });
}

function submit(client, key, session, email, name = "Peserta Uji") {
  return client.query({
    text: "select titis_demo_private.submit_booking($1, $2, $3, $4) as status",
    values: [key, session, name, email],
  }).then(({ rows }) => rows[0].status);
}

async function countRequests(owner, email) {
  const { rows } = await owner.query({
    text: "select count(id)::integer as count from public.booking_requests where guest_email = $1",
    values: [email],
  });
  return rows[0].count;
}

test("local Booking idempotency and effective privileges in disposable Supabase", async (t) => {
  assert(Number.isInteger(port) && port > 0 && port <= 65535 && port !== 54322, "Set a disposable loopback port other than 54322");
  assert(bookingPassword && ownerPassword, "Provision both disposable runtime roles first");
  const booking = connect("titis_demo_booking", bookingPassword);
  const concurrentBooking = connect("titis_demo_booking", bookingPassword);
  const owner = connect("titis_demo_owner", ownerPassword);
  t.after(async () => {
    await Promise.all([booking.end(), concurrentBooking.end(), owner.end()]);
  });
  await Promise.all([booking.connect(), concurrentBooking.connect(), owner.connect()]);

  const { rows: sessions } = await booking.query("select id from public.class_sessions order by starts_at");
  assert.equal(sessions.length, 3, "Expected the three seeded Ruang Teduh sessions");
  const session = sessions[0].id;
  const email = `idem-${randomUUID()}@example.test`;
  const key = randomUUID();

  await t.test("only Booking can call the function and cannot read or insert requests directly", async () => {
    const { rows: [functionRole] } = await booking.query(`
      select r.rolname, r.rolcanlogin, r.rolsuper, r.rolbypassrls, p.prosecdef,
             has_schema_privilege(r.rolname, 'titis_demo_private', 'CREATE') as can_create
      from pg_proc p join pg_roles r on r.oid = p.proowner
      where p.oid = 'titis_demo_private.submit_booking(uuid,uuid,text,text)'::regprocedure
    `);
    assert.deepEqual(functionRole, {
      rolname: "titis_demo_booking_executor",
      rolcanlogin: false,
      rolsuper: false,
      rolbypassrls: false,
      prosecdef: true,
      can_create: false,
    });
    const { rows: [security] } = await booking.query(`
      select row_security_active('public.booking_requests') as rls,
             has_any_column_privilege(current_user, 'public.booking_requests', 'SELECT') as booking_select,
             has_any_column_privilege(current_user, 'public.booking_requests', 'INSERT') as booking_insert,
             has_function_privilege(current_user, 'titis_demo_private.submit_booking(uuid,uuid,text,text)', 'EXECUTE') as booking_exec,
             pg_has_role(current_user, 'titis_demo_booking_executor', 'MEMBER') as booking_is_executor,
             exists (
               select from (values ('anon'), ('authenticated'), ('service_role'), ('titis_demo_owner')) as role(name)
               where has_function_privilege(role.name, 'titis_demo_private.submit_booking(uuid,uuid,text,text)', 'EXECUTE')
             ) as other_exec
    `);
    assert.deepEqual(security, {
      rls: true, booking_select: false, booking_insert: false, booking_exec: true,
      booking_is_executor: false, other_exec: false,
    });
    await assert.rejects(booking.query("select id from public.booking_requests"), { code: "42501" });
    await assert.rejects(booking.query({
      text: "insert into public.booking_requests (session_id, guest_name, guest_email) values ($1, $2, $3)",
      values: [session, "Peserta Uji", email],
    }), { code: "42501" });
    await assert.rejects(submit(owner, key, session, email), { code: "42501" });
  });

  await t.test("overlapping submits serialize and expose the confirmed outcome to the retry", async () => {
    const { rows: [{ pid }] } = await concurrentBooking.query("select pg_backend_pid() as pid");
    const { rows: [{ pid: firstPid }] } = await booking.query("select pg_backend_pid() as pid");
    await booking.query("begin isolation level read committed");
    let overlapping;
    try {
      assert.equal(await submit(booking, key, session, email), "inserted");
      overlapping = submit(concurrentBooking, key, session, email);
      const blockedByFirst = async () => {
        const { rows: [{ waiting }] } = await owner.query({
          text: "select $1 = any(pg_blocking_pids($2)) as waiting",
          values: [firstPid, pid],
        });
        return waiting;
      };
      let waiting = await blockedByFirst();
      for (let attempt = 0; !waiting && attempt < 40; attempt++) {
        await delay(20);
        waiting = await blockedByFirst();
      }
      assert(waiting, "The duplicate transaction should wait for the original uncommitted INSERT");
      await booking.query("commit");
      assert.equal(await overlapping, "already_saved");
    } finally {
      await booking.query("rollback");
      await overlapping?.catch(() => {});
    }
    assert.equal(await countRequests(owner, email), 1);
  });

  await t.test("same key with a changed payload conflicts; a different key creates a new request", async () => {
    assert.equal(await submit(booking, key, session, email, "Peserta Lain"), "key_conflict");
    assert.equal(await submit(booking, key, sessions[1].id, email), "key_conflict");
    assert.equal(await submit(booking, key, randomUUID(), email), "key_conflict");
    assert.equal(await countRequests(owner, email), 1);
    assert.equal(await submit(booking, randomUUID(), session, email), "inserted");
    assert.equal(await countRequests(owner, email), 2);
  });

  await t.test("unknown sessions and null keys cannot create requests", async () => {
    assert.equal(await submit(booking, randomUUID(), randomUUID(), email), "invalid_session");
    await assert.rejects(submit(booking, null, session, email), { code: "22004" });
    assert.equal(await countRequests(owner, email), 2);
  });

  await t.test("only accepts normalized name and email formats", async () => {
    const validEmail = `qa.o'neal+${randomUUID()}@example.test`;
    const validName = "A\u0301yu O’Neil-J. \u{10400}";
    assert.equal(await submit(booking, randomUUID(), session, validEmail, validName), "inserted");
    assert.equal(await countRequests(owner, validEmail), 1);

    for (const name of ["7 Peserta", "Peserta / Uji", "Peserta\tUji", "\u{10400}".repeat(51)]) {
      await assert.rejects(submit(booking, randomUUID(), session, validEmail, name), {
        code: "23514",
        constraint: "booking_requests_guest_name_format_check",
      });
    }
    for (const invalidEmail of [".tamu@example.test", "tamu..uji@example.test", "tamu'@example.test", "tamu/qa@example.test"]) {
      await assert.rejects(submit(booking, randomUUID(), session, invalidEmail), {
        code: "23514",
        constraint: "booking_requests_guest_email_format_check",
      });
      assert.equal(await countRequests(owner, invalidEmail), 0);
    }
    assert.equal(await countRequests(owner, validEmail), 1);
  });

  await t.test("a real session belonging to a second studio cannot create a Booking request", async () => {
    const adminPassword = process.env.TITIS_DISPOSABLE_DB_ADMIN_PASSWORD;
    assert(adminPassword, "Provision a disposable fixture admin");
    const admin = connect("postgres", adminPassword);
    await admin.connect();
    const otherStudio = randomUUID();
    const otherClass = randomUUID();
    const otherSession = randomUUID();
    const unusedKey = randomUUID();
    try {
      await admin.query({
        text: "insert into public.studios (id, slug, name, timezone) values ($1, $2, 'Studio Uji', 'Asia/Jakarta')",
        values: [otherStudio, `fixture-${otherStudio}`],
      });
      await admin.query("insert into public.class_types (id, studio_id, name) values ($1, $2, 'Kelas Uji')", [otherClass, otherStudio]);
      await admin.query("insert into public.class_sessions (id, class_type_id, starts_at) values ($1, $2, now())", [otherSession, otherClass]);
      assert.equal((await booking.query("select id from public.class_sessions where id = $1", [otherSession])).rowCount, 0);
      assert.equal(await submit(booking, unusedKey, otherSession, email), "invalid_session");
      assert.equal(await submit(booking, key, otherSession, email), "key_conflict");
      assert.equal((await admin.query(
        "select id from public.booking_requests where session_id = $1 or idempotency_key = $2",
        [otherSession, unusedKey],
      )).rowCount, 0);
    } finally {
      try {
        await admin.query("delete from public.booking_requests where session_id = $1 or idempotency_key = $2", [otherSession, unusedKey]);
        await admin.query("delete from public.class_sessions where id = $1", [otherSession]);
        await admin.query("delete from public.class_types where id = $1", [otherClass]);
        await admin.query("delete from public.studios where id = $1", [otherStudio]);
      } finally {
        await admin.end();
      }
    }
  });
});
