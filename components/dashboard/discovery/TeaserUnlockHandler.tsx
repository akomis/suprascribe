'use client'

import { DiscoveryDialog } from '@/components/dashboard/discovery/DiscoveryDialog'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { useTeaserStatus, useInvalidateTeaserStatus } from '@/lib/hooks/discovery/useTeaserStatus'
import type { DiscoveredSubscription } from '@/lib/types/forms'
import type { DiscoveryResponse } from '@/lib/types/discovery'
import { useSearchParams } from 'next/navigation'
import { useState } from 'react'
import { toast } from 'sonner'

// Session-scoped so "Not now" survives the OAuth discovery round-trip (a full
// page reload), while a later visit still reminds the user the teaser waits.
const DISMISSED_KEY = 'teaser-unlock-dismissed'

function readDismissed(): boolean {
  if (typeof window === 'undefined') return false
  try {
    return window.sessionStorage.getItem(DISMISSED_KEY) === '1'
  } catch {
    return false
  }
}

function persistDismissed() {
  try {
    window.sessionStorage.setItem(DISMISSED_KEY, '1')
  } catch {
    // Storage unavailable (private mode, quota): in-memory dismissal still holds.
  }
}

export function TeaserUnlockHandler() {
  const { status } = useTeaserStatus()
  const invalidateTeaserStatus = useInvalidateTeaserStatus()
  const searchParams = useSearchParams()
  // A page load that returns from an OAuth redirect is the user starting a new
  // scan. Offering the old teaser on top of it stacks a second discovery dialog
  // over the running one, and closing that fires the exit guard as if it were
  // the real scan. Captured once at mount: useOAuthDiscovery strips the param.
  const [arrivedForDiscovery] = useState(() => searchParams.get('discover') === 'true')
  const [dismissed, setDismissed] = useState(readDismissed)
  const [isClaiming, setIsClaiming] = useState(false)
  const [claimedSubscriptions, setClaimedSubscriptions] = useState<DiscoveredSubscription[]>([])

  const dismiss = () => {
    setDismissed(true)
    persistDismissed()
  }

  const showPrompt =
    !dismissed &&
    !arrivedForDiscovery &&
    claimedSubscriptions.length === 0 &&
    !!status?.isPro &&
    !!status?.hasPendingTeaser

  const handleClaim = async () => {
    setIsClaiming(true)
    try {
      const res = await fetch('/api/discovery/teaser', { method: 'POST' })
      const data: DiscoveryResponse = await res.json()

      if (!data.success || data.teaser) {
        toast.error('Unable to unlock', {
          description: !data.success ? data.error : 'Unexpected response.',
        })
        return
      }

      setClaimedSubscriptions(
        data.subscriptions.map((sub) => ({ ...sub, source_email: data.email })),
      )
      invalidateTeaserStatus()
    } catch {
      toast.error('Unable to unlock', { description: 'Please try again.' })
    } finally {
      setIsClaiming(false)
    }
  }

  const clearDiscovery = () => {
    setClaimedSubscriptions([])
    dismiss()
    invalidateTeaserStatus()
  }

  return (
    <>
      <AlertDialog open={showPrompt}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Your subscriptions are ready to import</AlertDialogTitle>
            <AlertDialogDescription>
              We saved the subscriptions we discovered from your earlier scan. Unlock them now to
              review and import - no need to scan again.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={dismiss} disabled={isClaiming}>
              Not now
            </AlertDialogCancel>
            <AlertDialogAction onClick={handleClaim} disabled={isClaiming}>
              {isClaiming ? 'Unlocking…' : 'Unlock & review'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {claimedSubscriptions.length > 0 && (
        <DiscoveryDialog
          isDiscovering={false}
          discoveredSubscriptions={claimedSubscriptions}
          emailCount={null}
          error={null}
          warning={null}
          clearDiscovery={clearDiscovery}
          retry={() => {}}
          providerName="your inbox"
        />
      )}
    </>
  )
}
