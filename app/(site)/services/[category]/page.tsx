import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowRight, Clock } from 'lucide-react'
import { Stagger, StaggerItem } from '@/components/motion/reveal'
import { PageHero } from '@/components/site/page-hero'
import { buttonVariants } from '@/components/ui/button'
import { formatCurrency } from '@/lib/format'
import { CATEGORY_META, services } from '@/lib/mock-data'
import type { ServiceCategory } from '@/lib/types'
import { cn } from '@/lib/utils'

const SLUG_TO_CATEGORY: Record<string, ServiceCategory> = {
  makeup: 'makeup',
  hairstyle: 'hair',
  'saree-draping': 'saree',
}

const COPY: Record<ServiceCategory, { title: string; description: string }> = {
  makeup: {
    title: 'Makeup artistry that photographs like skin.',
    description: 'HD, airbrush and traditional bridal makeup, built in thin, breathable layers that last from the first ritual to the last dance.',
  },
  hair: {
    title: 'Hair sculpted to hold every ritual.',
    description: 'From jasmine-laced South Indian buns to soft Hollywood waves, each style is engineered for jewellery weight and long hours.',
  },
  saree: {
    title: 'Drapes pleated with heritage precision.',
    description: 'Nivi, Kanjeevaram, Bengali, Maharashtrian Nauvari and more — pinned invisibly so you move freely and look composed in every frame.',
  },
}

export function generateStaticParams() {
  return Object.keys(SLUG_TO_CATEGORY).map((category) => ({ category }))
}

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category } = await params
  const key = SLUG_TO_CATEGORY[category]
  if (!key) return {}
  return { title: `${CATEGORY_META[key].title} Services`, description: COPY[key].description }
}

export default async function ServiceCategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category } = await params
  const key = SLUG_TO_CATEGORY[category]
  if (!key) notFound()

  const meta = CATEGORY_META[key]
  const list = services.filter((s) => s.category === key)

  return (
    <>
      <PageHero
        eyebrow={`${meta.title} Services`}
        title={COPY[key].title}
        description={COPY[key].description}
        image={meta.image}
        imageAlt={`${meta.title} by Swarna Atelier`}
      />

      <section className="container-lux pb-24" aria-label={`${meta.title} menu`}>
        <Stagger className="grid gap-5 md:grid-cols-2">
          {list.map((s) => (
            <StaggerItem key={s.id}>
              <article className="group flex h-full flex-col gap-5 rounded-3xl bg-card p-8 shadow-soft transition-shadow duration-500 hover:shadow-lift">
                <div className="flex items-start justify-between gap-4">
                  <h2 className="text-2xl text-primary md:text-3xl">{s.name}</h2>
                  <p className="shrink-0 font-serif text-xl text-gold">{formatCurrency(s.priceFrom)}</p>
                </div>
                <p className="leading-relaxed text-muted-foreground">{s.description}</p>
                {s.highlights && (
                  <ul className="flex flex-wrap gap-2">
                    {s.highlights.map((h) => (
                      <li key={h} className="rounded-full bg-secondary px-3 py-1 text-xs text-secondary-foreground">
                        {h}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="mt-auto flex items-center justify-between border-t pt-5">
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="size-4" aria-hidden /> {s.duration}
                  </span>
                  <Link href={`/book?service=${s.id}`} className="group/link inline-flex items-center gap-2 text-sm font-medium text-primary">
                    Book this
                    <ArrowRight className="size-4 transition-transform group-hover/link:translate-x-1" aria-hidden />
                  </Link>
                </div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-16 flex flex-col items-center gap-5 rounded-3xl bg-primary px-8 py-14 text-center text-primary-foreground">
          <h2 className="max-w-xl text-3xl text-balance md:text-4xl">Not sure which look is yours?</h2>
          <p className="max-w-md leading-relaxed text-primary-foreground/70">
            Book a complimentary 30-minute consultation and we will build a mood board with you.
          </p>
          <Link href="/book" className={cn(buttonVariants(), 'h-12 rounded-full bg-gold px-8 text-gold-foreground [a]:hover:bg-gold/90')}>
            Book a consultation
          </Link>
        </div>
      </section>
    </>
  )
}
