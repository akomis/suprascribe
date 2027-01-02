'use client'

import { IntroDialog, useIntroAutoOpen } from '@/components/dashboard/IntroDialog'
import AccountSettings from '@/components/dashboard/settings/AccountSettings'
import { BYOKDialog } from '@/components/dashboard/settings/BYOKDialog'
import { CalculationModeSelector } from '@/components/dashboard/settings/CalculationModeSelector'
import { CurrencySelector } from '@/components/dashboard/settings/CurrencySelector'
import { ImportExportDialog } from '@/components/dashboard/settings/ImportExportDialog'
import LogoutButton from '@/components/dashboard/settings/LogoutButton'
import { PWAInstallRow } from '@/components/dashboard/settings/PWAInstallRow'
import { RemindersDialog } from '@/components/dashboard/settings/RemindersDialog'
import { ThemePicker } from '@/components/dashboard/settings/ThemePicker'
import { ClientOnly } from '@/components/shared/ClientOnly'
import { ProGate } from '@/components/shared/ProGate'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { isFeatureEnabled } from '@/lib/config/features'
import { createClient } from '@/lib/supabase/client'
import { SupportButton } from '@/components/shared/SupportButton'
import { ArrowLeftRight, Bell, CircleHelp, Key, Link2, Settings, User } from 'lucide-react'
import Link from 'next/link'
import { useRouter, useSearchParams } from 'next/navigation'
import * as React from 'react'

