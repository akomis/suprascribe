#!/usr/bin/env node
/**
 * Lists services in the catalogue that have a curated cancel link but no cancel guide.
 * Read-only, and uses the public anon key. See docs/BLOG.md.
 *
 *   pnpm blog:candidates             every service without a guide
 *   pnpm blog:candidates spotify     filter by name, including services already covered
 *
 * Variants that share a link ("Claude Pro", "Claude Max") are grouped. Coverage is matched on
 * the guide slug, so treat it as a hint and search the posts before writing a new guide.
 */

import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const PAGE_SIZE = 1000
const POSTS_DIR = join(import.meta.dirname, '..', 'lib', 'config', 'blog', 'posts')
// One page for every app, so a link here says nothing about the service itself.
const STORE_HOSTS = new Set(['apps.apple.com', 'buy.itunes.apple.com', 'play.google.com'])

const baseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
if (!baseUrl || !key) {
  console.error('blog:candidates: Supabase URL and anon key are required in .env')
  process.exit(1)
}

async function fetchServices() {
  const rows = []
  for (let offset = 0; ; offset += PAGE_SIZE) {
    const url = new URL('/rest/v1/SUBSCRIPTION_SERVICES', baseUrl)
    url.search = new URLSearchParams({
      select: 'id,name,unsubscribe_url',
      unsubscribe_url: 'not.is.null',
      order: 'id',
      limit: String(PAGE_SIZE),
      offset: String(offset),
    })
    const res = await fetch(url, { headers: { apikey: key, Authorization: `Bearer ${key}` } })
    if (!res.ok) throw new Error(`Supabase returned ${res.status}`)
    const page = await res.json()
    rows.push(...page)
    if (page.length < PAGE_SIZE) return rows
  }
}

const coveredNames = readdirSync(POSTS_DIR)
  .flatMap((file) => [
    ...readFileSync(join(POSTS_DIR, file), 'utf8').matchAll(
      /slug: '(?:how-to-)?cancel-([a-z0-9-]+?)(?:-subscription)?'/g,
    ),
  ])
  .map((match) => match[1].replaceAll('-', ' '))

const normalise = (name) =>
  name
    .toLowerCase()
    .replaceAll('+', ' plus')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
const isCovered = (names) =>
  names.some((name) => coveredNames.some((c) => ` ${normalise(name)} `.includes(` ${c} `)))

const filter = process.argv[2]?.toLowerCase()
const groups = new Map()
for (const { name, unsubscribe_url } of await fetchServices()) {
  let link
  try {
    link = new URL(unsubscribe_url)
  } catch {
    continue
  }
  if (!name || STORE_HOSTS.has(link.hostname)) continue
  // Origin and path only, so nothing identifying is ever printed.
  const href = `${link.origin}${link.pathname}`
  groups.set(href, [...(groups.get(href) ?? []), name])
}

const rows = [...groups]
  .map(([href, names]) => ({
    href,
    names: names.sort((a, b) => a.length - b.length),
    covered: isCovered(names),
  }))
  .filter((row) =>
    filter ? row.names.some((n) => n.toLowerCase().includes(filter)) : !row.covered,
  )
  .sort((a, b) => b.names.length - a.names.length || a.names[0].localeCompare(b.names[0]))

for (const { href, names, covered } of rows) {
  const more = names.length > 1 ? ` (+${names.length - 1} variants)` : ''
  console.log(`${names[0]}${more}${covered ? ' [has guide]' : ''}\n  ${href}`)
}
console.log(`\n${rows.length} ${filter ? 'matches' : 'candidates'}`)
