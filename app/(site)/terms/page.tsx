import type { Metadata } from 'next'
import { LegalPage } from '@/components/site/legal-page'
import { BRAND } from '@/lib/mock-data'

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Terms for booking and using the services of Swarna Atelier.',
}

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Service" updated="6 December 2026">
      <p>By using this website or booking with {BRAND.name}, you agree to these terms.</p>

      <h2>Bookings</h2>
      <ul>
        <li>A booking is confirmed only after we acknowledge it and receive the advance payment.</li>
        <li>Prices shown on the website are starting prices. The final price depends on your services, venue and travel.</li>
        <li>Your preferred artist is requested but not guaranteed. We will inform you if a change is needed.</li>
      </ul>

      <h2>Payments</h2>
      <p>
        The balance amount is due on or before the day of service, as agreed at booking.
      </p>

      <h2>Your responsibilities</h2>
      <ul>
        <li>Share accurate details, including allergies or skin sensitivities, before your appointment.</li>
        <li>Be ready at the agreed time so your schedule is not affected.</li>
      </ul>

      <h2>Cancellations</h2>
      <p>Please see our Cancellation Policy page for rescheduling and refund rules.</p>

      <h2>Website content</h2>
      <p>
        Photos, text and designs on this website belong to {BRAND.name}. Please do not copy or reuse
        them without permission.
      </p>

      <h2>Changes</h2>
      <p>We may update these terms from time to time. The latest version is always on this page.</p>

      <h2>Contact</h2>
      <p>
        Questions? Email{' '}
        <a href={`mailto:${BRAND.email}`} className="text-primary underline">
          {BRAND.email}
        </a>{' '}
        or call {BRAND.phone}.
      </p>
    </LegalPage>
  )
}