import { createClient } from '@/lib/supabase/server'
import { NextResponse, type NextRequest } from 'next/server'

/**
 * Finishes an OAuth / magic-link sign-in: exchanges the code for a session and
 * redirects to `next` (same-origin paths only) or back to /login with the error.
 * Shared by /api/auth/callback (OAuth, including Apple's form_post) and
 * /auth/callback (email links).
 */
export async function handleAuthCallback(
  request: NextRequest,
  code: string | null,
  error: string | null,
  errorDescription: string | null,
  rawNext: string | null,
) {
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || new URL(request.url).origin
  const next = rawNext && /^\/[^/\\]/.test(rawNext) ? rawNext : '/dashboard'

  // Provider returned an error (user denied, etc.)
  if (error) {
    console.error('Auth callback error:', error, errorDescription)
    const errorMsg = errorDescription || 'Authentication failed'
    return NextResponse.redirect(`${baseUrl}/login?error=${encodeURIComponent(errorMsg)}`)
  }

  if (!code) {
    return NextResponse.redirect(`${baseUrl}/login?error=No+authorization+code+provided`)
  }

  const supabase = await createClient()

  try {
    const { error: exchangeError } = await supabase.auth.exchangeCodeForSession(code)

    if (exchangeError) {
      console.error('Error exchanging code for session:', exchangeError.message)
      return NextResponse.redirect(
        `${baseUrl}/login?error=${encodeURIComponent(exchangeError.message)}`,
      )
    }

    return NextResponse.redirect(`${baseUrl}${next}`)
  } catch (err) {
    console.error('Unexpected error during code exchange:', err)
    return NextResponse.redirect(`${baseUrl}/login?error=Authentication+failed`)
  }
}
