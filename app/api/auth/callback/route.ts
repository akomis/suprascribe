import { handleAuthCallback } from '@/lib/supabase/auth-callback'
import type { NextRequest } from 'next/server'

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

// Apple Sign In uses response_mode=form_post, so the callback arrives as a POST
// with an application/x-www-form-urlencoded body instead of query params.
export async function POST(request: NextRequest) {
  const formData = await request.formData()
  const getField = (name: string) => {
    const value = formData.get(name)
    return typeof value === 'string' ? value : null
  }
  return handleAuthCallback(
    request,
    getField('code'),
    getField('error'),
    getField('error_description'),
    getField('next'),
  )
}
