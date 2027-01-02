import type { RawCharge, RawLifecycleEvent } from '@/lib/schemas/charge'
import type { BillingPeriod } from '@/lib/types/forms'
import type { EmailData } from '@/lib/types/email'

/**
 * End-to-end discovery scenarios: synthetic mailboxes, what a correct Stage A
 * reads off them, and the subscriptions the user should end up seeing.
 *
 * Every email here is invented. Real mail is never stored (see the
 * no-email-storage rule), so each scenario reproduces the SHAPE of a case found
 * in a real inbox - a receipt plus its invoice, a mid-cycle cancellation - with
 * made-up text.
 *
 * `extraction` is the answer key for Stage A. The offline test feeds it through
 * the real envelope join, classifier, normalizer and run consolidation; the
 * opt-in live script (scripts/discovery-eval.ts) instead asks the real model
 * and diffs its answer against this key.
 */

export interface ExpectedSubscription {
  service_name: string
  period: BillingPeriod
  price: number
  start_date: string
  /** The next billing date, or the last day of access when it will not renew. */
  end_date: string
  auto_renew: boolean
  is_trial?: boolean
}

export interface DiscoveryScenario {
  name: string
  /** The scan date. Run consolidation judges "still live" against it. */
  today: string
  emails: EmailData[]
  /** What a correct Stage A returns, email_index 1-based into `emails`. */
  extraction: { charges: RawCharge[]; events: RawLifecycleEvent[] }
  /** Order-independent. */
  expected: ExpectedSubscription[]
}

type ChargeFacts = Omit<RawCharge, 'email_index'>
type EventFacts = Omit<RawLifecycleEvent, 'email_index'>

interface Part {
  email: EmailData
  charges?: ChargeFacts[]
  events?: EventFacts[]
}

function scenario(
  name: string,
  today: string,
  parts: Part[],
  expected: ExpectedSubscription[],
): DiscoveryScenario {
  return {
    name,
    today,
    emails: parts.map((p) => p.email),
    extraction: {
      charges: parts.flatMap((p, i) =>
        (p.charges ?? []).map((c) => ({ ...c, email_index: i + 1 })),
      ),
      events: parts.flatMap((p, i) => (p.events ?? []).map((e) => ({ ...e, email_index: i + 1 }))),
    },
    expected,
  }
}

function mail(from: string, date: string, subject: string, body: string): EmailData {
  // Envelope dates arrive as full timestamps; mid-morning UTC keeps the day
  // stable whatever timezone the test runs in.
  return {
    from,
    date: date.includes('T') || date.includes(',') ? date : `${date}T09:30:00.000Z`,
    subject,
    body,
  }
}

const facts = (
  overrides: Partial<ChargeFacts> & Pick<ChargeFacts, 'merchant' | 'amount' | 'charge_date'>,
): ChargeFacts => ({
  currency: 'USD',
  doc_type: 'receipt',
  renewal_evidence: 'none',
  is_refund: false,
  is_trial: false,
  is_credit_purchase: false,
  ...overrides,
})

interface ReceiptOptions {
  plan?: string
  currency?: string | null
  /** Whether the email talks about a monthly plan. Default true. */
  monthly?: boolean
  doc_type?: ChargeFacts['doc_type']
  next_billing_date?: string
  stated_period?: BillingPeriod
  is_credit_purchase?: boolean
  subject?: string
  body?: string
}

