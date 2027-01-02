import { withAdminAuth } from '@/lib/api/withAuth'
import { NextResponse } from 'next/server'

// USER_TIERS is read with the service role: only admin should manage this table.
export const GET = withAdminAuth(async (_req, { user, admin }) => {
  try {
    const { data, error } = await admin
      .from('USER_TIERS')
      .select('tier')
      .eq('user_id', user.id)
      .maybeSingle()

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }

    // Return tier from database, or BASIC if no record exists
    // (New users should have a USER_TIERS row created by database trigger on signup)
    return NextResponse.json({ tier: data?.tier ?? 'BASIC' })
  } catch (err: any) {
    return NextResponse.json({ error: err?.message || 'Unexpected error' }, { status: 500 })
  }
})
