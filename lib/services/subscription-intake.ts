import type { SupabaseClient } from '@supabase/supabase-js'
import type {
  SubscriptionServiceInsert,
  UserSubscriptionInsert,
  UserSubscriptionWithDetails,
} from '@/lib/types/database'
import { isDuplicateSubscription } from '@/lib/utils'
import { serviceKey } from '@/lib/utils/service-key'

type IntakeResult =
  | { ok: true; subscription: UserSubscriptionWithDetails }
  | { ok: false; error: string; status: number }

type ServiceError = { error: string; status: number }
type ServiceResult = { serviceId: number } | ServiceError

/**
 * What a user's save may contribute to the shared catalogue.
 *
 * `unsubscribe_url` is excluded on purpose. Every user can read the catalogue, and
 * a cancel or unsubscribe link taken from someone's email or typed by hand can carry
 * a token that identifies them. Catalogue links are curated by hand; a user's own
 * link is stored on their USER_SUBSCRIPTIONS row.
 */
type CatalogueServiceInput = Omit<SubscriptionServiceInsert, 'unsubscribe_url'>

/** Drops credentials, query and fragment, where a pasted service URL could carry identifiers. */
function catalogueUrl(url: string | null | undefined): string | undefined {
  if (!url) return undefined
  try {
    const parsed = new URL(/^https?:\/\//i.test(url) ? url : `https://${url}`)
    const path = parsed.pathname === '/' ? '' : parsed.pathname
    return `${parsed.origin}${path}`
  } catch {
    return undefined
  }
}

async function updateExistingService(
  supabase: SupabaseClient,
  existing: { id: number; url: string | null },
  serviceData: CatalogueServiceInput,
): Promise<ServiceResult> {
  const url = catalogueUrl(serviceData.url)

  if (!existing.url && url) {
    const { error } = await supabase
      .from('SUBSCRIPTION_SERVICES')
      .update({ url })
      .eq('id', existing.id)
    if (error) return { error: `Error updating service: ${error.message}`, status: 500 }
  }
  return { serviceId: existing.id }
}

async function createNewService(
  supabase: SupabaseClient,
  serviceData: CatalogueServiceInput,
): Promise<ServiceResult> {
  const url = catalogueUrl(serviceData.url)
  const serviceToCreate = {
    name: serviceData.name,
    ...(url && { url }),
    ...(serviceData.category && { category: serviceData.category }),
  }

  const { data: created, error: createError } = await supabase
    .from('SUBSCRIPTION_SERVICES')
    .insert(serviceToCreate)
    .select('id')
    .single()

  if (!createError) return { serviceId: created.id }
  if (createError.code !== '23505')
    return { error: `Error creating service: ${createError.message}`, status: 500 }

  // 23505 now means one of two things, and both resolve the same way: another
  // request created this service a moment ago, or the name is a new spelling of
  // one that already exists and the unique index on name_key caught it.
  const found = await findServiceByKey(supabase, serviceData.name!)
  if ('error' in found) return found
  if (!found.service) {
    return { error: `Error resolving service after conflict: ${createError.message}`, status: 500 }
  }

  return { serviceId: found.service.id }
}

/**
 * Finds the one service that is this name, whatever the receipt spelled.
 *
 * Matches on name_key, the stored canonical identity, rather than on the name
 * itself: "Etsy" and "ETSY" are one service, and an ILIKE on the raw name said
 * they were two. A unique index on that column means this can return at most
 * one row, so the duplicate-pair case that used to mint a third row cannot
 * happen any more.
 */
async function findServiceByKey(
  supabase: SupabaseClient,
  name: string,
): Promise<{ service: { id: number; url: string | null } | null } | ServiceError> {
  const { data, error } = await supabase
    .from('SUBSCRIPTION_SERVICES')
    .select('id, url')
    .eq('name_key', serviceKey(name))
    .maybeSingle()

  if (error) return { error: `Error finding service: ${error.message}`, status: 500 }
  return { service: data ?? null }
}

async function upsertService(
  supabase: SupabaseClient,
  serviceData: CatalogueServiceInput,
): Promise<ServiceResult> {
  const found = await findServiceByKey(supabase, serviceData.name!)
  if ('error' in found) return found

  if (found.service) return updateExistingService(supabase, found.service, serviceData)
  return createNewService(supabase, serviceData)
}

function minDate(a: string | null, b: string): string {
  return a && a < b ? a : b
}

function maxDate(a: string | null, b: string): string {
  return a && a > b ? a : b
}

/**
 * Whether a discovered period belongs to a run the user already has.
 *
 * Requires the same billing cycle, so a monthly plan never absorbs a yearly one.
 * Only ever called for discovery imports, and the cadence classifier gives every
 * one of those a period.
 */
// Pure, and imported by the discovery review dialog so the client can predict
// this outcome instead of reporting a silent period merge as a new row. Keep
// this module free of server-only imports.
export function overlapsExistingPeriod(
  incoming: { start_date: string; end_date: string; period: string },
  existing: { start_date: string | null; end_date: string | null; period: string | null },
): boolean {
  if (!existing.start_date || !existing.end_date) return false
  if (incoming.period !== existing.period) return false

  return incoming.start_date <= existing.end_date && existing.start_date <= incoming.end_date
}

async function extendExistingPeriod(
  supabase: SupabaseClient,
  id: number,
  dates: { start_date: string; end_date: string },
): Promise<IntakeResult> {
  const { error } = await supabase.from('USER_SUBSCRIPTIONS').update(dates).eq('id', id)

  if (error) {
    return { ok: false, error: `Error extending subscription: ${error.message}`, status: 500 }
  }

  const { data: full, error: fetchError } = await supabase
    .from('USER_SUBSCRIPTIONS')
    .select(
      `*, subscription_service:SUBSCRIPTION_SERVICES!subscription_service_id(name, url, unsubscribe_url)`,
    )
    .eq('id', id)
    .single()

  if (fetchError || !full) {
    return { ok: false, error: `Error fetching subscription: ${fetchError?.message}`, status: 500 }
  }

  return { ok: true, subscription: full as UserSubscriptionWithDetails }
}

interface IntakeOptions {
  /**
   * Merge a new period into an overlapping one for the same service and cycle
   * instead of inserting a second row. Set for discovery imports, where the
   * same subscription is re-derived on every scan; left off for manual adds,
   * where two overlapping periods may well be deliberate.
   */
  extendOverlapping?: boolean
}

export async function intakeSubscription(
  supabase: SupabaseClient,
  serviceData: CatalogueServiceInput,
  subscriptionData: Omit<UserSubscriptionInsert, 'subscription_service_id'>,
  options: IntakeOptions = {},
): Promise<IntakeResult> {
  const serviceResult = await upsertService(supabase, serviceData)
  if ('error' in serviceResult) return { ok: false, ...serviceResult }

  const { serviceId } = serviceResult

  const { data: existing, error: checkError } = await supabase
    .from('USER_SUBSCRIPTIONS')
    .select(
      `
      id, start_date, end_date, period,
      subscription_service:SUBSCRIPTION_SERVICES!subscription_service_id(name)
      `,
    )
    .eq('user_id', subscriptionData.user_id)
    .eq('subscription_service_id', serviceId)
    .is('deleted_at', null)

  if (checkError) {
    return {
      ok: false,
      error: `Error checking existing subscription: ${checkError.message}`,
      status: 500,
    }
  }

  if (existing && existing.length > 0) {
    for (const sub of existing) {
      const subAny = sub as typeof sub & { subscription_service: { name: string } | null }
      if (
        isDuplicateSubscription(
          {
            service_name: serviceData.name!,
            start_date: subscriptionData.start_date!,
            end_date: subscriptionData.end_date!,
          },
          {
            subscription_service: subAny.subscription_service
              ? { name: subAny.subscription_service.name }
              : null,
            start_date: sub.start_date,
            end_date: sub.end_date,
          },
        )
      ) {
        return {
          ok: false,
          error: `This subscription already exists (${sub.start_date} to ${sub.end_date})`,
          status: 400,
        }
      }
    }

    // A re-scan of the same inbox produces the same subscription with a slightly
    // later end date, because consolidation stretches the current run to cover
    // today. Exact-match duplicate detection misses that, so every re-scan used
    // to add another row for a subscription the user already had. Extending the
    // period the user owns is the honest outcome: same service, same cycle, one
    // continuous run.
    if (options.extendOverlapping) {
      const overlapping = existing.find((sub) =>
        overlapsExistingPeriod(
          {
            start_date: subscriptionData.start_date!,
            end_date: subscriptionData.end_date!,
            period: subscriptionData.period!,
          },
          sub,
        ),
      )

      if (overlapping) {
        return extendExistingPeriod(supabase, overlapping.id, {
          start_date: minDate(overlapping.start_date, subscriptionData.start_date!),
          end_date: maxDate(overlapping.end_date, subscriptionData.end_date!),
        })
      }
    }
  }

  const { data: inserted, error: insertError } = await supabase
    .from('USER_SUBSCRIPTIONS')
    .insert({ ...subscriptionData, subscription_service_id: serviceId })
    .select('id')
    .single()

  if (insertError) {
    return { ok: false, error: `Error creating subscription: ${insertError.message}`, status: 500 }
  }

  const { data: full, error: fetchError } = await supabase
    .from('USER_SUBSCRIPTIONS')
    .select(
      `*, subscription_service:SUBSCRIPTION_SERVICES!subscription_service_id(name, url, unsubscribe_url)`,
    )
    .eq('id', inserted.id)
    .single()

  if (fetchError || !full) {
    return { ok: false, error: `Error fetching subscription: ${fetchError?.message}`, status: 500 }
  }

  return { ok: true, subscription: full as UserSubscriptionWithDetails }
}

export async function updateSubscription(
  supabase: SupabaseClient,
  subscriptionId: number,
  serviceData: CatalogueServiceInput,
  subscriptionData: Omit<UserSubscriptionInsert, 'subscription_service_id'>,
  userId?: string,
  oldServiceId?: number,
): Promise<IntakeResult> {
  const serviceResult = await upsertService(supabase, serviceData)
  if ('error' in serviceResult) return { ok: false, ...serviceResult }

  const { serviceId } = serviceResult

  // Service changed: repoint ALL of this user's billing periods from old service to new
  if (userId && oldServiceId && oldServiceId !== serviceId) {
    const { error: bulkError } = await supabase
      .from('USER_SUBSCRIPTIONS')
      .update({ subscription_service_id: serviceId })
      .eq('user_id', userId)
      .eq('subscription_service_id', oldServiceId)
    if (bulkError) {
      return {
        ok: false,
        error: `Error updating service for all periods: ${bulkError.message}`,
        status: 500,
      }
    }
  }

  const { error: updateError } = await supabase
    .from('USER_SUBSCRIPTIONS')
    .update({ ...subscriptionData, subscription_service_id: serviceId })
    .eq('id', subscriptionId)

  if (updateError) {
    return { ok: false, error: `Error updating subscription: ${updateError.message}`, status: 500 }
  }

  const { data: full, error: fetchError } = await supabase
    .from('USER_SUBSCRIPTIONS')
    .select(
      `*, subscription_service:SUBSCRIPTION_SERVICES!subscription_service_id(name, url, unsubscribe_url)`,
    )
    .eq('id', subscriptionId)
    .single()

  if (fetchError || !full) {
    return { ok: false, error: `Error fetching subscription: ${fetchError?.message}`, status: 500 }
  }

  return { ok: true, subscription: full as UserSubscriptionWithDetails }
}