/** A receipt email and the charge a correct Stage A reads off it. */
function receipt(
  sender: string,
  merchant: string,
  amount: number,
  date: string,
  options: ReceiptOptions = {},
): Part {
  const { plan, monthly = true } = options
  const product = plan ? `${merchant} ${plan}` : merchant
  const price = `$${amount.toFixed(2)}`
  const body =
    options.body ??
    (monthly
      ? `Thanks for your payment. ${product} - ${price} charged on ${date}. Your monthly subscription renews automatically. Manage billing in your account.`
      : `Thanks for your payment. ${product} - ${price} charged on ${date}. Order total ${price}.`)

  return {
    email: mail(sender, date, options.subject ?? `Your ${merchant} receipt`, body),
    charges: [
      facts({
        merchant,
        plan,
        amount,
        charge_date: date,
        currency: options.currency === null ? undefined : (options.currency ?? 'USD'),
        doc_type: options.doc_type ?? 'receipt',
        stated_period: options.stated_period ?? (monthly ? 'MONTHLY' : undefined),
        next_billing_date: options.next_billing_date,
        renewal_evidence: options.next_billing_date
          ? 'next_date_stated'
          : monthly
            ? 'recurring_wording'
            : 'none',
        is_credit_purchase: options.is_credit_purchase ?? false,
      }),
    ],
  }
}

function monthlyReceipts(
  sender: string,
  merchant: string,
  amount: number,
  dates: string[],
  options: ReceiptOptions = {},
): Part[] {
  return dates.map((date) => receipt(sender, merchant, amount, date, options))
}

