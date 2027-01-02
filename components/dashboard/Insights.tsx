'use client'

import { InsightsContentBase, InsightsFallback } from '@/components/dashboard/InsightsContentBase'
import { SubscriptionDetailsDialog } from '@/components/dashboard/SubscriptionDetailsDialog'
import { ClientOnly } from '@/components/shared/ClientOnly'
import { useCurrency } from '@/lib/hooks/useCurrency'
import type { InsightTab } from '@/lib/types/subscriptions'
import { useInsightsSuspense } from '@/lib/hooks/useInsights'
import { useSubscriptionsSuspense } from '@/lib/hooks/useSubscriptions'
import { useInsightsSettings } from '@/providers/InsightsSettingsProvider'
import { Suspense } from 'react'

type InsightsContentProps = {
  tab: InsightTab
  year?: number
}

function InsightsContent({ tab, year }: InsightsContentProps) {
  const { currency } = useCurrency()
  const { groupBy, mode } = useInsightsSettings()
  const { data: insights } = useInsightsSuspense(currency, groupBy, mode, tab, year)
  const { data: subscriptions } = useSubscriptionsSuspense()

  if (!insights) return null

  return (
    <InsightsContentBase
      insights={insights}
      subscriptions={subscriptions}
      DetailsDialog={SubscriptionDetailsDialog}
      tab={tab}
      year={year}
    />
  )
}

type InsightsProps = {
  tab?: InsightTab
  year?: number
}

export default function Insights({ tab = 'active', year }: InsightsProps) {
  // The suspense query fetches a relative /api URL, which Node's fetch cannot
  // parse during SSR - and the request would lack auth cookies anyway.
  return (
    <ClientOnly fallback={<InsightsFallback />}>
      <Suspense fallback={<InsightsFallback />}>
        <InsightsContent tab={tab} year={year} />
      </Suspense>
    </ClientOnly>
  )
}
