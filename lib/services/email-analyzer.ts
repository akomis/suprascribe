import { EMAIL_DISCOVERY_CONFIG, prefilterMode } from '@/lib/config/email-discovery'
import { PAYMENT_PROCESSOR_HOSTNAMES } from '@/lib/config/urls'
import { BATCH_ANALYSIS_SYSTEM_PROMPT } from '@/lib/prompts/email-discovery'
import {
  ChargeExtractionResultSchema,
  type LifecycleEvent,
  type RawCharge,
  type RawLifecycleEvent,
} from '@/lib/schemas/charge'
import type { DiscoveredSubscription } from '@/lib/types/forms'
import type { EmailData } from '@/lib/types/email'
import { stripHtmlFromEmail } from '@/lib/utils/email-html-parser'
import { mapWithConcurrency } from '@/lib/utils/concurrency'
import type { ClassificationVerdict } from '@/lib/services/charge-classifier'
import { decideSubscriptions } from '@/lib/services/discovery-pipeline'
import {
  exclusionFor,
  extractSenderDomain,
  sourceUnit,
  type EmailExclusion,
} from '@/lib/services/discovery-envelope'
import {
  APICallError,
  generateObject,
  NoObjectGeneratedError,
  RetryError,
  type LanguageModel,
} from 'ai'
import { createModel, type ProviderConfig } from './ai-provider'
import {
  measurePrefilterLoss,
  prefilterEmails,
  resolvePrefilterMode,
  type PrefilterReport,
  type SourcedCharge,
} from './email-prefilter'
import { sleep } from '@/lib/utils/async'

export { exclusionFor, type EmailExclusion }

const API_TIMEOUT_MS = 30_000

// Scaled by prompt size rather than email count: a unit of few long emails is
// as much work as one of many short ones.
const TIMEOUT_PER_1K_TOKENS_MS = 1_500

const MAX_API_TIMEOUT_MS = 180_000

// Receipt text is dense with numbers, currency symbols and punctuation, which
// tokenize closer to 3.3 characters each than the ~4 that prose averages.
// Estimating high is the safe direction: it costs an extra unit, where
// estimating low overruns the context window and truncates the response.
const CHARS_PER_TOKEN = 3.3

const MAX_GENERATION_ATTEMPTS = 3

// How many analysis units are in flight at once. Bounded so a large inbox does
// not open dozens of simultaneous provider requests and earn a rate limit.
const MAX_CONCURRENT_ANALYSES = 6

// Waits before each recovery pass over units that failed transiently. The SDK's
// own retries back off for seconds, while an upstream rate limit lasts tens of
// seconds: a live scan lost 3 of 6 units, 62 of 88 emails, to one burst of
// "temporarily rate-limited upstream". By the time the rest have finished the
// window has usually passed, so the failures are retried then, gently.
const RECOVERY_PASS_DELAYS_MS = [15_000, 45_000]
const RECOVERY_CONCURRENCY = 2

// A sender this small is not worth a request of its own; several are batched
// into one unit so the system prompt is paid for once across all of them.
const TAIL_SECTION_MAX_TOKENS = 2_000

// Ceiling for one batched tail unit. Well under the per-unit budget, since the
// point of batching is amortising overhead, not filling the context window.
const TAIL_BATCH_MAX_TOKENS = 20_000

// Fixed seed so repeat scans of an unchanged inbox return the same set.
const GENERATION_SEED = 1

function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return Promise.race([
    promise,
    new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error(`Timeout after ${ms}ms: ${label}`)), ms),
    ),
  ])
}

function getDefaultModel(): LanguageModel {
  const apiKey = process.env.MODEL_API_KEY

  if (!apiKey) {
    throw new Error(
      'MODEL_API_KEY environment variable is not set. Please add it to your .env.local file.',
    )
  }

  const { modelName, zeroDataRetention } = EMAIL_DISCOVERY_CONFIG.analysisModel
  return createModel({ provider: 'openrouter', apiKey, model: modelName }, { zeroDataRetention })
}

