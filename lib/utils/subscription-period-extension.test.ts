import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import type { DiscoveredSubscription } from '@/lib/types/forms'
import { consolidateSubscriptionPeriods } from '@/lib/utils/subscription-period-extension'

function segment(
  start_date: string,
  end_date: string,
  overrides: Partial<DiscoveredSubscription> = {},
): DiscoveredSubscription {
  return {
    service_name: 'Acme',
    price: 10,
    period: 'MONTHLY',
    start_date,
    end_date,
    auto_renew: true,
    ...overrides,
  }
}

describe('consolidateSubscriptionPeriods', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-24T12:00:00'))
  })
  afterEach(() => {
    vi.useRealTimers()
  })

  it('merges consecutive segments into one live run', () => {
    const [run] = consolidateSubscriptionPeriods([
      segment('2026-10-05', '2026-11-05'),
      segment('2026-11-05', '2026-12-05'),
      segment('2026-12-05', '2027-01-05'),
    ])
    expect(run).toMatchObject({
      start_date: '2026-10-05',
      end_date: '2027-01-05',
      auto_renew: true,
    })
  })

  it('stretches a run one missed receipt behind over today, on its billing day', () => {
    // The Nov 30 receipt was the last found; Dec 31's has not been seen yet.
    vi.setSystemTime(new Date('2027-01-05T12:00:00'))
    const [run] = consolidateSubscriptionPeriods([segment('2026-11-30', '2026-12-31')])
    expect(run).toMatchObject({ end_date: '2027-01-31', auto_renew: true })
  })

  it('never stretches a run the evidence says has stopped', () => {
    const [run] = consolidateSubscriptionPeriods([
      segment('2026-10-15', '2026-11-15'),
      segment('2026-11-15', '2026-12-15', { auto_renew: false }),
    ])
    expect(run).toMatchObject({ end_date: '2026-12-15', auto_renew: false })
  })

  it('keeps a cancelled run live until its last day of access, without renewing', () => {
    const [run] = consolidateSubscriptionPeriods([
      segment('2026-12-12', '2027-01-12', { auto_renew: false }),
    ])
    expect(run).toMatchObject({ end_date: '2027-01-12', auto_renew: false })
  })

  it('lets a later payment overrule an earlier stop', () => {
    const [run] = consolidateSubscriptionPeriods([
      segment('2026-10-15', '2026-11-15', { auto_renew: false }),
      segment('2026-11-15', '2026-12-15'),
      segment('2026-12-15', '2027-01-15'),
    ])
    expect(run).toMatchObject({ end_date: '2027-01-15', auto_renew: true })
  })

  it('keeps a running trial as is and drops one that ended unpaid', () => {
    const trial = (start: string, end: string) =>
      segment(start, end, { is_trial: true, trial_end_date: end, service_name: start })

    const result = consolidateSubscriptionPeriods([
      trial('2026-12-20', '2027-01-03'),
      trial('2026-12-01', '2026-12-15'),
    ])
    expect(result).toHaveLength(1)
    expect(result[0]).toMatchObject({ end_date: '2027-01-03', auto_renew: true, is_trial: true })
  })

  it('splits a lapse into a past run and a live one', () => {
    const result = consolidateSubscriptionPeriods([
      segment('2026-03-01', '2026-04-01'),
      segment('2026-09-24', '2026-10-24'),
      segment('2026-10-24', '2026-11-24'),
      segment('2026-11-24', '2026-12-24'),
      segment('2026-12-24', '2027-01-24'),
    ])
    expect(result.map((r) => [r.start_date, r.end_date, r.auto_renew])).toEqual([
      ['2026-03-01', '2026-04-01', false],
      ['2026-09-24', '2027-01-24', true],
    ])
  })
})
