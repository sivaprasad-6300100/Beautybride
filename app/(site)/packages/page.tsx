import type { Metadata } from 'next'
import { Stagger, StaggerItem } from '@/components/motion/reveal'
import { PackageCard } from '@/components/site/package-card'
import { PageHero } from '@/components/site/page-hero'
import { packages } from '@/lib/mock-data'
import { PackageComparison } from '@/components/site/package-comparison'
import { SectionHeading } from '@/components/site/section-heading'

export const metadata: Metadata = {
  title: 'Bridal Packages',
  description: 'Curated bridal packages combining makeup, hairstyling and saree draping for every wedding ceremony.',
}

const faqs = [
  { q: 'How far in advance should I book?', a: 'Peak season dates (November – February) fill six to nine months ahead. We recommend reserving as soon as your muhurtham is fixed.' },
  { q: 'Is a trial included?', a: 'The Signature and Grand Celebration packages include a full trial. A trial can be added to any other booking.' },
  { q: 'Do you travel for destination weddings?', a: 'Yes. Travel and stay are quoted separately, and our team arrives a day ahead to acclimatise products to the climate.' },
  { q: 'What is the advance amount?', a: 'A 50% advance confirms your date. The balance is due on the wedding day, before the first look.' },
]

export default function PackagesPage() {
  return (
    <>
      <PageHero
        eyebrow="Bridal Packages"
        title={<>Composed for the <em className="text-gold">whole</em> celebration.</>}
        description="Each package pairs you with a lead artist and a dedicated draper, and includes everything from skin preparation to the final pin."
      />
      <section className="container-lux pb-20">
        <Stagger className="grid gap-6 lg:grid-cols-3">
          {packages.map((p) => (
            <StaggerItem key={p.id}>
              <PackageCard pkg={p} />
            </StaggerItem>
          ))}
        </Stagger>
      </section>
        <section className="container-lux pb-20" aria-labelledby="compare-title">
         <SectionHeading
           eyebrow="Compare"
           title={<span id="compare-title">Find the package that fits</span>}
           description="Every package includes skin preparation and a dedicated artist. See what changes as the celebration grows."
           className="mb-10"
         />
         <PackageComparison />
         <p className="mt-4 text-sm text-muted-foreground">
           A dash means not included in that package. Ask us about add-ons.
         </p>
        </section>
      <section className="container-lux grid gap-10 pb-24 lg:grid-cols-12" aria-labelledby="faq-title">
        <h2 id="faq-title" className="text-4xl text-primary lg:col-span-4">Frequently asked</h2>
        <div className="flex flex-col lg:col-span-8">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl text-primary">
                {f.q}
                <span className="text-2xl text-gold transition-transform group-open:rotate-45" aria-hidden>
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-2xl leading-relaxed text-muted-foreground">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  )
}
