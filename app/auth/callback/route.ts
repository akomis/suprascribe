import { handleAuthCallback } from '@/lib/supabase/auth-callback'
import type { NextRequest } from 'next/server'

// Email links (OTP, magic link) land here. Same flow as /api/auth/callback.
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  return handleAuthCallback(
    request,
    searchParams.get('code'),
    searchParams.get('error'),
    searchParams.get('error_description'),
    searchParams.get('next'),
  )
}
