import { EMAIL_DISCOVERY_CONFIG } from '@/lib/config/email-discovery'
import type { DiscoveredSubscription } from '@/lib/types/forms'
import { earliestDate } from '@/lib/utils/date'
import { consolidateSubscriptionPeriods } from '@/lib/utils/subscription-period-extension'
import type { ProviderConfig } from './ai-provider'
import {
  analyzeEmailsBatch,
  type EmailExclusion,
  type FailedUnit,
  type TokenUsage,
} from './email-analyzer'
import type { ClassificationVerdict } from './charge-classifier'
import {
  countGmailEmails,
  countOutlookEmails,
  fetchGmailEmails,
  fetchGmailProfileEmail,
  fetchOutlookEmails,
  fetchOutlookProfileEmail,
  fetchImapEmails,
  isLoopbackHost,
} from './email-fetcher'

interface OAuthCredentials {
  token: string
}

export interface ImapCredentials {
  email: string
  password: string
  server?: string
  port?: number
  useTls?: boolean
}

type DiscoveryInput =
  | { provider: 'google' | 'microsoft'; credentials: OAuthCredentials; byokConfig?: ProviderConfig }
  | { provider: 'imap'; credentials: ImapCredentials; byokConfig?: ProviderConfig }

interface DiscoveryResult {
  subscriptions: DiscoveredSubscription[]
  emailCount: number
  email: string
  usage: TokenUsage
  /** Charges the model read, before the recurrence decision dropped any. */
  chargeCount: number
  /** Analysis units sent to the model. The denominator for failedUnits. */
  unitCount: number
  /** Every merchant group's outcome, drops and reasons included. */
  verdicts: ClassificationVerdict[]
  /** Senders whose analysis failed, so their emails contributed nothing. */
  failedUnits: FailedUnit[]
  /** Recurring subscriptions the normalizer rejected after the classifier kept them. */
  rejectedCount: number
  /** Charges discarded as balance top-ups rather than subscription payments. */
  creditPurchases: number
  /**
   * Fetched emails set aside before analysis - our own mail, a seller's payment
   * notices. Still counted in emailCount, which the no-new-email probe compares
   * against a body-free listing that cannot tell them apart.
   */
  excluded: Partial<Record<EmailExclusion, number>>
  /** Charges dropped because no email of their unit prints their amount. */
  ungroundedAmounts: number
  /** Charges whose citation was moved to the email that prints their amount. */
  recitedCharges: number
  /** Charges dated more than two months from their email. Telemetry only. */
  farDatedCharges: number
  /** Lifecycle events (cancellations, expiries, trials) Stage A reported. */
  eventCount: number
  /** True when the mailbox held more matching email than the scan cap allows. */
  truncated: boolean
  /** Received date of the oldest email actually scanned, YYYY-MM-DD. */
  oldestEmailDate?: string
}

const IMAP_URL_HOST_ERROR =
  'Enter the IMAP server as a hostname only (for example imap.example.com), without http:// or imap://.'

const IMAP_PRIVATE_HOST_ERROR =
  'This IMAP server address points to your own computer or a private network (like 127.0.0.1 or localhost), which our servers cannot reach. ' +
  'Local bridge apps such as Proton Mail Bridge only run on your device, so they are not supported. ' +
  "Use your email provider's public IMAP server instead."

function isPrivateNetworkHost(host: string): boolean {
  const h = host.trim().toLowerCase()
  if (isLoopbackHost(h)) return true
  if (h.startsWith('169.254.')) return true
  if (h.startsWith('10.')) return true
  if (h.startsWith('192.168.')) return true
  const parts = h.split('.')
  if (parts.length === 4) {
    const second = parseInt(parts[1], 10)
    if (parts[0] === '172' && second >= 16 && second <= 31) return true
  }
  if (h === 'metadata.google.internal') return true
  return false
}

/** Throws a user-facing error when the server host must not be dialled. */
function assertImapHostAllowed(host: string | undefined): void {
  if (!host) return
  if (host.includes('://')) throw new Error(IMAP_URL_HOST_ERROR)
  // Development may dial loopback so a local Proton Mail Bridge can be tested.
  if (process.env.NODE_ENV === 'development' && isLoopbackHost(host)) return
  if (isPrivateNetworkHost(host)) throw new Error(IMAP_PRIVATE_HOST_ERROR)
}

