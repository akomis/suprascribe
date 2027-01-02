export const EMAIL_DISCOVERY_CONFIG = {
  subjectKeywords: [
    'receipt',
    'invoice',
    'payment confirmation',
    'billing statement',
    'subscription',
    'renewal',
    'membership',
    'monthly charge',
    'auto-renewal',
    'recurring payment',
    // Single words, matching the breadth Outlook already gets from its token
    // list: "Thanks for your payment", "Your bill is ready", "You've been
    // charged" and "Payment successful" matched none of the phrases above, so
    // the same mailbox found different subscriptions per provider. Gmail
    // matches subject words, not prefixes, so inflections are listed one by one.
    'payment',
    'billing',
    'bill',
    'charge',
    'charged',
    // Lifecycle mail. A cancellation, expiry or trial-ending notice is what
    // says a subscription will NOT charge again, or is about to start charging,
    // and those subjects rarely say "receipt" or "invoice". The Jev pre-filter
    // drops whatever extra noise these words bring in before Stage A sees it.
    'trial',
    'cancelled',
    'canceled',
    'cancellation',
    'expired',
    'expiring',
    'expires',
    'renews',
    'renewed',
    'plan',
    // No "order confirmation": the prompt tells the model to skip those emails
    // outright, so fetching them only spends tokens and crowds the scan cap with
    // retail orders that keep surfacing as fake monthly subscriptions.
  ],

  // Microsoft Graph's $search takes ONE KQL expression wrapped in a single pair
  // of quotes, so a multi-word value like "payment confirmation" would need
  // quotes nested inside that quoted string - a case Graph does not document.
  // Single tokens sidestep the escaping question entirely and match strictly
  // more: `subject:payment` already covers every subject containing "payment
  // confirmation". Kept as its own list rather than derived from subjectKeywords
  // so the noisiest fragments ("order", "confirmation") can be left out.
  outlookSubjectTokens: [
    'receipt',
    'invoice',
    'payment',
    'billing',
    'statement',
    'subscription',
    'renewal',
    'membership',
    'recurring',
    'charge',
    // Lifecycle mail - see the note on subjectKeywords.
    'bill',
    'trial',
    'cancelled',
    'canceled',
    'cancellation',
    'expired',
    'expires',
    'renews',
    'renewed',
    'plan',
  ],

  // Senders whose mail is billing mail regardless of what the subject says.
  // A receipt routed through a checkout host often carries the merchant's own
  // subject line ("Your Acme order"), which no keyword list would match. These
  // hosts send nothing else, so their mail is fetched unconditionally.
  dedicatedBillingSenders: [
    'stripe.com',
    'paddle.com',
    'paddle.net',
    'chargebee.com',
    'recurly.com',
    'lemonsqueezy.com',
    'gumroad.com',
    'fastspring.com',
    'creem.io',
    'polar.sh',
  ],

  // Senders that carry billing mail among a great deal of everything else.
  // Fetching a consumer's entire PayPal, Apple or Google relationship floods the
  // scan cap with shipping notices, security alerts and marketing, and those
  // retail receipts are the main source of charges that look like subscriptions
  // but are not. Their mail is only fetched when the subject also looks like
  // billing, which is a far smaller and much cleaner set.
  mixedSenders: ['paypal.com', 'apple.com', 'google.com'],

  // Our own mail. A Suprascribe renewal reminder names a service, a price and a
  // renewal date, which is everything a notice needs to pass as evidence - so a
  // re-scan re-imported the user's own dashboard, stale prices included (ESET,
  // Netflix, Meshy at its old $10), and a customer's reply quoting their
  // reminder became the inbox owner's subscription.
  ownDomains: ['suprascribe.com'],

  // How far back to search. Without a window the cap below truncates at an
  // arbitrary point in history rather than bounding a period, so two scans of
  // the same inbox could cover different spans.
  lookbackMonths: 24,

  maxEmailsPerProvider: 1_500,

  analysisModel: {
    provider: 'OpenRouter',
    modelName: 'mistralai/mistral-5-flash',
    // Must stay on. Mistral's default, cheaper endpoint trains on what it is
    // sent, and these are users' emails. Requests fail rather than fall back.
    zeroDataRetention: true,
    // This model always reasons, so it cannot be switched off. Reasoning tokens
    // are billed as output. It also takes no temperature: sending one leaves
    // OpenRouter no endpoint to route to (see require_parameters).
    reasoningEffort: 'low',
    // Price of the zero-data-retention endpoint, not the listed headline price.
    inputCostPerMillion: 0.21,
    outputCostPerMillion: 0.6,
    // This model's documented output ceiling. Keep in step with modelName:
    // set too low it truncates mid-JSON, and a provider rejects it if too high.
    maxOutputTokens: 262_144,
  },

  // TypeSafe's Jev sorts every keyword-matched email into a kind - subscription
  // charge, renewal, cancellation, usage, one-off purchase, not billing - and only the
  // subscription kinds reach the analysis model, grouped per sender as before.
  // Jev cannot extract - it answers typed questions, it does not write - so this
  // narrows Stage A's input and never replaces it. The mode is PREFILTER_MODE.
  prefilter: {
    // Jev is served through OpenRouter's decisions endpoint (it rejects
    // chat/completions), so it authenticates with the same MODEL_API_KEY.
    endpoint: 'https://openrouter.ai/api/alpha/decisions',
    model: 'typesafe/jev-1.13',
    // Kept when the subscription kinds together reach this probability.
    // Deliberately low: a rejected email is a subscription that can never be
    // found, and nothing downstream notices it missing.
    keepThreshold: 0.15,
    // Jev takes 32k tokens of state; receipt facts sit at the top of an email,
    // and unrelated detail lowers its accuracy, so the tail is not worth sending.
    maxBodyTokens: 4_000,
    concurrency: 8,
    requestTimeoutMs: 10_000,
    // Whatever is still unanswered at the deadline is kept, not dropped.
    deadlineMs: 45_000,
    maxAttempts: 3,
    // Keep dedicated billing senders and anything with recurrence wording
    // without asking Jev. Safer, but the fetch query selects on words like
    // "subscription" and "renewal", so it would wave most of a scan through.
    // Off so the experiment measures Jev's own judgement.
    hardKeeps: false,
  },

  batch: {
    // Chunking exists only to stay inside the model's context window. Sender
    // groups are never split, so a single oversized sender may exceed this.
    maxInputTokensPerChunk: 100_000,
    // Token budget for a single email body, or null to send bodies in full.
    // Trimming risks cutting the billing details out of a long receipt; not
    // trimming means far more input tokens and more chunks per scan.
    maxBodyTokensPerEmail: null as number | null,
  },
} as const

