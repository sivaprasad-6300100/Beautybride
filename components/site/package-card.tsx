'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, useReducedMotion } from 'motion/react'
import { Check } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { formatCurrency } from '@/lib/format'
import type { BridalPackage } from '@/lib/types'
import { cn } from '@/lib/utils'

export function PackageCard({ pkg }: { pkg: BridalPackage }) {
  const reduce = useReducedMotion()
  return (
    <motion.article
      whileHover={reduce ? undefined : { y: -6 }}
      transition={{ duration: 0.4 }}
      className={cn(
        'group flex h-full flex-col overflow-hidden rounded-3xl shadow-soft transition-shadow duration-500 hover:shadow-lift',
        pkg.featured ? 'bg-primary text-primary-foreground' : 'bg-card',
      )}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={pkg.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="object-cover transition-transform duration-[1.2s] group-hover:scale-105"
        />
        {pkg.featured && (
          <span className="absolute top-4 left-4 rounded-full bg-gold px-3 py-1 text-xs font-medium text-gold-foreground">
            Most loved
          </span>
        )}
      </div>
      {/* phones and tablets: an invitation-style panel that overlaps the photo */}
      <div
        className={cn(
          'flex flex-1 flex-col gap-6 p-7',
          'max-lg:relative max-lg:mx-3 max-lg:-mt-10 max-lg:mb-3 max-lg:gap-5 max-lg:rounded-2xl max-lg:border max-lg:border-gold/50 max-lg:p-5',
          pkg.featured ? 'max-lg:bg-primary' : 'max-lg:bg-card',
        )}
      >
        <div className="flex flex-col gap-1 max-lg:items-center max-lg:text-center">
          <p className={'eyebrow text-gold max-lg:text-[0.65rem] max-lg:tracking-[0.18em]'}>{pkg.tagline}</p>
          <h3 className={cn('text-3xl max-lg:text-2xl', pkg.featured ? 'text-primary-foreground' : 'text-primary')}>{pkg.name}</h3>
        </div>
        <p className="flex items-baseline gap-2 max-lg:justify-center max-lg:border-y max-lg:border-gold/30 max-lg:py-3">
          <span className="font-serif text-4xl max-lg:text-3xl">{formatCurrency(pkg.price)}</span>
          <span className={cn('text-sm', pkg.featured ? 'text-primary-foreground/60' : 'text-muted-foreground')}>onwards</span>
        </p>
        <ul className="flex flex-1 flex-col gap-3">
          {pkg.includes.map((item) => (
            <li key={item} className="flex gap-3 text-sm leading-relaxed">
              <Check className="mt-0.5 size-4 shrink-0 text-gold" aria-hidden />
              <span className={pkg.featured ? 'text-primary-foreground/85' : 'text-foreground/80'}>{item}</span>
            </li>
          ))}
        </ul>
        <Link
          href={`/book?package=${pkg.id}`}
          className={cn(
            buttonVariants(),
            'h-12 rounded-full',
            pkg.featured && 'bg-gold text-gold-foreground hover:bg-gold/90 [a]:hover:bg-gold/90',
          )}
        >
          Reserve this package
        </Link>
      </div>
    </motion.article>
  )
}