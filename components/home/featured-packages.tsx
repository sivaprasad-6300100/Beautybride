'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Check, ChevronDown } from 'lucide-react'
import { Stagger, StaggerItem } from '@/components/motion/reveal'
import { PackageCard } from '@/components/site/package-card'
import { SectionHeading } from '@/components/site/section-heading'
import { formatCurrency } from '@/lib/format'
import { packages } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

export function FeaturedPackages() {
  // phones and tablets: one row open at a time, the featured one first
  const [openId, setOpenId] = useState<string | null>(packages.find((p) => p.featured)?.id ?? null)

  return (
    <section className="bg-secondary/60 py-14 md:py-28" aria-labelledby="packages-title">
      <div className="container-lux">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Bridal Packages"
            title={<span id="packages-title">Curated for every celebration.</span>}
            description="Thoughtfully composed packages that bring makeup, hair and draping together under a single lead artist."
          />
          <Link href="/packages" className="group hidden items-center gap-2 text-sm font-medium text-primary md:inline-flex">
            Compare all packages
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>

        {/* phones and tablets: tap-to-open price menu */}
        <ul className="mx-auto mt-8 flex max-w-md flex-col gap-3 lg:hidden">
          {packages.map((p) => {
            const open = openId === p.id
            return (
              <li
                key={p.id}
                className={cn(
                  'overflow-hidden rounded-2xl border shadow-soft transition-colors duration-300',
                  open ? 'border-gold bg-primary text-primary-foreground' : 'border-gold/30 bg-card',
                )}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenId(open ? null : p.id)}
                    aria-expanded={open}
                    aria-controls={`package-${p.id}`}
                    className="flex w-full items-center gap-3 p-3 text-left"
                  >
                    <span className="relative h-24 w-20 shrink-0 overflow-hidden rounded-xl">
                      <Image src={p.image} alt="" fill sizes="80px" className="object-cover" />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col gap-1">
                      {p.featured && (
                        <span className="self-start rounded-full bg-gold px-2 py-0.5 text-[0.65rem] font-medium text-gold-foreground">
                          Most loved
                        </span>
                      )}
                      <span className={cn('font-serif text-lg leading-tight', !open && 'text-primary')}>{p.name}</span>
                      <span className="font-serif text-xl text-gold">{formatCurrency(p.price)}</span>
                    </span>
                    <ChevronDown className={cn('size-5 shrink-0 text-gold transition-transform duration-300', open && 'rotate-180')} aria-hidden />
                  </button>
                </h3>

                <div
                  id={`package-${p.id}`}
                  className={cn(
                    'grid transition-all duration-300 motion-reduce:transition-none',
                    open ? 'visible grid-rows-[1fr]' : 'invisible grid-rows-[0fr]',
                  )}
                >
                  <div className="overflow-hidden">
                    <div className="mx-4 flex flex-col gap-4 border-t border-gold/30 py-4">
                      <p className="text-sm text-gold">{p.tagline}</p>
                      <ul className="flex flex-col gap-2.5">
                        {p.includes.map((item) => (
                          <li key={item} className="flex gap-3 text-sm leading-relaxed">
                            <Check className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
                            {item}
                          </li>
                        ))}
                      </ul>
                      <Link href={`/book?package=${p.id}`} className="flex h-12 items-center justify-center rounded-full bg-gold font-medium text-gold-foreground">
                        Reserve this package
                      </Link>
                      <p className="text-center text-xs opacity-70">Prices are starting prices</p>
                    </div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>

        {/* large screens: your original three cards */}
        <Stagger className="mt-14 hidden gap-6 lg:grid lg:grid-cols-3">
          {packages.map((p) => (
            <StaggerItem key={p.id}>
              <PackageCard pkg={p} />
            </StaggerItem>
          ))}
        </Stagger>

        <Link href="/packages" className="mt-5 flex h-12 items-center justify-center gap-2 rounded-full border border-primary text-sm font-medium text-primary md:hidden">
          Compare all packages
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </section>
  )
}