'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Stagger, StaggerItem } from '@/components/motion/reveal'
import { SectionHeading } from '@/components/site/section-heading'
import { CATEGORY_META, services } from '@/lib/mock-data'
import { formatCurrency } from '@/lib/format'

export function ServiceCards() {
  const reduce = useReducedMotion()
  const entries = Object.entries(CATEGORY_META) as [keyof typeof CATEGORY_META, (typeof CATEGORY_META)[keyof typeof CATEGORY_META]][]

  return (
    <section className="container-lux py-20 md:py-28" aria-labelledby="services-title">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="The Atelier Services"
          title={<span id="services-title">Three crafts, <em className="text-gold">one</em> vision of you.</span>}
          description="Each artist specialises in a single craft, so every element of your bridal look is handled by a master."
        />
      </div>

      <Stagger className="mt-14 grid gap-6 md:grid-cols-3">
        {entries.map(([key, meta]) => {
          const from = Math.min(...services.filter((s) => s.category === key).map((s) => s.priceFrom))
          return (
            <StaggerItem key={key}>
              <motion.div whileHover={reduce ? undefined : { y: -8 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
                <Link
                  href={meta.href}
                  className="group flex flex-col overflow-hidden rounded-3xl bg-card shadow-soft transition-shadow duration-500 hover:shadow-lift"
                >
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <Image
                      src={meta.image}
                      alt={`${meta.title} at Swarna Atelier`}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                    />
                    <span className="absolute top-5 right-5 flex size-11 items-center justify-center rounded-full bg-card/90 text-primary backdrop-blur transition-all duration-500 group-hover:rotate-45 group-hover:bg-gold">
                      <ArrowUpRight className="size-5" aria-hidden />
                    </span>
                  </div>
                  <div className="flex flex-col gap-3 p-7">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="text-2xl text-primary">{meta.title}</h3>
                      <p className="text-sm text-muted-foreground">from {formatCurrency(from)}</p>
                    </div>
                    <p className="leading-relaxed text-muted-foreground">{meta.blurb}</p>
                  </div>
                </Link>
              </motion.div>
            </StaggerItem>
          )
        })}
      </Stagger>
    </section>
  )
}
