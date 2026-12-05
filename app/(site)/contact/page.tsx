import type { Metadata } from 'next'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { ContactForm } from '@/components/site/contact-form'
import { PageHero } from '@/components/site/page-hero'
import { BRAND } from '@/lib/mock-data'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Visit, call or message Swarna Atelier on Lavelle Road, Bengaluru to plan your bridal look.',
}

const details = [
  { icon: MapPin, label: 'Studio', value: BRAND.address },
  { icon: Phone, label: 'Phone', value: BRAND.phone, href: `tel:${BRAND.phone.replace(/\s/g, '')}` },
  { icon: Mail, label: 'Email', value: BRAND.email, href: `mailto:${BRAND.email}` },
  { icon: Clock, label: 'Hours', value: BRAND.hours },
]

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={<>Let&apos;s plan your <em className="text-gold">look</em>.</>}
        description="Share a few details and our bridal coordinator will call you within a working day to arrange a consultation."
      />
      <section className="container-lux grid gap-10 pb-24 lg:grid-cols-12">
        <ul className="flex flex-col gap-8 lg:col-span-4">
          {details.map((d) => (
            <li key={d.label} className="flex gap-4">
              <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-secondary text-primary">
                <d.icon className="size-5" aria-hidden />
              </span>
              <div>
                <p className="eyebrow text-gold">{d.label}</p>
                {d.href ? (
                  <a href={d.href} className="leading-relaxed text-foreground hover:text-primary">
                    {d.value}
                  </a>
                ) : (
                  <p className="leading-relaxed text-foreground">{d.value}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
        <div className="lg:col-span-8">
          <ContactForm />
        </div>
      </section>
    </>
  )
}
