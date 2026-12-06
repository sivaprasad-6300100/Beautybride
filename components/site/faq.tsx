import { SectionHeading } from '@/components/site/section-heading'

const FAQS = [
  {
    q: 'How early should I book my bridal makeup?',
    a: 'We recommend booking 3 to 6 months before your wedding, especially in peak wedding season.',
  },
  {
    q: 'Do you take an advance payment?',
    a: 'Yes. A token advance confirms your date and artist. The balance is paid on or before the wedding day.',
  },
  {
    q: 'Do you travel to the wedding venue?',
    a: 'Yes. We travel to your venue. Extra travel charges may apply outside the city.',
  },
  {
    q: 'Can I book a trial before the wedding?',
    a: 'Yes. A trial lets you finalise your look with your artist before the big day.',
  },
  {
    q: 'What is your cancellation policy?',
    a: 'Please contact us as early as possible. Rescheduling is free with advance notice, and refunds follow our cancellation policy.',
  },
]

export function Faq() {
  return (
    <section className="container-lux py-20 md:py-28" aria-labelledby="faq-title">
      <SectionHeading
        eyebrow="FAQ"
        title={<span id="faq-title">Questions brides often ask</span>}
        description="Quick answers about booking, payments and trials."
      />
      <div className="mt-10 max-w-3xl divide-y rounded-3xl bg-card px-6 shadow-soft md:px-10">
        {FAQS.map((f) => (
          <details key={f.q} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium text-primary">
              {f.q}
              <span className="text-gold transition-transform group-open:rotate-45" aria-hidden>
                +
              </span>
            </summary>
            <p className="mt-3 leading-relaxed text-muted-foreground">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}