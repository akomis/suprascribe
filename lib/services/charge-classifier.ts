import type { Charge, LifecycleEvent } from '@/lib/schemas/charge'
import type { BillingPeriod, DiscoveredSubscription } from '@/lib/types/forms'
import { normalizeCurrency } from '@/lib/utils/currency'
import { planBucket, serviceKey, stripCorporateSuffixes } from '@/lib/utils/service-key'
import { CYCLE_DAYS } from '@/lib/utils/subscription-period-extension'
import { addPeriod, daysBetween } from '@/lib/utils/date'

/**
 * Decides which merchants are actually subscriptions.
 *
 * This is the half of discovery that used to live inside the prompt, where it
 * could not work: recurrence is a property of a set of receipts over time, and
 * a language model shown one email at a time can only guess at it. A guess is
 * neither accurate - a parking ticket became a $50/month plan - nor repeatable:
 * two scans of the same mailbox returned 156 and 149 subscriptions.
 *
 * Pure, no I/O, no model. Same charges in, same subscriptions out.
 */

// Asymmetric on purpose. Months run 28-31 days, and receipts land late far more
// often than early (payment retries, weekend batching, timezone edges), so the
// upper bound is the looser one.
const CYCLE_WINDOW: Record<BillingPeriod, [number, number]> = {
  WEEKLY: [5, 10],
  MONTHLY: [26, 36],
  QUARTERLY: [80, 100],
  YEARLY: [330, 400],
}

const ORDERED_PERIODS: BillingPeriod[] = ['WEEKLY', 'MONTHLY', 'QUARTERLY', 'YEARLY']

// A gap may be a whole number of cycles rather than one, because retrieval only
// ever sees the receipts that matched the search query. Allowing up to three
// absorbs the ordinary case of a missed renewal email; beyond that the
// subscription genuinely lapsed and consolidateSubscriptionPeriods will split
// the run.
const MAX_SKIPPED_CYCLES = 3

// Robust coefficient of variation above which the amounts look like shopping
// rather than a plan. See the amount-variance note in classifyGroup.
const MAX_AMOUNT_VARIATION = 0.25

// How far apart two charges may be and still read as one fixed price. Covers
// tax and currency drift, not a different bill.
const MAX_PAIR_AMOUNT_DIFFERENCE = 0.1

const BNPL_NAME =
  /\bpay\s*in\s*(4|four|3|three)\b|\b(klarna|afterpay|clearpay|sezzle|zip\s?pay|affirm)\b/i

// Buying a balance is not buying a period. The model reports this as
// is_credit_purchase; this is the backstop for when it does not, the same way
// BNPL_NAME backstops installment_total. Deliberately narrow - "credit card"
// and "credit note" are excluded, and a plain "usage" is not enough on its own,
// because an invoice line reading "usage" is ordinary metered billing.
const CREDIT_NAME =
  /\b(credits?|tokens?|top[\s-]?up|topup|prepaid|refill|recharge|add\s+funds|pay[\s-]?as[\s-]?you[\s-]?go)\b/i

/**
 * Discards recurrence the source email never mentioned.
 *
 * A single charge is admitted on the strength of the email's own words, so an
 * invented word is enough to create a subscription out of a one-off purchase -
 * which is exactly what happened to a Uneed receipt whose body says "Skip the
 * waiting line, Units 1" and nothing else. The claim is dropped, not the charge:
 * the money did move, and if the same merchant bills again next month the
 * cadence will find it without needing the email to say anything at all.
 */
function groundEvidence(charge: Charge): Charge {
  if (charge.recurrence_language) return charge

  return {
    ...charge,
    stated_period: undefined,
    next_billing_date: undefined,
    renewal_evidence: charge.renewal_evidence === 'cancellation' ? 'cancellation' : 'none',
  }
}

function isCreditPurchase(charge: Charge): boolean {
  if (charge.is_credit_purchase) return true
  if (/\bcredit\s+(card|note|memo)\b/i.test(`${charge.merchant} ${charge.plan ?? ''}`)) {
    return false
  }
  return CREDIT_NAME.test(charge.merchant) || CREDIT_NAME.test(charge.plan ?? '')
}

type DropReason =
  | 'refund'
  | 'zero_amount'
  | 'order_confirmation'
  | 'installment_plan'
  | 'amount_variance'
  | 'single_charge_no_evidence'
  | 'no_cycle'
  | 'irregular_cadence'
  | 'variable_amount_pair'
  | 'weekly_pair'
  // A trial the mailbox shows no paid charge after, that cannot be shown as an
  // upcoming charge: cancelled, or missing the date, price or cycle it needs.
  | 'trial_cancelled'
  | 'trial_no_end'
  | 'trial_no_price'
  | 'trial_no_cycle'

/**
 * Which rule let a subscription through.
 *
 * Recorded because a false positive is only actionable once you know which
 * branch admitted it. "Uneed, kept on stated_period alone" says tighten that
 * branch; "kept on cadence" says the emails really did look like a plan.
 */
type KeepEvidence =
  | 'cadence'
  | 'two_charges'
  | 'stated_period'
  | 'next_billing_date'
  // A trial still running, with the price and cycle it converts to.
  | 'trial_notice'

/** Why a kept subscription will not charge again. */
type StopReason = 'cancelled' | 'failed_payments'

