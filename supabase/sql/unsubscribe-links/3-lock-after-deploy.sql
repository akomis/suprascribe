-- Run only after the new code is live and 2-clean.sql has been run a second time.
-- The previous version of the app writes unsubscribe_url and would fail to save.
--
-- After this, only the service role and the dashboard can write a catalogue unsubscribe link.

begin;

revoke insert, update on public."SUBSCRIPTION_SERVICES" from public, anon, authenticated;
-- Table-level REVOKE also clears column grants, so grant back exactly what intake writes.
grant insert (name, url, category) on public."SUBSCRIPTION_SERVICES" to authenticated;
grant update (url) on public."SUBSCRIPTION_SERVICES" to authenticated;

commit;

-- Expect false for all four.
select
  has_column_privilege('anon', 'public."SUBSCRIPTION_SERVICES"', 'unsubscribe_url', 'INSERT') as anon_insert,
  has_column_privilege('anon', 'public."SUBSCRIPTION_SERVICES"', 'unsubscribe_url', 'UPDATE') as anon_update,
  has_column_privilege('authenticated', 'public."SUBSCRIPTION_SERVICES"', 'unsubscribe_url', 'INSERT') as user_insert,
  has_column_privilege('authenticated', 'public."SUBSCRIPTION_SERVICES"', 'unsubscribe_url', 'UPDATE') as user_update;
