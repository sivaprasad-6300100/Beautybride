'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useMemo, useState } from 'react'
import { ChevronRight, Search, X } from 'lucide-react'
import { toast } from 'sonner'
import { Input } from '@/components/ui/input'
import { formatCurrency, formatDate } from '@/lib/format'
import { BOOKING_STAGES, type Booking, type BookingStage } from '@/lib/types'
import { cn } from '@/lib/utils'
import { PaymentBadge, StageBadge } from './primitives'
import { StageTracker } from './stage-tracker'

const GROUPS = [
  { label: 'All', stages: BOOKING_STAGES },
  { label: 'Pipeline', stages: BOOKING_STAGES.slice(0, 6) },
  { label: 'Confirmed', stages: BOOKING_STAGES.slice(6, 10) },
  { label: 'Closing', stages: BOOKING_STAGES.slice(10) },
] as const

export function BookingsTable({ data }: { data: Booking[] }) {
  const [rows, setRows] = useState(data)
  const [group, setGroup] = useState(0)
  const [q, setQ] = useState('')
  const [active, setActive] = useState<Booking | null>(null)

  const visible = useMemo(() => {
    const stages = GROUPS[group].stages as readonly BookingStage[]
    const term = q.trim().toLowerCase()
    return rows.filter((b) => stages.includes(b.stage) && (!term || `${b.clientName} ${b.id} ${b.venue}`.toLowerCase().includes(term)))
  }, [rows, group, q])

  function advance(b: Booking) {
    const i = BOOKING_STAGES.indexOf(b.stage)
    if (i >= BOOKING_STAGES.length - 1) return
    const next = { ...b, stage: BOOKING_STAGES[i + 1] }
    setRows((p) => p.map((r) => (r.id === b.id ? next : r)))
    setActive(next)
    toast.success(`${b.clientName} moved to ${next.stage}`)
  }

  return (
    <>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by stage">
          {GROUPS.map((g, i) => (
            <button key={g.label} role="tab" aria-selected={group === i} onClick={() => setGroup(i)} className={cn('rounded-full px-4 py-1.5 text-sm transition-colors', group === i ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-secondary/70')}>
              {g.label}
            </button>
          ))}
        </div>
        <div className="relative md:w-64">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden />
          <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search client, ID, venue" className="h-10 pl-9" aria-label="Search bookings" />
        </div>
      </div>

      <div className="-mx-6 overflow-x-auto">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="text-xs text-muted-foreground">
            <tr className="border-b">
              <th className="px-6 py-3 font-medium">Client</th>
              <th className="px-3 py-3 font-medium">Event</th>
              <th className="px-3 py-3 font-medium">Artist</th>
              <th className="px-3 py-3 font-medium">Stage</th>
              <th className="px-3 py-3 font-medium">Payment</th>
              <th className="px-3 py-3 text-right font-medium">Total</th>
              <th className="px-6 py-3"><span className="sr-only">Open</span></th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence initial={false}>
              {visible.map((b) => (
                <motion.tr layout key={b.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="border-b last:border-0 hover:bg-secondary/40">
                  <td className="px-6 py-4">
                    <p className="font-medium">{b.clientName}</p>
                    <p className="text-xs text-muted-foreground">{b.id}</p>
                  </td>
                  <td className="px-3 py-4">
                    <p>{b.event}</p>
                    <p className="text-xs text-muted-foreground">{formatDate(b.eventDate)}</p>
                  </td>
                  <td className="px-3 py-4">{b.artistName}</td>
                  <td className="px-3 py-4"><StageBadge stage={b.stage} /></td>
                  <td className="px-3 py-4"><PaymentBadge status={b.paymentStatus} /></td>
                  <td className="px-3 py-4 text-right tabular-nums">{formatCurrency(b.total)}</td>
                  <td className="px-6 py-4 text-right">
                    <button type="button" onClick={() => setActive(b)} className="flex size-8 items-center justify-center rounded-full hover:bg-secondary" aria-label={`Open booking ${b.id}`}>
                      <ChevronRight className="size-4" aria-hidden />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
        {visible.length === 0 && <p className="px-6 py-10 text-center text-sm text-muted-foreground">No bookings match.</p>}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div className="fixed inset-0 z-50 flex justify-end" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <button type="button" className="absolute inset-0 bg-foreground/40" aria-label="Close details" onClick={() => setActive(null)} />
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-label={`Booking ${active.id}`}
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex h-full w-full max-w-md flex-col gap-6 overflow-y-auto bg-card p-6 shadow-lift"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="eyebrow text-gold">{active.id}</p>
                  <h3 className="text-3xl text-primary">{active.clientName}</h3>
                  <p className="text-sm text-muted-foreground">{active.phone} · {active.clientEmail}</p>
                </div>
                <button type="button" autoFocus onClick={() => setActive(null)} className="flex size-9 items-center justify-center rounded-full hover:bg-secondary" aria-label="Close">
                  <X className="size-5" aria-hidden />
                </button>
              </div>
              <dl className="grid grid-cols-2 gap-4 rounded-2xl bg-secondary/60 p-4 text-sm">
                <div><dt className="text-xs text-muted-foreground">Event</dt><dd>{active.event}, {formatDate(active.eventDate)} {active.time}</dd></div>
                <div><dt className="text-xs text-muted-foreground">Venue</dt><dd>{active.venue}</dd></div>
                <div><dt className="text-xs text-muted-foreground">Package</dt><dd>{active.packageName}</dd></div>
                <div><dt className="text-xs text-muted-foreground">Paid</dt><dd className="tabular-nums">{formatCurrency(active.paid)} / {formatCurrency(active.total)}</dd></div>
              </dl>
              <StageTracker stage={active.stage} />
              <button
                type="button"
                onClick={() => advance(active)}
                disabled={active.stage === 'Feedback'}
                className="mt-auto h-12 rounded-full bg-primary text-sm font-medium text-primary-foreground transition-opacity disabled:opacity-50"
              >
                {active.stage === 'Feedback' ? 'Journey complete' : `Move to ${BOOKING_STAGES[BOOKING_STAGES.indexOf(active.stage) + 1]}`}
              </button>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
