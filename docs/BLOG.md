# Blog writing workflow

Posts are typed data in `lib/config/blog/posts/*.ts` (see `lib/config/blog/types.ts` for every
section type). This file covers how a post gets written and checked before it ships.

## 1. Write the post

- Add it to the archetype file that fits, or a new file registered in `lib/config/blog/index.ts`.
- Open with a `TL;DR:` callout, then use tables, diagrams (`cancel-path`, `timeline`,
  `compare-columns`), callouts and a post-specific `faq`, like the existing posts.
- Every number needs a source the post names (CNET/YouGov 2025, TechRT 2026 roundup, a vendor's
  published price). Competitor facts come from `lib/config/comparisons.ts`, which records when
  they were last verified. Do not invent statistics.
- Copy about Suprascribe's discovery says "our system", never "AI".

## 2. Run the humanizer pass

Run the `humanizer` skill on the post file in Claude Code (`/humanizer:humanizer` and name the
file). It rewrites the prose and leaves the code alone. It catches the tells a regex cannot: forced
triads, closers that repeat the paragraph, "the hard part is" staging, inflated significance.

## 3. Run the checks

```bash
pnpm blog:check
```

This runs two test files:

- `lib/config/blog/humanize.test.ts` fails on mechanical AI-writing tells in any reader-facing
  string: em/en dashes and spaced hyphens, "not just X but Y", staged openers, stock words
  ("delve", "crucial", "seamless", "additionally", ...), chatbot residue, curly quotes and hidden whitespace (zero-width characters, non-breaking spaces, soft
  hyphens), which the humanizer skill does not remove. Rules
  live in `lib/config/blog/humanize-rules.ts`; each failure names the post, the field and the fix.
- `lib/config/blog/posts.test.ts` fails when an in-body link phrase does not appear in its section
  (the link would silently not render) or a `/blog/` link or `relatedSlugs` entry points at a post
  that does not exist.

If a rule fires on a legitimate use, reword the sentence. Widen a rule's pattern only when the
wording cannot change, such as a product name or a quoted title.

## 4. Commit

The pre-commit hook runs `vitest related` on any staged file under `lib/config/blog/`, so the same
checks block a commit that adds a tell or a broken link.

## Cancel guides

Cancel guides start from the curated cancel links in the service catalogue.

1. `pnpm blog:candidates` lists services that have a link and no guide. Add a name to search, as in
   `pnpm blog:candidates spotify`.
2. Research the vendor's own help and terms pages. The link only says where to go; the steps, billing
   routes, charge timing and refund terms have to come from the vendor. Leave out what you cannot
   confirm, and skip the service if little is left.
3. Write the post in `lib/config/blog/posts/cancel-guides-services.ts` with an "Official sources" list.
4. Follow steps 2 to 4 above: humanizer, fact check against the sources, `pnpm blog:check`, review.

Never publish a link that carries a token, a customer ID or an email address.
