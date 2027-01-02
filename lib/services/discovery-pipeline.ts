import type { Charge, LifecycleEvent } from '@/lib/schemas/charge'
import { classifyCharges, type ClassificationVerdict } from '@/lib/services/charge-classifier'
import type { DiscoveredSubscription } from '@/lib/types/forms'
import { normalizeClassifiedSubscription } from '@/lib/utils/subscription-normalizer'

/**
 * Everything after Stage A that decides what the user sees, minus run
 * consolidation: the recurrence decision, then the fitness-to-store check.
 *
 * Pure and shared by the live analyzer and the offline scenario tests, so the
 * tests exercise exactly the code a scan runs.
 */
export function decideSubscriptions(
  charges: Charge[],
  events: LifecycleEvent[] = [],
): {
  subscriptions: DiscoveredSubscription[]
  verdicts: ClassificationVerdict[]
  creditPurchases: number
  /**
   * Recurring subscriptions the normalizer then threw out - an unusable name,
   * an absurd price, an unparseable date. Counted because the classifier
   * already called these real, so a rejection here is a loss the verdicts do
   * not show.
   */
  rejectedCount: number
} {
  const { subscriptions: classified, verdicts, creditPurchases } = classifyCharges(charges, events)

  const subscriptions: DiscoveredSubscription[] = []
  let rejectedCount = 0
  for (const candidate of classified) {
    const result = normalizeClassifiedSubscription(candidate)
    if (result.ok) subscriptions.push(result.subscription)
    else rejectedCount += 1
  }

  return { subscriptions, verdicts, creditPurchases, rejectedCount }
}
