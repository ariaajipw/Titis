create table public.class_sessions (
    id uuid primary key default gen_random_uuid(),
    class_type_id uuid not null references public.class_types(id),
    starts_at timestamptz not null,
    unique (class_type_id, starts_at)
);

create table public.booking_requests (
    id uuid primary key default gen_random_uuid(),
    session_id uuid not null references public.class_sessions(id),
    guest_name text not null check (guest_name = btrim(guest_name) and char_length(guest_name) between 1 and 100),
    guest_email text not null check (
        char_length(guest_email) <= 254
        and guest_email = lower(guest_email)
        and guest_email ~ '^[^@[:space:]]+@example[.]test$'
    ),
    created_at timestamptz not null default now()
);

-- Roles live at the cluster level and can outlive a local database reset.
-- Provision login and passwords separately; a fresh role cannot log in.
do $$
begin
    if not exists (select 1 from pg_roles where rolname = 'titis_demo_booking') then
        create role titis_demo_booking nologin noinherit;
    end if;
    if not exists (select 1 from pg_roles where rolname = 'titis_demo_owner') then
        create role titis_demo_owner nologin noinherit;
    end if;
    if exists (
        select 1 from pg_roles r
        where r.rolname in ('titis_demo_booking', 'titis_demo_owner')
          and (r.rolsuper or r.rolbypassrls or r.rolcreaterole or r.rolcreatedb
               or r.rolreplication or r.rolinherit
               or exists (select 1 from pg_auth_members where member = r.oid))
    ) then
        raise exception 'Demo booking roles must have no administrative privileges or role memberships';
    end if;
end
$$;

alter table public.class_sessions enable row level security;
alter table public.booking_requests enable row level security;

revoke all on table public.class_sessions, public.booking_requests
    from public, anon, authenticated, service_role;

grant usage on schema public to titis_demo_booking, titis_demo_owner;
grant select (id, slug, timezone) on public.studios to titis_demo_booking, titis_demo_owner;
grant select (id, studio_id, name) on public.class_types to titis_demo_booking, titis_demo_owner;
grant select (id, class_type_id, starts_at) on public.class_sessions to titis_demo_booking, titis_demo_owner;
grant insert (session_id, guest_name, guest_email) on public.booking_requests to titis_demo_booking;
grant select (id, session_id, guest_name, guest_email, created_at) on public.booking_requests to titis_demo_owner;

create policy demo_studio_read on public.studios
    for select to titis_demo_booking, titis_demo_owner
    using (slug = 'ruang-teduh');

create policy demo_class_type_read on public.class_types
    for select to titis_demo_booking, titis_demo_owner
    using (exists (select 1 from public.studios where id = class_types.studio_id));

create policy demo_session_read on public.class_sessions
    for select to titis_demo_booking, titis_demo_owner
    using (exists (select 1 from public.class_types where id = class_sessions.class_type_id));

create policy demo_request_insert on public.booking_requests
    for insert to titis_demo_booking
    with check (exists (select 1 from public.class_sessions where id = booking_requests.session_id));

create policy demo_request_read on public.booking_requests
    for select to titis_demo_owner
    using (exists (select 1 from public.class_sessions where id = booking_requests.session_id));
