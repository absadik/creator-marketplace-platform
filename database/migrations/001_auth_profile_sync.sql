-- Migration 001: create and synchronise public.profiles from Supabase Auth.
-- Run AFTER SCHEMA.sql and SECURITY_POLICIES.sql. Safe to run more than once.
begin;

alter table public.profiles add column if not exists account_type text
    check (account_type in ('advertiser', 'creator'));

-- Sign-up metadata is user-controlled: only the name and an allow-listed
-- account type are copied. platform_role and account_status keep defaults.
create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
    insert into public.profiles (id, full_name, email, account_type)
    values (
        new.id,
        coalesce(nullif(left(btrim(new.raw_user_meta_data ->> 'full_name'), 120), ''), 'Unnamed user'),
        new.email,
        case when new.raw_user_meta_data ->> 'requested_account_type' in ('advertiser', 'creator')
             then new.raw_user_meta_data ->> 'requested_account_type' end
    )
    on conflict (id) do nothing;
    return new;
end;
$$;

create or replace function public.handle_auth_email_change()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
    update public.profiles set email = new.email where id = new.id;
    return new;
end;
$$;

revoke all on function public.handle_new_auth_user() from public, anon, authenticated;
revoke all on function public.handle_auth_email_change() from public, anon, authenticated;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
    after insert on auth.users
    for each row execute function public.handle_new_auth_user();

drop trigger if exists on_auth_user_email_changed on auth.users;
create trigger on_auth_user_email_changed
    after update of email on auth.users
    for each row when (old.email is distinct from new.email)
    execute function public.handle_auth_email_change();

-- Backfill accounts registered before this migration.
insert into public.profiles (id, full_name, email, account_type)
select u.id,
       coalesce(nullif(left(btrim(u.raw_user_meta_data ->> 'full_name'), 120), ''), 'Unnamed user'),
       u.email,
       case when u.raw_user_meta_data ->> 'requested_account_type' in ('advertiser', 'creator')
            then u.raw_user_meta_data ->> 'requested_account_type' end
from auth.users u
on conflict (id) do nothing;

-- Signed-in users may read (RLS limits this to their own row), never write.
revoke insert, update, delete on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;

alter function public.set_updated_at() set search_path = '';

commit;
