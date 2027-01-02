import { EMAIL_DISCOVERY_CONFIG } from '@/lib/config/email-discovery'
import type {
  Charge,
  LifecycleEvent,
  LifecycleEventKind,
  RawCharge,
  RawLifecycleEvent,
} from '@/lib/schemas/charge'
import type { EmailData } from '@/lib/types/email'
import { daysBetween } from '@/lib/utils/date'
import { stripHtmlFromEmail } from '@/lib/utils/email-html-parser'
import { mentionsRecurrence } from '@/lib/utils/recurrence-language'
import { stripCorporateSuffixes } from '@/lib/utils/service-key'

/**
 * Everything discovery knows about an email without asking a model: who sent
 * it, whether it can be ours, and whether what the model read off it is
 * actually printed in it.
 *
 * Pure - no network, no model - so the whole path from Stage A's output to the
 * finished subscriptions can be exercised offline against fixtures.
 */

// Two-label public suffixes, so mail.service.co.uk groups as service.co.uk
// rather than collapsing every .co.uk sender into one group.
const MULTI_LABEL_PUBLIC_SUFFIXES = new Set([
  'co.uk',
  'org.uk',
  'ac.uk',
  'com.au',
  'net.au',
  'org.au',
  'co.nz',
  'co.jp',
  'co.kr',
  'com.br',
  'com.mx',
  'com.ar',
  'co.za',
  'co.in',
  'com.sg',
  'com.hk',
  'com.tr',
])

// Services that send billing mail from a domain other than their brand's.
// Reducing to the registrable domain already handles mail.anthropic.com; this
// map is only for the cases where the registrable domain itself differs, which
// would otherwise scatter one service's receipts across separate units.
const SENDER_DOMAIN_ALIASES: Record<string, string> = {
  'spotifymail.com': 'spotify.com',
  'githubapp.com': 'github.com',
  'email.apple.com': 'apple.com',
  'e.godaddy.com': 'godaddy.com',
}

/**
 * Reduces a From header to the service's registrable domain so every receipt
 * for one service lands in the same group. Providers hand us different shapes
 * ('"Anthropic" <no-reply@mail.anthropic.com>' from Gmail, a bare address from
 * Outlook) and services rotate the local part (billing@, noreply@, receipts@),
 * so neither the raw header nor the full address is a stable key.
 */
export function extractSenderDomain(from: string | undefined): string {
  if (!from) return 'unknown'

  const angled = from.match(/<([^>]+)>/)
  const address = (angled ? angled[1] : from).trim().toLowerCase()

  const at = address.lastIndexOf('@')
  if (at === -1) return address || 'unknown'

  const host = address.slice(at + 1).replace(/[^a-z0-9.-]/g, '')
  if (SENDER_DOMAIN_ALIASES[host]) return SENDER_DOMAIN_ALIASES[host]

  const labels = host.split('.').filter(Boolean)

  if (labels.length < 2) return labels.join('.') || 'unknown'

  const lastTwo = labels.slice(-2).join('.')
  const registrable =
    labels.length > 2 && MULTI_LABEL_PUBLIC_SUFFIXES.has(lastTwo)
      ? labels.slice(-3).join('.')
      : lastTwo

  return SENDER_DOMAIN_ALIASES[registrable] ?? registrable
}

export type EmailExclusion = 'own_product' | 'seller_notification'

const REPLY_OR_FORWARD = /^\s*(re|fwd?|fw)\s*:/i

// Stripe's notice to a merchant that it was paid: "Payment of €10.00 from Jane
// Doe for Acme", or without the payer. What a customer receives from Stripe is
// always "Your receipt from ...", so this shape only ever reaches the seller.
const SELLER_PAYMENT_SUBJECT = /^\s*payment of\b.+\bfor\b/i

/**
 * Mail that can never describe a charge to the inbox owner, decided from the
 * envelope before any model sees it.
 *
 * - own_product: sent by Suprascribe, or a reply or forward quoting our mail.
 *   Reminders restate the user's own dashboard; replies quote someone else's.
 * - seller_notification: the user being paid, not paying. One business inbox
 *   held 120 of these, which Stage A read as 86 "charges" and which bloated the
 *   Stripe units until citations drifted onto the wrong emails.
 */