/** Generation parameters, which differ by what the model is known to accept. */
interface GenerationSettings {
  temperature?: number
  maxOutputTokens?: number
  openrouterReasoning: { enabled: boolean; effort: 'none' | 'low' }
}

const DEFAULT_MODEL_SETTINGS: GenerationSettings = {
  maxOutputTokens: EMAIL_DISCOVERY_CONFIG.analysisModel.maxOutputTokens,
  openrouterReasoning: {
    enabled: true,
    effort: EMAIL_DISCOVERY_CONFIG.analysisModel.reasoningEffort,
  },
}

// Only the default model's ceiling is known. A BYOK model is whatever the
// user picked, so leave the limit unset and let the provider apply its own
// maximum rather than guessing one that truncates or gets rejected.
const BYOK_SETTINGS: GenerationSettings = {
  temperature: 0,
  openrouterReasoning: { enabled: false, effort: 'none' },
}

export interface TokenUsage {
  inputTokens: number
  outputTokens: number
}

interface AnalysisConfig {
  byokConfig?: ProviderConfig
}

/** One sender's emails, before they are rendered into prompt text. */
interface SenderGroup {
  domain: string
  emails: EmailData[]
  /**
   * True for payment processors, where the sender identifies the checkout host
   * rather than the service being paid for, so one group holds receipts from
   * many unrelated merchants.
   */
  multiMerchant: boolean
}

/** One LLM call's payload. */
interface AnalysisUnit {
  label: string
  text: string
  emailCount: number
  estimatedTokens: number
  /**
   * The emails this unit rendered, in the order their "EMAIL n" markers appear.
   * A charge cites its email_index, and that index is resolved against this
   * array in code - so the sending domain, the received date and the
   * List-Unsubscribe header are read off the envelope we hold rather than
   * asked of the model, which cannot then get them wrong.
   */
  emails: EmailData[]
}

function estimateTokens(text: string): number {
  return Math.ceil(text.length / CHARS_PER_TOKEN)
}

function isPaymentProcessor(domain: string): boolean {
  return PAYMENT_PROCESSOR_HOSTNAMES.has(domain)
}

/**
 * Buckets emails by sending service. Groups are the unit everything downstream
 * reasons about, because every merging rule in the prompt - same plan across
 * months, upgrades, credit purchases - applies within one service and never
 * across two.
 */
export function groupEmailsBySender(emails: EmailData[]): SenderGroup[] {
  const groups = new Map<string, EmailData[]>()

  for (const email of emails) {
    const domain = extractSenderDomain(email.from)
    const existing = groups.get(domain) || []
    existing.push(email)
    groups.set(domain, existing)
  }

  return Array.from(groups, ([domain, groupEmails]) => ({
    domain,
    // Oldest first. The prompt asks for the EARLIEST start date and the LATEST
    // end date across a plan's receipts, so handing them over in billing order
    // matches how it is asked to reason. The fetchers sort newest first, which
    // is the right default for every other consumer.
    // Compared as instants: a raw RFC 2822 header sorts by weekday name as text.
    emails: [...groupEmails].sort((a, b) => receivedAt(a) - receivedAt(b)),
    multiMerchant: isPaymentProcessor(domain),
  }))
}

/** Unparseable dates sort first rather than poisoning the whole order. */
function receivedAt(email: EmailData): number {
  const time = Date.parse(email.date)
  return Number.isFinite(time) ? time : 0
}

function renderEmail(email: EmailData, index: number): string {
  const maxBodyTokens = EMAIL_DISCOVERY_CONFIG.batch.maxBodyTokensPerEmail
  const plainTextBody = stripHtmlFromEmail(email.body || '')
  const maxBodyChars = maxBodyTokens === null ? null : Math.floor(maxBodyTokens * CHARS_PER_TOKEN)
  const body =
    maxBodyChars !== null && plainTextBody.length > maxBodyChars
      ? plainTextBody.slice(0, maxBodyChars) + '...[truncated]'
      : plainTextBody

  // A receipt whose body failed to decode still names the service in its
  // subject, and often the amount too, so it is worth sending anyway.
  const bodyLine = body ? `  BODY: ${body}` : '  BODY: [no body content - use SUBJECT alone]'

  return [
    `  EMAIL ${index + 1}:`,
    `  FROM: ${email.from}`,
    `  DATE: ${email.date}`,
    `  SUBJECT: ${email.subject}`,
    ...(email.listUnsubscribe ? [`  UNSUBSCRIBE: ${email.listUnsubscribe}`] : []),
    bodyLine,
  ].join('\n')
}

