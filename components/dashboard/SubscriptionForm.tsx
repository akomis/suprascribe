'use client'

import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Spinner } from '@/components/ui/spinner'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { CURRENCIES, CurrencyCode, useCurrency } from '@/lib/hooks/useCurrency'
import { getCurrencySymbol } from '@/lib/utils/currency'
import { UserSubscriptionWithDetails } from '@/lib/types/database'
import { BillingPeriod, CreateSubscriptionFormData } from '@/lib/types/forms'
import { cn, handleNumericInputKeyDown } from '@/lib/utils'
import { fromDateString, toDateString } from '@/lib/utils/date'
import { formatDisplayDate } from '@/lib/utils/date-display'
import { generateEntries } from '@/lib/utils/subscription-entries'
import { CalendarIcon, Repeat } from 'lucide-react'
import * as React from 'react'
import { ServiceSelector } from './ServiceSelector'

type BillingCycle = 'weekly' | 'monthly' | 'annually'

// Every entry recurs. The column behind it is NOT NULL, so a "one-time" choice
// only ever produced a MONTHLY row that ended the day it started - a shape the
// dashboard then counted, renewed and re-suggested as a subscription.
type PeriodChoice = BillingCycle | 'quarterly'

// Quarterly has no add-mode generator, so it is only offered when editing an
// entry that already carries it.
const ADD_MODE_CHOICES: readonly PeriodChoice[] = ['weekly', 'monthly', 'annually']
const EDIT_MODE_CHOICES: readonly PeriodChoice[] = ['weekly', 'monthly', 'quarterly', 'annually']

const PERIOD_CHOICE_LABEL: Record<PeriodChoice, string> = {
  weekly: 'Weekly',
  monthly: 'Monthly',
  quarterly: 'Quarterly',
  annually: 'Annually',
}

const CHOICE_TO_PERIOD: Record<PeriodChoice, BillingPeriod> = {
  weekly: 'WEEKLY',
  monthly: 'MONTHLY',
  quarterly: 'QUARTERLY',
  annually: 'YEARLY',
}

const PERIOD_TO_CHOICE: Record<BillingPeriod, PeriodChoice> = {
  WEEKLY: 'weekly',
  MONTHLY: 'monthly',
  QUARTERLY: 'quarterly',
  YEARLY: 'annually',
}

type SubscriptionFormProps = {
  subscription?: UserSubscriptionWithDetails
  onSubmit: (data: CreateSubscriptionFormData[]) => Promise<void>
  onCancel: () => void
  isSubmitting: boolean
  submitError: Error | null
  deleteButton?: React.ReactNode
  isNewBillingPeriod?: boolean
  disableServiceName?: boolean
}

type DatePickerButtonProps = {
  label: string
  id: string
  value: string
  onChange: (date: string) => void
  open: boolean
  onOpenChange: (open: boolean) => void
  disabled?: boolean
  calendarDisabled: (date: Date) => boolean
}

function DatePickerButton({
  label,
  id,
  value,
  onChange,
  open,
  onOpenChange,
  disabled,
  calendarDisabled,
}: DatePickerButtonProps) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={id}>{label}</Label>
      <Popover open={open} onOpenChange={onOpenChange}>
        <PopoverTrigger asChild className="w-auto">
          <Button
            variant="outline"
            className={cn(
              'w-full justify-start text-left font-normal',
              !value && 'text-muted-foreground',
            )}
            disabled={disabled}
          >
            <CalendarIcon className="h-4 w-4" />
            {value ? formatDisplayDate(value) : <span>Pick a date</span>}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-fit p-0" align="start">
          <Calendar
            mode="single"
            selected={value ? fromDateString(value) : undefined}
            defaultMonth={value ? fromDateString(value) : undefined}
            onSelect={(date) => {
              if (date) {
                const year = date.getFullYear()
                const month = String(date.getMonth() + 1).padStart(2, '0')
                const day = String(date.getDate()).padStart(2, '0')
                onChange(`${year}-${month}-${day}`)
                onOpenChange(false)
              }
            }}
            disabled={calendarDisabled}
          />
        </PopoverContent>
      </Popover>
    </div>
  )
}

type FormFields = {
  name: string
  cost: string
  startDate: string
  endDate: string
  addBillingCycle: BillingCycle | null
}

function validateAddModeFields(fields: FormFields): string | null {
  if (!fields.addBillingCycle) return 'Please select a billing cycle'
  const [y, m, d] = fields.startDate.split('-').map(Number)
  const start = new Date(y, m - 1, d)
  const todayMidnight = new Date()
  todayMidnight.setHours(0, 0, 0, 0)
  if (start > todayMidnight) return 'Start date cannot be in the future'
  return null
}

function validateEditModeFields(fields: FormFields): string | null {
  if (!fields.endDate) return 'End date is required'
  if (new Date(fields.endDate) < new Date(fields.startDate))
    return 'End date cannot be before start date'
  return null
}