export interface ClassificationVerdict {
  merchant_key: string
  display_name: string
  charge_count: number
  outcome: 'recurring' | 'dropped'
  reason?: DropReason
  /** Set on a kept group: the rule that carried it. */
  evidence?: KeepEvidence
  period?: BillingPeriod
  median_gap_days?: number
  total_amount: number
  /** Set on a kept group the lifecycle evidence says has stopped renewing. */
  stopped?: StopReason
}

interface ClassificationResult {
  /** One segment per charge. Spans are never merged here - that is run-splitting's job. */
  subscriptions: DiscoveredSubscription[]
  /** Every group's outcome, including the drops and why. Feeds telemetry and the review UI. */
  verdicts: ClassificationVerdict[]
  /**
   * Charges discarded as balance top-ups before grouping. Counted rather than
   * given verdicts, because they never form a group - but a mailbox where this
   * dominates is one where the rule needs looking at.
   */
  creditPurchases: number
}

function median(values: number[]): number {
  if (values.length === 0) return 0
  const sorted = [...values].sort((a, b) => a - b)
  const mid = Math.floor(sorted.length / 2)
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid]
}

function periodForGap(gap: number): BillingPeriod | undefined {
  return ORDERED_PERIODS.find((p) => gap >= CYCLE_WINDOW[p][0] && gap <= CYCLE_WINDOW[p][1])
}

/** Half the width of a cycle's acceptance window, which is its per-cycle slack. */
function cycleSlack(period: BillingPeriod): number {
  const [low, high] = CYCLE_WINDOW[period]
  return (high - low) / 2
}

/**
 * The cycle that explains every gap, allowing a gap to span several cycles.
 *
 * Tested against each candidate cycle rather than against the median gap. The
 * median is not a cycle: a run with gaps of 30 and 60 days - one renewal email
 * the mailbox search never matched, which is the common case, not the edge one
 * - has a median of 45, and 45 is neither monthly nor anything else. Slack
 * grows with the number of cycles skipped, since two missed months accumulate
 * two months of drift.
 */
function fitPeriod(gaps: number[]): BillingPeriod | undefined {
  return ORDERED_PERIODS.find((period) => {
    const cycle = CYCLE_DAYS[period]
    return gaps.every((gap) => {
      const cycles = Math.round(gap / cycle)
      if (cycles < 1 || cycles > MAX_SKIPPED_CYCLES) return false
      return Math.abs(gap - cycles * cycle) <= cycles * cycleSlack(period)
    })
  })
}

/** Nearest cycle to an arbitrary span, used when only a next_billing_date is known. */
function snapToPeriod(gap: number): BillingPeriod | undefined {
  if (gap <= 0) return undefined
  const exact = periodForGap(gap)
  if (exact) return exact
  // Outside every window, fall back to the closest cycle length, but only when
  // it is within half a cycle - otherwise the span means nothing.
  let best: BillingPeriod | undefined
  let bestDistance = Infinity
  for (const p of ORDERED_PERIODS) {
    const distance = Math.abs(gap - CYCLE_DAYS[p])
    if (distance < bestDistance && distance <= CYCLE_DAYS[p] / 2) {
      best = p
      bestDistance = distance
    }
  }
  return best
}

/**
 * Whether the email itself says this charge recurs.
 *
 * stated_period counts. The prompt only sets it when the email names a cycle in
 * so many words - "$12/month", "billed annually" - which is the email saying it
 * recurs just as plainly as "your subscription renews". Leaving it out made the
 * lone-charge gate reject receipts it would then have happily taken a period
 * from, and single_charge_no_evidence became the top drop reason on every
 * mailbox measured.
 *
 * A renewal notice counts for the same reason: announcing an upcoming charge is
 * what recurring means.
 */
function hasRenewalEvidence(charge: Charge): boolean {
  return (
    charge.renewal_evidence === 'recurring_wording' ||
    charge.renewal_evidence === 'next_date_stated' ||
    charge.doc_type === 'renewal_notice' ||
    Boolean(charge.next_billing_date) ||
    Boolean(charge.stated_period)
  )
}

/**
 * Buy-now-pay-later split into equal instalments.
 *
 * Four equal payments a fortnight apart is a textbook consistent cadence, so
 * cadence alone cannot reject it. Each signal below is individually too weak to
 * act on - a real product could be called "Pay in 4 Weekly Planner", and a
 * genuine biweekly subscription also has even spacing - so two are required.
 * "Payment 2 of 4" read verbatim off the email is worth two on its own.
 */
function installmentScore(charges: Charge[]): number {
  let score = 0

  if (charges.some((c) => BNPL_NAME.test(c.merchant) || BNPL_NAME.test(c.plan ?? ''))) score += 1

  if (charges.some((c) => c.installment_total != null && c.installment_total <= 6)) score += 2

  const amounts = charges.map((c) => c.amount)
  const spread = Math.max(...amounts) - Math.min(...amounts)
  const gaps = consecutiveGaps(charges)
  const gap = median(gaps)
  // Exact to the cent across several charges: BNPL splits a total into equal
  // quarters, whereas real price drift is never that precise.
  if (charges.length >= 3 && charges.length <= 6 && spread <= 0.02 && gap >= 12 && gap <= 16) {
    score += 1
  }

  return score
}

function consecutiveGaps(charges: Charge[]): number[] {
  const dates = [...new Set(charges.map((c) => c.charge_date))].sort()
  const gaps: number[] = []
  for (let i = 1; i < dates.length; i++) gaps.push(daysBetween(dates[i - 1], dates[i]))
  return gaps
}

