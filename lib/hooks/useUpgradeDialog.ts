'use client'

import * as React from 'react'

interface UpgradeDialogContextValue {
  /** @param location what prompted the upgrade, for PostHog attribution. */
  openUpgradeDialog: (location: string) => void
}

/**
 * Lives apart from `UpgradeDialogProvider` so callers of `useUpgradeDialog` (the
 * upgrade button, which the dialog itself renders via the pricing card) do not
 * import the dialog host and form an import cycle.
 */
export const UpgradeDialogContext = React.createContext<UpgradeDialogContextValue | undefined>(
  undefined,
)

export function useUpgradeDialog() {
  const context = React.useContext(UpgradeDialogContext)
  if (context === undefined) {
    throw new Error('useUpgradeDialog must be used within an UpgradeDialogProvider')
  }
  return context
}
