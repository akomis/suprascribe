'use client'

import type { TeaserPreviewResponse } from '@/app/api/discovery/teaser/preview/route'
import { ActivePastTabs } from '@/components/dashboard/discovery/ActivePastTabs'
import { TeaserPreviewList } from '@/components/dashboard/discovery/DiscoveryDialog'
import { OneTimePurchaseNote } from '@/components/shared/OneTimePurchaseNote'
import { UpgradeButton } from '@/components/UpgradeButton'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Spinner } from '@/components/ui/spinner'
import { openTeaserReview } from '@/lib/hooks/discovery/teaserReviewStore'
import { useInvalidateTeaserStatus, useTeaserStatus } from '@/lib/hooks/discovery/useTeaserStatus'
import type { DiscoveryResponse } from '@/lib/types/discovery'
import { formatTeaserExpiry } from '@/lib/utils/teaser-preview'
import { useQuery } from '@tanstack/react-query'
import { Inbox } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'

const PROVIDER_NAMES: Record<string, string> = {
  google: 'Gmail',
  microsoft: 'Outlook',
  imap: 'IMAP',
}

async function fetchTeaserPreview(): Promise<TeaserPreviewResponse> {
  const res = await fetch('/api/discovery/teaser/preview', { method: 'GET' })
  return res.json()
}

/**
 * The way back to the results of a free teaser scan that have not been
 * imported yet. Renders nothing when there are none.
 *
 * For a PRO user it loads the saved results straight into the normal review,
 * where entries can be edited or unticked before importing. Anyone else gets a
 * dialog describing the saved scan - which inbox, when, what it found, how long
 * it is kept - with the upgrade path.
 */
export function SavedScanButton() {
  const { status } = useTeaserStatus()
  const invalidateTeaserStatus = useInvalidateTeaserStatus()
  const [open, setOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const preview = useQuery({
    queryKey: ['discovery', 'teaser', 'preview'],
    queryFn: fetchTeaserPreview,
    enabled: open,
  })

  const count = status?.subscriptionsFound ?? 0
  if (!status?.hasPendingTeaser || count === 0) return null

  const plural = count !== 1 ? 's' : ''
  const isPro = status.isPro
  const providerName = status.provider ? (PROVIDER_NAMES[status.provider] ?? status.provider) : null
  const scannedOn = status.scannedAt
    ? new Date(status.scannedAt).toLocaleDateString(undefined, {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
    : null

  const groups = preview.data?.success ? preview.data.preview : []
  const activeGroups = groups.filter((group) => group.is_active)
  const pastGroups = groups.filter((group) => !group.is_active)

  const openReview = async () => {
    setIsLoading(true)
    try {
      const res = await fetch('/api/discovery/teaser', { method: 'POST' })
      const data: DiscoveryResponse = await res.json()

      if (!data.success || data.teaser) {
        toast.error('Unable to load your saved subscriptions', {
          description: !data.success ? data.error : 'Unexpected response.',
        })
        invalidateTeaserStatus()
        return
      }

      openTeaserReview(data.subscriptions.map((sub) => ({ ...sub, source_email: data.email })))
    } catch {
      toast.error('Unable to load your saved subscriptions', { description: 'Please try again.' })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <>
      <Button
        variant="outline"
        size="sm"
        onClick={isPro ? openReview : () => setOpen(true)}
        disabled={isLoading}
        className="gap-2"
      >
        {isLoading ? <Spinner className="size-4" /> : <Inbox className="size-4" />}
        Import subscriptions from free scan
      </Button>

      <Dialog open={open && !isPro} onOpenChange={setOpen}>
        <DialogContent className="sm:max-w-[600px] max-h-[85vh] flex flex-col overflow-hidden">
          <DialogHeader>
            <DialogTitle>Your free scan results</DialogTitle>
            <DialogDescription>
              Our system found {count} subscription{plural}
              {status.email && (
                <>
                  {' '}
                  in <span className="font-medium text-foreground">{status.email}</span>
                </>
              )}
              {providerName && ` (${providerName})`}
              {scannedOn && ` on ${scannedOn}`}. They&apos;re saved
              {status.expiresAt && ` until ${formatTeaserExpiry(status.expiresAt)}`}, so
              there&apos;s no need to scan again.
            </DialogDescription>
          </DialogHeader>

          <div className="flex flex-col gap-2 my-2 overflow-y-auto flex-1 pr-1 min-h-24">
            {preview.isPending ? (
              <div className="flex justify-center py-8">
                <Spinner className="size-6" />
              </div>
            ) : groups.length > 0 ? (
              <ActivePastTabs
                active={activeGroups.length > 0 && <TeaserPreviewList groups={activeGroups} />}
                past={pastGroups.length > 0 && <TeaserPreviewList groups={pastGroups} />}
              />
            ) : (
              <p className="text-sm text-muted-foreground text-center py-8">
                Couldn&apos;t load the preview right now.
              </p>
            )}
          </div>

          <p className="text-sm text-muted-foreground">
            Upgrade to PRO to review and import the full list with totals, start/renewal dates,
            quick unsubscribe links and renewal reminders.
          </p>

          <DialogFooter className="flex-col sm:flex-row gap-2 pt-2">
            <Button variant="outline" onClick={() => setOpen(false)}>
              Close
            </Button>
            <UpgradeButton
              showIcon={false}
              variant="default"
              location="discovery_saved_scan"
              text="Upgrade & Import"
            />
          </DialogFooter>

          <OneTimePurchaseNote className="text-right pt-1" />
        </DialogContent>
      </Dialog>
    </>
  )
}