export function exclusionFor(email: EmailData): EmailExclusion | null {
  const domain = extractSenderDomain(email.from)
  const own: readonly string[] = EMAIL_DISCOVERY_CONFIG.ownDomains
  if (own.includes(domain)) return 'own_product'
  if (
    REPLY_OR_FORWARD.test(email.subject) &&
    own.some((ownDomain) => email.body?.toLowerCase().includes(`@${ownDomain}`))
  ) {
    return 'own_product'
  }
  if (domain === 'stripe.com' && SELLER_PAYMENT_SUBJECT.test(email.subject)) {
    return 'seller_notification'
  }
  return null
}

// ---------------------------------------------------------------------------
// Grounding: is what the model read off an email actually printed in it?
// ---------------------------------------------------------------------------

// Thousands-grouped figures in any common notation: "1,299.00", "1.299,00",
// "1 299,00", "1'299.00", "¥1,200". The separator before a trailing 1-2 digit
// group is the decimal point, whichever character it is.
const GROUPED_NUMBER = /\d{1,3}(?:[,.\s\u00a0\u202f'\u2019]\d{3})+(?:[.,]\d{1,2})?(?!\d)/g
const PLAIN_NUMBER = /\d+(?:[.,]\d{1,2})?(?!\d)/g

function toCents(figure: string): number | null {
  const decimal = figure.match(/[.,](\d{1,2})$/)
  const whole = (decimal ? figure.slice(0, -decimal[0].length) : figure).replace(/\D/g, '')
  if (!whole) return null
  const fraction = decimal ? decimal[1].padEnd(2, '0') : '00'
  return Number(whole) * 100 + Number(fraction)
}

/** Every amount written in the text, in cents, under every plausible notation. */
function amountsIn(text: string): Set<number> {
  const cents = new Set<number>()
  for (const pattern of [GROUPED_NUMBER, PLAIN_NUMBER]) {
    for (const [figure] of text.matchAll(pattern)) {
      const value = toCents(figure)
      if (value !== null) cents.add(value)
    }
  }
  return cents
}

/**
 * Whether `amount` is written anywhere in `text`.
 *
 * Generous on purpose: any number in the email that reads as this amount under
 * any notation counts, HTML attributes included. The check exists to catch an
 * amount that appears nowhere at all - a figure the model carried over from a
 * neighbouring email in the same unit, or invented for a subject-only email -
 * not to second-guess one it plausibly read.
 */
export function amountAppearsIn(amount: number, text: string): boolean {
  return amountsIn(text).has(Math.round(Math.abs(amount) * 100))
}

// Rendering an email to text is the expensive part, and a unit's emails are
// checked once per charge cited against them, so each is rendered once.
const renderedText = new WeakMap<EmailData, string>()

/** Subject, readable body and raw body, with quoted-printable soft breaks joined. */
function searchableText(email: EmailData): string {
  const cached = renderedText.get(email)
  if (cached !== undefined) return cached
  const body = email.body ?? ''
  const text = `${email.subject}\n${stripHtmlFromEmail(body)}\n${body}`.replace(/=\r?\n/g, '')
  renderedText.set(email, text)
  return text
}

function namesMerchant(merchant: string, text: string): boolean {
  const lower = text.toLowerCase()
  const words =
    stripCorporateSuffixes(merchant)
      .toLowerCase()
      .match(/[\p{L}\p{N}]{3,}/gu) ?? []
  return words.some((word) => lower.includes(word))
}

/** The day an email arrived, YYYY-MM-DD in UTC, whatever shape the header came in. */
export function emailDay(email: EmailData): string {
  const time = Date.parse(email.date)
  return Number.isFinite(time) ? new Date(time).toISOString().slice(0, 10) : email.date.slice(0, 10)
}

// How far a charge date may sit from its email before the citation is worth
// counting as suspect. Telemetry only: an annual invoice can legitimately be
// sent weeks after the period it bills.
const FAR_CHARGE_DATE_DAYS = 60

type ChargeSourcing = 'grounded' | 'recited' | 'ungrounded_amount' | 'missing_email'

/**
 * Joins what the model read to what the envelope already told us.
 *
 * The model cites the "EMAIL n" it read a charge from, and everything that can
 * be known without reading the body - sending domain, opt-out header - is
 * attached here from our own copy of that email. Facts we hold are never asked
 * of a model that could get them wrong.
 *
 * That includes whether the email mentions recurring at all, which is how the
 * classifier tells a stated billing period apart from an invented one, and
 * whether the amount is printed in the email at all. In a large unit citations
 * drift: the model reads a receipt correctly and cites its neighbour. When the
 * amount is missing from the cited email but sits, with the merchant's name, in
 * exactly one other email of the unit, the citation is moved there. When it is
 * nowhere, the charge is dropped - a figure no email contains is not evidence.
 */
export function attachEnvelope(
  raw: RawCharge,
  emails: EmailData[],
): { outcome: ChargeSourcing; email?: EmailData; charge?: Charge; farDated?: boolean } {
  const cited = emails[raw.email_index - 1]
  if (!cited) return { outcome: 'missing_email' }

  let email = cited
  let emailIndex = raw.email_index
  let outcome: ChargeSourcing = 'grounded'

  // A $0 trial has nothing to print.
  if (raw.amount !== 0 && !amountAppearsIn(raw.amount, searchableText(cited))) {
    const elsewhere = emails.flatMap((candidate, i) =>
      candidate !== cited &&
      amountAppearsIn(raw.amount, searchableText(candidate)) &&
      namesMerchant(raw.merchant, searchableText(candidate))
        ? [i]
        : [],
    )
    if (elsewhere.length !== 1) return { outcome: 'ungrounded_amount' }
    email = emails[elsewhere[0]]
    emailIndex = elsewhere[0] + 1
    outcome = 'recited'
  }

  const farDated =
    /^\d{4}-\d{2}-\d{2}$/.test(raw.charge_date) &&
    Math.abs(daysBetween(emailDay(email), raw.charge_date)) > FAR_CHARGE_DATE_DAYS

  return {
    outcome,
    email,
    farDated,
    charge: {
      ...raw,
      email_index: emailIndex,
      sender_domain: extractSenderDomain(email.from),
      recurrence_language: mentionsRecurrence(`${email.subject}\n${email.body}`),
    },
  }
}

// How far from its email an event's date may sit and still be believed. Past
// dates are allowed for an expiry ("expired on ..."); a trial lasting more than
// a quarter is not a trial anyone is about to be charged for.
const EVENT_DATE_WINDOW: Record<LifecycleEventKind, [number, number]> = {
  cancelled: [-45, 400],
  expired: [-400, 400],
  trial_started: [-1, 120],
  trial_ends: [-1, 120],
}

/**
 * Attaches the envelope to a lifecycle event and sanity-checks its date.
 *
 * An event date is often relative in the email ("your trial ends in 3 days"),
 * so it cannot be required to appear verbatim. It is required to be plausible
 * for the email it came from instead; an implausible one is dropped and the
 * event is kept without it.
 */
export function attachEvent(raw: RawLifecycleEvent, emails: EmailData[]): LifecycleEvent | null {
  const email = emails[raw.email_index - 1]
  if (!email) return null

  const day = emailDay(email)
  let effectiveDate = raw.effective_date
  if (effectiveDate) {
    const [low, high] = EVENT_DATE_WINDOW[raw.kind]
    const offset = /^\d{4}-\d{2}-\d{2}$/.test(effectiveDate) ? daysBetween(day, effectiveDate) : NaN
    if (!(offset >= low && offset <= high)) effectiveDate = undefined
  }

  return {
    ...raw,
    effective_date: effectiveDate,
    sender_domain: extractSenderDomain(email.from),
    email_date: day,
  }
}

interface SourcedUnit {
  charges: { charge: Charge; email: EmailData }[]
  events: LifecycleEvent[]
  /** Charges whose amount no email of the unit contains. */
  ungroundedAmounts: number
  /** Charges moved to the email that actually prints their amount. */
  recitedCharges: number
  /** Charges dated far from the email they cite. Telemetry only. */
  farDatedCharges: number
}

/** Everything one Stage A response yields, joined to the unit's emails. */
export function sourceUnit(
  extraction: { charges: RawCharge[]; events?: RawLifecycleEvent[] },
  emails: EmailData[],
): SourcedUnit {
  const result: SourcedUnit = {
    charges: [],
    events: [],
    ungroundedAmounts: 0,
    recitedCharges: 0,
    farDatedCharges: 0,
  }

  for (const raw of extraction.charges) {
    const { outcome, email, charge, farDated } = attachEnvelope(raw, emails)
    if (outcome === 'ungrounded_amount') result.ungroundedAmounts += 1
    if (!charge || !email) continue
    if (outcome === 'recited') result.recitedCharges += 1
    if (farDated) result.farDatedCharges += 1
    result.charges.push({ charge, email })
  }

  for (const raw of extraction.events ?? []) {
    const event = attachEvent(raw, emails)
    if (event) result.events.push(event)
  }

  return result
}
