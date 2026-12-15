import { describe, expect, it } from 'vitest'
import { blogPosts } from '@/lib/config/blog'

const slugs = new Set(blogPosts.map((post) => post.slug))

describe('blog post links', () => {
  it('anchors every in-body link on a phrase that appears in its section', () => {
    // A phrase that is not found renders as plain text, so a typo silently drops the link.
    const missing = blogPosts.flatMap((post) =>
      post.sections.flatMap((section, i) =>
        (section.links ?? [])
          .filter(
            (link) =>
              ![section.text ?? '', ...(section.items ?? [])].some((s) => s.includes(link.text)),
          )
          .map((link) => `${post.slug} › sections[${i}] "${link.text}"`),
      ),
    )
    expect(missing).toEqual([])
  })

  it('points every blog link and related slug at a post that exists', () => {
    const broken = blogPosts.flatMap((post) => {
      const targets = [
        ...post.relatedSlugs,
        ...post.sections.flatMap((section) => [
          ...(section.links ?? []).map((link) => link.href),
          ...(section.diagram?.kind === 'cancel-path'
            ? section.diagram.data.branches.flatMap((b) => (b.href ? [b.href] : []))
            : []),
        ]),
      ]
        .map((target) => (target.startsWith('/blog/') ? target.slice('/blog/'.length) : target))
        // What is left after stripping /blog/ is a slug; site pages and external URLs are skipped.
        .filter((target) => !target.startsWith('/') && !/^https?:\/\//.test(target))
      return targets.filter((slug) => !slugs.has(slug)).map((slug) => `${post.slug} → ${slug}`)
    })
    expect(broken).toEqual([])
  })

  it('has unique slugs', () => {
    expect(slugs.size).toBe(blogPosts.length)
  })
})
