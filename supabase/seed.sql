
with studio as (
    insert into public.studios (
        slug,
        name,
        timezone
    )
    values (
        'ruang-teduh',
        'Ruang Teduh',
        'Asia/Jakarta'
    )
    on conflict (slug) do update
        set
            name = excluded.name,
            timezone = excluded.timezone
    returning id
)

insert into public.class_types (
    studio_id,
    name
)
select
    studio.id,
    new_class.name
from studio
cross join (
    values
        ('Hatha Yoga'),
        ('Vinyasa Yoga'),
        ('Yin Yoga')
) as new_class(name)
where not exists (
    select 1
    from public.class_types existing
    where existing.studio_id = studio.id
      and lower(btrim(existing.name)) =
          lower(btrim(new_class.name))
);

-- Fixed dates make the example schedule reproducible; they are not availability.
insert into public.class_sessions (class_type_id, starts_at)
select class_types.id, example.starts_at
from public.class_types
join public.studios on studios.id = class_types.studio_id
join (
    values
        ('Hatha Yoga', timestamptz '2030-01-14 07:00:00+07'),
        ('Vinyasa Yoga', timestamptz '2030-01-15 18:00:00+07'),
        ('Yin Yoga', timestamptz '2030-01-16 19:00:00+07')
) as example(name, starts_at) on lower(btrim(class_types.name)) = lower(example.name)
where studios.slug = 'ruang-teduh'
on conflict (class_type_id, starts_at) do nothing;
