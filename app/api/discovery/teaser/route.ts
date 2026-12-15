import { TEASER_RESERVED } from '@/lib/config/email-discovery'
import { createClient, createServiceClient } from '@/lib/supabase/server'
import { getUserTier } from '@/lib/supabase/tier'
import type { DiscoveredSubscription } from '@/lib/types/forms'
import type { DiscoveryResponse } from '@/lib/types/discovery'
import { decryptApiKey } from '@/lib/utils/server-crypto'
import { NextResponse } from 'next/server'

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

export async function GET(): Promise<NextResponse<TeaserStatusResponse>> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({
      freeScanUsed: false,
      hasPendingTeaser: false,
      subscriptionsFound: 0,
      isPro: false,
      expiresAt: null,
      email: null,
      provider: null,
      scannedAt: null,
    })
  }

  const admin = createServiceClient()
  const isPro = (await getUserTier(admin, user.id)) === 'PRO'

  const { data: teaser } = await admin
    .from('DISCOVERY_TEASERS')
    .select('subscriptions_found, claimed, expires_at, email_address, provider, created_at')
    .eq('user_id', user.id)
    .maybeSingle()

  // A row still holding TEASER_RESERVED is a slot claimed by a scan that is
  // still running: it uses up the free scan but has nothing to unlock yet.
  const hasResults = !!teaser && teaser.email_address !== TEASER_RESERVED
  const hasPendingTeaser =
    hasResults && !teaser.claimed && new Date(teaser.expires_at).getTime() > Date.now()

  return NextResponse.json({
    freeScanUsed: !!teaser,
    hasPendingTeaser,
    subscriptionsFound: teaser?.subscriptions_found ?? 0,
    isPro,
    expiresAt: hasPendingTeaser ? teaser.expires_at : null,
    email: hasPendingTeaser ? teaser.email_address : null,
    provider: hasPendingTeaser ? teaser.provider : null,
    scannedAt: hasPendingTeaser ? teaser.created_at : null,
  })
}

/**
 * Returns the saved teaser results for review. Deliberately read-only: the row
 * is only marked claimed by PATCH once the user has committed an import, so
 * closing the review, a refresh or a failed import never loses the results.
 */
export async function POST(): Promise<NextResponse<DiscoveryResponse>> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({
      success: false,
      kind: 'auth_failed',
      error: 'Unauthorized. Please log in to claim your discovered subscriptions.',
    })
  }

  const admin = createServiceClient()

  if ((await getUserTier(admin, user.id)) !== 'PRO') {
    return NextResponse.json(
      {
        success: false,
        kind: 'auth_failed',
        error: 'Upgrade to PRO to unlock your discovered subscriptions.',
      },
      { status: 403 },
    )
  }

  const { data: teaser, error } = await admin
    .from('DISCOVERY_TEASERS')
    .select('id, email_address, payload_encrypted, claimed, expires_at')
    .eq('user_id', user.id)
    .maybeSingle()

  if (error || !teaser) {
    return NextResponse.json({
      success: false,
      kind: 'unknown',
      error: 'No discovered subscriptions found to unlock.',
    })
  }

  if (teaser.email_address === TEASER_RESERVED) {
    return NextResponse.json({
      success: false,
      kind: 'unknown',
      error: 'Your scan is still running. Try again in a moment.',
    })
  }

  if (teaser.claimed) {
    return NextResponse.json({
      success: false,
      kind: 'unknown',
      error: 'These discovered subscriptions have already been imported.',
    })
  }

  if (new Date(teaser.expires_at).getTime() <= Date.now()) {
    return NextResponse.json({
      success: false,
      kind: 'unknown',
      error: 'Your discovered subscriptions have expired. Please run a new scan.',
    })
  }

  let subscriptions: DiscoveredSubscription[]
  try {
    subscriptions = JSON.parse(decryptApiKey(teaser.payload_encrypted)) as DiscoveredSubscription[]
  } catch (err) {
    console.error('[Teaser] Failed to decrypt payload:', err)
    return NextResponse.json({
      success: false,
      kind: 'unknown',
      error: 'Failed to read your discovered subscriptions.',
    })
  }

  return NextResponse.json({
    success: true,
    subscriptions,
    emailCount: 0,
    email: teaser.email_address,
  })
}

/**
 * Marks the saved teaser results as imported, once the user has committed the
 * review. Idempotent: an already-claimed or missing row is a success.
 */
export async function PATCH(): Promise<NextResponse<{ success: boolean; error?: string }>> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
  }

  const admin = createServiceClient()

  if ((await getUserTier(admin, user.id)) !== 'PRO') {
    return NextResponse.json({ success: false, error: 'PRO required' }, { status: 403 })
  }

  const { error } = await admin
    .from('DISCOVERY_TEASERS')
    .update({ claimed: true })
    .eq('user_id', user.id)
    .neq('email_address', TEASER_RESERVED)

  if (error) {
    console.error('[Teaser] Failed to mark teaser claimed:', error)
    return NextResponse.json({ success: false, error: 'Failed to update' }, { status: 500 })
  }

  return NextResponse.json({ success: true })
}