/**
 * Whether the amounts look like one plan rather than a shopping history.
 *
 * Median absolute deviation, not standard deviation: a single annual add-on on
 * an otherwise monthly plan would dominate a stddev and kill a real
 * subscription, while MAD ignores it. A price rise is a step, not noise - half
 * the points sit at each level - so even a 50% mid-run increase stays well
 * under the threshold, whereas a retailer's amounts ($2 to $165) land far above
 * it. The two populations are separated by a wide empty gap, which is why the
 * exact threshold does not need to be precise.
 */
function amountVariation(charges: Charge[]): number {
  const amounts = charges.map((c) => c.amount)
  const med = median(amounts)
  if (med === 0) return 0
  return median(amounts.map((a) => Math.abs(a - med))) / med
}

/**
 * Usage-based plans (API credits, metered hosting) are genuinely recurring with
 * genuinely variable amounts, so they need a way past the variance gate - but
 * only on explicit evidence, never on the amounts alone.
 */
function looksMeteredButRecurring(charges: Charge[]): boolean {
  // Two separate emails naming the same cycle. Spelled out rather than reusing
  // hasRenewalEvidence so widening that gate cannot quietly widen this one.
  const stated = charges.map((c) => c.stated_period).filter(Boolean)
  return stated.length >= 2 && new Set(stated).size === 1
}

/**
 * The cycle a group is on.
 *
 * Gaps come from `segments` - the charges that actually moved money - while
 * evidence is read from the whole `group`. A renewal notice dated a week before
 * the receipt it announces is a real timeline point but not a payment, and
 * counting it as one turns a monthly plan's 30-day rhythm into gaps of 23 and 7,
 * which fits WEEKLY and nothing else.
 */
function pairAmountsDiffer([a, b]: Charge[]): boolean {
  const larger = Math.max(Math.abs(a.amount), Math.abs(b.amount))
  if (larger === 0) return false
  return Math.abs(a.amount - b.amount) / larger > MAX_PAIR_AMOUNT_DIFFERENCE
}

function detectCadence(
  segments: Charge[],
  group: Charge[],
): {
  period?: BillingPeriod
  medianGap?: number
  reason?: DropReason
  evidence?: KeepEvidence
} {
  const gaps = consecutiveGaps(segments)
  const statedInGroup = group.find((c) => c.stated_period)?.stated_period

  if (gaps.length === 0) {
    // A lone charge. Only the emails' own words can make it a subscription -
    // including a renewal notice sitting alongside the receipt.
    const [only] = segments
    if (!group.some(hasRenewalEvidence)) return { reason: 'single_charge_no_evidence' }

    if (statedInGroup) return { period: statedInGroup, evidence: 'stated_period' }

    const nextDate =
      only.next_billing_date ?? group.find((c) => c.next_billing_date)?.next_billing_date
    if (nextDate) {
      const period = snapToPeriod(daysBetween(only.charge_date, nextDate))
      if (period) return { period, evidence: 'next_billing_date' }
    }
    // Recurring, but on an unknown cycle - which cannot be put on a dashboard.
    return { reason: 'no_cycle' }
  }

  if (gaps.length === 1) {
    const corroborated = group.some(hasRenewalEvidence)
    const period = periodForGap(gaps[0])

    // Two charges roughly a year apart are weak evidence on their own: annual
    // fees, permit renewals and anniversary purchases all look like this, and
    // two parking tickets twelve months apart would otherwise become a yearly
    // subscription. Sub-annual cadences are far harder to produce by accident,
    // so only the yearly case needs the email to actually say something.
    if (period === 'YEARLY' && !corroborated) return { reason: 'single_charge_no_evidence' }

    // Two charges of different sizes, from emails that never mention recurring,
    // are what pay-as-you-go billing looks like: Apify invoiced $34.51 then
    // $25.09 a month apart, "payment successful" and nothing else, beside the
    // $29 Starter plan the same mailbox named. A fixed plan bills the same
    // price each cycle, and with only two charges the variance gate cannot tell
    // the difference - each sits the same distance from their median. Checked
    // against recurrence_language, which is measured in code rather than
    // claimed by the model.
    if (period && !group.some((c) => c.recurrence_language) && pairAmountsDiffer(segments)) {
      return { reason: 'variable_amount_pair' }
    }

    // A week between two charges is as likely an upgrade, a top-up or a second
    // purchase as a weekly plan: Decodo billed $33.32 and then $34.51 seven days
    // later for an "8 GB plan" with a monthly allowance, and this branch called
    // it WEEKLY. Weekly takes a third charge (fitPeriod below) or the email
    // saying so; any other cycle the email states still wins.
    if (period === 'WEEKLY' && statedInGroup !== 'WEEKLY') {
      if (statedInGroup) {
        return { period: statedInGroup, medianGap: gaps[0], evidence: 'stated_period' }
      }
      return { reason: 'weekly_pair' }
    }
    if (period) return { period, medianGap: gaps[0], evidence: 'two_charges' }

    // A spacing that matches no cycle. The printed word still counts: a plan
    // billed annually can be collected in two instalments.
    if (statedInGroup)
      return { period: statedInGroup, medianGap: gaps[0], evidence: 'stated_period' }
    return { reason: 'irregular_cadence' }
  }

  const period = fitPeriod(gaps)
  if (!period) return { reason: 'irregular_cadence' }

  return { period, medianGap: median(gaps), evidence: 'cadence' }
}

