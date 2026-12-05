'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { toast } from 'sonner'
import { Reveal } from '@/components/motion/reveal'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const offers = [
  { code: 'EARLYBRIDE', title: '12% off Signature', detail: 'For weddings booked 6+ months ahead' },
  { code: 'FAMILY5', title: 'Fifth family look free', detail: 'With any Grand Celebration booking' },
]

export function SpecialOffers() {
  const [copied, setCopied] = useState<string | null>(null)

  const copy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(code)
      toast.success(`Code ${code} copied`)
      setTimeout(() => setCopied(null), 2000)
    } catch {
      toast.error('Could not copy. Please note the code manually.')
    }
  }

  return (
    <section className="container-lux py-20 md:py-28" aria-labelledby="offers-title">
      <Reveal>
        <div className="grid overflow-hidden rounded-[2rem] bg-card shadow-soft lg:grid-cols-2">
          <div className="relative min-h-72 lg:min-h-full">
            <Image src="/images/gallery-3.png" alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="flex flex-col gap-8 p-8 md:p-14">
            <div className="flex flex-col gap-4">
              <p className="eyebrow text-gold">Season Privileges</p>
              <h2 id="offers-title" className="text-4xl leading-tight text-balance text-primary md:text-5xl">
                Quiet indulgences for early brides.
              </h2>
              <p className="leading-relaxed text-muted-foreground">
                Apply these codes at checkout in the booking flow. Valid until 31 March 2027.
              </p>
            </div>
            <ul className="flex flex-col gap-4">
              {offers.map((o) => (
                <li key={o.code} className="flex items-center justify-between gap-4 rounded-2xl border border-dashed border-gold/60 bg-background p-5">
                  <div>
                    <p className="font-serif text-xl text-primary">{o.title}</p>
                    <p className="text-sm text-muted-foreground">{o.detail}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => copy(o.code)}
                    className="flex shrink-0 items-center gap-2 rounded-full bg-secondary px-4 py-2 font-mono text-xs font-medium tracking-wider text-primary transition-colors hover:bg-gold hover:text-gold-foreground"
                    aria-label={`Copy code ${o.code}`}
                  >
                    {copied === o.code ? <Check className="size-3.5" aria-hidden /> : <Copy className="size-3.5" aria-hidden />}
                    {o.code}
                  </button>
                </li>
              ))}
            </ul>
            <Link href="/book" className={cn(buttonVariants(), 'h-12 w-fit rounded-full px-8')}>
              Begin your booking
            </Link>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