export type PrefilterMode = 'off' | 'shadow' | 'enforce'

/**
 * 'shadow' runs the pre-filter and reports what it would have dropped while
 * still analyzing everything; 'enforce' analyzes only what it keeps; 'off'
 * skips it.
 */
const PREFILTER_MODE: PrefilterMode = 'enforce'

export function prefilterMode(): PrefilterMode {
  return PREFILTER_MODE
}

interface SearchQueryOptions {
  /** Sender domains treated as billing mail whatever the subject says. */
  senders?: readonly string[]
  /**
   * Sender domains that also send a lot of non-billing mail. Matched only when
   * the subject looks like billing too, so a consumer's whole PayPal or Apple
   * relationship does not consume the scan cap.
   */
  mixedSenders?: readonly string[]
  /** Oldest message to consider. Omit to search all history. */
  since?: Date
}

/** Gmail wants YYYY/MM/DD; Outlook KQL and IMAP want ISO or a Date. */
function toGmailDate(date: Date): string {
  return `${date.getUTCFullYear()}/${date.getUTCMonth() + 1}/${date.getUTCDate()}`
}

function toIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10)
}

/** The date `lookbackMonths` before now, which bounds every provider search. */
export function searchWindowStart(now: Date = new Date()): Date {
  const since = new Date(now)
  since.setMonth(since.getMonth() - EMAIL_DISCOVERY_CONFIG.lookbackMonths)
  return since
}

