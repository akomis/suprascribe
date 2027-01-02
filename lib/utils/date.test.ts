import { describe, expect, it } from 'vitest'
import { addPeriod, earliestDate, fromDateString, toDateString } from '@/lib/utils/date'

// Every input below is a real Gmail or Outlook envelope date. The first version
// of this sorted the raw strings and sliced ten characters off the winner,
// which produced "Fri, 14 Au" and made Postgres reject the entire analytics
// insert it belonged to - so a whole scan recorded nothing, cost included.
describe('earliestDate', () => {
  it('parses RFC 2822 headers rather than sorting them as text', () => {
    const headers = [
      'Fri, 14 Aug 2026 09:12:03 +0000',
      'Mon, 02 Feb 2026 23:59:00 +0200',
      'Wed, 31 Dec 2025 08:00:00 -0500',
    ]

    // Alphabetically "Fri" wins; chronologically December 2025 does.
    expect(earliestDate(headers)).toBe('2025-12-31')
  })

  // UTC, not the server's local day. A late-evening UTC timestamp read in a
  // positive offset rolls to the next date, which would make the stored value
  // depend on where the scan happened to run.
  it('renders the UTC day, whatever the server timezone', () => {
    expect(earliestDate(['2026-08-14T09:12:03Z', '2026-02-02T23:59:00Z'])).toBe('2026-02-02')
  })

  it('compares the two forms against each other', () => {
    expect(earliestDate(['2026-08-14T09:12:03Z', 'Wed, 31 Dec 2025 08:00:00 -0500'])).toBe(
      '2025-12-31',
    )
  })

  it('skips what it cannot parse instead of returning it', () => {
    expect(earliestDate(['not a date', 'Fri, 14 Aug 2026 09:12:03 +0000'])).toBe('2026-08-14')
  })

  it('returns undefined rather than a bad value when nothing parses', () => {
    expect(earliestDate([])).toBeUndefined()
    expect(earliestDate(['', 'Fri, 14 Au'])).toBeUndefined()
  })

  it('never returns a string a date column would reject', () => {
    const result = earliestDate(['Fri, 14 Aug 2026 09:12:03 +0000'])
    expect(result).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })
})

describe('fromDateString', () => {
  it('parses as local midnight so the calendar day never shifts', () => {
    const d = fromDateString('2027-01-01')
    expect([d.getFullYear(), d.getMonth(), d.getDate(), d.getHours()]).toEqual([2027, 0, 1, 0])
  })

  it('round-trips through toDateString', () => {
    expect(toDateString(fromDateString('2031-12-31'))).toBe('2031-12-31')
  })
})

describe('addPeriod', () => {
  it('renews monthly on the same day of the month, not every 30 days', () => {
    expect(addPeriod('2026-01-15', 'MONTHLY')).toBe('2026-02-15')
    expect(addPeriod('2026-03-15', 'MONTHLY')).toBe('2026-04-15')
  })

  it('clamps to the last day of a shorter month', () => {
    expect(addPeriod('2026-01-31', 'MONTHLY')).toBe('2026-02-28')
    expect(addPeriod('2028-01-31', 'MONTHLY')).toBe('2028-02-29')
    expect(addPeriod('2026-08-31', 'QUARTERLY')).toBe('2026-11-30')
  })

  it('measures several cycles from the original day, not an earlier clamp', () => {
    expect(addPeriod('2026-01-31', 'MONTHLY', 2)).toBe('2026-03-31')
  })

  it('crosses year ends and handles leap days for yearly plans', () => {
    expect(addPeriod('2026-12-10', 'MONTHLY')).toBe('2027-01-10')
    expect(addPeriod('2028-02-29', 'YEARLY')).toBe('2029-02-28')
    expect(addPeriod('2026-11-01', 'QUARTERLY')).toBe('2027-02-01')
  })

  it('steps weeks in days', () => {
    expect(addPeriod('2026-12-29', 'WEEKLY')).toBe('2027-01-05')
    expect(addPeriod('2026-12-29', 'WEEKLY', 2)).toBe('2027-01-12')
  })
})
