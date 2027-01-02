interface FaqItem {
  question: string
  answer: string
}

export function faqPageSchema(items: FaqItem[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}

const SITE_URL = 'https://www.suprascribe.com'

/** BreadcrumbList from Home through each `[name, url]` crumb in order. */
export function breadcrumbTrail(...crumbs: [name: string, url: string][]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [['Home', SITE_URL], ...crumbs].map(([name, item], i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name,
      item,
    })),
  }
}

export function breadcrumbSchema(name: string, url: string) {
  return breadcrumbTrail([name, url])
}

/** Blog posts as an ItemList: URL and name only, descriptions live on the posts. */
export function blogPostListSchema(id: string, posts: { slug: string; title: string }[]) {
  return {
    '@type': 'ItemList',
    '@id': id,
    itemListElement: posts.map((post, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: `${SITE_URL}/blog/${post.slug}`,
      name: post.title,
    })),
  }
}

const SOFTWARE_APP_ID = 'https://www.suprascribe.com/#software'
const ORGANIZATION_ID = 'https://www.suprascribe.com/#organization'

interface SoftwareApplicationInput {
  /** Page-specific angle on the same product. */
  description: string
  /** Adds an Audience node, for the pages aimed at one group. */
  audienceType?: string
  /** The provider pages describe the free tier only; the rest also carry the PRO offer. */
  proOffer?: object
}

/**
 * The Suprascribe app node for a marketing page.
 *
 * Every page in app/(seo) used to declare this inline, which meant fourteen anonymous nodes all
 * naming the same product at the same URL with no `@id` - so each one read as a separate entity
 * rather than as another statement about the one entity. Sharing `@id` lets a consumer merge them,
 * the way the blog already `@id`-references the Organization declared in the root layout.
 */
export function softwareApplicationSchema({
  description,
  audienceType,
  proOffer,
}: SoftwareApplicationInput) {
  return {
    '@type': 'SoftwareApplication',
    '@id': SOFTWARE_APP_ID,
    name: 'Suprascribe',
    applicationCategory: 'FinanceApplication',
    operatingSystem: 'Web',
    url: 'https://www.suprascribe.com',
    publisher: { '@type': 'Organization', '@id': ORGANIZATION_ID },
    ...(audienceType ? { audience: { '@type': 'Audience', audienceType } } : {}),
    description,
    offers: [
      {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'EUR',
        name: 'Basic',
        description: 'Free forever - unlimited subscription tracking',
      },
      ...(proOffer
        ? [
            {
              ...proOffer,
              name: 'PRO',
              description: 'One-time purchase - auto-discovery, reminders, calendar',
            },
          ]
        : []),
    ],
  }
}
