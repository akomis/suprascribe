'use client'

import {
  ContactField,
  ContactFormActions,
  useContactSubmit,
} from '@/components/shared/ContactFormKit'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { useState } from 'react'
import { toast } from 'sonner'

type CategoryType = 'feature_request' | 'bug_report' | 'question' | 'partnership' | 'other'

const CATEGORIES: Record<CategoryType, string> = {
  feature_request: 'Feature Request',
  bug_report: 'Bug Report',
  question: 'Question',
  partnership: 'Partnership',
  other: 'Other',
}

interface ContactFormProps {
  title: string
  description: string
  initialCategory?: string
  initialSubject?: string
  initialMessage?: string
}

export function ContactForm({
  title,
  description,
  initialCategory,
  initialSubject,
  initialMessage,
}: ContactFormProps) {
  const { isSubmitting, submit } = useContactSubmit('/api/contact/support', '/dashboard')
  const validCategories = Object.keys(CATEGORIES) as CategoryType[]
  const safeInitial = validCategories.includes(initialCategory as CategoryType)
    ? (initialCategory as CategoryType)
    : 'question'
  const [formData, setFormData] = useState({
    category: safeInitial,
    subject: initialSubject ?? '',
    message: initialMessage ?? '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.subject.trim() || !formData.message.trim()) {
      toast.error('Please fill in all fields')
      return
    }

    await submit(formData, () => setFormData({ category: 'question', subject: '', message: '' }))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <ContactField id="category" label="Category">
            <Select
              value={formData.category}
              onValueChange={(value) =>
                setFormData({ ...formData, category: value as CategoryType })
              }
              disabled={isSubmitting}
            >
              <SelectTrigger className="w-full bg-white dark:bg-neutral-950">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {Object.entries(CATEGORIES).map(([key, label]) => (
                  <SelectItem key={key} value={key}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </ContactField>

          <ContactField id="subject" label="Subject">
            <Input
              id="subject"
              type="text"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
              placeholder="What do you want to talk about?"
              disabled={isSubmitting}
              className="w-full bg-white dark:bg-neutral-950"
            />
          </ContactField>

          <ContactField id="message" label="Message">
            <Textarea
              id="message"
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              placeholder={`Please provide details about your ${formData.category.toLocaleLowerCase().replace('_', ' ')}`}
              disabled={isSubmitting}
              className="w-full min-h-[200px]"
            />
          </ContactField>

          <ContactFormActions
            cancelHref="/dashboard"
            isSubmitting={isSubmitting}
            canSubmit={Boolean(formData.subject.trim() && formData.message.trim())}
          />
        </form>
      </CardContent>
    </Card>
  )
}
