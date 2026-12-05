'use client'

import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useState } from 'react'
import { ChevronLeft, ChevronRight, Star } from 'lucide-react'
import { testimonials } from '@/lib/mock-data'

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const reduce = useReducedMotion()
  const t = testimonials[index]
  const go = (dir: number) => setIndex((i) => (i + dir + testimonials.length) % testimonials.length)

  return (
    <section className="bg-primary py-20 text-primary-foreground md:py-28" aria-labelledby="testimonials-title">
      <div className="container-lux flex flex-col items-center gap-10 text-center">
        <p id="testimonials-title" className="eyebrow flex items-center gap-3 text-gold">
          <span className="h-px w-8 bg-gold" aria-hidden />
          Words from our brides
          <span className="h-px w-8 bg-gold" aria-hidden />
        </p>

        <div className="relative min-h-[16rem] w-full max-w-4xl md:min-h-[14rem]" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.figure
              key={t.id}
              initial={{ opacity: 0, y: reduce ? 0 : 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduce ? 0 : -16 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-center gap-8"
            >
              <div className="flex gap-1" aria-label={`${t.rating} out of 5 stars`}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="size-4 fill-gold text-gold" aria-hidden />
                ))}
              </div>
              <blockquote className="font-serif text-2xl leading-snug text-balance italic md:text-4xl">
                {`“${t.quote}”`}
              </blockquote>
              <figcaption className="flex flex-col gap-1">
                <span className="font-medium">{t.name}</span>
                <span className="text-sm text-primary-foreground/60">{t.event}</span>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>

        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="flex size-12 items-center justify-center rounded-full border border-primary-foreground/25 transition-colors hover:border-gold hover:text-gold"
          >
            <ChevronLeft className="size-5" aria-hidden />
          </button>
          <div className="flex gap-2">
            {testimonials.map((item, i) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show testimonial ${i + 1}`}
                aria-current={i === index}
                className={`h-1.5 rounded-full transition-all duration-500 ${i === index ? 'w-8 bg-gold' : 'w-1.5 bg-primary-foreground/30'}`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="flex size-12 items-center justify-center rounded-full border border-primary-foreground/25 transition-colors hover:border-gold hover:text-gold"
          >
            <ChevronRight className="size-5" aria-hidden />
          </button>
        </div>
      </div>
    </section>
  )
}
