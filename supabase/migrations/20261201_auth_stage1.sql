-- Arabic Learning City · Stage 1 authentication and role safety
-- Run AFTER supabase/schema.sql in Supabase Dashboard > SQL Editor.
-- New sign-ups are always created as students. Teacher access is a request,
-- never a role granted from client-supplied metadata.

create extension if not exists pgcrypto;

alter table public.profiles
  add column if not exists display_name text,
  add column if not exists grade_level text,
  add column if not exists role text not null default 'student';

alter table public.profiles
  drop constraint if exists profiles_grade_level_check;
alter table public.profiles
  add constraint profiles_grade_level_check
  check (grade_level is null or grade_level in ('SMP', 'SMA'));

alter table public.profiles
  drop constraint if exists profiles_role_check;
alter table public.profiles
  add constraint profiles_role_check
  check (role in ('student', 'teacher', 'admin'));

create table if not exists public.teacher_access_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null unique references auth.users(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  note text,
  requested_at timestamptz not null default now(),
  reviewed_at timestamptz,
  reviewed_by uuid references auth.users(id) on delete set null
);

create index if not exists teacher_access_requests_status_idx
  on public.teacher_access_requests(status, requested_at desc);

alter table public.teacher_access_requests enable row level security;

create or replace function public.is_current_user_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Automatically create a safe student profile for every new auth user.
create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  requested_grade text;
  requested_account text;
  account_name text;
begin
  requested_grade := new.raw_user_meta_data ->> 'grade_level';
  requested_account := new.raw_user_meta_data ->> 'requested_role';
  account_name := coalesce(
    nullif(trim(new.raw_user_meta_data ->> 'display_name'), ''),
    nullif(split_part(coalesce(new.email, ''), '@', 1), ''),
    'Pengguna Arabic Learning City'
  );

  insert into public.profiles (id, display_name, grade_level, role)
  values (
    new.id,
    account_name,
    case when requested_grade in ('SMP', 'SMA') then requested_grade else 'SMP' end,
    'student'
  )
  on conflict (id) do update
    set display_name = coalesce(public.profiles.display_name, excluded.display_name),
        grade_level = coalesce(public.profiles.grade_level, excluded.grade_level);

  if requested_account = 'teacher' then
    insert into public.teacher_access_requests (user_id, status)
    values (new.id, 'pending')
    on conflict (user_id) do nothing;
  end if;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created_alc on auth.users;
create trigger on_auth_user_created_alc
after insert on auth.users
for each row execute procedure public.handle_new_auth_user();

-- Prevent a user from promoting their own account or editing their own XP.
create or replace function public.protect_profile_privileges()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if (new.role is distinct from old.role or new.total_xp is distinct from old.total_xp)
     and not public.is_current_user_admin() and coalesce(auth.role(), '') <> 'service_role' then
    raise exception 'Role and XP can only be changed by an administrator or trusted server process';
  end if;
  return new;
end;
$$;

drop trigger if exists protect_profile_privileges_trigger on public.profiles;
create trigger protect_profile_privileges_trigger
before update on public.profiles
for each row execute procedure public.protect_profile_privileges();

-- Replace the earlier broad profile insert/update policies.
drop policy if exists "Users can insert their own profile" on public.profiles;
drop policy if exists "Users can update their own profile" on public.profiles;
drop policy if exists "Users can read their own profile" on public.profiles;

create policy "Users can read their own profile"
  on public.profiles for select to authenticated
  using (auth.uid() = id or public.is_current_user_admin());

create policy "Users can update safe fields in their own profile"
  on public.profiles for update to authenticated
  using (auth.uid() = id or public.is_current_user_admin())
  with check (auth.uid() = id or public.is_current_user_admin());

-- Users may see their own teacher request. Only admins can review requests.
drop policy if exists "Users can read own teacher access request" on public.teacher_access_requests;
create policy "Users can read own teacher access request"
  on public.teacher_access_requests for select to authenticated
  using (auth.uid() = user_id or public.is_current_user_admin());

drop policy if exists "Admins can update teacher access requests" on public.teacher_access_requests;
create policy "Admins can update teacher access requests"
  on public.teacher_access_requests for update to authenticated
  using (public.is_current_user_admin())
  with check (public.is_current_user_admin());

-- No client-side insert policy is provided: the auth trigger creates requests.
-- To approve a teacher after checking their identity, an administrator can run:
-- update public.profiles set role = 'teacher' where id = '<AUTH_USER_UUID>';
-- update public.teacher_access_requests set status='approved', reviewed_at=now(), reviewed_by=auth.uid()
-- where user_id = '<AUTH_USER_UUID>';
