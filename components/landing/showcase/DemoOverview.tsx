'use client'

import { ClientOnly } from '@/components/shared/ClientOnly'
import DemoInsights from '@/components/demo/DemoInsights'
import { DemoProvider, useDemoContext } from '@/lib/demo/DemoProvider'
import { DemoSubscriptionDetailsDialog } from '@/components/demo/DemoSubscriptionDetailsDialog'
import { CurrencySelector } from '@/components/dashboard/settings/CurrencySelector'
import { SubscriptionBubbles } from '@/components/dashboard/SubscriptionBubbles'
import { SubscriptionCalendar } from '@/components/dashboard/SubscriptionCalendar'
import { SubscriptionCard } from '@/components/dashboard/SubscriptionCard'
import { subscriptionViewOptions } from '@/components/dashboard/SubscriptionViewSwitcher'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import type {
  GroupByOption,
  MergedSubscriptionResponse,
  SubscriptionView,
} from '@/lib/types/subscriptions'
import type { CurrencyCode, UserSubscriptionWithDetails } from '@/lib/types/database'
import { InsightsSettingsProvider, useInsightsSettings } from '@/providers/InsightsSettingsProvider'
import { ChevronDown } from 'lucide-react'
import * as React from 'react'

const groupByOptions: { value: GroupByOption; label: string }[] = [
  { value: 'service', label: 'Service' },
  { value: 'category', label: 'Category' },
  { value: 'paymentMethod', label: 'Payment Method' },
]

function DemoControls({
  view,
  onViewChange,
}: {
  view: SubscriptionView
  onViewChange: (view: SubscriptionView) => void
}) {
  const { mode, setMode, groupBy, setGroupBy } = useInsightsSettings()
  const currentGroupByLabel = groupByOptions.find((opt) => opt.value === groupBy)?.label
  const currentView = subscriptionViewOptions.find((opt) => opt.value === view)
  const CurrentViewIcon = currentView?.icon

  return (
    <div className="flex flex-wrap items-center gap-2 sm:gap-3 mb-3">
      <div className="flex flex-col gap-1">
        <span className="text-xs text-muted-foreground">View</span>
        <ClientOnly>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="text-xs h-7 sm:h-8 px-2 sm:px-3">
                {CurrentViewIcon && <CurrentViewIcon className="h-3 w-3" />}
                {currentView?.label}
                <ChevronDown className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              {subscriptionViewOptions
                .filter((option) => option.value !== view)
                .map(({ value, label, icon: Icon }) => (
                  <DropdownMenuItem
                    key={value}
                    onClick={() => onViewChange(value)}
                    className="gap-2"
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </ClientOnly>
      </div>

      <div className="flex flex-col gap-1">
        <span className="text-xs text-muted-foreground">Calculate</span>
        <ClientOnly>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="text-xs h-7 sm:h-8 px-2 sm:px-3">
                {mode === 'spent' ? 'Current' : 'Forecast'}
                <ChevronDown className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuItem onClick={() => setMode('spent')}>Current</DropdownMenuItem>
              <DropdownMenuItem onClick={() => setMode('forecast')}>Forecast</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </ClientOnly>
      </div>

      <div className="flex flex-col gap-1">
        <span className="text-xs text-muted-foreground">Group by</span>
        <ClientOnly>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="text-xs h-7 sm:h-8 px-2 sm:px-3">
                {currentGroupByLabel}
                <ChevronDown className="h-3 w-3" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              {groupByOptions
                .filter((option) => option.value !== groupBy)
                .map((option) => (
                  <DropdownMenuItem key={option.value} onClick={() => setGroupBy(option.value)}>
                    {option.label}
                  </DropdownMenuItem>
                ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </ClientOnly>
      </div>

      <div className="flex flex-col gap-1">
        <span className="text-xs text-muted-foreground">Currency</span>
        <ClientOnly>
          <CurrencySelector triggerClassName="text-xs !h-7 sm:!h-8 px-2 sm:px-3" />
        </ClientOnly>
      </div>
    </div>
  )
}

function DemoSubscriptionsView({ view }: { view: SubscriptionView }) {
  const { subscriptions } = useDemoContext()
  const { mode } = useInsightsSettings()
  const [selected, setSelected] = React.useState<MergedSubscriptionResponse | null>(null)

  const active = React.useMemo(
    () => (subscriptions as unknown as MergedSubscriptionResponse[]).filter((sub) => sub.active),
    [subscriptions],
  )

  const handleCalendarClick = (subscriptionId: string) => {
    const merged = active.find(
      (m) =>
        m.subscriptions.some((s) => s.id?.toString() === subscriptionId) ||
        m.name === subscriptionId,
    )
    if (merged) setSelected(merged)
  }

  return (
    <div>
      {view === 'bubbles' && (
        <SubscriptionBubbles items={active} onBubbleClick={setSelected} maxRadius={75} />
      )}
      {view === 'calendar' && (
        <SubscriptionCalendar subscriptions={active} onSubscriptionClick={handleCalendarClick} />
      )}
      {view === 'list' && (
        <div className="space-y-2 max-h-[420px] overflow-y-auto pb-1">
          {active.map((merged) => (
            <SubscriptionCard
              key={merged.name}
              name={merged.name}
              serviceUrl={merged.serviceUrl || ''}
              price={merged.price}
              period={merged.period}
              currency={merged.currency as CurrencyCode}
              startDate={merged.startDate}
              endDate={merged.endDate}
              autoRenew={merged.autoRenew}
              mode={mode}
              spentThisYear={merged.spentThisYear}
              forecastThisYear={merged.forecastThisYear}
              totalSpent={merged.totalSpent}
              onClick={() => setSelected(merged)}
            />
          ))}
        </div>
      )}

      {selected && (
        <DemoSubscriptionDetailsDialog
          subscription={selected.subscriptions[0] as UserSubscriptionWithDetails}
          allSubscriptions={selected.subscriptions as UserSubscriptionWithDetails[]}
          open={Boolean(selected)}
          onOpenChange={(open) => {
            if (!open) setSelected(null)
          }}
        />
      )}
    </div>
  )
}

export default function DemoOverview() {
  const [view, setView] = React.useState<SubscriptionView>('bubbles')

  return (
    <DemoProvider>
      <InsightsSettingsProvider>
        <div className="px-4 pt-4 pb-8 rounded-2xl border bg-background overflow-hidden">
          <DemoControls view={view} onViewChange={setView} />
          <div className="-mx-3 sm:-mx-4 -mb-3 sm:-mb-4">
            <DemoInsights hideNextExpiring />
          </div>
          <Separator className="mt-8 mb-6 opacity-60" />
          <DemoSubscriptionsView view={view} />
        </div>
      </InsightsSettingsProvider>
    </DemoProvider>
  )
}