/**
 * Renders one group's emails as a prompt section.
 *
 * `partOf` marks a group too large for a single request, so the model is told
 * it is seeing a slice of a longer history rather than the whole relationship -
 * without it, it would read a mid-history slice as a subscription that started
 * and ended inside that window.
 */
function renderSenderSection(
  group: SenderGroup,
  emails: EmailData[],
  partOf?: { part: number; total: number },
  // EMAIL n numbering runs across the whole unit, not the section. A batched
  // tail unit holds several sections, and restarting at 1 in each would give
  // the model several different emails all labelled EMAIL 1 to cite.
  indexOffset = 0,
): string {
  const slice = partOf ? ` - PART ${partOf.part} OF ${partOf.total}, DATE-ORDERED SLICE` : ''

  const header = group.multiMerchant
    ? `=== PAYMENT PROCESSOR: ${group.domain} (${emails.length} emails${slice}) ===
NOTE: this sender is a payment processor, NOT the service being paid for. Each
email here may be for a DIFFERENT merchant - read the merchant out of the body
and never merge two emails just because they share this sender.`
    : `=== SENDER DOMAIN: ${group.domain} (${emails.length} emails${slice}) ===`

  return `${header}
${emails.map((email, i) => renderEmail(email, indexOffset + i)).join('\n\n')}`
}

function unitFrom(label: string, text: string, emails: EmailData[]): AnalysisUnit {
  return { label, text, emailCount: emails.length, estimatedTokens: estimateTokens(text), emails }
}

/**
 * Splits one sender's emails into date-ordered slices that each fit the budget.
 *
 * The old packing had no answer here: a group too large to fit alone was sent
 * anyway and dropped whole when it failed. Slicing chronologically keeps each
 * plan's receipts adjacent, and consolidateSubscriptionPeriods stitches the
 * resulting timelines back together downstream.
 */
function splitOversizedGroup(group: SenderGroup, budget: number): AnalysisUnit[] {
  const slices: EmailData[][] = [group.emails]
  const finished: EmailData[][] = []

  while (slices.length > 0) {
    const slice = slices.shift()!
    const fits = estimateTokens(renderSenderSection(group, slice)) <= budget

    if (fits || slice.length < 2) {
      finished.push(slice)
      continue
    }

    const mid = Math.ceil(slice.length / 2)
    slices.unshift(slice.slice(0, mid), slice.slice(mid))
  }

  return finished.map((slice, index) => {
    const partOf = { part: index + 1, total: finished.length }
    return unitFrom(
      `${group.domain} (${partOf.part}/${partOf.total})`,
      renderSenderSection(group, slice, finished.length > 1 ? partOf : undefined),
      slice,
    )
  })
}

/**
 * Turns sender groups into the units that will each become one LLM call.
 *
 * One call per sender is the default: it keeps the context focused on a single
 * service, gives that service the whole output budget, and confines a failure
 * to one vendor instead of everything packed alongside it. Only the long tail
 * of one-off senders is batched, purely to avoid paying the system prompt over
 * and over for a single short email.
 */
