import type { Metadata } from 'next'
import { LegalPage } from '@/components/site/legal-page'
import { BRAND } from '@/lib/mock-data'

export const metadata: Metadata = {
  title: 'Cancellation Policy',
  description: 'Rescheduling and refund rules for Swarna Atelier bookings.',
}

export default function CancellationPage() {
  return (
    <LegalPage title="Cancellation Policy" updated="6 December 2026">
      <p>
        We reserve your date and artist exclusively for you, so we ask that changes are shared as
        early as possible.
      </p>

      <h2>Rescheduling</h2>
      <ul>
        <li>Rescheduling is free if you inform us at least 15 days before your event, subject to availability.</li>
        <li>Requests with less notice depend on artist availability.</li>
      </ul>

      <h2>Cancellation and refunds</h2>
      <ul>
        <li>30 days or more before the event: advance payment refunded after a small processing deduction.</li>
        <li>15 to 29 days before the event: 50% of the advance is refunded.</li>
        <li>Less than 15 days before the event: the advance is non-refundable.</li>
      </ul>

      <h2>Trials</h2>
      <p>Trial appointments can be rescheduled with 48 hours notice.</p>

      <h2>How to cancel</h2>
      <p>
        Call {BRAND.phone} or email{' '}
        <a href={`mailto:${BRAND.email}`} className="text-primary underline">
          {BRAND.email}
        </a>{' '}
        with your name and event date.
      </p>
    </LegalPage>
  )
}