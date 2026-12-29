import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/motion/reveal'

const offers = [
  { code: 'EARLYBRIDE', value: '12%', unit: 'off', title: 'The Beautybride Signature', detail: 'For weddings booked 6 or more months ahead.' },
  { code: 'FAMILY5', value: '5th', unit: 'free', title: 'Fifth family look', detail: 'With any Grand Celebration booking.' },
]

export function SpecialOffers() {
  return (
    <section className="container-lux py-20 md:py-28" aria-labelledby="offers-title">
      <Reveal>
        <div className="grid items-center gap-10 overflow-hidden rounded-[2rem] bg-primary p-5 text-primary-foreground md:p-10 lg:grid-cols-[5fr_7fr] lg:gap-14">
          {/* Mandapam-style arch with a gold inner frame */}
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-t-full rounded-b-3xl">
            <Image src="/images/gallery-3.png" alt="Bridal makeup brushes and jewellery with jasmine" fill sizes="(min-width: 1024px) 384px, 90vw" className="object-cover" />
            <div aria-hidden className="absolute inset-3 rounded-t-full rounded-b-2xl border border-[#e8cf9a]/80" />
          </div>

          <div className="flex min-w-0 flex-col gap-8">
            <div className="flex flex-col gap-3">
              <h2 id="offers-title" className="font-serif text-4xl leading-tight text-balance md:text-5xl">
                A little extra for early brides
              </h2>
              <p className="text-primary-foreground/80">Choose an offer and book with it. Valid until 31 March 2027.</p>
            </div>

            <ul className="flex flex-col gap-5">
              {offers.map((o) => (
                <li key={o.code} className="relative flex flex-col overflow-hidden rounded-2xl bg-[#f5efe6] text-[#4a292b] sm:flex-row">
                  <p className="flex shrink-0 items-baseline justify-center gap-2 bg-[#c6a66b] px-4 py-5 text-[#292522] sm:w-36 sm:flex-col sm:items-center sm:gap-0">
                    <span className="font-serif text-5xl leading-none">{o.value}</span>
                    <span className="text-sm font-medium">{o.unit}</span>
                  </p>

                  {/* Perforation and punched notches */}
                  <span aria-hidden className="relative border-t-2 border-dashed border-[#4a292b]/25 sm:border-t-0 sm:border-l-2">
                    <span className="absolute -top-2.5 -left-2.5 size-5 rounded-full bg-primary" />
                    <span className="absolute -top-2.5 -right-2.5 size-5 rounded-full bg-primary sm:top-auto sm:right-auto sm:-bottom-2.5 sm:-left-[11px]" />
                  </span>

                  <div className="flex flex-1 flex-col gap-2 p-5 sm:px-7">
                    <h3 className="font-serif text-2xl leading-snug">{o.title}</h3>
                    <p className="text-sm text-[#6b605a]">{o.detail}</p>
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs text-[#6b605a]">Code <strong className="tracking-wider text-[#4a292b]">{o.code}</strong></span>
                      <Link
                        href={`/book?offer=${o.code}`}
                        className="group inline-flex items-center gap-2 rounded-full bg-[#4a292b] px-5 py-2.5 text-sm font-medium text-[#f5efe6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4a292b]"
                      >
                        Book with this offer
                        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
                      </Link>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Reveal>
    </section>
  )
}