export const DISCOVERY_SCENARIOS: DiscoveryScenario[] = [
  scenario(
    'monthly plan, every receipt found',
    '2026-12-24',
    monthlyReceipts('Netflix <info@account.netflix.com>', 'Netflix', 15.49, [
      '2026-07-05',
      '2026-08-05',
      '2026-09-05',
      '2026-10-05',
      '2026-11-05',
      '2026-12-05',
    ]),
    [
      {
        service_name: 'Netflix',
        period: 'MONTHLY',
        price: 15.49,
        start_date: '2026-07-05',
        end_date: '2027-01-05',
        auto_renew: true,
      },
    ],
  ),

  scenario(
    'monthly plan with one renewal email the search never matched',
    '2026-12-24',
    monthlyReceipts('Spotify <no-reply@spotifymail.com>', 'Spotify', 11.99, [
      '2026-08-10',
      '2026-09-10',
      '2026-11-10',
      '2026-12-10',
    ]),
    [
      {
        service_name: 'Spotify',
        period: 'MONTHLY',
        price: 11.99,
        start_date: '2026-08-10',
        end_date: '2027-01-10',
        auto_renew: true,
      },
    ],
  ),

  scenario(
    'price rise mid-subscription stays one subscription at the new price',
    '2026-12-24',
    [
      ...monthlyReceipts('Disney+ <disneyplus@mail.disneyplus.com>', 'Disney+', 7.99, [
        '2026-06-15',
        '2026-07-15',
        '2026-08-15',
      ]),
      ...monthlyReceipts('Disney+ <disneyplus@mail.disneyplus.com>', 'Disney+', 9.99, [
        '2026-09-15',
        '2026-10-15',
        '2026-11-15',
        '2026-12-15',
      ]),
    ],
    [
      {
        service_name: 'Disney+',
        period: 'MONTHLY',
        price: 9.99,
        start_date: '2026-06-15',
        end_date: '2027-01-15',
        auto_renew: true,
      },
    ],
  ),

  scenario(
    'a month-end billing day renews on the last day, not 30 days on',
    '2027-01-10',
    monthlyReceipts('Proton <billing@proton.me>', 'Proton Mail', 4.99, [
      '2026-10-31',
      '2026-11-30',
      '2026-12-31',
    ]),
    [
      {
        service_name: 'Proton Mail',
        period: 'MONTHLY',
        price: 4.99,
        start_date: '2026-10-31',
        end_date: '2027-01-31',
        auto_renew: true,
      },
    ],
  ),

  scenario(
    'a yearly plan ends on the next charge date the receipt prints',
    '2026-12-24',
    [
      receipt('1Password <billing@1password.com>', '1Password', 35.88, '2025-03-02', {
        plan: 'Families',
        monthly: false,
        stated_period: 'YEARLY',
        body: 'Your annual 1Password Families subscription renewed. Total $35.88, billed annually.',
      }),
      receipt('1Password <billing@1password.com>', '1Password', 35.88, '2026-03-02', {
        plan: 'Families',
        monthly: false,
        stated_period: 'YEARLY',
        next_billing_date: '2027-03-05',
        body: 'Your annual 1Password Families subscription renewed. Total $35.88, billed annually. Your next charge is on March 5, 2027.',
      }),
    ],
    [
      {
        service_name: '1Password Families',
        period: 'YEARLY',
        price: 35.88,
        start_date: '2025-03-02',
        end_date: '2027-03-05',
        auto_renew: true,
      },
    ],
  ),

  scenario(
    'cancelled mid-cycle: access runs to the stated date and it will not renew',
    '2026-12-24',
    [
      // RFC 2822 envelope dates, as Gmail's Date header gives them.
      ...[
        'Sat, 12 Sep 2026 08:00:00 +0000',
        'Mon, 12 Oct 2026 08:00:00 +0000',
        'Thu, 12 Nov 2026 08:00:00 +0000',
        'Sat, 12 Dec 2026 08:00:00 +0000',
      ].map((date, i): Part => {
        const day = ['2026-09-12', '2026-10-12', '2026-11-12', '2026-12-12'][i]
        return {
          email: mail(
            'Figma <billing@figma.com>',
            date,
            'Your Figma receipt',
            `Figma Professional - $20.00 paid on ${day}. Your monthly subscription renews automatically.`,
          ),
          charges: [
            facts({
              merchant: 'Figma',
              plan: 'Professional',
              amount: 20,
              charge_date: day,
              stated_period: 'MONTHLY',
              renewal_evidence: 'recurring_wording',
            }),
          ],
        }
      }),
      {
        email: mail(
          'Figma <billing@figma.com>',
          'Fri, 18 Dec 2026 10:15:00 +0000',
          'Your subscription has been cancelled',
          "We're sorry to see you go. Your Figma Professional subscription has been cancelled. You'll keep Professional access until January 12, 2027.",
        ),
        events: [
          {
            merchant: 'Figma',
            plan: 'Professional',
            kind: 'cancelled',
            effective_date: '2027-01-12',
          },
        ],
      },
    ],
    [
      {
        service_name: 'Figma Professional',
        period: 'MONTHLY',
        price: 20,
        start_date: '2026-09-12',
        end_date: '2027-01-12',
        auto_renew: false,
      },
    ],
  ),

  scenario(
    'cancelled without a date: the paid-up month runs out and it will not renew',
    '2026-12-24',
    [
      ...monthlyReceipts(
        'OpenAI <noreply@tm.openai.com>',
        'ChatGPT',
        20,
        ['2026-10-01', '2026-11-01', '2026-12-01'],
        { plan: 'Plus' },
      ),
      {
        email: mail(
          'OpenAI <noreply@tm.openai.com>',
          '2026-12-05',
          'Your ChatGPT Plus subscription was canceled',
          'Your ChatGPT Plus subscription has been canceled and will not renew.',
        ),
        events: [{ merchant: 'ChatGPT', plan: 'Plus', kind: 'cancelled' }],
      },
    ],
    [
      {
        service_name: 'ChatGPT Plus',
        period: 'MONTHLY',
        price: 20,
        start_date: '2026-10-01',
        end_date: '2027-01-01',
        auto_renew: false,
      },
    ],
  ),

  scenario(
    'an old cancellation does not stop a subscription restarted since',
    '2026-12-24',
    [
      ...monthlyReceipts('YouTube <noreply@youtube.com>', 'YouTube Premium', 13.99, [
        '2026-05-08',
        '2026-06-08',
      ]),
      {
        email: mail(
          'YouTube <noreply@youtube.com>',
          '2026-06-20',
          'Your membership has been cancelled',
          'Your YouTube Premium membership is cancelled. Benefits end on July 8, 2026.',
        ),
        events: [{ merchant: 'YouTube Premium', kind: 'cancelled', effective_date: '2026-07-08' }],
      },
      ...monthlyReceipts('YouTube <noreply@youtube.com>', 'YouTube Premium', 13.99, [
        '2026-09-08',
        '2026-10-08',
        '2026-11-08',
        '2026-12-08',
      ]),
    ],
    [
      {
        service_name: 'YouTube Premium',
        period: 'MONTHLY',
        price: 13.99,
        start_date: '2026-05-08',
        end_date: '2026-07-08',
        auto_renew: false,
      },
      {
        service_name: 'YouTube Premium',
        period: 'MONTHLY',
        price: 13.99,
        start_date: '2026-09-08',
        end_date: '2027-01-08',
        auto_renew: true,
      },
    ],
  ),

  scenario(
    'a running trial shows its first charge on the day the trial ends',
    '2026-12-24',
    [
      {
        email: mail(
          'Superhuman <hello@superhuman.com>',
          '2026-12-20',
          'Your free trial has started',
          'Welcome! Your 14-day free trial has started. On January 3, 2027 your plan converts to $30.00/month unless you cancel.',
        ),
        events: [
          {
            merchant: 'Superhuman',
            kind: 'trial_started',
            effective_date: '2027-01-03',
            next_amount: 30,
            currency: 'USD',
            stated_period: 'MONTHLY',
          },
        ],
      },
    ],
    [
      {
        service_name: 'Superhuman',
        period: 'MONTHLY',
        price: 30,
        start_date: '2026-12-20',
        end_date: '2027-01-03',
        auto_renew: true,
        is_trial: true,
      },
    ],
  ),

  scenario(
    'a converted trial is the paid subscription, not a trial',
    '2026-12-24',
    [
      {
        email: mail(
          'Calm <hello@calm.com>',
          '2026-10-01',
          'Your free trial has started',
          'Your 7-day free trial has started. $0.00 today, then $14.99/month from October 8, 2026.',
        ),
        charges: [
          facts({
            merchant: 'Calm',
            amount: 0,
            charge_date: '2026-10-01',
            is_trial: true,
            stated_period: 'MONTHLY',
            renewal_evidence: 'next_date_stated',
            next_billing_date: '2026-10-08',
          }),
        ],
        events: [
          {
            merchant: 'Calm',
            kind: 'trial_started',
            effective_date: '2026-10-08',
            next_amount: 14.99,
            currency: 'USD',
            stated_period: 'MONTHLY',
          },
        ],
      },
      ...monthlyReceipts('Calm <hello@calm.com>', 'Calm', 14.99, [
        '2026-10-08',
        '2026-11-08',
        '2026-12-08',
      ]),
    ],
    [
      {
        service_name: 'Calm',
        period: 'MONTHLY',
        price: 14.99,
        start_date: '2026-10-08',
        end_date: '2027-01-08',
        auto_renew: true,
      },
    ],
  ),

  scenario(
    'a trial that ended months ago with no charge after it shows nothing',
    '2026-12-24',
    [
      {
        email: mail(
          'Headspace <hello@headspace.com>',
          '2026-06-01',
          'Your free trial has started',
          'Your free trial has started. It ends on June 15, 2026, then $12.99/month.',
        ),
        events: [
          {
            merchant: 'Headspace',
            kind: 'trial_started',
            effective_date: '2026-06-15',
            next_amount: 12.99,
            currency: 'USD',
            stated_period: 'MONTHLY',
          },
        ],
      },
    ],
    [],
  ),

  scenario(
    'repeated declined payments after the last success: lapsed, will not renew',
    '2026-12-24',
    [
      ...monthlyReceipts(
        'Cursor <billing@cursor.com>',
        'Cursor',
        20,
        ['2026-10-15', '2026-11-15'],
        { plan: 'Pro' },
      ),
      ...['2026-12-15', '2026-12-18'].map((date): Part => ({
        email: mail(
          'Cursor <billing@cursor.com>',
          date,
          'Your payment was unsuccessful',
          'We were unable to charge your card $20.00 for Cursor Pro. Please update your payment method.',
        ),
        charges: [
          facts({
            merchant: 'Cursor',
            plan: 'Pro',
            amount: 20,
            charge_date: date,
            doc_type: 'failed_payment',
            renewal_evidence: 'recurring_wording',
          }),
        ],
      })),
    ],
    [
      {
        service_name: 'Cursor Pro',
        period: 'MONTHLY',
        price: 20,
        start_date: '2026-10-15',
        end_date: '2026-12-15',
        auto_renew: false,
      },
    ],
  ),

  scenario(
    'an invoice and the receipt that settles it are one payment',
    '2026-12-24',
    (
      [
        ['2026-10-01', '2026-10-04'],
        ['2026-11-01', '2026-11-03'],
        ['2026-12-01', '2026-12-02'],
      ] as const
    ).flatMap(([issued, paid]) => [
      receipt('Linear <billing@linear.app>', 'Linear', 8, issued, {
        doc_type: 'invoice_due',
        subject: 'Your Linear invoice is due',
        body: `Invoice for your monthly Linear subscription: $8.00 due on ${issued}.`,
      }),
      receipt('Linear <billing@linear.app>', 'Linear', 8, paid),
    ]),
    [
      {
        service_name: 'Linear',
        period: 'MONTHLY',
        price: 8,
        start_date: '2026-10-04',
        end_date: '2027-01-02',
        auto_renew: true,
      },
    ],
  ),

  scenario(
    "a processor receipt and the merchant's own invoice are one payment",
    '2026-12-24',
    (
      [
        ['2026-10-10', '2026-10-11'],
        ['2026-11-10', '2026-11-11'],
        ['2026-12-10', '2026-12-11'],
      ] as const
    ).flatMap(([stripeDate, ownDate]) => [
      receipt('Railway <invoice+statements@stripe.com>', 'Railway', 5, stripeDate, {
        plan: 'Hobby',
        subject: 'Your receipt from Railway Corporation',
        body: `Receipt from Railway Corporation. Hobby plan, monthly. Amount paid $5.00 on ${stripeDate}.`,
      }),
      receipt('Railway <team@railway.com>', 'Railway', 5, ownDate, {
        plan: 'Hobby',
        subject: 'Your Railway invoice',
        body: `Thanks for using Railway. Your monthly Hobby subscription: $5.00 paid.`,
      }),
    ]),
    [
      {
        service_name: 'Railway Hobby',
        period: 'MONTHLY',
        price: 5,
        start_date: '2026-10-10',
        end_date: '2027-01-10',
        auto_renew: true,
      },
    ],
  ),

  scenario(
    'receipts that omit their currency stay with their siblings',
    '2026-12-24',
    [
      receipt('Dropbox <no-reply@dropbox.com>', 'Dropbox', 11.99, '2026-09-20'),
      receipt('Dropbox <no-reply@dropbox.com>', 'Dropbox', 11.99, '2026-10-20', { currency: null }),
      receipt('Dropbox <no-reply@dropbox.com>', 'Dropbox', 11.99, '2026-11-20', { currency: null }),
      receipt('Dropbox <no-reply@dropbox.com>', 'Dropbox', 11.99, '2026-12-20'),
    ],
    [
      {
        service_name: 'Dropbox',
        period: 'MONTHLY',
        price: 11.99,
        start_date: '2026-09-20',
        end_date: '2027-01-20',
        auto_renew: true,
      },
    ],
  ),

  scenario(
    'receipts that omit the plan join it when their price matches',
    '2026-12-24',
    [
      receipt('Canva <billing@canva.com>', 'Canva', 14.99, '2026-09-03', { plan: 'Pro' }),
      receipt('Canva <billing@canva.com>', 'Canva', 14.99, '2026-10-03'),
      receipt('Canva <billing@canva.com>', 'Canva', 14.99, '2026-11-03'),
      receipt('Canva <billing@canva.com>', 'Canva', 14.99, '2026-12-03', { plan: 'Pro' }),
    ],
    [
      {
        service_name: 'Canva Pro',
        period: 'MONTHLY',
        price: 14.99,
        start_date: '2026-09-03',
        end_date: '2027-01-03',
        auto_renew: true,
      },
    ],
  ),

  scenario(
    'a plan upgrade is two plans, the old one ended',
    '2026-12-28',
    [
      ...monthlyReceipts(
        'Anthropic <invoice@mail.anthropic.com>',
        'Claude',
        20,
        ['2026-08-14', '2026-09-14', '2026-10-14'],
        { plan: 'Pro' },
      ),
      ...monthlyReceipts(
        'Anthropic <invoice@mail.anthropic.com>',
        'Claude',
        100,
        ['2026-11-14', '2026-12-14'],
        { plan: 'Max' },
      ),
    ],
    [
      {
        service_name: 'Claude Pro',
        period: 'MONTHLY',
        price: 20,
        start_date: '2026-08-14',
        end_date: '2026-11-14',
        auto_renew: false,
      },
      {
        service_name: 'Claude Max',
        period: 'MONTHLY',
        price: 100,
        start_date: '2026-11-14',
        end_date: '2027-01-14',
        auto_renew: true,
      },
    ],
  ),

  scenario(
    'credits and usage billed beside a plan are not the plan',
    '2026-12-24',
    [
      ...monthlyReceipts(
        'Apify <billing@apify.com>',
        'Apify',
        29,
        ['2026-09-01', '2026-10-01', '2026-11-01', '2026-12-01'],
        {
          plan: 'Starter',
          body: 'Apify Starter plan - $29.00/month. Payment successful.',
        },
      ),
      receipt('Apify <billing@apify.com>', 'Apify', 34.51, '2026-10-03', {
        monthly: false,
        is_credit_purchase: true,
        subject: 'Invoice #1043 payment successful',
        body: 'Platform usage for September. Total $34.51. Payment successful.',
      }),
      receipt('Apify <billing@apify.com>', 'Apify', 25.09, '2026-11-03', {
        monthly: false,
        is_credit_purchase: true,
        subject: 'Invoice #1101 payment successful',
        body: 'Platform usage for October. Total $25.09. Payment successful.',
      }),
    ],
    [
      {
        service_name: 'Apify Starter',
        period: 'MONTHLY',
        price: 29,
        start_date: '2026-09-01',
        end_date: '2027-01-01',
        auto_renew: true,
      },
    ],
  ),

  scenario(
    'a one-off purchase is not a subscription',
    '2026-12-24',
    [
      receipt('Uneed <hello@uneed.best>', 'Uneed', 9, '2026-11-20', {
        monthly: false,
        subject: 'Your Uneed receipt',
        body: 'Skip the waiting line, Units 1. VAT included. Total $9.00.',
      }),
    ],
    [],
  ),

  scenario(
    'our own renewal reminder is never read as a subscription',
    '2026-12-24',
    [
      {
        email: mail(
          'Suprascribe <reminders@suprascribe.com>',
          '2026-12-20',
          'Renewal reminder: Netflix',
          'Your Netflix subscription renews on January 5, 2027 for $15.49 monthly.',
        ),
        charges: [
          facts({
            merchant: 'Netflix',
            amount: 15.49,
            charge_date: '2026-12-20',
            doc_type: 'renewal_notice',
            stated_period: 'MONTHLY',
            next_billing_date: '2027-01-05',
            renewal_evidence: 'next_date_stated',
          }),
        ],
      },
    ],
    [],
  ),

  scenario(
    'an amount printed in no email of the unit is dropped as invented',
    '2026-12-24',
    [
      {
        // A body that failed to decode: the subject is all there is.
        email: mail('Acme <billing@acme.io>', '2026-11-02', 'Your Acme subscription', ''),
        charges: [
          facts({
            merchant: 'Acme',
            amount: 49,
            charge_date: '2026-11-02',
            stated_period: 'MONTHLY',
            renewal_evidence: 'recurring_wording',
          }),
        ],
      },
      {
        email: mail('Acme <billing@acme.io>', '2026-12-02', 'Your Acme subscription', ''),
        charges: [
          facts({
            merchant: 'Acme',
            amount: 49,
            charge_date: '2026-12-02',
            stated_period: 'MONTHLY',
            renewal_evidence: 'recurring_wording',
          }),
        ],
      },
    ],
    [],
  ),
]
