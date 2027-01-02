'use client'

import { ServiceLogo } from '@/components/shared/ServiceLogo'
import type { MergedSubscriptionResponse } from '@/lib/types/subscriptions'
import { cn, toMonthlyCost } from '@/lib/utils'
import { packBubbles, type BubbleLayout } from '@/lib/utils/bubble-pack'
import { formatCurrencyAmount } from '@/lib/utils/currency'
import { periodLabel } from '@/lib/utils/period'
import * as React from 'react'

// Layout units: a cluster is drawn at 1 unit = 1px and only ever scaled down to fit.
const DEFAULT_MAX_RADIUS = 110
// Only a safety net for near-free entries so they stay clickable; at the default max radius it
// never touches a bubble costing more than ~4% of the most expensive one.
const MIN_RADIUS = 22
const GAP = 6
// Below this container width a lone cluster grows downwards instead of sideways.
const NARROW_WIDTH = 520

export interface BubbleGroup {
  key: string
  items: MergedSubscriptionResponse[]
}

function bubbleKey(merged: MergedSubscriptionResponse, index: number) {
  return `${merged.name}-${merged.subscriptions[0]?.id ?? index}`
}

function monthlyOf(merged: MergedSubscriptionResponse) {
  return Math.max(toMonthlyCost(merged.price || 0, merged.period), 0)
}

function useContainerWidth<T extends HTMLElement>() {
  const ref = React.useRef<T>(null)
  const [width, setWidth] = React.useState<number | null>(null)

  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, width] as const
}

interface Cluster {
  key: string
  maxRadius: number
  layout: BubbleLayout
  byKey: Map<string, MergedSubscriptionResponse>
}

/**
 * Packs one cluster. Radii are scaled against `largest` - the most expensive subscription
 * across every cluster - so bubbles in different groups stay comparable.
 */
function buildCluster(
  key: string,
  items: MergedSubscriptionResponse[],
  largest: number,
  aspect: number,
  maxRadius: number,
): Cluster {
  const keyed = items.map((merged, i) => ({ id: bubbleKey(merged, i), merged }))
  const radii = keyed.map(({ id, merged }) => ({
    id,
    // Bubble area is proportional to the monthly amount: twice the cost, twice the area.
    r:
      largest > 0
        ? Math.max(MIN_RADIUS, Math.sqrt(monthlyOf(merged) / largest) * maxRadius)
        : MIN_RADIUS,
  }))
  return {
    key,
    maxRadius,
    layout: packBubbles(radii, { gap: GAP, aspect }),
    byKey: new Map(keyed.map((k) => [k.id, k.merged])),
  }
}