function validateForm(fields: FormFields, isAddMode: boolean): string | null {
  if (!fields.name.trim()) return 'Subscription name is required'
  const costValue = parseFloat(fields.cost)
  if (Number.isNaN(costValue) || costValue <= 0)
    return 'Please enter a valid cost amount greater than 0'
  if (!fields.startDate) return 'Start date is required'
  return isAddMode ? validateAddModeFields(fields) : validateEditModeFields(fields)
}

// ── Helpers ───────────────────────────────────────────────────────────────────

type SubmitParams = {
  name: string
  serviceUrl: string
  cost: string
  currency: CurrencyCode
  startDate: string
  endDate: string
  periodChoice: PeriodChoice | null
  autoRenew: boolean
}

function buildSubmitEntries(isAddMode: boolean, p: SubmitParams): CreateSubscriptionFormData[] {
  const price = parseFloat(p.cost)
  const serviceUrl = p.serviceUrl.trim() || undefined
  const serviceName = p.name.trim()

  if (isAddMode) {
    return generateEntries({
      serviceName,
      serviceUrl,
      price,
      currency: p.currency,
      startDate: p.startDate,
      billingCycle: p.periodChoice as BillingCycle,
      // Manual entries are always active: they run up to today and the user
      // cancels later from the subscription details.
      mode: { type: 'upUntilToday' },
      autoRenew: p.autoRenew,
    })
  }

  return [
    {
      serviceName,
      serviceUrl,
      price,
      currency: p.currency,
      period: p.periodChoice ? CHOICE_TO_PERIOD[p.periodChoice] : 'MONTHLY',
      startDate: p.startDate,
      endDate: p.endDate,
      autoRenew: p.autoRenew,
    },
  ]
}

const MIN_CALENDAR_DATE = new Date('2000-01-01')
function startDateCalendarDisabled(date: Date) {
  return date > new Date() || date < MIN_CALENDAR_DATE
}
function makeEndDateCalendarDisabled(startDate: string) {
  return (date: Date) => date < fromDateString(startDate) || date < MIN_CALENDAR_DATE
}

