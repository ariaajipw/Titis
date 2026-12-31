# TITIS — Local Supabase Database

This directory contains the local Supabase configuration, SQL migrations, and synthetic seed data for TITIS development.

## Scope

The current local database foundation supports learning and testing the Class Booking module.

It contains:
- `studios`
- `class_types`
- `class_sessions` and `booking_requests` for the local-only booking demo
- SQL migrations under `migrations/`
- Synthetic Ruang Teduh seed data in `seed.sql`

This setup is local-only. It is not a production environment and must not be connected to Supabase Cloud for this task.

## Requirements

- Node.js
- pnpm
- Docker Engine running and accessible
- OpenSSL to generate the Booking receipt secret
- Supabase CLI 3.8.0 installed as a project development dependency

From the repository root, run the project-local CLI with `pnpm exec supabase`. It is a `devDependency`, so a global `supabase` command is not required.

```bash
pnpm exec supabase --help
```

## Start Local Supabase

If the Supabase CLI points to an inactive Docker Desktop socket, switch to the Docker Engine `default` context before starting the stack:

```bash
docker context use default
```

Use the `local-network` Docker bridge so the CLI publishes ports on `127.0.0.1` rather than on every host interface. If an existing TITIS stack is running on another network, stop it with `pnpm exec supabase stop` before starting it on this bridge. Do not pass `--no-backup`. Use the same local Docker context for the network and the Supabase CLI.

```bash
(
  set -eu
  if ! docker network inspect local-network >/dev/null 2>&1; then
    docker network create --driver bridge \
      -o 'com.docker.network.bridge.host_binding_ipv4=127.0.0.1' \
      local-network
  fi

  binding=$(docker network inspect local-network \
    --format '{{.Driver}} {{index .Options "com.docker.network.bridge.host_binding_ipv4"}}')
  if [ "$binding" != 'bridge 127.0.0.1' ]; then
    printf '%s\n' 'Stop: local-network must be a bridge with host_binding_ipv4=127.0.0.1.' >&2
    exit 1
  fi

  pnpm exec supabase start --network-id local-network \
    --exclude gotrue,realtime,storage-api,imgproxy,kong,mailpit,postgrest,postgres-meta,studio,edge-runtime,logflare,vector,supavisor
)
```

If the existing network has different settings, stop and report the mismatch. Do not remove or recreate an existing network or volume automatically.

Check the `PORTS` column for every TITIS container on `local-network`; each published host binding must start with `127.0.0.1:`. An entry with no `->` is container-only. PostgreSQL must publish `127.0.0.1:54322` only:

```bash
docker ps --filter 'network=local-network' --format 'table {{.Names}}\t{{.Ports}}'
docker port supabase_db_tis 5432/tcp
pg_isready -h 127.0.0.1 -p 54322
```

If any published port uses `0.0.0.0`, `[::]`, or a non-loopback address, stop the TITIS stack with `pnpm exec supabase stop` and report the unexpected binding.

## Apply Pending Local Migrations

Once the local stack is running, compare the migration files with the applied migration history:

```bash
pnpm exec supabase migration list
```

If migrations are pending, apply them and check the list again:

```bash
pnpm exec supabase migration up
pnpm exec supabase migration list
```

Do not use `db reset` for cold start or to apply pending migrations. Both migration commands target the local stack by default. Never use `--remote`, `--yes`, `--linked`, or `--db-url` for this task.

## Schema Changes

All schema changes must be made through SQL migration files in `migrations/`.

Do not modify the database schema manually as a substitute for migrations.

## Booking demo

After starting the local Supabase stack and applying migrations, provision the two local logins. In a trusted local terminal, open `psql` as the migration administrator:

```bash
docker exec -it supabase_db_tis psql -X -U postgres -d postgres
```

In `psql`, run each `\password` command separately:

