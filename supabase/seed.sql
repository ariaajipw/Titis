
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