// A merchant string the sender's own system cut short, e.g. a bank statement
// descriptor. Reported verbatim by the model and repaired here, never guessed at.
const TRUNCATED_NAME = /(\.{2,}|…)\s*$/

/** The fullest name seen for a group, so a truncated stub never wins over a complete one. */
function fullestName(names: (string | undefined)[]): string {
  const trimmed = names.map((n) => n?.trim()).filter((n): n is string => Boolean(n))
  const untruncated = trimmed.filter((n) => !TRUNCATED_NAME.test(n))
  const pool = untruncated.length > 0 ? untruncated : trimmed
  return pool.sort((a, b) => b.length - a.length)[0] ?? ''
}

function words(value: string): string[] {
  return value.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []
}

/**
 * What the card should read: the product plus its tier.
 *
 * The tier belongs in the name, not just in the grouping key. Without it
 * "Netflix Premium" and "Netflix Standard" are two cards both saying "Netflix"
 * at two different prices, which reads as a duplicate rather than as two plans.
 *
 * Every charge in a group shares a plan bucket, so any member's plan string
 * describes all of them. The shortest is taken because it is the one least
 * likely to carry billing prose - "Pro" rather than "Pro plan, billed monthly".
 */
/**
 * Puts notices that announce the same charge on the date they announce.
 *
 * A biller that reminds twice per cycle ("due in 7 days", "due in 2 days")
 * turns one monthly charge into two timeline points five days apart, and the
 * gaps between notice dates (5, 25, 5) fit no cycle: Postoria Pro, a plain
 * monthly plan, was dropped as irregular. Two or more notices naming one
 * next_billing_date are evidence of a single charge on that date, so they
 * collapse onto it, keeping the latest notice's price.
 *
 * A notice alone keeps its own date. Its next_billing_date may be the charge it
 * announces, or the cycle after the one it confirms ("renewed today, next on
 * 2026-12-25"), and nothing in one email says which.
 */
function collapseNotices(notices: Charge[]): Charge[] {
  const byAnnouncedDate = new Map<string, Charge[]>()
  for (const notice of notices) {
    const date = notice.next_billing_date
    if (!date || date < notice.charge_date) continue
    byAnnouncedDate.set(date, [...(byAnnouncedDate.get(date) ?? []), notice])
  }

  const collapsed = new Set<Charge>()
  const points: Charge[] = []
  for (const [date, group] of byAnnouncedDate) {
    if (group.length < 2) continue
    group.forEach((notice) => collapsed.add(notice))
    points.push({ ...group[group.length - 1], charge_date: date })
  }

  return [...points, ...notices.filter((notice) => !collapsed.has(notice))].sort((a, b) =>
    a.charge_date.localeCompare(b.charge_date),
  )
}

function displayNameFor(charges: { merchant: string; plan?: string }[]): string {
  // The legal suffix is stripped before the fullest name is picked, or the
  // longest spelling wins on the suffix alone: forwarded copies said "Railway
  // Corporation" where the originals said "Railway", and the group key already
  // treated them as one.
  const merchant = fullestName(charges.map((c) => c.merchant && stripCorporateSuffixes(c.merchant)))
  const plan = charges
    .map((c) => c.plan?.trim())
    .filter((p): p is string => Boolean(p))
    .sort((a, b) => a.length - b.length)[0]

  if (!plan) return merchant

  // Whole words, not a substring test: "Proton" contains "pro" without being
  // the Pro tier, and suppressing the tier there would lose it entirely.
  const merchantWords = new Set(words(merchant))
  const planWords = words(plan)
  if (planWords.length > 0 && planWords.every((word) => merchantWords.has(word))) return merchant

  return `${merchant} ${plan}`
}

function firstDefined<T>(charges: Charge[], pick: (c: Charge) => T | undefined): T | undefined {
  for (const charge of charges) {
    const value = pick(charge)
    if (value !== undefined && value !== null && value !== '') return value
  }
  return undefined
}

function groupKey(charge: Charge): string {
  const currency = normalizeCurrency(charge.currency) ?? ''
  return `${serviceKey(charge.merchant)}::${planBucket(charge.plan)}::${currency}`
}

/**
 * Folds a group whose every name was cut short into its unabbreviated sibling.
 *
 * "Ancestry.com Operati..." and "Ancestry.com Operations" cannot match by
 * equality, because the bank really did delete those characters. Prefix
 * matching would be reckless in general - "Apple" would swallow "Apple TV" -
 * so it is gated twice: the group must consist entirely of visibly truncated
 * names, and exactly one untruncated key may match. Anything ambiguous is left
 * alone rather than guessed at.
 */
function absorbTruncatedKeys(groups: Map<string, Charge[]>): void {
  const truncatedKeys = [...groups.entries()]
    .filter(([, charges]) => charges.every((c) => TRUNCATED_NAME.test(c.merchant.trim())))
    .map(([key]) => key)

  for (const key of truncatedKeys) {
    const [name, plan, currency] = key.split('::')
    if (!name) continue

    const candidates = [...groups.keys()].filter((other) => {
      if (other === key) return false
      const [otherName, otherPlan, otherCurrency] = other.split('::')
      return (
        otherPlan === plan &&
        otherCurrency === currency &&
        otherName.length > name.length &&
        otherName.startsWith(name)
      )
    })

    if (candidates.length !== 1) continue

    const source = groups.get(key)
    const target = groups.get(candidates[0])
    if (!source || !target) continue

    target.push(...source)
    groups.delete(key)
  }
}

