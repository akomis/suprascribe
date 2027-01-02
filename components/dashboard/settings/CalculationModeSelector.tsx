'use client'

import { Select, SelectContent, SelectItem, SelectTrigger } from '@/components/ui/select'
import type { InsightMode } from '@/lib/types/subscriptions'
import { cn } from '@/lib/utils'
import { useInsightsSettings } from '@/providers/InsightsSettingsProvider'
import { Calculator } from 'lucide-react'

const modeOptions: { value: InsightMode; label: string }[] = [
  { value: 'forecast', label: 'Forecast' },
  { value: 'spent', label: 'Current' },
]

type CalculationModeSelectorProps = {
  triggerClassName?: string
}

/** Picks whether yearly totals are forecast for the full year or counted up to today. */
export function CalculationModeSelector({ triggerClassName }: CalculationModeSelectorProps) {
  const { mode, setMode } = useInsightsSettings()
  const current = modeOptions.find((option) => option.value === mode) ?? modeOptions[0]

  return (
    <Select value={mode} onValueChange={(value) => setMode(value as InsightMode)}>
      <SelectTrigger
        aria-label="Calculation mode"
        className={cn('hover:cursor-pointer text-muted-foreground', triggerClassName)}
      >
        <span className="flex items-center gap-2">
          <Calculator className="h-4 w-4" />
          Calculate: <span className="text-foreground">{current.label}</span>
        </span>
      </SelectTrigger>
      <SelectContent>
        {modeOptions.map((option) => (
          <SelectItem key={option.value} value={option.value} className="hover:cursor-pointer">
            {option.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
