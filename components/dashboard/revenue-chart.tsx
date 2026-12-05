'use client'

import { motion, useReducedMotion } from 'motion/react'
import { formatCurrency } from '@/lib/format'

export function RevenueChart({ data }: { data: { month: string; value: number }[] }) {
  const max = Math.max(...data.map((d) => d.value))
  const reduce = useReducedMotion()
  return (
    <figure className="flex flex-col gap-3">
      <div className="flex h-56 items-end gap-3" role="img" aria-label={`Monthly revenue: ${data.map((d) => `${d.month} ${formatCurrency(d.value)}`).join(', ')}`}>
        {data.map((d, i) => (
          <div key={d.month} className="group flex h-full flex-1 flex-col items-center justify-end gap-2">
            <span className="text-xs text-muted-foreground opacity-0 transition-opacity group-hover:opacity-100 tabular-nums">{(d.value / 100000).toFixed(1)}L</span>
            <motion.span
              className={i === data.length - 2 ? 'w-full rounded-t-xl bg-gold' : 'w-full rounded-t-xl bg-primary/80 group-hover:bg-primary'}
              initial={{ height: reduce ? `${(d.value / max) * 100}%` : 0 }}
              whileInView={{ height: `${(d.value / max) * 100}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>
        ))}
      </div>
      <div className="flex gap-3">
        {data.map((d) => (
          <span key={d.month} className="flex-1 text-center text-xs text-muted-foreground">
            {d.month}
          </span>
        ))}
      </div>
    </figure>
  )
}
