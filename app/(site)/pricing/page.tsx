import type { Metadata } from 'next'
import Link from 'next/link'
import { Reveal } from '@/components/motion/reveal'
import { PageHero } from '@/components/site/page-hero'
import { buttonVariants } from '@/components/ui/button'
import { formatCurrency } from '@/lib/format'
import { CATEGORY_META, services } from '@/lib/mock-data'
import type { ServiceCategory } from '@/lib/types'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Pricing',
  description: 'Transparent starting prices for bridal makeup, hairstyling and saree draping services.',
}

export default function PricingPage() {
  const groups = (Object.keys(CATEGORY_META) as ServiceCategory[]).map((key) => ({
    key,
    title: CATEGORY_META[key].title,
    items: services.filter((s) => s.category === key),
  }))

  return (
    <>
      <PageHero
        eyebrow="Pricing"
        title={<>Clear prices, <em className="text-gold">no</em> surprises.</>}
        description="Starting prices for individual services. Your final quotation is confirmed after consultation and depends on the number of looks, travel and timing."
      />
      <section className="container-lux grid gap-6 pb-16 lg:grid-cols-3">
        {groups.map((g, i) => (
          <Reveal key={g.key} delay={i * 0.08} className="rounded-3xl bg-card p-8 shadow-soft">
            <h2 className="mb-6 text-3xl text-primary">{g.title}</h2>
            <ul className="flex flex-col">
              {g.items.map((s) => (
                <li key={s.id} className="flex items-baseline justify-between gap-4 border-b border-dashed py-4 last:border-0">
                  <span className="flex flex-col">
                    <span className="font-medium text-foreground">{s.name}</span>
                    <span className="text-xs text-muted-foreground">{s.duration}</span>
                  </span>
                  <span className="shrink-0 font-serif text-lg text-gold">{formatCurrency(s.priceFrom)}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </section>
      <section className="container-lux pb-24">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-secondary p-8 md:flex-row md:items-center md:p-12">
          <div className="flex flex-col gap-2">
            <h2 className="text-3xl text-primary">Add-ons</h2>
            <p className="max-w-xl leading-relaxed text-muted-foreground">
              {'Early-morning call (before 5 AM) +₹3,000 · Touch-up artist on standby +₹8,000 · Outstation travel quoted on request.'}
            </p>
          </div>
          <Link href="/book" className={cn(buttonVariants(), 'h-12 shrink-0 rounded-full px-8')}>
            Request a quotation
          </Link>
        </div>
      </section>
    </>
  )
}
