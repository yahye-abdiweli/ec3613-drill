-- The EC3613 drill's table. It can share a Supabase project with other apps.
-- Each person can only ever see and change their own rows.
create table public.drill_docs (
  user_id    uuid not null default auth.uid() references auth.users(id) on delete cascade,
  path       text not null check (path ~ '^(macro/)?(state|report/\d{13})$'),
  data       jsonb not null check (jsonb_typeof(data) = 'object' and pg_column_size(data) < 262144),
  updated_at timestamptz not null default clock_timestamp(),
  primary key (user_id, path)
);
alter table public.drill_docs enable row level security;
revoke all on public.drill_docs from public, anon, authenticated;
grant select, insert, update on public.drill_docs to authenticated;
create policy "own rows" on public.drill_docs for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));
