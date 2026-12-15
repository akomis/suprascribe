'use client'

import { ImportDiscoveredHandler } from '@/components/dashboard/discovery/ImportDiscoveredHandler'
import { OAuthDiscoveryHandler } from '@/components/dashboard/discovery/OAuthDiscoveryHandler'
import { TeaserReviewHost } from '@/components/dashboard/discovery/TeaserReviewHost'

export function DiscoveryHandlers() {
  return (
    <>
      <OAuthDiscoveryHandler provider="google" />
      <OAuthDiscoveryHandler provider="microsoft" />
      <TeaserReviewHost />
      <ImportDiscoveredHandler />
    </>
  )
}
