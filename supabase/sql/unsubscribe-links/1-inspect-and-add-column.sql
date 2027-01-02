-- Read-only checks, then one additive column. Run before deploying the code.

-- Expect: RLS enabled on both tables, and USER_SUBSCRIPTIONS policies limited to the owner
-- (auth.uid() = user_id). If not, stop: the new column would not be private.
select c.relname, c.relrowsecurity as rls_enabled, p.polname, p.polcmd,
  pg_get_expr(p.polqual, p.polrelid) as using_expr,
  pg_get_expr(p.polwithcheck, p.polrelid) as check_expr
from pg_class c
left join pg_policy p on p.polrelid = c.oid
where c.oid in ('public."SUBSCRIPTION_SERVICES"'::regclass, 'public."USER_SUBSCRIPTIONS"'::regclass);

select table_name, grantee, privilege_type
from information_schema.role_table_grants
where table_schema = 'public'
  and table_name in ('SUBSCRIPTION_SERVICES', 'USER_SUBSCRIPTIONS')
  and grantee in ('anon', 'authenticated')
order by 1, 2, 3;

select tgrelid::regclass as table_name, tgname, pg_get_triggerdef(oid) as definition
from pg_trigger
where not tgisinternal
  and tgrelid in ('public."SUBSCRIPTION_SERVICES"'::regclass, 'public."USER_SUBSCRIPTIONS"'::regclass);

alter table public."USER_SUBSCRIPTIONS" add column if not exists unsubscribe_url text;
comment on column public."USER_SUBSCRIPTIONS".unsubscribe_url is
  'The user''s own cancel link. May identify them: never copy it to SUBSCRIPTION_SERVICES.';