// How far apart two emails for one payment may be dated: a processor receipt
// and the merchant's own invoice, or a receipt and its forwarded copy.
const DUPLICATE_WINDOW_DAYS = 4

// An invoice is issued before it is paid. The receipt that settles it can land
// days later, and the two are one payment, not two cycles.
const INVOICE_SETTLEMENT_DAYS = 10

const DUPLICATE_AMOUNT_TOLERANCE = 0.01

// How strongly a document proves that money moved. A receipt beats the invoice
// it settles; "other" sits between because it is usually a payment
// confirmation with an unusual subject.
const PAYMENT_PROOF_RANK: Partial<Record<Charge['doc_type'], number>> = {
  receipt: 0,
  other: 1,
  invoice_due: 2,
  order_confirmation: 3,
}

function sameAmount(a: Charge, b: Charge): boolean {
  const larger = Math.max(Math.abs(a.amount), Math.abs(b.amount))
  if (larger === 0) return a.amount === b.amount
  return Math.abs(a.amount - b.amount) / larger <= DUPLICATE_AMOUNT_TOLERANCE
}

/**
 * Folds several emails about one payment into one point.
 *
 * One payment often produces two emails - a Stripe receipt and the merchant's
 * own invoice, an "invoice due" and then its receipt, a receipt and a forwarded
 * copy - dated a day or three apart. Counted as two payments they put a 1-3 day
 * gap into the cadence, which fits no cycle, and the whole subscription was
 * dropped as irregular. Same amount, a few days apart: one payment, dated by
 * the strongest proof of it, keeping whatever either email said.
 *
 * Renewal notices pass through untouched; collapseNotices owns those.
 */
function collapseDuplicatePayments(sorted: Charge[]): Charge[] {
  const points: Charge[] = []

  for (const charge of sorted) {
    if (charge.doc_type === 'renewal_notice') {
      points.push(charge)
      continue
    }

    const twinIndex = points.findLastIndex((point) => {
      if (point.doc_type === 'renewal_notice' || !sameAmount(point, charge)) return false
      const window =
        point.doc_type === 'invoice_due' && charge.doc_type !== 'invoice_due'
          ? INVOICE_SETTLEMENT_DAYS
          : DUPLICATE_WINDOW_DAYS
      return daysBetween(point.charge_date, charge.charge_date) <= window
    })

    if (twinIndex === -1) {
      points.push(charge)
      continue
    }

    const twin = points[twinIndex]
    const rank = (c: Charge) => PAYMENT_PROOF_RANK[c.doc_type] ?? 9
    const [winner, loser] = rank(charge) < rank(twin) ? [charge, twin] : [twin, charge]
    points[twinIndex] = {
      ...winner,
      stated_period: winner.stated_period ?? loser.stated_period,
      next_billing_date: winner.next_billing_date ?? loser.next_billing_date,
      receipt_url: winner.receipt_url ?? loser.receipt_url,
      service_url: winner.service_url ?? loser.service_url,
      recurrence_language: winner.recurrence_language || loser.recurrence_language,
    }
  }

  return points
}

/**
 * Gives a charge that omitted its currency the one its merchant bills in.
 *
 * Currency is part of the group key, so a receipt where Stage A left it out
 * formed a group of its own and its siblings lost a point of their cadence.
 * Only filled when every charge from that merchant that names a currency names
 * the same one - a merchant billing in two currencies is left alone.
 */
function fillMissingCurrency(charges: Charge[]): Charge[] {
  const currencies = new Map<string, Set<string>>()
  for (const charge of charges) {
    const currency = normalizeCurrency(charge.currency)
    if (!currency) continue
    const key = serviceKey(charge.merchant)
    currencies.set(key, (currencies.get(key) ?? new Set()).add(currency))
  }

  return charges.map((charge) => {
    if (normalizeCurrency(charge.currency)) return charge
    const known = currencies.get(serviceKey(charge.merchant))
    return known?.size === 1 ? { ...charge, currency: [...known][0] } : charge
  })
}

// How close a plan-less charge's amount must be to a plan's usual price to be
// read as that plan.
const PLAN_AMOUNT_TOLERANCE = 0.1

/**
 * Puts a receipt that did not name its plan into the merchant's one plan, when
 * its amount says that is what it paid for.
 *
 * The plan is part of the group key, so "Pro" on three receipts and nothing on
 * the fourth split one subscription in two. Joining them is gated on evidence,
 * never on the merchant alone: the merchant must have exactly one named plan
 * bucket, in the same currency, and the amount must sit within 10% of that
 * plan's median price. A merchant that also sells credits or usage at other
 * prices keeps those apart - the merge that once hid Apify's credits behind its
 * Starter plan had no amount test at all.
 */
function fillMissingPlan(charges: Charge[]): Charge[] {
  const planned = new Map<string, Charge[]>()
  for (const charge of charges) {
    if (!planBucket(charge.plan)) continue
    const key = serviceKey(charge.merchant)
    planned.set(key, [...(planned.get(key) ?? []), charge])
  }

  return charges.map((charge) => {
    if (planBucket(charge.plan)) return charge
    const siblings = planned.get(serviceKey(charge.merchant))
    if (!siblings) return charge
    if (new Set(siblings.map((c) => planBucket(c.plan))).size !== 1) return charge

    const currency = normalizeCurrency(charge.currency)
    const sameCurrency = siblings.filter((c) => normalizeCurrency(c.currency) === currency)
    if (sameCurrency.length === 0) return charge

    const typical = median(sameCurrency.map((c) => c.amount))
    if (typical <= 0 || Math.abs(charge.amount - typical) / typical > PLAN_AMOUNT_TOLERANCE) {
      return charge
    }

    const plan = sameCurrency.map((c) => c.plan!.trim()).sort((a, b) => a.length - b.length)[0]
    return { ...charge, plan }
  })
}

