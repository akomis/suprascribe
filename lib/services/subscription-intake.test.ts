import { describe, expect, it } from 'vitest'
import type { SupabaseClient } from '@supabase/supabase-js'
import { intakeSubscription } from '@/lib/services/subscription-intake'
import { transformFormToDatabaseInserts } from '@/lib/utils'
import type { CreateSubscriptionFormData } from '@/lib/types/forms'

const PERSONAL_LINK = 'https://mail.example.com/unsub/person-token-123?u=42'

interface Write {
  table: string
  values: Record<string, unknown>
}

/** Just enough of the query builder for intake, recording every write. */
function fakeSupabase(existingService: { id: number; url: string | null } | null) {
  const writes: Write[] = []
  const from = (table: string) => {
    const result = () => ({
      data: table === 'SUBSCRIPTION_SERVICES' ? (existingService ?? { id: 7 }) : { id: 1 },
      error: null,
    })
    const query = {
      select: () => query,
      eq: () => query,
      is: () => Promise.resolve({ data: [], error: null }),
      maybeSingle: () => Promise.resolve({ data: existingService, error: null }),
      single: () => Promise.resolve(result()),
      insert: (values: Record<string, unknown>) => {
        writes.push({ table, values })
        return query
      },
      update: (values: Record<string, unknown>) => {
        writes.push({ table, values })
        return query
      },
      then: (resolve: (value: unknown) => unknown) => Promise.resolve(result()).then(resolve),
    }
    return query
  }
  return { client: { from } as unknown as SupabaseClient, writes }
}

const form: CreateSubscriptionFormData = {
  serviceName: 'Example',
  price: 10,
  currency: 'USD',
  period: 'MONTHLY',
  startDate: '2026-12-01',
  endDate: '2027-01-01',
  autoRenew: true,
  serviceUrl: 'https://user:secret@example.com/plans?email=person@example.com#token',
  serviceUnsubscribeUrl: PERSONAL_LINK,
}

describe('intakeSubscription keeps personal links out of the shared catalogue', () => {
  it.each([
    ['a new service', null],
    ['an existing service', { id: 7, url: null }],
  ])('for %s', async (_label, existing) => {
    const { client, writes } = fakeSupabase(existing)
    const { service, subscription } = transformFormToDatabaseInserts(form, 'user-1')

    // A caller that bypasses the types must not get a link through either.
    const unsafeService = { ...service, unsubscribe_url: PERSONAL_LINK }
    const result = await intakeSubscription(client, unsafeService, subscription)
    expect(result.ok).toBe(true)

    const catalogue = writes.filter((w) => w.table === 'SUBSCRIPTION_SERVICES')
    expect(catalogue).toHaveLength(1)
    expect(catalogue[0].values).not.toHaveProperty('unsubscribe_url')
    expect(catalogue[0].values.url).toBe('https://example.com/plans')

    const own = writes.filter((w) => w.table === 'USER_SUBSCRIPTIONS')
    expect(own).toHaveLength(1)
    expect(own[0].values.unsubscribe_url).toBe(PERSONAL_LINK)
  })
})
