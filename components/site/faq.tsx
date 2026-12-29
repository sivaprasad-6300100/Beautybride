import Link from 'next/link'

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
    link: { href: '/cancellation', label: 'Read the cancellation policy' },
  },
]

export function Faq() {
  return (
    <section className="container-lux py-20 md:py-28" aria-labelledby="faq-title">
      <div className="grid gap-10 lg:grid-cols-[2fr_3fr] lg:gap-16">
        <div className="flex flex-col items-start gap-5 lg:sticky lg:top-28 lg:self-start">
          <h2 id="faq-title" className="font-serif text-4xl leading-tight text-balance text-primary md:text-5xl">
            Questions brides often ask
          </h2>
          <p className="max-w-sm leading-relaxed text-muted-foreground">
            Booking, payments and trials. If your question isn’t here, ask us directly.
          </p>
          <Link
            href="/contact"
            className="rounded-full bg-primary px-7 py-3 text-sm font-medium text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Ask a question
          </Link>
        </div>

        <div className="border-t border-primary/15">
          {FAQS.map((f, i) => (
            // The shared name keeps only one answer open at a time
            <details key={f.q} name="faq" open={i === 0} className="group border-b border-primary/15">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 font-serif text-xl text-primary focus-visible:outline-2 focus-visible:outline-primary md:text-2xl [&::-webkit-details-marker]:hidden">
                {f.q}
                <span
                  className="grid size-9 shrink-0 place-items-center rounded-full border border-[#7d602f]/50 font-sans text-xl text-[#7d602f] transition group-open:rotate-45 group-open:border-primary group-open:bg-primary group-open:text-primary-foreground"
                  aria-hidden
                >
                  +
                </span>
              </summary>
              <div className="max-w-xl pr-12 pb-6 leading-relaxed text-muted-foreground">
                <p>{f.a}</p>
                {f.link && (
                  <Link href={f.link.href} className="mt-3 inline-block font-medium text-primary underline underline-offset-4">
                    {f.link.label}
                  </Link>
                )}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}