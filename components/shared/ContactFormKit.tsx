'use client'

import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import { useState, type ReactNode } from 'react'
import { toast } from 'sonner'

/**
 * Posts a contact form to `endpoint`, toasts the outcome, and on success calls
 * `onSent` (to clear the form) and returns to `homeHref` two seconds later.
 */
export function useContactSubmit(endpoint: string, homeHref: string) {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)

  const submit = async (payload: object, onSent: () => void) => {
    setIsSubmitting(true)
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Failed to send message')
      }

      toast.success("Message sent successfully! We'll get back to you soon.")
      onSent()
      setTimeout(() => router.push(homeHref), 2000)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to send message')
    } finally {
      setIsSubmitting(false)
    }
  }

  return { isSubmitting, submit }
}

export function ContactField({
  id,
  label,
  children,
}: {
  id: string
  label: string
  children: ReactNode
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1"
      >
        {label}
      </label>
      {children}
    </div>
  )
}

export function ContactFormActions({
  cancelHref,
  isSubmitting,
  canSubmit,
}: {
  cancelHref: string
  isSubmitting: boolean
  canSubmit: boolean
}) {
  const router = useRouter()
  return (
    <div className="flex gap-2 justify-end">
      <Button
        type="button"
        variant="outline"
        onClick={() => router.push(cancelHref)}
        disabled={isSubmitting}
      >
        Cancel
      </Button>
      <Button type="submit" disabled={isSubmitting || !canSubmit}>
        {isSubmitting ? 'Sending...' : 'Send Message'}
      </Button>
    </div>
  )
}