export function buildAnalysisUnits(groups: SenderGroup[]): AnalysisUnit[] {
  const budget =
    EMAIL_DISCOVERY_CONFIG.batch.maxInputTokensPerChunk -
    estimateTokens(BATCH_ANALYSIS_SYSTEM_PROMPT)

  const units: AnalysisUnit[] = []
  let tail: { text: string; emails: EmailData[]; tokens: number; domains: string[] } | null = null

  const flushTail = () => {
    if (!tail) return
    units.push(unitFrom(`tail: ${tail.domains.join(', ')}`, tail.text, tail.emails))
    tail = null
  }

  for (const group of groups) {
    const standalone = renderSenderSection(group, group.emails)
    const tokens = estimateTokens(standalone)

    if (tokens > budget) {
      flushTail()
      units.push(...splitOversizedGroup(group, budget))
      continue
    }

    if (tokens > TAIL_SECTION_MAX_TOKENS) {
      units.push(unitFrom(group.domain, standalone, group.emails))
      continue
    }

    if (tail && tail.tokens + tokens > TAIL_BATCH_MAX_TOKENS) flushTail()

    if (!tail) {
      tail = { text: standalone, emails: [...group.emails], tokens, domains: [group.domain] }
      continue
    }

    // Continue the unit's EMAIL numbering where the previous section left off.
    tail.text += `\n\n${renderSenderSection(group, group.emails, undefined, tail.emails.length)}`
    tail.emails.push(...group.emails)
    tail.tokens += tokens
    tail.domains.push(group.domain)
  }

  flushTail()

  return units
}

function calculateTimeout(estimatedTokens: number): number {
  const dynamicTimeout = API_TIMEOUT_MS + (estimatedTokens / 1_000) * TIMEOUT_PER_1K_TOKENS_MS
  return Math.min(Math.round(dynamicTimeout), MAX_API_TIMEOUT_MS)
}

/**
 * Recovers the completed array elements from a JSON response that was cut off
 * mid-generation, by truncating to the last closed subscription object and
 * re-closing the array and root object.
 */
function repairTruncatedSubscriptionsJson(text: string): string | null {
  let inString = false
  let escaped = false
  let depth = 0
  let lastElementEnd = -1

  for (let i = 0; i < text.length; i++) {
    const char = text[i]

    if (escaped) {
      escaped = false
      continue
    }

    if (inString) {
      if (char === '\\') escaped = true
      else if (char === '"') inString = false
      continue
    }

    if (char === '"') {
      inString = true
    } else if (char === '{' || char === '[') {
      depth++
    } else if (char === '}' || char === ']') {
      depth--
      // Root object is depth 1, the charges array depth 2, so an element
      // object closing brings us back to depth 2.
      if (char === '}' && depth === 2) lastElementEnd = i
    }
  }

  if (lastElementEnd === -1) return null

  return `${text.slice(0, lastElementEnd + 1)}]}`
}

/**
 * Runs one unit through the model, retrying when the response comes back
 * unparseable. A mid-stream provider cutoff yields valid-but-truncated JSON;
 * retrying gets the full set, whereas salvaging the partial silently drops
 * subscriptions. Salvage is the last resort, only once retries are exhausted.
 */
const SalvageSchema = ChargeExtractionResultSchema.partial({ events: true })

