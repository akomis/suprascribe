import { afterEach, describe, expect, it, vi } from 'vitest'
import {
  DISCOVERY_SCENARIOS,
  type DiscoveryScenario,
  type ExpectedSubscription,
} from '@/lib/services/__fixtures__/discovery-scenarios'
import { exclusionFor, sourceUnit } from '@/lib/services/discovery-envelope'
import { decideSubscriptions } from '@/lib/services/discovery-pipeline'
import type { DiscoveredSubscription } from '@/lib/types/forms'
import { consolidateSubscriptionPeriods } from '@/lib/utils/subscription-period-extension'

/**
 * Runs Stage A's answer key for each synthetic mailbox through everything a
 * scan does after the model - exclusion, envelope join and grounding, the
 * recurrence decision, normalization, run consolidation - and checks the user
 * would see exactly the expected subscriptions: when each started, when its
 * current period ends, and whether it will charge again.
 */

/** What a scan does before the model: our own mail never reaches it. */
function runScenario({ emails, extraction }: DiscoveryScenario): DiscoveredSubscription[] {
  const visible = emails.filter((email) => !exclusionFor(email))
  const reindex = <T extends { email_index: number }>(items: T[]): T[] =>
    items.flatMap((item) => {
      const position = visible.indexOf(emails[item.email_index - 1])
      return position === -1 ? [] : [{ ...item, email_index: position + 1 }]
    })

  const unit = sourceUnit(
    { charges: reindex(extraction.charges), events: reindex(extraction.events) },
    visible,
  )
  const { subscriptions } = decideSubscriptions(
    unit.charges.map((c) => c.charge),
    unit.events,
  )
  return consolidateSubscriptionPeriods(subscriptions)
}

function view(sub: DiscoveredSubscription): ExpectedSubscription {
  return {
    service_name: sub.service_name,
    period: sub.period,
    price: sub.price,
    start_date: sub.start_date,
    end_date: sub.end_date,
    auto_renew: Boolean(sub.auto_renew),
    ...(sub.is_trial && { is_trial: true }),
  }
}

const byStart = (a: ExpectedSubscription, b: ExpectedSubscription) =>
  a.service_name.localeCompare(b.service_name) || a.start_date.localeCompare(b.start_date)

describe('discovery scenarios', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it.each(DISCOVERY_SCENARIOS.map((s) => [s.name, s] as const))('%s', (_, scenario) => {
    vi.useFakeTimers()
    // Noon local time, so "today" is the same calendar day in every timezone.
    vi.setSystemTime(new Date(`${scenario.today}T12:00:00`))

    const seen = runScenario(scenario).map(view).sort(byStart)
    expect(seen).toEqual([...scenario.expected].sort(byStart))
  })
})
