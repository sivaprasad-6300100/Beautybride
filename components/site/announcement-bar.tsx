'use client'

import Link from 'next/link'
import { useState } from 'react'
import { X } from 'lucide-react'

export function AnnouncementBar() {
  const [open, setOpen] = useState(true)
  if (!open) return null

  return (
    <div className="relative bg-primary text-primary-foreground">
      <div className="container-lux flex items-center justify-center py-2.5 pr-10 text-center text-sm">
        <p>
          Wedding season offer: 12% off The Beautybride Signature with code{' '}
          <span className="font-mono font-medium text-gold">EARLYBRIDE</span>.{' '}
          <Link href="/book?offer=EARLYBRIDE" className="underline underline-offset-4 hover:text-gold">
            Book now
          </Link>
        </p>
      </div>
      <button
        type="button"
        onClick={() => setOpen(false)}
        aria-label="Close announcement"
        className="absolute top-1/2 right-3 -translate-y-1/2 rounded-full p-1 hover:text-gold"
      >
        <X className="size-4" aria-hidden />
      </button>
    </div>
  )
}