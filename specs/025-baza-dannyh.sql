begin;

create table public.categories (
    id int8 generated always as identity primary key,
    created_at timestamptz not null default now(),
    name text not null check (char_length(btrim(name)) between 1 and 40),
    report_group text not null check (report_group in ('Еда', 'Транспорт', 'Дом', 'Другое')),
    unique (name, report_group)
);

create table public.spends (
    id int8 generated always as identity primary key,
    created_at timestamptz not null default now(),
    amount int8 not null check (amount > 0),
    entry_date date not null,
    category_id int8 not null references public.categories (id),
    entry_type text not null check (entry_type in ('expense', 'debt')),
    comment text check (char_length(comment) <= 120)
);

alter table public.categories enable row level security;
alter table public.spends enable row level security;

revoke all privileges on table public.categories, public.spends from public, anon, authenticated;

commit;

select
    exists (
        select 1
        from pg_catalog.pg_tables
        where schemaname = 'public' and tablename = 'categories' and rowsecurity
    ) as categories_rls_enabled,
    exists (
        select 1
        from pg_catalog.pg_tables
        where schemaname = 'public' and tablename = 'spends' and rowsecurity
    ) as spends_rls_enabled,
    exists (
        select 1
        from pg_catalog.pg_constraint
        where conname = 'spends_category_id_fkey'
            and contype = 'f'
            and conrelid = to_regclass('public.spends')
            and confrelid = to_regclass('public.categories')
            and convalidated
    ) as category_foreign_key_exists;