/**
 * When the current period ends: the next billing date.
 *
 * The email's own word wins when it gives one. A receipt or notice dated on or
 * after the latest payment that prints a next charge date about one cycle out
 * is the biller saying exactly when it will charge again - more precise than
 * any arithmetic, and the only source that knows about a moved billing day.
 * A notice may announce a date close ahead (it is sent days before the charge),
 * so for notices any date up to one and a half cycles out counts.
 *
 * Otherwise one calendar cycle after the payment: the same day next month, not
 * 30 days later.
 */
function currentPeriodEnd(lastPaid: Charge, group: Charge[], period: BillingPeriod): string {
  const cycle = CYCLE_DAYS[period]
  const stated = group
    .filter((c) => c.next_billing_date && c.charge_date >= lastPaid.charge_date)
    .filter((c) => {
      const gap = daysBetween(lastPaid.charge_date, c.next_billing_date!)
      const low = c.doc_type === 'renewal_notice' ? 1 : cycle / 2
      return gap >= low && gap <= cycle * 1.5
    })
    .sort((a, b) => a.charge_date.localeCompare(b.charge_date))
    .at(-1)

  return stated?.next_billing_date ?? addPeriod(lastPaid.charge_date, period)
}

const STOPPING_EVENTS: LifecycleEvent['kind'][] = ['cancelled', 'expired']
const TRIAL_EVENTS: LifecycleEvent['kind'][] = ['trial_started', 'trial_ends']

// A card declined this many times since the last successful payment, with no
// success after, means the subscription lapsed. One decline is often retried
// successfully a day later; repeated declines with nothing after are not.
const FAILED_PAYMENTS_TO_LAPSE = 2

/** A group the cadence test kept, waiting for its lifecycle to be decided. */
interface KeptGroup {
  key: string
  merchantKey: string
  bucket: string
  displayName: string
  period: BillingPeriod
  /** Payment points in date order. */
  paid: Charge[]
  /** Every charge of the group, for evidence and metadata. */
  group: Charge[]
  verdict: ClassificationVerdict
}

/**
 * The kept group a merchant-level signal - an event, a declined payment -
 * belongs to.
 *
 * Matched on merchant and plan bucket, never on currency: a cancellation notice
 * rarely prints a price. A signal naming no plan, or a plan no group has, goes
 * to the merchant's most recently paid group, which is the one that can still
 * be cancelled.
 */
function matchKeptGroup(
  kept: KeptGroup[],
  merchant: string,
  plan: string | undefined,
): KeptGroup | undefined {
  const merchantKey = serviceKey(merchant)
  const bucket = planBucket(plan)
  const sameMerchant = kept.filter((g) => g.merchantKey === merchantKey)
  const samePlan = bucket ? sameMerchant.filter((g) => g.bucket === bucket) : []
  const pool = samePlan.length > 0 ? samePlan : sameMerchant
  return pool
    .sort((a, b) => a.paid.at(-1)!.charge_date.localeCompare(b.paid.at(-1)!.charge_date))
    .at(-1)
}

/**
 * Whether, and from when, a kept subscription has stopped renewing.
 *
 * Cadence alone cannot tell "the next receipt has not arrived yet" from "it
 * never will", so a subscription cancelled last week used to stay live and keep
 * being rolled forward. Two kinds of evidence say otherwise:
 *
 * - a cancellation or expiry notice dated on or after the latest payment. Its
 *   effective date, when it gives one, is the last day of access; without one
 *   the paid-up period runs out as normal. A notice older than the latest
 *   payment describes an earlier run the user later restarted.
 * - repeated declined payments after the latest success, with none after.
 */
function stopFor(
  group: KeptGroup,
  events: LifecycleEvent[],
  declines: Charge[],
  periodEnd: string,
): { reason: StopReason; end: string } | undefined {
  const lastPaidDate = group.paid.at(-1)!.charge_date

  const cancellation = events
    .filter((e) => STOPPING_EVENTS.includes(e.kind) && e.email_date >= lastPaidDate)
    .sort((a, b) => a.email_date.localeCompare(b.email_date))
    .at(-1)
  if (cancellation) {
    const effective = cancellation.effective_date
    const end = effective && effective >= lastPaidDate ? effective : periodEnd
    return { reason: 'cancelled', end }
  }

  const declinedSince = new Set(
    declines.filter((d) => d.charge_date > lastPaidDate).map((d) => d.charge_date),
  )
  if (declinedSince.size >= FAILED_PAYMENTS_TO_LAPSE) {
    return { reason: 'failed_payments', end: periodEnd }
  }

  return undefined
}

/** One merchant's trial, assembled from every trial notice and $0 trial charge. */
interface TrialSignals {
  merchant: string
  plan?: string
  merchantKey: string
  bucket: string
  start: string
  end?: string
  nextAmount?: number
  currency?: string
  period?: BillingPeriod
  names: { merchant: string; plan?: string }[]
  serviceUrl?: string
}

