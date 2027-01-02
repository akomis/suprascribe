import type { CurrencyCode } from '@/lib/utils/currency'
import type {
  GroupByOption,
  InsightData,
  InsightMode,
  InsightTab,
  PieDataItem,
  Subscription,
} from '@/lib/types/subscriptions'
import { convertCurrency } from '@/lib/utils/currency'
import { getMostRecent } from '@/lib/utils/subscription-aggregation'
import { toMonthlyCost } from '@/lib/utils'

// Inclusive month count between two dates (e.g. Jan 1 → Jan 31 = 1, not 0)
function monthsInclusive(start: Date, end: Date): number {
  return Math.max(
    0,
    (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth()) + 1,
  )
}

function sumMonthly(subs: Subscription[]): number {
  return subs.reduce((sum, s) => sum + s.monthlyCost, 0)
}

function nextExpiring(subs: Subscription[], today = new Date()): Subscription[] {
  if (subs.length === 0) return []
  const sevenDaysFromNow = new Date(today)
  sevenDaysFromNow.setDate(sevenDaysFromNow.getDate() + 7)

  return subs
    .filter((s) => {
      const endDate = new Date(s.endDate)
      return s.autoRenew && endDate >= today && endDate <= sevenDaysFromNow
    })
    .sort((a, b) => new Date(a.endDate).getTime() - new Date(b.endDate).getTime())
}

function isActiveOnDate(sub: Subscription, date: Date): boolean {
  const startDate = new Date(sub.startDate)
  const endDate = new Date(sub.endDate)
  return startDate <= date && date <= endDate
}

function getActiveSubscriptionsForMonth(subs: Subscription[], today = new Date()): Subscription[] {
  const day = new Date(today)
  day.setHours(0, 0, 0, 0)
  return subs.filter((s) => isActiveOnDate(s, day))
}

function getPastSubscriptionsForYear(
  subs: Subscription[],
  year: number,
  today = new Date(),
): Subscription[] {
  const day = new Date(today)
  day.setHours(0, 0, 0, 0)
  return subs.filter((s) => {
    const endDate = new Date(s.endDate)
    return endDate < day && endDate.getFullYear() === year
  })
}

// Does not clamp to today - use for historical/full-year calculations
function getActiveMonthsInYearFull(sub: Subscription, year: number): number {
  const effectiveStart = new Date(
    Math.max(new Date(sub.startDate).getTime(), new Date(year, 0, 1).getTime()),
  )
  const effectiveEnd = new Date(
    Math.min(new Date(sub.endDate).getTime(), new Date(year, 11, 31).getTime()),
  )
  if (effectiveEnd < effectiveStart) return 0
  return monthsInclusive(effectiveStart, effectiveEnd)
}

function calculateSpentInYear(sub: Subscription, year: number): number {
  return sub.monthlyCost * getActiveMonthsInYearFull(sub, year)
}

export function calculateServiceSpentThisYear(
  subs: { start_date: string | null; end_date: string | null; price: number | null }[],
  monthlyPrice: number,
  today = new Date(),
  period = 'MONTHLY',
): number {
  const day = new Date(today)
  day.setHours(0, 0, 0, 0)
  const jan1st = new Date(day.getFullYear(), 0, 1)

  const recordsThisYear = subs.filter((s) => {
    if (!s.start_date) return false
    const d = new Date(s.start_date)
    return d >= jan1st && d <= day
  })

  if (recordsThisYear.length > 0) {
    return recordsThisYear.reduce((sum, s) => sum + (s.price || 0), 0)
  }

  const activeRecord = subs.find((s) => {
    if (!s.start_date || !s.end_date) return false
    const start = new Date(s.start_date)
    const end = new Date(s.end_date)
    return start <= day && end >= jan1st
  })

  if (activeRecord) {
    if (period === 'YEARLY' || period === 'QUARTERLY') {
      return activeRecord.price || 0
    }
    const effectiveStart =
      new Date(activeRecord.start_date!) < jan1st ? jan1st : new Date(activeRecord.start_date!)
    const monthsElapsed =
      (day.getFullYear() - effectiveStart.getFullYear()) * 12 +
      (day.getMonth() - effectiveStart.getMonth()) +
      1
    return monthlyPrice * Math.max(0, monthsElapsed)
  }

  return 0
}

/** The row with the latest start date, ignoring rows without one. */
function latestByStartDate<T extends { start_date: string | null }>(subs: T[]): T | null {
  return subs.reduce<T | null>((latest, s) => {
    if (!s.start_date) return latest
    return latest === null || s.start_date > (latest.start_date ?? '') ? s : latest
  }, null)
}

export function calculateServiceForecastThisYear(
  subs: { start_date: string | null; end_date: string | null; price: number | null }[],
  monthlyPrice: number,
  autoRenew: boolean,
  today = new Date(),
  period = 'MONTHLY',
): number {
  const day = new Date(today)
  day.setHours(0, 0, 0, 0)

  const spent = calculateServiceSpentThisYear(subs, monthlyPrice, today, period)

  if (!autoRenew) return spent

  if (period === 'YEARLY') {
    const mostRecentSub = latestByStartDate(subs)
    return mostRecentSub?.price || spent
  }

  if (period === 'QUARTERLY') {
    const mostRecentSub = latestByStartDate(subs)
    const quarterlyPrice = mostRecentSub?.price || 0
    const quartersInYear = 4
    return quarterlyPrice * quartersInYear
  }

  const jan1st = new Date(day.getFullYear(), 0, 1)
  const dec31st = new Date(day.getFullYear(), 11, 31)

  const earliestStart = subs.reduce<Date | null>((earliest, s) => {
    if (!s.start_date) return earliest
    const d = new Date(s.start_date)
    return earliest === null || d < earliest ? d : earliest
  }, null)

  if (!earliestStart) return 0

  const effectiveStart = earliestStart < jan1st ? jan1st : earliestStart
  return monthlyPrice * monthsInclusive(effectiveStart, dec31st)
}

