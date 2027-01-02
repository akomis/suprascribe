'use client'

import { createCustomDayButton } from '@/components/dashboard/CustomDayButton'
import { Calendar } from '@/components/ui/calendar'
import { useCurrency } from '@/lib/hooks/useCurrency'
import { type MergedSubscriptionResponse } from '@/lib/types/subscriptions'
import { cn } from '@/lib/utils'
import { buildSubscriptionDateMap } from '@/lib/utils/calendar-calculations'
import * as React from 'react'

interface SubscriptionCalendarProps {
  subscriptions: MergedSubscriptionResponse[]
  onSubscriptionClick?: (subscriptionId: string) => void
  className?: string
}

export function SubscriptionCalendar({
  subscriptions,
  onSubscriptionClick,
  className,
}: SubscriptionCalendarProps) {
  const { formatCurrency } = useCurrency()
  const [month, setMonth] = React.useState<Date>(new Date())

  const subscriptionsByDate = React.useMemo(
    () => buildSubscriptionDateMap(subscriptions),
    [subscriptions],
  )

  const CustomDayButton = React.useMemo(
    () => createCustomDayButton(subscriptionsByDate, formatCurrency, onSubscriptionClick),
    [subscriptionsByDate, formatCurrency, onSubscriptionClick],
  )

  return (
    <Calendar
      mode="single"
      month={month}
      onMonthChange={setMonth}
      className={cn('flex flex-col w-full p-0 bg-transparent', className)}
      components={{
        DayButton: CustomDayButton,
      }}
    />
  )
}
