alter table public.booking_requests
    add column studio_id uuid references public.studios(id),
    add column idempotency_key uuid;

update public.booking_requests as request
set studio_id = class.studio_id,
    idempotency_key = gen_random_uuid()
from public.class_sessions as session
join public.class_types as class on class.id = session.class_type_id
where session.id = request.session_id;

alter table public.booking_requests
    alter column studio_id set not null,
    alter column idempotency_key set not null,
    add constraint booking_requests_studio_idempotency_unique unique (studio_id, idempotency_key);

do $$
begin
    if not exists (select 1 from pg_roles where rolname = 'titis_demo_booking_executor') then
        create role titis_demo_booking_executor nologin noinherit;
    end if;
    if exists (
        select 1 from pg_roles r
        where r.rolname = 'titis_demo_booking_executor'
          and (r.rolcanlogin or r.rolsuper or r.rolbypassrls or r.rolcreaterole
               or r.rolcreatedb or r.rolreplication or r.rolinherit
               or exists (select 1 from pg_auth_members where member = r.oid))
    ) then
        raise exception 'The booking function owner must be a restricted NOLOGIN role';
    end if;
end
$$;

create schema titis_demo_private;
revoke all on schema titis_demo_private from public, anon, authenticated, service_role;
grant usage on schema titis_demo_private to titis_demo_booking, titis_demo_booking_executor;
grant usage on schema public to titis_demo_booking_executor;

grant select (id, slug) on public.studios to titis_demo_booking_executor;
grant select (id, studio_id) on public.class_types to titis_demo_booking_executor;
grant select (id, class_type_id) on public.class_sessions to titis_demo_booking_executor;
grant select (studio_id, idempotency_key, session_id, guest_name, guest_email),
    insert (studio_id, idempotency_key, session_id, guest_name, guest_email)
    on public.booking_requests to titis_demo_booking_executor;
revoke insert (session_id, guest_name, guest_email) on public.booking_requests from titis_demo_booking;

alter policy demo_studio_read on public.studios
    to titis_demo_booking, titis_demo_owner, titis_demo_booking_executor;
alter policy demo_class_type_read on public.class_types
    to titis_demo_booking, titis_demo_owner, titis_demo_booking_executor;
alter policy demo_session_read on public.class_sessions
    to titis_demo_booking, titis_demo_owner, titis_demo_booking_executor;

alter policy demo_request_insert on public.booking_requests
    to titis_demo_booking_executor
    with check (exists (
        select 1
        from public.class_sessions as session
        join public.class_types as class on class.id = session.class_type_id
        where session.id = booking_requests.session_id
          and class.studio_id = booking_requests.studio_id
    ));

create policy demo_request_retry_read on public.booking_requests
    for select to titis_demo_booking_executor
    using (exists (select 1 from public.studios where id = booking_requests.studio_id));

create function titis_demo_private.submit_booking(
    p_idempotency_key uuid, p_session_id uuid, p_guest_name text, p_guest_email text
) returns text
language plpgsql
volatile
security definer
set search_path = pg_catalog, pg_temp
as $$
declare
    studio uuid;
    eligible_session boolean;
    same_payload boolean;
begin
    if p_idempotency_key is null then
        raise exception 'A booking idempotency key is required' using errcode = '22004';
    end if;

    select id into studio from public.studios where slug = 'ruang-teduh';
    if not found then
        return 'invalid_session';
    end if;

    eligible_session := exists (
        select 1
        from public.class_sessions as session
        join public.class_types as class on class.id = session.class_type_id
        where session.id = p_session_id and class.studio_id = studio
    );

    if eligible_session then
        insert into public.booking_requests (studio_id, idempotency_key, session_id, guest_name, guest_email)
        values (studio, p_idempotency_key, p_session_id, p_guest_name, p_guest_email)
        on conflict on constraint booking_requests_studio_idempotency_unique do nothing;

        if found then
            return 'inserted';
        end if;
    end if;

    -- A separate statement sees the winning commit after a concurrent INSERT at READ COMMITTED.
    select request.session_id = p_session_id
        and request.guest_name = p_guest_name
        and request.guest_email = p_guest_email
    into same_payload
    from public.booking_requests as request
    where request.studio_id = studio and request.idempotency_key = p_idempotency_key;

    if found then
        return case when same_payload then 'already_saved' else 'key_conflict' end;
    end if;

    if not eligible_session then
        return 'invalid_session';
    end if;

    raise exception 'The booking result could not be verified' using errcode = '40001';
end
$$;

revoke execute on function titis_demo_private.submit_booking(uuid, uuid, text, text)
    from public, anon, authenticated, service_role, current_user;
grant execute on function titis_demo_private.submit_booking(uuid, uuid, text, text)
    to titis_demo_booking;

-- The CLI migration role needs these privileges only to transfer ownership.
grant titis_demo_booking_executor to current_user with set true;
grant create on schema titis_demo_private to titis_demo_booking_executor;
alter function titis_demo_private.submit_booking(uuid, uuid, text, text) owner to titis_demo_booking_executor;
revoke create on schema titis_demo_private from titis_demo_booking_executor;
revoke set option for titis_demo_booking_executor from current_user;