function BubbleCluster({
  cluster,
  onBubbleClick,
}: {
  cluster: Cluster
  onBubbleClick?: (merged: MergedSubscriptionResponse) => void
}) {
  const { width, height, bubbles } = cluster.layout
  if (width <= 0) return null

  return (
    <div
      className="relative w-full"
      style={{
        maxWidth: width,
        aspectRatio: `${width} / ${height}`,
        containerType: 'inline-size',
      }}
    >
      {bubbles.map((bubble) => {
        const merged = cluster.byKey.get(bubble.id)
        if (!merged) return null
        const price = formatCurrencyAmount(merged.price || 0, merged.currency)
        const period = periodLabel(merged.period)
        const isLargest = bubble.r >= cluster.maxRadius
        // Sizes are written in container units so text and logos shrink with the cluster.
        const unit = (value: number) => `${(value / width) * 100}cqw`
        // Largest font at which the price still fits across ~85% of the bubble.
        const label = `${price}${period}`
        const fontSize = Math.min(bubble.r * 0.26, (bubble.r * 1.7) / (label.length * 0.58))

        return (
          <button
            key={bubble.id}
            type="button"
            onClick={() => onBubbleClick?.(merged)}
            aria-label={`View details for ${merged.name}, ${price}${period}`}
            title={merged.name}
            className={cn(
              'absolute flex flex-col items-center justify-center rounded-full border border-neutral-200/70 dark:border-neutral-800',
              'bg-white dark:bg-neutral-900 transition-transform duration-200 hover:scale-105 hover:z-10 hover:cursor-pointer',
              'outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:z-10 fade-on-mount',
              isLargest
                ? 'shadow-[0_10px_40px_-6px_rgba(0,0,0,0.25)] dark:shadow-[0_10px_40px_-6px_rgba(0,0,0,0.8)]'
                : 'shadow-[0_4px_16px_-4px_rgba(0,0,0,0.15)] dark:shadow-[0_4px_16px_-4px_rgba(0,0,0,0.6)]',
            )}
            style={{
              left: `${((bubble.x - bubble.r) / width) * 100}%`,
              top: `${((bubble.y - bubble.r) / height) * 100}%`,
              width: `${((bubble.r * 2) / width) * 100}%`,
              height: `${((bubble.r * 2) / height) * 100}%`,
              gap: unit(bubble.r * 0.12),
            }}
          >
            <span
              className="flex items-center justify-center overflow-hidden rounded-[22%]"
              style={{ width: unit(bubble.r * 0.7), height: unit(bubble.r * 0.7) }}
            >
              <ServiceLogo
                name={merged.name}
                serviceUrl={merged.serviceUrl || ''}
                size={bubble.r > 60 ? 96 : 64}
                className="size-full rounded-[22%]"
              />
            </span>
            <span
              className="font-medium leading-none whitespace-nowrap text-foreground"
              style={{ fontSize: unit(fontSize) }}
            >
              {price}
              <span className="text-muted-foreground font-normal">{period}</span>
            </span>
          </button>
        )
      })}
    </div>
  )
}

interface SubscriptionBubblesProps {
  items: MergedSubscriptionResponse[]
  /** When given, each group is packed into its own labelled cluster. */
  groups?: BubbleGroup[]
  onBubbleClick?: (merged: MergedSubscriptionResponse) => void
  className?: string
  /** Radius of the most expensive bubble, in px. */
  maxRadius?: number
}

export function SubscriptionBubbles({
  items,
  groups,
  onBubbleClick,
  className,
  maxRadius = DEFAULT_MAX_RADIUS,
}: SubscriptionBubblesProps) {
  const [containerRef, containerWidth] = useContainerWidth<HTMLDivElement>()
  const isNarrow = containerWidth !== null && containerWidth < NARROW_WIDTH

  const clusters = React.useMemo(() => {
    const all = groups ? groups.flatMap((g) => g.items) : items
    const largest = Math.max(...all.map(monthlyOf), 0)
    if (!groups) return [buildCluster('all', items, largest, isNarrow ? 0.9 : 1.8, maxRadius)]
    // Groups sit side by side, so each one packs into a roughly round cluster.
    return groups
      .filter((g) => g.items.length > 0)
      .map((g) => buildCluster(g.key, g.items, largest, 1.2, maxRadius))
  }, [items, groups, isNarrow, maxRadius])

  if (!groups) {
    return (
      <div ref={containerRef} className={cn('w-full flex justify-center py-2', className)}>
        <BubbleCluster cluster={clusters[0]} onBubbleClick={onBubbleClick} />
      </div>
    )
  }

  return (
    <div
      ref={containerRef}
      className={cn('w-full flex flex-wrap justify-center items-start gap-3 py-2', className)}
    >
      {clusters.map((cluster) => (
        <div
          key={cluster.key}
          className="flex flex-col items-center gap-2 rounded-3xl border border-dashed border-neutral-300 dark:border-neutral-700 bg-neutral-100/50 dark:bg-neutral-900/40 p-3 max-w-full"
          // Padding (2 x 12px) plus the cluster's natural width, capped by the row.
          style={{ width: cluster.layout.width + 24 }}
        >
          <div className="flex w-full items-center justify-between gap-2 px-1 text-xs">
            <span className="font-medium text-muted-foreground truncate">{cluster.key}</span>
            <span className="text-muted-foreground/70 shrink-0">{cluster.byKey.size}</span>
          </div>
          <BubbleCluster cluster={cluster} onBubbleClick={onBubbleClick} />
        </div>
      ))}
    </div>
  )
}
