import { describe, expect, it } from 'vitest'
import { resolveUnsubscribeUrl } from '@/lib/utils/unsubscribe'

const period = (own: string | null, curated: string | null) => ({
  unsubscribe_url: own,
  subscription_service: { unsubscribe_url: curated },
})

describe('resolveUnsubscribeUrl', () => {
  it("prefers the user's own link from any period over the curated one", () => {
    expect(resolveUnsubscribeUrl([period(null, 'curated'), period('own', 'curated')])).toBe('own')
  })

  it('falls back to the curated link, then to null', () => {
    expect(resolveUnsubscribeUrl([period(null, 'curated')])).toBe('curated')
    expect(resolveUnsubscribeUrl([period(null, null)])).toBeNull()
    expect(resolveUnsubscribeUrl([])).toBeNull()
  })
})
