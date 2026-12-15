'use client'

import { DiscoveryDialog } from '@/components/dashboard/discovery/DiscoveryDialog'
import { useInvalidateTeaserStatus } from '@/lib/hooks/discovery/useTeaserStatus'
import { closeTeaserReview, useTeaserReview } from '@/lib/hooks/discovery/teaserReviewStore'

/**
 * Review dialog for saved free-scan results, opened from SavedScanButton.
 * Mounted once at dashboard level so it outlives its trigger.
 */
export function TeaserReviewHost() {
  const subscriptions = useTeaserReview()
  const invalidateTeaserStatus = useInvalidateTeaserStatus()

  // Only a committed import retires the saved results. Closing the review, or
  // an import with failures, leaves them to come back to. Awaited by the dialog
  // before it closes, so the status refetch in clearDiscovery already sees the
  // row as claimed and the button does not flash back.
  const handleImported = async ({ failed }: { failed: number }) => {
    if (failed > 0) return
    try {
      const res = await fetch('/api/discovery/teaser', { method: 'PATCH' })
      if (!res.ok) console.error('[Teaser] Failed to mark saved scan imported:', res.status)
    } catch (err) {
      // The button stays and a second pass shows everything as already
      // tracked, so a Done there retries this.
      console.error('[Teaser] Failed to mark saved scan imported:', err)
    }
  }

  const clearDiscovery = () => {
    closeTeaserReview()
    invalidateTeaserStatus()
  }

  if (subscriptions.length === 0) return null

  return (
    <DiscoveryDialog
      isDiscovering={false}
      discoveredSubscriptions={subscriptions}
      emailCount={null}
      error={null}
      warning={null}
      clearDiscovery={clearDiscovery}
      retry={() => {}}
      providerName="your inbox"
      onImported={handleImported}
    />
  )
}
