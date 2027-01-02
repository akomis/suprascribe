'use client'

import { useEffect, useState } from 'react'
import {
  ContactField,
  ContactFormActions,
  useContactSubmit,
} from '@/components/shared/ContactFormKit'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { toast } from 'sonner'

interface PublicContactFormProps {
  title: string
  description: string
}

export function PublicContactForm({ title, description }: PublicContactFormProps) {
  const { isSubmitting, submit } = useContactSubmit('/api/contact', '/')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })

  /**
   * `?subject=` and `?message=` prefill the form - `buildMissingLinkContactHref` sends people
   * here with both already written.
   *
   * Read from `window.location` in an effect rather than from the page's `searchParams` or
   * `useSearchParams`. Either of those makes the route dynamic, and Next.js streams a
   * dynamic page's metadata into the body instead of blocking on it, which put this page's
   * title, description and canonical outside `<head>` for crawlers that do not run JS.
   * Reading the query on the client keeps the route prerendered and the form in the static
   * HTML. It runs once on mount, before anyone can have typed.
   */
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const subject = params.get('subject') ?? ''
    const message = params.get('message') ?? ''
    if (!subject && !message) return
    setFormData((current) => ({ ...current, subject, message }))
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.subject.trim() ||
      !formData.message.trim()
    ) {
      toast.error('Please fill in all fields')
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      toast.error('Please enter a valid email address')
      return
    }

    await submit(formData, () => setFormData({ name: '', email: '', subject: '', message: '' }))
  }

  const isFormValid =
    formData.name.trim() &&
    formData.email.trim() &&
    formData.subject.trim() &&
    formData.message.trim()

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <ContactField id="name" label="Name">
            <Input
              id="name"
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Your name"
              disabled={isSubmitting}
              className="w-full bg-white dark:bg-neutral-950"
            />
          </ContactField>

          <ContactField id="email" label="Email">
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="your.email@example.com"
              disabled={isSubmitting}
              className="w-full bg-white dark:bg-neutral-950"
            />
          </ContactField>

          <ContactField id="subject" label="Subject">
            <Input
              id="subject"
              type="text"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              placeholder="What would you like to discuss?"
              disabled={isSubmitting}
              className="w-full bg-white dark:bg-neutral-950"
            />
          </ContactField>

          <ContactField id="message" label="Message">
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder="Tell us what's on your mind..."
              disabled={isSubmitting}
              className="w-full min-h-[200px]"
            />
          </ContactField>

          <ContactFormActions
            cancelHref="/"
            isSubmitting={isSubmitting}
            canSubmit={Boolean(isFormValid)}
          />
        </form>
      </CardContent>
    </Card>
  )
}
