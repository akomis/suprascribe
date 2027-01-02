import type { BlogDiagram, BlogPost } from './types'

/**
 * Mechanical checks for the writing tells that make a post read as machine-written. They back up
 * the editorial pass (the `humanizer` skill), they do not replace it: a regex can find an em dash
 * or "delve", but not a forced triad or a closer that repeats its paragraph.
 *
 * Every rule here is one a careful writer would almost never trip on purpose, so a hit fails the
 * build rather than warning. If a rule fires on a legitimate use, reword the sentence; only widen
 * the pattern's exceptions when the wording cannot change (a product name, a quoted title).
 */
interface HumanizeRule {
  id: string
  pattern: RegExp
  /** What to do instead, shown in the failure message. */
  fix: string
}

const words = (list: string[]) => new RegExp(`\\b(?:${list.join('|')})\\b`, 'i')

export const HUMANIZE_RULES: HumanizeRule[] = [
  {
    id: 'dash',
    // Em and en dashes, a double hyphen, or a spaced hyphen standing in for one.
    pattern: /[—–]|\s--\s|\s-\s/,
    fix: 'Use a period, comma, colon or parentheses instead of a dash.',
  },
  {
    id: 'not-x-but-y',
    pattern:
      /\bnot (?:just|only|merely|simply)\b|\b(?:it|this|that)(?:'s| is) not (?:about )?[^.;:]{1,60}[,;] (?:it|this|that)(?:'s| is)\b|\bisn't (?:just )?(?:about )?[^.;:]{1,60}[,;] it's\b/i,
    fix: 'State the point directly instead of contrasting it with something nobody claimed.',
  },
  {
    id: 'staged-opener',
    pattern:
      /\blet's (?:dive|explore|break|take a look|unpack)|\bhere's (?:what you need to know|the thing|the kicker|the catch)\b|\bthe thing is\b|\bwithout further ado\b|\breal talk\b|\blet's be honest\b|\bhonestly\?|\bthe real question\b|\bat its core\b|\bwhat really matters\b|\bthe bottom line\b/i,
    fix: 'Cut the run-up and make the point.',
  },
  {
    id: 'closer',
    pattern:
      /\blet that sink in\b|\bread that again\b|\bthat's the (?:real )?(?:win|point)\b|\bthe future looks bright\b|\bin conclusion\b|\bin today's (?:fast-paced|digital|modern)\b|\bgame[- ]changer\b/i,
    fix: 'End on the last concrete fact.',
  },
  {
    id: 'stock-word',
    pattern: words([
      'delve[sd]?',
      'delving',
      'tapestry',
      'testament',
      'pivotal',
      'crucial(?:ly)?',
      'underscor(?:e|es|ed|ing)',
      'showcas(?:e|es|ed|ing)',
      'vibrant',
      'intricat(?:e|ies)',
      'meticulous(?:ly)?',
      'seamless(?:ly)?',
      'landscape',
      'robust',
      'leverag(?:e|es|ed|ing)',
      'embark',
      'realm',
      'elevat(?:e|es|ed|ing)',
      'empower(?:s|ed|ing)?',
      'harness(?:es|ed|ing)?',
      'foster(?:s|ed|ing)?',
      'garner(?:s|ed)?',
      'bolster(?:s|ed)?',
      'enduring',
      'interplay',
      'additionally',
      'moreover',
      'furthermore',
      'ultimately',
      'quietly',
      'deep dive',
      'serves as',
      'stands as',
      'boasts?',
      'nestled',
      'breathtaking',
      'navigat(?:e|ing) the',
      'unlock(?:s|ed|ing)? (?:the|your|real|hidden|savings)',
      'supercharge',
      'game[- ]changing',
      'ever[- ]evolving',
    ]),
    fix: 'Replace the stock word with a plain one, or say the specific thing.',
  },
  {
    id: 'notice-phrase',
    pattern: /\bit(?:'s| is) worth noting\b|\bit(?:'s| is) important to (?:note|remember)\b/i,
    fix: 'Drop the announcement; state the fact.',
  },
  {
    id: 'chatbot-residue',
    pattern:
      /\bi hope this helps\b|\bgreat question\b|\bcertainly!|\blet me know\b|\bhappy to help\b/i,
    fix: 'Remove the chat wrapper.',
  },
  {
    id: 'curly-quote',
    pattern: /[“”‘’]/,
    fix: 'Use straight quotes.',
  },
  {
    id: 'hidden-whitespace',
    // Soft hyphen, non-breaking and other Unicode spaces, zero-width characters, line and
    // paragraph separators, bidi controls, and the BOM. Escaped so the pattern stays readable.
    pattern: /[\u00AD\u00A0\u061C\u1680\u180E\u2000-\u200F\u2028-\u202F\u205F-\u206F\u3000\uFEFF]/,
    fix: 'Delete the invisible character, or replace it with an ordinary space.',
  },
]

