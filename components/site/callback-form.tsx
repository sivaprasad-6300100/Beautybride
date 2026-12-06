'use client'

import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import { toast } from 'sonner'
import { api } from '@/lib/api/services'

const inputClass =
  'h-11 w-full rounded-full border border-primary-foreground/25 bg-transparent px-5 text-sm placeholder:text-primary-foreground/50 focus:border-gold focus:outline-none'

export function CallbackForm() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [pending, setPending] = useState(false)

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) {
      toast.error('Please enter your name.')
      return
    }
    if (!/^[+\d\s-]{10,}$/.test(phone)) {
      toast.error('Please enter a valid phone number.')
      return
    }
    setPending(true)
    try {
      await api.sendEnquiry({
        name: name.trim(),
        phone,
        email: '',
        event_date: '',
        message: 'Callback request from website footer',
      })
      toast.success('Thank you. We will call you back soon.')
      setName('')
      setPhone('')
    } catch {
      toast.error('Something went wrong. Please try WhatsApp instead.')
    } finally {
      setPending(false)
    }
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-3" noValidate>
      <p className="eyebrow text-gold">Request a callback</p>
      <label htmlFor="callback-name" className="sr-only">
        Your name
      </label>
      <input
        id="callback-name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name"
        autoComplete="name"
        className={inputClass}
      />
      <label htmlFor="callback-phone" className="sr-only">
        Phone number
      </label>
      <input
        id="callback-phone"
        type="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="Phone number"
        autoComplete="tel"
        className={inputClass}
      />
      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-gold px-5 text-sm font-medium text-gold-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
      >
        {pending && <Loader2 className="size-4 animate-spin" aria-hidden />}
        Call me back
      </button>
    </form>
  )
}