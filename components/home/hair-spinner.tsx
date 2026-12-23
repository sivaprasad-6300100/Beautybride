'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'

const STYLES = [
  { name: 'Floral Jada', note: 'Fresh flowers woven into a long braid', file: 'hair-1' },
  { name: 'Bridal Bun', note: 'Classic bun with jasmine and pins', file: 'hair-2' },
  { name: 'Soft Waves', note: 'Loose, glossy waves for receptions', file: 'hair-3' },
  { name: 'Braided Crown', note: 'A braid wrapped around the head', file: 'hair-4' },
  { name: 'Half-Up Curls', note: 'Curls with the front pinned back', file: 'hair-5' },
  { name: 'Low Chignon', note: 'Simple and neat for engagements', file: 'hair-6' },
]

export function HairSpinner() {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setInterval(() => setActive((a) => (a + 1) % STYLES.length), 3500)
    return () => clearInterval(t)
  }, [paused])

  return (
    <section className="container-lux py-16" aria-labelledby="hair-title">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-gold">Signature Hairstyles</p>
          <h2 id="hair-title" className="mt-2 font-serif text-4xl text-primary md:text-5xl">Find your bridal look</h2>
        </div>
        <Link href="/book" className="rounded-full bg-primary px-7 py-3 text-sm text-primary-foreground">
          Book a hair trial
        </Link>
      </div>

      <div
        className="flex h-[36rem] flex-col gap-2 md:h-[min(32rem,65svh)] md:flex-row md:gap-3"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {STYLES.map((s, i) => {
          const open = i === active
          return (
            <button
              key={s.name}
              type="button"
              onClick={() => setActive(i)}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              aria-pressed={open}
              className="group relative min-h-0 min-w-0 basis-0 overflow-hidden rounded-2xl text-left text-white transition-[flex-grow] duration-700 ease-out"
              style={{ flexGrow: open ? 5 : 1 }}
            >
              {/* Shows your photo; until you add it, shows the existing hair photo */}
              <span
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(/images/${s.file}.jpg), url(/images/service-hair.png)` }}
              />
              <span className={`absolute inset-0 bg-gradient-to-t from-black/80 to-transparent ${open ? '' : 'bg-black/30'}`} />

              <span className={`absolute bottom-5 left-5 right-5 transition-opacity duration-500 ${open ? 'opacity-100 delay-300' : 'opacity-0'}`}>
                <span className="block font-serif text-3xl md:text-4xl">{s.name}</span>
                <span className="mt-1 block text-sm text-white/80">{s.note}</span>
              </span>

              {!open && (
                <span className="absolute inset-0 flex items-center justify-center text-xs uppercase tracking-[0.25em] md:[writing-mode:vertical-rl]">
                  {s.name}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </section>
  )
}