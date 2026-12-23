'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { animate, useInView } from 'motion/react'
import { MoveHorizontal } from 'lucide-react'
import { Reveal } from '@/components/motion/reveal'
import { SectionHeading } from '@/components/site/section-heading'

export function BeforeAfter() {
  const [pos, setPos] = useState(50)
  const boxRef = useRef<HTMLDivElement>(null)
  const sweepRef = useRef<{ stop: () => void } | null>(null)
  const inView = useInView(boxRef, { once: true, amount: 0.5 })

  // Moves right and left 2 times, then stops in the middle
  useEffect(() => {
    if (!inView) return
    sweepRef.current = animate(50, [50, 95, 5, 95, 5, 50], {
      duration: 7,
      ease: 'easeInOut',
      onUpdate: setPos,
    })
    return () => sweepRef.current?.stop()
  }, [inView])

  const stopSweep = () => sweepRef.current?.stop()

  return (
    <section className="container-lux grid items-center gap-14 py-20 md:py-28 lg:grid-cols-12" aria-labelledby="ba-title">
      <div className="flex flex-col gap-8 lg:col-span-5">
        <SectionHeading
          eyebrow="The Transformation"
          title={<span id="ba-title">Enhanced, never <em className="text-gold">disguised.</em></span>}
          description="Our philosophy is restraint. We build a complexion that photographs like skin, eyes that hold their shape through tears, and a finish that still looks fresh at midnight."
        />
        <Reveal delay={0.1}>
          <dl className="grid grid-cols-2 gap-6 border-t pt-8">
            <div>
              <dt className="text-sm text-muted-foreground">Average wear time</dt>
              <dd className="font-serif text-3xl text-primary">16 hrs</dd>
            </div>
            <div>
              <dt className="text-sm text-muted-foreground">Look created in</dt>
              <dd className="font-serif text-3xl text-primary">3 hrs</dd>
            </div>
          </dl>
        </Reveal>
      </div>

      <Reveal className="lg:col-span-7" delay={0.15}>
        <div ref={boxRef} className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-lift select-none">
          <Image src="/images/after.png" alt="After: complete bridal makeup with gold jewellery" fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
          <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
            <Image src="/images/before.png" alt="Before: natural bare skin without makeup" fill sizes="(min-width: 1024px) 58vw, 100vw" className="object-cover" />
          </div>
          <span className="absolute top-5 left-5 rounded-full bg-card/90 px-3 py-1 text-xs font-medium text-foreground backdrop-blur">Before</span>
          <span className="absolute top-5 right-5 rounded-full bg-primary/90 px-3 py-1 text-xs font-medium text-primary-foreground backdrop-blur">After</span>
          <div className="pointer-events-none absolute inset-y-0 w-px bg-card" style={{ left: `${pos}%` }}>
            <span className="absolute top-1/2 left-1/2 flex size-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-card text-primary shadow-lift">
              <MoveHorizontal className="size-5" aria-hidden />
            </span>
          </div>
          <label htmlFor="ba-range" className="sr-only">
            Drag to compare before and after
          </label>
          <input
            id="ba-range"
            type="range"
            min={0}
            max={100}
            value={pos}
            onPointerDown={stopSweep}
            onKeyDown={stopSweep}
            onChange={(e) => setPos(Number(e.target.value))}
            className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
          />
        </div>
      </Reveal>
    </section>
  )
}