import type { CaptureResult } from 'posthog-js'

// Crypto wallet extensions and in-app browsers (mobile webviews) inject scripts that touch
// `window.ethereum` (e.g. `window.ethereum.selectedAddress = undefined`). When those scripts
// throw, the error surfaces as inline "global code" on our page, so PostHog's built-in extension
// filtering can't tell it apart from our code. None of our code references window.ethereum.
const INJECTED_WALLET_NOISE = /window\.ethereum|\bselectedAddress\b/

function dropInjectedWalletExceptions(event: CaptureResult | null): CaptureResult | null {
  if (!event || event.event !== '$exception') return event

  const props = event.properties ?? {}
  const list: Array<{ value?: unknown }> = Array.isArray(props.$exception_list)
    ? props.$exception_list
    : []
  const messages = [props.$exception_message, ...list.map((e) => e?.value)]

  return messages.some((m) => typeof m === 'string' && INJECTED_WALLET_NOISE.test(m)) ? null : event
}

if (process.env.NODE_ENV !== 'development') {
  const initPostHog = () =>
    import('posthog-js').then(({ default: posthog }) => {
      posthog.init(process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN!, {
        api_host: '/supraph',
        ui_host: 'https://eu.posthog.com',
        defaults: '2026-01-30',
        cookieless_mode: 'always',
        capture_exceptions: true,
        disable_session_recording: true,
        enable_recording_console_log: false,
        disable_surveys: true,
        before_send: dropInjectedWalletExceptions,
      })
    })

  if (typeof requestIdleCallback !== 'undefined') {
    requestIdleCallback(initPostHog)
  } else {
    window.addEventListener('load', initPostHog, { once: true })
  }
}