/** The address being scanned, resolved without touching a single message. */
export async function resolveInboxAddress(input: DiscoveryInput): Promise<string> {
  if (input.provider === 'imap') {
    assertImapHostAllowed(input.credentials.server)
    return input.credentials.email
  }
  if (input.provider === 'google') return fetchGmailProfileEmail(input.credentials.token)
  return fetchOutlookProfileEmail(input.credentials.token)
}

/**
 * How many messages the discovery search matches right now, bodies untouched.
 *
 * Null means "cannot tell cheaply, scan anyway". That is the IMAP case: the
 * real fetch de-duplicates messages that appear in more than one mailbox, and
 * the key it de-duplicates on comes out of the parsed body. A body-free count
 * would therefore be a different number from the one the scan records, which
 * is the number this gets compared against.
 */
export async function countMatchingEmails(input: DiscoveryInput): Promise<number | null> {
  const keywords = EMAIL_DISCOVERY_CONFIG.subjectKeywords

  if (input.provider === 'google') return countGmailEmails(input.credentials.token, keywords)
  if (input.provider === 'microsoft') {
    return countOutlookEmails(input.credentials.token, EMAIL_DISCOVERY_CONFIG.outlookSubjectTokens)
  }
  return null
}

export async function discover(
  input: DiscoveryInput,
  knownEmail?: string,
): Promise<DiscoveryResult> {
  const keywords = EMAIL_DISCOVERY_CONFIG.subjectKeywords
  let email: string
  let rawEmails: Awaited<ReturnType<typeof fetchGmailEmails>>

  if (input.provider === 'imap') {
    const { credentials } = input
    assertImapHostAllowed(credentials.server)
    email = credentials.email
    rawEmails = await fetchImapEmails(credentials, keywords)
  } else if (input.provider === 'google') {
    // The orchestrator resolves the address before the scan to size the
    // mailbox, so reuse it rather than paying for the profile call twice.
    email = knownEmail ?? (await fetchGmailProfileEmail(input.credentials.token))
    rawEmails = await fetchGmailEmails(input.credentials.token, keywords)
  } else {
    email = knownEmail ?? (await fetchOutlookProfileEmail(input.credentials.token))
    // Graph gets single-word tokens rather than the shared phrase list - see the
    // note on outlookSubjectTokens for why phrases cannot be quoted safely here.
    rawEmails = await fetchOutlookEmails(
      input.credentials.token,
      EMAIL_DISCOVERY_CONFIG.outlookSubjectTokens,
    )
  }

  if (rawEmails.length === 0) {
    return {
      subscriptions: [],
      emailCount: 0,
      email,
      usage: { inputTokens: 0, outputTokens: 0 },
      chargeCount: 0,
      unitCount: 0,
      verdicts: [],
      failedUnits: [],
      rejectedCount: 0,
      creditPurchases: 0,
      excluded: {},
      ungroundedAmounts: 0,
      recitedCharges: 0,
      farDatedCharges: 0,
      eventCount: 0,
      truncated: false,
    }
  }

  // The fetchers stop at the cap, so hitting it exactly means the mailbox held
  // more. Worth surfacing: the cap keeps the NEWEST matches, so a heavy inbox
  // silently loses its older history and every start date shifts forward.
  const truncated = rawEmails.length >= EMAIL_DISCOVERY_CONFIG.maxEmailsPerProvider
  const oldestEmailDate = earliestDate(rawEmails.map((mail) => mail.date))

  const {
    subscriptions: discovered,
    verdicts,
    chargeCount,
    unitCount,
    failedUnits,
    rejectedCount,
    creditPurchases,
    excluded,
    ungroundedAmounts,
    recitedCharges,
    farDatedCharges,
    eventCount,
    totalUsage,
  } = await analyzeEmailsBatch(
    rawEmails,
    input.byokConfig ? { byokConfig: input.byokConfig } : undefined,
  )

  const consolidated = consolidateSubscriptionPeriods(discovered)
  const sorted = consolidated.sort((a, b) => {
    const nameCompare = a.service_name.localeCompare(b.service_name)
    return nameCompare !== 0 ? nameCompare : a.price - b.price
  })

  return {
    subscriptions: sorted,
    emailCount: rawEmails.length,
    email,
    usage: totalUsage,
    chargeCount,
    unitCount,
    verdicts,
    failedUnits,
    rejectedCount,
    creditPurchases,
    excluded,
    ungroundedAmounts,
    recitedCharges,
    farDatedCharges,
    eventCount,
    truncated,
    oldestEmailDate,
  }
}
