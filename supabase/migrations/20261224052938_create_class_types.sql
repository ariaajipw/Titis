
create table public.class_types (
    id uuid primary key default gen_random_uuid(),
    studio_id uuid not null references public.studios(id),
    name text not null,

    constraint class_types_name_not_blank_check
        check (btrim(name) <> '')
);

create unique index class_types_studio_name_unique
    on public.class_types (studio_id, lower(btrim(name)));

alter table public.class_types
    enable row level security;

revoke all on table public.class_types
    from anon, authenticated;
