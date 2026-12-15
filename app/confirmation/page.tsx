'use client'

import { StaticGridBackground } from '@/components/landing/StaticGridBackground'
import { Button } from '@/components/ui/button'
import { Spinner } from '@/components/ui/spinner'
import { getEnabledFeaturesByTier, TIER } from '@/lib/config/features'
import { useAccountTier } from '@/lib/hooks/useAccount'
import { CheckCircle2 } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

// How long to wait for the Stripe webhook to activate PRO before letting the
// user carry on to the dashboard anyway.
const ACTIVATION_TIMEOUT_MS = 60_000

export default function PaymentSuccessPage() {
  const router = useRouter()
  const [timedOut, setTimedOut] = useState(false)
  const { data: tier, isLoading } = useAccountTier({ pollUntilPro: !timedOut })

  useEffect(() => {
    const timer = setTimeout(() => setTimedOut(true), ACTIVATION_TIMEOUT_MS)
    return () => clearTimeout(timer)
  }, [])

  const basicFeatures = getEnabledFeaturesByTier(TIER.BASIC)
  const proFeatures = getEnabledFeaturesByTier(TIER.PRO)

  const handleManualRedirect = () => {
    router.push('/dashboard')
  }

  if (tier !== 'PRO' && timedOut) {
    return (
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
        <StaticGridBackground />
        <div className="relative z-10 w-full max-w-md text-center space-y-4">
          <h1 className="text-2xl font-bold">Payment received</h1>
          <p className="text-muted-foreground">
            We&apos;re still activating PRO on your account. This usually takes a moment - it will
            show up on your dashboard as soon as it&apos;s done.
          </p>
          <Button onClick={handleManualRedirect} size="lg" className="w-full">
            Go to Dashboard
          </Button>
        </div>
      </div>
    )
  }

  if (isLoading || tier !== 'PRO') {
    return (
      <div className="h-screen w-screen flex justify-center items-center">
        <Spinner />
      </div>
    )
  }

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
      <StaticGridBackground />
      <div className="relative z-10 w-full max-w-lg text-center space-y-6">
        <div className="flex justify-center">
          <CheckCircle2 className="w-16 h-16 text-green-500" />
        </div>

        <h1 className="text-3xl font-bold">PRO Activated</h1>

        <div className="w-fit mx-auto border bg-black/79 rounded-lg px-6 py-4 space-y-2">
          <ul className="text-md space-y-2 text-left">
            {proFeatures.map((feature) => (
              <li key={feature.key}>• {feature.description}</li>
            ))}
            <div className="flex flex-col gap-2 mt-8 ">
              <p>Along with all core features:</p>
              <ul className="text-sm space-y-2 text-left text-neutral-300">
                {basicFeatures.map((feature) => (
                  <li key={feature.key}>• {feature.description}</li>
                ))}
              </ul>
            </div>
          </ul>
        </div>

        <Button onClick={handleManualRedirect} size="lg" className="w-full">
          Go to Dashboard
        </Button>
      </div>
    </div>
  )
}