function gatherTrials(events: LifecycleEvent[], trialCharges: Charge[]): TrialSignals[] {
  const trials = new Map<string, TrialSignals>()

  const signal = (merchant: string, plan: string | undefined, date: string): TrialSignals => {
    const merchantKey = serviceKey(merchant)
    const bucket = planBucket(plan)
    const key = `${merchantKey}::${bucket}`
    const existing = trials.get(key)
    if (existing) {
      if (date < existing.start) existing.start = date
      existing.names.push({ merchant, plan })
      return existing
    }
    const created: TrialSignals = {
      merchant,
      plan,
      merchantKey,
      bucket,
      start: date,
      names: [{ merchant, plan }],
    }
    trials.set(key, created)
    return created
  }

  // Oldest first, so the latest notice's price and dates win.
  const ordered = [...events]
    .filter((e) => TRIAL_EVENTS.includes(e.kind))
    .sort((a, b) => a.email_date.localeCompare(b.email_date))
  for (const event of ordered) {
    const trial = signal(event.merchant, event.plan, event.email_date)
    trial.end = event.effective_date ?? trial.end
    trial.nextAmount = event.next_amount ?? trial.nextAmount
    trial.currency = normalizeCurrency(event.currency) ?? trial.currency
    trial.period = event.stated_period ?? trial.period
  }

  for (const charge of [...trialCharges].sort((a, b) =>
    a.charge_date.localeCompare(b.charge_date),
  )) {
    const trial = signal(charge.merchant, charge.plan, charge.charge_date)
    trial.end = trial.end ?? charge.next_billing_date
    trial.period = trial.period ?? charge.stated_period
    trial.currency = trial.currency ?? normalizeCurrency(charge.currency)
    trial.serviceUrl = trial.serviceUrl ?? charge.service_url
  }

  return [...trials.values()]
}

// A paid charge this close before a trial's first notice still counts as the
// trial converting: notices and receipts are not always dated in order.
const TRIAL_CONVERSION_SLACK_DAYS = 3

