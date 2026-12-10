-- PyPath: cloud progress for signed-in learners.
-- Run once in the Supabase dashboard: SQL Editor -> New query -> paste -> Run.
-- Safe to re-run: every statement checks for what already exists.

-- One row per user: the two local stores (Python track, DSA track) as JSON.
create table if not exists public.progress (
  user_id    uuid primary key references auth.users (id) on delete cascade,
  python     jsonb not null default '{}'::jsonb,
  dsa        jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  -- Only JSON objects, and a hard size cap so nobody can use the table as free storage.
  constraint progress_python_object check (jsonb_typeof(python) = 'object'),
  constraint progress_dsa_object    check (jsonb_typeof(dsa) = 'object'),
  constraint progress_size          check (pg_column_size(python) + pg_column_size(dsa) < 1500000)
);

-- Row Level Security: a user can only ever see or change their own row.
alter table public.progress enable row level security;

drop policy if exists "progress: read own"   on public.progress;
drop policy if exists "progress: insert own" on public.progress;
drop policy if exists "progress: update own" on public.progress;
drop policy if exists "progress: delete own" on public.progress;

create policy "progress: read own" on public.progress
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "progress: insert own" on public.progress
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "progress: update own" on public.progress
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "progress: delete own" on public.progress
  for delete to authenticated using ((select auth.uid()) = user_id);

-- Signed-out visitors (the "anon" role) get nothing at all.
revoke all on public.progress from anon;
grant select, insert, update, delete on public.progress to authenticated;

-- The server sets updated_at; the browser can't backdate it.
create or replace function public.progress_touch()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists progress_touch on public.progress;
create trigger progress_touch
  before insert or update on public.progress
  for each row execute function public.progress_touch();

-- "Delete my account": removes the signed-in user (and, by cascade, their progress).
-- security definer so it may touch auth.users, but it only ever deletes auth.uid().
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := auth.uid();
begin
  if uid is null then
    raise exception 'not signed in';
  end if;
  delete from auth.users where id = uid;
end;
$$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