async function generateUnitAnalysis(
  unit: AnalysisUnit,
  model: Parameters<typeof generateObject>[0]['model'],
  settings: GenerationSettings,
): Promise<{ charges: RawCharge[]; events: RawLifecycleEvent[]; usage: TokenUsage }> {
  const system = BATCH_ANALYSIS_SYSTEM_PROMPT
  const timeout = calculateTimeout(unit.estimatedTokens)
  const usage: TokenUsage = { inputTokens: 0, outputTokens: 0 }

  let lastUnparseableText: string | undefined

  for (let attempt = 1; attempt <= MAX_GENERATION_ATTEMPTS; attempt++) {
    try {
      const result = await withTimeout(
        generateObject({
          model,
          schema: ChargeExtractionResultSchema,
          system,
          prompt: unit.text,
          temperature: settings.temperature,
          seed: GENERATION_SEED,
          maxOutputTokens: settings.maxOutputTokens,
          providerOptions: {
            anthropic: { thinking: { type: 'disabled' } },
            google: { thinkingConfig: { thinkingBudget: 0 } },
            openrouter: { reasoning: settings.openrouterReasoning },
          },
        }),
        timeout,
        `unit analysis (${unit.emailCount} emails, ~${unit.estimatedTokens} tokens)`,
      )

      usage.inputTokens += result.usage?.inputTokens || 0
      usage.outputTokens += result.usage?.outputTokens || 0

      return { charges: result.object.charges, events: result.object.events ?? [], usage }
    } catch (error) {
      if (!NoObjectGeneratedError.isInstance(error)) throw error

      usage.inputTokens += error.usage?.inputTokens || 0
      usage.outputTokens += error.usage?.outputTokens || 0
      lastUnparseableText = error.text ?? lastUnparseableText
    }
  }

  const repaired = lastUnparseableText
    ? repairTruncatedSubscriptionsJson(lastUnparseableText)
    : null

  if (!repaired) {
    throw new Error(
      `Unit ${unit.label} produced unparseable output on all ${MAX_GENERATION_ATTEMPTS} attempts`,
    )
  }

  let salvaged: { charges: RawCharge[]; events: RawLifecycleEvent[] }
  try {
    // A response cut off inside `charges` never reached `events`, so the
    // salvage parse cannot demand them.
    const parsed = SalvageSchema.parse(JSON.parse(repaired))
    salvaged = { charges: parsed.charges, events: parsed.events ?? [] }
  } catch (error) {
    throw new Error(
      `Unit ${unit.label} salvage failed: ${error instanceof Error ? error.message : 'unknown error'}`,
    )
  }

  return { ...salvaged, usage }
}

/**
 * One unit through Stage A on the default model, exactly as a scan sends it.
 * For the live extraction eval (discovery-eval.test.ts); scans use runUnit.
 */
export async function extractUnit(unit: AnalysisUnit) {
  return generateUnitAnalysis(unit, getDefaultModel(), DEFAULT_MODEL_SETTINGS)
}

/** A unit whose analysis could not be recovered, so its emails yielded nothing. */
export interface FailedUnit {
  label: string
  emailCount: number
  /** Sending domains of the emails that went unread, for telling the user. */
  senders: string[]
  error: string
  /**
   * A rate limit, an overloaded provider or a timeout: worth another attempt
   * later. Unparseable output is not - it already had its retries.
   */
  transient: boolean
}

export function isTransientFailure(error: unknown): boolean {
  if (RetryError.isInstance(error)) return true
  if (APICallError.isInstance(error)) return error.isRetryable
  return error instanceof Error && error.message.startsWith('Timeout after')
}

interface BatchAnalysisResult {
  subscriptions: DiscoveredSubscription[]
  /** Every merchant group's outcome, drops included, for telemetry and review. */
  verdicts: ClassificationVerdict[]
  /** Charges the model reported, before the recurrence decision. */
  chargeCount: number
  /** Analysis units sent to the model. Only comparable to failedUnits.length. */
  unitCount: number
  /** Senders whose analysis could not be recovered, so their emails yielded nothing. */
  failedUnits: FailedUnit[]
  /**
   * Recurring subscriptions the normalizer then threw out - an unusable name, an
   * absurd price, an unparseable date. Counted because the classifier already
   * called these real, so a rejection here is a loss the verdicts do not show.
   */
  rejectedCount: number
  /** Charges discarded as balance top-ups rather than subscription payments. */
  creditPurchases: number
  totalUsage: TokenUsage
  /** Absent when the pre-filter did not run. */
  prefilter?: PrefilterReport
  /** Emails set aside by exclusionFor before analysis, per reason. */
  excluded: Partial<Record<EmailExclusion, number>>
  /** Charges dropped because no email of their unit prints their amount. */
  ungroundedAmounts: number
  /** Charges whose citation was moved to the email that prints their amount. */
  recitedCharges: number
  /** Charges dated more than two months from their email. Telemetry only. */
  farDatedCharges: number
  /** Lifecycle events (cancellations, expiries, trials) read across the scan. */
  eventCount: number
}

