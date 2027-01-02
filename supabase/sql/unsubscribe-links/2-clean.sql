-- Removes every catalogue unsubscribe link that is not on a hand-reviewed list of generic
-- account and cancellation pages. Safe to run again: run it once now and once after deploy.
--
-- Against the 2 Jan 2027 data: 1223 links, 573 kept (96 of them with the query removed), 650 cleared.
-- The backup holds the personal links, so drop it (4-drop-backup.sql) once the result looks right.

begin;

create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create table if not exists private.unsubscribe_url_backup (
  service_id bigint not null,
  unsubscribe_url text not null,
  saved_at timestamptz not null default now()
);
revoke all on private.unsubscribe_url_backup from public, anon, authenticated;

create temp table reviewed_links (url text primary key) on commit drop;
insert into reviewed_links (url) values
  ('https://account.adobe.com/plans'),
  ('https://account.battle.net/'),
  ('https://account.godaddy.com/products'),
  ('https://account.grammarly.com/subscription'),
  ('https://account.jetbrains.com/licenses'),
  ('https://account.microsoft.com/services'),
  ('https://account.microsoft.com/services/'),
  ('https://account.microsoft.com/services/xboxgamepass/cancel'),
  ('https://account.squarespace.com/subscription'),
  ('https://account.tidal.com/subscription'),
  ('https://admin.atlassian.com'),
  ('https://admin.google.com/ac/billing'),
  ('https://airtable.com/account/billing'),
  ('https://amazon.com/yourmembershipsandsubscriptions'),
  ('https://app.asana.com/0/billing'),
  ('https://app.dashlane.com/settings/subscription'),
  ('https://app.datadoghq.com/account/billing'),
  ('https://app.jasper.ai/settings/billing'),
  ('https://app.netlify.com/user/billing'),
  ('https://app.planetscale.com/~/settings/billing'),
  ('https://app.runwayml.com/account/billing'),
  ('https://appleid.apple.com'),
  ('https://appleid.apple.com/account/manage/subscriptions'),
  ('https://apps.apple.com/account/subscriptions'),
  ('https://brilliant.org/settings/account'),
  ('https://chat.openai.com/settings'),
  ('https://chatgpt.com/settings'),
  ('https://claude.ai/settings'),
  ('https://claude.ai/settings/billing'),
  ('https://cloud.digitalocean.com/account/billing'),
  ('https://cloud.mongodb.com/v2'),
  ('https://cloud.mongodb.com/v2#/account/billing'),
  ('https://console.aws.amazon.com/billing/home'),
  ('https://console.cloud.google.com/billing'),
  ('https://customercenter.wsj.com/'),
  ('https://dash.cloudflare.com/profile/billing'),
  ('https://dashboard.heroku.com/account/billing'),
  ('https://discord.com/settings/subscriptions'),
  ('https://ec.nintendo.com/my/membership'),
  ('https://ec.nintendo.com/my/membership/'),
  ('https://garmin.com/subscriptions'),
  ('https://github.com/settings/billing'),
  ('https://github.com/settings/billing/summary'),
  ('https://github.com/settings/copilot'),
  ('https://help.dropbox.com/accounts-billing/cancellations-refunds/downgrade-dropbox-plus-professional-plans'),
  ('https://kb.netgear.com/000059446/How-do-I-cancel-my-NETGEAR-Armor-subscription'),
  ('https://lastpass.com/billing'),
  ('https://letterboxd.com/settings/subscriptions'),
  ('https://linear.app/settings/billing'),
  ('https://medium.com/me/settings/membership'),
  ('https://members.onepeloton.com/preferences/subscriptions'),
  ('https://miro.com/app/settings/team/billing'),
  ('https://monday.com/billing'),
  ('https://my.1password.com/settings/billing'),
  ('https://my.nordaccount.com/subscriptions/'),
  ('https://my.norton.com'),
  ('https://my.roku.com/account/subscriptions'),
  ('https://my.surfshark.com/subscription'),
  ('https://myaccount.economist.com/subscriptions'),
  ('https://myaccount.google.com/payments-and-subscriptions'),
  ('https://myaccount.nytimes.com/seg/subscription'),
  ('https://one.google.com/settings/storage'),
  ('https://one.google.com/storage'),
  ('https://one.newrelic.com/admin-portal/billing'),
  ('https://paddle.net'),
  ('https://paddle.net/'),
  ('https://play.geforcenow.com/settings'),
  ('https://play.google.com/store/account/subscriptions'),
  ('https://plex.tv/subscription'),
  ('https://portal.azure.com/'),
  ('https://portal.azure.com/#blade/Microsoft_Azure_Billing'),
  ('https://railway.app/account/billing'),
  ('https://railway.app/settings/billing'),
  ('https://resend.com/settings/billing'),
  ('https://secure.hulu.com/account'),
  ('https://sentry.io/settings/billing/'),
  ('https://setapp.com/account'),
  ('https://slack.com/admin/billing'),
  ('https://soundcloud.com/settings/subscriptions'),
  ('https://store.playstation.com/subscriptions'),
  ('https://substack.com/settings/payments'),
  ('https://suno.com/account'),
  ('https://supabase.com/dashboard/account/billing'),
  ('https://support.apple.com/en-us/HT202039'),
  ('https://vault.bitwarden.com/'),
  ('https://vault.bitwarden.com/#/settings/subscription'),
  ('https://vercel.com/dashboard/settings/billing'),
  ('https://webflow.com/dashboard/sites'),
  ('https://webflow.com/dashboard/sites#/account/billing'),
  ('https://www.amazon.com/hz/mycd/digital-console/subscription'),
  ('https://www.amazon.com/kindle-dbs/hz/bookshelf'),
  ('https://www.amazon.com/mc/'),
  ('https://www.amazon.com/mc/pipelines/cancellation'),
  ('https://www.amcplus.com/account'),
  ('https://www.ancestry.com.au/account/settings'),
  ('https://www.ancestry.com/account/settings'),
  ('https://www.audible.com/account/cancelplanconfirm'),
  ('https://www.calm.com/account'),
  ('https://www.canva.com/account/billings'),
  ('https://www.coursera.org/user/account-settings'),
  ('https://www.crunchyroll.com/account/membership'),
  ('https://www.cursor.com/settings'),
  ('https://www.deezer.com/account/subscription'),
  ('https://www.discoveryplus.com/settings'),
  ('https://www.disneyplus.com/account/subscription'),
  ('https://www.doordash.com/consumer/membership/'),
  ('https://www.dropbox.com/account/plan'),
  ('https://www.duolingo.com/settings/subscription'),
  ('https://www.ea.com/ea-play/manage-membership'),
  ('https://www.expressvpn.com/accounts/subscriptions'),
  ('https://www.figma.com/settings'),
  ('https://www.gamestop.com/Account'),
  ('https://www.hbomax.com/account'),
  ('https://www.headspace.com/settings'),
  ('https://www.hellofresh.com/my-account/subscription'),
  ('https://www.intuit.com/account/manage'),
  ('https://www.jiohotstar.com/settings'),
  ('https://www.linkedin.com/learning/me/subscription'),
  ('https://www.linkedin.com/premium/cancel'),
  ('https://www.masterclass.com/account'),
  ('https://www.max.com/account/subscriptions'),
  ('https://www.max.com/manage-subscription'),
  ('https://www.max.com/settings'),
  ('https://www.midjourney.com/account'),
  ('https://www.myfitnesspal.com/account/subscriptions'),
  ('https://www.namecheap.com/myaccount/'),
  ('https://www.netflix.com/cancelplan'),
  ('https://www.notion.so/my-account'),
  ('https://www.nvidia.com/en-us/geforce-now/account/'),
  ('https://www.pandora.com/subscriber'),
  ('https://www.paramountplus.com/account/'),
  ('https://www.paypal.com/myaccount/purchases'),
  ('https://www.peacocktv.com/account'),
  ('https://www.perplexity.ai/settings/subscription'),
  ('https://www.primevideo.com/settings'),
  ('https://www.primevideo.com/settings/channels'),
  ('https://www.roblox.com/settings/subscriptions'),
  ('https://www.skillshare.com/settings/payments'),
  ('https://www.spotify.com/account/subscription/'),
  ('https://www.strava.com/settings/subscription'),
  ('https://www.twitch.tv/subscriptions'),
  ('https://www.uber.com/us/en/u/uber-one/'),
  ('https://www.udemy.com/home/my-courses/subscriptions/'),
  ('https://www.washingtonpost.com/my-post/account/'),
  ('https://www.wix.com/account/billing'),
  ('https://www.youtube.com/paid_memberships'),
  ('https://xfinity.com/cancel'),
  ('https://zoom.us/account/billing'),
  ('https://zoom.us/billing/plan');

create temp table link_changes on commit drop as
select
  s.id,
  s.unsubscribe_url as old_url,
  case
    when btrim(s.unsubscribe_url) in (select url from reviewed_links)
      then btrim(s.unsubscribe_url)
    when split_part(split_part(btrim(s.unsubscribe_url), '?', 1), '#', 1) in (select url from reviewed_links)
      then split_part(split_part(btrim(s.unsubscribe_url), '?', 1), '#', 1)
  end as new_url
from public."SUBSCRIPTION_SERVICES" s
where s.unsubscribe_url is not null;

delete from link_changes where new_url is not distinct from old_url;

insert into private.unsubscribe_url_backup (service_id, unsubscribe_url)
select id, old_url from link_changes;

update public."SUBSCRIPTION_SERVICES" s
set unsubscribe_url = c.new_url
from link_changes c
where s.id = c.id;

commit;

select count(*) as links_left from public."SUBSCRIPTION_SERVICES" where unsubscribe_url is not null;
