'use client'

import { SSOButton } from '@/components/auth/SSOButton'
import { SuprascribeLogo } from '@/components/shared/SuprascribeLogo'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Spinner } from '@/components/ui/spinner'
import { createClient } from '@/lib/supabase/client'
import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff } from 'lucide-react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import posthog from 'posthog-js'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { z } from 'zod'

const formSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(12, 'Password must be at least 12 characters'),
})

type FormValues = z.infer<typeof formSchema>

function AuthView({
  activeTab,
  onTabChange,
  loading,
  signedUp,
  register,
  errors,
  onSubmit,
  onForgotPassword,
  serverError,
  acceptedTerms,
  onAcceptedTermsChange,
}: {
  activeTab: 'signin' | 'signup'
  onTabChange: (tab: 'signin' | 'signup') => void
  loading: boolean
  signedUp: boolean
  register: ReturnType<typeof import('react-hook-form').useForm<FormValues>>['register']
  errors: ReturnType<typeof import('react-hook-form').useForm<FormValues>>['formState']['errors']
  onSubmit: (e?: React.BaseSyntheticEvent) => Promise<void>
  onForgotPassword: () => void
  serverError: string | null
  acceptedTerms: boolean
  onAcceptedTermsChange: (accepted: boolean) => void
}) {
  const isDisabled = loading || (activeTab === 'signup' && signedUp)
  const needsTerms = activeTab === 'signup' && !acceptedTerms
  const [showPassword, setShowPassword] = useState(false)
  return (
    <>
      <div className="space-y-4">
        <div className="flex rounded-md bg-secondary p-1">
          <Button
            type="button"
            onClick={() => onTabChange('signin')}
            variant={activeTab === 'signin' ? 'outline' : 'ghost'}
            className="w-1/2 rounded-md px-4 py-2 text-sm font-medium transition"
          >
            Sign in
          </Button>
          <Button
            type="button"
            onClick={() => onTabChange('signup')}
            variant={activeTab === 'signup' ? 'outline' : 'ghost'}
            className="w-1/2 rounded-md px-4 py-2 text-sm font-medium transition"
          >
            Sign up
          </Button>
        </div>

        <div className="space-y-3 mt-6">
          <SSOButton provider="google" disabled={isDisabled} />
          <SSOButton provider="azure" disabled={isDisabled} />
          <SSOButton provider="apple" disabled={isDisabled} />
        </div>

        <div className="flex items-center gap-4 mt-6">
          <Separator className="flex-1" />
          <span className="text-sm text-muted-foreground">Or continue with email</span>
          <Separator className="flex-1" />
        </div>
      </div>

      <form className="space-y-6" onSubmit={onSubmit}>
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email address</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              required
              {...register('email')}
              placeholder="Email address"
              disabled={isDisabled}
            />
            {errors.email?.message && (
              <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>
            )}
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              {activeTab === 'signin' && (
                <button
                  type="button"
                  onClick={onForgotPassword}
                  className="text-xs text-muted-foreground hover:text-foreground underline"
                >
                  Forgot password?
                </button>
              )}
            </div>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete={activeTab === 'signin' ? 'current-password' : 'new-password'}
                required
                {...register('password')}
                placeholder="Password"
                disabled={isDisabled}
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword((v) => !v)}
                disabled={isDisabled}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                aria-pressed={showPassword}
                className="absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground hover:text-foreground disabled:pointer-events-none disabled:opacity-50"
              >
                {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
              </button>
            </div>
            {errors.password?.message && (
              <p className="mt-1 text-xs text-destructive">{errors.password.message}</p>
            )}
          </div>
          {activeTab === 'signup' && (
            <div className="flex items-end justify-start gap-2">
              <Checkbox
                id="accept-terms"
                checked={acceptedTerms}
                onCheckedChange={(checked) => onAcceptedTermsChange(checked === true)}
                disabled={isDisabled}
                className="mt-0.5"
              />
              <Label
                htmlFor="accept-terms"
                className="text-xs font-normal leading-snug text-muted-foreground"
              >
                <span>
                  I agree to the{' '}
                  <Link href="/terms-and-privacy" className="underline hover:text-foreground">
                    Terms of Service and Privacy Policy
                  </Link>
                </span>
              </Label>
            </div>
          )}
        </div>

        <div>
          <Button
            type="submit"
            disabled={isDisabled || needsTerms}
            data-loading={loading ? 'true' : 'false'}
            aria-busy={loading}
            variant={activeTab === 'signin' ? 'default' : 'secondary'}
            className="group relative flex w-full items-center justify-center gap-2"
          >
            {loading && <Spinner aria-hidden="true" />}
            <span>{loading ? '' : activeTab === 'signin' ? 'Sign in' : 'Sign up'}</span>
          </Button>
        </div>

        {serverError && (
          <div className="rounded-md bg-destructive/10 border border-destructive/20 p-4">
            <p className="text-sm text-destructive">{serverError}</p>
          </div>
        )}
      </form>
    </>
  )
}

