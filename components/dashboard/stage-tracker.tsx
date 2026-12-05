'use client'

import { motion, useReducedMotion } from 'motion/react'
import { Check } from 'lucide-react'
import { BOOKING_STAGES, type BookingStage } from '@/lib/types'
import { cn } from '@/lib/utils'

export function StageTracker({ stage }: { stage: BookingStage }) {
  const current = BOOKING_STAGES.indexOf(stage)
  const reduce = useReducedMotion()
  return (
    <ol className="flex flex-col gap-0" aria-label="Booking journey">
      {BOOKING_STAGES.map((s, i) => {
        const done = i < current
        const active = i === current
        return (
          <motion.li
            key={s}
            initial={{ opacity: 0, x: reduce ? 0 : -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: reduce ? 0 : i * 0.04 }}
            className="relative flex gap-4 pb-5 last:pb-0"
            aria-current={active ? 'step' : undefined}
          >
            {i < BOOKING_STAGES.length - 1 && <span className={cn('absolute top-7 left-3.5 h-[calc(100%-1.25rem)] w-px', done ? 'bg-primary' : 'bg-border')} aria-hidden />}
            <span
              className={cn(
                'relative flex size-7 shrink-0 items-center justify-center rounded-full border text-xs',
                done && 'border-primary bg-primary text-primary-foreground',
                active && 'border-gold bg-gold text-gold-foreground ring-4 ring-gold/20',
                !done && !active && 'bg-card text-muted-foreground',
              )}
            >
              {done ? <Check className="size-3.5" aria-hidden /> : i + 1}
            </span>
            <span className={cn('pt-1 text-sm', active ? 'font-medium text-primary' : done ? 'text-foreground' : 'text-muted-foreground')}>
              {s}
              {active && <span className="ml-2 text-xs text-gold">Current</span>}
            </span>
          </motion.li>
        )
      })}
    </ol>
  )
}
