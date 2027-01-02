import { withAuth } from '@/lib/api/withAuth'
import { captureEvent } from '@/lib/posthog-server'
import type { UserSubscriptionWithDetails } from '@/lib/types/database'
import type { CreateSubscriptionFormData } from '@/lib/types/forms'
import type { MergedSubscriptionResponse } from '@/lib/types/subscriptions'
import type { ApiResponse } from '@/lib/types/api'
import { transformFormToDatabaseInserts } from '@/lib/utils'
import { intakeSubscription } from '@/lib/services/subscription-intake'
import { fetchMergedSubscriptions } from '@/lib/services/subscriptions-server'
import { NextResponse } from 'next/server'
import { serverError } from '@/lib/api/errors'

export const GET = withAuth(
  async (
    _req,
    { user, supabase },
  ): Promise<NextResponse<ApiResponse<MergedSubscriptionResponse[]>>> => {
    try {
      const mergedSubscriptions = await fetchMergedSubscriptions(supabase, user.id)
      return NextResponse.json({ data: mergedSubscriptions })
    } catch (error) {
      return serverError(error)
    }
  },
)

export const POST = withAuth(
  async (
    request,
    { user, supabase },
  ): Promise<NextResponse<ApiResponse<UserSubscriptionWithDetails>>> => {
    try {
      const body: CreateSubscriptionFormData = await request.json()

      if (!body.serviceName?.trim()) {
        return NextResponse.json({ error: 'Service name is required' }, { status: 400 })
      }
      if (!body.startDate?.trim()) {
        return NextResponse.json({ error: 'Start date is required' }, { status: 400 })
      }
      if (!body.endDate?.trim()) {
        return NextResponse.json({ error: 'End date is required' }, { status: 400 })
      }
      if (body.price === undefined || body.price === null) {
        return NextResponse.json({ error: 'Price is required' }, { status: 400 })
      }

      let serviceData, subscriptionData
      try {
        const result = transformFormToDatabaseInserts(body, user.id)
        serviceData = result.service
        subscriptionData = result.subscription
      } catch (transformError) {
        return NextResponse.json(
          {
            error:
              transformError instanceof Error
                ? transformError.message
                : 'Invalid subscription data',
          },
          { status: 400 },
        )
      }

      const result = await intakeSubscription(supabase, serviceData, subscriptionData, {
        extendOverlapping: body.fromDiscovery === true,
      })

      if (!result.ok) {
        return NextResponse.json({ error: result.error }, { status: result.status })
      }

      void captureEvent(user.id, 'subscription_created', {
        service_name: serviceData.name,
        price: result.subscription.price,
        currency: subscriptionData.currency,
        auto_renew: subscriptionData.auto_renew,
        // Discovery imports were indistinguishable from manual adds, so no
        // funnel could tell how much of the product auto-discovery carries.
        source: body.fromDiscovery === true ? 'discovery' : 'manual',
      })

      return NextResponse.json({ data: result.subscription }, { status: 201 })
    } catch (error) {
      console.error('[POST /subscriptions] Unexpected error:', error)
      return serverError(error)
    }
  },
)
