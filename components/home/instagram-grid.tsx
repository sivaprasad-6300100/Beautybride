'use client'

import Image from 'next/image'
import { ArrowUpRight, Camera } from 'lucide-react'
import { motion, useReducedMotion } from 'motion/react'
import { BRAND, gallery } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

const PROFILE_URL = `https://instagram.com/${BRAND.instagram.replace('@', '')}`

// One large feature tile and four small ones fill the grid with no gaps
const ITEMS = gallery.slice(0, 5)

export function InstagramGrid() {
  const reduce = useReducedMotion()

  return (
    <section className="container-lux py-20 md:py-28" aria-labelledby="instagram-title">
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div className="flex flex-col gap-3">
          <h2 id="instagram-title" className="font-serif text-4xl leading-tight text-balance text-primary md:text-5xl">
            Fresh from our bridal chair
          </h2>
          <p className="text-muted-foreground">Recent looks, drapes and details. More on {BRAND.instagram}.</p>
        </div>
        <a
          href={PROFILE_URL}
          target="_blank"
          rel="noreferrer"
          className="group inline-flex items-center gap-3 rounded-full bg-primary px-7 py-3.5 text-sm font-medium text-primary-foreground shadow-lift transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
        >
          <Camera className="size-4" aria-hidden />
          Follow on Instagram
          <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden />
        </a>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4">
        {ITEMS.map((item, i) => (
          <motion.div
            key={item.id}
            className={cn('relative aspect-square', i === 0 && 'col-span-2 row-span-2')}
            // Tiles rise in one after another as they scroll into view
            initial={reduce ? false : { opacity: 0, y: 36, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <a
              href={PROFILE_URL}
              target="_blank"
              rel="noreferrer"
              aria-label={`${item.title}, view on Instagram`}
              className="group absolute inset-0 overflow-hidden rounded-3xl bg-secondary shadow-soft transition duration-500 hover:-translate-y-1 hover:shadow-lift focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              <Image
                src={item.image}
                alt=""
                fill
                sizes={i === 0 ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'}
                className="object-cover transition-transform duration-1000 ease-out group-hover:scale-110 group-focus-visible:scale-110 motion-reduce:transition-none"
              />
              {/* Gold frame draws inward on hover */}
              <span aria-hidden className="absolute inset-1 rounded-[1.25rem] border border-[#e8cf9a] opacity-0 transition-all duration-500 group-hover:inset-3 group-hover:opacity-100" />
              {/* Caption: always visible on touch screens, slides up on hover */}
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent px-5 pt-14 pb-5 text-[#fffaf0] transition duration-500 [@media(hover:hover)]:translate-y-3 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:translate-y-0 [@media(hover:hover)]:group-focus-visible:opacity-100">
                <span className={cn('block font-serif leading-snug', i === 0 ? 'text-2xl md:text-3xl' : 'text-base md:text-lg')}>
                  {item.title}
                </span>
              </span>
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  )
}