type RawServiceSub = {
  start_date: string | null
  end_date: string | null
  price: number | null
  period?: string | null
  currency: string
  auto_renew: boolean | null
}

type ServiceGroup = {
  subscriptions: RawServiceSub[]
  merged: { startDate: string; endDate: string }
}

function prepareServiceGroup(
  subs: RawServiceSub[],
  targetCurrency: CurrencyCode,
): { convertedSubs: RawServiceSub[]; monthlyCost: number; autoRenew: boolean; period: string } {
  const mostRecent = getMostRecent(subs)
  const period = mostRecent?.period || 'MONTHLY'
  const rawPrice = mostRecent?.price || 0
  const convertedPrice = convertCurrency(
    rawPrice,
    mostRecent?.currency as CurrencyCode,
    targetCurrency,
  )
  const monthlyCost = toMonthlyCost(convertedPrice, period)
  const convertedSubs = subs.map((s) => ({
    ...s,
    price: convertCurrency(s.price || 0, s.currency as CurrencyCode, targetCurrency),
  }))
  return { convertedSubs, monthlyCost, autoRenew: Boolean(mostRecent?.auto_renew), period }
}

export function buildInsights(
  mergedSubscriptionsList: Subscription[],
  serviceGroups: Iterable<ServiceGroup>,
  opts: {
    targetCurrency: CurrencyCode
    groupBy: GroupByOption
    mode: InsightMode
    tab: InsightTab
    year?: number
  },
): InsightData {
  const { targetCurrency, groupBy, mode, tab, year } = opts

  let totalMonthly: number
  let yearly: number
  let expiring: Subscription[]
  let pieData: PieDataItem[]

  if (tab === 'active') {
    const activeThisMonth = getActiveSubscriptionsForMonth(mergedSubscriptionsList)
    totalMonthly = sumMonthly(activeThisMonth)

    const currentYear = new Date().getFullYear()
    const jan1st = new Date(currentYear, 0, 1)
    const dec31st = new Date(currentYear, 11, 31)

    const activeGroups = Array.from(serviceGroups).filter(({ merged }) => {
      const startDate = new Date(merged.startDate)
      const endDate = new Date(merged.endDate)
      return startDate <= dec31st && endDate >= jan1st
    })

    if (mode === 'spent') {
      yearly = activeGroups.reduce((sum, { subscriptions: subs }) => {
        const { convertedSubs, monthlyCost, period } = prepareServiceGroup(subs, targetCurrency)
        return sum + calculateServiceSpentThisYear(convertedSubs, monthlyCost, undefined, period)
      }, 0)
    } else {
      yearly = activeGroups.reduce((sum, { subscriptions: subs }) => {
        const { convertedSubs, monthlyCost, autoRenew, period } = prepareServiceGroup(
          subs,
          targetCurrency,
        )
        return (
          sum +
          calculateServiceForecastThisYear(convertedSubs, monthlyCost, autoRenew, undefined, period)
        )
      }, 0)
    }

    expiring = nextExpiring(mergedSubscriptionsList)
    pieData = generatePieData(activeThisMonth, groupBy)
  } else {
    const targetYear = year || new Date().getFullYear() - 1
    const pastSubs = getPastSubscriptionsForYear(mergedSubscriptionsList, targetYear)

    totalMonthly = sumMonthly(pastSubs)
    yearly = pastSubs.reduce((sum, sub) => sum + calculateSpentInYear(sub, targetYear), 0)

    expiring = []
    pieData = generatePieData(pastSubs, groupBy)
  }

  return {
    totalMonthly,
    yearly,
    mostExpensive: null,
    leastExpensive: null,
    nextExpiring: expiring.map((sub) => ({
      name: sub.name,
      url: sub.url,
      endDate: sub.endDate,
      price: sub.price,
    })),
    pieData,
  }
}

const PIE_GROUP_KEYS: Partial<Record<GroupByOption, (s: Subscription) => string>> = {
  category: (s) => s.category || 'Other',
  paymentMethod: (s) => s.paymentMethod || 'Unknown',
  sourceEmail: (s) => s.sourceEmail || 'Manually Added',
}

function generatePieData(subs: Subscription[], groupBy: GroupByOption): PieDataItem[] {
  if (groupBy === 'service') {
    return subs.map((s) => ({ name: s.name, value: s.monthlyCost, fill: '' }))
  }

  const keyOf = PIE_GROUP_KEYS[groupBy]
  if (!keyOf) return []

  const grouped = new Map<string, number>()
  for (const s of subs) grouped.set(keyOf(s), (grouped.get(keyOf(s)) || 0) + s.monthlyCost)
  return Array.from(grouped.entries()).map(([name, value]) => ({ name, value, fill: '' }))
}
