'use client'

import type { DiscoveredSubscription } from '@/lib/types/forms'
import { useSyncExternalStore } from 'react'

/**
 * Hands unlocked teaser results from whatever opened them to the review dialog
 * mounted at dashboard level. The review cannot live next to its trigger: the
 * trigger sits in the empty state and the add dialog, and committing the import
 * fills the list, which unmounts both mid-save.
 */
const EMPTY: DiscoveredSubscription[] = []
let current: DiscoveredSubscription[] = EMPTY
const listeners = new Set<() => void>()

function emit() {
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function openTeaserReview(subscriptions: DiscoveredSubscription[]) {
  current = subscriptions
  emit()
}

export function closeTeaserReview() {
  current = EMPTY
  emit()
}

export function useTeaserReview(): DiscoveredSubscription[] {
  return useSyncExternalStore(
    subscribe,
    () => current,
    () => EMPTY,
  )
}
