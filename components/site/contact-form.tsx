'use client'

import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { api } from '@/lib/api/services'

type Errors = Partial<Record<'name' | 'email' | 'phone' | 'message', string>>

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({})
  const [pending, setPending] = useState(false)

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    const next: Errors = {}
    if (!data.name?.trim()) next.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(data.email ?? '')) next.email = 'Please enter a valid email.'
    if (!/^[+\d\s-]{10,}$/.test(data.phone ?? '')) next.phone = 'Please enter a valid phone number.'
    if ((data.message ?? '').trim().length < 10) next.message = 'Tell us a little more (10+ characters).'
    setErrors(next)
    if (Object.keys(next).length) return

    setPending(true)
    try {
      await api.sendEnquiry({ name: data.name, email: data.email, phone: data.phone, message: data.message, event_date: data.eventDate ?? '' })
      toast.success('Thank you. We will be in touch within 24 hours.')
      form.reset()
    } catch {
      toast.error('Something went wrong. Please try WhatsApp instead.')
    } finally {
      setPending(false)
    }
  }

  const field = (name: keyof Errors) => ({
    'aria-invalid': Boolean(errors[name]) || undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  })
  const err = (name: keyof Errors) =>
    errors[name] && (
      <p id={`${name}-error`} className="text-sm text-destructive">
        {errors[name]}
      </p>
    )

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-5 rounded-3xl bg-card p-8 shadow-soft md:p-10">
      <div className="grid gap-5 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="name">Full name</Label>
          <Input id="name" name="name" autoComplete="name" className="h-11" {...field('name')} />
          {err('name')}
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" name="phone" type="tel" autoComplete="tel" className="h-11" {...field('phone')} />
          {err('phone')}
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" autoComplete="email" className="h-11" {...field('email')} />
          {err('email')}
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="eventDate">Event date (optional)</Label>
          <Input id="eventDate" name="eventDate" type="date" className="h-11" />
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <Label htmlFor="message">How can we help?</Label>
        <Textarea id="message" name="message" rows={5} {...field('message')} />
        {err('message')}
      </div>
      <Button type="submit" disabled={pending} className="h-12 rounded-full">
        {pending && <Loader2 className="size-4 animate-spin" aria-hidden />}
        Send enquiry
      </Button>
    </form>
  )
}
