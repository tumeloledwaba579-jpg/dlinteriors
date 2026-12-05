-- Admin bootstrap hardening:
-- 1) only grant admin for an allow-listed email once that email is CONFIRMED
-- 2) also grant at the moment an allow-listed user confirms their email
-- 3) the trigger function must not be callable through the REST API
-- 4) remove the "first signed-in user can claim admin if none exists" policy
create or replace function public.handle_new_user_admin_bootstrap()
returns trigger language plpgsql security definer set search_path = public as $f$
begin
  if new.email_confirmed_at is not null
     and exists (select 1 from public.admin_email_allowlist where email = lower(new.email)) then
    insert into public.user_roles (user_id, role) values (new.id, 'admin')
    on conflict (user_id, role) do nothing;
  end if;
  return new;
end;
$f$;

create trigger on_auth_user_confirmed_admin_bootstrap
  after update of email_confirmed_at on auth.users
  for each row when (old.email_confirmed_at is null and new.email_confirmed_at is not null)
  execute function public.handle_new_user_admin_bootstrap();

revoke execute on function public.handle_new_user_admin_bootstrap() from public, anon, authenticated;

drop policy if exists "bootstrap first admin" on public.user_roles;
