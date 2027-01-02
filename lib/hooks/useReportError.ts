'use client'

import { useEffect } from 'react'

/** Logs a render error caught by an error boundary and sends it to PostHog. */
export function useReportError(error: Error) {
  useEffect(() => {
    console.error(error)
    import('posthog-js').then(({ default: posthog }) => posthog.captureException(error))
  }, [error])
}