1. Run `\password titis_demo_booking`. Enter and confirm the password at the hidden prompts, then wait for the regular `psql` prompt to return.
2. Run `\password titis_demo_owner`. Enter and confirm a different password, then wait for the regular `psql` prompt to return.

After both password prompts are complete, run each statement separately, then exit with `\q`:

```sql
ALTER ROLE titis_demo_booking LOGIN;
ALTER ROLE titis_demo_owner LOGIN;
```

In Bash with shell tracing disabled, load the passwords using the hidden prompts. Generate the receipt secret directly into the environment variable without printing it, then start the demo:

```bash
read -rsp 'Local booking DB password: ' TITIS_DEMO_BOOKING_DB_PASSWORD; printf '\n'
read -rsp 'Local read-only DB password: ' TITIS_DEMO_OWNER_DB_PASSWORD; printf '\n'
TITIS_DEMO_BOOKING_RECEIPT_SECRET="$(openssl rand -hex 32)"
export TITIS_DEMO_BOOKING_DB_PASSWORD TITIS_DEMO_OWNER_DB_PASSWORD TITIS_DEMO_BOOKING_RECEIPT_SECRET
TITIS_LOCAL_BOOKING_DEMO=1 pnpm dev --hostname 127.0.0.1
```

Open <http://127.0.0.1:3000/local-demo/booking> and use a fictional name with an `@example.test` address. The read-only list is at <http://127.0.0.1:3000/local-demo/owner/requests>. It is visible to anyone who can reach the local demo. Stop the demo after use and unset the runtime credentials. Provision the two logins for a fresh stack; migrations never set passwords.

- If the result is unknown, use **Coba lagi** on the still-open form. It reuses the UUID and submitted values; the same key with different values returns a conflict. Closing or fully reloading the form can lose the pending attempt. This demo does not recover that attempt across a full reload or tab closure. Retensi key dan isian setelah redirect tanpa receipt yang cocok memerlukan JavaScript dan form yang tetap terbuka.
- A successful submit redirects to a GET. The confirmation can be refreshed for 60 seconds and requires both the signed receipt cookie and its separate browser cookie. Neither contains booking data. Copying the receipt cookie alone does not transfer confirmation; copying both can transfer the generic confirmation until expiry. Keep the secret server-side. Changing it invalidates outstanding receipts; a restart with the same secret does not.
- Stop the old demo process before applying `20261231000000_add_local_booking_idempotency.sql`, then start the updated app. The new schema removes the old direct write path. The migration backfills existing rows; do not reset the main database to upgrade.

The server rejects the demo outside opted-in development bound to `127.0.0.1`. Use the exact loopback address, and do not proxy or tunnel the demo. Database connections are server-side to `127.0.0.1:54322`; keep the Docker binding verified separately as described above.

## Data and Security Boundaries

- Seed data is fictional and intended only for local testing.
- The Owner's verified reset yielded 1 synthetic studio (`Ruang Teduh`) and 3 class types (`Hatha Yoga`, `Vinyasa Yoga`, `Yin Yoga`).
- Public signup is disabled in the current local configuration (`auth.enable_signup = false`); the email provider remains enabled in config.
- `api.auto_expose_new_tables` is set to `false`.
- RLS is enabled on the current application tables.
- `anon` and `authenticated` have no table privileges on the application tables. Demo policies restrict both runtime roles to Ruang Teduh. Booking reads the example schedule and submits through `titis_demo_private.submit_booking`; it cannot read or insert request rows directly. The internal function owner is `NOLOGIN` and subject to RLS. The list role can only read the schedule and requests.
- Do not add real customer data, production credentials, or live payment integrations to this environment.

The demo migration is additive. To discard it in a disposable local stack with synthetic data, use `pnpm exec supabase db reset --version 20261224052938 --no-seed`, then use the seed from before the demo migration if the previous sample data is needed. Cluster-level demo roles can survive a database reset; disable or remove the two demo logins separately when retiring the demo.

## References

See the [Supabase local development guide](https://supabase.com/docs/guides/local-development).
