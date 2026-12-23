'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Camera as Instagram, Mail, MapPin, Phone } from 'lucide-react'
import { toast } from 'sonner'
import { Logo } from '@/components/brand/logo'
import { BRAND } from '@/lib/mock-data'
import { CallbackForm } from '@/components/site/callback-form'


const columns = [
  {
    title: 'Services',
    links: [
      { href: '/services/makeup', label: 'Bridal Makeup' },
      { href: '/services/hairstyle', label: 'Hairstyling' },
      { href: '/services/saree-draping', label: 'Saree Draping' },
      { href: '/packages', label: 'Bridal Packages' },
      { href: '/pricing', label: 'Pricing' },
    ],
  },
  {
    title: 'Studio',
    links: [
      { href: '/about', label: 'Our Story' },
      { href: '/artists', label: 'Artists' },
      { href: '/gallery', label: 'Portfolio' },
      { href: '/blog', label: 'Bridal Guide' },
      { href: '/contact', label: 'Contact' },
    ],
  },
  {
    title: 'Clients',
    links: [
      { href: '/book', label: 'Book Appointment' },
      { href: '/login', label: 'Client Login' },
      { href: '/dashboard/customer', label: 'My Dashboard' },
    ],
  },
]

export function SiteFooter() {
  const [email, setEmail] = useState('')

  const onSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      toast.error('Please enter a valid email address.')
      return
    }
    toast.success('You’re on the list. Expect quiet, beautiful letters from us.')
    setEmail('')
  }

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container-lux grid gap-14 py-20 lg:grid-cols-12">
        <div className="flex min-w-0 flex-col gap-6 lg:col-span-4">
          <Logo tone="light" className="self-start" />
          <p className="max-w-sm leading-relaxed text-primary-foreground/70">
            A couture bridal beauty studio in Bengaluru. Makeup, hair and heritage draping for the
            moments you will remember for a lifetime.
          </p>
          <form onSubmit={onSubscribe} className="flex flex-col gap-3" noValidate>
            <label htmlFor="footer-email" className="eyebrow text-gold">
              The Bridal Letter
            </label>
            <div className="flex gap-2">
              <input
                id="footer-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email"
                className="h-11 min-w-0 flex-1 rounded-full border border-primary-foreground/25 bg-transparent px-5 text-sm placeholder:text-primary-foreground/50 focus:border-gold focus:outline-none"
              />
              <button
                type="submit"
                className="h-11 rounded-full bg-gold px-5 text-sm font-medium text-gold-foreground transition-opacity hover:opacity-90"
              >
                Subscribe
              </button>
            </div>
          </form>
          <CallbackForm />
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-5">
          {columns.map((col) => (
            <div key={col.title} className="flex flex-col gap-4">
              <h3 className="eyebrow font-sans text-gold">{col.title}</h3>
              <ul className="flex flex-col gap-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-primary-foreground/75 transition-colors hover:text-gold">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <address className="flex flex-col gap-4 text-sm not-italic text-primary-foreground/75 lg:col-span-3">
          <h3 className="eyebrow font-sans text-gold">Visit</h3>
          <p className="flex gap-3">
            <MapPin className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden /> {BRAND.address}
          </p>
          <a href={`tel:${BRAND.phone.replace(/\s/g, '')}`} className="flex gap-3 hover:text-gold">
            <Phone className="size-4 shrink-0 text-gold" aria-hidden /> {BRAND.phone}
          </a>
          <a href={`mailto:${BRAND.email}`} className="flex gap-3 hover:text-gold">
            <Mail className="size-4 shrink-0 text-gold" aria-hidden /> {BRAND.email}
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer" className="flex gap-3 hover:text-gold">
            <Instagram className="size-4 shrink-0 text-gold" aria-hidden /> {BRAND.instagram}
          </a>
          <p className="text-primary-foreground/60">{BRAND.hours}</p>
        </address>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="container-lux flex flex-col items-center justify-between gap-3 py-6 text-xs text-primary-foreground/55 sm:flex-row">
        <p>{`© ${new Date().getFullYear()} Beautybride. All rights reserved.`}</p>
          <nav aria-label="Legal" className="flex gap-5">
            <Link href="/privacy" className="hover:text-gold">Privacy</Link>
            <Link href="/terms" className="hover:text-gold">Terms</Link>
            <Link href="/cancellation" className="hover:text-gold">Cancellation</Link>
          </nav>
          <p className="font-serif text-sm italic text-primary-foreground/70">Crafted for brides, with care.</p>
        </div>
      </div>
    </footer>
  )
}
