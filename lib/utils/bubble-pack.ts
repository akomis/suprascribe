export interface BubbleInput {
  id: string
  r: number
}

export interface PlacedBubble extends BubbleInput {
  /** Centre, measured from the layout's top-left corner. */
  x: number
  y: number
}

export interface BubbleLayout {
  bubbles: PlacedBubble[]
  width: number
  height: number
}

interface PackOptions {
  /** Space kept between neighbouring bubbles. */
  gap?: number
  /** Width-to-height ratio the cluster should grow towards (>1 spreads it sideways). */
  aspect?: number
}

const EPSILON = 1e-6
const SINGLE_TANGENT_ANGLES = 12

/**
 * Greedy circle packing: largest bubble in the middle, every next one at the free spot
 * touching one or two placed bubbles that sits closest to the centre. Deterministic for a
 * given input, so the layout does not reshuffle between renders.
 */
export function packBubbles(items: BubbleInput[], options: PackOptions = {}): BubbleLayout {
  const gap = options.gap ?? 4
  const aspect = options.aspect ?? 1
  const sorted = [...items].sort((a, b) => b.r - a.r || a.id.localeCompare(b.id))
  const placed: PlacedBubble[] = []

  const fits = (x: number, y: number, r: number) =>
    placed.every((p) => Math.hypot(p.x - x, p.y - y) >= p.r + r + gap - EPSILON)
  const score = (x: number, y: number) => (x / aspect) ** 2 + y ** 2

  for (const item of sorted) {
    const { r } = item
    if (placed.length === 0) {
      placed.push({ ...item, x: 0, y: 0 })
      continue
    }

    let best: { x: number; y: number; s: number } | null = null
    const consider = (x: number, y: number) => {
      const s = score(x, y)
      if (best && s >= best.s) return
      if (fits(x, y, r)) best = { x, y, s }
    }

    // Touching two placed bubbles: intersections of their "reach" circles.
    for (let i = 0; i < placed.length; i++) {
      const a = placed[i]
      const da = a.r + r + gap
      for (let j = i + 1; j < placed.length; j++) {
        const b = placed[j]
        const db = b.r + r + gap
        const dx = b.x - a.x
        const dy = b.y - a.y
        const d = Math.hypot(dx, dy)
        if (d < EPSILON || d > da + db || d < Math.abs(da - db)) continue
        const along = (da * da - db * db + d * d) / (2 * d)
        const h = Math.sqrt(Math.max(0, da * da - along * along))
        const mx = a.x + (dx * along) / d
        const my = a.y + (dy * along) / d
        consider(mx + (dy * h) / d, my - (dx * h) / d)
        consider(mx - (dy * h) / d, my + (dx * h) / d)
      }
    }

    // Touching a single bubble: only needed when no pair spot is free.
    if (!best) {
      for (const p of placed) {
        const reach = p.r + r + gap
        for (let k = 0; k < SINGLE_TANGENT_ANGLES; k++) {
          const angle = (2 * Math.PI * k) / SINGLE_TANGENT_ANGLES
          consider(p.x + reach * Math.cos(angle), p.y + reach * Math.sin(angle))
        }
      }
    }

    // Unreachable in practice (a free tangent spot always exists), kept as a safe fallback.
    const spot: { x: number; y: number } = best ?? {
      x: Math.max(...placed.map((p) => p.x + p.r)) + gap + r,
      y: 0,
    }
    placed.push({ ...item, x: spot.x, y: spot.y })
  }

  if (placed.length === 0) return { bubbles: [], width: 0, height: 0 }

  const minX = Math.min(...placed.map((p) => p.x - p.r))
  const minY = Math.min(...placed.map((p) => p.y - p.r))
  const maxX = Math.max(...placed.map((p) => p.x + p.r))
  const maxY = Math.max(...placed.map((p) => p.y + p.r))

  return {
    bubbles: placed.map((p) => ({ ...p, x: p.x - minX, y: p.y - minY })),
    width: maxX - minX,
    height: maxY - minY,
  }
}
