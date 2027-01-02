import { withAdminAuth } from '@/lib/api/withAuth'
import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { hasFeatureAccess } from '@/lib/config/features'
import { getUserTier } from '@/lib/supabase/tier'

const resend = new Resend(process.env.RESEND_API_KEY)

export const POST = withAdminAuth(async (request, { user, admin }) => {
  try {
    // Service role client for the USER_TIERS lookup
    const userTier = await getUserTier(admin, user.id)
    const hasAccess = hasFeatureAccess(userTier, 'email_support')

    if (!hasAccess) {
      return NextResponse.json(
        { error: 'Email support is only available for PRO users' },
        { status: 403 },
      )
    }

    const body = await request.json()
    const { category, subject, message } = body

    if (!category || !subject || !message) {
      return NextResponse.json(
        { error: 'Category, subject and message are required' },
        { status: 400 },
      )
    }

    const categoryTag = category.toUpperCase().replace(/_/g, ' ')

    const { data, error } = await resend.emails.send({
      from: 'Suprascribe Support <support@suprascribe.com>',
      to: ['support@suprascribe.com'],
      replyTo: user.email,
      subject: `[${categoryTag}] ${subject}`,
      text: `
Support request from: ${user.email}
User ID: ${user.id}

${message}
      `.trim(),
    })

    if (error) {
      console.error('Failed to send email:', error)
      return NextResponse.json({ error: 'Failed to send message' }, { status: 500 })
    }

    return NextResponse.json({ success: true, messageId: data?.id })
  } catch (error) {
    console.error('Support contact error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
})
