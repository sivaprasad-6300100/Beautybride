'use client'

import Image from 'next/image'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import type { GalleryItem } from '@/lib/types'
import { cn } from '@/lib/utils'

const FILTERS = [
  { value: 'all', label: 'All work' },
  { value: 'bridal', label: 'Bridal' },
  { value: 'makeup', label: 'Makeup' },
  { value: 'hair', label: 'Hair' },
  { value: 'saree', label: 'Saree Draping' },
] as const

export function GalleryGrid({ items }: { items: GalleryItem[] }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]['value']>('all')
  const [active, setActive] = useState<GalleryItem | null>(null)
  const reduce = useReducedMotion()
  const visible = filter === 'all' ? items : items.filter((i) => i.category === filter)

  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setActive(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active])

  return (
    <>
      <div role="tablist" aria-label="Filter portfolio" className="flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            role="tab"
            aria-selected={filter === f.value}
            onClick={() => setFilter(f.value)}
            className={cn(
              'rounded-full px-5 py-2 text-sm transition-colors',
              filter === f.value ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-secondary/70',
            )}
          >
            {f.label}
          </button>
        ))}
      </div>

      <motion.div layout className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
        <AnimatePresence mode="popLayout">
          {visible.map((g, i) => (
            <motion.button
              layout
              key={g.id}
              type="button"
              onClick={() => setActive(g)}
              initial={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
              transition={{ duration: 0.5 }}
              className="group relative mb-4 block w-full overflow-hidden rounded-3xl"
              aria-label={`Open ${g.title}`}
            >
              <div className={cn('relative w-full', i % 3 === 1 ? 'aspect-[4/5]' : 'aspect-[3/4]')}>
                <Image src={g.image} alt={g.title} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] group-hover:scale-110" />
              </div>
              <span className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-primary/80 to-transparent p-5 text-left text-primary-foreground opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                <span className="block font-serif text-lg">{g.title}</span>
                <span className="text-xs capitalize text-primary-foreground/70">{g.category}</span>
              </span>
            </motion.button>
          ))}
        </AnimatePresence>
      </motion.div>

      {visible.length === 0 && <p className="py-20 text-center text-muted-foreground">No work in this category yet.</p>}

      <AnimatePresence>
        {active && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/80 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label={active.title}
          >
            <motion.div
              className="relative aspect-[3/4] w-full max-w-lg overflow-hidden rounded-3xl"
              initial={{ scale: reduce ? 1 : 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: reduce ? 1 : 0.92, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={active.image} alt={active.title} fill sizes="512px" className="object-cover" />
              <button
                type="button"
                onClick={() => setActive(null)}
                className="absolute top-4 right-4 flex size-10 items-center justify-center rounded-full bg-card text-foreground"
                aria-label="Close"
                autoFocus
              >
                <X className="size-5" aria-hidden />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
