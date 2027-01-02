'use client'

import { OneTimePurchaseNote } from '@/components/shared/OneTimePurchaseNote'
import { ProTierBadge } from '@/components/shared/ProTierBadge'
import { ServiceLogo } from '@/components/shared/ServiceLogo'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { UpgradeButton } from '@/components/UpgradeButton'
import { getEnabledFeaturesByTier } from '@/lib/config/features'
import { STORAGE_KEYS } from '@/lib/config/storage-keys'
import { useAccountTier } from '@/lib/hooks/useAccount'
import { useSubscriptions } from '@/lib/hooks/useSubscriptions'
import { cn } from '@/lib/utils'
import {
  ArrowLeftRight,
  ArrowUpDown,
  Bell,
  CalendarDays,
  Check,
  Circle,
  Layers,
  LifeBuoy,
  List,
  Mail,
  MousePointerClick,
  PenLine,
  Plus,
  Search,
  Settings,
  UserX,
  type LucideIcon,
} from 'lucide-react'
import Image from 'next/image'
import Link from 'next/link'
import * as React from 'react'

type Slide = {
  key: string
  title: string
  description: string
  content: React.ReactNode
}

function IconChip({ icons }: { icons: LucideIcon[] }) {
  return (
    <div className="flex w-8 min-h-8 shrink-0 flex-col items-center justify-center gap-1.5 rounded-md border bg-background py-2">
      {icons.map((Icon, i) => (
        <Icon key={i} className="h-4 w-4 text-muted-foreground" />
      ))}
    </div>
  )
}

// Same logos as the provider buttons in EmailProviderSelection.
const DISCOVERY_PROVIDERS = [
  { name: 'Gmail', logoQuery: 'google', logoSrc: '/logos/google.svg' },
  { name: 'Outlook', logoQuery: 'microsoft', logoSrc: '/logos/microsoft.svg' },
  { name: 'iCloud', logoQuery: 'apple', logoSrc: '/logos/apple.svg' },
]

function AddingSlide({ isPro }: { isPro: boolean }) {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-col gap-2 rounded-lg border bg-neutral-50 p-4 dark:bg-neutral-950">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10">
            <Mail className="h-4 w-4 text-primary" />
          </div>
          <span className="font-medium">Auto-discover</span>
          <div className="ml-auto flex items-center gap-2">
            {DISCOVERY_PROVIDERS.map((provider) => (
              <span key={provider.name} title={provider.name} className="flex">
                <ServiceLogo
                  name={provider.logoQuery}
                  resolvedLogoUrl={provider.logoSrc}
                  size={20}
                  className="h-5 w-5 rounded object-contain"
                />
              </span>
            ))}
            <Badge variant="outline" className="h-5 px-1.5 text-[10px] font-medium">
              IMAP
            </Badge>
          </div>
        </div>
        <p className="text-sm text-muted-foreground">
          Connect to your inbox. Our system reads your billing emails and finds your active and past
          subscriptions, with prices and renewal dates.
        </p>
        <p className="text-sm text-muted-foreground">
          You review everything before it is added, and your emails are never stored.
        </p>
        {!isPro && (
          <p className="text-xs text-muted-foreground">
            Basic accounts get one free scan to preview what we find.
          </p>
        )}
      </div>
      <div className="flex items-center gap-3 text-xs uppercase text-muted-foreground">
        <Separator className="flex-1" />
        or
        <Separator className="flex-1" />
      </div>
      <div className="flex flex-col gap-2 rounded-lg border bg-neutral-50 p-4 dark:bg-neutral-950">
        <div className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10">
            <PenLine className="h-4 w-4 text-primary" />
          </div>
          <span className="font-medium">Add manually</span>
        </div>
        <p className="text-sm text-muted-foreground">
          Press the <Plus className="inline h-3.5 w-3.5 align-[-2px]" /> button and fill in the
          name, price and billing cycle. Manual adding is unlimited.
        </p>
        <p className="text-sm text-muted-foreground">
          Already track subscriptions in a spreadsheet? <ProTierBadge /> lets you import them from a
          CSV.
        </p>
      </div>
    </div>
  )
}

const CONTROLS: { icons: LucideIcon[]; title: string; description: string }[] = [
  {
    icons: [List, CalendarDays, Circle],
    title: 'View',
    description: 'Switch between a list, a calendar of renewal dates, and bubbles sized by cost.',
  },
  {
    icons: [Settings],
    title: 'Control panel',
    description: 'Change currency and theme, and choose forecast or current-to-date totals.',
  },
  {
    icons: [ArrowUpDown],
    title: 'Sort',
    description: 'Order the list by name, price, start date or renewal date.',
  },
  {
    icons: [Layers],
    title: 'Group',
    description: 'Group by service, source email, category or payment method.',
  },
  {
    icons: [MousePointerClick],
    title: 'Details',
    description: 'Click any subscription to edit it and see its billing history.',
  },
  {
    icons: [Search],
    title: 'Search',
    description: 'Filter your subscriptions by name.',
  },
]

function ControlsSlide() {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {CONTROLS.map(({ icons, title, description }) => (
        <li key={title} className="flex items-start gap-3">
          <IconChip icons={icons} />
          <div className="flex flex-col">
            <span className="text-sm font-medium">{title}</span>
            <span className="text-sm text-muted-foreground">{description}</span>
          </div>
        </li>
      ))}
    </ul>
  )
}

