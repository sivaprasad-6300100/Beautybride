import { BOOKING_STAGES, type BookingStage, type PaymentStatus } from '@/lib/types'
import { cn } from '@/lib/utils'

export function Panel({ title, action, className, children }: { title?: string; action?: React.ReactNode; className?: string; children: React.ReactNode }) {
  return (
    <section className={cn('flex flex-col gap-5 rounded-3xl border bg-card p-6 shadow-soft', className)}>
      {(title || action) && (
        <div className="flex items-center justify-between gap-4">
          {title && <h2 className="text-2xl text-primary">{title}</h2>}
          {action}
        </div>
      )}
      {children}
    </section>
  )
}

export function StatCard({ label, value, hint }: { label: string; value: React.ReactNode; hint?: string }) {
  return (
    <div className="flex flex-col gap-2 rounded-3xl border bg-card p-6 shadow-soft">
      <p className="text-sm text-muted-foreground">{label}</p>
      <p className="font-serif text-4xl text-primary tabular-nums">{value}</p>
      {hint && <p className="text-xs text-muted-foreground">{hint}</p>}
    </div>
  )
}

const PAY_STYLES: Record<PaymentStatus, string> = {
  Paid: 'bg-success/15 text-success',
  Partial: 'bg-gold/20 text-gold-foreground',
  Pending: 'bg-secondary text-secondary-foreground',
  Overdue: 'bg-destructive/15 text-destructive',
  Refunded: 'bg-muted text-muted-foreground',
}

export function PaymentBadge({ status }: { status: PaymentStatus }) {
  return <span className={cn('inline-flex rounded-full px-2.5 py-1 text-xs font-medium', PAY_STYLES[status])}>{status}</span>
}

export function StageBadge({ stage }: { stage: BookingStage }) {
  const i = BOOKING_STAGES.indexOf(stage)
  const tone = i >= 11 ? 'bg-success/15 text-success' : i >= 6 ? 'bg-primary/10 text-primary' : 'bg-secondary text-secondary-foreground'
  return <span className={cn('inline-flex whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-medium', tone)}>{stage}</span>
}
