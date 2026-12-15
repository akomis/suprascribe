import { TEASER_RESERVED } from '@/lib/config/email-discovery'
import { createClient, createServiceClient } from '@/lib/supabase/server'
import type { TeaserPreviewGroup } from '@/lib/types/discovery'
import type { DiscoveredSubscription } from '@/lib/types/forms'
import { buildTeaserPreview } from '@/lib/utils/teaser-preview'
import { decryptApiKey } from '@/lib/utils/server-crypto'
import { NextResponse } from 'next/server'

export type TeaserPreviewResponse =
  { success: true; preview: TeaserPreviewGroup[] } | { success: false; error: string }

/**
 * The locked preview of the saved free-scan results - service names and prices
 * only, the same view the scan itself returned - so the saved-scan dialog can
 * show what is waiting without unlocking anything. Open to every tier.
 */
export async function GET(): Promise<NextResponse<TeaserPreviewResponse>> {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return NextResponse.json({ success: false, error: 'Unauthorized' }, { status: 401 })
  }

  const admin = createServiceClient()
  const { data: teaser } = await admin
    .from('DISCOVERY_TEASERS')
    .select('email_address, payload_encrypted, claimed, expires_at')
    .eq('user_id', user.id)
    .maybeSingle()

  if (
    !teaser ||
    teaser.email_address === TEASER_RESERVED ||
    teaser.claimed ||
    new Date(teaser.expires_at).getTime() <= Date.now()
  ) {
    return NextResponse.json({ success: false, error: 'No saved scan' }, { status: 404 })
  }

  try {
    const subscriptions = JSON.parse(
      decryptApiKey(teaser.payload_encrypted),
    ) as DiscoveredSubscription[]
    return NextResponse.json({ success: true, preview: buildTeaserPreview(subscriptions) })
  } catch (err) {
    console.error('[Teaser] Failed to decrypt payload for preview:', err)
    return NextResponse.json(
      { success: false, error: 'Failed to read saved scan' },
      { status: 500 },
    )
  }
}
