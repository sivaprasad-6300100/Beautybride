import { BookingsTable } from '@/components/dashboard/bookings-table'
import { PaymentBadge, Panel, StageBadge, StatCard } from '@/components/dashboard/primitives'
import { RevenueChart } from '@/components/dashboard/revenue-chart'
import { formatCurrency, formatDate, initials } from '@/lib/format'
import { artists, bookings, clients, payments, revenueByMonth } from '@/lib/mock-data'
import { BOOKING_STAGES } from '@/lib/types'

export default function AdminDashboard() {
  const revenue = payments.filter((p) => p.status === 'Paid' || p.status === 'Partial').reduce((s, p) => s + p.amount, 0)
  const outstanding = bookings.reduce((s, b) => s + (b.total - b.paid), 0)
  const enquiries = bookings.filter((b) => BOOKING_STAGES.indexOf(b.stage) < 5).length
  const funnel = BOOKING_STAGES.map((stage) => ({ stage, count: bookings.filter((b) => b.stage === stage).length })).filter((f) => f.count > 0)
  const maxFunnel = Math.max(...funnel.map((f) => f.count))

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <p className="eyebrow text-gold">Studio overview</p>
        <h1 className="text-4xl text-primary md:text-5xl">Good morning, Lakshmi.</h1>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Collected this season" value={formatCurrency(revenue)} hint="Paid + partial invoices" />
        <StatCard label="Outstanding balance" value={formatCurrency(outstanding)} hint="Across active bookings" />
        <StatCard label="Active bookings" value={bookings.length} hint={`${clients.length} clients`} />
        <StatCard label="Open enquiries" value={enquiries} hint="Awaiting advance" />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <Panel title="Revenue" className="xl:col-span-2" action={<span className="text-xs text-muted-foreground">Last 7 months</span>}>
          <RevenueChart data={revenueByMonth} />
        </Panel>
        <Panel title="Pipeline">
          <ul className="flex flex-col gap-3">
            {funnel.map((f) => (
              <li key={f.stage} className="flex flex-col gap-1.5">
                <div className="flex justify-between text-sm">
                  <span>{f.stage}</span>
                  <span className="tabular-nums text-muted-foreground">{f.count}</span>
                </div>
                <span className="h-1.5 overflow-hidden rounded-full bg-secondary">
                  <span className="block h-full rounded-full bg-primary" style={{ width: `${(f.count / maxFunnel) * 100}%` }} />
                </span>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <Panel title="Bookings">
        <BookingsTable data={bookings} />
      </Panel>

      <div className="grid gap-6 xl:grid-cols-2">
        <Panel title="Clients">
          <ul className="flex flex-col divide-y">
            {clients.slice(0, 6).map((c) => (
              <li key={c.id} className="flex items-center justify-between gap-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 items-center justify-center rounded-full bg-secondary text-sm font-medium text-primary">{initials(c.name)}</span>
                  <div className="flex flex-col">
                    <span className="text-sm font-medium">{c.name}</span>
                    <span className="text-xs text-muted-foreground">{c.city} · {c.phone}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-1">
                  <StageBadge stage={c.lastStage} />
                  <span className="text-xs text-muted-foreground tabular-nums">{formatCurrency(c.lifetimeValue)}</span>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel title="Recent payments">
          <ul className="flex flex-col divide-y">
            {payments.map((p) => (
              <li key={p.id} className="flex items-center justify-between gap-4 py-3">
                <div className="flex flex-col">
                  <span className="text-sm font-medium">{p.clientName}</span>
                  <span className="text-xs text-muted-foreground">{p.invoice} · {p.description} · {formatDate(p.date)}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-sm tabular-nums">{formatCurrency(p.amount)}</span>
                  <PaymentBadge status={p.status} />
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>

      <Panel title="Artist utilisation">
        <ul className="grid gap-4 md:grid-cols-3">
          {artists.map((a) => {
            const count = bookings.filter((b) => b.artistName === a.name).length
            return (
              <li key={a.id} className="flex items-center gap-4 rounded-2xl bg-secondary/50 p-4">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={a.image} alt="" className="size-14 rounded-full object-cover" />
                <div className="flex flex-col">
                  <span className="font-medium">{a.name}</span>
                  <span className="text-xs text-muted-foreground">{a.role}</span>
                  <span className="mt-1 text-sm text-primary">{count} active bookings</span>
                </div>
              </li>
            )
          })}
        </ul>
      </Panel>
    </div>
  )
}
