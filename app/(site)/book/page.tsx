import type { Metadata } from 'next'
import { Suspense } from 'react'
import { BookingWizard } from '@/components/booking/booking-wizard'

export const metadata: Metadata = {
  title: 'Book an Appointment',
  description: 'Reserve your bridal makeup, hairstyling and saree draping with Swarna Atelier in five simple steps.',
}

export default function BookPage() {
  return (
    <section className="container-lux py-12 md:py-16">
      <div className="mb-12 flex max-w-2xl flex-col gap-4">
        <p className="eyebrow text-gold">Book an Appointment</p>
        <h1 className="text-5xl leading-[1.05] text-balance text-primary md:text-6xl">Reserve your date.</h1>
        <p className="leading-relaxed text-muted-foreground">Five short steps. No payment is taken now — we confirm availability first.</p>
      </div>
      <Suspense>
        <BookingWizard />
      </Suspense>
    </section>
  )
}
