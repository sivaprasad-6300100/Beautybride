import Link from 'next/link'
import { CalendarDays, Download, MapPin, MessageCircle } from 'lucide-react'
import { PaymentBadge, Panel, StatCard } from '@/components/dashboard/primitives'
import { ReferenceUploader } from '@/components/dashboard/reference-uploader'
import { StageTracker } from '@/components/dashboard/stage-tracker'
import { buttonVariants } from '@/components/ui/button'
import { formatCurrency, formatDate } from '@/lib/format'
import { BRAND, bookings, payments } from '@/lib/mock-data'
import { cn } from '@/lib/utils'

export default function CustomerDashboard() {
  const booking = bookings[0]
  const myPayments = payments.filter((p) => p.clientName === booking.clientName)
  const days = Math.max(0, Math.ceil((new Date(booking.eventDate).getTime() - new Date('2026-12-04').getTime()) / 86400000))

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <p className="eyebrow text-gold">Welcome back</p>
        <h1 className="text-4xl text-balance text-primary md:text-5xl">Hello, {booking.clientName.split(' ')[0]}.</h1>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Days to your wedding" value={days} hint={formatDate(booking.eventDate)} />
        <StatCard label="Paid so far" value={formatCurrency(booking.paid)} hint={`of ${formatCurrency(booking.total)}`} />
        <StatCard label="Balance due" value={formatCurrency(booking.total - booking.paid)} hint="Due on service day" />
      </div>

      <div className="grid gap-6 xl:grid-cols-3">
        <div className="flex flex-col gap-6 xl:col-span-2">
          <Panel title="Upcoming appointment">
            <div className="flex flex-col gap-5 rounded-2xl bg-secondary/60 p-5 md:flex-row md:items-center md:justify-between">
              <div className="flex flex-col gap-2">
                <p className="font-serif text-2xl text-primary">
                  {booking.event} · {booking.packageName}
                </p>
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CalendarDays className="size-4" aria-hidden /> {formatDate(booking.eventDate, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })} at {booking.time}
                </p>
                <p className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="size-4" aria-hidden /> {booking.venue}
                </p>
                <p className="text-sm">
                  Lead artist: <strong className="font-medium">{booking.artistName}</strong>
                </p>
              </div>
              <a href={`https://wa.me/${BRAND.whatsapp}`} target="_blank" rel="noreferrer" className={cn(buttonVariants({ variant: 'outline' }), 'h-11 shrink-0 rounded-full px-5')}>
                <MessageCircle className="size-4" aria-hidden /> Message artist
              </a>
            </div>
            <ul className="flex flex-wrap gap-2">
              {booking.services.map((s) => (
                <li key={s} className="rounded-full border px-3 py-1 text-xs">
                  {s}
                </li>
              ))}
            </ul>
          </Panel>

          <Panel title="Reference images">
            <ReferenceUploader />
          </Panel>

          <Panel title="Payments & invoices">
            <ul className="flex flex-col divide-y">
              {myPayments.map((p) => (
                <li key={p.id} className="flex flex-wrap items-center justify-between gap-3 py-4">
                  <div className="flex flex-col">
                    <span className="font-medium">{p.description}</span>
                    <span className="text-xs text-muted-foreground">
                      {p.invoice} · {formatDate(p.date)} · {p.method}
                    </span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-serif text-lg tabular-nums">{formatCurrency(p.amount)}</span>
                    <PaymentBadge status={p.status} />
                    <button type="button" className="flex size-9 items-center justify-center rounded-full hover:bg-secondary" aria-label={`Download ${p.invoice}`}>
                      <Download className="size-4" aria-hidden />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
        </div>

        <Panel title="Your journey" className="h-fit">
          <StageTracker stage={booking.stage} />
          <Link href="/book" className="text-sm text-primary hover:underline">
            Book another event
          </Link>
        </Panel>
      </div>
    </div>
  )
}