/**
 * Builds the provider-native search expression.
 *
 * Gmail and Outlook disagree about quoting, and getting Outlook's wrong is
 * silent: Graph accepts the request and free-text-searches for the literal
 * string rather than erroring, so a malformed query reads as "this inbox has no
 * receipts". The Outlook branch therefore returns the whole KQL expression
 * already wrapped in its single pair of quotes, ready to be URL-encoded as the
 * $search value - callers must not add quotes of their own.
 *
 * Subject and dedicated-sender clauses are OR-ed together, then the date window
 * is AND-ed across the lot, so a receipt qualifies on either signal but never
 * falls outside the window. A mixed sender has to satisfy BOTH its own clause
 * and the subject clause, which is what keeps a consumer's entire PayPal or
 * Apple history out of the results.
 */
/** Joins non-empty clauses with OR, parenthesised only when there is a choice. */
function or(clauses: (string | undefined)[]): string | undefined {
  const present = clauses.filter((clause): clause is string => Boolean(clause))
  if (present.length === 0) return undefined
  return present.length === 1 ? present[0] : `(${present.join(' OR ')})`
}

export function buildSearchQuery(
  keywords: readonly string[],
  provider: 'gmail' | 'outlook' | 'imap',
  options: SearchQueryOptions = {},
): string {
  const { senders = [], mixedSenders = [], since } = options

  switch (provider) {
    case 'gmail': {
      const subject = or(keywords.map((kw) => `subject:"${kw}"`))
      const dedicated = or(senders.map((domain) => `from:${domain}`))
      const mixed = or(mixedSenders.map((domain) => `from:${domain}`))
      // Adjacency is AND in Gmail's query language.
      const mixedAndSubject = mixed && subject ? `(${mixed} ${subject})` : undefined

      const grouped = or([subject, dedicated, mixedAndSubject])
      if (!grouped) return 'subject:receipt'

      return since ? `${grouped} after:${toGmailDate(since)}` : grouped
    }
    case 'outlook': {
      const subject = or(keywords.map((kw) => `subject:${kw}`))
      const dedicated = or(senders.map((domain) => `from:${domain}`))
      const mixed = or(mixedSenders.map((domain) => `from:${domain}`))
      const mixedAndSubject = mixed && subject ? `(${mixed} AND ${subject})` : undefined

      const grouped = or([subject, dedicated, mixedAndSubject])
      if (!grouped) return '"subject:receipt"'

      const withWindow = since ? `${grouped} AND received>=${toIsoDate(since)}` : grouped

      return `"${withWindow}"`
    }
    case 'imap':
      return keywords.map((kw) => `SUBJECT "${kw}"`).join(' OR ')
    default:
      return keywords[0] || 'receipt'
  }
}

/**
 * Placeholder written into a teaser row's NOT NULL text columns while its scan
 * is still running. A row carrying this is a reservation rather than a result:
 * it holds the user's single free-scan slot for the length of the scan, so two
 * concurrent scans cannot both see "no teaser yet" and then collide on
 * DISCOVERY_TEASERS_user_id_key once they finish.
 */
export const TEASER_RESERVED = '__reserved__'

/**
 * How long a reservation is honoured. A scan killed mid-flight (function
 * timeout, deploy) leaves its row behind, and without an expiry the user would
 * lose their free scan for good. Comfortably longer than the slowest scan.
 */
export const TEASER_RESERVATION_TIMEOUT_MS = 15 * 60 * 1000
