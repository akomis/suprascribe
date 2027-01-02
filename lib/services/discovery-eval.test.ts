import { readFileSync } from 'node:fs'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { LifecycleEvent, RawCharge } from '@/lib/schemas/charge'
import {
  DISCOVERY_SCENARIOS,
  type ExpectedSubscription,
} from '@/lib/services/__fixtures__/discovery-scenarios'
import type { DiscoveredSubscription } from '@/lib/types/forms'
import { serviceKey } from '@/lib/utils/service-key'
import { consolidateSubscriptionPeriods } from '@/lib/utils/subscription-period-extension'

/**
 * Live extraction eval: the synthetic scenario mailboxes through the REAL
 * Stage A model, then the same pipeline the offline scenario test runs.
 *
 * The offline test proves the code after the model is right given a correct
 * extraction. This proves the prompt and schema actually produce that
 * extraction - run it after any change to lib/prompts/email-discovery.ts,
 * lib/schemas/charge.ts or the analysis model.
 *
 * Costs real tokens, so it never runs in `pnpm test`:
 *
 *   pnpm eval:discovery
 *
 * which sets DISCOVERY_EVAL=1. MODEL_API_KEY is read from the environment or,
 * failing that, from .env.local / .env.
 */

vi.mock('server-only', () => ({}))

const ENABLED = process.env.DISCOVERY_EVAL === '1'

function loadModelKey(): void {
  if (process.env.MODEL_API_KEY) return
  for (const file of ['.env.local', '.env']) {
    try {
      const line = readFileSync(file, 'utf8')
        .split('\n')
        .find((l) => l.startsWith('MODEL_API_KEY='))
      if (line) {
        process.env.MODEL_API_KEY = line
          .slice('MODEL_API_KEY='.length)
          .trim()
          .replace(/^["']|["']$/g, '')
        return
      }
    } catch {
      // No such file: try the next one.
    }
  }
}

/** A charge reduced to the facts that decide the outcome. */
const chargeFact = (c: RawCharge) =>
  `${serviceKey(c.merchant)} ${c.amount.toFixed(2)} ${c.charge_date} ${c.doc_type}`
const eventFact = (e: { merchant: string; kind: string; effective_date?: string }) =>
  `${serviceKey(e.merchant)} ${e.kind} ${e.effective_date ?? '-'}`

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

describe.skipIf(!ENABLED)('live Stage A eval', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it.each(DISCOVERY_SCENARIOS.map((s) => [s.name, s] as const))(
    '%s',
    async (_, scenario) => {
      loadModelKey()
      const { buildAnalysisUnits, exclusionFor, extractUnit, groupEmailsBySender } =
        await import('@/lib/services/email-analyzer')
      const { sourceUnit } = await import('@/lib/services/discovery-envelope')
      const { decideSubscriptions } = await import('@/lib/services/discovery-pipeline')

      const visible = scenario.emails.filter((email) => !exclusionFor(email))
      const units = buildAnalysisUnits(groupEmailsBySender(visible))

      const rawCharges: RawCharge[] = []
      const rawEvents: { merchant: string; kind: string; effective_date?: string }[] = []
      const charges = []
      const events: LifecycleEvent[] = []
      for (const unit of units) {
        const extraction = await extractUnit(unit)
        rawCharges.push(...extraction.charges)
        rawEvents.push(...extraction.events)
        const sourced = sourceUnit(extraction, unit.emails)
        charges.push(...sourced.charges.map((c) => c.charge))
        events.push(...sourced.events)
      }

      // Extraction diff against the answer key, printed for the reviewer. Facts
      // read off emails the scan never sends (our own mail) are not expected.
      const keyCharges = scenario.extraction.charges
        .filter((c) => visible.includes(scenario.emails[c.email_index - 1]))
        .map(chargeFact)
      const keyEvents = scenario.extraction.events.map(eventFact)
      const gotCharges = rawCharges.map(chargeFact)
      const gotEvents = rawEvents.map(eventFact)
      const missing = [
        ...keyCharges.filter((f) => !gotCharges.includes(f)),
        ...keyEvents.filter((f) => !gotEvents.includes(f)),
      ]
      const extra = [
        ...gotCharges.filter((f) => !keyCharges.includes(f)),
        ...gotEvents.filter((f) => !keyEvents.includes(f)),
      ]
      if (missing.length || extra.length) {
        console.log(
          `[eval] ${scenario.name}\n  missing: ${missing.join(' | ') || '-'}\n  extra:   ${extra.join(' | ') || '-'}`,
        )
      }

      // Only Date is faked: the model calls above needed real timers.
      vi.useFakeTimers({ toFake: ['Date'] })
      vi.setSystemTime(new Date(`${scenario.today}T12:00:00`))
      const { subscriptions } = decideSubscriptions(charges, events)
      const seen = consolidateSubscriptionPeriods(subscriptions).map(view).sort(byStart)

      expect.soft(seen).toEqual([...scenario.expected].sort(byStart))
    },
    180_000,
  )
})
