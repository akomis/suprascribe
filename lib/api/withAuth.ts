import { createClient, createServiceClient } from '@/lib/supabase/server'
import type { User } from '@supabase/supabase-js'
import { NextRequest, NextResponse } from 'next/server'

type Client = Awaited<ReturnType<typeof createClient>>
type AdminClient = ReturnType<typeof createServiceClient>

type AuthContext = { user: User; supabase: Client }
type RouteCtx = Record<string, unknown>
type DefaultCtx = { params: Promise<Record<string, string | string[]>> }

interface AuthOptions {
  /**
   * What a signed-out request gets back. Defaults to `{ error: 'Unauthorized' }`
   * with a 401; routes whose clients expect a different shape (a discovery result,
   * a redirect) pass their own.
   */
  onUnauthorized?: (req: NextRequest) => NextResponse
}

const unauthorized = () => NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

/** The signed-in user and their cookie-bound client, or null. */
async function authenticate(): Promise<AuthContext | null> {
  const supabase = await createClient()
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()
  if (error || !user) return null
  return { user, supabase }
}

export function withAuth<Ctx extends RouteCtx = DefaultCtx>(
  handler: (req: NextRequest, ctx: AuthContext & Ctx) => Promise<NextResponse>,
  { onUnauthorized = unauthorized }: AuthOptions = {},
) {
  return async (req: NextRequest, routeCtx: Ctx) => {
    const auth = await authenticate()
    if (!auth) return onUnauthorized(req)
    return handler(req, { ...auth, ...routeCtx } as AuthContext & Ctx)
  }
}

/** Like withAuth, plus a service-role client (`admin`) for tables users cannot read directly. */
export function withAdminAuth<Ctx extends RouteCtx = DefaultCtx>(
  handler: (
    req: NextRequest,
    ctx: AuthContext & { admin: AdminClient } & Ctx,
  ) => Promise<NextResponse>,
  options: AuthOptions = {},
) {
  return withAuth<Ctx>(
    (req, ctx) => handler(req, { ...ctx, admin: createServiceClient() }),
    options,
  )
}
