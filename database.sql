create table public.records (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  type text not null,
  id text not null,
  data jsonb not null,
  primary key (user_id, type, id)
);
alter table public.records enable row level security;
create policy "own rows only" on public.records for all to authenticated
  using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
grant select, insert, update, delete on public.records to authenticated;
