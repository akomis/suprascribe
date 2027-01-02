import type { Database } from '@/lib/database.types'
import { MAX_TOTAL_DISCOVERIES } from '../utils/discovery-rate-limit'

export type TierType = Database['public']['Enums']['TIER_TYPE']
type FeatureTier = 'basic' | 'pro'

export const TIER = {
  BASIC: 'basic' as const,
  PRO: 'pro' as const,
} as const

export interface FeatureDefinition {
  key: string
  name: string
  description: string
  tier: FeatureTier
  enabled: boolean
  moreInfoLink?: { label: string; href: string }
}

export const Features = {
  manual_add: {
    key: 'manual_add',
    name: 'Manual Add',
    description: 'Add unlimited subscriptions manually',
    tier: TIER.BASIC,
    enabled: true,
  },
  basic_subscriptions: {
    key: 'basic_subscriptions',
    name: 'Subscription Management',
    description: 'Dashboard with totals and insights',
    tier: TIER.BASIC,
    enabled: true,
  },
  subscription_history: {
    key: 'subscription_history',
    name: 'Complete History',
    description: 'Complete subscription history & management',
    tier: TIER.BASIC,
    enabled: true,
  },
  adaptive_views: {
    key: 'adaptive_views',
    name: 'Adaptive Views',
    description: 'Switch between list, calendar and bubbles views',
    tier: TIER.BASIC,
    enabled: true,
  },
  search_sort_group: {
    key: 'search_sort_group',
    name: 'Search, Sort & Group',
    description: 'Search, sort and group subscriptions',
    tier: TIER.BASIC,
    enabled: true,
  },
  multiple_currency: {
    key: 'multiple_currency',
    name: 'Multiple Currency',
    description: 'Support for multiple currencies',
    tier: TIER.BASIC,
    enabled: true,
  },
  pwa_install: {
    key: 'pwa_install',
    name: 'Install as App',
    description: 'Install as a desktop or mobile app',
    tier: TIER.BASIC,
    enabled: true,
  },
  auto_discovery: {
    key: 'auto_discovery',
    name: 'Auto Discovery',
    description: `Discover active & past subscriptions automatically through Gmail, Outlook, iCloud or IMAP`,
    tier: TIER.PRO,
    enabled: true,
    moreInfoLink: {
      label: `${MAX_TOTAL_DISCOVERIES} discoveries included - Learn about discovery limits`,
      href: '/limits',
    },
  },
  quick_unsubscribe: {
    key: 'quick_unsubscribe',
    name: 'Quick Unsubscribe',
    description: 'Quickly unsubscribe by getting straight to the cancel page',
    tier: TIER.PRO,
    enabled: true,
  },
  renewal_reminders: {
    key: 'renewal_reminders',
    name: 'Renewal Reminders',
    description: 'Renewal email reminders before subscription billing',
    tier: TIER.PRO,
    enabled: true,
  },
  import_export: {
    key: 'import_export',
    name: 'Import & Export',
    description: 'Import from spreadsheets or other trackers, export to CSV',
    tier: TIER.PRO,
    enabled: true,
  },
  email_support: {
    key: 'email_support',
    name: 'Email Support',
    description: '24/7 Email support',
    tier: TIER.PRO,
    enabled: true,
  },
} as const

export type FeatureKey = keyof typeof Features

const Feature = Object.keys(Features).reduce(
  (acc, key) => {
    acc[key.toUpperCase() as Uppercase<FeatureKey>] = key as FeatureKey
    return acc
  },
  {} as Record<Uppercase<FeatureKey>, FeatureKey>,
)

export type Feature = (typeof Feature)[keyof typeof Feature]

const BASIC_FEATURES = Object.entries(Features)
  .filter(([_, feature]) => feature.tier === TIER.BASIC)
  .map(([key]) => key as FeatureKey)

const PRO_FEATURES = Object.entries(Features)
  .filter(([_, feature]) => feature.tier === TIER.PRO)
  .map(([key]) => key as FeatureKey)

export const TierFeatures: Record<TierType, FeatureKey[]> = {
  BASIC: BASIC_FEATURES,
  PRO: [...BASIC_FEATURES, ...PRO_FEATURES],
}

export const TierNames: Record<TierType, string> = {
  BASIC: 'Basic',
  PRO: 'PRO',
}

export function isFeatureEnabled(feature: FeatureKey): boolean {
  return Features[feature]?.enabled ?? false
}

export function hasFeatureAccess(
  userTier: TierType | null | undefined,
  feature: FeatureKey,
): boolean {
  if (!userTier) {
    return TierFeatures.BASIC.includes(feature)
  }

  return TierFeatures[userTier].includes(feature)
}

export function getRequiredTier(feature: FeatureKey): TierType | null {
  if (TierFeatures.BASIC.includes(feature)) {
    return 'BASIC'
  }

  if (TierFeatures.PRO.includes(feature)) {
    return 'PRO'
  }

  return null
}

function getFeaturesByTier(tier: FeatureTier): FeatureDefinition[] {
  return Object.values(Features).filter((feature) => feature.tier === tier)
}

export function getEnabledFeaturesByTier(tier: FeatureTier): FeatureDefinition[] {
  return getFeaturesByTier(tier).filter((feature) => feature.enabled)
}
