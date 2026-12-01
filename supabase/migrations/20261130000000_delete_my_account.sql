-- Lets a signed-in user delete their own account (LGPD: right to deletion).
-- Runs with the owner's rights so it can remove the auth.users row, but only ever
-- for auth.uid(): nobody can delete someone else. Times, sessions and lesson
-- progress go with it through the existing ON DELETE CASCADE foreign keys.
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  uid uuid := (select auth.uid());
begin
  if uid is null then
    raise exception 'not signed in' using errcode = '28000';
  end if;
  delete from auth.users where id = uid;
end;
$$;

revoke all on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;
