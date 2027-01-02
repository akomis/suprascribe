import { withAdminAuth } from '@/lib/api/withAuth'
import { NextResponse } from 'next/server'

export const GET = withAdminAuth(async (_req, { user, admin }) => {
  const { data: affiliate } = await admin
    .from('AFFILIATES')
    .select('*')
    .eq('user_id', user.id)
    .maybeSingle()

  return NextResponse.json({ affiliate })
})
