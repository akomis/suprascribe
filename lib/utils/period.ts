const PERIOD_LABEL: Record<string, string> = {
  MONTHLY: '/mo',
  YEARLY: '/yr',
  WEEKLY: '/wk',
  QUARTERLY: '/qtr',
}

/** Short price suffix for a billing period ("/mo", "/yr"...). Unknown periods read as monthly. */
export function periodLabel(period?: string | null): string {
  return (period && PERIOD_LABEL[period]) || '/mo'
}