export function classifyCharges(
  charges: Charge[],
  events: LifecycleEvent[] = [],
): ClassificationResult {
  let creditPurchases = 0
  const payments: Charge[] = []
  const declines: Charge[] = []
  const trialCharges: Charge[] = []

  for (const raw of charges) {
    const charge = groundEvidence(raw)
    // A refund reverses money rather than moving it, and an order confirmation
    // that says nothing about renewing is a retail purchase. Neither is a
    // charge, and neither may contribute to a cadence.
    if (charge.is_refund || charge.doc_type === 'refund') continue
    // A declined card moved no money. Retries come days apart, so they read as
    // noise today - but a card failing every month for a year would otherwise
    // be a perfect monthly cadence of payments that never happened. Cursor's
    // five "$20.00 payment was unsuccessful" emails reached here as $20 charges.
    // Kept aside instead: repeated declines after the last success are how a
    // lapsed subscription announces itself.
    if (charge.doc_type === 'failed_payment') {
      declines.push(charge)
      continue
    }
    if (charge.doc_type === 'order_confirmation' && charge.renewal_evidence === 'none') continue
    // A $0 trial moved no money either, and dated a week or two before the
    // first real charge it put a gap into the cadence that fit no cycle. It is
    // trial evidence, not a payment.
    if (charge.amount <= 0) {
      if (charge.is_trial) trialCharges.push(charge)
      continue
    }

    // Credits are the hardest false positive the classifier faces, because they
    // come from companies that genuinely do sell subscriptions and often arrive
    // on a regular cadence. Buying 20 credits monthly is a habit, not a plan.
    // Dropped here rather than in a verdict so they never form a group, never
    // supply a gap, and can never be mistaken for the plan sold alongside them.
    if (isCreditPurchase(charge)) {
      creditPurchases += 1
      continue
    }

    payments.push(charge)
  }

  const groups = new Map<string, Charge[]>()
  for (const charge of fillMissingPlan(fillMissingCurrency(payments))) {
    const key = groupKey(charge)
    const existing = groups.get(key)
    if (existing) existing.push(charge)
    else groups.set(key, [charge])
  }

  absorbTruncatedKeys(groups)

  const verdicts: ClassificationVerdict[] = []
  const kept: KeptGroup[] = []

  for (const [key, group] of groups) {
    const sorted = [...group].sort((a, b) => a.charge_date.localeCompare(b.charge_date))
    const displayName = displayNameFor(sorted)
    const totalAmount = sorted.reduce((sum, c) => sum + c.amount, 0)
    // Several emails for one payment are one point everywhere a count, a gap
    // or a spread of amounts is measured. Evidence is still read from them all.
    const points = collapseDuplicatePayments(sorted)

    const drop = (reason: DropReason, period?: BillingPeriod, medianGap?: number) => {
      verdicts.push({
        merchant_key: key,
        display_name: displayName,
        charge_count: sorted.length,
        outcome: 'dropped',
        reason,
        period,
        median_gap_days: medianGap,
        total_amount: totalAmount,
      })
    }

    if (installmentScore(points) >= 2) {
      drop('installment_plan')
      continue
    }

    // Two charges cannot tell a price change from a shopping history: the
    // variance of a pair is just the gap between its two amounts. When the
    // email itself talks about recurring, the pair is a plan whose price moved -
    // Meshy billed $10 then $20, "Launch 50% OFF - Pro Monthly", a month apart.
    // A pair whose emails say nothing goes on to variable_amount_pair instead.
    const pairSaysRecurring = points.length === 2 && points.some((c) => c.recurrence_language)
    if (
      amountVariation(points) > MAX_AMOUNT_VARIATION &&
      !looksMeteredButRecurring(points) &&
      !pairSaysRecurring
    ) {
      drop('amount_variance')
      continue
    }

    // A renewal notice proves recurrence but moves no money, so it informs the
    // verdict without becoming a segment or a gap. When notices are the only
    // thing the mailbox held, though, dropping the group loses a subscription
    // the email explicitly says is live and even prices - so the notice becomes
    // the segment instead.
    const receipts = points.filter((c) => c.doc_type !== 'renewal_notice')
    const paid =
      receipts.length > 0 ? receipts : collapseNotices(points.filter((c) => c.amount > 0))
    if (paid.length === 0) {
      drop('zero_amount')
      continue
    }

    const { period, medianGap, reason, evidence } = detectCadence(paid, sorted)
    if (!period) {
      drop(reason ?? 'irregular_cadence', undefined, medianGap)
      continue
    }

    const verdict: ClassificationVerdict = {
      merchant_key: key,
      display_name: displayName,
      charge_count: sorted.length,
      outcome: 'recurring',
      evidence,
      period,
      median_gap_days: medianGap,
      total_amount: totalAmount,
    }
    verdicts.push(verdict)

    const [merchantKey, bucket] = key.split('::')
    kept.push({ key, merchantKey, bucket, displayName, period, paid, group: sorted, verdict })
  }

  // Merchant-level signals go to the group they describe.
  const eventsFor = new Map<KeptGroup, LifecycleEvent[]>()
  for (const event of events) {
    if (!STOPPING_EVENTS.includes(event.kind)) continue
    const target = matchKeptGroup(kept, event.merchant, event.plan)
    if (target) eventsFor.set(target, [...(eventsFor.get(target) ?? []), event])
  }
  const declinesFor = new Map<KeptGroup, Charge[]>()
  for (const decline of declines) {
    const target = matchKeptGroup(kept, decline.merchant, decline.plan)
    if (target) declinesFor.set(target, [...(declinesFor.get(target) ?? []), decline])
  }

  const subscriptions: DiscoveredSubscription[] = []

  for (const kg of kept) {
    const { paid, group, period, displayName } = kg
    const lastPaid = paid.at(-1)!
    const periodEnd = currentPeriodEnd(lastPaid, group, period)
    const stop = stopFor(kg, eventsFor.get(kg) ?? [], declinesFor.get(kg) ?? [], periodEnd)
    if (stop) kg.verdict.stopped = stop.reason

    const currency = firstDefined(group, (c) => normalizeCurrency(c.currency))
    const category = firstDefined(group, (c) => c.category)
    const serviceUrl = firstDefined(group, (c) => c.service_url)
    const receiptUrl = firstDefined(group, (c) => c.receipt_url)

    paid.forEach((charge, i) => {
      const isLast = i === paid.length - 1
      subscriptions.push({
        service_name: displayName,
        price: charge.amount,
        period,
        currency,
        start_date: charge.charge_date,
        // One segment per charge, ending where its paid-up period does. Never a
        // merged span: where a run starts and stops is run-splitting's job.
        end_date: isLast ? (stop?.end ?? periodEnd) : addPeriod(charge.charge_date, period),
        category,
        service_url: serviceUrl,
        receipt_url: receiptUrl,
        is_trial: charge.is_trial || undefined,
        // False only where the evidence says it will not charge again.
        // consolidateSubscriptionPeriods decides the rest from whether the run
        // still covers today, and never extends a run marked false.
        auto_renew: !(isLast && stop),
      })
    })
  }

  // Trials the mailbox shows no paid charge after: an upcoming charge the user
  // has not seen yet, which is exactly what a tracker should warn about.
  for (const trial of gatherTrials(events, trialCharges)) {
    const converted = matchKeptGroup(kept, trial.merchant, trial.plan)?.paid.some(
      (c) => daysBetween(trial.start, c.charge_date) >= -TRIAL_CONVERSION_SLACK_DAYS,
    )
    if (converted) continue

    const key = `${trial.merchantKey}::${trial.bucket}::trial`
    const displayName = displayNameFor(trial.names)
    const verdict: ClassificationVerdict = {
      merchant_key: key,
      display_name: displayName,
      charge_count: 0,
      outcome: 'dropped',
      total_amount: 0,
    }

    const cancelled = events.some(
      (e) =>
        STOPPING_EVENTS.includes(e.kind) &&
        serviceKey(e.merchant) === trial.merchantKey &&
        e.email_date >= trial.start,
    )
    const reason: DropReason | undefined = cancelled
      ? 'trial_cancelled'
      : !trial.end || trial.end <= trial.start
        ? 'trial_no_end'
        : !trial.nextAmount || trial.nextAmount <= 0
          ? 'trial_no_price'
          : !trial.period
            ? 'trial_no_cycle'
            : undefined

    if (reason) {
      verdicts.push({ ...verdict, reason })
      continue
    }

    verdicts.push({
      ...verdict,
      outcome: 'recurring',
      evidence: 'trial_notice',
      period: trial.period,
    })
    subscriptions.push({
      service_name: displayName,
      price: trial.nextAmount!,
      period: trial.period!,
      currency: trial.currency,
      start_date: trial.start,
      // The trial ends on the day the first charge lands, which is exactly what
      // end_date means: the next billing date.
      end_date: trial.end!,
      service_url: trial.serviceUrl,
      is_trial: true,
      trial_end_date: trial.end,
      auto_renew: true,
    })
  }

  return { subscriptions, verdicts, creditPurchases }
}