function ControlPanelInner() {
  const supabase = createClient()
  const searchParams = useSearchParams()
  const router = useRouter()
  const [email, setEmail] = React.useState<string | null>(null)
  const [settingsOpen, setSettingsOpen] = React.useState(false)
  const [byokOpen, setByokOpen] = React.useState(false)
  const [remindersOpen, setRemindersOpen] = React.useState(false)
  const [importExportOpen, setImportExportOpen] = React.useState(false)
  const [passwordChangeMode, setPasswordChangeMode] = React.useState(false)
  const [introOpen, setIntroOpen] = React.useState(false)

  const openIntro = React.useCallback(() => setIntroOpen(true), [])
  useIntroAutoOpen(openIntro)

  React.useEffect(() => {
    // Use setTimeout to avoid synchronous setState during effect
    const timer = setTimeout(() => {
      if (searchParams.get('settings') === 'byok') {
        setByokOpen(true)
        router.replace('/dashboard', { scroll: false })
      } else if (searchParams.get('settings') === 'reminders') {
        setRemindersOpen(true)
        router.replace('/dashboard', { scroll: false })
      } else if (searchParams.get('settings') === 'password') {
        setPasswordChangeMode(true)
        setSettingsOpen(true)
        router.replace('/dashboard', { scroll: false })
      } else if (searchParams.get('settings') === 'account') {
        setSettingsOpen(true)
        router.replace('/dashboard', { scroll: false })
      }
    }, 0)
    return () => clearTimeout(timer)
  }, [searchParams, router])

  React.useEffect(() => {
    let isMounted = true
    const loadUser = async () => {
      const { data } = await supabase.auth.getUser()
      if (!isMounted) return
      const u = data.user
      setEmail(u?.email ?? null)
    }
    loadUser()
    return () => {
      isMounted = false
    }
  }, [supabase])

  return (
    <ClientOnly>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            aria-label="Open control panel"
            className="h-8 w-8 shrink-0"
          >
            <Settings className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          alignOffset={-5}
          sideOffset={5}
          className="min-w-[200px] max-w-[calc(100vw-2rem)] w-fit px-2 py-4 flex flex-col gap-2"
        >
          <div className="flex items-center gap-1 sm:gap-2">
            <div className="flex-1">
              <CurrencySelector triggerClassName="w-full text-xs sm:text-sm" />
            </div>
            <div className="flex-1">
              <ThemePicker triggerClassName="w-full" />
            </div>
          </div>
          <CalculationModeSelector triggerClassName="w-full text-xs sm:text-sm" />
          <ProGate feature="auto_discovery" className="w-full">
            <Button
              variant="outline"
              type="button"
              aria-label="Open API key settings"
              onClick={() => setByokOpen(true)}
              className="w-full justify-start gap-2 text-muted-foreground"
            >
              <Key className="h-4 w-4" />
              API Keys
            </Button>
          </ProGate>
          <ProGate feature="renewal_reminders" className="w-full">
            <Button
              variant="outline"
              type="button"
              aria-label="Open reminder settings"
              onClick={() => setRemindersOpen(true)}
              className="w-full justify-start gap-2 text-muted-foreground"
            >
              <Bell className="h-4 w-4" />
              Renewal Reminders
            </Button>
          </ProGate>
          <ProGate feature="import_export" className="w-full">
            <Button
              variant="outline"
              type="button"
              aria-label="Open import and export"
              onClick={() => setImportExportOpen(true)}
              className="w-full justify-start gap-2 text-muted-foreground"
            >
              <ArrowLeftRight className="h-4 w-4" />
              Import & Export
            </Button>
          </ProGate>
          <Button
            variant="outline"
            type="button"
            aria-label="Open account settings"
            onClick={() => setSettingsOpen(true)}
            className="w-full justify-start gap-2 text-muted-foreground"
          >
            <User className="h-4 w-4" />
            Account Settings
          </Button>
          <Link href="/dashboard/affiliate" className="w-full">
            <Button
              variant="outline"
              type="button"
              className="w-full justify-start gap-2 text-muted-foreground"
            >
              <Link2 className="h-4 w-4" />
              Affiliate Program
            </Button>
          </Link>
          {isFeatureEnabled('pwa_install') && <PWAInstallRow />}

          <DropdownMenuSeparator />

          <div className="flex gap-2">
            <ProGate feature="email_support" className="flex-1">
              <SupportButton className="w-full flex-1 justify-center gap-2 text-muted-foreground" />
            </ProGate>
            <LogoutButton
              variant="secondary"
              className="flex-1 text-destructive hover:bg-destructive/10 hover:text-destructive text-xs sm:text-sm"
            >
              Sign Out
            </LogoutButton>
          </div>

          <DropdownMenuSeparator />

          <div className="text-xs text-muted-foreground text-center">
            <Link
              href="/safety"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground"
            >
              Privacy & Safety
            </Link>
            {' · '}
            <Link
              href="/limits"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground"
            >
              Discovery Limits
            </Link>
            {' · '}
            <Link
              href="/terms-and-privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-foreground"
            >
              Terms
            </Link>
            {' · '}
            <button
              type="button"
              aria-label="Show introduction"
              title="Show introduction"
              onClick={() => setIntroOpen(true)}
              className="inline-flex align-middle hover:text-foreground hover:cursor-pointer"
            >
              <CircleHelp className="h-3.5 w-3.5" />
            </button>
          </div>
        </DropdownMenuContent>
        <AccountSettings
          open={settingsOpen}
          onOpenChange={(isOpen) => {
            setSettingsOpen(isOpen)
            if (!isOpen) setPasswordChangeMode(false)
          }}
          email={email ?? null}
          showPasswordChange={passwordChangeMode}
        />
        <BYOKDialog open={byokOpen} onOpenChange={setByokOpen} />
        <RemindersDialog open={remindersOpen} onOpenChange={setRemindersOpen} />
        <ImportExportDialog open={importExportOpen} onOpenChange={setImportExportOpen} />
        <IntroDialog open={introOpen} onOpenChange={setIntroOpen} />
      </DropdownMenu>
    </ClientOnly>
  )
}

function ControlPanel() {
  return (
    <React.Suspense fallback={null}>
      <ControlPanelInner />
    </React.Suspense>
  )
}

export default ControlPanel
