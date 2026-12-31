import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test } from "node:test";
import { chromium, expect } from "@playwright/test";
import { Client } from "pg";

const bookingPath = "/local-demo/booking";
const success = "Permintaan simulasi tersimpan.";
const uncertain = "Hasil penyimpanan belum dapat dipastikan.";

async function forwardBookingPost(request) {
  return fetch(request.url(), {
    method: "POST",
    headers: await request.allHeaders(),
    body: request.postData(),
    redirect: "manual",
  });
}

test("parallel HTTP POSTs and in-page retries against a disposable Booking demo", async (t) => {
  const port = Number(process.env.TITIS_DISPOSABLE_DB_PORT);
  assert(Number.isInteger(port) && port > 0 && port <= 65535 && port !== 54322, "Use a disposable DB port");
  const origin = process.env.TITIS_DISPOSABLE_DEMO_ORIGIN;
  assert.match(origin ?? "", /^http:\/\/127\.0\.0\.1:\d+$/);
  const bookingUrl = origin + bookingPath;
  const password = process.env.TITIS_DEMO_OWNER_DB_PASSWORD;
  assert(password, "Provision the disposable read-only role");
  const owner = new Client({
    host: "127.0.0.1", port, user: "titis_demo_owner", database: "postgres", password,
  });
  await owner.connect();
  t.after(() => owner.end());
  const browser = await chromium.launch();
  t.after(() => browser.close());

  async function count(email) {
    const { rows } = await owner.query({
      text: "select count(id)::integer as count from public.booking_requests where guest_email = $1",
      values: [email],
    });
    return rows[0].count;
  }

  const { rows: [session] } = await owner.query("select id from public.class_sessions order by starts_at limit 1");

  await t.test("same key across parallel POSTs saves once; changed payload conflicts", async () => {
    const key = randomUUID();
    const email = `http-${randomUUID()}@example.test`;
    const post = (givenKey, name) => fetch(`${bookingUrl}/request`, {
      method: "POST",
      headers: { Origin: origin },
      redirect: "manual",
      body: new URLSearchParams({ idempotencyKey: givenKey, sessionId: session.id, name, email }),
    });
    const both = await Promise.all([post(key, "Peserta Uji"), post(key, "Peserta Uji")]);
    assert.deepEqual(both.map((response) => response.status), [303, 303]);
    assert.equal(await count(email), 1);
    const conflicting = await post(key, "Peserta Lain");
    assert.equal(conflicting.status, 409);
    assert.equal(conflicting.headers.get("set-cookie"), null);
    assert.equal(await count(email), 1);
    assert.equal((await post(randomUUID(), "Peserta Uji")).status, 303);
    assert.equal(await count(email), 2);
  });

  await t.test("HTTP accepts a normalized synthetic payload and rejects invalid name and email formats", async () => {
    const email = `qa.o'neal+${randomUUID()}@example.test`;
    const post = (name, guestEmail) => fetch(`${bookingUrl}/request`, {
      method: "POST",
      headers: { Origin: origin },
      redirect: "manual",
      body: new URLSearchParams({ idempotencyKey: randomUUID(), sessionId: session.id, name, email: guestEmail }),
    });
    assert.equal((await post(" A\u0301yu O’Neil-J. \u{10400} ", ` ${email.toUpperCase()} `)).status, 303);
    for (const name of ["7 Peserta", "Peserta / Uji", "Peserta\tUji", "\u{10400}".repeat(51)]) {
      assert.equal((await post(name, email)).status, 400);
    }
    for (const invalidEmail of [".tamu@example.test", "tamu..uji@example.test", "tamu'@example.test", "tamu/qa@example.test"]) {
      assert.equal((await post("Peserta Uji", invalidEmail)).status, 400);
      assert.equal(await count(invalidEmail), 0);
    }
    assert.equal(await count(email), 1);
  });

  await t.test("a successful POST with no matching receipt keeps the original form and payload", async () => {
    const context = await browser.newContext();
    try {
      const page = await context.newPage();
      const formUrl = `${bookingUrl}?new=1`;
      const postUrl = `${bookingUrl}/request`;
      const email = `receipt-${randomUUID()}@example.test`;
      const bodies = [];

      // Leave a valid receipt for a different booking in the same browser.
      await page.goto(formUrl);
      await page.evaluate(async ({ url, fields }) => {
        await fetch(url, { method: "POST", body: new URLSearchParams(fields), redirect: "manual" });
      }, {
        url: postUrl,
        fields: { idempotencyKey: randomUUID(), sessionId: session.id, name: "Peserta Lama", email: `earlier-${email}` },
      });
      assert((await context.cookies(bookingUrl)).some(({ name }) => name === "titis-demo-booking-receipt"));

      await page.route(postUrl, async (route) => {
        if (route.request().method() !== "POST") return route.continue();
        bodies.push(route.request().postData());
        if (bodies.length > 2) return route.continue();

        const upstream = await forwardBookingPost(route.request());
        assert.equal(upstream.status, 303);
        // Keep the earlier receipt on the first attempt; remove it for the second.
        if (bodies.length === 2) await context.clearCookies({ name: "titis-demo-booking-receipt" });
        await route.fulfill({ status: 303, headers: { location: upstream.headers.get("location") } });
      });
      const keyInput = page.locator('input[name="idempotencyKey"]');
      const key = await keyInput.inputValue();
      await page.getByLabel("Sesi contoh").selectOption(session.id);
      await page.getByLabel("Nama fiktif").fill("Peserta Uji");
      await page.getByLabel("Email sintetis").fill(email);
      const proofResponse = () => page.waitForResponse((response) =>
        response.request().method() === "GET" && response.request().redirectedFrom()?.url() === postUrl);
      let pendingProof = proofResponse();
      await page.getByRole("button", { name: "Kirim permintaan simulasi" }).click();

      for (let attempt = 1; attempt <= 2; attempt++) {
        assert.equal((await pendingProof).status(), 200);
        const retry = page.getByRole("button", { name: "Coba lagi" });
        await expect(retry).toBeVisible();
        await expect(page).toHaveURL(formUrl);
        await expect(keyInput).toHaveValue(key);
        await expect(page.getByLabel("Nama fiktif")).toHaveValue("Peserta Uji");
        await expect(page.getByLabel("Email sintetis")).toHaveValue(email);
        assert.deepEqual(await page.evaluate(() => [Object.keys(localStorage), Object.keys(sessionStorage)]), [[], []]);
        assert.equal(await count(email), 1);
        pendingProof = proofResponse();
        await retry.click();
      }
      assert.equal((await pendingProof).status(), 204);
      await expect(page.getByRole("status")).toContainText(success);
      await expect(page).toHaveURL(bookingUrl);
      assert.equal(bodies.length, 3);
      assert(bodies.every((body) => body === bodies[0]));
      assert.equal(new URLSearchParams(bodies[0]).get("idempotencyKey"), key);
      assert.equal(await count(email), 1);
    } finally {
      await context.close();
    }
  });

  await t.test("503 and a lost success response preserve the attempt; refresh keeps browser-bound confirmation", async () => {
    const email = `browser-${randomUUID()}@example.test`;
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    try {
      const page = await context.newPage();
      const main = page.getByRole("main");
      const recordedBodies = [];
      const forms = `${bookingUrl}/request`;
      await page.route(forms, async (route) => {
        recordedBodies.push(route.request().postData());
        if (recordedBodies.length === 1) {
          await route.fulfill({ status: 503, contentType: "text/plain", body: uncertain });
        } else if (recordedBodies.length === 2) {
          const upstream = await forwardBookingPost(route.request());
          assert.equal(upstream.status, 303);
          await route.abort("connectionreset");
        } else {
          await route.continue();
        }
      });
      await page.goto(`${bookingUrl}?submitted=1`);
      await expect(main.getByText(success, { exact: false })).toHaveCount(0);
      const key = await page.locator('input[name="idempotencyKey"]').inputValue();
      await page.getByLabel("Sesi contoh").selectOption(session.id);
      await page.getByLabel("Nama fiktif").fill("Peserta Uji");
      await page.getByLabel("Email sintetis").fill(email);
      await page.getByRole("button", { name: "Kirim permintaan simulasi" }).click();
      await expect(main.getByRole("status")).toContainText(uncertain);
      await expect(page.getByLabel("Sesi contoh")).toHaveValue(session.id);
      await expect(page.getByLabel("Nama fiktif")).toHaveValue("Peserta Uji");
      await expect(page.getByLabel("Email sintetis")).toHaveValue(email);
      expect(await page.locator('input[name="idempotencyKey"]').inputValue()).toBe(key);
      assert.equal(await count(email), 0);

      await page.getByRole("button", { name: "Coba lagi" }).click();
      await expect(main.getByRole("status")).toContainText(uncertain);
      assert.equal(await count(email), 1);
      await page.getByRole("button", { name: "Coba lagi" }).click();
      await expect(page).toHaveURL(bookingUrl);
      await expect(main.getByRole("status")).toContainText(success);
      assert.equal(recordedBodies.length, 3);
      assert(recordedBodies.every((body) => body === recordedBodies[0]));
      assert.equal(new URLSearchParams(recordedBodies[0]).get("idempotencyKey"), key);
      assert.equal(await count(email), 1);

      const refresh = await page.reload();
      assert.equal(refresh.request().method(), "GET");
      await expect(main.getByRole("status")).toContainText(success);
      assert.equal(recordedBodies.length, 3);
      assert.equal(await count(email), 1);

      const cookies = await context.cookies(bookingUrl);
      const receipt = cookies.find(({ name }) => name === "titis-demo-booking-receipt");
      const nonce = cookies.find(({ name }) => name === "titis-demo-booking-browser");
      assert(receipt?.httpOnly && nonce?.httpOnly);
      const secondBrowser = await browser.newContext();
      try {
        await secondBrowser.addCookies([receipt, { ...nonce, value: "x".repeat(43) }]);
        const other = await secondBrowser.newPage();
        await other.goto(bookingUrl);
        await expect(other.getByRole("main").getByText(success, { exact: false })).toHaveCount(0);
      } finally {
        await secondBrowser.close();
      }

      await page.getByRole("link", { name: "Mulai booking baru" }).click();
      await expect(page.locator('input[name="idempotencyKey"]')).not.toHaveValue(key);
      await expect(page.getByLabel("Email sintetis")).toHaveValue("");
    } finally {
      await context.close();
    }
  });
});
