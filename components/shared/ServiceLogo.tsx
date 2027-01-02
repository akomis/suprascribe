'use client'

import { ServiceLettermark } from '@/components/shared/ServiceLettermark'
import { Skeleton } from '@/components/ui/skeleton'
import { useLogo } from '@/lib/hooks/useLogo'
import { cn } from '@/lib/utils'
import Image from 'next/image'
import * as React from 'react'

/** Solid-black marks that vanish on a dark background, so they flip to white in dark mode. */
const INVERT_ON_DARK = new Set(['/logos/apple.svg'])

interface ServiceLogoProps {
  name: string
  serviceUrl?: string
  /** Pre-resolved logo URL. When provided, skips the useLogo fetch. */
  resolvedLogoUrl?: string | null
  size?: number
  /** Render at natural image dimensions, capped at size. For hero/decorative use. */
  naturalSize?: boolean
  className?: string
  /** Extra classes for the lettermark fallback only; overrides the sizing above. */
  fallbackClassName?: string
}

export function ServiceLogo({
  name,
  serviceUrl,
  resolvedLogoUrl,
  size = 24,
  naturalSize = false,
  className,
  fallbackClassName,
}: ServiceLogoProps) {
  const isPreResolved = resolvedLogoUrl !== undefined
  const fetched = useLogo(isPreResolved ? undefined : name, isPreResolved ? undefined : serviceUrl)

  const [preResolvedError, setPreResolvedError] = React.useState(false)
  const [preResolvedLoaded, setPreResolvedLoaded] = React.useState(false)

  React.useEffect(() => {
    setPreResolvedError(false)
    setPreResolvedLoaded(false)
  }, [resolvedLogoUrl])

  const src = isPreResolved ? (preResolvedError ? null : (resolvedLogoUrl ?? null)) : fetched.src
  const isLoading = isPreResolved
    ? Boolean(resolvedLogoUrl) && !preResolvedLoaded && !preResolvedError
    : fetched.isLoading
  const handleLoad = isPreResolved ? () => setPreResolvedLoaded(true) : fetched.onLoad
  const handleError = isPreResolved ? () => setPreResolvedError(true) : fetched.onError
  const invertOnDark = src !== null && INVERT_ON_DARK.has(src)

  // Callers that pass a className own the sizing; otherwise size the box inline.
  const boxStyle = className ? undefined : { width: size, height: size }

  if (src) {
    if (naturalSize) {
      // `width`/`height` are the cap, not the logo's real size - the style below keeps its
      // natural aspect ratio. They are set anyway so the browser reserves a box before the
      // image loads, which is what stops the row shifting as logos arrive (CLS).
      return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={`${name} logo`}
          loading="lazy"
          width={size}
          height={size}
          style={{ maxWidth: size, maxHeight: size, width: 'auto', height: 'auto' }}
          className={cn('object-contain', invertOnDark && 'dark:invert', className)}
          onLoad={handleLoad}
          onError={handleError}
        />
      )
    }

    return (
      <span
        className={cn('relative inline-flex items-center justify-center', className)}
        style={boxStyle}
      >
        {isLoading && <Skeleton className="absolute inset-0 size-full rounded" />}
        <Image
          src={src}
          alt={`${name} logo`}
          width={size}
          height={size}
          className={cn('h-full w-full object-contain transition-opacity', {
            'opacity-0': isLoading,
            'dark:invert': invertOnDark,
          })}
          unoptimized
          onLoad={handleLoad}
          onError={handleError}
        />
      </span>
    )
  }

  // No candidate to render yet: still resolving, so hold the space with a skeleton.
  if (isLoading) {
    return <Skeleton className={cn('rounded', className)} style={boxStyle} />
  }

  // Every candidate failed: stand in with the service's initials on a coloured tile.
  return (
    <ServiceLettermark
      name={name}
      className={cn('size-full', className, fallbackClassName)}
      style={boxStyle}
    />
  )
}
