# TITIS — Local Supabase Database

This directory contains the local Supabase configuration, SQL migrations, and synthetic seed data for TITIS development.

## Scope

The current local database foundation supports learning and testing the Class Booking module.

It contains:
- `studios`
- `class_types`
- SQL migrations under `migrations/`
- Synthetic Ruang Teduh seed data in `seed.sql`

This setup is local-only. It is not a production environment and must not be connected to Supabase Cloud for this task.

## Requirements

- Node.js
- pnpm
- Docker Engine running and accessible
- Supabase CLI 3.8.0 installed as a project development dependency

Run the CLI through the project:

```bash
pnpm exec supabase --help
```

## Start Local Supabase

The following start command is retained byte-for-byte from the pre-existing local README and documented as the Owner validation procedure (the `--exclude` list explicitly excludes Auth/`gotrue`; only PostgreSQL runs locally). Its provenance is the local runbook; it was not observed as an independent runtime invocation:

```bash
pnpm exec supabase start --exclude gotrue,realtime,storage-api,imgproxy,kong,mailpit,postgrest,postgres-meta,studio,edge-runtime,logflare,vector,supavisor
```

Check local status:

```bash
pnpm exec supabase status
```

## Database Reset

To rebuild the local database from migrations and seed:

```bash
pnpm exec supabase db reset
```

**Warning:** This resets the local Supabase database. Only use it when all affected data is synthetic and disposable.

Never use `--remote`, `--yes`, `--linked`, or `--db-url` for this task.

## Schema Changes

All schema changes must be made through SQL migration files in `migrations/`.

Do not modify the database schema manually as a substitute for migrations.

## Data and Security Boundaries

- Seed data is fictional and intended only for local testing.
- The Owner's verified reset yielded 1 synthetic studio (`Ruang Teduh`) and 3 class types (`Hatha Yoga`, `Vinyasa Yoga`, `Yin Yoga`).
- Public signup is disabled in the current local configuration (`auth.enable_signup = false`); the email provider remains enabled in config.
- `api.auto_expose_new_tables` is set to `false`.
- RLS is enabled on the current application tables.
- No RLS policies have been created yet.
- `anon` and `authenticated` have no table privileges on the current application tables.
- Do not add real customer data, production credentials, or live payment integrations to this environment.

## References

See the [Supabase local development guide](https://supabase.com/docs/guides/local-development).