function ForgotPasswordView({
  forgotEmail,
  onEmailChange,
  forgotLoading,
  resetSent,
  onSendReset,
  onBack,
}: {
  forgotEmail: string
  onEmailChange: (v: string) => void
  forgotLoading: boolean
  resetSent: boolean
  onSendReset: () => void
  onBack: () => void
}) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-semibold">Reset your password</h2>
        <p className="text-sm text-muted-foreground mt-1">
          Enter your email and we&apos;ll send you a reset link.
        </p>
      </div>

      {resetSent ? (
        <div className="rounded-md bg-green-500/10 border border-green-500/20 p-4">
          <p className="text-sm text-green-700 dark:text-green-400">
            Check your email for a password reset link.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="forgot-email">Email address</Label>
            <Input
              id="forgot-email"
              type="email"
              autoComplete="email"
              placeholder="Email address"
              value={forgotEmail}
              onChange={(e) => onEmailChange(e.target.value)}
              disabled={forgotLoading}
            />
          </div>
          <Button
            type="button"
            onClick={onSendReset}
            disabled={forgotLoading || !forgotEmail}
            className="flex w-full items-center justify-center gap-2"
          >
            {forgotLoading && <Spinner aria-hidden="true" />}
            <span>{forgotLoading ? '' : 'Send reset link'}</span>
          </Button>
        </div>
      )}

      <button
        type="button"
        onClick={onBack}
        className="text-sm text-muted-foreground hover:text-foreground underline"
      >
        Back to sign in
      </button>
    </div>
  )
}

interface LoginClientProps {
  initialTab: 'signin' | 'signup'
  errorParam?: string
}

export function LoginClient({ initialTab, errorParam }: LoginClientProps) {
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'signin' | 'signup'>(initialTab)
  const [signedUp, setSignedUp] = useState(false)
  const [view, setView] = useState<'auth' | 'forgotPassword'>('auth')
  const [forgotEmail, setForgotEmail] = useState('')
  const [resetSent, setResetSent] = useState(false)
  const [forgotLoading, setForgotLoading] = useState(false)
  const [acceptedTerms, setAcceptedTerms] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    if (errorParam) {
      // Use setTimeout to avoid synchronous setState during effect
      const decoded = decodeURIComponent(errorParam)
      const timer = setTimeout(() => {
        setServerError(decoded)
        toast.error('Authentication failed', { description: decoded })
      }, 0)
      return () => clearTimeout(timer)
    }
  }, [errorParam])

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    getValues,
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    mode: 'onSubmit',
  })

  const handleSignIn = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      setServerError(error.message)
      setLoading(false)
      return
    }
    if (data.user) {
      posthog.identify(data.user.id, { email: data.user.email })
      posthog.capture('user_signed_in', { method: 'email' })
    }
    router.push('/dashboard')
    router.refresh()
  }

  const handleSignUp = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signUp({ email, password })
    if (error) {
      setServerError(error.message)
      setLoading(false)
      return
    }
    if (data.user) {
      posthog.identify(data.user.id, { email: data.user.email })
    }
    toast.success('Check your email', {
      description: 'We sent you a confirmation link to complete sign up.',
      duration: Infinity,
    })
    setSignedUp(true)
    setLoading(false)
    setActiveTab('signin')
    setValue('password', '')
  }

  const onSubmit = handleSubmit(async ({ email, password }) => {
    setLoading(true)
    setServerError(null)
    if (activeTab === 'signin') {
      await handleSignIn(email, password)
    } else {
      if (!acceptedTerms) {
        setServerError('You must agree to the Terms of Service and Privacy Policy.')
        setLoading(false)
        return
      }
      await handleSignUp(email, password)
    }
  })

  const handleForgotPassword = async () => {
    if (!forgotEmail) return
    setForgotLoading(true)
    const { error } = await supabase.auth.resetPasswordForEmail(forgotEmail, {
      redirectTo: `${window.location.origin}/auth/confirm?next=${encodeURIComponent('/reset-password')}`,
    })
    setForgotLoading(false)
    if (error) {
      toast.error('Failed to send reset email', { description: error.message })
      return
    }
    posthog.capture('password_reset_requested')
    setResetSent(true)
  }

  const openForgotPassword = () => {
    setForgotEmail(getValues('email'))
    setResetSent(false)
    setView('forgotPassword')
  }

  return (
    <div className="p-2 flex min-h-screen items-center justify-center bg-secondary/20">
      <div className="w-full max-w-md space-y-8 rounded-lg bg-card p-8 shadow-lg border">
        <SuprascribeLogo layout="column" size={42} />

        {view === 'forgotPassword' ? (
          <ForgotPasswordView
            forgotEmail={forgotEmail}
            onEmailChange={setForgotEmail}
            forgotLoading={forgotLoading}
            resetSent={resetSent}
            onSendReset={handleForgotPassword}
            onBack={() => setView('auth')}
          />
        ) : (
          <AuthView
            activeTab={activeTab}
            onTabChange={setActiveTab}
            loading={loading}
            signedUp={signedUp}
            register={register}
            errors={errors}
            onSubmit={onSubmit}
            onForgotPassword={openForgotPassword}
            serverError={serverError}
            acceptedTerms={acceptedTerms}
            onAcceptedTermsChange={setAcceptedTerms}
          />
        )}
      </div>
    </div>
  )
}
