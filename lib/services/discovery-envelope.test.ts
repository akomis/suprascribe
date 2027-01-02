import { describe, expect, it } from 'vitest'
import type { RawCharge } from '@/lib/schemas/charge'
import {
  amountAppearsIn,
  attachEnvelope,
  attachEvent,
  emailDay,
  sourceUnit,
} from '@/lib/services/discovery-envelope'
import type { EmailData } from '@/lib/types/email'

function email(subject: string, body: string, date = '2026-11-02T09:00:00.000Z'): EmailData {
  return { from: 'Acme <billing@acme.io>', date, subject, body }
}

function raw(overrides: Partial<RawCharge> & Pick<RawCharge, 'amount'>): RawCharge {
  return {
    email_index: 1,
    merchant: 'Acme',
    charge_date: '2026-11-02',
    currency: 'USD',
    doc_type: 'receipt',
    renewal_evidence: 'none',
    is_refund: false,
    is_trial: false,
    is_credit_purchase: false,
    ...overrides,
  }
}

describe('amountAppearsIn', () => {
  it.each([
    [9.99, 'Total: $9.99'],
    [9.99, 'Montant 9,99 €'],
    [1299, 'Total $1,299.00 billed'],
    [1299, 'Gesamt 1.299,00 EUR'],
    [1299, 'Total 1 299,00 kr'],
    [1299, "Betrag CHF 1'299.00"],
    [1200, '合計 ¥1,200'],
    [9.99, 'USD9.99 charged'],
    [15, 'You paid $15 today'],
    [9.9, 'Price 9.90'],
    [20, 'Refund of -$20.00'],
  ])('finds %s in "%s"', (amount, text) => {
    expect(amountAppearsIn(amount, text)).toBe(true)
  })

  it.each([
    [9.99, 'Total: $19.99'],
    [49, 'Your Acme subscription'],
    [12.5, 'Invoice 2026-12-05, item 125'],
  ])('does not find %s in "%s"', (amount, text) => {
    expect(amountAppearsIn(amount, text)).toBe(false)
  })
})

describe('attachEnvelope', () => {
  it('keeps a charge whose amount its email prints, with the envelope attached', () => {
    const emails = [email('Your receipt', '<p>Acme Pro <b>$12.00</b> per month</p>')]
    const result = attachEnvelope(raw({ amount: 12 }), emails)

    expect(result.outcome).toBe('grounded')
    expect(result.charge?.sender_domain).toBe('acme.io')
    expect(result.charge?.recurrence_language).toBe(true)
  })

  it('reads an amount split by a quoted-printable soft line break', () => {
    const emails = [email('Your receipt', 'Total charged: $12=\n.00 today')]
    expect(attachEnvelope(raw({ amount: 12 }), emails).outcome).toBe('grounded')
  })

  it('moves a drifted citation to the one email that prints the amount', () => {
    const emails = [
      email('Your Acme receipt', 'Acme Pro - $12.00 paid'),
      email('Your Acme receipt', 'Acme Pro - $15.00 paid'),
    ]
    const result = attachEnvelope(raw({ email_index: 1, amount: 15 }), emails)

    expect(result.outcome).toBe('recited')
    expect(result.charge?.email_index).toBe(2)
    expect(result.email).toBe(emails[1])
  })

  it('drops an amount no email prints, and one that two other emails could own', () => {
    const blank = [email('Your Acme subscription', '')]
    expect(attachEnvelope(raw({ amount: 49 }), blank).outcome).toBe('ungrounded_amount')

    const ambiguous = [
      email('Your Acme receipt', 'Acme - $12.00'),
      email('Your Acme receipt', 'Acme - $15.00'),
      email('Your Acme receipt', 'Acme - $15.00'),
    ]
    expect(attachEnvelope(raw({ amount: 15 }), ambiguous).outcome).toBe('ungrounded_amount')
  })

  it('does not re-cite to an email about a different merchant', () => {
    const emails = [email('Your Acme receipt', 'Acme - $12.00'), email('Globex', 'Globex - $15.00')]
    expect(attachEnvelope(raw({ amount: 15 }), emails).outcome).toBe('ungrounded_amount')
  })

  it('lets a $0 trial through - there is nothing to print', () => {
    const emails = [email('Your free trial has started', 'Enjoy your trial')]
    expect(attachEnvelope(raw({ amount: 0, is_trial: true }), emails).outcome).toBe('grounded')
  })

  it('flags a charge dated far from its email without dropping it', () => {
    const emails = [email('Your receipt', 'Acme $12.00')]
    const result = attachEnvelope(raw({ amount: 12, charge_date: '2026-06-01' }), emails)
    expect(result.outcome).toBe('grounded')
    expect(result.farDated).toBe(true)
  })

  it('ignores a citation to an email that does not exist', () => {
    expect(attachEnvelope(raw({ email_index: 3, amount: 12 }), [email('x', '$12')]).outcome).toBe(
      'missing_email',
    )
  })
})

describe('recipient-specific links', () => {
  it('never carries the List-Unsubscribe header onto a charge', () => {
    const source = {
      ...email('Your receipt', 'Netflix. You paid $15.49.'),
      listUnsubscribe: 'https://mail.example.com/unsub/person-token-123',
    }
    const { charge } = attachEnvelope(raw({ amount: 15.49 }), [source])
    expect(charge).toBeDefined()
    expect(JSON.stringify(charge)).not.toContain('person-token-123')
  })
})

describe('attachEvent', () => {
  const notice = email(
    'Your subscription was cancelled',
    'Cancelled.',
    'Fri, 18 Dec 2026 10:15:00 +0000',
  )

  it('dates the event by its envelope, whatever shape the header came in', () => {
    expect(emailDay(notice)).toBe('2026-12-18')
    const event = attachEvent(
      { email_index: 1, merchant: 'Acme', kind: 'cancelled', effective_date: '2027-01-12' },
      [notice],
    )
    expect(event?.email_date).toBe('2026-12-18')
    expect(event?.effective_date).toBe('2027-01-12')
    expect(event?.sender_domain).toBe('acme.io')
  })

  it('drops an implausible effective date but keeps the event', () => {
    const event = attachEvent(
      { email_index: 1, merchant: 'Acme', kind: 'trial_ends', effective_date: '2029-01-01' },
      [notice],
    )
    expect(event).not.toBeNull()
    expect(event?.effective_date).toBeUndefined()
  })
})

describe('sourceUnit', () => {
  it('counts what it dropped and moved', () => {
    const emails = [
      email('Your Acme receipt', 'Acme - $12.00'),
      email('Your Acme receipt', 'Acme - $15.00'),
    ]
    const unit = sourceUnit(
      {
        charges: [raw({ amount: 12 }), raw({ email_index: 1, amount: 15 }), raw({ amount: 99 })],
        events: [{ email_index: 2, merchant: 'Acme', kind: 'cancelled' }],
      },
      emails,
    )

    expect(unit.charges).toHaveLength(2)
    expect(unit.recitedCharges).toBe(1)
    expect(unit.ungroundedAmounts).toBe(1)
    expect(unit.events).toHaveLength(1)
  })
})
