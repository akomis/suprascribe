import type { BillingPeriod, DiscoveredSubscription } from '@/lib/types/forms'

export type DiscoveryErrorKind =
  | 'auth_failed'
  | 'quota_exceeded'
  | 'rate_limited'
  // Not a failure: the mailbox held nothing the last scan had not already seen,
  // so no scan ran, no discovery was spent and the client shows a plain notice.
  | 'no_new_email'
  | 'provider_error'
  | 'validation_error'
  | 'unknown'

interface DiscoverySuccessResponse {
  success: true
  teaser?: false
  subscriptions: DiscoveredSubscription[]
  emailCount: number
  email: string
  /**
   * Emails whose analysis failed even after the recovery passes, and the
   * senders they came from. Absent when every email was read. A scan with
   * unread emails never makes the next one count as "no new receipts".
   */
  unread?: { emails: number; senders: string[] }
}

// One charge, stripped to what a locked teaser may show: price and period only.
// Start/renewal dates, unsubscribe and receipt links stay locked.
export interface TeaserPreviewEntry {
  price: number
  currency?: string
  period: BillingPeriod
  is_active: boolean
}

// One card per service, already grouped and ordered server-side: the client
// cannot do it itself because the dates that order the charges are withheld.
export interface TeaserPreviewGroup {
  service_name: string
  service_url?: string
  /** One entry per continuous run of the subscription, newest first. */
  entries: TeaserPreviewEntry[]
  /** True when any entry is still running. */
  is_active: boolean
}

interface DiscoveryTeaserResponse {
  success: true
  teaser: true
  subscriptionsFound: number
  preview: TeaserPreviewGroup[] // every service found, prices but no dates
  emailCount: number
  email: string
  /** When the saved full results are deleted if not imported. */
  expiresAt: string
}

interface DiscoveryFailureResponse {
  success: false
  kind: DiscoveryErrorKind
  error: string
}

export type DiscoveryResponse =
  DiscoverySuccessResponse | DiscoveryTeaserResponse | DiscoveryFailureResponse

/** GET /api/discovery/teaser */
export interface TeaserStatusResponse {
  freeScanUsed: boolean
  hasPendingTeaser: boolean
  subscriptionsFound: number
  isPro: boolean
  /** When the saved results are deleted; null when there is nothing pending. */
  expiresAt: string | null
  /** The inbox the free scan read, its provider and when it ran; null when nothing is pending. */
  email: string | null
  provider: string | null
  scannedAt: string | null
}

/** GET /api/discovery/teaser/preview */
export type TeaserPreviewResponse =
  { success: true; preview: TeaserPreviewGroup[] } | { success: false; error: string }
