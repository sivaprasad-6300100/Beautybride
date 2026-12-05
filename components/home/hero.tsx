'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { ArrowRight, Star } from 'lucide-react'
import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

const EASE = [0.22, 1, 0.36, 1] as const

export function Hero() {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '12%'])

  const line = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 40 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, ease: EASE, delay },
  })

  return (
    <section ref={ref} className="relative overflow-hidden">
      <div className="container-lux grid items-center gap-12 pt-8 pb-20 lg:grid-cols-12 lg:gap-8 lg:pt-12 lg:pb-28">
        <div className="relative z-10 flex flex-col gap-8 lg:col-span-6 lg:pr-6">
          <motion.p {...line(0.1)} className="eyebrow flex items-center gap-3 text-gold">
            <span className="h-px w-10 bg-gold" aria-hidden />
            Couture Bridal Beauty, Bengaluru
          </motion.p>

          <h1 className="text-[3.25rem] leading-[0.98] tracking-tight text-primary sm:text-7xl lg:text-[5.5rem]">
            <motion.span {...line(0.2)} className="block">
              Become the
            </motion.span>
            <motion.span {...line(0.32)} className="block italic text-gold">
              most luminous
            </motion.span>
            <motion.span {...line(0.44)} className="block">
              version of you.
            </motion.span>
          </h1>

          <motion.p {...line(0.56)} className="max-w-md text-pretty leading-relaxed text-muted-foreground md:text-lg">
            Bridal makeup, sculpted hairstyling and heritage saree draping, crafted by an atelier that
            has dressed more than four thousand brides.
          </motion.p>

          <motion.div {...line(0.68)} className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link href="/book" className={cn(buttonVariants(), 'group h-13 gap-2 rounded-full px-8 text-base')}>
              Book Appointment
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
            <Link
              href="/packages"
              className={cn(buttonVariants({ variant: 'outline' }), 'h-13 rounded-full border-primary/25 bg-transparent px-8 text-base')}
            >
              Explore Packages
            </Link>
          </motion.div>

          <motion.div {...line(0.8)} className="flex items-center gap-4 border-t pt-6">
            <div className="flex -space-x-3">
              {['/images/artist-1.png', '/images/artist-2.png', '/images/artist-3.png'].map((src) => (
                <Image key={src} src={src} alt="" width={40} height={40} className="size-10 rounded-full border-2 border-background object-cover" />
              ))}
            </div>
            <div className="text-sm">
              <p className="flex items-center gap-1 font-medium text-foreground">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="size-3.5 fill-gold text-gold" aria-hidden />
                ))}
                <span className="ml-1">4.9 / 5</span>
              </p>
              <p className="text-muted-foreground">from 1,800+ verified bridal reviews</p>
            </div>
          </motion.div>
        </div>

        <div className="relative lg:col-span-6">
          <motion.div
            className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-lift"
            initial={reduce ? { opacity: 0 } : { clipPath: 'inset(100% 0 0 0 round 32px)' }}
            animate={reduce ? { opacity: 1 } : { clipPath: 'inset(0% 0 0 0 round 32px)' }}
            transition={{ duration: 1.3, ease: EASE, delay: 0.2 }}
          >
            <motion.div
              className="absolute inset-0"
              style={{ y: imageY }}
              initial={{ scale: reduce ? 1 : 1.15 }}
              animate={{ scale: 1.05 }}
              transition={{ duration: 1.8, ease: EASE, delay: 0.2 }}
            >
              <Image
                src="/images/hero-bride.png"
                alt="Bride in a burgundy silk saree with gold jewellery and a jasmine-adorned bun"
                fill
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>

          <motion.div
            className="absolute -bottom-6 left-4 flex max-w-[15rem] flex-col gap-1 rounded-2xl bg-card p-5 shadow-lift sm:-left-8"
            initial={{ opacity: 0, y: reduce ? 0 : 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: EASE, delay: 1.1 }}
          >
            <p className="eyebrow text-gold">Now booking</p>
            <p className="font-serif text-xl leading-snug text-primary">Wedding season 2026–27</p>
            <p className="text-sm text-muted-foreground">Limited Signature dates remaining</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
