import { describe, expect, it } from 'vitest'
import { packBubbles } from './bubble-pack'

const items = Array.from({ length: 30 }, (_, i) => ({
  id: `sub-${i}`,
  r: 20 + ((i * 37) % 60),
}))

describe('packBubbles', () => {
  it('returns an empty layout for no items', () => {
    expect(packBubbles([])).toEqual({ bubbles: [], width: 0, height: 0 })
  })

  it('places a single bubble in a box of its own size', () => {
    const layout = packBubbles([{ id: 'a', r: 10 }])
    expect(layout.width).toBe(20)
    expect(layout.height).toBe(20)
    expect(layout.bubbles[0]).toMatchObject({ id: 'a', x: 10, y: 10 })
  })

  it('places every item exactly once', () => {
    const layout = packBubbles(items)
    expect(layout.bubbles.map((b) => b.id).sort()).toEqual(items.map((i) => i.id).sort())
  })

  it('never overlaps two bubbles and keeps the gap', () => {
    const gap = 4
    const { bubbles } = packBubbles(items, { gap })
    for (let i = 0; i < bubbles.length; i++) {
      for (let j = i + 1; j < bubbles.length; j++) {
        const a = bubbles[i]
        const b = bubbles[j]
        expect(Math.hypot(a.x - b.x, a.y - b.y)).toBeGreaterThanOrEqual(a.r + b.r + gap - 1e-6)
      }
    }
  })

  it('keeps every bubble inside the reported bounds', () => {
    const { bubbles, width, height } = packBubbles(items)
    for (const b of bubbles) {
      expect(b.x - b.r).toBeGreaterThanOrEqual(-1e-6)
      expect(b.y - b.r).toBeGreaterThanOrEqual(-1e-6)
      expect(b.x + b.r).toBeLessThanOrEqual(width + 1e-6)
      expect(b.y + b.r).toBeLessThanOrEqual(height + 1e-6)
    }
  })

  it('is deterministic regardless of input order', () => {
    const a = packBubbles(items)
    const b = packBubbles([...items].reverse())
    expect(b).toEqual(a)
  })

  it('spreads sideways when asked for a wide aspect', () => {
    const wide = packBubbles(items, { aspect: 2 })
    expect(wide.width / wide.height).toBeGreaterThan(1.2)
  })
})
