'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, useReducedMotion } from 'motion/react'
import { ArrowUpRight } from 'lucide-react'
import { Stagger, StaggerItem } from '@/components/motion/reveal'
import { SectionHeading } from '@/components/site/section-heading'
import { CATEGORY_META } from '@/lib/mock-data'

export function ServiceCards() {
  const reduce = useReducedMotion()
  const entries = Object.entries(CATEGORY_META) as [keyof typeof CATEGORY_META, (typeof CATEGORY_META)[keyof typeof CATEGORY_META]][]

  return (
    <section className="container-lux py-14 md:py-28" aria-labelledby="services-title">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="The bridal Services"
          title={<span id="services-title">Three crafts, <em className="text-gold">one</em> vision of you.</span>}
          description="Each artist specialises in a single craft, so every element of your bridal look is handled by a master."
        />
      </div>

      {/* phones: swipeable row with the next card peeking. md and up: the original grid */}
      <Stagger className="mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-6 [scrollbar-width:none] *:w-[82%] *:max-w-sm *:shrink-0 *:snap-center md:mt-14 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:pb-0 md:*:w-auto md:*:max-w-none">
        {entries.map(([key, meta]) => (
          <StaggerItem key={key}>
            <motion.div whileHover={reduce ? undefined : { y: -8 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
              <Link
                href={meta.href}
                className="group relative flex flex-col overflow-hidden rounded-3xl bg-card shadow-soft transition-shadow duration-500 hover:shadow-lift md:rounded-3xl"
              >
                <div className="relative aspect-[3/4] overflow-hidden md:aspect-[4/5]">
                  <Image
                    src={meta.image}
                    alt={`${meta.title} at Beautybride`}
                    fill
                    sizes="(min-width: 768px) 33vw, 82vw"
                    className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                  {/* darkens the foot of the photo so the text stays readable on phones */}
                  <span aria-hidden className="absolute inset-0 bg-linear-to-t from-primary via-primary/40 via-35% to-transparent to-65% md:hidden" />
                  {/* inner gold arch line, phones only */}
                  <span aria-hidden className="absolute inset-2 rounded-2xl border border-gold/60 md:hidden" />
                  <span className="absolute top-5 right-5 hidden size-11 items-center justify-center rounded-full bg-card/90 text-primary backdrop-blur transition-all duration-500 group-hover:rotate-45 group-hover:bg-gold md:flex">
                    <ArrowUpRight className="size-5" aria-hidden />
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-2 p-6 md:static md:gap-3 md:p-7">
                  <h3 className="flex items-center justify-between text-2xl text-primary-foreground md:text-primary">
                    {meta.title}
                    <ArrowUpRight className="size-5 text-gold md:hidden" aria-hidden />
                  </h3>
                  <p className="text-sm leading-relaxed text-primary-foreground/85 md:text-base md:text-muted-foreground">{meta.blurb}</p>
                </div>
              </Link>
            </motion.div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}