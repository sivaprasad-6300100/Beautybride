'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Stagger, StaggerItem } from '@/components/motion/reveal'
import { PackageCard } from '@/components/site/package-card'
import { SectionHeading } from '@/components/site/section-heading'
import { packages } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

export function FeaturedPackages() {
  // phones and tablets show one package at a time, starting with the featured one
  const [selected, setSelected] = useState((packages.find((p) => p.featured) ?? packages[0]).id)

  return (
    <section className="bg-secondary/60 py-14 md:py-28" aria-labelledby="packages-title">
      <div className="container-lux">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="Bridal Packages"
            title={<span id="packages-title">Curated for every celebration.</span>}
            description="Thoughtfully composed packages that bring makeup, hair and draping together under a single lead artist."
          />
          <Link href="/packages" className="group hidden md:inline-flex items-center gap-2 text-sm font-medium text-primary">
            Compare all packages
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-3 gap-1 rounded-2xl border border-gold/40 bg-card p-1 lg:hidden" role="group" aria-label="Choose a package">
          {packages.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelected(p.id)}
              aria-pressed={selected === p.id}
              className={cn(
                'min-h-12 rounded-xl px-2 font-serif text-sm leading-tight transition-colors',
                selected === p.id ? 'bg-primary text-primary-foreground' : 'text-primary',
              )}
            >
              {p.name.replace(/^The (Beautybride )?/, '')}
            </button>
          ))}
        </div>

        <Stagger className="mx-auto mt-4 max-w-md lg:mt-14 lg:grid lg:max-w-none lg:grid-cols-3 lg:gap-6">
          {packages.map((p) => (
            <StaggerItem key={p.id}>
              <div className={cn('h-full lg:block', selected !== p.id && 'hidden')}>
                <PackageCard pkg={p} />
              </div>
            </StaggerItem>
          ))}
        </Stagger>

        <Link href="/packages" className="mt-4 flex h-12 items-center justify-center gap-2 rounded-full border border-primary text-sm font-medium text-primary md:hidden">
          Compare all packages
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>
    </section>
  )
}