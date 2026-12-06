import type { Metadata } from 'next'
import { LegalPage } from '@/components/site/legal-page'
import { BRAND } from '@/lib/mock-data'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Swarna Atelier collects, uses and protects your personal information.',
}

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="6 December 2026">
      <p>
        {BRAND.name} respects your privacy. This page explains what information we collect when you
        use our website and why.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>Name, phone number and email when you book or contact us.</li>
        <li>Event date, venue, preferred services, skin type and notes you share for your booking.</li>
        <li>Reference photos you upload to help us plan your look.</li>
        <li>Basic website usage data, such as pages visited, through analytics.</li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To confirm, plan and deliver your appointment.</li>
        <li>To contact you about your booking by phone, WhatsApp or email.</li>
        <li>To improve our website and services.</li>
      </ul>

      <h2>Sharing</h2>
      <p>
        We do not sell your personal information. We share it only with our artists and team members
        who need it to serve you, and with service providers we use to run the website.
      </p>

      <h2>Reference photos</h2>
      <p>
        Photos you upload are used only to plan your look. We will not publish your photos without
        your permission.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask us to view, correct or delete your information at any time by writing to{' '}
        <a href={`mailto:${BRAND.email}`} className="text-primary underline">
          {BRAND.email}
        </a>
        .
      </p>

      <h2>Contact</h2>
      <p>
        {BRAND.name}, {BRAND.address}. Phone: {BRAND.phone}.
      </p>
    </LegalPage>
  )
}