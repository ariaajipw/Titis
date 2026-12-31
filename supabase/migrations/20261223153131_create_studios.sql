create table public.studios (
    id uuid primary key default gen_random_uuid(),
    slug text not null,
    name text not null,
    timezone text not null,
    created_at timestamptz not null default now (),

    constraint studios_slug_unique
        unique (slug),
    constraint studios_slug_format_check
        check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
    constraint studios_name_not_blank_check
        check (btrim(name) <> ''),
    constraint studios_timezone_not_blank_check
        check (btrim(timezone) <> '')
    );

alter table public.studios
    enable row level security;

revoke all on table public.studios
from anon, authenticated;