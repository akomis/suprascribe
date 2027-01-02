'use client'

import { DemoBanner } from '@/components/demo/DemoBanner'
import { DemoControlPanel } from '@/components/demo/DemoControlPanel'
import { DemoProvider } from '@/lib/demo/DemoProvider'
import DemoSubscriptionsSection from '@/components/demo/DemoSubscriptionsSection'
import { SuprascribeLogo } from '@/components/shared/SuprascribeLogo'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { InsightsSettingsProvider } from '@/providers/InsightsSettingsProvider'
import { ChevronDown } from 'lucide-react'
import Link from 'next/link'

export default function DemoPage() {
  return (
    <DemoProvider>
      <InsightsSettingsProvider>
        <div className="flex min-h-screen flex-col bg-neutral-100 dark:bg-neutral-900/80">
          <DemoBanner />

          <div className="flex gap-2 min-h-screen min-w-[350px] max-w-[700px] w-[90vw] sm:w-[600px] md:w-[900px] lg:w-[1000px] flex-col items-center justify-start mx-auto py-4 md:py-10 md:px-4 fade-on-mount">
            <div className="flex w-full items-center justify-between gap-2 md:gap-4 px-2">
              <SuprascribeLogo />

              <div className="flex items-center gap-1 sm:gap-2">
                <DemoControlPanel />
              </div>
            </div>

            <h1 className="sr-only">Suprascribe Live Demo</h1>

            <DemoSubscriptionsSection />

            {/* Native <details>: the copy stays in the server-rendered HTML (crawlable), only hidden until opened. */}
            <Card className="mt-8 w-full gap-0 py-0 bg-neutral-50 dark:bg-neutral-950">
              <details className="group text-left">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-2 rounded-xl group-open:rounded-b-none px-6 py-4 text-sm sm:text-base font-medium transition-colors hover:bg-accent/50 [&::-webkit-details-marker]:hidden">
                  What to do with this demo
                  <ChevronDown
                    aria-hidden="true"
                    className="size-4 text-muted-foreground transition-transform group-open:rotate-180"
                  />
                </summary>

                <div className="space-y-8 border-t px-6 pt-6 pb-6">
                  <div className="space-y-2">
                    <h2 className="text-xl font-semibold tracking-tight">
                      What you are looking at
                    </h2>
                    <p className="text-muted-foreground text-sm sm:text-base">
                      Every subscription in the list has a price, a billing cycle and a renewal
                      date, and the totals above them are the real monthly and yearly cost of the
                      set. That is the number most people have never seen for their own
                      subscriptions: individually each charge is small enough to ignore, and only
                      the total makes the case for cancelling anything. The demo runs with PRO
                      features switched on, so renewal reminders are live alongside search, grouping
                      and the list, calendar and bubble views.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <h2 className="text-xl font-semibold tracking-tight">Things worth trying</h2>
                    <ul className="list-disc space-y-2 pl-5 text-muted-foreground text-sm sm:text-base">
                      <li>
                        Use the view button at the left of the list to switch to the calendar and
                        see the renewal dates cluster around the start of the month, or to bubbles
                        to see which services cost the most at a glance.
                      </li>
                      <li>
                        Group by category to see which kind of service quietly takes the largest
                        share.
                      </li>
                      <li>Add a subscription of your own to compare it against the sample set.</li>
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h2 className="text-xl font-semibold tracking-tight">
                      How your own list gets built
                    </h2>
                    <p className="text-muted-foreground text-sm sm:text-base">
                      On a real account you do not type any of this in. Suprascribe scans a Gmail,
                      Outlook or iCloud inbox for subscription receipts and builds the list from
                      what it finds - no bank account linked, no card details, and no email content
                      kept after the scan. You review what it found, reject anything wrong, and keep
                      the rest.{' '}
                      <Link
                        href="/safety"
                        className="underline underline-offset-4 hover:text-foreground"
                      >
                        How email discovery keeps your inbox private
                      </Link>{' '}
                      covers exactly what is read and what is stored.
                    </p>
                    <div className="pt-2">
                      <Link href="/login?tab=signup">
                        <Button size="lg">Track your own subscriptions free</Button>
                      </Link>
                    </div>
                  </div>
                </div>
              </details>
            </Card>
          </div>
        </div>
      </InsightsSettingsProvider>
    </DemoProvider>
  )
}