/**
 * A unit's outcome, kept per-unit rather than flattened so a group can be
 * re-examined and have its own results replaced.
 */
interface UnitOutcome {
  unit: AnalysisUnit
  charges: SourcedCharge[]
  events: LifecycleEvent[]
  ungroundedAmounts: number
  recitedCharges: number
  farDatedCharges: number
  failure?: FailedUnit
}

async function runUnit(
  unit: AnalysisUnit,
  model: Parameters<typeof generateObject>[0]['model'],
  settings: GenerationSettings,
  totalUsage: TokenUsage,
): Promise<UnitOutcome> {
  try {
    const { usage, ...extraction } = await generateUnitAnalysis(unit, model, settings)

    totalUsage.inputTokens += usage.inputTokens
    totalUsage.outputTokens += usage.outputTokens

    return { unit, ...sourceUnit(extraction, unit.emails) }
  } catch (error) {
    // One unit is one sender, so a failure here costs that vendor and nothing
    // else. The caller is told which, rather than the scan quietly shrinking.
    const message = error instanceof Error ? error.message : 'unknown error'
    // A transient failure gets recovery passes, so it is only an error if it
    // survives them - reported once the passes are done, not here.
    if (isTransientFailure(error)) {
      console.warn(`[Email Analysis] Unit ${unit.label} failed transiently, will retry: ${message}`)
    } else {
      console.error(`[Email Analysis] Unit ${unit.label} failed:`, error)
    }

    return {
      unit,
      charges: [],
      events: [],
      ungroundedAmounts: 0,
      recitedCharges: 0,
      farDatedCharges: 0,
      failure: {
        label: unit.label,
        emailCount: unit.emailCount,
        senders: [...new Set(unit.emails.map((email) => extractSenderDomain(email.from)))],
        error: message,
        transient: isTransientFailure(error),
      },
    }
  }
}

/** Counts only - never anything read from an email. */
function logPrefilter(report: PrefilterReport, emailCount: number): void {
  const { analysisModel } = EMAIL_DISCOVERY_CONFIG
  const savedCost = (report.llmTokensSaved / 1_000_000) * analysisModel.inputCostPerMillion
  const kinds = Object.entries(report.byKind)
    .map(([kind, count]) => `${kind}=${count}`)
    .join(' ')
  const loss =
    report.mode === 'shadow'
      ? ` | would lose ${report.lostSubscriptions ?? 0} subs (${report.lostCharges ?? 0} charges)`
      : ''

  console.log(
    `[Prefilter] ${report.mode} | ${emailCount} emails: ${report.rejected} rejected, ${report.hardKept} hard-kept, ${report.errored} errored | ${kinds}` +
      ` | Jev ${report.inputTokens} tokens ($${report.costUsd.toFixed(4)})` +
      ` | ${analysisModel.modelName} ~${report.llmTokensSaved} tokens ${report.mode === 'enforce' ? 'saved' : 'saveable'} ($${savedCost.toFixed(4)})` +
      loss,
  )
}

