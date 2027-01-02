import { createClient } from '@/lib/supabase/server'
import { mergeSubscriptionsByService, getMostRecent } from '@/lib/utils/subscription-aggregation'
import {
  calculateServiceSpentThisYear,
  calculateServiceForecastThisYear,
} from '@/lib/utils/subscription-analytics'
import { toMonthlyCost } from '@/lib/utils'
import type { MergedSubscriptionResponse } from '@/lib/types/subscriptions'

type ServerClient = Awaited<ReturnType<typeof createClient>>

/** The user's live subscription rows, newest first, with their service joined. */
export function queryUserSubscriptions(supabase: ServerClient, userId: string) {
  return supabase
    .from('USER_SUBSCRIPTIONS')
    .select(
      `
      *,
      subscription_service:SUBSCRIPTION_SERVICES!subscription_service_id(name, url, unsubscribe_url, category)
      `,
    )
    .eq('user_id', userId)
    .is('deleted_at', null)
    .order('created_at', { ascending: false })
}

type SubscriptionRows = NonNullable<Awaited<ReturnType<typeof queryUserSubscriptions>>['data']>

function toMergedResponses(rows: SubscriptionRows): MergedSubscriptionResponse[] {
  const mergedMap = mergeSubscriptionsByService(rows, 'average')
  const today = new Date()

  return Array.from(mergedMap.values()).map(({ subscriptions: subs, merged }) => {
    const mostRecent = getMostRecent(subs)
    const autoRenew = Boolean(mostRecent.auto_renew)
    const period = mostRecent.period || 'MONTHLY'
    const rawPrice = mostRecent.price || 0
    const monthlyPrice = toMonthlyCost(rawPrice, period)

    return {
      name: mostRecent.subscription_service?.name || 'Unknown Service',
      serviceUrl: mostRecent.subscription_service?.url || undefined,
      price: rawPrice,
      period,
      currency: mostRecent.currency,
      startDate: merged.startDate,
      endDate: merged.endDate,
      autoRenew,
      active: merged.active,
      category: mostRecent.subscription_service?.category || null,
      paymentMethod: mostRecent.payment_method || null,
      subscriptions: subs,
      spentThisYear: calculateServiceSpentThisYear(subs, monthlyPrice, today, period),
      forecastThisYear: calculateServiceForecastThisYear(
        subs,
        monthlyPrice,
        autoRenew,
        today,
        period,
      ),
      totalSpent: subs.reduce((sum, s) => sum + (s.price || 0), 0),
    }
  })
}

/** One entry per service with this year's spend and forecast. Throws on a query error. */
export async function fetchMergedSubscriptions(
  supabase: ServerClient,
  userId: string,
): Promise<MergedSubscriptionResponse[]> {
  const { data, error } = await queryUserSubscriptions(supabase, userId)
  if (error) throw new Error(error.message)
  return toMergedResponses(data ?? [])
}

/** For server components: the signed-in user's subscriptions, or [] when signed out or on error. */
export async function fetchSubscriptionsServer(): Promise<MergedSubscriptionResponse[]> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return []

  try {
    return await fetchMergedSubscriptions(supabase, user.id)
  } catch {
    return []
  }
}
