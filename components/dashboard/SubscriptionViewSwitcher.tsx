'use client'

import { ClientOnly } from '@/components/shared/ClientOnly'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import type { SubscriptionView } from '@/lib/types/subscriptions'
import { CalendarDays, Check, Circle, List, type LucideIcon } from 'lucide-react'

export const subscriptionViewOptions: {
  value: SubscriptionView
  label: string
  icon: LucideIcon
}[] = [
  { value: 'list', label: 'List', icon: List },
  { value: 'calendar', label: 'Calendar', icon: CalendarDays },
  { value: 'bubbles', label: 'Bubbles', icon: Circle },
]

export const isSubscriptionView = (v: unknown): v is SubscriptionView =>
  v === 'list' || v === 'calendar' || v === 'bubbles'

interface SubscriptionViewSwitcherProps {
  view: SubscriptionView
  onViewChange: (view: SubscriptionView) => void
}

export function SubscriptionViewSwitcher({ view, onViewChange }: SubscriptionViewSwitcherProps) {
  const current =
    subscriptionViewOptions.find((option) => option.value === view) ?? subscriptionViewOptions[0]
  const CurrentIcon = current.icon

  return (
    <ClientOnly>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8"
            aria-label={`View: ${current.label}`}
          >
            <CurrentIcon className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" sideOffset={5}>
          <DropdownMenuLabel>View</DropdownMenuLabel>
          {subscriptionViewOptions.map(({ value, label, icon: Icon }) => (
            <DropdownMenuItem key={value} onClick={() => onViewChange(value)} className="gap-2">
              <Icon className="h-4 w-4" />
              {label}
              {view === value && <Check className="h-3 w-3 ml-auto" />}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
    </ClientOnly>
  )
}
