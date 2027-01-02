import { describe, expect, it } from 'vitest'
import { blogPosts } from '@/lib/config/blog'
import { findHumanizeHits, HUMANIZE_RULES } from '@/lib/config/blog/humanize-rules'
import type { BlogPost } from '@/lib/config/blog/types'

describe('blog prose has no mechanical AI-writing tells', () => {
  it('passes every rule in every post', () => {
    const report = findHumanizeHits(blogPosts).map(
      (hit) => `${hit.slug} › ${hit.field} [${hit.rule}] "…${hit.excerpt}…" → ${hit.fix}`,
    )
    expect(report, `\n${report.join('\n')}\n`).toEqual([])
  })
})

describe('humanize rules', () => {
  const post = (text: string): BlogPost => ({
    slug: 'fixture',
    title: 'Fixture',
    description: 'Fixture',
    publishedAt: '2026-01-01',
    readingTimeMin: 1,
    intro: 'Fixture',
    sections: [{ type: 'p', text }],
    faqQuestions: [],
    topics: ['money'],
    relatedSlugs: [],
    relatedPageLinks: [],
  })
  const rulesHit = (text: string) => findHumanizeHits([post(text)]).map((hit) => hit.rule)

  it.each([
    ['dash', 'The plan — announced today — is live.'],
    ['dash', 'The plan - announced today - is live.'],
    ['not-x-but-y', 'It is not just a tracker, but a habit.'],
    ['not-x-but-y', "It's not a budget, it's a plan."],
    ['staged-opener', "Let's dive into the numbers."],
    ['stock-word', 'Additionally, you can export the list.'],
    ['stock-word', 'This serves as your record.'],
    ['chatbot-residue', 'I hope this helps.'],
    ['curly-quote', 'He said “no”.'],
    ['hidden-whitespace', 'Cancel\u00A0now.'],
    ['hidden-whitespace', 'Can\u200Bcel now.'],
    ['hidden-whitespace', 'Can\u00ADcel now.'],
    ['hidden-whitespace', '\uFEFFCancel now.'],
    ['hidden-whitespace', 'Cancel \u202Enow.'],
  ])('flags %s in %j', (rule, text) => {
    expect(rulesHit(text)).toContain(rule)
  })

  it.each([
    'Apple: Settings → tap your name → Subscriptions',
    'A pay-as-you-go plan costs $4.99 a month.',
    'Cancel at least 24 hours before the trial ends.',
    'Not every bundle overlaps, but most do.',
  ])('leaves ordinary prose alone: %j', (text) => {
    expect(rulesHit(text)).toEqual([])
  })

  it('has a unique id per rule', () => {
    const ids = HUMANIZE_RULES.map((rule) => rule.id)
    expect(new Set(ids).size).toBe(ids.length)
  })
})