// Same icons the features use elsewhere in the dashboard; any new PRO feature falls back to a check.
const PRO_FEATURE_ICONS: Record<string, LucideIcon> = {
  auto_discovery: Mail,
  quick_unsubscribe: UserX,
  renewal_reminders: Bell,
  import_export: ArrowLeftRight,
  email_support: LifeBuoy,
}

function ProSlide() {
  const proFeatures = getEnabledFeaturesByTier('pro')
  return (
    <div className="flex flex-col gap-4">
      <ul className="flex flex-col gap-2.5">
        {proFeatures.map((feature) => {
          const Icon = PRO_FEATURE_ICONS[feature.key] ?? Check
          return (
            <li key={feature.key} className="flex items-start gap-2.5">
              <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <div className="flex flex-col gap-0.5">
                <span className="text-sm text-muted-foreground">{feature.description}</span>
                {feature.moreInfoLink && (
                  // New tab, like the control panel's /limits link, so the dashboard stays open.
                  <Link
                    href={feature.moreInfoLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-muted-foreground underline hover:text-foreground"
                  >
                    {feature.moreInfoLink.label}
                  </Link>
                )}
              </div>
            </li>
          )
        })}
      </ul>
      <OneTimePurchaseNote className="text-right" />
    </div>
  )
}

interface IntroDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function IntroDialog({ open, onOpenChange }: IntroDialogProps) {
  const { data: tier } = useAccountTier()
  const isPro = tier === 'PRO'
  const [step, setStep] = React.useState(0)

  const slides: Slide[] = [
    {
      key: 'adding',
      title: 'Welcome to Suprascribe',
      description: 'There are two ways to add your subscriptions.',
      content: <AddingSlide isPro={isPro} />,
    },
    {
      key: 'controls',
      title: 'Find your way around',
      description: 'The buttons above your subscriptions help you slice them however you like.',
      content: <ControlsSlide />,
    },
    ...(isPro
      ? []
      : [
          {
            key: 'pro',
            title: 'Get more with PRO',
            description: 'Let Suprascribe do the tracking for you.',
            content: <ProSlide />,
          },
        ]),
  ]

  const current = Math.min(step, slides.length - 1)
  const slide = slides[current]
  const isLast = current === slides.length - 1

  const handleOpenChange = (next: boolean) => {
    if (!next) {
      try {
        localStorage.setItem(STORAGE_KEYS.introSeen, '1')
      } catch {}
    }
    onOpenChange(next)
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      {/* Reset after the close animation so reopening starts at the first slide without a flash. */}
      <DialogContent className="max-w-xl" onCloseAutoFocus={() => setStep(0)}>
        <div className="flex items-center gap-3">
          {/* Plain image, not SuprascribeLogo: that one links home and would navigate away. */}
          {slide.key === 'adding' && (
            <Image
              src="/logo.jpg"
              alt="Suprascribe logo"
              width={44}
              height={44}
              className="shrink-0 rounded-lg"
            />
          )}
          <DialogHeader>
            <DialogTitle>{slide.title}</DialogTitle>
            <DialogDescription>{slide.description}</DialogDescription>
          </DialogHeader>
        </div>

        <div key={slide.key} className="animate-in fade-in-0 slide-in-from-right-2 duration-200">
          {slide.content}
        </div>

        <DialogFooter className="flex-row items-center justify-between gap-2 sm:justify-between">
          <div
            className="flex items-center gap-1.5"
            aria-label={`Step ${current + 1} of ${slides.length}`}
          >
            {slides.map((s, i) => (
              <button
                key={s.key}
                type="button"
                aria-label={`Go to step ${i + 1}`}
                onClick={() => setStep(i)}
                className={cn(
                  'h-2 rounded-full transition-all hover:cursor-pointer',
                  i === current ? 'w-5 bg-primary' : 'w-2 bg-muted-foreground/30',
                )}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            {current > 0 && !isLast && (
              <Button variant="ghost" size="sm" onClick={() => setStep(current - 1)}>
                Back
              </Button>
            )}
            {!isLast && (
              <Button size="sm" onClick={() => setStep(current + 1)}>
                Next
              </Button>
            )}
            {isLast && slide.key === 'pro' && (
              <>
                <Button variant="ghost" size="sm" onClick={() => handleOpenChange(false)}>
                  Maybe later
                </Button>
                {/* Close first so the upgrade dialog does not open stacked on top of this one. */}
                <span onClickCapture={() => handleOpenChange(false)}>
                  <UpgradeButton size="sm" location="intro_dialog" />
                </span>
              </>
            )}
            {isLast && slide.key !== 'pro' && (
              <Button size="sm" onClick={() => handleOpenChange(false)}>
                Get started
              </Button>
            )}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

/**
 * Opens the intro once for a brand-new account: nothing tracked yet and the intro never
 * dismissed on this device. Skipped when the URL carries params, which means a deep link
 * (settings, OAuth return) already has its own dialog to show.
 */
export function useIntroAutoOpen(open: () => void) {
  const { isPending: tierPending } = useAccountTier()
  const { data: subscriptions, isPending: subsPending } = useSubscriptions()
  const checked = React.useRef(false)

  React.useEffect(() => {
    if (checked.current || tierPending || subsPending) return
    checked.current = true
    try {
      if (localStorage.getItem(STORAGE_KEYS.introSeen)) return
      if (subscriptions && subscriptions.length > 0) {
        // Existing user on a new device: not a first visit, don't interrupt.
        localStorage.setItem(STORAGE_KEYS.introSeen, '1')
        return
      }
      if (window.location.search || window.location.hash) return
    } catch {
      return
    }
    open()
  }, [tierPending, subsPending, subscriptions, open])
}