export async function analyzeEmailsBatch(
  emails: EmailData[],
  config?: AnalysisConfig,
): Promise<BatchAnalysisResult> {
  const empty: BatchAnalysisResult = {
    subscriptions: [],
    verdicts: [],
    chargeCount: 0,
    unitCount: 0,
    failedUnits: [],
    rejectedCount: 0,
    creditPurchases: 0,
    totalUsage: { inputTokens: 0, outputTokens: 0 },
    excluded: {},
    ungroundedAmounts: 0,
    recitedCharges: 0,
    farDatedCharges: 0,
    eventCount: 0,
  }

  const excluded: Partial<Record<EmailExclusion, number>> = {}
  emails = emails.filter((email) => {
    const reason = exclusionFor(email)
    if (!reason) return true
    excluded[reason] = (excluded[reason] ?? 0) + 1
    return false
  })
  empty.excluded = excluded

  if (emails.length === 0) return empty

  const mode = resolvePrefilterMode(prefilterMode(), Boolean(config?.byokConfig))
  const filter =
    mode === 'off'
      ? null
      : await prefilterEmails(emails, {
          senderDomain: extractSenderDomain,
          maxBodyChars: Math.floor(
            EMAIL_DISCOVERY_CONFIG.prefilter.maxBodyTokens * CHARS_PER_TOKEN,
          ),
        })

  const report: PrefilterReport | undefined =
    filter && mode !== 'off'
      ? {
          mode,
          rejected: filter.rejected.size,
          byKind: filter.byKind,
          hardKept: filter.hardKept,
          errored: filter.errored,
          inputTokens: filter.inputTokens,
          costUsd: filter.costUsd,
          llmTokensSaved: [...filter.rejected].reduce(
            (sum, email) => sum + estimateTokens(renderEmail(email, 0)),
            0,
          ),
        }
      : undefined

  const toAnalyze = filter && mode === 'enforce' ? filter.kept : emails

  const units = buildAnalysisUnits(groupEmailsBySender(toAnalyze))
  if (units.length === 0) {
    if (report) logPrefilter(report, emails.length)
    return { ...empty, prefilter: report }
  }

  const totalUsage: TokenUsage = { inputTokens: 0, outputTokens: 0 }

  const model = config?.byokConfig ? createModel(config.byokConfig) : getDefaultModel()

  const settings = config?.byokConfig ? BYOK_SETTINGS : DEFAULT_MODEL_SETTINGS

  const outcomes = await mapWithConcurrency(units, MAX_CONCURRENT_ANALYSES, (unit) =>
    runUnit(unit, model, settings, totalUsage),
  )

  for (const [pass, delay] of RECOVERY_PASS_DELAYS_MS.entries()) {
    const retryable = outcomes.flatMap((o, i) => (o.failure?.transient ? [i] : []))
    if (retryable.length === 0) break

    console.log(
      `[Email Analysis] Recovery pass ${pass + 1}: retrying ${retryable.length} unit(s) in ${delay / 1000}s`,
    )
    await sleep(delay)

    const retried = await mapWithConcurrency(retryable, RECOVERY_CONCURRENCY, (i) =>
      runUnit(outcomes[i].unit, model, settings, totalUsage),
    )
    retryable.forEach((i, k) => (outcomes[i] = retried[k]))
  }

  for (const { failure } of outcomes) {
    if (failure?.transient) {
      console.error(
        `[Email Analysis] Unit ${failure.label} still failing after recovery passes, ${failure.emailCount} emails unread: ${failure.error}`,
      )
    }
  }

  const sourced = outcomes.flatMap((o) => o.charges)
  const charges = sourced.map((s) => s.charge)
  const events = outcomes.flatMap((o) => o.events)
  const sum = (pick: (o: UnitOutcome) => number) => outcomes.reduce((n, o) => n + pick(o), 0)

  // Classified once over the whole scan rather than per unit. A merchant's
  // history can arrive split across units - an oversized sender sliced by date,
  // or receipts reaching us both directly and through a payment processor - and
  // only the full set shows the cadence that says whether it recurs at all.
  const { subscriptions, verdicts, creditPurchases, rejectedCount } = decideSubscriptions(
    charges,
    events,
  )

  if (report && mode === 'shadow' && filter) {
    const keptKeys = verdicts.filter((v) => v.outcome === 'recurring').map((v) => v.merchant_key)
    Object.assign(report, measurePrefilterLoss(keptKeys, sourced, filter.rejected))
  }

  if (report) logPrefilter(report, emails.length)

  return {
    subscriptions,
    verdicts,
    chargeCount: charges.length,
    unitCount: units.length,
    failedUnits: outcomes.flatMap((o) => (o.failure ? [o.failure] : [])),
    rejectedCount,
    creditPurchases,
    totalUsage,
    prefilter: report,
    excluded,
    ungroundedAmounts: sum((o) => o.ungroundedAmounts),
    recitedCharges: sum((o) => o.recitedCharges),
    farDatedCharges: sum((o) => o.farDatedCharges),
    eventCount: events.length,
  }
}