function PricingFields({
  currencySymbol,
  selectedCurrency,
  cost,
  autoRenew,
  isSubmitting,
  onCurrencyChange,
  onCostChange,
  onAutoRenewToggle,
}: {
  currencySymbol: string
  selectedCurrency: CurrencyCode
  cost: string
  autoRenew: boolean
  isSubmitting: boolean
  onCurrencyChange: (v: CurrencyCode) => void
  onCostChange: (v: string) => void
  onAutoRenewToggle: () => void
}) {
  // A subscription can be stored in any ISO-4217 currency, while the picker only
  // offers the ones with an exchange rate. Without appending the current value
  // the trigger would render blank for, say, a CZK subscription, and the code
  // would be lost the moment the user touched the field.
  const currencyOptions = React.useMemo(() => {
    const offered = Object.entries(CURRENCIES).map(([code, { symbol }]) => ({ code, symbol }))
    if (offered.some((option) => option.code === selectedCurrency)) return offered

    return [...offered, { code: selectedCurrency, symbol: getCurrencySymbol(selectedCurrency) }]
  }, [selectedCurrency])

  return (
    <div className="grid sm:grid-cols-3 gap-2">
      <div className="flex flex-col gap-2">
        <Label htmlFor="currency">Currency</Label>
        <Select
          value={selectedCurrency}
          onValueChange={(v) => onCurrencyChange(v as CurrencyCode)}
          disabled={isSubmitting}
        >
          <SelectTrigger id="currency" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {currencyOptions.map(({ code, symbol }) => (
              <SelectItem key={code} value={code}>
                <span className="flex items-center gap-2">
                  <span className="font-medium">{symbol}</span>
                  <span className="text-xs text-muted-foreground">{code}</span>
                </span>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="cost">Price</Label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm">
            {currencySymbol}
          </span>
          <Input
            id="cost"
            type="number"
            className={currencySymbol.length > 2 ? 'pl-12' : 'pl-9'}
            min="0.01"
            step="0.01"
            value={cost}
            onChange={(e) => onCostChange(e.target.value)}
            onKeyDown={handleNumericInputKeyDown}
            required
            disabled={isSubmitting}
          />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="autoRenew">Auto Renewal</Label>
        <Tooltip>
          <TooltipTrigger asChild>
            <span className="w-full">
              <Button
                type="button"
                variant={autoRenew ? 'default' : 'outline'}
                onClick={onAutoRenewToggle}
                disabled={isSubmitting}
                aria-label="Toggle auto renewal"
                className={cn('w-full gap-2', { 'text-muted-foreground ': !autoRenew })}
              >
                <Repeat className="size-4" />
                {autoRenew ? 'Enabled' : 'Disabled'}
              </Button>
            </span>
          </TooltipTrigger>
          <TooltipContent>Check if this subscription has auto renewal enabled</TooltipContent>
        </Tooltip>
      </div>
    </div>
  )
}

function FormError({
  formError,
  submitError,
}: {
  formError: string | null
  submitError: Error | null
}) {
  const message =
    formError ??
    (submitError instanceof Error ? submitError.message : submitError ? 'An error occurred' : null)
  if (!message) return null
  return (
    <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md">
      {message}
    </div>
  )
}

function BillingCycleSelector({
  value,
  onChange,
  options,
  disabled,
}: {
  value: PeriodChoice | null
  onChange: (choice: PeriodChoice) => void
  options: readonly PeriodChoice[]
  disabled: boolean
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor="billing-cycle">Billing Cycle</Label>
      <Select
        value={value ?? undefined}
        onValueChange={(v) => onChange(v as PeriodChoice)}
        disabled={disabled}
      >
        <SelectTrigger id="billing-cycle" className="w-full">
          <SelectValue placeholder="Select a cycle" />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option} value={option}>
              {PERIOD_CHOICE_LABEL[option]}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

// ── SubscriptionForm ──────────────────────────────────────────────────────────

export function SubscriptionForm({
  subscription,
  onSubmit,
  onCancel,
  isSubmitting,
  submitError,
  deleteButton,
  isNewBillingPeriod = false,
  disableServiceName = false,
}: SubscriptionFormProps) {
  const { currency: userCurrency } = useCurrency()
  const [name, setName] = React.useState(subscription?.subscription_service?.name || '')
  const [serviceUrl, setServiceUrl] = React.useState(subscription?.subscription_service?.url || '')
  const [cost, setCost] = React.useState(subscription?.price?.toString() || '')
  const [selectedCurrency, setSelectedCurrency] = React.useState<CurrencyCode>(
    (subscription?.currency as CurrencyCode) || userCurrency,
  )
  const [startDate, setStartDate] = React.useState(
    subscription?.start_date || toDateString(new Date()),
  )
  const [endDate, setEndDate] = React.useState(subscription?.end_date || '')
  const [autoRenew, setAutoRenew] = React.useState(subscription?.auto_renew ?? true)
  const [formError, setFormError] = React.useState<string | null>(null)
  const [startCalendarOpen, setStartCalendarOpen] = React.useState(false)
  const [endCalendarOpen, setEndCalendarOpen] = React.useState(false)

  const isAddMode = !subscription && !isNewBillingPeriod
  // Add mode starts blank so the user has to pick. Otherwise the entry already
  // carries a period - the column is NOT NULL - including the legacy zero-span
  // rows that used to read as "one-time"; those now open on their stored cycle.
  const [periodChoice, setPeriodChoice] = React.useState<PeriodChoice | null>(() => {
    if (isAddMode) return null
    return subscription?.period ? PERIOD_TO_CHOICE[subscription.period] : null
  })
  const addBillingCycle = periodChoice ? (periodChoice as BillingCycle) : null
  const currencySymbol = getCurrencySymbol(selectedCurrency)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormError(null)

    const error = validateForm({ name, cost, startDate, endDate, addBillingCycle }, isAddMode)
    if (error) {
      setFormError(error)
      return
    }

    try {
      const entries = buildSubmitEntries(isAddMode, {
        name,
        serviceUrl,
        cost,
        currency: selectedCurrency,
        startDate,
        endDate,
        periodChoice,
        autoRenew,
      })
      await onSubmit(entries)
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'An error occurred')
    }
  }

  return (
    <form className="grid gap-4" onSubmit={handleSubmit}>
      <div className="grid gap-2">
        <Label htmlFor="name">Service Name</Label>
        <ServiceSelector
          value={name}
          onChange={(serviceName, url) => {
            setName(serviceName)
            if (url) setServiceUrl(url)
          }}
          disabled={isSubmitting || isNewBillingPeriod || disableServiceName}
        />
      </div>

      <PricingFields
        currencySymbol={currencySymbol}
        selectedCurrency={selectedCurrency}
        cost={cost}
        autoRenew={autoRenew}
        isSubmitting={isSubmitting}
        onCurrencyChange={setSelectedCurrency}
        onCostChange={setCost}
        onAutoRenewToggle={() => setAutoRenew((v) => !v)}
      />

      <div className="grid sm:grid-cols-2 gap-2">
        <DatePickerButton
          label="Start Date"
          id="start"
          value={startDate}
          onChange={setStartDate}
          open={startCalendarOpen}
          onOpenChange={setStartCalendarOpen}
          disabled={isSubmitting}
          calendarDisabled={startDateCalendarDisabled}
        />

        {!isAddMode && (
          <DatePickerButton
            label="End Date"
            id="end"
            value={endDate}
            onChange={setEndDate}
            open={endCalendarOpen}
            onOpenChange={setEndCalendarOpen}
            disabled={isSubmitting}
            calendarDisabled={makeEndDateCalendarDisabled(startDate)}
          />
        )}

        <BillingCycleSelector
          value={periodChoice}
          options={isAddMode ? ADD_MODE_CHOICES : EDIT_MODE_CHOICES}
          onChange={setPeriodChoice}
          disabled={isSubmitting}
        />
      </div>

      <FormError formError={formError} submitError={submitError} />

      <div className="flex justify-between gap-2">
        <div>{deleteButton}</div>
        <div className="flex gap-2">
          <Button type="button" variant="ghost" onClick={onCancel} disabled={isSubmitting}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? <Spinner className="size-4" /> : 'Save'}
          </Button>
        </div>
      </div>
    </form>
  )
}
