import { Constants } from '@/lib/database.types'
import type { Database } from '@/lib/database.types'

export type CurrencyCode = Database['public']['Enums']['CURRENCY_CODE']

const CURRENCY_CODES = new Set<string>(Constants.public.Enums.CURRENCY_CODE)

/**
 * The currencies offered in the picker and usable as a display target.
 *
 * Deliberately narrower than CurrencyCode: a subscription may be STORED in any
 * ISO-4217 currency, because that is what its receipt said, but converting a
 * total into a target currency needs a rate, and rates only exist here for
 * these. Never index this map with a stored currency - use getCurrencySymbol.
 */
export const CURRENCIES = {
  USD: { symbol: '$', name: 'US Dollar' },
  EUR: { symbol: '€', name: 'Euro' },
  GBP: { symbol: '£', name: 'British Pound' },
  JPY: { symbol: '¥', name: 'Japanese Yen' },
  AUD: { symbol: 'A$', name: 'Australian Dollar' },
  CAD: { symbol: 'C$', name: 'Canadian Dollar' },
  CHF: { symbol: 'CHF', name: 'Swiss Franc' },
  CNY: { symbol: '¥', name: 'Chinese Yuan' },
  INR: { symbol: '₹', name: 'Indian Rupee' },
  KRW: { symbol: '₩', name: 'South Korean Won' },
  ILS: { symbol: '₪', name: 'Israeli Shekel' },
  DKK: { symbol: 'kr', name: 'Danish Krone' },
  SEK: { symbol: 'kr', name: 'Swedish Krona' },
  NOK: { symbol: 'kr', name: 'Norwegian Krone' },
  PLN: { symbol: 'zł', name: 'Polish Zloty' },
  NZD: { symbol: 'NZ$', name: 'New Zealand Dollar' },
  SGD: { symbol: 'S$', name: 'Singapore Dollar' },
  HKD: { symbol: 'HK$', name: 'Hong Kong Dollar' },
  BRL: { symbol: 'R$', name: 'Brazilian Real' },
  MXN: { symbol: 'MX$', name: 'Mexican Peso' },
} as const

export type DisplayCurrencyCode = keyof typeof CURRENCIES

export function isDisplayCurrency(code: string): code is DisplayCurrencyCode {
  return code in CURRENCIES
}

/**
 * Static rates per US dollar, from the Frankfurter API, dated 2026-12-31.
 *
 * Every display currency must have one. The rest are Partial on purpose: a
 * stored currency with no rate must be detectable rather than producing NaN,
 * which is what indexing a full Record would have done the moment the stored
 * set grew past the display set.
 */
const EXCHANGE_RATES: Record<DisplayCurrencyCode, number> & Partial<Record<CurrencyCode, number>> =
  {
    USD: 1,
    EUR: 0.94473,
    GBP: 0.78696,
    JPY: 162.6,
    AUD: 1.5427,
    CAD: 1.4434,
    CHF: 0.87,
    CNY: 6.6665,
    INR: 93.53,
    KRW: 1328.35,
    ILS: 3.378,
    DKK: 7.0625,
    SEK: 10.607,
    NOK: 10.0076,
    PLN: 4.2006,
    NZD: 1.8728,
    SGD: 1.3032,
    HKD: 7.8432,
    BRL: 5.7177,
    MXN: 20.03,
  }

/**
 * Converts between currencies, leaving the amount untouched when either side
 * has no known rate. Returning the figure unconverted keeps a total finite and
 * close, where the previous full-Record lookup silently yielded NaN and took
 * the whole total with it.
 */
export function convertCurrency(
  amount: number,
  fromCurrency: CurrencyCode,
  toCurrency: CurrencyCode,
): number {
  if (fromCurrency === toCurrency) {
    return amount
  }

  const fromRate = EXCHANGE_RATES[fromCurrency]
  const toRate = EXCHANGE_RATES[toCurrency]

  if (fromRate === undefined || toRate === undefined) {
    return amount
  }

  const amountInUSD = amount / fromRate

  return amountInUSD * toRate
}

/**
 * Symbol for any stored currency. Intl knows every ISO-4217 code, so this works
 * for currencies outside the picker; CURRENCIES only covers display targets.
 */
export function getCurrencySymbol(code: string | null | undefined): string {
  if (!code) return '$'
  if (isDisplayCurrency(code)) return CURRENCIES[code].symbol

  try {
    const parts = new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: code,
    }).formatToParts(0)

    return parts.find((part) => part.type === 'currency')?.value ?? code
  } catch {
    return code
  }
}

// Longest aliases first so "US$" wins over "$".
const CURRENCY_ALIASES: [string, CurrencyCode][] = [
  ['US$', 'USD'],
  ['CA$', 'CAD'],
  ['AU$', 'AUD'],
  ['NZ$', 'NZD'],
  ['HK$', 'HKD'],
  ['MX$', 'MXN'],
  ['R$', 'BRL'],
  ['S$', 'SGD'],
  ['A$', 'AUD'],
  ['C$', 'CAD'],
  ['ZŁ', 'PLN'],
  ['ZLOTY', 'PLN'],
  ['ZLOTYS', 'PLN'],
  ['€', 'EUR'],
  ['EURO', 'EUR'],
  ['EUROS', 'EUR'],
  ['£', 'GBP'],
  ['POUND', 'GBP'],
  ['POUNDS', 'GBP'],
  ['¥', 'JPY'],
  ['YEN', 'JPY'],
  ['₹', 'INR'],
  ['RUPEE', 'INR'],
  ['RUPEES', 'INR'],
  ['₩', 'KRW'],
  ['WON', 'KRW'],
  ['₽', 'RUB'],
  ['RUBLE', 'RUB'],
  ['RUBLES', 'RUB'],
  ['₺', 'TRY'],
  ['LIRA', 'TRY'],
  ['LIRAS', 'TRY'],
  ['₪', 'ILS'],
  ['SHEKEL', 'ILS'],
  ['SHEKELS', 'ILS'],
  ['NIS', 'ILS'],
  ['₱', 'PHP'],
  ['PESO', 'PHP'],
  ['PESOS', 'PHP'],
  ['₫', 'VND'],
  ['DONG', 'VND'],
  ['฿', 'THB'],
  ['BAHT', 'THB'],
  ['$', 'USD'],
]

/**
 * Maps a free-form currency string onto a storable ISO-4217 code.
 *
 * Accepts ISO codes, common symbols (₪, $, €) and a few spelled-out names.
 * Returns undefined when the input is not recognisable as a currency.
 */
export function normalizeCurrency(raw?: string | null): CurrencyCode | undefined {
  if (!raw) return undefined

  const normalized = raw.toUpperCase().trim()
  if (CURRENCY_CODES.has(normalized)) {
    return normalized as CurrencyCode
  }

  for (const [alias, code] of CURRENCY_ALIASES) {
    if (normalized.includes(alias)) return code
  }

  return undefined
}

export function formatCurrencyAmount(amount: number, currency: CurrencyCode | string): string {
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: currency,
    }).format(amount)
  } catch {
    return `${getCurrencySymbol(currency)}${amount.toFixed(2)}`
  }
}