interface HumanizeHit {
  slug: string
  field: string
  rule: string
  excerpt: string
  fix: string
}

function diagramStrings(diagram: BlogDiagram): [string, string][] {
  const out: [string, string][] = [['diagram.alt', diagram.alt]]
  if (diagram.caption) out.push(['diagram.caption', diagram.caption])
  switch (diagram.kind) {
    case 'cancel-path':
      out.push(['diagram.question', diagram.data.question])
      for (const b of diagram.data.branches) {
        out.push(['diagram.condition', b.condition], ['diagram.action', b.action])
      }
      break
    case 'timeline':
      for (const e of diagram.data.events) {
        out.push(['diagram.label', e.label])
        if (e.detail) out.push(['diagram.detail', e.detail])
      }
      break
    case 'compare-columns':
      for (const col of [diagram.data.left, diagram.data.right]) {
        out.push(['diagram.title', col.title])
        for (const p of col.points) out.push(['diagram.point', p.text])
      }
      break
  }
  return out
}

/** Every piece of reader-facing prose in a post, labelled by where it sits. */
function postProse(post: BlogPost): [string, string][] {
  const out: [string, string][] = [
    ['title', post.title],
    ['description', post.description],
    ['intro', post.intro],
  ]
  if (post.metaTitle) out.push(['metaTitle', post.metaTitle])
  if (post.metaDescription) out.push(['metaDescription', post.metaDescription])
  if (post.landingTitle) out.push(['landingTitle', post.landingTitle])
  if (post.landingBlurb) out.push(['landingBlurb', post.landingBlurb])

  post.sections.forEach((section, i) => {
    const at = `sections[${i}].${section.type}`
    if (section.text) out.push([at, section.text])
    section.items?.forEach((item) => out.push([at, item]))
    if (section.table) {
      if (section.table.caption) out.push([`${at}.caption`, section.table.caption])
      section.table.headers.forEach((h) => out.push([`${at}.header`, h]))
      section.table.rows.flat().forEach((cell) => out.push([`${at}.cell`, cell]))
    }
    if (section.image) {
      out.push([`${at}.alt`, section.image.alt])
      if (section.image.caption) out.push([`${at}.caption`, section.image.caption])
    }
    if (section.diagram) {
      for (const [field, text] of diagramStrings(section.diagram))
        out.push([`${at}.${field}`, text])
    }
  })

  post.faq?.forEach((item, i) => {
    out.push([`faq[${i}].question`, item.question], [`faq[${i}].answer`, item.answer])
  })
  return out
}

export function findHumanizeHits(posts: BlogPost[]): HumanizeHit[] {
  const hits: HumanizeHit[] = []
  for (const post of posts) {
    for (const [field, text] of postProse(post)) {
      for (const rule of HUMANIZE_RULES) {
        const match = rule.pattern.exec(text)
        if (!match) continue
        const start = Math.max(0, match.index - 40)
        hits.push({
          slug: post.slug,
          field,
          rule: rule.id,
          excerpt: text.slice(start, match.index + match[0].length + 40),
          fix: rule.fix,
        })
      }
    }
  }
  return hits
}
